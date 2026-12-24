import json, math
from shapely.geometry import LineString, Polygon, box, Point, MultiPolygon
from shapely.ops import linemerge, unary_union, polygonize
LAT0, LON0 = 9.96216, 98.64051
U = 0.35
KX = math.cos(math.radians(LAT0))*111.32/U
KZ = 110.57/U
def P(lat, lon): return ((lon-LON0)*KX, -(lat-LAT0)*KZ)
TILE = dict(x0=-80, x1=24, z0=-28, z1=76)
bx = box(TILE['x0'], TILE['z0'], TILE['x1'], TILE['z1'])
els = []
for f in ('r1.json','r2.json','r3.json'):
    els += json.load(open(f))['elements']
seen=set(); coast=[]
for e in els:
    t=e.get('tags',{})
    if e['type']=='way' and t.get('natural')=='coastline' and e['id'] not in seen:
        seen.add(e['id']); coast.append(LineString([P(g['lat'],g['lon']) for g in e['geometry']]))
merged = linemerge(coast)
lines = list(merged.geoms) if hasattr(merged,'geoms') else [merged]
print('coast chains', len(lines), [ (round(l.length,1), l.is_ring) for l in lines][:20])
# faces from coastline + big box edge
big = box(TILE['x0']-6, TILE['z0']-6, TILE['x1']+6, TILE['z1']+6)
faces = list(polygonize(unary_union(lines + [big.exterior])))
segs=[]
for l in lines:
    c=list(l.coords)
    for a,b in zip(c,c[1:]): segs.append((a,b))
def is_sea(poly):
    p = poly.representative_point()
    best=None
    for a,b in segs:
        dx,dz=b[0]-a[0],b[1]-a[1]; L2=dx*dx+dz*dz
        if L2==0: continue
        u=max(0,min(1,((p.x-a[0])*dx+(p.y-a[1])*dz)/L2))
        qx,qz=a[0]+u*dx,a[1]+u*dz; d=math.hypot(p.x-qx,p.y-qz)
        if best is None or d<best[0]: best=(d,a,b,qx,qz)
    d,a,b,qx,qz=best
    cross=(b[0]-a[0])*(p.y-a[1])-(b[1]-a[1])*(p.x-a[0])
    # OSM: land on the left of the way direction. In x-east,z-south (y flipped) left/right swap.
    return cross > 0
sea = unary_union([f for f in faces if is_sea(f)])
# river areas
def relpoly(e):
    outers=[];inners=[]
    for m in e.get('members',[]):
        if m['type']!='way' or 'geometry' not in m: continue
        ls=LineString([P(g['lat'],g['lon']) for g in m['geometry'] if g])
        (outers if m['role']!='inner' else inners).append(ls)
    po=list(polygonize(unary_union(outers))); pi=list(polygonize(unary_union(inners))) if inners else []
    return unary_union(po).difference(unary_union(pi)) if pi else unary_union(po)
riv=[]
for e in els:
    t=e.get('tags',{})
    if t.get('natural')=='water' and t.get('water')=='river':
        if e['type']=='relation': riv.append(relpoly(e))
        elif e['type']=='way': riv.append(Polygon([P(g['lat'],g['lon']) for g in e['geometry']]))
water = unary_union([sea]+[r.buffer(0) for r in riv]).intersection(bx)
print('water area', round(water.area), 'tile', bx.area)
import pickle; pickle.dump(dict(water=water, sea=sea.intersection(bx), lines=lines), open('water.pkl','wb'))
