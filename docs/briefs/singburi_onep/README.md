# Sing Buri map pull (OSM, 24 Dec 2569)

No ONEP layer for Sing Buri yet: **[local] should trace the town's footprint from ONEP** and pin the places marked
"approximate" below. Until then the map is from OpenStreetMap through the Overpass mirror at maps.mail.ru (the main
overpass-api.de and the kumi / private.coffee mirrors failed from the cloud container).

- `q1.txt`: rivers, trunk and primary roads, named places (บางระจัน, โพธิ์เก้าต้น, พระนอนจักรสีห์, พิกุลทอง, แม่น้ำน้อย, the city
  pillar, the provincial hall, แม่ลา, the kilns, the monument) in 14.70–15.15 N, 100.15–100.55 E.
- `q2.txt`: waterways round บ้านแม่ลา.
- The JSON answers (~0.9 MB) are not committed; rerun the queries to get them.

Conversion (places.ts): origin ศาลหลักเมืองสิงห์บุรี 14.8965857 N, 100.3955373 E; x = (lon − 100.3955373) × 537.9,
z = (14.8965857 − lat) × 553 (200 m per unit). Rivers chained from their OSM ways, simplified (RDP) and clipped to the tile.

| place | source | note |
|---|---|---|
| Chao Phraya, Noi, Lopburi | OSM waterway=river ways | centrelines, simplified |
| ลำแม่ลา | OSM unnamed waterway pieces and a canal near บ้านแม่ลา | **approximate**; its meeting with the Chao Phraya is drawn, not traced |
| city pillar, provincial halls, วัดพระนอนจักรสีห์, วัดโพธิ์เก้าต้น, วัดพิกุลทอง, the kilns museum, บ้านแม่ลา | OSM named nodes/ways (ids in `src/cities/singburi/geo.ts`) | pinned |
| the monument | OSM อุทยานค่ายบางระจัน | drawn 0.4 km N of the park's centre (it would overlap the camp ring) |
| Routes 309, 311, 32, 3030 | OSM highway=trunk/primary | simplified |
| Route 3032 | district map, not traced | **approximate** |
