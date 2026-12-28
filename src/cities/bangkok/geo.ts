import type {Geo} from '../../engine/geo';
import {ANANTA, CHAKRI, DEMOCRACY, GOLDEN_MOUNT, HUA_LAMPHONG, MAHAKAN, PHRA_SUMEN, PILLAR, SIAM, SUVARNABHUMI, WAT_ARUN, WAT_PHRA_KAEW} from './places';

// Pins from cloud's Overpass pull (docs/briefs/bangkok_onep/bkk_points.json); the city pillar is the origin, 100 m/unit,
// everything at true place (within ~50 m; Wat Arun's prang drawn 220 m inland so its 3x terraces stand on the bank) except
// Suvarnabhumi (far: 29 km on 105.6 deg, drawn at the tile's east edge on ~106 deg from the pillar).
export const GEO: Geo = {
  points: [
    {name: 'Lak Mueang (origin)', lat: 13.752563, lon: 100.4940313, at: PILLAR, centre: true, source: 'OSM way 127290889'},
    {name: 'Wat Phra Kaew', lat: 13.7515102, lon: 100.4926905, at: WAT_PHRA_KAEW, source: 'OSM way 230010054'},
    {name: 'Chakri Maha Prasat', lat: 13.7500317, lon: 100.4912781, at: CHAKRI, source: 'OSM relation 18593471'},
    {name: 'Wat Pho', lat: 13.7459076, lon: 100.4927621, at: [-1.47, 7.6], source: 'OSM relation 11169995'},
    {name: 'Wat Arun', lat: 13.7438761, lon: 100.4899411, at: WAT_ARUN, source: 'OSM node 6463773574'},
    {name: 'Phra Sumen Fort', lat: 13.7639992, lon: 100.4957529, at: PHRA_SUMEN, source: 'OSM way 107936513'},
    {name: 'Mahakan Fort', lat: 13.7556215, lon: 100.5055217, at: MAHAKAN, source: 'OSM way 103022352'},
    {name: 'Golden Mount', lat: 13.7539479, lon: 100.5061647, at: GOLDEN_MOUNT, source: 'OSM node 7332045441'},
    {name: 'Democracy Monument', lat: 13.7566864, lon: 100.5018398, at: DEMOCRACY, source: 'OSM way 178329973'},
    {name: 'Ananta Samakhom', lat: 13.7717072, lon: 100.5131023, at: ANANTA, source: 'OSM way 31987148'},
    {name: 'Hua Lamphong', lat: 13.7398459, lon: 100.5162847, at: HUA_LAMPHONG, source: 'OSM node 10998234682'},
    {name: 'BTS Siam', lat: 13.7456236, lon: 100.5342199, at: SIAM, source: 'OSM node 1692209237'},
    {name: 'Suvarnabhumi', lat: 13.6816744, lon: 100.7523198, at: SUVARNABHUMI, far: true, source: 'OSM relation 6641648'},
    {name: 'Chao Phraya off Tha Chang', lat: 13.75256, lon: 100.4876, at: [-6.9, 0.0], water: true, source: 'OSM Chao Phraya centreline'},
  ],
};
