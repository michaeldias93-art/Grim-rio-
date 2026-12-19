/* 0.6.6.10 — Salão dos Aventureiros. Uses existing records; no schema migration. */
(()=>{
'use strict';
const modes=['Galeria','Cinematográfico','Grupo'], asset='motor-052/css/';
let mode='Galeria', search='', type='', featured=null, opening=false;
try{const saved=localStorage.getItem('grimorio.salon.mode');if(modes.includes(saved))mode=saved;}catch(_){}
const el=(tag,cls='',text='')=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n;};
const button=(text,handler,cls='salon-btn')=>{const b=el('button',cls,text);b.type='button';b.onclick=handler;return b;};
const normal=v=>String(v??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const valid=(v,png=false)=>typeof v==='string'&&(png?/^data:image\/png;base64,[A-Za-z0-9+/=]+$/:/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/).test(v);
const percent=(v,f=50)=>Number.isFinite(Number(v))?Math.max(0,Math.min(100,Number(v))):f;
const zoom=v=>Number.isFinite(Number(v))?Math.max(100,Math.min(200,Number(v)))/100:1;
const fmt=v=>(Number(v)||0).toLocaleString('pt-PT');
const info=c=>{let d={};try{d=calc(c);}catch(_){}return d;};
const titles=c=>{const d=info(c);return [d.r?.name,d.cl?.name,c.sub].filter(Boolean).join(' · ')||c.type||'Personagem';};
const frames={Original:['#d5b36c','solid'],Medieval:['#d5b36c','double'],Élfica:['#a6d9ad','double'],Dracónica:['#f0a36d','ridge'],Arcana:['#c9b0ff','double'],Sombria:['#c6ccd8','ridge'],Celestial:['#f4d58b','double'],Nenhuma:['#000','none']};
function portrait(c,full=false){
 const v=c.visualPortrait||{}, body=full&&valid(v.body), src=body?v.body:valid(c.portrait)?c.portrait:valid(v.body)?v.body:'', kind=body||(!valid(c.portrait)&&src)?'body':'portrait';
 const frame=el('div','salon-photo'+(full?' salon-photo-full':'')+(kind==='body'?' salon-body':''));
 if(src){const im=el('img','salon-img');im.src=src;im.alt=(kind==='body'?'Imagem de corpo inteiro de ':'Retrato de ')+(c.name||'personagem');im.loading=full?'eager':'lazy';im.decoding='async';im.style.objectPosition=percent(v[kind+'X'])+'% '+percent(v[kind+'Y'])+'%';im.style.transformOrigin=im.style.objectPosition;im.style.transform='scale('+zoom(v[kind+'Zoom'])+')';frame.append(im);}
 else {const empty=el('div','salon-no-photo');const icon=el('img');icon.src=asset+'grim-party.webp';icon.alt='';empty.append(icon,el('small','','Sem retrato'));frame.append(empty);}
 const [col,line]=frames[v.style]||frames.Original;
 const tint=/^#[0-9a-f]{6}$/i.test(v.color||'')?v.color:col;
 if(src){frame.style.borderStyle=line;frame.style.borderColor=tint;frame.style.borderWidth=line==='none'?'0':Math.max(1,Math.min(8,Number(v.width)||2))+'px';if(Number(v.glow)>0)frame.style.boxShadow='0 0 '+Math.min(20,Number(v.glow))+'px '+tint;}
 if(src&&valid(v.overlay,true)){const over=el('img','salon-overlay');over.src=v.overlay;over.alt='';frame.append(over);}
 return frame;
}
function meter(name,amount,value,max,cls){
 const wrap=el('div','salon-meter '+cls), label=el('div','salon-meter-label'), bar=el('div','salon-meter-track'), fill=el('span');
 label.append(el('span','',name),el('span','',amount));bar.setAttribute('role','progressbar');bar.setAttribute('aria-label',name);bar.setAttribute('aria-valuemin','0');bar.setAttribute('aria-valuemax','100');bar.setAttribute('aria-valuenow',String(Math.round(percent(max>0?value/max*100:0,0))));fill.style.width=percent(max>0?value/max*100:0,0)+'%';bar.append(fill);wrap.append(label,bar);return wrap;
}
function stats(c){
 const d=info(c), health=Number(d.hp), out=el('div','salon-stats');
 if(Number.isFinite(health)&&health>0){const hp=Math.max(0,Math.min(health,Number(c.hp??health)||0));out.append(meter('Vida',fmt(hp)+' / '+fmt(health),hp,health,'salon-life'));}
 const xp=Math.max(0,Number(c.xp)||0), lvl=Math.max(1,Math.min(20,Number(c.level)||1)), start=xpTable[lvl-1]||0, next=xpTable[lvl];
 out.append(meter('XP',fmt(xp)+(next?' / '+fmt(next):' · Nível máx.'),next?xp-start:1,next?next-start:1,'salon-xp'));return out;
}
function identity(c){const out=el('div','salon-identity');out.append(el('h3','',c.name||'Sem nome'),el('p','',titles(c)),el('span','salon-type',(c.type||'Personagem')+' · Nível '+(c.level||1)));return out;}
function route(p){go(p);window.scrollTo(0,0);}
async function open(c,b){
 if(opening)return;opening=true;b.disabled=true;
 const previous=db.selected;
 try{if(previous!==c.id){db.selected=c.id;if(!await save()){db.selected=previous;return;}}if(page==='Salão')route('Ficha');}
 catch(e){db.selected=previous;status('Não foi possível abrir a ficha: '+e.message);}
 finally{opening=false;b.disabled=false;}
}
function openButton(c){const b=button('Abrir ficha ›',()=>open(c,b),'salon-btn salon-open');b.setAttribute('aria-label','Abrir ficha de '+(c.name||'personagem'));return b;}
function card(c,group=false){
 const item=el('article','salon-card'+(group?' salon-group-card':''));
 const image=portrait(c,group);const body=el('div','salon-card-body');body.append(identity(c),stats(c),openButton(c));item.append(image,body);return item;
}
function hall(){
 const root=el('div','grim-adventurer-salon');
 const hero=el('div','salon-hero'), title=el('div','salon-hero-text');
 title.append(el('h2','','Salão dos Aventureiros'),el('p','','Escolhe uma personagem para abrir a sua ficha.'));
 hero.append(title);const newChar=button('+ Nova personagem',()=>{editing=fresh();route('Editar');},'salon-btn salon-new');hero.append(newChar);
 const controls=el('div','salon-controls'), tabs=el('div','salon-tabs');tabs.setAttribute('role','group');tabs.setAttribute('aria-label','Modo de visualização');
 const tools=el('div','salon-filters'), query=el('input');query.type='search';query.value=search;query.placeholder='Pesquisar personagem…';query.setAttribute('aria-label','Pesquisar personagens');
 const filter=el('select');filter.setAttribute('aria-label','Tipo de personagem');
 const types=[...new Set(['Aventureiro','NPC','Familiar','Invocação','Companheiro',...db.characters.map(c=>c.type).filter(Boolean)])];
 const all=el('option','','Todos os tipos');all.value='';filter.append(all);
 for(const t of types){const option=el('option','',t);option.value=t;filter.append(option);}
 filter.value=types.includes(type)?type:'';type=filter.value;tools.append(query,filter);
 const count=el('p','salon-count');count.setAttribute('aria-live','polite');const content=el('div','salon-results');
 function display(focusArrow){
  const list=db.characters.filter(c=>(!type||c.type===type)&&normal([c.name,c.type,titles(c)].join(' ')).includes(normal(search.trim())));
  count.textContent=list.length===1?'1 personagem':list.length+' personagens';
  for(const b of tabs.children)b.setAttribute('aria-pressed',String(b.dataset.mode===mode));
  content.replaceChildren();content.dataset.mode=mode;
  if(!list.length){const empty=el('div','salon-empty');empty.append(el('h3','',db.characters.length?'Nenhuma personagem encontrada':'O salão ainda está vazio'),el('p','',db.characters.length?'Experimenta outro nome ou remove o filtro.':'Cria a tua primeira personagem para a veres aqui.'),button(db.characters.length?'Limpar pesquisa':'+ Criar personagem',()=>{if(!db.characters.length){editing=fresh();route('Editar');return;}type=search='';query.value=filter.value='';display();query.focus();}));content.append(empty);return;}
  if(mode==='Galeria'||mode==='Grupo'){
   const grid=el('div',mode==='Grupo'?'salon-group':'salon-grid');for(const c of list)grid.append(card(c,mode==='Grupo'));content.append(grid);return;
  }
  let index=list.findIndex(c=>c.id===featured);if(index<0){index=list.findIndex(c=>c.id===db.selected);if(index<0)index=0;}
  const c=list[index];featured=c.id;
  const stage=el('article','salon-stage'), visual=el('div','salon-stage-visual'), image=portrait(c,true);
  // This container can be replaced by a 3D viewer later, without changing character data.
  visual.dataset.avatarSlot='image';visual.append(image);
  const pager=el('div','salon-pager');
  function shift(step){featured=list[(index+step+list.length)%list.length].id;display(step);}
  const prev=button('‹',()=>shift(-1)), next=button('›',()=>shift(1));prev.setAttribute('aria-label','Personagem anterior');next.setAttribute('aria-label','Personagem seguinte');prev.disabled=next.disabled=list.length<2;
  pager.append(prev,el('span','',(index+1)+' / '+list.length),next);const details=el('div','salon-stage-info');details.append(identity(c),stats(c));if(window.GrimorioFeatures?.avatar3d!==false&&window.GrimorioAvatar)details.append(button('Explorar avatar 3D',()=>window.GrimorioAvatar.open(c),'salon-btn salon-avatar-open'));details.append(openButton(c));stage.append(visual,pager,details);content.append(stage);
  if(focusArrow)(focusArrow<0?prev:next).focus({preventScroll:true});
 }
 for(const m of modes){const b=button(m,()=>{mode=m;try{localStorage.setItem('grimorio.salon.mode',m);}catch(_){}display();},'salon-btn salon-tab');b.dataset.mode=m;tabs.append(b);}
 query.oninput=()=>{search=query.value;display();};filter.onchange=()=>{type=filter.value;display();};
 controls.append(tabs,tools,count);root.append(hero,controls,content);app.replaceChildren(root);display();
}
const previous=render;
render=function(){previous();if(page==='Salão')hall();else if(page==='Ficha'){const b=button('‹ Salão dos Aventureiros',()=>route('Salão'),'secondary salon-back');app.prepend(b);}};
})();
