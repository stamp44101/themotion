# Buriram map work [cloud], 30 Nov 2569

Every distance is measured from **ศาลหลักเมืองบุรีรัมย์**, `14.995863, 103.113571` (OSM node 14372462573), inside the old moat.
`east_m` / `north_m` in the pins are metres from it.

Files:
- `buriram_story_places.geojson`: 18 pins. Each has its distance, bearing, octant, east/north metres, and a `pin` field
  saying how it was checked (`osm` or `osm-site`).
- `buriram_osm.geojson`: OSM pulled on 30 Nov 2026 (Overpass mirror maps.mail.ru). It holds the moat pieces, ห้วยจระเข้มาก,
  the north-eastern railway, the primary roads (218, 219, 226, 288), the stadium, the circuit, Phanom Rung, Mueang Tam and
  its baray, and Nong Bua Rai.
- `buriram_town_core.jpg`: the old core on Esri imagery, on a 0.005° grid. Water is light blue, roads orange, the railway red.
- `buriram_story_places.jpg`: the wide view on a 0.05° grid, from the town (N) to Phanom Rung and Mueang Tam (S).

## 1. No ONEP outline
None was traced. The old town is the square inside the moat, about 14.991–15.001 N and 103.109–103.119 E (~1.1 × 1.0 km),
read from OSM's seven `water=moat` pieces and the imagery. The NW corner of the moat is filled in and built over.

## 2. What the map says
- **The town is a moated square.** The moat survives as ponds on the N, W, S and E sides. The pillar and Wat Klang are at its centre.
- **The railway runs WNW–ESE 0.7–0.9 km north of the moat.** The station is 1.0 km NW, outside the moat.
- **ห้วยจระเข้มาก** (OSM way 175381614) meanders W→E about 1–1.4 km south of the moat and joins a stream east of the town.
- **The ring road (288)** curves round the town's south and east; 219 leaves to the NE, 218 to the SW (Nang Rong), and
  226 (Korat–Surin) passes 6 km south, at the foot of Khao Kradong.
- **The south-south-west line.** The stadium (3.9 km, 211°), the circuit (4.9 km, 220°), Khao Kradong (6.7–7.1 km,
  194–199°) and Phanom Rung (54.5 km, 200°) all lie on almost the same bearing. Looking from the town past the stadium,
  you see Khao Kradong and then Phanom Rung beyond it.
- **At Phanom Rung**, the temple runs E–W along the crown, ~540 m with its causeway. The baray Nong Bua Rai is at the foot, 2.5 km E.
  Prasat Ban Bu (a dharmasala on the Angkor–Phimai road) is 4 km E, and Mueang Tam is 5.8 km ESE (bearing 132° from Phanom Rung).
  Mueang Tam's baray is 1.1 × 0.6 km and lies just north of it.

## 3. Pins (distance / bearing from the pillar)
1 ศาลหลักเมือง (origin) · 2 วัดกลาง 0.1 km W · 3 คูเมือง (centre) · 4 อนุสาวรีย์รัฐธรรมนูญ 0.5 km NE · 5 สถานีรถไฟ 1.0 km NW ·
6 ห้วยจระเข้มาก 1.4 km S · 7 มรภ.บุรีรัมย์ 1.6 km SW · 8 ช้างอารีนา 3.9 km SW · 9 สนามแข่งรถ 4.9 km SW ·
10 ปากปล่องเขากระโดง 6.7 km S · 11 ยอดเขากระโดง 7.1 km S · 12 ปราสาทพนมรุ้ง 54.5 km S · 13 ยอดเขาพนมรุ้ง 54.7 km S ·
14 บารายหนองบัวราย 53.4 km S · 15 ปราสาทเมืองต่ำ 57.0 km S · 16 บารายเมืองต่ำ 56.4 km S · 17 ปราสาทบ้านบุ 53.1 km S ·
18 พุทไธสง 61.5 km N (off the map)

At 100 m/unit, a tile from 2.6 km N to 7.5 km S of the pillar holds the old town, the station, the creek, the stadium, the
circuit and Khao Kradong at true scale. Phanom Rung and Mueang Tam are drawn closer, on the south edge beyond Khao Kradong
on their real bearing (one far place, storyline §7).
