// Spores. They ripen in the sun, in the caps that stand on the cushion. A puff
// sends them off the way the moss is heading, and a new patch starts wherever
// one lands, so a puff lays a road over bare stone.
import * as THREE from 'three';
import type { Growth } from './growth';
import { clamp, mix } from './noise';
import type { Particles } from './particles';
import { pointAt, rideAt, V_PLAY } from './stonework';
import { SPORES, U_PLAY } from './tuning';

interface Spore { fromU: number; fromV: number; toU: number; toV: number; age: number; time: number; sway: number }
interface Patch { u: number; v: number; age: number }

export class Spores {
  /** 0 to 1. A puff needs 1. */
  ripe = SPORES.start;
  landed = 0;
  puffs = 0;
  private flying: Spore[] = [];
  private patches: Patch[] = [];
  private at = new THREE.Vector3();

  constructor(private growth: Growth, private particles: Particles, private onLand: (at: THREE.Vector3) => void) {}

  reset(): void { this.ripe = SPORES.start; this.landed = 0; this.puffs = 0; this.flying = []; this.patches = []; }

  /** Sends the spores off from (u, v) along (du, dv), further in a wind. `toward` is a place the middle one makes for. */
  puff(u: number, v: number, du: number, dv: number, gust: number, toward: { u: number; v: number } | null): void {
    this.ripe = 0;
    this.puffs += 1;
    const heading = Math.atan2(dv, du);
    for (let i = 0; i < SPORES.count; i += 1) {
      const d = (2.3 + i * 1.35) * (1 + gust * 0.45);
      const a = heading + (i % 2 ? 1 : -1) * (0.1 + Math.random() * 0.22);
      let toU = u + Math.cos(a) * d;
      let toV = v + Math.sin(a) * d;
      if (toward) {
        // Strung out on the way to it, the last ones just short of it.
        const t = (i + 1) / SPORES.count;
        toU = mix(toU, mix(u, toward.u, t), 0.85);
        toV = mix(toV, mix(v, toward.v - 0.6, t), 0.85);
      }
      this.flying.push({ fromU: u, fromV: v, toU: clamp(toU, -U_PLAY + 0.4, U_PLAY - 0.4), toV: clamp(toV, 1.1, V_PLAY - 0.4), age: 0, time: 0.7 + d * 0.16, sway: Math.random() * 6 });
    }
  }

  /** `sun` is how strongly it shines here, 0 to 1. `quicker` is 1, or more with stonecrop about. */
  update(dt: number, sun: number, quicker: number): void {
    this.ripe = Math.min(1, this.ripe + (dt / SPORES.ripen) * sun * quicker);
    for (const s of this.flying) {
      s.age += dt;
      const t = Math.min(1, s.age / s.time);
      const slow = t * (2 - t);
      const u = mix(s.fromU, s.toU, slow);
      const v = mix(s.fromV, s.toV, slow);
      const out = rideAt(u, v) + 0.35 + Math.sin(t * Math.PI) * (1 + Math.sin(s.sway + s.age * 3) * 0.25);
      pointAt(u, v, out, this.at);
      this.particles.emit({ x: this.at.x, y: this.at.y, z: this.at.z, vx: 0, vy: 0, vz: 0, life: 0.1, size: 0.34, r: 1.5, g: 1.2, b: 0.35 });
      if (Math.random() < dt * 34) this.particles.emit({ x: this.at.x, y: this.at.y, z: this.at.z, vx: (Math.random() - 0.5) * 0.3, vy: 0.05, vz: (Math.random() - 0.5) * 0.3, life: 0.9, size: 0.09, r: 0.9, g: 0.85, b: 0.3, lift: 0.1 });
      if (t >= 1) {
        this.landed += 1;
        this.patches.push({ u, v, age: 0 });
        this.particles.burst(this.at.x, this.at.y, this.at.z, 9, 0.9, 0.9, 0.07, 0.75, 1, 0.35, 0.2);
        this.onLand(this.at);
      }
    }
    this.flying = this.flying.filter((s) => s.age < s.time);
    for (const p of this.patches) {
      p.age += dt;
      this.growth.spread(p.u, p.v, 0.3 + Math.min(1, p.age / 2.2) * (SPORES.patch - 0.3));
    }
    this.patches = this.patches.filter((p) => p.age < 2.4);
  }
}
