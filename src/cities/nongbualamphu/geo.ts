import type {Geo} from '../../engine/geo';
import {ERAWAN, GOV, LAK_MUEANG, POND_C, SHRINE, WAT_MAHACHAI, WAT_SIKHUN} from './places';

// Pins from OSM (docs/briefs/nongbualamphu.md "Map"); the Naresuan shrine is the origin, 100 m/unit, true scale and place.
// Tham Erawan is 47 km out: pulled in to the tile's west edge on its real bearing (far).
export const GEO: Geo = {
  points: [
    {name: 'Naresuan shrine (origin)', lat: 17.2050894, lon: 102.4424697, at: SHRINE, centre: true, source: 'OSM node 13245532262'},
    {name: 'Wat Mahachai / Ho Phra Bang', lat: 17.20753, lon: 102.43831, at: WAT_MAHACHAI, source: 'OSM node'},
    {name: 'City pillar shrine', lat: 17.21052, lon: 102.43865, at: LAK_MUEANG, source: 'OSM way 1443447025'},
    {name: 'Wat Si Khun Mueang', lat: 17.21305, lon: 102.44113, at: WAT_SIKHUN, source: 'OSM node'},
    {name: 'Provincial government centre', lat: 17.22544, lon: 102.42628, at: GOV, source: 'OSM node 4368027699'},
    {name: 'Tham Erawan', lat: 17.3451076, lon: 102.0185995, at: ERAWAN, far: true, source: 'OSM way 310315348'},
    {name: 'The Nong Bua pond', lat: 17.20141, lon: 102.44657, at: POND_C, water: true, source: 'OSM way 383757857'},
  ],
};
