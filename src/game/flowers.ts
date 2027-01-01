// Tiny flowers in the moss. Tended in the rain they open at once; tended in dry
// weather they stay buds, and open together when the next shower comes.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import type { Growth } from './growth';
import { alongAt, pointAt, reliefAt, slopeAt } from './stonework';
import { stand } from './shapes';
import { grainTexture } from './textures';
import { DRIPS, FLOWERS } from './tuning';
import type { Living } from './moss';

const PETALS = 5;
const HEIGHT = 0.34;

function flowerShape(): THREE.BufferGeometry {
  const pos: number[] = [];
  const nor: number[] = [];
  const col: number[] = [];
  const uv: number[] = [];
  const fold: number[] = [];
  const add = (x: number, y: number, z: number, nx: number, ny: number, nz: number, c: readonly number[], f: number) => {
    pos.push(x, y, z); nor.push(nx, ny, nz); col.push(c[0], c[1], c[2]); uv.push(x * 3, z * 3 + y); fold.push(f);
  };
  const green = [0.12, 0.24, 0.05];
  const white = [0.68, 0.66, 0.61];
  const edge = [0.76, 0.75, 0.71];
  const gold = [1, 0.62, 0.08];
  // Two crossed strips for the stem.
  for (const [x, z] of [[1, 0], [0, 1]]) {
    const w = 0.011;
    const quad: Array<[number, number]> = [[-1, 0], [1, 0], [1, 1], [-1, 0], [1, 1], [-1, 1]];
    for (const [s, t] of quad) add(x * w * s, t * HEIGHT, z * w * s, z, 0.4, x, green, 0);
  }
  for (let i = 0; i < PETALS; i += 1) {
    const a = (i / PETALS) * Math.PI * 2;
    const at = (r: number, turn: number, y: number, c: readonly number[]) => add(Math.cos(a + turn) * r, HEIGHT + y, Math.sin(a + turn) * r, Math.cos(a) * 0.2, 1, Math.sin(a) * 0.2, c, 1);
    at(0.01, 0, 0, white); at(0.105, 0.42, 0.018, white); at(0.105, -0.42, 0.018, white);
    at(0.105, -0.42, 0.018, white); at(0.105, 0.42, 0.018, white); at(0.15, 0, 0.004, edge);
  }
  for (let i = 0; i < 6; i += 1) {
    const a = (i / 6) * Math.PI * 2;
    const b = ((i + 1) / 6) * Math.PI * 2;
    add(0, HEIGHT + 0.05, 0, 0, 1, 0, gold, 0);
    add(Math.cos(b) * 0.034, HEIGHT + 0.012, Math.sin(b) * 0.034, Math.cos(b), 0.5, Math.sin(b), gold, 0);
    add(Math.cos(a) * 0.034, HEIGHT + 0.012, Math.sin(a) * 0.034, Math.cos(a), 0.5, Math.sin(a), gold, 0);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('aFold', new THREE.Float32BufferAttribute(fold, 1));
  return g;
}

const TINTS = [new THREE.Color(1, 1, 1), new THREE.Color(1, 0.6, 0.74), new THREE.Color(0.66, 0.74, 1)];

export class Flowers {
  private mesh: THREE.InstancedMesh;
  private shown: THREE.InstancedBufferAttribute;
  private open = new Float32Array(FLOWERS.most);
  private goal = new Float32Array(FLOWERS.most);
  private places: Array<{ u: number; v: number }> = [];
  private m = new THREE.Matrix4();
  private q = new THREE.Quaternion();
  private at = new THREE.Vector3();
  private n = new THREE.Vector3();
  private f = new THREE.Vector3();
  private s = new THREE.Vector3();
  /** How many are open, and how many are still buds. */
  opened = 0;
  buds = 0;

  constructor(kit: Kit, scene: THREE.Scene, private growth: Growth, living: Living) {
    const geometry = flowerShape();
    this.shown = new THREE.InstancedBufferAttribute(new Float32Array(FLOWERS.most), 1);
    this.shown.setUsage(THREE.DynamicDrawUsage);
    geometry.setAttribute('aOpen', this.shown);
    const material = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, side: THREE.DoubleSide, bumpMap: grainTexture(kit, 15), bumpScale: 0.2, emissive: 0xffffff, emissiveIntensity: 0.02 });
    material.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = living.uTime;
      shader.uniforms.uHeart = living.uHeart;
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', `#include <common>
attribute float aFold;
attribute float aOpen;
uniform float uTime;
uniform vec4 uHeart;`)
        .replace('#include <begin_vertex>', `#include <begin_vertex>
float grown = smoothstep(0.0, 0.35, aOpen);
float opened = smoothstep(0.4, 1.0, aOpen);
float reach = length(transformed.xz) * aFold;
transformed.xz *= mix(1.0, mix(0.22, 1.0, opened), aFold);
transformed.y += (1.0 - opened) * reach * 0.95;
// They bow down where the player is, so the cushion is never lost among them.
transformed *= grown * mix(0.25, 1.0, smoothstep(0.55, 1.05, distance(instanceMatrix[3].xyz, uHeart.xyz)));
transformed.xz += vec2(sin(uTime * 1.6 + instanceMatrix[3].x * 3.0), cos(uTime * 1.3 + instanceMatrix[3].y * 3.0)) * 0.06 * transformed.y;`);
    };
    this.mesh = new THREE.InstancedMesh(geometry, material, FLOWERS.most);
    this.mesh.count = 0;
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = false;
    this.mesh.receiveShadow = true;
    this.mesh.setColorAt(0, TINTS[0]);
    scene.add(this.mesh);
  }

  clear(): void {
    this.places = [];
    this.open.fill(0);
    this.goal.fill(0);
    this.mesh.count = 0;
    this.opened = 0;
    this.buds = 0;
  }

  /** Sets one flower somewhere in the moss near (u, v). Returns where, or null if there is no room just here. */
  plant(u: number, v: number, reach: number, inRain: boolean, tintIndex: number): THREE.Vector3 | null {
    const i = this.places.length;
    if (i >= FLOWERS.most) return null;
    for (let tries = 0; tries < 9; tries += 1) {
      const a = Math.random() * Math.PI * 2;
      const r = 0.45 + Math.sqrt(Math.random()) * (reach - 0.45);
      const fu = u + Math.cos(a) * r;
      const fv = v + Math.sin(a) * r;
      if (this.growth.at(fu, fv) < 0.6) continue;
      if (DRIPS.some((d) => Math.abs(d.u - fu) < 0.6 && Math.abs(d.v - fv) < 0.3)) continue; // not in a pool
      if (this.places.some((p) => Math.abs(p.u - fu) < FLOWERS.gap && Math.abs(p.v - fv) < FLOWERS.gap)) continue;
      this.places.push({ u: fu, v: fv });
      pointAt(fu, fv, reliefAt(fu, fv), this.at);
      slopeAt(fu, fv, 0.5, this.n);
      this.n.y += 0.45;
      stand(this.q, this.n.normalize(), alongAt(fu, this.f));
      const size = 0.9 + Math.random() * 0.55;
      this.mesh.setMatrixAt(i, this.m.compose(this.at, this.q, this.s.set(size, size, size)));
      this.mesh.setColorAt(i, TINTS[tintIndex % TINTS.length]);
      this.mesh.instanceMatrix.needsUpdate = true;
      if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
      this.mesh.count = i + 1;
      this.open[i] = 0;
      this.goal[i] = inRain ? 1 : 0.36;
      if (inRain) this.opened += 1; else this.buds += 1;
      return this.at;
    }
    return null;
  }

  /** Rain opens the buds, a few at a time. Returns how many opened this frame. */
  water(dt: number): number {
    if (this.buds === 0) return 0;
    let woke = 0;
    for (let i = 0; i < this.places.length; i += 1) {
      if (this.goal[i] < 1 && Math.random() < dt * 0.6) { this.goal[i] = 1; woke += 1; }
    }
    this.buds -= woke;
    this.opened += woke;
    return woke;
  }

  /** `close` folds them up for the night, 0 to 1. */
  update(dt: number, close: number): void {
    for (let i = 0; i < this.places.length; i += 1) {
      this.open[i] += (this.goal[i] - this.open[i]) * Math.min(1, dt * 1.9);
      this.shown.setX(i, Math.min(this.open[i], 1 - close * 0.62));
    }
    this.shown.needsUpdate = true;
  }

  /** An open flower for a butterfly to visit: where it is on the wall, with the place in `into`. */
  visit(into: THREE.Vector3): { u: number; v: number } | null {
    if (this.places.length === 0) return null;
    const i = Math.floor(Math.random() * this.places.length);
    if (this.open[i] < 0.8) return null;
    const p = this.places[i];
    pointAt(p.u, p.v, reliefAt(p.u, p.v) + 0.42, into);
    return p;
  }
}
