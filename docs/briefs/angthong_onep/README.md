# Ang Thong map sources

- `angthong_osm_rivers_roads.json`: an OSM Overpass pull covering 14.40–14.82 N, 100.25–100.55 E. It holds the Chao Phraya,
  the Noi, Khlong Bang Kaeo, the trunk and primary roads (32, 33, 309, 3195, 3064) and the town and city places. The query is
  in `overpass_rivers_roads.txt`. It came from a public Overpass mirror (overpass.private.coffee), and the file keeps only the
  waterway, road and place elements.
- `angthong_osm_places.json` (query `overpass_places.txt`): the temples and civic points. These are วัดม่วง, วัดขุนอินทประมูล,
  วัดป่าโมก, วัดไชยสงคราม, ศาลหลักเมือง and ศาลากลาง.
- `angthong_osm_names.json` (query `overpass_names.txt`): the name search for เอกราช, ทำกลอง, ป่าโมก and the boundary relation.
- **No ONEP town footprint.** ONEP's old-town layer (`oldtown.rar`) was not reachable from the cloud. The tile uses an
  approximate TOWN outline round the city pillar and the old market. **[local]:** please trace the ONEP footprint; a new
  outline means new camera keys.
- **Not in OSM, so placed approximately (please pin):**
  - the drum village (บ้านเอกราช, ต.เอกราช, อ.ป่าโมก): drawn west of Pa Mok at [-11.6, 59.2];
  - the old Wiset Chai Chan town site on the Noi: drawn at the amphoe seat;
  - the Khun Rong Palat Chu memorial: OSM has a point at 14.5539, 100.3644.
- Conversion (in `src/cities/angthong/places.ts`): origin = the city pillar, 14.58823 N, 100.45396 E; 110.6 km per degree of
  latitude and 107.73 km per degree of longitude; 200 m per unit; x = east, z = south.
