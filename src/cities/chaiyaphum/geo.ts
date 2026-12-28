import type {Geo} from '../../engine/geo';
import {MO_HIN, MONUMENT, NONG_C, PRANG_KU, SHRINE, TULIP} from './places';

// Pins from cloud's Overpass pull (docs/briefs/chaiyaphum_onep/chaiyaphum_osm_overpass.json); the monument is the origin and
// the bearing centre, 100 m/unit, everything at true scale and place except the two far places, drawn at the tile's edge on
// their bearing: มอหินขาว (346 deg real, ~336 deg drawn) and the tulip field of ป่าหินงาม (255 deg real, ~257 deg drawn).
export const GEO: Geo = {
  points: [
    {name: 'Chao Pho Phraya Lae monument (origin)', lat: 15.8068841, lon: 102.0315048, at: MONUMENT, centre: true, source: 'OSM node 3512350591'},
    {name: 'Chao Pho Phraya Lae shrine, Nong Pla Thao', lat: 15.7977643, lon: 102.0107676, at: SHRINE, source: 'OSM way 737418704'},
    {name: 'Prang Ku', lat: 15.8066947, lon: 102.0445193, at: PRANG_KU, source: 'OSM way 1447382976'},
    {name: 'Nong Pla Thao', lat: 15.8010, lon: 102.0106, at: NONG_C, water: true, source: 'OSM way 737409531'},
    {name: 'Mo Hin Khao', lat: 16.0639307, lon: 101.9664886, at: MO_HIN, far: true, source: 'OSM node 1551507613'},
    {name: 'Siam tulip field, Pa Hin Ngam', lat: 15.6421862, lon: 101.3860241, at: TULIP, far: true, source: 'OSM node 14196369242'},
  ],
};
