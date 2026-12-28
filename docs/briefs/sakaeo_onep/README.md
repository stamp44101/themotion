# Sa Kaeo map sources

OSM Overpass pulls, taken 24 Dec 2569 from the public mirror overpass.private.coffee (overpass-api.de timed out):
- `names.json` (46): named places round the ponds and the town (วัดสระแก้ว, the district office, the city pillar, the park,
  the station, the hospital, schools).
- `rail.json` (10): the Eastern Line (ways 753531111, 853928174, 1132407600) and Sa Kaeo station (node 3435041090).
- `roads.json` (24): ถนนสุวรรณศร (33) and its frontage road, 3462 (สระแก้ว–แซร์ออ), 317 (จันทบุรี–สระแก้ว), สระแก้ว–เขาหินซ้อน,
  ถนนเทศบาล 17.
- `water.json` (33): the twin ponds (way 675369765) and คลองพระสะทึง (ways 270411199, 270411180, 270411156, 270411196).
- `park.json` (3): สวนสาธารณะสระแก้วสระขวัญ (way 675373156) and สระบัว.
- `far1.json` (5): Prasat Sdok Kok Thom (way 461264826, 13.84353 N 102.73734 E).
- `far2.json` (1): Rong Kluea market (way 650378553, 13.66767 N 102.55036 E).

Not found: the provincial hall (ศาลากลางจังหวัดสระแก้ว). The query failed repeatedly; it is likely ~5 km east of the ponds near
the city pillar (OSM node 6884909393), off the tile. **[local]:** please pin it.

No ONEP town footprint yet. The tile uses an approximate `OLD_TOWN` outline between the ponds, the station and Route 33.
**[local]:** please trace the ONEP footprint; a new outline means new camera keys.

Conversion (in `src/cities/sakaeo/places.ts`): origin = the ponds, 13.82021 N, 102.05561 E. 1080.97 units per degree of
longitude, 1106 units per degree of latitude (100 m per unit); x = east, z = south.
