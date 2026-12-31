import type {Geo} from '../../engine/geo';
import {MONUMENT, PAKNAM, PILLAR, SHIP, SHRINE, STATION} from './places';

/** open water in the bay north-east of the mouth (warped from 10.47, 99.27) */
const WATER_AT: [number, number] = [62.6, 16.4];

// Pins from OSM (docs/briefs/chumphon.md); the city pillar is the origin, 100 m/unit, true scale to 3.4 km, drawn closer
// radially beyond it on each place's real bearing (places.ts).
export const GEO: Geo = {
  points: [
    {name: 'City pillar shrine (origin)', lat: 10.49343, lon: 99.17972, at: PILLAR, centre: true, source: 'OSM node 10934090706'},
    {name: 'Chumphon station', lat: 10.50338, lon: 99.17628, at: STATION, source: 'OSM node 259775569'},
    {name: 'Yuwachon Thahan monument (Tha Nang Sang bridge)', lat: 10.47778, lon: 99.20795, at: MONUMENT, source: 'OSM node 13271494868'},
    {name: 'Pak Nam Chumphon', lat: 10.44053, lon: 99.24755, at: PAKNAM, far: true, source: 'OSM node 978075255'},
    {name: 'Krom Luang Chumphon shrine, Hat Sai Ri', lat: 10.39967, lon: 99.27975, at: SHRINE, far: true, source: 'OSM node 4413204693'},
    {name: 'HTMS Chumphon memorial, Hat Sai Ri', lat: 10.39856, lon: 99.27921, at: SHIP, far: true, source: 'OSM node 14330927571'},
    {name: 'Gulf off Pak Nam (Ao Chumphon)', lat: 10.47, lon: 99.27, at: WATER_AT, far: true, water: true, source: 'open water 2 km north-east of the Tha Taphao mouth (OSM coastline)'},
  ],
};
