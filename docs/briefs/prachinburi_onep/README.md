# Prachin Buri map sources

- `prachinburi_osm_overpass.json`: an OSM Overpass pull (the Prachin Buri river, ponds, roads, the Eastern Line, historic
  sites, temples, the station, the old town hall, ศาลพระหลักเมือง, ตึกเจ้าพระยาอภัยภูเบศร, โบราณสถานสระแก้ว and สระมรกต)
  around the town and down to Si Mahosot. It came from a public Overpass mirror (maps.mail.ru; overpass-api.de and kumi
  were overloaded).
- No ONEP town footprint yet. The tile uses an approximate OLD_TOWN outline on the south bank. **[local]:** please trace
  the ONEP footprint; a new outline means new camera keys.
- Conversion (in `src/cities/prachinburi/places.ts`): origin ศาลพระหลักเมือง 14.05259 N, 101.37082 E (OSM node
  6183136402); 110.6 km per degree of latitude, 107.99 km per degree of longitude; 100 m per unit; x = east, z = south.
- Far places (drawn at the tile edges on their real bearings from the old town hall, OSM way 660412676): Sa Kaeo (OSM node
  14430156693), Sa Morakot (OSM node 14430156694), and the Khao Yai National Park centroid. The Bodhi tree of วัดต้นโพธิ์
  ศรีมหาโพธิ has no OSM node; **[local]:** please pin it if a source gives a coordinate.
