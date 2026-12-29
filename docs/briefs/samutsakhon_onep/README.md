# Samut Sakhon map sources

- `samutsakhon_story_places.geojson`: the story's pins (OSM nodes and way centroids; ids in each feature). The same points
  with their model positions are in `src/cities/samutsakhon/geo.ts`, which `check_story` uses to check every direction
  against the model.
- Data: the free Overpass mirror (maps.mail.ru), 25 Dec 2569: `natural=coastline`, `waterway=river|canal` (the Tha Chin, way
  40194986; คลองมหาชัย, way 199487497; the old Khok Kham canal, way 316667430), `railway=rail` (the Tha Chin line, way
  472061647), `highway=trunk|primary` (ทล.35 Rama II), the station, piers, markets, temples and shrines by name. Model units:
  200 m/unit, origin the city pillar, +x east, +z south. River and canal centrelines simplified (RDP 0.35 units); the sea
  polygon has no repeated or collinear points.
- No ONEP footprint was available in this session (no [local] pass): the old town polygon (`TOWN` in places.ts) is an
  estimate round the pillar, the market and the station between the river and the canal, not a legal boundary.
- Estimates (no pin): the salt pans east of the mouth toward โคกขาม and west toward บางกระเจ้า (the subdistricts the sources
  name; OSM maps only a few ponds); the godown at บ้านท่าจีน; the bough on the old Khok Kham loop (the legend gives no exact
  spot; drawn on the loop beside วัดโคกขาม); the fish landing sheds along the east bank south of the ferry pier.
