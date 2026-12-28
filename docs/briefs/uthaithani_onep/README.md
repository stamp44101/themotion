# Uthai Thani map sources

- `uthaithani_osm_overpass.json`: an OSM Overpass pull, bbox 15.35–15.42 N, 99.98–100.07 E (the Sakae Krang centreline, way
  122224576, and its riverbank polygon, way 122224578; the roads; วัดอุโปสถาราม, the market at ตรอกโรงยา, the city pillar,
  Khao Sakae Krang's mondop and วัดสังกัสรัตนคีรี). It came from the public mirror overpass.private.coffee
  (overpass-api.de and the kumi mirror refused or timed out).
- No ONEP town footprint yet. The tile uses an approximate TOWN outline drawn from OSM roads and landuse. **[local]:** please
  trace the ONEP footprint; a new outline means new camera keys.
- OSM puts a "peak" node at about (-15, -20.6) world units, north of the town; it was ignored as misplaced (Khao Sakae Krang is
  the mondop's hill west of the market).
- Conversion (in `src/cities/uthaithani/places.ts`): origin วัดอุโปสถาราม 15.38377 N, 100.03078 E (OSM node 5463560921); the
  engine's equirectangular metres (`src/engine/geo.ts`: 110.574 km per degree of latitude, 111.32 km × cos(lat) per degree of
  longitude); 100 m per unit; x = east, z = south. The river centreline is simplified to ~200 m and clipped to the tile.
