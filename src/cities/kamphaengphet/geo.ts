import type {Geo} from '../../engine/geo';
import {NAKHON_CHUM, PHOM_PHET, WAT_AWAT_YAI, WAT_CHANG_ROP, WAT_PHRA_KAEO, WAT_SI_IRIYABOT} from './places';

// Pins from cloud's map (docs/briefs/kamphaengphet_onep/kamphaengphet_story_places.geojson); Wat Phra Kaeo is the origin,
// 100 m/unit, everything at true scale and true place (places.ts).
export const GEO: Geo = {
  points: [
    {name: 'Wat Phra Kaeo (origin)', lat: 16.4883875, lon: 99.5177462, at: WAT_PHRA_KAEO, centre: true, source: 'OSM node 12784783296'},
    {name: 'Phom Phet', lat: 16.4926597, lon: 99.5136337, at: PHOM_PHET, source: 'OSM node 12787055640'},
    {name: 'Wat Chang Rop', lat: 16.5029074, lon: 99.5097637, at: WAT_CHANG_ROP, source: 'OSM node 739820312'},
    {name: 'Wat Phra Si Iriyabot', lat: 16.5012414, lon: 99.5145682, at: WAT_SI_IRIYABOT, source: 'OSM node 739818593'},
    {name: 'Wat Awat Yai', lat: 16.5081477, lon: 99.5184297, at: WAT_AWAT_YAI, source: 'OSM node 4133342790'},
    {name: 'Wat Phra Borommathat Nakhon Chum', lat: 16.4787792, lon: 99.5102486, at: NAKHON_CHUM, source: 'OSM way 530434055'},
    {name: 'The Ping off the walls', lat: 16.4830, lon: 99.5133, at: [-4.61, 5.96], water: true, source: 'OSM way 40138034'},
  ],
};
