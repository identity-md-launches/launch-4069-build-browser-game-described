// What the wall stands in: a meadow with long grass at its foot, an old tree at
// one end and a gate pier at the other, trees and hills, and a cottage whose
// window lights at dusk.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { makeRng, Noise } from './noise';
import { join, leaf, lump, Mesher, tint } from './shapes';
import { alongAt, outAt, pointAt, RADIUS } from './stonework';
import { barkTexture, dressedTexture, foliageTexture, grainTexture, meadowTexture, shadePatch, thatchTexture, wrapAlong } from './textures';

export interface Garden {
  /** `night` lights the cottage windows. `quality` and `detail` set how thickly things grow. */
  update(dt: number, night: number, wind: number, quality: Kit['quality'], detail: number): void;
}

const ground = new Noise(128, 5, 3, 501);
const heightAt = (x: number, z: number): number => {
  const far = Math.max(0, Math.hypot(x, z - 10) - 26);
  return (ground.at(x * 0.012, z * 0.012) - 0.5) * Math.min(5, far * 0.12) - 0.05;
};

/**
 * Many of one small thing, sorted into squares of ground so that the squares out of view are not drawn.
 * `put` takes them one at a time in any order; `thin` draws only a share of each square.
 */
class Scatter {
  private places = new Map<string, Array<{ matrix: THREE.Matrix4; colour: THREE.Color }>>();
  private meshes: THREE.InstancedMesh[] = [];

  constructor(private shape: THREE.BufferGeometry, private material: THREE.Material, private square = 18) {}

  put(matrix: THREE.Matrix4, colour: THREE.Color): void {
    const key = `${Math.floor(matrix.elements[12] / this.square)},${Math.floor(matrix.elements[14] / this.square)}`;
    const list = this.places.get(key) ?? [];
    list.push({ matrix: matrix.clone(), colour: colour.clone() });
    this.places.set(key, list);
  }

  build(scene: THREE.Scene): void {
    for (const list of this.places.values()) {
      const mesh = new THREE.InstancedMesh(this.shape, this.material, list.length);
      list.forEach((one, i) => { mesh.setMatrixAt(i, one.matrix); mesh.setColorAt(i, one.colour); });
      mesh.receiveShadow = true;
      mesh.computeBoundingSphere();
      scene.add(mesh);
      this.meshes.push(mesh);
    }
    this.places.clear();
  }

  thin(share: number): void { for (const mesh of this.meshes) mesh.count = Math.ceil(mesh.instanceMatrix.count * Math.min(1, share)); }
}

export function buildGarden(kit: Kit, scene: THREE.Scene): Garden {
  const rand = makeRng(90);
  const grain = grainTexture(kit, 91, 32);
  const bark = barkTexture(kit, 92);
  const foliage = foliageTexture(kit, 93);
  foliage.repeat.set(3, 2);
  const dressed = dressedTexture(kit, 94);
  const at = new THREE.Vector3();
  const time = { value: 0 };
  const blow = { value: 1 };

  // The ground, gently uneven, rising to hills.
  const plane = new THREE.PlaneGeometry(260, 260, 90, 90).rotateX(-Math.PI / 2);
  const p = plane.attributes.position;
  for (let i = 0; i < p.count; i += 1) p.setY(i, heightAt(p.getX(i), p.getZ(i)));
  plane.computeVertexNormals();
  // Broad patches of lighter, darker and drier grass, so the meadow is not one green.
  const shades = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i += 1) {
    const wide = ground.at(p.getX(i) * 0.011 + 0.2, p.getZ(i) * 0.011);
    const close = ground.at(p.getX(i) * 0.037, p.getZ(i) * 0.037 + 0.4);
    const light = 0.62 + wide * 0.45 + close * 0.35;
    shades.set([light * (0.86 + close * 0.42), light, light * (0.95 - close * 0.25)], i * 3);
  }
  plane.setAttribute('color', new THREE.BufferAttribute(shades, 3));
  const meadow = meadowTexture(kit);
  meadow.repeat.set(26, 26);
  const land = new THREE.Mesh(plane, new THREE.MeshStandardMaterial({ vertexColors: true, map: meadow, bumpMap: meadow, bumpScale: 2, roughness: 1 }));
  land.receiveShadow = true;
  scene.add(land);
  const hillMaterial = new THREE.MeshStandardMaterial({ color: 0x8fa870, map: foliage, bumpMap: grain, bumpScale: 2, roughness: 1 });
  for (let i = 0; i < 13; i += 1) {
    const a = (i / 13) * Math.PI * 2 + 0.2;
    const r = 120 + rand() * 45;
    const hill = new THREE.Mesh(lump(1, 5, 0.35, i), hillMaterial);
    hill.scale.set(42 + rand() * 30, 12 + rand() * 15, 34 + rand() * 20);
    hill.position.set(Math.cos(a) * r, -3, Math.sin(a) * r);
    hill.rotation.y = rand() * 6;
    scene.add(hill);
  }

  // Grass: blades in clumps, bowing in the wind.
  const blades = new Mesher();
  const green = new THREE.Color();
  const face = new THREE.Vector3();
  for (let i = 0; i < 8; i += 1) {
    const a = rand() * Math.PI * 2;
    green.setRGB(0.2 + rand() * 0.12, 0.34 + rand() * 0.14, 0.08 + rand() * 0.04);
    at.set(Math.cos(a) * 0.14 * rand(), 0, Math.sin(a) * 0.14 * rand());
    const lean = new THREE.Vector3(Math.cos(a) * 0.3, 1, Math.sin(a) * 0.3).normalize();
    face.set(-Math.cos(a), 0.3, -Math.sin(a)).normalize();
    leaf(blades, at.clone(), lean, face.clone(), 0.6 + rand() * 0.5, 0.024, -0.35, green, 2);
  }
  const grassMaterial = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, side: THREE.DoubleSide, bumpMap: grain, bumpScale: 0.3 });
  grassMaterial.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = time;
    shader.uniforms.uBlow = blow;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nuniform float uTime;\nuniform float uBlow;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
vec3 rooted = instanceMatrix[3].xyz;
float gust = sin(uTime * 1.3 + rooted.x * 0.4 + rooted.z * 0.23) + 0.5 * sin(uTime * 2.7 + rooted.x);
transformed.xz += vec2(0.13, 0.05) * gust * uBlow * transformed.y * transformed.y;`);
  };
  const clumps = 5400;
  const grass = new Scatter(blades.build(), grassMaterial, 12);
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const s = new THREE.Vector3();
  const y = new THREE.Vector3(0, 1, 0);
  const c = new THREE.Color();
  const out = new THREE.Vector3();
  for (let i = 0; i < clumps; i += 1) {
    if (i % 10 < 3) {
      // A fringe along the foot of the wall.
      const u = (rand() * 2 - 1) * 23;
      pointAt(u, 0, 0.2 + rand() * rand() * 3.5, at);
    } else if (i % 10 > 7) {
      // Long grass in the meadow beyond, seen from the top of the wall.
      at.set((rand() - 0.5) * 62, 0, 0);
      at.z = RADIUS - Math.sqrt(Math.max(0, (RADIUS + 4) ** 2 - at.x * at.x)) - rand() * rand() * 26;
    } else {
      const r = Math.sqrt(rand()) * 34;
      const a = rand() * Math.PI * 2;
      at.set(Math.cos(a) * r, 0, RADIUS * 0.45 + Math.sin(a) * r);
      const wall = Math.hypot(at.x, at.z - RADIUS) - RADIUS;
      if (wall > -3 && wall < 5) at.z += 9;
    }
    at.y = heightAt(at.x, at.z) - 0.02;
    // The far field is left long.
    const size = (0.55 + rand() * 0.75) * (Math.hypot(at.x, at.z - RADIUS) > RADIUS + 4 ? 1.9 : 1);
    m.compose(at, q.setFromAxisAngle(y, rand() * 6.3), s.set(size, size * (0.7 + rand() * 0.6), size));
    grass.put(m, c.setRGB(0.8 + rand() * 0.45, 0.85 + rand() * 0.3, 0.7 + rand() * 0.4));
  }
  grass.build(scene);

  // Daisies and buttercups standing in the meadow.
  const meadowFlower = join([
    tint(new THREE.CylinderGeometry(0.012, 0.012, 0.7, 3, 1, true).translate(0, 0.35, 0), 0x5a7a34),
    tint(new THREE.SphereGeometry(0.05, 6, 3).scale(1, 0.6, 1).translate(0, 0.72, 0), 0xf0b428),
    ...[0, 1, 2, 3, 4, 5, 6].map((i) => tint(new THREE.CircleGeometry(0.05, 5).scale(0.8, 1.6, 1).translate(0, 0.1, 0).rotateX(-1.4).rotateY((i / 7) * Math.PI * 2).translate(0, 0.71, 0), 0xf4f0e6)),
  ]);
  const daisyMaterial = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7, side: THREE.DoubleSide, bumpMap: grain, bumpScale: 0.2 });
  daisyMaterial.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = time;
    shader.uniforms.uBlow = blow;
    // They nod in the wind, and sink into the grass right before the camera, where they would stand behind the counters.
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nuniform float uTime;\nuniform float uBlow;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
vec3 rooted = instanceMatrix[3].xyz;
transformed *= smoothstep(3.0, 6.5, distance(rooted.xz, cameraPosition.xz));
transformed.xz += vec2(0.12, 0.05) * sin(uTime * 1.5 + rooted.x * 0.6 + rooted.z * 0.3) * uBlow * transformed.y;`);
  };
  const daisies = new Scatter(meadowFlower, daisyMaterial);
  for (let i = 0; i < 1100; i += 1) {
    const far = i >= 260;
    if (far) {
      // Beyond the wall they stand in drifts: white, rose and gold.
      const drift = i % 14;
      const a = rand() * Math.PI * 2;
      const r = Math.sqrt(rand()) * 4.5;
      at.set(-31 + drift * 4.9 + Math.cos(a) * r * 1.6, 0, -9 - ((drift * 7) % 19) + Math.sin(a) * r);
      if (drift % 3 === 0) c.setRGB(1, 0.5, 0.42); else if (drift % 3 === 1) c.setRGB(1, 1, 1); else c.setRGB(1, 0.86, 0.35);
    } else {
      pointAt((rand() * 2 - 1) * 21, 0, 1.4 + rand() * 12, at);
      c.setRGB(1, 1, 1);
    }
    at.y = heightAt(at.x, at.z);
    const size = (0.8 + rand() * 0.8) * (far ? 1.9 : 1);
    daisies.put(m.compose(at, q.setFromAxisAngle(y, rand() * 6.3), s.set(size, size, size)), c);
  }
  daisies.build(scene);

  // The old tree leaning on the wall's near end, with a bough over it.
  const barkMaterial = new THREE.MeshStandardMaterial({ map: bark, bumpMap: bark, bumpScale: 9, roughness: 0.95 });
  const leafMaterial = new THREE.MeshStandardMaterial({ map: foliage, bumpMap: foliage, bumpScale: 5, roughness: 0.85, color: 0xdfe8c0 });
  const tube = (points: Array<[number, number, number]>, from: number, to: number): THREE.BufferGeometry => {
    const curve = new THREE.CatmullRomCurve3(points.map(([a, b, d]) => new THREE.Vector3(a, b, d)));
    const g = new THREE.TubeGeometry(curve, 26, 1, 14);
    const pos = g.attributes.position;
    const middle = new THREE.Vector3();
    for (let i = 0; i < pos.count; i += 1) {
      const t = Math.floor(i / 15) / 26;
      curve.getPointAt(Math.min(1, t), middle);
      at.fromBufferAttribute(pos, i).sub(middle);
      const ridge = 1 + Math.sin((i % 15) * 1.7 + t * 5) * 0.09;
      at.multiplyScalar((from + (to - from) * Math.pow(t, 0.7)) * ridge).add(middle);
      pos.setXYZ(i, at.x, at.y, at.z);
    }
    g.computeVertexNormals();
    const size = curve.getLength() / 6.5;
    return wrapAlong(g, Math.max(1, Math.round(size)), Math.max(1, Math.round(from * 0.9)));
  };
  const tree = new THREE.Group();
  pointAt(-24.3, 0, 0.4, tree.position).y = 0;
  tree.add(new THREE.Mesh(tube([[0, -0.6, 0], [-0.2, 4, -0.2], [0.3, 9, -0.4], [-0.5, 15, -1], [-1.5, 22, -2]], 2.5, 0.8), barkMaterial));
  tree.add(new THREE.Mesh(tube([[0.2, 11, -0.4], [2.6, 13.6, 0.4], [6, 15.2, 0.6], [10, 15.6, 1.4]], 0.85, 0.16), barkMaterial));
  tree.add(new THREE.Mesh(tube([[0, 13, -0.6], [-2, 16, 2.4], [-3, 18.5, 5.5]], 0.7, 0.18), barkMaterial));
  for (const [rx, rz] of [[2.6, 1.6], [0.8, 3.4], [-2.4, 2.6]]) tree.add(new THREE.Mesh(tube([[0, 1.5, 0], [rx * 0.5, 0.5, rz * 0.5], [rx, -0.2, rz], [rx * 1.5, -0.5, rz * 1.6]], 0.9, 0.2), barkMaterial));
  const crowns: Array<[number, number, number, number]> = [[-1, 22, -2, 6.2], [4, 20.5, -3, 4.6], [-6, 19, 1, 5], [9.5, 16.6, 1.2, 2.7], [6, 17, 0.4, 2.6], [-3, 20, 6.5, 4.2], [12, 15.8, 1.6, 1.7]];
  crowns.forEach(([x, h, z, r], i) => {
    const crown = new THREE.Mesh(lump(r, 5, 0.75, i + 3), leafMaterial);
    crown.position.set(x, h, z);
    crown.scale.y = 0.72;
    tree.add(crown);
  });
  tree.traverse((o) => { o.castShadow = true; o.receiveShadow = true; });
  const rooted = shadePatch(kit, 7.5, 0.75);
  rooted.position.copy(tree.position).setY(0.04);
  scene.add(tree, rooted);

  // The pier at the far end, with the hinge side of an iron gate.
  const pier = new THREE.Group();
  const block = new THREE.MeshStandardMaterial({ map: dressed, bumpMap: dressed, bumpScale: 4, roughness: 0.92 });
  const iron = new THREE.MeshStandardMaterial({ color: 0x3d3a38, metalness: 0.7, roughness: 0.6, bumpMap: grain, bumpScale: 2 });
  for (let i = 0; i < 6; i += 1) {
    const course = new THREE.Mesh(new THREE.BoxGeometry(3.9 + (i % 2) * 0.14, 1.94, 4.3 + (i % 2) * 0.14, 6, 4, 6), block);
    const g = course.geometry.attributes.position;
    for (let k = 0; k < g.count; k += 1) g.setXYZ(k, g.getX(k) + (ground.at(g.getY(k) * 0.3 + i, g.getZ(k) * 0.3) - 0.5) * 0.18, g.getY(k), g.getZ(k) + (ground.at(g.getX(k) * 0.3, g.getY(k) * 0.3 + i) - 0.5) * 0.18);
    course.geometry.computeVertexNormals();
    course.position.y = 0.95 + i * 1.96;
    pier.add(course);
  }
  const slab = new THREE.Mesh(new THREE.BoxGeometry(4.7, 0.5, 5.1), block);
  slab.position.y = 11.95;
  const finial = new THREE.Mesh(new THREE.SphereGeometry(1.35, 30, 22), block);
  finial.position.y = 13.6;
  pier.add(slab, finial);
  for (let i = 0; i < 9; i += 1) {
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 9 + Math.sin((i / 8) * Math.PI) * 1.2, 8), iron);
    bar.position.set(2.7 + i * 1.05, 5, 0.6);
    pier.add(bar);
  }
  for (const h of [1.4, 8.6]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(9.4, 0.3, 0.2), iron);
    rail.position.set(6.7, h, 0.6);
    pier.add(rail);
  }
  pointAt(24, 0, -1.3, pier.position).y = 0;
  alongAt(24, at);
  pier.rotation.y = -Math.atan2(at.z, at.x);
  pier.traverse((o) => { o.castShadow = true; o.receiveShadow = true; });
  const footing = shadePatch(kit, 4.6, 0.7);
  footing.position.copy(pier.position).setY(0.04);
  scene.add(pier, footing);

  // Ivy over the wall by the pier: a curtain of leaves that hangs from the top.
  const ivyLeaf = new Mesher();
  leaf(ivyLeaf, new THREE.Vector3(), new THREE.Vector3(0, -1, 0.25).normalize(), new THREE.Vector3(0, 0.25, 1).normalize(), 0.34, 0.15, 0.3, new THREE.Color(0.17, 0.33, 0.1), 3);
  const ivy = new THREE.InstancedMesh(ivyLeaf.build(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.45, side: THREE.DoubleSide, bumpMap: grain, bumpScale: 0.4 }), 620);
  for (let i = 0; i < 620; i += 1) {
    const strand = Math.floor(rand() * 13);
    const u = 21.8 - strand * 0.28 - rand() * rand() * 0.6;
    const length = 2 + ((strand * 37) % 11) * 0.55;
    const v = 10.6 - rand() * length;
    pointAt(u + Math.sin(v * 1.4 + strand) * 0.18, v, 0.32 + rand() * 0.22, at);
    outAt(u, out);
    const size = 0.7 + rand() * 0.8;
    m.compose(at, q.setFromAxisAngle(y, Math.atan2(out.x, out.z) + (rand() - 0.5) * 1.3), s.set(size, size, size));
    ivy.setMatrixAt(i, m);
    ivy.setColorAt(i, c.setRGB(0.75 + rand() * 0.5, 0.8 + rand() * 0.4, 0.8));
  }
  ivy.castShadow = true;
  ivy.receiveShadow = true;
  ivy.frustumCulled = false;
  scene.add(ivy);

  // Trees across the meadow, on both sides of the wall.
  const trunks: THREE.BufferGeometry[] = [];
  const tops: THREE.BufferGeometry[] = [];
  const stands: Array<[number, number, number]> = [[-34, 40, 1.1], [-12, 58, 1.3], [14, 62, 1], [36, 44, 1.2], [44, 16, 0.9], [-46, 14, 1.1], [-26, -30, 1.1], [-8, -46, 1.2], [18, -38, 0.9], [38, -24, 1.2], [58, 52, 1.4], [-60, 50, 1.5], [2, 80, 1.4], [30, 78, 1.2]];
  stands.forEach(([x, z, size], i) => {
    const h = heightAt(x, z) - 0.3;
    trunks.push(new THREE.CylinderGeometry(0.5 * size, 1 * size, 8 * size, 9).translate(x, h + 4 * size, z));
    for (let k = 0; k < 5; k += 1) {
      const a = k * 2.4 + i;
      const r = (3.6 - k * 0.35) * size;
      tops.push(lump(r, 3, 0.7, i * 7 + k).scale(1, 0.85, 1).translate(x + Math.cos(a) * 2.3 * size, h + (8.5 + k * 1.25) * size, z + Math.sin(a) * 2.3 * size));
    }
  });
  // Hedges between the fields.
  for (const [x0, z0, x1, z1] of [[-50, 34, 34, 70], [-44, -24, -14, -52], [6, -56, 50, -30]]) {
    for (let k = 0; k <= 20; k += 1) {
      const x = x0 + ((x1 - x0) * k) / 20 + rand();
      const z = z0 + ((z1 - z0) * k) / 20 + rand();
      tops.push(lump(1.9 + rand() * 0.8, 2, 0.7, k + 60).scale(1.35, 0.85, 1).translate(x, heightAt(x, z) + 0.8, z));
    }
  }
  const wood = new THREE.Mesh(join(trunks), barkMaterial);
  const crowns2 = new THREE.Mesh(join(tops), leafMaterial);
  scene.add(wood, crowns2);

  // Sprays of leaves standing off the crowns, so no tree ends in a smooth edge.
  const spray = new Mesher();
  for (let i = 0; i < 7; i += 1) {
    const a = i * 2.4;
    const way = new THREE.Vector3(Math.cos(a) * 0.9, 0.25 + (i % 3) * 0.35, Math.sin(a) * 0.9).normalize();
    const flat = new THREE.Vector3(-way.x * 0.6, 1, -way.z * 0.6).normalize();
    leaf(spray, way.clone().multiplyScalar(0.06 + (i % 4) * 0.13), way, flat, 0.36 + (i % 3) * 0.06, 0.13, 0.45, new THREE.Color(0.17 + (i % 2) * 0.05, 0.28 + (i % 3) * 0.03, 0.08), 1);
  }
  const sprayMaterial = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7, side: THREE.DoubleSide, bumpMap: grain, bumpScale: 0.3 });
  tree.updateMatrixWorld(true);
  const near: THREE.Vector3[] = [];
  const nearOut: THREE.Vector3[] = [];
  const dress = (geometry: THREE.BufferGeometry, world: THREE.Matrix4 | null, some: number) => {
    const pos = geometry.attributes.position;
    const nor = geometry.attributes.normal;
    for (let i = 0; i < pos.count; i += 1) {
      if (rand() > some) continue;
      const a = new THREE.Vector3().fromBufferAttribute(pos, i);
      if (world) a.applyMatrix4(world);
      near.push(a);
      nearOut.push(new THREE.Vector3().fromBufferAttribute(nor, i));
    }
  };
  tree.traverse((o) => { if (o instanceof THREE.Mesh && o.material === leafMaterial) dress(o.geometry, o.matrixWorld, 0.15); });
  const treeSprays = near.length;
  dress(crowns2.geometry, null, 0.07);
  // In no order, so drawing only some of them thins every tree alike.
  const order = near.map((place, i) => ({ place, out: nearOut[i], tree: i < treeSprays }));
  for (let i = order.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    const o = order[i]; order[i] = order[j]; order[j] = o;
  }
  const sprays = new Scatter(spray.build(), sprayMaterial, 24);
  const turn = new THREE.Quaternion();
  order.forEach(({ place, out: way, tree: close }) => {
    q.setFromUnitVectors(y, way).multiply(turn.setFromAxisAngle(y, rand() * 6.3));
    const size2 = close ? 0.8 + rand() * 0.7 : 1.3 + rand() * 0.9;
    const shade = 0.5 + rand() * 0.65;
    sprays.put(m.compose(place, q, s.set(size2, size2, size2)), c.setRGB(shade * 1.1, shade, shade * 0.8));
  });
  sprays.build(scene);

  // A cottage beyond the wall. You only see it from the top.
  const cottage = new THREE.Group();
  const lime = new THREE.MeshStandardMaterial({ map: dressed, color: 0xf4ead6, bumpMap: dressed, bumpScale: 1.5, roughness: 0.95 });
  const straw = thatchTexture(kit, 95);
  straw.repeat.set(0.22, 0.22);
  const thatch = new THREE.MeshStandardMaterial({ map: straw, color: 0xe6c88c, bumpMap: straw, bumpScale: 5, roughness: 1 });
  const walls = new THREE.Mesh(new THREE.BoxGeometry(13, 6, 8), lime);
  walls.position.y = 3;
  const roofShape = new THREE.Shape([new THREE.Vector2(-5.2, 0), new THREE.Vector2(5.2, 0), new THREE.Vector2(0, 5.2)]);
  const roof = new THREE.Mesh(new THREE.ExtrudeGeometry(roofShape, { depth: 14.4, bevelEnabled: true, bevelSize: 0.3, bevelThickness: 0.3, bevelSegments: 2 }).translate(0, 0, -7.2).rotateY(Math.PI / 2), thatch);
  roof.position.y = 5.7;
  const chimney = new THREE.Mesh(new THREE.BoxGeometry(1.6, 4, 1.6), block);
  chimney.position.set(4, 10, 0);
  const door = new THREE.Mesh(new THREE.BoxGeometry(1.7, 3.6, 0.2), new THREE.MeshStandardMaterial({ map: bark, color: 0x7fa0a8, bumpMap: bark, bumpScale: 2, roughness: 0.7 }));
  door.position.set(-1.2, 1.8, 4.04);
  cottage.add(walls, roof, chimney, door);
  const pane = new THREE.MeshStandardMaterial({ color: 0x3a4048, roughness: 0.2, emissive: 0xffa83c, emissiveIntensity: 0, bumpMap: grain, bumpScale: 0.1 });
  for (const x of [-4.2, 1.4, 4.4]) {
    const window3 = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.7, 0.2), pane);
    window3.position.set(x, 3.2, 4.02);
    cottage.add(window3);
  }
  cottage.position.set(-4, heightAt(-4, -34) - 0.2, -34);
  cottage.rotation.y = 0.25;
  scene.add(cottage);

  // Terracotta pots left at the foot of the wall.
  const clay = new THREE.MeshStandardMaterial({ color: 0xb8683f, roughness: 0.85, bumpMap: grain, bumpScale: 2 });
  const outline = [[0, 0], [0.62, 0], [0.88, 1.35], [1.02, 1.35], [1.04, 1.68], [0.9, 1.7], [0.86, 1.4], [0.6, 0.2]].map(([a, b]) => new THREE.Vector2(a, b));
  const pot = new THREE.LatheGeometry(outline, 28);
  const pots: Array<[number, number, number, number]> = [[8.6, 1.9, 1, 0], [10.4, 1.6, 0.72, 0], [-9.8, 2.2, 0.9, 1.45]];
  for (const [u, away, size, tip] of pots) {
    const one = new THREE.Mesh(pot, clay);
    pointAt(u, 0, away, one.position).y = tip > 0 ? 0.75 : 0;
    one.scale.setScalar(size);
    one.rotation.set(tip, u, 0);
    one.castShadow = true;
    one.receiveShadow = true;
    const shade = shadePatch(kit, (tip > 0 ? 1.7 : 1.25) * size, 0.7);
    shade.position.copy(one.position).setY(0.03);
    scene.add(one, shade);
  }

  let drawnFor = '';
  return {
    update(dt, night, wind, quality, detail) {
      const share = quality === 'high' ? 1 : quality === 'medium' ? 0.75 : 0.35;
      const key = `${quality} ${detail}`;
      if (key !== drawnFor) {
        drawnFor = key;
        grass.thin(share * detail);
        daisies.thin(share * 1.3 * detail);
        sprays.thin((quality === 'low' ? 0.4 : 1) * detail);
      }
      time.value += dt;
      blow.value = wind;
      pane.emissiveIntensity = night * 3.2;
    },
  };
}
