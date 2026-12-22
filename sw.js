const CACHE = 'grimorio-shell-06734-barril-modular-verified-v1';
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
paths.push(...["motor-052/css/avatar2d-barril31-art-dragon-shield.webp","motor-052/css/avatar2d-barril31-art-ember-book.webp","motor-052/css/avatar2d-barril31-art-ember-orb.webp","motor-052/css/avatar2d-barril31-art-ember-staff.webp","motor-052/css/avatar2d-barril31-art-obsidian-dagger.webp","motor-052/css/avatar2d-barril31-art-pact-blade.webp","motor-052/css/avatar2d-barril31-art-pact-sceptre.webp","motor-052/css/avatar2d-barril31-piece-feet-black.webp","motor-052/css/avatar2d-barril31-piece-feet-bronze.webp","motor-052/css/avatar2d-barril31-piece-feet-ruby.webp","motor-052/css/avatar2d-barril31-piece-legs-black.webp","motor-052/css/avatar2d-barril31-piece-legs-brown.webp","motor-052/css/avatar2d-barril31-piece-legs-ruby.webp","motor-052/css/avatar2d-barril31-piece-top-pact.webp","motor-052/css/avatar2d-barril31-piece-top-scale.webp","motor-052/css/avatar2d-barril31-piece-top-travel.webp","motor-052/css/avatar2d-barril31-pieces-palm.webp","motor-052/css/avatar2d-barril31-warlock-palm.webp","motor-052/css/avatar2d-icon-barril31-dragon-shield.webp","motor-052/css/avatar2d-icon-barril31-ember-book.webp","motor-052/css/avatar2d-icon-barril31-ember-orb.webp","motor-052/css/avatar2d-icon-barril31-ember-staff.webp","motor-052/css/avatar2d-icon-barril31-feet-black.webp","motor-052/css/avatar2d-icon-barril31-feet-bronze.webp","motor-052/css/avatar2d-icon-barril31-feet-ruby.webp","motor-052/css/avatar2d-icon-barril31-legs-black.webp","motor-052/css/avatar2d-icon-barril31-legs-brown.webp","motor-052/css/avatar2d-icon-barril31-legs-ruby.webp","motor-052/css/avatar2d-icon-barril31-obsidian-dagger.webp","motor-052/css/avatar2d-icon-barril31-pact-blade.webp","motor-052/css/avatar2d-icon-barril31-pact-sceptre.webp","motor-052/css/avatar2d-icon-barril31-top-pact.webp","motor-052/css/avatar2d-icon-barril31-top-scale.webp","motor-052/css/avatar2d-icon-barril31-top-travel.webp"]);
paths.push(...["motor-052/css/avatar2d-barril32-piece-feet-black.webp","motor-052/css/avatar2d-barril32-piece-feet-bronze.webp","motor-052/css/avatar2d-barril32-piece-feet-ruby.webp","motor-052/css/avatar2d-barril32-piece-legs-black.webp","motor-052/css/avatar2d-barril32-piece-legs-brown.webp","motor-052/css/avatar2d-barril32-piece-legs-ruby.webp","motor-052/css/avatar2d-barril32-piece-steel.webp","motor-052/css/avatar2d-barril32-piece-top-pact.webp","motor-052/css/avatar2d-barril32-piece-top-scale.webp","motor-052/css/avatar2d-barril32-piece-top-travel.webp","motor-052/css/avatar2d-barril32-pieces-grip.webp","motor-052/css/avatar2d-barril32-pieces-hand-left.webp","motor-052/css/avatar2d-barril32-pieces-hand-palm.webp","motor-052/css/avatar2d-barril32-pieces-hand-right.webp","motor-052/css/avatar2d-barril32-pieces-palm.webp","motor-052/css/avatar2d-barril32-rest-steel.webp","motor-052/css/avatar2d-barril32-warlock-grip.webp","motor-052/css/avatar2d-barril32-warlock-hand-left.webp","motor-052/css/avatar2d-barril32-warlock-hand-palm.webp","motor-052/css/avatar2d-barril32-warlock-hand-right.webp","motor-052/css/avatar2d-barril32-warlock-palm.webp"]);
paths.push(...["motor-052/css/avatar2d-barril33-greatsword.webp","motor-052/css/avatar2d-barril33-piece-feet-black.webp","motor-052/css/avatar2d-barril33-piece-feet-bronze.webp","motor-052/css/avatar2d-barril33-piece-feet-ruby.webp","motor-052/css/avatar2d-barril33-piece-legs-black.webp","motor-052/css/avatar2d-barril33-piece-legs-brown.webp","motor-052/css/avatar2d-barril33-piece-legs-ruby.webp","motor-052/css/avatar2d-barril33-piece-steel.webp","motor-052/css/avatar2d-barril33-piece-top-pact.webp","motor-052/css/avatar2d-barril33-piece-top-scale.webp","motor-052/css/avatar2d-barril33-piece-top-travel.webp","motor-052/css/avatar2d-barril33-pieces-arms.webp","motor-052/css/avatar2d-barril33-pieces-base.webp","motor-052/css/avatar2d-barril33-pieces-hands.webp","motor-052/css/avatar2d-barril33-warlock-base.webp","motor-052/css/avatar2d-barril33-warlock-hands.webp","motor-052/css/avatar2d-icon-barril33-greatsword.webp"]);
paths.push(...["motor-052/css/avatar2d-icon-barril34-ashes-sword.webp","motor-052/css/avatar2d-barril34-art-ashes-sword.webp","motor-052/css/avatar2d-icon-barril34-round-dragon-shield.webp","motor-052/css/avatar2d-barril34-art-round-dragon-shield.webp","motor-052/css/avatar2d-icon-barril34-frost-greatsword.webp","motor-052/css/avatar2d-barril34-art-frost-greatsword.webp","motor-052/css/avatar2d-icon-barril34-amethyst-staff.webp","motor-052/css/avatar2d-barril34-art-amethyst-staff.webp","motor-052/css/avatar2d-icon-barril34-emerald-grimoire.webp","motor-052/css/avatar2d-barril34-art-emerald-grimoire.webp","motor-052/css/avatar2d-icon-barril34-turquoise-sceptre.webp","motor-052/css/avatar2d-barril34-art-turquoise-sceptre.webp","motor-052/css/avatar2d-icon-barril34-amber-orb.webp","motor-052/css/avatar2d-barril34-art-amber-orb.webp","motor-052/css/avatar2d-icon-barril34-explorer-top.webp","motor-052/css/avatar2d-icon-barril34-noble-top.webp","motor-052/css/avatar2d-icon-barril34-hunter-top.webp","motor-052/css/avatar2d-icon-barril34-obsidian-top.webp","motor-052/css/avatar2d-icon-barril34-astral-top.webp","motor-052/css/avatar2d-icon-barril34-tavern-top.webp","motor-052/css/avatar2d-icon-barril34-explorer-legs.webp","motor-052/css/avatar2d-icon-barril34-noble-legs.webp","motor-052/css/avatar2d-icon-barril34-hunter-legs.webp","motor-052/css/avatar2d-icon-barril34-obsidian-legs.webp","motor-052/css/avatar2d-icon-barril34-astral-legs.webp","motor-052/css/avatar2d-icon-barril34-tavern-legs.webp","motor-052/css/avatar2d-icon-barril34-explorer-feet.webp","motor-052/css/avatar2d-icon-barril34-noble-feet.webp","motor-052/css/avatar2d-icon-barril34-hunter-feet.webp","motor-052/css/avatar2d-icon-barril34-obsidian-feet.webp","motor-052/css/avatar2d-icon-barril34-astral-feet.webp","motor-052/css/avatar2d-icon-barril34-tavern-feet.webp","motor-052/css/avatar2d-barril34-grip-base.webp","motor-052/css/avatar2d-barril34-grip-explorer-top.webp","motor-052/css/avatar2d-barril34-grip-noble-top.webp","motor-052/css/avatar2d-barril34-grip-hunter-top.webp","motor-052/css/avatar2d-barril34-grip-obsidian-top.webp","motor-052/css/avatar2d-barril34-grip-astral-top.webp","motor-052/css/avatar2d-barril34-grip-tavern-top.webp","motor-052/css/avatar2d-barril34-grip-explorer-legs.webp","motor-052/css/avatar2d-barril34-grip-noble-legs.webp","motor-052/css/avatar2d-barril34-grip-hunter-legs.webp","motor-052/css/avatar2d-barril34-grip-obsidian-legs.webp","motor-052/css/avatar2d-barril34-grip-astral-legs.webp","motor-052/css/avatar2d-barril34-grip-tavern-legs.webp","motor-052/css/avatar2d-barril34-grip-explorer-feet.webp","motor-052/css/avatar2d-barril34-grip-noble-feet.webp","motor-052/css/avatar2d-barril34-grip-hunter-feet.webp","motor-052/css/avatar2d-barril34-grip-obsidian-feet.webp","motor-052/css/avatar2d-barril34-grip-astral-feet.webp","motor-052/css/avatar2d-barril34-grip-tavern-feet.webp","motor-052/css/avatar2d-barril34-grip-top-pact.webp","motor-052/css/avatar2d-barril34-grip-top-travel.webp","motor-052/css/avatar2d-barril34-grip-top-scale.webp","motor-052/css/avatar2d-barril34-grip-legs-black.webp","motor-052/css/avatar2d-barril34-grip-legs-brown.webp","motor-052/css/avatar2d-barril34-grip-legs-ruby.webp","motor-052/css/avatar2d-barril34-grip-feet-black.webp","motor-052/css/avatar2d-barril34-grip-feet-bronze.webp","motor-052/css/avatar2d-barril34-grip-feet-ruby.webp","motor-052/css/avatar2d-barril34-grip-steel.webp","motor-052/css/avatar2d-barril34-grip-hand-right.webp","motor-052/css/avatar2d-barril34-grip-hand-left.webp","motor-052/css/avatar2d-barril34-palm-base.webp","motor-052/css/avatar2d-barril34-palm-explorer-top.webp","motor-052/css/avatar2d-barril34-palm-noble-top.webp","motor-052/css/avatar2d-barril34-palm-hunter-top.webp","motor-052/css/avatar2d-barril34-palm-obsidian-top.webp","motor-052/css/avatar2d-barril34-palm-astral-top.webp","motor-052/css/avatar2d-barril34-palm-tavern-top.webp","motor-052/css/avatar2d-barril34-palm-explorer-legs.webp","motor-052/css/avatar2d-barril34-palm-noble-legs.webp","motor-052/css/avatar2d-barril34-palm-hunter-legs.webp","motor-052/css/avatar2d-barril34-palm-obsidian-legs.webp","motor-052/css/avatar2d-barril34-palm-astral-legs.webp","motor-052/css/avatar2d-barril34-palm-tavern-legs.webp","motor-052/css/avatar2d-barril34-palm-explorer-feet.webp","motor-052/css/avatar2d-barril34-palm-noble-feet.webp","motor-052/css/avatar2d-barril34-palm-hunter-feet.webp","motor-052/css/avatar2d-barril34-palm-obsidian-feet.webp","motor-052/css/avatar2d-barril34-palm-astral-feet.webp","motor-052/css/avatar2d-barril34-palm-tavern-feet.webp","motor-052/css/avatar2d-barril34-palm-top-pact.webp","motor-052/css/avatar2d-barril34-palm-top-travel.webp","motor-052/css/avatar2d-barril34-palm-top-scale.webp","motor-052/css/avatar2d-barril34-palm-legs-black.webp","motor-052/css/avatar2d-barril34-palm-legs-brown.webp","motor-052/css/avatar2d-barril34-palm-legs-ruby.webp","motor-052/css/avatar2d-barril34-palm-feet-black.webp","motor-052/css/avatar2d-barril34-palm-feet-bronze.webp","motor-052/css/avatar2d-barril34-palm-feet-ruby.webp","motor-052/css/avatar2d-barril34-palm-steel.webp","motor-052/css/avatar2d-barril34-palm-hand-right.webp","motor-052/css/avatar2d-barril34-palm-hand-left.webp","motor-052/css/avatar2d-barril34-rest-base.webp","motor-052/css/avatar2d-barril34-rest-explorer-top.webp","motor-052/css/avatar2d-barril34-rest-noble-top.webp","motor-052/css/avatar2d-barril34-rest-hunter-top.webp","motor-052/css/avatar2d-barril34-rest-obsidian-top.webp","motor-052/css/avatar2d-barril34-rest-astral-top.webp","motor-052/css/avatar2d-barril34-rest-tavern-top.webp","motor-052/css/avatar2d-barril34-rest-explorer-legs.webp","motor-052/css/avatar2d-barril34-rest-noble-legs.webp","motor-052/css/avatar2d-barril34-rest-hunter-legs.webp","motor-052/css/avatar2d-barril34-rest-obsidian-legs.webp","motor-052/css/avatar2d-barril34-rest-astral-legs.webp","motor-052/css/avatar2d-barril34-rest-tavern-legs.webp","motor-052/css/avatar2d-barril34-rest-explorer-feet.webp","motor-052/css/avatar2d-barril34-rest-noble-feet.webp","motor-052/css/avatar2d-barril34-rest-hunter-feet.webp","motor-052/css/avatar2d-barril34-rest-obsidian-feet.webp","motor-052/css/avatar2d-barril34-rest-astral-feet.webp","motor-052/css/avatar2d-barril34-rest-tavern-feet.webp","motor-052/css/avatar2d-barril34-rest-top-pact.webp","motor-052/css/avatar2d-barril34-rest-top-travel.webp","motor-052/css/avatar2d-barril34-rest-top-scale.webp","motor-052/css/avatar2d-barril34-rest-legs-black.webp","motor-052/css/avatar2d-barril34-rest-legs-brown.webp","motor-052/css/avatar2d-barril34-rest-legs-ruby.webp","motor-052/css/avatar2d-barril34-rest-feet-black.webp","motor-052/css/avatar2d-barril34-rest-feet-bronze.webp","motor-052/css/avatar2d-barril34-rest-feet-ruby.webp","motor-052/css/avatar2d-barril34-rest-steel.webp","motor-052/css/avatar2d-barril34-two-base.webp","motor-052/css/avatar2d-barril34-two-explorer-top.webp","motor-052/css/avatar2d-barril34-two-noble-top.webp","motor-052/css/avatar2d-barril34-two-hunter-top.webp","motor-052/css/avatar2d-barril34-two-obsidian-top.webp","motor-052/css/avatar2d-barril34-two-astral-top.webp","motor-052/css/avatar2d-barril34-two-tavern-top.webp","motor-052/css/avatar2d-barril34-two-explorer-legs.webp","motor-052/css/avatar2d-barril34-two-noble-legs.webp","motor-052/css/avatar2d-barril34-two-hunter-legs.webp","motor-052/css/avatar2d-barril34-two-obsidian-legs.webp","motor-052/css/avatar2d-barril34-two-astral-legs.webp","motor-052/css/avatar2d-barril34-two-tavern-legs.webp","motor-052/css/avatar2d-barril34-two-explorer-feet.webp","motor-052/css/avatar2d-barril34-two-noble-feet.webp","motor-052/css/avatar2d-barril34-two-hunter-feet.webp","motor-052/css/avatar2d-barril34-two-obsidian-feet.webp","motor-052/css/avatar2d-barril34-two-astral-feet.webp","motor-052/css/avatar2d-barril34-two-tavern-feet.webp","motor-052/css/avatar2d-barril34-two-top-pact.webp","motor-052/css/avatar2d-barril34-two-top-travel.webp","motor-052/css/avatar2d-barril34-two-top-scale.webp","motor-052/css/avatar2d-barril34-two-legs-black.webp","motor-052/css/avatar2d-barril34-two-legs-brown.webp","motor-052/css/avatar2d-barril34-two-legs-ruby.webp","motor-052/css/avatar2d-barril34-two-feet-black.webp","motor-052/css/avatar2d-barril34-two-feet-bronze.webp","motor-052/css/avatar2d-barril34-two-feet-ruby.webp","motor-052/css/avatar2d-barril34-two-steel.webp","motor-052/css/avatar2d-barril34-two-hands.webp"]);
const releaseURL=p=>new URL(/\.(js|css)$/.test(p)?p+'?v=06734':p,ROOT).href;
const urls = paths.map(releaseURL);
const index = urls[0];
const RELEASE_HASHES = {
 "index.html": "60d56f63c9a2ba4cb6bcc6e68f2c715ad66591ba3a86219f182ffd8d2d8a5fec",
 "offline.js": "826a430376386c79d15142edb47eec1e9029d796fb45a7c894fe25da7b2b740b",
 "motor-052/js/boot.js": "7c84aebc6951953f7f5ea4d5c78fc89a810211fb8ab6aa07fbf006ec6bcdf4a7",
 "motor-052/js/avatar-2d.js": "6e538daaa20053ae5e8bf03c2acbfa4bab1f933f21e1a0691af169aa9f904ad2",
 "motor-052/js/equipment.js": "65fbc897655daf1deb623ee86fdb8a476e56266c6b2e2f30cbd137ee89b24fe3",
 "motor-052/js/equipment-catalog.js": "08ef8e362e8886400b9695bd8dfb43cfa0e89e7cbb0435c10ff2e0cb100ba51e",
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
 "motor-052/css/avatar2d-vyne30-left-violet.webp": "1271c4b92cb9dc1a64ba6ff2f297bd83119c18a0fad46d9c63615d7e16ff818f",
 "motor-052/css/avatar2d-barril31-art-dragon-shield.webp": "a9b015bfd2d11fb2101c31d517069f93d884b4782f053c98ecbc4e293a71e660",
 "motor-052/css/avatar2d-barril31-art-ember-book.webp": "aa157245b1699926da6e1424f1855a7f2717ae20f6ca8867488f9de0792a2e53",
 "motor-052/css/avatar2d-barril31-art-ember-orb.webp": "fcedb583aad0e48ff5426e1563eef026b8142a6b4b313149c0338e74facd8c52",
 "motor-052/css/avatar2d-barril31-art-ember-staff.webp": "74444077b462efb4b74b86868e45751a53a2c120c322f8949693e058fd1bde69",
 "motor-052/css/avatar2d-barril31-art-obsidian-dagger.webp": "90d44c1e7707bf1bb468b9542275cc7a6ff4182b96fe7235de209c4a776aa61a",
 "motor-052/css/avatar2d-barril31-art-pact-blade.webp": "c59f825ac5808b1da8171521f38de41601ee870e648236ac7d3267680833301f",
 "motor-052/css/avatar2d-barril31-art-pact-sceptre.webp": "5f94a1e87ce6f9e628152c1107bbd550162718753d6d282e7667d63817f3b12a",
 "motor-052/css/avatar2d-barril31-piece-feet-black.webp": "94d586d7ab6208585b6989840744c68f1a9ee287d39c595a04f8d3bc18165e13",
 "motor-052/css/avatar2d-barril31-piece-feet-bronze.webp": "aa3643d230dc63b9785c1610d1dcdff4364e9b8dd9c1736eac37ff5a58c8e9a9",
 "motor-052/css/avatar2d-barril31-piece-feet-ruby.webp": "1fbdd2c037a696b904525886a5b306587717673fadb8c9ef7459d4c8f973dbb5",
 "motor-052/css/avatar2d-barril31-piece-legs-black.webp": "8333b49d064f53eccf68ba40ed5ceb237407ef528869079c2f80c52dd56c572a",
 "motor-052/css/avatar2d-barril31-piece-legs-brown.webp": "ed50abb5e2843fbb66ab3a0089c9c16f93bcc4f46eefd2d40e63e07676b1b9d2",
 "motor-052/css/avatar2d-barril31-piece-legs-ruby.webp": "3ae0000fcfbda68b06c229fe1fcaf98b1b222ee9b85cf17ae28b2ed6168d3fcf",
 "motor-052/css/avatar2d-barril31-piece-top-pact.webp": "d665e7679cb67e49a2ae16b6dcc95bdcfbe29ca35c6440ebe71af3ca92b5603c",
 "motor-052/css/avatar2d-barril31-piece-top-scale.webp": "bf3ec80b115a6f5b7bb6b9d35ead557bce20f66d37826e2179a2d75142fb01fc",
 "motor-052/css/avatar2d-barril31-piece-top-travel.webp": "56544126c8cc1d22902c104c4ae700c5a3dc9e0b2603692f7a41ae8da3d9e58f",
 "motor-052/css/avatar2d-barril31-pieces-palm.webp": "b8ad179671f030ef09fe94c133d80f5f0f99af2b162df7b8c68ed7bedf9aad90",
 "motor-052/css/avatar2d-barril31-warlock-palm.webp": "ceddf92b35d2a8a6e2bd98effa4946d8f61a2da7b6bc354b7feb317385f0df77",
 "motor-052/css/avatar2d-icon-barril31-dragon-shield.webp": "a094987ed4de4db206dca041f3638f55b29f0ce124e20aa1c2ccba962386f38a",
 "motor-052/css/avatar2d-icon-barril31-ember-book.webp": "8d975787fdc45b6c11c4922629f9e8aa323e07531e8734c6927c2020ac52833a",
 "motor-052/css/avatar2d-icon-barril31-ember-orb.webp": "035432c4b9077e7a2213e822afda9283f601982840049b29c14a402a24deddfb",
 "motor-052/css/avatar2d-icon-barril31-ember-staff.webp": "1695eb96976558bb56d0716ce38e0640d5e3d916d2c561617688b68dca401058",
 "motor-052/css/avatar2d-icon-barril31-feet-black.webp": "35ef3d8fada1a496543ba231eb305dea0493ec18ddc805a75e61a0aa268d367e",
 "motor-052/css/avatar2d-icon-barril31-feet-bronze.webp": "015c45a18e5ab5429fde567b0044cf3367f0546f1ef49ad8713f3e71ac1bbe2c",
 "motor-052/css/avatar2d-icon-barril31-feet-ruby.webp": "ea0ebdef0cec8540de1866f0669055f447d74ba56c46d3415af12b450735b212",
 "motor-052/css/avatar2d-icon-barril31-legs-black.webp": "a1187be25a8d0682ed8ca7e371d4a30c1547ba694e139f9bc8fbf7b6991edf7c",
 "motor-052/css/avatar2d-icon-barril31-legs-brown.webp": "9c06055ce515116b98896e3725dea9d27441c05dff7850b48186c3f6b8ddd1cf",
 "motor-052/css/avatar2d-icon-barril31-legs-ruby.webp": "bd61cf74f6a0e3832261650dd87298384a2356d35b240701cd3c956adfb36cd6",
 "motor-052/css/avatar2d-icon-barril31-obsidian-dagger.webp": "1f7632aff84a38cc3dbe1bc5d667ef47393509668b45725adef2a2ba311a9993",
 "motor-052/css/avatar2d-icon-barril31-pact-blade.webp": "8818bcb1fb608f8514b9bf2e96fd417465d059eb8d31f12181d8bda627f821f5",
 "motor-052/css/avatar2d-icon-barril31-pact-sceptre.webp": "3d7b3561e44e52b45abe12e16e63edff54899490f17ca88d72d93a25f6716768",
 "motor-052/css/avatar2d-icon-barril31-top-pact.webp": "d9edbac6162482aea289be29748f5e114a1409941668148210c2ff1853012981",
 "motor-052/css/avatar2d-icon-barril31-top-scale.webp": "2d96f2d301cc7a29060f0803fba965beed953f617d73f953351785d3cf999aa5",
 "motor-052/css/avatar2d-icon-barril31-top-travel.webp": "d38cd530055e2c2e1ff5e0ee37f720daa2482cf3009b0effbf948aa42adad71a",
 "motor-052/css/avatar2d-barril32-piece-feet-black.webp": "b2ed2e75fdfe34a87d91ddb7f48e63325edb92151240a63ff1e7cc7ae264022d",
 "motor-052/css/avatar2d-barril32-piece-feet-bronze.webp": "99d51c884e2a7a8d18312adf3908025fd7a49803bf5a108ab9601af3cdc3a522",
 "motor-052/css/avatar2d-barril32-piece-feet-ruby.webp": "f750b1c9c34d664ed0564c9e06f3a222fd7708cdb273a222e9ca373b29dc047e",
 "motor-052/css/avatar2d-barril32-piece-legs-black.webp": "6944f8b74bcfc84507c3522d2af9e227e3f3120d07e18cd2f0c188c0efb57b45",
 "motor-052/css/avatar2d-barril32-piece-legs-brown.webp": "b5c47586fce9c070121daea7e69dcc77049895fc8349c275a64d720e1c3cc79b",
 "motor-052/css/avatar2d-barril32-piece-legs-ruby.webp": "bd7292556721d0a6b2adc4a6a11aa8cb9726c37814f4d3aee89f9fa590684ce0",
 "motor-052/css/avatar2d-barril32-piece-steel.webp": "8fe81e0429dada98d2dfaa53f9ac1fef64298058a2a50dd926db89dfcd91462d",
 "motor-052/css/avatar2d-barril32-piece-top-pact.webp": "4012634571b1d3548e951dbe430978728b164c09bc6301f87147e34521cc9970",
 "motor-052/css/avatar2d-barril32-piece-top-scale.webp": "c9b38f874a4b414dd417e2da58aa75619fd9c2548b3bc4f365b85ce3dd6f9544",
 "motor-052/css/avatar2d-barril32-piece-top-travel.webp": "5ce950dc71b8179c0189d39907f9a0b2cfe6f44bc0dd31fe7f9fc2ac68457057",
 "motor-052/css/avatar2d-barril32-pieces-grip.webp": "f935643c1822995c7df9ccfd9bde9d74bf0c077c55fec8e30048db4cb345d5ca",
 "motor-052/css/avatar2d-barril32-pieces-hand-left.webp": "fd5171145bb88dcac9b77beeebb01a61095caaf7efc4a013f9ae83f66c6f207f",
 "motor-052/css/avatar2d-barril32-pieces-hand-palm.webp": "b39d23ab801bd0630869cab2ebeaea6a523b10b8f800913e97dad8ecc16d862a",
 "motor-052/css/avatar2d-barril32-pieces-hand-right.webp": "c041cba44eca86f6c41f857d6947bd68f7647ba6f64fc6293252dea8364d67b2",
 "motor-052/css/avatar2d-barril32-pieces-palm.webp": "ede138e3fd8fa8bd4ce05adad682157eb0fba949220ee6019c40b9cc20ad7933",
 "motor-052/css/avatar2d-barril32-rest-steel.webp": "75f9f6b223ddbcdaf5e06e8ca8cf577bf3ccb4c8d5b9210152b713a7e93d01dd",
 "motor-052/css/avatar2d-barril32-warlock-grip.webp": "a59b9103996670a8cfed1312aa15811600e33e462481efbc04a482129a65941c",
 "motor-052/css/avatar2d-barril32-warlock-hand-left.webp": "82fed3e424b976b492552bfb579bf4e00c94492ab8c39741106620fbc3ac2afd",
 "motor-052/css/avatar2d-barril32-warlock-hand-palm.webp": "a0e49a029189eeb3f627d349769a373e14a3c9df14a6e9440e557a3eaf2ab991",
 "motor-052/css/avatar2d-barril32-warlock-hand-right.webp": "e1f5733dbaf77ed3cd0b761ad9e2c8eb5d2bd36e102a65e3e91377a484bcbed9",
 "motor-052/css/avatar2d-barril32-warlock-palm.webp": "ae16a01a2a462f3ac6a26d383282c868a4cf07632621709d0515753b72b11466",
 "motor-052/css/avatar2d-barril33-greatsword.webp": "eba2682b302b352b8d8dba70dcfed3a3511cf6d8709d5c14680313a49526c3a9",
 "motor-052/css/avatar2d-barril33-piece-feet-black.webp": "94536c0e8330366bc046404a67382e543cccb177c207f9c4a93e114bdd007032",
 "motor-052/css/avatar2d-barril33-piece-feet-bronze.webp": "6ee48c7122df7c89ec61c6de85aaed15c2f126f11dbd2aa94bff0e770b644f09",
 "motor-052/css/avatar2d-barril33-piece-feet-ruby.webp": "2ad507cc18836e276ca0248db9082ae2b9a485b7219159465fcf2d82b7be439c",
 "motor-052/css/avatar2d-barril33-piece-legs-black.webp": "4b02db0fb19d0e4ea61d2f6a1075b5bfae72d231cb48754af0b684c0f1db64a3",
 "motor-052/css/avatar2d-barril33-piece-legs-brown.webp": "5c9301332b0b161c3f10e4fc8c03a9c202abe12a75db1153c3c3f027b6468db5",
 "motor-052/css/avatar2d-barril33-piece-legs-ruby.webp": "33aecd2c2d1819cf6be760bfe5d191f3d7cab981dd91c3b872dc72c7becdda94",
 "motor-052/css/avatar2d-barril33-piece-steel.webp": "c26188b31db465005243a0074fdc628e77dd9d24d226d8a5b370125afae9dcfb",
 "motor-052/css/avatar2d-barril33-piece-top-pact.webp": "40decc67089223fcfe59f3013affdd8a914043def25c006c14420a0815deb47b",
 "motor-052/css/avatar2d-barril33-piece-top-scale.webp": "34046252b9bc8221473d014fe93a1f68869107429b9acad7ccdad92d62afbd4a",
 "motor-052/css/avatar2d-barril33-piece-top-travel.webp": "77845a807a67b867c9d0aa394b81ae66a7a00cce3ad8135ec6b779669f7fa126",
 "motor-052/css/avatar2d-barril33-pieces-arms.webp": "1952cf35754a4e776424998ceab5c9adbdd9d21d0f46b9053e0ae26f31da2570",
 "motor-052/css/avatar2d-barril33-pieces-base.webp": "66a20d78a9ca8bb5fa3ba536c3de5c692967a906dfaf8b2d495d26e7e4d61540",
 "motor-052/css/avatar2d-barril33-pieces-hands.webp": "284da93c46ff819f35995f472a4a63ba2975f5ccc7fc09fffa57bb8a81e25585",
 "motor-052/css/avatar2d-barril33-warlock-base.webp": "2073f584de28ed9802d9f24098bbde2fd41fdb9a77f1fb6f7391b8ff6b35b57c",
 "motor-052/css/avatar2d-barril33-warlock-hands.webp": "bd54d96b71fa13668ab2b0f35735e50ed71dbaa111d4ca712cfc9ac37e629dea",
 "motor-052/css/avatar2d-icon-barril33-greatsword.webp": "0c06b5b5bc58bb0122ad387af154d439fb7c7ee6d85bfccc609461c8b3f576a7",
 "motor-052/css/avatar2d-icon-barril34-ashes-sword.webp": "91bc66bcd0f4c67749fadf846ab0aaee5d39ab98e791fb59d0605a71ad0bbf99",
 "motor-052/css/avatar2d-barril34-art-ashes-sword.webp": "13c4a99b6a96cb415a6f0fdf50b086b58634558ddbeae71fa048e5adbe529ba2",
 "motor-052/css/avatar2d-icon-barril34-round-dragon-shield.webp": "185058a7d46a5e57b6573f91368aa8081fffebb82c03e2c010aafef461ef0f10",
 "motor-052/css/avatar2d-barril34-art-round-dragon-shield.webp": "0e3f5299d60ba160bb2bd495f3ff56882e1c9861fd7ca6e00ad6a4dddf7458bd",
 "motor-052/css/avatar2d-icon-barril34-frost-greatsword.webp": "2400a79da7e4f3f39e7ad7ee585826ea5391697e690f98ae20309d036e1d61bc",
 "motor-052/css/avatar2d-barril34-art-frost-greatsword.webp": "6f6aa895f9dd3965108beee2450afc01890442e8341b81d5e3a894d2f0b864d8",
 "motor-052/css/avatar2d-icon-barril34-amethyst-staff.webp": "5df8c82e6a69244ce76e867dc4a626250032664e5f0a896046d06b45e7686b42",
 "motor-052/css/avatar2d-barril34-art-amethyst-staff.webp": "50f7810384af14cc846dd045c51581791ff81e244ab8b103c91116e809a92752",
 "motor-052/css/avatar2d-icon-barril34-emerald-grimoire.webp": "a28fd970a2a8566af732d380b5cd87ae02fe6105970e6d6b6b80e94bc72e211e",
 "motor-052/css/avatar2d-barril34-art-emerald-grimoire.webp": "0e6a41cc4c970e5cfcfcf6112358fc008df372b790050d63271056df61f6f4e9",
 "motor-052/css/avatar2d-icon-barril34-turquoise-sceptre.webp": "71566eab2ac7de5bd94c37234c3d9e52e65fda1c0f5a4168e10fdd47ee888915",
 "motor-052/css/avatar2d-barril34-art-turquoise-sceptre.webp": "39696f49b8fb6809766ca500c0d78c83d173780b099ef7d314f810a0b7468f9a",
 "motor-052/css/avatar2d-icon-barril34-amber-orb.webp": "5157c85e7275085e4a851049f55b5715ea0b4a0db2e689975b6349cd09591cf2",
 "motor-052/css/avatar2d-barril34-art-amber-orb.webp": "0794bbbabb5bee809db1a1499de58c479cb34073e452f8e4a44247c070899cc2",
 "motor-052/css/avatar2d-icon-barril34-explorer-top.webp": "6da4cee75c8b0714272a58dbd884ad201625fab58984eeafd966599c781c9f59",
 "motor-052/css/avatar2d-icon-barril34-noble-top.webp": "2541b7cbd6f26eb06a930139140e92a04821ba65a391e740706047c5f4be4974",
 "motor-052/css/avatar2d-icon-barril34-hunter-top.webp": "ec733997022e242a721507c24f1343d5ab3c1127adc81b6a151a6e2e7fb67785",
 "motor-052/css/avatar2d-icon-barril34-obsidian-top.webp": "a38a84dc59d04c59b553adbe8e3fb91e98c569038ae4294324e21385e3690fe9",
 "motor-052/css/avatar2d-icon-barril34-astral-top.webp": "a053db8b75066e054646071d05ad2316dc4bd158f54e9766608f208b90a76a9b",
 "motor-052/css/avatar2d-icon-barril34-tavern-top.webp": "e2f417a17cf780ed8af8f345683625901884cd572471c4057ee8585e7e7a3bcb",
 "motor-052/css/avatar2d-icon-barril34-explorer-legs.webp": "f466c4a112072e9e121466aca4ae73f8ee2035347b6326f87303b98fb97c6bcd",
 "motor-052/css/avatar2d-icon-barril34-noble-legs.webp": "59fae2fec3d7fae24a081e65ada005e775b030472b9626fb6dd79bd1c880efe3",
 "motor-052/css/avatar2d-icon-barril34-hunter-legs.webp": "09e1daed3bd886a723bb9ccbcc1110baf47e3d8b91b7f1dfc4fbda8c1ccc1198",
 "motor-052/css/avatar2d-icon-barril34-obsidian-legs.webp": "c9bb85f698adab8e51c4d255b30bae393f750aa7774d727b3f5624d6aea75da2",
 "motor-052/css/avatar2d-icon-barril34-astral-legs.webp": "b15eb2be704a49f43bf910e2bf38615016fc1ecc840ed9f585c0219dd39929a2",
 "motor-052/css/avatar2d-icon-barril34-tavern-legs.webp": "222e5faec77d6979dd065cfdb1f610133bc0967979e6e94507f121a9623e9c15",
 "motor-052/css/avatar2d-icon-barril34-explorer-feet.webp": "8492a831a128ce53a33884fec5731b3a671e2b5d68ef9531db2953f5c8f2f4d0",
 "motor-052/css/avatar2d-icon-barril34-noble-feet.webp": "db453a373b19af31d97937df7729be7ba704e2850a489676805435a5f861bf48",
 "motor-052/css/avatar2d-icon-barril34-hunter-feet.webp": "f5d943ad325943fb80653b91be97b3df0d94b433f9cdc16b673221ab68885fab",
 "motor-052/css/avatar2d-icon-barril34-obsidian-feet.webp": "5f8303d7a7839ad50aacacb15b76c898c618f08d4500a963867cf6767b490abe",
 "motor-052/css/avatar2d-icon-barril34-astral-feet.webp": "945e866cd559320562693017c884a185cf1bcae4362cc0ad1ef72fa2e291b10b",
 "motor-052/css/avatar2d-icon-barril34-tavern-feet.webp": "8a8ec255cd57dd2c4ed860488627ac0f38727bf3e48f30f4b488713278742738",
 "motor-052/css/avatar2d-barril34-grip-base.webp": "6adf29e528eb8d666c0bda8dbecc471d1e320ec6b18b67f0a0cb708de8fe10d8",
 "motor-052/css/avatar2d-barril34-grip-explorer-top.webp": "1d6542e1c62b0320148f93413f177fae001eff8e231f025fe13e0d819e6900e0",
 "motor-052/css/avatar2d-barril34-grip-noble-top.webp": "9d7c5b5fd6fa8606bdfd3f9cdf12d256ad85655615509ff10ae62ee5f8149666",
 "motor-052/css/avatar2d-barril34-grip-hunter-top.webp": "813a4b9da622e043b98b02ed8f93d4a8b817b4623f085a87905d5b23884d4dc0",
 "motor-052/css/avatar2d-barril34-grip-obsidian-top.webp": "3bd6006ecbe5ae2687ac7cb570a820f0a69313cd13184c28b1805d180eb0068a",
 "motor-052/css/avatar2d-barril34-grip-astral-top.webp": "1437590fe8253ba9d9aae250aedaeb3ce6c8cf370006848ce20bcb715cb86be8",
 "motor-052/css/avatar2d-barril34-grip-tavern-top.webp": "046429f6c6333a06085e6fcdcd0f23bebf2314e6b5b0b2389086fa84c2fc791e",
 "motor-052/css/avatar2d-barril34-grip-explorer-legs.webp": "0865862d3c69a8c933c908f696cfa17984c2773fc19b32bc5db029be9036df52",
 "motor-052/css/avatar2d-barril34-grip-noble-legs.webp": "9025431464e574f2fbd2e3f2dfa357504cd85cac02f882c0a1b1451a22c306c3",
 "motor-052/css/avatar2d-barril34-grip-hunter-legs.webp": "bb7f09fa622edb27746e0c0df826b952ca7ad996bbb8ecb3abcf7bf942d96e47",
 "motor-052/css/avatar2d-barril34-grip-obsidian-legs.webp": "5ebdfe001ccb9fb7c9e85128bd5faf0b9331acae64f648ba48eda93886fc5411",
 "motor-052/css/avatar2d-barril34-grip-astral-legs.webp": "f6c0f7fdcec8bf25dc91ea80efe352b83eb395a11efa48f7985e6065436b2ca9",
 "motor-052/css/avatar2d-barril34-grip-tavern-legs.webp": "3e35b83ec62cb60ed7d84fa122f7ff8a191432e75e08e60805c66d40db0d6539",
 "motor-052/css/avatar2d-barril34-grip-explorer-feet.webp": "58d9a9ead0ce089b840e2684baf27f3b344729e94295c0d029dfde8f2df0cc43",
 "motor-052/css/avatar2d-barril34-grip-noble-feet.webp": "3db4ac593fa0b355c312365101c5187b70c791e06574bf7633ee292a1be042f0",
 "motor-052/css/avatar2d-barril34-grip-hunter-feet.webp": "4b615a1b3708e85d181426d4ded75eb907adb8574f8fcc24fee5176586b3951b",
 "motor-052/css/avatar2d-barril34-grip-obsidian-feet.webp": "ea581f7383df743eaabbdc57903968df9e5e8157d26e5766dfae18e2217baad3",
 "motor-052/css/avatar2d-barril34-grip-astral-feet.webp": "80c331e66936d4006adb1fa2c68c7cac7a04112aa59e75089e25c6b0bf184385",
 "motor-052/css/avatar2d-barril34-grip-tavern-feet.webp": "676899ca6ee00b6d2c5f4a6a18f77e886192bbc6c526f63f49eca276f7bdc156",
 "motor-052/css/avatar2d-barril34-grip-top-pact.webp": "e1aad1dd08bee9a52facba855e5ab7ca09dc485fc5e7bd9adc5e6ce62709869c",
 "motor-052/css/avatar2d-barril34-grip-top-travel.webp": "73f17e812929df1b5f6532f0ba986ffa32182da1fbb95b24a529b82beae45723",
 "motor-052/css/avatar2d-barril34-grip-top-scale.webp": "55b24ef6d6e32f0fd2a7a18a04291c68984d0eb37e3f4789b4af50394e46acb4",
 "motor-052/css/avatar2d-barril34-grip-legs-black.webp": "5bbe94e1bbf2c6f3dd581807ca5c64fc387413897fcf816c834512237c3e3c29",
 "motor-052/css/avatar2d-barril34-grip-legs-brown.webp": "3591fa906d35092faf974b8edd1088e890570335921ab4dc4071afa290e1d933",
 "motor-052/css/avatar2d-barril34-grip-legs-ruby.webp": "615a97d7d37863e0fd2b0671286db4c404e2bed53f604c0c5f4ba85276f890a5",
 "motor-052/css/avatar2d-barril34-grip-feet-black.webp": "955fd016ea02446cf35a5d7ad20485a00765c7af13dd4600d2df26ea265bca9f",
 "motor-052/css/avatar2d-barril34-grip-feet-bronze.webp": "6bf03dd97cb4881a2e107fdb02d32772c03eed216bcb0d93f0c7338e56a2caf0",
 "motor-052/css/avatar2d-barril34-grip-feet-ruby.webp": "db77c7066aa7869d9cec0d233916166d3ca7b0b0ba0a90d2679218464ffd7eea",
 "motor-052/css/avatar2d-barril34-grip-steel.webp": "4d9c7ba5fb6c3727cd7c3651ec53c587b6bc538247deb80821d2dece1d60b5e3",
 "motor-052/css/avatar2d-barril34-grip-hand-right.webp": "301b33b026f565d3c1fedd27f70bb5f985db7383a77fc56c878952318811ec77",
 "motor-052/css/avatar2d-barril34-grip-hand-left.webp": "4ecff4809f9a4744d1e8b950e0ab9fc4b189b6b22b8af82a54218214b384c3e5",
 "motor-052/css/avatar2d-barril34-palm-base.webp": "f71463d4613ee2d67c92bae271e56c0fa5d354e61fc75da818a4169f789ce932",
 "motor-052/css/avatar2d-barril34-palm-explorer-top.webp": "1d6542e1c62b0320148f93413f177fae001eff8e231f025fe13e0d819e6900e0",
 "motor-052/css/avatar2d-barril34-palm-noble-top.webp": "9d7c5b5fd6fa8606bdfd3f9cdf12d256ad85655615509ff10ae62ee5f8149666",
 "motor-052/css/avatar2d-barril34-palm-hunter-top.webp": "813a4b9da622e043b98b02ed8f93d4a8b817b4623f085a87905d5b23884d4dc0",
 "motor-052/css/avatar2d-barril34-palm-obsidian-top.webp": "3bd6006ecbe5ae2687ac7cb570a820f0a69313cd13184c28b1805d180eb0068a",
 "motor-052/css/avatar2d-barril34-palm-astral-top.webp": "1437590fe8253ba9d9aae250aedaeb3ce6c8cf370006848ce20bcb715cb86be8",
 "motor-052/css/avatar2d-barril34-palm-tavern-top.webp": "046429f6c6333a06085e6fcdcd0f23bebf2314e6b5b0b2389086fa84c2fc791e",
 "motor-052/css/avatar2d-barril34-palm-explorer-legs.webp": "0865862d3c69a8c933c908f696cfa17984c2773fc19b32bc5db029be9036df52",
 "motor-052/css/avatar2d-barril34-palm-noble-legs.webp": "9025431464e574f2fbd2e3f2dfa357504cd85cac02f882c0a1b1451a22c306c3",
 "motor-052/css/avatar2d-barril34-palm-hunter-legs.webp": "bb7f09fa622edb27746e0c0df826b952ca7ad996bbb8ecb3abcf7bf942d96e47",
 "motor-052/css/avatar2d-barril34-palm-obsidian-legs.webp": "5ebdfe001ccb9fb7c9e85128bd5faf0b9331acae64f648ba48eda93886fc5411",
 "motor-052/css/avatar2d-barril34-palm-astral-legs.webp": "f6c0f7fdcec8bf25dc91ea80efe352b83eb395a11efa48f7985e6065436b2ca9",
 "motor-052/css/avatar2d-barril34-palm-tavern-legs.webp": "3e35b83ec62cb60ed7d84fa122f7ff8a191432e75e08e60805c66d40db0d6539",
 "motor-052/css/avatar2d-barril34-palm-explorer-feet.webp": "ba2084a5ff019be40f77bcfe97f53838bac1c3f80b87adaed3448884384a5615",
 "motor-052/css/avatar2d-barril34-palm-noble-feet.webp": "68d4a9abb40316c616020b0508acc0c623cae970a566570928d265927ce5207b",
 "motor-052/css/avatar2d-barril34-palm-hunter-feet.webp": "338b07eb6fc33c627c0cd13f141e58bf7a725f576fc1aa2d2646ded51ca090bf",
 "motor-052/css/avatar2d-barril34-palm-obsidian-feet.webp": "132fd8e6c0eb363f345dc36e25dfcbd9542acb1f2b62c8b931a5920aac6d1aa5",
 "motor-052/css/avatar2d-barril34-palm-astral-feet.webp": "d63c003866fefb4921307623f1729d5ec89170983a75f270cbfd1ff10eaac67d",
 "motor-052/css/avatar2d-barril34-palm-tavern-feet.webp": "b505ebbc511c28fd5f78643851a7213730b51b1641e8d1211805ae06bdf15968",
 "motor-052/css/avatar2d-barril34-palm-top-pact.webp": "e1aad1dd08bee9a52facba855e5ab7ca09dc485fc5e7bd9adc5e6ce62709869c",
 "motor-052/css/avatar2d-barril34-palm-top-travel.webp": "73f17e812929df1b5f6532f0ba986ffa32182da1fbb95b24a529b82beae45723",
 "motor-052/css/avatar2d-barril34-palm-top-scale.webp": "55b24ef6d6e32f0fd2a7a18a04291c68984d0eb37e3f4789b4af50394e46acb4",
 "motor-052/css/avatar2d-barril34-palm-legs-black.webp": "5bbe94e1bbf2c6f3dd581807ca5c64fc387413897fcf816c834512237c3e3c29",
 "motor-052/css/avatar2d-barril34-palm-legs-brown.webp": "3591fa906d35092faf974b8edd1088e890570335921ab4dc4071afa290e1d933",
 "motor-052/css/avatar2d-barril34-palm-legs-ruby.webp": "615a97d7d37863e0fd2b0671286db4c404e2bed53f604c0c5f4ba85276f890a5",
 "motor-052/css/avatar2d-barril34-palm-feet-black.webp": "d1f1d526739db342a94ed1fb6d57d17989185733dd41f6f38b126d3bd2affd2a",
 "motor-052/css/avatar2d-barril34-palm-feet-bronze.webp": "948cb6e776accace8704335a92b01366805528208218f99edd276b86f34cf74c",
 "motor-052/css/avatar2d-barril34-palm-feet-ruby.webp": "39ca03c18456ceac5ce4783b1949e359ff69522c41d2d96a479a64c9ddbfe499",
 "motor-052/css/avatar2d-barril34-palm-steel.webp": "4d9c7ba5fb6c3727cd7c3651ec53c587b6bc538247deb80821d2dece1d60b5e3",
 "motor-052/css/avatar2d-barril34-palm-hand-right.webp": "bb5a3c8e17135b7860ee5dfb6a7797cd2701d19842cbf9b26f3355b299d3afda",
 "motor-052/css/avatar2d-barril34-palm-hand-left.webp": "299da81ee99daa52d513d8546ba15af03053f85eee1c886faab3e9f5af951e23",
 "motor-052/css/avatar2d-barril34-rest-base.webp": "3d0aea7b6a24b61a13acd92547a6577cee8d97df7444a0c90812855ea7e221c1",
 "motor-052/css/avatar2d-barril34-rest-explorer-top.webp": "9af3215f4b66f5025fc165739a29b105de87b4965895922aec59a69b26df1fb7",
 "motor-052/css/avatar2d-barril34-rest-noble-top.webp": "c341ce210a9d63bfe8e85c18d30afd1c8504af54d7c95e29bcb7b65cbb78c031",
 "motor-052/css/avatar2d-barril34-rest-hunter-top.webp": "34a663b1042ac7313aa442e287578fde6bdb61a0e4e3202d53fde98cba226206",
 "motor-052/css/avatar2d-barril34-rest-obsidian-top.webp": "61a163477e762fbb96127e49ef6e2055b64a01eda042b8c26eaaee4d5da8cf1a",
 "motor-052/css/avatar2d-barril34-rest-astral-top.webp": "c62a32da8efd6b7b05af6fa7f151dbfe910a15762b97d4eae7854c39f6b47e67",
 "motor-052/css/avatar2d-barril34-rest-tavern-top.webp": "cb4854d2a7591390badf6c68ff8068586211eb0cfad1069380c2a82df1c86a86",
 "motor-052/css/avatar2d-barril34-rest-explorer-legs.webp": "4a4e1371f662fae282759fbbe930b22abae29ae0cad4f79d788ba59e44be8377",
 "motor-052/css/avatar2d-barril34-rest-noble-legs.webp": "cce6055b31298c55fd6898c8b6a865486065e8c80e48185b9d36b3ef3b5588bc",
 "motor-052/css/avatar2d-barril34-rest-hunter-legs.webp": "809c67558f7fadfdea672d21bc3a81ad3f9a2cc25255eabf4fb1df30a833ad85",
 "motor-052/css/avatar2d-barril34-rest-obsidian-legs.webp": "559d58d1f50aebeca37cacd9dc74b50717b3e0d378e0d5631fb8f1fba743f1c4",
 "motor-052/css/avatar2d-barril34-rest-astral-legs.webp": "a4f3c29dafd8b73fa1673003180350eef9e4a55acd53f3b14c76a4ab3ad019c6",
 "motor-052/css/avatar2d-barril34-rest-tavern-legs.webp": "23ffe8176655ee2c910b119d55477ffff3b272169f5f93ee744f562ba99245ec",
 "motor-052/css/avatar2d-barril34-rest-explorer-feet.webp": "3d7958bef250d8d456b699c90e1d4ec551b5c0242b474e2be7170743cce642fa",
 "motor-052/css/avatar2d-barril34-rest-noble-feet.webp": "3e4db5538b9f664bde684927698366cd662976531de8f9ba434d392204ae7b2e",
 "motor-052/css/avatar2d-barril34-rest-hunter-feet.webp": "7aa251e1c168f0d4caca775c2501b5c807574ac14721d47039cdf67ae782b9eb",
 "motor-052/css/avatar2d-barril34-rest-obsidian-feet.webp": "d221ba2c0d89e5c39dc105e622e35a1bf6145b25525a5244d9142b1e14ee9b34",
 "motor-052/css/avatar2d-barril34-rest-astral-feet.webp": "f117fffe3903216272eeae0fe679c68b5a38a903f0e120ab90d953b93204da0a",
 "motor-052/css/avatar2d-barril34-rest-tavern-feet.webp": "20011d2bf59681e9c5a4558d5d5c7898d697252ce0e20cdfd697f15e54d5bae1",
 "motor-052/css/avatar2d-barril34-rest-top-pact.webp": "3e73edb69cbfbbc641e7ae0d3e2af9e3e8ffa1a3f68c9f91a4b076009879830a",
 "motor-052/css/avatar2d-barril34-rest-top-travel.webp": "1ff64d23b68e505b5c287d2d47ab1b6430c4f908a381205ff60d5c13f241fffd",
 "motor-052/css/avatar2d-barril34-rest-top-scale.webp": "a75c415846db9c0b62486aa5d24a04b6ea19a7a67187ba3fdaf368deba2a817c",
 "motor-052/css/avatar2d-barril34-rest-legs-black.webp": "85a64c54420be364209f833961a9664e39a95eefe3504f212298628864623c7e",
 "motor-052/css/avatar2d-barril34-rest-legs-brown.webp": "e7e25ea2fb5dadd100adb3994366be018f442a5634f0ab52d314c9585d0aa709",
 "motor-052/css/avatar2d-barril34-rest-legs-ruby.webp": "5c2a463f9bfb1290e9e11e95639db4860cc328a5bf9769a888613fd799fb88de",
 "motor-052/css/avatar2d-barril34-rest-feet-black.webp": "f89812c3d55b9977f97827625b43c69aa877437821725ba1c23c557a58c0f34b",
 "motor-052/css/avatar2d-barril34-rest-feet-bronze.webp": "46a3287fbdca2b033ce88d8df579aacf7996aa0bb877bdf1ea58e06310a03d44",
 "motor-052/css/avatar2d-barril34-rest-feet-ruby.webp": "0ae5dcace81406467733e0834840b1c3dbcfc6b9fd96f9561915d1a8806b1da7",
 "motor-052/css/avatar2d-barril34-rest-steel.webp": "2e001dae30718c70bd31c35be70e7494a8d8a05eb281e91851ea0599e7efd480",
 "motor-052/css/avatar2d-barril34-two-base.webp": "adc61a662cc6e35b88d659947e3574bdd4b3969605a3c5c143ddca3d0fa266e1",
 "motor-052/css/avatar2d-barril34-two-explorer-top.webp": "4e9e13727b2ad529d3695201ab4ed06a7a9cfb11446a74ac778c3153aab4737b",
 "motor-052/css/avatar2d-barril34-two-noble-top.webp": "a4f14e0476db84caa09ec988366147cac3ce7046b0f420f6dc5db7729795e489",
 "motor-052/css/avatar2d-barril34-two-hunter-top.webp": "883b76324fda19155c21e73dfe5e4892fa0b69a3264f8e139163fa1f45bcdb1a",
 "motor-052/css/avatar2d-barril34-two-obsidian-top.webp": "19193520b6aada4ca0ff08cfab1e4e58fc53464c33ccbb470e70ea9a57a5366e",
 "motor-052/css/avatar2d-barril34-two-astral-top.webp": "b9acbf0d50aa76f413f42180d5cd57d7ab1da64eb63dccbfc1f1e16f19bd8289",
 "motor-052/css/avatar2d-barril34-two-tavern-top.webp": "a19fa270e940a6c6665510435ab918c359abb27bc9ec063e7392a6fe0ee68362",
 "motor-052/css/avatar2d-barril34-two-explorer-legs.webp": "4886a079232ad3b921fd6f5f2f5919586294973b35031a9f02214cfe84035c39",
 "motor-052/css/avatar2d-barril34-two-noble-legs.webp": "3c8ad55b4714f37c9c599fbd71b71f0a79429aa548eb7dc4e6858a25b99595ee",
 "motor-052/css/avatar2d-barril34-two-hunter-legs.webp": "5200220fbaf68e3fed2db9ae8ed27490630c4dbcd9d440eda24383f504865489",
 "motor-052/css/avatar2d-barril34-two-obsidian-legs.webp": "b6d2c4e23aefabca5004fa1804c32e9c8065ae2bb80718c91d308e92cdbbbe01",
 "motor-052/css/avatar2d-barril34-two-astral-legs.webp": "9c23fb053ac920fc531d47198529908c0034cdf9e036a2877303f31ad5d7bc5b",
 "motor-052/css/avatar2d-barril34-two-tavern-legs.webp": "fb00d586fb7430a9adc2247598767fce71759351456a9684deda4e306744b977",
 "motor-052/css/avatar2d-barril34-two-explorer-feet.webp": "50cb95492e70c415439e77a54d0be7547f0412cfa8213bb4d1fb5b232173f67b",
 "motor-052/css/avatar2d-barril34-two-noble-feet.webp": "4699dbe9cd19e0a0921efe92e609f93fe77cc7b9dda72848a26f67865f30713f",
 "motor-052/css/avatar2d-barril34-two-hunter-feet.webp": "4e5070f0a3dd3dd714f204e8702224a85fb671fb81d5dca3bacf7cedcff2308e",
 "motor-052/css/avatar2d-barril34-two-obsidian-feet.webp": "b9d00c4283b1f95419bd63dd082bcb93bd7eb0b28900dd69ddacbd880dd7bc2f",
 "motor-052/css/avatar2d-barril34-two-astral-feet.webp": "4df2e0c5af4a4bdcbc9ec27e7b0d767c427aad296c428879761dfaf4c80bf1f9",
 "motor-052/css/avatar2d-barril34-two-tavern-feet.webp": "51558d255da2df14f6d7a3bc1486a8137455fcfff3dfa6b0fadb0436dd756066",
 "motor-052/css/avatar2d-barril34-two-top-pact.webp": "ad89aafaf034f92eb9a187b1e57326b26726b2e2fe7ed2da59d45ce373281e6c",
 "motor-052/css/avatar2d-barril34-two-top-travel.webp": "863937b1d8ab8cfa03d9bbdf6f89bd578516285affd1e34d96e61ee3f9407967",
 "motor-052/css/avatar2d-barril34-two-top-scale.webp": "36d700284f40f934a26a67f5707aeb0c4de752d5dc82ff8520bcc65a22369a00",
 "motor-052/css/avatar2d-barril34-two-legs-black.webp": "3d1c9a38d1f16609f3cebad6744fccc869658bc4a04dd6426a4b70db49aadddf",
 "motor-052/css/avatar2d-barril34-two-legs-brown.webp": "dab30057f339aa762d7335a68023bd98bcbde336ccadec1e4e0086b030c6e293",
 "motor-052/css/avatar2d-barril34-two-legs-ruby.webp": "5228601e2a5e55f2b72cc048dc5f3a4dbe31c5914d40de4a0313e6815e1ba744",
 "motor-052/css/avatar2d-barril34-two-feet-black.webp": "01de99478503dfd5be1eb6a3b943e184fa715388e520949fbfeb3a6d42708797",
 "motor-052/css/avatar2d-barril34-two-feet-bronze.webp": "94081a742a5e2f8d475f1e7816203db46943d7993808652b0ddb5575bccd6cca",
 "motor-052/css/avatar2d-barril34-two-feet-ruby.webp": "5307450a22fa330d48fdcaebdcccf25f6b25a72c9e00761767ce7b5cb771bab6",
 "motor-052/css/avatar2d-barril34-two-steel.webp": "124070df7a8379fe2a228736f452321f9f71ffcc3e00324b049da4d6074693e3",
 "motor-052/css/avatar2d-barril34-two-hands.webp": "e379ca215e1738568e568e773feef0e97b923247cbd1579af2bbfab08fcbdb57"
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
   if(expected && await hexHash(response.clone())!==expected)throw Error('conteúdo diferente da versão 0.6.7.34');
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
   // Avoid a burst of 537 simultaneous downloads.
   for(let i=0;i<paths.length;i+=6){
    const results=await Promise.allSettled(paths.slice(i,i+6).map(p=>prepareFile(cache,p)));
    const failure=results.find(r=>r.status==='rejected');
    if(failure)throw failure.reason;
   }
  }catch(error){
   console.error('Grimório — preparação da versão 0.6.7.34:',error);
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

self.addEventListener('message',e=>{if(e.data?.type==='GRIMORIO_VERSION') e.ports[0]?.postMessage({version:'0.6.7.34',notes:["Barril Pilus: novas poses de combate, magia e descanso, sem cauda, com mãos e empunhaduras integradas.","25 modelos novos: sete armas/focos e dezoito peças de vestuário (seis famílias completas). Ícones individuais e encaixes em todas as poses modulares.","Montante ocupa ambas as mãos. Troca de armas e peças sem atribuir objetos automaticamente; modelos disponíveis para o DM.","Elyndar, Vyne, inventário anterior e 3D desativado preservados."]});});
