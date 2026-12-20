/* Grimório 0.6.7.16 — official illustrated equipment appearance; no demo controls. No inventory mutations. */
(()=>{
'use strict';
const ROOT='motor-052/css/avatar2d-';
const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase();
// The player chooses equipment; each illustrated wardrobe provides its own ready-to-wear variants.
const PROFILES={
 elyndar:{names:['elyndar'],outfits:[['bard','Traje de bardo'],['swim','Fato de banho']]},
 vyne:{names:['vyne','maga vyne','a maga vyne'],outfits:[['mage','Traje de maga'],['swim','Fato de banho'],['bikini','Biquíni']]},
 barril:{names:['barril','barril pilus','bruxo barril','bruxo barril pilus','o bruxo barril'],outfits:[['warlock','Traje de bruxo'],['swim','Calções de banho']]}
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
const rawPref=c=>{try{const p=JSON.parse(localStorage.getItem(key(c))||'{}');return p&&typeof p==='object'&&!Array.isArray(p)?p:{};}catch(_){return {};}};
const pref=c=>{const p=rawPref(c);return {mode:window.GrimorioFeatures?.avatar3d===false?'2d':supported(c)&&(p.mode==='2d'||(p.mode!=='3d'&&profile(c)!=='elyndar'))?'2d':'3d',outfit:outfitId(c,p.outfit),motion2d:profile(c)==='elyndar'&&p.motion2d!==false};};
function setPref(c,updates){const p={...rawPref(c),...updates};p.outfit=outfitId(c,p.outfit);if(window.GrimorioFeatures?.avatar3d!==false)p.mode=p.mode==='2d'&&supported(c)?'2d':'3d';else if(Object.hasOwn(updates,'mode')){const old=rawPref(c);if(Object.hasOwn(old,'mode'))p.mode=old.mode;else delete p.mode;}if(profile(c))bindProfile(c,profile(c));try{localStorage.setItem(key(c),JSON.stringify(p));}catch(_){}return pref(c);}
// Scene images are a feature of the illustrated wardrobe, not of the disabled 3D engine.
function scenePreference(c){const old=c?.avatar3d||{},p=rawPref(c),scenes=window.GrimorioAvatarScenes;const mode=p.sceneMode??old.sceneMode;const scene=p.scene??old.scene;const bg=p.background??old.background;return {sceneMode:['race','class','manual'].includes(mode)?mode:'race',scene:typeof scene==='string'?scene:'elfica',background:scenes?.imageOK(bg)?bg:''};}
function scene(c){return window.GrimorioAvatarScenes?.resolve(c,scenePreference(c));}
function applyScene(stage,c,{shade=false}={}){const bg=scene(c);stage.style.backgroundImage=bg?.url?(shade?'linear-gradient(0deg,#08130d4d,transparent 55%,#07140b36),':'')+'url("'+bg.url+'")':'';return bg;}
function getFit(c,outfit,variant='grip'){return RIGS[profile(c)+'-'+outfit]?.[variant]||null;}
const el=(tag,cls='',str='')=>{const e=document.createElement(tag);if(cls)e.className=cls;if(str)e.textContent=str;return e;};
const btn=(str,fn,cls='av-button')=>{const e=el('button',cls,str);e.type='button';e.onclick=fn;return e;};
const ASSET={elf:{name:'Espada élfica',file:'sword-elf.webp'},shadow:{name:'Espada das Sombras',file:'sword-shadow.webp'},shield:{name:'Escudo da Guilda',file:'shield.webp'},armor:{name:'Peitoral de aço',file:'armor.webp'}};
function visual(it,slot){
 const name=norm(it?.name),type=norm(it?.type);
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
  if(v&&!(v.id==='armor'&&v.generic&&profile(c)!=='elyndar'))result.push({...v,slot,name:it.name});else unsupported.push(it.name||'Objeto sem nome');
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
function mountElyndar(stage,c,{outfit=pref(c).outfit,demo=null,disableInstrument=false}={}){
 const motion=pref(c).motion2d,info=demo?{layers:demo,unsupported:[]}:actual(c),names=[];
 const pose=demo||disableInstrument?null:instrumentPose(c);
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

function mount(stage,c,{outfit=pref(c).outfit,demo=null}={}){
 const id=profile(c);outfit=outfitId(c,outfit);
 if(id==='elyndar')return mountElyndar(stage,c,{outfit,demo});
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
  motionBox.hidden=id!=='elyndar';motionBox.replaceChildren();
  if(id==='elyndar'){const move=btn(p.motion2d?'Movimento: ligado':'Movimento: desligado',()=>{setPref(c,{motion2d:!p.motion2d});draw();});move.setAttribute('aria-pressed',String(p.motion2d));move.setAttribute('aria-label',p.motion2d?'Desativar movimento do Elyndar':'Ativar movimento do Elyndar');motionBox.append(el('h3','','Movimento'),move,el('small','av-notice','Repouso, cabeça, antebraço com espada e poses musicais automáticas. As poses musicais usam o traje de bardo sem armadura.'))}
  if(id){const choices=el('div','a2d-choice');for(const [v,label] of outfits(c)){const b=btn(label,()=>{setPref(c,{outfit:v});draw();});b.setAttribute('aria-pressed',String(p.outfit===v));choices.append(b);}attireBox.append(el('h3','','Traje visual'),el('p','av-notice','Não altera o equipamento da ficha.'),choices);}
 }
 dialog.addEventListener('close',()=>{dialog.remove();active=null;try{onClose?.();}finally{focus?.focus?.({preventScroll:true});}},{once:true});
 document.body.append(dialog);dialog.showModal();draw();
}
window.GrimorioAvatar2D=Object.freeze({supported,profile,bindProfile,outfits,pref,setPref,scenePreference,scene,applyScene,getFit,actual,mount,open});
})();
