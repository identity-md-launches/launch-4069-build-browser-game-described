// Repeatable random numbers and tiling noise, so the wall is the same wall every day.

export function makeRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const clamp = (x: number, lo: number, hi: number): number => Math.max(lo, Math.min(hi, x));
export const mix = (a: number, b: number, t: number): number => a + (b - a) * t;
export const smooth = (lo: number, hi: number, x: number): number => {
  const t = clamp((x - lo) / (hi - lo), 0, 1);
  return t * t * (3 - 2 * t);
};
/** Moves a value toward another at a rate that does not depend on the frame rate. */
export const ease = (from: number, to: number, rate: number, dt: number): number => from + (to - from) * (1 - Math.exp(-rate * dt));

/** Tiling fractal noise: size x size values, about 0 to 1. size must be a power of two. */
export class Noise {
  readonly data: Float32Array;
  constructor(readonly size: number, period: number, octaves: number, seed: number) {
    this.data = new Float32Array(size * size);
    const rand = makeRng(seed);
    let amp = 0.5;
    let total = 0;
    for (let o = 0; o < octaves; o += 1) {
      const lattice = new Float32Array(period * period);
      for (let i = 0; i < lattice.length; i += 1) lattice[i] = rand();
      const cell = size / period;
      for (let y = 0; y < size; y += 1) {
        const y0 = Math.floor(y / cell) % period;
        const y1 = (y0 + 1) % period;
        const fy = y / cell - Math.floor(y / cell);
        const ty = fy * fy * (3 - 2 * fy);
        for (let x = 0; x < size; x += 1) {
          const x0 = Math.floor(x / cell) % period;
          const x1 = (x0 + 1) % period;
          const fx = x / cell - Math.floor(x / cell);
          const tx = fx * fx * (3 - 2 * fx);
          const a = lattice[y0 * period + x0];
          const b = lattice[y0 * period + x1];
          const c = lattice[y1 * period + x0];
          const d = lattice[y1 * period + x1];
          this.data[y * size + x] += amp * (a + (b - a) * tx + (c - a) * ty + (a - b - c + d) * tx * ty);
        }
      }
      total += amp;
      amp *= 0.5;
      period *= 2;
    }
    for (let i = 0; i < this.data.length; i += 1) this.data[i] /= total;
  }

  /** The value at a point, where one whole tile spans 0 to 1 on each axis. */
  at(x: number, y: number): number {
    const mask = this.size - 1;
    const px = x * this.size;
    const py = y * this.size;
    const x0 = Math.floor(px);
    const y0 = Math.floor(py);
    const fx = px - x0;
    const fy = py - y0;
    const a = this.data[(y0 & mask) * this.size + (x0 & mask)];
    const b = this.data[(y0 & mask) * this.size + ((x0 + 1) & mask)];
    const c = this.data[((y0 + 1) & mask) * this.size + (x0 & mask)];
    const d = this.data[((y0 + 1) & mask) * this.size + ((x0 + 1) & mask)];
    return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
  }
}
