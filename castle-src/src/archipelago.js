import * as T from 'three';
import {locate} from './geography.js';
import {OUTPOSTS} from './outposts.js';

// Chart coordinates are projected sea-level points. The DOM and camera use one transform.
export function makeArchipelago(renderer,city){
    const scene=new T.Scene(), cam=new T.OrthographicCamera(), tilt=.76;
    const sea=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
        depthTest:false,depthWrite:false,
        uniforms:{view:{value:new T.Vector4()},time:{value:0}},
        vertexShader:'varying vec2 p;void main(){p=uv;gl_Position=vec4(position.xy,0.,1.);}',
        fragmentShader:`varying vec2 p;uniform vec4 view;uniform float time;
        void main(){
            vec2 q=(p-.5)*view.zw+view.xy;
            float t=time*.68, s=sin(q.x*.027+q.y*.042+t*.32)+sin(q.y*.071-q.x*.016-t*.3);
            vec3 c=mix(vec3(.015,.256,.405),vec3(.03,.626,.69),.49+.17*s+.12*sin(q.x*.018+q.y*.011));
            float a=sin(q.y*.75+1.6*sin(q.x*.23+t)+t)+sin(q.x*.44+q.y*.33-t);
            c+=.023*a+.21*smoothstep(1.87,2.,a);
            gl_FragColor=vec4(c,1.);
        }`
    }));
    sea.frustumCulled=false;sea.renderOrder=-100;scene.add(sea);
    const box=new T.BoxGeometry(),round=new T.CylinderGeometry(1,1,1,16),
        bank=new T.CylinderGeometry(.88,1,1,32),leaf=new T.OctahedronGeometry(),
        cone=new T.ConeGeometry(1,1,8), rock=new T.DodecahedronGeometry();
    const shaders=[false,true].map(asset=>new T.ShaderMaterial({
        vertexShader:(asset?'attribute vec4 nor; attribute vec4 ak;':'')+`
        varying vec3 col;
        void main(){
            vec3 n=normalize(mat3(instanceMatrix)*`+(asset?'nor.xyz':'normal')+`);
            float light=.76+.34*max(0.,dot(n,normalize(vec3(-.65,1.,.46))))+.09*n.y;
            col=instanceColor*light`+(asset?'*(.65+.35*ak.x/255.)':'')+`;
            gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        }`,
        fragmentShader:'varying vec3 col;void main(){gl_FragColor=vec4(col,1.);}'
    }));
    const groups=new Map(), pose=new T.Object3D(), tint=new T.Color();
    let stamp='';
    function rebuild(nodes){
        for(const b of groups.values())b.data.length=0;
        for(const {i,type,buildings,rank} of nodes){
            const [x,y]=locate(i), fog=type==='fog19',own=type==='ours19';
            const team=!i?0x287ee6:own?0x10b782:0xea4230;
            const put=(g,color,u,h,v,w,l,d,ry=0,rz=0)=>{
                pose.position.set(x+u,h,y/tilt+v);pose.scale.set(w,l,d);pose.rotation.set(0,ry,rz,'YXZ');pose.updateMatrix();
                if(!groups.has(g))groups.set(g,{data:[]});
                groups.get(g).data.push([pose.matrix.clone(),color]);
            };
            const a=i*2.4;
            put(round,0x16a8b0,0,-.9,0,56,1,47,a);
            put(round,0x46d2ca,0,-.35,0,52,1,44,a);
            put(round,0xc3f5db,0,.1,0,48,1,41,a);
            put(bank,0xe8ad63,0,1.9,0,46,3,39,a);
            put(bank,0xffda8c,0,3.6,0,41,1.6,35,a);
            put(bank,0xb4ca62,0,4.4,-1,33,1,28,a);
            for(let j=0;j<9;j++){
                const b=j*2.4+a;
                put(rock,0x9f9278,Math.cos(b)*41,1.7,Math.sin(b)*35,1+j%3,1.8,2,b);
            }
            for(const side of [-1,1]){
                const u=side*(27+Math.sin(a)*3),v=side*9;
                put(round,0x986038,u,10,v,1,13,1,0,side*.16);
                for(let j=0;j<6;j++){
                    const b=j*1.047+a;
                    put(leaf,j%2?0x188952:0x69bd4c,u-side+3*Math.cos(b),16,v-3*Math.sin(b),6,1.8,2.4,b,-.24);
                }
            }
            if(fog)continue;
            const height=13+Math.min(rank,22)*.36;
            put(round,0x988345,2,5,-2,18,.22,13);
            put(box,0xe9aa56,0,11,0,22,12,15);
            put(box,0xffcf75,0,6+height*.5,-2,12,height,11);
            for(const s of [-1,1])for(const z of [-7,7]){
                put(round,0xffc96e,s*10,12,z,4,14,4);
                put(round,0xffde91,s*10,19,z,4.5,2,4.5);
                put(cone,team,s*10,23,z,4.6,7,4.6);
            }
            for(let j=-1;j<=1;j++)put(box,0xffdb8a,j*4,7+height,-2,2.4,3,11);
            put(box,0x6d432b,0,9,7.6,5,8,1);
            put(round,0x623922,0,height+14,-2,.55,15,.55);
            put(box,team,5,height+19,-2,10,6,.65);
            for(const [b,lv,u,v] of buildings){
                const g=city[b];if(!g)continue;
                if(!g.boundingBox)g.computeBoundingBox();
                const size=g.boundingBox.getSize(new T.Vector3()),s=(10+lv*1.7)/Math.max(size.x,size.y,size.z);
                put(round,0xac934a,u,5,v,5,.25,4);
                put(g,[0xffc577,0xf29463,0xd7adff,0xffa387,0x9cccff,0xff93bf,0x71d7cf,0xffda6a,0xe4da78][b],u,5-g.boundingBox.min.y*s,v,s,s,s,Math.PI);
            }
        }
        // Batch identical parts across islands, including the original facility meshes.
        for(const [g,b] of groups){
            if(!b.mesh||b.mesh.instanceMatrix.count<b.data.length){
                if(b.mesh){scene.remove(b.mesh);b.mesh.dispose()}
                b.mesh=new T.InstancedMesh(g,shaders[g.attributes.ak?1:0],Math.max(8,b.data.length*2));
                b.mesh.frustumCulled=false;scene.add(b.mesh);
            }
            b.mesh.count=b.data.length;
            b.data.forEach(([m,color],j)=>{b.mesh.setMatrixAt(j,m);b.mesh.setColorAt(j,tint.setHex(color,T.LinearSRGBColorSpace))});
            b.mesh.instanceMatrix.needsUpdate=true;
            if(b.mesh.instanceColor)b.mesh.instanceColor.needsUpdate=true;
        }
    }
    return (nodes,key,x,y,k,w,h)=>{
        if(key!==stamp){rebuild(nodes);stamp=key}
        const u=(w/2-x)/k,v=(h/2-y)/k;
        cam.left=-w/2/k;cam.right=-cam.left;cam.top=h/2/k;cam.bottom=-cam.top;
        cam.far=30000;cam.position.set(u,10000*tilt,v/tilt+10000*Math.sqrt(1-tilt*tilt));
        cam.lookAt(u,0,v/tilt);cam.updateProjectionMatrix();
        sea.material.uniforms.view.value.set(u,-v,w/k,h/k);
        sea.material.uniforms.time.value=performance.now()*.001;
        const clear=renderer.autoClear,target=renderer.getRenderTarget();
        try{renderer.setRenderTarget(null);renderer.autoClear=true;renderer.render(scene,cam)}
        finally{renderer.autoClear=clear;renderer.setRenderTarget(target)}
    };
}
export function structures(g,r){
    if(!r)return g.houses().map(q=>[q.b,q.lv,q.x*10,-q.z*10]);
    const list=r.H.map(q=>[q.b,1,q.x*10,-q.z*10]);
    OUTPOSTS.forEach((h,i)=>{if(r.outposts?.[i])list.push([h.b,r.outposts[i].lv,h.x*11,-h.z*11])});
    return list;
}
