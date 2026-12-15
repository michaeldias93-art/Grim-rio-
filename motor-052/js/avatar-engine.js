/* Grimório — original lightweight WebGL avatar engine, no network dependencies.
   Geometry, shading and articulation are generated locally. */
(()=>{
'use strict';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), TAU=Math.PI*2;
const palette={
 guardiao:{cloth:'#264f3f',trim:'#c7a263',armor:'#83929a',dark:'#333f45',leather:'#49352a',skin:'#bd8964',hair:'#493124',eyes:'#83bfab'},
 explorador:{cloth:'#49765a',trim:'#c9b078',armor:'#816142',dark:'#493b30',leather:'#5d4731',skin:'#c69877',hair:'#d8bc85',eyes:'#a1d9a6'},
 arcanista:{cloth:'#42385f',trim:'#d2b37c',armor:'#73627e',dark:'#383146',leather:'#372c4a',skin:'#ae7959',hair:'#c9c4c0',eyes:'#b8b2f6'}
};
const presets=Object.freeze([{id:'guardiao',name:'Guardião'},{id:'explorador',name:'Explorador'},{id:'arcanista',name:'Arcanista'}]);
function rgb(hex){return [1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255);}
function norm(v){const l=Math.hypot(...v)||1;return v.map(n=>n/l);}
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]], sub=(a,b)=>a.map((n,i)=>n-b[i]);
const dot=(a,b)=>a.reduce((s,n,i)=>s+n*b[i],0);
function transform(x=0,y=0,z=0,rx=0,ry=0,rz=0){
 const a=Math.cos(rx),b=Math.sin(rx),c=Math.cos(ry),d=Math.sin(ry),e=Math.cos(rz),f=Math.sin(rz);
 // Rz * Ry * Rx; row major affine matrix.
 return [e*c,e*d*b-f*a,e*d*a+f*b,x,f*c,f*d*b+e*a,f*d*a-e*b,y,-d,c*b,c*a,z];
}
const ID=transform();
function combine(a,b){
 const t=[];
 for(let i=0;i<3;i++){for(let j=0;j<3;j++)t[i*4+j]=a[i*4]*b[j]+a[i*4+1]*b[4+j]+a[i*4+2]*b[8+j];t[i*4+3]=a[i*4]*b[3]+a[i*4+1]*b[7]+a[i*4+2]*b[11]+a[i*4+3];}
 return t;
}
function point(m,v){return [m[0]*v[0]+m[1]*v[1]+m[2]*v[2]+m[3],m[4]*v[0]+m[5]*v[1]+m[6]*v[2]+m[7],m[8]*v[0]+m[9]*v[1]+m[10]*v[2]+m[11]];}
function face(mesh,a,b,c){if(Math.hypot(...cross(sub(b,a),sub(c,a)))>1e-8)mesh.push([a,b,c]);}
function lathe(rings,n=10){
 const mesh=[], rows=rings.map(([y,rx,rz])=>Array.from({length:n},(_,i)=>{const a=TAU*(i+.5)/n;return [rx*Math.cos(a),y,rz*Math.sin(a)];}));
 for(let i=0;i<rows.length-1;i++)for(let j=0;j<n;j++){const k=(j+1)%n;face(mesh,rows[i][j],rows[i+1][j],rows[i+1][k]);face(mesh,rows[i][j],rows[i+1][k],rows[i][k]);}
 return mesh;
}
function ellipsoid(rx,ry,rz,n=10,m=6){
 return lathe(Array.from({length:m+1},(_,i)=>{const a=Math.PI*i/m;return [-ry*Math.cos(a),rx*Math.sin(a),rz*Math.sin(a)];}),n);
}
function box(w,h,d){
 const x=w/2,y=h/2,z=d/2, v=[[-x,-y,-z],[x,-y,-z],[x,y,-z],[-x,y,-z],[-x,-y,z],[x,-y,z],[x,y,z],[-x,y,z]],res=[];
 for(const ids of [[0,3,2,1],[4,5,6,7],[0,4,7,3],[1,2,6,5],[0,1,5,4],[3,7,6,2]]){face(res,v[ids[0]],v[ids[1]],v[ids[2]]);face(res,v[ids[0]],v[ids[2]],v[ids[3]]);}
 return res;
}
function ring(radius,tube,y=0,n=28){
 const res=[], p=(i,t)=>[(radius+t*tube)*Math.cos(TAU*i/n),y,(radius+t*tube)*Math.sin(TAU*i/n)];
 for(let i=0;i<n;i++){face(res,p(i,-1),p(i+1,-1),p(i+1,1));face(res,p(i,-1),p(i+1,1),p(i,1));}return res;
}
const part=(mesh,color,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>({mesh,color:rgb(color),local:transform(x,y,z,rx,ry,rz)});
const addEll=(list,c,x,y,z,rx,ry,rz,rot=0,n=10,m=6)=>list.push(part(ellipsoid(rx,ry,rz,n,m),c,x,y,z,0,0,rot));
const addBox=(list,c,x,y,z,w,h,d,rot=0)=>list.push(part(box(w,h,d),c,x,y,z,0,0,rot));
const addLathe=(list,c,x,y,z,rings,n=10)=>list.push(part(lathe(rings,n),c,x,y,z));
function makeModel(id){
 const p=palette[id]||palette.guardiao, guard=id==='guardiao', mage=id==='arcanista', scout=id==='explorador';
 const floor=[], legs=[], torso=[], head=[], arm=[], cape=[];
 addLathe(floor,'#263831',0,0,0,[[-.13,0,0],[-.13,.91,.91],[-.09,1,1],[.0,1,1],[.055,.95,.95],[.062,0,0]],32);
 floor.push(part(ring(.87,.014,.064),'#b99b62'),part(ring(.76,.009,.065),'#716a4c'));
 for(let i=0;i<8;i++){const a=i*TAU/8;floor.push(part(box(.09,.008,.035),'#c4ab70',Math.cos(a)*.815,.068,Math.sin(a)*.815,0,-a,0));}
 for(const s of [-1,1]){
  const x=s*.175;
  addLathe(legs,p.dark,x,.05,0,[[0,0,0],[.03,.115,.16],[.15,.12,.17],[.24,.105,.115],[.38,.10,.10],[.4,0,0]]);
  addEll(legs,p.leather,x,.16,.075,.119,.10,.18,0,10,5);
  addLathe(legs,p.leather,x,.29,0,[[0,0,0],[.015,.113,.11],[.31,.10,.105],[.50,.125,.12],[.52,0,0]]);
  addLathe(legs,guard?p.armor:p.cloth,x,.63,0,[[0,0,0],[.03,.12,.11],[.24,.14,.13],[.52,.149,.14],[.56,0,0]]);
  addEll(legs,guard?p.armor:p.dark,x,.69,.08,.115,.13,.07);
  addBox(legs,p.trim,x,.42,.104,.18,.035,.026);
 }
 // hips, lower tunic, fitted torso, cuirass or vest, belt and seams.
 addLathe(torso,p.cloth,0,0,0,[[-.48,0,0],[-.45,mage?.43:.30,mage?.22:.18],[-.22,.31,.19],[.03,.265,.17],[.12,0,0]],12);
 if(mage)addLathe(torso,p.cloth,0,0,0,[[-.90,0,0],[-.88,.43,.24],[-.42,.34,.19],[-.20,.31,.19],[-.18,0,0]],12);
 addLathe(torso,p.dark,0,0,0,[[-.04,0,0],[-.03,.27,.18],[.17,.23,.17],[.41,.335,.20],[.59,.37,.185],[.65,.255,.145],[.68,0,0]],12);
 addLathe(torso,guard?p.armor:p.cloth,0,0,.005,[[.11,0,0],[.12,.245,.178],[.35,.305,.212],[.52,.35,.215],[.62,.29,.17],[.65,0,0]],12);
 addLathe(torso,p.leather,0,0,0,[[-.035,0,0],[-.035,.281,.191],[.045,.281,.191],[.045,0,0]],12);
 addBox(torso,p.trim,0,.004,.198,.13,.091,.032);addBox(torso,p.dark,0,.004,.219,.064,.043,.012);
 addEll(torso,p.trim,0,.43,.221,.067,.086,.027,0,8,4);
 if(guard){for(const s of [-1,1]){addBox(torso,p.trim,s*.16,.275,.16,.22,.025,.05,s*.27);addBox(torso,p.dark,s*.16,.19,.16,.22,.025,.05,s*.27);}}
 else{for(const s of [-1,1])addBox(torso,p.trim,s*.09,.36,.19,.028,.44,.03,s*.29);}
 // cloak: narrow shoulders, broad hem; a folded mesh with two draped halves.
 const capeMesh=[];
 const caperows=[[.60,.31,-.15],[.21,.34,-.24],[-.18,.39,-.27],[-.63,.43,-.29]].map(([y,w,z])=>Array.from({length:7},(_,i)=>{const t=i/3-1;return [w*t,y,z+Math.abs(t)*.10+Math.cos(i*Math.PI)*.035];}));
 for(let r=0;r<caperows.length-1;r++)for(let i=0;i<6;i++){face(capeMesh,caperows[r][i],caperows[r+1][i],caperows[r+1][i+1]);face(capeMesh,caperows[r][i],caperows[r+1][i+1],caperows[r][i+1]);}
 cape.push(part(capeMesh,p.cloth));
 addEll(torso,p.skin,0,.69,0,.104,.145,.105);
 addLathe(torso,p.trim,0,0,0,[[.58,0,0],[.58,.18,.135],[.64,.15,.13],[.64,0,0]]);
 // Arms use the same local rig mirrored by their independent shoulder angles.
 addEll(arm,p.dark,0,-.045,0,.139,.17,.13);
 addLathe(arm,guard?p.armor:p.cloth,0,0,0,[[-.41,0,0],[-.40,.085,.09],[-.23,.104,.108],[-.06,.135,.13],[.07,.12,.12],[.10,0,0]]);
 addEll(arm,guard?p.armor:p.leather,0,.012,.008,.177,.126,.159,0,10,5);
 addLathe(arm,p.trim,0,0,0,[[-.18,0,0],[-.18,.124,.121],[-.15,.125,.12],[-.15,0,0]],10);
 addLathe(arm,p.leather,0,0,0,[[-.72,0,0],[-.71,.077,.081],[-.43,.092,.096],[-.39,.097,.097],[-.38,0,0]]);
 addLathe(arm,guard?p.armor:p.dark,0,0,0,[[-.67,0,0],[-.66,.102,.105],[-.48,.112,.115],[-.45,.09,.09],[-.44,0,0]]);
 addEll(arm,p.skin,0,-.79,.018,.081,.11,.079,0,8,5);
 // Face and hair. Front faces positive Z. Distinct test designs, not derived from portraits.
 addLathe(head,p.skin,0,0,0,[[-.20,0,0],[-.181,.111,.095],[-.11,.165,.135],[.03,.182,.148],[.15,.17,.138],[.24,.114,.10],[.269,0,0]],12);
 for(const s of [-1,1]){
  addEll(head,p.skin,s*(scout?.205:.179),.012,0,scout?.079:.042,scout?.071:.069,.046,s*(scout?-.55:.14),8,5);
  addEll(head,'#e1d6be',s*.076,.035,.131,.044,.020,.017,0,8,4);
  addEll(head,p.eyes,s*.074,.035,.144,.019,.018,.012,0,8,4);
  addEll(head,'#222322',s*.074,.035,.154,.009,.012,.006,0,6,4);
  addBox(head,p.hair,s*.076,.079,.139,.085,.019,.025,s*.15);
 }
 addEll(head,p.skin,0,-.005,.148,.038,.057,.051,0,8,5);
 addBox(head,'#785446',0,-.103,.12,.074,.016,.018);
 if(guard){
  addLathe(head,p.armor,0,0,0,[[.075,0,0],[.075,.199,.161],[.18,.19,.16],[.30,.13,.113],[.35,0,0]],12);
  addLathe(head,p.trim,0,0,0,[[.095,0,0],[.095,.197,.166],[.12,.197,.166],[.12,0,0]],12);
  for(const s of [-1,1]){addEll(head,p.dark,s*.155,-.028,0,.047,.157,.142,0,8,5);addBox(head,p.trim,s*.147,-.126,.076,.065,.045,.086);}
  addEll(head,p.cloth,0,.32,0,.068,.12,.15);
 }else{
  addLathe(head,p.hair,0,0,0,[[.085,0,0],[.085,.192,.16],[.19,.19,.166],[.285,.125,.118],[.30,0,0]],12);
  for(const s of [-1,1]){addEll(head,p.hair,s*.152,-.012,-.048,.072,scout?.22:.13,.127,s*-.12);if(mage)addEll(head,p.hair,s*.072,-.157,.09,.069,.101,.092);}
  if(scout)addBox(head,p.trim,0,.126,.157,.27,.032,.018);
  if(mage)addEll(head,p.trim,0,.165,.159,.044,.057,.019,0,8,4);
 }
 return {floor,legs,torso,head,arm,cape};
}
const light=norm([-0.65,.95,1]), fill=norm([.65,.1,-.60]);
function triangles(model,t=0,motion=true,pedestal=true){
 const out=[], wave=motion?Math.sin(t*2.15):0, slow=motion?Math.sin(t*1.05):0;
 function emit(list,parent){for(const p of list){const mat=combine(parent,p.local);for(const tri of p.mesh){const a=point(mat,tri[0]),b=point(mat,tri[1]),c=point(mat,tri[2]),n=norm(cross(sub(b,a),sub(c,a)));const lightness=.48+.45*Math.max(0,dot(n,light))+.20*Math.max(0,dot(n,fill));const col=p.color.map(v=>clamp(v*lightness+.025,0,1));out.push({a,b,c,col});}}}
 if(pedestal)emit(model.floor,ID);emit(model.legs,ID);
 const body=transform(0,1.19+wave*.033,0,0,slow*.025,slow*.012);
 emit(model.torso,body);
 emit(model.cape,combine(body,transform(0,0,0,slow*.028,0,0)));
 emit(model.head,combine(body,transform(0,.88,0,slow*.025,slow*.17,slow*.025)));
 for(const s of [-1,1])emit(model.arm,combine(body,transform(s*.36,.50,0,slow*.045,0,s*(.22+wave*.055))));
 return out;
}
function project(v,yaw,pitch,distance,aspect){
 const [x,y,z]=v, c=Math.cos(yaw),s=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch),px=c*x-s*z,zz=s*x+c*z,py=cp*(y-1.10)-sp*zz,depth=distance-(sp*(y-1.10)+cp*zz);
 return [2.4*px/(depth*aspect),2.4*py/depth,depth];
}
function compile(gl,type,src){const shader=gl.createShader(type);if(!shader)throw Error('Shader indisponível');gl.shaderSource(shader,src);gl.compileShader(shader);if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)){const e=gl.getShaderInfoLog(shader);gl.deleteShader(shader);throw Error(e||'Erro no shader');}return shader;}
function webgl(canvas){
 const gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false,preserveDrawingBuffer:false});
 if(!gl)return null;
 const vs=compile(gl,gl.VERTEX_SHADER,'attribute vec3 aPos; attribute vec3 aColor; varying vec3 vColor; uniform float yaw,pitch,dist,aspect; void main(){float c=cos(yaw),s=sin(yaw),cp=cos(pitch),sp=sin(pitch);float x=c*aPos.x-s*aPos.z;float z=s*aPos.x+c*aPos.z;float y=cp*(aPos.y-1.10)-sp*z;float depth=dist-(sp*(aPos.y-1.10)+cp*z);gl_Position=vec4(2.4*x/aspect,2.4*y,1.02020202*depth-.20202020,depth);vColor=aColor;}');
 const fs=compile(gl,gl.FRAGMENT_SHADER,'precision mediump float; varying vec3 vColor; void main(){gl_FragColor=vec4(vColor,1.0);}');
 const program=gl.createProgram();gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);gl.deleteShader(vs);gl.deleteShader(fs);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program)||'Erro no programa 3D');
 const loc=Object.fromEntries(['yaw','pitch','dist','aspect'].map(k=>[k,gl.getUniformLocation(program,k)])), p=gl.getAttribLocation(program,'aPos'), c=gl.getAttribLocation(program,'aColor'), buffer=gl.createBuffer();
 gl.useProgram(program);gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.enableVertexAttribArray(p);gl.enableVertexAttribArray(c);gl.vertexAttribPointer(p,3,gl.FLOAT,false,24,0);gl.vertexAttribPointer(c,3,gl.FLOAT,false,24,12);gl.enable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);gl.clearColor(0,0,0,0);
 return {kind:'WebGL',draw(faces,state){const data=new Float32Array(faces.length*18);let k=0;for(const f of faces)for(const v of [f.a,f.b,f.c]){data.set(v,k);data.set(f.col,k+3);k+=6;}gl.viewport(0,0,canvas.width,canvas.height);gl.useProgram(program);gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,data,gl.DYNAMIC_DRAW);gl.uniform1f(loc.yaw,state.yaw);gl.uniform1f(loc.pitch,state.pitch);gl.uniform1f(loc.dist,state.distance);gl.uniform1f(loc.aspect,canvas.width/canvas.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.drawArrays(gl.TRIANGLES,0,data.length/6);},dispose(){gl.deleteBuffer(buffer);gl.deleteProgram(program);}};
}
function software(canvas){
 const ctx=canvas.getContext('2d');if(!ctx)throw Error('O dispositivo não disponibiliza um visualizador compatível.');
 return {kind:'Canvas',draw(faces,state){const w=canvas.width,h=canvas.height,asp=w/h;const rows=faces.map(f=>{const vs=[f.a,f.b,f.c].map(v=>project(v,state.yaw,state.pitch,state.distance,asp));return {vs,depth:vs.reduce((s,v)=>s+v[2],0)/3,col:f.col};}).filter(f=>f.vs.every(v=>v[2]>.1)).sort((a,b)=>b.depth-a.depth);ctx.clearRect(0,0,w,h);for(const f of rows){ctx.beginPath();for(let i=0;i<3;i++){const v=f.vs[i],x=(v[0]+1)*w/2,y=(1-v[1])*h/2;if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y);}ctx.closePath();ctx.fillStyle='rgb('+f.col.map(v=>Math.round(v*255)).join(',')+')';ctx.fill();}},dispose(){}};
}
function create(canvas,options={}){
 let renderer;try{renderer=options.software?software(canvas):webgl(canvas);}catch(_){throw Error('Não foi possível iniciar o WebGL.');}if(!renderer)renderer=software(canvas);
 let model=makeModel(options.preset||'guardiao'), state={yaw:-.34,pitch:.10,distance:5.0,motion:options.motion!==false,orbit:false,pedestal:options.pedestal!==false}, frame=0,last=0,time=0,dirty=true,disposed=false,suspended=false,geometry=null;
 const onError=typeof options.onError==='function'?options.onError:()=>{};
 function resize(){const r=canvas.getBoundingClientRect();const ratio=Math.min(1.5,window.devicePixelRatio||1);const w=Math.max(1,Math.min(1100,Math.round(r.width*ratio))),h=Math.max(1,Math.min(1100,Math.round(r.height*ratio)));if(w!==canvas.width||h!==canvas.height){canvas.width=w;canvas.height=h;dirty=true;}schedule();}
 function schedule(){if(!disposed&&!suspended&&!frame)frame=requestAnimationFrame(loop);}
 function loop(now){frame=0;if(disposed||suspended)return;if(last&&now-last<32&&(state.motion||state.orbit)){schedule();return;}try{const dt=last?Math.min(.08,(now-last)/1000):0;last=now;if(state.motion){time+=dt;geometry=null;}if(state.orbit){state.yaw=(state.yaw+dt*.32)%TAU;dirty=true;}if(dirty||!geometry){geometry=geometry||triangles(model,time,state.motion,state.pedestal);renderer.draw(geometry,state);dirty=false;}if(state.motion||state.orbit)schedule();else last=0;}catch(e){suspended=true;onError(e);}}
 let observer=null;if(typeof ResizeObserver==='function'){observer=new ResizeObserver(resize);observer.observe(canvas);}else window.addEventListener('resize',resize);
 function visibility(){suspended=document.hidden;if(suspended){if(frame)cancelAnimationFrame(frame);frame=0;last=0;}else{dirty=true;resize();}}
 function lost(e){e.preventDefault();suspended=true;if(frame)cancelAnimationFrame(frame);frame=0;onError(Error('O motor gráfico foi interrompido. Fecha e reabre o visualizador.'));}
 document.addEventListener('visibilitychange',visibility);canvas.addEventListener('webglcontextlost',lost);resize();
 const api={kind:renderer.kind,setPreset(id){if(!palette[id])return;model=makeModel(id);geometry=null;dirty=true;schedule();},rotate(dx,dy=0){state.yaw=(state.yaw+dx)%TAU;state.pitch=clamp(state.pitch+dy,-.42,.65);dirty=true;schedule();},zoom(f){state.distance=clamp(state.distance*f,3.8,7.5);dirty=true;schedule();},reset(){state.yaw=-.34;state.pitch=.10;state.distance=5;dirty=true;schedule();},setMotion(v){state.motion=!!v;if(!v)time=0;geometry=null;dirty=true;schedule();},setOrbit(v){state.orbit=!!v;dirty=true;schedule();},setPedestal(v){state.pedestal=!!v;geometry=null;dirty=true;schedule();},dispose(){if(disposed)return;disposed=true;if(frame)cancelAnimationFrame(frame);observer?.disconnect();if(!observer)window.removeEventListener('resize',resize);document.removeEventListener('visibilitychange',visibility);canvas.removeEventListener('webglcontextlost',lost);renderer.dispose();geometry=null;},getState(){return {...state};}};
 return api;
}
window.GrimorioAvatarEngine=Object.freeze({presets,create,makeModel,triangles,project});
})();
