import type {Geo} from '../../engine/geo';
import {BANG_CHAK, CHAI_SONGKHRAM, CITY_HALL, KHUN_IN, PA_MOK, PILLAR, WAT_MUANG} from './places';

// Pins from cloud's Overpass pull (docs/briefs/angthong_onep/); the city pillar is the origin, 200 m/unit, everything at
// true scale and place on one tile (no far place). The water point is on the Chao Phraya's OSM centreline in the town.
export const GEO: Geo = {
  points: [
    {name: 'San Lak Mueang Ang Thong (origin)', lat: 14.58823, lon: 100.45396, at: PILLAR, centre: true, source: 'OSM node 8856722886'},
    {name: 'Sala Klang (city hall)', lat: 14.58899, lon: 100.45494, at: CITY_HALL, source: 'OSM relation 7102431'},
    {name: 'Wat Chaisongkhram', lat: 14.57505, lon: 100.44793, at: CHAI_SONGKHRAM, source: 'OSM node 7505681806'},
    {name: 'Wat Muang great Buddha', lat: 14.5932, lon: 100.3776, at: WAT_MUANG, source: 'OSM way 1314582895'},
    {name: 'Wat Khun Inthapramun', lat: 14.64266, lon: 100.42775, at: KHUN_IN, source: 'OSM way 1312486091'},
    {name: 'Wat Pa Mok', lat: 14.4822, lon: 100.44838, at: PA_MOK, source: 'OSM node 3636087966'},
    {name: 'Khun Rong Palat Chu monument', lat: 14.5539, lon: 100.3644, at: BANG_CHAK, source: 'OSM node 13949181554'},
    {name: 'The Chao Phraya at Wat Chaisongkhram', lat: 14.57004, lon: 100.45194, at: [-1.09, 10.06], water: true, source: 'OSM way 40195070'},
  ],
};
