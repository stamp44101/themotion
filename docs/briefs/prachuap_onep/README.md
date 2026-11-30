# Prachuap Khiri Khan map work [cloud], 30 Nov 2569

Origin for every distance: **ศาลหลักเมืองประจวบคีรีขันธ์**, `11.81117, 99.79671` (OSM node 2401119016), in the town on the
bay. `east_m` / `north_m` in the pins are metres from it; `drawn_units` is where the clip draws it (100 m/unit, +x east,
+z south).

Files:
- `prachuap_story_places.geojson`: 18 pins, each with distance, bearing, octant, east/north metres, drawn position and a
  `pin` field saying how it was checked (`osm`, `estimate`).
- `prachuap_osm.geojson`: OSM pulled 30 Nov 2026 (Overpass mirror maps.mail.ru): the coastline (mainland and islands),
  the Southern Line, ทล.4 and the secondary roads, the two runways of กองบิน 5, and the larger streams.
- `prachuap_town_core.jpg`: the town and the base on Esri imagery, 0.005° grid; coast cyan, rail red, roads orange, runways white.
- `prachuap_story_places.jpg`: the wide view, 0.05° grid, from อ่าวน้อย (N) to หว้ากอ (S) and the Myanmar border (W, magenta).
- `prachuap_tile_plan.png`: the clip's tile (x -40..46, z -48..56) with the sea shape, the islands, the rail and roads.

## 1. No ONEP outline
None was traced: the research found no declared old-town boundary. The old core used for the layout is the strip
between the railway and the beach, from เขาช่องกระจก to ถนนเกาะหลัก, about 11.797–11.816 N, 99.791–99.800 E (~0.6 × 2 km),
read from the imagery. It is not a legal boundary.

## 2. What the map says
- **The town lies on a beach, not a river.** อ่าวประจวบ curves ~5 km from เขาช่องกระจก (94 m, N end of the town) to
  เขาล้อมหมวก (275 m, a limestone headland joined to the shore by a sand neck). The small islands of เกาะหลัก lie 2.5 km
  out. North of เขาช่องกระจก is อ่าวน้อย under เขาตาม่องล่าย. South of เขาล้อมหมวก is อ่าวมะนาว, with two islands
  (เกาะเหลื่อม, เกาะแอ่น), closed at its south end by เขาคลองวาฬ.
- **Three bays** in a row: the view from the top of เขาช่องกระจก.
- **The airfield of กองบิน 5** fills the neck between อ่าวประจวบ and อ่าวมะนาว: runway 08/26 (~2 km, W–E) and a short
  N–S strip. The 2484 memorial stands at its east end by เขาล้อมหมวก.
- **The railway** comes in from the NNE along the plain, passes ~300 m west of the shore through the town (the old station
  at 11.8078, 99.7937), then bends SW inland past the base toward หว้ากอ. **ทล.4 (เพชรเกษม)** runs N–S ~1.7–2.7 km further west.
  Road 326 leaves the town west toward ด่านสิงขร.
- **No river** crosses the town. คลองบึง (a stream) reaches the sea just north of เขาช่องกระจก; คลองวาฬ reaches it south of
  เขาคลองวาฬ.
- **หว้ากอ** (the 2411 camp, today's science park) is on the shore 10.8 km SSW (bearing 202.6°). The coast runs SW from
  เขาคลองวาฬ to it.
- The land west of the town is a plain of coconut, pineapple and farms up to the hills of the border (~16 km W).

## 3. How the clip draws it
- 100 m/unit, the tile x -40..46, z -48..56: everything at true scale from อ่าวน้อย (z -49) to the south shore of
  อ่าวมะนาว (z ~36).
- South of z = 36 the map is drawn closer (z' = 36 + 0.266 (z - 36); x shrinks to 0.55 by z = 100), so หว้ากอ lands at
  the tile's south edge (-22.9, 52.8) on bearing 203° (real 202.6°). The coast between follows the same warp.
- The sea is **one flat shape** built from the OSM coastline and cut at the tile's edges, with the islands as holes
  (raised as low hills). It is never a path river.
- The border (16.7 km W) is off the tile. The hills along the west edge stand for the range on the border, at its real bearing.
