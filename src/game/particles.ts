// One pool of small bright points for everything that drifts, glints or
// splashes: dust in the sun, water, fireflies. One draw call.
import * as THREE from 'three';

const VERTEX = `
attribute float aSize;
attribute vec4 aColor;
uniform float uScale;
varying vec4 vColor;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vColor = aColor;
  gl_PointSize = min(aSize * uScale / max(0.1, -mv.z), uScale * 0.05);
  gl_Position = projectionMatrix * mv;
}`;

const FRAGMENT = `
varying vec4 vColor;
void main() {
  float a = smoothstep(1.0, 0.0, length(gl_PointCoord - 0.5) * 2.0);
  gl_FragColor = vec4(vColor.rgb * a * a * vColor.a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export interface Mote {
  x: number; y: number; z: number;
  vx: number; vy: number; vz: number;
  life: number; size: number;
  r: number; g: number; b: number;
  /** Upward pull each second; negative falls. */
  lift?: number;
  /** Share of its speed lost each second. */
  drag?: number;
}

const STRIDE = 14;

export class Particles {
  private count = 0;
  private data: Float32Array;
  private position: THREE.BufferAttribute;
  private colour: THREE.BufferAttribute;
  private size: THREE.BufferAttribute;
  private geometry = new THREE.BufferGeometry();
  private uniforms = { uScale: { value: 600 } };

  constructor(scene: THREE.Scene, private capacity: number) {
    this.data = new Float32Array(capacity * STRIDE);
    this.position = new THREE.BufferAttribute(new Float32Array(capacity * 3), 3).setUsage(THREE.DynamicDrawUsage);
    this.colour = new THREE.BufferAttribute(new Float32Array(capacity * 4), 4).setUsage(THREE.DynamicDrawUsage);
    this.size = new THREE.BufferAttribute(new Float32Array(capacity), 1).setUsage(THREE.DynamicDrawUsage);
    this.geometry.setAttribute('position', this.position);
    this.geometry.setAttribute('aColor', this.colour);
    this.geometry.setAttribute('aSize', this.size);
    this.geometry.setDrawRange(0, 0);
    const material = new THREE.ShaderMaterial({ vertexShader: VERTEX, fragmentShader: FRAGMENT, uniforms: this.uniforms, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true });
    const points = new THREE.Points(this.geometry, material);
    points.frustumCulled = false;
    points.renderOrder = 5;
    scene.add(points);
  }

  emit(s: Mote): void {
    if (this.count >= this.capacity) return;
    this.data.set([s.x, s.y, s.z, s.vx, s.vy, s.vz, s.life, s.life, s.size, s.r, s.g, s.b, s.lift ?? 0, s.drag ?? 0], this.count * STRIDE);
    this.count += 1;
  }

  burst(x: number, y: number, z: number, amount: number, speed: number, life: number, size: number, r: number, g: number, b: number, lift = 0): void {
    for (let i = 0; i < amount; i += 1) {
      const a = Math.random() * Math.PI * 2;
      const up = Math.random() * 2 - 1;
      const flat = Math.sqrt(1 - up * up);
      const v = speed * (0.35 + Math.random() * 0.65);
      this.emit({ x, y, z, vx: Math.cos(a) * flat * v, vy: up * v, vz: Math.sin(a) * flat * v, life: life * (0.5 + Math.random() * 0.5), size: size * (0.6 + Math.random() * 0.8), r, g, b, lift, drag: 1.6 });
    }
  }

  clear(): void { this.count = 0; }

  update(dt: number, viewHeight: number, fovDegrees: number): void {
    const d = this.data;
    let i = 0;
    while (i < this.count) {
      const o = i * STRIDE;
      d[o + 6] -= dt;
      if (d[o + 6] <= 0) {
        this.count -= 1;
        d.copyWithin(o, this.count * STRIDE, (this.count + 1) * STRIDE);
        continue;
      }
      const keep = Math.max(0, 1 - d[o + 13] * dt);
      d[o + 3] *= keep;
      d[o + 4] = d[o + 4] * keep + d[o + 12] * dt;
      d[o + 5] *= keep;
      for (let k = 0; k < 3; k += 1) d[o + k] += d[o + 3 + k] * dt;
      const t = d[o + 6] / d[o + 7];
      this.position.setXYZ(i, d[o], d[o + 1], d[o + 2]);
      this.colour.setXYZW(i, d[o + 9], d[o + 10], d[o + 11], Math.min(1, t * 2.5) * Math.min(1, (1 - t) * 6));
      this.size.setX(i, d[o + 8]);
      i += 1;
    }
    this.geometry.setDrawRange(0, this.count);
    this.position.needsUpdate = true;
    this.colour.needsUpdate = true;
    this.size.needsUpdate = true;
    this.uniforms.uScale.value = viewHeight / (2 * Math.tan((fovDegrees * Math.PI) / 360));
  }
}
