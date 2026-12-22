/* Grimório 0.6.7.16 — official illustrated equipment appearance; no demo controls. No inventory mutations. */
(()=>{
'use strict';
const ROOT='motor-052/css/avatar2d-';
const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase();
// The player chooses equipment; each illustrated wardrobe provides its own ready-to-wear variants.
const PROFILES={
 elyndar:{names:['elyndar'],outfits:[['modular','Equipamento real'],['bard','Traje de bardo original']]},
 vyne:{names:['vyne','maga vyne','a maga vyne'],outfits:[['mage','Traje de maga'],['skirt-long','Saia longa celestial'],['skirt-short','Saia bordô'],['trousers-travel','Calças de aventureira'],['trousers-court','Traje de cortesia'],['swim','Fato de banho azul'],['swim-green','Fato de banho esmeralda'],['swim-red','Fato de banho rubi'],['bikini','Biquíni azul original'],['bikini-gold','Biquíni safira e ouro'],['bikini-pearl','Biquíni pérola e turquesa'],['under-navy','Roupa interior azul e ouro'],['under-red','Conjunto interior bordô'],['under-ivory','Conjunto interior marfim'],['modular','Equipamento real · peças individuais']]},
 barril:{names:['barril','barril pilus','bruxo barril','bruxo barril pilus','o bruxo barril'],outfits:[['warlock','Traje de bruxo original'],['modular','Equipamento real · peças individuais'],['swim','Calções de banho']]}
};
// Generated asset registry: coordinates normalized to the exact grip/armor art, not the character's name or screen size.
const RIGS={"vyne-mage":{"grip":{"right":[21.08,45.62],"left":[78.98,45.41],"sword":36,"shield":31},"armor":{"right":[20.69,45.35],"left":[79.21,45.35],"sword":36,"shield":31}},"barril-swim":{"grip":{"right":[21.13,49.93],"left":[78.63,49.93],"sword":39,"shield":34},"armor":{"right":[21.22,49.93],"left":[78.16,49.93],"sword":39,"shield":34}},"barril-warlock":{"grip":{"right":[23.0,50.43],"left":[79.16,50.22],"sword":39,"shield":34},"armor":{"right":[23.38,50.43],"left":[79.54,50.22],"sword":39,"shield":34}},"vyne-bikini":{"grip":{"right":[20.82,46.31],"left":[79.24,46.31],"sword":36,"shield":31},"armor":{"right":[20.86,46.52],"left":[78.71,46.31],"sword":36,"shield":31}},"vyne-swim":{"grip":{"right":[20.49,46.3],"left":[79.15,46.09],"sword":36,"shield":31},"armor":{"right":[20.49,46.56],"left":[79.94,46.14],"sword":36,"shield":31}}};
const key=c=>'grimorio_avatar2d_'+String(c?.id||c?.name||'');
const modelKey=c=>key(c)+'_model';
function profile(c){
 if(!c)return undefined;let saved;try{saved=localStorage.getItem(modelKey(c));}catch(_){}
 if(Object.hasOwn(PROFILES,saved||''))return saved;
 const name=norm(c.name).replace(/\s+/g,' ');return Object.keys(PROFILES).find(id=>PROFILES[id].names.includes(name));
}
function bindProfile(c,id){if(!Object.hasOwn(PROFILES,id))return false;try{localStorage.setItem(modelKey(c),id);}catch(_){}return true;}
const supported=c=>!!profile(c);
const outfits=c=>PROFILES[profile(c)]?.outfits||[];
const outfitId=(c,v)=>outfits(c).find(x=>x[0]===v)?.[0]||outfits(c)[0]?.[0]||'bard';
const VYNE_POSES=[['auto','Automática'],['idle','Descanso'],['elegant','Elegante'],['profile','Perfil']];
const safePose=(v,c)=>v==='attack'&&profile(c)==='barril'?'attack':VYNE_POSES.some(([id])=>id===v)?v:'auto';
const rawPref=c=>{try{const p=JSON.parse(localStorage.getItem(key(c))||'{}');return p&&typeof p==='object'&&!Array.isArray(p)?p:{};}catch(_){return {};}};
const pref=c=>{const p=rawPref(c);return {mode:window.GrimorioFeatures?.avatar3d===false?'2d':supported(c)&&(p.mode==='2d'||(p.mode!=='3d'&&profile(c)!=='elyndar'))?'2d':'3d',outfit:outfitId(c,p.outfit),pose:safePose(p.pose,c),motion2d:false};};
function setPref(c,updates){const p={...rawPref(c),...updates};p.outfit=outfitId(c,p.outfit);p.pose=safePose(p.pose,c);if(profile(c)==='vyne'&&p.pose==='profile'&&Object.hasOwn(updates,'outfit')&&!Object.hasOwn(updates,'pose'))p.pose='elegant';if(window.GrimorioFeatures?.avatar3d!==false)p.mode=p.mode==='2d'&&supported(c)?'2d':'3d';else if(Object.hasOwn(updates,'mode')){const old=rawPref(c);if(Object.hasOwn(old,'mode'))p.mode=old.mode;else delete p.mode;}if(profile(c))bindProfile(c,profile(c));try{localStorage.setItem(key(c),JSON.stringify(p));}catch(_){}return pref(c);}
// Scene images are a feature of the illustrated wardrobe, not of the disabled 3D engine.
function scenePreference(c){const old=c?.avatar3d||{},p=rawPref(c),scenes=window.GrimorioAvatarScenes;const mode=p.sceneMode??old.sceneMode;const scene=p.scene??old.scene;const bg=p.background??old.background;return {sceneMode:['race','class','manual'].includes(mode)?mode:'race',scene:typeof scene==='string'?scene:'elfica',background:scenes?.imageOK(bg)?bg:''};}
function scene(c){return window.GrimorioAvatarScenes?.resolve(c,scenePreference(c));}
function applyScene(stage,c,{shade=false}={}){const bg=scene(c);stage.style.backgroundImage=bg?.url?(shade?'linear-gradient(0deg,#08130d4d,transparent 55%,#07140b36),':'')+'url("'+bg.url+'")':'';return bg;}
function getFit(c,outfit,variant='grip'){return RIGS[profile(c)+'-'+outfit]?.[variant]||null;}
const el=(tag,cls='',str='')=>{const e=document.createElement(tag);if(cls)e.className=cls;if(str)e.textContent=str;return e;};
const btn=(str,fn,cls='av-button')=>{const e=el('button',cls,str);e.type='button';e.onclick=fn;return e;};
const ASSET={elf:{name:'Espada élfica',file:'sword-elf.webp'},shadow:{name:'Espada das Sombras',file:'sword-shadow.webp'},rapier:{name:'Rapieira da Lua',file:'weapon-rapier.webp'},dagger:{name:'Adaga da Aurora',file:'weapon-dagger.webp'},mace:{name:'Maça leve de bronze',file:'weapon-mace.webp'},shield:{name:'Escudo da Guilda',file:'shield.webp'},armor:{name:'Peitoral de aço',file:'armor.webp'}};
const CLOTHING25={"vest":{"name":"Colete de bardo","slot":"body","file":"elyndar-fitted24-vest.webp"},"ranger":{"name":"Colete de explorador","slot":"body","file":"elyndar-fitted25-ranger.webp"},"duelist":{"name":"Gibão de duelista","slot":"body","file":"elyndar-fitted25-duelist.webp"},"court":{"name":"Colete de cortesão","slot":"body","file":"elyndar-fitted25-court.webp"},"leather":{"name":"Gibão de couro leve","slot":"body","file":"elyndar-fitted25-leather.webp"},"pants":{"name":"Calças de bardo","slot":"legs","file":"elyndar-fitted24-pants.webp"},"pants-dark":{"name":"Calças de carvão","slot":"legs","file":"elyndar-fitted25-pants-dark.webp"},"pants-sand":{"name":"Calças de viagem","slot":"legs","file":"elyndar-fitted25-pants-sand.webp"},"boots":{"name":"Botas de bardo","slot":"feet","file":"elyndar-fitted24-boots.webp"},"boots-dark":{"name":"Botas negras","slot":"feet","file":"elyndar-fitted25-boots-dark.webp"},"boots-tan":{"name":"Botas de viagem","slot":"feet","file":"elyndar-fitted25-boots-tan.webp"}};
const WEAPONS25=["elf","shadow","rapier","dagger","mace"];
const modularKey=it=>String(it?.gearCatalogId||'').match(/^modular-elyndar-(.+)-v1$/)?.[1];
function visual(it,slot){
 const name=norm(it?.name),type=norm(it?.type);
 const key=modularKey(it);const outfit=Object.keys(CLOTHING25).find(id=>CLOTHING25[id].slot===slot&&(key===id||name===norm(CLOTHING25[id].name)));
 if(outfit)return {id:outfit,generic:false};
 if((slot==='left'||slot==='right')&&WEAPONS25.includes(key))return {id:key,generic:false};
 if(slot==='left'||slot==='right'){for(const id of ['rapier','dagger','mace'])if(name===norm(ASSET[id].name))return {id,generic:false};}
 if(slot==='body'&&(type==='armadura'||/armadura|peitoral|couraca/.test(name)))return {id:'armor',generic:!(/peitoral de aco/.test(name))};
 if(slot==='left'||slot==='right'){
  if(type==='escudo'||/escudo|broquel/.test(name))return {id:'shield',generic:!name.includes('guilda')};
  if(/espada/.test(name)){const shadow=/sombra|obsidiana/.test(name);return {id:shadow?'shadow':'elf',generic:!shadow&&!/elfica|elfico/.test(name)};}
 }
 return null;
}
function actual(c){
 const result=[],unsupported=[];let underwearName="";const state=window.GrimorioEquipment?.layout(c);
 if(!state)return {layers:result,unsupported,underwearName};
 for(const [index,slot] of state.assignments){
  const it=c.items[index],v=visual(it,slot);
  if(slot==='underwear'&&it.specialItem==='vyne-underwear'){underwearName=it.name;continue;} // Under a costume; no separate illustrated layer yet.
  if(v&&!((Object.hasOwn(CLOTHING25,v.id)||['rapier','dagger','mace'].includes(v.id))&&profile(c)!=='elyndar')&&!(v.id==='armor'&&v.generic&&profile(c)!=='elyndar'))result.push({...v,slot,name:it.name});else unsupported.push(it.name||'Objeto sem nome');
 }
 for(const i of state.unplaced)unsupported.push(c.items[i].name||'Objeto sem nome');
 return {layers:result,unsupported,underwearName};
}
function src(file){return ROOT+file;}
// Sprite sheet rows are authored for the bard costume and both hands.
const INSTRUMENT_POSES=[
 {key:'lute',name:'Alaúde',pattern:/\balaude\b/,sheet:'music',row:0,pace:1.28},
 {key:'guitar',name:'Guitarra',pattern:/\bguitarra\b/,sheet:'music',row:1,pace:1.12},
 {key:'harp',name:'Harpa portátil',pattern:/\bharpa\b/,sheet:'music',row:2,pace:1.72},
 {key:'flute',name:'Flauta',pattern:/\bflauta\b/,sheet:'wind',row:0,pace:2.4},
 {key:'violin',name:'Violino',pattern:/\bviolino\b/,sheet:'wind',row:1,pace:1.44},
 {key:'tambourine',name:'Pandeireta',pattern:/\bpandeireta\b/,sheet:'wind',row:2,pace:1.2}
];
function instrumentPose(c){
 const state=window.GrimorioEquipment?.layout(c);
 if(!state)return null;
 const i=state.slots.right;
 if(i===undefined||state.slots.left!==i||state.assignments.get(i)!=='both')return null;
 const it=c.items[i],n=norm(it.name);
 if(norm(it.type)!=='instrumento'&&window.GrimorioInventory?.autoCategory(it)!=='instruments')return null;
 const p=INSTRUMENT_POSES.find(x=>it.gearCatalogId==='starter-instrument-'+x.key+'-v1'||x.pattern.test(n));
 return p?{...p,item:it,index:i,hasArmor:state.slots.body!==undefined,generic:n!==norm(p.name)}:null;
}
function mountInstrument(stage,c,pose,info,motion){
 const group=el('div','a2d-composition a2d-profile-elyndar a2d-instrument-pose'+(motion?' a2d-instrument-live':''));
 group.dataset.pose=pose.key;group.setAttribute('role','img');
 const viewport=el('div','a2d-instrument-window'),sheet=el('img','a2d-instrument-sheet');
 sheet.src=src('elyndar-'+pose.sheet+'.webp');sheet.style.top=(-100*pose.row)+'%';sheet.style.animationDuration=pose.pace+'s';
 sheet.alt='';sheet.draggable=false;sheet.decoding='async';viewport.append(sheet);group.append(viewport);
 const name=pose.item.name+(pose.generic?' (visual genérico)':'');
 group.setAttribute('aria-label',(c.name||'Personagem')+' · a tocar '+name);stage.replaceChildren(group);
 // Never hide other real equipment silently: the neutral renderer lists unsupported articles.
 const missing=[...info.unsupported];const i=missing.indexOf(pose.item.name);if(i>=0)missing.splice(i,1);
 sheet.onerror=()=>{if(group.isConnected){mountElyndar(stage,c,{outfit:'bard',disableInstrument:true});const warn=el('p','gear-preview-message','Não foi possível carregar a pose musical.');stage.append(warn);}};
 return {text:'Pose automática: '+name+(motion?' · movimento ligado':' · movimento desligado')+(info.underwearName?' · '+info.underwearName+' (sob o traje)':'')+(missing.length?' · Sem imagem 2D: '+missing.join(', '):''),count:1,pose:pose.key};
}
// Fitted artwork on a common 3/4 pose; regions replace underlying body pixels.
const POSE24={
 body:{file:'elyndar-fitted24-body.webp'},
 vest:{file:'elyndar-fitted24-vest.webp',region:[[0,0],[1024,0],[1024,660],[690,660],[663,695],[644,710],[616,725],[603,685],[601,663],[596,645],[590,652],[581,686],[570,729],[543,727],[506,719],[463,707],[420,696],[384,691],[350,680],[0,680]]},
 pants:{file:'elyndar-fitted24-pants.webp'},
 boots:{file:'elyndar-fitted24-boots.webp',region:[[0,1331],[271,1331],[272,1338],[285,1345],[303,1353],[315,1354],[332,1350],[343,1343],[350,1338],[450,1338],[499,1324],[514,1324],[535,1329],[565,1331],[589,1326],[595,1320],[1024,1320],[1024,1536],[0,1536]]},
 sword:{x:220,y:820,h:590,angle:-24}
};
const FIT25={"ranger":[[0,0],[1024,0],[1024,660],[690,660],[664,700],[647,714],[616,734],[609,725],[596,684],[584,647],[579,696],[571,735],[545,731],[500,723],[464,712],[421,700],[390,696],[350,680],[0,680]],"duelist":[[0,0],[1024,0],[1024,660],[690,660],[666,703],[647,716],[615,734],[600,708],[583,648],[574,704],[567,736],[541,732],[506,723],[465,712],[420,697],[384,695],[350,680],[0,680]],"court":[[0,0],[1024,0],[1024,660],[690,660],[668,703],[645,718],[614,732],[600,700],[590,648],[580,696],[565,735],[541,733],[503,724],[464,714],[417,705],[385,698],[350,680],[0,680]],"leather":[[0,0],[1024,0],[1024,660],[690,660],[665,695],[644,710],[608,726],[595,701],[581,655],[575,695],[569,727],[540,725],[506,717],[463,707],[415,695],[385,693],[350,680],[0,680]],"boots-dark":[[0,1331],[271,1331],[272,1340],[285,1348],[305,1355],[321,1356],[337,1350],[350,1340],[450,1340],[499,1330],[520,1335],[546,1335],[568,1331],[595,1328],[1024,1328],[1024,1536],[0,1536]],"boots-tan":[[0,1331],[271,1331],[272,1341],[287,1349],[307,1355],[322,1355],[337,1349],[350,1341],[450,1341],[499,1330],[518,1333],[540,1335],[568,1331],[595,1325],[1024,1325],[1024,1536],[0,1536]]};
const WEAPON_RIG25={"elf":{"x":181,"y":710,"angle":-3,"h":665,"pivot":0.833,"cx":0.5},"shadow":{"x":181,"y":710,"angle":-3,"h":665,"pivot":0.837,"cx":0.5},"rapier":{"x":181,"y":710,"angle":-3,"h":660,"pivot":0.812,"cx":0.48},"dagger":{"x":181,"y":710,"angle":-3,"h":350,"pivot":0.754,"cx":0.496},"mace":{"x":181,"y":710,"angle":-3,"h":460,"pivot":0.782,"cx":0.5}};
const artCache=new Map();
function loadArt(file){if(!artCache.has(file)){const promise=new Promise((resolve,reject)=>{const image=new Image();image.onload=()=>resolve(image);image.onerror=()=>reject(Error('Ilustração indisponível: '+file));image.src=src(file);});artCache.set(file,promise);promise.catch(()=>artCache.delete(file));}return artCache.get(file);}
function replaceFittedRegion(ctx,art,points){ctx.save();ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.clip();ctx.clearRect(0,0,1024,1536);ctx.drawImage(art,0,0,1024,1536);ctx.restore();}
async function paintModular(canvas,selected){
 const files={body:POSE24.body.file};for(const k of ['vest','pants','boots'])if(selected[k])files[k]=CLOTHING25[selected[k].id].file;
 if(selected.sword){files.sword=ASSET[selected.sword.id].file;files.grip='elyndar-grip25.webp';}
 const art=Object.fromEntries(await Promise.all(Object.entries(files).map(async([k,v])=>[k,await loadArt(v)])));
 if(!canvas.isConnected)return;const ctx=canvas.getContext('2d');if(!ctx)throw Error('Desenho 2D indisponível.');
 // Compose the body at full resolution, then draw the weapon behind the closed fingers.
 const fitted=document.createElement('canvas');fitted.width=1024;fitted.height=1536;const f=fitted.getContext('2d');
 const body=(!art.pants&&art.boots)?art.boots:art.pants||art.vest||art.body;
 f.drawImage(body,0,0,1024,1536);
 if(art.vest&&(art.pants||art.boots))replaceFittedRegion(f,art.vest,FIT25[selected.vest.id]||POSE24.vest.region);
 if(art.pants&&art.boots)replaceFittedRegion(f,art.boots,FIT25[selected.boots.id]||POSE24.boots.region);
 if(art.grip)replaceFittedRegion(f,art.grip,[[0,565],[252,565],[320,625],[345,625],[345,930],[0,930]]);
 ctx.clearRect(0,0,canvas.width,canvas.height);ctx.save();ctx.scale(2/3,2/3);ctx.translate(64,0);
 if(art.sword){const {x,y,h,angle,pivot,cx}=WEAPON_RIG25[selected.sword.id],w=h*art.sword.naturalWidth/art.sword.naturalHeight;ctx.save();ctx.translate(x,y);ctx.rotate(angle*Math.PI/180);ctx.drawImage(art.sword,-w*cx,-h*pivot,w,h);ctx.restore();}
 ctx.drawImage(fitted,0,0,1024,1536);ctx.restore();canvas.dataset.ready='true';
}
function mountModularElyndar(stage,c,{outfit,info,sword}){
 const group=el('div','a2d-composition a2d-profile-elyndar a2d-modular a2d-rig23');group.dataset.pose=sword?'sword-right-3q':'idle-3q';group.dataset.outfit=outfit;group.setAttribute('role','img');
 const selected={sword,vest:info.layers.find(a=>a.slot==='body'&&CLOTHING25[a.id]?.slot==='body'),pants:info.layers.find(a=>a.slot==='legs'&&CLOTHING25[a.id]?.slot==='legs'),boots:info.layers.find(a=>a.slot==='feet'&&CLOTHING25[a.id]?.slot==='feet')};
 const names=[],missing=[...info.unsupported];for(const [k,v] of Object.entries(selected))if(v){names.push(v.name+(v.generic?' (visual genérico)':''));group.dataset[k]=v.id;}
 for(const a of info.layers)if(!Object.values(selected).includes(a))missing.push(a.name||'Objeto sem ilustração');
 const canvas=el('canvas','a2d-modular-canvas');canvas.width=768;canvas.height=1024;canvas.setAttribute('aria-hidden','true');canvas.dataset.layers=['body',...Object.entries(selected).filter(([,v])=>v).map(([k])=>k)].join(',');group.append(canvas);
 group.setAttribute('aria-label',(c.name||'Elyndar')+(names.length?' · '+names.join(' · '):' · Calções de banho'));stage.replaceChildren(group);
 if(typeof Image!=='undefined')paintModular(canvas,selected).catch(()=>{if(group.isConnected){canvas.remove();const fallback=el('img','a2d-body');fallback.src=src(POSE24.body.file);fallback.alt='Corpo base de Elyndar';group.append(fallback);stage.append(el('p','gear-preview-message','Não foi possível carregar todas as camadas.'));}});
 return {text:(sword?'Pose automática: arma na mão direita':'Pose de repouso')+(names.length?' · '+names.join(' · '):' · Calções de banho')+(missing.length?' · Sem imagem 2D nesta pose: '+missing.join(', '):''),count:names.length,pose:group.dataset.pose};
}
function mountElyndar(stage,c,{outfit=pref(c).outfit,demo=null,disableInstrument=false}={}){
 const motion=pref(c).motion2d,info=demo?{layers:demo,unsupported:[]}:actual(c),names=[];
 const pose=demo||disableInstrument?null:instrumentPose(c);
 const modularClothes=info.layers.some(a=>Object.hasOwn(CLOTHING25,a.id));
 const bodyArmor=info.layers.some(a=>a.slot==='body'&&a.id==='armor');
 const sword=info.layers.find(a=>a.slot==='right'&&WEAPONS25.includes(a.id));
 if(outfit==='modular'||modularClothes||(sword&&!bodyArmor))return mountModularElyndar(stage,c,{outfit,info,sword});
 // Costume-specific full-body sprites cannot honestly render unprepared armor or clothes.
 if(pose&&outfit==='bard'&&!pose.hasArmor&&!info.layers.length)return mountInstrument(stage,c,pose,info,motion);
 const poseNote=pose?' · Pose musical requer traje de bardo e tronco sem armadura.':'';
 const group=el('div','a2d-composition a2d-profile-elyndar'+(motion?' a2d-live-elyndar':''));group.setAttribute('role','img');
 if(motion){const now=typeof performance!=='undefined'&&typeof performance.now==='function'?performance.now():Date.now();
  const delays={'--a2d-breathe-delay':-(now%5600)+'ms','--a2d-head-delay':-(now%10500)+'ms','--a2d-arm-right-delay':-(now%4600)+'ms','--a2d-arm-left-delay':-((now+1250)%4600)+'ms'};for(const [k,v] of Object.entries(delays)){if(group.style.setProperty)group.style.setProperty(k,v);else group.style[k]=v;}
 }
 const armor=info.layers.some(a=>a.id==='armor'&&a.slot==='body');
 const isSword=a=>['elf','shadow'].includes(a.id)&&['left','right'].includes(a.slot);
 const held=new Set(info.layers.filter(isSword).map(a=>a.slot));
 const body=el('img','a2d-body'+(held.has('right')?' a2d-hide-right':'')+(held.has('left')?' a2d-hide-left':''));body.alt='';body.decoding='async';body.draggable=false;
 // The breastplate has its own fitted illustration for each underlying outfit,
 // rather than stretching one generic plate over different silhouettes.
 body.src=src('elyndar-'+(outfit==='swim'?'swim':'bard')+(armor?'-armor':'')+'.webp');body.dataset.armor=String(armor);group.append(body);
 // A second view of the same original image, clipped to the head and softly
 // blended at the neck. No new character art or independent weapon geometry.
 if(motion){const head=el('img','a2d-head-motion');head.src=body.src;head.alt='';head.draggable=false;head.decoding='async';head.setAttribute('aria-hidden','true');group.append(head);}
 // A movable forearm, hand and equipped sword are one articulated group.
 // A static original is retained as a fallback whenever motion/masks are disabled.
 const arms={};if(motion)for(const slot of held){group.className+=' a2d-pose-'+slot;const arm=el('div','a2d-arm-motion a2d-arm-'+slot),part=el('img','a2d-forearm-motion a2d-forearm-'+slot);part.src=body.src;part.alt='';part.draggable=false;part.decoding='async';part.setAttribute('aria-hidden','true');arm.append(part);group.append(arm);arms[slot]=arm;}
 for(const a of info.layers){
  const asset=ASSET[a.id];if(!asset)continue;
  names.push((a.name||asset.name)+(a.generic?' (visual genérico)':''));
  if(a.id==='armor')continue;
  const img=el('img','a2d-layer a2d-'+a.id+' a2d-slot-'+a.slot);img.src=src(asset.file);img.alt='';img.draggable=false;img.decoding='async';img.dataset.slot=a.slot;img.dataset.asset=a.id;(isSword(a)&&arms[a.slot]?arms[a.slot]:group).append(img);
 }
 // Closed fingers are drawn OVER the weapon handle. The neutral hands are
 // clipped out only for the corresponding occupied sword slot.
 for(const slot of held){const grip=el('img','a2d-grip a2d-grip-'+slot);grip.src=src('elyndar-grip-v2.webp');grip.alt='';grip.draggable=false;grip.decoding='async';grip.dataset.hand=slot;(arms[slot]||group).append(grip);}
 group.setAttribute('aria-label',(c.name||'Personagem')+' · '+(outfit==='swim'?'Fato de banho':'Traje de bardo')+(names.length?' · '+names.join(', '):''));
 stage.replaceChildren(group);
 return {text: (names.length?'Visível: '+names.join(' · '):'Sem equipamento visual aplicado.')+(info.underwearName?' · '+info.underwearName+' (sob o traje)':'')+(info.unsupported.length?' · Sem imagem 2D: '+info.unsupported.join(', '):'')+poseNote, count:names.length};
}


// Complete author-approved illustrations; the weapon and grip are authored
// together. A future pose library may add combinations without changing the saved gear.
const VYNE_FOCUSES=[
 {id:'wand',name:'Varinha Astral',slot:'right',pattern:/\bvarinha\b/},
 {id:'staff',name:'Cajado das Estrelas',slot:'right',pattern:/\bcajado\b/},
 {id:'book',name:'Grimório Celestial',slot:'left',pattern:/\bgrimorio\b|\blivro (?:magico|arcano|de feiticos)\b/},
 {id:'orb',name:'Orbe Celeste',slot:'left',pattern:/\borbe\b|\bcristal (?:magico|arcano|de foco)\b/},
 {id:'ritual-dagger',name:'Adaga Ritual da Lua',slot:'right',pattern:/\badaga\b/},
 {id:'sceptre',name:'Cetro Arcano',slot:'right',pattern:/\bcetro\b/}
];
const VYNE30_FOCUSES=[["wand-frost","Varinha de Cristal Glacial","wand","Arma","right",0.15],["sceptre-moon","Cetro Lunar","sceptre","Arma","right",0.55],["ritual-dagger-ember","Adaga Ritual de Âmbar","ritual-dagger","Arma","right",0.25],["book-ember","Grimório das Brasas","book","Livro","left",0.8],["orb-moon","Orbe Lunar","orb","Artefacto","left",0.35]];
const VYNE30_ART_RIGS={"wand":{"w":32,"h":202,"ax":16,"ay":158},"wand-frost":{"w":36,"h":202,"ax":19,"ay":158},"sceptre":{"w":100,"h":310,"ax":50,"ay":236},"sceptre-moon":{"w":95,"h":310,"ax":55,"ay":236},"ritual-dagger":{"w":59,"h":240,"ax":29,"ay":190},"ritual-dagger-ember":{"w":77,"h":240,"ax":39,"ay":190},"book":{"w":174,"h":136,"ax":87,"ay":124},"book-ember":{"w":174,"h":122,"ax":87,"ay":111},"orb":{"w":108,"h":138,"ax":54,"ay":130},"orb-moon":{"w":121,"h":130,"ax":61,"ay":122}};
const VYNE30_LEFT_RIGS={"pieces":{"x":622,"y":301},"azure":{"x":626,"y":301},"forest":{"x":615,"y":301},"burgundy":{"x":618,"y":301},"ivory":{"x":621,"y":301},"violet":{"x":623,"y":301}};
const VYNE28_OUTFITS=[["azure","Traje arcano celeste","mage",0.7],["forest","Traje de exploradora esmeralda","trousers-travel",0.7],["burgundy","Traje de saia bordô","skirt-short",0.8],["ivory","Traje de cortesã marfim","trousers-court",0.7],["violet","Traje místico violeta","skirt-long",0.8]];
const VYNE28_STAFFS=[["stars","Cajado das Estrelas",1.2],["nature","Cajado da Natureza",1.2],["moon","Cajado da Lua",1.1],["flame","Cajado da Chama",1.3],["frost","Cajado da Geada",1.1],["void","Cajado do Abismo",1.3]];
const VYNE28_RIGS={"azure":{"x":240,"y":286,"floor":992},"forest":{"x":239,"y":284,"floor":992},"burgundy":{"x":238,"y":283,"floor":992},"ivory":{"x":235,"y":287,"floor":992},"violet":{"x":235,"y":286,"floor":992}};
const VYNE28_STAFF_RIGS={"stars":{"cx":0.5067567567567568,"w":145,"h":980},"nature":{"cx":0.51010101010101,"w":194,"h":980},"moon":{"cx":0.5232558139534884,"w":168,"h":980},"flame":{"cx":0.49693251533742333,"w":159,"h":980},"frost":{"cx":0.5051546391752577,"w":189,"h":980},"void":{"cx":0.5096774193548387,"w":151,"h":980}};
const vyne28ItemId=it=>String(it?.gearCatalogId||'').match(/^modular-vyne28-(?:outfit|staff)-(.+)-v1$/)?.[1];
function vyne28Clothes(it){if(!it)return null;return VYNE28_OUTFITS.find(([id,name])=>vyne28ItemId(it)===id||norm(it.name)===norm(name))||null;}
function vyne28Staff(it){if(!it)return null;return VYNE28_STAFFS.find(([id,name])=>vyne28ItemId(it)===id||norm(it.name)===norm(name)||id==='stars'&&it.gearCatalogId==='modular-vyne-staff-v1')||null;}
const VYNE29_PIECES=[["top-ivory","Colete élfico de marfim","body",0.35],["top-burgundy","Colete élfico bordô","body",0.35],["top-forest","Colete élfico esmeralda","body",0.4],["legs-blue","Calças élficas da noite","legs",0.45],["legs-tan","Calças élficas de viagem","legs",0.45],["legs-skirt-wine","Saia élfica bordô","legs",0.35],["legs-skirt-violet","Saia élfica violeta","legs",0.5],["feet-brown","Botas élficas castanhas","feet",0.7],["feet-black","Botas élficas negras","feet",0.7],["feet-green","Botas élficas esmeralda","feet",0.7]];
function vyne29Piece(it,slot){if(!it)return null;const id=String(it.gearCatalogId||'').match(/^modular-vyne29-(.+)-v1$/)?.[1];return VYNE29_PIECES.find(([key,name,pos])=>(!slot||slot===pos)&&(id===key||norm(it.name)===norm(name)))||null;}
const VYNE29_RIG={x:233,y:285,floor:992};
const VYNE_WARDROBE={mage:'idle',swim:'swim-navy',bikini:'bikini-navy','skirt-long':'skirt-long','skirt-short':'skirt-short','trousers-travel':'trousers-travel','trousers-court':'trousers-court','swim-green':'swim-green','swim-red':'swim-red','bikini-gold':'bikini-gold','bikini-pearl':'bikini-pearl','under-navy':'under-navy','under-red':'under-red','under-ivory':'under-ivory'};
const vyneArtFile=id=>'vyne27-'+id+'.webp';
function vyneFocus(it,slot,allowGeneric=true){
 if(!it)return null;
 const n=norm(it.name),id=String(it.gearCatalogId||'').match(/^modular-vyne-(.+)-v1$/)?.[1];
 const staff=vyne28Staff(it);if(staff)return !slot||slot==='right'?{...VYNE_FOCUSES.find(x=>x.id==='staff'),staffId:staff[0],name:staff[1],item:it,generic:false}:null;
 const id30=String(it.gearCatalogId||'').match(/^modular-vyne30-(.+)-v1$/)?.[1];
 const extra=VYNE30_FOCUSES.find(([key,name])=>key===id30||norm(name)===n);
 if(extra){const focus=VYNE_FOCUSES.find(x=>x.id===extra[2]);return !slot||slot===extra[4]?{...focus,artId:extra[0],name:extra[1],item:it,generic:false}:null;}
 const found=VYNE_FOCUSES.find(x=>x.id===id||norm(x.name)===n);
 if(found)return !slot||slot===found.slot?{...found,artId:found.id,item:it,generic:false}:null;
 if(!allowGeneric)return null;
 const candidate=VYNE_FOCUSES.find(x=>(!slot||x.slot===slot)&&x.pattern.test(n));
 return candidate?{...candidate,artId:candidate.id,item:it,generic:true}:null;
}
function vynePlan(c,{outfit=pref(c).outfit,pose=pref(c).pose}={}){
 outfit=outfitId(c,outfit);pose=safePose(pose);
 const layout=window.GrimorioEquipment?.layout(c),placed=[...(layout?.assignments||[])].map(([i,slot])=>({i,slot,it:c.items[i]}));
 const right=placed.find(x=>x.slot==='right'),left=placed.find(x=>x.slot==='left');
 const r=right&&vyneFocus(right.it,'right'),l=left&&vyneFocus(left.it,'left');
 const worn=placed.filter(x=>x.slot==='underwear'&&x.it.specialItem==='vyne-underwear');
 const label=outfits(c).find(x=>x[0]===outfit)?.[1]||'Traje de maga';
 const other=placed.filter(x=>!worn.includes(x));
 const names=[],shown=new Set();let art=VYNE_WARDROBE[outfit]||'idle',title='',note='',legacy=false,modular=null;
 const body=placed.find(x=>x.slot==='body'),realOutfit=body&&vyne28Clothes(body.it),visualOutfit=VYNE28_OUTFITS.find(x=>x[2]===outfit);
 const pieces=placed.flatMap(x=>{const d=vyne29Piece(x.it,x.slot);return d?[{...x,id:d[0]}]:[];});
 const usePieces=!realOutfit&&(pieces.length>0||outfit==='modular');
 const show=x=>{if(x){shown.add(x.item);names.push(x.item.name+(x.generic?' (visual genérico)':''));}};
 const standardLegacy=outfit==='mage'&&!usePieces&&!realOutfit&&((r&&!l&&!r.generic&&(r.id==='staff'?r.staffId==='stars':r.artId===r.id))||(!r&&l&&!l.generic&&l.artId===l.id)||(r?.id==='wand'&&r.artId==='wand'&&l?.id==='book'&&l.artId==='book'&&!r.generic&&!l.generic));
 const focusPlan=(chosen,pieceMap)=>({
  outfit:chosen,pieces:pieceMap,
  staff:r?.id==='staff'&&(pose==='auto')?(r.staffId||'stars'):null,
  rightFocus:pose==='auto'&&r&&r.id!=='staff'?r.artId:null,
  leftFocus:pose==='auto'&&l?l.artId:null,
  custom:pose==='auto'&&r?.id==='staff'&&r.generic?r.item.image:null,generic:pose==='auto'&&!!r?.generic
 });
 if(pose==='profile'){
  art='profile';title='Pose de perfil · Biquíni azul original';note='Vista de perfil preparada para o biquíni original.';
 }else if(usePieces&&(pose==='idle'&&outfit==='modular'||pose==='auto')){
  art='modular-pieces';
  modular=focusPlan('pieces',Object.fromEntries(pieces.map(p=>[p.slot,p.id])));
  if(pose==='auto'){show(r);show(l);}for(const p of pieces){shown.add(p.it);names.push(p.it.name);}
  title=(pose==='auto'&&(r||l)?'Pose automática: ':'Equipamento real: ')+(names.join(' · ')||'Traje base');
  if(pose==='auto'&&r?.id==='staff'&&r.generic)note='Cajado genérico; usa uma imagem vertical transparente compatível quando disponível.';
 }else if(pose==='auto'&&!standardLegacy&&(r||l||realOutfit)){
  const chosen=realOutfit||visualOutfit||VYNE28_OUTFITS[0];
  modular=focusPlan(chosen[0]);
  art='modular-staff';show(r);show(l);if(realOutfit){shown.add(body.it);names.push(body.it.name);}
  title=(r||l?'Pose automática: ':'Pose de espera: ')+[...names,...(!realOutfit?[chosen[1]]:[])].join(' · ');
  if(!realOutfit&&!visualOutfit)note='Traje de combate preparado; guarda-roupa preservado.';if(realOutfit&&pieces.length)note='Traje completo: retira-o para visualizar as peças individuais.';
  if(r?.id==='staff'&&r.generic)note=[note,'Cajado genérico; usa uma imagem vertical transparente compatível quando disponível.'].filter(Boolean).join(' · ');
 }else if(pose==='auto'&&(r||l)){
  if(r?.id==='wand'&&l?.id==='book'){art='wand-book';show(r);show(l);}
  else {const primary=r||l;art=primary.id;show(primary);}
  title='Pose automática: '+names.join(' · ');if(outfit!=='mage')note='A pose de combate utiliza o traje de maga; guarda-roupa preservado.';
 }else if(pose==='auto'&&['mage','swim','bikini'].includes(outfit)&&actual(c).layers.some(x=>['armor','elf','shadow','shield'].includes(x.id))){
  // Retain the previous supported sword/shield/armor renderer for these three original costumes.
  legacy=true;title='Equipamento real';
 }else {
  const neutral=art==='idle'||art.startsWith('under-');
  title=(neutral?'Pose de descanso':'Pose elegante')+' · '+label;
  if((pose==='idle'&&!neutral)||(pose==='elegant'&&neutral))note='Este conjunto usa a pose ilustrada disponível.';
 }
 const missing=other.filter(x=>!shown.has(x.it)).map(x=>x.it.name||'Objeto sem nome');
 for(const i of layout?.unplaced||[])missing.push(c.items[i].name||'Objeto sem nome');
 const text=[title,note,pose!=='auto'&&other.some(x=>!shown.has(x.it))?'Equipamento real mantido; restantes peças ocultas nesta vista.':'',pose==='auto'&&missing.length?'Sem pose 2D para: '+missing.join(', '):'',worn.length?worn.map(x=>x.it.name).join(', ')+(outfit.startsWith('under-')?' · equipada':' (sob o traje)'):''].filter(Boolean).join(' · ');
 return {art,title,text,count:shown.size,pose,legacy,modular,missing,shown:[...shown].map(x=>x.name)};
}
function staffLayer(group,staff,rig){
 const a=VYNE28_STAFF_RIGS[staff],img=el('img','a2d-vyne28-staff');
 img.src=src('vyne28-staff-'+staff+'.webp');img.alt='';img.draggable=false;img.decoding='async';img.dataset.staff=staff;
 Object.assign(img.style,{left:(rig.x-a.cx*a.w)/768*100+'%',top:(rig.floor-a.h)/1024*100+'%',width:a.w/768*100+'%',height:a.h/1024*100+'%',zIndex:'0'});
 group.append(img);return img;
}
function focusLayer(group,id,rig,slot){
 const a=VYNE30_ART_RIGS[id];if(!a||!rig)return null;
 const img=el('img','a2d-vyne30-focus a2d-vyne30-'+slot);img.src=src('vyne30-focus-'+id+'.webp');img.alt='';img.draggable=false;img.decoding='async';img.dataset.focus=id;
 Object.assign(img.style,{left:(rig.x-a.ax)/768*100+'%',top:(rig.y-a.ay)/1024*100+'%',width:a.w/768*100+'%',height:a.h/1024*100+'%',zIndex:'0'});
 group.append(img);return img;
}
function mountVyneFocuses(group,stage,plan,rig,key){
 const {staff,rightFocus,leftFocus}=plan.modular;
 const layers=[staff?staffLayer(group,staff,rig):null,rightFocus?focusLayer(group,rightFocus,rig,'right'):null,leftFocus?focusLayer(group,leftFocus,VYNE30_LEFT_RIGS[key],'left'):null].filter(Boolean);
 for(const layer of layers)layer.onerror=()=>{if(group.isConnected){layer.remove();stage.append(el('p','gear-preview-message','Imagem da arma mágica indisponível.'));}};
 group.dataset.rightFocus=rightFocus||'';group.dataset.leftFocus=leftFocus||'';
 return staff?layers[0]:null;
}
async function customVyneStaff(group,defaultLayer,data,rig){
 // Only isolated upright PNG/WebP staff art is accepted; an ordinary inventory icon
 // remains the icon and the preview uses the known generic art.
 if(!/^data:image\/(png|webp);base64,[A-Za-z0-9+/=]+$/i.test(data||''))return;
 const image=await new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=data;});
 if(!group.isConnected||!image.width||!image.height)return;
 const scale=Math.min(1,1024/Math.max(image.width,image.height)),w=Math.max(1,Math.round(image.width*scale)),h=Math.max(1,Math.round(image.height*scale));
 const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;const cx=canvas.getContext('2d',{willReadFrequently:true});if(!cx)return;
 cx.drawImage(image,0,0,w,h);const px=cx.getImageData(0,0,w,h).data;let x1=w,y1=h,x2=0,y2=0;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(px[(y*w+x)*4+3]>35){x1=Math.min(x,x1);x2=Math.max(x,x2);y1=Math.min(y,y1);y2=Math.max(y,y2);}
 const bw=x2-x1+1,bh=y2-y1+1;if(bh<100||bw<4||bh/bw<3||x1===0&&x2===w-1&&y1===0&&y2===h-1&&px[3]>200)return;
 const shaft=y=>{let min=w,max=-1;for(let x=x1;x<=x2;x++)if(px[(y*w+x)*4+3]>100){min=Math.min(min,x);max=Math.max(max,x);}return max>=min?{x:(min+max)/2,width:max-min+1}:null;};
 const anchor=shaft(Math.round(y1+bh*.28)),lower=shaft(Math.round(y1+bh*.77));if(!anchor||!lower||anchor.width>bw*.55||Math.abs(anchor.x-lower.x)>bw*.16)return;
 const targetH=980,targetW=bw/bh*targetH,body=document.createElement('canvas');body.width=768;body.height=1024;body.className='a2d-vyne28-custom';
 Object.assign(body.style,{position:'absolute',inset:'0',width:'100%',height:'100%',zIndex:'0',pointerEvents:'none'});
 const draw=body.getContext('2d');if(!draw)return;draw.drawImage(canvas,x1,y1,bw,bh,rig.x-(anchor.x-x1)/bw*targetW,rig.floor-targetH,targetW,targetH);
 if(group.isConnected){defaultLayer.remove();group.append(body);group.dataset.customStaff='true';}
}
function mountVyneModular(stage,c,plan){
 const {outfit,staff,custom,leftFocus}=plan.modular,rig=VYNE28_RIGS[outfit];
 const group=el('div','a2d-composition a2d-profile-vyne a2d-vyne27 a2d-vyne28');group.dataset.profile='vyne';group.dataset.pose='modular-staff';group.dataset.poseMode=plan.pose;group.dataset.outfit=outfit;group.dataset.staff=staff||'';group.setAttribute('role','img');group.setAttribute('aria-label',(c.name||'Vyne')+' · '+plan.text);
 const layer=mountVyneFocuses(group,stage,plan,rig,outfit),body=el('img','a2d-body');body.alt='';body.decoding='async';body.draggable=false;body.src=src(leftFocus?'vyne30-left-'+outfit+'.webp':'vyne28-outfit-'+outfit+'.webp');
 body.onerror=()=>{if(group.isConnected){for(const img of group.querySelectorAll('.a2d-vyne30-focus,.a2d-vyne28-staff'))img.remove();body.onerror=null;body.src=src('vyne28-outfit-'+outfit+'.webp');stage.append(el('p','gear-preview-message','Pose modular indisponível.'));}};
 if(layer)layer.onerror=()=>{if(group.isConnected){layer.remove();stage.append(el('p','gear-preview-message','Imagem do cajado indisponível.'));}};
 group.append(body);stage.replaceChildren(group);
 if(custom&&layer&&typeof Image!=='undefined')customVyneStaff(group,layer,custom,rig).catch(()=>{});
 return {text:plan.text,count:plan.count,pose:'modular-staff'};
}
function mountVynePieces(stage,c,plan){
 const {pieces,staff,custom,leftFocus}=plan.modular,rig=VYNE29_RIG;
 const group=el('div','a2d-composition a2d-profile-vyne a2d-vyne27 a2d-vyne29');group.dataset.profile='vyne';group.dataset.pose='modular-pieces';group.dataset.poseMode=plan.pose;group.dataset.staff=staff||'';group.dataset.layers=Object.values(pieces).join(',');group.setAttribute('role','img');group.setAttribute('aria-label',(c.name||'Vyne')+' · '+plan.text);
 const layer=mountVyneFocuses(group,stage,plan,rig,'pieces');
 const add=(id,z,cls='a2d-vyne29-piece')=>{const img=el('img',cls);img.src=src(id==='base'&&leftFocus?'vyne30-left-pieces.webp':'vyne29-'+id+'.webp');img.alt='';img.draggable=false;img.decoding='async';img.dataset.piece=id;Object.assign(img.style,{inset:'0',width:'100%',height:'100%',zIndex:String(z)});img.onerror=()=>{if(group.isConnected){img.remove();stage.append(el('p','gear-preview-message','Imagem da peça indisponível: '+id));}};group.append(img);return img;};
 add('base',1,'a2d-body');
 // The base and clothing are registered to the same 768×1024 reference pose.
 if(pieces.legs)add(pieces.legs,pieces.legs==='legs-skirt-violet'?4:2);
 if(pieces.feet)add(pieces.feet,3);
 if(pieces.body)add(pieces.body,5);
 stage.replaceChildren(group);
 if(custom&&layer&&typeof Image!=='undefined')customVyneStaff(group,layer,custom,rig).catch(()=>{});
 return {text:plan.text,count:plan.count,pose:'modular-pieces'};
}
function mountVyne(stage,c,plan){
 if(plan.modular?.outfit==='pieces')return mountVynePieces(stage,c,plan);
 if(plan.modular)return mountVyneModular(stage,c,plan);
 const group=el('div','a2d-composition a2d-profile-vyne a2d-vyne27');group.dataset.profile='vyne';group.dataset.pose=plan.art;group.dataset.poseMode=plan.pose;group.setAttribute('role','img');group.setAttribute('aria-label',(c.name||'Vyne')+' · '+plan.text);
 const body=el('img','a2d-body');body.alt='';body.decoding='async';body.draggable=false;body.src=src(vyneArtFile(plan.art));body.onerror=()=>{if(group.isConnected){body.onerror=null;body.src=src('vyne-mage.webp');stage.append(el('p','gear-preview-message','Não foi possível carregar esta pose.'));}};group.append(body);stage.replaceChildren(group);
 return {text:plan.text,count:plan.count,pose:plan.art};
}


const BARRIL34_PACK=[["ashes-sword","Espada das Cinzas","Arma","weapon",1.4],["round-dragon-shield","Escudo Redondo Dracónico","Escudo","left",2.2],["frost-greatsword","Montante Rúnico da Geada","Arma","both",3],["amethyst-staff","Cajado de Ametista","Arma","right",1.4],["emerald-grimoire","Grimório Esmeralda","Livro","left",0.8],["turquoise-sceptre","Cetro de Turquesa","Arma","right",0.7],["amber-orb","Orbe de Âmbar","Artefacto","left",0.45],["explorer-top","Colete do Explorador Dracónico","Vestuário","body",0.6],["noble-top","Colete do Nobre Dracónico","Vestuário","body",0.55],["hunter-top","Colete do Caçador Dracónico","Vestuário","body",0.65],["obsidian-top","Peitoral de Escamas de Obsidiana","Armadura","body",2.2],["astral-top","Traje Arcano das Constelações","Vestuário","body",0.8],["tavern-top","Colete de Taberna Dracónico","Vestuário","body",0.55],["explorer-legs","Calças do Explorador Dracónico","Vestuário","legs",0.8],["noble-legs","Calças do Nobre Dracónico","Vestuário","legs",0.8],["hunter-legs","Calças do Caçador Dracónico","Vestuário","legs",0.8],["obsidian-legs","Calças de Escamas de Obsidiana","Vestuário","legs",0.9],["astral-legs","Calças Arcanas das Constelações","Vestuário","legs",0.8],["tavern-legs","Calças de Taberna Dracónicas","Vestuário","legs",0.8],["explorer-feet","Botas do Explorador Dracónico","Vestuário","feet",0.9],["noble-feet","Botas do Nobre Dracónico","Vestuário","feet",0.9],["hunter-feet","Botas do Caçador Dracónico","Vestuário","feet",1],["obsidian-feet","Botas de Escamas de Obsidiana","Vestuário","feet",1.1],["astral-feet","Botas Arcanas das Constelações","Vestuário","feet",0.9],["tavern-feet","Botas de Taberna Dracónicas","Vestuário","feet",0.9]];
const BARRIL34_KEYS=new Set(BARRIL34_PACK.map(x=>x[0]));
const BARRIL31_PACK=[["top-pact","Colete do Pacto","Vestuário","body",0.9],["top-travel","Gibão rubro de viagem","Vestuário","body",0.85],["top-scale","Peitoral leve de escamas negras","Armadura","body",2.2],["legs-black","Calças de couro do Pacto","Vestuário","legs",0.8],["legs-brown","Calças dracónicas de viagem","Vestuário","legs",0.8],["legs-ruby","Calças rúnicas rubras","Vestuário","legs",0.9],["feet-black","Botas dracónicas negras","Vestuário","feet",0.9],["feet-bronze","Botas dracónicas de bronze","Vestuário","feet",1.1],["feet-ruby","Botas dracónicas rubras","Vestuário","feet",1],["pact-blade","Espada do Pacto Dracónico","Arma","weapon",1.5],["obsidian-dagger","Adaga de Obsidiana Dracónica","Arma","weapon",0.35],["ember-staff","Cajado das Brasas Dracónicas","Arma","right",1.4],["pact-sceptre","Cetro do Pacto Dracónico","Arma","right",0.7],["dragon-shield","Escudo Dracónico","Escudo","left",2.2],["ember-book","Grimório do Pacto","Livro","left",0.9],["ember-orb","Orbe das Brasas","Artefacto","left",0.45],["greatsword","Montante Dracónico do Pacto","Arma","both",3],...BARRIL34_PACK];
const BARRIL31_ART={"pact-blade":{"w":142,"h":480,"ax":71,"ay":394},"obsidian-dagger":{"w":81,"h":285,"ax":41,"ay":234},"ember-staff":{"w":123,"h":920,"ax":62,"ay":467},"pact-sceptre":{"w":98,"h":340,"ax":49,"ay":248},"dragon-shield":{"w":236,"h":352,"ax":118,"ay":127},"ember-book":{"w":207,"h":108,"ax":104,"ay":98},"ember-orb":{"w":117,"h":155,"ax":59,"ay":146}};
const BARRIL31_RIGS={"pieces":{"right":{"x":165,"y":511},"left":{"x":601,"y":511},"palm":{"x":650,"y":382},"floor":978},"warlock":{"right":{"x":176,"y":516},"left":{"x":608,"y":514},"palm":{"x":658,"y":368},"floor":978}};
const BARRIL31_ID=it=>String(it?.gearCatalogId||'').match(/^modular-barril(?:31|34)-(.+)-v1$/)?.[1];
function barrilEntry(it,slot){
 if(!it)return null;
 const id=BARRIL31_ID(it),n=norm(it.name);
 return BARRIL31_PACK.find(([key,name,type,kind])=>(id===key||n===norm(name))&&(!slot||kind===slot||(kind==='weapon'||kind==='both')&&['right','left'].includes(slot)))||null;
}
const barrilPiece=(it,slot)=>{const entry=barrilEntry(it,slot);if(entry&&['body','legs','feet'].includes(entry[3]))return entry;if(slot==='body'&&visual(it,slot)?.id==='armor'&&!visual(it,slot)?.generic)return ['steel',it.name,'Armadura','body',it.weightKg];return null;};
function barrilTwoHand(it){
 if(!it)return null;
 const entry=barrilEntry(it,'both');
 const name=norm(it.name);
 if(entry?.[0]==='frost-greatsword')return {id:entry[0],file:'barril34-art-frost-greatsword.webp',item:it,generic:false,shape:'twohand'};
 if(entry?.[0]!=='greatsword'&&!/\b(montante|espad[ao]o|espada|greatsword|claymore)\b/.test(name))return null;
 return {id:'greatsword',file:'barril33-greatsword.webp',item:it,generic:entry?.[0]!=='greatsword',shape:'twohand'};
}
const BARRIL34_ART={
 'ashes-sword':{w:104,h:370,ax:52,ay:292,shape:'grip'},
 'round-dragon-shield':{w:238,h:356,ax:100,ay:154,shape:'shield'},
 'amethyst-staff':{w:215,h:880,ax:107,ay:290,shape:'staff'},
 'emerald-grimoire':{w:230,h:174,ax:119,ay:161,shape:'palm'},
 'turquoise-sceptre':{w:86,h:334,ax:43,ay:221,shape:'grip'},
 'amber-orb':{w:125,h:126,ax:62,ay:114,shape:'palm'}
};
const barrilNewFocus=(it,slot)=>{const d=barrilEntry(it,slot);return d&&['right','left','weapon'].includes(d[3])?d:null;};
function barrilFocus(it,slot){
 if(!it)return null;
 const n=norm(it.name),d=barrilNewFocus(it,slot);
 if(d&&BARRIL34_ART[d[0]]){const a=BARRIL34_ART[d[0]];return {id:d[0],file:'barril34-art-'+d[0]+'.webp',spec:a,item:it,generic:false,shape:a.shape};}
 if(d)return {id:d[0],file:'barril31-art-'+d[0]+'.webp',spec:BARRIL31_ART[d[0]],item:it,generic:false,shape:d[0]==='dragon-shield'?'shield':d[0]==='ember-book'||d[0]==='ember-orb'?'palm':d[0]==='ember-staff'?'staff':'grip'};
 // Reuse other adventurers' established item art on this character's own rig.
 const old=visual(it,slot),v=vyneFocus(it,slot,false);
 if(v){
  if(v.id==='staff'){const a=VYNE28_STAFF_RIGS[v.staffId||'stars'];return {id:v.staffId||'stars',file:'vyne28-staff-'+(v.staffId||'stars')+'.webp',spec:{w:Math.round(a.w*.98),h:960,ax:Math.round(a.cx*a.w*.98),ay:480},item:it,shape:'staff',generic:false};}
  const a=VYNE30_ART_RIGS[v.artId||v.id];
  if(a){const scale=1.18;return {id:v.artId||v.id,file:'vyne30-focus-'+(v.artId||v.id)+'.webp',spec:{w:Math.round(a.w*scale),h:Math.round(a.h*scale),ax:Math.round(a.ax*scale),ay:Math.round(a.ay*scale)},item:it,shape:slot==='left'?'palm':'grip',generic:false};}
 }
 if(old&&['elf','shadow','rapier','dagger','mace','shield'].includes(old.id)){
  const r={elf:[175,618,.82,535],shadow:[190,620,.83,535],rapier:[258,996,.812,535],dagger:[232,700,.754,290],mace:[176,787,.782,415],shield:[403,590,.42,350]}[old.id],w=Math.round(r[0]/r[1]*r[3]);
  return {id:old.id,file:ASSET[old.id].file,spec:{w,h:r[3],ax:w/2,ay:r[3]*r[2]},item:it,generic:old.generic,shape:old.id==='shield'?'shield':'grip'};
 }
 let fallback=null;
 if(slot==='left'&&/escudo|broquel/.test(n))fallback='dragon-shield';
 else if(slot==='left'&&/grimorio|livro (?:arcano|magico|de feiticos)/.test(n))fallback='ember-book';
 else if(slot==='left'&&/orbe|cristal (?:arcano|magico|de foco)/.test(n))fallback='ember-orb';
 else if(slot==='right'&&/cajado/.test(n))fallback='ember-staff';
 else if(slot==='right'&&/varinha/.test(n)){const a=VYNE30_ART_RIGS.wand;return {id:'wand',file:'vyne30-focus-wand.webp',spec:{w:Math.round(a.w*1.18),h:Math.round(a.h*1.18),ax:Math.round(a.ax*1.18),ay:Math.round(a.ay*1.18)},item:it,shape:'grip',generic:true};}
 else if(slot==='right'&&/cetro/.test(n))fallback='pact-sceptre';
 else if(/adaga/.test(n))fallback='obsidian-dagger';
 else if(/espada/.test(n))fallback='pact-blade';
 if(!fallback)return null;
 const entry=BARRIL31_PACK.find(x=>x[0]===fallback);
 const f=barrilFocus({name:entry[1],gearCatalogId:'modular-barril31-'+fallback+'-v1'},slot);
 return f?{...f,item:it,generic:true}:null;
}
function barrilPlan(c,{outfit=pref(c).outfit,pose=pref(c).pose}={}){
 outfit=outfitId(c,outfit);
 const layout=window.GrimorioEquipment?.layout(c);
 const placed=[...(layout?.assignments||[])].map(([i,slot])=>({i,slot,it:c.items[i]}));
 const pieces=placed.flatMap(x=>{const d=barrilPiece(x.it,x.slot);return d?[{...x,id:d[0]}]:[];});
 const right=barrilFocus(placed.find(x=>x.slot==='right')?.it,'right'),left=barrilFocus(placed.find(x=>x.slot==='left')?.it,'left');
 const both=barrilTwoHand(placed.find(x=>x.slot==='both')?.it);
 const modular=outfit==='modular'||pieces.length>0;
 // Preserve the old fitted steel peitoral and old appearance if no modular equipment is selected.
 if(!modular&&!right&&!left&&!both&&pose!=='attack'&&!placed.some(x=>x.slot==='both'))return null;
 const body=modular?'pieces':outfit==='swim'?'swim':'warlock';
 const showHands=pose!=='idle';
 const r=showHands?right:null,l=showHands?left:null,b=showHands?both:null;
 const attack=showHands&&(pose==='attack'||!!(r||l||b));
 const shown=new Set([...pieces.map(p=>p.it),...([r,l,b].filter(Boolean).map(f=>f.item))]);
 const missing=placed.filter(x=>!shown.has(x.it)).map(x=>x.it.name||'Objeto sem nome');
 for(const i of layout?.unplaced||[])missing.push(c.items[i].name||'Objeto sem nome');
 const names=[...pieces.map(p=>p.it.name),...[r,l,b].filter(Boolean).map(f=>f.item.name+(f.generic?' (visual genérico)':''))];
 const text=[(b?'Pose de ataque · duas mãos: ':attack?'Pose de ataque: ':'Equipamento real: ')+(names.join(' · ')||(body==='warlock'?'Traje de bruxo original':body==='swim'?'Calções de banho':'Traje base')),missing.length?(showHands?'Sem imagem 2D: ':'Oculto nesta vista: ')+missing.join(', '):''].filter(Boolean).join(' · ');
 return {body,pieces:Object.fromEntries(pieces.map(p=>[p.slot,p.id])),right:r,left:l,both:b,palm:l?.shape==='palm',attack,count:shown.size,missing,text,pose:showHands?'auto':'idle'};
}
function mountBarril(stage,c,plan){
 if(plan.body!=='warlock')return mountBarril34(stage,c,plan);
 if(plan.both)return mountBarrilTwoHand(stage,c,plan);
 if(plan.attack)return mountBarrilAttack(stage,c,plan);
 const {body,pieces,right,left,palm}=plan,rig=BARRIL31_RIGS[body==='warlock'?'warlock':'pieces'];
 const group=el('div','a2d-composition a2d-profile-barril a2d-barril31');group.dataset.profile='barril';group.dataset.pose=palm?'barril-palm':'barril-grip';group.dataset.layers=Object.values(pieces).join(',');group.dataset.rightFocus=right?.id||'';group.dataset.leftFocus=left?.id||'';group.setAttribute('role','img');group.setAttribute('aria-label',(c.name||'Barril')+' · '+plan.text);
 function img(file,z,cls='a2d-barril31-piece'){
  const e=el('img',cls);e.src=src(file);e.alt='';e.draggable=false;e.decoding='async';Object.assign(e.style,{zIndex:String(z)});e.onerror=()=>{if(group.isConnected){e.remove();stage.append(el('p','gear-preview-message','Imagem de equipamento indisponível.'));}};group.append(e);return e;
 }
 function focus(f,slot){if(!f||!f.spec)return;const a=f.spec,anchor=f.shape==='palm'?rig.palm:rig[slot];const z=f.shape==='shield'?6:0;const e=img(f.file,z,'a2d-barril31-focus');e.dataset.slot=slot;e.dataset.focus=f.id;
  // Symbols and shields are centred on the hand. Tall staffs sit on the shared floor without floating.
  const y=f.shape==='staff'?rig.floor-a.h:anchor.y-a.ay;
  Object.assign(e.style,{left:(anchor.x-a.ax)/768*100+'%',top:y/1024*100+'%',width:a.w/768*100+'%',height:a.h/1024*100+'%'});
 }
 focus(right,'right');focus(left,'left');
 let file=body==='warlock'?(palm?'barril31-warlock-palm.webp':'barril-warlock-grip.webp'):(palm?'barril31-pieces-palm.webp':'barril-swim-grip.webp');
 if(!right&&!left)file=body==='warlock'?'barril-warlock.webp':'barril-swim.webp';
 const e=img(file,1,'a2d-body');Object.assign(e.style,{inset:'0',width:'100%',height:'100%'});
 for(const [slot,z] of [['legs',2],['feet',3],['body',4]])if(pieces[slot]){const elem=img(pieces[slot]==='steel'?'barril32-rest-steel.webp':'barril31-piece-'+pieces[slot]+'.webp',z);elem.dataset.piece=pieces[slot];Object.assign(elem.style,{inset:'0',width:'100%',height:'100%'});}
 stage.replaceChildren(group);return {text:plan.text,count:plan.count,pose:group.dataset.pose};
}

// Barril's combat stance uses separate fitted sprites; held objects are above the body,
// with the exact same illustrated hand rendered above the handle to create real occlusion.
const BARRIL32_RIGS={
 pieces:{right:{x:208,y:418,angle:-5},left:{x:613,y:309,angle:5},palm:{x:656,y:345},shield:{x:592,y:326},floor:970},
 warlock:{right:{x:205,y:418,angle:-5},left:{x:635,y:334,angle:5},palm:{x:640,y:350},shield:{x:614,y:347},floor:970}
};
function mountBarrilAttack(stage,c,plan){
 const {body,pieces,right,left,palm}=plan,key=body==='warlock'?'warlock':'pieces',rig=BARRIL32_RIGS[key];
 const group=el('div','a2d-composition a2d-profile-barril a2d-barril32');group.dataset.profile='barril';group.dataset.pose=palm?'barril-attack-magic':'barril-attack';group.dataset.layers=Object.values(pieces).join(',');group.dataset.rightFocus=right?.id||'';group.dataset.leftFocus=left?.id||'';group.setAttribute('role','img');group.setAttribute('aria-label',(c.name||'Barril')+' · '+plan.text);
 function img(file,z,cls='a2d-barril32-piece',full=true){
  const e=el('img',cls);e.src=src(file);e.alt='';e.draggable=false;e.decoding='async';Object.assign(e.style,{zIndex:String(z)});if(full)Object.assign(e.style,{inset:'0',width:'100%',height:'100%'});
  e.onerror=()=>{if(group.isConnected){e.remove();stage.append(el('p','gear-preview-message','Imagem de equipamento indisponível.'));}};group.append(e);return e;
 }
 img('barril32-'+key+(palm?'-palm':'-grip')+'.webp',1,'a2d-body');
 for(const [slot,z] of [['legs',2],['feet',3],['body',4]])if(pieces[slot]){const e=img('barril32-piece-'+pieces[slot]+'.webp',z);e.dataset.piece=pieces[slot];}
 function held(f,slot){
  if(!f?.spec)return;
  const mode=f.shape,a=f.spec,anchor=mode==='palm'?{...rig.palm,y:rig.palm.y-(/book/.test(f.id)?18:0)}:mode==='shield'?rig.shield:rig[slot];
  let w=a.w,h=a.h,ax=a.ax,ay=a.ay,angle=0;
  if(mode==='staff'){
   // Combat staff is held, not pinned to the ground: the shaft passes exactly through the fist.
   const scale=Math.min(1,905/h);w*=scale;h*=scale;ax*=scale;ay=anchor.y-62;
  }else if(mode==='shield'){
   const scale=1.10;w*=scale;h*=scale;ax=BARRIL34_KEYS.has(f.id)?a.ax*scale:w*.51;ay=BARRIL34_KEYS.has(f.id)?a.ay*scale:h*.43;angle=-6;
  }else if(mode==='palm'){
   const scale=Math.min(1,185/w);w*=scale;h*=scale;ax*=scale;ay*=scale;
  }else{
   // Leave the blade inside the illustration, even with the off-hand raised.
   const scale=Math.min(1,(anchor.y-25)/Math.max(1,ay));w*=scale;h*=scale;ax*=scale;ay*=scale;angle=anchor.angle||0;
  }
  const e=img(f.file,mode==='shield'?8:5,'a2d-barril32-focus',false);e.dataset.slot=slot;e.dataset.focus=f.id;
  Object.assign(e.style,{left:(anchor.x-ax)/768*100+'%',top:(anchor.y-ay)/1024*100+'%',width:w/768*100+'%',height:h/1024*100+'%',transformOrigin:ax/w*100+'% '+ay/h*100+'%',transform:'rotate('+angle+'deg)'});
  // The actual hand is the foreground layer; shield covers the gripping fist naturally.
  if(mode!=='shield'||f.id==='round-dragon-shield'){const hand=img('barril32-'+key+'-hand-'+(mode==='palm'?'palm':slot)+'.webp',mode==='shield'?9:7,'a2d-barril32-hand');hand.dataset.grip=slot;}
 }
 held(right,'right');held(left,'left');
 stage.replaceChildren(group);return {text:plan.text,count:plan.count,pose:group.dataset.pose};
}

// Two-hand rig: the two grip anchors lie on the sword's axis. Separate foreground hands
// hide the handle naturally, while clothing remains independent of the held object.
const BARRIL33_RIGS={
 pieces:{upper:[286,372],lower:[314,450]},
 warlock:{upper:[207,368],lower:[205,438]}
};
function mountBarrilTwoHand(stage,c,plan){
 const {body,pieces,both}=plan,key=body==='warlock'?'warlock':'pieces',rig=BARRIL33_RIGS[key];
 const group=el('div','a2d-composition a2d-profile-barril a2d-barril33');group.dataset.profile='barril';group.dataset.pose='barril-attack-twohand';group.dataset.layers=Object.values(pieces).join(',');group.dataset.bothFocus=both.id;group.setAttribute('role','img');group.setAttribute('aria-label',(c.name||'Barril')+' · '+plan.text);
 function img(file,z,cls='a2d-barril33-piece',full=true){
  const e=el('img',cls);e.src=src(file);e.alt='';e.draggable=false;e.decoding='async';Object.assign(e.style,{zIndex:String(z)});if(full)Object.assign(e.style,{inset:'0',width:'100%',height:'100%'});
  e.onerror=()=>{if(group.isConnected){e.remove();stage.append(el('p','gear-preview-message','Imagem de equipamento indisponível.'));}};group.append(e);return e;
 }
 img('barril33-'+key+'-base.webp',1,'a2d-body');
 for(const [slot,z] of [['legs',2],['feet',3],['body',4]])if(pieces[slot]){const e=img('barril33-piece-'+pieces[slot]+'.webp',z);e.dataset.piece=pieces[slot];}
 if(key==='pieces'&&(pieces.body||pieces.legs))img('barril33-pieces-arms.webp',5,'a2d-barril33-arms');
 const [x,y]=rig.upper,[lx,ly]=rig.lower,dx=lx-x,dy=ly-y;
 const h=Math.hypot(dx,dy)/.15,w=h*(both.id==='frost-greatsword'?301/999:459/1534),ax=w/2,ay=h*.70,angle=Math.atan2(-dx,dy)*180/Math.PI;
 const e=img(both.file,6,'a2d-barril33-focus',false);e.dataset.slot='both';e.dataset.focus=both.id;
 Object.assign(e.style,{left:(x-ax)/768*100+'%',top:(y-ay)/1024*100+'%',width:w/768*100+'%',height:h/1024*100+'%',transformOrigin:'50% 70%',transform:'rotate('+angle+'deg)'});
 const hand=img('barril33-'+key+'-hands.webp',7,'a2d-barril33-hand');hand.dataset.grip='both';
 stage.replaceChildren(group);return {text:plan.text,count:plan.count,pose:group.dataset.pose};
}

// Barril 0.6.7.34: fitted garments, pose family and isolated grips. No inventory mutations.
function mountBarril34(stage,c,plan){
 const {pieces,right,left,both}=plan;
 const k=both?'two':plan.attack?(plan.palm?'palm':'grip'):'rest';
 const group=el('div','a2d-composition a2d-profile-barril a2d-barril34');
 group.dataset.profile='barril';group.dataset.pose=k==='two'?'barril-attack-twohand':k==='palm'?'barril-attack-magic':k==='grip'?'barril-attack':'barril-grip';group.dataset.rig=k;group.dataset.layers=Object.values(pieces).join(',');group.dataset.rightFocus=right?.id||'';group.dataset.leftFocus=left?.id||'';group.dataset.bothFocus=both?.id||'';
 group.setAttribute('role','img');group.setAttribute('aria-label',(c.name||'Barril')+' · '+plan.text);
 function img(file,z,cls='a2d-barril34-piece',full=true){const e=el('img',cls);e.src=src(file);e.alt='';e.draggable=false;e.decoding='async';Object.assign(e.style,{zIndex:String(z)});if(full)Object.assign(e.style,{inset:'0',width:'100%',height:'100%'});e.onerror=()=>{if(group.isConnected){e.remove();stage.append(el('p','gear-preview-message','Imagem de equipamento indisponível.'));}};group.append(e);return e;}
 const prefix='barril34-'+k+'-';img(prefix+'base.webp',1,'a2d-body');
 for(const [slot,z] of [['legs',2],['feet',3],['body',4]])if(pieces[slot]){const e=img(prefix+pieces[slot]+'.webp',z);e.dataset.piece=pieces[slot];}
 if(k==='two'&&(pieces.body||pieces.legs))img('barril33-pieces-arms.webp',5,'a2d-barril34-arms');
 function place(f,slot,x,y,w,h,ax,ay,angle=0,z=6){const e=img(f.file,z,'a2d-barril34-focus',false);e.dataset.slot=slot;e.dataset.focus=f.id;Object.assign(e.style,{left:(x-ax)/768*100+'%',top:(y-ay)/1024*100+'%',width:w/768*100+'%',height:h/1024*100+'%',transformOrigin:ax/w*100+'% '+ay/h*100+'%',transform:'rotate('+angle+'deg)'});return e;}
 if(k==='two'){
  const [x,y]=[286,372],dx=28,dy=78,h=Math.hypot(dx,dy)/.15,w=h*(both.id==='frost-greatsword'?301/999:459/1534),ax=w/2,ay=h*.70;
  place(both,'both',x,y,w,h,ax,ay,Math.atan2(-dx,dy)*180/Math.PI);const hand=img(prefix+'hands.webp',9,'a2d-barril34-hand');hand.dataset.grip='both';
 }else if(k!=='rest'){
  function held(f,slot){if(!f?.spec)return;const a=f.spec,mode=f.shape,newArt=BARRIL34_KEYS.has(f.id),palm=mode==='palm';
   let x=slot==='right'?145:palm?528:546,y=slot==='right'?292:palm?350:337,w=a.w,h=a.h,ax=a.ax,ay=a.ay,angle=0;
   if(mode==='staff'){const scale=Math.min(1,885/h);w*=scale;h*=scale;ax*=scale;ay=y-24;}
   else if(mode==='shield'){const scale=newArt?1:1.04;w*=scale;h*=scale;ax*=scale;ay*=scale;angle=newArt?0:-7;}
   else if(palm){const scale=Math.min(1,(newArt?230:205)/w);w*=scale;h*=scale;ax*=scale;ay*=scale;if(!newArt)y-=4;}
   else{angle=slot==='right'?12:-12;const scale=Math.min(1,(y-16)/Math.max(1,ay));w*=scale;h*=scale;ax*=scale;ay*=scale;}
   place(f,slot,x,y,w,h,ax,ay,angle,mode==='shield'?7:6);
   // This is the actual hand cut from the same pose, in front of the item handle.
   if(mode!=='shield'||f.id==='round-dragon-shield'){const hand=img(prefix+'hand-'+slot+'.webp',9,'a2d-barril34-hand');hand.dataset.grip=slot;}
  }held(right,'right');held(left,'left');
 }
 stage.replaceChildren(group);return {text:plan.text,count:plan.count,pose:group.dataset.pose};
}
function mount(stage,c,{outfit=pref(c).outfit,demo=null,pose=pref(c).pose}={}){
 const id=profile(c);outfit=outfitId(c,outfit);
 if(id==='elyndar')return mountElyndar(stage,c,{outfit,demo});
 if(id==='barril'&&!demo){const plan=barrilPlan(c,{outfit,pose});if(plan)return mountBarril(stage,c,plan);}
 if(id==='vyne'&&!demo){const plan=vynePlan(c,{outfit,pose});if(!plan.legacy)return mountVyne(stage,c,plan);}
 if(!id){stage.replaceChildren();const imageOK=v=>typeof v==='string'&&/^data:image\/(jpe?g|png|webp);base64,[A-Za-z0-9+/=]+$/i.test(v);const image=imageOK(c?.visualPortrait?.body)?c.visualPortrait.body:imageOK(c?.portrait)?c.portrait:'';if(image){const im=el('img','gear-portrait');im.src=image;im.alt='Retrato de '+(c.name||'personagem');stage.append(im);}else stage.append(el('p','gear-preview-message','Sem ilustração associada.'));return {text:'Escolhe uma ilustração compatível em Aparência para visualizar o equipamento.',count:0};}
 const group=el('div','a2d-composition a2d-profile');group.dataset.profile=id;group.dataset.outfit=outfit;group.setAttribute('role','img');
 const info=demo?{layers:demo,unsupported:[]}:actual(c),names=[];
 const armor=info.layers.some(a=>a.id==='armor'&&a.slot==='body'),held=info.layers.some(a=>['left','right'].includes(a.slot)&&ASSET[a.id]);
 const variant=armor?'armor':held?'grip':'idle',fit=getFit(c,outfit,variant);
 const body=el('img','a2d-body');body.alt='';body.decoding='async';body.draggable=false;body.dataset.variant=variant;body.src=src(id+'-'+outfit+(variant==='idle'?'':'-'+variant)+'.webp');group.append(body);
 const box=(img,x,y,w,h)=>Object.assign(img.style,{left:x+'%',top:y+'%',width:w+'%',height:h+'%'});
 for(const a of info.layers){
  const asset=ASSET[a.id];if(!asset)continue;
  if(a.id==='armor'&&a.slot==='body'){names.push(a.name||asset.name);continue;}
  if(!fit||!fit[a.slot])continue;
  const img=el('img','a2d-layer a2d-'+a.id+' a2d-slot-'+a.slot);img.src=src(asset.file);img.alt='';img.draggable=false;img.decoding='async';img.dataset.slot=a.slot;img.dataset.asset=a.id;
  const [x,y]=fit[a.slot];
  if(['elf','shadow'].includes(a.id)){
   // The sword follows the closed hand; the fist naturally occludes its handle.
   const h=fit.sword,w=h*(a.id==='elf'?175/618:190/620)*4/3;
   const pivot=a.id==='elf'?.82:.83;box(img,x-w/2,y-h*pivot,w,h);Object.assign(img.style,{right:'auto',zIndex:'0',transformOrigin:'50% '+(pivot*100)+'%',transform:'rotate('+(a.slot==='right'?-164:164)+'deg)'});
  }else if(a.id==='shield'){
   const h=fit.shield,w=h*403/590*4/3;box(img,x-w/2,y-h*.39,w,h);Object.assign(img.style,{right:'auto',zIndex:'3'});
  }else continue;
  names.push((a.name||asset.name)+(a.generic?' (visual genérico)':''));group.append(img);
 }
 const label=outfits(c).find(x=>x[0]===outfit)[1];group.setAttribute('aria-label',(c.name||'Personagem')+' · '+label+(names.length?' · '+names.join(', '):''));stage.replaceChildren(group);
 return {text:(names.length?'Visível: '+names.join(' · '):'Sem equipamento visual aplicado.')+(info.underwearName?' · '+info.underwearName+' (sob o traje)':'')+(info.unsupported.length?' · Sem imagem 2D: '+info.unsupported.join(', '):''),count:names.length};
}

let active=null;
function open(c,{onClose}={}){
 if(!c||active)return;if(supported(c))bindProfile(c,profile(c));
 const focus=document.activeElement,dialog=el('dialog','grim-avatar-dialog grim-avatar2d-dialog grim-equipment-appearance');active=dialog;dialog.setAttribute('aria-label','Aparência de '+(c.name||'Personagem'));
 const header=el('div','av-top'),h=el('div','av-heading');h.append(el('small','','EQUIPAMENTO'),el('h2','',c.name||'Personagem'));header.append(h,btn('Fechar ×',()=>dialog.close(),'av-button av-close'));
 const stage=el('div','av-stage a2d-stage'),controls=el('div','av-controls'),desc=el('p','av-notice'),modelBox=el('div','av-config-block'),attireBox=el('div','av-config-block'),sceneBox=el('div','av-config-block'),motionBox=el('div','av-config-block a2d-motion-settings');
 const modelName=el('select','av-select');modelName.setAttribute('aria-label','Ilustração da personagem');
 const opt=(s,v,label)=>{const o=el('option','',label);o.value=v;s.append(o);};opt(modelName,'','Selecionar ilustração…');for(const id of Object.keys(PROFILES))opt(modelName,id,id==='elyndar'?'Elyndar':id==='vyne'?'Maga Vyne':'Barril Pilus');modelName.value=profile(c)||'';
 modelBox.append(el('h3','','Ilustração'),el('p','av-notice','Escolhe uma ilustração disponível para mostrar os equipamentos.'),modelName);
 const sceneSelect=el('select','av-select');sceneSelect.setAttribute('aria-label','Cenário do avatar');opt(sceneSelect,'race','Automático pela raça');opt(sceneSelect,'class','Automático pela classe');opt(sceneSelect,'none','Sem cenário');for(const e of window.GrimorioAvatarScenes?.entries||[])opt(sceneSelect,e.id,e.name);if(scenePreference(c).background)opt(sceneSelect,'custom','Fundo personalizado guardado');const current=scenePreference(c);sceneSelect.value=current.sceneMode==='manual'?current.scene:current.sceneMode;
 sceneBox.append(el('h3','','Cenário'),sceneSelect);
 sceneSelect.onchange=()=>{const v=sceneSelect.value;setPref(c,['race','class'].includes(v)?{sceneMode:v}:{sceneMode:'manual',scene:v});draw();};
 modelName.onchange=()=>{const id=modelName.value;if(!PROFILES[id])return;bindProfile(c,id);setPref(c,{outfit:PROFILES[id].outfits[0][0]});draw();};
 controls.append(desc,motionBox,modelBox,attireBox,sceneBox);dialog.append(header,stage,controls);
 function draw(){
  const id=profile(c),p=pref(c);applyScene(stage,c);desc.textContent=mount(stage,c,{outfit:p.outfit}).text;
  modelBox.hidden=!!id;attireBox.hidden=!id;attireBox.replaceChildren();
  motionBox.hidden=true;motionBox.replaceChildren();
  if(id==='vyne'){
   motionBox.hidden=false;
   const poses=el('div','a2d-choice a2d-vyne-poses');
   for(const [v,label] of VYNE_POSES){const b=btn(label,()=>{setPref(c,{pose:v});draw();});b.setAttribute('aria-pressed',String(p.pose===v));poses.append(b);}
   motionBox.append(el('h3','','Pose'),poses,el('p','av-notice','Automática mostra as peças e as armas mágicas nas mãos correspondentes. Descanso pode mostrar as peças individuais sem armas; Elegante e Perfil são vistas sem armas. O perfil usa o biquíni original sem perder o traje escolhido.'));
   const pick=el('select','av-select');pick.setAttribute('aria-label','Traje visual da Vyne');
   for(const [v,label]of outfits(c))opt(pick,v,label);
   pick.value=p.pose==='profile'?'bikini':p.outfit;pick.onchange=()=>{const v=pick.value;setPref(c,{outfit:v,pose:v==='modular'?'auto':v==='mage'?'idle':'elegant'});draw();};
   attireBox.append(el('h3','','Guarda-roupa visual'),pick,el('p','av-notice','Escolhe Equipamento real para mostrar as peças individuais. As outras opções são conjuntos visuais e não alteram o inventário.'));
  }else if(id==='barril'){
   motionBox.hidden=false;const poses=el('div','a2d-choice');for(const [v,label]of [['auto','Automática'],['attack','Ataque'],['idle','Descanso']]){const b=btn(label,()=>{setPref(c,{pose:v});draw();});b.setAttribute('aria-pressed',String(p.pose===v));poses.append(b);}motionBox.append(el('h3','','Pose'),poses,el('p','av-notice','Automática assume a posição de ataque ao equipar uma arma ou foco. Ataque mantém a postura de combate; Descanso mostra a roupa sem armas.'));
   const choices=el('div','a2d-choice');for(const [v,label]of outfits(c)){const b=btn(label,()=>{setPref(c,{outfit:v,pose:'auto'});draw();});b.setAttribute('aria-pressed',String(p.outfit===v));choices.append(b);}attireBox.append(el('h3','','Traje visual'),choices,el('p','av-notice','As peças equipadas do Barril têm prioridade sobre o traje visual. Descanso oculta as armas sem as retirar do inventário.'));
  }else if(id){const choices=el('div','a2d-choice');for(const [v,label] of outfits(c)){const b=btn(label,()=>{setPref(c,{outfit:v});draw();});b.setAttribute('aria-pressed',String(p.outfit===v));choices.append(b);}attireBox.append(el('h3','','Traje visual'),el('p','av-notice',id==='elyndar'?'Equipamento real mostra as peças do inventário. O traje original é mantido para as poses musicais antigas.':'Não altera o equipamento da ficha.'),choices);}
 }
 dialog.addEventListener('close',()=>{dialog.remove();active=null;try{onClose?.();}finally{focus?.focus?.({preventScroll:true});}},{once:true});
 document.body.append(dialog);dialog.showModal();draw();
}
function itemArt(it,slot){
 if(!it)return null;
 const b31=barrilEntry(it,slot);if(b31&&BARRIL34_KEYS.has(b31[0]))return src('icon-barril34-'+b31[0]+'.webp');if(b31?.[0]==='greatsword')return src('icon-barril33-greatsword.webp');if(b31)return src('icon-barril31-'+b31[0]+'.webp');
 const piece29=vyne29Piece(it,slot);if(piece29)return src('icon-vyne29-'+piece29[0]+'.webp');
 const clothing28=vyne28Clothes(it);if(clothing28)return src('icon-vyne28-outfit-'+clothing28[0]+'.webp');
 const staff28=vyne28Staff(it);if(staff28)return src(staff28[0]==='stars'?'icon-vyne-staff.webp':'icon-vyne28-staff-'+staff28[0]+'.webp');
 const focus=vyneFocus(it,null,false);if(focus)return src('icon-vyne30-focus-'+(focus.artId||focus.id)+'.webp');
 const kind=window.GrimorioEquipment?.kind(it)||it.gearKind, type=norm(it.type),name=norm(it.name);
 const pos=slot||(['weapon','both','right'].includes(kind)||type==='arma'?'right':kind==='left'||type==='escudo'?'left':kind);
 const v=visual(it,pos);
 if(v&&!v.generic&&Object.hasOwn(CLOTHING25,v.id))return src('icon-'+v.id+'.webp');
 if(v&&!v.generic&&WEAPONS25.includes(v.id))return src('icon-'+v.id+'.webp');
 if(v&&!v.generic&&Object.hasOwn(ASSET,v.id))return src(ASSET[v.id].file);
 // Catalog entries have no gearCatalogId of their own; recognize exact names with matching categories.
 const clothing=Object.keys(CLOTHING25).find(id=>norm(CLOTHING25[id].name)===name&&CLOTHING25[id].slot===pos);
 if(clothing)return src('icon-'+clothing+'.webp');
 return null;
}
window.GrimorioAvatar2D=Object.freeze({itemArt,barrilPlan,barrilPiece,barrilFocus,vynePlan,vyneFocus,vyne28Clothes,vyne29Piece,supported,profile,bindProfile,outfits,pref,setPref,scenePreference,scene,applyScene,getFit,actual,mount,open});
})();
