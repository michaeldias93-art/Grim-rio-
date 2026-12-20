/* Grimório 0.6.7.6 — approved illustrated inventory designs; existing storage, categories and capacity unchanged. */
(()=>{
'use strict';
const layouts={grid:'A — Clássico · Grelha',cards:'B — Aventureiro · Cartões',list:'C — Arcano · Lista'};
const definitions=[
 ['weapons','Armas','g8'],['instruments','Instrumentos','i11'],['armor','Armaduras','g6'],['clothes','Vestuário','i12'],['accessories','Acessórios','g11'],['potions','Poções','i2'],['food','Comida','i0'],['drinks','Bebidas','i1'],['bags','Bolsas','i13'],['scrolls','Pergaminhos','i3'],['materials','Materiais','i4'],['books','Livros','i6'],['treasure','Tesouros','i8'],['keys','Chaves','i5'],['tools','Ferramentas','i7'],['artifacts','Artefactos','i10'],['ingredients','Ingredientes','i9'],['objects','Objetos','i11'],['other','Outros','i11']];
const baseCategories=definitions.map(([id,name,icon])=>({id,name,icon,favorite:['weapons','armor','food','potions','objects'].includes(id),hidden:false}));
const iconChoices=[...baseCategories.map(c=>[c.icon,c.name]),['g0','Cabeça'],['g1','Ombros'],['g2','Luvas'],['g3','Cintura'],['g4','Pernas'],['g5','Pés'],['g7','Capa'],['g9','Escudo'],['g10','Amuleto'],['g13','Arco'],['g14','Cajado'],['g15','Adaga']];
const iconSet=new Set(iconChoices.map(x=>x[0]));
const norm=v=>String(v??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase();
const validImage=v=>typeof v==='string'&&/^data:image\/(?:png|jpe?g|webp);base64,[A-Za-z0-9+/=]+$/i.test(v);
const cleanName=(v,f)=>String(v??'').trim().slice(0,40)||f;
const catIds=new Set(baseCategories.map(x=>x.id));
function preferences(c){
 const v=c?.inventoryAppearance||{},out=[],seen=new Set();
 const custom=Array.isArray(v.categories)?v.categories:[];
 for(const x of custom){if(!x||typeof x.id!=='string'||seen.has(x.id)||(!catIds.has(x.id)&&!/^custom-[a-z0-9-]+$/i.test(x.id)))continue;
  const def=baseCategories.find(y=>y.id===x.id);const cat={id:x.id,name:cleanName(x.name,def?.name||'Categoria'),icon:iconSet.has(x.icon)?x.icon:(def?.icon||'i11'),favorite:!!x.favorite,hidden:!!x.hidden};
  if(validImage(x.image))cat.image=x.image;out.push(cat);seen.add(cat.id);
 }
 for(const def of baseCategories)if(!seen.has(def.id))out.push({...def});
 return {layout:Object.hasOwn(layouts,v.layout)?v.layout:'grid',categories:out};
}
function autoCategory(it){
 const t=norm(it?.type),n=norm(it?.name);
 const direct={'arma':'weapons','armadura':'armor','escudo':'armor','vestuario':'clothes','roupa':'clothes','acessorio':'accessories','bolsa':'bags','mochila':'bags','pocao':'potions','pergaminho':'scrolls','material':'materials','comida':'food','alimento':'food','bebida':'drinks','livro':'books','tesouro':'treasure','chave':'keys','ferramenta':'tools','artefacto':'artifacts','ingrediente':'ingredients','objeto':'objects','objecto':'objects'};
 if(t==='instrumento'||(['','objeto','objecto','outro','ferramenta'].includes(t)&&/\b(alaude|guitarra|harpa|flauta|violino|pandeireta|lira|tambor|ocarina)\b/.test(n)))return 'instruments';
 if(direct[t])return direct[t];
 if(/\b(pocao|elixir)\b/.test(n))return 'potions';
 if(/\b(pao|maca|macas|carne|racao|racoes|biscoito|comida|alimento|queijo|fruta|peixe)\b/.test(n))return 'food';
 if(/\b(agua|vinho|cerveja|bebida|cantil|sumo)\b/.test(n))return 'drinks';
 if(/\b(cuecas|camisa|calcas|roupa|vestido|tunica|botas|sapatos|capa|manto|cinto)\b/.test(n))return 'clothes';
 if(/\b(chave|chaves)\b/.test(n))return 'keys';if(/\b(livro|grimorio|tomo)\b/.test(n))return 'books';
 if(/\b(erva|ervas|ingrediente|lavanda|flor|fungo)\b/.test(n))return 'ingredients';
 if(/\b(mochila|bolsa|alforge|bornal)\b/.test(n))return 'bags';
 if(/\b(martelo|ferramenta|picareta|serrote|corda)\b/.test(n))return 'tools';
 if(/\b(gema|gema[s]?|ouro|moedas|tesouro)\b/.test(n))return 'treasure';
 if(/\b(minerio|ferro|madeira|mineral)\b/.test(n))return 'materials';
 if(/\b(artefacto|artefato|reliquia)\b/.test(n))return 'artifacts';
 const kind=window.GrimorioEquipment?.kind(it);
 if(['weapon','both','right'].includes(kind))return 'weapons';if(['left','body','head','shoulders','gloves','legs'].includes(kind))return 'armor';
 if(['ring','ring1','ring2','neck'].includes(kind))return 'accessories';if(kind==='bag')return 'bags';
 return t==='outro'?'other':'objects';
}
function category(c,it,p=preferences(c)){return p.categories.find(x=>x.id===it?.inventoryCategory)||p.categories.find(x=>x.id===autoCategory(it))||p.categories.find(x=>x.id==='other');}
function categoryOptions(c,it){return '<option value="">Automática (tipo e nome)</option>'+preferences(c).categories.map(x=>'<option value="'+esc(x.id)+'" '+(it?.inventoryCategory===x.id?'selected':'')+'>'+esc(x.name)+(x.hidden?' (oculta)':'')+'</option>').join('');}
function itemIcon(it,cat){
 const kind=window.GrimorioEquipment?.kind(it),name=norm(it?.name);
 const g={head:'g0',shoulders:'g1',gloves:'g2',waist:'g3',legs:'g4',feet:'g5',body:'g6',back:'g7',left:'g9',neck:'g10',ring:'g11',ring1:'g11',ring2:'g11',bag:'g12',right:'g8'};
 if(autoCategory(it)==='weapons'){if(/\b(arco|besta)\b/.test(name))return 'g13';if(/\b(cajado|varinha)\b/.test(name))return 'g14';if(/\b(adaga|faca)\b/.test(name))return 'g15';return 'g8';}
 if(cat.id==='armor'||cat.id==='accessories')return g[kind]||cat.icon;
 if(cat.id==='clothes'&&/\b(botas|sapatos)\b/.test(name))return 'g5';
 return cat.icon;
}
const colors={'comum':'#96958c','incomum':'#7fc885','raro':'#70b5ec','muito raro':'#bf8ce8','epico':'#bf8ce8','lendario':'#e5bc59','artefacto':'#ef9b6b'};
const rarity=it=>colors[norm(it?.rarity)]||colors.comum;
const elt=(tag,cls='',str='')=>{const e=document.createElement(tag);if(cls)e.className=cls;if(str)e.textContent=str;return e;};
const btn=(str,fn,cls='secondary')=>{const b=elt('button',cls,str);b.type='button';b.onclick=fn;return b;};
const cap=()=>window.GrimorioCapacity;
const fmt=v=>cap().format(v);
const quantity=it=>Math.max(0,Math.floor(Number(it?.qty)||0));
// The twelve illustrations in the approved design. Use custom item/category artwork first.
const approvedArt={g8:0,g6:1,g9:2,g5:3,i2:4,i13:5,g12:5,i3:6,g11:7,i4:8,i10:8,i0:9,i5:10,i8:11};
function picture(code,src,cls='inv-pic',layout=null,builtIn=null){
 const e=elt('span',cls);e.setAttribute('aria-hidden','true');
 if(validImage(src)||builtIn){const im=elt('img');im.src=validImage(src)?src:builtIn;im.alt='';im.loading='lazy';if(builtIn&&!validImage(src))e.classList.add('inv-item-art');e.append(im);}
 else if(layout&&Object.hasOwn(approvedArt,code)){let idx=approvedArt[code];e.classList.add('inv-approved-art','inv-approved-'+layout);e.style.backgroundPosition=(idx%4*100/3)+'% '+(Math.floor(idx/4)*50)+'%';}
 else {code=iconSet.has(code)?code:'i11';let idx=Number(code.slice(1));e.classList.add(code.startsWith('g')?'inv-gear-icon':'inv-category-icon');e.style.backgroundPosition=(idx%4*100/3)+'% '+(Math.floor(idx/4)*100/3)+'%';}
 return e;
}
function itemPicture(it,cat,cls,layout){
 const art=window.GrimorioAvatar2D?.itemArt(it);
 const weapon=autoCategory(it)==='weapons';
 // A category banner is not an individual weapon. For unillustrated weapons use a single type icon.
 const custom=validImage(it.image)?it.image:!art&&!weapon?cat.image:null;
 const code=itemIcon(it,cat),e=picture(code,custom,cls,weapon?null:layout,art);
 if(e.firstChild&&e.firstChild.tagName?.toLowerCase()==='img')e.firstChild.onerror=()=>{const f=picture(code,null,cls,null);e.replaceChildren();e.className=f.className;e.style.backgroundPosition=f.style.backgroundPosition;};
 return e;
}
function pct(x){return x.max===null?null:x.max===0?(x.value>0?Infinity:0):x.value/x.max*100;}
function loadState(m){
 const relevant=m.constraints.filter(x=>x.max!==null);if(!relevant.length)return {label:'Livre',level:'free',percentage:null};
 const highest=relevant.reduce((a,x)=>Math.max(a,pct(x)),0);
 const value=Number.isFinite(highest)?Math.round(highest):100;
 return {percentage:value,level:highest>100?'over':highest>=100?'full':highest>=85?'near':highest>=70?'warn':'ok',
 label:highest>100?(m.rules.mode==='free'?'Limite indicativo':'Sobrecarga'):highest>=100?'Cheia':highest>=85?'Quase cheia':highest>=70?'A encher':'Disponível'};
}
function meter(x,circular=false){const amount=(x.unknown?'≥ ':'')+fmt(x.value)+(x.max!==null?' / '+fmt(x.max):'')+(x.unit?' '+x.unit:'');
 const raw=pct(x),p=raw===null?0:Math.min(100,raw),level=raw===null?'free':raw>=100?'over':raw>=85?'near':raw>=70?'warn':'ok';
 const row=elt('div','inv-meter inv-'+level+(circular&&x.max!==null?' inv-meter-ring':''));
 const label=elt('span','inv-meter-label',x.label),bar=elt('div','inv-meter-bar');const track=elt('span','inv-meter-fill');track.style.width=p+'%';bar.append(track);
 bar.style.setProperty('--fill',p+'%');bar.setAttribute('role','progressbar');bar.setAttribute('aria-label',x.label);bar.setAttribute('aria-valuemin','0');bar.setAttribute('aria-valuemax','100');bar.setAttribute('aria-valuenow',String(Math.round(p)));
 const val=elt('strong','inv-meter-value',amount);
 if(circular&&x.max!==null){const ring=elt('div','inv-ring');ring.style.setProperty('--fill',p+'%');ring.setAttribute('role','progressbar');ring.setAttribute('aria-label',x.label);ring.setAttribute('aria-valuemin','0');ring.setAttribute('aria-valuemax','100');ring.setAttribute('aria-valuenow',String(Math.round(p)));const center=elt('span','inv-ring-center');center.append(label,elt('strong','',Number.isFinite(raw)?Math.round(raw)+'%':'100%+'));ring.append(center);row.append(ring,val);}
 else {row.append(label,val);if(x.max!==null)row.append(bar);}
 return row;
}
function summary(c,p){
 const m=cap().measure(c),s=loadState(m),hero=elt('section','inv-hero');const intro=elt('div','inv-intro');
 const portrait=picture('i13',c.portrait,'inv-portrait');intro.append(portrait);
 const name=elt('div','inv-character');name.append(elt('h2','',c.name||'Personagem'),elt('p','inv-subtitle','Nível '+c.level+' · '+({free:'Livre',dnd:'D&D',homebrew:'Homebrew'}[m.rules.mode])));
 if(m.rules.mode==='dnd')name.append(elt('small','','FOR '+m.strength));intro.append(name,elt('span','inv-status inv-status-'+s.level,s.label));hero.append(intro);
 const meters=elt('div','inv-meters');for(const x of m.constraints){if(x.key==='units'&&x.max===null)continue;const copy={...x,label:({weight:'Peso',units:'Unidades',bagWeight:'Peso na bolsa',bagUnits:'Bolsa'})[x.key]};meters.append(meter(copy,p.layout==='list'));}
 hero.append(meters);
 const info=elt('div','inv-load-info');info.append(elt('small','',m.bag?'Bolsa: '+m.bag.name:'Sem bolsa equipada'),elt('small','',' '+m.units+' unidade'+(m.units===1?'':'s')+' no inventário'));
 if(m.unknown)info.append(elt('small','inv-warning',m.unknown+' sem peso definido · total mínimo.'));
 if(m.exceeded.length)info.append(elt('small','inv-warning',m.rules.mode==='free'?'Limite indicativo ultrapassado.':'Limite ultrapassado. Artigos anteriores preservados.'));
 if(m.encumbrance)info.append(elt('small','inv-warning',m.encumbrance+' Aplicação manual pelo DM.'));
 hero.append(info);
 return hero;
}
const runtime=new Map();
function state(c){if(!runtime.has(c.id))runtime.set(c.id,{filter:'all',search:'',sort:'original',equipped:false});return runtime.get(c.id);}
function filterRows(c,s,p=preferences(c)){
 let rows=c.items.map((it,i)=>({it,i,cat:category(c,it,p)})).filter(({it,cat})=>(s.filter==='all'||cat.id===s.filter)&&(!s.equipped||it.equipped&&quantity(it)>0)&&norm([it.name,it.notes,it.type,it.rarity,cat.name].join(' ')).includes(norm(s.search)));
 if(s.sort==='name')rows.sort((a,b)=>String(a.it.name).localeCompare(String(b.it.name),'pt'));
 if(s.sort==='weight')rows.sort((a,b)=>(cap().weight(b.it)??-1)-(cap().weight(a.it)??-1));
 if(s.sort==='quantity')rows.sort((a,b)=>quantity(b.it)-quantity(a.it));
 if(s.sort==='rarity'){const rank=x=>['comum','incomum','raro','muito raro','epico','lendario','artefacto'].indexOf(norm(x));rows.sort((a,b)=>rank(b.it.rarity)-rank(a.it.rarity));}
 return rows;
}
function savePref(c,next){const had=Object.hasOwn(c,'inventoryAppearance'),before=c.inventoryAppearance;c.inventoryAppearance=next;return save().then(ok=>{if(!ok){if(had)c.inventoryAppearance=before;else delete c.inventoryAppearance;}return ok;});}
function openCategories(c,onChoose){
 const p=preferences(c),d=elt('dialog','inv-dialog inv-categories-dialog');d.setAttribute('aria-label','Categorias do inventário');let selected=null,working=false;
 const top=elt('div','inv-dialog-top');top.append(elt('h2','','Categorias'),btn('Fechar ×',()=>{if(!working)d.close();}));d.append(top);
 const items=elt('div','inv-category-grid'),editor=elt('div','inv-cat-editor');d.append(items,editor);
 const note=elt('p','inv-dialog-note','As categorias organizam a mochila sem mudar o tipo ou as propriedades dos artigos.');
 d.append(note);const manage=btn('Gerir separadores',()=>{selected='manage';draw();});d.append(manage);
 const footer=elt('div','inv-dialog-footer'),saveBtn=btn('Guardar alterações',async()=>{if(working)return;working=true;saveBtn.disabled=true;try{if(await savePref(c,p)){d.close();render();}}finally{working=false;saveBtn.disabled=false;}},'');footer.append(saveBtn);d.append(footer);
 function changeOrder(i,dir){let j=i+dir;if(j<0||j>=p.categories.length)return;[p.categories[i],p.categories[j]]=[p.categories[j],p.categories[i]];draw();}
 function selectBox(options,value){const s=elt('select');for(const [v,label] of options){const o=elt('option','',label);o.value=v;s.append(o);}s.value=value;return s;}
 function draw(){
  items.replaceChildren();editor.replaceChildren();editor.hidden=!selected;footer.hidden=!selected;manage.hidden=!!selected;
  if(!selected){
   const all=btn('Todos',()=>{onChoose?.('all');d.close();},'inv-category-option secondary');all.prepend(picture('i11'));items.append(all);
   for(const cat of p.categories.filter(x=>!x.hidden)){const b=btn(cat.name,()=>{onChoose?.(cat.id);d.close();},'inv-category-option secondary');b.prepend(picture(cat.icon,cat.image));items.append(b);}
   if(!onChoose){selected='manage';draw();}return;
  }
  items.classList.add('inv-management-list');
  for(const [i,cat] of p.categories.entries()){
   const row=elt('div','inv-category-row');row.append(picture(cat.icon,cat.image));
   const label=elt('div','inv-cat-label');label.append(elt('strong','',cat.name));
   const toggles=elt('div','inv-cat-toggles');for(const [k,l] of [['favorite','Favorito'],['hidden','Oculto']]){const wrap=elt('label','inv-check'),chk=elt('input');chk.type='checkbox';chk.checked=cat[k];chk.onchange=()=>{cat[k]=chk.checked;};wrap.append(chk,document.createTextNode(l));toggles.append(wrap);}label.append(toggles);row.append(label);
   const actions=elt('div','inv-cat-actions');const up=btn('↑',()=>changeOrder(i,-1));up.setAttribute('aria-label','Subir '+cat.name);up.disabled=i===0;const down=btn('↓',()=>changeOrder(i,1));down.setAttribute('aria-label','Descer '+cat.name);down.disabled=i===p.categories.length-1;actions.append(up,down,btn('Editar',()=>{selected=cat.id;draw();}));row.append(actions);items.append(row);
  }
  const add=btn('+ Novo separador',()=>{const id='custom-'+uid();p.categories.push({id,name:'Nova categoria',icon:'i11',favorite:true,hidden:false});selected=id;draw();});items.append(add);
  const cat=p.categories.find(x=>x.id===selected);if(!cat){editor.hidden=true;return;}
  editor.append(elt('h3','','Editar separador'));const nm=elt('input');nm.type='text';nm.maxLength=40;nm.value=cat.name;nm.setAttribute('aria-label','Nome da categoria');
  const icons=selectBox([...new Map(iconChoices).entries()],cat.icon);icons.setAttribute('aria-label','Ícone da categoria');
  nm.oninput=()=>{cat.name=cleanName(nm.value,'Categoria');};icons.onchange=()=>{cat.icon=icons.value;delete cat.image;};
  const im=elt('input');im.type='file';im.accept='image/*';im.setAttribute('aria-label','Importar ícone personalizado');im.onchange=async()=>{working=true;saveBtn.disabled=true;try{const data=await imageFile(im.files[0]);if(data)cat.image=data;}catch(e){alert(e.message);}finally{working=false;saveBtn.disabled=false;}};
  editor.append(elt('label','','Nome'),nm,elt('label','','Ícone'),icons,elt('label','','Imagem personalizada'),im,btn('Usar ícone original',()=>{delete cat.image;draw();}));
  if(!catIds.has(cat.id))editor.append(btn('Remover separador',()=>{if(confirm('Remover este separador? Os artigos serão mantidos e classificados automaticamente.')){p.categories=p.categories.filter(x=>x.id!==cat.id);selected='manage';draw();}}));
  editor.append(btn('Concluir edição',()=>{selected='manage';draw();}));
  editor.scrollIntoView?.({block:'nearest'});
 }
 d.addEventListener('cancel',e=>{if(working)e.preventDefault();});d.addEventListener('close',()=>d.remove(),{once:true});document.body.append(d);draw();d.showModal();
}
function itemDetail(c,i){
 const it=c.items[i];if(!it)return;const cat=category(c,it),d=elt('dialog','inv-dialog inv-detail');d.setAttribute('aria-label',it.name||'Artigo');
 d.classList.add('inv-detail-'+preferences(c).layout);d.style.setProperty('--rarity',rarity(it));
 const top=elt('div','inv-dialog-top');top.append(elt('h2','',it.name||'Artigo'),btn('Fechar ×',()=>d.close()));d.append(top);
 const image=itemPicture(it,cat,'inv-detail-img',preferences(c).layout);image.style.setProperty('--rarity',rarity(it));d.append(image);
 const details=elt('div','inv-detail-meta');details.append(elt('span','inv-rarity',it.rarity||'Comum'),elt('span','',cat.name),elt('span','','Qtd. '+quantity(it)),elt('span','',cap().weight(it)===null?'Peso não definido':fmt(cap().weight(it))+' kg/un. · '+fmt(cap().weight(it)*quantity(it))+' kg total'));
 if(it.equipped&&quantity(it))details.append(elt('span','inv-equipped','Equipado'));d.append(details);
 if(it.notes)d.append(elt('p','inv-description',it.notes));
 const mods=(it.bonus||[]).map((v,i)=>Number(v)?['FOR','DES','CON','INT','SAB','CAR'][i]+' '+(Number(v)>0?'+':'')+v:'').filter(Boolean);if(Number(it.ac))mods.push('CA '+(Number(it.ac)>0?'+':'')+it.ac);if(mods.length)d.append(elt('p','inv-description',mods.join(' · ')));
 const actions=elt('div','inv-detail-actions');const equip=btn(it.equipped?'Desequipar':'Equipar',async()=>{equip.disabled=true;try{const r=await window.GrimorioEquipment.toggle(c,i);if(r.ok){d.close();render();}else message.textContent=r.message;}finally{equip.disabled=false;}},'');equip.disabled=quantity(it)===0&&!it.equipped;actions.append(equip);
 if(it.type==='Poção'&&quantity(it)>0)actions.append(btn('Beber poção',async()=>{d.close();await window.GrimorioPotionUse?.(c,i);},''));
 actions.append(btn('Editar artigo',()=>{d.close();itemEditor(c,i);}));
 const select=elt('select');select.innerHTML=categoryOptions(c,it);select.setAttribute('aria-label','Separador do artigo');const move=btn('Guardar separador',async()=>{move.disabled=true;const old=it.inventoryCategory,had=Object.hasOwn(it,'inventoryCategory');if(select.value)it.inventoryCategory=select.value;else delete it.inventoryCategory;if(await save()){d.close();render();}else{if(had)it.inventoryCategory=old;else delete it.inventoryCategory;move.disabled=false;message.textContent='Não foi possível guardar.';}});
 const message=elt('p','inv-warning');message.setAttribute('role','status');
 d.append(actions,elt('label','','Organizar no separador'),select,move,message);
 d.addEventListener('close',()=>d.remove(),{once:true});document.body.append(d);d.showModal();
}
function renderInventory(c){
 const p=preferences(c),s=state(c);if(!p.categories.some(x=>x.id===s.filter&&!x.hidden)&&s.filter!=='all')s.filter='all';
 const root=elt('div','grim-inventory-v2 inv-layout-'+p.layout);
 const header=elt('div','inv-page-title');header.append(elt('h2','','Inventário'));
 if(p.layout==='cards')header.classList.add('inv-adventure-banner');root.append(header,summary(c,p));
 const toolbar=elt('div','inv-toolbar');const add=btn('+ Objeto',()=>itemEditor(c,-1),'');add.id='addItem';toolbar.append(add,btn('Capacidade',()=>cap().open(c)));toolbar.lastChild.setAttribute('aria-label','Configurar capacidade');const equipDestination=elt('div','inv-equip-placement');toolbar.append(equipDestination);root.append(toolbar);
 const filters=elt('div','inv-filters'),nav=elt('div','inv-favorites');nav.setAttribute('aria-label','Separadores favoritos');
 const more=btn('Categorias ▾',()=>openCategories(c,id=>{s.filter=id;render();}),'inv-more-cat secondary');filters.append(nav,more);
 const searchRow=elt('div','inv-search-row'),search=elt('input','inv-search');search.type='search';search.placeholder='Pesquisar…';search.value=s.search;search.setAttribute('aria-label','Pesquisar no inventário');const sort=elt('select','inv-sort');sort.setAttribute('aria-label','Ordenar');for(const [v,l] of [['original','Ordenar'],['name','Nome'],['weight','Peso'],['quantity','Quantidade'],['rarity','Raridade']]){const o=elt('option','',l);o.value=v;sort.append(o);}sort.value=s.sort;searchRow.append(search,sort);
 if(p.layout==='list')root.append(searchRow,filters);else root.append(filters,searchRow);
 const equipped=btn(s.equipped?'Só equipados ✓':'Só equipados',()=>{s.equipped=!s.equipped;equipped.textContent=s.equipped?'Só equipados ✓':'Só equipados';equipped.setAttribute('aria-pressed',String(s.equipped));draw();},'secondary inv-filter-equipped');equipped.setAttribute('aria-pressed',String(s.equipped));
 const info=elt('div','inv-results-info'),count=elt('span');info.append(count,equipped);root.append(info);
 const list=elt('div','inv-items');root.append(list);
 const preview=elt('section','inv-selected-preview');preview.hidden=true;root.append(preview);
 const editor=elt('div');editor.id='itemEditor';root.append(editor);
 function drawNav(){nav.replaceChildren();const mk=(id,name,cat)=>{const b=btn('' ,()=>{s.filter=id;drawNav();draw();},'secondary inv-tab');b.append(cat?picture(cat.icon,cat.image,'inv-tab-icon',p.layout):elt('span','inv-all-symbol','▦'),elt('span','',name));b.setAttribute('aria-pressed',String(s.filter===id));return b;};nav.append(mk('all','Todos'));for(const x of p.categories.filter(x=>!x.hidden&&x.favorite))nav.append(mk(x.id,x.name,x));if(s.filter!=='all'&&!p.categories.some(x=>x.favorite&&!x.hidden&&x.id===s.filter)){const c=p.categories.find(x=>x.id===s.filter);if(c)nav.append(mk(c.id,c.name,c));}}
 function selection(rows){
   if(p.layout!=='grid'||!rows.length){preview.hidden=true;return;}
   let current=rows.find(x=>x.i===s.selected);if(!current){current=rows[0];s.selected=current.i;}
   const {it,i,cat}=current;preview.hidden=false;preview.replaceChildren();preview.style.setProperty('--rarity',rarity(it));
   const art=itemPicture(it,cat,'inv-preview-art',p.layout);const content=elt('div','inv-preview-content');
   const title=elt('h3','',it.name||'Artigo');const meta=elt('div','inv-preview-meta');meta.append(elt('span','inv-item-rarity',it.rarity||'Comum'),elt('span','',cap().weight(it)===null?'Peso —':fmt(cap().weight(it))+' kg/un.'),elt('span','','×'+quantity(it)));
   content.append(title,meta);if(it.notes)content.append(elt('p','inv-preview-description',it.notes));if(it.equipped&&quantity(it))content.append(elt('small','inv-preview-equipped','✓ Equipado'));content.append(btn('Ver / gerir artigo',()=>itemDetail(c,i),'secondary inv-preview-action'));preview.append(art,content);
   for(const tile of list.children)if(tile.classList.contains('inv-item'))tile.setAttribute('aria-pressed',String(Number(tile.dataset.invIndex)===i));
 }
 function draw(){list.replaceChildren();const rows=filterRows(c,s,p);count.textContent=rows.length+' '+(rows.length===1?'tipo de artigo':'tipos de artigo');if(!rows.length){list.append(elt('p','inv-empty',c.items.length?'Nenhum artigo nesta pesquisa.':'O teu inventário está vazio.'));selection(rows);return;}
  for(const {it,i,cat} of rows){const tile=btn('',()=>{if(p.layout==='grid'){s.selected=i;selection(rows);preview.scrollIntoView({block:'nearest'});}else itemDetail(c,i);},'inv-item');tile.dataset.invIndex=String(i);tile.setAttribute('aria-label',(it.name||'Artigo')+' · '+quantity(it)+' unidades'+(it.equipped&&quantity(it)?' · equipado':''));tile.style.setProperty('--rarity',rarity(it));
   const art=elt('div','inv-item-visual');art.append(itemPicture(it,cat,'inv-pic',p.layout));
   const worn=it.equipped&&quantity(it)?elt('span','inv-item-worn','✓'):null,qty=elt('span','inv-item-qty','×'+quantity(it));if(worn)worn.title='Equipado';
   const meta=elt('div','inv-item-meta');meta.append(elt('strong','inv-item-name',it.name||'Sem nome'),elt('small','inv-item-rarity',it.rarity||'Comum'),elt('small','inv-item-weight',cap().weight(it)===null?'Peso —':fmt(cap().weight(it))+' kg'));
   if(p.layout==='grid'){art.append(qty);if(worn)art.append(worn);tile.append(art,meta);}
   else if(p.layout==='cards'){tile.append(art,meta);if(worn)tile.append(worn);tile.append(qty);}
   else {tile.append(art,meta);const marks=elt('div','inv-list-marks');marks.append(worn||elt('span','inv-mark-space'),qty);tile.append(marks);}
   list.append(tile);
  }selection(rows);
 }
 search.oninput=()=>{s.search=search.value;draw();};sort.onchange=()=>{s.sort=sort.value;draw();};drawNav();draw();app.replaceChildren(root);
}
function settingsPanel(c){
 const panel=elt('section','inv-settings');panel.append(elt('h2','','Aspeto do inventário'));if(!c){panel.append(elt('p','','Seleciona uma personagem para personalizar o inventário.'));return panel;}
 const p=preferences(c),form=elt('div','inv-layout-choices');let selected=p.layout;
 for(const [id,label] of Object.entries(layouts)){const row=elt('label','inv-layout-option');const radio=elt('input');radio.type='radio';radio.name='inv-layout-'+c.id;radio.value=id;radio.checked=id===selected;radio.onchange=()=>{if(radio.checked)selected=id;};
 const miniature=elt('img','inv-approved-preview');miniature.src='motor-052/css/inv-'+id+'-preview.webp';miniature.alt='Exemplo visual '+label;miniature.loading='lazy';
 const text=elt('div','inv-layout-label');text.append(elt('strong','',label),elt('small','',({grid:'Imagens grandes numa grelha visual.',cards:'Cartões ilustrados com nome e peso.',list:'Lista compacta e indicadores circulares.'})[id]));row.append(radio,miniature,text);form.append(row);}
 panel.append(elt('p','',c.name+' · escolhe um dos três estilos ilustrados. O tema das restantes páginas mantém-se.'),form);
 const saveButton=btn('Guardar aspeto',async()=>{saveButton.disabled=true;try{if(await savePref(c,{...p,layout:selected})){render();status('✓ Aspeto do inventário guardado');}}finally{saveButton.disabled=false;}},'');
 panel.append(saveButton,btn('Gerir separadores',()=>openCategories(c,null)));return panel;
}
function navIndicator(c){
 const list=[...document.querySelectorAll('nav button,main button')].filter(b=>{const t=b.textContent.trim().replace(/(?:!|[0-9]+%)$/,'').trim();return b.dataset.page==='Inventário'||t==='Inventário'||t==='Mochila';});
 for(const b of list){b.querySelector('.inv-nav-meter')?.remove();if(!c)continue;const s=loadState(cap().measure(c));if(s.percentage===null)continue;const v=elt('span','inv-nav-meter inv-status-'+s.level,(s.percentage>100?'!':s.percentage+'%'));v.title='Capacidade: '+s.label;b.append(v);}
}
window.GrimorioInventory=Object.freeze({layouts,preferences,category,categoryOptions,autoCategory,loadState,filterRows,openCategories,renderInventory});
inventory=renderInventory;
const previous=render;
render=function(){previous();const c=character();const html=document.documentElement;for(const id of Object.keys(layouts))html.classList.remove('grim-inv-'+id);if(page==='Inventário'&&c){const root=app.querySelector('.grim-inventory-v2');if(root){html.classList.add('grim-inv-'+preferences(c).layout);const target=root.querySelector('.inv-equip-placement'),b=app.querySelector('.grim-gear-entry');if(target&&b)target.append(b);const tabs=app.querySelector('.grim-sheet-tabs');if(tabs){const more=elt('details','inv-character-areas');more.append(elt('summary','','Ficha e outras áreas'),tabs);root.insertBefore(more,root.querySelector('#itemEditor'));}}}
 if(page==='Mais'){const p=settingsPanel(c),index=app.querySelector('.grim-settings-index');if(index){index.after(p);const grid=index.querySelector('.grim-session-grid');grid?.append(btn('Aspeto do inventário',()=>p.scrollIntoView({block:'start'})));}else app.prepend(p);}
 navIndicator(c);
};render();
})();
