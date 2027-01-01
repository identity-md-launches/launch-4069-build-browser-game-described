// The shape of the wall. It is a sheet of stone described by two numbers: u runs
// along the wall and v runs up the face, over the rounded lip and across the
// top. The wall bends gently around the garden. Every stone in it is laid here:
// how far it stands out, where the joints are, which ones have fallen out.
import * as THREE from 'three';
import { DRIPS, HOLLOWS } from './tuning';
import { clamp, makeRng, mix, Noise, smooth } from './noise';

export const RADIUS = 30;
export const HALF_U = 22;
export const FACE = 9;
const LIP = 0.9;
const LIP_LENGTH = (LIP * Math.PI) / 2;
const DEEP = 1.9;
const BATTER = 0.05;
export const V_TOP = FACE + LIP_LENGTH;
/** The highest v the moss can creep to: most of the way across the top. */
export const V_PLAY = V_TOP + 1.35;
/** Where the sheet stops, part of the way down the far side. */
export const V_END = V_TOP + DEEP + LIP_LENGTH + 2.2;
export const TOP_Y = FACE + LIP;

interface Profile { y: number; back: number; ny: number; nb: number }
const profile: Profile = { y: 0, back: 0, ny: 0, nb: -1 };

/** The cross-section of the wall at v: height, distance back from the foot, and which way the surface faces. */
function section(v: number): Profile {
  const lean = BATTER * FACE;
  if (v < FACE) {
    profile.y = v; profile.back = BATTER * v; profile.ny = BATTER; profile.nb = -1;
  } else if (v < V_TOP) {
    const a = (v - FACE) / LIP;
    profile.y = FACE + Math.sin(a) * LIP; profile.back = lean + LIP - Math.cos(a) * LIP;
    profile.ny = Math.sin(a); profile.nb = -Math.cos(a);
  } else if (v < V_TOP + DEEP) {
    profile.y = TOP_Y; profile.back = lean + LIP + v - V_TOP; profile.ny = 1; profile.nb = 0;
  } else if (v < V_TOP + DEEP + LIP_LENGTH) {
    const a = (v - V_TOP - DEEP) / LIP;
    profile.y = FACE + Math.cos(a) * LIP; profile.back = lean + LIP + DEEP + Math.sin(a) * LIP;
    profile.ny = Math.cos(a); profile.nb = Math.sin(a);
  } else {
    profile.y = FACE - (v - V_TOP - DEEP - LIP_LENGTH); profile.back = lean + LIP * 2 + DEEP;
    profile.ny = 0; profile.nb = 1;
  }
  return profile;
}

/** The point at (u, v), standing `out` clear of the flat of the wall. */
export function pointAt(u: number, v: number, out: number, into: THREE.Vector3): THREE.Vector3 {
  const p = section(v);
  const a = u / RADIUS;
  const r = RADIUS + p.back + p.nb * out;
  return into.set(Math.sin(a) * r, p.y + p.ny * out, RADIUS - Math.cos(a) * r);
}

/** Which way the flat of the wall faces at (u, v). */
export function normalAt(u: number, v: number, into: THREE.Vector3): THREE.Vector3 {
  const p = section(v);
  const a = u / RADIUS;
  return into.set(Math.sin(a) * p.nb, p.ny, -Math.cos(a) * p.nb).normalize();
}

/** The level direction along the wall, toward greater u. */
export function alongAt(u: number, into: THREE.Vector3): THREE.Vector3 {
  const a = u / RADIUS;
  return into.set(Math.cos(a), 0, Math.sin(a));
}

/** The level direction out of the wall's face, into the garden. */
export function outAt(u: number, into: THREE.Vector3): THREE.Vector3 {
  const a = u / RADIUS;
  return into.set(-Math.sin(a), 0, Math.cos(a));
}

// ---- the stones -------------------------------------------------------------
interface Stone { from: number; to: number; push: number; tone: number; warm: number; hollow: boolean }
interface Course { low: number; high: number; stones: Stone[] }

const courses: Course[] = [];
const warp = new Noise(128, 4, 4, 71);
const rough = new Noise(256, 8, 5, 12);
const TILE = 1 / 11;

function lay(): void {
  const rand = makeRng(2207);
  let low = -0.4;
  while (low < FACE - 0.2) {
    let high = low + 0.8 + rand() * 0.75;
    const coping = high > FACE - 1;
    if (coping) high = V_END + 1;
    const stones: Stone[] = [];
    let u = -HALF_U - 1 - rand();
    while (u < HALF_U + 1) {
      const width = coping ? 1.7 + rand() * 1.5 : (0.9 + rand() * 1.9) * (rand() < 0.15 ? 1.5 : 1);
      const hollow = !coping && HOLLOWS.some(([hu, hv]) => hu >= u && hu < u + width && hv >= low && hv < high);
      stones.push({ from: u, to: u + width, push: coping ? 0.2 + rand() * 0.12 : rand() * 0.26 + (rand() < 0.1 ? 0.16 : 0), tone: 0.72 + rand() * 0.5, warm: rand(), hollow });
      u += width;
    }
    courses.push({ low, high, stones });
    low = high;
  }
}
lay();

export interface StonePoint {
  /** How far the stone stands out here. */
  height: number;
  /** 0 in a joint, 1 well inside a stone. */
  body: number;
  tone: number;
  warm: number;
  hollow: boolean;
}

/** Fills `into` with what the wall is made of at (u, v). */
export function stoneAt(u: number, v: number, into: StonePoint): void {
  const n1 = warp.at(u * TILE, v * TILE) - 0.5;
  const n2 = warp.at(u * TILE + 0.37, v * TILE + 0.61) - 0.5;
  const wu = u + n1 * 0.9;
  const wv = v + n2 * 0.7;
  let course = courses[0];
  for (let i = 0; i < courses.length; i += 1) if (wv >= courses[i].low) course = courses[i];
  let stone = course.stones[0];
  // The stones are in order, so step in from a guess at the right one.
  let k = clamp(Math.floor(((wu + HALF_U + 1.5) / (2 * HALF_U + 3)) * course.stones.length), 0, course.stones.length - 1);
  while (k > 0 && wu < course.stones[k].from) k -= 1;
  while (k < course.stones.length - 1 && wu >= course.stones[k].to) k += 1;
  stone = course.stones[k];
  const du = Math.min(wu - stone.from, stone.to - wu);
  const dv = Math.min(wv - course.low, course.high - wv);
  // Rounded corners: the two distances shorten each other near a corner.
  const c = 0.34;
  const cu = Math.max(0, c - du);
  const cv = Math.max(0, c - dv);
  const edge = c - Math.hypot(cu, cv);
  const body = smooth(0.02, 0.24, edge);
  const grain = rough.at(u * 0.13, v * 0.13) - 0.5;
  const fine = rough.at(u * 0.5, v * 0.5) - 0.5;
  let height = mix(-0.2, stone.push + smooth(0.1, 0.34, edge) * 0.07, body) + grain * 0.24 + fine * 0.07;
  if (stone.hollow) height = mix(height, -0.95 + grain * 0.3, smooth(0.06, 0.2, edge));
  // Each drip falls on a ledge: it swells out of the wall from below and ends in a level shelf.
  for (const d of DRIPS) {
    const x = (u - d.u) / 1.05;
    const below = d.v - v;
    if (Math.abs(x) > 1 || below < -0.2 || below > 1.5) continue;
    const across = 1 - x * x * x * x;
    const rise = smooth(1.5, 0.15, below) * smooth(-0.1, 0.02, below);
    height = Math.max(height, mix(height, 0.78 + fine * 0.1, across * rise));
  }
  // Where a drip comes out of a crack, the stone above it has slipped and leans out: level below, sloping above.
  for (const d of DRIPS) {
    if (d.kind !== 'crack') continue;
    const x = (u - d.u) / 0.8;
    const above = v - d.from - 0.12;
    if (Math.abs(x) > 1 || above < -0.2 || above > 1.1) continue;
    const across = 1 - x * x * x * x;
    height = Math.max(height, mix(height, 0.66 + grain * 0.2, across * smooth(1.1, 0.2, above) * smooth(-0.1, 0.03, above)));
  }
  into.height = height;
  into.body = body;
  into.tone = stone.tone;
  into.warm = stone.warm;
  into.hollow = stone.hollow;
}

// ---- the relief, sampled once so asking for it is cheap ----------------------
export const RELIEF_U = 480;
export const RELIEF_V = 176;
const relief = new Float32Array((RELIEF_U + 1) * (RELIEF_V + 1));
const soft = new Float32Array(relief.length);

function carve(): void {
  const at: StonePoint = { height: 0, body: 0, tone: 0, warm: 0, hollow: false };
  const w = RELIEF_U + 1;
  for (let j = 0; j <= RELIEF_V; j += 1) {
    for (let i = 0; i < w; i += 1) {
      stoneAt((i / RELIEF_U) * 2 * HALF_U - HALF_U, (j / RELIEF_V) * V_END, at);
      relief[j * w + i] = at.height;
    }
  }
  soft.set(relief);
  const line = new Float32Array(relief.length);
  for (let pass = 0; pass < 3; pass += 1) {
    line.set(soft);
    for (let j = 0; j <= RELIEF_V; j += 1) {
      for (let i = 0; i < w; i += 1) {
        const l = line[j * w + Math.max(0, i - 2)];
        const r = line[j * w + Math.min(RELIEF_U, i + 2)];
        const d = line[Math.max(0, j - 2) * w + i];
        const t = line[Math.min(RELIEF_V, j + 2) * w + i];
        soft[j * w + i] = (line[j * w + i] * 2 + l + r + d + t) / 6;
      }
    }
  }
}
carve();

function sample(from: Float32Array, u: number, v: number): number {
  const w = RELIEF_U + 1;
  const x = clamp(((u + HALF_U) / (2 * HALF_U)) * RELIEF_U, 0, RELIEF_U - 0.001);
  const y = clamp((v / V_END) * RELIEF_V, 0, RELIEF_V - 0.001);
  const i = Math.floor(x);
  const j = Math.floor(y);
  const a = from[j * w + i];
  const b = from[j * w + i + 1];
  const c = from[(j + 1) * w + i];
  const d = from[(j + 1) * w + i + 1];
  return mix(mix(a, b, x - i), mix(c, d, x - i), y - j);
}

/** How far the stone stands out at (u, v). */
export const reliefAt = (u: number, v: number): number => sample(relief, u, v);
/** The same, smoothed, for things that ride over the stones. */
export const rideAt = (u: number, v: number): number => sample(soft, u, v);

const pa = new THREE.Vector3();
const pb = new THREE.Vector3();
const pc = new THREE.Vector3();
/** Which way the stone itself faces at (u, v), bumps and all. `spread` is how wide a patch to average. */
export function slopeAt(u: number, v: number, spread: number, into: THREE.Vector3): THREE.Vector3 {
  const from = spread > 0.15 ? soft : relief;
  pointAt(u, v, sample(from, u, v), pa);
  pointAt(u + spread, v, sample(from, u + spread, v), pb).sub(pa);
  pointAt(u, v + spread, sample(from, u, v + spread), pc).sub(pa);
  return into.crossVectors(pb, pc).normalize();
}
