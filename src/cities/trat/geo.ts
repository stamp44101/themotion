import type {Geo} from '../../engine/geo';
import {CENTREPOINT, CHOM_PRASAT, DAN_KHAO, LAEM_NGOP, MARKET, MEMORIAL, MOUTH, NGOP_PIER, PILLAR, SALAK_PHET, TAN_MAYOM} from './places';

// OSM pins (fetched from the free Overpass mirror, docs/briefs/trat_onep/); the city pillar is the origin, 350 m/unit, the
// whole tile at true scale (places.ts). The water points are the estuary of แม่น้ำตราด and คลองบางพระ by Pier 112.
export const GEO: Geo = {
  points: [
    {name: 'City pillar shrine (origin)', lat: 12.2431959, lon: 102.5083874, at: PILLAR, centre: true, source: 'OSM node 14252013179'},
    {name: 'Pier 112 on Khlong Bang Phra', lat: 12.240728, lon: 102.5129405, at: MARKET, water: true, source: 'OSM node 1651157668'},
    {name: 'Laem Ngop', lat: 12.1718717, lon: 102.3938881, at: LAEM_NGOP, source: 'OSM node 369495330'},
    {name: 'Ko Chang naval battle memorial', lat: 12.1787299, lon: 102.3889573, at: MEMORIAL, source: 'OSM node 2510102809'},
    {name: 'Laem Ngop pier', lat: 12.1753583, lon: 102.3868607, at: NGOP_PIER, water: true, source: 'OSM node 2223926452'},
    {name: 'Centrepoint ferry pier (mainland)', lat: 12.1890886, lon: 102.3676157, at: CENTREPOINT, source: 'OSM node 307385609'},
    {name: 'Dan Khao ferry pier (Ko Chang)', lat: 12.1401198, lon: 102.3062638, at: DAN_KHAO, source: 'OSM node 12566757326'},
    {name: 'Tan Mayom pier', lat: 12.1099759, lon: 102.3568857, at: TAN_MAYOM, water: true, source: 'OSM node 2507794747'},
    {name: 'Khao Salak Phet', lat: 12.0229496, lon: 102.3401047, at: SALAK_PHET, source: 'OSM node 2507757432'},
    {name: 'Khao Chom Prasat', lat: 12.1004024, lon: 102.2919629, at: CHOM_PRASAT, source: 'OSM node 14318240611'},
    {name: 'Trat river estuary', lat: 12.18179, lon: 102.57402, at: MOUTH, water: true, source: 'OSM coastline (natural=coastline), the river mouth'},
  ],
};
