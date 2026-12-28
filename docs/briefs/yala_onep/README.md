# Yala: map sources (cloud's Overpass pull, 25 Dec 2569)

No ONEP footprint was pulled for Yala: this session had no [local] machine. Everything below is from OpenStreetMap through the
free Overpass mirrors (overpass.private.coffee, overpass.kumi.systems, maps.mail.ru); overpass-api.de did not answer. The
conversion to world units is in `src/cities/yala/places.ts`: origin ศาลหลักเมืองยะลา (6.54117 N, 101.28040 E, OSM node
2814747825), 100 m/unit, x east = (lon - 101.28040) * 111.32 * cos(lat) km, z south = -(lat - 6.54117) * 110.6 km.

| file | what | used for |
|---|---|---|
| `river.json` | the Pattani river (ways 37273091, 482772754 and neighbours) | `RIVER` centreline, simplified to ~50 m |
| `rail.json` | ทางรถไฟสายใต้ ways round the town and the station node 3107851976 (ยะลา, 6.56054 N 101.29310 E) | `RAIL`, `STATION_STOP`, the bridge where the line crosses the Pattani |
| `named.json` | the pillar shrine, ศาลากลาง, สวนขวัญเมือง, มัสยิดกลาง (node 14245553136), วัดคูหาภิมุข and ถ้ำคูหาภิมุข, เขื่อนบางลาง | `PILLAR`, `HALL`, `KWAN_PARK`, `MOSQUE`, `CAVE` bearing |
| `roads.json`, `roads2.json` | trunk to tertiary roads round the centre | the ring-and-radial plan (`RINGS`, `RADIALS`), stylised to even rings |

Far places (drawn at the tile's edges on their real bearings, `geo.ts`): วัดคูหาภิมุข 6.5 km W (bearing 257) and Betong /
Aiyoeweng ~88 km SSW (bearing 195 from the pillar, 191 from the cave; drawn at 219 / 168, both within the 30 degree limit).
Not in OSM as a pin we used: the tin workings (placed in the eastern hills toward Raman, no named site) and the first town
(drawn on the north bank west of the centre).
