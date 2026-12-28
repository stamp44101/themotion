# Phatthalung map sources

- `phatthalung_osm_overpass.json`: an OSM Overpass pull (Khao Ok Thalu, the railway and station, roads 4, 41, 4047, 4048,
  Khlong Lampam, Wat Khuha Sawan, the city pillar, Wat Wang, the governors' palace, Ban Lampam, the old town at Chaiburi)
  around 7.6166 N, 100.0729 E, from public Overpass mirrors.
- `lake.json`: the Thale Luang / Thale Noi water polygons from the same pull; `pois.json`: the named points used in
  `src/cities/phatthalung/geo.ts`.
- Khlong Tha Samet (the Nine Armies' stand) is not in OSM; it is pinned at the อ.ชะอวด district centre (7.965, 99.998),
  approximate.
- No ONEP town footprint yet. The tile uses an approximate TOWN outline from OSM landuse around ตำบลคูหาสวรรค์.
  **[local]:** please trace the ONEP footprint; a new outline means new camera keys.
- Conversion (in `src/cities/phatthalung/places.ts`): origin ศาลากลางจังหวัด 7.6166077 N, 100.0729053 E; 110.6 km per degree
  of latitude, 110.3 km per degree of longitude; 150 m per unit; x = east, z = south.
