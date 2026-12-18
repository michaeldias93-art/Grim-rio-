/* Grimório 0.6.7.12 — original 2D illustration test. No inventory mutations. */
(()=>{
'use strict';
const ROOT='motor-052/css/avatar2d-';
const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase();
const supported=c=>norm(c?.name)==='elyndar';
const key=c=>'grimorio_avatar2d_'+String(c?.id||c?.name||'');
const pref=c=>{try{const p=JSON.parse(localStorage.getItem(key(c))||'{}');return {mode:p.mode==='2d'&&supported(c)?'2d':'3d',outfit:p.outfit==='swim'?'swim':'bard'};}catch(_){return {mode:'3d',outfit:'bard'};}};
function setPref(c,updates){const p={...pref(c),...updates};try{localStorage.setItem(key(c),JSON.stringify(p));}catch(_){}return p;}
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
function mount(stage,c,{outfit=pref(c).outfit,demo=null}={}){
 const group=el('div','a2d-composition');group.setAttribute('role','img');
 const body=el('img','a2d-body');body.alt='';body.decoding='async';body.draggable=false;body.src=src(outfit==='swim'?'elyndar-swim.webp':'elyndar-bard.webp');group.append(body);
 const info=demo?{layers:demo,unsupported:[]}:actual(c),names=[];
 for(const a of info.layers){const asset=ASSET[a.id];if(!asset)continue;const img=el('img','a2d-layer a2d-'+a.id+' a2d-slot-'+a.slot);img.src=src(asset.file);img.alt='';img.draggable=false;img.decoding='async';img.dataset.slot=a.slot;img.dataset.asset=a.id;group.append(img);names.push((a.name||asset.name)+(a.generic?' (visual genérico)':''));}
 group.setAttribute('aria-label',(c.name||'Personagem')+' · '+(outfit==='swim'?'Fato de banho':'Traje de bardo')+(names.length?' · '+names.join(', '):''));
 stage.replaceChildren(group);
 return {text: (names.length?'Visível: '+names.join(' · '):'Sem equipamento visual aplicado.')+(info.unsupported.length?' · Sem imagem 2D: '+info.unsupported.join(', '):''), count:names.length};
}
let active=null;
function open(c){
 if(!supported(c)||active)return;
 const focus=document.activeElement,dialog=el('dialog','grim-avatar-dialog grim-avatar2d-dialog');active=dialog;dialog.setAttribute('aria-label','Avatar 2D de '+c.name);
 const header=el('div','av-top'),h=el('div','av-heading');h.append(el('small','','AVATARES ILUSTRADOS · TESTE'),el('h2','',c.name));header.append(h,btn('Fechar ×',()=>dialog.close(),'av-button av-close'));
 const stage=el('div','av-stage a2d-stage'),controls=el('div','av-controls'),desc=el('p','av-notice'),badge=el('span','a2d-mode-badge','Equipamento real');
 const p=pref(c);let outfit=p.outfit,preview=false,sword='elf',shield=true,armor=true;
 const scene=window.GrimorioAvatarScenes.resolve(c,window.GrimorioAvatar.preference(c));if(scene?.url)stage.style.backgroundImage='url("'+scene.url+'")';
 const toggle=el('div','a2d-choice'),real=btn('Equipamento real',()=>{preview=false;draw();}),demo=btn('Experimentar peças',()=>{preview=true;draw();});toggle.append(real,demo);
 const attire=el('div','a2d-choice'),bard=btn('Traje de bardo',()=>{outfit='bard';setPref(c,{outfit});draw();}),swim=btn('Fato de banho',()=>{outfit='swim';setPref(c,{outfit});draw();});attire.append(bard,swim);
 const demoBox=el('div','av-config-block a2d-demo'),weapons=el('div','a2d-choice'),none=btn('Sem espada',()=>{sword='';draw();}),elf=btn('Élfica',()=>{sword='elf';draw();}),shadow=btn('Sombras',()=>{sword='shadow';draw();});weapons.append(none,elf,shadow);
 const extras=el('div','a2d-choice'),shieldButton=btn('Escudo',()=>{shield=!shield;draw();}),armorButton=btn('Peitoral',()=>{armor=!armor;draw();});extras.append(shieldButton,armorButton);
 demoBox.append(el('h3','','Peças de demonstração'),weapons,extras,el('p','av-notice','Este modo não cria objetos nem altera atributos ou inventário.'));
 const use=btn('Usar 2D no painel de equipamento',()=>{setPref(c,{mode:'2d'});dialog.close();},'av-button av-save');
 controls.append(badge,toggle,el('p','av-notice','Traje visual (não altera o equipamento)'),attire,demoBox,desc,use);
 dialog.append(header,stage,controls);
 function press(b,on){b.setAttribute('aria-pressed',String(on));}
 function draw(){
  const layers=[];if(sword)layers.push({id:sword,slot:'right'});if(shield)layers.push({id:'shield',slot:'left'});if(armor)layers.push({id:'armor',slot:'body'});
  desc.textContent=mount(stage,c,{outfit,demo:preview?layers:null}).text;
  badge.textContent=preview?'Demonstração · sem alterações na ficha':'Equipamento real';
  demoBox.hidden=!preview;press(real,!preview);press(demo,preview);press(bard,outfit==='bard');press(swim,outfit==='swim');press(none,!sword);press(elf,sword==='elf');press(shadow,sword==='shadow');press(shieldButton,shield);press(armorButton,armor);
 }
 dialog.addEventListener('close',()=>{dialog.remove();active=null;focus?.focus?.({preventScroll:true});},{once:true});
 document.body.append(dialog);dialog.showModal();draw();
}
window.GrimorioAvatar2D=Object.freeze({supported,pref,setPref,actual,mount,open});
const previous=render;render=function(){previous();if(!['Ficha','Inventário'].includes(page))return;const c=character();if(!supported(c))return;const b=btn('Avatar 2D · Teste',()=>open(c),'secondary grim-avatar2d-entry');const after=app.querySelector('.grim-avatar-entry');if(after)after.after(b);else app.prepend(b);};render();
})();
