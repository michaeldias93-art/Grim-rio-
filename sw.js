const CACHE = 'grimorio-shell-06730-vyne-focus-verified-v1';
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
paths.push(...["motor-052/css/avatar2d-vyne27-wand.webp","motor-052/css/avatar2d-vyne27-staff.webp","motor-052/css/avatar2d-vyne27-book.webp","motor-052/css/avatar2d-vyne27-orb.webp","motor-052/css/avatar2d-vyne27-ritual-dagger.webp","motor-052/css/avatar2d-vyne27-sceptre.webp","motor-052/css/avatar2d-vyne27-idle.webp","motor-052/css/avatar2d-vyne27-wand-book.webp","motor-052/css/avatar2d-vyne27-swim-navy.webp","motor-052/css/avatar2d-vyne27-skirt-long.webp","motor-052/css/avatar2d-vyne27-skirt-short.webp","motor-052/css/avatar2d-vyne27-trousers-travel.webp","motor-052/css/avatar2d-vyne27-trousers-court.webp","motor-052/css/avatar2d-vyne27-swim-green.webp","motor-052/css/avatar2d-vyne27-swim-red.webp","motor-052/css/avatar2d-vyne27-bikini-gold.webp","motor-052/css/avatar2d-vyne27-bikini-pearl.webp","motor-052/css/avatar2d-vyne27-under-navy.webp","motor-052/css/avatar2d-vyne27-under-red.webp","motor-052/css/avatar2d-vyne27-under-ivory.webp","motor-052/css/avatar2d-vyne27-profile.webp","motor-052/css/avatar2d-vyne27-bikini-navy.webp","motor-052/css/avatar2d-icon-vyne-wand.webp","motor-052/css/avatar2d-icon-vyne-staff.webp","motor-052/css/avatar2d-icon-vyne-book.webp","motor-052/css/avatar2d-icon-vyne-orb.webp","motor-052/css/avatar2d-icon-vyne-ritual-dagger.webp","motor-052/css/avatar2d-icon-vyne-sceptre.webp"]);
paths.push(...["motor-052/css/avatar2d-icon-vyne28-outfit-azure.webp","motor-052/css/avatar2d-icon-vyne28-outfit-burgundy.webp","motor-052/css/avatar2d-icon-vyne28-outfit-forest.webp","motor-052/css/avatar2d-icon-vyne28-outfit-ivory.webp","motor-052/css/avatar2d-icon-vyne28-outfit-violet.webp","motor-052/css/avatar2d-icon-vyne28-staff-flame.webp","motor-052/css/avatar2d-icon-vyne28-staff-frost.webp","motor-052/css/avatar2d-icon-vyne28-staff-moon.webp","motor-052/css/avatar2d-icon-vyne28-staff-nature.webp","motor-052/css/avatar2d-icon-vyne28-staff-stars.webp","motor-052/css/avatar2d-icon-vyne28-staff-void.webp","motor-052/css/avatar2d-vyne28-outfit-azure.webp","motor-052/css/avatar2d-vyne28-outfit-burgundy.webp","motor-052/css/avatar2d-vyne28-outfit-forest.webp","motor-052/css/avatar2d-vyne28-outfit-ivory.webp","motor-052/css/avatar2d-vyne28-outfit-violet.webp","motor-052/css/avatar2d-vyne28-staff-flame.webp","motor-052/css/avatar2d-vyne28-staff-frost.webp","motor-052/css/avatar2d-vyne28-staff-moon.webp","motor-052/css/avatar2d-vyne28-staff-nature.webp","motor-052/css/avatar2d-vyne28-staff-stars.webp","motor-052/css/avatar2d-vyne28-staff-void.webp"]);
paths.push(...["motor-052/css/avatar2d-icon-vyne29-feet-black.webp","motor-052/css/avatar2d-icon-vyne29-feet-brown.webp","motor-052/css/avatar2d-icon-vyne29-feet-green.webp","motor-052/css/avatar2d-icon-vyne29-legs-blue.webp","motor-052/css/avatar2d-icon-vyne29-legs-skirt-violet.webp","motor-052/css/avatar2d-icon-vyne29-legs-skirt-wine.webp","motor-052/css/avatar2d-icon-vyne29-legs-tan.webp","motor-052/css/avatar2d-icon-vyne29-top-burgundy.webp","motor-052/css/avatar2d-icon-vyne29-top-forest.webp","motor-052/css/avatar2d-icon-vyne29-top-ivory.webp","motor-052/css/avatar2d-vyne29-base.webp","motor-052/css/avatar2d-vyne29-feet-black.webp","motor-052/css/avatar2d-vyne29-feet-brown.webp","motor-052/css/avatar2d-vyne29-feet-green.webp","motor-052/css/avatar2d-vyne29-legs-blue.webp","motor-052/css/avatar2d-vyne29-legs-skirt-violet.webp","motor-052/css/avatar2d-vyne29-legs-skirt-wine.webp","motor-052/css/avatar2d-vyne29-legs-tan.webp","motor-052/css/avatar2d-vyne29-top-burgundy.webp","motor-052/css/avatar2d-vyne29-top-forest.webp","motor-052/css/avatar2d-vyne29-top-ivory.webp"]);
paths.push(...["motor-052/css/avatar2d-icon-vyne30-focus-book-ember.webp","motor-052/css/avatar2d-icon-vyne30-focus-book.webp","motor-052/css/avatar2d-icon-vyne30-focus-orb-moon.webp","motor-052/css/avatar2d-icon-vyne30-focus-orb.webp","motor-052/css/avatar2d-icon-vyne30-focus-ritual-dagger-ember.webp","motor-052/css/avatar2d-icon-vyne30-focus-ritual-dagger.webp","motor-052/css/avatar2d-icon-vyne30-focus-sceptre-moon.webp","motor-052/css/avatar2d-icon-vyne30-focus-sceptre.webp","motor-052/css/avatar2d-icon-vyne30-focus-wand-frost.webp","motor-052/css/avatar2d-icon-vyne30-focus-wand.webp","motor-052/css/avatar2d-vyne30-focus-book-ember.webp","motor-052/css/avatar2d-vyne30-focus-book.webp","motor-052/css/avatar2d-vyne30-focus-orb-moon.webp","motor-052/css/avatar2d-vyne30-focus-orb.webp","motor-052/css/avatar2d-vyne30-focus-ritual-dagger-ember.webp","motor-052/css/avatar2d-vyne30-focus-ritual-dagger.webp","motor-052/css/avatar2d-vyne30-focus-sceptre-moon.webp","motor-052/css/avatar2d-vyne30-focus-sceptre.webp","motor-052/css/avatar2d-vyne30-focus-wand-frost.webp","motor-052/css/avatar2d-vyne30-focus-wand.webp","motor-052/css/avatar2d-vyne30-left-azure.webp","motor-052/css/avatar2d-vyne30-left-burgundy.webp","motor-052/css/avatar2d-vyne30-left-forest.webp","motor-052/css/avatar2d-vyne30-left-ivory.webp","motor-052/css/avatar2d-vyne30-left-pieces.webp","motor-052/css/avatar2d-vyne30-left-violet.webp"]);
const releaseURL=p=>new URL(/\.(js|css)$/.test(p)?p+'?v=06730':p,ROOT).href;
const urls = paths.map(releaseURL);
const index = urls[0];
const RELEASE_HASHES = {
 "index.html": "7fecb39aff4e15936b04129a9a886ba944b03e32c1d618cec445c21249e7bce9",
 "offline.js": "04a40edad378c02a1611b4a923276884ac694c635ce3b07d05ed413b053493be",
 "motor-052/js/boot.js": "c104e16ea260ce0133c2deff08dc40b1cbb33ffa6c4771ed8a0141f36ee3fc0e",
 "motor-052/js/avatar-2d.js": "277b9f52b5d7362eb1c2db039872ee905163ddcd0234128cc8d8e04f942d9be6",
 "motor-052/js/equipment.js": "f81e8f79bf85cf2edfa2e1f7fe1738dd955d3e0bc9437d6ce240d2cc6030e181",
 "motor-052/js/equipment-catalog.js": "db024efe77ae69486e5431cc52747d02a1841f122d20398d05c61a8f0585a1e0",
 "motor-052/js/core.js": "36f698ded7df67bc9b855963f677e2dcc11476b1e11abc45a7e0f67d809cc1a9",
 "motor-052/js/inventory-ui.js": "95db65cde5beea3e65930d7b5359d4ad76892c2d6a22361eda906813bd2f6fec",
 "motor-052/js/guild-chest.js": "b976353816283d290080159055ac2c673d300fa4293c4688def2237bc6edf299",
 "motor-052/css/base.css": "b02cc2d6c49fc9193d33dd7ec751e808d457bc5528977f52fbba17e1a731d594",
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
 "motor-052/css/guild-chest.css": "e2363f6ccd9d95162f5e4d03d3ff2be6e8c40cf1264024d58a0c5332df1b8757",
 "motor-052/css/avatar2d-vyne27-wand.webp": "09d7b9b9990af60b520be84ebba8a3709232d8b4d74ca1d07d870ac1e84d938f",
 "motor-052/css/avatar2d-vyne27-staff.webp": "b6ad0c9ce6336355fb62ab7915610c19069963729c6b0a1469089712b506c97e",
 "motor-052/css/avatar2d-vyne27-book.webp": "61335a40ffae5cd4bb5297f814b26ef61ad6da03b6ec0ed7b473547a39e8440c",
 "motor-052/css/avatar2d-vyne27-orb.webp": "f140f26acf1e7afa9f0e857955c265bc3032561e51263576526aa65dde3b2095",
 "motor-052/css/avatar2d-vyne27-ritual-dagger.webp": "d6c562c8df06f324ee0e2ed599c6679fb35529dc2d29b90c013f2236c66174f4",
 "motor-052/css/avatar2d-vyne27-sceptre.webp": "836a0bac126daa90912835cb732867a13930b9817994b084ce958df5383ba74b",
 "motor-052/css/avatar2d-vyne27-idle.webp": "e52d5b11a68fe281a72d4aa8045fbd4bbf073f5639e8ef09675caf19b5b9961e",
 "motor-052/css/avatar2d-vyne27-wand-book.webp": "4740d5b3856b6a2e8c1ef62d1d56f69021c2fcc605347138b520aa639114056e",
 "motor-052/css/avatar2d-vyne27-swim-navy.webp": "f2a2896ce284be47888aff033af6468f768bfb01df3e6fe94df8dd92535475d4",
 "motor-052/css/avatar2d-vyne27-skirt-long.webp": "e4b5899d1aaad131ffa91f39f7236dabdf28174de287a7cfd87d3bf01ae23c19",
 "motor-052/css/avatar2d-vyne27-skirt-short.webp": "dc495de6bb99aa021e83f99c181716bdc95b04ae9953894913b231ce86595f2c",
 "motor-052/css/avatar2d-vyne27-trousers-travel.webp": "8a8807b8b620d60cfa9092f95fbafe316b64b7a5f929171d799de7e1150a5550",
 "motor-052/css/avatar2d-vyne27-trousers-court.webp": "4ff26c586462c42f22a7567672aa816f7234ac3ad58c4f7d7b38b261c72473e1",
 "motor-052/css/avatar2d-vyne27-swim-green.webp": "198c4ae14817ff955e28b0a76cd05cf40388ad55dc332e193f982766b5495c8a",
 "motor-052/css/avatar2d-vyne27-swim-red.webp": "1fb8d08884941b859e80ed995ea02d3bb91276c7af95e36e0624e75864cd44ef",
 "motor-052/css/avatar2d-vyne27-bikini-gold.webp": "9ed76e6765d575431e4e761e39fa20a65888b4414bd83b14909a57b6d1895dcf",
 "motor-052/css/avatar2d-vyne27-bikini-pearl.webp": "ada8aafb3613b5d1d948a3d58e38f21ce318b86fc0f2d293f29c046c777f9dcf",
 "motor-052/css/avatar2d-vyne27-under-navy.webp": "d67f5c152e2b61bf788386508c20fe631d9a4cfbf524682ba7a5c7286c6a56c3",
 "motor-052/css/avatar2d-vyne27-under-red.webp": "a492445ebf0985411548db57a01c863a9c1b210aa120b753f91305ed89ed1526",
 "motor-052/css/avatar2d-vyne27-under-ivory.webp": "5dfcdc7ea8d6de61fbc9eec1674dbdbc106c532ca03bba0385ce5b633b8cb949",
 "motor-052/css/avatar2d-vyne27-profile.webp": "b4e64cf481480f2977c7b3fca814ef4b948acf94f37e9c29437cac3251608cfc",
 "motor-052/css/avatar2d-vyne27-bikini-navy.webp": "70a120f3cdc6a0b51bcbcc10066c49143992f899e772897d9885fdb8de2f5413",
 "motor-052/css/avatar2d-icon-vyne-wand.webp": "6b352dd94dd04ade7ae45a2604aa02f72325089c2244669f2985c351dcb0e92a",
 "motor-052/css/avatar2d-icon-vyne-staff.webp": "03f678178e153652c3d143be6a22b8864e38098c3503b3b3048c1de3e3dbe118",
 "motor-052/css/avatar2d-icon-vyne-book.webp": "6e7233680fb3496f1d9317ffb2c600a8d82a047fe7a47c50a9dacb8b13d0eecc",
 "motor-052/css/avatar2d-icon-vyne-orb.webp": "ba57b92019e71272d495e1d2fa394489f8f7781db3b9b1f5f7efd3b8396d095d",
 "motor-052/css/avatar2d-icon-vyne-ritual-dagger.webp": "58a698bcddaeb4416f72380aa61a1a865a3ea16346152b9c5caedf83fb6d8b83",
 "motor-052/css/avatar2d-icon-vyne-sceptre.webp": "f7f29c0f20784fe6c6d3f33958ed33da4b20995d19cdf74d402ff42ff8f235e9",
 "motor-052/css/avatar2d-icon-vyne28-outfit-azure.webp": "ac6f9c0ef8208a8885dbd36df05775563f7dbee754c5f1afa0b61d26e7b56fc9",
 "motor-052/css/avatar2d-icon-vyne28-outfit-burgundy.webp": "647feeed58bf065e83400d3a125267ba9cafaa6a4a6ae675eeb1a8975c7aa417",
 "motor-052/css/avatar2d-icon-vyne28-outfit-forest.webp": "13fd0a5f6deff4c164ddfe10b9a8a17b1ca26f73dafb4212e6737a7992c3f64e",
 "motor-052/css/avatar2d-icon-vyne28-outfit-ivory.webp": "9e608c51fb9296fa72bb72431127ee612a7f38029678ead79446eb16bf2bb642",
 "motor-052/css/avatar2d-icon-vyne28-outfit-violet.webp": "f7707e1a28aebcda277f68d887066471bb6f77032643ead2761fd9933cebcde7",
 "motor-052/css/avatar2d-icon-vyne28-staff-flame.webp": "088aa3daef994334f96dc7fe93bf866e778cf8b790142f23fe9abe7591d5ed2c",
 "motor-052/css/avatar2d-icon-vyne28-staff-frost.webp": "9d423b67647da043ebe47b3d18b03bd6b5749963be5310f1e9c67ccb86399f39",
 "motor-052/css/avatar2d-icon-vyne28-staff-moon.webp": "becfd4093f2f6333fcca0ccfbe494470a771af1b9a7fb4ac1cddd1602430344b",
 "motor-052/css/avatar2d-icon-vyne28-staff-nature.webp": "cd7ad1933bd41a6a5b4918f9124820d97e9612a1769c7368750a58cdf4623648",
 "motor-052/css/avatar2d-icon-vyne28-staff-stars.webp": "bfb0c86cfdc82f1a4ea1068e3ab0f17dc981a7744e4421592677c4d12884bfd6",
 "motor-052/css/avatar2d-icon-vyne28-staff-void.webp": "f7cbfbf6109c780760db57b90a64bc7e30c4be6bc3df421357b91035f4ce40e8",
 "motor-052/css/avatar2d-vyne28-outfit-azure.webp": "4e1177cd7710750e348a5e7b5c9e5c45f3cf5a0333091dbf464834a792adef6c",
 "motor-052/css/avatar2d-vyne28-outfit-burgundy.webp": "2c6569d260043ef52b70ea120a0cfe5233147038655a026e21df5aa74e7c9987",
 "motor-052/css/avatar2d-vyne28-outfit-forest.webp": "9702c61e8cfaf831c25c9385c9c1b5cae5773f383ffa392d4337a4f8173f40ae",
 "motor-052/css/avatar2d-vyne28-outfit-ivory.webp": "18da96bcafc95a855f72eb85be4991d6451c2081d7f37a8045454c467c642d77",
 "motor-052/css/avatar2d-vyne28-outfit-violet.webp": "784fa6020d7038647acb6c55543a4dba2c92482a7e4d7b8eadc39f24cf5ee4b3",
 "motor-052/css/avatar2d-vyne28-staff-flame.webp": "226b07a7f0c2577719a906dd3462fcd10b99b11310f14e3dc640b7974fb3f8e0",
 "motor-052/css/avatar2d-vyne28-staff-frost.webp": "de66215e1091ef9e9bd1d4a050a5073b3152771f9f733b44cecd321a433ac61e",
 "motor-052/css/avatar2d-vyne28-staff-moon.webp": "b07a2713707fc1e8d954e140e1942988d8112c00806206ca2100d5601742ca1a",
 "motor-052/css/avatar2d-vyne28-staff-nature.webp": "ba6bc3b1b17dd6119d6ddd94ec3ebc7be5897474a779fb15c58e56e46a47f2af",
 "motor-052/css/avatar2d-vyne28-staff-stars.webp": "3f400b3e0da695514b07ab3f4b19b50b09375a0efae9371797c4c72dcdcda7d8",
 "motor-052/css/avatar2d-vyne28-staff-void.webp": "ff30498c65c91059460a2335a7af5beb2539f6d4590f9b1f9d3d3fb586381f03",
 "motor-052/css/avatar2d-icon-vyne29-feet-black.webp": "df42a476bfbcbcc54b2c264288d8131166072c3baf406a842c03e4767326740b",
 "motor-052/css/avatar2d-icon-vyne29-feet-brown.webp": "7b9818bff330d4ff426c48944d3ebdf24e89f68de872355f0107b7055918abcd",
 "motor-052/css/avatar2d-icon-vyne29-feet-green.webp": "9f6b039e03f4a83db530b1b5d5498ac4e1ea4f57c51b826dd17920975d293988",
 "motor-052/css/avatar2d-icon-vyne29-legs-blue.webp": "0f1fab5e5a07570326028a5c061897b525a0d0b95fea861eef6ba9db7b7df444",
 "motor-052/css/avatar2d-icon-vyne29-legs-skirt-violet.webp": "aa7a8d4def5e59f575e084be53a30e1f4bfdfc305ffbe7b2633ce75c779e3576",
 "motor-052/css/avatar2d-icon-vyne29-legs-skirt-wine.webp": "f48ac38113f6f792f26967aaa845acb4342ee0dbb33c0b36bbceba3a49e71e2d",
 "motor-052/css/avatar2d-icon-vyne29-legs-tan.webp": "113e7016fec42a6fd41a7f22fd3bdf0a45d4571b6e7408240690375755259240",
 "motor-052/css/avatar2d-icon-vyne29-top-burgundy.webp": "8945434612a7a7d9e6057afff7b9243143641b4e6491216b4699517f0dbd38ca",
 "motor-052/css/avatar2d-icon-vyne29-top-forest.webp": "fad42c5127b9ad4f80ab88753ec2f43169135898d142a153a9282fb51a808fee",
 "motor-052/css/avatar2d-icon-vyne29-top-ivory.webp": "3d154c822ea78520470089f150be7cf1caa6d54cf2d73be3c05b81727a342330",
 "motor-052/css/avatar2d-vyne29-base.webp": "f56da315c2aaac7aedb38644f28a9802961c5c32668b40cc3064bd33077f1daa",
 "motor-052/css/avatar2d-vyne29-feet-black.webp": "b19100e3fc39a7f049b7db0862b705676ecf8a2aa9e13a808dc495c5f52fa1ec",
 "motor-052/css/avatar2d-vyne29-feet-brown.webp": "704ee15dcfb56ce0a5e1878fcfecc745f4c5a46182153cfaedbdab9113185d46",
 "motor-052/css/avatar2d-vyne29-feet-green.webp": "174cc1087dc35cd53c67809db29ae9ddeecf6dd7c3a3a025606e36d9df743aa1",
 "motor-052/css/avatar2d-vyne29-legs-blue.webp": "a7eb06b534a29aa96f8f23a201d56dc9b9cd0fc7f143a52d4d108a4fc7163be2",
 "motor-052/css/avatar2d-vyne29-legs-skirt-violet.webp": "bda9533b331daa7922e846d37918839be6e383f5a20dcaa442a28f0656ad7794",
 "motor-052/css/avatar2d-vyne29-legs-skirt-wine.webp": "f5a51ad1150fb3a4506fa745cadc27a51338d4d673df8c5eb0432a6bb71d077c",
 "motor-052/css/avatar2d-vyne29-legs-tan.webp": "c40ea0e2369350bcf35d48d351d311c334e0d61ade3d143d738edfe9d1de6d88",
 "motor-052/css/avatar2d-vyne29-top-burgundy.webp": "983624cc7cc552671950f6d9b7a35efdb1f3a4b5373f7de497f93b51490e2598",
 "motor-052/css/avatar2d-vyne29-top-forest.webp": "3ad9d8a347b435284effb607925b1eca1a47fd90875494a694178f7fbe586a0f",
 "motor-052/css/avatar2d-vyne29-top-ivory.webp": "9e6044f69c29b1771ad8244525f83a3f1b478fb19e4b2f384da16c62145e2364",
 "motor-052/css/avatar2d-icon-vyne30-focus-book-ember.webp": "54e326154cf6e244c2cbde591a4c3d37530eebec03770ff79a0d4e1497d754c0",
 "motor-052/css/avatar2d-icon-vyne30-focus-book.webp": "ede218f69dfdf94df99a657d2c8d7178c0df8ff4e49f2e1dbba0bab3609f4baf",
 "motor-052/css/avatar2d-icon-vyne30-focus-orb-moon.webp": "ac1f6f9ed8f76c160608597914d5b5897d2d3c916fa6d074c367dd45edfe4a5c",
 "motor-052/css/avatar2d-icon-vyne30-focus-orb.webp": "a5bd6928271062f18b53674cb08beb02f927055932fdd8a8e3286bafb4cb6d50",
 "motor-052/css/avatar2d-icon-vyne30-focus-ritual-dagger-ember.webp": "03069b4d119fb1c58cb509c94a9524adf18898feefcb6046376fd2e9378e7474",
 "motor-052/css/avatar2d-icon-vyne30-focus-ritual-dagger.webp": "34c5ffce165c5f9fef31830c45c4726804a8d6ac8f3f8487e5dfbd4829cb1d4b",
 "motor-052/css/avatar2d-icon-vyne30-focus-sceptre-moon.webp": "773a366f66c14336b7e82051fb822d3795ce9dc6e69b0b8f3f101062893ef423",
 "motor-052/css/avatar2d-icon-vyne30-focus-sceptre.webp": "432f96af3ace58415b135c62273a539d47d06d8f34098401a94451e355987726",
 "motor-052/css/avatar2d-icon-vyne30-focus-wand-frost.webp": "92f2852c77e30c4b75dff89aaad305e2c77c9430c9b4082a0f1fb074cf3c1304",
 "motor-052/css/avatar2d-icon-vyne30-focus-wand.webp": "cdb3ffde5841912f1105251eab07350a4966aa7eac3e362bee95f05ab8cf9154",
 "motor-052/css/avatar2d-vyne30-focus-book-ember.webp": "32d7ac0cfcc1c014f184fda0c44d2b1634b6ae205240aa1710b59756ec7debc0",
 "motor-052/css/avatar2d-vyne30-focus-book.webp": "ef2c780fbc8c6364634219f2e7aab9d4f840715c0349b489df4a4417d0830dd7",
 "motor-052/css/avatar2d-vyne30-focus-orb-moon.webp": "a60b37a565863adaf667e221b2f1fa5d7802640e19c3cc9c60e04e2ceec3f182",
 "motor-052/css/avatar2d-vyne30-focus-orb.webp": "11c1325e2013844b58bfdb9a34ae4982c9c4cb204e33b1953614f91604008884",
 "motor-052/css/avatar2d-vyne30-focus-ritual-dagger-ember.webp": "205338e612f1eba9db6af55652ec764953b96addb57ea250730ae2263471d91b",
 "motor-052/css/avatar2d-vyne30-focus-ritual-dagger.webp": "69e4dc063b91f721878d693a64f81009558a1f07d14f68d85024eeaa4eec98e1",
 "motor-052/css/avatar2d-vyne30-focus-sceptre-moon.webp": "d23fa0a7ef3bb7c13528b27ca8f5d955080043727c0ce4907ed5890850575412",
 "motor-052/css/avatar2d-vyne30-focus-sceptre.webp": "509abebe6b4721d3a889ff39da098289e5d986c577755e99fbbb12bb7262f58d",
 "motor-052/css/avatar2d-vyne30-focus-wand-frost.webp": "0892d80f2cf2aa78d77b3f15ff5166a0ac87da694b52c8c9d3ac1b965783b563",
 "motor-052/css/avatar2d-vyne30-focus-wand.webp": "24f17b3edceb5c584d640fc7f657ccc8cb15948a67246c5e6f0c5ea094b19854",
 "motor-052/css/avatar2d-vyne30-left-azure.webp": "668f5a6e820cd349c13c1ed7d72f7b8ff493b2678dddffa058782416eb99de44",
 "motor-052/css/avatar2d-vyne30-left-burgundy.webp": "2f5f5578abf2135b42d41a74709b20833352fe9d4c621e59296e6bb90c435b12",
 "motor-052/css/avatar2d-vyne30-left-forest.webp": "696a4025a4c99f7c52c5b6762a26d356d67588724d870238aec7e2deb0477984",
 "motor-052/css/avatar2d-vyne30-left-ivory.webp": "3280ee3568c111e48b43b0c38a75ce9fe24a82d01208fc27348b0c4042bcffc7",
 "motor-052/css/avatar2d-vyne30-left-pieces.webp": "fc986f37d1212462576bff2f0e3af342b24a9f712430ff3229d4ed60eba36d59",
 "motor-052/css/avatar2d-vyne30-left-violet.webp": "1271c4b92cb9dc1a64ba6ff2f297bd83119c18a0fad46d9c63615d7e16ff818f"
};
// Download and verify in small groups: never activate a partially downloaded release.
const hexHash=async response=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',await response.arrayBuffer())),b=>b.toString(16).padStart(2,'0')).join('');
async function prepareFile(cache,path){
 const key=releaseURL(path), expected=RELEASE_HASHES[path];
 let last;
 for(let attempt=0;attempt<3;attempt++){
  try{
   const url=new URL(key);
   if(attempt)url.searchParams.set('grim_retry',Date.now()+'-'+attempt);
   const response=await fetch(new Request(url.href,{cache:'reload'}));
   if(!response.ok)throw Error('HTTP '+response.status);
   if(expected && await hexHash(response.clone())!==expected)throw Error('conteúdo diferente da versão 0.6.7.30');
   if(/\.webp$/.test(path) && /text\/html/i.test(response.headers.get('content-type')||''))throw Error('imagem não encontrada');
   await cache.put(key,response);
   return;
  }catch(error){last=error;}
 }
 throw Error(path+': '+(last?.message||last));
}
self.addEventListener('install', event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  try{
   // Avoid a burst of 312 simultaneous downloads.
   for(let i=0;i<paths.length;i+=6){
    const results=await Promise.allSettled(paths.slice(i,i+6).map(p=>prepareFile(cache,p)));
    const failure=results.find(r=>r.status==='rejected');
    if(failure)throw failure.reason;
   }
  }catch(error){
   console.error('Grimório — preparação da versão 0.6.7.30:',error);
   await caches.delete(CACHE);
   try{for(const client of await self.clients.matchAll({includeUncontrolled:true,type:'window'}))client.postMessage({type:'GRIMORIO_UPDATE_ERROR',message:String(error.message||error)});}catch(_){}
   throw error;
  }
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

self.addEventListener('message',e=>{if(e.data?.type==='GRIMORIO_VERSION') e.ports[0]?.postMessage({version:'0.6.7.30',notes:["Vyne: varinhas, cetros, adagas rituais, grimórios e orbes em camadas com encaixe nas mãos.","Cinco novos modelos com ícones próprios; combinação de arma mágica na direita e grimório/orbe na esquerda.","As dez peças individuais e os cinco trajes completos continuam compatíveis. O DM atribui os artigos, sem recompensa automática.","3D continua desativado; dados dos aventureiros preservados."]});});
