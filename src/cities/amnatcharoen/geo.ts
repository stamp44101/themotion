import type {Geo} from '../../engine/geo';
import {BAN_KHO, BUDDHA, NONG_MEK_C, PILLAR} from './places';

// Pins from Nominatim (OSM) and cloud's Overpass pull (docs/briefs/amnatcharoen_onep/). The city pillar is the origin and the
// bearing centre, 100 m/unit. Far places: บ้านค้อ (the 2393 settlement in today's อ.ลืออำนาจ; pinned at the district's
// centroid, the village itself is not in OSM: 157 deg real, 156 deg drawn) and the Mekong at ชานุมาน (45.8 deg real, ~33 deg
// drawn at the NE corner).
export const GEO: Geo = {
  points: [
    {name: 'Lak Mueang Amnat Charoen (origin)', lat: 15.86882, lon: 104.6238, at: PILLAR, centre: true, source: 'Nominatim: ศาลหลักเมือง, ถนนชยางกูร'},
    {name: 'Phra Mongkhon Ming Mueang', lat: 15.89156, lon: 104.6219, at: BUDDHA, source: 'Nominatim: พระมงคลมิ่งเมือง, ถนนชยางกูร'},
    {name: 'Sa Nong Mek park', lat: 15.85916, lon: 104.62663, at: NONG_MEK_C, source: 'Nominatim: สวนสาธารณะสระหนองเม็ก'},
    {name: 'Ban Kho (Lue Amnat district)', lat: 15.69749, lon: 104.69851, at: BAN_KHO, far: true, source: 'Nominatim: อำเภอลืออำนาจ (district centroid)'},
    {name: 'Mekong at Chanuman', lat: 16.22767, lon: 105.00454, at: [25.0, -38.6], far: true, source: 'Nominatim: ชานุมาน'},
    {name: 'The stream at the ถนนชยางกูร bridge', lat: 15.84938, lon: 104.63145, at: [8.2, 21.5], water: true, source: 'OSM stream way 484305317'},
  ],
};
