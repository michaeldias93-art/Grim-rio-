(()=>{'use strict';
const groups=[['Aventureiros',['Ficha','Inventário','Carteira']],['Guilda',['Guilda']],['Mundo',['Atlas']],['Biblioteca',['Homebrew']],['Definições',['Áudio','Mais']]];
const nav=document.getElementById('nav');nav.setAttribute('aria-label','Navegação principal');
const previous=render;
render=function(){previous();const buttons=[...nav.querySelectorAll('button[data-page]')];if(!buttons.length)return;
const active=groups.findIndex(([,pages])=>pages.includes(page==='Editar'?'Ficha':page));let opened=active<0?0:active;
const primary=document.createElement('div'),secondary=document.createElement('div');primary.className='grim-primary';secondary.className='grim-secondary';
const tabs=groups.map(([name,pages],i)=>{const b=document.createElement('button');b.type='button';b.textContent=name;b.className='secondary';b.onclick=()=>{if(pages.length===1){buttons.find(x=>x.dataset.page===pages[0])?.click();}else{opened=i;refresh();}};primary.append(b);return b;});
function refresh(){tabs.forEach((b,i)=>{b.classList.toggle('grim-open',i===opened);b.setAttribute('aria-expanded',String(i===opened));if(i===active)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current');});secondary.replaceChildren();const pages=groups[opened][1];for(const b of buttons.filter(b=>pages.includes(b.dataset.page))){if(b.dataset.page===page)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');secondary.append(b);}secondary.hidden=pages.length===1;}
nav.replaceChildren(primary,secondary);refresh();};render();})();
