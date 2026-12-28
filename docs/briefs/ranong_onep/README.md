# Ranong map sources (OSM, free Overpass mirror)

- Queried from `https://maps.mail.ru/osm/tools/overpass/api/interpreter` (free), bbox 9.75–10.06 N, 98.40–98.72 E.
- Projection: origin the city pillar (OSM way 1424557213, 9.96216 N 98.64051 E), 350 m/unit,
  `x = (lon − 98.64051)·cos(9.96216°)·111.32/0.35`, `z = −(lat − 9.96216)·110.57/0.35` (x east, z south).
- `build.py`: polygonizes `natural=coastline` with the tile box (shapely) and classifies sea or land by the side of the nearest
  coastline segment (cross > 0 is sea in x-east/z-south), then unions the river areas (`natural=water water=river`, the Kra
  Buri relation 228111 and creek relations 2084550, 7255351, 12475162). `export.py` writes the SEA polygon and its 23 island
  holes into `src/cities/ranong/places.ts` (no collinear or repeated points).
- `ranong_osm_map.png` (whole tile) and `ranong_osm_town.png` (the town) are the drawn checks.
- Peaks: `node[natural=peak]` in the same bbox (เขานมสาว 1,007 m, Khao Nom Sao 898 m, Khao Hin Chang 364 m have `ele`; the rest
  are estimated).
- Pins and their OSM ids are in `src/cities/ranong/geo.ts`.
