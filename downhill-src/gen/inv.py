import numpy as np
from tone import forward
g=np.exp(np.linspace(np.log(1e-4),np.log(3.2),6000)).astype(np.float32); y=forward(np.repeat(g[:,None],3,1)).mean(-1)
x=np.linspace(.014,.945,400); t=np.log(np.interp(x,y,g)); A=np.stack([np.ones_like(x),np.log(x),x,x*x,x**3,x**6],-1); w=1/(1+0*x)
K=np.linalg.lstsq(A,t,rcond=None)[0]
def curve(v):
    v=np.maximum(v,1e-4); return np.exp(K[0]+K[2]*v+K[3]*v*v+K[4]*v**3+K[5]*v**6)*v**K[1]
def solve(T,n=9):
    """display picture T -> picture to store, so that forward(curve(store)) = T"""
    s=np.clip(T.astype(np.float32),.004,.955); T=np.clip(T.astype(np.float32),.012,.95)
    for i in range(n):
        o=forward(curve(s).astype(np.float32)); s=np.clip(s+(T-o)*.8,.002,.965)
    return s
if __name__=='__main__':
    print('K',[round(float(k),5) for k in K]); e=forward(np.repeat(curve(x)[:,None],3,1).astype(np.float32)).mean(-1)-x; print('grey err max',abs(e).max())
    T=np.array([[.9,.75,.5],[.6,.25,.1],[.1,.13,.18],[.7,.1,.25],[.95,.9,.8],[.03,.035,.05],[.2,.3,.6]],np.float32); s=solve(T); print(s.round(3)); print((forward(curve(s).astype(np.float32))-T).round(3))
