const CACHE = 'grimorio-shell-06726-item-icons-verified-v1';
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
paths.push('motor-052/css/avatar2d-elyndar-swim-sword.webp','motor-052/css/avatar2d-elyndar-vest.webp');
paths.push(...["motor-052/css/avatar2d-elyndar-fitted24-body.webp","motor-052/css/avatar2d-elyndar-fitted24-vest.webp","motor-052/css/avatar2d-elyndar-fitted24-pants.webp","motor-052/css/avatar2d-elyndar-fitted24-boots.webp"]);
paths.push(...["motor-052/css/avatar2d-elyndar-fitted25-boots-dark.webp","motor-052/css/avatar2d-elyndar-fitted25-boots-tan.webp","motor-052/css/avatar2d-elyndar-fitted25-court.webp","motor-052/css/avatar2d-elyndar-fitted25-duelist.webp","motor-052/css/avatar2d-elyndar-fitted25-leather.webp","motor-052/css/avatar2d-elyndar-fitted25-pants-dark.webp","motor-052/css/avatar2d-elyndar-fitted25-pants-sand.webp","motor-052/css/avatar2d-elyndar-fitted25-ranger.webp","motor-052/css/avatar2d-elyndar-grip25.webp","motor-052/css/avatar2d-weapon-dagger.webp","motor-052/css/avatar2d-weapon-mace.webp","motor-052/css/avatar2d-weapon-rapier.webp"]);
paths.push(...["motor-052/css/avatar2d-icon-boots-dark.webp","motor-052/css/avatar2d-icon-boots-tan.webp","motor-052/css/avatar2d-icon-boots.webp","motor-052/css/avatar2d-icon-court.webp","motor-052/css/avatar2d-icon-dagger.webp","motor-052/css/avatar2d-icon-duelist.webp","motor-052/css/avatar2d-icon-elf.webp","motor-052/css/avatar2d-icon-leather.webp","motor-052/css/avatar2d-icon-mace.webp","motor-052/css/avatar2d-icon-pants-dark.webp","motor-052/css/avatar2d-icon-pants-sand.webp","motor-052/css/avatar2d-icon-pants.webp","motor-052/css/avatar2d-icon-ranger.webp","motor-052/css/avatar2d-icon-rapier.webp","motor-052/css/avatar2d-icon-shadow.webp","motor-052/css/avatar2d-icon-vest.webp"]);
const releaseURL=p=>new URL(/\.(js|css)$/.test(p)?p+'?v=06726':p,ROOT).href;
const urls = paths.map(releaseURL);
const index = urls[0];
const RELEASE_HASHES = {
 "index.html": "4a9a89829565603e0826e28c636d9a6dbe07e39f87c72b17d9853edda8d44b41",
 "offline.js": "a93099419e1f6afc6aebc406d6d99bc117c67dd49f80b635c7b1f47f48b003ed",
 "motor-052/js/boot.js": "a36a9e240c1652b12935e5422d53ae972bb4d7b48c8e1fde64232c299b1917ab",
 "motor-052/js/avatar-2d.js": "1e3048424a5d60ba4a9a83efac1db98465190208a1f65da3e48b7e118bc969b1",
 "motor-052/js/equipment.js": "48a30488a03da4c58e2d9441f9273c2d380a4371c31cfad7867b3eb104c49518",
 "motor-052/js/equipment-catalog.js": "6073e4f23ccfeda8f9131c6220cf66f919f40eba969d34d56a18576f72708179",
 "motor-052/js/core.js": "36f698ded7df67bc9b855963f677e2dcc11476b1e11abc45a7e0f67d809cc1a9",
 "motor-052/js/inventory-ui.js": "95db65cde5beea3e65930d7b5359d4ad76892c2d6a22361eda906813bd2f6fec",
 "motor-052/js/guild-chest.js": "b976353816283d290080159055ac2c673d300fa4293c4688def2237bc6edf299",
 "motor-052/css/base.css": "9df7caf37f264d26c0a742da9aa769171c5554e9f19a2b0711ecda4b5e3ae1e4",
 "motor-052/css/equipment-catalog.css": "238325b1b22395767b08ece1ac24e08ff96948460bab5c3bbddee822a0d01e05",
 "motor-052/css/avatar2d-elyndar-grip-v2.webp": "5f3dbd8b111248a399312d371b79b7868c8f740206cee37cc99895f1f05a27a1",
 "motor-052/css/avatar2d-elyndar-music.webp": "ccb13f455617b641ce52bd9f9817f15c5ca20ea79296e04ebf24e50d8a35b366",
 "motor-052/css/avatar2d-elyndar-wind.webp": "649676ffc81b0d64d2393ecd880f2b82a1632d8977f9a51d4e805a52dcb92b40",
 "motor-052/css/avatar2d-elyndar-swim-sword.webp": "936a851608c356397cdcee5b05d77a5d2be02c68566636c55568cfac89348b64",
 "motor-052/css/avatar2d-elyndar-vest.webp": "13fdc75af44bbbd985acecc824284195d25f7adc1da2f23ae3695fccd44f0186",
 "motor-052/css/avatar2d-elyndar-fitted24-body.webp": "954d1ea20028df4cd824af5fa06e8f7b429c6a7dcc92b02eb821d03068c75ade",
 "motor-052/css/avatar2d-elyndar-fitted24-vest.webp": "b2bf3b562c7d903b23427c441356cc9592bc9fbe0f04ad653bcc1cc17fb8db7e",
 "motor-052/css/avatar2d-elyndar-fitted24-pants.webp": "0983fc6edffcfa5113513cc00b48fafea95e5f36dff58f6f29ced2c8196a0c14",
 "motor-052/css/avatar2d-elyndar-fitted24-boots.webp": "a7fe1919b3f36f50d2e4b4eefd3b47c383c43dc73e5915f1b6ed141b3d9a313f",
 "motor-052/css/avatar2d-elyndar-fitted25-boots-dark.webp": "20fa86b56f18c906b98a02f32d4e00a8a9722e36ef3cf77865c96f428151922c",
 "motor-052/css/avatar2d-elyndar-fitted25-boots-tan.webp": "8d34179d65da89a4399b46dea59692ae9986b9a6fd3279dd9cebdc00c3549006",
 "motor-052/css/avatar2d-elyndar-fitted25-court.webp": "a053fe8d0bb7fe6d7c310b60a2963816234f07c5d656187e373a7d5f4f3ec04a",
 "motor-052/css/avatar2d-elyndar-fitted25-duelist.webp": "5528f501d932dd237d1d5a9fc8da03a63f0d26159aefbeef42dc3661d8ec0a89",
 "motor-052/css/avatar2d-elyndar-fitted25-leather.webp": "e54d131e49149b809b95c76f16d0063b1bf0e17ede2ee440de7de60db16a0cb1",
 "motor-052/css/avatar2d-elyndar-fitted25-pants-dark.webp": "d00b5cd2d93042e62f2e514732d0242780464758cfa1e36cd756b8ee7c577055",
 "motor-052/css/avatar2d-elyndar-fitted25-pants-sand.webp": "972f06c4aa3e98cf7eb7525b60e78bc57b4205c263517aaa6ff849dce02953a1",
 "motor-052/css/avatar2d-elyndar-fitted25-ranger.webp": "4776e823f5c38c88bd1200ea88349755c1fd9189a209d966f28fe00e9df7557b",
 "motor-052/css/avatar2d-elyndar-grip25.webp": "421c98b9bffe58c84199aca38a9dab09e92f5ac1da49ecb901cf5dc4d6b0ad41",
 "motor-052/css/avatar2d-weapon-dagger.webp": "180f2fa9ad6004b6c19c74603d099bea56c2b7227c0719151c127ca571d00753",
 "motor-052/css/avatar2d-weapon-mace.webp": "816a1515c4a7edeef4e13aaea863b367f66af0213b222526667bbdaebde0ea5a",
 "motor-052/css/avatar2d-weapon-rapier.webp": "5df7df8a721f8a194b9a2a26a91e56f0da66bb7155d85292f268b6a05b83bf97",
 "motor-052/css/avatar2d-icon-boots-dark.webp": "3e2cf9851974f1ea00f628e849585ded7ce14299b19ac46d69790b128b94305c",
 "motor-052/css/avatar2d-icon-boots-tan.webp": "87d1e0f437b94372a297422c74b953e03f621761b2012afdba6873c1d8883c1e",
 "motor-052/css/avatar2d-icon-boots.webp": "1055407b3f1e6acd7167cd219eb354d845067e6f0086e749d35d925d2e0b9d71",
 "motor-052/css/avatar2d-icon-court.webp": "e8b82a3d9b776071d6bafdfd32ece4da487045edce90166714eb37136164d318",
 "motor-052/css/avatar2d-icon-dagger.webp": "2891aeb2a9db9f75096f7cc431faec34fb0934f371cd7083689143d6eb6929e3",
 "motor-052/css/avatar2d-icon-duelist.webp": "41e43022b7cc8e1267528dfef7c352e85bcd9e96d1d0eae70c592711a40be8b3",
 "motor-052/css/avatar2d-icon-elf.webp": "22192991624ac8182f857ea371a70cf4b7fe432bf9f04ddf173b013afcfb41c5",
 "motor-052/css/avatar2d-icon-leather.webp": "1649d49f11bdb4285a99594e99bf3df98b0298a6809ba0a9d770e9e9605ecf68",
 "motor-052/css/avatar2d-icon-mace.webp": "244776554e9c06b3e24b97915c02bb4abc9248c04088b9569a185f6bc35604d3",
 "motor-052/css/avatar2d-icon-pants-dark.webp": "4707ad0f8b2b332a91438715d2e535888e3fb5b7456140629c828a4c2d446ee2",
 "motor-052/css/avatar2d-icon-pants-sand.webp": "754196194ded30d161354d8838beded3b621472fb93d02c5987ee74512a10795",
 "motor-052/css/avatar2d-icon-pants.webp": "811b5f921e821fcc6f37676e8273c9793c565a6e6b73d88a99a2b87bc11e8a39",
 "motor-052/css/avatar2d-icon-ranger.webp": "48cec347156ba650034677d76e02474b71840bb02dd8a0cc4e952758bd646ca2",
 "motor-052/css/avatar2d-icon-rapier.webp": "cac13c39ea5c60b7d5909c16ff4c255c860da52067c29c365c3e53de422d1366",
 "motor-052/css/avatar2d-icon-shadow.webp": "37a5067f9d811fd21a0dd53abb192bb0b695ff1bd17a4f4cdef90f2da52d7093",
 "motor-052/css/avatar2d-icon-vest.webp": "df9eee56a96f7494d754aa48aeb5e84ddd9ec30b6914293cba1fcaef02653204",
 "motor-052/css/guild-chest.css": "e2363f6ccd9d95162f5e4d03d3ff2be6e8c40cf1264024d58a0c5332df1b8757"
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

self.addEventListener('message',e=>{if(e.data?.type==='GRIMORIO_VERSION') e.ports[0]?.postMessage({version:'0.6.7.26',notes:["Corrigido o capacete que aparecia por trás das armas no painel de equipamento.","16 ícones próprios para as armas e roupas de Elyndar.","Ícones consistentes no equipamento, inventário, biblioteca e baú.","Dados, atributos, poses e regras de atribuição e depósito preservados."]});});
