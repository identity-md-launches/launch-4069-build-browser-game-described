// Dew. Beads of it lie on the stone in the morning and after every shower, and
// dry off in the sun. Moss that creeps over one drinks it.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { ease, makeRng } from './noise';
import type { Particles } from './particles';
import { pointAt, reliefAt } from './stonework';
import { grainTexture } from './textures';
import { DEW, START, U_PLAY } from './tuning';

interface Bead { u: number; v: number; at: THREE.Vector3; size: number; full: number; want: number }

export class Dew {
  private beads: Bead[] = [];
  private mesh: THREE.InstancedMesh;
  private m = new THREE.Matrix4();
  private q = new THREE.Quaternion();
  private s = new THREE.Vector3();

  constructor(kit: Kit, scene: THREE.Scene, private particles: Particles) {
    const rand = makeRng(808);
    const water = new THREE.MeshPhysicalMaterial({ color: 0x8fb0b2, roughness: 0.1, clearcoat: 1, clearcoatRoughness: 0.12, envMapIntensity: 2.6, emissive: 0x88a8b0, emissiveIntensity: 0.18, bumpMap: grainTexture(kit, 33), bumpScale: 0.02 });
    water.transparent = true;
    water.onBeforeCompile = (shader) => {
      // Clear in the middle, bright at the rim and where the light gathers low on the far side.
      shader.fragmentShader = shader.fragmentShader.replace('#include <opaque_fragment>', `float rim = 1.0 - abs(dot(normal, normalize(vViewPosition)));
outgoingLight += vec3(0.55, 0.66, 0.66) * smoothstep(0.25, 0.95, -normal.y) * 0.35 * rim;
diffuseColor.a = mix(0.34, 0.96, rim * rim);
#include <opaque_fragment>`);
    };
    this.mesh = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 16, 10).scale(1, 1, 0.8), water, DEW.beads);
    this.mesh.castShadow = true;
    this.mesh.frustumCulled = false;
    for (let i = 0; i < DEW.beads; i += 1) {
      // A few within the first steps, the rest all over the face.
      const near = i < 10;
      const u = near ? START.u + 1.9 + rand() * 3.2 : (rand() * 2 - 1) * (U_PLAY - 1);
      const v = near ? START.v - 1.4 + rand() * 3 : 1 + rand() * 8;
      const size = 0.04 + rand() * 0.045;
      this.beads.push({ u, v, at: pointAt(u, v, reliefAt(u, v) + size * 0.5, new THREE.Vector3()), size, full: 0, want: 0 });
    }
    scene.add(this.mesh);
  }

  /** A fresh fall of it. */
  settle(): void { for (const b of this.beads) b.want = 1; }

  /** Takes what lies within reach. Returns how many beads that was. */
  drink(u: number, v: number): number {
    let taken = 0;
    for (const b of this.beads) {
      if (b.want === 0 || b.full < 0.5 || Math.hypot(b.u - u, b.v - v) > DEW.reach) continue;
      b.want = 0;
      b.full = 0;
      taken += 1;
      this.particles.burst(b.at.x, b.at.y, b.at.z, 7, 0.9, 0.6, 0.06, 0.7, 0.95, 1.1, -1);
    }
    return taken;
  }

  /** `dry` is how fast the sun takes it, as a share each second. */
  update(dt: number, dry: number): void {
    this.beads.forEach((b, i) => {
      if (b.want > 0 && Math.random() < dt * dry) b.want = 0;
      b.full = ease(b.full, b.want, 1.6, dt);
      const size = Math.max(0.0001, b.full * b.size);
      this.mesh.setMatrixAt(i, this.m.compose(b.at, this.q, this.s.set(size, size, size)));
      if (b.full > 0.8 && Math.random() < dt * 0.12) this.particles.emit({ x: b.at.x, y: b.at.y + 0.03, z: b.at.z + 0.08, vx: 0, vy: 0, vz: 0, life: 0.5, size: 0.13, r: 1, g: 1.15, b: 1.25 });
    });
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}
