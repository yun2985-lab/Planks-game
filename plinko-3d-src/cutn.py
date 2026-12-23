# normal map for the cat picture so scene lights shade it like a sculpted figure
import cv2,numpy as np
im=cv2.imread('assets/cat.webp',-1);C=256;o=np.zeros((1536,1536,3),np.uint8)
for i in range(36):
    y,x=i//6*C,i%6*C;t=im[y:y+C,x:x+C];a=t[...,3].astype(np.float32)/255
    d=cv2.distanceTransform((a>.5).astype(np.uint8),cv2.DIST_L2,5);h=np.sqrt(np.minimum(d,34)/34)*30
    l=cv2.cvtColor(t[...,:3],cv2.COLOR_BGR2GRAY).astype(np.float32)/255;h=cv2.GaussianBlur(h,(0,0),3)+cv2.GaussianBlur(l*a,(0,0),1.6)*7+cv2.GaussianBlur(l*a,(0,0),6)*10
    gx=cv2.Sobel(h,cv2.CV_32F,1,0,ksize=3)/8;gy=cv2.Sobel(h,cv2.CV_32F,0,1,ksize=3)/8;n=np.dstack([np.ones_like(h),gy,-gx]);n/=np.linalg.norm(n,axis=2,keepdims=True)
    o[y:y+C,x:x+C]=np.clip(n*127.5+127.5,0,255)
cv2.imwrite('assets/cat_n.webp',o,[cv2.IMWRITE_WEBP_QUALITY,88])
