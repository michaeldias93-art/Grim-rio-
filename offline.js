(()=>{
 const panel=document.createElement('div');
 panel.setAttribute('role','status');
 panel.style.cssText='padding:8px 12px;text-align:center;font-size:12px;';
 document.getElementById('status').before(panel);
 let ready=false;
 function show(){panel.textContent=(navigator.onLine?'Ligação disponível':'Sem ligação à Internet')+' · '+(ready?'Motor offline preparado':'Motor offline por preparar');}
 show();
 window.addEventListener('online',show);window.addEventListener('offline',show);
 if(!('serviceWorker' in navigator)){panel.textContent='Motor offline não suportado neste navegador.';return;}
 navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(reg=>{
  function watch(worker){if(!worker)return;worker.addEventListener('statechange',()=>{if(worker.state==='redundant'&&!reg.active)panel.textContent='Não foi possível preparar o modo offline. Verifica a ligação e os ficheiros.';});}
  watch(reg.installing);reg.addEventListener('updatefound',()=>watch(reg.installing));
  return navigator.serviceWorker.ready;
 }).then(()=>{ready=true;show();}).catch(e=>{panel.textContent='Erro no motor offline: '+e.message;});
})();
