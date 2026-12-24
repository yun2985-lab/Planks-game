#!/bin/bash
# everything that depends on the shape of the mountain, in order
set -e; cd /home/claude/earth/gen; python3 strip.py; ./near ../raw/real8.f32 ../raw/real2.f32 /home/claude/dh/raw/height2.f32 ../raw/ext.f32 ../raw/w0_h.f32; python3 merge.py >/dev/null
cd /home/claude/dh; python3 - <<'P'
import numpy as np, cv2, gzip
R='/home/claude/dh/raw/'; e=np.fromfile('/home/claude/earth/raw/ext.f32',np.float32).reshape(960,768); h=np.fromfile(R+'height2.f32',np.float32).reshape(2600,768); a=np.vstack([e[:800],h]).astype(np.float32); a.tofile(R+'height3.f32')
b=gzip.decompress(open(R+'mountain_v1.bin','rb').read()); Y,C,W=[np.frombuffer(b[1300*4*k:1300*4*(k+1)],np.float32) for k in range(3)]
y=cv2.GaussianBlur(a[:,384][:,None],(1,1201),110)[:800,0]; t=np.clip((np.arange(800)-640)/160,0,1); t=t*t*(3-2*t); y=(y*(1-t)+Y[0]*t)[::2]
np.stack([np.concatenate([y,Y]),np.concatenate([np.full(400,C[0]),C]),np.concatenate([np.full(400,W[0]),W])]).astype(np.float32).tofile(R+'line3.f32')
P
/tmp/v/bakel raw/height3.f32 raw/light.rgba -16 14; python3 gen/pack.py height light
