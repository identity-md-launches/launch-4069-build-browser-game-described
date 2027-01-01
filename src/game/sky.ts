// The day itself: the sun's path, the colour of the light, clouds, rain, the
// rainbow after the last shower, then the moon and the first stars.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { CLEAR, THICK } from './air';
import { clamp, mix, smooth } from './noise';
import { DAY, GATHER, GUSTS, SHOWERS } from './tuning';

interface Hour { t: number; zenith: number; horizon: number; sun: number; power: number; ground: number; fill: number }

// What the light is like at moments of the day. Everything between is blended.
const HOURS: readonly Hour[] = [
  { t: 0.0, zenith: 0x5a78a8, horizon: 0xf0bfa4, sun: 0xffb27a, power: 1.6, ground: 0x4a4a40, fill: 1.0 },
  { t: 0.09, zenith: 0x5f93cc, horizon: 0xffd9ae, sun: 0xffcf98, power: 3.4, ground: 0x5c5a3e, fill: 1.1 },
  { t: 0.28, zenith: 0x4c8fd6, horizon: 0xd4e6ee, sun: 0xfff0d6, power: 3.3, ground: 0x5c5f40, fill: 0.95 },
  { t: 0.55, zenith: 0x4488d2, horizon: 0xdbe8ea, sun: 0xfff2dc, power: 3.3, ground: 0x5c5f40, fill: 0.9 },
  { t: 0.78, zenith: 0x5a8ac2, horizon: 0xf8dcae, sun: 0xffce86, power: 4.2, ground: 0x6a5e3c, fill: 1.05 },
  { t: 0.9, zenith: 0x5a6aa8, horizon: 0xf8a469, sun: 0xffa052, power: 4.2, ground: 0x5a4a38, fill: 0.85 },
  { t: 0.96, zenith: 0x3c4a80, horizon: 0xd67f76, sun: 0xff7a48, power: 0.0, ground: 0x54505c, fill: 1.6 },
  { t: 1.0, zenith: 0x1c2852, horizon: 0x6d668e, sun: 0xa8bcf0, power: 1.5, ground: 0x343c52, fill: 1.3 },
];

const DOME_VERTEX = `
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 p = projectionMatrix * mat4(mat3(modelViewMatrix)) * vec4(position, 1.0);
  gl_Position = p.xyww;
}`;

const DOME_FRAGMENT = `
varying vec3 vDir;
uniform vec3 uZenith;
uniform vec3 uHorizon;
uniform vec3 uSunColor;
uniform vec3 uSun;
uniform vec3 uMoon;
uniform float uCloud;
uniform float uNight;
uniform float uBow;
uniform float uTime;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p) {
  float s = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) { s += a * noise(p); p = p * 2.03 + 7.1; a *= 0.5; }
  return s;
}
void main() {
  vec3 d = normalize(vDir);
  float h = clamp(d.y, 0.0, 1.0);
  vec3 sky = mix(uHorizon, uZenith, pow(h, 0.55));
  float toSun = max(0.0, dot(d, uSun));
  float day = 1.0 - uNight;
  sky += uSunColor * (pow(toSun, 6.0) * 0.16 + pow(toSun, 60.0) * 0.4) * day;
  sky += uSunColor * smoothstep(0.9993, 0.9997, toSun) * 9.0 * day * (1.0 - uCloud);
  vec2 star = d.xz / (0.4 + d.y) * 46.0;
  float twinkle = 0.75 + 0.25 * sin(uTime * 2.0 + hash(floor(star)) * 40.0);
  float lit = step(0.982, hash(floor(star))) * smoothstep(0.34, 0.0, length(fract(star) - 0.5));
  sky += vec3(0.9, 0.95, 1.1) * lit * uNight * twinkle * smoothstep(0.04, 0.3, d.y) * 1.6;
  float toMoon = dot(d, uMoon);
  sky += vec3(0.95, 0.96, 0.9) * smoothstep(0.99905, 0.99925, toMoon) * uNight * 1.6;
  sky += vec3(0.4, 0.45, 0.6) * pow(max(0.0, toMoon), 90.0) * uNight * 0.35;
  float angle = degrees(acos(clamp(dot(d, -normalize(vec3(uSun.x, uSun.y * 0.45, uSun.z))), -1.0, 1.0)));
  float band = (angle - 39.5) / 3.6;
  vec3 bow = clamp(vec3(1.5 - abs(band - 1.0) * 2.6, 1.3 - abs(band - 0.56) * 3.0, 1.3 - abs(band - 0.16) * 3.0), 0.0, 1.0);
  sky += bow * uBow * 0.3 * smoothstep(-0.02, 0.12, d.y);
  if (d.y > 0.0) {
    vec2 p = d.xz / (d.y + 0.16) * 1.15 + vec2(uTime * 0.006, uTime * 0.002);
    float body = fbm(p);
    float cover = mix(0.6, 0.24, uCloud);
    float c = smoothstep(cover, cover + 0.3, body) * smoothstep(0.0, 0.1, d.y);
    float thick = fbm(p + uSun.xz * 0.16);
    vec3 pale = mix(uHorizon * 1.08 + uSunColor * 0.22 * day, uZenith * 0.6 + uHorizon * 0.42, clamp(thick * 1.25 - 0.15, 0.0, 1.0));
    pale = mix(pale, vec3(0.34, 0.38, 0.43) * (0.35 + 0.65 * day), uCloud * 0.72);
    sky = mix(sky, pale, c * 0.88);
  }
  gl_FragColor = vec4(sky, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

const RAIN_VERTEX = `
attribute vec3 aSeed;
attribute float aEnd;
uniform float uTime;
uniform vec3 uEye;
uniform vec3 uBox;
varying float vFade;
void main() {
  vec3 p = aSeed * uBox;
  float speed = 15.0 + aSeed.x * 5.0;
  p.y -= uTime * speed;
  p.x -= uTime * 1.2;
  p = mod(p - uEye + uBox * 0.5, uBox) - uBox * 0.5 + uEye;
  p.y += aEnd * 0.62;
  p.x += aEnd * 0.05;
  vec4 mv = viewMatrix * vec4(p, 1.0);
  vFade = smoothstep(0.6, 3.0, -mv.z) * (0.35 + 0.65 * aEnd);
  gl_Position = projectionMatrix * mv;
}`;

const RAIN_FRAGMENT = `
varying float vFade;
uniform float uRain;
uniform vec3 uTint;
void main() {
  gl_FragColor = vec4(uTint, vFade * uRain * 0.34);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

/** How hard it rains, 0 to 1, this many seconds into the day. */
export function rainAt(seconds: number): number {
  let rain = 0;
  for (const [from, to] of SHOWERS) rain = Math.max(rain, smooth(from, from + 5, seconds) * smooth(to, to - 6, seconds));
  return rain;
}

/** How much cloud there is, 0 to 1. It gathers before the rain. */
export function cloudAt(seconds: number): number {
  let cloud = 0;
  for (const [from, to] of SHOWERS) cloud = Math.max(cloud, smooth(from - GATHER, from + 2, seconds) * smooth(to + 6, to - 4, seconds));
  return cloud;
}

/** How much mist there is, 0 to 1: it lifts after dawn, steams off the stone after a shower and gathers at dusk. */
export function mistAt(seconds: number): number {
  const day = seconds / DAY;
  let mist = Math.max(smooth(0.17, 0.02, day), smooth(0.9, 0.99, day) * 0.7, rainAt(seconds) * 0.8);
  for (const [, to] of SHOWERS) mist = Math.max(mist, smooth(to - 8, to + 2, seconds) * smooth(to + 34, to + 5, seconds) * 0.7);
  return mist;
}

/** How hard the wind blows along the wall, 0 to 1. */
export function gustAt(seconds: number): number {
  let gust = 0;
  for (const [from, to] of GUSTS) gust = Math.max(gust, smooth(from, from + 3, seconds) * smooth(to, to - 5, seconds));
  return gust;
}

export class Sky {
  readonly horizon = new THREE.Color();
  rain = 0;
  cloud = 0;
  gust = 0;
  night = 0;
  mist = 0;
  private zenith = new THREE.Color();
  private sunColour = new THREE.Color();
  private ground = new THREE.Color();
  private grey = new THREE.Color();
  private sun: THREE.DirectionalLight;
  private fill: THREE.HemisphereLight;
  private dome: THREE.Mesh;
  private streaks: THREE.LineSegments;
  private uniforms = {
    uZenith: { value: this.zenith }, uHorizon: { value: this.horizon }, uSunColor: { value: this.sunColour },
    uSun: { value: new THREE.Vector3(1, 0, 0) }, uMoon: { value: new THREE.Vector3(-0.42, 0.42, -0.8).normalize() },
    uCloud: { value: 0 }, uNight: { value: 0 }, uBow: { value: 0 }, uTime: { value: 0 },
  };
  private rainUniforms = { uTime: { value: 0 }, uEye: { value: new THREE.Vector3() }, uBox: { value: new THREE.Vector3(18, 15, 18) }, uRain: { value: 0 }, uTint: { value: new THREE.Color(0.75, 0.82, 0.88) } };
  private from = new THREE.Vector3();

  constructor(private kit: Kit, private scene: THREE.Scene) {
    this.dome = new THREE.Mesh(new THREE.SphereGeometry(300, 32, 20), new THREE.ShaderMaterial({ uniforms: this.uniforms, vertexShader: DOME_VERTEX, fragmentShader: DOME_FRAGMENT, side: THREE.BackSide, depthWrite: false }));
    this.dome.frustumCulled = false;
    this.dome.renderOrder = 1; // after everything solid, so clouds are only worked out where sky shows
    scene.add(this.dome);
    scene.fog = new THREE.FogExp2(0xffffff, CLEAR);

    this.sun = new THREE.DirectionalLight(0xffffff, 3);
    this.sun.castShadow = true;
    const map = kit.quality === 'high' ? 2048 : 1024;
    this.sun.shadow.mapSize.set(map, map);
    this.sun.shadow.camera.near = 1;
    this.sun.shadow.camera.far = 90;
    this.sun.shadow.camera.left = -15;
    this.sun.shadow.camera.right = 15;
    this.sun.shadow.camera.top = 15;
    this.sun.shadow.camera.bottom = -15;
    this.sun.shadow.bias = -0.0006;
    this.sun.shadow.normalBias = 0.05;
    scene.add(this.sun, this.sun.target);
    this.fill = new THREE.HemisphereLight(0xffffff, 0x444444, 1);
    scene.add(this.fill);

    const drops = 1500;
    const seed = new Float32Array(drops * 6);
    const end = new Float32Array(drops * 2);
    for (let i = 0; i < drops; i += 1) {
      const a = [Math.random(), Math.random(), Math.random()];
      seed.set(a, i * 6);
      seed.set(a, i * 6 + 3);
      end[i * 2 + 1] = 1;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(drops * 6), 3));
    geometry.setAttribute('aSeed', new THREE.BufferAttribute(seed, 3));
    geometry.setAttribute('aEnd', new THREE.BufferAttribute(end, 1));
    this.streaks = new THREE.LineSegments(geometry, new THREE.ShaderMaterial({ uniforms: this.rainUniforms, vertexShader: RAIN_VERTEX, fragmentShader: RAIN_FRAGMENT, transparent: true, depthWrite: false }));
    this.streaks.frustumCulled = false;
    this.streaks.renderOrder = 4;
    scene.add(this.streaks);
    scene.environment = this.reflections();
  }

  /** One soft sky, made once, that every lit surface reflects. */
  private reflections(): THREE.Texture {
    const room = new THREE.Scene();
    const dome = new THREE.SphereGeometry(20, 24, 16);
    const at = dome.attributes.position;
    const colours = new Float32Array(at.count * 3);
    for (let i = 0; i < at.count; i += 1) {
      const h = at.getY(i) / 20;
      const t = clamp(h, 0, 1);
      const low = smooth(0.05, -0.15, h);
      colours[i * 3] = mix(mix(0.85, 0.32, t), 0.16, low);
      colours[i * 3 + 1] = mix(mix(0.88, 0.5, t), 0.18, low);
      colours[i * 3 + 2] = mix(mix(0.86, 0.85, t), 0.1, low);
    }
    dome.setAttribute('color', new THREE.BufferAttribute(colours, 3));
    room.add(new THREE.Mesh(dome, new THREE.MeshBasicMaterial({ side: THREE.BackSide, vertexColors: true })));
    const lamp = new THREE.MeshBasicMaterial();
    lamp.color.setRGB(9, 8, 6.4);
    const bright = new THREE.Mesh(new THREE.SphereGeometry(2.6, 16, 12), lamp);
    bright.position.set(6, 10, 11);
    room.add(bright);
    const generator = new THREE.PMREMGenerator(this.kit.renderer);
    const texture = generator.fromScene(room, 0.03).texture;
    generator.dispose();
    return texture;
  }

  /** Sets the light for a moment of the day, 0 dawn to 1 dusk, around the place being looked at. */
  update(day: number, dt: number, focus: THREE.Vector3, camera: THREE.Camera): void {
    let i = 0;
    while (i < HOURS.length - 2 && day >= HOURS[i + 1].t) i += 1;
    const a = HOURS[i];
    const b = HOURS[i + 1];
    const t = smooth(0, 1, (day - a.t) / (b.t - a.t));
    this.zenith.set(a.zenith).lerp(this.grey.set(b.zenith), t);
    this.horizon.set(a.horizon).lerp(this.grey.set(b.horizon), t);
    this.sunColour.set(a.sun).lerp(this.grey.set(b.sun), t);
    this.ground.set(a.ground).lerp(this.grey.set(b.ground), t);
    this.rain = rainAt(day * DAY);
    this.cloud = cloudAt(day * DAY);
    this.gust = gustAt(day * DAY);
    this.mist = mistAt(day * DAY);
    this.night = smooth(0.945, 1, day);
    const dull = this.cloud * 0.8;
    this.grey.setRGB(0.36, 0.41, 0.47).multiplyScalar(1 - this.night * 0.7);
    this.zenith.lerp(this.grey, dull * 0.7);
    this.grey.setRGB(0.62, 0.67, 0.7).multiplyScalar(1 - this.night * 0.7);
    this.horizon.lerp(this.grey, dull * 0.75);

    const arc = clamp((day + 0.035) / 0.995, 0, 1) * Math.PI;
    const rise = Math.max(0.02, Math.sin(arc)) * 0.92;
    const flat = Math.sqrt(1 - rise * rise);
    this.uniforms.uSun.value.set(Math.cos(arc) * flat, rise, (0.9 + Math.sin(arc) * 0.1) * flat).normalize();
    this.from.copy(this.uniforms.uSun.value);
    // The sun never sets for the shadows: near the horizon they are drawn from a little higher.
    this.from.y = Math.max(0.16, this.from.y);
    if (day > 0.96) this.from.set(-0.35, 0.75, 0.75); // moonlight, into the garden so the wall can be seen
    this.from.normalize();
    this.sun.target.position.copy(focus);
    this.sun.position.copy(focus).addScaledVector(this.from, 45);
    this.sun.color.copy(this.sunColour);
    this.sun.intensity = mix(a.power, b.power, t) * (1 - this.cloud * 0.8);
    this.fill.color.copy(this.zenith).lerp(this.horizon, 0.45);
    this.fill.groundColor.copy(this.ground);
    this.fill.intensity = mix(a.fill, b.fill, t) * (1 + this.cloud * 0.15);
    this.scene.environmentIntensity = mix(0.36, 0.14, this.night) * (1 - this.cloud * 0.25);
    if (this.scene.fog instanceof THREE.FogExp2) {
      this.scene.fog.color.copy(this.horizon);
      this.scene.fog.density = mix(CLEAR, THICK, this.mist);
    }

    this.uniforms.uCloud.value = this.cloud;
    this.uniforms.uNight.value = this.night;
    const last = SHOWERS[SHOWERS.length - 1];
    const s = day * DAY;
    this.uniforms.uBow.value = smooth(last[0] + 8, last[0] + 16, s) * smooth(last[1] + 18, last[1] + 6, s);
    this.uniforms.uTime.value += dt;
    this.dome.position.copy(camera.position);
    this.rainUniforms.uTime.value += dt;
    this.rainUniforms.uEye.value.copy(camera.position);
    this.rainUniforms.uRain.value = this.rain;
    this.streaks.visible = this.rain > 0.01;
  }
}
