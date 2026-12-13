import type {Geo} from '../../engine/geo';
import {HALL, LAN_KHUAT, PARK_C, PILLAR, SA_KAMPHAENG, STATION, WAT_PHRA_TO} from './places';

// Pins from cloud's map (docs/briefs/sisaket_onep/sisaket_story_places.geojson); the city pillar is the origin, 100 m/unit,
// the town at true scale, ปราสาทสระกำแพงใหญ่ and วัดล้านขวด drawn at the tile's edges on their real bearings (places.ts).
export const GEO: Geo = {
  points: [
    {name: 'City pillar shrine (origin)', lat: 15.11904, lon: 104.32323, at: PILLAR, centre: true, source: 'OSM node 5428300948'},
    {name: 'Provincial hall (the hall of 2328 on Huai Samran)', lat: 15.12038, lon: 104.32153, at: HALL, source: 'OSM way 393340041'},
    {name: 'Si Sa Ket station', lat: 15.11632, lon: 104.32736, at: STATION, source: 'OSM node 9218290523 (drawn 1.4 units north, off the line)'},
    {name: 'Wat Maha Phutthharam (Wat Phra To)', lat: 15.11805, lon: 104.32858, at: WAT_PHRA_TO, source: 'OSM way 561028582'},
    {name: 'Somdet Phra Si Nakharin Park', lat: 15.10243, lon: 104.30796, at: PARK_C, source: 'OSM way 558784330'},
    {name: 'Huai Samran, west of the town', lat: 15.1165, lon: 104.3021, at: [-22.7, 2.8], water: true, source: 'OSM way 1296441320'},
    {name: 'Prasat Sa Kamphaeng Yai', lat: 15.10165, lon: 104.12782, at: SA_KAMPHAENG, far: true, source: 'OSM node 4933564327'},
    {name: 'Wat Pa Maha Chedi Kaeo (Wat Lan Khuat)', lat: 14.61849, lon: 104.41894, at: LAN_KHUAT, far: true, source: 'OSM node 1133853773'},
  ],
};
