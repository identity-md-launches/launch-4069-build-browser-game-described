// The camera. It keeps out in the garden, looking along the wall past the moss,
// and leans over the top when the moss climbs there. The player can look around
// at any time; left alone it drifts to look the way the moss is spreading.
import * as THREE from 'three';
import { clamp, ease } from './noise';
import { alongAt, normalAt, outAt, pointAt, rideAt } from './stonework';

const SWING = 1.22;

export class View {
  /** 0 looks straight at the wall; positive looks along it toward greater u. */
  yaw = 0.55;
  distance = 7.4;
  readonly focus = new THREE.Vector3();
  /** 0 on the face, 1 on top. */
  over = 0;
  private tilt = 0;
  private lead = 1;
  private quiet = 9;
  private near = 7.4;
  /** How far the picture is moved aside for a menu, and how far it should be: shares of the view, right and up. */
  private asideX = 0;
  private asideY = 0;
  /** True while one of the kit's panels stands over the view. */
  behindPanel = false;
  /** How far up the picture moves for a panel in a tall view: further for the end panel, which is the taller. */
  rise = 0.41;
  private at = new THREE.Vector3();
  private n = new THREE.Vector3();
  private along = new THREE.Vector3();
  private out = new THREE.Vector3();
  private look = new THREE.Vector3();

  constructor(private camera: THREE.PerspectiveCamera) {}

  reset(yaw: number): void {
    this.yaw = yaw;
    this.tilt = 0;
    this.lead = Math.sign(yaw) || 1;
    this.quiet = 9;
    this.over = 0;
  }

  turn(x: number, y: number): void {
    if (x !== 0 || y !== 0) this.quiet = 0;
    this.yaw = clamp(this.yaw + x, -SWING, SWING);
    this.tilt = clamp(this.tilt - y, -0.6, 0.85);
  }

  /** `drift` is how fast the moss is moving along the wall, -1 to 1. */
  update(dt: number, u: number, v: number, drift: number, snap: boolean): void {
    this.quiet += dt;
    if (Math.abs(drift) > 0.35) this.lead = Math.sign(drift);
    if (this.quiet > 3 && Math.abs(drift) > 0.2) this.yaw = ease(this.yaw, this.lead * 0.62, 0.55, dt);
    normalAt(u, v, this.n);
    this.over = snap ? clamp(this.n.y, 0, 1) : ease(this.over, clamp(this.n.y, 0, 1), 2.4, dt);
    pointAt(u, v, rideAt(u, v) + 0.45, this.at);
    if (snap) this.focus.copy(this.at); else this.focus.lerp(this.at, 1 - Math.exp(-dt * 5));
    alongAt(u, this.along);
    outAt(u, this.out);
    // A tall narrow view stands further back, so as much of the wall shows across it.
    const tall = this.camera.aspect < 0.8;
    const wanted = this.distance * (tall ? 1.3 : 1);
    this.near = snap ? wanted : ease(this.near, wanted, 1.5, dt);
    const pitch = clamp(0.1 + this.over * 0.42 + this.tilt, -0.45, 1.25);
    const flat = Math.cos(pitch) * this.near;
    // Never swing past the ends of the wall, where the tree and the pier stand.
    const aside = clamp(-Math.sin(this.yaw) * flat, -21 - u, 21 - u);
    const c = this.camera.position;
    c.copy(this.focus).addScaledVector(this.out, Math.max(1.8, Math.cos(this.yaw) * flat)).addScaledVector(this.along, aside);
    c.y = Math.max(1.5, this.focus.y + Math.sin(pitch) * this.near);
    this.look.copy(this.focus).addScaledVector(this.along, Math.sin(this.yaw) * 1.5 * Math.min(1, this.camera.aspect * 0.7));
    this.look.y += 0.55 - this.over * 0.2;
    this.camera.lookAt(this.look);

    // The title and end panels stand on the left of a wide view and across the middle of a tall one.
    // The picture moves to where there is room beside them, and back to the middle for play.
    const toX = this.behindPanel && !tall ? 0.2 : 0;
    const toY = this.behindPanel && tall ? this.rise : 0;
    this.asideX = snap ? toX : ease(this.asideX, toX, 1.1, dt);
    this.asideY = snap ? toY : ease(this.asideY, toY, 1.1, dt);
    const a = this.camera.aspect;
    this.camera.setViewOffset(a, 1, -this.asideX * a, this.asideY, a, 1);
  }
}
