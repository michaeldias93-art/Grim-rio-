/* Grimório 0.6.7.8 — official local campaign equipment catalog. */
(()=>{'use strict';
const styles={grid:'A — Clássico',cards:'B — Aventureiro',list:'C — Arcano'};
const types=['Arma','Instrumento','Armadura','Escudo','Acessório','Bolsa','Poção','Pergaminho','Material','Comida','Bebida','Vestuário','Livro','Tesouro','Chave','Ferramenta','Ingrediente','Artefacto','Objeto','Outro'];
const rarities=['Comum','Incomum','Raro','Muito raro','Lendário','Artefacto'];
const cats=[['all','Todos'],['weapons','Armas'],['instruments','Instrumentos'],['armor','Armaduras'],['potions','Poções'],['food','Comida'],['clothes','Vestuário'],['accessories','Acessórios'],['bags','Bolsas'],['drinks','Bebidas'],['scrolls','Pergaminhos'],['materials','Materiais'],['books','Livros'],['treasure','Tesouros'],['keys','Chaves'],['tools','Ferramentas'],['artifacts','Artefactos'],['ingredients','Ingredientes'],['objects','Objetos'],['other','Outros']];
const artwork=[['sword','Espada'],['armor','Armadura'],['potion','Poção'],['helmet','Elmo'],['bow','Arco'],['shield','Escudo']];
const names={description:'Descrição',damage:'Dano',damageType:'Tipo de dano',attack:'Ataque',resistance:'Resistências',immunity:'Imunidades',vulnerability:'Vulnerabilidades',ability:'Capacidades especiais',effect:'Efeitos especiais / regras',modelRef:'Referência visual 3D'};
const attrs=['FOR','DES','CON','INT','SAB','CAR'];
const clone=x=>JSON.parse(JSON.stringify(x)), norm=x=>String(x??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase(), safeImage=x=>typeof x==='string'&&/^data:image\/(?:png|jpe?g|webp);base64,[A-Za-z0-9+/=]+$/i.test(x);
const VYNE_ID='exclusive-vyne-underwear-v1';
const canUse=(c,it)=>window.GrimorioEquipment?.canUse(c,it)!==false;
const restricted=it=>!!it?.exclusiveCharacterId||it?.specialItem==='vyne-underwear'||it?.gearCatalogId===VYNE_ID;
const restriction=it=>window.GrimorioEquipment?.exclusiveMessage(it)||'Peça exclusiva de Vyne.';
const err=message=>({ok:false,message}),fresh=()=>({version:1,layout:'grid',entries:[]});
function read(){const d=db.equipmentCatalog;if(d==null)return fresh();if(typeof d!=='object'||!Array.isArray(d.entries)||d.entries.some(e=>!e||typeof e.id!=='string'||!e.item||typeof e.item.name!=='string'||!Array.isArray(e.item.bonus)||e.item.bonus.length!==6)||new Set(d.entries.map(e=>e.id)).size!==d.entries.length)throw Error('Dados da biblioteca incompatíveis. Não foram alterados.');return {...d,layout:Object.hasOwn(styles,d.layout)?d.layout:'grid'};}
let admin=false,busy=false;
function setAdmin(v){admin=!!v;return admin;}
function isAdmin(){return admin;}
const cat=it=>window.GrimorioInventory?.autoCategory(it)||'objects';
function iconFor(it){const k=window.GrimorioEquipment?.kind(it), n=norm(it.name);if(it.catalogArt&&artwork.some(a=>a[0]===it.catalogArt))return it.catalogArt;if(k==='head')return 'helmet';if(norm(it.type)==='escudo')return 'shield';if(cat(it)==='weapons')return /\b(arco|besta)\b/.test(n)?'bow':'sword';if(cat(it)==='armor')return 'armor';if(cat(it)==='potions')return 'potion';return '';}
function optionalNumber(v,label,integer=false){if(v===null||v===undefined||String(v).trim()==='')return null;const n=Number(v);if(!Number.isFinite(n)||n<0||(integer&&!Number.isSafeInteger(n)))throw Error(label+' inválido.');return n;}
function integer(v,label){const n=Number(v??0);if(!Number.isSafeInteger(n))throw Error(label+' inválido.');return n;}
function detailText(it){const d=it.catalogDetails||{},out=[d.description];for(const k of ['damage','damageType','attack','resistance','immunity','vulnerability','ability','effect'])if(d[k])out.push(names[k]+': '+d[k]);if(d.value!==null&&d.value!==undefined)out.push('Valor: '+d.value+' moedas de ouro');return out.filter(Boolean).join('\n');}
function normalize(input){const x=clone(input),name=String(x.name??'').trim();if(!name||name.length>100)throw Error('Indica um nome até 100 caracteres.');if(!types.includes(x.type)&&!String(x.type??'').trim())throw Error('Categoria inválida.');if(!rarities.includes(x.rarity))throw Error('Raridade inválida.');
 const details=x.catalogDetails||{};x.catalogDetails=Object.fromEntries(Object.keys(names).map(k=>[k,String(details[k]??'').trim()]));x.catalogDetails.value=optionalNumber(details.value,'Valor');
 x.name=name;x.bonus=attrs.map((a,i)=>integer(x.bonus?.[i],a));x.ac=integer(x.ac,'CA');const weight=optionalNumber(x.weightKg,'Peso');if(weight===null)delete x.weightKg;else x.weightKg=weight;
 const kinds=window.GrimorioEquipment?.kinds||[];if(!kinds.some(k=>k[0]===x.gearKind))x.gearKind='auto';
 if(window.GrimorioEquipment?.kind(x)==='bag'){x.bagPreset='custom';x.bagCapacityKg=optionalNumber(x.bagCapacityKg,'Capacidade da bolsa');x.bagCapacityUnits=optionalNumber(x.bagCapacityUnits,'Unidades da bolsa',true);}else{delete x.bagPreset;delete x.bagCapacityKg;delete x.bagCapacityUnits;}
 x.image=safeImage(x.image)?x.image:'';if(!artwork.some(a=>a[0]===x.catalogArt))delete x.catalogArt;
 delete x.gearSlot;delete x.inventoryCategory;delete x.gearCatalogId;delete x.gearCatalogRev;x.qty=1;x.equipped=false;x.notes=detailText(x);return x;
}
function fromItem(it){const x=clone(it);x.catalogDetails={...(x.catalogDetails||{description:x.notes||''})};x.bonus=attrs.map((a,i)=>Number(x.bonus?.[i])||0);x.ac=Number(x.ac)||0;x.gearKind=x.gearKind||'auto';x.rarity=rarities.includes(x.rarity)?x.rarity:'Comum';x.type=x.type||'Outro';return x;}
async function transact(mods){if(busy)return err('Aguarda pela gravação em curso.');busy=true;const rollback=mods.map(([obj,key])=>[obj,key,Object.hasOwn(obj,key),obj[key]]);
 try{for(const [obj,key,value] of mods)obj[key]=value;if(!await save())throw Error('Não foi possível guardar. As alterações foram anuladas.');return {ok:true};}
 catch(e){for(const [obj,key,had,value] of rollback){if(had)obj[key]=value;else delete obj[key];}return err(e.message);}finally{busy=false;}}
async function put(input,id=null,published=false){if(!admin)return err('Ativa a gestão local do DM.');try{const d=clone(read()),item=normalize(input),idx=d.entries.findIndex(e=>e.id===id);if(id!==null&&idx<0)return err('O modelo já não existe.');const old=d.entries[idx];if(old?.id===VYNE_ID||item.specialItem==='vyne-underwear')return err('Esta peça exclusiva tem características fixas.');const e={id:old?.id||'catalog-'+uid(),revision:(old?.revision||0)+1,published:!!published,item};if(idx<0)d.entries.push(e);else d.entries[idx]=e;const r=await transact([[db,'equipmentCatalog',d]]);return {...r,id:e.id};}catch(e){return err(e.message);}}
// Optional starter pack: create only missing templates, never change existing
// templates, award items, or equip them on characters.
const INSTRUMENTS=[
 ['lute','Alaúde',1.5],['guitar','Guitarra',2],['harp','Harpa portátil',2.5],
 ['flute','Flauta',0.2],['violin','Violino',0.5],['tambourine','Pandeireta',0.5]
];
async function addInstrumentPack(){
 if(!admin)return err('Ativa a gestão local do DM.');
 try{
  const d=clone(read());let added=0;
  for(const [key,name,kg] of INSTRUMENTS){
   const id='starter-instrument-'+key+'-v1';
   if(d.entries.some(e=>e.id===id||(cat(e.item)==='instruments'&&norm(e.item.name)===norm(name))))continue;
   const item=normalize({name,type:'Instrumento',rarity:'Comum',weightKg:kg,gearKind:'both',bonus:[0,0,0,0,0,0],ac:0,catalogDetails:{description:'Instrumento musical. Equipar ocupa ambas as mãos.'}});
   d.entries.push({id,revision:1,published:true,item});added++;
  }
  if(!added)return {ok:true,added:0};
  const r=await transact([[db,'equipmentCatalog',d]]);return {...r,added:r.ok?added:0};
 }catch(e){return err(e.message);}
}
// Explicit DM starter pack for the five validated modular visual resources.
const ELYNDAR_PACK=[["vest","Colete de bardo","Vestuário","body",0.3],["ranger","Colete de explorador","Vestuário","body",0.4],["duelist","Gibão de duelista","Vestuário","body",0.4],["court","Colete de cortesão","Vestuário","body",0.35],["leather","Gibão de couro leve","Armadura","body",0.8],["pants","Calças de bardo","Vestuário","legs",0.5],["pants-dark","Calças de carvão","Vestuário","legs",0.5],["pants-sand","Calças de viagem","Vestuário","legs",0.5],["boots","Botas de bardo","Vestuário","feet",0.8],["boots-dark","Botas negras","Vestuário","feet",0.8],["boots-tan","Botas de viagem","Vestuário","feet",0.8],["elf","Espada élfica","Arma","weapon",1],["shadow","Espada das Sombras","Arma","weapon",1],["rapier","Rapieira da Lua","Arma","weapon",0.9],["dagger","Adaga da Aurora","Arma","weapon",0.35],["mace","Maça leve de bronze","Arma","weapon",0.9]];
const ELYNDAR_SETS=[["Bardo","vest","pants","boots"],["Explorador","ranger","pants-sand","boots-tan"],["Duelista","duelist","pants-dark","boots-dark"],["Cortesão","court","pants-dark","boots-tan"],["Aventureiro","leather","pants-sand","boots-dark"]];
async function addModularPack(){if(!admin)return err('Ativa a gestão local do DM.');try{const d=clone(read());let added=0;for(const [key,name,type,gearKind,weightKg] of ELYNDAR_PACK){const id='modular-elyndar-'+key+'-v1';if(d.entries.some(e=>e.id===id||norm(e.item.name)===norm(name)))continue;const item=normalize({name,type,gearKind,weightKg,rarity:'Comum',bonus:[0,0,0,0,0,0],ac:0,catalogDetails:{description:'Modelo de equipamento 2D preparado para Elyndar. O DM pode definir as regras do objeto; sem bónus de combate automáticos.'},catalogArt:type==='Arma'?'sword':''});d.entries.push({id,revision:1,published:true,item});added++;}if(!added)return {ok:true,added:0};const r=await transact([[db,'equipmentCatalog',d]]);return {...r,added:r.ok?added:0};}catch(e){return err(e.message);}}
async function remove(id){if(!admin)return err('Ativa a gestão local do DM.');const d=clone(read());if(!d.entries.some(e=>e.id===id))return err('Modelo indisponível.');if(id===VYNE_ID)return err('Esta peça exclusiva faz parte da biblioteca.');d.entries=d.entries.filter(e=>e.id!==id);return transact([[db,'equipmentCatalog',d]]);}
async function changeStyle(v){if(!Object.hasOwn(styles,v))return err('Estilo inválido.');const d=clone(read());d.layout=v;return transact([[db,'equipmentCatalog',d]]);}
const stable=x=>Array.isArray(x)?x.map(stable):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,stable(x[k])])):x;
function comparable(it){const t=clone(it);delete t.qty;delete t.gearSlot;delete t.inventoryCategory;t.equipped=false;return JSON.stringify(stable(t));}
function availableEntries(){return read().entries.filter(e=>admin||e.published===true);}
function makeCopy(e,n){const it=clone(e.item);it.qty=n;it.equipped=false;delete it.gearSlot;it.gearCatalogId=e.id;it.gearCatalogRev=e.revision;return it;}
async function assign(id,dest,n,category){if(!admin)return err('Ativa a gestão local do DM.');n=Number(n);if(!Number.isSafeInteger(n)||n<1)return err('Quantidade inválida.');const e=read().entries.find(x=>x.id===id);if(!e)return err('Modelo indisponível.');const it=makeCopy(e,n);
 if(restricted(it)&&(dest==='guild'||!canUse(db.characters.find(x=>x.id===dest),it)))return err(restriction(it));
 if(dest==='guild'){const api=window.GrimorioGuildChest;if(!api)return err('Baú indisponível.');const d=clone(api.read());if(!api.access(d))return err('O baú está fechado.');const catId=d.categories.some(c=>c.id===category)?category:api.auto(it,d);const same=d.items.find(x=>x.category===catId&&comparable(x.item)===comparable(it));if(same){if(!Number.isSafeInteger(Number(same.item.qty)+n))return err('Quantidade demasiado elevada.');same.item.qty=Number(same.item.qty)+n;}else d.items.push({id:'chest-'+uid(),category:catId,item:it});d.history.unshift({id:'chest-'+uid(),at:new Date().toISOString(),action:'deposit',characterId:'dm-catalog',character:'DM · Biblioteca',item:it.name,qty:n});return transact([[db,'guildChest',d]]);}
 const c=db.characters.find(x=>x.id===dest&&Array.isArray(x.items));if(!c)return err('Personagem indisponível.');const items=[...c.items],i=items.findIndex(x=>!x.equipped&&comparable(x)===comparable(it));if(i>=0){const sum=Number(items[i].qty)+n;if(!Number.isSafeInteger(sum))return err('Quantidade demasiado elevada.');it.qty=sum;/* preserve the player's own sorting choice */if(items[i].inventoryCategory)it.inventoryCategory=items[i].inventoryCategory;}
 const check=window.GrimorioCapacity?.checkAddition(c,i,it);if(!check)return err('Motor de capacidade indisponível.');if(!check.ok)return err(check.message);if(i<0)items.push(it);else items[i]=it;return transact([[c,'items',items]]);
}
const el=(tag,cls='',str)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(str!==undefined)e.textContent=String(str);return e;};
const btn=(str,fn,cls='cat-btn')=>{const b=el('button',cls,str);b.type='button';b.onclick=fn;return b;};
const select=(options,v)=>{const e=el('select');for(const [key,label] of options){const o=el('option','',label);o.value=key;e.append(o);}e.value=v??'';return e;};
function input(type,value=''){const e=el('input');e.type=type;e.value=value??'';return e;}
function field(label,e){const l=el('label','cat-field');l.append(el('span','',label),e);return l;}
function textArea(v){const e=el('textarea');e.value=v||'';e.rows=3;return e;}
function pic(it,cls='cat-pic'){const p=el('span',cls);let image=safeImage(it.image)?it.image:window.GrimorioAvatar2D?.itemArt(it)||null,art=iconFor(it);if(!image&&art)image='motor-052/css/catalog-item-'+art+'.webp';if(image){const im=el('img');im.alt='';im.src=image;im.loading='lazy';if(!safeImage(it.image)&&window.GrimorioAvatar2D?.itemArt(it))p.className+=' cat-item-art';im.onerror=()=>{p.replaceChildren(el('span','cat-placeholder','◈'));};p.append(im);}else {const code=window.GrimorioEquipment?.kind(it)==='underwear'?'🩲':({food:'🍎',clothes:'🧥',bags:'🎒',accessories:'💍',books:'📖',instruments:'🎵',materials:'🪨',drinks:'🍺',scrolls:'📜',keys:'🗝',treasure:'💎',tools:'⚒',ingredients:'🌿'}[cat(it)]||'◈');p.append(el('span','cat-placeholder',code));}return p;}
function weight(it){const w=window.GrimorioCapacity?.weight(it);return w==null?'Peso não definido':window.GrimorioCapacity.format(w)+' kg';}
function rarity(it){const p=el('span','cat-rarity',it.rarity||'Comum');p.dataset.rarity=norm(it.rarity);return p;}
function message(){const p=el('p','cat-message');p.setAttribute('role','status');return p;}
let dlg=null;
function dialog(title){if(dlg)dlg.close();const d=el('dialog','cat-dialog cat-layout-'+read().layout),top=el('div','cat-dialog-top'),body=el('div','cat-dialog-body');d.setAttribute('aria-label',title);top.append(el('h2','',title),btn('Fechar ×',()=>{if(!busy)d.close();}));d.append(top,body);d.addEventListener('cancel',e=>{if(busy)e.preventDefault();});d.addEventListener('close',()=>{d.remove();if(dlg===d)dlg=null;},{once:true});document.body.append(d);dlg=d;d.showModal();return {d,body};}
async function run(b,msg,fn,done){b.disabled=true;msg.textContent='A guardar…';try{const r=await fn();if(r.ok)done?.(r);else msg.textContent=r.message;}catch(e){msg.textContent=e.message;}finally{b.disabled=false;}}
function panel(body,title,open=false){const d=el('details','cat-editor-section');d.open=open;d.append(el('summary','',title));body.append(d);return d;}
async function artworkData(key){const r=await fetch('motor-052/css/catalog-item-'+key+'.webp');if(!r.ok)throw Error('Ilustração indisponível.');const blob=await r.blob();return new Promise((ok,no)=>{const f=new FileReader();f.onload=()=>ok(f.result);f.onerror=()=>no(Error('Não foi possível ler a ilustração.'));f.readAsDataURL(blob);});}
let selected=null,filter='all',query='';
function editor(entry=null,source=null){if(!admin)return;const x=fromItem(entry?.item||source||{name:'',type:'Arma',rarity:'Comum',bonus:[0,0,0,0,0,0],ac:0}),{d,body}=dialog(entry?'Editar objeto':'Criar objeto');const details=x.catalogDetails||{},f={};const p=panel(body,'Identificação e aparência',true);
 f.name=input('text',x.name);f.name.maxLength=100;f.type=select([...new Set([...types,x.type])].map(t=>[t,t]),x.type);f.rarity=select(rarities.map(t=>[t,t]),x.rarity);f.weightKg=input('number',x.weightKg);f.weightKg.step='any';f.weightKg.min='0';f.value=input('number',details.value);f.value.step='any';f.value.min='0';f.description=textArea(details.description);f.published=input('checkbox');f.published.checked=entry?.published===true;
 for(const [k,l] of [['name','Nome'],['type','Categoria'],['rarity','Raridade'],['weightKg','Peso por unidade (kg)'],['value','Valor (moedas de ouro)'],['description','Descrição']])p.append(field(l,f[k]));
 let image=x.image||'';const art=select([['','Automática / sem ilustração escolhida'],...artwork],x.catalogArt||''),preview=el('div','cat-editor-preview'),file=input('file'),msg=message();file.accept='image/*';let reading=false;function show(){preview.replaceChildren(pic({...x,image,catalogArt:art.value,type:f.type.value,name:f.name.value}));}
 art.onchange=()=>{image='';show();};file.onchange=async()=>{if(!file.files?.[0])return;reading=true;try{image=await imageFile(file.files[0])||image;show();}catch(e){msg.textContent=e.message||'Imagem inválida.';}finally{reading=false;}};p.append(preview,field('Ilustração do catálogo',art),field('Imagem personalizada',file),btn('Remover imagem personalizada',()=>{image='';file.value='';show();}),field('Visível para jogadores',f.published));show();
 const gear=panel(body,'Equipamento, atributos e transporte',true);f.gearKind=select(window.GrimorioEquipment?.kinds||[['auto','Automática']],x.gearKind);gear.append(field('Posição no corpo',f.gearKind));const bonuses=el('div','cat-bonuses');f.bonus=attrs.map((a,i)=>{const v=input('number',x.bonus[i]);v.step='1';bonuses.append(field(a,v));return v;});gear.append(bonuses);f.ac=input('number',x.ac);f.ac.step='1';gear.append(field('Bónus adicional de CA',f.ac));const bag=el('div','cat-bag-fields'),bagInfo=window.GrimorioCapacity?.bagInfo(x)||{};f.bagCapacityKg=input('number',bagInfo.kg);f.bagCapacityKg.min='0';f.bagCapacityKg.step='any';f.bagCapacityUnits=input('number',bagInfo.units);f.bagCapacityUnits.min='0';f.bagCapacityUnits.step='1';bag.append(field('Capacidade da bolsa (kg)',f.bagCapacityKg),field('Capacidade da bolsa (unidades)',f.bagCapacityUnits));gear.append(bag);function bagRefresh(){bag.hidden=window.GrimorioEquipment?.kind({name:f.name.value,type:f.type.value,gearKind:f.gearKind.value})!=='bag';}for(const e of [f.name,f.type,f.gearKind])e.addEventListener('input',bagRefresh);bagRefresh();
 const effects=panel(body,'Dano, resistências e efeitos');for(const k of ['damage','damageType','attack','resistance','immunity','vulnerability','ability','effect']){f[k]=k==='effect'?textArea(details[k]):input('text',details[k]);effects.append(field(names[k],f[k]));}effects.append(el('small','','Os bónus de atributos e CA são aplicados ao equipar. Dano, resistências e efeitos são registos para a mesa; não são resolvidos automaticamente.'));
 f.modelRef=input('text',details.modelRef);if(window.GrimorioFeatures?.avatar3d!==false){const model=panel(body,'Avatar 3D');model.append(field('Referência da peça 3D (opcional)',f.modelRef),el('small','','Identificador reservado para ligar futuramente o modelo do equipamento ao avatar; não altera ainda o modelo 3D.'));}
 const saveBtn=btn('Guardar objeto',()=>run(saveBtn,msg,async()=>{if(reading)return err('Aguarda pela leitura da imagem.');if(!admin)return err('Ativa a gestão local do DM.');const item={...x,name:f.name.value,type:f.type.value,rarity:f.rarity.value,weightKg:f.weightKg.value,gearKind:f.gearKind.value,bonus:f.bonus.map(i=>i.value),ac:f.ac.value,bagCapacityKg:f.bagCapacityKg.value,bagCapacityUnits:f.bagCapacityUnits.value,catalogArt:art.value,image,catalogDetails:Object.fromEntries([...Object.keys(names),'value'].map(k=>[k,f[k].value]))};if(!item.image&&art.value)item.image=await artworkData(art.value);return put(item,entry?.id??null,f.published.checked);},r=>{selected=r.id;d.close();render();status('✓ Objeto guardado na biblioteca');}),'cat-btn cat-primary');body.append(saveBtn,msg);
 if(entry)body.append(btn('Eliminar modelo',()=>{if(confirm('Eliminar apenas o modelo? Os exemplares já atribuídos serão preservados.'))run(saveBtn,msg,()=>remove(entry.id),()=>{selected=null;d.close();render();});},'cat-btn cat-danger'));
}
function importExisting(){if(!admin)return;const {d,body}=dialog('Importar do inventário'),choices=[];for(const c of db.characters)for(const [i,it] of c.items.entries())if(it?.name&&!restricted(it))choices.push({id:'c'+choices.length,label:c.name+' · '+it.name,item:it});let chest;try{chest=window.GrimorioGuildChest?.read();if(chest&&window.GrimorioGuildChest.access(chest))for(const e of chest.items)if(!restricted(e.item))choices.push({id:'c'+choices.length,label:'Baú · '+e.item.name,item:e.item});}catch(_){}if(!choices.length){body.append(el('p','','Não há objetos disponíveis para importar.'));return;}const pick=select(choices.map(c=>[c.id,c.label]),choices[0].id);body.append(field('Objeto existente',pick),el('p','','Cria um modelo a partir de uma cópia. O objeto original não será retirado nem modificado.'),btn('Preparar modelo',()=>{const item=choices.find(c=>c.id===pick.value)?.item;if(item){d.close();editor(null,item);}}));}
function assignDialog(entry){if(!admin)return;const {d,body}=dialog('Atribuir '+entry.item.name),opts=db.characters.filter(c=>canUse(c,entry.item)).map(c=>[c.id,c.name||'Sem nome']);if(!restricted(entry.item))opts.push(['guild','Baú da Guilda']);else body.append(el('p','',restriction(entry.item)));if(!opts.length){body.append(el('p','','A personagem proprietária não está disponível.'));return;}const pick=select(opts,opts.some(x=>x[0]===db.selected)?db.selected:opts[0][0]),n=input('number',1),extra=el('div'),msg=message();n.min='1';n.step='1';body.append(pic(entry.item,'cat-detail-image'),field('Destino',pick),field('Quantidade',n),extra);let category;function draw(){extra.replaceChildren();category=null;if(pick.value==='guild'){const chest=window.GrimorioGuildChest?.read();if(!chest||!window.GrimorioGuildChest.access(chest)){extra.append(el('p','','O baú está fechado. Abre-o na guilda ou durante um descanso longo numa taberna.'));return;}category=select(chest.categories.map(c=>[c.id,c.name]),window.GrimorioGuildChest.auto(entry.item,chest));extra.append(field('Separador do baú',category));}else extra.append(el('small','','A capacidade do inventário será verificada. O objeto chega desequipado.'));}pick.onchange=draw;draw();const b=btn('Confirmar atribuição',()=>run(b,msg,()=>assign(entry.id,pick.value,n.value,category?.value),()=>{d.close();render();status('✓ Objeto atribuído');}),'cat-btn cat-primary');body.append(b,msg);}
function openInstruments(c,onChanged){
 if(!c||!db.characters.some(x=>x.id===c.id))return;
 const {d,body}=dialog('Instrumentos · '+(c.name||'Personagem')),msg=message();
 function show(){
  body.replaceChildren();
  if(!admin){
   body.append(el('p','','Para atribuir instrumentos a esta personagem, ativa primeiro a gestão local do DM.'),btn('Entrar em modo DM',()=>{setAdmin(true);show();},'cat-btn cat-primary'));return;
  }
  body.append(el('p','','Escolhe um instrumento para adicionar ao inventário de '+c.name+'. Depois equipa-o numa das mãos.'));
  const add=btn('+ Carregar instrumentos base',()=>run(add,msg,addInstrumentPack,()=>show()),'cat-btn cat-primary');
  body.append(add);
  const items=read().entries.filter(e=>cat(e.item)==='instruments'&&canUse(c,e.item));
  if(!items.length)body.append(el('small','','Ainda não há instrumentos na biblioteca. Carrega os seis modelos base acima.'));
  for(const entry of items){
   const row=el('div','cat-quick-instrument'),it=entry.item,owned=c.items.some(x=>(x.gearCatalogId===entry.id||(cat(x)==='instruments'&&norm(x.name)===norm(it.name)))&&Number(x.qty)>0);
   const desc=el('div','');desc.append(el('strong','',it.name),el('small','',weight(it)));
   const action=btn(owned?'No inventário':'Adicionar',()=>run(action,msg,()=>assign(entry.id,c.id,1),()=>{onChanged?.();show();msg.textContent='✓ '+it.name+' no inventário.';}),'cat-btn');
   action.disabled=owned;row.append(pic(it),desc,action);body.append(row);
  }
  body.append(msg);
 }
 show();
}
function entryForKey(id){const def=ELYNDAR_PACK.find(x=>x[0]===id);return def&&read().entries.find(e=>e.id==='modular-elyndar-'+id+'-v1'||norm(e.item.name)===norm(def[1]));}
function ownsEntry(c,e){return !!e&&c.items.some(it=>(it.gearCatalogId===e.id||norm(it.name)===norm(e.item.name))&&Number(it.qty)>0);}
async function assignModularSet(c,set){if(!admin)return err('Ativa a gestão local do DM.');if(!db.characters.includes(c))return err('Personagem indisponível.');if(!Array.isArray(set)||!ELYNDAR_SETS.some(([, ...ids])=>ids.length===set.length&&ids.every((id,i)=>set[i]===id)))return err('Conjunto indisponível.');const entries=set.map(entryForKey);if(entries.some(e=>!e||!canUse(c,e.item)))return err('Carrega primeiro as peças base.');const items=[...c.items];let added=0;for(const e of entries){if(ownsEntry({...c,items},e))continue;const it=makeCopy(e,1);const check=window.GrimorioCapacity?.checkAddition({...c,items},-1,it);if(!check?.ok)return err(check?.message||'Motor de capacidade indisponível.');items.push(it);added++;}if(!added)return {ok:true,added:0};const r=await transact([[c,'items',items]]);return {...r,added:r.ok?added:0};}
function openModularPack(c,onChanged){if(!c||!db.characters.some(x=>x.id===c.id))return;const {body}=dialog('Equipamento 2D · '+c.name),msg=message();const valid=new Set(ELYNDAR_PACK.map(x=>norm(x[1])));function show(){body.replaceChildren();if(!admin){body.append(el('p','','Ativa a gestão local do DM para atribuir estas peças.'),btn('Entrar em modo DM',()=>{setAdmin(true);show();},'cat-btn cat-primary'));return;}body.append(el('p','','As peças chegam ao inventário desequipadas. Equipa-as na posição correspondente.'));const add=btn('+ Carregar peças base',()=>run(add,msg,addModularPack,show),'cat-btn cat-primary');body.append(add);const sets=el('section','cat-pack-sets');sets.append(el('h3','','Conjuntos de roupa (5)'));for(const [title,...ids] of ELYNDAR_SETS){const entries=ids.map(entryForKey),owned=entries.every(e=>ownsEntry(c,e));const row=el('div','cat-quick-instrument cat-pack-set'),desc=el('div');desc.append(el('strong','',title),el('small','',ids.map(id=>ELYNDAR_PACK.find(x=>x[0]===id)[1]).join(' · ')));const action=btn(owned?'No inventário':'Adicionar conjunto',()=>run(action,msg,()=>assignModularSet(c,ids),()=>{onChanged?.();show();msg.textContent='✓ Conjunto '+title+' no inventário.';}),'cat-btn');action.disabled=owned||entries.some(e=>!e);row.append(desc,action);sets.append(row);}body.append(sets,el('h3','','Peças e armas individuais'));for(const entry of read().entries.filter(e=>(valid.has(norm(e.item.name))||e.id.startsWith('modular-elyndar-'))&&canUse(c,e.item))){const it=entry.item,row=el('div','cat-quick-instrument'),owned=c.items.some(x=>(x.gearCatalogId===entry.id||norm(x.name)===norm(it.name))&&Number(x.qty)>0),desc=el('div');desc.append(el('strong','',it.name),el('small','',weight(it)));const action=btn(owned?'No inventário':'Adicionar',()=>run(action,msg,()=>assign(entry.id,c.id,1),()=>{onChanged?.();show();msg.textContent='✓ '+it.name+' no inventário.';}),'cat-btn');action.disabled=owned;row.append(pic(it),desc,action);body.append(row);}body.append(msg);}show();}

const VYNE_PACK=[
 ['wand','Varinha Astral','Arma','right',0.15],
 ['staff','Cajado das Estrelas','Arma','right',1.2],
 ['book','Grimório Celestial','Livro','left',0.8],
 ['orb','Orbe Celeste','Artefacto','left',0.35],
 ['ritual-dagger','Adaga Ritual da Lua','Arma','right',0.25],
 ['sceptre','Cetro Arcano','Arma','right',0.55]
];
const VYNE28_PACK=[["staff-nature","Cajado da Natureza","Arma","right",1.2],["staff-moon","Cajado da Lua","Arma","right",1.1],["staff-flame","Cajado da Chama","Arma","right",1.3],["staff-frost","Cajado da Geada","Arma","right",1.1],["staff-void","Cajado do Abismo","Arma","right",1.3],["outfit-azure","Traje arcano celeste","Vestuário","body",0.7],["outfit-forest","Traje de exploradora esmeralda","Vestuário","body",0.7],["outfit-burgundy","Traje de saia bordô","Vestuário","body",0.8],["outfit-ivory","Traje de cortesã marfim","Vestuário","body",0.7],["outfit-violet","Traje místico violeta","Vestuário","body",0.8]];
const VYNE29_PACK=[["top-ivory","Colete élfico de marfim","Vestuário","body",0.35],["top-burgundy","Colete élfico bordô","Vestuário","body",0.35],["top-forest","Colete élfico esmeralda","Vestuário","body",0.4],["legs-blue","Calças élficas da noite","Vestuário","legs",0.45],["legs-tan","Calças élficas de viagem","Vestuário","legs",0.45],["legs-skirt-wine","Saia élfica bordô","Vestuário","legs",0.35],["legs-skirt-violet","Saia élfica violeta","Vestuário","legs",0.5],["feet-brown","Botas élficas castanhas","Vestuário","feet",0.7],["feet-black","Botas élficas negras","Vestuário","feet",0.7],["feet-green","Botas élficas esmeralda","Vestuário","feet",0.7]];
const VYNE30_PACK=[["wand-frost","Varinha de Cristal Glacial","Arma","right",0.15],["sceptre-moon","Cetro Lunar","Arma","right",0.55],["ritual-dagger-ember","Adaga Ritual de Âmbar","Arma","right",0.25],["book-ember","Grimório das Brasas","Livro","left",0.8],["orb-moon","Orbe Lunar","Artefacto","left",0.35]];
const VYNE_ALL_PACK=[...VYNE_PACK,...VYNE28_PACK,...VYNE29_PACK,...VYNE30_PACK];
const vyneId=key=>VYNE30_PACK.some(x=>x[0]===key)?'modular-vyne30-'+key+'-v1':VYNE29_PACK.some(x=>x[0]===key)?'modular-vyne29-'+key+'-v1':VYNE28_PACK.some(x=>x[0]===key)?'modular-vyne28-'+key+'-v1':'modular-vyne-'+key+'-v1';
const vyneEntry=(d,key)=>{const def=VYNE_ALL_PACK.find(x=>x[0]===key);return def&&d.entries.find(e=>e.id===vyneId(key)||norm(e.item.name)===norm(def[1])&&e.item.gearKind===def[3]);};
async function addVynePack(){
 if(!admin)return err('Ativa a gestão local do DM.');
 try{const d=clone(read());let added=0;
 for(const [key,name,type,gearKind,weightKg]of VYNE_ALL_PACK){
  if(vyneEntry(d,key))continue;
  const item=normalize({name,type,gearKind,weightKg,rarity:'Comum',bonus:[0,0,0,0,0,0],ac:0,catalogDetails:{description:'Equipamento arcano com pose ilustrada da Vyne. O DM pode definir as regras do objeto; sem bónus de combate automáticos.'}});
  d.entries.push({id:vyneId(key),revision:1,published:true,item});added++;
 }
 if(!added)return {ok:true,added:0};const r=await transact([[db,'equipmentCatalog',d]]);return {...r,added:r.ok?added:0};
 }catch(e){return err(e.message);}
}
function openVynePack(c,onChanged){
 if(!c||!db.characters.some(x=>x.id===c.id))return;
 const {body}=dialog('Armas e trajes · '+c.name),msg=message();
 function show(){
  body.replaceChildren();
  if(!admin){body.append(el('p','','Ativa a gestão local do DM para atribuir estas armas.'),btn('Entrar em modo DM',()=>{setAdmin(true);show();},'cat-btn cat-primary'));return;}
  body.append(el('p','','Carregar peças base cria apenas modelos no catálogo. Atribuir (DM) entrega uma unidade à personagem. Coletes, calças, saias e botas são peças separadas; os trajes antigos continuam completos. Varinhas, cetros, adagas rituais, grimórios e orbes são compatíveis com as peças individuais e os cajados.'));
  const add=btn('+ Carregar peças base',()=>run(add,msg,addVynePack,r=>{show();msg.textContent=r.added?'✓ '+r.added+' modelos adicionados.':'✓ Todos os modelos já existem.';}),'cat-btn cat-primary');body.append(add);
  const data=read();
  for(const [key,name,type,slot]of VYNE_ALL_PACK){const entry=vyneEntry(data,key);if(!entry)continue;
   const it=entry.item,row=el('div','cat-quick-instrument'),desc=el('div'),owned=ownsEntry(c,entry);
   desc.append(el('strong','',it.name),el('small','',weight(it)+' · '+(slot==='right'?'Mão direita':slot==='body'?(VYNE29_PACK.some(x=>x[0]===key)?'Colete':'Traje completo'):slot==='legs'?'Pernas':slot==='feet'?'Pés':'Mão esquerda')));
   const action=btn(owned?'No inventário':'Atribuir (DM)',()=>run(action,msg,()=>assign(entry.id,c.id,1),()=>{onChanged?.();show();msg.textContent='✓ '+it.name+' no inventário.';}),'cat-btn');
   action.disabled=owned;row.append(pic(it),desc,action);body.append(row);
  }
  body.append(msg);
 }
 show();
}


const BARRIL34_PACK=[["ashes-sword","Espada das Cinzas","Arma","weapon",1.4],["round-dragon-shield","Escudo Redondo Dracónico","Escudo","left",2.2],["frost-greatsword","Montante Rúnico da Geada","Arma","both",3],["amethyst-staff","Cajado de Ametista","Arma","right",1.4],["emerald-grimoire","Grimório Esmeralda","Livro","left",0.8],["turquoise-sceptre","Cetro de Turquesa","Arma","right",0.7],["amber-orb","Orbe de Âmbar","Artefacto","left",0.45],["explorer-top","Colete do Explorador Dracónico","Vestuário","body",0.6],["noble-top","Colete do Nobre Dracónico","Vestuário","body",0.55],["hunter-top","Colete do Caçador Dracónico","Vestuário","body",0.65],["obsidian-top","Peitoral de Escamas de Obsidiana","Armadura","body",2.2],["astral-top","Traje Arcano das Constelações","Vestuário","body",0.8],["tavern-top","Colete de Taberna Dracónico","Vestuário","body",0.55],["explorer-legs","Calças do Explorador Dracónico","Vestuário","legs",0.8],["noble-legs","Calças do Nobre Dracónico","Vestuário","legs",0.8],["hunter-legs","Calças do Caçador Dracónico","Vestuário","legs",0.8],["obsidian-legs","Calças de Escamas de Obsidiana","Vestuário","legs",0.9],["astral-legs","Calças Arcanas das Constelações","Vestuário","legs",0.8],["tavern-legs","Calças de Taberna Dracónicas","Vestuário","legs",0.8],["explorer-feet","Botas do Explorador Dracónico","Vestuário","feet",0.9],["noble-feet","Botas do Nobre Dracónico","Vestuário","feet",0.9],["hunter-feet","Botas do Caçador Dracónico","Vestuário","feet",1],["obsidian-feet","Botas de Escamas de Obsidiana","Vestuário","feet",1.1],["astral-feet","Botas Arcanas das Constelações","Vestuário","feet",0.9],["tavern-feet","Botas de Taberna Dracónicas","Vestuário","feet",0.9]];
const BARRIL34_KEYS=new Set(BARRIL34_PACK.map(x=>x[0]));
const BARRIL31_PACK=[["top-pact","Colete do Pacto","Vestuário","body",0.9],["top-travel","Gibão rubro de viagem","Vestuário","body",0.85],["top-scale","Peitoral leve de escamas negras","Armadura","body",2.2],["legs-black","Calças de couro do Pacto","Vestuário","legs",0.8],["legs-brown","Calças dracónicas de viagem","Vestuário","legs",0.8],["legs-ruby","Calças rúnicas rubras","Vestuário","legs",0.9],["feet-black","Botas dracónicas negras","Vestuário","feet",0.9],["feet-bronze","Botas dracónicas de bronze","Vestuário","feet",1.1],["feet-ruby","Botas dracónicas rubras","Vestuário","feet",1],["pact-blade","Espada do Pacto Dracónico","Arma","weapon",1.5],["obsidian-dagger","Adaga de Obsidiana Dracónica","Arma","weapon",0.35],["ember-staff","Cajado das Brasas Dracónicas","Arma","right",1.4],["pact-sceptre","Cetro do Pacto Dracónico","Arma","right",0.7],["dragon-shield","Escudo Dracónico","Escudo","left",2.2],["ember-book","Grimório do Pacto","Livro","left",0.9],["ember-orb","Orbe das Brasas","Artefacto","left",0.45],["greatsword","Montante Dracónico do Pacto","Arma","both",3],...BARRIL34_PACK];
const barrilId=key=>'modular-barril'+(BARRIL34_KEYS.has(key)?'34':'31')+'-'+key+'-v1';
const barrilEntry=(d,key)=>{const def=BARRIL31_PACK.find(x=>x[0]===key);return def&&d.entries.find(e=>e.id===barrilId(key)||norm(e.item.name)===norm(def[1])&&e.item.gearKind===def[3]);};
async function addBarrilPack(){
 if(!admin)return err('Ativa a gestão local do DM.');
 try{const d=clone(read());let added=0;
 for(const [key,name,type,gearKind,weightKg]of BARRIL31_PACK){
  if(barrilEntry(d,key))continue;
  const item=normalize({name,type,gearKind,weightKg,rarity:'Comum',bonus:[0,0,0,0,0,0],ac:0,catalogDetails:{description:'Modelo de equipamento com encaixe ilustrado do Barril Pilus. O DM define a proficiência e os efeitos do objeto; sem bónus de combate automáticos.'}});
  d.entries.push({id:barrilId(key),revision:1,published:true,item});added++;
 }
 if(!added)return {ok:true,added:0};const r=await transact([[db,'equipmentCatalog',d]]);return {...r,added:r.ok?added:0};
 }catch(e){return err(e.message);}
}
function openBarrilPack(c,onChanged){
 if(!c||!db.characters.some(x=>x.id===c.id))return;
 const {body}=dialog('Armas e trajes · '+c.name),msg=message();
 function show(){
  body.replaceChildren();
  if(!admin){body.append(el('p','','Ativa a gestão local do DM para atribuir equipamentos.'),btn('Entrar em modo DM',()=>{setAdmin(true);show();},'cat-btn cat-primary'));return;}
  body.append(el('p','','25 modelos novos e 17 anteriores. Carregar peças base cria os modelos no catálogo, não os entrega ao aventureiro. Atribuir (DM) entrega uma unidade; a aquisição definitiva será através do jogo.')); 
  const add=btn('+ Carregar peças base',()=>run(add,msg,addBarrilPack,r=>{show();msg.textContent=r.added?'✓ '+r.added+' modelos adicionados.':'✓ Todos os modelos já existem.';}),'cat-btn cat-primary');body.append(add);
  const data=read();
  for(const [key,name,type,slot]of [...BARRIL34_PACK,...BARRIL31_PACK.filter(d=>!BARRIL34_KEYS.has(d[0]))]){const entry=barrilEntry(data,key);if(!entry)continue;
   const it=entry.item,row=el('div','cat-quick-instrument'),desc=el('div'),owned=ownsEntry(c,entry);
   desc.append(el('strong','',it.name),el('small','',weight(it)+' · '+({right:'Mão direita',left:'Mão esquerda',weapon:'Uma mão',both:'Duas mãos',body:'Tronco',legs:'Pernas',feet:'Pés'}[slot]||slot)));
   const action=btn(owned?'No inventário':'Atribuir (DM)',()=>run(action,msg,()=>assign(entry.id,c.id,1),()=>{onChanged?.();show();msg.textContent='✓ '+it.name+' no inventário.';}),'cat-btn');
   action.disabled=owned;row.append(pic(it),desc,action);body.append(row);
  }
  body.append(msg);
 }
 show();
}

function adminDialog(){const {d,body}=dialog('Gestão local do DM');body.append(el('p','','Este modo permite gerir os modelos neste dispositivo. Ainda não existe autenticação de contas nem segurança entre jogadores.'),btn(admin?'Sair do modo DM':'Entrar em modo DM',()=>{setAdmin(!admin);d.close();render();}));if(admin)body.append(btn('Importar objeto existente',()=>{d.close();importExisting();}));body.append(btn('Definições da biblioteca',()=>{d.close();go('Mais');document.getElementById('equipment-catalog-settings')?.scrollIntoView({block:'start'});}));}
function chooseCategory(){const {d,body}=dialog('Categorias');const list=el('div','cat-category-list');for(const [id,title] of cats)list.append(btn(title,()=>{filter=id;d.close();render();}));body.append(list);}
function detail(entry){const it=entry.item,dd=it.catalogDetails||{},p=el('div','cat-inspect'),info=el('div','cat-inspect-info'),buttons=el('div','cat-inspect-buttons');p.append(pic(it,'cat-detail-image'),info,buttons);info.append(el('strong','',it.name),rarity(it),el('small','',weight(it)));if(dd.damage)info.append(el('small','','Dano '+dd.damage+(dd.damageType?' · '+dd.damageType:'')));if(admin&&!entry.published)info.append(el('small','cat-draft','Privado · DM'));buttons.append(btn('Ver ficha',()=>detailDialog(entry)));if(restricted(it))info.append(el('small','cat-draft',restriction(it)));if(admin){if(entry.id!==VYNE_ID)buttons.append(btn('Editar',()=>editor(entry)));buttons.append(btn('Atribuir',()=>assignDialog(entry),'cat-btn cat-primary'));}return p;}
function detailDialog(entry){const {body}=dialog(entry.item.name),it=entry.item,dd=it.catalogDetails||{};body.append(pic(it,'cat-detail-image'),rarity(it),el('p','',it.type+' · '+weight(it)));if(restricted(it))body.append(el('p','',restriction(it)));if(cat(it)==='instruments')body.append(el('small','','Elyndar: pose musical automática com traje de bardo e sem armadura de tronco, para os seis tipos base. Outros avatares/trajes mantêm o artigo equipado sem pose própria.'));if(it.notes)body.append(el('p','cat-description',cat(it)==='instruments'?it.notes.replace(' A pose e a ilustração do avatar ainda não estão disponíveis.',''):it.notes));const bonus=it.bonus.map((v,i)=>v?attrs[i]+' '+(v>0?'+':'')+v:'').filter(Boolean);if(it.ac)bonus.push('CA '+(it.ac>0?'+':'')+it.ac);if(bonus.length)body.append(el('p','',bonus.join(' · ')));if(window.GrimorioFeatures?.avatar3d!==false&&admin&&dd.modelRef)body.append(el('p','','Referência 3D: '+dd.modelRef));}
function settingsPanel(){const p=el('section','cat-settings');p.id='equipment-catalog-settings';p.append(el('h2','','Biblioteca de Equipamentos'),btn('Abrir biblioteca',()=>go('Equipamentos')));let chosen=read().layout;const opts=el('div','cat-style-options');for(const [id,t] of Object.entries(styles)){const l=el('label','cat-style-choice'),i=input('radio'),im=el('img');i.name='equipment-catalog-style';i.value=id;i.checked=chosen===id;i.onchange=()=>{if(i.checked)chosen=id;};im.src='motor-052/css/catalog-'+id+'-preview.webp';im.alt='Proposta aprovada '+t;im.loading='lazy';l.append(i,im,el('strong','',t));opts.append(l);}const msg=message(),b=btn('Guardar aspeto da biblioteca',()=>run(b,msg,()=>changeStyle(chosen),()=>{render();status('✓ Aspeto da biblioteca guardado');}));p.append(opts,b,msg);return p;}
function renderCatalog(){const data=read(),root=el('div','grim-catalog cat-layout-'+data.layout),hero=el('div','cat-hero'),banner=el('div','cat-banner'),dm=btn(admin?'Gestão do DM · ativa':'Gestão do DM',adminDialog,'cat-dm');banner.setAttribute('role','img');banner.setAttribute('aria-label','Oficina e armaria ilustrada');hero.append(el('h2','','Biblioteca de Equipamentos'),banner,dm);root.append(hero);
 const controls=el('div','cat-controls'),search=input('search',query);search.placeholder='Pesquisar…';search.setAttribute('aria-label','Pesquisar equipamentos');controls.append(search);if(admin)controls.append(btn('+ Criar objeto',()=>editor(),'cat-btn cat-primary'));root.append(controls);
 {const pack=el('div','cat-instrument-pack'),msg=message(),b=btn('+ Instrumentos base',()=>{if(!admin){adminDialog();return;}return run(b,msg,addInstrumentPack,r=>{filter='instruments';query='';render();status(r.added?'✓ '+r.added+' instrumentos adicionados. Seleciona um e carrega em Atribuir.':'✓ Os instrumentos base já estão na biblioteca.');});});pack.append(b,msg);root.append(pack);}
 const tabs=el('div','cat-tabs'),items=el('div','cat-items'),inspect=el('div','cat-inspect-wrap');root.append(tabs,items,inspect);
 function drawTabs(){tabs.replaceChildren();for(const [i,id] of ['all','weapons','armor','potions','more'].entries()){const active=id===filter||(id==='more'&&!['all','weapons','armor','potions'].includes(filter)),b=btn('',()=>{if(id==='more')chooseCategory();else{filter=id;drawTabs();draw();}},'cat-tab');const glyph=el('span','cat-tab-glyph');glyph.style.backgroundPosition=(i*25)+'% 0';b.append(glyph,el('span','',id==='more'?(active?cats.find(c=>c[0]===filter)?.[1]||'Mais':'Mais'):cats.find(c=>c[0]===id)[1]));b.setAttribute('aria-pressed',String(active));tabs.append(b);}}
 function draw(){items.replaceChildren();inspect.replaceChildren();const entries=availableEntries().filter(e=>(filter==='all'||cat(e.item)===filter)&&norm([e.item.name,e.item.type,e.item.rarity,e.item.notes].join(' ')).includes(norm(query)));if(!entries.some(e=>e.id===selected))selected=entries[0]?.id||null;
 for(const e of entries){const it=e.item,b=btn('',()=>{selected=e.id;draw();},'cat-item'),info=el('span','cat-item-info');b.setAttribute('aria-pressed',String(e.id===selected));info.append(el('strong','',it.name),rarity(it),el('small','cat-item-weight',weight(it)));if(admin&&!e.published)info.append(el('small','cat-draft','Privado'));b.append(pic(it),info);if(data.layout==='list')b.append(el('span','cat-chevron','›'));items.append(b);}
 if(!entries.length){items.append(el('p','cat-empty',availableEntries().length?'Nenhum objeto encontrado.':admin?'A biblioteca está vazia. Cria ou importa o primeiro objeto.':'Ainda não há objetos publicados.'));if(admin&&!availableEntries().length)items.append(btn('Importar do inventário',importExisting));}
 const chosen=entries.find(e=>e.id===selected);if(chosen)inspect.append(detail(chosen));}
 search.oninput=()=>{query=search.value;draw();};drawTabs();draw();return root;
}
function effectsInSheet(){const c=character();if(!c)return;const equips=c.items.filter(it=>it.equipped&&Number(it.qty)>0&&it.catalogDetails&&canUse(c,it));const lines=equips.map(it=>{const d=it.catalogDetails,info=['resistance','immunity','vulnerability','ability','effect','attack','damage','damageType'].filter(k=>d[k]).map(k=>names[k]+': '+d[k]);return info.length?[it.name,info.join(' · ')]:null;}).filter(Boolean);if(!lines.length)return;const p=el('section','cat-equipped-effects');p.append(el('h2','','Efeitos do equipamento'));for(const [name,txt] of lines){p.append(el('strong','',name),el('p','',txt));}p.append(el('small','','Regras e resistências para resolução manual na mesa.'));app.append(p);}
function removeStyle(){for(const id of Object.keys(styles))document.documentElement.classList.remove('grim-catalog-'+id);document.querySelector('header .cat-header-settings')?.remove();}
const previous=render;
render=function(){previous();removeStyle();try{if(page==='Equipamentos'){const data=read();app.replaceChildren(renderCatalog());document.documentElement.classList.add('grim-catalog-'+data.layout);const header=document.querySelector('header');if(header){const b=btn('',adminDialog,'cat-header-settings');b.setAttribute('aria-label','Gestão e definições da biblioteca');header.append(b);}}else if(page==='Mais'){const p=settingsPanel(),idx=app.querySelector('.grim-settings-index');if(idx)idx.after(p);else app.prepend(p);}else if(page==='Ficha')effectsInSheet();}catch(e){app.prepend(el('p','cat-message',e.message));}};
// Add the special catalogue entry once, linked to the existing Vyne record.
async function seedVyne(){
 const d=clone(read());if(d.entries.some(e=>e.id===VYNE_ID))return {ok:true};
 const matches=db.characters.filter(c=>Array.isArray(c.items)&&['vyne','maga vyne','a maga vyne'].includes(norm(c.name)));
 if(matches.length!==1||!matches[0].id)return {ok:true};
 const c=matches[0],item=normalize({name:'Cuecas da Vyne',type:'Vestuário',rarity:'Comum',weightKg:0.05,gearKind:'underwear',bonus:[0,0,0,0,0,0],ac:0,specialItem:'vyne-underwear',exclusiveCharacterId:c.id,exclusiveCharacterName:'Vyne',catalogDetails:{description:'Roupa interior pessoal da Vyne. Pode ser usada por baixo de outros trajes; não concede bónus.'}});
 const entry={id:VYNE_ID,revision:1,published:true,item};d.entries.push(entry);
 const mods=[[db,'equipmentCatalog',d]],owned=c.items.some(it=>it.specialItem==='vyne-underwear'||it.gearCatalogId===VYNE_ID);
 if(!owned){const copy=makeCopy(entry,1),check=window.GrimorioCapacity?.checkAddition(c,-1,copy);if(check?.ok)mods.push([c,'items',[...c.items,copy]]);}
 return transact(mods);
}
window.GrimorioCatalog=Object.freeze({seedVyne,read,isAdmin,setAdmin,availableEntries,fromItem,normalize,put,addInstrumentPack,openInstruments,addModularPack,assignModularSet,openModularPack,addVynePack,openVynePack,addBarrilPack,openBarrilPack,remove,assign,changeStyle,renderCatalog});
seedVyne().then(r=>{if(!r.ok)status(r.message);render();}).catch(e=>{status(e.message);render();});
render();
})();
