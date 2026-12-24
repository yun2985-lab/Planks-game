# the 2 m heights -> numbers of a smooth surface on a 4 m grid that passes through them
import numpy as np, cv2; from scipy.ndimage import spline_filter
R='/home/claude/rally/raw/'; h=np.fromfile(R+'height.f32',np.float32).reshape(2048,768); k=cv2.sepFilter2D(h,-1,np.array([.18,.64,.18]),np.array([.18,.64,.18]),borderType=cv2.BORDER_REPLICATE)[::2,::2]
spline_filter(k.astype(np.float64),order=3,mode='nearest').astype(np.float32).tofile(R+'grid.f32')
