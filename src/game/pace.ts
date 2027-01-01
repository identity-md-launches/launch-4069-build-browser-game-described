// Keeps the picture moving. The kit already draws fewer pixels on a slow
// machine; this draws fewer things. It watches the time between frames, and when
// it stays long it steps down in detail. The first step is a large one, so that it
// can be judged: if it buys nothing (the browser itself is holding the rate), it is
// taken back and the picture is left alone.

/** How much of the moss, grass and leaves is drawn at each step. */
const SHARE = [1, 0.8, 0.62, 0.48];
/** Slower than this, in frames a second, is worth acting on. */
const SLOW = 38;
/** How much quicker a step must make it, to be kept. */
const WORTH = 1.05;
const WINDOW = 75;

export class Pace {
  step = 0;
  private last = -1;
  private spent = 0;
  private frames = 0;
  private before = 0;
  private from = 0;
  private settle = 0;
  private held = false;

  /** Call once for each frame drawn, with the time in seconds. */
  frame(now: number): void {
    const gap = this.last < 0 ? 0 : now - this.last;
    this.last = now;
    // A long gap is a hidden tab or a stall, not the rate. The first frames after a change build shaders.
    if (gap <= 0 || gap > 0.2) return;
    if (this.settle > 0) { this.settle -= 1; return; }
    this.spent += gap;
    this.frames += 1;
    if (this.frames < WINDOW) return;
    const rate = this.frames / this.spent;
    this.spent = 0;
    this.frames = 0;
    if (this.before > 0) {
      if (rate < this.before * WORTH) { this.step = this.from; this.held = true; this.settle = 20; }
      this.before = 0;
      return;
    }
    if (this.held || rate >= SLOW || this.step >= SHARE.length - 1) return;
    this.before = rate;
    this.from = this.step;
    this.step += this.step === 0 ? 2 : 1;
    this.settle = 20;
  }

  /** A new day is judged afresh. */
  again(): void { this.held = false; this.before = 0; this.spent = 0; this.frames = 0; this.last = -1; this.settle = 30; }

  get share(): number { return SHARE[this.step]; }
  /** Samples for smooth edges: the first thing a small graphics chip can do without. */
  samples(quality: 'low' | 'medium' | 'high'): number { return this.step >= 3 ? 0 : quality === 'high' && this.step === 0 ? 4 : 2; }
  /** From the second step down, shadows are drawn anew every other frame. */
  get slowShadows(): boolean { return this.step >= 2; }
}
