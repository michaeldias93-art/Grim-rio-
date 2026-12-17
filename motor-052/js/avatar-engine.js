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
const presets=Object.freeze([{id:'guardiao',name:'Guardião'},{id:'explorador',name:'Explorador'},{id:'arcanista',name:'Arcanista'},{id:'modular',name:'Avatar modular'}]);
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
function makeModel(id,appearance){
 if(id==='modular')return makeModular(appearance);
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
/* Modular body — all dimensions are visual and independent of RPG statistics. */
const raceProfiles={
 human:{skin:'#c18c69',b:1,h:1},elf:{skin:'#deb18d',b:.92,h:1.04,ear:'pointed'},
 orc:{skin:'#71945b',b:1.22,h:1.10,ear:'pointed',tusk:true},dwarf:{skin:'#c99677',b:1.24,h:.79},
 dragon:{skin:'#a74935',b:1.13,h:1.08,head:'dragon',horn:'curved',tail:'reptile',ear:'pointed'},
 tiefling:{skin:'#9b6b9f',b:1,h:1,ear:'pointed',horn:'curved',tail:'reptile'},
 halfling:{skin:'#d7aa83',b:1.02,h:.65},gnome:{skin:'#deb79c',b:.94,h:.68,ear:'pointed'},
 goliath:{skin:'#a2a3a2',b:1.25,h:1.22},aasimar:{skin:'#e3c9a0',b:1,h:1.03},
 tabaxi:{skin:'#c5a06d',b:.96,h:1.04,head:'cat',ear:'cat',tail:'cat'},
 kenku:{skin:'#41414b',b:.91,h:.90,head:'bird',ear:'none',tail:'feathers'},
 tortle:{skin:'#819568',b:1.22,h:.90,head:'turtle',ear:'none',tail:'reptile',shell:true},
 warforged:{skin:'#879093',b:1.12,h:1.06,head:'metal',ear:'none'}
};
const races=Object.keys(raceProfiles), hairStyles=['short','long','ponytail','bald','crest','braid','wavy','bun'], outfits=['adventurer','rest','swim','underwear'];
const validHex=v=>typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v);
const slider=(v,min,max,base=1)=>Number.isFinite(Number(v))&&v!==null&&v!==''?clamp(Number(v),min,max):base;
function normalizeAppearance(v={}){
 v=v&&typeof v==='object'?v:{};
 const race=races.includes(v.race)?v.race:'human', hairStyle=hairStyles.includes(v.hairStyle)?v.hairStyle:'short';
 const a={race,sex:['masculine','feminine'].includes(v.sex)?v.sex:'masculine',skin:validHex(v.skin)?v.skin:raceProfiles[race].skin,hair:validHex(v.hair)?v.hair:'#5d3925',eyes:validHex(v.eyes)?v.eyes:'#629d84',cloth:validHex(v.cloth)?v.cloth:'#285646',hairStyle,outfit:outfits.includes(v.outfit)?v.outfit:'adventurer',
 beard:['none','short','long','goatee','mustache'].includes(v.beard)?v.beard:'none',
 earType:['auto','round','pointed','cat','none'].includes(v.earType)?v.earType:'auto',
 hornsType:['auto','none','curved','straight'].includes(v.hornsType)?v.hornsType:'auto',
 tailType:['auto','none','cat','reptile','feathers'].includes(v.tailType)?v.tailType:'auto',
 customRace:typeof v.customRace==='string'?v.customRace.trim().slice(0,60):''};
 for(const k of ['height','build','shoulders','chest','waist','hips','arms','legs','nose','jaw','eyeSize','hairLength','ears','horns','mouth','brow','cheekbones','tailLength'])a[k]=slider(v[k],.65,1.35);
 return a;
}
// Smooth-profile geometry with vertex normals. Distinct from the older rigid primitives.
function smoothPart(mesh,color,x=0,y=0,z=0,rx=0,ry=0,rz=0){
 const item=part(mesh,color,x,y,z,rx,ry,rz), sums=new Map();
 for(const tri of mesh){const n=cross(sub(tri[1],tri[0]),sub(tri[2],tri[0]));for(const v of tri){let a=sums.get(v);if(!a){a=[0,0,0];sums.set(v,a);}a[0]+=n[0];a[1]+=n[1];a[2]+=n[2];}}
 item.normals=new Map([...sums].map(([v,n])=>[v,norm(n)]));return item;
}
function profileMesh(rings,n=24,warp=null){
 const mesh=[],rows=rings.map(([y,rx,rz,z0=0])=>Array.from({length:n},(_,i)=>{const a=TAU*(i+.5)/n;let v=[rx*Math.cos(a),y,z0+rz*Math.sin(a)];return warp?warp(v,a):v;}));
 for(let j=0;j<rows.length-1;j++)for(let i=0;i<n;i++){const k=(i+1)%n;face(mesh,rows[j][i],rows[j+1][i],rows[j+1][k]);face(mesh,rows[j][i],rows[j+1][k],rows[j][k]);}return mesh;
}
function smoothLathe(list,c,x,y,z,rings,n=24,warp=null,rx=0,ry=0,rz=0){list.push(smoothPart(profileMesh(rings,n,warp),c,x,y,z,rx,ry,rz));}
function smoothEll(list,c,x,y,z,rx,ry,rz,rot=0,n=16,m=9){list.push(smoothPart(ellipsoid(rx,ry,rz,n,m),c,x,y,z,0,0,rot));}
function shade(hex,k){return '#'+[1,3,5].map(i=>Math.round(clamp(parseInt(hex.slice(i,i+2),16)*k,0,255)).toString(16).padStart(2,'0')).join('');}
function tube(list,c,points,radii,n=10){
 const rows=points.map((p,i)=>{const d=norm(sub(points[Math.min(i+1,points.length-1)],points[Math.max(0,i-1)]));let u=norm(cross(d,Math.abs(d[2])>.94?[1,0,0]:[0,0,1]));let v=cross(u,d);return Array.from({length:n},(_,j)=>{const a=TAU*j/n;return p.map((x,k)=>x+radii[i]*(u[k]*Math.cos(a)+v[k]*Math.sin(a)));});}),mesh=[];
 for(let j=0;j<rows.length-1;j++)for(let i=0;i<n;i++){const k=(i+1)%n;face(mesh,rows[j][i],rows[j+1][i],rows[j+1][k]);face(mesh,rows[j][i],rows[j+1][k],rows[j][k]);}
 list.push(smoothPart(mesh,c));
}
function makeModular(source){
 const a=normalizeAppearance(source),p=raceProfiles[a.race],fem=a.sex==='feminine',skin=a.skin,hair=a.hair,cloth=a.cloth,trim='#c6a066',leather='#473127',dark='#343235',lightCloth=a.outfit==='rest'?'#d4c8a9':cloth;
 const floor=[], legs=[], torso=[], head=[], arm=[], cape=[], barefoot=a.outfit==='swim'||a.outfit==='underwear', separate=a.outfit==='adventurer', full=!barefoot;
 const ear=a.earType==='auto'?(p.ear||'round'):a.earType,horn=a.hornsType==='auto'?(p.horn||'none'):a.hornsType,tail=a.tailType==='auto'?(p.tail||'none'):a.tailType;
 const b=a.build*p.b, hip=(fem?.247:.221)*b*a.hips, waist=(fem?.155:.178)*b*a.waist,chest=(fem?.238:.265)*b*a.chest,shoulder=(fem?.264:.315)*b*a.shoulders,armW=(fem?.070:.086)*b*a.arms,legW=(fem?.095:.10)*b*Math.sqrt(a.hips),legL=1.11+(a.legs-1)*.49,torsoY=legL+.025,headY=.825;
 smoothLathe(floor,'#28382d',0,0,0,[[-.10,0,0],[-.10,.66,.66],[-.03,.72,.72],[.045,.72,.72],[.05,0,0]],28);
 floor.push(part(ring(.65,.012,.052),'#b99b62'));
 for(const sign of [-1,1]){
  const x=sign*hip*.60;
  smoothLathe(legs,barefoot?skin:leather,x,.05,.025,[[0,0,0],[.005,legW*.88,legW*1.35,.034],[.035,legW*.95,legW*1.67,.05],[.095,legW*.9,legW*1.45,.035],[.15,legW*.72,legW*.7,-.02],[.18,0,0,-.02]],18);
  smoothLathe(legs,barefoot?skin:dark,x,.12,0,[[0,0,0],[.025,legW*.68,legW*.72],[legL*.12,legW*.73,legW*.72],[legL*.24,legW*.93,legW*.91,-.017],[legL*.34,legW*.90,legW*.86,-.009],[legL*.42,legW*.72,legW*.77,.011],[legL*.48,legW*.78,legW*.82,.023],[legL*.59,legW*1.05,legW*1.04,.008],[legL*.76,legW*1.23,legW*1.19],[legL*.86,legW*1.24,legW*1.15],[legL*.94,0,0]],20);
  if(barefoot){
   const start=a.outfit==='swim'?.64:.76;
   smoothLathe(legs,cloth,x,legL*start,0,[[0,legW*1.18,legW*1.18],[.025,legW*1.28,legW*1.24],[legL*(1-start),legW*1.39,legW*1.30],[legL*(1.04-start),0,0]],18);
  }else if(separate){
   smoothLathe(legs,leather,x,.135,0,[[0,legW*.84,legW*.93],[.05,legW*.85,legW*.87],[legL*.22,legW*1.04,legW*1.0],[legL*.31,legW*1.01,legW*.97],[legL*.34,legW*1.13,legW*1.06],[legL*.36,legW*1.12,legW*1.06]],18);
   smoothLathe(legs,shade(leather,.72),x,.135+legL*.32,0,[[0,legW*1.14,legW*1.09],[.023,legW*1.15,legW*1.10]],18);
   for(let j=0;j<3;j++)addBox(legs,trim,x,.22+j*.062,legW*.95,.047,.012,.012,j%2?.28:-.28);
  }
 }
 const torsoR=[[-.17,0,0],[-.15,hip,hip*.67],[.015,hip,hip*.70],[.11,waist*1.1,waist*.77],[.22,waist,waist*.80],[.31,waist*1.14,waist*.84],[.40,chest*.94,chest*.68],[.49,chest,chest*.71],[.55,shoulder,shoulder*.51],[.60,shoulder*.72,.112],[.65,.105,.093],[.66,.08,.08]];
 function bust(v){if(fem&&v[2]>0&&v[1]>.32&&v[1]<.59){const peak=Math.exp(-(((v[1]-.46)/.09)**2))*Math.exp(-(((Math.abs(v[0])-chest*.43)/(chest*.33))**2));v[2]+=.042*a.chest*peak;}return v;}
 smoothLathe(torso,lightCloth,0,0,0,torsoR,30,bust);
 if(full){
  // Separate folded tunic hem, belt and tailored collar, with genuine relief.
  if(separate){
   smoothLathe(torso,cloth,0,0,0,[[-.28,0,0],[-.26,hip*1.10,hip*.81],[.02,hip*1.04,hip*.76],[.105,waist*1.19,waist*.82],[.14,0,0]],26,(v,ang)=>{if(v[1]<.07){const k=1+.032*Math.cos(ang*7);v[0]*=k;v[2]*=k;}return v;});
   smoothLathe(torso,leather,0,0,0,[[.09,waist*1.17,hip*.79],[.145,waist*1.20,hip*.80],[.16,waist*1.17,hip*.79]],26);
   addBox(torso,trim,0,.126,hip*.82,.104,.060,.026);addBox(torso,shade(leather,.76),0,.126,hip*.89,.060,.028,.012);
   for(const sign of [-1,1]){
    tube(torso,trim,[[sign*.10,.62,.105],[sign*.12,.54,.145],[sign*.075,.42,chest*.73],[sign*.046,.31,waist*.88]],[.012,.011,.010,.008],7);
    tube(torso,shade(cloth,1.22),[[sign*hip*.73,-.235,hip*.55],[sign*hip*.70,-.06,hip*.65],[sign*waist*.68,.09,waist*.83]],[.009,.008,.006],7);
    smoothEll(torso,leather,sign*hip*.91,.06,.02,.066,.108,.066,sign*.15,12,7);
   }
   for(let j=0;j<4;j++)smoothEll(torso,trim,0,.28+.052*j,waist*.88+.009*j,.012,.012,.008,0,8,5);
  }
 }else{smoothLathe(torso,skin,0,0,0,[[.57,shoulder*.92,shoulder*.49],[.63,shoulder*.73,.12],[.70,.086,.084]],24);smoothLathe(torso,shade(cloth,1.3),0,0,0,[[.08,waist*1.17,waist*.90],[.10,waist*1.16,waist*.90]],22);}
 smoothLathe(torso,skin,0,0,0,[[.62,.096*b,.091],[.70,.080*b,.082],[.80,.077*b,.078],[.85,.068*b,.071],[.86,0,0]],18);
 // Upper arm transitions into anatomically tapered forearm and five separate digits.
 smoothLathe(arm,full?lightCloth:skin,0,0,0,[[-.39,armW*.70,armW*.73],[-.27,armW*.88,armW*.91],[-.12,armW*1.06,armW*.99],[-.035,armW*1.20,armW*1.06],[.055,armW*.99,armW*.97],[.09,0,0]],18);
 smoothLathe(arm,skin,0,0,0,[[-.70,armW*.52,armW*.53],[-.60,armW*.68,armW*.69],[-.47,armW*.9,armW*.82],[-.39,armW*.72,armW*.71],[-.35,0,0]],18);
 if(separate){smoothLathe(arm,leather,0,0,0,[[-.685,armW*.67,armW*.68],[-.59,armW*.79,armW*.76],[-.49,armW*.97,armW*.93],[-.455,armW*.94,armW*.89]],18);for(let j=0;j<2;j++)smoothLathe(arm,trim,0,-.66+j*.14,0,[[0,armW*(.72+j*.25),armW*(.73+j*.19)],[.016,armW*(.72+j*.25),armW*(.73+j*.19)]],16);}
 smoothEll(arm,skin,0,-.744,.011,armW*.60,.066,armW*.43,0,16,8);
 for(let i=0;i<4;i++){const x=(i-1.5)*armW*.285,len=[.062,.081,.077,.061][i];smoothEll(arm,skin,x,-.797-len*.28,.018,armW*.15,len*.62,armW*.155,(i-1.5)*.045,9,6);}
 smoothEll(arm,skin,armW*.54,-.751,.026,armW*.19,.054,armW*.18,-.34,10,7);
 const faceW=(p.head==='dragon'?.139:p.head==='cat'?.131:fem?.113:.125)*Math.sqrt(b),jaw=faceW*a.jaw*(fem?.88:1);
 const gauss=(x,y)=>Math.exp(-((x/y)**2));
 const faceRows=[[-.167,0,0],[-.159,jaw*.48,.058,.015],[-.14,jaw*.72,.078,.007],[-.11,jaw*.91,.092],[-.076,jaw,.101],[-.04,faceW*.98,.113],[0,faceW,.120],[.036,faceW,.119],[.075,faceW*.96,.116],[.115,faceW*.90,.108],[.148,faceW*.74,.086],[.17,faceW*.44,.054],[.18,0,0]];
 smoothLathe(head,skin,0,0,0,faceRows,38,(v,ang)=>{
  const [x,y,z]=v;if(z<=0)return v;
  const front=gauss(x,faceW*.87);
  v[2]+=front*(.014*gauss(y+.103,.032)+(.015*a.cheekbones)*gauss(Math.abs(x)-faceW*.58,.039)*gauss(y+.015,.045)-.010*gauss(Math.abs(x)-faceW*.45,.032)*gauss(y-.018,.028));
  if(!p.head||p.head==='metal')v[2]+= .036*a.nose*gauss(x,.022*a.nose)*gauss(y+.013,.044);
  return v;
 });
 for(const sign of [-1,1]){
  if(ear==='pointed'){
   const x=sign*faceW*.90,l=.105*a.ears;
   tube(head,skin,[[x,-.022,0],[sign*(faceW+.023),.018,.003],[sign*(faceW+l*.65),.058,-.004],[sign*(faceW+l),.11,-.016]],[.024,.027,.014,0],12);
   tube(head,shade(skin,.77),[[sign*(faceW+.012),-.007,.021],[sign*(faceW+.036),.029,.025],[sign*(faceW+l*.77),.082,.006]],[.008,.009,0],8);
  }else if(ear==='round'){smoothEll(head,skin,sign*faceW*.98,-.015,0,.024*a.ears,.045*a.ears,.026,sign*.15,14,9);smoothEll(head,shade(skin,.82),sign*(faceW+.011),-.015,.017,.011*a.ears,.024*a.ears,.013,sign*.15,10,7);}
  else if(ear==='cat'){tube(head,skin,[[sign*faceW*.65,.105,0],[sign*faceW*.83,.171,0],[sign*faceW*.88,.245*a.ears,-.018]],[.046,.044,0],16);tube(head,shade(skin,.68),[[sign*faceW*.65,.14,.030],[sign*faceW*.84,.205*a.ears,.018]],[.028,0],10);}
  const x=sign*faceW*.47, eyeR=.024*a.eyeSize,ez=.105;
  smoothEll(head,'#e2dac7',x,.014,ez,eyeR,.010*a.eyeSize,.014,sign*.06,14,8);
  smoothEll(head,a.eyes,x,.014,ez+.012,.0095*a.eyeSize,.0095*a.eyeSize,.004,0,12,7);
  smoothEll(head,'#15191a',x,.014,ez+.016,.0045*a.eyeSize,.006*a.eyeSize,.002,0,8,5);
  tube(head,shade(skin,.63),[[x-sign*eyeR,.018,ez+.004],[x,.025,ez+.014],[x+sign*eyeR,.017,ez+.003]],[.003,.0035,.002],7);
  tube(head,hair,[[x-sign*.025,.046+(a.brow-1)*.027,.112],[x,.048+(a.brow-1)*.027,.114],[x+sign*.026,.041+(a.brow-1)*.027,.092]],[.004,.005,.002],7);
  if(p.tusk)tube(head,'#e7d5ad',[[sign*.044,-.102,.106],[sign*.05,-.077,.128],[sign*.061,-.044,.13]],[.011,.010,0],10);
 }
 if(p.head==='dragon'||p.head==='cat'||p.head==='turtle'){
  const cat=p.head==='cat', turtle=p.head==='turtle';
  smoothEll(head,cat?shade(skin,1.12):skin,0,-.062,.132,(cat?.068:.089)*a.jaw,.049,(cat?.056:.105)*a.nose,0,24,12);
  for(const sign of [-1,1])smoothEll(head,'#3b2826',sign*(cat?.024:.036),-.035,.130+(cat?.056:.105)*a.nose,.011,.007,.006,0,10,6);
  if(cat)smoothEll(head,'#463233',0,-.049,.132+.061*a.nose,.023,.013,.012,0,14,7);
 }else if(p.head==='bird'){
  tube(head,'#987955',[[0,-.022,.073],[0,-.032,.17],[0,-.065,.252],[0,-.085,.27]],[.055,.046,.017,0],16);
 }else{
  smoothEll(head,skin,0,-.040,.129,.022*a.nose,.021,.022*a.nose,0,14,8);
  for(const sign of [-1,1])smoothEll(head,shade(skin,.70),sign*.015*a.nose,-.052,.136,.006,.0035,.005,0,9,5);
  tube(head,shade(skin,.67),[[-.033*a.mouth,-.093,.106],[0,-.096,.125],[.033*a.mouth,-.093,.106]],[.003,.004,.003],8);
  if(p.head!=='metal')smoothEll(head,shade(skin,.89),0,-.1,.116,.032*a.mouth,.008,.011,0,12,7);
 }
 const hl=a.hairLength;
 if(a.hairStyle!=='bald'&&!['dragon','bird','turtle','metal'].includes(p.head)){
  smoothLathe(head,hair,0,0,-.005,[[.055,faceW*.98,.116],[.091,faceW*1.06,.124],[.136,faceW*.96,.111],[.175,faceW*.65,.083],[.196,faceW*.29,.039],[.21,0,0]],28);
  // Swept sculpted fringe: broad overlapping locks originate at the crown rather than floating rods.
  for(let i=0;i<5;i++){const k=i/4,x=faceW*(-.76+k*1.52);
    tube(head,shade(hair,i%2?1.035:.97),[[x*.55,.184,.023],[x*.74-.014,.175,.064],[x-.025,.137,.103],[x-.032,.086-(hl-1)*.025,.126]],[.018,.027,.030,0],10);
  }
  smoothEll(head,hair,-faceW*.28,.154,.052,faceW*.77,.053,.077,-.19,20,10);
  if(['long','wavy','ponytail','braid'].includes(a.hairStyle))for(const sign of [-1,1])for(let i=0;i<3;i++){const z=-.055+i*.037;const len=(a.hairStyle==='ponytail'?.095:.225)*hl; tube(head,shade(hair,i%2?1.10:.94),[[sign*faceW*.75,.132,z],[sign*faceW*1.05,.036,z-.008],[sign*faceW*.96,-.067,z-.021],[sign*(faceW*.85+(a.hairStyle==='wavy'?.016:0)),-len,z-.015],[sign*faceW*.80,-len-.055,z]],[.027,.033,.031,.023,0],10);}
  if(a.hairStyle==='ponytail')tube(head,hair,[[0,.087,-.092],[0,.008,-.15],[0,-.16*hl,-.18],[0,-.27*hl,-.15]],[.042,.05,.042,0],12);
  if(a.hairStyle==='braid')for(let j=0;j<8;j++){const v=j/7; smoothEll(head,shade(hair,j%2?1.1:.92),.09+.013*Math.sin(j*Math.PI/2),-.02-v*.30*hl,.084,.029*(1-.5*v),.036,.022,0,12,7);}
  if(a.hairStyle==='bun')smoothEll(head,hair,0,.16,-.117,.070,.080,.067,0,18,10);
  if(a.hairStyle==='crest')for(let j=0;j<4;j++)smoothEll(head,hair,0,.19+j*.01,-.07+j*.043,.037,.078*hl,.039,0,14,7);
 }else if(p.head==='dragon'&&a.hairStyle!=='bald'){for(let j=0;j<4;j++)tube(head,hair,[[0,.15,-.035-j*.032],[0,.21*hl,-.052-j*.043],[0,.235*hl,-.078-j*.043]],[.029,.018,0],10);}
 if(a.beard!=='none'&&!['dragon','bird','cat','turtle','metal'].includes(p.head)){
  if(a.beard==='mustache'){for(const sign of [-1,1])tube(head,hair,[[0,-.068,.137],[sign*.028,-.072,.125],[sign*.048,-.089,.115]],[.006,.010,0],9);}
  else {const wide=a.beard==='goatee'?.032:jaw*.85, len=a.beard==='long'?.22:a.beard==='goatee'?.12:.07;for(let i=0;i<5;i++){const x=(i/4-.5)*wide*2; tube(head,shade(hair,i%2?1.1:.93),[[x,-.083,.095],[x*.86,-.148,.105],[x*.48,-.145-len,.085],[x*.27,-.15-len,.077]],[.022,.027,.017,0],10);}}
 }
 if(horn!=='none')for(const sign of [-1,1])tube(head,'#c7ae83',[[sign*.08,.12,-.044],[sign*.12,.19,-.055],[sign*.155,.24*a.horns,-.06],[sign*(horn==='curved'?.19:.14),.32*a.horns,horn==='curved'?-.12:-.045]],[.036,.031,.017,0],14);
 if(tail!=='none'){
  const l=a.tailLength;
  tube(cape,tail==='feathers'?shade(skin,.84):skin,[[0,.02,-.14],[0,-.12,-.32],[.03,-.31*l,-.48],[.11,-.42*l,-.62],[.24,-.36*l,-.77]],[.067,tail==='cat'?.035:.055,.045,.026,0],14);
 }
 if(p.shell){smoothEll(cape,shade(skin,.59),0,.33,-.18,.27*b,.40,.16,0,26,16);for(let i=0;i<7;i++){const k=i*TAU/7;smoothEll(cape,shade(skin,.8),.13*Math.cos(k),.33+.21*Math.sin(k),-.30,.069,.075,.025,0,10,7);}}
 if(a.race==='warforged'){for(const sign of [-1,1]){addBox(head,shade(skin,.66),sign*.085,-.073,.10,.045,.055,.022,sign*.2);addBox(torso,shade(skin,1.17),sign*chest*.66,.45,.12,.08,.19,.04,sign*.16);}}
 return {floor,legs,torso,head,arm,cape,rig:{height:a.height*p.h,torsoY,headY,shoulder:shoulder+.019,armLength:.54,armAngle:.12},appearance:a};
}
const light=norm([-0.65,.95,1]), fill=norm([.65,.1,-.60]);
function triangles(model,t=0,motion=true,pedestal=true){
 const out=[], rig=model.rig, root=rig?[1,0,0,0,0,rig.height,0,0,0,0,1,0]:ID, wave=motion?Math.sin(t*2.15):0, slow=motion?Math.sin(t*1.05):0;
 const tone=n=>.39+.61*Math.max(0,dot(n,light))+.18*Math.max(0,dot(n,fill));
 function emit(list,parent,mirror=false){for(const p of list){const mat=combine(parent,p.local),t=mirror?[-1,0,0,0,0,1,0,0,0,0,1,0]:ID,world=combine(mat,t);
  const pts=new Map(),lights=new Map();
  function get(v){let pos=pts.get(v);if(!pos){pos=point(world,v);pts.set(v,pos);}return pos;}
  function colorAt(v){let c=lights.get(v);if(!c){const n=p.normals.get(v),nx=world[0]*n[0]+world[1]*n[1]+world[2]*n[2],ny=(world[4]*n[0]+world[5]*n[1]+world[6]*n[2])/(rig?.height**2||1),nz=world[8]*n[0]+world[9]*n[1]+world[10]*n[2],k=tone(norm([nx,ny,nz]));c=p.color.map(v=>clamp(v*k+.025,0,1));lights.set(v,c);}return c;}
  for(const tri of p.mesh){const a=get(tri[0]),b=get(tri[1]),c=get(tri[2]);if(p.normals){const cols=tri.map(colorAt),col=[0,1,2].map(i=>(cols[0][i]+cols[1][i]+cols[2][i])/3);out.push({a,b,c,col,cols});}else{const n=norm(cross(sub(b,a),sub(c,a))),k=tone(n),col=p.color.map(v=>clamp(v*k+.025,0,1));out.push({a,b,c,col});}}
 }}
 if(pedestal)emit(model.floor,ID);emit(model.legs,root);
 const body=combine(root,transform(0,(rig?.torsoY??1.19)+wave*.025,0,0,slow*.025,slow*.012));
 emit(model.torso,body);
 emit(model.cape,combine(body,transform(0,0,0,slow*.028,0,0)));
 emit(model.head,combine(body,transform(0,rig?.headY??.88,0,slow*.025,slow*.17,slow*.025)));
 for(const s of [-1,1])emit(model.arm,combine(body,transform(s*(rig?.shoulder??.36),rig?.armLength??.50,0,slow*.045,0,s*((rig?.armAngle??.22)+wave*.055))),!!rig&&s===1);
 return out;
}
function project(v,yaw,pitch,distance,aspect,center=1.10){
 const [x,y,z]=v, c=Math.cos(yaw),s=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch),px=c*x-s*z,zz=s*x+c*z,py=cp*(y-center)-sp*zz,depth=distance-(sp*(y-center)+cp*zz);
 return [2.4*px/(depth*aspect),2.4*py/depth,depth];
}
function compile(gl,type,src){const shader=gl.createShader(type);if(!shader)throw Error('Shader indisponível');gl.shaderSource(shader,src);gl.compileShader(shader);if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)){const e=gl.getShaderInfoLog(shader);gl.deleteShader(shader);throw Error(e||'Erro no shader');}return shader;}
function webgl(canvas){
 const gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false,preserveDrawingBuffer:false});
 if(!gl)return null;
 const vs=compile(gl,gl.VERTEX_SHADER,'attribute vec3 aPos; attribute vec3 aColor; varying vec3 vColor; uniform float yaw,pitch,dist,aspect,center; void main(){float c=cos(yaw),s=sin(yaw),cp=cos(pitch),sp=sin(pitch);float x=c*aPos.x-s*aPos.z;float z=s*aPos.x+c*aPos.z;float y=cp*(aPos.y-center)-sp*z;float depth=dist-(sp*(aPos.y-center)+cp*z);gl_Position=vec4(2.4*x/aspect,2.4*y,1.02020202*depth-.20202020,depth);vColor=aColor;}');
 const fs=compile(gl,gl.FRAGMENT_SHADER,'precision mediump float; varying vec3 vColor; void main(){gl_FragColor=vec4(vColor,1.0);}');
 const program=gl.createProgram();gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);gl.deleteShader(vs);gl.deleteShader(fs);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program)||'Erro no programa 3D');
 const loc=Object.fromEntries(['yaw','pitch','dist','aspect','center'].map(k=>[k,gl.getUniformLocation(program,k)])), p=gl.getAttribLocation(program,'aPos'), c=gl.getAttribLocation(program,'aColor'), buffer=gl.createBuffer();
 gl.useProgram(program);gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.enableVertexAttribArray(p);gl.enableVertexAttribArray(c);gl.vertexAttribPointer(p,3,gl.FLOAT,false,24,0);gl.vertexAttribPointer(c,3,gl.FLOAT,false,24,12);gl.enable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);gl.clearColor(0,0,0,0);
 return {kind:'WebGL',draw(faces,state){const data=new Float32Array(faces.length*18);let k=0;for(const f of faces)for(let i=0;i<3;i++){data.set(i===0?f.a:i===1?f.b:f.c,k);data.set(f.cols?.[i]||f.col,k+3);k+=6;}gl.viewport(0,0,canvas.width,canvas.height);gl.useProgram(program);gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,data,gl.DYNAMIC_DRAW);gl.uniform1f(loc.yaw,state.yaw);gl.uniform1f(loc.pitch,state.pitch);gl.uniform1f(loc.dist,state.distance);gl.uniform1f(loc.aspect,canvas.width/canvas.height);gl.uniform1f(loc.center,state.center??1.10);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.drawArrays(gl.TRIANGLES,0,data.length/6);},dispose(){gl.deleteBuffer(buffer);gl.deleteProgram(program);}};
}
function software(canvas){
 const ctx=canvas.getContext('2d');if(!ctx)throw Error('O dispositivo não disponibiliza um visualizador compatível.');
 return {kind:'Canvas',draw(faces,state){const w=canvas.width,h=canvas.height,asp=w/h;const rows=faces.map(f=>{const vs=[f.a,f.b,f.c].map(v=>project(v,state.yaw,state.pitch,state.distance,asp,state.center));return {vs,depth:vs.reduce((s,v)=>s+v[2],0)/3,col:f.col};}).filter(f=>f.vs.every(v=>v[2]>.1)).sort((a,b)=>b.depth-a.depth);ctx.clearRect(0,0,w,h);for(const f of rows){ctx.beginPath();for(let i=0;i<3;i++){const v=f.vs[i],x=(v[0]+1)*w/2,y=(1-v[1])*h/2;if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y);}ctx.closePath();ctx.fillStyle='rgb('+f.col.map(v=>Math.round(v*255)).join(',')+')';ctx.fill();}},dispose(){}};
}
function create(canvas,options={}){
 let renderer;try{renderer=options.software?software(canvas):webgl(canvas);}catch(_){throw Error('Não foi possível iniciar o WebGL.');}if(!renderer)renderer=software(canvas);
 let model=makeModel(options.preset||'guardiao',options.appearance), state={yaw:-.34,pitch:.10,distance:5.0,center:1.10,focus:false,motion:options.motion!==false,orbit:false,pedestal:options.pedestal!==false}, frame=0,last=0,time=0,dirty=true,disposed=false,suspended=false,geometry=null;
 const onError=typeof options.onError==='function'?options.onError:()=>{};
 function frameModel(){if(!model.rig){state.center=1.10;state.distance=5;return;}const r=model.rig;state.center=state.focus?(r.torsoY+r.headY)*r.height:(r.torsoY+r.headY+.16)*r.height/2;state.distance=state.focus?1.18:Math.max(3.55,(r.torsoY+r.headY+.25)*r.height*1.76);}
 frameModel();
 function resize(){const r=canvas.getBoundingClientRect();const ratio=Math.min(1.5,window.devicePixelRatio||1);const w=Math.max(1,Math.min(1100,Math.round(r.width*ratio))),h=Math.max(1,Math.min(1100,Math.round(r.height*ratio)));if(w!==canvas.width||h!==canvas.height){canvas.width=w;canvas.height=h;dirty=true;}schedule();}
 function schedule(){if(!disposed&&!suspended&&!frame)frame=requestAnimationFrame(loop);}
 function loop(now){frame=0;if(disposed||suspended)return;if(last&&now-last<(model.rig?58:32)&&(state.motion||state.orbit)){schedule();return;}try{const dt=last?Math.min(.08,(now-last)/1000):0;last=now;if(state.motion){time+=dt;geometry=null;}if(state.orbit){state.yaw=(state.yaw+dt*.32)%TAU;dirty=true;}if(dirty||!geometry){geometry=geometry||triangles(model,time,state.motion,state.pedestal);renderer.draw(geometry,state);dirty=false;}if(state.motion||state.orbit)schedule();else last=0;}catch(e){suspended=true;onError(e);}}
 let observer=null;if(typeof ResizeObserver==='function'){observer=new ResizeObserver(resize);observer.observe(canvas);}else window.addEventListener('resize',resize);
 function visibility(){suspended=document.hidden;if(suspended){if(frame)cancelAnimationFrame(frame);frame=0;last=0;}else{dirty=true;resize();}}
 function lost(e){e.preventDefault();suspended=true;if(frame)cancelAnimationFrame(frame);frame=0;onError(Error('O motor gráfico foi interrompido. Fecha e reabre o visualizador.'));}
 document.addEventListener('visibilitychange',visibility);canvas.addEventListener('webglcontextlost',lost);resize();
 const api={kind:renderer.kind,setPreset(id){if(!palette[id]&&id!=='modular')return;model=makeModel(id,options.appearance);frameModel();geometry=null;dirty=true;schedule();},setAppearance(v){const next=makeModular(v),old=model.rig,oldRace=model.appearance?.race;model=next;if(!old||oldRace!==next.appearance.race||state.focus)frameModel();else {const top=(next.rig.torsoY+next.rig.headY+.28)*next.rig.height;if(top-state.center>state.distance*.37){state.center=top/2;state.distance=Math.max(state.distance,top*1.76);}}geometry=null;dirty=true;schedule();},rotate(dx,dy=0){state.yaw=(state.yaw+dx)%TAU;state.pitch=clamp(state.pitch+dy,-.42,.65);dirty=true;schedule();},zoom(f){state.distance=clamp(state.distance*f,state.focus?.75:2.9,8.5);dirty=true;schedule();},reset(){state.yaw=-.34;state.pitch=.10;frameModel();dirty=true;schedule();},setFocus(f){const focus=!!f;if(state.focus===focus)return;state.focus=focus;state.pitch=focus?0:.10;frameModel();dirty=true;schedule();},setMotion(v){state.motion=!!v;if(!v)time=0;geometry=null;dirty=true;schedule();},setOrbit(v){state.orbit=!!v;dirty=true;schedule();},setPedestal(v){state.pedestal=!!v;geometry=null;dirty=true;schedule();},dispose(){if(disposed)return;disposed=true;if(frame)cancelAnimationFrame(frame);observer?.disconnect();if(!observer)window.removeEventListener('resize',resize);document.removeEventListener('visibilitychange',visibility);canvas.removeEventListener('webglcontextlost',lost);renderer.dispose();geometry=null;},getState(){return {...state};}};
 return api;
}
window.GrimorioAvatarEngine=Object.freeze({presets,create,makeModel,makeModular,normalizeAppearance,triangles,project,raceProfiles:Object.freeze(races.slice())});
})();
