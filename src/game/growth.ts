// Where the moss is. The wall is divided into small cells; each has how thickly
// moss covers it now and how thickly it will. Moss creeps along the damp joints
// first and closes over the stones after. The same cells are a texture on the
// graphics card, so every tuft and every stone knows whether it is covered.
import * as THREE from 'three';
import { U_PLAY, V_LOW, type DripPlace } from './tuning';
import { clamp, Noise, smooth } from './noise';
import { HALF_U, V_END, V_PLAY, stoneAt, type StonePoint } from './stonework';

export const GRID_U = 352;
export const GRID_V = 136;
const CELL_U = (2 * HALF_U) / GRID_U;
const CELL_V = V_END / GRID_V;
export const CELL_AREA = CELL_U * CELL_V;

export class Growth {
  readonly texture: THREE.DataTexture;
  readonly cover = new Float32Array(GRID_U * GRID_V);
  private goal = new Float32Array(GRID_U * GRID_V);
  private damp = new Float32Array(GRID_U * GRID_V);
  private ragged = new Float32Array(GRID_U * GRID_V);
  private reachable = new Uint8Array(GRID_U * GRID_V);
  private bytes: Uint8Array<ArrayBuffer>;
  /** The wet of the drips, to go back to each morning. */
  private seeped = new Uint8Array(GRID_U * GRID_V);
  private cells = 0;
  private covered = 0;

  constructor(drips: readonly DripPlace[]) {
    this.bytes = new Uint8Array(GRID_U * GRID_V * 4);
    const noise = new Noise(256, 24, 3, 404);
    const at: StonePoint = { height: 0, body: 0, tone: 0, warm: 0, hollow: false };
    for (let j = 0; j < GRID_V; j += 1) {
      for (let i = 0; i < GRID_U; i += 1) {
        const k = j * GRID_U + i;
        const u = (i + 0.5) * CELL_U - HALF_U;
        const v = (j + 0.5) * CELL_V;
        stoneAt(u, v, at);
        this.damp[k] = 1 - at.body * 0.75;
        this.ragged[k] = noise.at(u * 0.06, v * 0.06);
        if (Math.abs(u) <= U_PLAY + 0.5 && v >= V_LOW - 0.5 && v <= V_PLAY + 0.3) { this.reachable[k] = 1; this.cells += 1; }
        // Water darkens the stone where it seeps out, where it lands and where it runs on down.
        let wet = 0;
        for (const d of drips) {
          const du = Math.abs(u - d.u) + (this.ragged[k] - 0.5) * 0.5;
          const reach = v > d.v ? smooth(d.from + 0.5, d.from - 0.1, v) * 0.8 : smooth(d.v - 3.4, d.v, v);
          wet = Math.max(wet, smooth(v > d.v ? 0.34 : 0.75, 0.05, du) * reach);
        }
        this.seeped[k] = Math.round(wet * 255);
        this.bytes[k * 4 + 1] = this.seeped[k];
        this.bytes[k * 4 + 3] = 255;
      }
    }
    this.texture = new THREE.DataTexture(this.bytes, GRID_U, GRID_V, THREE.RGBAFormat, THREE.UnsignedByteType);
    this.texture.minFilter = THREE.LinearFilter;
    this.texture.magFilter = THREE.LinearFilter;
    this.texture.needsUpdate = true;
  }

  clear(): void {
    this.cover.fill(0);
    this.goal.fill(0);
    for (let k = 0; k < this.cover.length; k += 1) { this.bytes[k * 4] = 0; this.bytes[k * 4 + 1] = this.seeped[k]; }
    this.texture.needsUpdate = true;
    this.covered = 0;
  }

  private claim(k: number, value: number): number {
    const had = this.goal[k];
    if (value <= had) return 0;
    this.goal[k] = value;
    if (had < 0.5 && value >= 0.5 && this.reachable[k] === 1) { this.covered += 1; return 1; }
    return 0;
  }

  /** Moss reaches out around a point. Returns the area newly taken. */
  spread(u: number, v: number, radius: number, thick = 1): number {
    const i0 = clamp(Math.floor((u - radius * 1.3 + HALF_U) / CELL_U), 0, GRID_U - 1);
    const i1 = clamp(Math.ceil((u + radius * 1.3 + HALF_U) / CELL_U), 0, GRID_U - 1);
    const j0 = clamp(Math.floor((v - radius * 1.3) / CELL_V), 0, GRID_V - 1);
    const j1 = clamp(Math.ceil((v + radius * 1.3) / CELL_V), 0, GRID_V - 1);
    let taken = 0;
    for (let j = j0; j <= j1; j += 1) {
      for (let i = i0; i <= i1; i += 1) {
        const k = j * GRID_U + i;
        const d = Math.hypot((i + 0.5) * CELL_U - HALF_U - u, (j + 0.5) * CELL_V - v);
        const r = radius * (0.65 + this.ragged[k] * 0.7);
        if (d < r) taken += this.claim(k, thick * smooth(r, r * 0.55, d));
      }
    }
    return taken * CELL_AREA;
  }

  /** Leaves the stone shining wet around a point, as a snail does. */
  dampen(u: number, v: number, radius: number): void {
    const i = Math.floor((u + HALF_U) / CELL_U);
    const j = Math.floor(v / CELL_V);
    const reach = Math.ceil(radius / CELL_V);
    for (let b = Math.max(0, j - reach); b <= Math.min(GRID_V - 1, j + reach); b += 1) {
      for (let a = Math.max(0, i - reach); a <= Math.min(GRID_U - 1, i + reach); a += 1) {
        const k = (b * GRID_U + a) * 4 + 1;
        const wet = smooth(radius, radius * 0.4, Math.hypot((a - i) * CELL_U, (b - j) * CELL_V)) * 235;
        if (wet > this.bytes[k]) this.bytes[k] = wet;
      }
    }
    this.texture.needsUpdate = true;
  }

  /** In the rain the edges of the moss creep outward by themselves. */
  private seep(tries: number): void {
    for (let n = 0; n < tries; n += 1) {
      const i = 1 + Math.floor(Math.random() * (GRID_U - 2));
      const j = 1 + Math.floor(Math.random() * (GRID_V - 2));
      const k = j * GRID_U + i;
      const own = this.cover[k];
      if (own < 0.7 || this.reachable[k] === 0) continue;
      const way = Math.floor(Math.random() * 4);
      const next = way === 0 ? k + 1 : way === 1 ? k - 1 : way === 2 ? k + GRID_U : k - GRID_U;
      if (this.reachable[next] === 1) this.claim(next, Math.min(1, this.goal[next] + 0.3 * this.damp[next]));
    }
  }

  update(dt: number, rain: number): void {
    if (rain > 0.2) this.seep(Math.round(dt * 26000 * rain));
    let changed = false;
    for (let k = 0; k < this.cover.length; k += 1) {
      const gap = this.goal[k] - this.cover[k];
      if (gap <= 0) continue;
      this.cover[k] += Math.min(gap, dt * (0.3 + this.damp[k] * 1.1));
      this.bytes[k * 4] = this.cover[k] * 255;
      changed = true;
    }
    if (changed) this.texture.needsUpdate = true;
  }

  at(u: number, v: number): number {
    const i = clamp(Math.floor((u + HALF_U) / CELL_U), 0, GRID_U - 1);
    const j = clamp(Math.floor(v / CELL_V), 0, GRID_V - 1);
    return this.cover[j * GRID_U + i];
  }

  /** How much of the wall within reach is moss, 0 to 1. */
  get share(): number { return this.covered / Math.max(1, this.cells); }
  /** The same as an area. */
  get area(): number { return this.covered * CELL_AREA; }
}
