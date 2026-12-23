# Tak map sources

- `tak_osm_overpass.json`: an OSM Overpass pull (the Ping, the Mae To, Nong Luang, roads, the shrine, the pillar, Ban Chin, the
  footbridge, Wat Khao Tham) around 16.88583, 99.12114. It came from public Overpass mirrors.
- No ONEP town footprint yet. The tile uses an approximate OLD_TOWN outline from OSM landuse. **[local]:** please trace the
  ONEP footprint; a new outline means new camera keys.
- Conversion (in `src/cities/tak/places.ts`): origin 16.88583 N, 99.12114 E; 110.6 km per degree of latitude, 106.52 km per
  degree of longitude; 100 m per unit; x = east, z = south.
