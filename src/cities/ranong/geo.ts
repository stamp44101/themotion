import type {Geo} from '../../engine/geo';
import {CUSTOMS_HEAD, FISHPORT, HOTSPRING, KAWTHAUNG, KO_CHANG, PALACE, PHAYAM_PIER, PILLAR, RESIDENCE, TOMB} from './places';

// OSM pins (fetched from the free Overpass mirror, docs/briefs/ranong_onep/); the city pillar is the origin, 350 m/unit, the whole
// tile at true scale (places.ts). Ways are pinned at the centre of their OSM outline. The water points are the customs pier head
// on the Kra Buri estuary and the channel south of the fishing port, through the mangroves.
export const GEO: Geo = {
  points: [
    {name: 'City pillar shrine (origin)', lat: 9.96216, lon: 98.64051, at: PILLAR, centre: true, source: 'OSM way 1424557213'},
    {name: 'Rattanarangsan Palace', lat: 9.965199, lon: 98.63636, at: PALACE, source: 'OSM way 761933868'},
    {name: 'Residence of the Governor of Ranong', lat: 9.973745, lon: 98.634764, at: RESIDENCE, source: 'OSM way 1582227713'},
    {name: 'Chao Muang Ranong Cemetery (Khaw Soo Cheang tomb)', lat: 9.984001, lon: 98.627422, at: TOMB, source: 'OSM way 1446412527'},
    {name: 'Raksawarin hot spring', lat: 9.9583835, lon: 98.6513167, at: HOTSPRING, source: 'OSM node 1173289903'},
    {name: 'Ranong Fishery Port', lat: 9.946649, lon: 98.594861, at: FISHPORT, source: 'OSM way 1546773966'},
    {name: 'Ranong Customs Pier', lat: 9.9831167, lon: 98.5976543, at: CUSTOMS_HEAD, water: true, source: 'OSM node 4778098456'},
    {name: 'Channel south of the fishing port', lat: 9.933671, lon: 98.591031, at: [-15.5, 9.0], water: true, source: 'OSM coastline (natural=coastline)'},
    {name: 'Kawthaung (Myanmar)', lat: 9.9833083, lon: 98.5511733, at: KAWTHAUNG, source: 'OSM node 301202792'},
    {name: 'Ko Chang (Ranong)', lat: 9.829846, lon: 98.449934, at: KO_CHANG, far: true, source: 'OSM relation 3775410'},
    {name: 'Koh Phayam Pier', lat: 9.7405569, lon: 98.4232104, at: PHAYAM_PIER, far: true, source: 'OSM node 775508788'},
  ],
};
