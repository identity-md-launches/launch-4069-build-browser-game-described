// Small tools for building geometry by hand: many little leaves, stalks and
// domes merged into one buffer, each with its own colour.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { Noise } from './noise';

/** Gathers triangles with normals, colours and texture coordinates. */
export class Mesher {
  private pos: number[] = [];
  private nor: number[] = [];
  private col: number[] = [];
  private uv: number[] = [];
  private index: number[] = [];

  vertex(p: THREE.Vector3, n: THREE.Vector3, r: number, g: number, b: number, u = 0, v = 0): number {
    this.pos.push(p.x, p.y, p.z);
    this.nor.push(n.x, n.y, n.z);
    this.col.push(r, g, b);
    this.uv.push(u, v);
    return this.pos.length / 3 - 1;
  }

  triangle(a: number, b: number, c: number): void { this.index.push(a, b, c); }

  build(): THREE.BufferGeometry {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.nor, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    g.setIndex(this.index);
    return g;
  }
}

const side = new THREE.Vector3();
const across = new THREE.Vector3();
const p = new THREE.Vector3();
const n = new THREE.Vector3();
const up = new THREE.Vector3(0, 1, 0);

/** One moss leaf: a slim three-sided spike, dark at its root and bright at its tip. */
export function spike(into: Mesher, base: THREE.Vector3, along: THREE.Vector3, length: number, width: number, root: THREE.Color, tip: THREE.Color): void {
  side.crossVectors(along, Math.abs(along.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : up).normalize();
  across.crossVectors(along, side).normalize();
  const ring: number[] = [];
  for (let i = 0; i < 3; i += 1) {
    const a = (i / 3) * Math.PI * 2;
    n.copy(side).multiplyScalar(Math.cos(a)).addScaledVector(across, Math.sin(a));
    p.copy(base).addScaledVector(n, width);
    n.multiplyScalar(0.6).addScaledVector(up, 0.8).normalize();
    ring.push(into.vertex(p, n, root.r, root.g, root.b, i / 3, 0));
  }
  p.copy(base).addScaledVector(along, length);
  n.copy(along).multiplyScalar(0.5).addScaledVector(up, 0.7).normalize();
  const point = into.vertex(p, n, tip.r, tip.g, tip.b, 0.5, 1);
  for (let i = 0; i < 3; i += 1) into.triangle(ring[i], ring[(i + 1) % 3], point);
}

/** A flat pointed leaf that bends along its length. `curl` drops the tip. */
export function leaf(into: Mesher, base: THREE.Vector3, along: THREE.Vector3, face: THREE.Vector3, length: number, width: number, curl: number, colour: THREE.Color, steps = 3): void {
  side.crossVectors(along, face).normalize();
  let last: [number, number] = [0, 0];
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    const w = width * (steps === 1 ? 1 - t * 0.85 : Math.sin(Math.PI * Math.min(0.97, 0.16 + t * 0.84)));
    p.copy(base).addScaledVector(along, length * t).addScaledVector(face, -curl * t * t * length);
    n.copy(face).addScaledVector(along, curl * t).normalize();
    const shade = 0.6 + 0.4 * t;
    const q = p.clone();
    const l = into.vertex(q.clone().addScaledVector(side, -w), n, colour.r * shade, colour.g * shade, colour.b * shade, 0, t);
    const r = into.vertex(q.addScaledVector(side, w), n, colour.r * shade, colour.g * shade, colour.b * shade, 1, t);
    if (i > 0) { into.triangle(last[0], last[1], l); into.triangle(last[1], r, l); }
    last = [l, r];
  }
}

/** Gives every vertex of a geometry one colour, so it can be merged with coloured ones. */
export function tint(geometry: THREE.BufferGeometry, colour: THREE.ColorRepresentation): THREE.BufferGeometry {
  const c = new THREE.Color(colour);
  const count = geometry.attributes.position.count;
  const data = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) { data[i * 3] = c.r; data[i * 3 + 1] = c.g; data[i * 3 + 2] = c.b; }
  geometry.setAttribute('color', new THREE.BufferAttribute(data, 3));
  return geometry;
}

export function join(parts: THREE.BufferGeometry[]): THREE.BufferGeometry {
  return mergeGeometries(parts.map((g) => (g.index ? g.toNonIndexed() : g)), false);
}

const lumps = new Noise(64, 8, 3, 9);

/** A ball pushed in and out into something that grew: foliage, a boulder, a hill. */
export function lump(radius: number, detail: number, depth: number, seed: number): THREE.BufferGeometry {
  const g = new THREE.IcosahedronGeometry(1, detail);
  const at = g.attributes.position;
  for (let i = 0; i < at.count; i += 1) {
    p.fromBufferAttribute(at, i).normalize();
    const k = lumps.at(p.x * 0.31 + seed * 0.173, p.y * 0.31 + p.z * 0.17) + lumps.at(p.z * 0.33 + seed * 0.41, p.x * 0.29 - p.y * 0.2) - 1;
    p.multiplyScalar(radius * (1 + k * depth));
    at.setXYZ(i, p.x, p.y, p.z);
  }
  g.computeVertexNormals();
  // Round the facets off: lean each face's normal toward the way out from the middle.
  const nor = g.attributes.normal;
  for (let i = 0; i < at.count; i += 1) {
    p.fromBufferAttribute(at, i).normalize();
    n.fromBufferAttribute(nor, i).multiplyScalar(0.45).add(p).normalize();
    nor.setXYZ(i, n.x, n.y, n.z);
  }
  return g;
}

/** Turns an object to stand on a surface: its y along `normal`, its z as near `forward` as that allows. */
const mx = new THREE.Vector3();
const mz = new THREE.Vector3();
const basis = new THREE.Matrix4();
export function stand(target: THREE.Quaternion, normal: THREE.Vector3, forward: THREE.Vector3): THREE.Quaternion {
  mx.crossVectors(normal, forward);
  if (mx.lengthSq() < 1e-6) mx.set(1, 0, 0);
  mx.normalize();
  mz.crossVectors(mx, normal).normalize();
  basis.makeBasis(mx, normal, mz);
  return target.setFromRotationMatrix(basis);
}
