import type {Geo} from '../../engine/geo';
import {CAVE, HALL, MOSQUE, PILLAR, SKYWALK, STATION} from './places';

// Pins from cloud's Overpass pull (docs/briefs/yala_onep/); the pillar shrine is the origin, 100 m/unit, everything at true
// place except the two far places: the cave temple (6.5 km W, drawn at the west edge) and Betong (88 km SSW, drawn at the
// south edge), each on its bearing from the pillar.
export const GEO: Geo = {
  points: [
    {name: 'Yala city pillar shrine (origin)', lat: 6.54117, lon: 101.2804, at: PILLAR, centre: true, source: 'OSM node 2814747825'},
    {name: 'Yala provincial hall', lat: 6.54004, lon: 101.28128, at: HALL, source: 'OSM way 1571059213'},
    {name: 'Yala railway station', lat: 6.56054, lon: 101.2931, at: STATION, source: 'OSM node 3107851976'},
    {name: 'Yala central mosque', lat: 6.566, lon: 101.29468, at: MOSQUE, source: 'OSM node 14245553136'},
    {name: 'Wat Khuha Phimuk (cave)', lat: 6.5286, lon: 101.22503, at: CAVE, far: true, source: 'OSM node 14425635047'},
    {name: 'Betong / Aiyoeweng', lat: 5.773, lon: 101.0727, at: SKYWALK, far: true, source: 'Betong town centre (en.wiki coordinates)'},
    {name: 'The Pattani river west of the centre', lat: 6.5411, lon: 101.2675, at: [-14.0, -0.2], water: true, source: 'OSM way 37273091'},
  ],
};
