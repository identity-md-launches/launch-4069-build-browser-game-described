// Small living things in the air: butterflies that come once there are flowers
// and leave seeds behind them, bees on the harebells, dust and seeds in the sun, splashes in the rain, fireflies at
// dusk, most of them over what has been planted.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import type { Flowers } from './flowers';
import { ease } from './noise';
import type { Particles } from './particles';
import type { Plant } from './plants';
import { join, tint } from './shapes';
import { pointAt, reliefAt } from './stonework';
import { grainTexture, wingTexture } from './textures';
import { SEEDS } from './tuning';

interface Butterfly { group: THREE.Group; left: THREE.Object3D; right: THREE.Object3D; to: THREE.Vector3; rest: number; phase: number; here: boolean; on: { u: number; v: number } | null }
interface Bee { group: THREE.Group; wings: THREE.Mesh; to: THREE.Vector3; hover: number; phase: number }

const TINTS = [0xffffff, 0xffe09a, 0xa9c8ff, 0xffc4a0, 0xffffff, 0xd8ffc0];

export class Life {
  private butterflies: Butterfly[] = [];
  private bees: Bee[] = [];
  private seedIn = 0;
  private clock = 0;
  private step = new THREE.Vector3();
  private spot = new THREE.Vector3();
  /** How many butterflies are visiting. */
  visiting = 0;
  /** The bee nearest the camera, for its hum. Null when none is about. */
  nearestBee: THREE.Vector3 | null = null;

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
      this.butterflies.push({ group, left: hinge, right, to: new THREE.Vector3(0, 14, 16), rest: 0, phase: Math.random() * 6, here: false, on: null });
    }
    const grain = grainTexture(kit, 55);
    const fur = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, bumpMap: grain, bumpScale: 2 });
    const film = new THREE.MeshStandardMaterial({ color: 0xe8eef2, transparent: true, opacity: 0.45, roughness: 0.3, side: THREE.DoubleSide, bumpMap: grain, bumpScale: 0.1, depthWrite: false });
    const bands: THREE.BufferGeometry[] = [];
    for (const [z, r, colour] of [[0.07, 0.055, 0x2a2018], [0.03, 0.07, 0xd89a20], [-0.02, 0.078, 0x2a2018], [-0.065, 0.066, 0xd89a20], [-0.1, 0.045, 0xe8e0cc]]) bands.push(tint(new THREE.SphereGeometry(r, 10, 8).scale(1, 1, 0.75).translate(0, 0, z), colour));
    const body = join(bands);
    const pane = (s: number) => new THREE.CircleGeometry(0.06, 10).scale(1.5, 0.8, 1).rotateX(-Math.PI / 2).translate(s * 0.09, 0.07, 0);
    const wings = join([pane(1), pane(-1)]);
    for (let i = 0; i < 3; i += 1) {
      const group = new THREE.Group();
      const bee = new THREE.Mesh(body, fur);
      bee.castShadow = true;
      const blur = new THREE.Mesh(wings, film);
      group.add(bee, blur);
      group.position.set(i * 4, 13, 14);
      group.visible = false;
      scene.add(group);
      this.bees.push({ group, wings: blur, to: new THREE.Vector3(i * 4, 13, 14), hover: 0, phase: i * 2.1 });
    }
  }

  reset(): void {
    this.visiting = 0;
    this.seedIn = 0;
    for (const b of this.bees) { b.group.position.set((Math.random() - 0.5) * 20, 13, 14); b.group.visible = false; }
    for (const b of this.butterflies) { b.group.position.set((Math.random() - 0.5) * 30, 14, 16); b.to.copy(b.group.position); b.here = false; b.rest = 0; b.on = null; }
  }

  /** `leave` is called when a butterfly has a seed to let go of. It returns false if there is no need of one. */
  update(dt: number, day: number, rain: number, night: number, u: number, v: number, camera: THREE.Vector3, plants: readonly Plant[], leave: (u: number, v: number, from: THREE.Vector3) => boolean): void {
    this.clock += dt;
    this.seedIn = Math.max(0, this.seedIn - dt);
    const wanted = rain > 0.15 || day > 0.93 ? 0 : Math.min(this.butterflies.length, Math.floor(this.flowers.opened / 10));
    this.visiting = 0;
    this.butterflies.forEach((b, i) => {
      const here = i < wanted;
      if (here !== b.here) { b.here = here; b.rest = 0; b.on = null; if (!here) b.to.set((i - 2.5) * 6, 15, 18); }
      const d = b.to.distanceTo(b.group.position);
      let flap = 0.5 + Math.sin(this.clock * 17 + b.phase) * 0.75;
      if (d < 0.12) {
        // Settled on a flower, wings opening and closing slowly.
        flap = 0.75 + Math.sin(this.clock * 1.6 + b.phase) * 0.55;
        b.rest -= dt;
        if (here && b.rest <= 0) {
          if (b.on && this.seedIn <= 0 && leave(b.on.u, b.on.v, b.group.position)) this.seedIn = SEEDS.butterfly;
          const next = this.flowers.visit(this.spot);
          if (next) { b.to.copy(this.spot); b.on = next; }
          b.rest = 3 + Math.random() * 6;
        }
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

    // Bees: one to each harebell in flower, going from bell to bell.
    this.nearestBee = null;
    const bells = rain > 0.15 || day > 0.9 ? [] : plants.filter((plant) => plant.kind === 'harebell' && plant.grown);
    this.bees.forEach((b, i) => {
      const plant = i < bells.length ? bells[i] : null;
      b.hover -= dt;
      if (!plant) b.to.set(i * 4 - 4, 14, 16);
      else if (b.hover <= 0) { b.hover = 1 + Math.random() * 1.6; b.to.copy(plant.at); b.to.x += (Math.random() - 0.5) * 1.1; b.to.y += 0.6 + Math.random() * 0.75; b.to.z += 0.25 + Math.random() * 0.45; }
      const far = b.to.distanceTo(b.group.position);
      if (plant) b.group.visible = true; else if (far < 1) b.group.visible = false;
      this.step.copy(b.to).sub(b.group.position);
      if (far > 0.05) b.group.rotation.y = ease(b.group.rotation.y, Math.atan2(this.step.x, this.step.z), 5, dt);
      b.group.position.addScaledVector(this.step, Math.min(1, dt * (far > 3 ? 0.9 : 2.6)));
      b.group.position.y += Math.sin(this.clock * 5 + b.phase) * 0.15 * dt;
      b.wings.rotation.z = Math.sin(this.clock * 70 + b.phase) * 0.35;
      if (b.group.visible && (!this.nearestBee || b.group.position.distanceTo(camera) < this.nearestBee.distanceTo(camera))) this.nearestBee = b.group.position;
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
    if (day > 0.9 && Math.random() < dt * (9 + plants.length * 2) * Math.min(1, (day - 0.9) * 14)) {
      const plant = plants.length > 0 && Math.random() < 0.65 ? plants[Math.floor(Math.random() * plants.length)] : null;
      if (plant) { this.spot.copy(plant.at); this.spot.x += (Math.random() - 0.5) * 1.8; this.spot.y += 0.3 + Math.random() * 1.3; this.spot.z += 0.3 + Math.random() * 0.9; } else pointAt(u + (Math.random() - 0.5) * 18, 1 + Math.random() * 8, 0.8 + Math.random() * 5, this.spot);
      p.emit({ x: this.spot.x, y: this.spot.y, z: this.spot.z, vx: (Math.random() - 0.5) * 0.5, vy: 0.12, vz: (Math.random() - 0.5) * 0.5, life: 3.5 + Math.random() * 2, size: 0.13, r: 1.5, g: 1.9, b: 0.45, lift: 0.02, drag: 0.1 });
    }
  }
}
