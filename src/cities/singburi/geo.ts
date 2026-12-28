import type {Geo} from '../../engine/geo';
import {CITY_HALL, KILNS, MAE_LA_VILLAGE, MONUMENT, OLD_HALL, PHIKUN, PHO_KAO_TON, PHRA_NON, PILLAR} from './places';

// Pins from cloud's Overpass pull (docs/briefs/singburi_onep/); the city pillar is the origin, 200 m/unit, everything at true
// scale and place on one tile (no far place). The water point is on the Chao Phraya's OSM centreline south of the town.
export const GEO: Geo = {
  points: [
    {name: 'San Lak Mueang Sing Buri (origin)', lat: 14.89659, lon: 100.39554, at: PILLAR, centre: true, source: 'OSM node 7518778785'},
    {name: 'Sala Klang (new city hall)', lat: 14.89656, lon: 100.41123, at: CITY_HALL, source: 'OSM way 201283469'},
    {name: 'Old city hall', lat: 14.88884, lon: 100.40457, at: OLD_HALL, source: 'OSM node 11212240102'},
    {name: 'Wat Phra Non Chakkrasi', lat: 14.8505, lon: 100.38855, at: PHRA_NON, source: 'OSM node 5046424423'},
    {name: 'Wat Pho Kao Ton', lat: 14.80147, lon: 100.32104, at: PHO_KAO_TON, source: 'OSM node 5568335123'},
    {name: 'Bang Rachan heroes park', lat: 14.80536, lon: 100.32095, at: MONUMENT, source: 'OSM way 1017273449'},
    {name: 'Mae Nam Noi kilns museum', lat: 14.92428, lon: 100.2709, at: KILNS, source: 'OSM node 14429125270'},
    {name: 'Ban Mae La', lat: 14.94368, lon: 100.32847, at: MAE_LA_VILLAGE, source: 'OSM node 3710566671'},
    {name: 'Wat Phikun Thong', lat: 14.78185, lon: 100.40342, at: PHIKUN, source: 'OSM relation 22333837'},
    {name: 'The Chao Phraya south of the town', lat: 14.87024, lon: 100.40951, at: [7.51, 19.94], water: true, source: 'OSM way 40195071'},
  ],
};
