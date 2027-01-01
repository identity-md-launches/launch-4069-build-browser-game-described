// The four small aims of the day and the clock. Each aim is a count with a
// number to reach. Plants counts kinds, so it asks for a seed at each height. Nothing is lost by missing one, and counting goes on past it.
import type { Hud } from '../platform/kit/types';
import { AIMS, DAWN, DUSK } from './tuning';

export type AimId = 'drips' | 'flowers' | 'plants' | 'snail';
interface Aim { id: AimId; label: string; goal: number; met: string; now: number; done: boolean }

/** The time of day as words on a clock, in steps of ten minutes so it reads calmly. */
export function clockAt(day: number): string {
  const minutes = Math.floor(((DAWN + (DUSK - DAWN) * day) * 60) / 10 + 1e-6) * 10;
  return `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')}`;
}

export class Aims {
  readonly list: Aim[] = [
    { id: 'drips', label: 'Drips', goal: AIMS.drips, met: 'Aim met: five drips run into you.', now: 0, done: false },
    { id: 'flowers', label: 'Flowers', goal: AIMS.flowers, met: 'Aim met: the wall is in flower.', now: 0, done: false },
    { id: 'plants', label: 'Plants', goal: AIMS.plants, met: 'Aim met: fern, harebells and stonecrop all grow here.', now: 0, done: false },
    { id: 'snail', label: 'Snail', goal: AIMS.snail, met: 'Aim met: the snail has had three good sleeps.', now: 0, done: false },
  ];

  constructor(private hud: Hud) {}

  reset(): void { for (const aim of this.list) { aim.now = 0; aim.done = false; } }

  get met(): number { return this.list.filter((aim) => aim.done).length; }

  open(id: AimId): boolean { return this.list.some((aim) => aim.id === id && !aim.done); }

  /** Takes the counts, and returns the words for an aim met just now. */
  update(id: AimId, now: number): string {
    const aim = this.list.find((a) => a.id === id);
    if (!aim) return '';
    aim.now = now;
    if (aim.done || now < aim.goal) return '';
    aim.done = true;
    return aim.met;
  }

  /** The clock, the aims and the seeds carried, always on screen. */
  show(day: number, seeds: number): void {
    this.hud.counter('time', 'Time', clockAt(day));
    for (const aim of this.list) this.hud.counter(aim.id, aim.label, `${aim.now}/${aim.goal}`);
    this.hud.counter('seeds', 'Seeds', String(seeds));
  }
}
