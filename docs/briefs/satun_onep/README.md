# Satun map sources

- `satun_osm_map.png`: the tile (x −96..6, z −76..26 at 600 m/unit, origin คฤหาสน์กูเด็น 6.61757 N 100.06618 E) drawn from the
  OSM coastline (natural=coastline), the islands, the roads and the pins, fetched from the free Overpass mirror
  (maps.mail.ru) on 24 Dec 2569. `satun_town_map.png`: the town and คลองมำบัง close up.
- `satun_story_places.geojson`: the story places as points (the same pins as `src/cities/satun/geo.ts`).
- Projection: x = (lon − 100.06618) × 184.3, z = −(lat − 6.61757) × 184.3 (110 580 m per degree / 600).
- The sea polygon (`places.ts` SEA) is the mainland's coastline closed round the tile's west and south, cleaned of repeated
  and collinear points; the 34 islands are holes, largest first (เกาะตะรุเตา 421 square units). Langkawi lies south of the
  tile and is left out.
- ONEP's administrative footprint was not used: the town has no wall and the engine's `city.outline` is the built-up town round
  the mansion (from imagery, not a legal boundary).
- เกาะหลีเป๊ะ (6.487 N 99.297 E) is 47 km west of the tile; it is drawn at x −94.5 on the line from ปากบารา to its true position.
