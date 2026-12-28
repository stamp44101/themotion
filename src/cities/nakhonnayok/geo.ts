import type {Geo} from '../../engine/geo';
import {CRMA, DAM, DONG_LAKHON, MARKET, PILLAR} from './places';

// Pins from Nominatim (OSM) and cloud's OSM API pull (docs/briefs/nakhonnayok_onep/README.md); the city pillar is the origin and
// the bearing centre, 100 m/unit. The academy, the dam and Dong Lakhon lie past the 8 km tile and are drawn on its edges
// on their real bearings from the pillar (real 335°, 44°, 228°; drawn 334°, 42°, 228°).
export const GEO: Geo = {
  points: [
    {name: 'Lak Mueang Nakhon Nayok (origin)', lat: 14.2024214, lon: 101.2155057, at: PILLAR, centre: true, source: 'OSM / Nominatim'},
    {name: 'Nakhon Nayok market', lat: 14.2047, lon: 101.214, at: MARKET, source: 'OSM, approximate'},
    {name: 'Chulachomklao Royal Military Academy', lat: 14.2933614, lon: 101.1712105, at: CRMA, far: true, source: 'OSM / Nominatim'},
    {name: 'Khun Dan Prakan Chon dam', lat: 14.3076779, lon: 101.3205765, at: DAM, far: true, source: 'OSM / Nominatim'},
    {name: 'Mueang Boran Dong Lakhon', lat: 14.1594692, lon: 101.1670426, at: DONG_LAKHON, far: true, source: 'OSM / Nominatim'},
    {name: 'Nakhon Nayok river at the town', lat: 14.2020, lon: 101.2130, at: [-2.6, 1.7], water: true, source: 'OSM way 40195565'},
  ],
};
