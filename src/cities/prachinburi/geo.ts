import type {Geo} from '../../engine/geo';
import {ABHAI, MOAT_C, PILLAR, SA_MORAKOT, STATION, TOWN_HALL} from './places';

// Pins from cloud's Overpass pull (docs/briefs/prachinburi_onep/prachinburi_osm_overpass.json); the city pillar is the
// origin, 100 m/unit, everything at true scale and place except the two far places, drawn at the tile edges on their bearings
// from the old town hall: Si Mahosot (18 km SSE: 13.7 deg E of S real, ~12 drawn), Sa Morakot (21 km: ~15.8 real) and the
// forest complex (Khao Yai NP centroid, 31 km: 26.6 deg E of N real, ~25 drawn).
export const GEO: Geo = {
  points: [
    {name: 'Old town hall', lat: 14.04783, lon: 101.37217, at: TOWN_HALL, centre: true, source: 'OSM way 660412676'},
    {name: 'City pillar (origin)', lat: 14.05259, lon: 101.37082, at: PILLAR, source: 'OSM node 6183136402'},
    {name: 'Chao Phraya Abhaibhubejhr building', lat: 14.05423, lon: 101.39484, at: ABHAI, source: 'OSM way 242744876'},
    {name: 'Prachin Buri station', lat: 14.07086, lon: 101.3737, at: STATION, source: 'OSM node 12161630661'},
    {name: 'Si Mahosot (Sa Kaeo)', lat: 13.88979, lon: 101.41119, at: MOAT_C, far: true, source: 'OSM node 14430156693'},
    {name: 'Sa Morakot', lat: 13.8632, lon: 101.42648, at: SA_MORAKOT, far: true, source: 'OSM node 14430156694'},
    {name: 'Khao Yai National Park', lat: 14.32598, lon: 101.51134, at: [19, -42], far: true, source: 'park centroid, cloud research (docs/briefs/prachinburi_research.md)'},
    {name: 'Prachin Buri river in town', lat: 14.05295, lon: 101.38, at: [9.9, -0.4], water: true, source: 'on OSM way 738260932 (centreline)'},
  ],
};
