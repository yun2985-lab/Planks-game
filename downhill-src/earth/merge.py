# coarse grids take over what the finer ones know; heights become the game's own (0 = 400 m above the sea); water; one raw file each for bake.c
import numpy as np, cv2
R='/home/claude/earth/raw/'; SEA=400.
G={'w0':(3072,8.,-12288.),'w1':(4096,30.,-61440.),'w2':(4096,120.,-245760.),'w3':(6144,1000.,-3072000.)}
def put(big,G1,small,G0,edge):
    """the finer grid, made coarser, laid into the middle of the coarse one with a soft border"""
    n1,c1,o1=G1; n0,c0,o0=G0; i0=int(np.ceil((o0-o1)/c1))+1; i1=int(np.floor((o0+n0*c0-o1)/c1))-1; k=c1/c0; s=cv2.GaussianBlur(small,(0,0),k*.42) if k>1.5 else small
    p=(o1+(np.arange(i0,i1)+.5)*c1-o0)/c0-.5; u,v=np.meshgrid(p.astype(np.float32),p.astype(np.float32)); m=cv2.remap(s,u,v,cv2.INTER_LINEAR); a=np.minimum(np.arange(i1-i0),np.arange(i1-i0)[::-1])*c1/edge; w=np.minimum(*np.meshgrid(a,a)).clip(0,1).astype(np.float32); w=w*w*(3-2*w)
    if big.ndim==3: w=w[...,None]
    big[i0:i1,i0:i1]=big[i0:i1,i0:i1]*(1-w)+m*w
if __name__=='__main__':
    h0=np.fromfile(R+'w0_h.f32',np.float32).reshape(3072,3072); h={'w0':h0}
    for n in ('w1','w2','w3'): h[n]=np.load(R+n+'_h.npy')-SEA
    put(h['w1'],G['w1'],h['w0'],G['w0'],2500.); put(h['w2'],G['w2'],h['w1'],G['w1'],9000.); put(h['w3'],G['w3'],h['w2'],G['w2'],30000.)
    # colours for the finest grid come from the 30 m one
    c1=np.load(R+'w1_c.npy'); p=((-12288+(np.arange(3072)+.5)*8+61440)/30-.5).astype(np.float32); u,v=np.meshgrid(p,p); c0=cv2.remap(c1,u,v,cv2.INTER_CUBIC); cs={'w0':c0,'w1':c1,'w2':np.load(R+'w2_c.npy'),'w3':np.load(R+'w3_c.npy')}
    for n in G:
        H=h[n].astype(np.float32); C=cs[n]; s=C.astype(np.int32).sum(-1); dark=(s<14)
        if n in('w1','w0'): dark&=False
        k=np.ones((5,5),np.uint8); flat=(cv2.dilate(H,k)-cv2.erode(H,k))<(.35 if n!='w3' else 0); flat=flat if n in('w1','w2') else flat&False
        if flat.any():
            q,l,st,_=cv2.connectedComponentsWithStats(flat.astype(np.uint8),connectivity=4); keep=st[:,4]*(G[n][1]**2)>4e5; keep[0]=False; flat=keep[l]; flat=cv2.dilate(flat.astype(np.uint8),np.ones((5,5),np.uint8))>0
        w=cv2.GaussianBlur((dark|flat).astype(np.float32),(0,0),.7); H.tofile(R+n+'_h.f32') if n!='w0' else None; np.dstack([C,(w*255).astype(np.uint8)]).tofile(R+n+'_c.rgba'); print(n,H.min(),H.max(),'water %.3f'%w.mean()); k=max(1,int(4000/G[n][1])); b=cv2.GaussianBlur(cv2.resize(dark.astype(np.float32),None,fx=1/k,fy=1/k,interpolation=cv2.INTER_AREA),(0,0),max(.8,9000/G[n][1]/k)); (cv2.resize(b,(G[n][0],G[n][0]))*255).clip(0,255).astype(np.uint8).tofile(R+n+'_s.u8')
