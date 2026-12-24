import numpy as np,cv2,sys
sys.path.insert(0,'/home/claude/skysrc/work')
from tone import forward
def load(p,w,h): return np.fromfile(p,np.float32).reshape(h,w,3)
if __name__=='__main__':
    w,h=int(sys.argv[1]),int(sys.argv[2]); r=[]
    for p,e in zip(sys.argv[3::2],sys.argv[4::2]): r.append((np.clip(forward(load(p,w,h)*float(e)),0,1)*255).astype(np.uint8)[...,::-1])
    cv2.imwrite('/tmp/v.jpg',np.vstack(r),[1,92])
