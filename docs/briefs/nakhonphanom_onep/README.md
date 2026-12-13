# Nakhon Phanom map (cloud, 13 Dec 2569)

Made in the cloud container without [local]: OSM through the Overpass mirror (maps.mail.ru), nominatim, and an Esri World
Imagery export. No ONEP polygon: the town is a strip on the Mekong's west bank, so the story is held by the river.

- `nakhonphanom_story_places.geojson`: the story places (part 6 of `../nakhonphanom_research.md`), each with its distance and
  bearing from the origin (the Vietnamese Memorial Clock Tower, 17.4039, 104.7878), its world x/z, and where the pin came from.
- `nakhonphanom_story_places.jpg`: Esri imagery (104.70-104.86 E, 17.35-17.50 N) with the pins and the tile (red).

**Scale and tile.** 140 m/unit, origin the clock tower, +x east, +z south. The tile is square (116 x 116 units, 16 km) from
x -66 to 50, z -76 to 40, so the 3rd Friendship Bridge (10.9 km NNW) is on it at true scale, with Thakhek across the river
and the Khammouane karst in the north-east corner.

**The Mekong.** Both banks from OSM's river multipolygon (relation 3987015; its outer way 477144616 runs up the Thai bank and
back down the Lao bank), binned every 2 units of z and smoothed, then any near-collinear triple nudged (the Bueng Kan render
blacked out on exactly collinear water points). The river runs SSE past the town (~1.1 km wide) and turns NW above it, where
it widens to ~2 km round a long island (inner way 324604137, drawn as a sand-and-grass island on the water). ONE flat shape
cut at the tile edges, never a path river; checked: no self-intersection, no collinear points.

**Lakes.** หนองญาติ (way 253623452, 3 km W of town) and the long reservoir south of town (way 379646226). The many small fish
ponds are left out.

**Pins** (world x, z)
1. หอนาฬิกาเวียดนามอนุสรณ์ (origin): OSM way 867191443, on the riverfront road.
2. ศาลากลางจังหวัด (-4.0, -3.1), วัดโอกาส (0.5, 1.4), พญาศรีสัตตนาคราช (2.0, 3.6): OSM.
3. the ferry ramps: Thai (2.7, 4.8), Thakhek (10.6, 4.8): OSM ways 78388199, 78388224.
4. Thakhek (14.2, 7.3): OSM node 133081246.
5. the 3rd Friendship Bridge: Thai end (-49.2, -62.0), Lao end (-39.7, -65.6), OSM way 1560875334 (1,425 m measured).
6. the karst: the dark limestone hills in the imagery's north-east corner (~17.485, 104.845), drawn as peaks on the Lao side
   at the tile's NE corner.
7. Ban Sikhottabong (14.6, 42.4), just off the south edge on the Lao bank: where the old town's people cross from (legend era).
8. **Far place: Wat Phra That Phanom** (51.5 km, bearing 188): OSM way 331524131. Drawn at legend scale at the tile's south
   edge at (-1.5, 34), bearing 182.5 (5.5 deg off), on dry ground between the river and the long reservoir.
9. Not in the clip: บ้านลุงโฮ (-20.0, 22.9) (sub line only), the airport (13 km W, off the tile).

**Assumed (not pinned):** where the people of Marukkhanakhon landed on the Thai bank (drawn at the bank in front of the clock
tower); the old wooden town hall of the Rama I era (drawn at the provincial hall's site).
