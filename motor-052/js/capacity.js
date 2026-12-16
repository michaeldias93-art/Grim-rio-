/* Grimório 0.6.7.4 — individual inventory capacity. Preserves legacy data. */
(()=>{
'use strict';
const LB=0.45359237, EPS=1e-7;
const modes={free:'Livre',dnd:'D&D',homebrew:'Homebrew'};
const sizes={auto:'Da origem',tiny:'Minúsculo',small:'Pequeno',medium:'Médio',large:'Grande',huge:'Enorme',gargantuan:'Colossal'};
const factors={tiny:.5,small:1,medium:1,large:2,huge:4,gargantuan:8};
const number=(v)=>v===null||v===undefined||String(v).trim()===''||!Number.isFinite(Number(v))||Number(v)<0?null:Number(v);
const count=v=>Math.floor(number(v)??0);
const format=v=>new Intl.NumberFormat('pt-PT',{maximumFractionDigits:2}).format(v);
const defaults={mode:'free',block:true,variant:false,coins:false,size:'auto',strengthFactor:1,baseKg:20,levelKg:2,baseUnits:10,levelUnits:2};
const presetList={
 custom:{label:'Personalizada / sem limite definido',kg:null,units:null},
 pouch:{label:'Algibeira D&D (6 lb)',kg:6*LB,units:null},
 backpack:{label:'Mochila D&D (30 lb)',kg:30*LB,units:null},
 small:{label:'Bolsa pequena (Homebrew)',kg:5,units:5},
 medium:{label:'Bolsa média (Homebrew)',kg:15,units:15},
 large:{label:'Bolsa grande (Homebrew)',kg:30,units:30},
 magic:{label:'Bolsa mágica (Homebrew)',kg:100,units:50}
};
const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase();
function config(c){
 const old=c?.carryRules||{},x={...defaults,...old};
 x.mode=Object.hasOwn(modes,x.mode)?x.mode:'free';
 x.size=Object.hasOwn(sizes,x.size)?x.size:'auto';
 x.strengthFactor=number(x.strengthFactor)>0?number(x.strengthFactor):1;
 for(const k of ['baseKg','levelKg','baseUnits','levelUnits'])x[k]=number(x[k])??defaults[k];
 return x;
}
function weight(it){return number(it?.weightKg);}
function bagInfo(it){
 const preset=Object.hasOwn(presetList,it?.bagPreset)?it.bagPreset:'custom';
 // Explicit null means unlimited; absent values inherit only an explicitly chosen preset.
 const p=presetList[preset];
 return {preset,kg:Object.hasOwn(it||{},'bagCapacityKg')?number(it.bagCapacityKg):p.kg,
 units:Object.hasOwn(it||{},'bagCapacityUnits')?(number(it.bagCapacityUnits)===null?null:count(it.bagCapacityUnits)):p.units};
}
function autoSize(c,d){
 const text=norm(c?.originDetails?.size||d?.r?.details?.size);
 if(/minuscul|tiny|diminut/.test(text))return 'tiny';
 if(/colossal|gargantuan/.test(text))return 'gargantuan';
 if(/enorme|huge/.test(text))return 'huge';
 if(/grande|large/.test(text))return 'large';
 if(/pequen|small/.test(text)&&!/medio|medium/.test(text))return 'small';
 return 'medium';
}
function measure(c,derived){
 const rules=config(c);let d=derived;try{if(!d)d=calc(c);}catch(_){d={};}
 const strength=Math.max(0,number(d?.scores?.[0])??number(c?.base?.[0])??0),level=Math.max(1,count(c?.level));
 const size=rules.size==='auto'?autoSize(c,d):rules.size;
 const multiplier=(factors[size]||1)*rules.strengthFactor;
 const list=Array.isArray(c?.items)?c.items:[],bagIndex=window.GrimorioEquipment?.layout(c).slots.bag;
 const bag=bagIndex===undefined?null:list[bagIndex],limits=bag?bagInfo(bag):{kg:null,units:null};
 let kg=0,units=0,bagKg=0,bagUnits=0,unknown=0,bagUnknown=0;
 for(const it of list){const qty=count(it.qty);if(!qty)continue;const loose=Math.max(0,qty-(it.equipped?1:0)),w=weight(it);units+=qty;bagUnits+=loose;
 if(w===null){unknown+=qty;bagUnknown+=loose;}else{kg+=w*qty;bagKg+=w*loose;}}
 let coinKg=0;
 if(rules.coins){coinKg=['Platina','Ouro','Prata','Cobre','Electro'].reduce((a,k)=>a+count(c?.coins?.[k]),0)*LB/50;kg+=coinKg;}
 const maxKg=rules.mode==='dnd'?strength*15*LB*multiplier:rules.mode==='homebrew'?rules.baseKg+rules.levelKg*level:null;
 const maxUnits=rules.mode==='homebrew'?Math.floor(rules.baseUnits+rules.levelUnits*level):null;
 const constraints=[{key:'weight',label:'Peso transportado',value:kg,max:maxKg,unit:'kg',unknown},{key:'units',label:'Unidades transportadas',value:units,max:maxUnits,unit:'',unknown:0}];
 if(bag){constraints.push({key:'bagWeight',label:'Peso na bolsa',value:bagKg,max:limits.kg,unit:'kg',unknown:bagUnknown},{key:'bagUnits',label:'Unidades na bolsa',value:bagUnits,max:limits.units,unit:'',unknown:0});}
 const exceeded=constraints.filter(x=>x.max!==null&&x.value>x.max+EPS);
 let encumbrance='';
 if(rules.mode==='dnd'&&rules.variant&&kg<=maxKg+EPS){
  // Optional 2014 variant: thresholds are 5 and 10 times Strength in pounds.
  if(kg>strength*10*LB+EPS)encumbrance='Sobrecarga pesada (variante 2014): −6 m de movimento e desvantagem em testes, ataques e salvaguardas de FOR, DES e CON.';
  else if(kg>strength*5*LB+EPS)encumbrance='Sobrecarga (variante 2014): −3 m de movimento.';
 }
 return {rules,strength,level,size,kg,units,unknown,bag,limits,bagKg,bagUnits,bagUnknown,coinKg,maxKg,maxUnits,constraints,exceeded,encumbrance};
}
function checkAddition(c,index,next){
 const rules=config(c),old=c.items[index],beforeQty=count(old?.qty),afterQty=count(next?.qty);
 if(rules.mode==='free'||!rules.block||afterQty<=beforeQty)return {ok:true};
 const before=measure(c),items=[...c.items];if(index<0)items.push(next);else items[index]=next;
 const after=measure({...c,items});
 // Only block a new/worsened excess, so legacy excesses can be corrected without losing their contents.
 const worse=after.exceeded.filter(a=>{const b=before.constraints.find(x=>x.key===a.key);return !b||b.max===null||a.value-a.max>Math.max(0,b.value-b.max)+EPS;});
 if(worse.length)return {ok:false,message:'Limite de transporte ultrapassado: '+worse.map(x=>x.label+' ('+format(x.value)+' / '+format(x.max)+(x.unit?' '+x.unit:'')+')').join('; ')+'. Reduz a quantidade ou altera a capacidade.'};
 if(weight(next)===null&&after.constraints.some(x=>x.unit==='kg'&&x.max!==null))return {ok:false,message:'Define o peso por unidade deste artigo para aumentar a quantidade. Usa 0 apenas se não tiver peso.'};
 return {ok:true};
}
function el(tag,cls='',str=''){const e=document.createElement(tag);if(cls)e.className=cls;if(str)e.textContent=str;return e;}
function button(text,fn){const b=el('button','secondary',text);b.type='button';b.onclick=fn;return b;}
function amount(v,u=''){return format(v)+(u?' '+u:'');}
function card(c,compact=false){
 const m=measure(c),s=el('section','carry-card'+(compact?' carry-compact':''));
 const head=el('div','carry-heading');head.append(el('h3','','Capacidade'),el('span','carry-mode',modes[m.rules.mode]));s.append(head);
 for(const x of m.constraints){
  const row=el('div','carry-line'),label=el('span','',x.label),value=el('strong','',(x.unknown?'≥ ':'')+amount(x.value,x.unit)+(x.max===null?'':' / '+amount(x.max,x.unit)));
  row.append(label,value);s.append(row);
  if(x.max!==null){const bar=el('div','carry-track'),fill=el('div','carry-fill');const exceeded=x.value>x.max+EPS;
   fill.style.width=(x.max===0?(x.value>0?100:0):Math.min(100,x.value/x.max*100))+'%';if(exceeded)bar.classList.add('carry-over');else if(x.max>0&&x.value/x.max>=.8)bar.classList.add('carry-near');bar.setAttribute('role','progressbar');bar.setAttribute('aria-label',x.label);bar.setAttribute('aria-valuemin','0');bar.setAttribute('aria-valuemax','100');bar.setAttribute('aria-valuenow',String(Math.round(x.max===0?(x.value>0?100:0):Math.min(100,x.value/x.max*100))));bar.append(fill);s.append(bar);}
 }
 s.append(el('p','carry-note',m.bag?'Bolsa equipada: '+m.bag.name+(m.limits.kg===null&&m.limits.units===null?' · capacidade não limitada':''):'Sem bolsa equipada · apenas limites do personagem.'));
 if(m.rules.mode==='dnd')s.append(el('p','carry-note','FOR '+format(m.strength)+' · '+sizes[m.size]+' · '+format(m.maxKg/LB)+' lb de capacidade'));
 if(m.exceeded.length)s.append(el('p','carry-warning',(m.rules.mode==='free'?'Limite indicativo ultrapassado: ':'Sobrecarga: ')+m.exceeded.map(x=>x.label).join(', ')+'. Os artigos existentes são mantidos.'));
 if(m.unknown)s.append(el('p','carry-warning',m.unknown+' unidade'+(m.unknown===1?'':'s')+' sem peso definido. O total em kg é um mínimo.'));
 if(m.encumbrance)s.append(el('p','carry-warning',m.encumbrance+' Aplicação manual pelo DM.'));
 if(!compact){
  s.append(el('p','carry-note',m.rules.mode==='free'?'Sem bloqueios de transporte.':m.rules.block?'Bloqueia novos aumentos que agravem um limite ultrapassado.':'Limites apenas informativos.'));
  s.append(button('Configurar capacidade',()=>open(c)));
 }
 return s;
}
function options(map,selected){return Object.entries(map).map(([v,label])=>'<option value="'+v+'" '+(v===selected?'selected':'')+'>'+label+'</option>').join('');}
function fields(it){
 const w=weight(it),b=bagInfo(it);
 return '<fieldset class="carry-fields"><legend>Peso e transporte</legend><label for="iweight">Peso por unidade (kg)</label><input id="iweight" type="number" min="0" step="any" placeholder="Não definido" value="'+(w??'')+'"><small>O peso total inclui artigos equipados e todas as unidades. Deixa em branco se o peso for desconhecido.</small><div id="ibagfields" hidden><label for="ibagpreset">Tipo de bolsa</label><select id="ibagpreset">'+options(Object.fromEntries(Object.entries(presetList).map(([k,p])=>[k,p.label])),b.preset)+'</select><label for="ibagkg">Capacidade da bolsa (kg)</label><input id="ibagkg" type="number" min="0" step="any" placeholder="Sem limite" value="'+(b.kg??'')+'"><label for="ibagunits">Capacidade da bolsa (unidades)</label><input id="ibagunits" type="number" min="0" step="1" placeholder="Sem limite" value="'+(b.units??'')+'"><small>Os limites aplicam-se à bolsa equipada, sem contar a unidade de cada artigo vestido/equipado. Não acrescentam força de transporte.</small></div></fieldset>';
}
function bindFields(){
 const get=id=>document.getElementById(id);
 const refresh=()=>{const p={name:get('iname').value,type:get('itype').value,gearKind:get('igear')?.value};get('ibagfields').hidden=window.GrimorioEquipment?.kind(p)!=='bag';};
 for(const id of ['iname','itype','igear'])get(id)?.addEventListener('input',refresh);
 get('ibagpreset').addEventListener('change',()=>{const p=presetList[get('ibagpreset').value];get('ibagkg').value=p.kg??'';get('ibagunits').value=p.units??'';});
 refresh();
}
function optionalField(id,integer=false){const e=document.getElementById(id);if(e.validity.badInput||!e.checkValidity())throw Error('Valor inválido: '+(e.labels?.[0]?.textContent||id));return e.value.trim()===''?null:(integer?count(e.value):number(e.value));}
function readFields(it){
 const w=optionalField('iweight');if(w!==null)it.weightKg=w;else delete it.weightKg;
 if(!document.getElementById('ibagfields').hidden){it.bagPreset=document.getElementById('ibagpreset').value;it.bagCapacityKg=optionalField('ibagkg');it.bagCapacityUnits=optionalField('ibagunits',true);}
 return it;
}
function open(c){
 const x=config(c),d=el('dialog','carry-dialog');d.setAttribute('aria-label','Regras de transporte');
 d.innerHTML='<header class="carry-dialog-head"><h2>Regras de transporte</h2></header><form class="carry-form"><p>Configuração individual de '+esc(c.name)+'. Gestão local do DM; as permissões online ainda não estão ativas.</p><label for="carry-mode">Modo</label><select id="carry-mode">'+options(modes,x.mode)+'</select><div id="carry-dnd"><p>Capacidade de D&D: FOR × 15 lb (Pequeno/Médio); ajustada ao tamanho. A bolsa tem limites próprios.</p><label for="carry-size">Tamanho para transporte</label><select id="carry-size">'+options(sizes,x.size)+'</select><label for="carry-factor">Multiplicador adicional (ex. constituição poderosa: 2)</label><input type="number" id="carry-factor" min="0.01" step="any" required value="'+x.strengthFactor+'"><label class="carry-check"><input id="carry-variant" type="checkbox" '+(x.variant?'checked':'')+'> Variante de sobrecarga de 2014 (avisos; sem modificar atributos)</label></div><div id="carry-homebrew"><p>Limite = base + valor por nível. Configura peso e número de unidades.</p><div class="carry-input-grid">'+[['baseKg','Peso base (kg)'],['levelKg','Peso por nível (kg)'],['baseUnits','Unidades base'],['levelUnits','Unidades por nível']].map(([k,label])=>'<div><label for="carry-'+k+'">'+label+'</label><input id="carry-'+k+'" type="number" required min="0" step="'+(k.includes('Units')?'1':'any')+'" value="'+x[k]+'"></div>').join('')+'</div></div><label class="carry-check"><input id="carry-block" type="checkbox" '+(x.block?'checked':'')+'> Impedir novas aquisições que agravem os limites</label><label class="carry-check"><input id="carry-coins" type="checkbox" '+(x.coins?'checked':'')+'> Contar peso das moedas padrão (50 moedas = 1 lb)</label><p class="carry-note">Uma única bolsa equipada. Os artigos não equipados são tratados como conteúdo dessa bolsa. Sem divisão entre recipientes, volume ou peso extradimensional automático.</p><div class="carry-footer"><button type="submit">Guardar regras</button><button type="button" class="secondary" id="carry-close">Cancelar</button></div><p id="carry-message" role="status"></p></form>';
 const q=id=>d.querySelector('#'+id),form=d.querySelector('form'),close=q('carry-close');
 let saving=false;
 // Hidden fields cannot invalidate submissions in another mode.
 const refresh=()=>{const mode=q('carry-mode').value;for(const [id,show] of [['carry-dnd',mode==='dnd'],['carry-homebrew',mode==='homebrew']]){const e=q(id);e.hidden=!show;for(const input of e.querySelectorAll('input,select'))input.disabled=!show;}q('carry-block').disabled=mode==='free';};
 q('carry-mode').onchange=refresh;close.onclick=()=>{if(!saving)d.close();};d.addEventListener('cancel',e=>{if(saving)e.preventDefault();});
 form.onsubmit=async e=>{e.preventDefault();if(saving||!form.reportValidity())return;saving=true;const submit=form.querySelector('button[type=submit]');submit.disabled=close.disabled=true;
 const before=c.carryRules,had=Object.hasOwn(c,'carryRules');
 const next={...x,mode:q('carry-mode').value,size:q('carry-size').value,block:q('carry-block').checked,coins:q('carry-coins').checked,variant:q('carry-variant').checked,strengthFactor:number(q('carry-factor').value)??1};
 for(const k of ['baseKg','levelKg','baseUnits','levelUnits'])next[k]=number(q('carry-'+k).value)??defaults[k];
 try{c.carryRules=next;if(!await save())throw Error('Não foi possível guardar as regras.');d.close();render();}catch(err){if(had)c.carryRules=before;else delete c.carryRules;q('carry-message').textContent=err.message;}finally{saving=false;submit.disabled=close.disabled=false;}
 };
 d.addEventListener('close',()=>d.remove(),{once:true});document.body.append(d);refresh();d.showModal();
}
window.GrimorioCapacity=Object.freeze({LB,config,measure,checkAddition,weight,bagInfo,format,fields,bindFields,readFields,card,open});
const previous=render;
render=function(){previous();const c=character();if(c&&page==='Inventário'&&!app.querySelector('.grim-inventory-v2')){const title=app.querySelector('h2');const panel=card(c);if(title)title.after(panel);else app.prepend(panel);}};
render();
})();
