# Si Sa Ket map work [cloud], 13 Dec 2569

Origin for every distance: **ศาลหลักเมือง จังหวัดศรีสะเกษ**, `15.11904, 104.32323` (OSM node 5428300948), beside the
provincial hall. `east_m` / `north_m` in the pins are metres from it.

Files:
- `sisaket_story_places.geojson`: 15 pins, each with distance, bearing, octant, east/north metres and a `pin` field saying
  how it was checked (`osm`, `estimate`).
- `sisaket_osm.geojson`: OSM pulled 13 Dec 2026 (Overpass mirror maps.mail.ru): ห้วยสำราญ and the named streams, the Mun,
  the Northeastern railway, the trunk and primary roads round the town.
- `sisaket_town_core.jpg`: the town on Esri imagery; streams light blue, rail red, roads orange, pins yellow.
- `sisaket_story_places.jpg`: the wide view from the Mun (N) to Khun Han (S), with ปราสาทสระกำแพงใหญ่ (W) and วัดล้านขวด (S).

## 1. No ONEP outline
No declared old-town boundary was found. The old core used for layout is the block between the hall and the station on
the east bank of ห้วยสำราญ's loop (about 15.112-15.126 N, 104.316-104.334 E, ~1.9 × 1.5 km), read from imagery. Not a
legal boundary.

## 2. What the map says
- **The town is wrapped by ห้วยสำราญ**: the stream comes up from the south-west (from the Khukhan uplands), meanders past
  the west edge of the town ~0.5 km from the pillar, runs north, then east ~1.6 km north of the pillar, and on north-east
  to the Mun. The hall of 2328 stands on its old bank (today's provincial hall, 0.2 km NW of the pillar).
- **The railway** runs W-E ~250 m south of the pillar; the station is 0.5 km SE of it. Within the tile the line turns
  by ~8 degrees (z -4 at the west edge, +13 at the east): drawn straight at z 2.6.
- **อ่างเก็บน้ำห้วยน้ำคำ** (a reservoir with an island park) lies 2-3 km S; **สวนสมเด็จพระศรีนครินทร์** 2.5 km SW, just
  south of the stream's loop; the bypass (ทล.294) rings the town at 3-4 km.
- **The Mun** is 8-11 km N/NE: off the tile (not drawn).
- **Far places** (both drawn at the tile edge on their real bearing): ปราสาทสระกำแพงใหญ่ 21 km W (bearing 265),
  where the town was first raised in 2325; วัดล้านขวด 56 km S (bearing 169) in Khun Han.
- The land is paddy with tree lines and ponds, flat; low uplands rise to the south toward the Dangrek.

## 3. Pins (distance / bearing from the pillar)
1 ศาลหลักเมือง (origin) · 2 ศาลากลาง 0.2 km NW · 3 สถานี 0.5 km SE · 4 วัดมหาพุทธาราม 0.6 km E · 5 วัดเจียงอี 1.6 km SE ·
6 วัดศรีมิ่งเมือง 1.8 km NE (estimate as the old stables) · 7 สวนสมเด็จฯ 2.5 km SW · 8 ห้วยสำราญ W 2.3 km W ·
9 ตลาดหอมกระเทียม 1.7 km NE · 10 ม.ราชภัฏ 3.9 km E · 11 ปราสาทสระกำแพงน้อย 8.8 km WNW (not used) ·
12 ปราสาทสระกำแพงใหญ่ 21.1 km W · 13 วัดล้านขวด 56.3 km S · 14 the Mun 11.4 km NE · 15 เมืองขุขันธ์เดิม 46.7 km SSW (not used)

At 100 m/unit a tile x -60..60, z -46..66 holds the town in its stream loop, the reservoir, the park, the bypass and the
railway; ปราสาทสระกำแพงใหญ่ is drawn at the west edge (x -52) and วัดล้านขวด at the south edge (z 59), on their bearings.
