# (gen/full holds what props.py, pals.py and army.py have made.) Only what the game still draws goes over the line: gen/full/*.bin -> assets/*.bin (the same layout as meshes() in tex.js reads)
import gzip, struct, os
D='/home/claude/world/'
NAMES={'props':['stone0','stone1','scallop','snail','star','crab','shovel','bucket','fence','gull'],'pals':['block','tetra','coral','sponge','duck','penguin','whale','turtle','squid','pit','clam','pearl','lamp','palm','grass','peb','ice'],'army':['mini','boat2','cannon','spike','pole','bann']}
KEEP={'props':['stone1','scallop','snail','star','bucket','fence','gull'],'pals':['block','coral','pit','clam','pearl','lamp','palm','peb','ice'],'army':['pole','bann']}
for f,N in NAMES.items():
    b=gzip.decompress(open(f'{D}gen/full/{f}.bin','rb').read()); n,=struct.unpack_from('<I',b,0); assert n==len(N),(f,n); e=4; H=[]
    for i in range(n): H.append(struct.unpack_from('<IIf',b,e)); e+=12
    pad=lambda e:e+(4-e%4)%4; P={}
    for k,(v,t,s) in zip(N,H):
        a=e; e+=v*6; e=pad(e); m=e; e+=v*5; e=pad(e); q=e; e+=t*6; e=pad(e); P[k]=((v,t,s),b[a:a+v*6],b[m:m+v*5],b[q:q+t*6])
    o=struct.pack('<I',len(KEEP[f]))+b''.join(struct.pack('<IIf',*P[k][0]) for k in KEEP[f])
    for k in KEEP[f]:
        for part in P[k][1:]: o+=part; o+=b'\0'*((4-len(o)%4)%4)
    z=gzip.compress(o,9,mtime=0); open(f'{D}assets/{f}.bin','wb').write(z); print(f,KEEP[f],os.path.getsize(f'{D}gen/full/{f}.bin'),'->',len(z))
