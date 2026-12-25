# Bangkok map sources

- `bkk_lines.json`: an OSM Overpass pull of the Chao Phraya (riverbank and centreline ways), คลองคูเมืองเดิม, คลองรอบกรุง,
  คลองบางกอกน้อย, คลองบางกอกใหญ่ and the railway north of Hua Lamphong. It came from a public Overpass mirror
  (maps.mail.ru).
- `bkk_roads.json`: the named roads (เจริญกรุง, เยาวราช, บำรุงเมือง, ราชดำเนินใน/กลาง/นอก, พระราม 1/4, สีลม, สาทร,
  เพชรบุรี, พญาไท, ราชดำริ, กรุงเกษม, สุขุมวิท/เพลินจิต, ปิ่นเกล้า, ตากสิน, อรุณอมรินทร์) and the BTS Sukhumvit and Silom lines.
- `bkk_points.json`: the landmark nodes and ways (ศาลหลักเมือง, พระบรมมหาราชวัง, วัดพระแก้ว, วัดโพธิ์, วัดอรุณ, ป้อมพระสุเมรุ,
  ป้อมมหากาฬ, ภูเขาทอง, อนุสาวรีย์ประชาธิปไตย, พระที่นั่งอนันตสมาคม, หัวลำโพง, สะพานพุทธ, สยาม, MahaNakhon, Iconsiam, Baiyoke II,
  สวนลุมพินี, สุวรรณภูมิ). Ids are in `src/cities/bangkok/geo.ts`.
- **No ONEP or BMA footprint yet.** The engine's `city` is Rattanakosin island (between the river and คลองรอบกรุง), traced from
  the OSM banks. **[local]:** please trace the BMA boundary if a later pass shows the whole province. A new outline means new
  camera keys.
- **Conversion** (in `src/cities/bangkok/places.ts`):
  - origin at the city pillar, 13.75256 N, 100.49403 E;
  - 110.6 km per degree of latitude, 108.13 km per degree of longitude;
  - 100 m per unit, with x = east and z = south.
- The road and river polylines were hand-picked from the chained ways. Dual carriageways loop back on themselves, so one
  carriageway was kept, then thinned to ≤ 30 points per line.
