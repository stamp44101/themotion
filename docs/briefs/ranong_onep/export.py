import pickle, math
from shapely.geometry import Polygon
d=pickle.load(open('water.pkl','rb')); w=d['water']
geoms = sorted(w.geoms, key=lambda g:-g.area) if hasattr(w,'geoms') else [w]
main=geoms[0]
print('main area',round(main.area),'others',[round(g.area,2) for g in geoms[1:8]])
def clean(coords, tol):
    pts=[(round(x,1),round(z,1)) for x,z in coords]
    out=[]
    for p in pts:
        if not out or p!=out[-1]: out.append(p)
    if out[0]==out[-1]: out=out[:-1]
    changed=True
    while changed:
        changed=False
        n=len(out)
        for i in range(n):
            a,b,c=out[i-1],out[i],out[(i+1)%n]
            cr=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
            if abs(cr)<1e-6 or b==a or b==c:
                out.pop(i); changed=True; break
    return out
m=main.simplify(0.22, preserve_topology=True)
ext=clean(m.exterior.coords,0.22)
holes=[clean(Polygon(i).simplify(0.22).exterior.coords,0.22) for i in m.interiors if Polygon(i).area>0.6]
holes=[h for h in holes if len(h)>=3]
print('ext pts',len(ext),'holes',len(holes),sum(len(h) for h in holes))
fmt=lambda pts: ', '.join(f'[{x}, {z}]' for x,z in pts)
open('sea.ts','w').write('export const SEA: P[] = [\n  '+fmt(ext)+',\n];\nexport const ISLANDS: P[][] = [\n'+'\n'.join('  ['+fmt(h)+'],' for h in holes)+'\n];\n')
