# Mukdahan map (cloud, Dec 2569)

Made in the cloud container without [local]: OSM through the Overpass mirror (maps.mail.ru; overpass-api.de and kumi
timed out), tag queries only (regex name queries time out). No ONEP polygon: the town is a strip on the Mekong's west bank,
so the story is held by the river, not a municipal outline (`noWall`, the engine's `city` is the old-town strip).

**The Mekong.** OSM riverbank relation 3987015, simplified to 26 points (`places.ts`, `MEKONG`): the Thai bank north to
south, then the Lao bank back north, cut at the tile's north edge (z -82). The river runs north to south, 1.2-1.6 km wide.
South of z +26 the last 14 units (both banks) are **extrapolated** along the river's course, not traced: they exist only so
the tower shot has ground behind it. Drawn as ONE flat shape, never a path river.

**Pins** (origin วัดศรีมงคลใต้, 16.54368, 104.73106; 100 m/unit, +x east, +z south; `src/cities/mukdahan/geo.ts`)
1. วัดศรีมงคลใต้ (origin): OSM way 1452159194. Phra Chao Ong Luang.
2. ศาลากลางจังหวัดมุกดาหาร, 560 m WNW: OSM way 1452164424.
3. ศาลหลักเมือง, 470 m W: OSM way 1442313264.
4. ตลาดอินโดจีน, 290 m SSE on the bank: OSM way 1442750043.
5. หอแก้วมุกดาหาร, 1.95 km S: OSM way 1453436087; **drawn 140 m east** (nearer the river) so road 2034 passes west of it.
6, 7. สะพานมิตรภาพ 2 (มุกดาหาร-สะหวันนะเขต), Thai end 6.3 km N, Lao end 6.5 km NNE: OSM way 1560876870.
8. Savannakhet (Kaysone memorial), 2.1 km ENE across the river: OSM node 2467919145.
9. ปากห้วยบังมุก (the founding legend's creek mouth), 720 m NNW: from the creek's OSM line; the creek (~20 m wide) is not
   drawn, the mouth is a clearing on the bank.

Roads (OSM, simplified): ทล.212, ทล.239 to the bridge, the riverside road north and south, ถนนสำราญชายโขง / the main street,
มห.2029 (cut where it turns into lanes west of the old town), มห.4040; in Laos the riverside road, ทาง 9, ถนนลาดสะวงเสิก,
ถนนไกสอนพมวิหาน and the bridge road. Every road was checked by script to stay >= 0.6 unit off the water (the engine's
car-on-water check only knows path rivers).

Every story place except the bridge is within ~2 km of the origin; the bridge (6.3 km N) is on the same tile at true scale
(84 x 122 units): no far place is drawn closer. Phu Pha Thoep (~15 km S) is off the tile and not in the story.
