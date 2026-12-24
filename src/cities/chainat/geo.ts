import type {Geo} from '../../engine/geo';
import {AVIARY, BOROMMATHAT, DAM, PAK_KHLONG, PILLAR, THAMMAMUN} from './places';

// Pins from cloud's Overpass pull (docs/briefs/chainat_onep/chainat_osm_overpass.json); the provincial hall is the origin,
// 150 m/unit, everything at true scale and place (no far place). The city pillar is the bearing centre.
export const GEO: Geo = {
  points: [
    {name: 'Lak Mueang Chai Nat', lat: 15.18439, lon: 100.12285, at: PILLAR, centre: true, source: 'OSM node 13957840865'},
    {name: 'Wat Thammamun Worawihan', lat: 15.24839, lon: 100.08328, at: THAMMAMUN, source: 'OSM node 13951338011'},
    {name: 'Wat Pak Khlong Makham Thao', lat: 15.26181, lon: 100.05689, at: PAK_KHLONG, source: 'OSM way 1335587864'},
    {name: 'Wat Phra Borommathat', lat: 15.16, lon: 100.15212, at: BOROMMATHAT, source: 'OSM node 5139596377'},
    {name: 'Chai Nat Bird Park', lat: 15.20607, lon: 100.15212, at: AVIARY, source: 'OSM way 1011733970'},
    {name: 'Chao Phraya Dam', lat: 15.15914, lon: 100.18004, at: DAM, source: 'OSM way 80938821'},
    {name: 'The Chao Phraya west of the town', lat: 15.19264, lon: 100.11665, at: [-5.8, -5.5], water: true, source: 'OSM way 27450077'},
  ],
};
