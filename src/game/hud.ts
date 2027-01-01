// What the game draws over the view: the arc of the day, and small leaf-edged
// markers for the drips, the snail and a seed on the wall. Everything is placed from the room the
// kit says is free, in a wide view and on a phone, upright and on its side.
import * as THREE from 'three';
import type { Kit, Rect } from '../platform/kit/types';
import { clamp } from './noise';
import { context } from './textures';
import { DAY, SHOWERS } from './tuning';

export type MarkerKind = 'drip' | 'snail' | 'seed';
export interface Marker { at: THREE.Vector3; kind: MarkerKind; /** 0 to 1 while something is being done to it. */ progress: number; strong: boolean }

const INK = '#f6f3e6';
const SHADE = 'rgba(16, 22, 12, 0.62)';
const LEAF = '#b9e36a';
const WATER = '#9fd8e6';
const HONEY = '#ffcf7a';

export class Overlay {
  private ctx: CanvasRenderingContext2D;
  private p = new THREE.Vector3();
  private toward = new THREE.Vector3();

  constructor(private kit: Kit) { this.ctx = context(kit.hud.canvas); }

  clear(): void { this.ctx.clearRect(0, 0, this.kit.hud.canvas.width, this.kit.hud.canvas.height); }

  draw(day: number, markers: readonly Marker[], camera: THREE.PerspectiveCamera): void {
    const layout = this.kit.hud.layout();
    this.clear();
    const free = layout.free;
    const margin = 12;
    // The day sits in the top row where there is a gap for it, and just under that row where there is not.
    const width = layout.shape === 'wide' ? 132 : 96;
    const height = layout.shape === 'wide' ? 34 : 26;
    const rowLeft = (layout.objective ? layout.objective.right : layout.inset.left) + margin;
    let rowRight = layout.width - layout.inset.right - margin;
    for (const piece of [layout.pause, layout.counters]) if (piece && piece.top + piece.bottom < layout.height) rowRight = Math.min(rowRight, piece.left - margin);
    let x = clamp(layout.width / 2 - width / 2, rowLeft, Math.max(rowLeft, rowRight - width));
    let y = layout.inset.top + margin;
    let inRow = rowRight - rowLeft >= width;
    if (inRow && layout.objective && layout.shape !== 'wide') x = rowRight - width;
    if (!inRow) { x = free.right - width - margin; y = free.top + 6; }
    const arc = inRow || free.bottom - free.top > height + 80 ? { left: x, top: y, right: x + width, bottom: y + height } : null;
    if (arc) this.arc(day, arc);
    this.markers(markers, camera, free, arc, margin);
  }

  private arc(day: number, box: Rect): void {
    const c = this.ctx;
    const cx = (box.left + box.right) / 2;
    const rx = (box.right - box.left) / 2 - 9;
    const base = box.bottom - 6;
    const ry = box.bottom - box.top - 15;
    const at = (t: number): [number, number] => [cx - Math.cos(t * Math.PI) * rx, base - Math.sin(t * Math.PI) * ry];
    c.save();
    c.lineCap = 'round';
    const line = (from: number, to: number, colour: string, size: number) => {
      c.beginPath();
      for (let i = 0; i <= 24; i += 1) { const [px, py] = at(from + ((to - from) * i) / 24); if (i === 0) c.moveTo(px, py); else c.lineTo(px, py); }
      c.strokeStyle = colour;
      c.lineWidth = size;
      c.stroke();
    };
    line(0, 1, SHADE, 7);
    line(0, 1, 'rgba(246, 243, 230, 0.45)', 2);
    // Where the showers are, so rain can be looked forward to.
    for (const [from, to] of SHOWERS) line(from / DAY, to / DAY, WATER, 3.5);
    const [sx, sy] = at(clamp(day, 0, 1));
    c.beginPath(); c.arc(sx, sy, 7.5, 0, Math.PI * 2); c.fillStyle = SHADE; c.fill();
    c.beginPath(); c.arc(sx, sy, 5.5, 0, Math.PI * 2); c.fillStyle = day > 0.95 ? '#dfe6ff' : HONEY; c.fill();
    c.restore();
  }

  private markers(markers: readonly Marker[], camera: THREE.PerspectiveCamera, free: Rect, arc: Rect | null, margin: number): void {
    const { width, height } = this.kit.hud.layout();
    const r = 13;
    const left = free.left + r + margin;
    const right = free.right - r - margin;
    const top_ = free.top + r + margin;
    const bottom = free.bottom - r - margin;
    if (right - left < 60 || bottom - top_ < 40) return;
    const placed: Array<[number, number]> = [];
    camera.getWorldDirection(this.toward);
    for (const m of markers) {
      this.p.copy(m.at).sub(camera.position);
      const behind = this.p.dot(this.toward) < 0;
      this.p.copy(m.at).project(camera);
      let x = (this.p.x * 0.5 + 0.5) * width;
      let y = (0.5 - this.p.y * 0.5) * height;
      if (behind) { x = width - x; y = height - y; }
      const inside = !behind && x > left && x < right && y - 34 > top_ && y - 34 < bottom;
      if (inside) y -= 34;
      const wantX = x;
      const wantY = y;
      x = clamp(x, left, right);
      y = clamp(y, top_, bottom);
      if (arc && x > arc.left - r - 4 && x < arc.right + r + 4 && y < arc.bottom + r + 13 && y > arc.top - r - 6) y = arc.bottom + r + 13;
      if (placed.some(([a, b]) => Math.hypot(a - x, b - y) < r * 2 + 6)) continue;
      placed.push([x, y]);
      this.badge(x, y, r, m, inside ? null : Math.atan2(wantY - y, wantX - x));
    }
  }

  private badge(x: number, y: number, r: number, m: Marker, pointing: number | null): void {
    const c = this.ctx;
    c.save();
    c.globalAlpha = m.strong ? 1 : 0.72;
    c.translate(x, y);
    if (pointing !== null) {
      c.save();
      c.rotate(pointing);
      c.beginPath(); c.moveTo(r + 7, 0); c.lineTo(r - 2, -7); c.lineTo(r - 2, 7); c.closePath();
      c.fillStyle = m.kind === 'drip' ? WATER : m.kind === 'seed' ? INK : HONEY;
      c.fill();
      c.restore();
    }
    c.beginPath(); c.arc(0, 0, r, 0, Math.PI * 2); c.fillStyle = SHADE; c.fill();
    c.lineWidth = 1.5;
    c.strokeStyle = 'rgba(246, 243, 230, 0.35)';
    c.stroke();
    if (m.progress > 0) {
      c.beginPath(); c.arc(0, 0, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * clamp(m.progress, 0, 1));
      c.strokeStyle = LEAF; c.lineWidth = 4; c.stroke();
    }
    if (m.kind === 'drip') {
      c.beginPath(); c.moveTo(0, -7.5); c.bezierCurveTo(3, -2.5, 5.5, 0, 5.5, 2.6); c.arc(0, 2.6, 5.5, 0, Math.PI); c.bezierCurveTo(-5.5, 0, -3, -2.5, 0, -7.5);
      c.fillStyle = WATER; c.fill();
    } else if (m.kind === 'seed') {
      // A seed on its parachute: the grain, the stalk and a fan of hairs.
      c.strokeStyle = INK; c.lineWidth = 1.5; c.lineCap = 'round';
      c.beginPath();
      c.moveTo(0, 7); c.lineTo(0, -1);
      for (let i = -2; i <= 2; i += 1) { c.moveTo(0, -1); c.lineTo(Math.sin(i * 0.52) * 7.5, -1 - Math.cos(i * 0.52) * 7); }
      c.stroke();
      c.beginPath(); c.ellipse(0, 6.5, 1.8, 3.2, 0, 0, Math.PI * 2); c.fillStyle = HONEY; c.fill();
    } else {
      // A snail in three strokes: the foot, the neck and the coil.
      c.strokeStyle = INK; c.lineWidth = 2.2; c.lineCap = 'round'; c.lineJoin = 'round';
      c.beginPath(); c.moveTo(-8, 6); c.lineTo(5, 6); c.quadraticCurveTo(8, 5, 7.5, -1); c.stroke();
      c.beginPath();
      for (let i = 0; i <= 26; i += 1) { const a = i * 0.36; const q = 0.6 + i * 0.19; const px = -2 + Math.cos(a) * q; const py = -0.4 + Math.sin(a) * q; if (i === 0) c.moveTo(px, py); else c.lineTo(px, py); }
      c.strokeStyle = HONEY; c.lineWidth = 1.8; c.stroke();
    }
    c.restore();
  }
}
