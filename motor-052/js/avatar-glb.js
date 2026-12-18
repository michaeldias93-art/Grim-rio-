/* GLB 2.0 local viewer. Embedded mesh, base-color textures, skinning and TRS clips.
   No external URI resolution; no Draco/Meshopt, morph targets or full PBR. */
(()=>{
'use strict';
const LIMIT=12*1024*1024,MAX_VERTICES=80000,MAX_TRIANGLES=120000;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)), fail=s=>{throw Error(s)};
const identity=()=>[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];
const mul=(a,b)=>{const r=new Float32Array(16);for(let col=0;col<4;col++)for(let row=0;row<4;row++)for(let k=0;k<4;k++)r[4*col+row]+=a[4*k+row]*b[4*col+k];return r;};
const norm=q=>{const n=Math.hypot(...q)||1;return q.map(x=>x/n);};
function trs(t,q,s){const [x,y,z,w]=norm(q),[a,b,c]=s;return [(1-2*y*y-2*z*z)*a,(2*x*y+2*z*w)*a,(2*x*z-2*y*w)*a,0,(2*x*y-2*z*w)*b,(1-2*x*x-2*z*z)*b,(2*y*z+2*x*w)*b,0,(2*x*z+2*y*w)*c,(2*y*z-2*x*w)*c,(1-2*x*x-2*y*y)*c,0,t[0],t[1],t[2],1];}
function point(m,x,y,z,w=1){return [m[0]*x+m[4]*y+m[8]*z+m[12]*w,m[1]*x+m[5]*y+m[9]*z+m[13]*w,m[2]*x+m[6]*y+m[10]*z+m[14]*w];}
function decode(data){
 if(typeof data!=='string'||data.length>Math.ceil(LIMIT*4/3)+100||!/^data:application\/(octet-stream|gltf-binary);base64,[A-Za-z0-9+/=]+$/.test(data))fail('Ficheiro GLB inválido.');
 const raw=atob(data.split(',')[1]);const out=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)out[i]=raw.charCodeAt(i);return out.buffer;
}
function encode(buffer){const bytes=new Uint8Array(buffer);let out='';for(let i=0;i<bytes.length;i+=0x4000)out+=String.fromCharCode(...bytes.subarray(i,i+0x4000));return 'data:application/gltf-binary;base64,'+btoa(out);}
function parse(buffer){
 if(!(buffer instanceof ArrayBuffer)||buffer.byteLength<20||buffer.byteLength>LIMIT)fail('Escolhe um GLB válido até 12 MB.');
 const h=new DataView(buffer);if(h.getUint32(0,true)!==0x46546c67||h.getUint32(4,true)!==2||h.getUint32(8,true)!==buffer.byteLength)fail('Formato GLB 2.0 inválido.');
 let j=null,bin=null;for(let off=12;off+8<=buffer.byteLength;){const n=h.getUint32(off,true),type=h.getUint32(off+4,true);off+=8;if(off+n>buffer.byteLength)fail('GLB danificado.');if(type===0x4e4f534a){if(j)fail('GLB inválido.');j=JSON.parse(new TextDecoder().decode(new Uint8Array(buffer,off,n)).trim());}if(type===0x004e4942){if(bin)fail('GLB inválido.');bin=new DataView(buffer,off,n);}off+=n;}
 if(!j||!bin||j.asset?.version!=='2.0'||!Array.isArray(j.nodes)||!Array.isArray(j.meshes)||j.nodes.length>1024)fail('Estrutura GLB 2.0 incompatível.');
 if(j.extensionsRequired?.some(e=>!['KHR_materials_unlit'].includes(e)))fail('Extensão não suportada. Exporta um GLB sem Draco, Meshopt ou texturas comprimidas.');
 if(j.buffers?.length!==1||j.buffers[0].uri||j.buffers[0].byteLength>bin.byteLength)fail('Usa um GLB com todos os dados incorporados.');
 if(j.images?.some(i=>i.uri||!Number.isInteger(i.bufferView)||!['image/png','image/jpeg','image/webp'].includes(i.mimeType)))fail('As texturas devem estar incorporadas em PNG, JPG ou WebP.');
 const types={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT4:16}, comps={5120:[1,'getInt8',127],5121:[1,'getUint8',255],5122:[2,'getInt16',32767],5123:[2,'getUint16',65535],5125:[4,'getUint32',4294967295],5126:[4,'getFloat32',1]},cache=new Map();
 function view(i){const v=j.bufferViews?.[i];if(!v||v.buffer!==0||!Number.isInteger(v.byteLength)||v.byteLength<0||!Number.isInteger(v.byteOffset||0)||(v.byteOffset||0)<0||(v.byteOffset||0)+v.byteLength>bin.byteLength)fail('Dados GLB fora dos limites.');return v;}
 function accessor(i){if(cache.has(i))return cache.get(i);const a=j.accessors?.[i],v=a&&view(a.bufferView),size=types[a?.type],c=comps[a?.componentType];if(!a||a.sparse||!size||!c||!Number.isInteger(a.count)||a.count<1||a.count>MAX_VERTICES*5)fail('Atributo GLB incompatível (sparse não suportado).');const [bytes,method,max]=c,stride=v.byteStride||size*bytes,off=a.byteOffset||0;if(!Number.isInteger(stride)||!Number.isInteger(off)||off<0||stride<size*bytes||off+(a.count-1)*stride+size*bytes>v.byteLength)fail('Atributo GLB danificado.');const data=new Float32Array(a.count*size);for(let r=0;r<a.count;r++)for(let k=0;k<size;k++){let x=bin[method]((v.byteOffset||0)+off+r*stride+k*bytes,true);if(a.normalized&&a.componentType!==5126)x=Math.max(-1,x/max);if(!Number.isFinite(x))fail('Atributo GLB inválido.');data[r*size+k]=x;}const r={data,count:a.count,size};cache.set(i,r);return r;}
 function vector(v,n,def){if(v===undefined)return def.slice();if(!Array.isArray(v)||v.length!==n||!v.every(Number.isFinite))fail('Transformação GLB inválida.');return v.slice();}
 const nodes=j.nodes.map(n=>({name:typeof n.name==='string'?n.name.slice(0,100):'',t:vector(n.translation,3,[0,0,0]),q:vector(n.rotation,4,[0,0,0,1]),s:vector(n.scale,3,[1,1,1]),matrix:n.matrix?vector(n.matrix,16,identity()):null,children:n.children||[],mesh:n.mesh,skin:n.skin,parent:-1}));
 for(let i=0;i<nodes.length;i++)for(const child of nodes[i].children){if(!Number.isInteger(child)||!nodes[child]||nodes[child].parent!==-1)fail('Hierarquia GLB inválida.');nodes[child].parent=i;}
 const order=[],seen=new Set();function visit(i){if(seen.has(i))fail('Hierarquia GLB circular.');seen.add(i);order.push(i);for(const ch of nodes[i].children)visit(ch);}nodes.forEach((n,i)=>{if(n.parent===-1)visit(i);});if(order.length!==nodes.length)fail('Hierarquia GLB circular.');
 const scene=j.scenes?.[j.scene??0]?.nodes||nodes.map((n,i)=>n.parent===-1?i:-1).filter(i=>i>=0),visible=new Set();function show(i){if(!nodes[i]||visible.has(i))return;visible.add(i);nodes[i].children.forEach(show);}scene.forEach(show);
 const skins=(j.skins||[]).map(s=>{if(!Array.isArray(s.joints)||!s.joints.length||s.joints.length>256||s.joints.some(i=>!nodes[i]))fail('Esqueleto GLB incompatível.');const a=s.inverseBindMatrices===undefined?null:accessor(s.inverseBindMatrices);if(a&&(a.count!==s.joints.length||a.size!==16))fail('Matrizes de esqueleto inválidas.');return {joints:s.joints,bind:s.joints.map((_,i)=>a?a.data.slice(i*16,i*16+16):identity())};});
 const primitives=[];let totalV=0,totalT=0;
 for(const i of visible){const n=nodes[i];if(n.mesh===undefined)continue;const mesh=j.meshes[n.mesh];if(!mesh||!Array.isArray(mesh.primitives))fail('Malha GLB inválida.');
 for(const p of mesh.primitives){if((p.mode??4)!==4||p.targets?.length||p.extensions?.KHR_draco_mesh_compression)fail('Exporta triângulos sem compressão nem morph targets.');const a=p.attributes||{},pos=accessor(a.POSITION);if(pos.size!==3)fail('Posições GLB inválidas.');const get=(key,size)=>a[key]===undefined?null:accessor(a[key]);let normals=get('NORMAL'),uv=get('TEXCOORD_0'),color=get('COLOR_0'),joints=get('JOINTS_0'),weights=get('WEIGHTS_0');if([normals,uv,color,joints,weights].some(x=>x&&x.count!==pos.count)||normals&&normals.size!==3||uv&&uv.size!==2||color&&![3,4].includes(color.size)||joints&&joints.size!==4||weights&&weights.size!==4)fail('Atributos de malha incompatíveis.');
 const idx=p.indices===undefined?Array.from({length:pos.count},(_,i)=>i):Array.from(accessor(p.indices).data);if(idx.length%3||idx.some(k=>!Number.isInteger(k)||k<0||k>=pos.count))fail('Índices GLB inválidos.');totalV+=pos.count;totalT+=idx.length/3;if(totalV>MAX_VERTICES||totalT>MAX_TRIANGLES)fail('Modelo demasiado complexo; máximo 80 mil vértices e 120 mil triângulos.');
 const skin=n.skin===undefined?null:skins[n.skin];if(n.skin!==undefined&&(!skin||!joints||!weights||Array.from(joints.data).some(k=>!Number.isInteger(k)||k<0||k>=skin.joints.length)))fail('Pesos de esqueleto inválidos.');
 if(!normals){const data=new Float32Array(pos.count*3);for(let k=0;k<idx.length;k+=3){const [i0,i1,i2]=idx.slice(k,k+3).map(v=>v*3),a=pos.data,b=[a[i1]-a[i0],a[i1+1]-a[i0+1],a[i1+2]-a[i0+2]],c=[a[i2]-a[i0],a[i2+1]-a[i0+1],a[i2+2]-a[i0+2]],v=[b[1]*c[2]-b[2]*c[1],b[2]*c[0]-b[0]*c[2],b[0]*c[1]-b[1]*c[0]];for(const x of [i0,i1,i2])for(let q=0;q<3;q++)data[x+q]+=v[q];}normals={data,size:3,count:pos.count};}
 const material=j.materials?.[p.material]||{},pbr=material.pbrMetallicRoughness||{},texture=pbr.baseColorTexture;if(texture&&((texture.texCoord||0)!==0||!uv))fail('Texturas devem usar TEXCOORD_0.');const source=texture?j.textures?.[texture.index]?.source:undefined;if(texture&&!j.images?.[source])fail('Textura GLB inválida.');
 primitives.push({node:i,pos:pos.data,normal:normals.data,uv:uv?.data,color:color?.data,colorSize:color?.size||0,idx,skin,joints:joints?.data,weights:weights?.data,material:{base:vector(pbr.baseColorFactor,4,[1,1,1,1]),source,alpha:material.alphaMode||'OPAQUE',cutoff:material.alphaCutoff??.5,unlit:!!material.extensions?.KHR_materials_unlit}});
 }}
 if(!primitives.length)fail('O GLB não contém uma malha visível.');
 const animations=(j.animations||[]).slice(0,64).map((a,i)=>{let duration=0;const channels=[];for(const ch of a.channels||[]){const node=ch.target?.node,path=ch.target?.path;if(!nodes[node]||nodes[node].matrix||!['translation','rotation','scale'].includes(path))continue;const s=a.samplers?.[ch.sampler];if(!s)fail('Animação GLB inválida.');const input=accessor(s.input),out=accessor(s.output),size=path==='rotation'?4:3,interp=s.interpolation||'LINEAR',mult=interp==='CUBICSPLINE'?3:1;if(input.size!==1||out.size!==size||out.count!==input.count*mult||!['LINEAR','STEP','CUBICSPLINE'].includes(interp)||input.data[0]<0||input.data.some((v,i)=>i>0&&v<=input.data[i-1]))fail('Animação GLB incompatível.');duration=Math.max(duration,input.data[input.count-1]);channels.push({node,path,input:input.data,output:out.data,size,interp});}return {name:typeof a.name==='string'?a.name.slice(0,80):'Animação '+(i+1),duration,channels};}).filter(a=>a.channels.length);
 const images=(j.images||[]).map(im=>{const v=view(im.bufferView);return {bytes:new Uint8Array(bin.buffer,bin.byteOffset+(v.byteOffset||0),v.byteLength),mime:im.mimeType};});
 const model={nodes,order,skins,primitives,animations,images,fit:null};const rest=pose(model,-1,0);let min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity];for(const p of primitives){const a=geometry(p,rest,null,false);for(let k=0;k<a.length;k+=12)for(let q=0;q<3;q++){min[q]=Math.min(min[q],a[k+q]);max[q]=Math.max(max[q],a[k+q]);}}
 const span=Math.max(max[1]-min[1],(max[0]-min[0])*.68,(max[2]-min[2])*.68);if(!Number.isFinite(span)||span<1e-7)fail('Dimensões GLB inválidas.');model.fit={center:[(min[0]+max[0])/2,min[1],(min[2]+max[2])/2],scale:2.28/span};return model;
}
function sample(c,t){
 const a=c.input,n=a.length,s=c.size,m=c.interp==='CUBICSPLINE'?3:1,at=(i,k=0)=>Array.from(c.output.slice((i*m+(m===3?1+k:0))*s,(i*m+(m===3?1+k:0))*s+s));
 if(t<=a[0])return at(0);if(t>=a[n-1])return at(n-1);let l=0,r=n-1;while(r-l>1){const mid=(r+l)>>1;if(a[mid]<=t)l=mid;else r=mid;}
 const f=(t-a[l])/(a[r]-a[l]),p=at(l),q=at(r);let res;if(c.interp==='STEP')res=p;else if(c.interp==='CUBICSPLINE'){const u2=f*f,u3=u2*f,d=a[r]-a[l],out=at(l,1),incoming=at(r,-1);res=p.map((v,i)=>(2*u3-3*u2+1)*v+(u3-2*u2+f)*out[i]*d+(-2*u3+3*u2)*q[i]+(u3-u2)*incoming[i]*d);}else {const sign=c.path==='rotation'&&p.reduce((v,x,i)=>v+x*q[i],0)<0?-1:1;res=p.map((v,i)=>v*(1-f)+q[i]*f*sign);}return c.path==='rotation'?norm(res):res;
}
function pose(model,clip,t){const tr=model.nodes.map(n=>({t:n.t,q:n.q,s:n.s})),a=model.animations[clip];if(a){const time=a.duration>0?t%a.duration:0;for(const c of a.channels)tr[c.node][({translation:'t',rotation:'q',scale:'s'})[c.path]]=sample(c,time);}const world=[];for(const i of model.order){const n=model.nodes[i],p=tr[i],local=n.matrix||trs(p.t,p.q,p.s);world[i]=n.parent===-1?local:mul(world[n.parent],local);}return world;}
function geometry(p,world,fit=null,expanded=true){
 const matrices=p.skin?p.skin.joints.map((j,i)=>mul(world[j],p.skin.bind[i])):null,n=p.pos.length/3,vertices=new Float32Array(n*12);
 for(let i=0;i<n;i++){const j=i*3,base=i*12,x=p.pos[j],y=p.pos[j+1],z=p.pos[j+2],nx=p.normal[j],ny=p.normal[j+1],nz=p.normal[j+2];let a,b;
 if(matrices){a=[0,0,0];b=[0,0,0];let sum=0;for(let k=0;k<4;k++){const w=p.weights[i*4+k];if(w<=0)continue;const m=matrices[p.joints[i*4+k]],v=point(m,x,y,z),d=point(m,nx,ny,nz,0);sum+=w;for(let q=0;q<3;q++){a[q]+=w*v[q];b[q]+=w*d[q];}}if(sum<1e-9){a=point(world[p.node],x,y,z);b=point(world[p.node],nx,ny,nz,0);}else if(Math.abs(sum-1)>1e-5)a=a.map(v=>v/sum);}
 else {a=point(world[p.node],x,y,z);b=point(world[p.node],nx,ny,nz,0);}if(fit)a=a.map((v,q)=>(v-fit.center[q])*fit.scale+.062*(q===1?1:0));vertices.set(a,base);vertices.set(norm(b),base+3);vertices[base+6]=p.uv?.[i*2]||0;vertices[base+7]=p.uv?.[i*2+1]||0;for(let q=0;q<4;q++)vertices[base+8+q]=q<p.colorSize?p.color[i*p.colorSize+q]:1;}
 if(!expanded)return vertices;
 const out=new Float32Array(p.idx.length*12);p.idx.forEach((i,k)=>out.set(vertices.subarray(i*12,i*12+12),k*12));return out;
}
function shader(gl,type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){const msg=gl.getShaderInfoLog(s);gl.deleteShader(s);fail(msg||'Shader GLB indisponível.');}return s;}
function image(im){return new Promise((resolve,reject)=>{const url=URL.createObjectURL(new Blob([im.bytes],{type:im.mime})),img=new Image();img.onload=()=>{URL.revokeObjectURL(url);if(img.width>4096||img.height>4096)reject(Error('Textura demasiado grande; máximo 4096 px.'));else resolve(img);};img.onerror=()=>{URL.revokeObjectURL(url);reject(Error('Não foi possível ler uma textura incorporada.'));};img.src=url;});}
/* Rigid hand attachments. Equipment comes from the existing inventory layout.
   Geometry is original, lightweight and deliberately generic; the imported GLB is never mutated. */
const handName=(n,side)=>{const s=String(n||'').toLowerCase().replace(/[^a-z0-9]/g,'');return side==='right'?/^(?:mixamorig)?(?:righthand|handright|handr|rhand|wrist_r|wristr|rightwrist)$/.test(s):/^(?:mixamorig)?(?:lefthand|handleft|handl|lhand|wristl|leftwrist)$/.test(s);};
function handIndex(model,anchors,side){
 const v=anchors?.[side];if(Number.isInteger(v)&&v>=0&&model.nodes[v])return v;
 return model.nodes.findIndex(n=>handName(n.name,side));
}
function gearShape(item){
 const name=String(item?.name||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),type=String(item?.type||'').toLowerCase();
 if(type==='escudo'||/\b(escudo|broquel|shield)\b/.test(name))return 'shield';
 if(/\b(arco|besta|bow|crossbow|lanca|spear|alabarda|halberd|montante|espada[oã]o|greatsword)\b/.test(name))return null;
 if(/\b(adaga|dagger|punhal|faca)\b/.test(name))return 'dagger';
 if(/\b(espada|sabre|katana|rapieira|sword|florete)\b/.test(name))return 'sword';
 if(/\b(machado|axe)\b/.test(name))return 'axe';
 if(/\b(cajado|staff|varinha|wand|bordao)\b/.test(name))return 'staff';
 if(/\b(maca|martelo|clava|mace|hammer|club)\b/.test(name))return 'mace';
 return null;
}
function equipmentPlan(model,character,anchors={}){
 const layout=window.GrimorioEquipment?.layout(character);if(!layout)return {visible:[],missing:[],other:0};
 const visible=[],missing=[],seen=new Set();let other=0;
 for(const [side,index] of Object.entries(layout.slots)){
  if(seen.has(index))continue;seen.add(index);const item=character?.items?.[index];if(!item)continue;
  if(side!=='right'&&side!=='left'){other++;continue;}
  const actualSide=layout.assignments.get(index)==='both'?'right':side;
  const shape=gearShape(item),node=handIndex(model,anchors,actualSide);
  if(!shape||node<0){missing.push({name:String(item.name||'Artigo'),reason:!shape?'sem modelo visual compatível':'sem ponto de ligação'});continue;}
  visible.push({name:String(item.name||'Artigo'),side:actualSide,node,shape,twoHand:layout.assignments.get(index)==='both'});
 }
 return {visible,missing,other};
}
function equipmentText(plan,compact=false){
 if(!plan)return 'Equipamento 3D disponível nos avatares GLB com pontos de ligação.';
 if(compact){const hidden=plan.missing.length+plan.other;return (plan.visible.length?plan.visible.length+' equipamento(s) 3D visível(is)':'Sem equipamento de mão visível')+(hidden?' · '+hidden+' sem modelo 3D':'')+'.';}
 const shown=plan.visible.map(v=>v.name+(v.twoHand?' (uma mão na pré-visualização)':''));
 const parts=[shown.length?'Visível: '+shown.join(' · ')+' (modelos genéricos).':'Nenhum equipamento de mão visível.'];
 if(plan.missing.length)parts.push(plan.missing.map(v=>v.name+' — '+v.reason).join(' · ')+'.');
 if(plan.other)parts.push(plan.other+' peça(s) de outras posições ainda sem modelo 3D.');
 return parts.join(' ');
}
const sub3=(a,b)=>a.map((v,i)=>v-b[i]),cross3=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot3=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
const gearMeshes=new Map();
function gearMesh(shape){
 if(gearMeshes.has(shape))return gearMeshes.get(shape);
 const a=[],metal=[.76,.81,.82],edge=[.92,.94,.89],dark=[.33,.39,.42],brass=[.77,.55,.24],leather=[.26,.14,.075],wood=[.45,.26,.12];
 const tri=(p,q,r,c)=>{const n=norm(cross3(sub3(q,p),sub3(r,p)));for(const v of [p,q,r])a.push(...v,...n,0,0,...c,1);};
 const quad=(p,q,r,s,c)=>{tri(p,q,r,c);tri(p,r,s,c);};
 function box(x,y,z,w,h,d,c){const v=[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]].map(p=>[x+p[0]*w/2,y+p[1]*h/2,z+p[2]*d/2]);for(const f of [[0,3,2,1],[4,5,6,7],[0,1,5,4],[3,7,6,2],[0,4,7,3],[1,2,6,5]])quad(...f.map(i=>v[i]),c);}
 function cylinder(y0,y1,r0,r1,c,n=12){for(let i=0;i<n;i++){const t=2*Math.PI*i/n,u=2*Math.PI*(i+1)/n,p=[r0*Math.cos(t),y0,r0*Math.sin(t)],q=[r0*Math.cos(u),y0,r0*Math.sin(u)],r=[r1*Math.cos(u),y1,r1*Math.sin(u)],s=[r1*Math.cos(t),y1,r1*Math.sin(t)];quad(p,s,r,q,c);tri([0,y0,0],p,q,c);tri([0,y1,0],r,s,c);}}
 function prism(poly,depth,front,trim){if(poly.reduce((s,v,i)=>{const q=poly[(i+1)%poly.length];return s+v[0]*q[1]-q[0]*v[1];},0)<0)poly=poly.slice().reverse();const p=poly.map(([x,y])=>[x,y,depth/2]),q=poly.map(([x,y])=>[x,y,-depth/2]);const center=[poly.reduce((s,v)=>s+v[0],0)/poly.length,poly.reduce((s,v)=>s+v[1],0)/poly.length];for(let i=0;i<p.length;i++){let j=(i+1)%p.length;tri([...center,depth/2],p[i],p[j],front);tri([...center,-depth/2],q[j],q[i],front);quad(p[i],q[i],q[j],p[j],trim);}}
 if(shape==='shield'){
  const outline=[[-.24,.26],[-.13,.32],[.13,.32],[.24,.26],[.22,-.14],[0,-.36],[-.22,-.14]];
  prism(outline,.05,brass,dark);prism(outline.map(([x,y])=>[x*.88,y*.88]),.09,[.20,.31,.24],metal);
  box(0,.01,.054,.035,.43,.018,brass);box(0,.045,.054,.26,.035,.018,brass);
  prism([[-.055,0],[0,.065],[.055,0],[0,-.065]],.13,metal,brass);
 }else if(shape==='sword'||shape==='dagger'){
  const end=shape==='dagger'?.42:.89,w=shape==='dagger'?.055:.067;
  cylinder(-.11,.095,.025,.025,leather);for(let y=-.09;y<.09;y+=.033)cylinder(y,y+.009,.028,.028,brass,10);
  cylinder(-.15,-.11,.035,.027,brass);box(0,.106,0,.24,.035,.048,brass);
  // Four bevelled faces of the blade and tapered point.
  const rings=[[[ -w,.13,0],[0,.13,.024],[w,.13,0],[0,.13,-.024]],[[ -w*.76,end-.13,0],[0,end-.13,.015],[w*.76,end-.13,0],[0,end-.13,-.015]]];
  for(let i=0;i<4;i++){const j=(i+1)%4;quad(rings[0][i],rings[0][j],rings[1][j],rings[1][i],i%2?edge:metal);tri(rings[1][i],rings[1][j],[0,end,0],i%2?edge:metal);}
 }else if(shape==='staff'){
  cylinder(-.48,.67,.029,.035,wood);for(const y of [-.47,-.12,.11,.62])cylinder(y,y+.037,.04,.04,brass);
  cylinder(.67,.77,.048,.067,brass);cylinder(.77,.91,.067,0,[.40,.73,.77],8);
 }else if(shape==='axe'){
  cylinder(-.21,.48,.029,.023,wood);cylinder(.40,.48,.036,.036,brass);
  prism([[-.012,.47],[.10,.55],[.23,.54],[.26,.43],[.19,.25],[.08,.32],[-.012,.36]],.052,metal,dark);
  prism([[-.042,.45],[-.10,.48],[-.10,.35],[-.042,.36]],.045,dark,metal);
 }else if(shape==='mace'){
  cylinder(-.18,.42,.029,.024,wood);cylinder(-.2,-.16,.038,.038,brass);cylinder(.34,.58,.087,.087,dark,10);
  for(let i=0;i<6;i++){const t=i*Math.PI/3;box(.07*Math.cos(t),.46,.07*Math.sin(t),.065,.24,.065,metal);}
  cylinder(.58,.65,.075,.015,brass);
 }
 const mesh=new Float32Array(a);gearMeshes.set(shape,mesh);return mesh;
}
// Establish the display axes using the relaxed first animation pose (or rest pose).
// The delta between current and reference node bases then carries the object with the hand.
function gearBinding(model,entry){
 const ref=pose(model,model.animations.length?0:-1,0)[entry.node],basis=[norm(Array.from(ref.slice(0,3))),norm(Array.from(ref.slice(4,7))),norm(Array.from(ref.slice(8,11)))];
 const sign=entry.side==='right'?-1:1;
 const front=[0,0,1],up=[0,1,0];
 const y=entry.shape==='shield'?up:entry.shape==='staff'?norm([sign*.16,.98,.12]):norm([sign*.72,.60,.34]);
 const x=norm(cross3(y,front)),z=norm(cross3(x,y));
 const local=v=>basis.map(b=>dot3(v,b));
 const node=model.nodes[entry.node],finger=node.children?.map(i=>model.nodes[i]).find(n=>/middle.?0?1|middle1/i.test(n.name));
 const length=finger?Math.hypot(...finger.t)*model.fit.scale:.145;
 const center=[0,Math.max(.035,Math.min(.10,length*.62)),.026]; // from wrist into palm (normalised size)
 const delta=entry.shape==='shield'?local([sign*.018,.065,.115]):local([0,0,.022]);
 return {...entry,axes:[local(x),local(y),local(z)],center:center.map((v,i)=>v+delta[i]),mesh:gearMesh(entry.shape)};
}
function attachmentGeometry(binding,model,world){
 const m=world[binding.node];if(!m)return new Float32Array(0);
 const bases=[norm(Array.from(m.slice(0,3))),norm(Array.from(m.slice(4,7))),norm(Array.from(m.slice(8,11)))];
 const direction=v=>[0,1,2].map(q=>bases.reduce((s,b,i)=>s+b[q]*v[i],0));
 const origin=Array.from(m.slice(12,15),(v,q)=>(v-model.fit.center[q])*model.fit.scale+(q===1?.062:0));
 const off=direction(binding.center),axes=binding.axes.map(direction),out=new Float32Array(binding.mesh.length);
 const turn=v=>[0,1,2].map(q=>axes.reduce((s,b,i)=>s+b[q]*v[i],0));
 for(let k=0;k<out.length;k+=12){const p=turn(binding.mesh.subarray(k,k+3)),n=norm(turn(binding.mesh.subarray(k+3,k+6)));out.set(p.map((v,q)=>v+origin[q]+off[q]),k);out.set(n,k+3);out.set(binding.mesh.subarray(k+6,k+12),k+6);}
 return out;
}

async function create(canvas,model,options={}){
 const gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false});if(!gl)fail('A importação GLB necessita de WebGL.');
 const vs=shader(gl,gl.VERTEX_SHADER,'attribute vec3 p; attribute vec3 n; attribute vec2 uv; attribute vec4 col; uniform float yaw,pitch,dist,aspect; varying vec2 vUV; varying vec3 vNorm; varying vec4 vCol; void main(){float c=cos(yaw),s=sin(yaw),cp=cos(pitch),sp=sin(pitch);float x=c*p.x-s*p.z;float z=s*p.x+c*p.z;float y=cp*(p.y-1.10)-sp*z;float depth=dist-(sp*(p.y-1.10)+cp*z);gl_Position=vec4(2.4*x/aspect,2.4*y,1.02020202*depth-.20202020,depth);vUV=uv;vNorm=n;vCol=col;}');
 const fs=shader(gl,gl.FRAGMENT_SHADER,'precision mediump float; varying vec2 vUV; varying vec3 vNorm; varying vec4 vCol; uniform sampler2D tex; uniform vec4 base; uniform float useTex,unlit,alphaMode,cutoff; void main(){vec4 c=base*vCol; if(useTex>0.5)c*=texture2D(tex,vUV); if(alphaMode>0.5&&alphaMode<1.5&&c.a<cutoff)discard; if(alphaMode<1.5)c.a=1.0; vec3 n=normalize(vNorm);float light=0.48+0.55*max(0.0,dot(n,normalize(vec3(-0.65,0.95,1.0))))+0.18*max(0.0,dot(n,normalize(vec3(0.65,0.1,-0.6))));gl_FragColor=vec4(c.rgb*mix(light,1.0,unlit),c.a);}');
 const program=gl.createProgram();gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);gl.deleteShader(vs);gl.deleteShader(fs);if(!gl.getProgramParameter(program,gl.LINK_STATUS))fail('Não foi possível ligar o programa GLB.');
 const u=Object.fromEntries(['yaw','pitch','dist','aspect','tex','base','useTex','unlit','alphaMode','cutoff'].map(k=>[k,gl.getUniformLocation(program,k)])),at=Object.fromEntries(['p','n','uv','col'].map(k=>[k,gl.getAttribLocation(program,k)]));
 const ext=gl.getExtension('OES_element_index_uint'),textures=new Map(),resources=[];let disposed=false,attachmentRows=[],currentPlan=null;
 function cleanup(){for(const r of attachmentRows)gl.deleteBuffer(r.vbo);attachmentRows=[];for(const b of resources){gl.deleteBuffer(b.vbo);gl.deleteBuffer(b.ibo);}for(const t of textures.values())gl.deleteTexture(t);gl.deleteProgram(program);}
 function buffers(p,staticData=null){const max=p.pos.length/3,wide=max>65535;if(wide&&!ext)fail('Esta malha necessita de índices de 32 bits.');const vbo=gl.createBuffer(),ibo=gl.createBuffer();const row={p,vbo,ibo,count:p.idx.length,type:wide?gl.UNSIGNED_INT:gl.UNSIGNED_SHORT,staticData};resources.push(row);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ibo);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,wide?new Uint32Array(p.idx):new Uint16Array(p.idx),gl.STATIC_DRAW);return row;}
 try{
 const white=gl.createTexture();textures.set(-1,white);gl.bindTexture(gl.TEXTURE_2D,white);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([255,255,255,255]));gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
 const used=[...new Set(model.primitives.map(p=>p.material.source).filter(i=>i!==undefined))];
 for(const i of used){const img=await image(model.images[i]),t=gl.createTexture();textures.set(i,t);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);}
 for(const p of model.primitives)buffers(p);
 // Optional pedestal uses the original local mesh; no model data is modified.
 const engine=window.GrimorioAvatarEngine,baseModel=engine.makeModel('guardiao'),full=engine.triangles({...baseModel,legs:[],torso:[],head:[],arm:[],cape:[]},0,false,true),data=new Float32Array(full.length*36);let k=0;
 for(const f of full)for(const v of [f.a,f.b,f.c]){data.set(v,k);data.set([0,1,0,0,0,...f.col,1],k+3);k+=12;}
 const floor=buffers({pos:new Float32Array(full.length*9),idx:Array.from({length:full.length*3},(_,i)=>i),material:{base:[1,1,1,1],alpha:'OPAQUE',unlit:true}},data);
 gl.useProgram(program);gl.uniform1i(u.tex,0);gl.enable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);gl.clearColor(0,0,0,0);
 let state={yaw:-.34,pitch:.10,distance:5,motion:options.motion!==false,orbit:false,pedestal:options.pedestal!==false,clip:clamp(Number(options.clip)||0,0,Math.max(0,model.animations.length-1))},frame=0,last=0,time=0,dirty=true,meshDirty=true,suspended=false;
 function schedule(){if(!disposed&&!suspended&&!frame)frame=requestAnimationFrame(loop);}
 function resize(){const r=canvas.getBoundingClientRect(),d=Math.min(window.devicePixelRatio||1,1.5),w=Math.max(1,Math.min(1100,Math.round(r.width*d))),h=Math.max(1,Math.min(1100,Math.round(r.height*d)));if(w!==canvas.width||h!==canvas.height){canvas.width=w;canvas.height=h;dirty=true;}schedule();}
 function bindRow(row,world){gl.bindBuffer(gl.ARRAY_BUFFER,row.vbo);if(meshDirty||!row.uploaded){gl.bufferData(gl.ARRAY_BUFFER,row.staticData||geometry(row.p,world,model.fit,false),row.staticData?gl.STATIC_DRAW:gl.DYNAMIC_DRAW);row.uploaded=true;}for(const [name,size,off] of [['p',3,0],['n',3,12],['uv',2,24],['col',4,32]]){gl.enableVertexAttribArray(at[name]);gl.vertexAttribPointer(at[name],size,gl.FLOAT,false,48,off);}gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,row.ibo);const m=row.p.material,tx=textures.get(m.source);gl.bindTexture(gl.TEXTURE_2D,tx||textures.get(-1));gl.uniform1f(u.useTex,tx?1:0);gl.uniform4fv(u.base,m.base);gl.uniform1f(u.unlit,m.unlit?1:0);gl.uniform1f(u.alphaMode,m.alpha==='BLEND'?2:m.alpha==='MASK'?1:0);gl.uniform1f(u.cutoff,m.cutoff??.5);gl.drawElements(gl.TRIANGLES,row.count,row.type,0);}
 function setEquipment(character,anchors){for(const r of attachmentRows)gl.deleteBuffer(r.vbo);attachmentRows=[];currentPlan=equipmentPlan(model,character,anchors);for(const entry of currentPlan.visible){const binding=gearBinding(model,entry);attachmentRows.push({binding,vbo:gl.createBuffer(),count:binding.mesh.length/12});}dirty=meshDirty=true;schedule();return currentPlan;}
 function drawAttachments(world){for(const row of attachmentRows){gl.bindBuffer(gl.ARRAY_BUFFER,row.vbo);if(meshDirty||!row.uploaded){gl.bufferData(gl.ARRAY_BUFFER,attachmentGeometry(row.binding,model,world),gl.DYNAMIC_DRAW);row.uploaded=true;}for(const [name,size,off] of [['p',3,0],['n',3,12],['uv',2,24],['col',4,32]]){gl.enableVertexAttribArray(at[name]);gl.vertexAttribPointer(at[name],size,gl.FLOAT,false,48,off);}gl.bindTexture(gl.TEXTURE_2D,textures.get(-1));gl.uniform1f(u.useTex,0);gl.uniform4fv(u.base,[1,1,1,1]);gl.uniform1f(u.unlit,0);gl.uniform1f(u.alphaMode,0);gl.uniform1f(u.cutoff,.5);gl.drawArrays(gl.TRIANGLES,0,row.count);}}
 setEquipment(options.character,options.anchors);
 function loop(now){frame=0;if(disposed||suspended)return;const moving=state.motion&&model.animations.length;if(last&&now-last<32&&(moving||state.orbit)){schedule();return;}try{const dt=last?Math.min(.10,(now-last)/1000):0;last=now;if(moving){time+=dt;dirty=meshDirty=true;}if(state.orbit){state.yaw=(state.yaw+dt*.32)%(Math.PI*2);dirty=true;}if(dirty){gl.viewport(0,0,canvas.width,canvas.height);gl.useProgram(program);gl.uniform1f(u.yaw,state.yaw);gl.uniform1f(u.pitch,state.pitch);gl.uniform1f(u.dist,state.distance);gl.uniform1f(u.aspect,canvas.width/canvas.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);const world=meshDirty?pose(model,state.motion||options.freezeClip?state.clip:-1,time):null;gl.disable(gl.BLEND);gl.depthMask(true);if(state.pedestal)bindRow(floor,world);for(const row of resources)if(row!==floor&&row.p.material.alpha!=='BLEND')bindRow(row,world);drawAttachments(world);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);for(const row of resources)if(row!==floor&&row.p.material.alpha==='BLEND')bindRow(row,world);gl.depthMask(true);gl.disable(gl.BLEND);dirty=meshDirty=false;}if(moving||state.orbit)schedule();else last=0;}catch(e){suspended=true;options.onError?.(e);}}
 let observer=null;if(typeof ResizeObserver==='function'){observer=new ResizeObserver(resize);observer.observe(canvas);}else window.addEventListener('resize',resize);
 function visibility(){suspended=document.hidden;if(suspended){cancelAnimationFrame(frame);frame=0;last=0;}else{dirty=true;resize();}}
 function lost(e){e.preventDefault();suspended=true;cancelAnimationFrame(frame);frame=0;options.onError?.(Error('O contexto gráfico foi interrompido.'));}
 document.addEventListener('visibilitychange',visibility);canvas.addEventListener('webglcontextlost',lost);resize();
 return {kind:'GLB',setEquipment,getEquipment:()=>currentPlan,clips:model.animations.map(a=>a.name),setClip(i){state.clip=clamp(Number(i)||0,0,Math.max(0,model.animations.length-1));time=0;dirty=meshDirty=true;schedule();},setMotion(v){state.motion=!!v;time=0;dirty=meshDirty=true;schedule();},setPedestal(v){state.pedestal=!!v;dirty=true;schedule();},setOrbit(v){state.orbit=!!v;dirty=true;schedule();},rotate(x,y=0){state.yaw=(state.yaw+x)%(Math.PI*2);state.pitch=clamp(state.pitch+y,-.42,.65);dirty=true;schedule();},zoom(f){state.distance=clamp(state.distance*f,3.8,7.5);dirty=true;schedule();},reset(){state.yaw=-.34;state.pitch=.10;state.distance=5;dirty=true;schedule();},dispose(){if(disposed)return;disposed=true;cancelAnimationFrame(frame);observer?.disconnect();if(!observer)window.removeEventListener('resize',resize);document.removeEventListener('visibilitychange',visibility);canvas.removeEventListener('webglcontextlost',lost);cleanup();}};
 }catch(e){cleanup();throw e;}
}
window.GrimorioGLB=Object.freeze({LIMIT,parse,decode,encode,pose,geometry,create,equipmentPlan,equipmentText,gearBinding,attachmentGeometry,handIndex});
})();
