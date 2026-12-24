import type {Geo} from '../../engine/geo';
import {HILL, HKK, MARKET, PILLAR, UPOSATHARAM, UTHAI_KAO} from './places';

// Pins from cloud's Overpass pull (docs/briefs/uthaithani_onep/uthaithani_osm_overpass.json); Wat Uposatharam is the origin,
// 100 m/unit, the town, the river and Khao Sakae Krang at true scale and place. The two far places are drawn on the tile's west
// edge on their bearing from the city pillar: บ้านอุทัยเก่า (~21 km W, approximate pin: the village of อ.หนองฉาง) and
// ห้วยขาแข้ง (~86 km W, the sanctuary's infobox point).
export const GEO: Geo = {
  points: [
    {name: 'Lak Mueang Uthai Thani', lat: 15.3732, lon: 100.0399, at: PILLAR, centre: true, source: 'OSM way 1480135169'},
    {name: 'Wat Uposatharam (origin)', lat: 15.38377, lon: 100.03078, at: UPOSATHARAM, source: 'OSM node 5463560921'},
    {name: 'Riverside market (Trok Rong Ya)', lat: 15.38165, lon: 100.02823, at: MARKET, source: 'OSM node 13250885112'},
    {name: 'Mondop on Khao Sakae Krang', lat: 15.3785, lon: 100.0169, at: HILL, source: 'OSM node 14483086504'},
    {name: 'The Sakae Krang at the market', lat: 15.3837, lon: 100.02976, at: [-1.1, 0.08], water: true, source: 'OSM way 122224576'},
    {name: 'Ban Uthai Kao (approx.)', lat: 15.395, lon: 99.835, at: UTHAI_KAO, far: true, source: 'th.wiki อำเภอหนองฉาง; approximate'},
    {name: 'Huai Kha Khaeng', lat: 15.418, lon: 99.233, at: HKK, far: true, source: 'en.wiki Huai Kha Khaeng infobox'},
  ],
};
