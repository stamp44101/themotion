import type {Geo} from '../../engine/geo';
import {HOSPITAL, KHAO_CHANG, MARKET, PANYI, PHINGKAN, PILLAR, TAPU, THA_DAN} from './places';

// Pins from cloud's map (docs/briefs/phangnga_onep/phangnga_story_places.geojson); the city pillar is the origin, 150 m/unit,
// the valley, the delta and เกาะปันหยี at true scale, เขาพิงกัน and เกาะตาปู drawn closer on their real bearing (places.ts).
export const GEO: Geo = {
  points: [
    {name: 'City pillar shrine (origin)', lat: 8.4706961, lon: 98.5292039, at: PILLAR, centre: true, source: 'OSM node 3974839923'},
    {name: 'Khao Chang', lat: 8.44354, lon: 98.51328, at: KHAO_CHANG, source: 'OSM node 14376890110'},
    {name: 'Market on Phetkasem', lat: 8.444894, lon: 98.5226981, at: MARKET, source: 'OSM node 4643738190'},
    {name: 'Phang Nga hospital', lat: 8.44863, lon: 98.52543, at: HOSPITAL, source: 'OSM way 1553997731'},
    {name: 'Tha Dan pier', lat: 8.40098, lon: 98.51324, at: THA_DAN, source: 'OSM node 5503285952'},
    {name: 'Ko Panyi', lat: 8.3358556, lon: 98.5028962, at: PANYI, source: 'OSM relation 5886070'},
    {name: 'Khlong Phang Nga by the town', lat: 8.4690, lon: 98.5330, at: [4.4, 1.6], water: true, source: 'OSM way 766776111'},
    {name: 'Khao Phing Kan', lat: 8.2746284, lon: 98.5009229, at: PHINGKAN, far: true, source: 'OSM way 23492416'},
    {name: 'Ko Tapu', lat: 8.275422, lon: 98.5005775, at: TAPU, far: true, source: 'OSM relation 20967815'},
  ],
};
