// Every sound is made here from oscillators and noise. Each drip has a note, so
// the wall slowly becomes a tune: the more drips the moss has found, the fuller
// it plays. Birds in the morning, a bell across the fields at noon, bees on the
// harebells, thunder a long way off before rain, drops on leaves while it falls,
// then crickets and an owl at dusk.
// Everything runs into the kit's output, so volume, mute and pause just work.
import type { Kit } from '../platform/kit/types';
import { clamp, mix } from './noise';

export type SoundName = 'wake' | 'bloom' | 'bud' | 'shelter' | 'find' | 'rain' | 'dusk' | 'dew' | 'gather' | 'plant' | 'grown' | 'puff' | 'land' | 'aim' | 'no' | 'bell' | 'thunder' | 'owl';

export interface SoundState {
  day: number;
  rain: number;
  night: number;
  /** 0 to 1: how much of the tune is awake. */
  fullness: number;
  /** 0 to 1: how fast fresh moss is spreading. */
  spreading: number;
  /** 0 to 1: how hard the wind blows. */
  gust: number;
  /** How near the nearest bee is, 0 to 1, and how far to one side. */
  bee: number;
  beeSide: number;
}

export interface Sound {
  update(dt: number, state: SoundState): void;
  play(name: SoundName): void;
  /** A drop landing. `near` is 1 beside it, 0 out of hearing; `side` is -1 left to 1 right. */
  drip(index: number, near: number, side: number, awake: boolean): void;
  /** The robin: a thin run of notes. */
  robin(near: number, side: number): void;
  /** The rising hum while Shelter is held. 0 stops it. */
  hum(progress: number): void;
}

const ROOT = 146.83;
const tune = (n: number): number => ROOT * Math.pow(2, n / 12);
// D major pentatonic, one note for each drip.
const DRIP_NOTES = [12, 7, 16, 4, 19, 9, 24];
const CHORDS = [[-12, -5, 4, 9], [-17, -5, 2, 7], [-15, -3, 4, 12], [-19, -7, 0, 9]];

export function createSound(kit: Kit): Sound {
  const { ctx, out } = kit.audio;
  // Everything meets here first, so that many things at once stay soft instead of crackling.
  const level = ctx.createDynamicsCompressor();
  level.threshold.value = -16;
  level.knee.value = 12;
  level.ratio.value = 5;
  level.attack.value = 0.008;
  level.release.value = 0.3;
  const trim = ctx.createGain();
  trim.gain.value = 0.72;
  level.connect(trim).connect(out);
  // What the player does is heard over the day, not under it: two channels, effects and the bed.
  const dry = ctx.createGain();
  dry.gain.value = 2.1;
  dry.connect(level);
  const under = ctx.createGain();
  under.gain.value = 0.62;
  under.connect(level);
  // The room: a soft garden echo, made of fading noise.
  const impulse = ctx.createBuffer(2, Math.floor(ctx.sampleRate * 2.8), ctx.sampleRate);
  for (let channel = 0; channel < 2; channel += 1) {
    const data = impulse.getChannelData(channel);
    let soft = 0;
    for (let i = 0; i < data.length; i += 1) {
      soft += ((Math.random() * 2 - 1) - soft) * mix(0.7, 0.12, i / data.length);
      data[i] = soft * Math.pow(1 - i / data.length, 2.8);
    }
  }
  const room = ctx.createConvolver();
  room.buffer = impulse;
  const wet = ctx.createGain();
  wet.gain.value = 0.5;
  room.connect(wet).connect(level);

  const noise = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate);
  const samples = noise.getChannelData(0);
  for (let i = 0; i < samples.length; i += 1) samples[i] = Math.random() * 2 - 1;
  const bed = (kind: BiquadFilterType, frequency: number, q: number): { gain: GainNode; filter: BiquadFilterNode } => {
    const source = ctx.createBufferSource();
    source.buffer = noise;
    source.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = kind;
    filter.frequency.value = frequency;
    filter.Q.value = q;
    const gain = ctx.createGain();
    gain.gain.value = 0;
    source.connect(filter).connect(gain).connect(under);
    source.start(0, Math.random() * 2);
    return { gain, filter };
  };
  const air = bed('lowpass', 420, 0.3);
  const leaves = bed('bandpass', 2600, 0.5);
  const rainHigh = bed('highpass', 3200, 0.3);
  const rainLow = bed('bandpass', 720, 0.4);
  const rustle = bed('bandpass', 1500, 1.4);

  // A slow pad, felt more than heard.
  const padFilter = ctx.createBiquadFilter();
  padFilter.type = 'lowpass';
  padFilter.frequency.value = 500;
  const padGain = ctx.createGain();
  padGain.gain.value = 0;
  padFilter.connect(padGain);
  padGain.connect(under);
  const padRoom = ctx.createGain();
  padRoom.gain.value = 0.6;
  padGain.connect(padRoom).connect(room);
  const voices: OscillatorNode[] = [];
  CHORDS[0].forEach((note, i) => {
    for (const cents of [-4, 5]) {
      const osc = ctx.createOscillator();
      osc.type = i === 0 ? 'triangle' : 'sine';
      osc.frequency.value = tune(note);
      osc.detune.value = cents;
      osc.connect(padFilter);
      osc.start();
      voices.push(osc);
    }
  });

  // A bee: two reedy notes a hair apart, as soft as it is far away.
  const beeFilter = ctx.createBiquadFilter();
  beeFilter.type = 'bandpass';
  beeFilter.frequency.value = 620;
  beeFilter.Q.value = 0.9;
  const beeGain = ctx.createGain();
  beeGain.gain.value = 0;
  const beePan = ctx.createStereoPanner();
  beeFilter.connect(beeGain).connect(beePan).connect(under);
  const beeVoices = [196, 199.5].map((f) => {
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.value = f;
    osc.connect(beeFilter);
    osc.start();
    return osc;
  });

  const hummer = ctx.createOscillator();
  hummer.type = 'triangle';
  const humGain = ctx.createGain();
  humGain.gain.value = 0;
  hummer.connect(humGain);
  humGain.connect(dry);
  humGain.connect(room);
  hummer.start();

  const tone = (type: OscillatorType, from: number, to: number, start: number, length: number, peak: number, echo: number, attack = 0.006, side = 0) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const pan = ctx.createStereoPanner();
    pan.pan.value = clamp(side, -1, 1);
    osc.type = type;
    osc.frequency.setValueAtTime(from, start);
    if (to !== from) osc.frequency.exponentialRampToValueAtTime(to, start + length * 0.6);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), start + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
    osc.connect(gain).connect(pan);
    pan.connect(dry);
    const send = ctx.createGain();
    send.gain.value = echo * 1.5;
    pan.connect(send).connect(room);
    osc.start(start);
    osc.stop(start + length + 0.05);
  };

  /** A stretch of noise through a filter that moves: a breath, a rumble. */
  const rush = (kind: BiquadFilterType, from: number, to: number, q: number, start: number, rise: number, length: number, peak: number, echo: number, side = 0) => {
    const source = ctx.createBufferSource();
    source.buffer = noise;
    source.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = kind;
    filter.Q.value = q;
    filter.frequency.setValueAtTime(from, start);
    filter.frequency.exponentialRampToValueAtTime(to, start + length * 0.65);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(peak, start + rise);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
    const pan = ctx.createStereoPanner();
    pan.pan.value = side;
    source.connect(filter).connect(gain).connect(pan);
    pan.connect(dry);
    const send = ctx.createGain();
    send.gain.value = echo;
    pan.connect(send).connect(room);
    source.start(start, Math.random() * 2);
    source.stop(start + length + 0.05);
  };

  let clock = 0;
  let chordAt = 0;
  let chord = 0;
  let birdAt = 2;
  let cricketAt = 0;
  let plinkAt = 0;
  let patterAt = 0;
  let owlIn = 3;

  // One bird phrase: a few quick swept notes, a different bird each time.
  const bird = (start: number, loud: number) => {
    const base = 2100 + Math.random() * 2100;
    const count = 2 + Math.floor(Math.random() * 6);
    const side = Math.random() * 1.6 - 0.8;
    const fall = Math.random() < 0.5 ? 0.78 : 1.24;
    const gap = 0.09 + Math.random() * 0.13;
    for (let i = 0; i < count; i += 1) {
      const f = base * (1 + (i % 2) * 0.16 + (Math.random() - 0.5) * 0.06);
      tone('sine', f, f * fall, start + i * gap, gap * 0.85, 0.018 * loud, 1.1, 0.012, side);
    }
  };

  return {
    update(dt, state) {
      clock += dt;
      const now = ctx.currentTime;
      const gust = 0.5 + 0.3 * Math.sin(clock * 0.23) + 0.2 * Math.sin(clock * 0.61);
      air.gain.gain.setTargetAtTime(0.06 + gust * 0.06 + state.gust * 0.17, now, 0.7);
      leaves.gain.gain.setTargetAtTime(0.004 + gust * gust * 0.014 + state.gust * 0.055, now, 0.7);
      rainHigh.gain.gain.setTargetAtTime(state.rain * 0.05, now, 0.4);
      rainLow.gain.gain.setTargetAtTime(state.rain * 0.1, now, 0.4);
      rustle.gain.gain.setTargetAtTime(state.spreading * (0.012 + 0.01 * Math.sin(clock * 9)), now, 0.1);
      rustle.filter.frequency.setTargetAtTime(1200 + Math.sin(clock * 5) * 500, now, 0.1);
      padGain.gain.setTargetAtTime(0.02 + state.fullness * 0.022, now, 2);
      padFilter.frequency.setTargetAtTime(340 + state.fullness * 800 - state.night * 200, now, 2);
      if (now >= chordAt) {
        chordAt = now + 11;
        chord = (chord + 1) % CHORDS.length;
        voices.forEach((osc, i) => osc.frequency.setTargetAtTime(tune(CHORDS[chord][Math.floor(i / 2)]), now, 1.8));
      }
      // Above the pad, notes from the drips that are awake.
      if (plinkAt < now - 1) plinkAt = now;
      while (plinkAt < now + 0.2) {
        if (Math.random() < 0.08 + state.fullness * 0.3) {
          const note = CHORDS[chord][1 + Math.floor(Math.random() * 3)] + 12;
          tone('sine', tune(note), tune(note), plinkAt, 2.6, 0.022, 0.9, 0.02, Math.random() - 0.5);
        }
        plinkAt += 0.72;
      }
      // Single drops on leaves and stone, near and far, over the wash of the rain.
      if (patterAt < now - 1) patterAt = now;
      while (patterAt < now + 0.15) {
        if (state.rain > 0.05 && Math.random() < state.rain * 0.8) {
          const close = Math.random();
          const f = 500 + Math.random() * 1700;
          tone('sine', f, f * (1.15 + Math.random() * 0.3), patterAt, 0.05 + Math.random() * 0.05, 0.004 + close * close * 0.018, 0.35, 0.002, Math.random() * 1.8 - 0.9);
        }
        patterAt += 0.03 + Math.random() * 0.05;
      }
      beeGain.gain.setTargetAtTime(state.bee * state.bee * 0.05, now, 0.25);
      beePan.pan.setTargetAtTime(clamp(state.beeSide, -1, 1), now, 0.2);
      beeVoices.forEach((osc, i) => osc.frequency.setTargetAtTime((i === 0 ? 196 : 199.5) * (1 + Math.sin(clock * 2.3) * 0.035 + Math.sin(clock * 7.1) * 0.015), now, 0.08));
      if (state.night > 0.35) {
        owlIn -= dt;
        if (owlIn <= 0) { owlIn = 11 + Math.random() * 6; this.play('owl'); }
      } else owlIn = 2;
      birdAt -= dt;
      if (birdAt <= 0) {
        const chorus = state.day < 0.12 ? 1 : state.day < 0.3 ? 0.6 : state.day > 0.8 ? 0.7 : 0.35;
        const quiet = (1 - state.rain) * (1 - state.night);
        if (quiet > 0.4) bird(now + 0.02, quiet * (0.6 + Math.random() * 0.6));
        birdAt = (0.8 + Math.random() * 3.4) / chorus;
      }
      if (cricketAt < now - 1) cricketAt = now;
      while (cricketAt < now + 0.2) {
        const loud = state.night * (1 - state.rain);
        if (loud > 0.05) for (let i = 0; i < 3; i += 1) tone('sine', 4150, 4150, cricketAt + i * 0.045, 0.035, 0.012 * loud, 0.15, 0.008, Math.sin(cricketAt) * 0.7);
        cricketAt += 0.62;
      }
    },
    drip(index, near, side, awake) {
      if (near < 0.02) return;
      const now = ctx.currentTime + 0.003;
      const f = tune(DRIP_NOTES[index % DRIP_NOTES.length] + 12);
      const loud = near * near;
      // The plop: a tone that jumps upward, as a real drop does.
      tone('sine', f * 0.8, f * 1.18, now, 0.12, 0.07 * loud, 0.5, 0.003, side);
      if (awake) tone('triangle', f, f, now + 0.02, 1.5, 0.045 * loud, 1, 0.004, side);
    },
    robin(near, side) {
      if (near < 0.02) return;
      // High and quick, then a few slow falling notes, never twice the same.
      let at = ctx.currentTime + 0.02;
      const notes = 7 + Math.floor(Math.random() * 7);
      for (let i = 0; i < notes; i += 1) {
        const slow = i > notes * 0.55;
        const f = (slow ? 2500 : 3600) + Math.random() * 1500;
        const long = slow ? 0.13 + Math.random() * 0.14 : 0.045 + Math.random() * 0.05;
        tone('sine', f, f * (slow ? 0.72 : 0.9 + Math.random() * 0.4), at, long, 0.03 * near, 0.9, 0.01, side);
        at += long * 0.95;
      }
    },
    hum(progress) {
      const now = ctx.currentTime;
      humGain.gain.setTargetAtTime(progress > 0 ? 0.035 : 0, now, 0.08);
      hummer.frequency.setTargetAtTime(tune(4) * (1 + progress * 0.5), now, 0.08);
    },
    play(name) {
      const now = ctx.currentTime + 0.005;
      if (name === 'wake') [0, 7, 12, 16, 19].forEach((n, i) => tone('triangle', tune(n + 12), tune(n + 12), now + i * 0.13, 2.4, 0.05, 1, 0.01));
      else if (name === 'bloom') { const n = [16, 19, 21, 24, 28][Math.floor(Math.random() * 5)]; tone('sine', tune(n + 12), tune(n + 12), now, 0.9, 0.026, 1, 0.006, Math.random() - 0.5); }
      else if (name === 'bud') tone('sine', tune(9), tune(12), now, 0.16, 0.03, 0.4, 0.01, Math.random() - 0.5);
      else if (name === 'shelter') [-12, 0, 4, 7, 12].forEach((n, i) => tone('sine', tune(n), tune(n), now + i * 0.05, 3.4, 0.07, 1, 0.25));
      else if (name === 'find') [12, 16, 21, 24].forEach((n, i) => tone('triangle', tune(n + 12), tune(n + 12), now + i * 0.09, 1.7, 0.038, 1));
      else if (name === 'rain') [21, 19, 16, 12].forEach((n, i) => tone('sine', tune(n), tune(n), now + i * 0.28, 2.6, 0.045, 1, 0.03));
      else if (name === 'dew') { const n = [24, 28, 31, 33, 36][Math.floor(Math.random() * 5)]; tone('sine', tune(n) * 0.94, tune(n), now, 0.5, 0.032, 0.9, 0.004, Math.random() * 0.6 - 0.3); }
      else if (name === 'gather') [16, 21, 28].forEach((n, i) => tone('sine', tune(n + 12), tune(n + 12), now + i * 0.07, 1.1, 0.034, 1, 0.01));
      else if (name === 'plant') { tone('sine', tune(-5), tune(-12), now, 0.35, 0.12, 0.4, 0.008); [0, 4, 9, 16].forEach((n, i) => tone('triangle', tune(n + 12), tune(n + 12), now + 0.12 + i * 0.1, 1.5, 0.034, 1, 0.012)); }
      else if (name === 'grown') [9, 16, 21, 28].forEach((n, i) => tone('sine', tune(n + 12), tune(n + 12), now + i * 0.16, 2, 0.032, 1, 0.02));
      else if (name === 'puff') {
        // A breath: soft noise that opens and fades.
        rush('bandpass', 500, 2600, 0.8, now, 0.05, 0.8, 0.13, 1);
        [12, 19, 24].forEach((n, i) => tone('sine', tune(n), tune(n + 2), now + i * 0.06, 1.2, 0.035, 1, 0.03));
      } else if (name === 'land') { const n = [12, 16, 19, 21, 24][Math.floor(Math.random() * 5)]; tone('triangle', tune(n + 12), tune(n + 12), now, 0.9, 0.022, 1, 0.006, Math.random() - 0.5); }
      else if (name === 'aim') [[0, 12, 16], [4, 16, 21], [7, 19, 24], [12, 24, 28]].forEach((notes, i) => notes.forEach((n) => tone('triangle', tune(n), tune(n), now + i * 0.19, 2.8, 0.026, 1, 0.015)));
      else if (name === 'bell') {
        // A church a long way off: the partials of a bell, and most of it echo.
        [0, 1, 2].forEach((stroke) => [[0.5, 1], [1, 0.8], [1.19, 0.5], [1.5, 0.35], [2, 0.45], [2.67, 0.2]].forEach(([part, loud]) => tone('sine', 293.66 * part, 293.66 * part, now + stroke * 2.3, 5.2 / (0.6 + part * 0.5), 0.014 * loud, 1.3, 0.012, -0.55)));
      } else if (name === 'thunder') {
        // Felt more than heard: three slow rolls over the hills.
        const side = Math.random() * 1.2 - 0.6;
        rush('lowpass', 340, 90, 0.5, now, 0.7, 3.6, 0.24, 0.8, side);
        rush('lowpass', 420, 110, 0.5, now + 1.5, 0.4, 3.2, 0.15, 0.8, side * 0.5);
        rush('lowpass', 260, 80, 0.5, now + 3, 1.1, 4.6, 0.2, 0.8, side);
      } else if (name === 'owl') {
        const side = Math.random() < 0.5 ? -0.7 : 0.7;
        for (const [at, long, f] of [[0, 0.32, 392], [0.62, 0.13, 380], [0.84, 0.13, 384], [1.06, 0.62, 392]]) tone('sine', f * 0.96, f, now + at, long, 0.03, 1.3, 0.05, side);
      } else if (name === 'no') tone('sine', tune(4), tune(0), now, 0.2, 0.035, 0.3, 0.01);
      else [12, 9, 4, 0, -12].forEach((n, i) => tone('triangle', tune(n), tune(n), now + i * 0.5, 4.5, 0.06, 1, 0.05));
    },
  };
}
