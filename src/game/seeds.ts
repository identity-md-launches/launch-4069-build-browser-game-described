// Seeds. The wind, the butterflies and the robin leave them on the wall. Moss
// that reaches one picks it up and carries it on its back until it is planted.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { clamp, ease, smooth } from './noise';
import type { Particles } from './particles';
import { Mesher, stand } from './shapes';
import { alongAt, outAt, pointAt, rideAt, slopeAt, V_PLAY } from './stonework';
import { grainTexture } from './textures';
import { SEEDS, U_PLAY } from './tuning';

type State = 'gone' | 'falling' | 'lying' | 'carried';
interface Seed { group: THREE.Group; state: State; u: number; v: number; rest: THREE.Vector3; from: THREE.Vector3; age: number; size: number; slot: number; phase: number }

/** A seed on its parachute: a dark grain, a stalk and a round of fine white hairs. */
function seedShape(): THREE.BufferGeometry {
  const m = new Mesher();
  const a = new THREE.Vector3();
  const n = new THREE.Vector3();
  const line = (from: THREE.Vector3, to: THREE.Vector3, width: number, tip: number, r: number, g: number, b: number) => {
    const way = new THREE.Vector3().subVectors(to, from).normalize();
    const side = new THREE.Vector3().crossVectors(way, Math.abs(way.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0)).normalize();
    const back = new THREE.Vector3().crossVectors(way, side);
    for (const s of [side, back]) {
      n.copy(s).add(new THREE.Vector3(0, 1, 0)).normalize();
      const p0 = m.vertex(a.copy(from).addScaledVector(s, -width), n, r, g, b, 0, 0);
      const p1 = m.vertex(a.copy(from).addScaledVector(s, width), n, r, g, b, 1, 0);
      const p2 = m.vertex(a.copy(to).addScaledVector(s, tip), n, r, g, b, 1, 1);
      const p3 = m.vertex(a.copy(to).addScaledVector(s, -tip), n, r, g, b, 0, 1);
      m.triangle(p0, p1, p2); m.triangle(p0, p2, p3);
    }
  };
  line(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 0.09, 0), 0.008, 0.03, 0.3, 0.17, 0.07);
  line(new THREE.Vector3(0, 0.09, 0), new THREE.Vector3(0, 0.16, 0), 0.03, 0.006, 0.3, 0.17, 0.07);
  const crown = new THREE.Vector3(0, 0.34, 0);
  line(new THREE.Vector3(0, 0.15, 0), crown, 0.006, 0.006, 0.8, 0.78, 0.66);
  for (let i = 0; i < 26; i += 1) {
    const turn = i * 2.39996;
    const up = 0.1 + (i / 26) * 0.75;
    const flat = Math.sqrt(1 - up * up);
    line(crown, new THREE.Vector3(Math.cos(turn) * flat * 0.24, 0.34 + up * 0.2, Math.sin(turn) * flat * 0.24), 0.004, 0.009, 0.98, 0.97, 0.92);
  }
  return m.build();
}

export class Seeds {
  carried = 0;
  /** Where the nearest one lying on the wall is, after `nearest`. */
  readonly spot = new THREE.Vector3();
  nearU = 0;
  nearV = 0;
  private list: Seed[] = [];
  private clock = 0;
  private aim = new THREE.Vector3();
  private n = new THREE.Vector3();
  private q = new THREE.Quaternion();

  constructor(kit: Kit, scene: THREE.Scene, private particles: Particles) {
    const shape = seedShape();
    const material = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.8, bumpMap: grainTexture(kit, 52), bumpScale: 0.2, emissive: 0xfff6dc, emissiveIntensity: 0.16 });
    for (let i = 0; i < SEEDS.lying + SEEDS.carried + 2; i += 1) {
      const group = new THREE.Group();
      const mesh = new THREE.Mesh(shape, material);
      mesh.castShadow = true;
      group.add(mesh);
      group.visible = false;
      scene.add(group);
      this.list.push({ group, state: 'gone', u: 0, v: 0, rest: new THREE.Vector3(), from: new THREE.Vector3(), age: 0, size: 1, slot: 0, phase: i * 1.7 });
    }
  }

  reset(): void { this.carried = 0; for (const s of this.list) { s.state = 'gone'; s.group.visible = false; } }

  get lying(): number { return this.list.filter((s) => s.state === 'falling' || s.state === 'lying').length; }

  /** Sets a seed down at (u, v), drifting down to it out of the air. False if enough lie about. */
  drop(u: number, v: number, from: THREE.Vector3 | null): boolean {
    if (this.lying >= SEEDS.lying) return false;
    const s = this.list.find((x) => x.state === 'gone');
    if (!s) return false;
    s.state = 'falling';
    s.u = clamp(u, -U_PLAY + 0.6, U_PLAY - 0.6);
    s.v = clamp(v, 1.2, V_PLAY - 0.4);
    s.age = 0;
    s.size = 1.35;
    pointAt(s.u, s.v, rideAt(s.u, s.v) + 0.12, s.rest);
    if (from) s.from.copy(from);
    else { outAt(s.u, this.n); s.from.copy(s.rest).addScaledVector(this.n, 3).add(alongAt(s.u, this.n).multiplyScalar(-4)); s.from.y += 3.4; }
    s.group.visible = true;
    return true;
  }

  /** Picks up a seed within reach of (u, v). */
  gather(u: number, v: number): boolean {
    if (this.carried >= SEEDS.carried) return false;
    for (const s of this.list) {
      if (s.state !== 'lying' || Math.hypot(s.u - u, s.v - v) > SEEDS.reach) continue;
      s.state = 'carried';
      s.slot = this.carried;
      s.age = 0;
      s.from.copy(s.group.position);
      this.carried += 1;
      this.particles.burst(s.rest.x, s.rest.y + 0.2, s.rest.z, 18, 1.1, 1.1, 0.07, 1.1, 1.05, 0.8, 0.4);
      return true;
    }
    return false;
  }

  /** Takes one off the moss's back to plant it. */
  spend(): boolean {
    let last: Seed | null = null;
    for (const s of this.list) if (s.state === 'carried' && (!last || s.slot > last.slot)) last = s;
    if (!last) return false;
    last.state = 'gone';
    last.group.visible = false;
    this.carried -= 1;
    return true;
  }

  /** How far the nearest one lying is from (u, v), with its place in `spot`. Infinity when there is none. */
  nearest(u: number, v: number): number {
    let best = Infinity;
    for (const s of this.list) {
      if (s.state !== 'lying' && s.state !== 'falling') continue;
      const d = Math.hypot(s.u - u, s.v - v);
      if (d < best) { best = d; this.spot.copy(s.rest); this.nearU = s.u; this.nearV = s.v; }
    }
    return best;
  }

  /** `back` is the group the carried ones ride on. */
  update(dt: number, back: THREE.Object3D): void {
    this.clock += dt;
    for (const s of this.list) {
      if (s.state === 'gone') continue;
      s.age += dt;
      const sway = Math.sin(this.clock * 1.7 + s.phase);
      if (s.state === 'falling') {
        const t = smooth(0, 1, s.age / 4.2);
        s.group.position.lerpVectors(s.from, s.rest, t);
        s.group.position.y += Math.sin(s.age * 2.4) * 0.3 * (1 - t);
        s.group.rotation.set(Math.sin(s.age * 1.9) * 0.4 * (1 - t), s.age, Math.cos(s.age * 1.6) * 0.4 * (1 - t));
        if (t >= 1) s.state = 'lying';
      } else if (s.state === 'lying') {
        slopeAt(s.u, s.v, 0.5, this.n).setY(this.n.y + 0.9).normalize();
        stand(this.q, this.n, alongAt(s.u, this.aim));
        s.group.quaternion.slerp(this.q, 1 - Math.exp(-dt * 4));
        s.group.position.copy(s.rest);
        s.group.position.y += 0.04 + sway * 0.035;
        if (Math.random() < dt * 1.4) this.particles.emit({ x: s.rest.x, y: s.rest.y + 0.42, z: s.rest.z, vx: 0, vy: 0.25, vz: 0.05, life: 1.1, size: 0.13, r: 1.1, g: 1.05, b: 0.75 });
      } else {
        // On the moss's back, in a little fan behind the eyes.
        const a = (s.slot - 2) * 0.55;
        this.aim.set(Math.sin(a) * 0.3, 0.44, -Math.cos(a) * 0.24);
        back.localToWorld(this.aim);
        const t = smooth(0, 1, s.age / 0.55);
        s.group.position.lerpVectors(s.from, this.aim, t);
        s.group.position.y += Math.sin(t * Math.PI) * 0.9;
        s.group.quaternion.slerp(back.quaternion, t);
        s.group.rotateZ(sway * 0.02 - a * 0.02);
        s.size = ease(s.size, 0.85, 4, dt);
      }
      s.group.scale.setScalar(s.size);
    }
  }
}
