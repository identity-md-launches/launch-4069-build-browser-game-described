// The numbers of the day: how long it is, where things are on the wall, when it
// rains, and how fast moss creeps. Everything is in wall units: one unit is
// about ten centimetres, u runs along the wall and v runs up its face and over
// the top.

/** One day, dawn to dusk, in seconds. */
export const DAY = 360;
/** The hour the day starts and ends at, for the clock. */
export const DAWN = 6;
export const DUSK = 21;

/** Half the length the moss can reach, and the lowest and highest it can creep. */
export const U_PLAY = 20.4;
export const V_LOW = 0.7;

export const START = { u: 0, v: 3 };

/** When the showers fall, in seconds from dawn. */
export const SHOWERS: ReadonlyArray<readonly [number, number]> = [[66, 100], [160, 200], [268, 298]];
/** Clouds gather this long before a shower. */
export const GATHER = 14;

/** When the afternoon wind blows, in seconds from dawn. */
export const GUSTS: ReadonlyArray<readonly [number, number]> = [[116, 128], [206, 224], [234, 254]];

export const CREEP = {
  /** Over bare stone, with water to spread with. */
  stone: 0.8,
  /** Over stone with none left. Slower, never stopped. */
  dry: 0.6,
  /** Through moss that is already grown. */
  moss: 2.6,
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
  nap: 28,
  /** How close the moss must be, and how long to hold, to shelter it. */
  reach: 2.5,
  hold: 1.3,
  /** Seconds after dawn, and after each nap, before it wants shelter. */
  first: 34,
  again: 34,
};

/** The small aims of the day. All can wait, and missing one costs nothing. */
export const AIMS = { drips: 5, flowers: 150, plants: 3, snail: 3 };

/** Beads of dew on the stone: how many, how near to take one, and the water in each. */
export const DEW = { beads: 90, reach: 0.85, water: 0.05 };

export const SEEDS = {
  /** When the wind sets a seed down on the wall, in seconds from dawn. */
  wind: [7, 114, 210, 240],
  /** How near the moss must be to take one, how many lie about at once, and how many it can carry. */
  reach: 1.15,
  lying: 4,
  carried: 5,
  /** Butterflies leave one this often, at most, while they are on the flowers. */
  butterfly: 30,
};

export type PlantKind = 'fern' | 'harebell' | 'stonecrop';
export const PLANTS = {
  most: 16,
  gap: 1.9,
  /** Ferns grow below the first height, stonecrop above the second, harebells between. */
  low: 3.8,
  high: 8.7,
  /** Seconds to grow up. Rain halves it. */
  grow: 26,
  /** How near a grown fern the moss can drink, and how far off the snail will walk to one. */
  drink: 1.7,
  snail: 9,
  /** A harebell sets one flower around it this often, and this many at most. */
  sow: 3.2,
  sown: 30,
  /** Each stonecrop ripens spores faster by this share. */
  ripen: 0.5,
};

export const SPORES = {
  /** Seconds of full sun to ripen, how ripe they are at dawn, and how much quicker it goes on top of the wall. */
  ripen: 38,
  start: 0.5,
  onTop: 1.8,
  count: 6,
  /** How big a patch each one starts. */
  patch: 1.35,
};

/** When the robin is about, in seconds from dawn. */
export const ROBIN: ReadonlyArray<readonly [number, number]> = [[36, 58], [126, 150], [214, 236], [306, 336]];

export const FLOWERS = { most: 560, reach: 1.75, every: 0.17, gap: 0.3 };

/** What each thing the player did adds to the score. */
export const SCORE = { area: 2, flower: 5, drip: 100, shelter: 150, find: 60, plant: 80, spore: 5, aim: 100 };
