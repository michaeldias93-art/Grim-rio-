const CACHE = 'grimorio-shell-06721-poses-verified-v1';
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
paths.push('motor-052/css/avatar2d-elyndar-grip-v2.webp','motor-052/css/avatar2d-elyndar-music.webp','motor-052/css/avatar2d-elyndar-wind.webp');
const releaseURL=p=>new URL(/\.(js|css)$/.test(p)?p+'?v=06721':p,ROOT).href;
const urls = paths.map(releaseURL);
const index = urls[0];
const RELEASE_HASHES = {
 "index.html": "258d78a07ed682e5f9c4117e10c8f0e25ce6eee5d4b15c7256b21af0bd5ebb70",
 "offline.js": "b5e99c0f0b6e91eed78ad8127e1f11a599bea7db9c6ec3b80373a97f72d26273",
 "motor-052/js/boot.js": "41a09d73c73d18383b66e7f4493aff7f99f36d57110073b48eca1b4e494dd2c9",
 "motor-052/js/avatar-2d.js": "2a47f965a630131ea0788310cf6f6bc544d855120b8d7b4a63c0311da3169b5f",
 "motor-052/js/equipment.js": "07bd80c4242f8231e69dd371e173372612e1c984beec264df096356e6dd4da6c",
 "motor-052/js/equipment-catalog.js": "95dd25e7bf230bb03a1e21eca631364dcedf23a4d49a880572957c2ce6f94266",
 "motor-052/js/core.js": "36f698ded7df67bc9b855963f677e2dcc11476b1e11abc45a7e0f67d809cc1a9",
 "motor-052/js/inventory-ui.js": "11fb079f172bcacab4818e2115c2e95acdf6addbc1d80c996173ae7248f21e18",
 "motor-052/js/guild-chest.js": "36a8e8db4593e57978bedc91c8d40ae156b780a0c3d337fb039e196e01498291",
 "motor-052/css/base.css": "6391d6b1ab32332bc7f8491734127b5c8b7263c1a0fcf42c57ffb7356864298a",
 "motor-052/css/equipment-catalog.css": "50a64a9a202ff3000420dda3336619073e8b24ee077d476ef59ac0a0a832d197",
 "motor-052/css/avatar2d-elyndar-grip-v2.webp": "5f3dbd8b111248a399312d371b79b7868c8f740206cee37cc99895f1f05a27a1",
 "motor-052/css/avatar2d-elyndar-music.webp": "ccb13f455617b641ce52bd9f9817f15c5ca20ea79296e04ebf24e50d8a35b366",
 "motor-052/css/avatar2d-elyndar-wind.webp": "649676ffc81b0d64d2393ecd880f2b82a1632d8977f9a51d4e805a52dcb92b40"
};
self.addEventListener('install', event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  try{
   await cache.addAll(urls.map(url=>new Request(url,{cache:'reload'})));
   // A GitHub Pages deployment may briefly contain files of two releases.
   // Do not activate if the updated modules/art have not reached the server.
   for(const [path,expected] of Object.entries(RELEASE_HASHES)){
    const r=await cache.match(releaseURL(path));
    if(!r)throw Error('Ficheiro em falta: '+path);
    const digest=await crypto.subtle.digest('SHA-256',await r.arrayBuffer());
    const actual=Array.from(new Uint8Array(digest),x=>x.toString(16).padStart(2,'0')).join('');
    if(actual!==expected)throw Error('Ficheiro de outra versão: '+path);
   }
  }catch(e){await caches.delete(CACHE);throw e;}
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

self.addEventListener('message',e=>{if(e.data?.type==='GRIMORIO_VERSION') e.ports[0]?.postMessage({version:'0.6.7.21',notes:["Elyndar: nova imagem da mão para uma pega mais natural, sem inverter a anatomia", "Seis poses musicais automáticas: alaúde, guitarra, harpa, flauta, violino e pandeireta, com traje de bardo e sem armadura de tronco", "Botão + Instrumentos no painel de equipamento: adicionar diretamente ao inventário da personagem", "Atualização: ficheiros com versão e validação de conteúdo antes de ativar o novo motor"]});});
