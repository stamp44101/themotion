import type {Geo} from '../../engine/geo';
import {CHONG_KRACHOK, HALL, LOM_MUAK, MEMORIAL, PILLAR, STATION, TA_MONG_LAI, WAKO} from './places';

// Pins from cloud's map (docs/briefs/prachuap_onep/prachuap_story_places.geojson); the city pillar is the origin, 100 m/unit,
// true scale to อ่าวมะนาว, หว้ากอ drawn closer at the south edge on its real bearing (places.ts).
export const GEO: Geo = {
  points: [
    {name: 'City pillar shrine (origin)', lat: 11.8111717, lon: 99.7967124, at: PILLAR, centre: true, source: 'OSM node 2401119016'},
    {name: 'Provincial hall', lat: 11.8121497, lon: 99.7979812, at: HALL, source: 'OSM way 231876758'},
    {name: 'Khao Chong Krachok (Wat Thammikaram)', lat: 11.8155076, lon: 99.798198, at: CHONG_KRACHOK, source: 'OSM node 2501370842'},
    {name: 'Prachuap station (old)', lat: 11.8077762, lon: 99.7937417, at: STATION, source: 'OSM railway=station'},
    {name: 'Khao Lom Muak', lat: 11.7852841, lon: 99.8166977, at: LOM_MUAK, source: 'OSM node 1902788387'},
    {name: 'Wing 5 memorial (8 Dec 1941)', lat: 11.7866714, lon: 99.8107974, at: MEMORIAL, source: 'OSM node 4017379036'},
    {name: 'Khao Ta Mong Lai', lat: 11.8467444, lon: 99.8296993, at: TA_MONG_LAI, source: 'OSM node 2640978278'},
    {name: 'Wa Ko (the 1868 camp, science park)', lat: 11.7213942, lon: 99.7588001, at: WAKO, far: true, source: 'OSM node 5334978696'},
  ],
};
