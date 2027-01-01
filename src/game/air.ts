// The air over the garden: fog that lies thicker near the ground, sheets of mist
// that drift at dawn, after rain and at dusk, leaves that come down and blow
// along the wall, and swifts over the meadow by day.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { clamp, ease, makeRng, smooth } from './noise';
import { leaf, Mesher } from './shapes';
import { grainTexture, mistTexture } from './textures';

/** The fog thickness of clear air, and of the thickest mist (sky.ts sets where between the two it is). */
export const CLEAR = 0.0075;
export const THICK = 0.013;

/**
 * Every lit material takes its fog from these four pieces of shader, so changing them once gives the
 * whole scene the same mist: as well as growing with distance, it lies low and thins out with height.
 */
export function lowFog(): void {
  THREE.ShaderChunk.fog_pars_vertex = '#ifdef USE_FOG\nvarying float vFogDepth;\nvarying vec3 vFogAt;\n#endif';
  THREE.ShaderChunk.fog_vertex = '#ifdef USE_FOG\nvFogDepth = -mvPosition.z;\nvFogAt = cameraPosition + vec3(mvPosition) * mat3(viewMatrix);\n#endif';
  THREE.ShaderChunk.fog_pars_fragment = '#ifdef USE_FOG\nuniform vec3 fogColor;\nvarying float vFogDepth;\nvarying vec3 vFogAt;\n#ifdef FOG_EXP2\nuniform float fogDensity;\n#else\nuniform float fogNear;\nuniform float fogFar;\n#endif\n#endif';
  THREE.ShaderChunk.fog_fragment = `#ifdef USE_FOG
#ifdef FOG_EXP2
float fogFactor = 1.0 - exp(-fogDensity * fogDensity * vFogDepth * vFogDepth);
float fogThick = clamp((fogDensity - ${CLEAR}) / ${(THICK - CLEAR).toFixed(5)}, 0.0, 1.0);
float fogLanes = 0.7 + 0.3 * sin(vFogAt.x * 0.31 + sin(vFogAt.z * 0.23) * 1.6);
float fogLow = fogThick * fogLanes * exp(-max(vFogAt.y, 0.0) * 0.36) * (1.0 - exp(-max(vFogDepth - 6.5, 0.0) * 0.05));
fogFactor = 1.0 - (1.0 - fogFactor) * (1.0 - fogLow * 0.8);
#else
float fogFactor = smoothstep(fogNear, fogFar, vFogDepth);
#endif
gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, fogFactor);
#endif`;
}

const SHEET_VERTEX = `
attribute vec4 aSheet;
attribute vec2 aSize;
uniform float uTime;
varying vec2 vAt;
varying float vFade;
void main() {
  vAt = uv;
  vec3 middle = aSheet.xyz;
  middle.x = mod(middle.x + uTime * aSheet.w + 45.0, 90.0) - 45.0;
  vec4 mv = viewMatrix * vec4(middle, 1.0);
  vec3 across = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
  vec3 place = middle + across * position.x * aSize.x + vec3(0.0, position.y * aSize.y, 0.0);
  mv = viewMatrix * vec4(place, 1.0);
  // Never in the player's face, and gone before it is carried round to the other side.
  vFade = smoothstep(5.0, 12.0, -mv.z) * smoothstep(45.0, 34.0, abs(middle.x));
  gl_Position = projectionMatrix * mv;
}`;

const SHEET_FRAGMENT = `
uniform sampler2D uSheet;
uniform vec3 uTint;
uniform float uThick;
varying vec2 vAt;
varying float vFade;
void main() {
  gl_FragColor = vec4(uTint, texture2D(uSheet, vAt).a * vFade * uThick);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

interface Blown { at: THREE.Vector3; spin: THREE.Vector3; turn: THREE.Euler; fall: number; phase: number }

const LEAVES = 22;
const SWIFTS = 7;

export class Air {
  private sheets: THREE.Mesh;
  private uniforms: { uSheet: { value: THREE.Texture }; uTint: { value: THREE.Color }; uThick: { value: number }; uTime: { value: number } };
  private leaves: THREE.InstancedMesh;
  private blown: Blown[] = [];
  private swifts: Array<{ group: THREE.Group; wings: THREE.Mesh[]; angle: number; wide: number; high: number; pace: number }> = [];
  private clock = 0;
  private aloft = 1;
  private m = new THREE.Matrix4();
  private q = new THREE.Quaternion();
  private one = new THREE.Vector3(1, 1, 1);

  constructor(kit: Kit, scene: THREE.Scene) {
    const rand = makeRng(515);
    this.uniforms = { uSheet: { value: mistTexture(kit) }, uTint: { value: new THREE.Color() }, uThick: { value: 0 }, uTime: { value: 0 } };
    // Mist: wide low sheets, most of them out over the meadow beyond the wall.
    const count = 14;
    const sheet = new THREE.InstancedBufferGeometry();
    const flat = new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0);
    sheet.setAttribute('position', flat.getAttribute('position'));
    sheet.setAttribute('uv', flat.getAttribute('uv'));
    sheet.setIndex(flat.getIndex());
    const place = new Float32Array(count * 4);
    const wide = new Float32Array(count * 2);
    for (let i = 0; i < count; i += 1) {
      const beyond = i % 3 !== 0;
      place.set([(rand() - 0.5) * 90, -0.6, beyond ? -7 - rand() * 30 : 13 + rand() * 22, 0.25 + rand() * 0.4], i * 4);
      wide.set([18 + rand() * 16, (beyond ? 6 : 4) + rand() * 5], i * 2);
    }
    sheet.setAttribute('aSheet', new THREE.InstancedBufferAttribute(place, 4));
    sheet.setAttribute('aSize', new THREE.InstancedBufferAttribute(wide, 2));
    sheet.instanceCount = count;
    this.sheets = new THREE.Mesh(sheet, new THREE.ShaderMaterial({ uniforms: this.uniforms, vertexShader: SHEET_VERTEX, fragmentShader: SHEET_FRAGMENT, transparent: true, depthWrite: false }));
    this.sheets.frustumCulled = false;
    this.sheets.renderOrder = 3;
    scene.add(this.sheets);

    // Leaves from the old tree.
    const blade = new Mesher();
    leaf(blade, new THREE.Vector3(0, 0, -0.16), new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 1, 0), 0.34, 0.085, 0.35, new THREE.Color(1, 1, 1), 4);
    const grain = grainTexture(kit, 120, 32);
    this.leaves = new THREE.InstancedMesh(blade.build(), new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.6, bumpMap: grain, bumpScale: 0.5 }), LEAVES);
    this.leaves.castShadow = true;
    this.leaves.receiveShadow = true;
    this.leaves.frustumCulled = false;
    const tints = [new THREE.Color(0.42, 0.5, 0.1), new THREE.Color(0.62, 0.45, 0.09), new THREE.Color(0.55, 0.26, 0.07), new THREE.Color(0.28, 0.42, 0.1)];
    for (let i = 0; i < LEAVES; i += 1) {
      this.blown.push({ at: new THREE.Vector3((rand() - 0.5) * 26, rand() * 14, rand() * 9), spin: new THREE.Vector3(rand() * 2 - 1, rand() * 2 - 1, rand() * 2 - 1).multiplyScalar(2.4), turn: new THREE.Euler(rand() * 6, rand() * 6, rand() * 6), fall: 0.5 + rand() * 0.5, phase: rand() * 6 });
      this.leaves.setColorAt(i, tints[i % tints.length]);
    }
    scene.add(this.leaves);

    // Swifts: a slim body and two swept wings.
    const dark = new THREE.MeshStandardMaterial({ color: 0x2c2a2a, roughness: 0.9, side: THREE.DoubleSide, bumpMap: grain, bumpScale: 0.5 });
    const body = new THREE.CapsuleGeometry(0.16, 1.1, 4, 8).rotateX(Math.PI / 2);
    const wing = new THREE.BufferGeometry();
    wing.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0.35, 0, 0, -0.2, 0.9, 0, 0.3, 0.9, 0, 0.3, 0, 0, -0.2, 0.95, 0, -0.1, 0.9, 0, 0.3, 0.95, 0, -0.1, 2.1, 0, -0.75], 3));
    wing.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 0, 1, 0.5, 0, 0.5, 0, 0, 1, 0.5, 1, 0.5, 0, 0.5, 1, 1, 1], 2));
    wing.computeVertexNormals();
    for (let i = 0; i < SWIFTS; i += 1) {
      const group = new THREE.Group();
      const right = new THREE.Mesh(wing, dark);
      const left = new THREE.Mesh(wing, dark);
      left.scale.x = -1;
      group.add(new THREE.Mesh(body, dark), right, left);
      scene.add(group);
      this.swifts.push({ group, wings: [right, left], angle: rand() * 6.3, wide: 17 + rand() * 16, high: 21 + rand() * 11, pace: 0.3 + rand() * 0.16 });
    }
  }

  /** `thick` is how misty it is, 0 to 1. Leaves come down as the camera passes, and blow along in a gust. */
  update(dt: number, state: { thick: number; gust: number; rain: number; night: number; day: number; tint: THREE.Color; quality: Kit['quality'] }, eye: THREE.Vector3): void {
    this.clock += dt;
    this.uniforms.uTime.value += dt * (1 + state.gust * 3);
    this.uniforms.uTint.value.copy(state.tint);
    this.uniforms.uThick.value = Math.max(0, state.thick - 0.08) * (1 - state.gust * 0.5) * 0.6;
    this.sheets.visible = state.thick > 0.08 && state.quality !== 'low';

    const few = state.quality === 'low' ? 0.5 : 1;
    this.leaves.count = Math.floor(LEAVES * few * (0.35 + state.gust * 0.65));
    this.blown.forEach((b, i) => {
      const sway = Math.sin(this.clock * 1.6 + b.phase);
      b.at.x += (0.35 + sway * 0.5 + state.gust * 4.4) * dt;
      b.at.y -= b.fall * (1 - state.gust * 0.55 + sway * 0.35) * dt;
      b.at.z += Math.cos(this.clock * 1.1 + b.phase) * 0.3 * dt;
      const quick = 0.5 + state.gust * 1.6;
      b.turn.set(b.turn.x + b.spin.x * quick * dt, b.turn.y + b.spin.y * quick * dt, b.turn.z + b.spin.z * quick * dt);
      if (b.at.y < 0.1 || b.at.x > eye.x + 15 || Math.abs(b.at.x - eye.x) > 22) {
        b.at.set(eye.x - 13 + Math.random() * (22 - state.gust * 12), Math.max(3, eye.y + 1 + Math.random() * 7), eye.z - 2 - Math.random() * 4.5);
      }
      this.leaves.setMatrixAt(i, this.m.compose(b.at, this.q.setFromEuler(b.turn), this.one));
    });
    this.leaves.instanceMatrix.needsUpdate = true;

    const out = state.rain < 0.1 && state.night < 0.3 && state.day > 0.06;
    this.aloft = ease(this.aloft, out ? 1 : 0, 0.5, dt);
    this.swifts.forEach((s, i) => {
      s.group.visible = this.aloft > 0.03;
      if (!s.group.visible) return;
      s.angle += s.pace * dt;
      const wide = s.wide * (1 + Math.sin(this.clock * 0.21 + i * 1.7) * 0.3);
      // They leave upward and come back down, so none is seen to appear.
      const high = s.high + Math.sin(this.clock * 0.37 + i * 2.1) * 4 + (1 - this.aloft) * 60;
      s.group.position.set(Math.cos(s.angle) * wide * 1.5, high, -30 + Math.sin(s.angle) * wide * 0.75);
      s.group.rotation.set(0, -s.angle, 0);
      s.group.rotateZ(-0.5 - Math.sin(this.clock * 0.5 + i) * 0.2);
      // A burst of quick beats, then a long glide.
      const beat = smooth(0.1, 0.5, Math.sin(this.clock * 0.9 + i * 2.6));
      const flap = clamp(0.12 + Math.sin(this.clock * 26 + i) * 0.55 * beat, -0.6, 0.7);
      s.wings[0].rotation.z = flap;
      s.wings[1].rotation.z = -flap;
    });
  }
}
