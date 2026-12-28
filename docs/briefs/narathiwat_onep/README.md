# Narathiwat map sources

All from OpenStreetMap through the free Overpass mirror (maps.mail.ru), fetched 25 Dec 2569; converted to world units at
350 m/unit from the city pillar (6.4289841 N, 101.8024971 E; OSM node 14432505497), +x east, +z south (equirectangular).

- Coastline: `natural=coastline` ways in the tile, merged into one chain, polygonised with shapely, simplified 0.3 units; the
  river mouth's sand squiggles cleaned by hand; no repeated or collinear points (`places.ts` SEA).
- แม่น้ำบางนรา: ways 37272546 + 1334170870 (centreline, RDP 0.4); its arm behind หาดนราทัศน์: way 173559322.
- Roads (RDP 0.5): ทล.42, ทล.4084, ทล.4055 (ถนนระแงะมรรคา), ทล.4136.
- Pins: ศาลากลางจังหวัด node 3180925594; มัสยิดตะโละมาเนาะ node 4421842494; วัดเขากง node 2418080332; พระตำหนักทักษิณราชนิเวศน์
  node 14404982838; เขาตันหยง node 8269122046; เขาบูโล node 14432653186; เขายง node 14432653187; หาดนราทัศน์ way 532714340;
  อ่าวมะนาว way 532716177; ตันหยงมัส node 9838166580.
- Far places (pulled onto the south edge on their real bearing from the pillar): สุไหงโก-ลก 6.0275 N 101.9667 E (49 km,
  bearing 157°); the Sirindhorn peat-swamp centre at To Daeng 6.0737 N 101.9583 E (43 km, bearing 156°).

OSM does not carry: the 2458 hall (estimate beside the pillar), the old landing, the fishing village of Bang Nara (the west
bank at the mouth, from th.wiki's description), the Buddha's exact spot on the hill (the temple gate is on the road).
