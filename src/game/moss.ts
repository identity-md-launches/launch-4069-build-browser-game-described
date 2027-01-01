// The stone wall and the moss on it: one sheet of stone, thousands of small
// tufts that stand up where the moss has reached, and the player, the bright
// cushion the patch grows from.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import type { Growth } from './growth';
import { ease, makeRng, Noise, smooth } from './noise';
import { leaf, Mesher, spike, stand, tint } from './shapes';
import { alongAt, HALF_U, pointAt, RELIEF_U, RELIEF_V, reliefAt, rideAt, slopeAt, stoneAt, V_END, V_PLAY, type StonePoint } from './stonework';
import { grainTexture, shadePatch, wallMaps } from './textures';
import { DRIPS, U_PLAY, V_LOW } from './tuning';

/** Values shared by the shaders of everything that grows on the wall. */
export interface Living {
  uGrow: { value: THREE.Texture };
  uFuzz: { value: THREE.Texture };
  uTime: { value: number };
  /** 0 dry, 1 soaked. */
  uWet: { value: number };
  /** Where the player is, and in w how far its nearness is felt. */
  uHeart: { value: THREE.Vector4 };
  /** A ring of light running out through the moss: where from, and in w how far it has got. */
  uRing: { value: THREE.Vector4 };
  uRingLight: { value: THREE.Color };
}

const LENGTHS = 10;

export function buildWall(kit: Kit, scene: THREE.Scene, living: Living): void {
  const { map, bump } = wallMaps(kit);
  const w = RELIEF_U + 1;
  const pos = new Float32Array(w * (RELIEF_V + 1) * 3);
  const uv = new Float32Array(w * (RELIEF_V + 1) * 2);
  // Cut into lengths, so the parts out of view are not drawn.
  const index: number[][] = [];
  for (let i = 0; i < LENGTHS; i += 1) index.push([]);
  const at = new THREE.Vector3();
  for (let j = 0; j <= RELIEF_V; j += 1) {
    for (let i = 0; i <= RELIEF_U; i += 1) {
      const u = (i / RELIEF_U) * 2 * HALF_U - HALF_U;
      const v = (j / RELIEF_V) * V_END;
      const k = j * w + i;
      pointAt(u, v, reliefAt(u, v), at);
      pos[k * 3] = at.x; pos[k * 3 + 1] = at.y; pos[k * 3 + 2] = at.z;
      uv[k * 2] = i / RELIEF_U; uv[k * 2 + 1] = j / RELIEF_V;
      if (i < RELIEF_U && j < RELIEF_V) index[Math.floor((i / RELIEF_U) * LENGTHS)].push(k, k + 1, k + w, k + 1, k + w + 1, k + w);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geometry.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  geometry.setIndex(index.flat());
  geometry.computeVertexNormals();
  const material = new THREE.MeshStandardMaterial({ map, bumpMap: bump, bumpScale: 2.2, roughness: 0.93 });
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uGrow = living.uGrow;
    shader.uniforms.uFuzz = living.uFuzz;
    shader.uniforms.uWet = living.uWet;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vRock;\nvarying vec3 vRockFace;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvRock = position;\nvRockFace = normal;');
    // On the steep sides of a stone the painted sheet would smear, so there it is
    // blurred out and grain laid on from the side takes over.
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
uniform sampler2D uGrow;
uniform sampler2D uFuzz;
uniform float uWet;
varying vec3 vRock;
varying vec3 vRockFace;
float gritAt(vec3 p, vec3 weight) { return texture2D(uFuzz, p.yz).r * weight.x + texture2D(uFuzz, p.xz).r * weight.y + texture2D(uFuzz, p.xy).r * weight.z; }`)
      .replace('#include <map_fragment>', `
vec3 rockFace = normalize(vRockFace);
vec3 flatFace = normalize(mix(normalize(vec3(-vRock.x, 0.0, 30.0 - vRock.z)), vec3(0.0, 1.0, 0.0), smoothstep(9.1, 9.9, vRock.y)));
float steep = smoothstep(0.12, 0.5, 1.0 - dot(rockFace, flatFace));
diffuseColor *= texture2D(map, vMapUv, steep * 4.0);
vec3 weight = pow(abs(rockFace), vec3(3.0));
weight /= weight.x + weight.y + weight.z;
float grit = gritAt(vRock * 0.45, weight);
// Close to, a second and finer grain with pits in it, so the stone never goes soft.
float closeTo = 1.0 - smoothstep(7.0, 20.0, length(vViewPosition));
float fine = gritAt(vRock * 1.15 + 0.37, weight);
float pits = smoothstep(0.36, 0.2, fine);
diffuseColor.rgb *= mix(1.0, 0.45 + grit * 1.1, 0.35 + steep * 0.65) * mix(1.0, (0.62 + fine * 0.78) * (1.0 - pits * 0.28), closeTo);
vec4 grown = texture2D(uGrow, vMapUv);
float fuzz = texture2D(uFuzz, vMapUv * vec2(38.0, 14.0)).r;
float mossy = smoothstep(0.22, 0.62, grown.r + (fuzz - 0.5) * 0.45);
vec3 felt = mix(vec3(0.022, 0.042, 0.010), vec3(0.085, 0.150, 0.026), fuzz);
diffuseColor.rgb = mix(diffuseColor.rgb, felt, mossy);
float soaked = clamp(max(grown.g, uWet * 0.75), 0.0, 1.0) * (1.0 - mossy);
diffuseColor.rgb *= 1.0 - soaked * 0.5;`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
roughnessFactor = mix(mix(roughnessFactor, 1.0, mossy), 0.3, soaked);`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
float relief = (fine - pits * 0.35) * closeTo * (1.0 - mossy * 0.5);
normal = perturbNormalArb(-vViewPosition, normal, vec2(dFdx(relief), dFdy(relief)) * 0.16, faceDirection);`);
  };
  const box = new THREE.Box3();
  for (const part of index) {
    const length = new THREE.BufferGeometry();
    for (const name of ['position', 'normal', 'uv']) length.setAttribute(name, geometry.getAttribute(name));
    length.setIndex(part);
    box.makeEmpty();
    for (const k of part) box.expandByPoint(at.fromArray(pos, k * 3));
    length.boundingSphere = box.getBoundingSphere(new THREE.Sphere());
    const wall = new THREE.Mesh(length, material);
    wall.castShadow = true;
    wall.receiveShadow = true;
    scene.add(wall);
  }
}

const ROOT = new THREE.Color(0.05, 0.085, 0.018);
const TIP = new THREE.Color(0.3, 0.55, 0.1);

function tuft(seed: number, leaves: number, reach: number): THREE.BufferGeometry {
  const rand = makeRng(seed);
  const m = new Mesher();
  const base = new THREE.Vector3();
  const along = new THREE.Vector3();
  const tip = new THREE.Color();
  for (let i = 0; i < leaves; i += 1) {
    const a = i * 2.4 + rand() * 0.5;
    const d = Math.sqrt((i + 0.4) / leaves);
    base.set(Math.cos(a) * d * 0.15, -0.05, Math.sin(a) * d * 0.15);
    along.set(Math.cos(a) * d * 0.95, 1, Math.sin(a) * d * 0.95).normalize();
    tip.copy(TIP).multiplyScalar(0.75 + rand() * 0.5);
    spike(m, base, along, reach * (1.05 - d * 0.35) * (0.8 + rand() * 0.4), 0.036, ROOT, tip);
  }
  return m.build();
}

/** Everything the tufts and the cushion's leaves share. */
function mossMaterial(kit: Kit): THREE.MeshStandardMaterial {
  const grain = grainTexture(kit, 6, 32);
  return new THREE.MeshStandardMaterial({ vertexColors: true, bumpMap: grain, bumpScale: 0.6, roughness: 0.82, side: THREE.DoubleSide });
}

export class Carpet {
  private patches: Array<{ mesh: THREE.InstancedMesh; spots: Array<[number, number]> }> = [];
  private lookIn = 0;

  constructor(kit: Kit, scene: THREE.Scene, living: Living, private growth: Growth) {
    const step = 0.175;
    const rand = makeRng(77);
    const spots: Array<[number, number]> = [];
    for (let v = V_LOW - 0.5; v < V_PLAY + 0.45; v += step) {
      for (let u = -U_PLAY - 0.6; u < U_PLAY + 0.6; u += step) {
        const spot: [number, number] = [u + (rand() - 0.5) * step * 1.3, v + (rand() - 0.5) * step * 1.3];
        // The pools stay open: no moss stands in the water.
        if (DRIPS.some((d) => Math.abs(spot[0] - d.u) < 0.5 && Math.abs(spot[1] - d.v) < 0.22)) continue;
        spots.push(spot);
      }
    }
    // In no order, so drawing only the first part of them thins the moss evenly.
    for (let i = spots.length - 1; i > 0; i -= 1) {
      const j = Math.floor(rand() * (i + 1));
      const s = spots[i]; spots[i] = spots[j]; spots[j] = s;
    }
    const shape = tuft(5, 9, 0.225);
    const material = mossMaterial(kit);
    material.onBeforeCompile = (shader) => {
      shader.uniforms.uGrow = living.uGrow;
      shader.uniforms.uTime = living.uTime;
      shader.uniforms.uHeart = living.uHeart;
      shader.uniforms.uWet = living.uWet;
      shader.uniforms.uRing = living.uRing;
      shader.uniforms.uRingLight = living.uRingLight;
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', `#include <common>
attribute vec3 aCell;
uniform sampler2D uGrow;
uniform float uTime;
uniform vec4 uHeart;
uniform vec4 uRing;
varying float vNear;
varying float vRing;`)
        .replace('#include <begin_vertex>', `#include <begin_vertex>
float grown = texture2D(uGrow, aCell.xy).r;
float stands = smoothstep(aCell.z, aCell.z + 0.4, grown);
vec3 rooted = instanceMatrix[3].xyz;
vNear = 1.0 - smoothstep(0.3, uHeart.w, distance(rooted, uHeart.xyz));
vRing = smoothstep(1.1, 0.0, abs(distance(rooted, uRing.xyz) - uRing.w)) * step(0.01, uRing.w);
transformed *= stands * (1.0 + vNear * 0.4 + vRing * 0.22);
vRing *= smoothstep(0.02, 0.2, position.y);
transformed.xz += vec2(sin(uTime * 1.1 + rooted.x * 1.7 + rooted.y), cos(uTime * 0.9 + rooted.y * 2.1)) * 0.05 * transformed.y;`);
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', `#include <common>
uniform float uWet;
uniform vec3 uRingLight;
varying float vNear;
varying float vRing;`)
        .replace('#include <color_fragment>', `#include <color_fragment>
diffuseColor.rgb *= (1.0 + vNear * 0.55) * mix(vec3(1.0), vec3(0.78, 0.98, 0.8), uWet);`)
        .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.45, uWet);`)
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
totalEmissiveRadiance += uRingLight * vRing;`);
    };
    const hue = new Noise(128, 6, 4, 91);
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const spin = new THREE.Quaternion();
    const at = new THREE.Vector3();
    const n = new THREE.Vector3();
    const f = new THREE.Vector3();
    const s = new THREE.Vector3();
    const c = new THREE.Color();
    const stone: StonePoint = { height: 0, body: 0, tone: 0, warm: 0, hollow: false };
    const y = new THREE.Vector3(0, 1, 0);
    // Sorted into patches of wall. A patch with no moss yet, or out of view, costs nothing to draw.
    const ACROSS = 16;
    const UP = 3;
    const sorted: Array<Array<[number, number]>> = [];
    for (let i = 0; i < ACROSS * UP; i += 1) sorted.push([]);
    for (const spot of spots) {
      const a = Math.min(ACROSS - 1, Math.max(0, Math.floor(((spot[0] + HALF_U) / (2 * HALF_U)) * ACROSS)));
      const b = Math.min(UP - 1, Math.max(0, Math.floor((spot[1] / (V_PLAY + 0.5)) * UP)));
      sorted[b * ACROSS + a].push(spot);
    }
    for (const patch of sorted) {
      if (patch.length === 0) continue;
      const geometry = new THREE.BufferGeometry();
      for (const name of ['position', 'normal', 'color', 'uv']) geometry.setAttribute(name, shape.getAttribute(name));
      geometry.setIndex(shape.getIndex());
      const cells = new Float32Array(patch.length * 3);
      const mesh = new THREE.InstancedMesh(geometry, material, patch.length);
      mesh.receiveShadow = true;
      patch.forEach(([u, v], i) => {
        stoneAt(u, v, stone);
        pointAt(u, v, reliefAt(u, v), at);
        slopeAt(u, v, 0.1, n);
        n.y += 0.22; // moss leans up toward the light
        n.normalize();
        stand(q, n, alongAt(u, f));
        q.multiply(spin.setFromAxisAngle(y, rand() * Math.PI * 2));
        const size = 0.75 + rand() * 0.6 + (1 - stone.body) * 0.25;
        s.set(size * 1.15, size * (0.7 + rand() * 0.6), size * 1.15);
        mesh.setMatrixAt(i, m.compose(at, q, s));
        const h = hue.at(u * 0.12, v * 0.12);
        c.setRGB(0.5 + h * 0.85, 0.82 + (h - 0.5) * 0.45, 0.7 + (1 - h) * 0.7).multiplyScalar(0.85 + rand() * 0.3);
        mesh.setColorAt(i, c);
        cells[i * 3] = (u + HALF_U) / (2 * HALF_U);
        cells[i * 3 + 1] = v / V_END;
        cells[i * 3 + 2] = 0.1 + rand() * 0.45;
      });
      geometry.setAttribute('aCell', new THREE.InstancedBufferAttribute(cells, 3));
      mesh.computeBoundingSphere();
      mesh.visible = false;
      scene.add(mesh);
      this.patches.push({ mesh, spots: patch });
    }
  }

  /** Shows the patches moss has reached, with fewer tufts at the lower quality settings. */
  update(dt: number, quality: Kit['quality'], eye: THREE.Vector3, detail: number): void {
    this.lookIn -= dt;
    if (this.lookIn > 0) return;
    this.lookIn = 0.15;
    const share = (quality === 'high' ? 1 : quality === 'medium' ? 0.72 : 0.42) * detail;
    for (const p of this.patches) {
      p.mesh.visible = p.spots.some(([u, v]) => this.growth.at(u, v) > 0.02);
      // The further off a patch is, the smaller its tufts are on screen and the fewer it needs.
      const far = p.mesh.boundingSphere ? p.mesh.boundingSphere.center.distanceTo(eye) : 0;
      p.mesh.count = Math.floor(p.spots.length * share * (1 - 0.55 * smooth(9, 26, far)));
    }
  }
}

const v0 = new THREE.Vector3();
const v1 = new THREE.Vector3();
const v2 = new THREE.Vector3();
const c0 = new THREE.Color();

/** A dome of moss leaves. `open` leaves off the half toward +z, for a hood. */
export function mossDome(radius: number, height: number, leaves: number, length: number, seed: number, open: boolean): THREE.BufferGeometry {
  const rand = makeRng(seed);
  const m = new Mesher();
  for (let i = 0; i < leaves; i += 1) {
    const a = i * 2.39996;
    const up = 1 - (i + 0.5) / leaves;
    const flat = Math.sqrt(1 - up * up);
    v0.set(Math.cos(a) * flat, up, Math.sin(a) * flat);
    if (open && v0.z > 0.12) continue;
    v1.set(v0.x * radius, v0.y * height, v0.z * radius).multiplyScalar(0.9);
    v2.copy(v0).add(p0.set((rand() - 0.5) * 0.7, 0.25 + (rand() - 0.5) * 0.4, (rand() - 0.5) * 0.7)).normalize();
    c0.copy(TIP).multiplyScalar(0.8 + rand() * 0.6 + up * 0.35);
    spike(m, v1, v2, length * (0.75 + rand() * 0.5), 0.034, ROOT, c0);
  }
  return m.build();
}
const p0 = new THREE.Vector3();

/** An arching fern frond along +z, its leaflets in pairs, `broad` of their length wide. */
export function frond(into: Mesher, turn: number, length: number, lift: number, colour: THREE.Color, pairs = 11, broad = 0.2): void {
  const dir = new THREE.Vector3(Math.sin(turn), 0, Math.cos(turn));
  const wide = new THREE.Vector3(dir.z, 0, -dir.x);
  const at = new THREE.Vector3();
  const face = new THREE.Vector3();
  const along = new THREE.Vector3();
  for (let i = 1; i <= pairs; i += 1) {
    const t = i / pairs;
    at.copy(dir).multiplyScalar(length * t).setY(lift * Math.sin(t * 2.5));
    face.set(0, 1, 0).addScaledVector(dir, 0.3 + t * 0.5).normalize();
    const size = length * 0.3 * Math.sin(Math.PI * (0.18 + t * 0.8)) + 0.02;
    for (const s of [-1, 1]) {
      along.copy(wide).multiplyScalar(s).addScaledVector(dir, 0.45).normalize();
      leaf(into, at.clone(), along.clone(), face.clone(), size, size * broad, 0.35, colour, 2);
    }
  }
}

/** The player: a bright cushion of moss with two dewdrops that look where it is going. */
export class Heart {
  readonly group = new THREE.Group();
  private body = new THREE.Group();
  private stalks: THREE.Group[] = [];
  private eyes: THREE.Mesh[] = [];
  private forward = new THREE.Vector3(1, 0, 0);
  private normal = new THREE.Vector3(0, 0, 1);
  private want = new THREE.Vector3();
  private clock = 0;
  private puff = 0;
  private blinkIn = 3;
  private pods: THREE.Mesh[] = [];
  private cap: THREE.MeshStandardMaterial;
  private ripe = 0;

  constructor(kit: Kit, scene: THREE.Scene) {
    const leaves = mossMaterial(kit);
    // A little brighter than any moss around it, by day and by night.
    leaves.color.setRGB(1.62, 1.46, 1.15);
    leaves.emissive.setRGB(0.02, 0.036, 0.005);
    this.group.scale.setScalar(1.14);
    const cushion = new THREE.Mesh(mossDome(0.5, 0.42, 330, 0.24, 21, false), leaves);
    cushion.castShadow = true;
    cushion.receiveShadow = true;
    this.body.add(cushion);
    const core = new THREE.Mesh(tint(new THREE.SphereGeometry(0.47, 20, 12).scale(1, 0.84, 1), new THREE.Color(0.06, 0.1, 0.02)), leaves);
    this.body.add(core);
    const red = new THREE.MeshStandardMaterial({ color: 0xa4482a, roughness: 0.5, bumpMap: grainTexture(kit, 7), bumpScale: 0.4 });
    this.cap = new THREE.MeshStandardMaterial({ color: 0xd9a24a, roughness: 0.45, bumpMap: grainTexture(kit, 8), bumpScale: 0.4, emissive: 0xffa020, emissiveIntensity: 0 });
    const rand = makeRng(12);
    for (let i = 0; i < 7; i += 1) {
      const stalk = new THREE.Group();
      const a = i * 2.4;
      const d = 0.08 + 0.2 * Math.sqrt(i / 7);
      stalk.position.set(Math.cos(a) * d, 0.36, Math.sin(a) * d - 0.06);
      const height = 0.34 + rand() * 0.22;
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.012, height, 5).translate(0, height / 2, 0), red);
      const pod = new THREE.Mesh(new THREE.CapsuleGeometry(0.03, 0.05, 4, 8).rotateX(0.7), this.cap);
      pod.position.set(0, height + 0.02, 0.02);
      this.pods.push(pod);
      stem.castShadow = true;
      pod.castShadow = true;
      stalk.add(stem, pod);
      this.stalks.push(stalk);
      this.body.add(stalk);
    }
    // The eyes are dew: near-black pools that catch the sky.
    const dew = new THREE.MeshPhysicalMaterial({ color: 0x10170c, roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.12, envMapIntensity: 4, bumpMap: grainTexture(kit, 9), bumpScale: 0.02 });
    const glint = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.8 });
    for (const s of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.088, 18, 14), dew);
      eye.position.set(s * 0.16, 0.36, 0.45);
      const spark = new THREE.Mesh(new THREE.SphereGeometry(0.02, 8, 6), glint);
      spark.position.set(0.028, 0.04, 0.066);
      eye.add(spark);
      this.eyes.push(eye);
      this.body.add(eye);
    }
    this.group.add(this.body, shadePatch(kit, 1.05, 0.6));
    scene.add(this.group);
  }

  /** How ripe the spore caps are, 0 to 1. They fill out, then glow. */
  ripen(amount: number): void { this.ripe = amount; }

  /** Turns it at once to face a way. */
  face(way: THREE.Vector3): void { this.forward.copy(way).normalize(); }

  /** A soft swell, for drinking, blooming and finding. */
  swell(amount: number): void { this.puff = Math.min(1, this.puff + amount); }

  update(dt: number, u: number, v: number, heading: THREE.Vector3, speed: number, still: boolean, resting: boolean): void {
    this.clock += dt;
    pointAt(u, v, rideAt(u, v) + 0.02, this.group.position);
    slopeAt(u, v, 0.5, this.want);
    this.normal.lerp(this.want, 1 - Math.exp(-dt * 6)).normalize();
    if (speed > 0.05 || resting) this.forward.lerp(heading, 1 - Math.exp(-dt * (resting ? 1.8 : 5))).normalize();
    stand(this.group.quaternion, this.normal, this.forward);
    this.puff = Math.max(0, this.puff - dt * 1.4);
    const breath = Math.sin(this.clock * 1.7) * 0.02;
    const step = still ? 0 : Math.sin(this.clock * 7) * 0.05 * Math.min(1, speed);
    const swell = Math.sin(Math.min(1, this.puff) * Math.PI) * 0.16;
    this.body.scale.set(1 + breath - step * 0.6 + swell, 1 - breath + step + swell, 1 + breath + step * 0.8 + swell);
    this.stalks.forEach((stalk, i) => {
      stalk.rotation.x = -Math.min(1, speed / 3) * 0.32 + Math.sin(this.clock * 1.9 + i) * 0.07;
      stalk.rotation.z = Math.cos(this.clock * 1.5 + i * 1.7) * 0.08;
    });
    const full = this.ripe >= 1;
    this.cap.emissiveIntensity = ease(this.cap.emissiveIntensity, full ? (still ? 0.6 : 0.6 + Math.sin(this.clock * 3.2) * 0.3) : 0, 5, dt);
    for (const pod of this.pods) pod.scale.setScalar(ease(pod.scale.x, full ? 1.6 : 0.45 + this.ripe * 0.8, 6, dt));
    this.blinkIn -= dt;
    if (this.blinkIn < -0.13) this.blinkIn = 2.4 + Math.random() * 4;
    for (const eye of this.eyes) eye.scale.y = this.blinkIn < 0 ? 0.12 : 1;
  }
}

/** Ferns that were on the wall before you, rooted in its joints. */
export function plantFerns(kit: Kit, scene: THREE.Scene): void {
  const m = new Mesher();
  const colour = new THREE.Color(0.16, 0.34, 0.07);
  for (let i = 0; i < 7; i += 1) frond(m, (i / 7) * Math.PI * 2 + (i % 2) * 0.3, 1.15 + (i % 3) * 0.2, 0.5 + (i % 2) * 0.18, colour);
  const geometry = m.build();
  const material = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7, side: THREE.DoubleSide, bumpMap: grainTexture(kit, 14, 32), bumpScale: 0.5 });
  const rand = makeRng(616);
  const spots: Array<[number, number, number]> = [];
  const stone: StonePoint = { height: 0, body: 0, tone: 0, warm: 0, hollow: false };
  for (let tries = 0; tries < 9000 && spots.length < 34; tries += 1) {
    const u = (rand() * 2 - 1) * U_PLAY;
    const v = 0.4 + rand() * 8.2;
    stoneAt(u, v, stone);
    if (stone.body > 0.15 || stone.height > 0.1 || (Math.abs(u) < 2 && v < 5)) continue;
    if (spots.some(([a, b]) => Math.hypot(a - u, b - v) < 2.4)) continue;
    spots.push([u, v, 0.45 + rand() * 0.5]);
  }
  const mesh = new THREE.InstancedMesh(geometry, material, spots.length);
  const matrix = new THREE.Matrix4();
  const at = new THREE.Vector3();
  const n = new THREE.Vector3();
  const f = new THREE.Vector3();
  const q = new THREE.Quaternion();
  spots.forEach(([u, v, size], i) => {
    pointAt(u, v, reliefAt(u, v) + 0.04, at);
    slopeAt(u, v, 0.5, n);
    n.y += 0.5;
    stand(q, n.normalize(), alongAt(u, f));
    matrix.compose(at, q, f.set(size, size, size));
    mesh.setMatrixAt(i, matrix);
  });
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  scene.add(mesh);
}
