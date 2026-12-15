/* Original local environment collection — image backgrounds, not navigable 3D worlds. */
(()=>{
'use strict';
const entries=[['elfica','Floresta élfica'],['castelo','Castelo humano'],['orc','Fortaleza orc'],['taverna','Taverna medieval'],['masmorra','Masmorra arcana'],['neve','Montanhas geladas'],['sakura','Jardim das Sakuras'],['dojo','Dojo ancestral'],['cidade','Cidade medieval'],['draconica','Cidadela dracónica'],['forja','Forja ancestral'],['subterranea','Santuário subterrâneo'],['arcana','Observatório arcano'],['celestial','Templo celestial'],['noite','Cidade noturna']].map(([id,name])=>({id,name,url:'motor-052/css/avatar-scene-'+id+'.webp'}));
const norm=v=>String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function suggested(c,mode){
 let d={};try{d=calc(c);}catch(_){}
 const race=norm([d.r?.name,d.r?.sub,c.race].join(' ')),cls=norm([d.cl?.name,c.sub,c.cls].join(' '));
 if(mode==='race'){
  if(/dracon|dragonborn/.test(race))return 'draconica';if(/drow|elfo negro|dark elf/.test(race))return 'subterranea';if(/elfo|elf\b|elfic/.test(race))return 'elfica';if(/orc/.test(race))return 'orc';if(/anao|dwarf/.test(race))return 'forja';if(/aasimar|celestial/.test(race))return 'celestial';if(/goliat|goliath/.test(race))return 'neve';if(/tiefling|infernal/.test(race))return 'draconica';if(/halfling|pequenino|gnomo/.test(race))return 'taverna';return 'cidade';
 }
 if(/samurai|ronin/.test(cls))return 'sakura';if(/monge|monk/.test(cls))return 'dojo';if(/mago|feiticeir|bruxo|warlock|wizard|sorcerer/.test(cls))return 'arcana';if(/paladin|clerig|cleric/.test(cls))return 'celestial';if(/ladin|rogue|assassin/.test(cls))return 'noite';if(/druid|ranger|patrulheir|guardabosques/.test(cls))return 'elfica';if(/artific|artificer/.test(cls))return 'forja';if(/barbar/.test(cls))return 'neve';if(/bardo|bard/.test(cls))return 'taverna';if(/guerreir|fighter/.test(cls))return 'castelo';return 'cidade';
}
const imageOK=v=>typeof v==='string'&&v.length<2800000&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(v);
function resolve(c,p){if(p.sceneMode==='race'||p.sceneMode==='class')return entries.find(e=>e.id===suggested(c,p.sceneMode));if(p.scene==='custom'&&imageOK(p.background))return {id:'custom',name:'Fundo personalizado',url:p.background};if(p.scene==='none')return {id:'none',name:'Sem cenário',url:''};return entries.find(e=>e.id===p.scene)||entries[0];}
window.GrimorioAvatarScenes=Object.freeze({entries,suggested,resolve,imageOK});
})();
