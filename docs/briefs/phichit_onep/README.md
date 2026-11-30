# Phichit map work [cloud], 30 Nov 2569

Origin for every distance: **วัดท่าหลวง พระอารามหลวง**, `16.44086, 100.35194` (OSM relation 17657740), on the Nan's
south-west bank in today's town. `east_m` / `north_m` in the pins are metres from it; `unit_x` / `unit_z` are the city's
world units (120 m/unit, +z south; `src/cities/phichit/places.ts`).

Files:
- `phichit_story_places.geojson`: 17 pins, each with distance, bearing, octant, east/north metres, world units and a `pin`
  field saying how it was checked (`osm`, `estimate`).
- `phichit_osm.geojson`: OSM pulled 30 Nov 2026 (Overpass mirror maps.mail.ru): the Nan (way 40137453), the old Nan /
  แม่น้ำพิจิตร (ways 37633114, 1493613950-55, 406915802), the Yom to the west, canals, the larger water bodies, Bueng Si
  Fai (relation 17457651), the trunk/primary/secondary roads with their bridges, and the northern line (way 103020221 on).
- `phichit_story_places.jpg`: the wide view on Esri imagery, 0.01° grid (rivers cyan, canals green, roads orange, rail magenta).
- `phichit_old_city.jpg`: the old city on the old Nan, 0.005° grid. `phichit_town_core.jpg`: today's town, 0.005° grid.

## 1. No ONEP outline
Not traced: no declared boundary found for อุทยานเมืองเก่าพิจิตร (no th.wiki page either). The old city used for layout is
the forest block on the imagery east of the old Nan, about 16.4085–16.4205 N, 100.2885–100.299 E (~0.8 × 1.2 km); the
moat and earthworks are not visible under the trees and are drawn as a ring round that block, not traced.

## 2. What the map says
- **Two rivers, 6 km apart.** The old Nan (แม่น้ำพิจิตร, ~25–40 m wide today) winds down the tile's west side and wraps the
  old city's west and south; the Nan (~100–120 m) runs through today's town 6.9 km ENE. They part north of the tile
  (16.49, 100.27): the Nan's change of course is the reason the town moved.
- **Today's town is on the Nan's south-west bank**, between the river and the ทล.111 bypass; Wat Tha Luang is on the bank.
- **The railway and Phichit station are on the north-east bank**, across the river from the town (th.wiki agrees). The line
  runs N–S down to the station, then SE away from the river. A road bridge crosses the Nan on the bypass (OSM); the
  bridge's year was not found.
- **Bueng Si Fai** (~2.3 × 3.7 km of open water on OSM) lies between the old city and the town, 1.8 km SW of Wat Tha Luang
  at its north-east corner. The Chalawan statue (OSM node 13686486804) stands on the park at that corner (สวนสมเด็จพระศรี
  นครินทร์); OSM's lake polygon runs over the park, so the drawn shore is pulled back ~150 m there.
- **The provincial hall** is 2.5 km SSE of Wat Tha Luang, west of the Nan.
- Flat paddy plain, ponds, orchards along the old Nan; no hills.
- Not used: ถ้ำชาละวัน has two sites (OSM: in the old-city park; th.wiki: in the old Nan near Wang Kradi Thong, north of the
  tile). Wat Pho Prathap Chang is 16 km S, off the tile (not drawn).

## 3. Pins (distance / bearing from Wat Tha Luang)
**Today's town**: Wat Tha Luang (origin); Phichit station 0.96 km NW (323°); the town park 0.61 km NW; the Nan in front of
the temple 0.11 km E; the provincial hall 2.54 km SSE (155°); the bypass bridge 1.62 km SE (estimate).
**Bueng Si Fai**: the Chalawan statue 1.78 km SW (212°); the park 1.87 km SW; the crocodile pond 2.15 km SW; the lake's
centre 3.98 km SW; the lotus park 4.55 km SW.
**The old city**: the old-city park 6.97 km WSW (243°); its city pillar shrine 7.11 km; Wat Mahathat 6.86 km; ถ้ำชาละวัน
(OSM) 6.90 km; the old Nan in front of it 7.55 km.
**Off the tile**: Wat Pho Prathap Chang 15.8 km S (194°).

At 120 m/unit an 87 × 87-unit tile (x −67…20, z −31…56) holds all of it at true scale and true place: the old city on the
old Nan in the south-west, Bueng Si Fai in the middle, the town, the station and the hall in the east. No far places.
