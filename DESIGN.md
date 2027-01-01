# Moss: design and validation

Moss is a calm 3D browser game: you are a patch of moss on an old stone wall for one day, dawn to dusk.
This file describes what the source does now. The game is `src/game`; the title, pause, settings and end
screens, the input and the renderer belong to the protected kit (`src/platform`) and are only themed here.

## Overview

For someone who wants five quiet minutes. The picture is close and low, as if kneeling by a garden wall:
warm rough stone, deep green moss, small bright things. The world carries the mood; the interface is a few
words, two meters, a clock, four counts, an arc for the day and small round markers. Nothing flashes, scolds or fails.

Scale: one unit is about ten centimetres. The wall is 44 long and 10 high and bends round the garden. A place
on it is `(u, v)`: along, and up the face and over the top (`stonework.ts`). Everything that lives on the wall
is placed through `pointAt`, `slopeAt` and `rideAt`.

## The day

A day is 360 seconds (`DAY`, `tuning.ts`), shown as 6:00 to 21:00. It ends by itself and always with `won: true`.

| Clock | Seconds | What is about |
| --- | --- | --- |
| 6:00 | 0 | Mist, dew on the stone, birds. The first seed blows in at 7 s and spores ripen at about 30 s |
| 7:30 | 36 | The robin's first visit |
| 8:45 | 66 to 100 | First shower. Flowers open white, and dew is left behind |
| 10:50 | 116 to 128 | First wind. Butterflies on the flowers, bees on the harebells |
| 12:40 | 160 to 200 | Second shower. Flowers open rose |
| 14:35 | 206 to 254 | Two gusts of wind, with seeds and blown chaff |
| 17:10 | 268 to 298 | Last shower, pale blue flowers, a rainbow |
| 18:55 | 310 | Evening. The snail looks for somewhere to spend the night |
| 20:10 | 340 | Flowers fold, fireflies gather over what was planted, the moon and stars come out |

Each thing to do feeds another:

- **Spread** uses water. Drips, dew, ferns and rain give it back. Moss moves about three times faster through moss.
- **Drips** that are reached grow moss around them and bring the robin, which leaves a seed when it goes.
- **Bloom** opens flowers in rain and sets buds in the dry. Ten open flowers bring a butterfly, and butterflies leave seeds.
- **Plant** turns a seed into what suits the height: a fern (low: water to drink, and the snail walks to it and
  shelters itself), harebells (middle: set up to 30 flowers around them) or stonecrop (top: each ripens spores half
  as fast again). All three spread moss as they grow.
- **Puff** sends ripe spores the way the moss is heading, toward the nearest unfound drip on that side. Moss starts
  where each one lands. Spores ripen in sun, quicker on top of the wall, and go further in wind.
- **Shelter** covers the snail. Once it has slept, moss grows in its trail.

The aims are 5 drips, 150 flowers, 3 kinds of plant and 3 sleeps for the snail (`AIMS`, `tuning.ts`). Each is a
count that goes on past its goal. Missing one costs nothing and is not mentioned at the end beyond "Aims met".

## Colors

| Role | Value | Where |
| --- | --- | --- |
| Accent: objective bar, meter, tagline dot | `#a9d65c` | `theme.accent`, `src/game/index.ts` |
| HUD text | `#f6f3e6` | `theme.ink`, `index.ts`; `INK`, `hud.ts` |
| Surface behind kit screens | `#141a10` | `theme.surface`, `index.ts` |
| Drips, and showers on the day arc | `#9fd8e6` | `WATER`, `hud.ts` |
| The snail, the sun on the arc, the grain of a seed | `#ffcf7a` | `HONEY`, `hud.ts` |
| Progress ring | `#b9e36a` | `LEAF`, `hud.ts` |
| Dark backing under every mark | `rgba(16, 22, 12, 0.62)` | `SHADE`, `hud.ts` |

Color never stands alone: a drip is a drop, the snail a snail, a seed a seed on its parachute, and an off-screen
marker gains an arrow. The ring of light that answers an action is blue for water, green for growing, gold for
spores, the snail and an aim met; each also has its own sound and movement.
The light of the day is the `HOURS` table in `sky.ts` (eight moments, blended). Moss is `ROOT` to `TIP` in
`moss.ts`; flowers are white, rose, then pale blue, by shower (`TINTS`, `flowers.ts`). The kit's menus use the
kit's own light card palette (`src/platform/shell.css`).

## Typography

All text is the kit's: Rubik on the menus, the system sans on the HUD, sized in `src/platform/shell.css`. The
game draws no text of its own on the canvas. Copy is plain and short, in sentence case, and speaks to "you".
The title screen has 50 words. End screen labels and values are short so that six of them fit a view 300 tall.
Counts are `now/goal`; the clock is in steps of ten minutes.

## Layout

The kit has three layouts: wide, upright (phones up to 600 wide) and short (500 tall or less). `hud.ts` reads
`kit.hud.layout()` every frame and holds no sizes of the kit's:

- The day arc sits in the top row: centred when wide (132 by 34), beside the pause button or the counters on a
  phone (96 by 26), and under that row when there is no gap for it.
- Markers stay 12 inside `free`, never overlap each other or the arc, and point outward when their subject is
  off screen. At most two drips, the snail and the nearest seed are marked.
- The clock, the four aims and the seeds carried are six `kit.hud` counters, always shown: one row along the bottom
  when wide and at 390, two rows at 320, and in the top row on a phone on its side.
- On a narrow view the camera stands 1.3 times further back and looks nearer the moss (`view.ts`).

## Elevation & Depth

Depth is real: one sun or moon with shadows, sky fill, one generated sky that everything reflects, fog, and a
light bloom (strength 0.2, skipped at Low). Highlights are held to 5 before the bloom, and the edges and foot of the
picture are drawn darker so the words stay readable (`HOLD`, `index.ts`). What stands on the stone or the grass also
has a soft dark patch under it (`shadePatch`, `textures.ts`), so it still sits down at Low, where there are no shadows.
On the HUD, `SHADE` is the only layer.

The air (`air.ts`) is part of the depth. `lowFog()` gives every lit material the same fog, which grows with distance and
lies thicker near the ground; 14 sheets of mist drift through the meadow. `mistAt()` in `sky.ts` says how much there is:
most at dawn, some after each shower and at dusk, none at noon. It starts 6.5 units from the camera, so it never
washes out the moss in front of the player.

## Shapes

Stones are rounded and uneven; markers are circles of radius 13; lines have round caps. Hard corners appear
only on the cottage and the pier, which people made.

## Components

- **Wall and moss** (`stonework.ts`, `growth.ts`, `moss.ts`): a relief sheet, a grid of cover also used as a
  texture, and tufts that stand up where cover is. Call `growth.spread(u, v, radius)` to grow moss anywhere.
- **The player** (`Heart`, `moss.ts`): a bright cushion with two dewdrop eyes. `swell()` answers every good thing.
- **Drips, finds, flowers, snail** (`drips.ts`, `finds.ts`, `flowers.ts`, `snail.ts`): each has `reset` or
  `clear`, and `update`. Places and numbers are in `tuning.ts`.
- **Dew, seeds, plants, spores** (`dew.ts`, `seeds.ts`, `plants.ts`, `spores.ts`): one file for each thing to gather or
  grow. To add a plant, add its kind to `PlantKind`, a shape to `Plants` and its words to `PLANT_WORDS`.
- **Life** (`life.ts`, `robin.ts`, `air.ts`): butterflies, bees, fireflies, the robin, swifts over the meadow by day, and
  leaves that come down and blow along the wall in a gust.
- **Words** (`talk.ts`, `aims.ts`): `talk.say(text, seconds, weight)` queues one line at a time. Weight 0 answers a press,
  1 is news and waits its turn, 2 cuts in. `aims.ts` owns the clock and the four counts.
- **Ring** (`ring()` in `index.ts`, `uRing` in `moss.ts`): light and movement running out through the moss. Use it with
  `heart.swell()` and a sound for every new action. A press that can do nothing still gets a small one (`shrug`).
- **Sound** (`audio.ts`): every drip owns a note of one pentatonic scale, so the tune fills as drips are found. Two
  channels meet in one limiter: the bed (air, leaves, rain, pad, bees) under, and what the player does over it. Single drops
  patter in rain, thunder rolls far off nine seconds before each shower, a bell strikes at 12:00 and 18:00, and crickets and
  an owl come with the night. To add an effect, add its name to `SoundName` and a line to `play`.
- **Water** (`drips.ts`, `dew.ts`): pools are dark in the middle, thin at the rim, and carry a ring from each drop; dew is
  clear in the middle and bright at the rim.
- **Camera** (`view.ts`): `behindPanel` moves the picture aside for the kit's title and end panels, right in a wide view and
  up in a tall one, so the player is never behind them. `resize()` frames a turned view at once, even while paused.
- **Pace** (`pace.ts`): if frames stay slower than 38 a second it draws less: 62% of the moss, grass and leaves, two
  samples for edges, shadows every other frame, then a further step. If that buys less than 5% it is taken back.
- **Marker** (`hud.ts`): `{ at, kind, progress, strong }`.

Reduced motion stops the cushion's wobble and the pulse of ripe spore caps, and dims the ring to a third; the game
has no camera shake or flashes for anyone. Quality changes
tufts, grass, flowers and leaves at once; shadow and texture size are set when the page loads.

## Do's and Don'ts

- Do place new things by `(u, v)`, give them a lit, textured material, and put their numbers in `tuning.ts`.
- Do say a thing once, in one line, through `kit.hud.say`.
- Don't add a countdown, a warning color, or anything that can be lost.
- Don't copy the kit's pixel sizes, and don't set full gloss (roughness near 0) on anything in the sun.

## Validation

### Commands and results

Everything below was run on the final source unless it says otherwise. Headless Chromium drew in software on a machine
with no graphics card, on a stepped clock, with draw calls skipped between screenshots.

| Check | Result |
| --- | --- |
| `npm ci`, `npm run build` | Source check clean (29 files), production build succeeds |
| `npx tsc --noEmit` | No errors |
| A day with no input | Ends by itself at 360 s with `won: true`, no aim met, no error |
| A day of random presses, motion reduced | Ends at 360 s, no error. In both days progress and score never fell and health stayed 1 |
| Play again, pause, quit to title | Play again starts from nothing; pause and quit reach their screens |
| Touch | Stick moves the moss, Bloom sets buds, pause and resume work |
| Controller (simulated) | Stick moves, right trigger blooms, Start pauses |
| A phone turned while paused | Camera and overlay are framed for the new shape with no step of play |
| Overlay | 78 looks through a day at 1280x720, 390x844, 844x390, 320x568, 667x300 and 820x1180: no overlay pixel on a kit piece or cut at an edge, no kit piece over another or off the view |
| Sound, played into an offline context | Every bed and all 20 effects sound. Peaks run from 0.04 to 0.34, and reach 0.45 with every effect at once, so nothing clips |
| Pace, on a made-up clock | A slow machine went from 25 to 33 frames a second and kept the cut; one held at 30 by its browser got its picture back |
| Requests | None beyond the page's own files |
| Design probe (`taste.mjs`, 390 and 1440) | 15 of 16. Left: the kit's card has both a border and a shadow |
| Console | No page errors. One three.js notice about a shadow type the kit asks for |

The probe could not finish on `dist/` itself: this machine draws a full frame in seconds and the probe's screenshot gave
up after 30. It was run on a copy whose only difference is that the page stops drawing after three frames.

Looked at on full-drawn screenshots, some taken before the last changes to the meadow and thatch: title and end at 960x540, 390x844 and 844x390; play at 1280x720 and 960x540 at dawn,
in rain, after rain, in wind, on top of the wall at noon, in evening sun, at dusk and at night; and Low at 844x390.

### What a frame costs

| | Before this stage | Now |
| --- | --- | --- |
| Triangles at 3 s, High | 826,000 | 717,000 |
| Triangles at 130 s, High, a wall half grown | 945,000 to 975,000 | 876,000 |
| Draw calls at 130 s | 264 | 309 |
| Time to draw in software at 3 s, both at once | 12.4 s | 12.5 s |
| The same at 130 s | 15.1 s | 13.8 s |

The times are means of three frames on a busy machine, so they only say that a frame costs about what it did.
Low is 270,000 to 360,000 triangles with no post-processing. Grass, flowers and tree leaves are sorted into squares of
ground so that what is out of view is not drawn, and far moss has fewer tufts.

### Better Interface review

| Domain | Coverage |
| --- | --- |
| Accessibility | Checked: every cue has a shape or sound as well as a color, device-specific key names, reduced motion, 24 px targets or larger |
| Layout | Checked in a browser at the sizes above |
| Writing | Checked from source: title, tagline, briefing, teaching lines and end screen are unchanged, plain and under the probe's budget |
| Typography | Kit-owned. Sizes checked by the probe, wrapping on screenshots |
| Colors | Menu text measured by the probe (4.5:1 or better). HUD text over the moving scene is not measured |
| UI | Checked: marker states, hold progress, answers to presses, title and end screens |

Findings in this stage, all fixed unless noted:

1. High, `src/game/view.ts` (`update`): the title and end panels covered the player. The picture now moves beside or above them.
2. High, `src/game/index.ts` (`resize`): a phone turned while paused kept the old framing and lost the overlay until play went on.
3. Medium, `src/game/moss.ts` (`buildWall`): stone went soft close to. It has a second, finer grain with relief of its own.
4. Medium, `src/game/garden.ts`, `drips.ts`: bark ran round trunks and roots instead of along them, and smeared.
5. Medium, `src/game/drips.ts`, `dew.ts`: pools were flat grey discs and dew read as grey beads.
6. Medium, `src/game/audio.ts`: effects sat under the pad. They now have their own, louder channel.
7. Medium, `src/game/garden.ts` (`daisyMaterial`): daisies close to the camera stood behind the counters. They sink into the grass there.
8. Low, `src/game/moss.ts` (`Heart`): the player faced away at rest and could be lost in moss. It is brighter and turns its eyes to the camera.
9. Low, not fixed, `src/platform/shell.css`: the title card's border and shadow. The file is protected.

### Limitations

- Not run on a real graphics card, phone or controller, so 30 frames a second is a target, not a measurement. What stands
  behind it is the table above, the kit's own cut in resolution, and `pace.ts`.
- Sound was measured, not listened to. No screen reader or browser zoom check was done, and no
  browser but Chromium was run.
- At 667x300, and on a wide view about 540 tall, the end screen can be taller than the view after a full day, and then scrolls.
- `index.html` is protected and has only a default title. The committed `dist/index.html` is the build's output
  with the title, description, favicon, `og:title` and `og:image` added to its head afterwards; `npm run build`
  writes it without them. The `og:image` is a drawing held in the page as a `data:` address, because no asset file
  may be added, and most sites that unfurl links ignore such images. A page that hosts the game should set its own.

## Install, preview, rebuild

See [README.md](README.md). Every address in `dist/` is relative, so any static host or subpath works.
