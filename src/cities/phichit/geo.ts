import type {Geo} from '../../engine/geo';
import {BUENG_C, HALL, MAHATHAT, OLD_PILLAR, STATION, STATUE, WAT_THA_LUANG} from './places';

// Pins from cloud's map (docs/briefs/phichit_onep/phichit_story_places.geojson); Wat Tha Luang is the origin, 120 m/unit,
// everything at true scale and true place (places.ts).
export const GEO: Geo = {
  points: [
    {name: 'Wat Tha Luang (origin)', lat: 16.44086, lon: 100.35194, at: WAT_THA_LUANG, centre: true, source: 'OSM relation 17657740'},
    {name: 'Phichit station', lat: 16.44775, lon: 100.34654, at: STATION, source: 'OSM way 886692073'},
    {name: 'Provincial hall', lat: 16.42002, lon: 100.36201, at: HALL, source: 'OSM node 13648937188'},
    {name: 'Chalawan statue', lat: 16.42721, lon: 100.3431, at: STATUE, source: 'OSM node 13686486804'},
    {name: 'Bueng Si Fai', lat: 16.41071, lon: 100.3317, at: BUENG_C, water: true, source: 'OSM relation 17457651'},
    {name: 'Old city pillar', lat: 16.41208, lon: 100.29237, at: OLD_PILLAR, source: 'OSM node 13688336318'},
    {name: 'Wat Mahathat (old city)', lat: 16.41232, lon: 100.2949, at: MAHATHAT, source: 'OSM node 13688336316'},
  ],
};
