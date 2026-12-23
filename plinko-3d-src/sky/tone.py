# the game's own "camera" (AgX, exposure 1.5, sRGB, grade) and its inverse, so that a picture comes out on screen as it was made
import numpy as np
T709_2020=np.array([[.6274,.3293,.0433],[.0691,.9195,.0113],[.0164,.0880,.8956]],np.float32); T2020_709=np.array([[1.6605,-.5876,-.0728],[-.1246,1.1329,-.0083],[-.0182,-.1006,1.1187]],np.float32)
IN=np.array([[.856627153315983,.0951212405381588,.0482516061458583],[.137318972929847,.761241990602591,.101439036467562],[.11189821299995,.0767994186031903,.811302368396859]],np.float32)
OUT=np.array([[1.1271005818144368,-.11060664309660323,-.016493938717834573],[-.1413297634984383,1.157823702216272,-.016493938717834257],[-.14132976349843826,-.11060664309660294,1.2519364065950405]],np.float32)
def sst(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def forward(c):
    """linear RGB (..,3) -> display RGB, without vignette and grain"""
    c=np.maximum(c,0); m=c.max(-1,keepdims=True); c=np.where(m>1.2,c*(1.2+(1-np.exp(-(m-1.2)/2.6))*2.6)/np.maximum(m,1e-6),c)
    c=(c*1.5)@(IN@T709_2020).T; c=np.clip((np.log2(np.maximum(c,1e-10))+12.47393)/(4.026069+12.47393),0,1)
    x2=c*c; x4=x2*x2; c=15.5*x4*x2-40.14*x4*c+31.96*x4-6.868*x2*c+.4298*x2+.1191*c-.00232
    c=np.maximum(c@OUT.T,0)**2.2; c=np.clip(c@T2020_709.T,0,1); c=np.where(c<=.0031308,c*12.92,1.055*np.maximum(c,1e-9)**(1/2.4)-.055)
    W=np.array([.2126,.7152,.0722],np.float32); l=(c@W)[...,None]; c=l+(c-l)*1.22; c=c+(sst(.02,.96,c)-c)*.72
    k=sst(.1,.8,l); c=c*(np.array([.985,1,1.03],np.float32)*(1-k)+np.array([1.035,1,.945],np.float32)*k); return c*.985+np.array([.010,.009,.010],np.float32)
if __name__=='__main__':
    g=np.exp(np.linspace(np.log(1e-5),np.log(60),4000)); y=forward(np.repeat(g[:,None],3,1).astype(np.float32)).mean(-1)
    xs=np.array([.012,.015,.02,.03,.04,.06,.08,.1,.15,.2,.25,.3,.4,.5,.6,.7,.8,.85,.9,.93]); print('max',y.max())
    for x in xs: print(x, round(float(np.interp(x,y,g)),5))
