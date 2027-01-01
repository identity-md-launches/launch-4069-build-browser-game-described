// What the game says, one line at a time. A line that matters more may cut in;
// the rest wait their turn, and one that has waited too long is let go.
import type { Hud } from '../platform/kit/types';

interface Line { text: string; seconds: number; weight: number; waited: number }

export class Talk {
  /** Seconds left of the line showing now. */
  left = 0;
  private weight = 0;
  private shown = 0;
  private queue: Line[] = [];

  constructor(private hud: Hud) {}

  clear(): void { this.left = 0; this.weight = 0; this.queue = []; }

  /** `weight` 0: an answer to a press, shown now unless news has only just come up. 1: news, which waits its turn. 2: cuts in. */
  say(text: string, seconds: number, weight = 1): void {
    if (this.left <= 0.4 || weight > this.weight || (weight === 0 && (this.weight === 0 || this.shown > 2.2))) { this.show(text, seconds, weight); return; }
    if (weight === 0) return;
    this.queue.push({ text, seconds, weight, waited: 0 });
    if (this.queue.length > 3) this.queue.shift();
  }

  private show(text: string, seconds: number, weight: number): void {
    this.hud.say(text, seconds);
    this.left = seconds;
    this.weight = weight;
    this.shown = 0;
  }

  update(dt: number): void {
    this.left = Math.max(0, this.left - dt);
    this.shown += dt;
    for (const line of this.queue) line.waited += dt;
    this.queue = this.queue.filter((line) => line.waited < 14);
    if (this.left > 0) return;
    const next = this.queue.shift();
    if (next) this.show(next.text, next.seconds, next.weight);
    else this.weight = 0;
  }
}
