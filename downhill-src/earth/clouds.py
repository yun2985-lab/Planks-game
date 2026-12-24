# clouds seen by a satellite, made finer with other pieces of the same picture (clouds look alike at every size) -> name_k.f32: how thick, how high
import numpy as np, cv2, sys
from PIL import Image; Image.MAX_IMAGE_PIXELS=None
sys.path.insert(0,'/home/claude/earth/gen'); from site_ import back
R='/home/claude/earth/raw/'; G=np.asarray(Image.open('/home/claude/earth/src/pic/fc.png').convert('L')).astype(np.float32)/255; GD=4096/360
sst=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def noise(n,cell,x0,size,seed,o=4):
    r=np.random.default_rng(seed); a=np.zeros((n,n),np.float32); amp=1.
    for k in range(o):
        m=int(np.ceil(n*cell/size))+4; g=r.standard_normal((m,m)).astype(np.float32); p=((x0+(np.arange(n)+.5)*cell)/size+m/2+k*.37).astype(np.float32); p=np.clip(p,1,m-2); u,v=np.meshgrid(p,p); a+=amp*cv2.remap(g,u,v,cv2.INTER_CUBIC); amp*=.5; size/=2.03
    return a
def patch(px,py,w,h): p=G[py:py+h,px:px+w].copy(); lo=cv2.GaussianBlur(p,(0,0),60,borderType=cv2.BORDER_REFLECT); return p-lo,lo
fold=lambda a,w: (w-3)-np.abs(np.mod(a,2*(w-3))-(w-3))+1
def lay(p,n,cell,x0,km,ang,ox,oz,wx,wz):
    """a piece of the picture laid out so that one of its points is km wide, turned, bent a little, mirrored at its borders"""
    X=x0+(np.arange(n)+.5)*cell; u,v=np.meshgrid(X.astype(np.float32),X.astype(np.float32)); u=u+wx; v=v+wz; c,s=np.cos(ang),np.sin(ang); a=fold((u*c-v*s)/(km*1000)+ox,p.shape[1]); b=fold((u*s+v*c)/(km*1000)+oz,p.shape[0]); return cv2.remap(p,a.astype(np.float32),b.astype(np.float32),cv2.INTER_CUBIC,borderMode=cv2.BORDER_REFLECT)
def make(name,n,cell,x0):
    X=(x0+(np.arange(n)+.5)*cell).astype(np.float32); rr=np.hypot(*np.meshgrid(X,X)).astype(np.float32); wx=noise(n,cell,x0,190000,1,3)*5000; wz=noise(n,cell,x0,190000,2,3)*5000
    # the satellite's picture, 2.6 times smaller than life, turned so that the way ahead is ours; the Alps stay where they are
    a=np.radians(150.); km=3.7; u,v=np.meshgrid(X,X); C=np.zeros((n,n),np.float32); u=u+wx; v=v+wz; px=2165+(v*np.sin(a)-u*np.sin(a-np.pi/2)*1.0*np.cos(0)*0+u*np.sin(a+np.pi/2))/(km*1000); py=500-(v*np.cos(a)+u*np.cos(a+np.pi/2))/(km*1000); C=cv2.remap(G,(px+SH[0]).astype(np.float32),fold(py+SH[1],2048).astype(np.float32),cv2.INTER_CUBIC,borderMode=cv2.BORDER_REFLECT)
    A,_=patch(620,1090,620,520); B,_=patch(2560,1380,560,340); S,_=patch(330,480,520,420); D,_=patch(1650,360,640,460)
    f=lambda p,k,a_,ox,oz: lay(p,n,cell,x0,k,a_,ox,oz,wx,wz); sel=sst(-.6,.6,noise(n,cell,x0,520000,5,2)); P=(f(A,.95,.5,300,250)*(1-sel)+f(D,.95,2.2,310,220)*sel)+.55*f(D,.30,1.1,310,230); 
    if cell<400: P=P+.45*(f(A,.11,1.9,310,260)*(1-sel)+f(S,.10,.4,250,200)*sel)+.25*f(D,.04,.9,300,220)
    clear=1-(1-sst(95000,330000,rr))*.92*sst(-420000,-150000,np.broadcast_to(X[:,None],(n,n))-0*rr) if False else 1-(1-sst(90000,300000,rr))*.93
    c=np.clip(C*clear,0,1); w=.14+1.5*np.sqrt(np.clip(c*(1-c),0,1)); t=c+P*w*.95; op=sst(.15,.66,t)**.9*.97; hi=1600+7200*sst(.10,.95,c)+(t-c)*3400+500*t; o=np.stack([op,np.maximum(hi,700)],-1).astype(np.float32); o.tofile(R+name+'_k.f32'); print(name,'covered %.2f'%op.mean(),hi.min(),hi.max()); return op
SH=(0,0)
if __name__=='__main__':
    if len(sys.argv)>2: SH=(float(sys.argv[1]),float(sys.argv[2]))
    a=make('w3',6144,1000.,-3072000.); b=make('w2',4096,120.,-245760.) if len(sys.argv)<4 else a; cv2.imwrite('/tmp/v/k.jpg',(np.hstack([cv2.resize(a[1500:5200,1220:4920][::-1],(1000,1000),interpolation=cv2.INTER_AREA),cv2.resize(b[::-1],(1000,1000),interpolation=cv2.INTER_AREA)])*255).clip(0,255).astype(np.uint8))
