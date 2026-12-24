import type {Geo} from '../../engine/geo';
import {CHONG_KHAM, CHONG_KLANG, FOUNDER_SHRINE, KONG_MU, TERMINAL} from './places';

// Pins from cloud's Overpass pull (docs/briefs/maehongson_onep/maehongson_osm_overpass.json); the middle of Nong Chong Kham
// is the origin, 50 m/unit, everything at true scale and place (no far place on this tile).
export const GEO: Geo = {
  points: [
    {name: 'Nong Chong Kham (lake)', lat: 19.29911, lon: 97.96774, at: [0, 0], water: true, centre: true, source: 'OSM way 50078915'},
    {name: 'Wat Chong Kham', lat: 19.29795, lon: 97.96796, at: CHONG_KHAM, source: 'OSM way 761317482'},
    {name: 'Wat Chong Klang', lat: 19.29807, lon: 97.96739, at: CHONG_KLANG, source: 'OSM way 761317483'},
    {name: 'Wat Phra That Doi Kong Mu', lat: 19.30004, lon: 97.96033, at: KONG_MU, source: 'OSM way 547006036'},
    {name: 'Chao Kaeo Mueang Ma shrine', lat: 19.30598, lon: 97.96451, at: FOUNDER_SHRINE, source: 'OSM node 8011880485'},
    {name: 'Airport terminal (apron)', lat: 19.30390, lon: 97.97060, at: TERMINAL, source: 'OSM way 281981481 (aerodrome), terminal drawn on the apron'},
  ],
};
