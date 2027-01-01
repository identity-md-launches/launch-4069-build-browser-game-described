// Moss: be a patch of moss on an old stone wall, for one day from dawn to dusk.
//
// Spread toward the drips to drink, bloom tiny flowers when it rains, plant the
// seeds that come, puff spores over bare stone, and shelter a snail. Nothing is
// against you and the day always ends well.
//
// How things feed one another: drips bring the robin and flowers bring the
// butterflies, and both leave seeds. Seeds grow into ferns (water, and a home
// for the snail), harebells (more flowers) or stonecrop (quicker spores). Spores
// and the rested snail's trail carry the moss on to the next drip.
//
// This file is the rules of the day. The shape of the wall is stonework.ts,
// where moss has grown is growth.ts, the moss itself and the player moss.ts,
// the light and weather sky.ts, the places and numbers tuning.ts, and each
// thing to do has a file of its own.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import type { Game, GameDefinition, InputState, Kit } from '../platform/kit/types';
import { Aims, type AimId } from './aims';
import { Air, lowFog } from './air';
import { createSound } from './audio';
import { Dew } from './dew';
import { Drips } from './drips';
import { Finds } from './finds';
import { Flowers } from './flowers';
import { buildGarden } from './garden';
import { Growth } from './growth';
import { Overlay, type Marker } from './hud';
import { Life } from './life';
import { buildWall, Carpet, Heart, plantFerns, type Living } from './moss';
import { clamp, ease, smooth } from './noise';
import { Pace } from './pace';
import { Particles } from './particles';
import { kindAt, Plants, type Plant } from './plants';
import { Robin, type Perch } from './robin';
import { Seeds } from './seeds';
import { Sky } from './sky';
import { Snail } from './snail';
import { Spores } from './spores';
import { alongAt, normalAt, V_PLAY } from './stonework';
import { Talk } from './talk';
import { grainTexture } from './textures';
import { AIMS, CREEP, DAWN, DAY, DEW, DRIPS, DUSK, FLOWERS, PLANTS, SCORE, SEEDS, SHOWERS, SNAIL, SPORES, START, U_PLAY, V_LOW, WATER, type PlantKind } from './tuning';
import { View } from './view';

// A glint of sun off wet stone can be thousands of times brighter than the sky.
// Held to a sane brightness, it sparkles; left alone, the glow would fill the view.
// The edges and the foot of the picture are drawn a little darker, where the words stand.
const HOLD = {
  name: 'HoldGlintsAndEdges',
  uniforms: { tDiffuse: { value: null } },
  vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: 'uniform sampler2D tDiffuse; varying vec2 vUv; void main() { float edge = smoothstep(0.34, 0.8, length((vUv - 0.5) * vec2(1.0, 1.08))); float foot = smoothstep(0.2, 0.02, vUv.y); gl_FragColor = clamp(texture2D(tDiffuse, vUv), 0.0, 5.0); gl_FragColor.rgb *= (1.0 - edge * 0.42) * (1.0 - foot * 0.4); }',
};

const PLANT_WORDS: Record<PlantKind, { name: string; up: string; grown: string }> = {
  fern: { name: 'a fern', up: 'A fern takes root.', grown: 'The fern is grown. It holds water to drink, and the snail will come to it for shelter.' },
  harebell: { name: 'harebells', up: 'Harebells take root.', grown: 'The harebells are out. They will set flowers in the moss around them.' },
  stonecrop: { name: 'stonecrop', up: 'Stonecrop takes root.', grown: 'The stonecrop is out. Your spores ripen faster now.' },
};

/** What is heard from across the fields, in order: thunder before each shower, and the bell at noon and at six. */
const atHour = (hour: number): number => ((hour - DAWN) / (DUSK - DAWN)) * DAY;
const PEALS: ReadonlyArray<{ at: number; name: 'bell' | 'thunder' }> = [
  ...SHOWERS.map(([from]) => ({ at: from - 9, name: 'thunder' as const })),
  ...[12, 18].map((hour) => ({ at: atHour(hour), name: 'bell' as const })),
].sort((a, b) => a.at - b.at);

function setup(kit: Kit): Game {
  lowFog();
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
    uRing: { value: new THREE.Vector4(0, 0, 0, 0) },
    uRingLight: { value: new THREE.Color(0, 0, 0) },
  };
  const sky = new Sky(kit, scene);
  buildWall(kit, scene, living);
  const carpet = new Carpet(kit, scene, living, growth);
  plantFerns(kit, scene);
  const garden = buildGarden(kit, scene);
  const air = new Air(kit, scene);
  const particles = new Particles(scene, 1200);
  const flowers = new Flowers(kit, scene, growth, living);
  const heart = new Heart(kit, scene);
  const snail = new Snail(kit, scene, growth);
  const finds = new Finds(kit, scene, particles);
  const life = new Life(kit, scene, flowers, particles);
  const dew = new Dew(kit, scene, particles);
  const seeds = new Seeds(kit, scene, particles);
  const plants = new Plants(kit, scene, growth, particles);
  const sound = createSound(kit);
  const overlay = new Overlay(kit);
  const view = new View(camera);
  const pace = new Pace();
  const talk = new Talk(kit.hud);
  const aims = new Aims(kit.hud);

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
  let windSeeds = 0;
  let peals = 0;
  let nextPeal = PEALS[0].at;
  let planted = 0;
  const kinds = new Set<PlantKind>();
  let wandered = 0;
  let playing = false;
  let ended = false;
  let idleClock = 0;
  let stillFor = 0;
  let goalText = '';
  let lastFrame = -1;
  /** Things that are only said once a day. */
  const told = new Set<string>();
  const heading = new THREE.Vector3();
  const across = new THREE.Vector3();
  const facing = new THREE.Vector3();
  const size = new THREE.Vector2();
  /** What the overlay last showed, to draw again if the view turns while the day is paused. */
  let shown: readonly Marker[] = [];
  const snailMark: Marker = { at: new THREE.Vector3(), kind: 'snail', progress: 0, strong: true };
  const seedMark: Marker = { at: new THREE.Vector3(), kind: 'seed', progress: 0, strong: true };

  /** How loud something at a place is, and how far to one side. */
  const hear = (at: THREE.Vector3): { near: number; side: number } => {
    facing.copy(at).sub(camera.position);
    const far = facing.length();
    across.set(1, 0, 0).applyQuaternion(camera.quaternion);
    return { near: clamp(1.25 - far / 19, 0, 1), side: facing.dot(across) / Math.max(1, far) };
  };

  const drips = new Drips(kit, scene, growth, particles, (index, at, awake) => { const h = hear(at); sound.drip(index, h.near, h.side, awake); });
  const dripMarks: Marker[] = drips.list.map((d) => ({ at: d.pool, kind: 'drip', progress: 0, strong: false }));
  const spores = new Spores(growth, particles, (at) => { if (hear(at).near > 0.1) sound.play('land'); });
  const robin = new Robin(kit, scene,
    (at) => { const h = hear(at); sound.robin(h.near, h.side); },
    (perch, from) => { if (perch.atDrip) seeds.drop(perch.u + (u > perch.u ? 1.5 : -1.5), perch.v + 0.5, from); });

  // ---- a ring of light that runs out through the moss: the answer to what the player does ----
  let ringAge = 9;
  const ringColour = new THREE.Color();
  const ring = (r: number, g: number, b: number, strength: number) => {
    ringAge = 0;
    ringColour.setRGB(r, g, b).multiplyScalar(strength * (kit.reducedMotion ? 0.35 : 1));
    living.uRing.value.set(heart.group.position.x, heart.group.position.y, heart.group.position.z, 0.1);
  };
  const spreadRing = (dt: number) => {
    ringAge += dt;
    const t = ringAge / 1.25;
    living.uRing.value.w = t < 1 ? 0.3 + ringAge * 6.5 : 0;
    living.uRingLight.value.copy(ringColour).multiplyScalar(t < 1 ? (1 - t) * (1 - t) : 0);
  };
  /** The small answer to a press that cannot do anything just now. */
  const shrug = (text: string) => {
    heart.swell(0.18);
    sound.play('no');
    if (ringAge > 1) ring(0.16, 0.18, 0.1, 0.5);
    talk.say(text, 3.5, 0);
  };

  const word = (input: InputState, touch: string, key: string, pad: string): string => (input.device === 'touch' ? touch : input.device === 'gamepad' ? pad : key);
  const once = (id: string): boolean => { if (told.has(id)) return false; told.add(id); return true; };

  const clearDay = () => {
    growth.clear();
    flowers.clear();
    drips.reset();
    finds.reset();
    snail.reset();
    life.reset();
    particles.clear();
    seeds.reset();
    plants.reset();
    spores.reset();
    robin.reset();
    aims.reset();
    talk.clear();
    told.clear();
    dew.settle();
    planted = 0;
    kinds.clear();
    windSeeds = 0;
    peals = 0;
    nextPeal = PEALS[0].at;
    showers = 0;
    wasRaining = false;
    du = 0;
    dv = 0;
    ended = false;
    sound.hum(0);
  };

  const count = (): number => Math.round(growth.area * SCORE.area + flowers.opened * SCORE.flower + drips.awake * SCORE.drip + snail.sheltered * SCORE.shelter
    + finds.found * SCORE.find + planted * SCORE.plant + spores.landed * SCORE.spore + aims.met * SCORE.aim);

  const onGrown = (p: Plant) => {
    growth.spread(p.u, p.v, 2.3);
    sound.play('grown');
    if (playing && once(`grown ${p.kind}`)) talk.say(PLANT_WORDS[p.kind].grown, 6);
  };
  const onSow = (p: Plant): boolean => {
    const at = flowers.plant(p.u, p.v, 2.1, sky.rain > 0.35, showers);
    if (at) particles.emit({ x: at.x, y: at.y + 0.3, z: at.z, vx: 0, vy: 0.3, vz: 0.1, life: 0.9, size: 0.1, r: 0.7, g: 0.8, b: 1.2 });
    return at !== null;
  };
  const leaveSeed = (at: number, up: number, from: THREE.Vector3): boolean => playing && !plants.full && seeds.drop(at + 0.8, up - 0.5, from);

  /** The robin comes down at the nearest pool the moss has woken, or on top of the wall. */
  const choosePerch = (): Perch => {
    let best: Perch = { u: clamp(u + 2.6, -U_PLAY, U_PLAY), v: 0, atDrip: false };
    let least = 11;
    for (const d of drips.list) {
      const far = Math.hypot(d.place.u - u, d.place.v - v);
      if (d.awake && far < least) { least = far; best = { u: d.place.u + 0.62, v: d.place.v, atDrip: true }; }
    }
    if (best.atDrip && once('robin')) talk.say('A robin has come down to your pool. It leaves a seed when it goes.', 5);
    return best;
  };

  /** Everything that lives whether or not a day is being played. */
  const alive = (dt: number, speed: number) => {
    living.uTime.value += dt;
    carpet.update(dt, kit.quality, camera.position, pace.share);
    living.uWet.value = ease(living.uWet.value, sky.rain, sky.rain > living.uWet.value ? 0.6 : 0.09, dt);
    growth.update(dt, sky.rain);
    if (sky.rain > 0.35) flowers.water(dt);
    flowers.update(dt, smooth(0.93, 0.985, day));
    drips.update(dt, sky.rain);
    finds.update(dt);
    const evening = day > 0.86;
    if (snail.update(dt, evening, snail.mood === 'wanting' ? plants.fernNear(snail.u, snail.v, PLANTS.snail) : null)) {
      snail.shelter(SNAIL.nap, false);
      sound.play('shelter');
      particles.burst(snail.at.x, snail.at.y + 0.6, snail.at.z, 26, 1.3, 1.5, 0.06, 1, 0.9, 0.5, 0.3);
      talk.say(evening ? 'The snail has settled under your fern for the night.' : 'The snail has found your fern and tucked itself in.', 5);
    }
    alongAt(u, heading).multiplyScalar(du);
    normalAt(u, v, across);
    // Up the wall, at right angles to its face: over the lip this turns into "away".
    facing.set(across.x, across.y, across.z).cross(alongAt(u, heading)).normalize();
    heading.multiplyScalar(du).addScaledVector(facing, dv).addScaledVector(across, 0.25).normalize();
    heart.ripen(spores.ripe);
    // Left alone for a little, it turns its eyes to whoever is looking.
    stillFor = speed > 0.05 ? 0 : stillFor + dt;
    const resting = stillFor > 2.5;
    if (resting) heading.copy(camera.position).sub(heart.group.position).normalize().setY(heading.y * 0.2 - 0.75).normalize();
    heart.update(dt, u, v, heading, speed, kit.reducedMotion, resting);
    heart.group.updateMatrixWorld();
    living.uHeart.value.set(heart.group.position.x, heart.group.position.y, heart.group.position.z, 1.7);
    spreadRing(dt);
    sky.update(day, dt, view.focus, camera);
    dew.update(dt, (1 - sky.rain) * (1 - sky.cloud) * smooth(0.16, 0.3, day) * 0.05);
    seeds.update(dt, heart.group);
    plants.update(dt, sky.rain, sky.gust, u, v, onGrown, onSow);
    // Clouds dim the sun and rain puts it out.
    const sun = (1 - sky.rain) * (1 - sky.cloud * 0.85) * (1 - sky.night) * smooth(-0.06, 0.1, day);
    spores.update(dt, sun * (v > PLANTS.high ? SPORES.onTop : 1), 1 + plants.count('stonecrop') * PLANTS.ripen);
    life.update(dt, day, sky.rain, sky.night, u, v, camera.position, plants.list, leaveSeed);
    garden.update(dt, sky.night, 0.7 + sky.cloud * 0.9 + sky.gust * 1.5, kit.quality, pace.share);
    air.update(dt, { thick: sky.mist, gust: sky.gust, rain: sky.rain, night: sky.night, day, tint: sky.horizon, quality: kit.quality }, camera.position);
    if (sky.gust > 0.1 && Math.random() < dt * 26 * sky.gust) {
      // Chaff and down blowing along the wall.
      particles.emit({ x: camera.position.x - 9 + Math.random() * 12, y: camera.position.y + (Math.random() - 0.4) * 6, z: camera.position.z - 2 - Math.random() * 6, vx: 4 + Math.random() * 2, vy: (Math.random() - 0.4) * 0.8, vz: -0.3, life: 2.6, size: 0.07, r: 0.9, g: 0.85, b: 0.62, lift: (Math.random() - 0.5) * 0.5 });
    }
    const bee = life.nearestBee ? hear(life.nearestBee) : null;
    sound.update(dt, { day, rain: sky.rain, night: sky.night, fullness: drips.awake / DRIPS.length, spreading, gust: sky.gust, bee: bee ? bee.near : 0, beeSide: bee ? bee.side : 0 });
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
    for (const [a, b] of [[4.2, 5.2], [1.6, 2.6]]) plants.plant(a, b);
    for (let i = 0; i < 60; i += 1) plants.update(0.5, 0, 0, 99, 99, () => undefined, () => false);
    day = 0.1;
    view.reset(0.75);
    view.distance = 7;
    view.behindPanel = true;
    view.update(0, u, v, 0, true);
    heart.face(heading.copy(camera.position).setY(-2));
    stillFor = 9;
  };

  // ---- drawing, with a soft glow on what is bright ---------------------------
  let composer: EffectComposer | null = null;
  let drawnAt = '';
  let drawn = 0;
  const render = (renderer: THREE.WebGLRenderer) => {
    pace.frame(performance.now() / 1000);
    drawn += 1;
    renderer.shadowMap.autoUpdate = !pace.slowShadows;
    if (pace.slowShadows && drawn % 2 === 0) renderer.shadowMap.needsUpdate = true;
    if (kit.quality === 'low') { renderer.render(scene, camera); return; }
    renderer.getDrawingBufferSize(size);
    const samples = pace.samples(kit.quality);
    if (!composer) {
      composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(size.x, size.y, { type: THREE.HalfFloatType, samples }));
      composer.setPixelRatio(1);
      composer.addPass(new RenderPass(scene, camera));
      composer.addPass(new ShaderPass(HOLD));
      composer.addPass(new UnrealBloomPass(new THREE.Vector2(size.x / 2, size.y / 2), 0.2, 0.6, 1.0));
      composer.addPass(new OutputPass());
    }
    const key = `${size.x}x${size.y}`;
    if (key !== drawnAt) { drawnAt = key; composer.setSize(size.x, size.y); }
    for (const target of [composer.renderTarget1, composer.renderTarget2]) if (target.samples !== samples) { target.samples = samples; target.dispose(); }
    composer.render();
  };

  // ---- teaching: each thing is told once, when it first matters ---------------
  const teach = (input: InputState) => {
    if (time > 5 && wandered < 0.6 && once('move')) talk.say(word(input, 'Drag the left side of the screen to creep. Drag the right side to look.', 'Creep with W A S D or the arrow keys. Look with the mouse.', 'Creep with the left stick. Look with the right.'), 6);
    if (time > 9 && seeds.carried === 0 && planted === 0 && once('seed')) talk.say('A seed has blown in on the wind. Creep over it to pick it up.', 5);
    if (spores.ripe >= 1 && spores.puffs === 0 && once('ripe')) talk.say(`Your spore caps are ripe. ${word(input, 'Tap Puff', 'Press Space', 'Press A')} and moss will start wherever a spore lands.`, 7);
    if (talk.left > 0) return;
    if (time > 22 && once('moss')) talk.say('Moss moves fast through moss and slowly over bare stone. Sunlight ripens your spores.', 6);
    else if (drips.awake > 0 && flowers.buds + flowers.opened === 0 && sky.rain < 0.2 && time > 46 && once('buds')) talk.say(`${word(input, 'Hold Bloom', 'Hold the left mouse button or F', 'Hold the right trigger')} to set buds. They open when it rains.`, 6);
    else if (thirsty && water < 0.02) {
      thirsty = false;
      talk.say('You are dry, so you creep slowly. A drip, dew, a fern or a shower will put that right.', 5);
    } else if (sky.gust > 0.5 && once('gust')) talk.say('The wind is up. Spores fly further in it, and it brings seeds.', 5);
  };

  const aimed = (id: AimId, now: number) => {
    const words = aims.update(id, now);
    if (!words) return;
    sound.play('aim');
    heart.swell(1);
    ring(0.95, 0.7, 0.2, 1.5);
    const at = heart.group.position;
    particles.burst(at.x, at.y + 0.5, at.z, 50, 2.4, 1.9, 0.09, 1.3, 1, 0.4, 0.4);
    talk.say(aims.met === aims.list.length ? `${words} That is all four.` : words, 5, 2);
  };

  const endDay = () => {
    ended = true;
    playing = false;
    score = Math.max(score, count());
    sound.hum(0);
    overlay.clear();
    view.behindPanel = true;
    view.rise = 0.45;
    const bits: string[] = [];
    if (snail.mood === 'napping') bits.push('the snail is asleep');
    if (flowers.opened > 0) bits.push('the flowers have folded');
    if (planted > 0) bits.push('fireflies hang over what you planted');
    const last = bits.pop();
    const rest = bits.length > 0 ? `${bits.join(', ')} and ${last ?? ''}` : last ?? '';
    const lost = finds.found === 0 ? '' : ` You turned up ${finds.found} lost ${finds.found === 1 ? 'thing' : 'things'}.`;
    kit.end({
      won: true,
      title: 'Dusk settles on the wall',
      reason: rest ? `${rest.charAt(0).toUpperCase()}${rest.slice(1)}.${lost}` : `The stone gives back the warmth of the day, and the wall is a little greener.${lost}`,
      results: [
        { label: 'Aims met', value: `${aims.met}/${aims.list.length}` },
        { label: 'Moss cover', value: `${Math.round(growth.share * 100)}%` },
        { label: 'Drips', value: `${drips.awake}/${DRIPS.length}` },
        { label: 'Flowers', value: String(flowers.opened) },
        { label: 'Plants', value: String(planted) },
        { label: 'Snail naps', value: String(snail.sheltered) },
      ],
    });
  };

  // ---- the things to do ------------------------------------------------------
  const drink = (dt: number) => {
    const beads = dew.drink(u, v);
    if (beads > 0) {
      water = Math.min(1, water + beads * DEW.water);
      heart.swell(0.22);
      sound.play('dew');
      if (ringAge > 0.5) ring(0.25, 0.5, 0.6, 0.45);
    }
    if (plants.fernNear(u, v, PLANTS.drink)) water = Math.min(1, water + WATER.drip * 0.6 * dt);
    const by = drips.near(u, v);
    if (by < 0) return;
    const d = drips.list[by];
    water = Math.min(1, water + WATER.drip * dt);
    if (d.awake) return;
    d.drunk = Math.min(1, d.drunk + dt / 0.9);
    if (d.drunk < 1) return;
    drips.wake(by);
    heart.swell(1);
    ring(0.24, 0.72, 0.9, 1);
    sound.play('wake');
    particles.burst(d.pool.x, d.pool.y + 0.3, d.pool.z, 40, 1.9, 1.6, 0.06, 0.7, 1, 0.75, -0.6);
    const left = DRIPS.length - drips.awake;
    talk.say(left === 0 ? 'Every drip on the wall runs into you now.' : drips.awake === 1 ? 'The drip is yours, and moss will spread around it. There are more along the wall.' : `Another drip. ${left} still to find.`, 5);
  };

  const bloom = (dt: number, held: boolean, pressed: boolean, raining: boolean) => {
    plantIn = Math.max(0, plantIn - dt);
    if (!held || plantIn > 0) return;
    plantIn = raining ? FLOWERS.every : FLOWERS.every * 2.2;
    const at = flowers.plant(u, v, FLOWERS.reach, raining, showers);
    if (at) {
      heart.swell(0.25);
      if (ringAge > 0.7) { ring(0.42, 0.62, 0.14, raining ? 0.55 : 0.4); }
      sound.play(raining ? 'bloom' : 'bud');
      particles.emit({ x: at.x, y: at.y + 0.3, z: at.z, vx: 0, vy: 0.3, vz: 0.1, life: 0.9, size: 0.09, r: 1, g: 0.95, b: 0.8 });
    } else if (pressed) shrug('The moss is full of flowers here. Creep on and bloom somewhere new.');
  };

  const plant = () => {
    if (seeds.carried === 0) { shrug('You have no seed yet. The wind, the butterflies and the robin bring them.'); return; }
    const p = plants.plant(u, v);
    if (!p) { shrug(plants.full ? 'The wall has all the plants it can hold.' : 'No room to root just here. Creep on a little.'); return; }
    seeds.spend();
    planted += 1;
    kinds.add(p.kind);
    growth.spread(p.u, p.v, 1);
    heart.swell(0.9);
    ring(0.5, 1, 0.25, 1.2);
    sound.play('plant');
    if (once(`up ${p.kind}`)) talk.say(PLANT_WORDS[p.kind].up, 3);
  };

  const puff = () => {
    if (spores.ripe < 1) { shrug(sky.rain > 0.3 ? 'Your spores wait for the sun to come back.' : v > PLANTS.high ? 'Your spores are still ripening.' : 'Your spores are still ripening. It goes quicker on top of the wall.'); return; }
    const moving = Math.hypot(du, dv) > 0.3;
    const au = moving ? du : Math.sin(view.yaw) >= 0 ? 1 : -1;
    const av = moving ? dv : 0.05;
    const long = Math.hypot(au, av);
    let toward: { u: number; v: number } | null = null;
    let least = 10.5;
    for (const d of drips.list) {
      const far = Math.hypot(d.place.u - u, d.place.v - v);
      if (d.awake || far < 2 || far >= least || ((d.place.u - u) * au + (d.place.v - v) * av) / (far * long) < 0.55) continue;
      least = far;
      toward = d.place;
    }
    spores.puff(u, v, au, av, sky.gust, toward);
    heart.swell(1);
    ring(1, 0.75, 0.2, 1.2);
    sound.play('puff');
    const at = heart.group.position;
    particles.burst(at.x, at.y + 0.7, at.z, 46, 2, 1.3, 0.08, 1.2, 0.95, 0.3, 0.3);
    if (once('puffed')) talk.say('Away they go. Follow the new moss: it is a quick road.', 4);
  };

  const shelter = (dt: number, held: boolean, pressed: boolean): boolean => {
    const close = Math.hypot(snail.u - u, snail.v - v) < SNAIL.reach && snail.mood !== 'napping';
    if (close && held) {
      shelterFor = Math.min(1, shelterFor + dt / SNAIL.hold);
      growth.spread(snail.u, snail.v, 0.5 + shelterFor * 0.9);
      if (shelterFor >= 1) {
        shelterFor = 0;
        snail.shelter(SNAIL.nap, true);
        growth.spread(snail.u, snail.v, 1.9);
        heart.swell(1);
        ring(1, 0.75, 0.35, 1.2);
        sound.play('shelter');
        particles.burst(snail.at.x, snail.at.y + 0.6, snail.at.z, 34, 1.5, 1.6, 0.06, 1, 0.9, 0.5, 0.3);
        talk.say(day > 0.86 ? 'The snail is in for the night.' : snail.sheltered === 1 ? 'The snail tucks in under your leaves. When it wanders on, moss will grow in its trail.' : 'The snail knows you now. It tucks straight in.', 5);
      }
    } else shelterFor = Math.max(0, shelterFor - dt * 2);
    if (pressed && !close) shrug(snail.mood === 'napping' ? 'The snail is already asleep.' : 'The snail is not close enough. The honey mark shows where it is.');
    sound.hum(shelterFor);
    return close;
  };

  /** One line for the player: the best thing to do now. */
  const goal = (input: InputState, close: boolean, raining: boolean): string => {
    const late = day > 0.86;
    if (snail.mood === 'wanting' && close) return `${word(input, 'Hold Shelter', 'Hold E', 'Hold X')} to cover the snail`;
    if (raining) return `Raining: ${word(input, 'hold Bloom', 'hold F', 'hold right trigger')}`;
    if (seeds.carried > 0 && !plants.full) {
      if (!plants.hasRoom(u, v)) return 'Find room to plant your seed';
      return `${word(input, 'Tap Plant', 'Press G', 'Left trigger')}: ${PLANT_WORDS[kindAt(v)].name} here`;
    }
    if (snail.mood === 'wanting' && (late || Math.hypot(snail.u - u, snail.v - v) < 9) && !plants.fernNear(snail.u, snail.v, PLANTS.snail)) return 'The snail wants shelter';
    if (spores.ripe >= 1 && !late) return `${word(input, 'Tap Puff', 'Press Space', 'Press A')} to send spores`;
    if (drips.awake === 0) return 'Creep to the drip';
    if (aims.open('plants') && seeds.nearest(u, v) < 9) return 'Creep to the seed';
    if (aims.open('drips')) return 'Spread to the next drip';
    if (late) return 'Rest as the light goes';
    if (aims.open('flowers')) return `${word(input, 'Hold Bloom', 'Hold F', 'Hold right trigger')} to set buds`;
    if (aims.open('plants')) return 'Look out for seeds';
    if (aims.open('snail')) return 'Keep by the snail';
    return 'Spread, bloom, wander';
  };

  /** One step of the day. `fresh` is false for a step that only makes up time on a slow machine. */
  const step = (dt: number, input: InputState, fresh: boolean) => {
    time += dt;
    day = clamp(time / DAY, 0, 1);
    talk.update(dt);

    // Look, then move. On the face, up is up. On top, forward is the way the camera looks.
    if (fresh) view.turn(input.look.x, input.look.y);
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
    wandered += speed * dt;

    // Spread. New moss takes water to grow.
    const area = growth.spread(u, v, water > 0.01 ? 1.12 : 0.9);
    water = clamp(water - area * WATER.perArea + sky.rain * WATER.rain * dt, 0, 1);
    if (water > 0.25) thirsty = true;
    spreading = ease(spreading, clamp((speed * (1 - own)) / 1.2, 0, 1), 6, dt);

    const raining = sky.rain > 0.35;
    drink(dt);
    bloom(dt, input.held('primary'), fresh && input.pressed('primary'), raining);
    if (fresh && input.pressed('secondary')) plant();
    if (fresh && input.pressed('jump')) puff();
    const close = shelter(dt, input.held('use'), fresh && input.pressed('use'));

    // What lies about: seeds to carry, lost things to keep.
    if (windSeeds < SEEDS.wind.length && time >= SEEDS.wind[windSeeds]) {
      // The first lands just off the way to the first drip, the others a little ahead of the moss.
      const first = windSeeds === 0;
      windSeeds += 1;
      seeds.drop(first ? 2.6 : u + (u > 0 ? -1 : 1) * (3 + Math.random() * 2), first ? 3.7 : clamp(v + (Math.random() - 0.5) * 3, 1.6, 8), null);
    }
    if (seeds.gather(u, v)) {
      heart.swell(0.7);
      ring(0.9, 0.9, 0.7, 0.8);
      sound.play('gather');
      if (once('gathered')) talk.say('A seed to plant. Ferns come up low on the wall, harebells midway, stonecrop on top.', 7);
    }
    const found = finds.look(u, v);
    if (found) {
      heart.swell(0.8);
      ring(1, 0.8, 0.35, 0.9);
      sound.play('find');
      talk.say(found.place.line, 5);
    }

    // The turns of the day.
    if (time > nextPeal && peals < PEALS.length) { sound.play(PEALS[peals].name); peals += 1; nextPeal = peals < PEALS.length ? PEALS[peals].at : Infinity; }
    if (raining && !wasRaining) {
      sound.play('rain');
      talk.say(`Rain. ${word(input, 'Hold Bloom', 'Hold the left mouse button or F', 'Hold the right trigger')} and move to open tiny flowers.`, 6, 2);
    }
    if (!raining && wasRaining) {
      showers += 1;
      dew.settle();
      talk.say(showers === SHOWERS.length ? 'The last shower passes, with a rainbow behind it.' : 'The rain moves on and leaves dew on the stone.', 4);
    }
    wasRaining = raining;
    if (day > 0.88 && once('dusk')) {
      sound.play('dusk');
      talk.say(snail.mood === 'napping' ? 'The light is going. Stay where you like best.' : 'The light is going. The snail would like somewhere to sleep.', 6, 2);
    }
    if (day > 0.945 && planted > 0 && once('fireflies')) talk.say('Fireflies are coming out over what you planted.', 5);
    teach(input);

    view.update(dt, u, v, clamp(du / 2, -1, 1), false);
    alive(dt, speed);
    robin.update(dt, time, sky.rain, choosePerch);

    aimed('drips', drips.awake);
    aimed('flowers', flowers.opened);
    aimed('plants', kinds.size);
    aimed('snail', snail.sheltered);

    if (!fresh) return;
    // What the player reads.
    const line = goal(input, close, raining);
    if (line !== goalText) { goalText = line; kit.hud.objective(line); }
    kit.hud.meter('water', 'Water', water);
    kit.hud.meter('spores', 'Spores', spores.ripe);
    aims.show(day, seeds.carried);
    const marks = drips.list.map((d, i) => { dripMarks[i].progress = d.awake ? 0 : d.drunk; return dripMarks[i]; })
      .filter((m, i) => !drips.list[i].awake)
      .sort((a, b) => a.at.distanceToSquared(heart.group.position) - b.at.distanceToSquared(heart.group.position))
      .slice(0, 2);
    if (marks.length > 0) marks[0].strong = true;
    if (marks.length > 1) marks[1].strong = false;
    if (!plants.full && seeds.nearest(u, v) < 14) { seedMark.at.copy(seeds.spot); seedMark.at.y += 0.35; marks.unshift(seedMark); }
    snailMark.at.copy(snail.at);
    snailMark.at.y += 0.7;
    snailMark.progress = shelterFor;
    snailMark.strong = snail.mood === 'wanting' || close;
    shown = snail.mood === 'napping' ? marks : [snailMark, ...marks];
    overlay.draw(day, shown, camera);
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
      wandered = 0;
      thirsty = true;
      score = 0;
      goalText = '';
      lastFrame = -1;
      ringAge = 9;
      playing = true;
      pace.again();
      living.uWet.value = 0;
      growth.spread(u, v, 1.5);
      for (let i = 0; i < 60; i += 1) growth.update(0.05, 0);
      view.distance = 7.4;
      view.behindPanel = false;
      view.rise = 0.41;
      view.reset(0.5);
      view.update(0, u, v, 0, true);
      heart.face(heading.copy(camera.position).setY(-2));
      stillFor = 9;
      talk.say(`First light. ${AIMS.drips} drips, ${AIMS.flowers} flowers, ${AIMS.plants} kinds of plant and ${AIMS.snail} sleeps for the snail would make a good day. None of it is a must.`, 7);
    },
    update(dt: number, input: InputState) {
      if (!playing) return;
      // The kit gives at most a twentieth of a second. On a machine slower than that, the rest is made up
      // here in further small steps, so that a day is as long there as anywhere.
      const now = performance.now() / 1000;
      const real = lastFrame < 0 ? dt : now - lastFrame;
      lastFrame = now;
      let owed = dt > 0.0499 && real < 1 ? clamp(real - dt, 0, 0.35) : 0;
      step(dt, input, true);
      while (owed > 0.01 && time < DAY) { const more = Math.min(0.05, owed); owed -= more; step(more, input, false); }
      score = Math.max(score, count());
      if (time >= DAY) endDay();
    },
    /** The view turned or changed shape: frame it for the new shape at once, even while paused. */
    resize() {
      view.update(0, u, v, 0, true);
      camera.updateMatrixWorld();
      if (playing) overlay.draw(day, shown, camera);
    },
    idle(dt: number) {
      // Reached from the end of a day, or by leaving one half played.
      playing = false;
      view.behindPanel = true;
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
      const seed = seeds.nearest(u, v) < Infinity;
      return {
        score,
        progress: day * (playing || ended ? 1 : 0),
        health: 1,
        stats: {
          water: Math.round(water * 100) / 100,
          spores: Math.round(spores.ripe * 100) / 100,
          dripsReached: drips.awake,
          flowersOpened: flowers.opened,
          buds: flowers.buds,
          seedsCarried: seeds.carried,
          seedsLying: seeds.lying,
          planted,
          ferns: plants.count('fern'),
          harebells: plants.count('harebell'),
          stonecrops: plants.count('stonecrop'),
          puffs: spores.puffs,
          sporesLanded: spores.landed,
          aimsMet: aims.met,
          snailSheltered: snail.sheltered,
          snailWants: snail.mood === 'wanting' ? 1 : 0,
          thingsFound: finds.found,
          wallCovered: Math.round(growth.share * 1000) / 1000,
          butterflies: life.visiting,
          robin: robin.mood === 'here' ? 1 : 0,
          raining: sky.rain > 0.35 ? 1 : 0,
          along: Math.round(u * 100) / 100,
          height: Math.round(v * 100) / 100,
          snailAlong: Math.round(snail.u * 100) / 100,
          snailHeight: Math.round(snail.v * 100) / 100,
          seedAlong: seed ? Math.round(seeds.nearU * 100) / 100 : 0,
          seedHeight: seed ? Math.round(seeds.nearV * 100) / 100 : 0,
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
  briefing: 'You are a patch of moss. Spread slowly toward the drips, bloom tiny flowers when it rains, plant the seeds that blow in, and shelter a snail. The day runs from dawn to dusk, and nothing can go wrong.',
  theme: { accent: '#a9d65c', ink: '#f6f3e6', surface: '#141a10' },
  actions: { primary: 'Bloom', secondary: 'Plant', jump: 'Puff', use: 'Shelter' },
  setup,
};
