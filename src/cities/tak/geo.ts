import type {Geo} from '../../engine/geo';
import {BAN_CHIN, DAM, PILLAR, SHRINE, SUSPENSION, WAT_KHAO_THAM} from './places';

// Pins from cloud's Overpass pull (docs/briefs/tak_onep/tak_osm_overpass.json); the Taksin shrine is the origin, 100 m/unit,
// everything at true scale and place except the dam (far: 42 km NNW, drawn at the north-west corner on its bearing from the
// city pillar). The pillar is the bearing centre: from it the dam is 339.6 deg real, ~331 deg drawn.
export const GEO: Geo = {
  points: [
    {name: 'Lak Mueang Tak / Wat Phra Narai', lat: 16.85826, lon: 99.12129, at: PILLAR, centre: true, source: 'OSM way 1473852864'},
    {name: 'Taksin shrine (origin)', lat: 16.88583, lon: 99.12114, at: SHRINE, source: 'OSM node 11515775669'},
    {name: 'Trok Ban Chin', lat: 16.86811, lon: 99.12499, at: BAN_CHIN, source: 'OSM way 323724839'},
    {name: 'Wat Khao Tham', lat: 16.90211, lon: 99.13400, at: WAT_KHAO_THAM, source: 'OSM node 13521849208'},
    {name: 'Suspension footbridge, east end', lat: 16.87792, lon: 99.12062, at: SUSPENSION[1], source: 'OSM way 84514870'},
    {name: 'Bhumibol dam', lat: 17.24193, lon: 98.97266, at: DAM, far: true, source: 'OSM way 36835245'},
    {name: 'The Ping at the footbridge', lat: 16.87733, lon: 99.11870, at: [-2.6, 9.4], water: true, source: 'OSM relation 1151384'},
  ],
};
