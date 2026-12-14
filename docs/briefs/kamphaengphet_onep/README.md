# Kamphaeng Phet map work [cloud], 13 Dec 2569

Origin for every distance: **วัดพระแก้ว**, `16.48839, 99.51775` (OSM node 12784783296), at the middle of the walled city on the
Ping's north-east bank. `east_m` / `north_m` are metres from it; `unit_x` / `unit_z` are world units (100 m/unit, +z south;
`src/cities/kamphaengphet/places.ts`).

Files:
- `kamphaengphet_story_places.geojson`: 15 pins with distance, bearing, octant, east/north metres, world units and `pin` (how it was checked).
- `kamphaengphet_osm.geojson`: OSM pulled 13 Dec 2026 (Overpass mirror maps.mail.ru): the Ping (way 40138034), Khlong Suan Mak,
  the moat (relation 3396694), trunk/primary/secondary roads with bridges, the archaeological sites.
- `kamphaengphet_story_places.jpg`: wide view on Esri imagery, 0.005° grid (water cyan, roads orange, moat magenta, sites yellow, pins red).
- `kamphaengphet_old_city.jpg`: the walls and the aranyik, same key.

## 1. No ONEP outline
The walled city is traced from OSM's moat (north and east sides) and the imagery (the south-west side along the Ping); the
aranyik forest block is traced from the imagery.

## 2. What the map says
- **The walls are a long wedge on the Ping's north-east bank**, ~2.4 km along the river, 0.4-0.8 km wide; the moat runs on the
  north and east; the river is 250-350 m off the south-west wall.
- **The aranyik (forest temples)** fill the wooded rise 1-2.5 km north of the walls: Wat Chang Rop 1.8 km NW (332°), Wat Phra
  Si Iriyabot 1.5 km N, Wat Phra Non 1.2 km N, Wat Awat Yai 2.2 km N.
- **Nakhon Chum is across the Ping**, Wat Phra Borommathat 1.3 km SW (217°), Khlong Suan Mak entering the Ping beside it;
  Fort Thung Setthi 2.3 km SW.
- **Today's town is on the east bank south-east of the walls**, 1-3 km SE; the 101 bridge crosses the Ping 1.2 km S.
- Flat plain; the aranyik is a low laterite rise (not drawn as a hill). The Ping here is braided with sand islands.
- Everything is on one 6.2 × 7.6 km tile at true scale: no far places.
