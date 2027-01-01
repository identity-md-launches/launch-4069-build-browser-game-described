// Small lost things, tucked in the wall. Moss that grows around one finds it,
// lifts it a little and keeps it.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { ease } from './noise';
import type { Particles } from './particles';
import { stand } from './shapes';
import { alongAt, pointAt, rideAt, slopeAt } from './stonework';
import { grainTexture } from './textures';
import { FINDS, type FindKind, type FindPlace } from './tuning';

interface Find { place: FindPlace; group: THREE.Group; lift: number; found: boolean; base: THREE.Vector3; normal: THREE.Vector3 }

export class Finds {
  readonly list: Find[] = [];
  found = 0;
  private clock = 0;

  constructor(kit: Kit, scene: THREE.Scene, private particles: Particles) {
    const grain = grainTexture(kit, 71);
    const metal = (color: number, roughness: number) => new THREE.MeshStandardMaterial({ color, metalness: 0.85, roughness, bumpMap: grain, bumpScale: 1.2, envMapIntensity: 1.6 });
    const make = (kind: FindKind): THREE.Mesh[] => {
      if (kind === 'penny') {
        const m = metal(0xa8683a, 0.45);
        return [new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.035, 36), m), new THREE.Mesh(new THREE.TorusGeometry(0.225, 0.022, 8, 36).rotateX(Math.PI / 2).translate(0, 0.016, 0), m), new THREE.Mesh(new THREE.SphereGeometry(0.1, 14, 8).scale(1, 0.25, 1.25).translate(0, 0.02, 0), m)];
      }
      if (kind === 'marble') {
        const glass = new THREE.MeshPhysicalMaterial({ color: 0x8fd0d8, roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.18, transparent: true, opacity: 0.6, envMapIntensity: 3, bumpMap: grain, bumpScale: 0.05 });
        const twist = new THREE.MeshStandardMaterial({ color: 0xe0703a, roughness: 0.4, emissive: 0x401400, bumpMap: grain, bumpScale: 0.3 });
        return [new THREE.Mesh(new THREE.SphereGeometry(0.23, 28, 20).translate(0, 0.18, 0), glass), new THREE.Mesh(new THREE.TorusKnotGeometry(0.075, 0.03, 60, 8, 2, 3).translate(0, 0.18, 0), twist)];
      }
      if (kind === 'key') {
        const m = metal(0x8a7a58, 0.5);
        const parts: THREE.Mesh[] = [new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.03, 10, 24).rotateX(Math.PI / 2).translate(-0.26, 0.04, 0), m), new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.5, 10).rotateZ(Math.PI / 2).translate(0.1, 0.04, 0), m)];
        for (const x of [0.22, 0.32]) parts.push(new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.035, 0.13).translate(x, 0.04, 0.08), m));
        return parts;
      }
      if (kind === 'acorn') {
        const nut = new THREE.MeshStandardMaterial({ color: 0x9a6a30, roughness: 0.4, bumpMap: grain, bumpScale: 0.6 });
        const cup = new THREE.MeshStandardMaterial({ color: 0x5f4a30, roughness: 0.95, bumpMap: grain, bumpScale: 5 });
        return [new THREE.Mesh(new THREE.SphereGeometry(0.17, 20, 14).scale(1, 1.3, 1).rotateZ(1.1).translate(0.05, 0.16, 0), nut), new THREE.Mesh(new THREE.SphereGeometry(0.195, 20, 10, 0, Math.PI * 2, 0, 1.45).rotateZ(1.1).translate(0.02, 0.17, 0), cup), new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.025, 0.12, 6).rotateZ(1.1).translate(-0.2, 0.27, 0), cup)];
      }
      if (kind === 'thimble') {
        const m = metal(0xc9c6bb, 0.3);
        const rain = new THREE.MeshStandardMaterial({ color: 0x40585c, roughness: 0.25, bumpMap: grain, bumpScale: 0.05 });
        return [
          new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.21, 0.36, 24, 1, true).translate(0, 0.18, 0), m),
          new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.02, 8, 24).rotateX(Math.PI / 2).translate(0, 0.36, 0), m),
          new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.165, 0.01, 24).translate(0, 0.29, 0), rain),
        ];
      }
      const blue = new THREE.MeshStandardMaterial({ color: 0x5c9cc4, roughness: 0.35, bumpMap: grain, bumpScale: 0.4 });
      const hole = new THREE.MeshStandardMaterial({ color: 0x1a2a34, roughness: 0.9, bumpMap: grain, bumpScale: 0.4 });
      const parts: THREE.Mesh[] = [new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.2, 0.05, 32), blue), new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.028, 10, 32).rotateX(Math.PI / 2).translate(0, 0.025, 0), blue)];
      for (const [x, z] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) parts.push(new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.012, 10).translate(x * 0.055, 0.026, z * 0.055), hole));
      return parts;
    };
    const f = new THREE.Vector3();
    for (const place of FINDS) {
      const group = new THREE.Group();
      for (const part of make(place.kind)) { part.castShadow = true; part.receiveShadow = true; group.add(part); }
      const base = pointAt(place.u, place.v, rideAt(place.u, place.v) + 0.04, new THREE.Vector3());
      const normal = slopeAt(place.u, place.v, 0.5, new THREE.Vector3());
      normal.y += 0.35;
      normal.normalize();
      stand(group.quaternion, normal, alongAt(place.u, f));
      group.position.copy(base);
      group.scale.setScalar(1.25);
      scene.add(group);
      this.list.push({ place, group, lift: 0, found: false, base, normal });
    }
  }

  reset(): void {
    this.found = 0;
    for (const f of this.list) { f.found = false; f.lift = 0; }
  }

  /** Finds whatever lies under the moss at (u, v). */
  look(u: number, v: number): Find | null {
    for (const f of this.list) {
      if (f.found || Math.hypot(f.place.u - u, f.place.v - v) > 1.05) continue;
      f.found = true;
      this.found += 1;
      this.particles.burst(f.base.x, f.base.y + 0.2, f.base.z, 26, 1.2, 1.4, 0.05, 1, 0.85, 0.4, 0.4);
      return f;
    }
    return null;
  }

  update(dt: number): void {
    this.clock += dt;
    for (const f of this.list) {
      f.lift = ease(f.lift, f.found ? 1 : 0, 1.6, dt);
      f.group.position.copy(f.base).addScaledVector(f.normal, f.lift * 0.24 + Math.sin(this.clock * 1.2 + f.place.u) * 0.012 * f.lift);
      // A wink of light now and then, so a sharp eye can pick one out.
      if (!f.found && Math.random() < dt * 0.55) this.particles.emit({ x: f.base.x + f.normal.x * 0.2, y: f.base.y + 0.2, z: f.base.z + f.normal.z * 0.3, vx: 0, vy: 0.1, vz: 0, life: 0.9, size: 0.16, r: 1.1, g: 0.95, b: 0.6 });
    }
  }
}
