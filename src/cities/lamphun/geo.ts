import type {Geo} from '../../engine/geo';
import {KU_KUT, MONUMENT, NRIE_C, STATION, WAT_MAHAWAN, WAT_PHRA_THAT} from './places';

// Pins from OSM (docs/briefs/lamphun_onep/README.md); Wat Phra That Hariphunchai is the origin, 100 m/unit, true scale and
// place except where places.ts says a part is nudged off a road.
export const GEO: Geo = {
  points: [
    {name: 'Wat Phra That Hariphunchai (origin)', lat: 18.57737, lon: 99.00782, at: WAT_PHRA_THAT, centre: true, source: 'OSM way 361393589'},
    {name: 'Wat Mahawan', lat: 18.5788975, lon: 99.0033, at: WAT_MAHAWAN, source: 'OSM node 1628628258'},
    {name: 'Wat Chamathewi (Ku Kut)', lat: 18.58164, lon: 98.99601, at: KU_KUT, source: 'OSM way 205183275'},
    {name: 'Queen Chamadevi Monument', lat: 18.57474, lon: 99.00423, at: MONUMENT, source: 'OSM node 3418499668'},
    {name: 'Lamphun station', lat: 18.59375, lon: 99.02112, at: STATION, source: 'OSM station node'},
    {name: 'Northern Region Industrial Estate', lat: 18.59078, lon: 99.05162, at: NRIE_C, source: 'OSM landuse=industrial'},
    {name: 'The Kuang off the east wall', lat: 18.5771759, lon: 99.0097432, at: [2.06, 0.2], water: true, source: 'OSM way 104276387'},
  ],
};
