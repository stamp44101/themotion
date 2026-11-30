import type {Geo} from '../../engine/geo';
import {BRIDGE, CLOCK, FIRST_RUBBER, KUT_THING_TIP, LAO_PIER, PAKXAN, PHU_TOK, PIER, WAT_BUPPARAT} from './places';

// Pins from cloud's map (docs/briefs/buengkan_onep/buengkan_story_places.geojson); the clock tower is the origin, 140 m/unit,
// everything on the tile at true scale; Phu Tok and the first rubber tree are far places drawn at the tile edge (places.ts).
export const GEO: Geo = {
  points: [
    {name: 'Clock-tower roundabout (origin)', lat: 18.36586, lon: 103.65115, at: CLOCK, centre: true, source: 'OSM way 40542225'},
    {name: 'Wat Bupparat Samoson', lat: 18.36757, lon: 103.6547, at: WAT_BUPPARAT, source: 'OSM node 11415718110'},
    {name: 'Passenger pier and customs', lat: 18.38503, lon: 103.63376, at: PIER, source: 'OSM node 912500722'},
    {name: 'Lao landing (border post)', lat: 18.39013, lon: 103.64168, at: LAO_PIER, source: 'OSM node 912500518'},
    {name: 'Pakxan', lat: 18.3924, lon: 103.65929, at: PAKXAN, source: 'OSM node 122511459'},
    {name: '5th Friendship Bridge, Thai end', lat: 18.3986, lon: 103.5649, at: BRIDGE[0], source: 'OSM way 1560872253 (deck outline)'},
    {name: '5th Friendship Bridge, Lao end', lat: 18.4114, lon: 103.5702, at: BRIDGE[1], source: 'OSM way 1560872253 (deck outline)'},
    {name: 'Mekong off the town', lat: 18.3755, lon: 103.6508, at: [0, -9.2], water: true, source: 'OSM riverbank (relation 5259108)'},
    {name: 'Nong Kut Thing (north tip)', lat: 18.3315, lon: 103.6684, at: KUT_THING_TIP, water: true, source: 'OSM way 28375589'},
    {name: 'Phu Tok', lat: 18.1356, lon: 103.88233, at: PHU_TOK, far: true, source: 'OSM node 8665410966'},
    {name: 'First rubber tree (So Phisai)', lat: 18.1451, lon: 103.4366, at: FIRST_RUBBER, far: true, source: 'nominatim, district centroid (relation 18919039); the tree itself is not pinned'},
  ],
};
