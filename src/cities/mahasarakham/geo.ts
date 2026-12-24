import type {Geo} from '../../engine/geo';
import {CLOCK, KLC_DISCS, MSU, NADUN, RAJABHAT, WAT_MAHACHAI} from './places';

// Pins from cloud's OSM API pull and Nominatim (docs/briefs/mahasarakham_research.md, coordinates table). The city pillar
// shrine is the origin (its drawn shrine stands 120 m off the pin, clear of ถนนนครสวรรค์), 100 m/unit, everything at true
// scale and place except Phra That Na Dun (far: 54.6 km at 188 deg, drawn at the tile's south edge on its bearing).
export const GEO: Geo = {
  points: [
    {name: 'Lak Mueang Maha Sarakham (origin)', lat: 16.18919, lon: 103.29759, at: [0, 0], centre: true, source: 'OSM way 1437131664'},
    {name: 'Clock tower', lat: 16.18407, lon: 103.30716, at: CLOCK, source: 'OSM way 94086895'},
    {name: 'Wat Mahachai', lat: 16.18475, lon: 103.30693, at: WAT_MAHACHAI, source: 'OSM way 1442160666'},
    {name: 'Rajabhat Maha Sarakham', lat: 16.19902, lon: 103.27354, at: RAJABHAT, source: 'OSM relation 20049689'},
    {name: 'MSU old campus', lat: 16.20597, lon: 103.28318, at: MSU, source: 'OSM relation 20049386'},
    {name: 'Kaeng Loeng Chan', lat: 16.17138, lon: 103.26342, at: [KLC_DISCS[3][0], KLC_DISCS[3][1]], water: true, source: 'OSM way 448358524'},
    {name: 'The Chi, nearest point', lat: 16.2177, lon: 103.3056, at: [8.5, -31.6], water: true, source: 'OSM relation 392516'},
    {name: 'Phra That Na Dun', lat: 15.70322, lon: 103.2271, at: NADUN, far: true, source: 'OSM tower'},
  ],
};
