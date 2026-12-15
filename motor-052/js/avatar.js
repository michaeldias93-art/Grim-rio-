/* Avatares Vivos I — optional per-character presentation, preserves all 2D assets. */
(()=>{
'use strict';
const engine=window.GrimorioAvatarEngine;
const el=(tag,cls='',text='')=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e;};
const btn=(text,action,cls='av-button')=>{const b=el('button',cls,text);b.type='button';b.onclick=action;return b;};
const imageOK=v=>typeof v==='string'&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(v);
let active=null;
const reduced=()=>typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function preference(c){
 const v=c.avatar3d||{}, anim=c.visualAnimations||db.visualAnimations||{};
 return {preset:engine.presets.some(p=>p.id===v.preset)?v.preset:'guardiao',motion:typeof v.motion==='boolean'?v.motion:anim.mode!=='economic'&&!(anim.mode==='custom'&&anim.motion===false)};
}
function open(c){
 if(!engine||!c||active)return;
 const stored=preference(c);let preset=stored.preset,motion=stored.motion&&!reduced(),orbit=false,saving=false,viewer=null,cleaned=false;
 const focus=document.activeElement, dialog=el('dialog','grim-avatar-dialog');active=dialog;
 dialog.setAttribute('aria-labelledby','avatar-title');
 const top=el('div','av-top'),title=el('div','av-heading'),h=el('h2','',c.name||'Personagem');h.id='avatar-title';
 title.append(el('small','','AVATARES VIVOS'),h);
 const close=btn('Fechar ×',()=>dialog.close(),'av-button av-close');top.append(title,close);
 const stage=el('div','av-stage'),canvas=el('canvas','av-canvas');canvas.tabIndex=0;canvas.setAttribute('aria-label','Modelo 3D. Arrasta ou utiliza as setas para rodar. Usa mais e menos para aproximar e afastar.');
 canvas.setAttribute('role','img');stage.append(canvas);
 const hint=el('div','av-stage-hint','Arrasta para rodar · junta ou afasta dois dedos para ajustar a distância');
 stage.append(hint);
 const controls=el('div','av-controls'), desc=el('p','av-notice','Modelo de teste — não representa ainda o equipamento nem a aparência real da ficha. O retrato original permanece guardado.');
 const label=el('label','av-label','Modelo base');const select=el('select','av-select');select.setAttribute('aria-label','Modelo base');
 for(const p of engine.presets){const o=el('option','',p.name);o.value=p.id;select.append(o);}select.value=preset;label.append(select);
 const tools=el('div','av-tools');tools.setAttribute('role','group');tools.setAttribute('aria-label','Controlos da câmara');
 const rotateLeft=btn('↶ Rodar',()=>viewer?.rotate(-Math.PI/6)),rotateRight=btn('Rodar ↷',()=>viewer?.rotate(Math.PI/6)),zoomOut=btn('−',()=>viewer?.zoom(1.17)),zoomIn=btn('+',()=>viewer?.zoom(.855)),reset=btn('Repor vista',()=>viewer?.reset());
 rotateLeft.setAttribute('aria-label','Rodar para a esquerda');rotateRight.setAttribute('aria-label','Rodar para a direita');zoomOut.setAttribute('aria-label','Afastar');zoomIn.setAttribute('aria-label','Aproximar');
 tools.append(rotateLeft,rotateRight,zoomOut,zoomIn,reset);
 const switches=el('div','av-switches'),idle=btn('',()=>{motion=!motion;viewer?.setMotion(motion);paint();}),auto=btn('',()=>{orbit=!orbit;viewer?.setOrbit(orbit);paint();});
 const message=el('p','av-message');message.setAttribute('role','status');
 const persist=btn('Guardar modelo',async()=>{
  if(saving||!viewer)return;saving=true;persist.disabled=true;close.disabled=true;select.disabled=true;idle.disabled=true;
  const before=c.avatar3d;const wanted={preset,motion:reduced()?stored.motion:motion};
  c.avatar3d=wanted;
  try{if(!await save())throw Error('Não foi possível guardar o modelo.');stored.preset=wanted.preset;stored.motion=wanted.motion;message.textContent='✓ Modelo guardado para '+(c.name||'esta personagem')+'.';}
  catch(e){if(before===undefined)delete c.avatar3d;else c.avatar3d=before;message.textContent=e.message||'Não foi possível guardar.';}
  finally{saving=false;persist.disabled=!viewer;close.disabled=false;select.disabled=!viewer;paint();}
 },'av-button av-save');
 function paint(){const reduce=reduced();idle.textContent=motion?'Repouso: ligado':'Repouso: desligado';auto.textContent=orbit?'Rotação: ligada':'Rotação: desligada';idle.setAttribute('aria-pressed',String(motion));auto.setAttribute('aria-pressed',String(orbit));idle.disabled=saving||reduce||!viewer;auto.disabled=reduce||!viewer;}
 switches.append(idle,auto);
 controls.append(desc,label,tools,switches,persist,message);dialog.append(top,stage,controls);
 function issue(e){if(cleaned)return;viewer?.dispose();viewer=null;for(const b of [select,rotateLeft,rotateRight,zoomOut,zoomIn,reset,persist])b.disabled=true;paint();hint.textContent='Visualizador indisponível neste dispositivo.';message.textContent='Não foi possível mostrar o modelo. Fecha para voltar à imagem original.';canvas.hidden=true;const source=imageOK(c.visualPortrait?.body)?c.visualPortrait.body:imageOK(c.portrait)?c.portrait:'';if(source&&!stage.querySelector('.av-fallback')){const im=el('img','av-fallback');im.src=source;im.alt='Imagem original de '+(c.name||'personagem');stage.prepend(im);}}
 const pointers=new Map();
 function distance(){const a=[...pointers.values()];return a.length===2?Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y):0;}
 canvas.addEventListener('pointerdown',e=>{if(!viewer||pointers.size>=2)return;if(e.pointerType==='mouse'&&e.button!==0)return;pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});try{canvas.setPointerCapture(e.pointerId);}catch(_){};});
 canvas.addEventListener('pointermove',e=>{const p=pointers.get(e.pointerId);if(!p||!viewer)return;const d=distance();pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pointers.size===2){const next=distance();if(d>4&&next>4)viewer.zoom(d/next);}else{viewer.rotate((e.clientX-p.x)*.012,(e.clientY-p.y)*.008);}});
 function release(e){pointers.delete(e.pointerId);}
 canvas.addEventListener('pointerup',release);canvas.addEventListener('pointercancel',release);canvas.addEventListener('lostpointercapture',release);
 canvas.addEventListener('wheel',e=>{if(!viewer)return;e.preventDefault();viewer.zoom(Math.exp(Math.max(-100,Math.min(100,e.deltaY))*.003));},{passive:false});
 canvas.addEventListener('keydown',e=>{const actions={ArrowLeft:()=>viewer?.rotate(-.23),ArrowRight:()=>viewer?.rotate(.23),ArrowUp:()=>viewer?.rotate(0,.15),ArrowDown:()=>viewer?.rotate(0,-.15),'+':()=>viewer?.zoom(.855),'=':()=>viewer?.zoom(.855),'-':()=>viewer?.zoom(1.17),Home:()=>viewer?.reset()};if(actions[e.key]){e.preventDefault();actions[e.key]();}});
 select.onchange=()=>{preset=select.value;viewer?.setPreset(preset);message.textContent='Pré-visualização. Guarda para manter esta escolha.';};
 const mq=typeof matchMedia==='function'?matchMedia('(prefers-reduced-motion: reduce)'):null;
 const motionChanged=()=>{if(reduced()){motion=false;orbit=false;viewer?.setMotion(false);viewer?.setOrbit(false);paint();}};
 mq?.addEventListener?.('change',motionChanged);
 dialog.addEventListener('cancel',e=>{if(saving)e.preventDefault();});
 dialog.addEventListener('close',()=>{cleaned=true;viewer?.dispose();viewer=null;mq?.removeEventListener?.('change',motionChanged);pointers.clear();dialog.remove();active=null;focus?.focus?.({preventScroll:true});},{once:true});
 document.body.append(dialog);dialog.showModal();
 try{viewer=engine.create(canvas,{preset,motion,onError:issue});}
 catch(e){issue(e);}
 paint();
}
window.GrimorioAvatar=Object.freeze({open});
const previous=render;
render=function(){previous();if(page==='Ficha'){const c=character();if(c){const b=btn('Avatar 3D',()=>open(c),'secondary grim-avatar-entry');const back=app.querySelector('.salon-back');if(back)back.after(b);else app.prepend(b);}}};
render();
})();
