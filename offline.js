(()=>{
 const panel=document.createElement('section');
 panel.style.cssText='padding:10px;text-align:center;font-size:13px;';
 document.getElementById('status').before(panel);
 const info=document.createElement('div'), notice=document.createElement('div'), check=document.createElement('button'), apply=document.createElement('button'), later=document.createElement('button');
 check.textContent='Procurar atualizações';apply.textContent='Atualizar agora';later.textContent='Mais tarde';
 panel.append(info,check,notice,apply,later);apply.hidden=later.hidden=true;
 let reg,ready=false,applying=false,dismissed=null;
 function show(){info.textContent='Motor offline 0.5.5.3 · '+(navigator.onLine?'Ligação disponível':'Sem Internet')+' · '+(ready?'Motor offline preparado':'Motor offline por preparar');check.disabled=!navigator.onLine||!reg||applying;}
 function offer(){if(!reg?.waiting||!navigator.serviceWorker.controller)return;if(dismissed===reg.waiting)return;notice.textContent='Nova atualização preparada. Guarda as alterações e fecha os outros separadores do Grimório antes de atualizar.';apply.hidden=later.hidden=false;}
 function watch(w){if(!w)return;w.addEventListener('statechange',()=>{if(w.state==='installed')offer();if(w.state==='redundant'&&!reg.active)notice.textContent='Falha ao preparar o motor offline.';});}
 show();window.addEventListener('online',show);window.addEventListener('offline',show);
 if(!('serviceWorker' in navigator)){notice.textContent='Motor offline não suportado.';return;}
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(applying)location.reload();});
 check.onclick=async()=>{if(!reg)return;check.disabled=true;notice.textContent='A procurar atualizações…';dismissed=null;try{await reg.update();notice.textContent=reg.installing?'A preparar ficheiros…':'Nenhuma atualização nova detetada.';offer();}catch(e){notice.textContent='Não foi possível verificar: '+e.message;}finally{show();}};
 later.onclick=()=>{dismissed=reg.waiting;apply.hidden=later.hidden=true;notice.textContent='Atualização adiada. Poderá ser ativada ao fechar todas as janelas da aplicação.';};
 apply.onclick=()=>{if(!reg.waiting||!confirm('Guardaste as alterações e fechaste os outros separadores do Grimório?'))return;applying=true;apply.disabled=later.disabled=true;notice.textContent='A ativar atualização…';show();reg.waiting.postMessage({type:'GRIMORIO_ACTIVATE'});};
 navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(async r=>{reg=r;watch(r.installing);r.addEventListener('updatefound',()=>watch(r.installing));offer();await navigator.serviceWorker.ready;ready=true;show();offer();}).catch(e=>{notice.textContent='Erro no motor offline: '+e.message;});
})();
