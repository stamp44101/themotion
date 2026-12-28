import type React from 'react';
import type {Story} from '../Overlay';
import type {Footprint} from './occupancy';
import type {Actor} from './actors';

/** [centerX, centerZ, height, radius] of a gaussian hill. */
export type Peak = [number, number, number, number];
export type Axis = 'x' | 'z';
export type AxisRiver = {
  /** Direction of flow for the legacy straight river band. */
  axis: Axis;
  /** Position on the cross axis. */
  pos: number;
  width: number;
  /** Limits the river along `axis`; defaults to the whole tile. */
  span?: [number, number];
  path?: undefined;
  closed?: undefined;
};
export type PathRiver = {
  /** River centreline in world-space [x, z] points. `at` values on bridges are
   *  distances in world units from path[0]. */
  path: [number, number][];
  width: number;
  /** Join the last point back to the first, for a closed water loop. */
  closed?: boolean;
  axis?: undefined;
  pos?: undefined;
  span?: undefined;
};
export type River = AxisRiver | PathRiver;
/** Camera key: [seconds, targetX, targetY, targetZ, distance, azimuth°, elevation°, fov°]. */
export type CamKey = [number, number, number, number, number, number, number, number];

export type CityLayout = {
  /** The floating diorama tile, in world units (1 unit ≈ 80 m). */
  tile: {x0: number; x1: number; z0: number; z1: number};
  peaks: Peak[];
  /** Mountain slope color (vertex tint). */
  forest?: string;
  /** A river is either the legacy straight axis band or a polyline centreline.
   *  The first river carries the generic boats. */
  rivers: River[];
  /** Bridges across river `river` (index, default 0). `at` is the coordinate
   *  along an axis river, or distance from path[0] for a polyline river. */
  bridges: {at: number; year: number; modernYear: number; river?: number}[];
  /** Walled city has its own moat (false when rivers form the moat). */
  noMoat?: boolean;
  /** A town that never had a wall (Khon Kaen): no wall, gates or moat are drawn; the town
   *  ground and in-town house grid still follow `city`. Set `noMoat` too. */
  noWall?: boolean;
  /** `span` limits the line along its axis (default: the whole tile). Nakhon Si's station is a
   *  terminus: the line ends there instead of running on past it to the tile edge. */
  /** `close`: the year the at-grade track (rails, sleepers, its river bridges) is lifted, as when
   *  Khon Kaen's line went up on a viaduct in 2019 and the old track stayed under it. The
   *  corridor and the station stay claimed; trains may not run after it (check_story). */
  rail?: {axis: Axis; pos: number; open: [number, number]; close?: number; station: [number, number]; stationYear: number; span?: [number, number]};
  /** `park`: seconds a train that pulled in to a terminus stays at the platform before it
   *  is removed (default 0). Nakhon Si's first train vanished the instant its run ended. */
  trains: {t0: number; dur: number; dir: 1 | -1; modern: boolean; park?: number}[];
  /** Walled old city: a rectangle of half-sizes hx × hz centred on the origin,
   *  unless `outline` gives a real footprint. */
  city: {
    hx: number;
    hz: number;
    /** Actual wall footprint as a closed polygon (world units, clockwise or
     *  counter-clockwise). Real cities are rarely rectangles -- Phitsanulok's
     *  wall is a trapezoid because the Nan eroded one corner. When set, the
     *  walls, moat, city ground and the in-city house grid all follow this
     *  instead of hx/hz; hx/hz stay as the bounding half-extents. */
    outline?: [number, number][];
    moat: [number, number];
    wall: [number, number];
    gates: [number, number];
    /** Years the walls crumble and are restored: [decayStart, decayFull, restoreStart, restoreEnd]. */
    decay?: [number, number, number, number];
    /** Fraction of wall height lost at full decay (0..1). Omitted keeps the
     *  legacy 40% loss and intact gatehouses for existing cities. */
    ruinStrength?: number;
    groundFrom: number;
  };
  gates: {x: number; z: number; rot: number; width: number; pavilion?: boolean}[];
  houses: {
    built: [number, number];
    abandon?: {prob: number; from: number; spread: number; rebuild: number; rebuildSpread: number};
    modern: [number, number];
    keepOut: [number, number, number][];
  };
  villages: {centers: [number, number][]; built: [number, number]};
  forestCity: number;
  /** Trees cleared around a landmark: [x, z, radius, year]. */
  clearings?: [number, number, number, number][];
  regrowCity?: [number, number];
  paddies: [number, number];
  /** Modern sprawl: cells urbanize from `from`, `rate` years per unit distance from the walls. */
  urban: {from: number; rate: number};
  /** If set, modern buildings only appear inside this box (e.g. a new town away from a historic park). */
  urbanBox?: {x0: number; x1: number; z0: number; z1: number};
  /** Ground the sprawl must leave open: an airfield, a park, a plaza. No modern building stands in these boxes. */
  openGround?: {x0: number; x1: number; z0: number; z1: number}[];
  /** Modern building scale. `height` multiplies the generated block heights and the modern
   *  in-city houses (default 1);
   *  `tall` is the chance a block outside a `towers` box gets extra storeys (default 0.07).
   *  A low-rise provincial town (Nakhon Si) needs both lowered or it reads as a metropolis. */
  sprawl?: {height?: number; tall?: number};
  /** Landmark sites [x, z, radius]: no generated building, house or village hut is placed
   *  inside one, in any era. Random sprawl used to land on a chedi or a monument. */
  sites?: [number, number, number][];
  /** Hand-placed landmark parts with their own years, so nothing generated stands in a
   *  viharn or a fort while it is up. Optional; `sites` covers the landmark's whole ground.
   *  `onWall` marks a part built on the wall line (a หอรบ, a gate tower): check_story fails
   *  any other footprint the wall runs through. */
  footprints?: {fp: Footprint; from?: number; to?: number; label?: string; onWall?: boolean}[];
  towers: {x0: number; x1: number; z0: number; z1: number; extra: number}[];
  /** Year high-rises start: before it every modern building stays low-rise and its extra
   *  storeys (towers, the odd tall block) go up over the following years. Unset = tall from the start. */
  highRise?: number;
  roads: {from: [number, number]; to: [number, number]; width: number; year: number}[];
  ringRoadYear: number;
  cars: [number, number];
  boats: [number, number];
  /** 'loykrathong' = lanterns + fireworks + candle krathongs drifting on the moat and `krathongPonds`. */
  finale: 'lanterns' | 'fireworks' | 'loykrathong';
  /** Centre [x, z] of the finale lanterns and fireworks; put it behind the subject of the closing shot. Default [0, 0]. */
  finaleAt?: [number, number];
  /** Scales the finale's horizontal spread round finaleAt (1 = lanterns x ±15 z ±11, bursts x ±14 z ±9). Default 1. */
  finaleSpread?: number;
  krathongPonds?: [number, number, number][];
  /** Street life for the drone dives. Each group is visible from `from` to `to` (years). */
  life?: {
    people?: {x: number; z: number; r: number; count: number; from: number; to: number; colors?: string[]; monks?: boolean}[];
    stalls?: {x: number; z: number; r: number; count: number; from: number; to: number}[];
    ships?: {river: number; count: number; from: number; to: number; offset?: number}[];
    houseboats?: {river: number; count: number; from: number; to: number}[];
    elephants?: {x: number; z: number; r: number; count: number; from: number; to: number; howdah?: boolean}[];
    buffalo?: {x: number; z: number; r: number; count: number; from: number; to: number}[];
  };
  plane?: [number, number];
  cameraKeys: CamKey[];
};

export type LandmarkProps = {
  Y: number;
  t: number;
  frame: number;
  night: number;
  terrainH: (x: number, z: number) => number;
  /** 0 -> 1 across a story beat's seconds (src/engine/story.ts); drive *motion* with this
   *  and keep *visibility* on the year. Always 0 for a city without beats. */
  beat: (id: string) => number;
};

export type CityConfig = {
  id: string;
  story: Story;
  layout: CityLayout;
  Landmarks: React.FC<LandmarkProps>;
  callouts: {t0: number; t1: number; label: string; dx: number; dy: number; p: [number, number, number]}[];
  soundtrack: string;
  sky: {top: [number, string][]; bottom: [number, string][]; ground: [number, string][]};
  /** 0..1 grade toward desaturated/sepia (wars, dark eras). */
  gloom: (Y: number) => number;
  /** Extra sky fill by year (added to the hemisphere light; default 0). Drive it from the
   *  year with a slow ramp so it never snaps. Nakhon Si's forest-only early beats measured
   *  ~30 luma darker than Korat's and 35.8 against check_render's floor of 35. */
  ambient?: (Y: number) => number;
  rain?: [number, number][];
  /** Opt-in render look (issue #27). 'shader': post-processing in engine/Look.tsx, sharper sun shadows. */
  look?: 'shader';
  /** Moving things (armies, boats, processions) with a pure position function, so
   *  check_story can project each one through the camera for its beat (engine/actors.ts).
   *  Trains are registered by the engine from layout.trains. */
  actors?: Actor[];
  /** Opening hook (experimental): show the finale first, then rewind to the start. About half of
   *  viewers skipped every posted clip in its first 3 s while it showed a static forest tile.
   *  `from`: story second shown first; `hold`: how long; `out`/`in`: veil fade times; `text`: veil line. */
  hook?: {from: number; hold: number; out: number; in: number; text: string};
};
