// The snail. It wanders the wall at its own pace. When the day wears on it, it
// stops and wants shelter; moss that has reached it can raise a canopy over it,
// and it naps there. Near a grown fern it sees to that itself. It walks faster
// on moss than on bare stone, and once it has slept well moss grows in its trail.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import type { Growth } from './growth';
import { clamp, ease, makeRng } from './noise';
import { frond, mossDome } from './moss';
import { join, Mesher, stand } from './shapes';
import { alongAt, normalAt, pointAt, rideAt, slopeAt } from './stonework';
import { grainTexture, shadePatch, shellTexture } from './textures';
import { SNAIL, SNAIL_WALK } from './tuning';

/** The coil: a tube that winds outward and grows as it goes. */
function shellShape(): THREE.BufferGeometry {
  const turns = 3.1;
  const rings = 120;
  const sides = 16;
  const pos: number[] = [];
  const uv: number[] = [];
  const index: number[] = [];
  for (let i = 0; i <= rings; i += 1) {
    const t = i / rings;
    const a = t * turns * Math.PI * 2;
    const grow = Math.exp((t - 1) * 2.75);
    const r = 0.27 * grow;
    const tube = 0.215 * grow + 0.004;
    const slip = (1 - grow) * 0.2;
    for (let j = 0; j <= sides; j += 1) {
      const b = (j / sides) * Math.PI * 2;
      const out = r + Math.cos(b) * tube;
      pos.push(Math.sin(b) * tube * 0.92 + slip, Math.cos(a) * out, Math.sin(a) * out);
      uv.push(t * turns * 1.2, j / sides);
      if (i < rings && j < sides) {
        const k = i * (sides + 1) + j;
        index.push(k, k + sides + 1, k + 1, k + 1, k + sides + 1, k + sides + 2);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

/** The soft foot, flat below, drawn out to a tail behind and raised at the neck. */
function footShape(): THREE.BufferGeometry {
  const g = new THREE.SphereGeometry(1, 28, 16);
  const at = g.attributes.position;
  for (let i = 0; i < at.count; i += 1) {
    const x = at.getX(i);
    const y = at.getY(i);
    const z = at.getZ(i);
    const tail = z < 0 ? 1 + z * 0.75 : 1;
    const neck = Math.max(0, z - 0.45);
    at.setXYZ(i, x * 0.17 * tail * (1 - neck * 0.35), Math.max(-0.02, y * 0.13 * tail + 0.07) + neck * neck * 0.75, z * 0.62);
  }
  g.computeVertexNormals();
  return g;
}

const DOWN = new THREE.Vector3(0, -1, 0);

export type SnailMood = 'walking' | 'wanting' | 'napping' | 'resting';

export class Snail {
  readonly group = new THREE.Group();
  readonly at = new THREE.Vector3();
  u = SNAIL_WALK[0][0];
  v = SNAIL_WALK[0][1];
  mood: SnailMood = 'walking';
  sheltered = 0;
  /** 0 to 1 while the player holds Shelter. */
  progress = 0;
  private soft: THREE.Group = new THREE.Group();
  private horns: THREE.Group[] = [];
  private shell: THREE.Mesh;
  private stop = 1;
  private timer = SNAIL.first;
  private clock = 0;
  private tucked = 0;
  private forward = new THREE.Vector3(1, 0, 0);
  private normal = new THREE.Vector3(0, 0, 1);
  private heading = new THREE.Vector3(1, 0, 0);
  private scratch = new THREE.Vector3();
  private canopies: Array<{ mesh: THREE.Group; size: number; goal: number }> = [];
  private used = 0;

  constructor(kit: Kit, scene: THREE.Scene, private growth: Growth) {
    const grain = grainTexture(kit, 41, 32);
    const flesh = new THREE.MeshPhysicalMaterial({ color: 0xa98f70, roughness: 0.42, clearcoat: 0.5, clearcoatRoughness: 0.35, bumpMap: grain, bumpScale: 1.6 });
    const eye = new THREE.MeshStandardMaterial({ color: 0x18120d, roughness: 0.15, bumpMap: grain, bumpScale: 0.02 });
    const foot = new THREE.Mesh(footShape(), flesh);
    foot.castShadow = true;
    foot.receiveShadow = true;
    this.soft.add(foot);
    for (const [x, length, size, lean] of [[0.06, 0.24, 0.026, 0.5], [-0.06, 0.24, 0.026, 0.5], [0.05, 0.08, 0.014, 1.5], [-0.05, 0.08, 0.014, 1.5]]) {
      const horn = new THREE.Group();
      const small = length < 0.1;
      horn.position.set(x, small ? 0.13 : 0.27, small ? 0.6 : 0.55);
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(size * 0.55, size * 0.9, length, 7).translate(0, length / 2, 0), flesh);
      stem.castShadow = true;
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(size, 10, 8).translate(0, length, 0), small ? flesh : eye);
      horn.add(stem, bulb);
      horn.rotation.set(lean, 0, -Math.sign(x) * 0.35);
      this.horns.push(horn);
      this.soft.add(horn);
    }
    this.shell = new THREE.Mesh(shellShape(), new THREE.MeshPhysicalMaterial({ map: shellTexture(kit), roughness: 0.38, clearcoat: 0.6, clearcoatRoughness: 0.3, bumpMap: grain, bumpScale: 0.8, side: THREE.DoubleSide }));
    this.shell.castShadow = true;
    this.shell.receiveShadow = true;
    this.shell.position.set(-0.05, 0.46, -0.12);
    // Leaning over, as a snail carries it, so the coil shows from above.
    this.shell.rotation.set(-0.25, 0.15, 0.95);
    const shade = shadePatch(kit, 0.72, 0.6);
    shade.scale.set(0.8, 1, 1.15);
    this.group.add(this.soft, this.shell, shade);
    this.group.scale.setScalar(1.15);
    scene.add(this.group);

    // The canopies: a hood of moss that stands out of the wall above the snail, with
    // fern fronds arching from it.  The side below is open, so it can be seen asleep.
    const domeLeaves = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, side: THREE.DoubleSide, bumpMap: grain, bumpScale: 0.5 });
    const fronds = new Mesher();
    const green = new THREE.Color(0.2, 0.42, 0.08);
    for (const a of [-1.15, -2.0, 1.15, 2.0, 3.1, 0.35]) frond(fronds, a, a === 0.35 ? 0.7 : 1.05, 0.42, green);
    const shape = join([mossDome(1.05, 1.15, 760, 0.26, 88, true), fronds.build().translate(0, 0.95, -0.35)]);
    const rand = makeRng(4);
    for (let i = 0; i < 14; i += 1) {
      const mesh = new THREE.Group();
      const dome = new THREE.Mesh(shape, domeLeaves);
      dome.castShadow = true;
      dome.receiveShadow = true;
      dome.rotation.y = (rand() - 0.5) * 0.3;
      mesh.add(dome);
      mesh.visible = false;
      scene.add(mesh);
      this.canopies.push({ mesh, size: 0, goal: 0 });
    }
  }

  reset(): void {
    [this.u, this.v] = SNAIL_WALK[0];
    this.stop = 1;
    this.mood = 'walking';
    this.timer = SNAIL.first;
    this.sheltered = 0;
    this.progress = 0;
    this.tucked = 0;
    this.used = 0;
    for (const c of this.canopies) { c.size = 0; c.goal = 0; c.mesh.visible = false; }
  }

  /** It tucks in and naps, under a canopy raised over it or, without `hood`, under the fern it has come to. */
  shelter(nap: number, hood: boolean): void {
    this.mood = 'napping';
    this.timer = nap;
    this.progress = 0;
    this.sheltered += 1;
    if (!hood) return;
    const c = this.canopies[this.used % this.canopies.length];
    this.used += 1;
    c.size = 0;
    c.goal = 1;
    const over = this.v + 0.42;
    pointAt(this.u, over, rideAt(this.u, over) - 0.1, c.mesh.position);
    slopeAt(this.u, this.v, 0.5, this.scratch);
    stand(c.mesh.quaternion, this.scratch, DOWN);
    c.mesh.scale.setScalar(0.001);
    c.mesh.visible = true;
  }

  /**
   * `evening` keeps it in for the night once it is sheltered. `home` is a fern
   * it can walk to when it wants shelter. Returns true once it has got there.
   */
  update(dt: number, evening: boolean, home: { u: number; v: number } | null): boolean {
    let arrived = false;
    this.clock += dt;
    this.timer -= dt;
    let pace = 0;
    if (this.mood === 'walking') {
      const [tu, tv] = SNAIL_WALK[this.stop % SNAIL_WALK.length];
      const du = tu - this.u;
      const dv = tv - this.v;
      const d = Math.hypot(du, dv);
      if (d < 0.2) this.stop += 1;
      else {
        const mossy = clamp(this.growth.at(this.u, this.v) * 1.4, 0, 1);
        // It goes in little pushes, as snails do.
        pace = (SNAIL.stone + (SNAIL.moss - SNAIL.stone) * mossy) * (0.75 + 0.25 * Math.sin(this.clock * 3));
        const wander = Math.sin(this.clock * 0.35) * 0.6;
        const a = Math.atan2(dv, du) + wander * Math.min(1, d / 3);
        this.u += Math.cos(a) * pace * dt;
        this.v = clamp(this.v + Math.sin(a) * pace * dt, 1, 8.6);
        alongAt(this.u, this.heading).multiplyScalar(Math.cos(a));
        normalAt(this.u, this.v, this.scratch);
        this.heading.y += Math.sin(a);
        this.heading.addScaledVector(this.scratch, -this.heading.dot(this.scratch)).normalize();
      }
      if (this.timer <= 0) { this.mood = 'wanting'; this.timer = 55; }
    } else if (this.mood === 'wanting') {
      if (home) {
        const du = home.u - this.u;
        const dv = home.v - 0.45 - this.v;
        const d = Math.hypot(du, dv);
        if (d < 0.35) arrived = true;
        else {
          pace = SNAIL.moss * 1.25 * (0.75 + 0.25 * Math.sin(this.clock * 3));
          this.u += (du / d) * pace * dt;
          this.v = clamp(this.v + (dv / d) * pace * dt, 0.5, 8.6);
          alongAt(this.u, this.heading).multiplyScalar(du / d);
          normalAt(this.u, this.v, this.scratch);
          this.heading.y += dv / d;
          this.heading.addScaledVector(this.scratch, -this.heading.dot(this.scratch)).normalize();
        }
        this.timer = Math.max(this.timer, 5);
      }
      // Nobody came: it draws into its shell for a while and is none the worse for it.
      if (this.timer <= 0 && !evening) { this.mood = 'resting'; this.timer = 12; }
    } else if (this.timer <= 0 && !(evening && this.mood === 'napping')) {
      this.mood = 'walking';
      this.timer = SNAIL.again;
      this.stop += 1;
    }

    if (pace > 0) {
      // A shining trail. Once it has slept under leaves, it carries moss along in it.
      this.growth.dampen(this.u, this.v, 0.3);
      if (this.sheltered > 0) this.growth.spread(this.u, this.v, 0.75);
    }

    const inShell = this.mood === 'napping' || this.mood === 'resting';
    this.tucked = ease(this.tucked, inShell ? 1 : this.mood === 'wanting' ? 0.3 : 0, 2.2, dt);
    this.forward.lerp(this.heading, 1 - Math.exp(-dt * 1.6)).normalize();
    slopeAt(this.u, this.v, 0.5, this.scratch);
    this.normal.lerp(this.scratch, 1 - Math.exp(-dt * 3)).normalize();
    pointAt(this.u, this.v, rideAt(this.u, this.v) + 0.03 + this.growth.at(this.u, this.v) * 0.14, this.at);
    this.group.position.copy(this.at);
    stand(this.group.quaternion, this.normal, this.forward);
    const wave = Math.sin(this.clock * 3) * 0.045 * Math.min(1, pace * 3);
    const drawn = 1 - this.tucked * 0.62;
    this.soft.scale.set(1 - wave, drawn, (1 + wave) * drawn);
    this.shell.position.y = 0.46 - this.tucked * 0.1 + Math.sin(this.clock * 1.4) * 0.006;
    this.horns.forEach((horn, i) => {
      const slow = Math.sin(this.clock * (0.9 + i * 0.13) + i * 2);
      horn.scale.y = Math.max(0.1, 1 - this.tucked * 0.95 + slow * 0.06);
      horn.rotation.x = (i < 2 ? 0.45 : 1.4) + slow * 0.12;
    });

    for (const c of this.canopies) {
      if (!c.mesh.visible) continue;
      c.size = ease(c.size, c.goal, 2.4, dt);
      c.mesh.scale.setScalar(Math.max(0.001, c.size));
    }
    return arrived;
  }
}
