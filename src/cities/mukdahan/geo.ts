import type {Geo} from '../../engine/geo';
import {BRIDGE, HALL, MARKET, PILLAR, SAVAN, TOWER, WAT_SMT} from './places';

// Pins from cloud's map (docs/briefs/mukdahan_onep/README.md); Wat Si Mongkhon Tai is the origin, 100 m/unit, everything at
// true scale (places.ts) except the tower, drawn 140 m nearer the river than its pin.
export const GEO: Geo = {
  points: [
    {name: 'Wat Si Mongkhon Tai (origin)', lat: 16.54368, lon: 104.73106, at: WAT_SMT, centre: true, source: 'OSM way 1452159194'},
    {name: 'Mukdahan Provincial Hall', lat: 16.54595, lon: 104.72604, at: HALL, source: 'OSM way 1452164424'},
    {name: 'City pillar shrine', lat: 16.5434, lon: 104.72666, at: PILLAR, source: 'OSM way 1442313264'},
    {name: 'Indochina Market', lat: 16.54096, lon: 104.73225, at: MARKET, source: 'OSM way 1442750043'},
    {name: 'Ho Kaeo Mukdahan', lat: 16.52605, lon: 104.73312, at: TOWER, source: 'OSM way 1453436087 (drawn 1.4 units east)'},
    {name: 'Second Friendship Bridge, Thai end', lat: 16.60111, lon: 104.73265, at: BRIDGE[0], source: 'OSM way 1560876870'},
    {name: 'Second Friendship Bridge, Lao end', lat: 16.59957, lon: 104.75196, at: BRIDGE[1], source: 'OSM way 1560876870'},
    {name: 'Savannakhet, Kaysone memorial', lat: 16.56122, lon: 104.74676, at: SAVAN, source: 'OSM node 2467919145'},
    {name: 'Mekong off the town', lat: 16.55272, lon: 104.73856, at: [8, -10], water: true, source: 'OSM relation 3987015'},
  ],
};
