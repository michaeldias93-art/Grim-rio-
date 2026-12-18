/* Grimório 0.6.7.14 — independent illustrated character wardrobes and per-outfit fittings. No inventory mutations. */
(()=>{
'use strict';
const ROOT='motor-052/css/avatar2d-';
const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase();
// Coordinates are percentages of each approved 3:4 sprite canvas, not of its visible bounds.
// A sword is positioned by its grip, a shield by the forearm, and a plate by the torso.
const PROFILES={
 elyndar:{names:['elyndar'],outfits:[['bard','Traje de bardo'],['swim','Fato de banho']]},
 vyne:{names:['vyne','maga vyne','a maga vyne'],outfits:[['mage','Traje de maga'],['swim','Fato de banho'],['bikini','Biquíni']],fit:{
  mage:{right:[18.5,46],left:[81.5,46],armor:[50,30,30,25],sword:36,shield:32},
  swim:{right:[18.0,46],left:[82,46],armor:[50,30,28,24],sword:36,shield:32},
  bikini:{right:[18.0,47],left:[82,47],armor:[50,30,30,24],sword:36,shield:32}}},
 barril:{names:['barril','bruxo barril','o bruxo barril'],outfits:[['warlock','Traje de bruxo'],['swim','Calções de banho']],fit:{
  warlock:{right:[21,51],left:[79,51],armor:[50,30,38,25],sword:41,shield:35},
  swim:{right:[21,51],left:[79,51],armor:[50,31,40,26],sword:41,shield:35}}}
};
const profile=c=>Object.keys(PROFILES).find(id=>PROFILES[id].names.includes(norm(c?.name).replace(/\s+/g,' ')));
const supported=c=>!!profile(c);
const key=c=>'grimorio_avatar2d_'+String(c?.id||c?.name||'');
const outfits=c=>PROFILES[profile(c)]?.outfits||[];
const outfitId=(c,v)=>outfits(c).find(x=>x[0]===v)?.[0]||outfits(c)[0]?.[0]||'bard';
const pref=c=>{let p={};try{p=JSON.parse(localStorage.getItem(key(c))||'{}')||{};}catch(_){}return {mode:supported(c)&&(p.mode==='2d'||(p.mode!=='3d'&&profile(c)!=='elyndar'))?'2d':'3d',outfit:outfitId(c,p.outfit)};};
function setPref(c,updates){const p={...pref(c),...updates};p.outfit=outfitId(c,p.outfit);p.mode=p.mode==='2d'&&supported(c)?'2d':'3d';try{localStorage.setItem(key(c),JSON.stringify(p));}catch(_){}return p;}
const fitKey=(c,outfit)=>key(c)+'_fit_'+outfit;
const limit=(v,min,max,d)=>Number.isFinite(v)?Math.max(min,Math.min(max,v)):d;
function getFit(c,outfit){
 const d=PROFILES[profile(c)]?.fit?.[outfit];if(!d)return null;let p={};try{p=JSON.parse(localStorage.getItem(fitKey(c,outfit))||'{}')||{};}catch(_){}
 const a=(key,bounds)=>d[key].map((v,i)=>limit(p[key]?.[i],bounds[i][0],bounds[i][1],v));
 return {right:a('right',[[5,95],[15,85]]),left:a('left',[[5,95],[15,85]]),armor:a('armor',[[25,75],[15,65],[15,65],[12,45]]),sword:limit(p.sword,20,50,d.sword),shield:limit(p.shield,20,45,d.shield)};
}
function saveFit(c,outfit,fit){try{localStorage.setItem(fitKey(c,outfit),JSON.stringify(fit));}catch(_){}}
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
  if(v)result.push({...v,slot,name:it.name});else unsupported.push(it.name||'Objeto sem nome');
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
 const info=demo?{layers:demo,unsupported:[]}:actual(c),names=[],fit=getFit(c,outfit);
 const body=el('img','a2d-body');body.alt='';body.decoding='async';body.draggable=false;body.src=src(id+'-'+outfit+'.webp');group.append(body);
 const box=(img,x,y,w,h)=>Object.assign(img.style,{left:x+'%',top:y+'%',width:w+'%',height:h+'%'});
 for(const a of info.layers){
  const asset=ASSET[a.id];if(!asset)continue;
  const img=el('img','a2d-layer a2d-'+a.id+' a2d-slot-'+a.slot);img.src=src(asset.file);img.alt='';img.draggable=false;img.decoding='async';img.dataset.slot=a.slot;img.dataset.asset=a.id;
  if(a.id==='armor'&&a.slot==='body'){
   const [x,y,w,h]=fit.armor;box(img,x-w/2,y-h/2,w,h);Object.assign(img.style,{zIndex:'2',objectFit:'fill'});
  }else if(['elf','shadow'].includes(a.id)&&fit[a.slot]){
   // Keep the original illustrated fingers in front of the hilt; do not graft Elyndar's human hand onto Vyne/Barril.
   const [x,y]=fit[a.slot],h=fit.sword,w=h*(a.id==='elf'?175/618:190/620)*4/3;
   box(img,x-w/2,y-h*.86,w,h);Object.assign(img.style,{right:'auto',zIndex:'0',transformOrigin:'50% 86%',transform:'rotate('+(a.slot==='right'?-164:164)+'deg)'});
  }else if(a.id==='shield'&&fit[a.slot]){
   const [x,y]=fit[a.slot],h=fit.shield,w=h*403/590*4/3;box(img,x-w/2,y-h*.38,w,h);Object.assign(img.style,{right:'auto',zIndex:'3'});
  }else continue;
  names.push((a.name||asset.name)+(a.generic?' (visual genérico)':''));group.append(img);
 }
 const label=outfits(c).find(x=>x[0]===outfit)[1];group.setAttribute('aria-label',(c.name||'Personagem')+' · '+label+(names.length?' · '+names.join(', '):''));stage.replaceChildren(group);
 return {text:(names.length?'Visível: '+names.join(' · '):'Sem equipamento visual aplicado.')+(info.unsupported.length?' · Sem imagem 2D: '+info.unsupported.join(', '):''),count:names.length};
}

let active=null;
function open(c){
 if(!supported(c)||active)return;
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
 // Optional visual-only refinements. Each outfit has its own saved calibration.
 const fitPanel=el('details','av-config-block a2d-fit'),fitFields=el('div','a2d-fit-fields');
 const fitPart=el('select');fitPart.setAttribute('aria-label','Peça a ajustar');
 for(const [id,label] of [['right','Mão direita'],['left','Mão esquerda'],['armor','Peitoral'],['sword','Tamanho das espadas'],['shield','Tamanho dos escudos']]){const opt=el('option','',label);opt.value=id;fitPart.append(opt);}fitPart.value='right';
 const refreshFit=()=>{
  const values=getFit(c,outfit);if(!values)return;fitFields.replaceChildren();const part=fitPart.value;
  const config=part==='armor'?[['Centro horizontal',25,75,0],['Centro vertical',15,65,1],['Largura',15,65,2],['Altura',12,45,3]]:part==='right'||part==='left'?[['Horizontal',5,95,0],['Vertical',15,85,1]]:[['Tamanho',20,part==='sword'?50:45,null]];
  for(const [label,min,max,i] of config){const row=el('label','a2d-fit-row'),read=el('span','',label+' · '+(i===null?values[part]:values[part][i])+'%'),range=el('input');range.type='range';range.min=min;range.max=max;range.step='0.5';range.value=i===null?values[part]:values[part][i];range.setAttribute('aria-label',label);range.oninput=()=>{const f=getFit(c,outfit),v=Number(range.value);if(i===null)f[part]=v;else f[part][i]=v;saveFit(c,outfit,f);read.textContent=label+' · '+v+'%';draw(false);};row.append(read,range);fitFields.append(row);}
 };
 fitPart.onchange=refreshFit;
 fitPanel.append(el('summary','','Ajustar encaixes'),el('p','av-notice','Apenas visual: a posição e o tamanho ficam guardados para este traje, sem alterar a ficha.'),fitPart,fitFields,btn('Repor encaixes do traje',()=>{saveFit(c,outfit,{});draw();}));
 const use=btn('Usar 2D no painel de equipamento',()=>{setPref(c,{mode:'2d'});dialog.close();},'av-button av-save');
 controls.append(badge,toggle,el('p','av-notice','Traje visual (não altera o equipamento)'),attire,demoBox);if(profile(c)!=='elyndar')controls.append(fitPanel);controls.append(desc,use);
 dialog.append(header,stage,controls);
 function press(b,on){b.setAttribute('aria-pressed',String(on));}
 function draw(rebuildFit=true){
  const layers=[];if(sword)layers.push({id:sword,slot:hand});if(shield)layers.push({id:'shield',slot:hand==='right'?'left':'right'});if(armor)layers.push({id:'armor',slot:'body'});
  desc.textContent=mount(stage,c,{outfit,demo:preview?layers:null}).text;
  badge.textContent=preview?'Demonstração · sem alterações na ficha':'Equipamento real';
  if(rebuildFit&&profile(c)!=='elyndar')refreshFit();
  demoBox.hidden=!preview;press(real,!preview);press(demo,preview);for(const [id,b] of attireButtons)press(b,id===outfit);press(none,!sword);press(elf,sword==='elf');press(shadow,sword==='shadow');press(shieldButton,shield);press(armorButton,armor);press(rightHand,hand==='right');press(leftHand,hand==='left');
 }
 dialog.addEventListener('close',()=>{dialog.remove();active=null;focus?.focus?.({preventScroll:true});},{once:true});
 document.body.append(dialog);dialog.showModal();draw();
}
window.GrimorioAvatar2D=Object.freeze({supported,profile,outfits,pref,setPref,getFit,actual,mount,open});
const previous=render;render=function(){previous();if(!['Ficha','Inventário'].includes(page))return;const c=character();if(!supported(c))return;const b=btn('Avatar 2D · Teste',()=>open(c),'secondary grim-avatar2d-entry');const after=app.querySelector('.grim-avatar-entry');if(after)after.after(b);else app.prepend(b);};render();
})();
