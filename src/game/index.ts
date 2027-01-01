// Moss: be a patch of moss on an old stone wall, for one day from dawn to dusk.
//
// Spread toward the drips to drink, bloom tiny flowers when it rains, and
// shelter a snail. Nothing is against you and the day always ends well.
//
// This file is the rules of the day. The shape of the wall is stonework.ts,
// where moss has grown is growth.ts, the moss itself and the player moss.ts,
// the light and weather sky.ts, the places and numbers tuning.ts.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import type { Game, GameDefinition, InputState, Kit } from '../platform/kit/types';
import { createSound } from './audio';
import { Drips } from './drips';
import { Finds } from './finds';
import { Flowers } from './flowers';
import { buildGarden } from './garden';
import { Growth } from './growth';
import { Overlay, type Marker } from './hud';
import { Life } from './life';
import { buildWall, Carpet, Heart, plantFerns, type Living } from './moss';
import { clamp, ease } from './noise';
import { Particles } from './particles';
import { Sky } from './sky';
import { Snail } from './snail';
import { alongAt, normalAt, V_PLAY } from './stonework';
import { grainTexture } from './textures';
import { CREEP, DAY, DRIPS, FINDS, FLOWERS, SCORE, SHOWERS, SNAIL, START, U_PLAY, V_LOW, WATER } from './tuning';
import { View } from './view';

// A glint of sun off wet stone can be thousands of times brighter than the sky.
// Held to a sane brightness, it sparkles; left alone, the glow would fill the view.
const HOLD = {
  name: 'HoldGlints',
  uniforms: { tDiffuse: { value: null } },
  vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: 'uniform sampler2D tDiffuse; varying vec2 vUv; void main() { gl_FragColor = clamp(texture2D(tDiffuse, vUv), 0.0, 5.0); }',
};

function setup(kit: Kit): Game {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 16 / 9, 0.1, 700);
  kit.renderer.toneMappingExposure = 1.02;

  const growth = new Growth(DRIPS);
  const living: Living = {
    uGrow: { value: growth.texture },
    uFuzz: { value: grainTexture(kit, 3, 32) },
    uTime: { value: 0 },
    uWet: { value: 0 },
    uHeart: { value: new THREE.Vector4(0, 0, 0, 1.7) },
  };
  const sky = new Sky(kit, scene);
  buildWall(kit, scene, living);
  const carpet = new Carpet(kit, scene, living, growth);
  plantFerns(kit, scene);
  const garden = buildGarden(kit, scene);
  const particles = new Particles(scene, 900);
  const flowers = new Flowers(kit, scene, growth, living);
  const heart = new Heart(kit, scene);
  const snail = new Snail(kit, scene, growth);
  const finds = new Finds(kit, scene, particles);
  const life = new Life(kit, scene, flowers, particles);
  const sound = createSound(kit);
  const overlay = new Overlay(kit);
  const view = new View(camera);

  // ---- the day ---------------------------------------------------------------
  let u = START.u;
  let v = START.v;
  let du = 0;
  let dv = 0;
  let time = 0;
  let day = 0;
  let water = WATER.start;
  let spreading = 0;
  let plantIn = 0;
  let shelterFor = 0;
  let thirsty = false;
  let score = 0;
  let wasRaining = false;
  let showers = 0;
  let duskTold = false;
  let hinted = 0;
  let calm = 0;
  let playing = false;
  let ended = false;
  let idleClock = 0;
  let goalText = '';
  const heading = new THREE.Vector3();
  const across = new THREE.Vector3();
  const facing = new THREE.Vector3();
  const size = new THREE.Vector2();
  const snailMark: Marker = { at: new THREE.Vector3(), kind: 'snail', progress: 0, strong: true };

  const drips = new Drips(kit, scene, growth, particles, (index, at, awake) => {
    facing.copy(at).sub(camera.position);
    const far = facing.length();
    across.set(1, 0, 0).applyQuaternion(camera.quaternion);
    sound.drip(index, clamp(1.25 - far / 19, 0, 1), facing.dot(across) / Math.max(1, far), awake);
  });
  const dripMarks: Marker[] = drips.list.map((d) => ({ at: d.pool, kind: 'drip', progress: 0, strong: false }));

  const word = (input: InputState, touch: string, key: string, pad: string): string => (input.device === 'touch' ? touch : input.device === 'gamepad' ? pad : key);
  const say = (text: string, seconds: number) => { kit.hud.say(text, seconds); calm = seconds; };

  const clearDay = () => {
    growth.clear();
    flowers.clear();
    drips.reset();
    finds.reset();
    snail.reset();
    life.reset();
    particles.clear();
    du = 0;
    dv = 0;
    ended = false;
    sound.hum(0);
  };

  const count = (): number => Math.round(growth.area * SCORE.area + flowers.opened * SCORE.flower + drips.awake * SCORE.drip + snail.sheltered * SCORE.shelter + finds.found * SCORE.find);

  /** Everything that lives whether or not a day is being played. */
  const alive = (dt: number, speed: number) => {
    living.uTime.value += dt;
    carpet.update(dt, kit.quality);
    living.uWet.value = ease(living.uWet.value, sky.rain, sky.rain > living.uWet.value ? 0.6 : 0.09, dt);
    growth.update(dt, sky.rain);
    if (sky.rain > 0.35) flowers.water(dt);
    flowers.update(dt);
    drips.update(dt, sky.rain);
    finds.update(dt);
    snail.update(dt, day > 0.86);
    alongAt(u, heading).multiplyScalar(du);
    normalAt(u, v, across);
    // Up the wall, at right angles to its face: over the lip this turns into "away".
    facing.set(across.x, across.y, across.z).cross(alongAt(u, heading)).normalize();
    heading.multiplyScalar(du).addScaledVector(facing, dv).addScaledVector(across, 0.25).normalize();
    heart.update(dt, u, v, heading, speed, kit.reducedMotion);
    living.uHeart.value.set(heart.group.position.x, heart.group.position.y, heart.group.position.z, 1.7);
    sky.update(day, dt, view.focus, camera);
    life.update(dt, day, sky.rain, sky.night, u, v, camera.position);
    garden.update(dt, sky.night, 0.7 + sky.cloud * 0.9, kit.quality);
    sound.update(dt, { day, rain: sky.rain, night: sky.night, fullness: drips.awake / DRIPS.length, spreading });
    kit.renderer.getDrawingBufferSize(size);
    particles.update(dt, size.y, camera.fov);
  };

  /** The wall as it might look late in a good day, for behind the title. */
  const showpiece = () => {
    clearDay();
    u = 1.4;
    v = 4.6;
    for (const [a, b, r] of [[0, 3, 1.7], [1.4, 4.6, 1.9], [3.2, 3.6, 2.1], [5, 3, 1.9], [-1.8, 4.4, 1.5], [6.8, 4.4, 1.5], [2.6, 6.4, 1.6], [8.4, 5.2, 1.2], [-3.6, 5.2, 1.1]]) growth.spread(a, b, r);
    for (let i = 0; i < 200; i += 1) growth.update(0.05, 0);
    for (let i = 0; i < 90; i += 1) flowers.plant(1 + (Math.random() - 0.3) * 8, 4 + (Math.random() - 0.5) * 3.5, 2, true, i % 2);
    day = 0.1;
    view.reset(0.75);
    view.distance = 7;
    view.update(0, u, v, 0, true);
  };

  // ---- drawing, with a soft glow on what is bright ---------------------------
  let composer: EffectComposer | null = null;
  let drawnAt = '';
  const render = (renderer: THREE.WebGLRenderer) => {
    if (kit.quality === 'low') { renderer.render(scene, camera); return; }
    renderer.getDrawingBufferSize(size);
    if (!composer) {
      composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(size.x, size.y, { type: THREE.HalfFloatType, samples: kit.quality === 'high' ? 4 : 2 }));
      composer.setPixelRatio(1);
      composer.addPass(new RenderPass(scene, camera));
      composer.addPass(new ShaderPass(HOLD));
      composer.addPass(new UnrealBloomPass(new THREE.Vector2(size.x / 2, size.y / 2), 0.2, 0.6, 1.0));
      composer.addPass(new OutputPass());
    }
    const key = `${size.x}x${size.y}`;
    if (key !== drawnAt) { drawnAt = key; composer.setSize(size.x, size.y); }
    composer.render();
  };

  // ---- the hints: one at a time, only when nothing else is being said --------
  const hint = (input: InputState) => {
    if (calm > 0) return;
    if (hinted === 0 && time > 7) {
      hinted = 1;
      say('Moss moves fast through moss and slowly over bare stone. The drop marks point to the drips.', 7);
    } else if (hinted === 1 && drips.awake > 0 && flowers.buds + flowers.opened === 0 && sky.rain < 0.2 && time > 24) {
      hinted = 2;
      say(`${word(input, 'Hold Bloom', 'Hold the left mouse button or F', 'Hold the right trigger')} to set buds. They open when it rains.`, 6);
    } else if (thirsty && water < 0.02) {
      thirsty = false;
      say('You are dry, so you creep slowly. A drip or a shower will put that right.', 5);
    }
  };

  const endDay = () => {
    ended = true;
    playing = false;
    score = Math.max(score, count());
    sound.hum(0);
    overlay.clear();
    const share = Math.round(growth.share * 100);
    const reason = snail.sheltered > 0 && flowers.opened > 0
      ? 'The snail is asleep, the flowers have closed over their dew, and the wall is a little greener than it was.'
      : snail.sheltered > 0 ? 'The snail is asleep under your leaves, and the wall is a little greener than it was.'
        : flowers.opened > 0 ? 'Your flowers hold the last of the light, and the wall is a little greener than it was.'
          : 'The stone gives back the warmth of the day. There is no hurry. Moss has all the time there is.';
    kit.end({
      won: true,
      title: 'Dusk settles on the wall',
      reason,
      results: [
        { label: 'Wall grown over', value: `${share}%` },
        { label: 'Drips reached', value: `${drips.awake}/${DRIPS.length}` },
        { label: 'Flowers opened', value: String(flowers.opened) },
        { label: 'Snail sheltered', value: String(snail.sheltered) },
        { label: 'Lost things found', value: `${finds.found}/${FINDS.length}` },
        { label: 'Butterflies drawn', value: String(Math.min(6, Math.floor(flowers.opened / 10))) },
      ],
    });
  };

  const game: Game = {
    scene,
    camera,
    render,
    start() {
      clearDay();
      u = START.u;
      v = START.v;
      time = 0;
      day = 0;
      water = WATER.start;
      spreading = 0;
      plantIn = 0;
      shelterFor = 0;
      thirsty = true;
      score = 0;
      wasRaining = false;
      showers = 0;
      duskTold = false;
      hinted = 0;
      goalText = '';
      playing = true;
      living.uWet.value = 0;
      growth.spread(u, v, 1.5);
      for (let i = 0; i < 60; i += 1) growth.update(0.05, 0);
      view.distance = 7.4;
      view.reset(0.5);
      view.update(0, u, v, 0, true);
      say('First light. You are a patch of moss. Creep over the stone toward the drip.', 6);
    },
    update(dt: number, input: InputState) {
      if (!playing) return;
      time += dt;
      day = clamp(time / DAY, 0, 1);
      calm = Math.max(0, calm - dt);

      // Look, then move. On the face, up is up. On top, forward is the way the camera looks.
      view.turn(input.look.x, input.look.y);
      const swing = view.yaw * view.over;
      const wantU = input.move.x * Math.cos(swing) + input.move.y * Math.sin(swing);
      const wantV = input.move.y * Math.cos(swing) - input.move.x * Math.sin(swing);
      const push = Math.min(1, Math.hypot(wantU, wantV));
      const ahead = push > 0.05 ? growth.at(u + (wantU / push) * 1.3, v + (wantV / push) * 1.3) : 1;
      const own = clamp((ahead - 0.35) * 2.6, 0, 1);
      const bare = (water > 0.01 ? CREEP.stone : CREEP.dry) + sky.rain * CREEP.rain;
      const pace = bare + (CREEP.moss - bare) * own;
      du = ease(du, wantU * pace, 5, dt);
      dv = ease(dv, wantV * pace, 5, dt);
      u = clamp(u + du * dt, -U_PLAY, U_PLAY);
      v = clamp(v + dv * dt, V_LOW, V_PLAY);
      const speed = Math.hypot(du, dv);

      // Spread. New moss takes water to grow.
      const area = growth.spread(u, v, water > 0.01 ? 1.12 : 0.9);
      water = clamp(water - area * WATER.perArea + sky.rain * WATER.rain * dt, 0, 1);
      if (water > 0.25) thirsty = true;
      spreading = ease(spreading, clamp((speed * (1 - own)) / 1.2, 0, 1), 6, dt);

      // Drink.
      const by = drips.near(u, v);
      if (by >= 0) {
        const d = drips.list[by];
        water = Math.min(1, water + WATER.drip * dt);
        if (!d.awake) {
          d.drunk = Math.min(1, d.drunk + dt / 1.1);
          if (d.drunk >= 1) {
            drips.wake(by);
            heart.swell(1);
            sound.play('wake');
            particles.burst(d.pool.x, d.pool.y + 0.3, d.pool.z, 40, 1.9, 1.6, 0.06, 0.7, 1, 0.75, -0.6);
            const left = DRIPS.length - drips.awake;
            say(left === 0 ? 'Every drip on the wall runs into you now.' : drips.awake === 1 ? 'The drip is yours, and moss will spread around it. There are more along the wall.' : `Another drip. ${left} still to find.`, 5);
          }
        }
      }

      // Bloom.
      plantIn = Math.max(0, plantIn - dt);
      const raining = sky.rain > 0.35;
      if (input.held('primary') && plantIn <= 0) {
        plantIn = raining ? FLOWERS.every : FLOWERS.every * 2.2;
        const at = flowers.plant(u, v, FLOWERS.reach, raining, showers);
        if (at) {
          heart.swell(0.25);
          sound.play(raining ? 'bloom' : 'bud');
          particles.emit({ x: at.x, y: at.y + 0.3, z: at.z, vx: 0, vy: 0.3, vz: 0.1, life: 0.9, size: 0.09, r: 1, g: 0.95, b: 0.8 });
        } else if (input.pressed('primary')) say('The moss is full of flowers here. Creep on and bloom somewhere new.', 3);
      }

      // Shelter the snail.
      const toSnail = Math.hypot(snail.u - u, snail.v - v);
      const close = toSnail < SNAIL.reach && snail.mood !== 'napping';
      if (close && input.held('use')) {
        shelterFor = Math.min(1, shelterFor + dt / SNAIL.hold);
        growth.spread(snail.u, snail.v, 0.5 + shelterFor * 0.9);
        if (shelterFor >= 1) {
          shelterFor = 0;
          snail.shelter(SNAIL.nap);
          growth.spread(snail.u, snail.v, 1.9);
          heart.swell(1);
          sound.play('shelter');
          particles.burst(snail.at.x, snail.at.y + 0.6, snail.at.z, 34, 1.5, 1.6, 0.06, 1, 0.9, 0.5, 0.3);
          say(day > 0.86 ? 'The snail is in for the night.' : snail.sheltered === 1 ? 'The snail tucks in under your leaves. It will wander on when it has rested.' : 'The snail knows you now. It tucks straight in.', 5);
        }
      } else shelterFor = Math.max(0, shelterFor - dt * 2);
      if (input.pressed('use') && !close && calm <= 1) say(snail.mood === 'napping' ? 'The snail is already asleep.' : 'The snail is not close enough. The honey mark shows where it is.', 3);
      sound.hum(shelterFor);
      snailMark.at.copy(snail.at);
      snailMark.at.y += 0.7;
      snailMark.progress = shelterFor;
      snailMark.strong = snail.mood === 'wanting' || close;

      // Find.
      const found = finds.look(u, v);
      if (found) {
        heart.swell(0.8);
        sound.play('find');
        say(found.place.line, 5);
      }

      // The turns of the day.
      if (raining && !wasRaining) {
        sound.play('rain');
        say(`Rain. ${word(input, 'Hold Bloom', 'Hold the left mouse button or F', 'Hold the right trigger')} and move to open tiny flowers.`, 6);
      }
      if (!raining && wasRaining) { showers += 1; say(showers === SHOWERS.length ? 'The last shower passes, with a rainbow behind it.' : 'The rain moves on. Everything shines.', 4); }
      wasRaining = raining;
      if (!duskTold && day > 0.88) {
        duskTold = true;
        sound.play('dusk');
        say(snail.mood === 'napping' ? 'The light is going. Stay where you like best.' : 'The light is going. The snail would like somewhere to sleep.', 6);
      }
      hint(input);

      view.update(dt, u, v, clamp(du / 2, -1, 1), false);
      alive(dt, speed);

      // What the player reads.
      const goal = snail.mood === 'wanting' && (toSnail < 9 || drips.awake === DRIPS.length || day > 0.86)
        ? (close ? `${word(input, 'Hold Shelter', 'Hold E', 'Hold X')} to cover the snail` : 'The snail wants shelter')
        : raining ? 'It is raining: bloom'
          : drips.awake < DRIPS.length ? 'Spread toward the drips' : day > 0.86 ? 'Rest as the light goes' : 'Spread, bloom, wander';
      if (goal !== goalText) { goalText = goal; kit.hud.objective(goal); }
      kit.hud.meter('water', 'Water', water);
      kit.hud.counter('drips', 'Drips', `${drips.awake}/${DRIPS.length}`);
      kit.hud.counter('flowers', 'Flowers', String(flowers.opened));
      kit.hud.counter('wall', 'Wall', `${Math.round(growth.share * 100)}%`);
      const marks = drips.list.map((d, i) => { dripMarks[i].progress = d.awake ? 0 : d.drunk; return dripMarks[i]; })
        .filter((m, i) => !drips.list[i].awake)
        .sort((a, b) => a.at.distanceToSquared(heart.group.position) - b.at.distanceToSquared(heart.group.position))
        .slice(0, 2);
      if (marks.length > 0) marks[0].strong = true;
      if (marks.length > 1) marks[1].strong = false;
      overlay.draw(day, snail.mood === 'napping' ? marks : [snailMark, ...marks], camera);

      score = Math.max(score, count());
      if (time >= DAY) endDay();
    },
    idle(dt: number) {
      idleClock += dt;
      spreading = 0;
      du = 0;
      dv = 0;
      if (ended) {
        // Night on the wall: the camera draws slowly back.
        view.distance = Math.min(12, view.distance + dt * 0.35);
      } else {
        view.yaw = 0.75 + Math.sin(idleClock * 0.09) * 0.14;
        day = 0.1 + Math.sin(idleClock * 0.05) * 0.02;
      }
      view.update(dt, u, v, 0, false);
      alive(dt, 0);
    },
    snapshot() {
      return {
        score,
        progress: day * (playing || ended ? 1 : 0),
        health: 1,
        stats: {
          water: Math.round(water * 100) / 100,
          dripsReached: drips.awake,
          flowersOpened: flowers.opened,
          buds: flowers.buds,
          snailSheltered: snail.sheltered,
          thingsFound: finds.found,
          wallCovered: Math.round(growth.share * 1000) / 1000,
          butterflies: life.visiting,
          raining: sky.rain > 0.35 ? 1 : 0,
          along: Math.round(u * 100) / 100,
          height: Math.round(v * 100) / 100,
          snailAlong: Math.round(snail.u * 100) / 100,
          snailHeight: Math.round(snail.v * 100) / 100,
          daySeconds: Math.round(time),
        },
      };
    },
  };
  showpiece();
  return game;
}

export const gameDefinition: GameDefinition = {
  title: 'Moss',
  tagline: 'One day on an old stone wall',
  briefing: 'You are a patch of moss. Spread slowly toward the drips, bloom tiny flowers when it rains, and shelter a snail. The day runs from dawn to dusk, and nothing can go wrong.',
  theme: { accent: '#a9d65c', ink: '#f6f3e6', surface: '#141a10' },
  actions: { primary: 'Bloom', use: 'Shelter' },
  setup,
};
