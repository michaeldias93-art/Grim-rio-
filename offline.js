(()=>{
 const panel=document.createElement('section'); panel.id='grim-update-panel';
 panel.style.cssText='padding:10px;text-align:center;font-size:13px;';
 document.getElementById('status').before(panel);
 const info=document.createElement('div'), notice=document.createElement('div'), check=document.createElement('button'), apply=document.createElement('button'), later=document.createElement('button');
 check.textContent='Procurar atualizações';apply.textContent='Atualizar agora';later.textContent='Mais tarde';
 panel.append(info,check,notice,apply,later);apply.hidden=later.hidden=true;
 let reg,ready=false,applying=false,dismissed=null;
 function show(){info.textContent='Motor offline 0.6.7.34 · '+(navigator.onLine?'Ligação disponível':'Sem Internet')+' · '+(ready?'Motor offline preparado':'Motor offline por preparar');check.disabled=!navigator.onLine||!reg||applying;}
 const dialog=document.createElement('dialog');
 dialog.style.cssText='width:min(90vw,420px);box-sizing:border-box;border:1px solid #b89a60;border-radius:16px;padding:20px;background:#211a13;color:#f2e3c5;box-shadow:0 12px 50px #0009;';
 const close=document.createElement('button'), heading=document.createElement('h2'), details=document.createElement('p'), changes=document.createElement('ul'), now=document.createElement('button'), defer=document.createElement('button');
 close.textContent='✕';close.setAttribute('aria-label','Fechar aviso');close.style.cssText='float:right';heading.textContent='Novas crónicas aguardam!';now.textContent='Atualizar agora';defer.textContent='Mais tarde';dialog.append(close,heading,details,changes,now,defer);document.body.append(dialog);
 const VERSION='0.6.7.34', NOTES=["Barril Pilus: novas poses de combate, magia e descanso, sem cauda, com mãos e empunhaduras integradas.","25 modelos novos: sete armas/focos e dezoito peças de vestuário (seis famílias completas). Ícones individuais e encaixes em todas as poses modulares.","Montante ocupa ambas as mãos. Troca de armas e peças sem atribuir objetos automaticamente; modelos disponíveis para o DM.","Elyndar, Vyne, inventário anterior e 3D desativado preservados."];
 const historyButton=document.createElement('button');historyButton.textContent='Histórico de atualizações';panel.append(historyButton);
 const historyDialog=document.createElement('dialog');historyDialog.style.cssText=dialog.style.cssText;document.body.append(historyDialog);
 let history=[];try{const saved=JSON.parse(localStorage.getItem('grimorio_update_history')||'[]');if(Array.isArray(saved))history=saved.filter(x=>x&&typeof x.version==='string'&&Array.isArray(x.notes));}catch(e){}
 const first=!history.some(x=>x.version===VERSION);
 if(first){history.unshift({version:VERSION,notes:NOTES,date:new Date().toISOString()});try{localStorage.setItem('grimorio_update_history',JSON.stringify(history));}catch(e){}}
 function showHistory(success=false){historyDialog.replaceChildren();const h=document.createElement('h2');h.textContent=success?'Grimório atualizado com sucesso':'Histórico de atualizações';historyDialog.append(h);for(const entry of history){const title=document.createElement('h3');title.textContent=entry.version;historyDialog.append(title);const ul=document.createElement('ul');for(const note of entry.notes){const li=document.createElement('li');li.textContent=String(note);ul.append(li);}historyDialog.append(ul);}const b=document.createElement('button');b.textContent='Fechar';b.onclick=()=>historyDialog.close();historyDialog.append(b);if(!historyDialog.open&&!dialog.open)historyDialog.showModal();}
 historyButton.onclick=()=>showHistory();if(first)showHistory(true);
 let shown=null;
 function popup(w){if(shown===w)return;shown=w;details.textContent='Uma nova atualização está disponível. Versão atual: 0.6.7.34.';changes.replaceChildren();const channel=new MessageChannel();channel.port1.onmessage=e=>{if(shown!==w)return;details.textContent='Versão atual: 0.6.7.34 · Nova versão: '+String(e.data.version);for(const n of e.data.notes||[]){const li=document.createElement('li');li.textContent=n;changes.append(li);}channel.port1.close();};try{w.postMessage({type:'GRIMORIO_VERSION'},[channel.port2]);}catch(e){}if(historyDialog.open)historyDialog.close();if(!dialog.open)dialog.showModal();}
 close.onclick=defer.onclick=()=>later.click();dialog.addEventListener('cancel',e=>{e.preventDefault();later.click();});now.onclick=()=>apply.click();
 function offer(){if(!reg?.waiting||!navigator.serviceWorker.controller)return;if(dismissed===reg.waiting)return;notice.textContent='Nova atualização preparada. Guarda as alterações e fecha os outros separadores do Grimório antes de atualizar.';apply.hidden=later.hidden=false;popup(reg.waiting); }
 function watch(w){if(!w)return;w.addEventListener('statechange',()=>{if(w.state==='installed')offer();if(w.state==='redundant')notice.textContent='A atualização não foi validada. Mantivemos a versão atual. Tenta novamente depois de todos os ficheiros estarem publicados.';});}
 show();window.addEventListener('online',()=>{show();if(reg)reg.update().catch(()=>{});});window.addEventListener('offline',show);
 if(!('serviceWorker' in navigator)){notice.textContent='Motor offline não suportado.';return;}
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(applying)location.reload();});
 check.onclick=async()=>{if(!reg)return;window.grimBusy?.start();check.disabled=true;notice.textContent='A procurar atualizações…';dismissed=null;shown=null;try{await reg.update();notice.textContent=reg.installing?'A preparar ficheiros…':'Nenhuma atualização nova detetada.';offer();}catch(e){notice.textContent='Não foi possível verificar: '+e.message;}finally{window.grimBusy?.end();show();}};
 later.onclick=()=>{dismissed=reg.waiting;if(dialog.open)dialog.close();apply.hidden=later.hidden=true;notice.textContent='Atualização adiada. Poderá ser ativada ao fechar todas as janelas da aplicação.';};
 apply.onclick=()=>{if(!reg.waiting||!confirm('Guardaste as alterações e fechaste os outros separadores do Grimório?'))return;applying=true;now.disabled=defer.disabled=close.disabled=true;apply.disabled=later.disabled=true;notice.textContent='A ativar atualização…';show();reg.waiting.postMessage({type:'GRIMORIO_ACTIVATE'});};
 navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(async r=>{reg=r;watch(r.installing);r.addEventListener('updatefound',()=>watch(r.installing));offer();await navigator.serviceWorker.ready;ready=true;show();offer();if(navigator.onLine)reg.update().catch(()=>{});}).catch(e=>{notice.textContent='Erro no motor offline: '+e.message;});
})();
