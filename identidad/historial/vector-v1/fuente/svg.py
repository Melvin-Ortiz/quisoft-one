import sys, json, numpy as np, re
geo=json.load(open(sys.argv[1])); outdir=sys.argv[2]
C=500.0; R_OUT=400.0; R_IN=268.0
MAPSCALE=0.84; MAP_CY=470
# --- mapa reescalado ---
nums=lambda d: [float(v) for v in re.findall(r'-?\d+\.?\d*',d)]
def xform_path(d,f):
    out=[];toks=re.findall(r'[MCZ]|-?\d+\.?\d*,-?\d+\.?\d*',d)
    for t in toks:
        if t in 'MCZ': out.append(t)
        else:
            x,y=map(float,t.split(',')); x,y=f(x,y); out.append(f"{x:.1f},{y:.1f}")
    return ' '.join(out).replace(' C','C').replace('M ','M')
v=np.array(nums(geo['map'])).reshape(-1,2); mcx=(v[:,0].min()+v[:,0].max())/2; mcy=(v[:,1].min()+v[:,1].max())/2
MAP=xform_path(geo['map'],lambda x,y:(C+(x-mcx)*MAPSCALE, MAP_CY+(y-mcy)*MAPSCALE))
# --- lazo: línea central en cúbicas ---
W=100.0; GAP=7
rc=R_IN-GAP-W/2
th=np.radians(np.linspace(166,116,70))
arc=np.c_[C+rc*np.cos(th),C+rc*np.sin(th)]
E=arc[-1]; tE=np.array([np.sin(th[-1]),-np.cos(th[-1])])
SEGS=[(tuple(E),tuple(E+tE*70),(510,705),(605,698)),
      ((600,700),(700,688),(735,775),(795,848)),
      ((795,848),(835,895),(885,905),(940,888))]
def bez(p,t):
    p=np.array(p,float); return ((1-t)**3)[:,None]*p[0]+(3*(1-t)**2*t)[:,None]*p[1]+(3*(1-t)*t*t)[:,None]*p[2]+(t**3)[:,None]*p[3]
t=np.linspace(0,1,80)
cl=np.vstack([arc[:-1]]+[bez(sg,t)[:-1] for sg in SEGS]+[np.array([SEGS[-1][3]],float)])
from scipy.ndimage import gaussian_filter1d
cl=np.c_[gaussian_filter1d(cl[:,0],3,mode='nearest'),gaussian_filter1d(cl[:,1],3,mode='nearest')]
tan=np.gradient(cl,axis=0); tan/=np.linalg.norm(tan,axis=1)[:,None]
nrm=np.c_[tan[:,1],-tan[:,0]]
na=len(arc)-1; u=np.clip(np.arange(len(cl))/na,0,1); taper=u*u*(3-2*u)
# en el arco, el lado de afuera (hacia el anillo) queda fijo: el lazo "sale" del borde interior
wv=W*np.maximum(taper,0.02)
FR=[('azul',0.42),('blanco',0.33),('rojo',0.25)]
def band(o1,o2):
    k=wv/W
    # borde inferior (rojo, pegado al anillo) fijo en el arco
    edge=cl+nrm*(-W/2)
    a=edge+nrm*((o1+W/2)*k)[:,None]; b=edge+nrm*((o2+W/2)*k)[:,None]
    P=np.vstack([a,b[::-1]])
    return "M"+" L".join(f"{x:.1f},{y:.1f}" for x,y in P)+"Z"
top=W/2; stripes=[]
for name,f in FR:
    stripes.append((name,band(top,top-W*f))); top-=W*f
outline=band(W/2,-W/2)
RING=f"M{C-R_OUT},{C}a{R_OUT},{R_OUT} 0 1,0 {2*R_OUT},0a{R_OUT},{R_OUT} 0 1,0 {-2*R_OUT},0Z M{C-R_IN},{C}a{R_IN},{R_IN} 0 1,1 {2*R_IN},0a{R_IN},{R_IN} 0 1,1 {-2*R_IN},0Z"
def svg(bg,ring,mapc,cols,ink=None,size=1000):
    bgrect=f'<rect width="1000" height="1000" fill="{bg}"/>' if bg else ''
    s=[f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" width="{size}" height="{size}">',bgrect,
       '<defs><clipPath id="nace"><rect x="0" y="560" width="330" height="440"/></clipPath></defs>',
       f'<path d="{RING}" fill="{ring}" fill-rule="evenodd"/>',
       f'<path d="{MAP}" fill="{mapc}"/>',
       f'<path d="{outline}" fill="none" stroke="{bg or "#FFFFFF"}" stroke-width="{2*GAP}" stroke-linejoin="round"/>']
    for (name,d),col in zip(stripes,cols):
        s.append(f'<path d="{d}" fill="{col}" stroke="{col}" stroke-width="0.6"/>')
    s.append('</svg>')
    return '\n'.join(x for x in s if x)
V={
 'claro':  svg('#FFFFFF','#0A2A6B','#0A2A6B',['#0A2A6B','#FFFFFF','#CE1126']),
 'oscuro': svg('#0B1220','#FFFFFF','#FFFFFF',['#3B6FD4','#FFFFFF','#CE1126']),
 'una-tinta': svg('#FFFFFF','#0B1220','#0B1220',['#0B1220','#FFFFFF','#0B1220']),
}
for k,v in V.items(): open(f"{outdir}/isotipo-plano-v1-{k}.svg",'w').write(v)
print('ok')
