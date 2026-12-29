import type {Geo} from '../../engine/geo';
import {BAN_LAEM, KHOKKHAM, MARKET, MOUTH, PIER_MC, PIER_TC, PILLAR, SHRINE, STATION, TALAY_THAI} from './places';

// OSM pins (fetched from the free Overpass mirror, docs/briefs/samutsakhon_onep/); the city pillar is the origin, 200 m/unit,
// the whole tile at true scale (places.ts). The water point is the mouth of the Tha Chin on the OSM coastline.
export const GEO: Geo = {
  points: [
    {name: 'City pillar shrine (origin)', lat: 13.5451781, lon: 100.2741955, at: PILLAR, centre: true, source: 'OSM node 13469348767'},
    {name: 'Mahachai railway station', lat: 13.5462511, lon: 100.276623, at: STATION, source: 'OSM node 674670262'},
    {name: 'Mahachai market', lat: 13.5453937, lon: 100.2762867, at: MARKET, source: 'OSM node 1102897666'},
    {name: 'Mahachai ferry pier', lat: 13.544287, lon: 100.2750367, at: PIER_MC, source: 'OSM node 1183546146'},
    {name: 'Tha Chalom ferry pier', lat: 13.5418371, lon: 100.2745241, at: PIER_TC, source: 'OSM node 1183545590'},
    {name: 'Ban Laem station (Tha Chalom)', lat: 13.5419156, lon: 100.2700042, at: BAN_LAEM, source: 'OSM node 1183545603'},
    {name: 'Talay Thai market', lat: 13.5498091, lon: 100.2562553, at: TALAY_THAI, source: 'OSM way 1207412717 (centroid)'},
    {name: 'Wat Khok Kham', lat: 13.5691191, lon: 100.3428295, at: KHOKKHAM, source: 'OSM way 591311242 (centroid)'},
    {name: 'Phanthai Norasing shrine', lat: 13.5329752, lon: 100.3787404, at: SHRINE, source: 'OSM way 1475547207 (centroid)'},
    {name: 'Tha Chin river mouth', lat: 13.50575, lon: 100.27900, at: MOUTH, water: true, source: 'OSM coastline (natural=coastline), the river mouth'},
  ],
};
