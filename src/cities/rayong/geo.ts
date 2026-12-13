import type {Geo} from '../../engine/geo';
import {GAS_LANDING, MOUTH, MTP_C, PAKNAM, PILLAR, SAI_KAEW, TAKSIN_SHRINE, WAT_LUM} from './places';

// Pins from cloud's map (docs/briefs/rayong_onep/rayong_story_places.geojson); the city pillar is the origin, 100 m/unit,
// the town and the river mouth at true scale, มาบตาพุด and เกาะเสม็ด drawn closer on their real bearings (places.ts).
export const GEO: Geo = {
  points: [
    {name: 'City pillar shrine (origin)', lat: 12.68092, lon: 101.28076, at: PILLAR, centre: true, source: 'OSM node 11693615069'},
    {name: 'Wat Lum Mahachai Chumphon', lat: 12.67927, lon: 101.28265, at: WAT_LUM, source: 'OSM way 168899998'},
    {name: 'King Taksin shrine (Wat Lum)', lat: 12.67956, lon: 101.28277, at: TAKSIN_SHRINE, source: 'OSM way 1571239114'},
    {name: 'Pak Nam fishing quarter', lat: 12.66131, lon: 101.2602, at: PAKNAM, source: 'OSM node 2741587620 (ชุมชนปากน้ำ 2)'},
    {name: 'Rayong river mouth (Laem Charoen)', lat: 12.65505, lon: 101.27745, at: MOUTH, water: true, source: 'OSM coastline gap'},
    {name: 'Map Ta Phut estate', lat: 12.68281, lon: 101.14045, at: MTP_C, far: true, source: 'OSM way 169074566'},
    {name: 'Map Ta Phut gas landing (Nong Faep)', lat: 12.6695, lon: 101.1450, at: GAS_LANDING, far: true, source: 'estimate (EPIGRAM snippet: หนองแฟบ)'},
    {name: 'Hat Sai Kaew, Ko Samet', lat: 12.5669, lon: 101.46514, at: SAI_KAEW, far: true, source: 'OSM way 96477683'},
  ],
};
