# Nakhon Nayok map pull (cloud, 24 Dec 2569)

No ONEP layer yet: [local] should trace the real town footprint and the river from ONEP before v2.

- `nn_town_osm.xml`: OSM API `/api/0.6/map`, bbox 101.17,14.17,101.27,14.235 (town, river, R33/R305/R3049). Overpass was
  overloaded on the day, so the plain map API was used.
- `nom_*.json`: Nominatim pins for ศาลหลักเมืองนครนายก (the origin), CRMA (14.29336, 101.17121) and the dam
  (14.30768, 101.32058). เมืองโบราณดงละคร is at 14.15947, 101.16704 (th.wiki).

`src/cities/nakhonnayok/places.ts` converts these to 100 m/unit about the pillar (x east, z south). `geo.ts` checks the
bearings.
