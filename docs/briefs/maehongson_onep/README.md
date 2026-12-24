# Mae Hong Son map sources

- `maehongson_osm_overpass.json`: an OSM Overpass pull from public Overpass mirrors, around 19.29911, 97.96774. It covers
  หนองจองคำ, the stream, roads, วัดจองคำ, วัดจองกลาง, วัดพระธาตุดอยกองมู, the airport's runway and apron, and the shrine of
  เจ้าแก้วเมืองมา.
- No ONEP town footprint yet. The tile uses an approximate TOWN outline (the built-up valley floor round the lake, from OSM
  landuse and the road grid). **[local]:** please trace the ONEP footprint; a new outline means new camera keys.
- Conversion (in `src/cities/maehongson/places.ts` and `geo.ts`): origin 19.29911 N, 97.96774 E (the lake's centre);
  110.6 km per degree of latitude, 105.06 km per degree of longitude; 50 m per unit; x = east, z = south.
