# Rayong map work [cloud], 9 Dec 2569

Origin for every distance: **ศาลหลักเมืองระยอง**, `12.68092, 101.28076` (OSM node 11693615069), on the town's north bank.
`east_m` / `north_m` in the pins are metres from it; `drawn_units` is where the clip draws it (100 m/unit, +x east, +z south).

Files:
- `rayong_story_places.geojson`: 19 pins, each with distance, bearing, octant, east/north metres, drawn position and a
  `pin` field saying how it was checked (`osm`, `estimate`).
- `rayong_osm.geojson`: OSM pulled 9 Dec 2026 (Overpass mirror maps.mail.ru): the coastline, the rivers and canals
  (waterway=river/canal/stream and natural=water in the town), the trunk/primary/secondary roads.
- `rayong_town_core.jpg`: the town and the river mouth on Esri imagery, 2-unit (200 m) grid; coast cyan, water yellow, roads orange.

## 1. No ONEP outline
None was traced: no declared old-town boundary was found. The old core used for the layout is the strip between ถนนสุขุมวิท
and the river's north bank round วัดลุ่ม and ยมจินดา (~1.3 × 0.8 km), read from the imagery. It is not a legal boundary.

## 2. What the map says
- **The town stands on the river, ~3 km from the sea.** The Rayong river (OSM "คลองใหญ่") comes down from the north east of
  the town, swings west along the town's south edge in meanders (past วัดลุ่ม and ยมจินดา), runs ~4.5 km west to the
  แสงจันทร์ side, turns south and comes back east ~4 km as a lagoon behind the beach to its mouth at แหลมเจริญ (2.9 km S of
  the pillar). คลองคา is the lagoon's east arm; a straight channel joins the town to the lagoon.
- **ปากน้ำ**, the fishing quarter, is on the lagoon's north bank west of the mouth.
- **ถนนสุขุมวิท (ทล.3)** runs west–east through the town just north of the pillar; **ทล.36** loops round the north.
- **มาบตาพุด** is 15 km W on the coast; **เกาะเสม็ด** 23.7 km SE (หาดทรายแก้ว), off บ้านเพ (18.5 km ESE).

## 3. How the clip draws it
- 100 m/unit, the tile x -62..56, z -38..66: the town, the river and its lagoon, and the coast from แสงจันทร์ to east of the
  mouth at true scale.
- **มาบตาพุด** is drawn at the west edge (x -61.5..-49.5, z 1.5..15; the jetty out to z 25.5), bearing 262° (real 271°).
- **เกาะเสม็ด** is drawn at the south-east corner (its north end at z 53, หาดทรายแก้ว at (45.4, 54.6)), bearing 140°
  (real 122°), ~13 units long for its real 6.8 km, ~9 units off the coast for its real 6.5 km.
- The sea is **one flat shape** built from the OSM coastline and cut at the tile's edges, with เกาะเสม็ด as a hole. It
  is never a path river. The rivers are path centrelines inside the tile; the main one ends in the sea at the mouth.
