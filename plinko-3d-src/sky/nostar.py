# take the stars out of a sky photograph, keep the glowing clouds and the dark dust
import cv2, numpy as np
P=lambda c:np.clip((np.clip(c,0,255)/255)**(1/2.2)*255+.5,0,255).astype(np.uint8)     # perceptual scale
U=lambda e:(e.astype(np.float32)/255)**2.2
def fill(a,mask,ss):
    w=(1-mask).astype(np.float32)[...,None]; out=np.zeros_like(a); den=np.zeros(w.shape[:2]+(1,),np.float32); k=1.
    for s in ss: out+=cv2.GaussianBlur(a*w,(0,0),s)*k; den+=cv2.GaussianBlur(w,(0,0),s).reshape(den.shape)*k; k*=.03
    return out/np.maximum(den,1e-6)
def nostar(im, scale=2, quiet=(0.06,0.20,0.22,0.45), strong=0.55, thr=5, blob=1.7):
    """im: uint8 BGR in linear light. returns float32 BGR clouds, 1/scale size"""
    g=im.max(-1); m5=cv2.medianBlur(g,5); m9=cv2.medianBlur(g,9); base=np.minimum(m5,m9).astype(np.float32); d=g.astype(np.float32)-base
    m=cv2.dilate((d>np.maximum(thr,base*strong)).astype(np.uint8),np.ones((3,3),np.uint8)); c=fill(im.astype(np.float32),m,(1.2,2.4,6,16))
    c=cv2.resize(c,None,fx=1/scale,fy=1/scale,interpolation=cv2.INTER_AREA)
    e=P(c).max(-1); s=cv2.resize(e,None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA); med=cv2.resize(cv2.medianBlur(s,25),(e.shape[1],e.shape[0]),interpolation=cv2.INTER_LINEAR).astype(np.float32) # halos of the brightest stars
    q=((cv2.GaussianBlur(e.astype(np.float32),(0,0),1.5)-med)>30).astype(np.uint8); n,lab,st,ce=cv2.connectedComponentsWithStats(q); keep=np.zeros(n,np.uint8)
    for i in range(1,n): w,h,ar=st[i,2],st[i,3],st[i,4]; keep[i]=max(w,h)<26 and ar>.45*w*h and med[int(ce[i][1]),int(ce[i][0])]<105
    q=cv2.dilate(keep[lab],cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(15,15))); f=fill(c,q,(3,8,20)); qs=cv2.GaussianBlur(q.astype(np.float32),(0,0),1.5)[...,None]; c=c*(1-qs)+f*qs
    nlm=lambda x,h,t,w:U(cv2.fastNlMeansDenoisingColored(P(x),None,h,h*1.5,t,w))
    fine=nlm(c,5,5,17); mid=nlm(cv2.GaussianBlur(c,(0,0),1.6),6,7,21); soft=nlm(cv2.GaussianBlur(c,(0,0),4),3,7,21); soft=.35*cv2.GaussianBlur(soft,(0,0),4)+.65*cv2.GaussianBlur(soft,(0,0),13)
    l=cv2.GaussianBlur(soft.max(-1),(0,0),6); ss=lambda a,b:(lambda t:(t*t*(3-2*t))[...,None])(np.clip((l-a)/(b-a),0,1)); u,v=ss(*quiet[:2]),ss(*quiet[2:])
    c=soft*(1-u)+mid*u; return c*(1-v)+fine*v
if __name__=='__main__':
    import time; t=time.time(); im=cv2.imread('/home/claude/skysrc/pic/cube16/negz.jpg')
    c=nostar(im[512:3584,512:3584]); np.save('neg_c.npy',c.astype(np.float16)); print(c.shape,time.time()-t)
    g=lambda x:(np.clip(x,0,1)**(1/1.8)*255).astype(np.uint8); cv2.imwrite('/tmp/h1.jpg',g(c),[1,92])
