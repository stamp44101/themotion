import type {Geo} from '../../engine/geo';
import {BENCHA, CRAB, HALL, KKN_E, OLD_TOWN, PHIPHI, PILLAR, RAILAY} from './places';

// Pins from OSM (free Overpass mirror, docs/briefs/krabi_onep/); the city pillar is the origin, 150 m/unit, the town, the river,
// เขาขนาบน้ำ, the old town and the estuary at true scale; ไร่เลย์ and หมู่เกาะพีพี drawn closer on their real bearing (places.ts).
export const GEO: Geo = {
  points: [
    {name: 'City pillar shrine (origin)', lat: 8.05961, lon: 98.91801, at: PILLAR, centre: true, source: 'OSM node 4666783992'},
    {name: 'Krabi provincial hall', lat: 8.05905, lon: 98.91727, at: HALL, source: 'OSM way 278488831'},
    {name: 'Black crab sculpture', lat: 8.06725, lon: 98.91712, at: CRAB, source: 'OSM node 3371474387'},
    {name: 'Khao Khanap Nam cave', lat: 8.07833, lon: 98.92109, at: KKN_E, source: 'OSM node 4467179689'},
    {name: 'Ban Talat Kao market (old town)', lat: 8.0997, lon: 98.9093, at: OLD_TOWN, source: 'OSM way 1109965287'},
    {name: 'Krabi river by Chao Fa pier', lat: 8.06097, lon: 98.9206, at: [1.9, -1.0], water: true, source: 'Esri imagery, the river channel'},
    {name: 'Railay', lat: 8.0107, lon: 98.8397, at: RAILAY, far: true, source: 'OSM node 2421053017'},
    {name: 'Khao Phanom Bencha summit', lat: 8.2792, lon: 98.9342, at: [BENCHA[0], BENCHA[1]], far: true, source: 'gunungbagging.com summit coordinates; 1,397 m (th/en wiki)'},
    {name: 'Phi Phi islands', lat: 7.7524, lon: 98.7739, at: PHIPHI, far: true, source: 'OSM Ko Phi Phi Don (6099581)'},
  ],
};
