# Trat map sources

- `trat_story_places.geojson`: the story's pins (OSM nodes; ids in each feature). The same points with their model positions
  are in `src/cities/trat/geo.ts`, which `check_story` uses to check every direction against the model.
- `trat_osm_map.png`: the tile drawn from OSM (coastline, rivers, roads) in model units (350 m/unit, origin the city pillar,
  +x east, +z south), used to place the town, the canal, แหลมงอบ, the strait and เกาะช้าง.
- Data: the free Overpass mirror (maps.mail.ru), 22 Dec 2569: `natural=coastline`, `waterway=river`, `highway=trunk|primary|
  secondary`, `natural=peak`, `man_made=pier`, named places. The sea polygon is the tile box minus the land (shapely), with no
  repeated or collinear points; the small islands are holes in it.
- No ONEP footprint was available in this session (no [local] pass): the town polygon (`TOWN` in places.ts) is an estimate
  round the pillar and the canal from imagery, not a legal boundary.
- Estimates (no pin): the old governor's hall and its flagpole by the canal landing; น้ำตกธารมะยม ~1 km up the stream from the
  Tan Mayom pier; หาดทรายขาว's waterline is traced off the OSM coastline.
