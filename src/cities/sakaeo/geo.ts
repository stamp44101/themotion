import type {Geo} from '../../engine/geo';
import {DISTRICT, MARKET, POND_E_C, PRASAT, STATION, WAT} from './places';

// Pins from cloud's Overpass pull (docs/briefs/sakaeo_onep/*.json); the twin ponds are the origin, 100 m/unit, everything at
// true scale and place except the two far places on the east side (Prasat Sdok Kok Thom, 74 km E, real bearing 88 deg, drawn
// 94 deg; the Rong Kluea market, 56 km ESE, real 108 deg, drawn 108 deg), measured from the ponds; the market lies 226 deg
// from the sanctuary in reality and 204 deg in the model.
export const GEO: Geo = {
  points: [
    {name: 'Sa Kaeo-Sa Khwan ponds (origin)', lat: 13.82021, lon: 102.05561, at: [0, 0], centre: true, source: 'OSM way 675369765'},
    {name: 'Sa Kaeo station', lat: 13.82723, lon: 102.07517, at: STATION, source: 'OSM node 3435041090'},
    {name: 'Wat Sa Kaeo', lat: 13.81855, lon: 102.06742, at: WAT, source: 'OSM node 6799801357'},
    {name: 'Mueang Sa Kaeo district office', lat: 13.81669, lon: 102.07066, at: DISTRICT, source: 'OSM node 6799810292'},
    {name: 'Prasat Sdok Kok Thom', lat: 13.84353, lon: 102.73734, at: PRASAT, far: true, source: 'OSM way 461264826'},
    {name: 'Rong Kluea market', lat: 13.66767, lon: 102.55036, at: MARKET, far: true, source: 'OSM way 650378553'},
    {name: 'East pond', lat: 13.82039, lon: 102.05649, at: POND_E_C, water: true, source: 'OSM way 675369765'},
  ],
};
