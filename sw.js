const CACHE = 'grimorio-shell-06720-instruments-grip-v1';
const ROOT = new URL('./', self.location.href);
const paths = ['index.html','manifest.webmanifest','icon-192.png','icon-512.png','offline.js','motor-052/css/base.css','motor-052/css/enchanted-crown.webp','motor-052/css/enchanted-desk.webp','motor-052/css/enchanted-settings.webp','motor-052/css/login-crown.webp','motor-052/css/login-desk.webp','motor-052/css/portal-frame.webp','motor-052/css/portal-button.webp','motor-052/css/portal-paper.webp', ...['logo','portal','desk','combat','bag','coins','party','map','book'].map(n=>'motor-052/css/grim-'+n+'.webp'), ...['database','boot','core','atlas-audio','storage','characters','migration','themes','backgrounds','portraits','heraldry','animations','navigation','knowledge','soul','vitality','harmony','identity','art','salon','avatar-engine','avatar-scenes','avatar-glb','avatar','equipment','capacity','inventory-ui'].map(n=>'motor-052/js/'+n+'.js')];
paths.push(...['combat','party','map','book','bag','coins','settings','frame'].map(n=>'motor-052/css/finish-'+n+'.webp'));
paths.push(...['elfica','castelo','orc','taverna','masmorra','neve','sakura','dojo','cidade','draconica','forja','subterranea','arcana','celestial','noite'].map(n=>'motor-052/css/avatar-scene-'+n+'.webp'));
paths.push('motor-052/css/gear-icons.webp','motor-052/css/inventory-icons.webp');
paths.push(...["motor-052/css/inventory-approved.css", "motor-052/css/inv-arcane.webp", "motor-052/css/inv-cards-art.webp", "motor-052/css/inv-cards-book.webp", "motor-052/css/inv-cards-corner.webp", "motor-052/css/inv-cards-preview.webp", "motor-052/css/inv-emerald.webp", "motor-052/css/inv-grid-art.webp", "motor-052/css/inv-grid-book.webp", "motor-052/css/inv-grid-corner.webp", "motor-052/css/inv-grid-preview.webp", "motor-052/css/inv-leather-banner.webp", "motor-052/css/inv-leather.webp", "motor-052/css/inv-list-art.webp", "motor-052/css/inv-list-book.webp", "motor-052/css/inv-list-corner.webp", "motor-052/css/inv-list-preview.webp", "motor-052/css/inv-parchment.webp"]);
paths.push(...["motor-052/js/guild-chest.js", "motor-052/css/guild-chest.css", "motor-052/css/chest-cards-art.webp", "motor-052/css/chest-cards-banner.webp", "motor-052/css/chest-cards-frame.webp", "motor-052/css/chest-cards-nav.webp", "motor-052/css/chest-cards-preview.webp", "motor-052/css/chest-cards-surface.webp", "motor-052/css/chest-grid-art.webp", "motor-052/css/chest-grid-banner.webp", "motor-052/css/chest-grid-frame.webp", "motor-052/css/chest-grid-nav.webp", "motor-052/css/chest-grid-preview.webp", "motor-052/css/chest-grid-surface.webp", "motor-052/css/chest-list-art.webp", "motor-052/css/chest-list-banner.webp", "motor-052/css/chest-list-frame.webp", "motor-052/css/chest-list-nav.webp", "motor-052/css/chest-list-preview.webp", "motor-052/css/chest-list-surface.webp"]);
paths.push(...["motor-052/js/equipment-catalog.js", "motor-052/css/equipment-catalog.css", "motor-052/css/catalog-cards-banner.webp", "motor-052/css/catalog-cards-frame.webp", "motor-052/css/catalog-cards-nav.webp", "motor-052/css/catalog-cards-preview.webp", "motor-052/css/catalog-cards-surface.webp", "motor-052/css/catalog-cards-tabs.webp", "motor-052/css/catalog-grid-banner.webp", "motor-052/css/catalog-grid-frame.webp", "motor-052/css/catalog-grid-nav.webp", "motor-052/css/catalog-grid-preview.webp", "motor-052/css/catalog-grid-surface.webp", "motor-052/css/catalog-grid-tabs.webp", "motor-052/css/catalog-item-armor.webp", "motor-052/css/catalog-item-bow.webp", "motor-052/css/catalog-item-helmet.webp", "motor-052/css/catalog-item-potion.webp", "motor-052/css/catalog-item-shield.webp", "motor-052/css/catalog-item-sword.webp", "motor-052/css/catalog-list-banner.webp", "motor-052/css/catalog-list-frame.webp", "motor-052/css/catalog-list-nav.webp", "motor-052/css/catalog-list-preview.webp", "motor-052/css/catalog-list-surface.webp", "motor-052/css/catalog-list-tabs.webp"]);
paths.push(...["motor-052/js/avatar-creator.js", "motor-052/css/avatar-creator.css", "motor-052/css/creator-arcane-book.webp", "motor-052/css/creator-arcane-frame.webp", "motor-052/css/creator-arcane-preview.webp", "motor-052/css/creator-arcane-surface.webp", "motor-052/css/creator-classic-book.webp", "motor-052/css/creator-classic-frame.webp", "motor-052/css/creator-classic-preview.webp", "motor-052/css/creator-classic-surface.webp", "motor-052/css/creator-workshop-book.webp", "motor-052/css/creator-workshop-frame.webp", "motor-052/css/creator-workshop-preview.webp", "motor-052/css/creator-workshop-surface.webp"]);
paths.push('motor-052/js/avatar-2d.js',...['elyndar-bard','elyndar-swim','sword-elf','sword-shadow','shield','armor','elyndar-bard-armor','elyndar-swim-armor','grip','vyne-mage','vyne-swim','vyne-bikini','barril-warlock','barril-swim',...['vyne-mage','vyne-swim','vyne-bikini','barril-warlock','barril-swim'].flatMap(n=>[n+'-grip',n+'-armor'])].map(n=>'motor-052/css/avatar2d-'+n+'.webp'));
const urls = paths.map(p=>new URL(p,ROOT).href);
const index = urls[0];
self.addEventListener('install', event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  await cache.addAll(urls.map(url=>new Request(url,{cache:'reload'})));
 })());
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  await self.clients.claim();
  for(const name of await caches.keys()){
   if(name.startsWith('grimorio-shell-') && name!==CACHE) await caches.delete(name);
  }
 })());
});
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET')return;
 const url=new URL(req.url);
 if(url.origin!==ROOT.origin)return;
 const home=req.mode==='navigate' && (url.pathname===ROOT.pathname || url.pathname===new URL(index).pathname);
 if(!home && !urls.includes(url.href))return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  const saved=await cache.match(home?index:req);
  return saved || fetch(req);
 })());
});

self.addEventListener('message',event=>{
 if(event.data?.type==='GRIMORIO_ACTIVATE') event.waitUntil(self.skipWaiting());
});

self.addEventListener('message',e=>{if(e.data?.type==='GRIMORIO_VERSION') e.ports[0]?.postMessage({version:'0.6.7.20',notes:["Elyndar: mão fechada redimensionada e transição do pulso melhorada, em ambas as mãos","Biblioteca: seis instrumentos base, opcionais, sem bónus e com posição de duas mãos; criação de instrumentos personalizados","Equipamento e inventário: categoria Instrumentos; poses e animações instrumentais ainda não integradas"]});});
