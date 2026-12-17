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
const races=['human','elf','orc','dwarf','dragon','tiefling'];
const hairStyles=['short','long','ponytail','bald','crest'];
const outfits=['adventurer','rest','swim','underwear'];
const colors={human:'#c18c69',elf:'#deb18d',orc:'#71945b',dwarf:'#c99677',dragon:'#a74935',tiefling:'#9b6b9f'};
const validHex=v=>typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v);
const slider=(v,min,max,base=1)=>Number.isFinite(Number(v))&&v!==null&&v!==''?clamp(Number(v),min,max):base;
function normalizeAppearance(v={}){
 v=v&&typeof v==='object'?v:{};
 const race=races.includes(v.race)?v.race:'human', hairStyle=hairStyles.includes(v.hairStyle)?v.hairStyle:'short';
 const a={race,skin:validHex(v.skin)?v.skin:colors[race],hair:validHex(v.hair)?v.hair:'#5d3925',eyes:validHex(v.eyes)?v.eyes:'#629d84',cloth:validHex(v.cloth)?v.cloth:'#285646',hairStyle,outfit:outfits.includes(v.outfit)?v.outfit:'adventurer'};
 for(const k of ['height','build','shoulders','chest','waist','hips','arms','legs','nose','jaw','eyeSize','hairLength','ears','horns'])a[k]=slider(v[k],.65,1.35);
 return a;
}
function makeModular(source){
 const a=normalizeAppearance(source),skin=a.skin,hair=a.hair,cloth=a.cloth,trim='#d1ad6b',leather='#443326',dark='#343135',lightCloth=a.outfit==='rest'?'#d4c8a9':cloth;
 const floor=[], legs=[], torso=[], head=[], arm=[], cape=[], barefoot=a.outfit==='swim'||a.outfit==='underwear', separate=a.outfit==='adventurer', full=!barefoot;
 const race=a.race, dragon=race==='dragon',orc=race==='orc',elf=race==='elf',dwarf=race==='dwarf',tiefling=race==='tiefling';
 const b=a.build*(orc?1.13:dwarf?1.13:elf?.92:1), hip=.275*b*a.hips, waist=.205*b*a.waist, chest=.31*b*a.chest, shoulder=.345*b*a.shoulders, armW=.09*b*a.arms, legW=.105*b* Math.sqrt(a.hips), legL=.97+(a.legs-1)*.35, torsoY=legL+.07, torsoH=.64, headY=.87;
 addLathe(floor,'#28382d',0,0,0,[[-.10,0,0],[-.10,.82,.82],[0,.87,.87],[.045,.83,.83],[.05,0,0]],28);
 floor.push(part(ring(.75,.012,.052),'#b99b62'));
 for(const sign of [-1,1]){
  const x=sign*hip*.61;
  addEll(legs,barefoot?skin:leather,x,.105,.065,legW*1.05,.065,legW*1.55,0,16,8);
  addLathe(legs,barefoot?skin:dark,x,.12,0,[[0,legW*.75,legW*.75],[legL*.12,legW*.8,legW*.79],[legL*.25,legW,legW*.96],[legL*.40,legW*.81,legW*.8],[legL*.70,legW*1.30,legW*1.26],[legL*.89,legW*1.35,legW*1.25],[legL*.96,0,0]],16);
  if(barefoot){
   const start=a.outfit==='swim'?.64:.76;
   addLathe(legs,cloth,x,legL*start,0,[[0,legW*1.38,legW*1.36],[.02,legW*1.40,legW*1.36],[legL*(1-start),legW*1.50,legW*1.4],[legL*(1.04-start),0,0]],16);
   if(a.outfit==='swim')addLathe(legs,trim,x,legL*start+.015,0,[[0,legW*1.42,legW*1.39],[.018,legW*1.42,legW*1.39]],16);
  }
  else if(separate){addLathe(legs,leather,x,.15,0,[[0,legW*.86,legW*1.02],[legL*.32,legW*1.09,legW*1.04],[legL*.34,legW*1.08,legW*1.04]],14);addLathe(legs,trim,x,.15+legL*.31,0,[[0,legW*1.12,legW*1.08],[.025,legW*1.12,legW*1.08]],14);}
 }
 // Body and modest base clothing; all chest and hip dimensions are made in actual geometry.
 addLathe(torso,cloth,0,0,0,[[-.17,0,0],[-.16,hip,hip*.67],[.08,hip,hip*.68],[.20,waist,waist*.74],[.35,chest*.94,chest*.63],[.48,chest,chest*.65],[.59,shoulder,shoulder*.49],[.67,shoulder*.75,.105],[.69,0,0]],18);
 if(full){
  addLathe(torso,lightCloth,0,0,0,[[-.26,0,0],[-.24,hip*1.07,hip*.77],[.04,hip*1.05,hip*.73],[.20,waist*1.04,waist*.77],[.38,chest,chest*.69],[.51,chest*1.025,chest*.69],[.59,shoulder*1.01,shoulder*.53],[.68,shoulder*.72,.12],[.70,0,0]],18);
  if(separate){for(const sign of [-1,1])addBox(torso,trim,sign*.08,.37,chest*.65,.023,.47,.03,sign*.12);addLathe(torso,leather,0,0,0,[[.025,waist*1.25,hip*.76],[.105,waist*1.25,hip*.76]],18);addBox(torso,trim,0,.065,hip*.79,.12,.065,.03);}
 }else{
  // Closed swim top / undershirt and matching shorts — no anatomical exposure.
  addLathe(torso,skin,0,0,0,[[.56,shoulder*.99,shoulder*.49],[.64,shoulder*.76,.13],[.70,0,0]],18);
  addLathe(torso,trim,0,0,0,[[.11,waist*1.08,waist*.80],[.135,waist*1.08,waist*.80]],18);
 }
 addEll(torso,skin,0,.71,0,.102*b,.13,.10,0,14,8);
 addEll(arm,full?lightCloth:skin,0,-.045,0,armW*1.32,.145,armW*1.29,0,14,8);
 addLathe(arm,full?lightCloth:skin,0,0,0,[[-.39,armW*.86,armW*.86],[-.26,armW*.96,armW*.98],[-.075,armW*1.13,armW*1.11],[.07,armW*.91,armW*.93]],14);
 addLathe(arm,skin,0,0,0,[[-.72,armW*.62,armW*.61],[-.61,armW*.76,armW*.79],[-.48,armW*.88,armW*.86],[-.37,armW*.84,armW*.84]],14);
 if(separate)addLathe(arm,leather,0,0,0,[[-.69,armW*.78,armW*.79],[-.50,armW*.99,armW*.99]],14);
 addEll(arm,skin,0,-.785,.005,armW*.70,.092,armW*.64,0,12,6);
 // Face; independently adjustable nose/jaw/eyes and racial anatomy.
 const faceW=(orc?.19:dragon?.19:.165)*Math.sqrt(b), jaw=faceW*a.jaw;
 addLathe(head,skin,0,0,0,[[-.21,0,0],[-.185,jaw*.58,.078],[-.12,jaw*.91,.12],[.00,faceW,.145],[.095,faceW*.98,.143],[.18,faceW*.83,.122],[.24,faceW*.52,.085],[.26,0,0]],20);
 for(const sign of [-1,1]){
  const er=(elf?.095:dragon?.074:.041)*a.ears,eh=(elf?.11:dragon?.075:.065)*a.ears;
  addEll(head,skin,sign*(faceW+.015),.055,0,er,eh,.036,sign*(elf?-.70:-.14),12,7);
  const x=sign*faceW*.48, eyeR=.034*a.eyeSize;
  addEll(head,'#eee4c9',x,.04,.135,eyeR,.019*a.eyeSize,.018,0,12,6);
  addEll(head,a.eyes,x,.04,.15,.014*a.eyeSize,.015*a.eyeSize,.009,0,10,5);
  addEll(head,'#1c1c23',x,.04,.158,.0065*a.eyeSize,.01*a.eyeSize,.004,0,8,4);
  addEll(head,hair,x,.078,.137,.04,.011,.014,sign*.10,10,4);
  if(orc)addEll(head,'#eee2b8',sign*.044,-.086,.143,.014,.045,.013,sign*.12,8,5);
 }
 if(dragon){
  addEll(head,skin,0,-.062,.178,.105*a.jaw,.07,.12*a.nose,0,16,8);
  for(const sign of [-1,1])addEll(head,'#3b2220',sign*.057,-.028,.275*a.nose,.021,.012,.016,0,8,4);
 }else{
  addEll(head,skin,0,-.015,.145,.030*a.nose,.051*a.nose,.049*a.nose,0,14,8);
  addEll(head,'#714b45',0,-.115,.124,.050,.009,.012,0,12,4);
 }
 if(a.hairStyle!=='bald'&&!dragon){
  const hl=a.hairLength;
  addLathe(head,hair,0,0,-.008,[[.095-(hl-1)*.06,faceW*1.04,.148],[.165,faceW*1.06,.146],[.235+(hl-1)*.03,faceW*.8,.11],[.30+(hl-1)*.06,faceW*.27,.04],[.31+(hl-1)*.06,0,0]],18);
  if(a.hairStyle==='long'||a.hairStyle==='ponytail')for(const sign of [-1,1])addEll(head,hair,sign*faceW*.83,-.06*hl,-.06,.069,.17*hl,.112,sign*.12,12,7);
  if(a.hairStyle==='ponytail')addEll(head,hair,0,-.14*hl,-.22,.062,.28*hl,.07,.08,12,8);
  if(a.hairStyle==='crest')for(let j=0;j<4;j++)addEll(head,hair,0,.29+(3-j)*.013,-.09+j*.06,.042,.078*hl,.057,0,12,7);
 }else if(dragon&&a.hairStyle!=='bald')for(let j=0;j<4;j++)addEll(head,hair,0,.22+j*.008,-.03-j*.048,.045,.075*a.hairLength,.035,.23,10,6);
 if(dragon||tiefling){
  for(const sign of [-1,1])head.push(part(lathe([[0,.055,.05],[.075,.041,.039],[.16*a.horns,.025,.02],[.26*a.horns,0,0]],12),'#d0b590',sign*.12,.16,-.05,-.46,0,sign*-.50));
  const tail=[];const rows=[[.02,0,-.17,.071],[.0,0,-.34,.066],[-.20,0,-.47,.05],[-.41,.03,-.57,.035],[-.45,.17,-.70,.022],[-.41,.29,-.77,0]];
  const ringRows=rows.map(([y,x,z,r])=>Array.from({length:10},(_,i)=>[x+Math.cos(i*TAU/10)*r,y+Math.sin(i*TAU/10)*r,z]));
  for(let j=0;j<ringRows.length-1;j++)for(let k=0;k<10;k++){const next=(k+1)%10;face(tail,ringRows[j][k],ringRows[j+1][k],ringRows[j+1][next]);face(tail,ringRows[j][k],ringRows[j+1][next],ringRows[j][next]);}cape.push(part(tail,skin));
 }
 return {floor,legs,torso,head,arm,cape,rig:{height:a.height*(dwarf?.79:orc?1.06:1),torsoY,headY,shoulder:shoulder+.025,armLength:.50,armAngle:.16},appearance:a};
}
const light=norm([-0.65,.95,1]), fill=norm([.65,.1,-.60]);
function triangles(model,t=0,motion=true,pedestal=true){
 const out=[], rig=model.rig, root=rig?[1,0,0,0,0,rig.height,0,0,0,0,1,0]:ID, wave=motion?Math.sin(t*2.15):0, slow=motion?Math.sin(t*1.05):0;
 function emit(list,parent){for(const p of list){const mat=combine(parent,p.local);for(const tri of p.mesh){const a=point(mat,tri[0]),b=point(mat,tri[1]),c=point(mat,tri[2]),n=norm(cross(sub(b,a),sub(c,a)));const lightness=.48+.45*Math.max(0,dot(n,light))+.20*Math.max(0,dot(n,fill));const col=p.color.map(v=>clamp(v*lightness+.025,0,1));out.push({a,b,c,col});}}}
 if(pedestal)emit(model.floor,ID);emit(model.legs,root);
 const body=combine(root,transform(0,(rig?.torsoY??1.19)+wave*.025,0,0,slow*.025,slow*.012));
 emit(model.torso,body);
 emit(model.cape,combine(body,transform(0,0,0,slow*.028,0,0)));
 emit(model.head,combine(body,transform(0,rig?.headY??.88,0,slow*.025,slow*.17,slow*.025)));
 for(const s of [-1,1])emit(model.arm,combine(body,transform(s*(rig?.shoulder??.36),rig?.armLength??.50,0,slow*.045,0,s*((rig?.armAngle??.22)+wave*.055))));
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
 let model=makeModel(options.preset||'guardiao',options.appearance), state={yaw:-.34,pitch:.10,distance:5.0,motion:options.motion!==false,orbit:false,pedestal:options.pedestal!==false}, frame=0,last=0,time=0,dirty=true,disposed=false,suspended=false,geometry=null;
 const onError=typeof options.onError==='function'?options.onError:()=>{};
 function resize(){const r=canvas.getBoundingClientRect();const ratio=Math.min(1.5,window.devicePixelRatio||1);const w=Math.max(1,Math.min(1100,Math.round(r.width*ratio))),h=Math.max(1,Math.min(1100,Math.round(r.height*ratio)));if(w!==canvas.width||h!==canvas.height){canvas.width=w;canvas.height=h;dirty=true;}schedule();}
 function schedule(){if(!disposed&&!suspended&&!frame)frame=requestAnimationFrame(loop);}
 function loop(now){frame=0;if(disposed||suspended)return;if(last&&now-last<32&&(state.motion||state.orbit)){schedule();return;}try{const dt=last?Math.min(.08,(now-last)/1000):0;last=now;if(state.motion){time+=dt;geometry=null;}if(state.orbit){state.yaw=(state.yaw+dt*.32)%TAU;dirty=true;}if(dirty||!geometry){geometry=geometry||triangles(model,time,state.motion,state.pedestal);renderer.draw(geometry,state);dirty=false;}if(state.motion||state.orbit)schedule();else last=0;}catch(e){suspended=true;onError(e);}}
 let observer=null;if(typeof ResizeObserver==='function'){observer=new ResizeObserver(resize);observer.observe(canvas);}else window.addEventListener('resize',resize);
 function visibility(){suspended=document.hidden;if(suspended){if(frame)cancelAnimationFrame(frame);frame=0;last=0;}else{dirty=true;resize();}}
 function lost(e){e.preventDefault();suspended=true;if(frame)cancelAnimationFrame(frame);frame=0;onError(Error('O motor gráfico foi interrompido. Fecha e reabre o visualizador.'));}
 document.addEventListener('visibilitychange',visibility);canvas.addEventListener('webglcontextlost',lost);resize();
 const api={kind:renderer.kind,setPreset(id){if(!palette[id]&&id!=='modular')return;model=makeModel(id,options.appearance);geometry=null;dirty=true;schedule();},setAppearance(v){model=makeModular(v);geometry=null;dirty=true;schedule();},rotate(dx,dy=0){state.yaw=(state.yaw+dx)%TAU;state.pitch=clamp(state.pitch+dy,-.42,.65);dirty=true;schedule();},zoom(f){state.distance=clamp(state.distance*f,3.8,7.5);dirty=true;schedule();},reset(){state.yaw=-.34;state.pitch=.10;state.distance=5;dirty=true;schedule();},setMotion(v){state.motion=!!v;if(!v)time=0;geometry=null;dirty=true;schedule();},setOrbit(v){state.orbit=!!v;dirty=true;schedule();},setPedestal(v){state.pedestal=!!v;geometry=null;dirty=true;schedule();},dispose(){if(disposed)return;disposed=true;if(frame)cancelAnimationFrame(frame);observer?.disconnect();if(!observer)window.removeEventListener('resize',resize);document.removeEventListener('visibilitychange',visibility);canvas.removeEventListener('webglcontextlost',lost);renderer.dispose();geometry=null;},getState(){return {...state};}};
 return api;
}
window.GrimorioAvatarEngine=Object.freeze({presets,create,makeModel,makeModular,normalizeAppearance,triangles,project});
})();
