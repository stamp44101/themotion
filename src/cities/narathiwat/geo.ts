import type {Geo} from '../../engine/geo';
import {AO_MANAO, KOLOK, MOSQUE, NARATHAT, PILLAR, TANYONG_MAT, TODAENG} from './places';

// OSM pins (fetched from the free Overpass mirror, docs/briefs/narathiwat_onep/); the city pillar is the origin, 350 m/unit,
// the whole tile at true scale (places.ts). The water point is the mouth of แม่น้ำบางนรา (OSM coastline). สุไหงโก-ลก and
// ป่าพรุโต๊ะแดง are 40-50 km out and drawn at the tile's south edge on their real bearing (far points).
export const GEO: Geo = {
  points: [
    {name: 'City pillar shrine (origin)', lat: 6.4289841, lon: 101.8024971, at: PILLAR, centre: true, source: 'OSM node 14432505497'},
    {name: 'Provincial hall', lat: 6.429037, lon: 101.8011819, at: [-0.42, -0.02], source: 'OSM node 3180925594'},
    {name: 'Wat Khao Kong', lat: 6.371086, lon: 101.7887022, at: [-4.4, 18.3], source: 'OSM node 2418080332'},
    {name: 'Thaksin Ratchaniwet Palace (gate)', lat: 6.4233865, lon: 101.8721282, at: [22.0, 1.8], source: 'OSM node 14404982838'},
    {name: 'Ao Manao', lat: 6.4379602, lon: 101.8450562, at: AO_MANAO, source: 'OSM way 532716177'},
    {name: 'Narathat beach', lat: 6.4567965, lon: 101.8122452, at: NARATHAT, source: 'OSM way 532714340'},
    {name: 'Telok Manok mosque (300 Years Mosque)', lat: 6.4842589, lon: 101.656506, at: MOSQUE, source: 'OSM node 4421842494'},
    {name: 'Tanyong Mat (Ra-ngae)', lat: 6.2915436, lon: 101.7122048, at: TANYONG_MAT, source: 'OSM node 9838166580'},
    {name: 'Bang Nara river mouth', lat: 6.4480, lon: 101.8320, at: [9.3, -6.1], water: true, source: 'OSM natural=coastline, the river mouth'},
    {name: 'Sungai Kolok', lat: 6.0275, lon: 101.9667, at: KOLOK, far: true, source: 'OSM place=town (approx centre)'},
    {name: 'To Daeng peat swamp (Sirindhorn centre)', lat: 6.0737, lon: 101.9583, at: TODAENG, far: true, source: 'OSM, Princess Sirindhorn Wildlife Sanctuary centre'},
  ],
};
