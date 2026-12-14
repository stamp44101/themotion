# Phang Nga map work [cloud], 13 Dec 2569

Origin for every distance: **ศาลหลักเมืองพังงา**, `8.47070, 98.52920` (OSM node 3974839923), at the north end of the town
strip on ถนนเพชรเกษม. `east_m` / `north_m` in the pins are metres from it. Drawn at **150 m/unit** (`places.ts`).

Files:
- `phangnga_story_places.geojson`: 15 pins, each with distance, bearing, octant, east/north metres and a `pin` field saying
  how it was checked (`osm`, `imagery`).
- `phangnga_osm.geojson`: OSM pulled 13 Dec 2026 (Overpass mirror maps.mail.ru): the coastline of the bay head, คลองพังงา
  (way 766776111) and the other tidal channels and rivers, the trunk/secondary roads (ทล.4 เพชรเกษม, 4144 to ท่าด่าน, 4311).
- `phangnga_story_places.jpg`: Esri imagery 8.25–8.54 N, 98.42–98.62 E; grid every 10 world units (1.5 km), red lines
  through the origin; coastline yellow, rivers blue, roads orange.
- `phangnga_town_core.jpg`: the town 8.43–8.50 N, 98.49–98.56 E.

## 1. No ONEP outline
Not traced: the town never had a wall or a declared old-town boundary. The town used for layout is the strip in the valley
along ถนนเพชรเกษม from the pillar ~3.5 km south to เขาช้าง (~0.6–1 km wide), read from imagery. Not a legal boundary.

## 2. What the map says
- **The town is in a karst valley**: a big forested limestone massif east, a narrower ridge west; คลองพังงา comes in from
  the north-west, runs down the valley's east side past the pillar and leaves the valley south of the town.
- **The mangrove delta** fills the 7 km between the town's south end and the bay. OSM's coastline follows the mangrove
  fringe; the wide tidal channels are rivers. คลองพังงา reaches the sea at เกาะปันหยี (15 km S); ท่าด่าน (the tour-boat
  pier) is on it 7.9 km S.
- **The bay head**: the coast runs W–E at ~13–14 km S; เกาะปันหยี sits in the mouth of คลองพังงา.
- **เขาพิงกัน / เกาะตาปู** are 21.9 km S (188°): off a tile that ends at the bay head, so drawn closer at its south-west.
- **Old mine diggings**: terraced tailings and ponds west of the western ridge (~3 km WSW), unnamed on OSM.
- No railway; no airport.

## 3. Tile
150 m/unit, x −44..40, z −26..112 (12.6 × 20.7 km): the valley and the town at the north, the delta, the bay head with
เกาะปันหยี at its true place, and Khao Phing Kan drawn ~6 km closer on its real bearing. The sea is ONE flat shape from the
OSM coastline (simplified, no collinear points), cut at the tile edges; the channels are path rivers inside the tile.
