import type {Geo} from '../../engine/geo';
import {OLD_HALL, STATION, TU_C, WAT_SINGH} from './places';

// Pins from OSM (Nominatim, docs/briefs/pathumthani.md §2); the old provincial hall is the origin, 100 m/unit. Thammasat
// Rangsit stands at the tile's north-east corner on its real bearing (9.8 km out, drawn 9.0 km out).
export const GEO: Geo = {
  points: [
    {name: 'Old Pathum Thani provincial hall (origin)', lat: 14.0196557, lon: 100.5342196, at: OLD_HALL, centre: true, source: 'OSM node 891273702'},
    {name: 'Wat Singh, Sam Khok', lat: 14.0541672, lon: 100.5404831, at: WAT_SINGH, source: 'OSM way 225697159'},
    {name: 'Rangsit station', lat: 13.9908228, lon: 100.6021179, at: STATION, source: 'OSM way 783249092'},
    {name: 'Thammasat University Rangsit', lat: 14.0727746, lon: 100.6069099, at: TU_C, far: true, source: 'OSM way 174967796'},
    {name: 'The Chao Phraya off the town', lat: 14.02126, lon: 100.5362, at: [2.14, -1.77], water: true, source: 'OSM relation 227317'},
  ],
};
