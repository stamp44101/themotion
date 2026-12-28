# Chai Nat map sources

- `chainat_osm_overpass.json`: an OSM Overpass pull (bbox 15.08–15.30 N, 99.98–100.25 E: the Chao Phraya, the Tha Chin /
  คลองมะขามเฒ่า, the Noi, trunk/primary/secondary roads, peaks, the dam, the bird park, Wat Thammamun, Wat Pak Khlong Makham
  Thao, Wat Phra Borommathat, the provincial hall). It came from a public Overpass mirror; the query is below.
- No ONEP town footprint yet. The tile uses an approximate TOWN outline drawn between the river and Phahonyothin from OSM.
  **[local]:** please trace the ONEP footprint; a new outline means new camera keys.
- Conversion (in `src/cities/chainat/places.ts`): origin ศาลากลางจังหวัดชัยนาท 15.18518 N, 100.12475 E (OSM relation 13610841);
  110.6 km per degree of latitude, 107.4 km per degree of longitude; 150 m per unit; x = east, z = south.

```
[out:json][timeout:90];
(
  nwr["name"~"เขื่อนเจ้าพระยา|สวนนกชัยนาท|วัดธรรมามูล|วัดพระบรมธาตุ|ศาลากลางจังหวัดชัยนาท|หลักเมืองชัยนาท|วัดปากคลองมะขามเฒ่า|เขาธรรมามูล|วัดสิงห์|ตลาดชัยนาท|สะพานชัยนาท|สะพาน"](15.08,99.98,15.30,100.25);
  way["waterway"~"river|canal"](15.08,99.98,15.30,100.25);
  way["highway"~"trunk|primary|secondary"](15.08,99.98,15.30,100.25);
  nwr["natural"~"peak|water"](15.08,99.98,15.30,100.25);
  nwr["place"~"town|city"](15.08,99.98,15.30,100.25);
);
out geom tags;
```
