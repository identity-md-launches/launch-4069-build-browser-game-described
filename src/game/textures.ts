// Every texture is painted here when the game starts. Nothing is downloaded.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { clamp, makeRng, mix, Noise, smooth } from './noise';
import { HALF_U, stoneAt, V_END, type StonePoint } from './stonework';

export function context(canvas: HTMLCanvasElement): CanvasRenderingContext2D {
  return canvas.getContext('2d') as CanvasRenderingContext2D;
}

function finish(canvas: HTMLCanvasElement, repeat: boolean, colour: boolean): THREE.CanvasTexture {
  const texture = new THREE.CanvasTexture(canvas);
  if (repeat) { texture.wrapS = THREE.RepeatWrapping; texture.wrapT = THREE.RepeatWrapping; }
  if (colour) texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

type Paint = (x: number, y: number, out: [number, number, number]) => void;

/** Fills a canvas from a function of the point (0 to 1 on each axis, y up) that gives a colour, 0 to 1. */
function paint(kit: Kit, width: number, height: number, repeat: boolean, colour: boolean, at: Paint): THREE.CanvasTexture {
  const canvas = kit.canvas2d(width, height);
  const ctx = context(canvas);
  const image = ctx.createImageData(width, height);
  const c: [number, number, number] = [0, 0, 0];
  for (let j = 0; j < height; j += 1) {
    for (let i = 0; i < width; i += 1) {
      at((i + 0.5) / width, 1 - (j + 0.5) / height, c);
      const k = (j * width + i) * 4;
      image.data[k] = c[0] * 255;
      image.data[k + 1] = c[1] * 255;
      image.data[k + 2] = c[2] * 255;
      image.data[k + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);
  return finish(canvas, repeat, colour);
}

/** The whole wall, stone by stone: its colour and its fine relief, in one sheet each. */
export function wallMaps(kit: Kit): { map: THREE.CanvasTexture; bump: THREE.CanvasTexture } {
  const width = kit.quality === 'low' ? 1536 : 2304;
  const height = Math.round((width * V_END) / (2 * HALF_U));
  const blotch = new Noise(256, 5, 5, 31);
  const speck = new Noise(256, 48, 3, 32);
  const lichen = new Noise(256, 12, 4, 33);
  const at: StonePoint = { height: 0, body: 0, tone: 0, warm: 0, hollow: false };
  const relief = new Float32Array(width * height);
  let index = 0;
  const map = paint(kit, width, height, false, true, (x, y, c) => {
    const u = (x - 0.5) * 2 * HALF_U;
    const v = y * V_END;
    stoneAt(u, v, at);
    const b = blotch.at(u * 0.11, v * 0.11);
    const s = speck.at(u * 0.21, v * 0.21);
    const l = lichen.at(u * 0.075 + 0.2, v * 0.075);
    const shade = at.tone * (0.62 + b * 0.5 + (s - 0.5) * 0.55) * mix(0.3, 1, at.body) * (at.hollow ? 0.55 : 1);
    let r = mix(0.6, 0.7, at.warm) * shade;
    let g = mix(0.585, 0.615, at.warm) * shade;
    let bl = mix(0.56, 0.5, at.warm) * shade;
    // Pale sage lichen, and here and there an ochre one.
    const pale = smooth(0.6, 0.66, l + (s - 0.5) * 0.12) * at.body * 0.7;
    r = mix(r, 0.66 * (0.7 + s * 0.6), pale); g = mix(g, 0.7 * (0.7 + s * 0.6), pale); bl = mix(bl, 0.57 * (0.7 + s * 0.6), pale);
    const ochre = smooth(0.335, 0.29, l + (s - 0.5) * 0.1) * at.body * 0.5;
    r = mix(r, 0.74, ochre); g = mix(g, 0.52, ochre); bl = mix(bl, 0.2, ochre);
    c[0] = clamp(r, 0, 1); c[1] = clamp(g, 0, 1); c[2] = clamp(bl, 0, 1);
    relief[index] = clamp(0.2 + at.body * 0.42 + (s - 0.5) * 0.5 + (b - 0.5) * 0.3 + pale * 0.12, 0, 1);
    index += 1;
  });
  index = 0;
  const bump = paint(kit, width, height, false, false, (x, y, c) => {
    c[0] = relief[index]; c[1] = c[0]; c[2] = c[0];
    index += 1;
  });
  return { map, bump };
}

/** Tiling grain in neutral grey, for the relief of things that are not the wall. */
export function grainTexture(kit: Kit, seed: number, period = 16): THREE.CanvasTexture {
  const noise = new Noise(256, period, 4, seed);
  return paint(kit, 256, 256, true, false, (x, y, c) => {
    const n = clamp((noise.at(x, y) - 0.5) * 1.7 + 0.5, 0, 1);
    c[0] = n; c[1] = n; c[2] = n;
  });
}

/** Tiling cut stone, plainer than the wall, for the pier and the path. */
export function dressedTexture(kit: Kit, seed: number): THREE.CanvasTexture {
  const body = new Noise(256, 4, 6, seed);
  const spot = new Noise(256, 40, 2, seed + 1);
  return paint(kit, 256, 256, true, true, (x, y, c) => {
    const s = 0.42 + body.at(x, y) * 0.42 + (spot.at(x, y) - 0.5) * 0.28;
    c[0] = clamp(s, 0, 1); c[1] = clamp(s * 0.96, 0, 1); c[2] = clamp(s * 0.87, 0, 1);
  });
}

/** Bark: plates and long cracks that run up the page, greener in the shelter of the cracks. */
export function barkTexture(kit: Kit, seed: number): THREE.CanvasTexture {
  const bend = new Noise(256, 4, 4, seed);
  const ridge = new Noise(256, 12, 3, seed + 1);
  const fine = new Noise(256, 48, 2, seed + 2);
  return paint(kit, 512, 512, true, true, (x, y, c) => {
    const w = x + (bend.at(x, y) - 0.5) * 0.16;
    const split = Math.abs(ridge.at(w, y * 0.25) - 0.5) * 2;
    const cross = Math.abs(ridge.at(w * 0.5 + 0.3, y) - 0.5) * 2;
    const plate = smooth(0.02, 0.3, split) * mix(0.62, 1, smooth(0.01, 0.12, cross));
    const grit = fine.at(x, y * 0.5);
    const s = 0.1 + plate * (0.36 + bend.at(x + 0.4, y) * 0.28) + (grit - 0.5) * 0.3 * (0.4 + plate);
    const damp = smooth(0.55, 0.72, bend.at(x * 2, y + 0.2)) * 0.4;
    c[0] = clamp(s * mix(0.98, 0.66, damp), 0, 1); c[1] = clamp(s * mix(0.86, 0.84, damp), 0, 1); c[2] = clamp(s * mix(0.7, 0.46, damp), 0, 1);
  });
}

/** Thatch: straws lying down the slope in courses, each course in the shade of the one above. */
export function thatchTexture(kit: Kit, seed: number): THREE.CanvasTexture {
  const straw = new Noise(256, 64, 2, seed);
  const age = new Noise(256, 4, 4, seed + 1);
  return paint(kit, 256, 256, true, true, (x, y, c) => {
    const ragged = y * 4 + (straw.at(x, 0.3) - 0.5) * 0.5;
    const down = ragged - Math.floor(ragged);
    const s = (0.4 + straw.at(x, y * 0.06) * 0.75) * mix(0.55, 1, smooth(0, 0.3, down)) * (0.75 + age.at(x, y) * 0.5);
    const old = smooth(0.5, 0.75, age.at(x + 0.3, y));
    c[0] = clamp(s * mix(0.86, 0.6, old), 0, 1); c[1] = clamp(s * mix(0.72, 0.58, old), 0, 1); c[2] = clamp(s * mix(0.46, 0.44, old), 0, 1);
  });
}

/** Turns the sheet on a tube so that what runs up the page runs along the tube, `along` and `around` times. */
export function wrapAlong(tube: THREE.BufferGeometry, along: number, around: number): THREE.BufferGeometry {
  const uv = tube.attributes.uv;
  for (let i = 0; i < uv.count; i += 1) uv.setXY(i, uv.getY(i) * around, uv.getX(i) * along);
  return tube;
}

/** A soft dark patch for under something that stands on the stone or the grass. It lies flat, facing +y. */
export function shadePatch(kit: Kit, radius: number, dark = 0.55): THREE.Mesh {
  const canvas = kit.canvas2d(64, 64);
  const ctx = context(canvas);
  const glow = ctx.createRadialGradient(32, 32, 2, 32, 32, 31);
  glow.addColorStop(0, `rgba(6, 9, 4, ${dark})`);
  glow.addColorStop(0.55, `rgba(6, 9, 4, ${dark * 0.5})`);
  glow.addColorStop(1, 'rgba(6, 9, 4, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 64, 64);
  const material = new THREE.MeshBasicMaterial({ map: finish(canvas, false, true), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 });
  const patch = new THREE.Mesh(new THREE.PlaneGeometry(radius * 2, radius * 2).rotateX(-Math.PI / 2), material);
  patch.renderOrder = 2;
  return patch;
}

/** Soft cloudy white on a clear ground that fades out at every edge, for mist. */
export function mistTexture(kit: Kit): THREE.CanvasTexture {
  const size = 128;
  const noise = new Noise(128, 4, 4, 303);
  const canvas = kit.canvas2d(size, size);
  const ctx = context(canvas);
  const image = ctx.createImageData(size, size);
  for (let j = 0; j < size; j += 1) {
    for (let i = 0; i < size; i += 1) {
      const x = (i + 0.5) / size;
      const y = (j + 0.5) / size;
      const edge = smooth(0, 0.35, x) * smooth(1, 0.65, x) * smooth(0, 0.5, y) * smooth(1, 0.72, y);
      const k = (j * size + i) * 4;
      image.data[k] = 255; image.data[k + 1] = 255; image.data[k + 2] = 255;
      image.data[k + 3] = clamp(edge * smooth(0.25, 0.75, noise.at(x, y)) * 255, 0, 255);
    }
  }
  ctx.putImageData(image, 0, 0);
  return finish(canvas, false, false);
}

/** Leafy mottling for trees and hedges seen from a way off. */
export function foliageTexture(kit: Kit, seed: number): THREE.CanvasTexture {
  const size = 256;
  const canvas = kit.canvas2d(size, size);
  const ctx = context(canvas);
  const rand = makeRng(seed);
  ctx.fillStyle = 'rgb(46, 62, 28)';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 1500; i += 1) {
    const x = rand() * size;
    const y = rand() * size;
    const t = 0.35 + rand() * 0.75 * (0.4 + (0.6 * i) / 1500);
    const length = 6 + rand() * 9;
    const a = rand() * Math.PI * 2;
    ctx.fillStyle = `rgb(${Math.floor(150 * t)}, ${Math.floor(180 * t)}, ${Math.floor(82 * t)})`;
    for (const ox of [-size, 0, size]) {
      for (const oy of [-size, 0, size]) {
        if (x + ox < -20 || x + ox > size + 20 || y + oy < -20 || y + oy > size + 20) continue;
        ctx.beginPath();
        ctx.ellipse(x + ox, y + oy, length, length * 0.42, a, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  return finish(canvas, true, true);
}

/** Meadow ground: worn grass and earth. */
export function meadowTexture(kit: Kit): THREE.CanvasTexture {
  const patch = new Noise(512, 6, 6, 81);
  const fine = new Noise(512, 96, 2, 82);
  return paint(kit, 512, 512, true, true, (x, y, c) => {
    const p = patch.at(x, y);
    const f = fine.at(x, y);
    const earth = smooth(0.68, 0.84, p + (f - 0.5) * 0.15);
    const s = 0.55 + f * 0.8;
    const dry = smooth(0.4, 0.62, patch.at(x * 2 + 0.3, y * 2)) * 0.55;
    c[0] = clamp(mix(mix(0.3, 0.5, dry), 0.42, earth) * s, 0, 1);
    c[1] = clamp(mix(mix(0.42, 0.46, dry), 0.36, earth) * s, 0, 1);
    c[2] = clamp(mix(mix(0.15, 0.2, dry), 0.23, earth) * s, 0, 1);
  });
}

/** The snail's shell: honey bands that follow the coil, with fine growth lines across. */
export function shellTexture(kit: Kit): THREE.CanvasTexture {
  const noise = new Noise(256, 8, 4, 55);
  return paint(kit, 512, 128, true, true, (x, y, c) => {
    const band = smooth(0.09, 0.05, Math.abs(y - 0.3)) + smooth(0.06, 0.03, Math.abs(y - 0.52)) * 0.8;
    const lines = 0.88 + Math.sin(x * Math.PI * 2 * 64) * 0.06 + (noise.at(x, y) - 0.5) * 0.35;
    c[0] = clamp(mix(0.86, 0.38, band) * lines, 0, 1);
    c[1] = clamp(mix(0.62, 0.2, band) * lines, 0, 1);
    c[2] = clamp(mix(0.34, 0.11, band) * lines, 0, 1);
  });
}

/** A butterfly's wing on a clear background: pale, dark at the tip, one spot. */
export function wingTexture(kit: Kit): THREE.CanvasTexture {
  const canvas = kit.canvas2d(128, 128);
  const ctx = context(canvas);
  ctx.clearRect(0, 0, 128, 128);
  ctx.fillStyle = '#f2ead2';
  ctx.beginPath(); ctx.ellipse(62, 44, 58, 38, -0.45, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(44, 92, 38, 30, 0.5, 0, Math.PI * 2); ctx.fill();
  ctx.globalCompositeOperation = 'source-atop';
  ctx.fillStyle = '#d98a3c';
  ctx.beginPath(); ctx.ellipse(112, 14, 40, 30, 0.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#4a3a30';
  ctx.beginPath(); ctx.arc(66, 40, 6, 0, Math.PI * 2); ctx.fill();
  return finish(canvas, false, true);
}
