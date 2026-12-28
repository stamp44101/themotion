# Chaiyaphum map sources

- `chaiyaphum_osm_overpass.json`: an OSM Overpass pull (416 elements: Nong Pla Thao, the Ta Dam reservoir, Huai Siao,
  Lam Chi Rong, the main roads, the Phraya Lae monument and shrine, Prang Ku, Mo Hin Khao, the Pa Hin Ngam tulip field)
  around the monument at 15.8068841 N, 102.0315048 E. It came from the public mirror overpass.private.coffee (the other
  mirrors timed out).
- No ONEP town footprint yet. The tile uses an approximate OLD_TOWN outline round Ban Luang and Nong Pla Thao, drawn from
  OSM landuse. **[local]:** please trace the ONEP footprint; a new outline means new camera keys.
- Conversion (in `src/cities/chaiyaphum/places.ts`): origin = the monument; 110.6 km per degree of latitude, 107.15 km per
  degree of longitude (111.32 × cos 15.807°); 100 m per unit; x = east, z = south. Polygons were simplified per half-ring
  (`poly.py` in the session scratchpad); the dual-carriageway road chains were cleaned by hand.
