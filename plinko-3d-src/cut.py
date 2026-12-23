import cv2,numpy as np
C=256;out=np.zeros((C*6,C*6,4),np.uint8)
for i in range(36):
    im=cv2.imread(f'/home/claude/vid/f/{i+1:03d}.png');a=cv2.imread(f'/home/claude/vid/c/{i+1:03d}.png',-1)[...,3]
    hsv=cv2.cvtColor(im,cv2.COLOR_BGR2HSV);S,V=hsv[...,1],hsv[...,2]
    # background = pale, colourless, smooth and connected to the border
    pale=((S<14)&(V>200)).astype(np.uint8); g=cv2.morphologyEx(cv2.cvtColor(im,cv2.COLOR_BGR2GRAY),cv2.MORPH_GRADIENT,np.ones((3,3),np.uint8)); pale&=(g<14).astype(np.uint8)
    pale[a>235]=0
    ff=cv2.copyMakeBorder(pale*255,1,1,1,1,cv2.BORDER_CONSTANT,value=255);m=np.zeros((ff.shape[0]+2,ff.shape[1]+2),np.uint8);cv2.floodFill(ff,m,(0,0),128);bg=(ff[1:-1,1:-1]==128)
    fg=(~bg).astype(np.uint8)
    grey=(S<22)&(V<225)&(a<200); fg[grey&(np.arange(480)[:,None]>395)]=0         # floor shadow
    fg=cv2.morphologyEx(fg,cv2.MORPH_OPEN,np.ones((3,3),np.uint8))
    n,l,st,_=cv2.connectedComponentsWithStats(fg);keep=np.isin(l,[k for k in range(1,n) if st[k,4]>60]);fg=keep.astype(np.uint8)
    al=cv2.GaussianBlur((cv2.erode(fg,np.ones((3,3),np.uint8))*255).astype(np.uint8),(0,0),0.9)
    rgb=im.copy();edge=cv2.dilate((al<250).astype(np.uint8),np.ones((5,5),np.uint8));# bleed colour outward so no white fringe
    inp=cv2.inpaint(im,((al<120).astype(np.uint8)),3,cv2.INPAINT_TELEA) if True else im;rgb=np.where((al<250)[...,None],inp,im)
    o=cv2.resize(np.dstack([rgb,al]),(C,C),interpolation=cv2.INTER_AREA);out[i//6*C:i//6*C+C,i%6*C:i%6*C+C]=o
cv2.imwrite('/home/claude/g3d/assets/cat.webp',out,[cv2.IMWRITE_WEBP_QUALITY,88])
b=np.full((C*6,C*6,3),(60,30,20),np.float32);A=out[...,3:]/255.;v=(out[...,:3]*A+b*(1-A)).astype(np.uint8);cv2.imwrite('/tmp/cat.jpg',np.hstack([v[0:256,:512],v[512:768,:512],v[1280:1536,:512]]))
