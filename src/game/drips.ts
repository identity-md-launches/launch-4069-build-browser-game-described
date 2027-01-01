// The drips: where water comes out of the wall, falls, and lands on a ledge.
// Each is a slow tick until moss reaches it. Then the pool brims, the drip
// quickens and moss spreads all around it.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import type { Growth } from './growth';
import { ease, smooth } from './noise';
import type { Particles } from './particles';
import { stand, tint } from './shapes';
import { alongAt, outAt, pointAt, reliefAt } from './stonework';
import { barkTexture, grainTexture, wrapAlong } from './textures';
import { DRIPS, type DripPlace } from './tuning';

/** The ripple on a pool: x is how long ago a drop fell, 0 to 1, y how hard it rains, z a clock. */
interface Ripple { value: THREE.Vector3 }

// Dark and clear in the middle, pale and thin at the rim, with rings running out from each drop.
function poolMaterial(base: THREE.MeshPhysicalMaterial, ripple: Ripple): THREE.MeshPhysicalMaterial {
  const material = base.clone();
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uRipple = ripple;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec2 vPool;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvPool = position.xz / vec2(0.504, 0.357);');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec2 vPool;\nuniform vec3 uRipple;')
      .replace('#include <color_fragment>', `#include <color_fragment>
float rim = length(vPool);
diffuseColor.rgb = mix(vec3(0.012, 0.034, 0.03), vec3(0.1, 0.15, 0.11), smoothstep(0.55, 1.0, rim));
diffuseColor.a = mix(0.94, 0.45, smoothstep(0.7, 1.0, rim));`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
float front = uRipple.x * 1.25;
float waves = sin((rim - front) * 30.0) * exp(-abs(rim - front) * 5.0) * (1.0 - uRipple.x) * step(rim, front + 0.25);
float stir = sin(vPool.x * 9.0 + uRipple.z * 1.7) * sin(vPool.y * 11.0 - uRipple.z * 1.3) * 0.12;
float patter = sin(vPool.x * 31.0 + uRipple.z * 13.0) * sin(vPool.y * 29.0 - uRipple.z * 11.0) * uRipple.y * 0.45;
float lift = (waves * 0.8 + stir + patter) * 0.02;
normal = perturbNormalArb(-vViewPosition, normal, vec2(dFdx(lift), dFdy(lift)), faceDirection);`);
  };
  return material;
}

const GRAVITY = 13;

interface Drip {
  place: DripPlace;
  mouth: THREE.Vector3;
  pool: THREE.Vector3;
  water: THREE.Mesh;
  ring: THREE.Mesh;
  ringMaterial: THREE.MeshStandardMaterial;
  drop: THREE.Mesh;
  fall: number;
  timer: number;
  ringAge: number;
  ripple: Ripple;
  /** 0 to 1: how much of the first drink has been taken. */
  drunk: number;
  awake: boolean;
  bloomed: number;
}

export class Drips {
  readonly list: Drip[] = [];
  awake = 0;

  constructor(kit: Kit, scene: THREE.Scene, private growth: Growth, private particles: Particles, private onLand: (index: number, at: THREE.Vector3, awake: boolean) => void) {
    const grain = grainTexture(kit, 61);
    const iron = new THREE.MeshStandardMaterial({ color: 0x5c4634, metalness: 0.65, roughness: 0.62, bumpMap: grain, bumpScale: 2 });
    const root = new THREE.MeshStandardMaterial({ map: barkTexture(kit, 62), bumpMap: grain, bumpScale: 1.5, roughness: 0.9 });
    const lime = new THREE.MeshStandardMaterial({ color: 0xb9b19a, roughness: 0.5, bumpMap: grain, bumpScale: 1.5 });
    const water = new THREE.MeshPhysicalMaterial({ color: 0x5f7f86, roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.2, transparent: true, opacity: 0.8, envMapIntensity: 2.2, bumpMap: grain, bumpScale: 0.15 });
    const still = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.05, transparent: true, envMapIntensity: 2.2, bumpMap: grain, bumpScale: 0.08 });
    const along = new THREE.Vector3();
    const out = new THREE.Vector3();
    const upward = new THREE.Vector3(0, 1, 0);
    for (const place of DRIPS) {
      alongAt(place.u, along);
      outAt(place.u, out);
      const pool = pointAt(place.u, place.v, 0.46, new THREE.Vector3());
      pool.y += 0.07;
      const mouth = pointAt(place.u, place.from, reliefAt(place.u, place.from), new THREE.Vector3());
      // Drops fall straight down, so the mouth reaches out over the pool.
      const reach = new THREE.Vector3(pool.x, place.from, pool.z);
      const source = new THREE.Group();
      if (place.kind === 'spout') {
        const back = mouth.clone().addScaledVector(out, -0.4);
        const path = new THREE.QuadraticBezierCurve3(back, back.clone().lerp(reach, 0.8).setY(place.from + 0.16), reach);
        source.add(new THREE.Mesh(new THREE.TubeGeometry(path, 14, 0.13, 12), iron));
        const lip = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.03, 8, 20), iron);
        lip.position.copy(reach);
        lip.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), path.getTangent(1));
        source.add(lip);
      } else if (place.kind === 'root') {
        for (let i = 0; i < 4; i += 1) {
          const s = i - 1.5;
          const from = mouth.clone().addScaledVector(along, s * 0.34).addScaledVector(out, -0.3).add(new THREE.Vector3(0, 0.35 + Math.abs(s) * 0.2, 0));
          const to = i === 1 ? reach.clone() : reach.clone().addScaledVector(along, s * 0.4).addScaledVector(out, -0.12).add(new THREE.Vector3(0, -0.25 - i * 0.12, 0));
          const middle = from.clone().lerp(to, 0.45).addScaledVector(out, 0.35).add(new THREE.Vector3(0, 0.25, 0));
          source.add(new THREE.Mesh(wrapAlong(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(from, middle, to), 18, 0.065 - i * 0.007, 8), 2, 1), root));
        }
      } else {
        // A crack with a lip of lime the water has been building for a hundred years.
        for (let i = 0; i < 4; i += 1) {
          const cone = new THREE.Mesh(new THREE.ConeGeometry(0.13 - i * 0.02, 0.42 - i * 0.07, 9).rotateX(Math.PI).translate(0, -0.12, 0), lime);
          cone.position.copy(reach).addScaledVector(along, (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 0.17).addScaledVector(out, i === 0 ? 0 : -0.12);
          cone.position.y += 0.26;
          source.add(cone);
        }
      }
      source.traverse((o) => { o.castShadow = true; o.receiveShadow = true; });
      scene.add(source);

      const ripple: Ripple = { value: new THREE.Vector3(1, 0, Math.random() * 9) };
      const surface = new THREE.Mesh(new THREE.SphereGeometry(0.42, 32, 12).scale(1.2, 0.14, 0.85), poolMaterial(still, ripple));
      surface.position.copy(pool);
      stand(surface.quaternion, upward, out);
      surface.receiveShadow = true;
      scene.add(surface);
      const drop = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8).scale(1, 1.5, 1), water);
      drop.position.copy(reach);
      drop.castShadow = true;
      scene.add(drop);
      const ringMaterial = new THREE.MeshStandardMaterial({ color: 0xe6f2f0, transparent: true, opacity: 0, roughness: 0.2, depthWrite: false, bumpMap: grain, bumpScale: 0.1 });
      const ring = new THREE.Mesh(tint(new THREE.TorusGeometry(0.2, 0.012, 6, 28).rotateX(Math.PI / 2), 0xffffff), ringMaterial);
      ring.position.copy(pool).setY(pool.y + 0.055);
      scene.add(ring);
      this.list.push({ place, mouth: reach, pool, water: surface, ring, ringMaterial, drop, fall: -1, timer: Math.random() * 2, ringAge: 1, ripple, drunk: 0, awake: false, bloomed: 0 });
    }
  }

  reset(): void {
    this.awake = 0;
    for (const d of this.list) { d.awake = false; d.drunk = 0; d.bloomed = 0; d.water.scale.setScalar(0.6); }
  }

  /** The drip the point is close enough to drink from, or -1. */
  near(u: number, v: number): number {
    for (let i = 0; i < this.list.length; i += 1) {
      const p = this.list[i].place;
      if (Math.hypot(p.u - u, (p.v - 0.1 - v) * 0.85) < 1.35) return i;
    }
    return -1;
  }

  wake(index: number): void {
    const d = this.list[index];
    if (d.awake) return;
    d.awake = true;
    this.awake += 1;
  }

  update(dt: number, rain: number): void {
    this.list.forEach((d, i) => {
      if (!d.awake) d.drunk = Math.max(0, d.drunk - dt * 0.12);
      if (d.awake && d.bloomed < 1) {
        // Moss runs out from a drip it has found, over about half a minute.
        d.bloomed = Math.min(1, d.bloomed + dt / 26);
        this.growth.spread(d.place.u, d.place.v - 0.2, 1.1 + smooth(0, 1, d.bloomed) * 1.7);
      }
      const size = ease(d.water.scale.x, d.awake ? 1.15 : 0.7, 1.2, dt);
      d.water.scale.setScalar(size);
      if (d.fall < 0) {
        d.timer -= dt;
        const every = (d.awake ? 1.15 : 2.6) / (1 + rain * 0.8);
        const swell = Math.max(0.05, 1 - Math.max(0, d.timer) / every);
        d.drop.position.copy(d.mouth).setY(d.mouth.y - 0.04 - swell * 0.05);
        d.drop.scale.setScalar(swell);
        if (d.timer <= 0) { d.fall = 0; d.timer = every * (0.92 + (i % 3) * 0.08); }
      } else {
        d.fall += dt;
        const y = d.mouth.y - 0.09 - 0.5 * GRAVITY * d.fall * d.fall;
        d.drop.scale.set(0.85, 1.25, 0.85);
        d.drop.position.y = y;
        if (y <= d.pool.y + 0.05) {
          d.fall = -1;
          d.ringAge = 0;
          this.onLand(i, d.pool, d.awake);
          for (let k = 0; k < (d.awake ? 7 : 3); k += 1) {
            const a = Math.random() * Math.PI * 2;
            this.particles.emit({ x: d.pool.x, y: d.pool.y + 0.08, z: d.pool.z, vx: Math.cos(a) * 0.8, vy: 1.5 + Math.random(), vz: Math.sin(a) * 0.8, life: 0.42, size: 0.035, r: 0.7, g: 0.85, b: 0.9, lift: -9 });
          }
        }
      }
      d.ripple.value.set(d.ringAge, rain, d.ripple.value.z + dt);
      if (d.ringAge < 1) {
        d.ringAge = Math.min(1, d.ringAge + dt * 1.5);
        d.ring.scale.set(0.3 + d.ringAge * 1.5, 1, 0.3 + d.ringAge * 1.2);
        d.ringMaterial.opacity = (1 - d.ringAge) * 0.6;
      }
    });
  }
}
