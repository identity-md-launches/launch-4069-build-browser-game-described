// Small living things in the air: butterflies that come once there are flowers,
// dust and seeds in the sun, splashes in the rain, fireflies at dusk.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import type { Flowers } from './flowers';
import type { Particles } from './particles';
import { pointAt, reliefAt } from './stonework';
import { wingTexture } from './textures';

interface Butterfly { group: THREE.Group; left: THREE.Object3D; right: THREE.Object3D; to: THREE.Vector3; rest: number; phase: number; here: boolean }

const TINTS = [0xffffff, 0xffe09a, 0xa9c8ff, 0xffc4a0, 0xffffff, 0xd8ffc0];

export class Life {
  private butterflies: Butterfly[] = [];
  private clock = 0;
  private step = new THREE.Vector3();
  private spot = new THREE.Vector3();
  /** How many butterflies are visiting. */
  visiting = 0;

  constructor(kit: Kit, scene: THREE.Scene, private flowers: Flowers, private particles: Particles) {
    const map = wingTexture(kit);
    const wing = new THREE.PlaneGeometry(0.3, 0.36).rotateX(-Math.PI / 2).translate(0.15, 0, 0);
    for (const colour of TINTS) {
      const material = new THREE.MeshStandardMaterial({ map, color: colour, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.8, emissive: 0x222018, bumpMap: map, bumpScale: 0.3 });
      const group = new THREE.Group();
      const right = new THREE.Mesh(wing, material);
      const hinge = new THREE.Group();
      const left = new THREE.Mesh(wing, material);
      left.scale.x = -1;
      hinge.add(left);
      const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.018, 0.2, 4, 8).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x33291f, roughness: 0.9, bumpMap: map, bumpScale: 0.2 }));
      right.castShadow = true;
      left.castShadow = true;
      group.add(right, hinge, body);
      group.position.set(0, 14, 16);
      scene.add(group);
      this.butterflies.push({ group, left: hinge, right, to: new THREE.Vector3(0, 14, 16), rest: 0, phase: Math.random() * 6, here: false });
    }
  }

  reset(): void {
    this.visiting = 0;
    for (const b of this.butterflies) { b.group.position.set((Math.random() - 0.5) * 30, 14, 16); b.to.copy(b.group.position); b.here = false; b.rest = 0; }
  }

  update(dt: number, day: number, rain: number, night: number, u: number, v: number, camera: THREE.Vector3): void {
    this.clock += dt;
    const wanted = rain > 0.15 || day > 0.93 ? 0 : Math.min(this.butterflies.length, Math.floor(this.flowers.opened / 10));
    this.visiting = 0;
    this.butterflies.forEach((b, i) => {
      const here = i < wanted;
      if (here !== b.here) { b.here = here; b.rest = 0; if (!here) b.to.set((i - 2.5) * 6, 15, 18); }
      const d = b.to.distanceTo(b.group.position);
      let flap = 0.5 + Math.sin(this.clock * 17 + b.phase) * 0.75;
      if (d < 0.12) {
        // Settled on a flower, wings opening and closing slowly.
        flap = 0.75 + Math.sin(this.clock * 1.6 + b.phase) * 0.55;
        b.rest -= dt;
        if (here && b.rest <= 0) { if (this.flowers.visit(this.spot)) b.to.copy(this.spot); b.rest = 3 + Math.random() * 6; }
      } else {
        this.step.copy(b.to).sub(b.group.position);
        this.step.x += Math.sin(this.clock * 2.3 + b.phase) * d * 0.45;
        this.step.y += Math.cos(this.clock * 3.1 + b.phase) * d * 0.4;
        this.step.z += 0.35 * Math.min(2, d);
        const speed = Math.min(2.6, 0.5 + d * 0.9);
        const move = Math.min(d, speed * dt);
        b.group.rotation.y = Math.atan2(this.step.x, this.step.z);
        if (d < 0.4) this.step.copy(b.to).sub(b.group.position);
        b.group.position.addScaledVector(this.step.normalize(), move);
      }
      b.right.rotation.z = flap;
      b.left.rotation.z = -flap;
      b.group.visible = here || d > 0.2;
      if (here) this.visiting += 1;
    });

    const p = this.particles;
    const sun = (1 - night) * (1 - rain);
    if (Math.random() < dt * 11 * sun) {
      p.emit({ x: camera.x + (Math.random() - 0.5) * 16, y: Math.max(0.4, camera.y + (Math.random() - 0.5) * 9), z: camera.z - Math.random() * 9, vx: 0.16, vy: 0.04, vz: 0.05, life: 6, size: 0.035, r: 0.55, g: 0.5, b: 0.36, lift: 0.01 });
    }
    if (rain > 0.1) {
      for (let k = 0; k < 7; k += 1) {
        if (Math.random() > dt * 26 * rain) continue;
        const su = u + (Math.random() - 0.5) * 14;
        const sv = Math.random() < 0.4 ? 9.4 + Math.random() * 2.2 : v + (Math.random() - 0.5) * 7;
        pointAt(su, Math.max(0.3, sv), reliefAt(su, Math.max(0.3, sv)) + 0.08, this.spot);
        for (let n = 0; n < 2; n += 1) p.emit({ x: this.spot.x, y: this.spot.y, z: this.spot.z, vx: (Math.random() - 0.5) * 1.1, vy: 0.9 + Math.random() * 0.8, vz: Math.random() * 0.7, life: 0.3, size: 0.035, r: 0.5, g: 0.58, b: 0.62, lift: -8 });
      }
    }
    if (day > 0.9 && Math.random() < dt * 9 * Math.min(1, (day - 0.9) * 14)) {
      const fu = u + (Math.random() - 0.5) * 18;
      pointAt(fu, 1 + Math.random() * 8, 0.8 + Math.random() * 5, this.spot);
      p.emit({ x: this.spot.x, y: this.spot.y, z: this.spot.z, vx: (Math.random() - 0.5) * 0.5, vy: 0.12, vz: (Math.random() - 0.5) * 0.5, life: 3.5 + Math.random() * 2, size: 0.13, r: 1.5, g: 1.9, b: 0.45, lift: 0.02, drag: 0.1 });
    }
  }
}
