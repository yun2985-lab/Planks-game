import sys,numpy as np,cv2; sys.path.insert(0,'/home/claude/dh/gen'); from tone import forward
n,w,h,ex=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),float(sys.argv[4]); a=np.fromfile('/home/claude/rally/raw/'+n,np.float32).reshape(h,w,3)*ex; T=np.clip(forward(a),0,1); im=(T[...,::-1]*255+.5).astype(np.uint8); cv2.imwrite('/tmp/v.jpg',np.vstack([im[:,:w//2],im[:,w//2:]]) if w<3000 else im,[1,92])
