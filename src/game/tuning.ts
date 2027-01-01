// The numbers of the day: how long it is, where things are on the wall, when it
// rains, and how fast moss creeps. Everything is in wall units: one unit is
// about ten centimetres, u runs along the wall and v runs up its face and over
// the top.

/** One day, dawn to dusk, in seconds. */
export const DAY = 300;

/** Half the length the moss can reach, and the lowest and highest it can creep. */
export const U_PLAY = 20.4;
export const V_LOW = 0.7;

export const START = { u: 0, v: 3 };

/** When the showers fall, in seconds from dawn. */
export const SHOWERS: ReadonlyArray<readonly [number, number]> = [[58, 90], [146, 182], [220, 248]];
/** Clouds gather this long before a shower. */
export const GATHER = 14;

export const CREEP = {
  /** Over bare stone, with water to spread with. */
  stone: 0.95,
  /** Over stone with none left. Slower, never stopped. */
  dry: 0.6,
  /** Through moss that is already grown. */
  moss: 2.9,
  /** Added while rain falls. */
  rain: 0.4,
};

/** Water used for each square unit of new moss, and gained each second at a drip and in the rain. */
export const WATER = { perArea: 0.016, drip: 0.5, rain: 0.09, start: 0.7 };

export type DripKind = 'crack' | 'spout' | 'root';
export interface DripPlace { u: number; v: number; from: number; kind: DripKind }

/** Where water lands (u, v) and how high up the wall it falls from. */
export const DRIPS: readonly DripPlace[] = [
  { u: 4.6, v: 2.6, from: 4.5, kind: 'crack' },
  { u: -6.4, v: 5.0, from: 7.2, kind: 'spout' },
  { u: 10.4, v: 5.9, from: 7.9, kind: 'root' },
  { u: -12.8, v: 2.7, from: 4.4, kind: 'crack' },
  { u: 16.6, v: 3.3, from: 5.6, kind: 'spout' },
  { u: -17.2, v: 6.4, from: 8.3, kind: 'root' },
  { u: 1.6, v: 6.9, from: 8.5, kind: 'crack' },
];

export type FindKind = 'penny' | 'marble' | 'key' | 'acorn' | 'thimble' | 'button';
export interface FindPlace { u: number; v: number; kind: FindKind; line: string }

/** Small lost things in the wall. Moss that grows around one finds it. */
export const FINDS: readonly FindPlace[] = [
  { u: -3.2, v: 7.7, kind: 'penny', line: 'An old penny, green at the edges.' },
  { u: 7.9, v: 3.9, kind: 'marble', line: 'A glass marble, still full of light.' },
  { u: -10.2, v: 7.4, kind: 'key', line: 'A small key. Its door is long gone.' },
  { u: -18.2, v: 11.1, kind: 'acorn', line: 'An acorn, put by and forgotten.' },
  { u: 13.4, v: 1.5, kind: 'thimble', line: 'A thimble with a little rain in it.' },
  { u: 6.3, v: 11.0, kind: 'button', line: 'A coat button, four holes, sky blue.' },
];

/** Places a stone has fallen out, leaving a hollow. */
export const HOLLOWS: ReadonlyArray<readonly [number, number]> = [[-9.4, 3.7], [12.9, 7.6], [-1.2, 5.4], [18.6, 7.2]];

/** Where the snail likes to go, in turn. */
export const SNAIL_WALK: ReadonlyArray<readonly [number, number]> = [[3.4, 4.9], [-3.4, 4.2], [-8.0, 6.4], [-1.0, 8.2], [7.0, 6.6], [13.6, 4.4], [6.0, 1.8]];

export const SNAIL = {
  /** Units a second, on stone and on moss. */
  stone: 0.32,
  moss: 0.62,
  /** Seconds it naps once it is sheltered. */
  nap: 24,
  /** How close the moss must be, and how long to hold, to shelter it. */
  reach: 2.5,
  hold: 1.3,
  /** Seconds after dawn, and after each nap, before it wants shelter. */
  first: 16,
  again: 20,
};

export const FLOWERS = { most: 480, reach: 1.75, every: 0.1, gap: 0.3 };

/** What each thing the player did adds to the score. */
export const SCORE = { area: 2, flower: 5, drip: 100, shelter: 150, find: 60 };
