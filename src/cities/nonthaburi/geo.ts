import type {Geo} from '../../engine/geo';
import {GOV, KO_KRET_PIER, MUSEUM, NEW_HALL, PAK_OM, PNK, PNK_STATION, RAMA5, WAT_CHALOEM} from './places';

// Pins from cloud's Overpass pull (docs/briefs/nonthaburi_onep/); the old provincial hall (the museum) is the origin, 200 m/unit,
// everything at true scale and place on one tile except the government complex at Chaeng Watthana, drawn at the tile's east
// edge on its real bearing. The water point is on the Chao Phraya's OSM centreline off the pier at ท่าน้ำนนท์.
export const GEO: Geo = {
  points: [
    {name: 'Old provincial hall, now the Nonthaburi museum (origin)', lat: 13.841685, lon: 100.492295, at: MUSEUM, centre: true, source: 'OSM way 377171256'},
    {name: 'San Chao Pho Lak Mueang, Pak Khlong Om', lat: 13.85283, lon: 100.47872, at: PAK_OM, source: 'OSM node 6179951716'},
    {name: 'Wat Chaloem Phra Kiat', lat: 13.84796, lon: 100.48432, at: WAT_CHALOEM, source: 'OSM way 376377640'},
    {name: 'New provincial hall (2535)', lat: 13.86252, lon: 100.5145, at: NEW_HALL, source: 'OSM node 954774609'},
    {name: 'Rama V bridge', lat: 13.83221, lon: 100.49389, at: RAMA5, source: 'OSM node 1408337592'},
    {name: 'Phra Nang Klao bridge', lat: 13.8707, lon: 100.47665, at: PNK, source: 'OSM way 965046085'},
    {name: 'Purple Line, Saphan Phra Nang Klao station', lat: 13.87017, lon: 100.48008, at: PNK_STATION, source: 'OSM way 341608547'},
    {name: 'Wat Poramai Yikawat pier, Ko Kret', lat: 13.91279, lon: 100.49013, at: KO_KRET_PIER, source: 'OSM node 1388321883'},
    {name: 'Government Complex, Chaeng Watthana', lat: 13.89075, lon: 100.56734, at: GOV, far: true, source: 'OSM node 11364465362'},
    {name: 'The Chao Phraya off the Nonthaburi pier', lat: 13.84223, lon: 100.49039, at: [-1.03, -0.3], water: true, source: 'OSM way (แม่น้ำเจ้าพระยา centreline)'},
  ],
};
