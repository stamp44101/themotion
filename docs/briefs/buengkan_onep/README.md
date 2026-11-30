# Bueng Kan map (cloud, 30 Nov 2569)

Made in the cloud container without [local]: OSM through the Overpass mirror (maps.mail.ru), nominatim, and Esri World
Imagery exports. No ONEP polygon: the town is a strip on the Mekong's south bank, so the story is held by the river.

- `buengkan_story_places.geojson`: the story places (part 6 of `../buengkan_research.md`), each with its distance and bearing
  from the origin (the clock-tower roundabout, 18.36586, 103.65115) and where the pin came from.
- `buengkan_story_places.jpg`: Esri imagery (103.55-103.70 E, 18.30-18.43 N) with the pins.

**Scale and tile.** 140 m/unit, origin the clock tower, +x east, +z south. The tile is square (116 x 116 units, 16 km; the
engine scatters trees over a square of the tile's width) from x -70 to 46, z -50 to 66, so the 5th Friendship Bridge
(9.8 km WNW) is on it at true scale, with Pakxan across the river and the north tip of Nong Kut Thing in the south-east.

**The Mekong.** Both banks from OSM's riverbank multipolygon (relation 5259108; its member ways clipped to the tile with
`out geom(bbox)`), binned every 2 units and smoothed; a sand bar off the town was dropped, and the bank at the town was
checked against a 7 km imagery crop (the river narrows to ~450-500 m there). The river runs NW -> SE; the Nam Xan (Pakxan's
river, OSM way 160456662) joins from the north opposite the town. Both are ONE flat shape cut at the tile edges, never a path
river; the Nam Xan is a 120 m notch in the Lao bank running north out of the tile.

**Lakes.** OSM `natural=water` / `wetland`: Nong Kut Thing (way 28375589, 11.8 km2; its northern half is on the tile, clipped
at the edges), the marsh south of the town (way 1578381865), the two long reservoirs in the town (ways 257174407,
257174600). A 0.13 km2 pond east of the town (way 854464577) was left out: Phu Tok's legend-scale giant stands there.

**Pins**
1. หอนาฬิกา (origin): OSM way 40542225, the roundabout at the town's heart.
2. วัดบุพพราชสโมสร, ตลาดสดบึงกาฬ: OSM, the old town by the river (0.2-0.4 km).
3. the passenger pier and customs, 2.8 km NW; the Lao landing across, OSM nodes 912500722, 912500518.
4. Pakxan, 3.1 km NNE across the river: OSM node 122511459.
5. the 5th Friendship Bridge, 9.8 km WNW: OSM way 1560872253 (the deck's outline; Thai and Lao ends from it).
6. Nong Kut Thing, 4-7 km SE: OSM way 28375589.
7. **Far place 1, Phu Tok** (35.3 km, bearing 136): OSM node 8665410966. Drawn as a legend-scale giant on the tile's east
   side at (39.5, 31.8), bearing 129 (7 deg off), in the dry pocket between the river and Nong Kut Thing.
8. **Far place 2, the first rubber tree** (~33 km, bearing 223): the tree at บ้านหนองแวง, โซ่พิสัย is not in OSM; the
   district centroid (nominatim relation 18919039) gives the bearing. Drawn at the south-west edge (-56, 60).
9. Not in the clip: หินสามวาฬ (21.4 km, bearing 127; OSM node 9377200019), บึงโขงหลง (~80 km SE; sub line only).

**Assumed (not pinned):** the old district office of Chaiyaburi at Ban Bueng Kan is drawn on the riverfront road just
west of the market (its real site was not found); the landing where the district's boats come in is the bank in front of
the walking street.
