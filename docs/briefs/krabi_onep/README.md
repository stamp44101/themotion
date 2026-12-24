# Krabi map notes (cloud, 24 Dec 2569)

Sources: OSM through the free Overpass mirror `maps.mail.ru/osm/tools/overpass/api/interpreter` (overpass-api.de was
unreachable from the cloud), and Esri World Imagery exports (free `World_Imagery/MapServer/export`, bbox
98.86356,7.99722,98.97245,8.10572).

## Frame
- **Origin:** the city pillar shrine (ศาลหลักเมืองกระบี่, OSM node 4666783992, 8.05961, 98.91801).
- **Units:** 150 m/unit, +x east, +z south.
- **Conversion:** x = (lon − 98.91801) · 110220 / 150, z = −(lat − 8.05961) · 110600 / 150.

## Pins (places.ts / geo.ts)
| Place | lat, lon | source | drawn at |
|---|---|---|---|
| Provincial hall | 8.05905, 98.91727 | OSM way 278488831 | [-0.6, 0.5] |
| Black crab | 8.06725, 98.91712 | OSM node 3371474387 | [-0.6, -5.6] |
| เขาขนาบน้ำ cave | 8.07833, 98.92109 | OSM node 4467179689 | east hill [3.4, -13.3] |
| บ้านตลาดเก่า market | 8.0997, 98.9093 | OSM way 1109965287 | [-6.4, -29.6] |
| River by Chao Fa pier | 8.06097, 98.9206 | imagery | [1.9, -1.0] (water point) |
| ไร่เลย์ | 8.0107, 98.8397 | OSM node 2421053017 | far, west edge [-37.4, 23.4] |
| เกาะพีพีดอน | 7.7524, 98.7739 | OSM 6099581 | far, SW corner [-37.2, 33.5] |
| เขาพนมเบญจา summit | 8.2792, 98.9342 | gunungbagging.com | far, north edge [2.4, -31.5], h 9.3 |

## Water
- **The sea and estuary:** traced by hand on the imagery. OSM's coastline polygon put เกาะกลาง's mangroves in the sea.
- **Rivers:** three centrelines.
  - The Krabi river: its first point is in the estuary.
  - The east tidal channel round เกาะกลาง.
  - คลองจิหลาด, west of the town.
- **Bridges:** none needed.
  - No drawn road crosses water.
  - ถนนอุตรกิจ runs down the west bank.
  - ทล.4 and the old north road run west, on land.
- **Checked:** the town outline and the road were checked against the sea polygon with a 0.3–0.5 unit margin.
