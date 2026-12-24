import type {Geo} from '../../engine/geo';
import {KHAOYAI, KHUANDON, KUDEN, LANGU, LIPE, MOSQUE, PAKBARA, PHANTE, TAMMALANG} from './places';

// OSM pins (fetched from the free Overpass mirror, docs/briefs/satun_onep/); the town by คฤหาสน์กูเด็น is the origin, 600 m/unit,
// the whole tile at true scale (places.ts). เกาะหลีเป๊ะ is far (pulled onto the west edge on its bearing). The water points are the
// park's bay on เกาะตะรุเตา and the sea off ตำมะลัง.
export const GEO: Geo = {
  points: [
    {name: 'Ku Den mansion (origin)', lat: 6.61757, lon: 100.06618, at: KUDEN, centre: true, source: 'OSM node 5535178219'},
    {name: 'Satun central mosque', lat: 6.61503, lon: 100.06624, at: MOSQUE, source: 'OSM (amenity=place_of_worship, religion=muslim)'},
    {name: 'Tammalang pier', lat: 6.53343, lon: 100.06899, at: TAMMALANG, water: true, source: 'OSM node 2508186670'},
    {name: 'Khuan Don', lat: 6.78671, lon: 100.07965, at: KHUANDON, source: 'OSM node 1196313105'},
    {name: 'La-ngu', lat: 6.88179, lon: 99.78458, at: LANGU, source: 'OSM node 1179960375'},
    {name: 'Pak Bara pier', lat: 6.86009, lon: 99.72176, at: PAKBARA, source: 'OSM node 5356469821'},
    {name: 'Ko Khao Yai (Phetra islands)', lat: 6.8339, lon: 99.691, at: KHAOYAI, source: 'OSM way 476892539'},
    {name: 'Ao Pante Malaka, Ko Tarutao', lat: 6.69742, lon: 99.64066, at: PHANTE, water: true, source: 'OSM node 12471448684'},
    {name: 'Ko Lipe', lat: 6.4873, lon: 99.2973, at: LIPE, far: true, source: 'OSM relation 15406584 (centroid)'},
  ],
};
