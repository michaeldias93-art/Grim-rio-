/* Grimório 0.6.7.3 — classic equipment panel, using the existing inventory as source of truth. */
(()=>{
'use strict';
const SLOTS=[
 {id:'head',label:'Cabeça',icon:0,side:'left'},
 {id:'shoulders',label:'Ombros',icon:1,side:'left'},
 {id:'gloves',label:'Luvas',icon:2,side:'left'},
 {id:'waist',label:'Cintura',icon:3,side:'left'},
 {id:'legs',label:'Pernas',icon:4,side:'left'},
 {id:'feet',label:'Pés',icon:5,side:'left'},
 {id:'right',label:'Mão direita',icon:8,side:'left'},
 {id:'body',label:'Armadura',icon:6,side:'right'},
 {id:'back',label:'Costas',icon:7,side:'right'},
 {id:'neck',label:'Pescoço',icon:10,side:'right'},
 {id:'ring1',label:'Anel 1',icon:11,side:'right'},
 {id:'ring2',label:'Anel 2',icon:11,side:'right'},
 {id:'bag',label:'Bolsa',icon:12,side:'right'},
 {id:'left',label:'Mão esquerda',icon:9,side:'right'},
 {id:'underwear',label:'Roupa interior',icon:3,side:'extra'}
];
const byId=Object.fromEntries(SLOTS.map(s=>[s.id,s]));
const KINDS=[['auto','Automática (nome e categoria)'],['none','Sem posição / artigo normal'],['head','Cabeça'],['shoulders','Ombros'],['body','Tronco / armadura'],['back','Costas / capa'],['gloves','Luvas'],['waist','Cintura'],['legs','Pernas'],['underwear','Roupa interior'],['feet','Pés'],['weapon','Arma de uma mão (qualquer mão)'],['right','Mão direita'],['left','Mão esquerda / escudo'],['both','Duas mãos (arma ou instrumento)'],['neck','Pescoço / amuleto'],['ring','Anel (qualquer dedo disponível)'],['ring1','Anel 1'],['ring2','Anel 2'],['bag','Bolsa / mochila']];
const normal=v=>String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const kindSet=new Set(KINDS.map(k=>k[0]));
const eqKey='gearSlot',kindKey='gearKind', locks=new WeakSet();
function kind(it){
 const k=it?.[kindKey];
 if(it?.specialItem==='vyne-underwear'||it?.gearCatalogId==='exclusive-vyne-underwear-v1')return 'underwear';
 if(kindSet.has(k)&&k!=='auto')return k;
 const n=normal(it?.name),t=normal(it?.type);
 if(['pocao','pergaminho','material'].includes(t))return 'none';
 if(/\b(varinha|cetro)\b/.test(n)&&['arma','artefacto','objeto','objecto','ferramenta','outro',''].includes(t))return 'right';
 if(/\b(grimorio|orbe)\b|\blivro (?:magico|arcano|de feiticos)\b|\bcristal (?:magico|arcano|de foco)\b/.test(n)&&['arma','artefacto','objeto','objecto','livro','outro',''].includes(t))return 'left';
 if(t==='instrumento'||(['','objeto','objecto','outro','ferramenta'].includes(t)&&/\b(alaude|guitarra|harpa|flauta|violino|pandeireta|lira|tambor|ocarina)\b/.test(n)))return 'both';
 if(/\b(escudo|broquel|shield)\b/.test(n)||t==='escudo')return 'left';
 if(/\b(mochila|bolsa|bornal|saco|alforge|backpack|bag|pouch)\b/.test(n)||['bolsa','mochila'].includes(t))return 'bag';
 if(/\b(anel|aneis|ring)\b/.test(n))return 'ring';
 if(/\b(amuleto|colar|pendente|medalhao|necklace)\b/.test(n))return 'neck';
 if(/\b(capacete|elmo|capuz|chapeu|tiara|coroa|helmet)\b/.test(n))return 'head';
 if(/\b(ombreira|ombreiras|pauldron|pauldrons)\b/.test(n))return 'shoulders';
 if(/\b(luva|luvas|manopla|manoplas|bracelete|braceletes|gauntlets)\b/.test(n))return 'gloves';
 if(/\b(cinto|cintura|belt)\b/.test(n))return 'waist';
 if(/\b(cuecas|cueca|roupa interior|boxers)\b/.test(n))return 'underwear';
 if(/\b(calcas|perneira|perneiras|grevas|greaves)\b/.test(n))return 'legs';
 if(/\b(bota|botas|sapato|sapatos|sandalia|sandalias|boots)\b/.test(n))return 'feet';
 if(/\b(capa|manto|cloak)\b/.test(n))return 'back';
 if(t==='arma'||/\b(espada|adaga|machado|lanca|arco|besta|cajado|martelo|maca|sabre|katana|rapieira|sword|bow)\b/.test(n)){
  if(/duas maos|2 maos|\b(arco|besta|montante|espad[oã]o|greatsword|longbow|shortbow)\b/.test(n)&&!/besta de mao/.test(n))return 'both';
  return 'weapon';
 }
 if(t==='armadura'||/\b(armadura|couraca|peitoral|colete|toga|tunica|veste|vestes|armor)\b/.test(n))return 'body';
 return 'none';
}
function allowed(it){const k=kind(it);return k==='weapon'?['right','left']:k==='both'?['right','left']:k==='ring'?['ring1','ring2']:byId[k]?[k]:[];}
function canUse(c,it){if(it?.exclusiveCharacterId)return !!c&&c.id===it.exclusiveCharacterId;if(it?.specialItem==='vyne-underwear'||it?.gearCatalogId==='exclusive-vyne-underwear-v1')return false;return true;}
function exclusiveMessage(it){return 'Peça exclusiva de '+(it?.exclusiveCharacterName||'Vyne')+'.';}
function active(it){return !!it?.equipped&&Number(it.qty)>0;}
function layout(c){
 const slots={}, assignments=new Map(),unplaced=[];
 const items=Array.isArray(c?.items)?c.items:[];
 const entries=items.map((it,i)=>({it,i})).filter(({it})=>active(it));
 // Explicit previously saved positions take precedence. Legacy equipped items are never changed here.
 const place=({it,i},requested)=>{
  const choices=allowed(it);if(!choices.length||!canUse(c,it))return false;
  if(kind(it)==='both'){if(slots.right!==undefined||slots.left!==undefined)return false;slots.right=slots.left=i;assignments.set(i,'both');return true;}
  const slot=requested&&choices.includes(requested)?requested:choices.find(s=>slots[s]===undefined);
  if(!slot||slots[slot]!==undefined)return false;slots[slot]=i;assignments.set(i,slot);return true;
 };
 const explicit=entries.filter(({it})=>kind(it)==='both'?it[eqKey]==='both':allowed(it).includes(it[eqKey]));
 const explicitIndices=new Set(explicit.map(e=>e.i));
 for(const e of explicit){if(!place(e,e.it[eqKey]))unplaced.push(e.i);}
 for(const e of entries){if(explicitIndices.has(e.i))continue;if(!place(e))unplaced.push(e.i);}
 return {slots,assignments,unplaced};
}
const el=(tag,cls='',str='')=>{const e=document.createElement(tag);if(cls)e.className=cls;if(str)e.textContent=str;return e;};
const btn=(str,fn,cls='gear-btn')=>{const e=el('button',cls,str);e.type='button';e.onclick=fn;return e;};
const has=(x,k)=>Object.prototype.hasOwnProperty.call(x,k);
const picture=v=>typeof v==='string'&&/^data:image\/(jpe?g|png|webp);base64,[A-Za-z0-9+/=]+$/i.test(v);
function iconIndex(it,slot){const k=kind(it),n=normal(it?.name);if(k==='both'&&/\b(arco|besta|bow)\b/.test(n))return 13;if(k==='weapon'||k==='both'||['right','left'].includes(k)){if(/\b(cajado|staff|varinha)\b/.test(n))return 14;if(/\b(adaga|dagger)\b/.test(n))return 15;if(/\b(escudo|shield|broquel)\b/.test(n)||it?.type==='Escudo')return 9;return 8;}return byId[slot]?.icon??12;}
function icon(it,slot){
 const p=el('span','gear-icon'+(it?'':' gear-icon-empty'));p.setAttribute('aria-hidden','true');
 const v=it?iconIndex(it,slot):byId[slot]?.icon??12;
 const fallback=()=>{p.className=p.className.replace(/ gear-item-art/g,'');p.replaceChildren();if(it&&window.GrimorioInventory?.autoCategory(it)==='instruments'){p.className+=' gear-instrument-icon';p.textContent='♪';}else if(slot==='underwear'){p.className+=' gear-underwear-icon';p.textContent='🩲';}else p.style.backgroundPosition=(v%4*100/3)+'% '+(Math.floor(v/4)*100/3)+'%';};
 const art=it&&(picture(it.image)?it.image:window.GrimorioAvatar2D?.itemArt(it,slot));
 if(art){p.className+=' gear-item-art';const im=el('img');im.src=art;im.alt='';im.loading='lazy';im.onerror=fallback;p.append(im);}else fallback();
 return p;
}
function effect(it,on){try{let k=kind(it);const cat=normal(it?.type),n=normal(it?.name);let fx=cat==='escudo'||/\b(escudo|shield|broquel)\b/.test(n)?'shield':cat==='instrumento'?'accessory':cat==='arma'||k==='weapon'||k==='both'?'sword':cat==='armadura'||['body','head','shoulders','gloves','legs','feet'].includes(k)?'armor':'accessory';window.GrimorioEquipmentAudio?.(fx+(on?'':'Off'),it);}catch(_){}}
function result(ok,message){return {ok,message};}
async function change(c,index,slot,unequip=false,ask=msg=>confirm(msg)){
 if(!c||!Array.isArray(c.items)||locks.has(c))return result(false,'Aguarda pela gravação em curso.');
 const it=c.items[index];if(!it)return result(false,'O artigo já não está no inventário.');
 if(!unequip&&!canUse(c,it))return result(false,exclusiveMessage(it));
 if(!unequip&&!(Number(it.qty)>0))return result(false,'Este artigo não tem unidades disponíveis.');
 const state=layout(c),choices=allowed(it);
 if(!unequip&&slot&&!choices.includes(slot))return result(false,'O artigo não é compatível com esta posição.');
 if(!unequip&&!slot&&choices.length)slot=choices.find(s=>state.slots[s]===undefined)||choices[0];
 const occupied=!unequip&&slot?(kind(it)==='both'?['right','left']:[slot]):[];
 const replaced=[...new Set(occupied.map(s=>state.slots[s]).filter(i=>i!==undefined&&i!==index))];
 if(replaced.length&&!ask('Substituir '+replaced.map(i=>c.items[i].name||'artigo').join(' e ')+'? Os artigos retirados continuam no inventário.'))return result(false,'Alteração cancelada.');
 const indices=[index,...replaced],before=indices.map(i=>({i,e:c.items[i].equipped,hasE:has(c.items[i],'equipped'),slot:c.items[i][eqKey],hasS:has(c.items[i],eqKey)}));
 locks.add(c);
 try{
  for(const i of replaced){c.items[i].equipped=false;delete c.items[i][eqKey];}
  if(unequip){it.equipped=false;delete it[eqKey];}
  else {it.equipped=true;if(slot)it[eqKey]=kind(it)==='both'?'both':slot;else delete it[eqKey];}
  if(!await save())throw Error('Não foi possível guardar. O equipamento anterior foi preservado.');
  // Equipping something in a hand returns Vyne to the corresponding automatic pose.
  if(!unequip&&window.GrimorioAvatar2D?.profile(c)==='vyne'){
   const a=window.GrimorioAvatar2D;
   if(a.vyne29Piece?.(it,slot))a.setPref(c,{pose:'auto',outfit:'modular'});
   else if(['right','left'].includes(slot)||slot==='body'&&a.vyne28Clothes(it))a.setPref(c,{pose:'auto'});
  }
  if(!unequip&&window.GrimorioAvatar2D?.profile(c)==='barril'){const a=window.GrimorioAvatar2D;if(a.barrilPiece(it,slot))a.setPref(c,{pose:'auto',outfit:'modular'});else if(['right','left'].includes(slot))a.setPref(c,{pose:'auto',...(String(it.gearCatalogId||'').startsWith('modular-barril34-')&&a.pref(c).outfit==='warlock'?{outfit:'modular'}:{})});}
  for(const i of replaced)effect(c.items[i],false);
  if(!before[0].e||unequip)effect(it,!unequip);
  return result(true,unequip?'Desequipado: '+it.name:'Equipado: '+it.name);
 }catch(e){
  for(const prev of before){const x=c.items[prev.i];if(prev.hasE)x.equipped=prev.e;else delete x.equipped;if(prev.hasS)x[eqKey]=prev.slot;else delete x[eqKey];}
  return result(false,e.message||'Não foi possível guardar.');
 }finally{locks.delete(c);}
}
async function toggle(c,index){const r=await change(c,index,null,!!c.items[index]?.equipped);if(!r.ok)status(r.message);return r;}
function kindOptions(it){return KINDS.map(([k,label])=>'<option value="'+k+'" '+((it?.[kindKey]||'auto')===k?'selected':'')+'>'+label+'</option>').join('');}
let activeDialog=null;
function open(c){
 if(!c||activeDialog||!Array.isArray(c.items))return;
 const d=el('dialog','grim-gear-dialog');activeDialog=d;const focus=document.activeElement;
 const heading=el('div','gear-header'),title=el('div','gear-title');title.append(el('h2','','Equipamento'),el('p','',c.name||'Personagem'));const close=btn('Fechar ×',()=>d.close(),'gear-btn gear-close');heading.append(title,close);d.setAttribute('aria-label','Equipamento de '+(c.name||'personagem'));
 const board=el('div','gear-board'),l=el('div','gear-side gear-left'),r=el('div','gear-side gear-right'),centre=el('div','gear-centre'),stage=el('div','gear-stage');
 const twoD=window.GrimorioAvatar2D,enable3d=window.GrimorioFeatures?.avatar3d!==false;
 let mode=enable3d?(twoD?.supported(c)?twoD.pref(c).mode:'3d'):'2d';
 const modeSwitch=enable3d&&twoD?.supported(c)?btn(mode==='2d'?'Mudar para 3D':'Ver em 2D',()=>{if(working||closed)return;mode=mode==='2d'?'3d':'2d';twoD.setPref(c,{mode});startPreview();},'gear-btn gear-mode-switch'):null;
 const previewBtn=btn(mode==='2d'?'Aparência':'Ver avatar 3D',async()=>{
  if(working||closed)return;
  if(!enable3d||mode==='2d'){twoD?.open(c,{onClose:()=>{if(!closed)startPreview();}});return;}
  disposePreview();window.GrimorioAvatar?.open(c);
  const a=document.querySelector('.grim-avatar-dialog[open]');if(a)a.addEventListener('close',()=>{if(!closed){mode=twoD?.supported(c)?twoD.pref(c).mode:'3d';startPreview();}},{once:true});else startPreview();
 },'gear-btn gear-appearance');previewBtn.setAttribute('aria-label','Ver aparência de '+(c.name||'personagem'));
 stage.setAttribute('role','button');stage.setAttribute('aria-label','Ver aparência e trajes');stage.tabIndex=0;stage.onclick=()=>previewBtn.onclick();stage.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();previewBtn.onclick();}};
 const modelNote=el('small','gear-model-note',''),underwear=el('div','gear-underwear-slot');centre.append(stage,previewBtn);if(modeSwitch)centre.append(modeSwitch);centre.append(modelNote);
 const instrumentBtn=btn('+ Instrumentos',()=>{if(!working&&!closed)window.GrimorioCatalog?.openInstruments(c,()=>{render();renderApp();});},'gear-btn gear-instruments');
 if(twoD?.profile(c)!=='vyne'&&twoD?.profile(c)!=='barril'&&window.GrimorioCatalog?.openInstruments)centre.append(instrumentBtn);
 const clothesBtn=btn('+ Equipamento 2D',()=>{if(!working&&!closed)window.GrimorioCatalog?.openModularPack(c,()=>{render();renderApp();});},'gear-btn gear-instruments gear-modular-pack');if(twoD?.profile(c)==='elyndar'&&window.GrimorioCatalog?.openModularPack)centre.append(clothesBtn);
 if(twoD?.profile(c)==='vyne'&&window.GrimorioCatalog?.openVynePack){clothesBtn.textContent='+ Armas e trajes';clothesBtn.onclick=()=>{if(!working&&!closed)window.GrimorioCatalog.openVynePack(c,()=>{render();renderApp();});};centre.append(clothesBtn);}
 if(twoD?.profile(c)==='barril'&&window.GrimorioCatalog?.openBarrilPack){clothesBtn.textContent='+ Armas e trajes';clothesBtn.onclick=()=>{if(!working&&!closed)window.GrimorioCatalog.openBarrilPack(c,()=>{render();renderApp();});};centre.append(clothesBtn);}
 board.append(l,centre,r);
 const action=el('div','gear-action'), metrics=el('div','gear-metrics'),stats=el('div','gear-stats'),selectedTitle=el('h3','','Escolhe uma posição'),search=el('input','gear-search');search.type='search';search.placeholder='Pesquisar equipamento…';search.setAttribute('aria-label','Pesquisar equipamento compatível');
 const carry=el('div','gear-capacity');
 const results=el('div','gear-results'),extras=el('details','gear-extras'),msg=el('p','gear-message');msg.setAttribute('role','status');
 const catalogBtn=btn('Biblioteca de Equipamentos',()=>{if(working)return;d.close();go('Equipamentos');window.scrollTo(0,0);},'gear-btn gear-catalog');
 const inventory=btn('Abrir inventário',()=>{if(working)return;d.close();go('Inventário');window.scrollTo(0,0);},'gear-btn gear-inventory');
 const hint=el('p','gear-hint','Toca num espaço para escolher ou retirar um artigo.');
 action.append(underwear,metrics,stats,carry,selectedTitle,hint,search,results,extras,inventory,catalogBtn,msg);d.append(heading,board,action);
 let selected='',working=false,closed=false,viewer=null,previewToken=0;
 function safeCalc(){try{return calc(c);}catch(_){return {};}}
 function disposePreview(){previewToken++;viewer?.dispose();viewer=null;stage.replaceChildren();}
 function fallback(){
  stage.replaceChildren();let src=picture(c.visualPortrait?.body)?c.visualPortrait.body:picture(c.portrait)?c.portrait:'';
  if(src){const im=el('img','gear-portrait');im.src=src;im.alt='Imagem de '+(c.name||'personagem');stage.append(im);}
  else stage.append(el('p','gear-preview-message','Pré-visualização indisponível.')); 
 }
 async function startPreview(){
  disposePreview();if(closed)return;const token=previewToken;
  if(!enable3d||mode==='2d'){
   if(twoD){if(twoD.supported(c))twoD.bindProfile(c,twoD.profile(c));twoD.applyScene(stage,c,{shade:true});const info=twoD.mount(stage,c);modelNote.textContent=info.text;}
   else{fallback();modelNote.textContent='Ilustração indisponível.';}
   previewBtn.textContent='Aparência';previewBtn.setAttribute('aria-label','Ver aparência de '+(c.name||'personagem'));stage.setAttribute('aria-label','Ver aparência e trajes');if(modeSwitch)modeSwitch.textContent='Mudar para 3D';return;
  }
  // Retained experimental renderer. The feature flag prevents reaching this branch in this release.
  const api=window.GrimorioAvatar,engine=window.GrimorioAvatarEngine,glb=window.GrimorioGLB,scenes=window.GrimorioAvatarScenes;
  try{
   const p=api.preference(c),bg=scenes.resolve(c,p);if(bg.url)stage.style.backgroundImage='linear-gradient(0deg,#08130d4d,transparent 55%,#07140b36),url("'+bg.url+'")';else stage.style.backgroundImage='';
   previewBtn.textContent='Ver avatar 3D';previewBtn.setAttribute('aria-label','Abrir visualizador 3D de '+(c.name||'personagem'));stage.setAttribute('aria-label','Explorar avatar 3D');if(modeSwitch)modeSwitch.textContent='Ver em 2D';
   const canvas=el('canvas','gear-canvas');canvas.setAttribute('role','img');canvas.setAttribute('aria-label','Pré-visualização 3D da personagem');stage.append(canvas);
   const options={preset:p.preset,appearance:p.appearance,pedestal:p.pedestal,motion:false,freezeClip:true,clip:p.clip,character:c,anchors:p.anchors,onError:()=>{if(token===previewToken&&!closed){viewer?.dispose();viewer=null;fallback();}}};
   const next=p.preset==='importado'?await glb.create(canvas,glb.parse(glb.decode(p.glb.data)),options):engine.create(canvas,options);
   if(closed||token!==previewToken){next.dispose();return;}viewer=next;
   // Narrow paper-doll center: leave a margin around weapons and wide imported models.
   if(p.preset==='importado'){viewer.zoom(1.40);modelNote.textContent=glb.equipmentText(viewer.getEquipment?.(),true);}else{viewer.zoom(1.06);modelNote.textContent='Traje base · a ligação ao equipamento requer um GLB compatível.';}
  }catch(_){if(!closed&&token===previewToken)fallback();}
 }
 function setWorking(v){working=v;close.disabled=v;previewBtn.disabled=v;if(modeSwitch)modeSwitch.disabled=v;inventory.disabled=v;catalogBtn.disabled=v;instrumentBtn.disabled=v;clothesBtn.disabled=v;search.disabled=v;stage.setAttribute('aria-disabled',String(v));for(const b of d.querySelectorAll('.gear-slot,.gear-item-action'))b.disabled=v;}
 async function apply(index,mode){if(working)return;setWorking(true);try{const out=await change(c,index,selected,mode==='remove');msg.textContent=out.message;msg.classList.toggle('gear-error',!out.ok);if(out.ok){render();if(enable3d&&viewer?.setEquipment){const p=window.GrimorioAvatar.preference(c);modelNote.textContent=window.GrimorioGLB.equipmentText(viewer.setEquipment(c,p.anchors),true);}else startPreview();}}finally{setWorking(false);}}
 function choose(s){if(working)return;selected=s;search.value='';msg.textContent='';drawSlots();drawItems();selectedTitle.scrollIntoView?.({block:'nearest',behavior:'instant'});}
 function drawSlots(){
  const {slots,assignments}=layout(c);l.replaceChildren();r.replaceChildren();underwear.replaceChildren();
  for(const s of SLOTS){const i=slots[s.id],it=i===undefined?null:c.items[i],b=btn('',()=>choose(s.id),'gear-slot'+(it?' gear-filled':''));
   b.dataset.slot=s.id;b.setAttribute('aria-pressed',String(selected===s.id));b.setAttribute('aria-label',s.label+': '+(it?.name||'Vazio'));b.title=s.label+': '+(it?.name||'Vazio');b.disabled=working;
   b.append(icon(it,s.id),el('span','gear-slot-label',s.label),el('small','gear-slot-value',it?(assignments.get(i)==='both'&&s.id==='left'?'Duas mãos':it.name):'Vazio'));(s.side==='extra'?underwear:s.side==='left'?l:r).append(b);
  }
  metrics.replaceChildren();const count=c.items.filter(active).length;metrics.append(el('span','',count+' equipado'+(count===1?'':'s')),el('span','',c.items.filter(x=>Number(x.qty)>0).length+' tipos de artigo'));
  const v=safeCalc(),x=[];if(Number.isFinite(v.ac))x.push('CA '+v.ac);if(Array.isArray(v.scores)&&Number.isFinite(v.scores[0]))x.push('FOR '+v.scores[0]);stats.textContent=x.join('  ·  ');
  carry.replaceChildren();if(window.GrimorioCapacity)carry.append(window.GrimorioCapacity.card(c,true));
 }
 function itemRow(i,state,extra=false){
  const it=c.items[i],row=el('div','gear-item-row'),details=el('div','gear-item-detail');
  details.append(el('strong','',it.name||'Sem nome'),el('small','',[(it.type||'Artigo'),it.rarity,'Qtd. '+it.qty].filter(Boolean).join(' · ')));
  if(active(it))details.append(el('small','gear-tag',state.assignments.get(i)==='both'?'Equipado · duas mãos':state.assignments.get(i)?'Equipado · '+byId[state.assignments.get(i)]?.label:'Equipado · sem posição'));
  const current=selected&&state.slots[selected]===i;
  const action=btn(extra||current?'Retirar':'Equipar',()=>apply(i,extra||current?'remove':'equip'),'gear-btn gear-item-action'+(extra||current?' gear-remove':''));
  action.disabled=working;
  row.append(icon(it,extra?allowed(it)[0]:selected||allowed(it)[0]),details,action);return row;
 }
 function drawItems(){
  const state=layout(c);results.replaceChildren();extras.replaceChildren();
  search.hidden=!selected;hint.hidden=!!selected;
  selectedTitle.textContent=selected?byId[selected].label:'Escolhe uma posição';
  if(selected){const query=normal(search.value.trim()),rows=c.items.map((it,i)=>({it,i})).filter(({it})=>Number(it.qty)>0&&canUse(c,it)&&allowed(it).includes(selected)&&normal([it.name,it.type,it.rarity].join(' ')).includes(query));rows.sort((a,b)=>Number(state.slots[selected]===b.i)-Number(state.slots[selected]===a.i));
   if(!rows.length)results.append(el('p','gear-empty',query?'Nenhum artigo encontrado.':'Nenhum artigo compatível. Podes definir a posição no editor de artigos do inventário.'));
   for(const {i} of rows)results.append(itemRow(i,state));
  }
  extras.hidden=!state.unplaced.length;
  if(state.unplaced.length){extras.append(el('summary','','Equipados sem posição ('+state.unplaced.length+')'),el('p','gear-hint','Mantidos como estavam no inventário. Nenhum bónus antigo foi retirado.'));for(const i of state.unplaced)extras.append(itemRow(i,state,true));}
 }
 function render(){drawSlots();drawItems();}
 search.oninput=drawItems;
 d.addEventListener('cancel',e=>{if(working)e.preventDefault();});
 d.addEventListener('close',()=>{closed=true;disposePreview();d.remove();activeDialog=null;renderApp();if(focus?.isConnected)focus.focus({preventScroll:true});},{once:true});
 document.body.append(d);d.showModal();render();startPreview();
}
function renderApp(){try{render();}catch(e){console.error('Grimório equipamento: ',e);}}
window.GrimorioEquipment=Object.freeze({slots:SLOTS,kinds:KINDS,kind,allowed,canUse,exclusiveMessage,layout,change,toggle,kindOptions,open});
const previous=render;
render=function(){previous();if(!['Ficha','Inventário'].includes(page))return;const c=character();if(!c)return;const b=btn('Equipamento',()=>open(c),'secondary grim-gear-entry');const avatar=app.querySelector('.grim-avatar-entry');if(page==='Ficha'&&avatar)avatar.after(b);else app.prepend(b);};
render();
})();
