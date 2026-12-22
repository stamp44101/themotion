# Lamphun map work [cloud], 22 Dec 2569

Origin for every distance: **วัดพระธาตุหริภุญชัย**, `18.57737, 99.00782` (OSM way 361393589), at the middle of the old city on
the Kuang's west bank. World units are 100 m/unit, +x east, +z south (`src/cities/lamphun/places.ts`).

Files:
- `lamphun_osm_wide.jpg`: the whole tile from OSM (Overpass mirror maps.mail.ru, 22 Dec): the Kuang (way 104276387), the Ping
  (way 40142967, off the tile to the west), the rail line, trunk/primary/secondary roads, the industrial landuse, the pins.
- `lamphun_old_city.jpg`: the old city close: the moat fragments, the inner ring road, the temples.

## 1. No ONEP outline
The conch-shaped wall line is traced from OSM's moat fragments (north, west, south), the inner ring road and the old-city plot;
the Kuang is the east side.

## 2. Pins (east, north in metres from the origin; model x, z)
| place | source | real (x, z) | model (x, z) | note |
|---|---|---|---|---|
| Wat Phra That Hariphunchai | OSM way 361393589 | 0, 0 | 0, 0 | origin |
| Wat Chang Rong | OSM node 1628628259 | 0.8, -2.5 | 0.8, -2.5 | |
| Wat Mahawan | OSM node 1628628258 | -4.94, -1.53 | -4.9, -2.25 | 0.7 S, off ถนนจามเทวี |
| Ku Kut (Wat Chamathewi) | OSM way 205183275 | -12.42, -4.75 | -12.4, -3.5 | 1.25 S, off ถนนจามเทวี (legend-scale chedi) |
| Chamadevi monument | OSM node 3418499668 | -3.79, 2.92 | -2.75, 2.75 | inside the SW wall (it stands on the wall line) |
| Lamphun station | OSM | 14.0, -18.2 | 12.9, -18.2 | beside the track |
| Kuang rail bridge | OSM rail × Kuang | 14.72, -8.52 | 14.75, -8.6 | |
| Northern Region Industrial Estate | OSM landuse=industrial | 46.2, -14.8 | 46.3, -14.9 | box 40.6-52 × -23.4 to -6.4 |
| The Kuang off the east wall | OSM way 104276387 | 2.06, 0.2 | 2.06, 0.2 | water point |

## 3. What the map says
- The old city is a conch about 0.6 × 1.0 km; the moat runs north, west and south; the Kuang is the east moat with Tha Nang
  gate on it. Ku Kut is 1.3 km WNW, Wat Mahawan just outside the west moat.
- The line comes in from the south-east, crosses the Kuang just south of the station (2.2 km NNE) and runs on north to Chiang Mai.
- Superhighway 11 runs north-south 3.6-4 km east; the estate lies east of it, 4.8 km ENE.
- Flat plain; the hills are off the tile. Everything is on one 9.2 × 8.2 km tile at true scale: no far places.
