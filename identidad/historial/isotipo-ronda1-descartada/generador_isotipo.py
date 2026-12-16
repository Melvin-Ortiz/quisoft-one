import json, math
from shapely.geometry import shape, Polygon, Point, MultiPolygon, LineString, box
from shapely.ops import unary_union
from shapely import affinity

BLUE='#0A2A6B'; NIGHT='#0B1220'; WHITE='#FFFFFF'; GRAY='#F4F5F7'; RED='#CE1126'

# ---------- mapa RD ----------
g=shape(json.load(open('dom.json')))
main=max(g.geoms,key=lambda p:p.area)
k=math.cos(math.radians(18.75))
pts=[(x*k,-y) for x,y in main.exterior.coords]
m=Polygon(pts)
def fit(poly,cx,cy,w):
    minx,miny,maxx,maxy=poly.bounds
    s=w/(maxx-minx)
    p=affinity.translate(poly,-(minx+maxx)/2,-(miny+maxy)/2)
    p=affinity.scale(p,s,s,origin=(0,0))
    return affinity.translate(p,cx,cy)
def mapa(cx,cy,w,tol,smooth):
    p=fit(m,cx,cy,w)
    p=p.simplify(tol,preserve_topology=True)
    if smooth:
        p=p.buffer(smooth,join_style=1).buffer(-2*smooth,join_style=1).buffer(smooth,join_style=1)
    if isinstance(p,MultiPolygon): p=max(p.geoms,key=lambda q:q.area)
    return p

# ---------- cinta (cola) ----------
def bez(P0,P1,P2,t):
    return ((1-t)**2*P0[0]+2*(1-t)*t*P1[0]+t*t*P2[0],(1-t)**2*P0[1]+2*(1-t)*t*P1[1]+t*t*P2[1])
def ribbon(P0,P1,P2,W,bands,n=160):
    # bands: list of (f0,f1) fracciones del ancho, 0=borde superior
    cen=[bez(P0,P1,P2,i/n) for i in range(n+1)]
    nor=[]
    for i in range(n+1):
        a=cen[max(i-1,0)]; b=cen[min(i+1,n)]
        dx,dy=b[0]-a[0],b[1]-a[1]; L=math.hypot(dx,dy)
        nor.append((dy/L,-dx/L))  # apunta "arriba/derecha"
    def w(t):
        # entra fina desde dentro de la contraforma y sale con corte firme
        if t<0.55: return W*math.sin(math.pi*t/1.1)**0.7
        return W*(1-0.45*((t-0.55)/0.45)**1.5)
    out=[]
    for f0,f1 in bands:
        top=[];bot=[]
        for i,(c,nv) in enumerate(zip(cen,nor)):
            t=i/n; ww=w(t)
            o0=ww*(0.5-f0); o1=ww*(0.5-f1)
            top.append((c[0]+nv[0]*o0,c[1]+nv[1]*o0))
            bot.append((c[0]+nv[0]*o1,c[1]+nv[1]*o1))
        out.append(Polygon(top+bot[::-1]).buffer(0))
    return out

def path(geom,nd=1):
    if geom.is_empty: return ''
    geoms=getattr(geom,'geoms',[geom])
    d=[]
    for p in geoms:
        if p.is_empty or p.geom_type!='Polygon': continue
        for ring in [p.exterior]+list(p.interiors):
            c=list(ring.coords)[:-1]
            d.append('M'+' L'.join(f'{x:.{nd}f} {y:.{nd}f}' for x,y in c)+'Z')
    return ' '.join(d)

def svg(layers,bg=None,vb=(0,0,1000,1000)):
    s=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb[0]} {vb[1]} {vb[2]} {vb[3]}">'
    if bg: s+=f'<rect x="{vb[0]}" y="{vb[1]}" width="{vb[2]}" height="{vb[3]}" fill="{bg}"/>'
    for geom,col in layers:
        if geom.is_empty: continue
        s+=f'<path fill="{col}" fill-rule="evenodd" d="{path(geom)}"/>'
    return s+'</svg>'

GAP=16
# ======= OPCION A: anillo + isla dentro + cinta que cruza =======
def opcion_a(micro=False):
    C=(500,470); R=380; r=278 if not micro else 236
    ring=Point(C).buffer(R,256).difference(Point(C).buffer(r,256))
    isla=mapa(C[0]-2,C[1]-34,420 if not micro else 380,4 if not micro else 24,6 if not micro else 18)
    W=112 if not micro else 160
    bands=[(0,0.60),(0.60,0.73),(0.73,1.0)] if not micro else [(0,0.62),(0.62,0.76),(0.76,1.0)]
    b,wh,rd=ribbon((330,640),(640,620),(905,905),W,bands)
    rib=unary_union([b,wh,rd])
    ring=ring.difference(rib.buffer(GAP))
    isla=isla.difference(rib.buffer(GAP))
    return dict(blue=unary_union([ring,isla,b]),white=wh,red=rd,ring=ring,isla=isla,rib=rib)

# ======= OPCION B: anillo geométrico + cola recta (más sobria) =======
def opcion_b(micro=False):
    C=(490,470); R=380; r=278 if not micro else 236
    ring=Point(C).buffer(R,256).difference(Point(C).buffer(r,256))
    isla=mapa(C[0]-2,C[1]-26,430 if not micro else 380,4 if not micro else 24,6 if not micro else 18)
    T=(R-r)*0.92
    pos=50; ang=36
    rc=(R+r)/2
    ex,ey=C[0]+rc*math.cos(math.radians(pos)),C[1]+rc*math.sin(math.radians(pos))
    L0,L1=-130,170
    def seg(a0,a1):
        p=Polygon([(a0,-T/2),(a1,-T/2),(a1,T/2),(a0,T/2)])
        p=affinity.rotate(p,ang,origin=(0,0))
        return affinity.translate(p,ex,ey)
    long=seg(L0,L1+200)
    # cortes verticales (no perpendiculares): la punta queda en bisel, más "filo" y menos "barra"
    xe=ex+L1*math.cos(math.radians(ang))
    def vclip(x0,x1): return long.intersection(box(x0,0,x1,1000))
    bar=vclip(0,xe)
    q=1.0 if not micro else 1.5
    s_blue=vclip(0,xe-52*q); s_white=vclip(xe-52*q,xe-38*q); s_red=vclip(xe-38*q,xe)
    ring=ring.difference(bar.buffer(GAP,join_style=2))
    isla=isla.difference(bar.buffer(GAP,join_style=2))
    blue=unary_union([ring,isla,s_blue])
    return dict(blue=blue,white=s_white,red=s_red,isla=isla)

import cairosvg
def render(svgtxt,fn,px):
    cairosvg.svg2png(bytestring=svgtxt.encode(),write_to=fn,output_width=px,output_height=px)

def variants(name,o,dark_white=True):
    out={}
    # claro: azul + rojo, blanco = blanco (sobre claro funciona como separación)
    out['claro']=svg([(o['blue'],BLUE),(o['white'],WHITE),(o['red'],RED)])
    out['claro_fondo']=svg([(o['blue'],BLUE),(o['white'],WHITE),(o['red'],RED)],bg=WHITE)
    # oscuro: el azul bandera no contrasta con azul noche -> blanco + rojo
    out['oscuro_fondo']=svg([(o['blue'],WHITE),(o['red'],RED)],bg=NIGHT)
    out['oscuro']=svg([(o['blue'],WHITE),(o['red'],RED)])
    # una tinta
    out['1tinta']=svg([(unary_union([o['blue'],o['red']]),NIGHT)])
    out['1tinta_fondo']=svg([(unary_union([o['blue'],o['red']]),NIGHT)],bg=WHITE)
    out['1tinta_neg_fondo']=svg([(unary_union([o['blue'],o['red']]),WHITE)],bg=NIGHT)
    return out

import os
os.makedirs('out',exist_ok=True)
res={}
for nm,fn in [('A',opcion_a),('B',opcion_b)]:
    for micro in (False,True):
        o=fn(micro)
        tot=unary_union([o['blue'],o['white'],o['red']]).area
        colored=unary_union([o['blue'],o['red']]).area
        print(nm,'micro' if micro else 'full','rojo % de la pieza:',round(100*o['red'].area/tot,2),'rojo/azul:',round(o['red'].area/o['blue'].area,3))
        v=variants(nm,o)
        tag=nm+('_micro' if micro else '')
        for k_,s in v.items():
            open(f'out/isotipo_{tag}_{k_}.svg','w').write(s)
        res[tag]=v
json.dump({k:v for k,v in res.items()},open('out/_all.json','w'))
