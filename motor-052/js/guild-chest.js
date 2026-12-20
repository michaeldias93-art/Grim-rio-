/* Grimório 0.6.7.7 — Baú da Guilda. Shared LOCAL campaign inventory, transactional transfers. */
(()=>{'use strict';
const styles={grid:'A — Clássico',cards:'B — Aventureiro',list:'C — Arcano'};
const contexts={unknown:'Localização por confirmar',guild:'Na guilda',tavernLong:'Descanso longo numa taberna',mission:'Em missão / viagem',tavernOther:'Na taberna sem descanso longo'};
const defaults=[['weapons','Armas','g8'],['instruments','Instrumentos','i11'],['armor','Armaduras','g6'],['clothes','Vestuário','i12'],['accessories','Acessórios','g11'],['potions','Poções','i2'],['food','Comida','i0'],['drinks','Bebidas','i1'],['bags','Bolsas','i13'],['scrolls','Pergaminhos','i3'],['materials','Materiais','i4'],['books','Livros','i6'],['treasure','Tesouros','i8'],['keys','Chaves','i5'],['tools','Ferramentas','i7'],['artifacts','Artefactos','i10'],['ingredients','Ingredientes','i9'],['objects','Objetos','i11'],['other','Outros','i11']].map(([id,name,icon])=>({id,name,icon}));
const defaultIds=new Set(defaults.map(x=>x.id));
const imageOK=x=>typeof x==='string'&&/^data:image\/(?:png|jpe?g|webp);base64,[A-Za-z0-9+/=]+$/i.test(x);
const clone=x=>JSON.parse(JSON.stringify(x));
const norm=x=>String(x??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase();
const qty=x=>{const n=Number(x);return Number.isSafeInteger(n)&&n>=0?n:0};
const fresh=()=>({version:1,layout:'grid',context:'unknown',categories:clone(defaults),favorites:['weapons','food','potions'],items:[],history:[]});
function read(){
 const d=db.guildChest;if(d===undefined||d===null)return fresh();
 if(!d||typeof d!=='object'||!Array.isArray(d.items)||!Array.isArray(d.categories)||!Array.isArray(d.history)||d.items.some(x=>!x||typeof x.id!=='string'||!x.item||typeof x.item!=='object'||!qty(x.item.qty))||new Set(d.items.map(x=>x.id)).size!==d.items.length)throw Error('Os dados do baú são incompatíveis. Não foram alterados.');
 const seen=new Set(),categories=[];for(const x of d.categories){if(!x||typeof x.id!=='string'||seen.has(x.id)||!String(x.name??'').trim())continue;seen.add(x.id);categories.push(x)}
 for(const c of defaults)if(!seen.has(c.id))categories.push({...c});
 return {...d,layout:Object.hasOwn(styles,d.layout)?d.layout:'grid',context:Object.hasOwn(contexts,d.context)?d.context:'unknown',categories,favorites:Array.isArray(d.favorites)?[...new Set(d.favorites)].filter(id=>categories.some(c=>c.id===id)).slice(0,3):['weapons','food','potions']};
}
function access(data=read()){return data.context==='guild'||data.context==='tavernLong';}
function err(message){return {ok:false,message};}
function auto(it,d=read()){const id=window.GrimorioInventory?.autoCategory(it)||'objects';return d.categories.some(c=>c.id===id)?id:'other';}
function category(d,id){return d.categories.find(c=>c.id===id)||d.categories.find(c=>c.id==='other');}
function available(it){return Math.max(0,qty(it?.qty)-(it?.equipped?1:0));}
function cleaned(it,n){const x=clone(it);x.qty=n;x.equipped=false;delete x.gearSlot;return x;}
function stable(x){if(Array.isArray(x))return x.map(stable);if(x&&typeof x==='object'){return Object.fromEntries(Object.keys(x).sort().map(k=>[k,stable(x[k])]));}return x;}
function equalArticle(a,b){const x=cleaned(a,0),y=cleaned(b,0);return JSON.stringify(stable(x))===JSON.stringify(stable(y));}
function member(c){return Array.isArray(c.items)&&(!c.type||c.type==='Aventureiro');}
function actor(id){return db.characters.find(c=>c.id===id&&member(c));}
function newID(){return 'chest-'+uid();}
let busy=false;
// One snapshot saves both sides. On any failure restore the previous arrays/data.
async function commit(d,c,items){if(busy)return err('Aguarda pela gravação em curso.');busy=true;const had=Object.hasOwn(db,'guildChest'),old=db.guildChest,oldItems=c?.items;
 try{db.guildChest=d;if(c)c.items=items;if(!await save())throw Error('Não foi possível guardar. As alterações foram anuladas.');return {ok:true};}
 catch(e){if(had)db.guildChest=old;else delete db.guildChest;if(c)c.items=oldItems;return err(e.message||'Não foi possível guardar.');}finally{busy=false;}}
function record(d,action,c,it,n){d.history.unshift({id:newID(),at:new Date().toISOString(),action,characterId:c.id,character:c.name||'Sem nome',item:it.name||'Objeto',qty:n});}
async function deposit(characterId,index,n,catId,expected){
 if(busy)return err('Aguarda pela gravação em curso.');const d=clone(read());if(!access(d))return err('O baú está fechado.');const c=actor(characterId),it=c?.items[index];n=Number(n);
 if(!c||!it||(expected&&it!==expected))return err('O artigo já não está disponível.');
 if(it?.exclusiveCharacterId||it?.specialItem==='vyne-underwear')return err('Esta peça é pessoal e não pode ser depositada no baú.');
 if(!Number.isSafeInteger(n)||n<1||n>available(it))return err('Quantidade indisponível. Desequipa primeiro qualquer unidade equipada que queiras depositar.');
 const cat=category(d,catId||auto(it,d));const incoming=cleaned(it,n),items=c.items.map(x=>x);
 if(qty(it.qty)===n)items.splice(index,1);else items[index]={...it,qty:qty(it.qty)-n};
 const existing=d.items.find(x=>x.category===cat.id&&equalArticle(x.item,incoming));
 if(existing){if(!Number.isSafeInteger(qty(existing.item.qty)+n))return err('Quantidade demasiado elevada.');existing.item.qty=qty(existing.item.qty)+n;}else d.items.push({id:newID(),category:cat.id,item:incoming});
 record(d,'deposit',c,it,n);return commit(d,c,items);
}
async function withdraw(characterId,id,n){
 if(busy)return err('Aguarda pela gravação em curso.');const d=clone(read());if(!access(d))return err('O baú está fechado.');const c=actor(characterId),index=d.items.findIndex(e=>e.id===id),entry=d.items[index];n=Number(n);
 if(!c||!entry)return err('Artigo ou personagem indisponível.');if(window.GrimorioEquipment?.canUse(c,entry.item)===false)return err(window.GrimorioEquipment.exclusiveMessage(entry.item));if(!Number.isSafeInteger(n)||n<1||n>qty(entry.item.qty))return err('Quantidade indisponível.');
 const next=cleaned(entry.item,n),i=c.items.findIndex(it=>!it.equipped&&equalArticle(it,next)),items=c.items.map(x=>x);
 if(i>=0){const sum=qty(items[i].qty)+n;if(!Number.isSafeInteger(sum))return err('Quantidade demasiado elevada.');next.qty=sum;}
 const check=window.GrimorioCapacity?.checkAddition(c,i,next);if(check&&!check.ok)return err(check.message);if(!check)return err('Motor de capacidade indisponível.');
 if(i>=0)items[i]=next;else items.push(next);
 if(qty(entry.item.qty)===n)d.items.splice(index,1);else entry.item.qty=qty(entry.item.qty)-n;
 record(d,'withdraw',c,entry.item,n);return commit(d,c,items);
}
async function changeContext(value){if(!Object.hasOwn(contexts,value))return err('Localização inválida.');const d=clone(read());d.context=value;return commit(d);}
async function changeStyle(value){if(!Object.hasOwn(styles,value))return err('Estilo inválido.');const d=clone(read());d.layout=value;return commit(d);}
async function saveCategories(categories,favorites){const d=clone(read());if(!access(d))return err('O baú está fechado.');
 const ids=new Set(),names=new Set();for(const x of categories){const name=String(x.name??'').trim();if(!name||name.length>40||ids.has(x.id)||names.has(norm(name)))return err('Os separadores precisam de nomes diferentes e válidos.');ids.add(x.id);names.add(norm(name));}
 if(defaults.some(x=>!ids.has(x.id)))return err('Os separadores originais não podem ser eliminados.');
 d.categories=clone(categories);d.favorites=[...new Set(favorites)].filter(x=>ids.has(x)).slice(0,3);for(const x of d.items)if(!ids.has(x.category))x.category='other';return commit(d);}
async function move(id,to){const d=clone(read());if(!access(d))return err('O baú está fechado.');const e=d.items.find(x=>x.id===id);if(!e||!d.categories.some(c=>c.id===to))return err('Artigo ou separador indisponível.');e.category=to;return commit(d);}
const el=(tag,cls='',str)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(str!==undefined)e.textContent=String(str);return e;};
const button=(text,fn,cls='chest-button')=>{const b=el('button',cls,text);b.type='button';b.onclick=fn;return b;};
const option=(v,t)=>{const el2=el('option','',t);el2.value=v;return el2;};
const field=(label,input)=>{const l=el('label','chest-field');l.append(el('span','',label),input);return l;};
const select=(options,val)=>{const e=el('select');for(const [v,t] of options)e.append(option(v,t));e.value=val;return e;};
const categoriesFor=d=>d.categories.map(c=>[c.id,c.name]);
const artMap={'weapons':0,'potions':1,'food':2,'books':4,'treasure':5};
const tabsMap={all:6,weapons:7,food:8,potions:9,more:10};
const glyph=(i,mode,cls='chest-icon')=>{const n=el('span',cls+' chest-art chest-art-'+mode);n.style.backgroundPosition=(i%4*100/3)+'% '+(Math.floor(i/4)*50)+'%';n.setAttribute('aria-hidden','true');return n;};
function picture(d,it,cat,cls='chest-picture',tab=false,skipImage=false){const art=it&&window.GrimorioAvatar2D?.itemArt(it),weapon=it&&(window.GrimorioInventory?.autoCategory(it)==='weapons'||norm(it.type)==='arma');const src=skipImage?null:imageOK(it?.image)?it.image:art||(!weapon&&imageOK(cat?.image)?cat.image:null);
 if(src){const p=el('span',cls+' chest-custom-image'+(art&&!imageOK(it?.image)?' chest-item-art':'')),im=el('img');im.src=src;im.alt='';im.loading='lazy';im.onerror=()=>{const f=picture(d,it,cat,cls,tab,true);p.replaceChildren();p.className=f.className;p.style.backgroundPosition=f.style.backgroundPosition;};p.append(im);return p;}
 let i=tab?tabsMap[cat?.id]:artMap[cat?.id],code=cat?.icon||'i11';
 if(tab&&cat?.icon&&cat.icon!==defaults.find(c=>c.id===cat.id)?.icon)i=undefined;
 if(it){const kind=window.GrimorioEquipment?.kind(it),name=norm(it.name);if(weapon){i=undefined;code='g8';}if(norm(it.type)==='escudo'||/\b(escudo|broquel|shield)\b/.test(name))i=3;else if(kind==='both'&&/\b(arco|besta)\b/.test(name)){i=undefined;code='g13';}else if(/\b(adaga|faca)\b/.test(name)&&weapon){i=undefined;code='g15';}else if(/\b(cajado|varinha)\b/.test(name)&&weapon){i=undefined;code='g14';}}
 if(i!==undefined)return glyph(i,d.layout,cls);
 const p=el('span',cls+' chest-fallback '+(code.startsWith('g')?'chest-gear-icon':'chest-category-icon'));const x=/^[gi](?:[0-9]|1[0-5])$/.test(code)?Number(code.slice(1)):11;p.style.backgroundPosition=(x%4*100/3)+'% '+(Math.floor(x/4)*100/3)+'%';p.setAttribute('aria-hidden','true');return p;}
function iconText(b,s){const old=b.textContent;b.textContent='';b.append(el('span','chest-action-icon',s),el('span','',old));return b;}
let activeDialog=null;
function dialog(title,mode){if(activeDialog)activeDialog.close();const d=el('dialog','chest-dialog chest-dialog-'+mode);d.setAttribute('aria-label',title);const top=el('div','chest-dialog-top'),body=el('div','chest-dialog-body'),cl=button('Fechar ×',()=>{if(!busy)d.close();});top.append(el('h2','',title),cl);d.append(top,body);d.addEventListener('cancel',e=>{if(busy)e.preventDefault();});d.addEventListener('close',()=>{d.remove();if(activeDialog===d)activeDialog=null;},{once:true});document.body.append(d);activeDialog=d;d.showModal();return {d,body};}
const message=()=>{const p=el('p','chest-message');p.setAttribute('role','status');return p;};
async function perform(b,msg,fn,onSuccess){b.disabled=true;msg.textContent='A guardar…';try{const r=await fn();if(r.ok){msg.textContent='Guardado.';onSuccess?.();}else msg.textContent=r.message;}catch(e){msg.textContent=e.message;}finally{b.disabled=false;}}
let filter='all',query='',guildView='chest',lastPage=null;
function openTransfer(direction,preselect){let data=read();if(!access(data))return;const isDeposit=direction==='deposit';const {d,body}=dialog(isDeposit?'Depositar no baú':'Levantar do baú',data.layout);
 const chars=db.characters.filter(member);if(!chars.length){body.append(el('p','','Cria um aventureiro antes de realizar transferências.'));return;}
 const choice=select(chars.map(c=>[c.id,c.name||'Sem nome']),chars.some(c=>c.id===db.selected)?db.selected:chars[0].id),items=el('div','chest-transfer-items');choice.setAttribute('aria-label','Aventureiro');body.append(field(isDeposit?'Mochila de origem':'Mochila de destino',choice),items);
 function draw(){data=read();items.replaceChildren();if(!access(data)){items.append(el('p','','O baú está fechado.'));return;}const c=actor(choice.value);if(!c)return;
  const list=isDeposit?c.items.map((item,index)=>({id:String(index),item,category:auto(item,data),index})).filter(x=>available(x.item)>0&&!x.item.exclusiveCharacterId&&!x.item.specialItem):data.items.filter(x=>window.GrimorioEquipment?.canUse(c,x.item)!==false);
  if(!list.length){items.append(el('p','',isDeposit?'Não existem objetos livres para depositar. Desequipa os que pretendes transferir.':'O baú está vazio.'));return;}
  const pick=select(list.map(x=>[x.id,(x.item.name||'Objeto')+' · ×'+(isDeposit?available(x.item):qty(x.item.qty))]),list.some(x=>x.id===preselect)?preselect:list[0].id),pane=el('div');pick.setAttribute('aria-label','Artigo');items.append(field('Objeto',pick),pane);
  function details(){pane.replaceChildren();const x=list.find(e=>e.id===pick.value);if(!x)return;const max=isDeposit?available(x.item):qty(x.item.qty),n=el('input');n.type='number';n.min='1';n.max=String(max);n.step='1';n.value='1';n.setAttribute('aria-label','Quantidade');const cat=select(categoriesFor(data),x.category);const line=el('div','chest-transfer-preview');line.append(picture(data,x.item,category(data,x.category)),el('strong','',x.item.name||'Objeto'));pane.append(line,field('Quantidade (disponível: '+max+')',n));if(isDeposit)pane.append(field('Separador no baú',cat));
   if(isDeposit)pane.append(el('small','','Só os artigos não equipados podem sair da mochila.'));else {const w=window.GrimorioCapacity?.weight(x.item);pane.append(el('small','',w===null?'Peso não definido. A regra de capacidade pode bloquear o levantamento.':'Peso por unidade: '+window.GrimorioCapacity.format(w)+' kg. A capacidade será verificada.'));}
   const msg=message(),b=button(isDeposit?'Confirmar depósito':'Confirmar levantamento',()=>perform(b,msg,()=>isDeposit?deposit(c.id,x.index,n.value,cat.value,x.item):withdraw(c.id,x.id,n.value),()=>{d.close();render();status(isDeposit?'✓ Objeto depositado':'✓ Objeto levantado');}));pane.append(b,msg);
  }pick.onchange=details;details();
 }choice.onchange=draw;draw();
}
function openDetail(id){const data=read();if(!access(data))return;const x=data.items.find(e=>e.id===id);if(!x)return;const it=x.item,cat=category(data,x.category),{d,body}=dialog(it.name||'Objeto',data.layout);
 const art=picture(data,it,cat,'chest-detail-img');body.append(art,el('p','chest-detail-meta',[cat.name,it.rarity||'Comum','×'+qty(it.qty)].join(' · ')));
 const w=window.GrimorioCapacity?.weight(it);body.append(el('p','',w===null?'Peso não definido':'Peso por unidade: '+window.GrimorioCapacity.format(w)+' kg'));if(it.notes)body.append(el('p','chest-notes',it.notes));
 const attrs=['FOR','DES','CON','INT','SAB','CAR'],mods=(Array.isArray(it.bonus)?it.bonus:[]).map((v,i)=>Number(v)?attrs[i]+' '+(Number(v)>0?'+':'')+v:'').filter(Boolean);if(Number(it.ac))mods.push('CA '+(Number(it.ac)>0?'+':'')+it.ac);if(mods.length)body.append(el('p','',mods.join(' · ')));
 body.append(button('Levantar',()=>{d.close();openTransfer('withdraw',id);}));const s=select(categoriesFor(data),x.category),msg=message(),b=button('Guardar separador',()=>perform(b,msg,()=>move(id,s.value),()=>{d.close();render();}));body.append(field('Mover para outro separador',s),b,msg);
}
function chooseCategory(){const data=read();if(!access(data))return;const {d,body}=dialog('Separadores do baú',data.layout),list=el('div','chest-category-options');
 for(const c of [{id:'all',name:'Todos'},...data.categories]){const b=button('',()=>{filter=c.id;d.close();render();});b.append(picture(data,null,c,'chest-icon',true),el('span','',c.name));list.append(b);}body.append(list,button('Gerir separadores',()=>{d.close();manageCategories();}));}
function manageCategories(){const old=read();if(!access(old))return;const data=clone(old),{d,body}=dialog('Gerir separadores',data.layout),list=el('div','chest-category-management'),editor=el('div','chest-category-editor'),msg=message();let current=null,reading=false;const saveBtn=button('Guardar separadores',()=>perform(saveBtn,msg,()=>saveCategories(data.categories,data.favorites),()=>{d.close();render();}));
 body.append(el('p','','Escolhe até três atalhos; todos os restantes ficam em Mais.'),list,editor,saveBtn,msg);
 function draw(){list.replaceChildren();editor.replaceChildren();for(const [i,c] of data.categories.entries()){
  const r=el('div','chest-cat-row'),fav=el('input');fav.type='checkbox';fav.checked=data.favorites.includes(c.id);fav.setAttribute('aria-label','Atalho '+c.name);fav.onchange=()=>{if(fav.checked&&data.favorites.length>=3){fav.checked=false;msg.textContent='Só podem existir três atalhos.';return;}data.favorites=fav.checked?[...data.favorites,c.id]:data.favorites.filter(x=>x!==c.id);};
  const act=el('div','chest-cat-actions'),up=button('↑',()=>{if(i>0){[data.categories[i-1],data.categories[i]]=[data.categories[i],data.categories[i-1]];draw();}}),down=button('↓',()=>{if(i<data.categories.length-1){[data.categories[i+1],data.categories[i]]=[data.categories[i],data.categories[i+1]];draw();}});up.disabled=i===0;down.disabled=i===data.categories.length-1;up.setAttribute('aria-label','Subir '+c.name);down.setAttribute('aria-label','Descer '+c.name);act.append(up,down,button('Editar',()=>{current=c.id;draw();editor.scrollIntoView({block:'nearest'});}));r.append(picture(data,null,c,'chest-icon',true),fav,el('strong','',c.name),act);list.append(r);
 }
 list.append(button('+ Novo separador',()=>{const id='custom-'+uid();data.categories.push({id,name:'Novo separador '+(data.categories.filter(c=>!defaultIds.has(c.id)).length+1),icon:'i11'});current=id;draw();editor.scrollIntoView({block:'nearest'});}));
 const c=data.categories.find(x=>x.id===current);if(!c)return;editor.append(el('h3','','Editar separador'));const nm=el('input');nm.value=c.name;nm.maxLength=40;nm.oninput=()=>{c.name=nm.value;};nm.setAttribute('aria-label','Nome do separador');const icons=select(defaults.map(x=>[x.icon,x.name]).filter((x,i,arr)=>arr.findIndex(y=>y[0]===x[0])===i),c.icon);icons.onchange=()=>{c.icon=icons.value;delete c.image;};const im=el('input');im.type='file';im.accept='image/*';im.onchange=async()=>{if(!im.files?.[0])return;reading=true;saveBtn.disabled=true;try{const img=await imageFile(im.files[0]);if(img)c.image=img;msg.textContent='Imagem preparada.';}catch(e){msg.textContent=e.message;}finally{reading=false;saveBtn.disabled=false;}};
 editor.append(field('Nome',nm),field('Ícone',icons),field('Imagem personalizada',im),button('Usar ícone original',()=>{if(!reading){delete c.image;c.icon=defaults.find(x=>x.id===c.id)?.icon||'i11';draw();}}));if(!defaultIds.has(c.id))editor.append(button('Remover separador',()=>{if(reading)return;if(confirm('Remover o separador? Os seus objetos passam para Outros.')){data.categories=data.categories.filter(x=>x.id!==c.id);data.favorites=data.favorites.filter(x=>x!==c.id);current=null;draw();}}));editor.append(button('Concluir edição',()=>{if(!reading){current=null;draw();}}));
 }draw();
}
function showHistory(){const data=read();if(!access(data))return;const {body}=dialog('Histórico do baú',data.layout),list=el('div','chest-history');if(!data.history.length){body.append(el('p','','Ainda não existem depósitos nem levantamentos.'));return;}
 let count=40;function draw(){list.replaceChildren();for(const e of data.history.slice(0,count)){const r=el('article','chest-history-row'),date=new Date(e.at);r.append(el('strong','',(e.action==='deposit'?'↓ Depósito · ':'↑ Levantamento · ')+(e.character||'Aventureiro')),el('p','',(e.item||'Objeto')+' ×'+qty(e.qty)),el('small','',Number.isNaN(date.getTime())?'Data não disponível':date.toLocaleString('pt-PT')));list.append(r);}if(count<data.history.length)list.append(button('Ver transações anteriores',()=>{count+=40;draw();}));}body.append(list);draw();}
function openAdmin(){const data=read(),{d,body}=dialog('Gestão da guilda',data.layout),msg=message();
 body.append(el('p','','Controlo local do DM. A localização é registada pelo mestre de jogo para a campanha neste dispositivo. Não constitui autenticação online.'),el('h3','','Acesso ao baú'));
 const s=select(Object.entries(contexts),data.context);s.setAttribute('aria-label','Localização do grupo');const saveBtn=button('Confirmar localização',()=>perform(saveBtn,msg,()=>changeContext(s.value),()=>{d.close();render();}));body.append(field('Situação atual',s),saveBtn,msg,el('p','','O baú abre na guilda ou durante um descanso longo numa taberna. Noutras situações, o conteúdo e os controlos ficam bloqueados.'),button('Informação e membros da guilda',()=>{d.close();guildView='details';render();}));
}
function styleSettings(){const panel=el('section','chest-settings');panel.id='guild-chest-settings';panel.append(el('h2','','Aspeto do Baú da Guilda'),el('p','','Escolha coletiva e independente do inventário pessoal.'));let data;try{data=read();}catch(e){panel.append(el('p','',e.message));return panel;}let chosen=data.layout;
 const opts=el('div','chest-style-options');for(const [id,title] of Object.entries(styles)){const row=el('label','chest-style-option'),inp=el('input'),im=el('img'),t=el('span');inp.type='radio';inp.name='guild-chest-style';inp.value=id;inp.checked=chosen===id;inp.onchange=()=>{if(inp.checked)chosen=id;};im.src='motor-052/css/chest-'+id+'-preview.webp';im.alt='Proposta aprovada '+title;im.loading='lazy';t.append(el('strong','',title),el('small','',id==='grid'?'Grelha de objetos.':id==='cards'?'Cartões de pergaminho.':'Lista arcana.'));row.append(inp,im,t);opts.append(row);}panel.append(opts);const msg=message(),b=button('Guardar aspeto do baú',()=>perform(b,msg,()=>changeStyle(chosen),()=>{status('✓ Aspeto do baú guardado');render();}));panel.append(b,msg);return panel;
}
function renderChest(){const data=read(),open=access(data);const root=el('div','grim-chest chest-layout-'+data.layout),hero=el('section','chest-hero'),heading=el('h2','','Baú da Guilda'),badge=el('div','chest-access '+(open?'chest-access-open':'chest-access-closed'));
 badge.append(el('span','chest-access-dot'),el('span','',(open?'Acesso disponível · ':'Acesso fechado · ')+contexts[data.context]));const banner=el('div','chest-banner');banner.setAttribute('role','img');banner.setAttribute('aria-label','Baú ilustrado da guilda');hero.append(heading,badge,banner);root.append(hero);
 if(!open){const lock=el('div','chest-locked');lock.append(el('span','chest-lock-mark','🔒'),el('strong','','Baú fechado'),el('p','','Disponível na guilda ou durante um descanso longo numa taberna.'));banner.append(lock);root.append(button('Gestão da guilda · DM',openAdmin));return root;}
 const actions=el('div','chest-transfer-actions'),dep=iconText(button('Depositar',()=>openTransfer('deposit')),'⇧'),wd=iconText(button('Levantar',()=>openTransfer('withdraw')),'⇩');actions.append(dep,wd);root.append(actions);
 if(filter!=='all'&&!data.categories.some(c=>c.id===filter))filter='all';const tabs=el('div','chest-tabs');const quick=data.favorites.slice(0,3).map(id=>category(data,id));
 function tab(c){const b=button('',()=>{filter=c.id;drawTabs();draw();},'chest-button chest-tab');b.append(picture(data,null,c,'chest-tab-icon',true),el('span','',c.name));b.setAttribute('aria-pressed',String(filter===c.id));return b;}
 function drawTabs(){tabs.replaceChildren();tabs.append(tab({id:'all',name:'Todos'}));for(const c of quick)tabs.append(tab(c));const more=button('',chooseCategory,'chest-button chest-tab');more.append(glyph(tabsMap.more,data.layout,'chest-tab-icon'),el('span','',filter!=='all'&&!quick.some(c=>c.id===filter)?category(data,filter).name:'Mais'));more.setAttribute('aria-pressed',String(filter!=='all'&&!quick.some(c=>c.id===filter)));tabs.append(more);}
 root.append(tabs);const search=el('input','chest-search');search.type='search';search.placeholder='Pesquisar…';search.value=query;search.setAttribute('aria-label','Pesquisar no baú');root.append(search);const items=el('div','chest-items');root.append(items);
 function draw(){items.replaceChildren();const visible=data.items.filter(x=>(filter==='all'||x.category===filter)&&norm([x.item.name,x.item.notes,x.item.type,category(data,x.category).name].join(' ')).includes(norm(query)));
  for(const x of visible){const c=category(data,x.category),it=x.item,b=button('',()=>openDetail(x.id),'chest-item');b.setAttribute('aria-label',(it.name||'Objeto')+' · '+qty(it.qty)+' unidades');const art=picture(data,it,c),nm=el('strong','chest-item-name',it.name||'Objeto'),count=el('span','chest-item-quantity','×'+qty(it.qty));b.append(art,nm,count);items.append(b);}
  if(!visible.length){const empty=el('p','chest-empty',data.items.length?'Nenhum objeto encontrado.':'O baú está vazio.');items.append(empty);}
 }search.oninput=()=>{query=search.value;draw();};drawTabs();draw();
 const footer=el('div','chest-footer');footer.append(iconText(button('Histórico',showHistory),'◷'),iconText(button('Gerir separadores',manageCategories),'▱'));root.append(footer);return root;
}
function removeStyle(){const html=document.documentElement;for(const id of Object.keys(styles))html.classList.remove('grim-chest-'+id);document.querySelector('header .chest-header-settings')?.remove();}
const previous=render;
render=function(){previous();removeStyle();if(page!=='Guilda'){if(lastPage==='Guilda')guildView='chest';lastPage=page;if(page==='Mais'){const p=styleSettings(),idx=app.querySelector('.inv-settings')||app.querySelector('.grim-settings-index');if(idx)idx.after(p);else app.prepend(p);const g=app.querySelector('.grim-settings-index .grim-session-grid');g?.append(button('Aspeto do baú',()=>p.scrollIntoView({block:'start'})));}return;}
 lastPage=page;if(guildView==='details'){app.prepend(button('‹ Baú da Guilda',()=>{guildView='chest';render();}));return;}
 try{const data=read(),root=renderChest(),header=document.querySelector('header');app.replaceChildren(root);document.documentElement.classList.add('grim-chest-'+data.layout);if(header){const b=button('',openAdmin,'chest-header-settings');b.setAttribute('aria-label','Gestão da guilda');b.title='Gestão da guilda';b.append(el('span','chest-gear-symbol','⚙'));header.append(b);}}
 catch(e){app.prepend(el('p','chest-message',e.message));}
};
window.GrimorioGuildChest=Object.freeze({read,access,available,auto,deposit,withdraw,changeContext,changeStyle,saveCategories,move,renderChest});render();
})();
