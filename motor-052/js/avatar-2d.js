/* Grimório 0.6.7.15 — fitted wardrobe illustrations, automatic grip anchors and persistent avatar bindings. No inventory mutations. */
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
const pref=c=>{let p={};try{p=JSON.parse(localStorage.getItem(key(c))||'{}')||{};}catch(_){}return {mode:supported(c)&&(p.mode==='2d'||(p.mode!=='3d'&&profile(c)!=='elyndar'))?'2d':'3d',outfit:outfitId(c,p.outfit)};};
function setPref(c,updates){const p={...pref(c),...updates};p.outfit=outfitId(c,p.outfit);p.mode=p.mode==='2d'&&supported(c)?'2d':'3d';if(profile(c))bindProfile(c,profile(c));try{localStorage.setItem(key(c),JSON.stringify(p));}catch(_){}return p;}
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
 const result=[],unsupported=[];const state=window.GrimorioEquipment?.layout(c);
 if(!state)return {layers:result,unsupported};
 for(const [index,slot] of state.assignments){
  const it=c.items[index],v=visual(it,slot);
  if(v&&!(v.id==='armor'&&v.generic&&profile(c)!=='elyndar'))result.push({...v,slot,name:it.name});else unsupported.push(it.name||'Objeto sem nome');
 }
 for(const i of state.unplaced)unsupported.push(c.items[i].name||'Objeto sem nome');
 return {layers:result,unsupported};
}
function src(file){return ROOT+file;}
function mountElyndar(stage,c,{outfit=pref(c).outfit,demo=null}={}){
 const group=el('div','a2d-composition');group.setAttribute('role','img');
 const info=demo?{layers:demo,unsupported:[]}:actual(c),names=[];
 const armor=info.layers.some(a=>a.id==='armor'&&a.slot==='body');
 const isSword=a=>['elf','shadow'].includes(a.id)&&['left','right'].includes(a.slot);
 const held=new Set(info.layers.filter(isSword).map(a=>a.slot));
 const body=el('img','a2d-body'+(held.has('right')?' a2d-hide-right':'')+(held.has('left')?' a2d-hide-left':''));body.alt='';body.decoding='async';body.draggable=false;
 // The breastplate has its own fitted illustration for each underlying outfit,
 // rather than stretching one generic plate over different silhouettes.
 body.src=src('elyndar-'+(outfit==='swim'?'swim':'bard')+(armor?'-armor':'')+'.webp');body.dataset.armor=String(armor);group.append(body);
 for(const a of info.layers){
  const asset=ASSET[a.id];if(!asset)continue;
  names.push((a.name||asset.name)+(a.generic?' (visual genérico)':''));
  if(a.id==='armor')continue;
  const img=el('img','a2d-layer a2d-'+a.id+' a2d-slot-'+a.slot);img.src=src(asset.file);img.alt='';img.draggable=false;img.decoding='async';img.dataset.slot=a.slot;img.dataset.asset=a.id;group.append(img);
 }
 // Closed fingers are drawn OVER the weapon handle. The neutral hands are
 // clipped out only for the corresponding occupied sword slot.
 for(const slot of held){const grip=el('img','a2d-grip a2d-grip-'+slot);grip.src=src('grip.webp');grip.alt='';grip.draggable=false;grip.decoding='async';grip.dataset.hand=slot;group.append(grip);}
 group.setAttribute('aria-label',(c.name||'Personagem')+' · '+(outfit==='swim'?'Fato de banho':'Traje de bardo')+(names.length?' · '+names.join(', '):''));
 stage.replaceChildren(group);
 return {text: (names.length?'Visível: '+names.join(' · '):'Sem equipamento visual aplicado.')+(info.unsupported.length?' · Sem imagem 2D: '+info.unsupported.join(', '):''), count:names.length};
}

function mount(stage,c,{outfit=pref(c).outfit,demo=null}={}){
 const id=profile(c);outfit=outfitId(c,outfit);
 if(id==='elyndar')return mountElyndar(stage,c,{outfit,demo});
 if(!id){stage.replaceChildren();return {text:'Sem avatar ilustrado para esta personagem.',count:0};}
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
 return {text:(names.length?'Visível: '+names.join(' · '):'Sem equipamento visual aplicado.')+(info.unsupported.length?' · Sem imagem 2D: '+info.unsupported.join(', '):''),count:names.length};
}

let active=null;
function open(c){
 if(!supported(c)){chooseModel(c);return;}if(active)return;bindProfile(c,profile(c));
 const focus=document.activeElement,dialog=el('dialog','grim-avatar-dialog grim-avatar2d-dialog');active=dialog;dialog.setAttribute('aria-label','Avatar 2D de '+c.name);
 const header=el('div','av-top'),h=el('div','av-heading');h.append(el('small','','AVATARES ILUSTRADOS · TESTE'),el('h2','',c.name));header.append(h,btn('Fechar ×',()=>dialog.close(),'av-button av-close'));
 const stage=el('div','av-stage a2d-stage'),controls=el('div','av-controls'),desc=el('p','av-notice'),badge=el('span','a2d-mode-badge','Equipamento real');
 const p=pref(c);let outfit=p.outfit,preview=false,sword='elf',shield=true,armor=true,hand='right';
 const scene=window.GrimorioAvatarScenes.resolve(c,window.GrimorioAvatar.preference(c));if(scene?.url)stage.style.backgroundImage='url("'+scene.url+'")';
 const toggle=el('div','a2d-choice'),real=btn('Equipamento real',()=>{preview=false;draw();}),demo=btn('Experimentar peças',()=>{preview=true;draw();});toggle.append(real,demo);
 const attire=el('div','a2d-choice'),attireButtons=outfits(c).map(([id,label])=>[id,btn(label,()=>{outfit=id;setPref(c,{outfit});draw();})]);attire.append(...attireButtons.map(x=>x[1]));
 const demoBox=el('div','av-config-block a2d-demo'),weapons=el('div','a2d-choice'),none=btn('Sem espada',()=>{sword='';draw();}),elf=btn('Élfica',()=>{sword='elf';draw();}),shadow=btn('Sombras',()=>{sword='shadow';draw();});weapons.append(none,elf,shadow);
 const hands=el('div','a2d-choice'),rightHand=btn('Mão direita',()=>{hand='right';draw();}),leftHand=btn('Mão esquerda',()=>{hand='left';draw();});hands.append(rightHand,leftHand);
 const extras=el('div','a2d-choice'),shieldButton=btn('Escudo',()=>{shield=!shield;draw();}),armorButton=btn('Peitoral',()=>{armor=!armor;draw();});extras.append(shieldButton,armorButton);
 demoBox.append(el('h3','','Peças de demonstração'),weapons,hands,extras,el('p','av-notice','Este modo não cria objetos nem altera atributos ou inventário.'));
 const use=btn('Usar 2D no painel de equipamento',()=>{setPref(c,{mode:'2d'});dialog.close();},'av-button av-save');
 controls.append(badge,toggle,el('p','av-notice','Traje visual (não altera o equipamento)'),attire,demoBox);controls.append(desc,use);
 dialog.append(header,stage,controls);
 function press(b,on){b.setAttribute('aria-pressed',String(on));}
 function draw(){
  const layers=[];if(sword)layers.push({id:sword,slot:hand});if(shield)layers.push({id:'shield',slot:hand==='right'?'left':'right'});if(armor)layers.push({id:'armor',slot:'body'});
  desc.textContent=mount(stage,c,{outfit,demo:preview?layers:null}).text;
  badge.textContent=preview?'Demonstração · sem alterações na ficha':'Equipamento real';
  demoBox.hidden=!preview;press(real,!preview);press(demo,preview);for(const [id,b] of attireButtons)press(b,id===outfit);press(none,!sword);press(elf,sword==='elf');press(shadow,sword==='shadow');press(shieldButton,shield);press(armorButton,armor);press(rightHand,hand==='right');press(leftHand,hand==='left');
 }
 dialog.addEventListener('close',()=>{dialog.remove();active=null;focus?.focus?.({preventScroll:true});},{once:true});
 document.body.append(dialog);dialog.showModal();draw();
}
// A one-time choice is available for any new/renamed character. No name-based hard dependency after binding.
function chooseModel(c){
 if(!c||active)return;const d=el('dialog','grim-avatar-dialog grim-avatar2d-dialog');active=d;const focus=document.activeElement;let chosen=false;
 const header=el('div','av-top');header.append(el('h2','','Escolher ilustração 2D'),btn('Fechar ×',()=>d.close(),'av-button av-close'));const content=el('div','av-controls');
 content.append(el('p','av-notice','Escolhe uma ilustração disponível. Cada modelo já tem os seus trajes e encaixes. As ilustrações personalizadas serão acrescentadas ao catálogo.'));
 for(const [id,p] of Object.entries(PROFILES)){const label=id==='elyndar'?'Elyndar':id==='vyne'?'Maga Vyne':'Barril Pilus';const card=btn(label,()=>{bindProfile(c,id);setPref(c,{mode:'2d',outfit:p.outfits[0][0]});chosen=true;d.close();},'av-button');const img=el('img','a2d-model-preview');img.src=src(id+'-'+p.outfits[0][0]+'.webp');img.alt='';card.prepend(img);content.append(card);}
 d.append(header,content);d.addEventListener('close',()=>{d.remove();active=null;focus?.focus?.({preventScroll:true});if(chosen){render();open(c);}},{once:true});document.body.append(d);d.showModal();
}
window.GrimorioAvatar2D=Object.freeze({supported,profile,bindProfile,outfits,pref,setPref,getFit,actual,mount,open});
const previous=render;render=function(){previous();if(!['Ficha','Inventário'].includes(page))return;const c=character();if(!c)return;if(supported(c))bindProfile(c,profile(c));const b=btn(supported(c)?'Avatar 2D · Teste':'Escolher avatar 2D',()=>open(c),'secondary grim-avatar2d-entry');const after=app.querySelector('.grim-avatar-entry');if(after)after.after(b);else app.prepend(b);};render();
})();
