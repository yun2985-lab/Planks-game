# real heights around a landing place -> a square grid in the game's own directions (x right, z ahead)
# site.py lat lon heading out n cell x0 z0   (metres; row = z, column = x)
import numpy as np, cv2, sys
RE=6371000.
def back(x,z,lat,lon,head):
    """place on the ground (metres right / ahead of the landing place) -> degrees north, east"""
    r=np.hypot(x,z); az=np.radians(head)+np.arctan2(x,z); d=r/RE; p=np.radians(lat); s=np.sin(p)*np.cos(d)+np.cos(p)*np.sin(d)*np.cos(az); la=np.arcsin(s); lo=np.radians(lon)+np.arctan2(np.sin(az)*np.sin(d)*np.cos(p),np.cos(d)-np.sin(p)*s); return np.degrees(la),np.degrees(lo)
if __name__=='__main__':
    lat,lon,head=map(float,sys.argv[1:4]); out=sys.argv[4]; n=int(sys.argv[5]); cell,x0,z0=map(float,sys.argv[6:9])
    A=np.load('/home/claude/earth/raw/alps.npy',mmap_mode='r'); k=max(1,int(cell/31)); a=np.asarray(A[:10800,:21600]).astype(np.float32); a=np.minimum(a,4810)
    if k>1: a=cv2.resize(a,(21600//k,10800//k),interpolation=cv2.INTER_AREA)
    O=np.zeros((n,n),np.float32); X=x0+np.arange(n)*cell
    for j in range(0,n,512):
        z=z0+np.arange(j,min(n,j+512))*cell; xx,zz=np.meshgrid(X,z); la,lo=back(xx,zz,lat,lon,head); u=((lo-6)*3600/k-.5+.5/k).astype(np.float32); v=((48-la)*3600/k-.5+.5/k).astype(np.float32); O[j:j+512]=cv2.remap(a,u,v,cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
    O.tofile(out); print(out,O.shape,O.min(),O.max())
