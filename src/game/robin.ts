// A robin. It looks in a few times a day. Once the moss has woken a drip it
// comes down to that pool to drink, and leaves a seed when it goes.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { clamp, ease, mix, smooth } from './noise';
import { leaf, lump, Mesher, stand } from './shapes';
import { alongAt, outAt, pointAt, V_TOP } from './stonework';
import { grainTexture, shadePatch } from './textures';
import { ROBIN } from './tuning';

const UP = new THREE.Vector3(0, 1, 0);

/** Colours a rounded shape as a robin is: brown above, red in front, pale below. */
function feather(g: THREE.BufferGeometry, head: boolean): THREE.BufferGeometry {
  const at = g.attributes.position;
  const nor = g.attributes.normal;
  const col = new Float32Array(at.count * 3);
  const back = new THREE.Color(0.17, 0.115, 0.055);
  const breast = new THREE.Color(0.72, 0.17, 0.035);
  const belly = new THREE.Color(0.62, 0.57, 0.48);
  const c = new THREE.Color();
  for (let i = 0; i < at.count; i += 1) {
    const front = nor.getZ(i) * 0.9 - nor.getY(i) * 0.45;
    c.copy(back).lerp(belly, smooth(0.1, 0.5, -nor.getY(i)));
    c.lerp(breast, head ? smooth(0.15, 0.4, front) : smooth(0.35, 0.62, front));
    c.toArray(col, i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return g;
}

type Mood = 'away' | 'coming' | 'here' | 'going';

export interface Perch { u: number; v: number; atDrip: boolean }

export class Robin {
  mood: Mood = 'away';
  readonly group = new THREE.Group();
  private head = new THREE.Group();
  private wings: THREE.Group[] = [];
  private legs: THREE.Mesh;
  private body = new THREE.Group();
  private from = new THREE.Vector3();
  private to = new THREE.Vector3();
  private step = new THREE.Vector3();
  private face = new THREE.Vector3(0, 0, 1);
  private want = new THREE.Vector3(0, 0, 1);
  private age = 0;
  private clock = 0;
  private hopIn = 1;
  private hop = 1;
  private bow = 0;
  private bowTo = 0;
  private seen = -1;
  private perch: Perch = { u: 0, v: 0, atDrip: false };

  constructor(kit: Kit, scene: THREE.Scene, private onSing: (near: THREE.Vector3) => void, private onLeave: (perch: Perch, from: THREE.Vector3) => void) {
    const grain = grainTexture(kit, 54, 32);
    const down = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, bumpMap: grain, bumpScale: 1.4 });
    const quill = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, side: THREE.DoubleSide, bumpMap: grain, bumpScale: 0.6 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x2a211a, roughness: 0.45, bumpMap: grain, bumpScale: 0.3 });
    const eye = new THREE.MeshPhysicalMaterial({ color: 0x0c0a08, roughness: 0.15, clearcoat: 1, bumpMap: grain, bumpScale: 0.02 });
    const add = (to: THREE.Object3D, g: THREE.BufferGeometry, m: THREE.Material): THREE.Mesh => { const mesh = new THREE.Mesh(g, m); mesh.castShadow = true; mesh.receiveShadow = true; to.add(mesh); return mesh; };

    add(this.body, feather(lump(0.3, 4, 0.12, 3).scale(0.88, 0.9, 1.2), false).rotateX(-0.45).translate(0, 0.44, 0), down);
    this.head.position.set(0, 0.74, 0.2);
    add(this.head, feather(lump(0.2, 4, 0.06, 5), true), down);
    add(this.head, new THREE.ConeGeometry(0.03, 0.14, 8).rotateX(Math.PI / 2).translate(0, -0.01, 0.25), dark);
    for (const s of [-1, 1]) add(this.head, new THREE.SphereGeometry(0.032, 12, 10).translate(s * 0.13, 0.045, 0.135), eye);
    this.body.add(this.head);

    const brown = new THREE.Color(0.2, 0.135, 0.065);
    const tail = new Mesher();
    for (let i = -2; i <= 2; i += 1) leaf(tail, new THREE.Vector3(i * 0.025, 0.36, -0.28), new THREE.Vector3(i * 0.06, 0.05, -1).normalize(), UP, 0.44, 0.045, 0.05, brown, 3);
    add(this.body, tail.build(), quill);
    for (const s of [-1, 1]) {
      const wing = new THREE.Group();
      const feathers = new Mesher();
      for (let i = 0; i < 7; i += 1) leaf(feathers, new THREE.Vector3(0, 0, 0.14 - i * 0.045), new THREE.Vector3(s * (1 - i * 0.07), 0, -0.25 - i * 0.16).normalize(), UP, 0.52 - i * 0.02, 0.06, 0.12, brown, 3);
      add(wing, feathers.build(), quill);
      wing.position.set(s * 0.2, 0.55, 0.06);
      this.wings.push(wing);
      this.body.add(wing);
    }
    const shanks = new Mesher();
    for (const s of [-1, 1]) {
      leaf(shanks, new THREE.Vector3(s * 0.08, 0.24, -0.02), new THREE.Vector3(0, -1, 0.05).normalize(), new THREE.Vector3(0, 0, 1), 0.25, 0.014, 0, brown, 1);
      for (const t of [-0.4, 0, 0.4]) leaf(shanks, new THREE.Vector3(s * 0.08, 0.008, -0.01), new THREE.Vector3(t, 0, 1).normalize(), UP, 0.12, 0.012, 0, brown, 1);
    }
    this.legs = add(this.group, shanks.build(), quill);
    this.group.add(this.body, shadePatch(kit, 0.42, 0.55));
    this.group.visible = false;
    scene.add(this.group);
  }

  reset(): void { this.mood = 'away'; this.group.visible = false; this.seen = -1; }

  private settleOn(perch: Perch): void {
    this.perch = perch;
    if (perch.atDrip) { pointAt(perch.u, perch.v, 0.4, this.to); this.to.y += 0.05; } else { pointAt(perch.u, V_TOP + 0.5, 0.22, this.to); }
    outAt(perch.u, this.step);
    this.from.copy(this.to).addScaledVector(this.step, 7).add(alongAt(perch.u, this.want).multiplyScalar(7));
    this.from.y += 5;
  }

  /** `choose` says where to come down. It only comes in dry weather. */
  update(dt: number, seconds: number, rain: number, choose: () => Perch): void {
    this.clock += dt;
    this.age += dt;
    const visit = ROBIN.findIndex(([a, b]) => seconds >= a && seconds < b);
    if (this.mood === 'away') {
      if (visit < 0 || visit === this.seen || rain > 0.1) return;
      this.seen = visit;
      this.settleOn(choose());
      this.mood = 'coming';
      this.age = 0;
      this.group.visible = true;
      this.group.position.copy(this.from);
    }
    const flying = this.mood !== 'here';
    if (flying) {
      const t = clamp(this.age / 1.9, 0, 1);
      const s = this.mood === 'coming' ? t * (2 - t) : t * t;
      const a = this.mood === 'coming' ? this.from : this.to;
      const b = this.mood === 'coming' ? this.to : this.from;
      this.step.copy(this.group.position);
      this.group.position.lerpVectors(a, b, s);
      this.group.position.y += Math.sin(t * Math.PI) * 0.8;
      this.want.copy(this.group.position).sub(this.step).setY(0);
      if (this.want.lengthSq() > 1e-7) this.want.normalize(); else this.want.copy(this.face);
      if (t >= 1) {
        if (this.mood === 'going') { this.mood = 'away'; this.group.visible = false; return; }
        this.mood = 'here';
        this.age = 0;
        this.hopIn = 1.2;
        outAt(this.perch.u, this.want);
        this.onSing(this.group.position);
      }
    } else {
      this.hopIn -= dt;
      if (this.hopIn <= 0) {
        // A little of everything a robin does: a hop and a turn, a sip, a song.
        this.hopIn = 1.1 + Math.random() * 1.8;
        const what = Math.random();
        if (what < 0.4) {
          this.hop = 0;
          outAt(this.perch.u, this.want).addScaledVector(alongAt(this.perch.u, this.step), (Math.random() - 0.5) * 2.6).normalize();
        } else if (what < 0.72 && this.perch.atDrip) this.bowTo = 1;
        else this.onSing(this.group.position);
      }
      this.hop = Math.min(1, this.hop + dt * 3.4);
      this.group.position.copy(this.to);
      this.group.position.y += Math.sin(this.hop * Math.PI) * 0.16;
      if (this.bow > 0.95) this.bowTo = 0;
      if (visit !== this.seen || rain > 0.1) {
        this.mood = 'going';
        this.age = 0;
        this.onLeave(this.perch, this.group.position);
      }
    }
    this.bow = ease(this.bow, flying ? 0 : this.bowTo, 7, dt);
    this.face.lerp(this.want, 1 - Math.exp(-dt * 9)).normalize();
    stand(this.group.quaternion, UP, this.face);
    this.body.rotation.x = this.bow * 0.75 + (flying ? 0.35 : 0) + Math.sin(this.clock * 2.1) * 0.02;
    this.body.position.set(0, this.bow * 0.02, -this.bow * 0.18);
    this.head.rotation.set(Math.sin(this.clock * 0.9) * 0.12, flying ? 0 : Math.round(Math.sin(this.clock * 0.7) * 1.6) * 0.42, 0);
    const beat = flying ? Math.sin(this.clock * 34) * 1.05 : 0;
    this.wings.forEach((wing, i) => {
      const s = i === 0 ? -1 : 1;
      wing.rotation.z = s * mix(-1.18, beat, flying ? 1 : 0);
      wing.rotation.y = flying ? 0 : s * 0.95;
    });
    this.legs.visible = !flying;
  }
}
