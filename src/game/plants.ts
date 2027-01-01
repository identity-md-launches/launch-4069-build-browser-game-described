// What grows from a planted seed. Where it is planted decides what comes up:
// ferns low down where it is damp, harebells on the face, stonecrop on top in
// the sun. Each one changes the wall: a fern holds water and takes the snail
// in, harebells set flowers around them, stonecrop ripens spores.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import type { Growth } from './growth';
import { ease, makeRng, smooth } from './noise';
import { frond } from './moss';
import type { Particles } from './particles';
import { leaf, Mesher, spike, stand } from './shapes';
import { alongAt, pointAt, reliefAt, slopeAt, V_PLAY } from './stonework';
import { grainTexture, shadePatch } from './textures';
import { DRIPS, PLANTS, U_PLAY, type PlantKind } from './tuning';

export interface Plant { kind: PlantKind; u: number; v: number; at: THREE.Vector3; group: THREE.Group; age: number; size: number; grown: boolean; sowIn: number; sown: number; stir: number; rest: THREE.Quaternion }

const UP = new THREE.Vector3(0, 1, 0);

function fernShape(): THREE.BufferGeometry {
  const m = new Mesher();
  const colour = new THREE.Color();
  const stalk = new THREE.Color(0.16, 0.2, 0.05);
  const from = new THREE.Vector3();
  const to = new THREE.Vector3();
  const way = new THREE.Vector3();
  for (let i = 0; i < 10; i += 1) {
    const turn = i * 2.39996;
    const length = 0.85 + (i % 4) * 0.16;
    const lift = 0.5 + (i % 3) * 0.24;
    colour.setRGB(0.2 + (i % 3) * 0.06, 0.44 + (i % 2) * 0.08, 0.08);
    frond(m, turn, length, lift, colour, 17, 0.11);
    // The rib down the middle, in short lengths along the same arch.
    from.set(0, 0, 0);
    for (let k = 1; k <= 7; k += 1) {
      const t = k / 7;
      to.set(Math.sin(turn) * length * t, lift * Math.sin(t * 2.5), Math.cos(turn) * length * t);
      way.subVectors(to, from);
      const long = way.length();
      spike(m, from, way.normalize(), long * 1.4, 0.014 * (1.15 - t), stalk, stalk);
      from.copy(to);
    }
  }
  return m.build();
}

/** A nodding bell with five points. */
function bell(m: Mesher, at: THREE.Vector3, size: number, lean: number): void {
  const rows = [[0, 0.16], [0.16, 0.5], [0.55, 0.62], [0.85, 0.74], [1.12, 1]];
  const n = new THREE.Vector3();
  const p = new THREE.Vector3();
  const sides = 10;
  let last: number[] = [];
  rows.forEach(([down, wide], j) => {
    const ring: number[] = [];
    for (let i = 0; i <= sides; i += 1) {
      const a = (i / sides) * Math.PI * 2;
      const point = j === rows.length - 1 && i % 2 ? 0.72 : 1;
      n.set(Math.cos(a), -0.15, Math.sin(a)).normalize();
      p.set(Math.cos(a) * wide * size * 0.62, -down * size * point * 1.15, Math.sin(a) * wide * size * 0.62);
      p.x += -p.y * lean;
      p.add(at);
      const pale = j / rows.length;
      ring.push(m.vertex(p, n, 0.2 + pale * 0.22, 0.2 + pale * 0.24, 0.78 + pale * 0.16, i / sides, j / 4));
    }
    if (j > 0) for (let i = 0; i < sides; i += 1) { m.triangle(last[i], ring[i], ring[i + 1]); m.triangle(last[i], ring[i + 1], last[i + 1]); }
    last = ring;
  });
}

function harebellShape(): THREE.BufferGeometry {
  const m = new Mesher();
  const rand = makeRng(31);
  const green = new THREE.Color(0.14, 0.3, 0.07);
  const way = new THREE.Vector3();
  const from = new THREE.Vector3();
  const to = new THREE.Vector3();
  for (let i = 0; i < 9; i += 1) {
    const a = i * 2.4;
    const tall = 0.72 + rand() * 0.55;
    const spread = 0.16 + rand() * 0.36;
    from.set(Math.cos(a) * 0.06, 0, Math.sin(a) * 0.06);
    // Each stem is three lengths that arch over at the top.
    for (const [t, lift] of [[0.45, 0.6], [0.8, 0.95], [1, 1]]) {
      to.set(Math.cos(a) * (0.06 + spread * t * t), tall * lift, Math.sin(a) * (0.06 + spread * t * t));
      way.subVectors(to, from);
      const long = way.length();
      spike(m, from, way.normalize(), long * 1.25, 0.014, green, green);
      from.copy(to);
    }
    bell(m, to, 0.2 + rand() * 0.07, Math.cos(a) * 0.25);
    if (i % 2 === 0) bell(m, to.clone().multiplyScalar(0.74).add(new THREE.Vector3(Math.sin(a) * 0.1, 0.04, Math.cos(a) * 0.1)), 0.15, 0);
  }
  for (let i = 0; i < 12; i += 1) {
    const a = i * 2.4 + 0.5;
    way.set(Math.cos(a), 0.7, Math.sin(a)).normalize();
    leaf(m, new THREE.Vector3(), way.clone(), UP, 0.34 + rand() * 0.12, 0.035, 0.5, green, 3);
  }
  return m.build();
}

function stonecropShape(): THREE.BufferGeometry {
  const m = new Mesher();
  const rand = makeRng(47);
  const base = new THREE.Vector3();
  const way = new THREE.Vector3();
  const root = new THREE.Color(0.3, 0.16, 0.08);
  const fat = new THREE.Color();
  const gold = new THREE.Color(1, 0.72, 0.06);
  for (let k = 0; k < 15; k += 1) {
    const turn = k * 2.39996;
    const d = 0.13 * Math.sqrt(k) + 0.02;
    const tall = 0.2 + rand() * 0.16;
    const x = Math.cos(turn) * d;
    const z = Math.sin(turn) * d;
    // A stubby stem set about with fat leaves, redder toward the tips.
    for (let i = 0; i < 16; i += 1) {
      const t = i / 16;
      const a = i * 2.39996;
      base.set(x, t * tall, z);
      way.set(Math.cos(a), 0.5 + t, Math.sin(a)).normalize();
      fat.setRGB(0.16 + t * 0.14, 0.36 - t * 0.04, 0.07);
      spike(m, base, way, 0.115 - t * 0.03, 0.028, fat, fat.clone().lerp(root, 0.25));
    }
    // Yellow stars on most of them.
    if (k % 4 === 3) continue;
    for (let f = 0; f < 3; f += 1) {
      const fa = f * 2.1 + k;
      const centre = new THREE.Vector3(x + Math.cos(fa) * 0.06, tall + 0.07 + rand() * 0.05, z + Math.sin(fa) * 0.06);
      for (let i = 0; i < 5; i += 1) {
        const a = (i / 5) * Math.PI * 2 + k;
        way.set(Math.cos(a), 0.25, Math.sin(a)).normalize();
        leaf(m, centre, way.clone(), UP, 0.1, 0.022, 0.1, gold, 2);
      }
    }
  }
  return m.build();
}

/** What comes up from a seed planted at this height. */
export const kindAt = (v: number): PlantKind => (v < PLANTS.low ? 'fern' : v > PLANTS.high ? 'stonecrop' : 'harebell');

export class Plants {
  readonly list: Plant[] = [];
  private shapes: Record<PlantKind, THREE.BufferGeometry>;
  private material: THREE.MeshStandardMaterial;
  private spare: Array<{ group: THREE.Group; mesh: THREE.Mesh }> = [];
  private clock = 0;
  private n = new THREE.Vector3();
  private f = new THREE.Vector3();
  private tilt = new THREE.Quaternion();
  private axis = new THREE.Vector3();

  constructor(kit: Kit, private scene: THREE.Scene, private growth: Growth, private particles: Particles) {
    this.shapes = { fern: fernShape(), harebell: harebellShape(), stonecrop: stonecropShape() };
    this.material = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.62, bumpMap: grainTexture(kit, 53, 32), bumpScale: 0.4 });
    // Built once and kept, so nothing is made while the day is being played.
    for (let i = 0; i < PLANTS.most; i += 1) {
      const group = new THREE.Group();
      const mesh = new THREE.Mesh(this.shapes.fern, this.material);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      group.add(mesh, shadePatch(kit, 0.7, 0.55));
      group.visible = false;
      this.scene.add(group);
      this.spare.push({ group, mesh });
    }
  }

  reset(): void { this.list.length = 0; for (const s of this.spare) s.group.visible = false; }

  count(kind: PlantKind): number { return this.list.filter((p) => p.kind === kind && p.grown).length; }

  get full(): boolean { return this.list.length >= PLANTS.most; }

  /** A spot beside (u, v) where a seed can take, or null. */
  private room(u: number, v: number): [number, number] | null {
    for (const d of [1, 1.25]) {
      for (const a of [2.2, 0.95, 1.57, 3.0, 0.15, -2.4, -0.8]) {
        const pu = u + Math.cos(a) * d;
        const pv = v + Math.sin(a) * d;
        if (Math.abs(pu) > U_PLAY || pv < 1 || pv > V_PLAY || kindAt(pv) !== kindAt(v)) continue;
        if (this.growth.at(pu, pv) < 0.45) continue;
        if (DRIPS.some((w) => Math.abs(w.u - pu) < 1 && pv > w.v - 0.9 && pv < w.from + 0.4)) continue;
        if (this.list.some((p) => Math.hypot(p.u - pu, p.v - pv) < PLANTS.gap)) continue;
        return [pu, pv];
      }
    }
    return null;
  }

  hasRoom(u: number, v: number): boolean { return !this.full && this.room(u, v) !== null; }

  plant(u: number, v: number): Plant | null {
    if (this.full) return null;
    const spot = this.room(u, v);
    if (!spot) return null;
    const kind = kindAt(v);
    const { group, mesh } = this.spare[this.list.length];
    mesh.geometry = this.shapes[kind];
    const at = pointAt(spot[0], spot[1], reliefAt(spot[0], spot[1]) + 0.02, new THREE.Vector3());
    slopeAt(spot[0], spot[1], 0.5, this.n);
    this.n.y += kind === 'harebell' ? 1.1 : 0.55;
    stand(group.quaternion, this.n.normalize(), alongAt(spot[0], this.f));
    group.position.copy(at);
    group.scale.setScalar(0.05);
    group.visible = true;
    const plant: Plant = { kind, u: spot[0], v: spot[1], at, group, age: 0, size: 0.05, grown: false, sowIn: 1, sown: 0, stir: 1, rest: group.quaternion.clone() };
    this.list.push(plant);
    this.particles.burst(at.x, at.y + 0.2, at.z, 26, 1.5, 1.2, 0.07, 0.8, 1.1, 0.4, 0.2);
    return plant;
  }

  /** A grown fern near enough to (u, v), or null. */
  fernNear(u: number, v: number, reach: number): Plant | null {
    let best: Plant | null = null;
    let least = reach;
    for (const p of this.list) {
      const d = Math.hypot(p.u - u, p.v - v);
      if (p.kind === 'fern' && p.grown && d < least) { least = d; best = p; }
    }
    return best;
  }

  /** Grows them all, and calls back when one is grown and when a harebell is ready to set a flower. */
  update(dt: number, rain: number, gust: number, u: number, v: number, onGrown: (p: Plant) => void, onSow: (p: Plant) => boolean): void {
    this.clock += dt;
    for (const p of this.list) {
      p.age = Math.min(1, p.age + (dt / PLANTS.grow) * (1 + rain));
      // Up at once as a sprout, then steadily.
      p.size = ease(p.size, 0.26 + 0.74 * smooth(0, 1, p.age), 5, dt);
      const near = Math.hypot(p.u - u, p.v - v) < 1.3 ? 1 : 0;
      p.stir = ease(p.stir, near * 0.4, 1.4, dt);
      const pop = 1 + Math.sin(p.stir * 9) * 0.1 * p.stir;
      p.group.scale.set(p.size / Math.sqrt(pop), p.size * pop, p.size / Math.sqrt(pop));
      const sway = Math.sin(this.clock * (1.1 + gust * 2.2) + p.u * 2) * (0.035 + gust * 0.1 + p.stir * 0.1) + gust * 0.12;
      alongAt(p.u, this.axis).cross(UP).negate();
      p.group.quaternion.copy(this.tilt.setFromAxisAngle(this.axis, sway)).multiply(p.rest);
      if (p.age < 1) this.growth.spread(p.u, p.v, 0.5 + p.age * 1.7);
      if (!p.grown && p.age >= 1) {
        p.grown = true;
        p.stir = 1;
        this.particles.burst(p.at.x, p.at.y + 0.6, p.at.z, 30, 1.3, 1.6, 0.07, 1, 1, 0.55, 0.3);
        onGrown(p);
      }
      if (p.grown && p.kind === 'harebell' && p.sown < PLANTS.sown) {
        p.sowIn -= dt;
        if (p.sowIn <= 0) { p.sowIn = PLANTS.sow; if (onSow(p)) { p.sown += 1; p.stir = Math.max(p.stir, 0.5); } }
      }
    }
  }
}
