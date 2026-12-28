# Nonthaburi map pull (cloud, 24 Dec 2569)

Overpass (OSM) only: no ONEP layer has been pulled for Nonthaburi yet. [local]: please trace the province footprint from
ONEP and check the pins in `src/cities/nonthaburi/geo.ts`.

- `nonthaburi_osm_water.json`: waterways and river areas in bbox 13.79–13.95 N, 100.40–100.58 E (the Chao Phraya, คลองอ้อมนนท์,
  คลองบางกรวย, แม่น้ำลัดเกร็ด). `places.ts` CHAO / OM / LAT_KRET are these ways chained north to south and simplified to ~60 m.
- `nonthaburi_osm_roads.json`: motorway / trunk / primary roads and railways (incl. the Purple Line, railway=subway) in the
  same bbox. The roads in `places.ts` are one carriageway of each, simplified to ~100 m.
- `nonthaburi_osm_places.json`: the hits of the name queries (ศาลากลาง, หลักเมือง, ปากเกร็ด, สะพานพระนั่งเกล้า, สะพานพระราม,
  เฉลิมพระเกียรติ, ศูนย์ราชการ, เขมา, ตลาดขวัญ, ...), one record per element with its centre.

Projection: origin the old provincial hall (13.841685 N, 100.492295 E, OSM way 377171256), 200 m per unit, x = east,
z = south; 110.6 km per degree of latitude, 108.08 km per degree of longitude at 13.85 N.

Not in OSM, drawn from the sources: บ้านตลาดขวัญ as the 2092 village (east bank at บางกระสอ), Narai's wall and ป้อมทับทิม
(round วัดเฉลิมพระเกียรติ), the Mon kilns (inside Ko Kret west of Wat Poramai).
