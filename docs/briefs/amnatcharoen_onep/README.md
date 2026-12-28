# Amnat Charoen map pull

- `amnatcharoen_osm_overpass.json`: an OSM Overpass pull (maps.mail.ru mirror; overpass-api.de and kumi timed out), bbox
  around the city pillar. It holds waterways, water polygons, and trunk, primary and secondary roads.
- Conversion (`places.ts`): origin the city pillar (15.8688237 N, 104.6237977 E), 100 m/unit,
  x = (lon − 104.6237977) × 1071.4, z = −(lat − 15.8688237) × 1105.7.
- No ONEP layer is here yet. [local]: please trace the municipal footprint from ONEP, and pin บ้านค้อใหญ่คอนไชย, which OSM
  does not have.
