import type {Geo} from '../../engine/geo';
import {CHAIBURI, LAMPAM, OK_THALU, PILLAR, STAR_FORT, THALE_NOI_C, THA_SAMET, WANG, WAT_KHUHA, WAT_WANG} from './places';

// Pins from cloud's Overpass pull (docs/briefs/phatthalung_onep/), 150 m/unit from ศาลากลางจังหวัดพัทลุง. The town, the
// mountain, the Chaiburi site and the Lampam shore are at true place; ทะเลน้อย (19 km NNE) and คลองท่าเสม็ด (the Nine Armies'
// stand, ~40 km NNW, pinned at อ.ชะอวด's centre: the canal's exact point is not in OSM) are far places at the north edge.
export const GEO: Geo = {
  points: [
    {name: 'Sala Klang Phatthalung (origin)', lat: 7.6166077, lon: 100.0729053, at: [0, 0], centre: true, source: 'OSM way 1310828461'},
    {name: 'Khao Ok Thalu', lat: 7.6284691, lon: 100.0901268, at: OK_THALU, source: 'OSM node 1641043404'},
    {name: 'Wat Khuha Sawan', lat: 7.61996, lon: 100.08029, at: WAT_KHUHA, source: 'OSM node 1643213557'},
    {name: 'Lak Mueang Phatthalung', lat: 7.5997312, lon: 100.0604157, at: PILLAR, source: 'OSM node 14377459566'},
    {name: 'Wat Wang', lat: 7.62275, lon: 100.14286, at: WAT_WANG, source: 'OSM node 1643214066'},
    {name: 'Wang Chao Mueang Phatthalung', lat: 7.62361, lon: 100.14558, at: WANG, source: 'OSM node 14377459583'},
    {name: 'Ban Lampam', lat: 7.62534, lon: 100.14943, at: LAMPAM, source: 'OSM node 9521823826'},
    {name: 'Mueang Kao Chaiburi', lat: 7.67165, lon: 100.05709, at: CHAIBURI, source: 'OSM way 888242242'},
    {name: 'Wat Khao Mueang (star fort)', lat: 7.6818, lon: 100.06174, at: STAR_FORT, source: 'OSM node (Wat Tham Phra Non Khao Mueang)'},
    {name: 'Songkhla lake off Lampam', lat: 7.6261, lon: 100.165, at: [66, -6], water: true, source: 'OSM relation 1116383'},
    {name: 'Thale Noi', lat: 7.787795, lon: 100.1241541, at: THALE_NOI_C, far: true, source: 'OSM node 1641043479'},
    {name: 'Khlong Tha Samet (Cha-uat district centre, approx.)', lat: 7.965, lon: 99.99833, at: THA_SAMET, far: true, source: 'en.wikipedia Cha-uat District'},
  ],
};
