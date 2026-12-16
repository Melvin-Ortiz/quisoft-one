import sys, json, numpy as np, cv2
from PIL import Image
SRC=sys.argv[1]; OUT=sys.argv[2]
im=np.array(Image.open(SRC).convert('RGBA')); a=im[...,3]
# --- geometría base medida en la imagen 1428 ---
ICX,ICY,IR=511.5,495.0,273.0       # hueco medido
C=500.0; R_OUT=400.0; R_IN=268.0  # construcción limpia
s=R_IN/IR
def T(x,y): return (C+(x-ICX)*s, C+(y-ICY)*s)
# --- mapa ---
yy,xx=np.mgrid[:1024,:1024]
inside=((xx-ICX)**2+(yy-ICY)**2<(IR-6)**2)
m=((a>128)&inside).astype(np.uint8)
n,lab,st,_=cv2.connectedComponentsWithStats(m)
best=max(range(1,n),key=lambda i: st[i,4] if st[i,2]<600 else 0)
mask=(lab==best).astype(np.uint8)*255
up=4
big=cv2.resize(mask,None,fx=up,fy=up,interpolation=cv2.INTER_LINEAR)
sig=float(sys.argv[3]) if len(sys.argv)>3 else 4.0
big=cv2.GaussianBlur(big,(0,0),sig*up)
big=(big>127).astype(np.uint8)*255
k=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(int(3*up)|1,int(3*up)|1))
big=cv2.morphologyEx(big,cv2.MORPH_OPEN,k)
cn,_=cv2.findContours(big,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)
c=max(cn,key=cv2.contourArea)
c=c[:,0,:].astype(float)/up
# remuestreo uniforme y suavizado gaussiano a lo largo de la costa
d=np.r_[0,np.cumsum(np.linalg.norm(np.diff(np.vstack([c,c[:1]]),axis=0),axis=1))]
L=d[-1]; u=np.linspace(0,L,700,endpoint=False)
cc=np.vstack([c,c[:1]])
c=np.c_[np.interp(u,d,cc[:,0]),np.interp(u,d,cc[:,1])]
ks=float(sys.argv[4]) if len(sys.argv)>4 else 5
kx=np.arange(-int(4*ks),int(4*ks)+1); g=np.exp(-kx**2/(2*ks*ks)); g/=g.sum()
c=np.c_[np.convolve(np.r_[c[-len(kx):,0],c[:,0],c[:len(kx),0]],g,'same')[len(kx):-len(kx)],
        np.convolve(np.r_[c[-len(kx):,1],c[:,1],c[:len(kx),1]],g,'same')[len(kx):-len(kx)]]
c=cv2.approxPolyDP(c.astype(np.float32).reshape(-1,1,2),0.6,True)[:,0,:].astype(float)
pts=[T(x,y) for x,y in c]
# centrar ópticamente: bbox del mapa centrado en x, y ligeramente arriba
P=np.array(pts); bx=(P[:,0].min()+P[:,0].max())/2; by=(P[:,1].min()+P[:,1].max())/2
dx=C-bx; dy=(C-28)-by
P=P+[dx,dy]
def catmull(P):
    n=len(P); d=f"M{P[0][0]:.1f},{P[0][1]:.1f}"
    for i in range(n):
        p0,p1,p2,p3=P[i-1],P[i],P[(i+1)%n],P[(i+2)%n]
        c1=p1+(p2-p0)/6; c2=p2-(p3-p1)/6
        d+=f"C{c1[0]:.1f},{c1[1]:.1f} {c2[0]:.1f},{c2[1]:.1f} {p2[0]:.1f},{p2[1]:.1f}"
    return d+"Z"
mapd=catmull(P)
print('mapa: puntos',len(P),'bbox',P.min(0).round(),P.max(0).round())
json.dump({'map':mapd},open(OUT,'w'))
