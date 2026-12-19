
"use strict";
const $=id=>document.getElementById(id);
const app=$("app");
const attrs=["FOR","DES","CON","INT","SAB","CAR"];
const key="grimorio_online_v03";
const zero=()=>[0,0,0,0,0,0];
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2);
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const num=(v,d=0)=>Number.isFinite(Number(v))?Number(v):d;
const val=id=>$(id).value;
const n=id=>num(val(id));
const options=(arr,selected)=>arr.map(v=>`<option ${v===selected?"selected":""}>${esc(v)}</option>`).join("");
const xpTable=[0,300,900,2700,6500,14000,23000,34000,48000,64000,85000,100000,120000,140000,165000,195000,225000,265000,305000,355000];
const races=[
["Humano","",[1,1,1,1,1,1],9],
["Elfo","Alto elfo",[0,2,0,1,0,0],9],
["Elfo","Elfo da floresta",[0,2,0,0,1,0],10.5],
["Elfo","Drow",[0,2,0,0,0,1],9],
["Anão","Colinas",[0,0,2,0,1,0],7.5],
["Anão","Montanhas",[2,0,2,0,0,0],7.5],
["Halfling","Pés-leves",[0,2,0,0,0,1],7.5],
["Halfling","Robusto",[0,2,1,0,0,0],7.5],
["Gnomo","Rocha",[0,0,1,2,0,0],7.5],
["Gnomo","Floresta",[0,1,0,2,0,0],7.5],
["Draconato","",[2,0,0,0,0,1],9],
["Tiefling","",[0,0,0,1,0,2],9],
["Meio-orc","",[2,0,1,0,0,0],9],
["Meio-elfo","",[0,0,0,0,0,2],9]
].map((r,i)=>({id:"r"+i,name:r[0],sub:r[1],bonus:r[2],speed:r[3],notes:"",edition:"2014"}));
const modern=[
["Humano","",9],["Elfo","Alto elfo",9],
["Elfo","Elfo da floresta",10.5],
["Elfo","Drow",9],["Anão","",9],
["Halfling","",9],["Gnomo","Rocha",9],
["Gnomo","Floresta",9],["Draconato","",9],
["Tiefling","Infernal",9],
["Tiefling","Abissal",9],
["Tiefling","Ctónico",9],
["Aasimar","",9],["Goliath","",10.5],
["Orc","",9]
].map((r,i)=>({id:"m"+i,name:r[0],sub:r[1],bonus:zero(),speed:r[2],edition:"2024",notes:""}));
// Original summaries of SRD ancestry traits; descriptive until combat/magic engines exist.
const originTraits={
 Humano:'Versátil; em 2024 recebe inspiração heroica após descanso longo e um talento de origem adicional.',
 Elfo:'Ancestralidade feérica; transe. A linhagem determina capacidades adicionais.',
 Anão:'Resiliência contra veneno; características adicionais conforme a edição.',
 Halfling:'Sorte, coragem e agilidade.',
 Gnomo:'Astúcia gnómica; capacidades dependentes da linhagem.',
 Draconato:'Arma de sopro e resistência conforme ancestralidade dracónica.',
 Tiefling:'Legado mágico e resistência conforme linhagem.',
 'Meio-orc':'Resistência implacável e ataques selvagens.',
 'Meio-elfo':'Ancestralidade feérica e versatilidade.',
 Aasimar:'Resistência radiante e necrótica; cura e revelação celestial.',
 Goliath:'Ancestralidade gigante; capacidade de transporte e transformação de tamanho.',
 Orc:'Ímpeto de adrenalina e resistência implacável.'
};
for(const r of [...races,...modern]){
 const dark=['Elfo','Anão','Gnomo','Tiefling','Meio-orc','Meio-elfo','Aasimar','Orc'].includes(r.name);
 r.details={size:['Halfling','Gnomo'].includes(r.name)?'Pequeno':r.edition==='2024'&&['Humano','Aasimar','Tiefling'].includes(r.name)?'Pequeno ou Médio':'Médio',darkvision:r.sub==='Drow'||(r.edition==='2024'&&['Anão','Orc'].includes(r.name))?36:dark?18:0,fly:0,swim:0,climb:0,languages:r.edition==='2014'?'Comum; outros conforme a raça':'Definidos na criação da personagem',resistances:r.name==='Anão'?'Veneno':r.name==='Aasimar'?'Radiante, necrótico':r.name==='Tiefling'?(r.sub==='Abissal'?'Veneno':r.sub==='Ctónico'?'Necrótico':'Fogo'):'',traits:originTraits[r.name]||''};
}
function originSummary(r,c){
 if(!r)return '';
 const d={...(r.details||{}),...(c?.originDetails||{})};
 return `<section class="grim-origin"><h3>O Livro das Origens</h3>${img(r.image,'itemimg','📖')}<p><strong>${esc(r.name)} ${esc(r.sub)}</strong> · ${esc(r.edition)}</p><p>${esc(d.size||'Não definido')} · Visão no escuro: ${esc(d.darkvision??'Não definida')} m</p><p>Voo: ${esc(d.fly??0)} m · Natação: ${esc(d.swim??0)} m · Escalada: ${esc(d.climb??0)} m</p>${[['Idiomas','languages'],['Proficiências','proficiencies'],['Resistências','resistances'],['Imunidades','immunities'],['Vulnerabilidades','vulnerabilities'],['Capacidades (registo manual)','traits']].map(([label,key])=>d[key]?`<p><strong>${label}:</strong> ${esc(d[key])}</p>`:'').join('')}<p>${esc(r.notes||'')}</p></section>`;
}
const classes=[
["Bárbaro",12,"FOR,CON","Berserker",3],
["Bardo",8,"DES,CAR","Colégio do Conhecimento",3],
["Clérigo",8,"SAB,CAR","Domínio da Vida",1],
["Druida",8,"INT,SAB","Círculo da Terra",2],
["Guerreiro",10,"FOR,CON","Campeão",3],
["Monge",8,"FOR,DES","Mão Aberta",3],
["Paladino",10,"SAB,CAR","Juramento de Devoção",3],
["Patrulheiro",10,"FOR,DES","Caçador",3],
["Ladino",8,"DES,INT","Ladrão",3],
["Feiticeiro",6,"CON,CAR","Linhagem Dracónica",1],
["Bruxo",8,"SAB,CAR","Infernal",1],
["Mago",6,"INT,SAB","Evocação",2],
["Artífice",8,"CON,INT","",3]
].map((c,i)=>({id:"c"+i,name:c[0],die:c[1],saves:c[2],subs:c[3]?[c[3]]:[],unlock:c[4],bonus:zero(),notes:"",edition:"Ambas"}));

const classMilestones=[["1:Fúria;1:Defesa sem armadura;2:Ataque imprudente;2:Sentido de perigo;5:Ataque Extra;5:Movimento rápido;7:Instinto selvagem;9:Crítico brutal;11:Fúria implacável;15:Fúria persistente;18:Força indomável;20:Campeão primordial", "1:Fúria;1:Defesa sem armadura;1:Maestria com armas;2:Ataque imprudente;2:Sentido de perigo;3:Conhecimento primordial;5:Ataque Extra;5:Movimento rápido;7:Instinto selvagem;9:Golpe brutal;11:Fúria implacável;15:Fúria persistente;18:Força indomável;20:Campeão primordial"], ["1:Conjuração;1:Inspiração bárdica;2:Versatilidade;2:Canção de descanso;3:Especialização;5:Fonte de inspiração;10:Segredos mágicos;20:Inspiração superior", "1:Conjuração;1:Inspiração bárdica;2:Versatilidade;2:Especialização;5:Fonte de inspiração;7:Contraencanto;10:Segredos mágicos;18:Inspiração superior;20:Palavras da criação"], ["1:Conjuração;2:Canalizar divindade;5:Destruir mortos-vivos;10:Intervenção divina", "1:Conjuração;1:Ordem divina;2:Canalizar divindade;5:Expulsar mortos-vivos melhorado;7:Golpes abençoados;10:Intervenção divina;20:Intervenção divina maior"], ["1:Conjuração;1:Idioma druídico;2:Forma selvagem;18:Feitiços de besta;20:Arqu druida", "1:Conjuração;1:Idioma druídico;1:Ordem primordial;2:Forma selvagem;2:Companheiro selvagem;5:Ressurgimento selvagem;7:Fúria elemental;18:Feitiços de besta;20:Arquidruida"], ["1:Estilo de combate;1:Segundo Fôlego;2:Surto de Ação;5:Ataque Extra;9:Indomável;11:Dois ataques extra;20:Três ataques extra", "1:Estilo de combate;1:Segundo Fôlego;1:Maestria com armas;2:Surto de Ação;2:Mente Tática;5:Ataque Extra;5:Movimento Tático;9:Indomável;9:Mestre Tático;11:Dois ataques extra;13:Ataques Estudados;20:Três ataques extra"], ["1:Artes marciais;1:Defesa sem armadura;2:Ki;2:Movimento sem armadura;5:Ataque Extra;5:Golpe atordoante;7:Evasão;14:Alma de diamante;20:Eu perfeito", "1:Artes marciais;1:Defesa sem armadura;2:Foco do monge;2:Movimento sem armadura;3:Desviar ataques;5:Ataque Extra;5:Golpe atordoante;7:Evasão;14:Disciplina superior;20:Corpo e mente"], ["1:Sentido divino;1:Imposição das mãos;2:Conjuração;2:Estilo de combate;2:Castigo divino;5:Ataque Extra;6:Aura de proteção;10:Aura de coragem;14:Toque purificador", "1:Imposição das mãos;1:Conjuração;1:Maestria com armas;2:Estilo de combate;2:Castigo do paladino;3:Canalizar divindade;5:Ataque Extra;6:Aura de proteção;10:Aura de coragem;14:Toque restaurador"], ["1:Inimigo favorito;1:Explorador natural;2:Conjuração;2:Estilo de combate;5:Ataque Extra;10:Ocultar-se à vista;18:Sentidos selvagens;20:Matador de inimigos", "1:Conjuração;1:Inimigo favorito;1:Maestria com armas;2:Explorador hábil;2:Estilo de combate;5:Ataque Extra;9:Especialização;10:Incansável;18:Sentidos selvagens;20:Matador de inimigos"], ["1:Especialização;1:Ataque furtivo;1:Gíria de ladrões;2:Ação astuta;5:Esquiva sobrenatural;7:Evasão;11:Talento fiável;20:Golpe de sorte", "1:Especialização;1:Ataque furtivo;1:Gíria de ladrões;1:Maestria com armas;2:Ação astuta;3:Mira firme;5:Esquiva sobrenatural;5:Golpe astuto;7:Evasão;7:Talento fiável;20:Golpe de sorte"], ["1:Conjuração;2:Fonte de magia;3:Metamagia;20:Restauração feérica", "1:Conjuração;1:Feitiçaria inata;2:Fonte de magia;2:Metamagia;5:Restauração feérica;7:Feitiçaria encarnada;20:Apoteose arcana"], ["1:Magia de pacto;2:Invocações místicas;3:Dádiva do pacto;11:Arcano místico;20:Mestre místico", "1:Magia de pacto;1:Invocações místicas;2:Astúcia mágica;9:Contactar patrono;11:Arcano místico;20:Mestre místico"], ["1:Conjuração;1:Recuperação arcana;18:Maestria de feitiços;20:Feitiços de assinatura", "1:Conjuração;1:Recuperação arcana;2:Erudito;5:Memorizar feitiço;18:Maestria de feitiços;20:Feitiços de assinatura"]];
function classUnlock(cl,edition){return edition==="2024"&&classes.includes(cl)&&classes.indexOf(cl)<12?3:cl?.unlock||3;}

const subclassNames = {"2014": [["Berserker", "Guerreiro Totémico", "Guardião Ancestral", "Arauto da Tempestade", "Fanático", "Magia Selvagem", "Besta", "Gigante"], ["Colégio do Conhecimento", "Colégio do Valor", "Colégio do Glamour", "Colégio das Espadas", "Colégio dos Sussurros", "Colégio da Eloquência", "Colégio da Criação", "Colégio dos Espíritos"], ["Domínio da Vida", "Domínio da Luz", "Domínio da Guerra", "Domínio do Conhecimento", "Domínio da Natureza", "Domínio da Tempestade", "Domínio da Trapaça", "Domínio da Forja", "Domínio da Sepultura", "Domínio da Ordem", "Domínio da Paz", "Domínio do Crepúsculo", "Domínio Arcano", "Domínio da Morte"], ["Círculo da Terra", "Círculo da Lua", "Círculo dos Sonhos", "Círculo do Pastor", "Círculo dos Esporos", "Círculo das Estrelas", "Círculo do Fogo Selvagem"], ["Campeão", "Mestre de Batalha", "Cavaleiro Arcano", "Arqueiro Arcano", "Cavaleiro", "Samurai", "Cavaleiro Rúnico", "Guerreiro Psíquico", "Cavaleiro do Eco", "Dragão Púrpura"], ["Mão Aberta", "Sombra", "Quatro Elementos", "Mestre Bêbedo", "Kensei", "Alma Solar", "Morte Longa", "Misericórdia", "Dragão Ascendente", "Eu Astral"], ["Juramento de Devoção", "Juramento dos Anciãos", "Juramento de Vingança", "Juramento da Conquista", "Juramento da Redenção", "Juramento da Glória", "Juramento dos Vigilantes", "Quebrador de Juramento", "Juramento da Coroa"], ["Caçador", "Mestre das Bestas", "Perseguidor Sombrio", "Andarilho do Horizonte", "Matador de Monstros", "Andarilho Feérico", "Guardião do Enxame", "Guardião Dracónico"], ["Ladrão", "Assassino", "Trapaceiro Arcano", "Inquisitivo", "Mestre das Intrigas", "Explorador", "Espadachim", "Fantasma", "Lâmina da Alma"], ["Linhagem Dracónica", "Magia Selvagem", "Alma Divina", "Magia das Sombras", "Feitiçaria da Tempestade", "Mente Aberrante", "Alma Mecânica", "Magia Lunar"], ["Infernal", "Arquifada", "Grande Antigo", "Celestial", "Hexblade", "Insondável", "Génio", "Morto-Vivo", "Imortal"], ["Evocação", "Abjuração", "Conjuração", "Adivinhação", "Encantamento", "Ilusão", "Necromancia", "Transmutação", "Magia de Guerra", "Cantor de Lâminas", "Ordem dos Escribas", "Cronurgia", "Graviturgia"], ["Alquimista", "Armeiro", "Artilheiro", "Ferreiro de Batalha"]], "2024": [["Berserker", "Coração Selvagem", "Árvore do Mundo", "Fanático"], ["Colégio do Conhecimento", "Colégio do Valor", "Colégio do Glamour", "Colégio da Dança"], ["Domínio da Vida", "Domínio da Luz", "Domínio da Guerra", "Domínio da Trapaça"], ["Círculo da Terra", "Círculo da Lua", "Círculo das Estrelas", "Círculo do Mar"], ["Campeão", "Mestre de Batalha", "Cavaleiro Arcano", "Guerreiro Psíquico"], ["Mão Aberta", "Sombra", "Elementos", "Misericórdia"], ["Juramento de Devoção", "Juramento dos Anciãos", "Juramento de Vingança", "Juramento da Glória"], ["Caçador", "Mestre das Bestas", "Perseguidor Sombrio", "Andarilho Feérico"], ["Ladrão", "Assassino", "Trapaceiro Arcano", "Lâmina da Alma"], ["Linhagem Dracónica", "Magia Selvagem", "Mente Aberrante", "Alma Mecânica"], ["Infernal", "Arquifada", "Grande Antigo", "Celestial"], ["Evocação", "Abjuração", "Adivinhação", "Ilusão"], ["Alquimista", "Armeiro", "Artilheiro", "Ferreiro de Batalha"]]};
const subclassLevels2014=[[3,6,10,14],[3,6,14],[1,2,6,8,17],[2,6,10,14],[3,7,10,15,18],[3,6,11,17],[3,7,15,20],[3,7,11,15],[3,9,13,17],[1,6,14,18],[1,6,10,14],[2,6,10,14],[3,5,9,15]];
const subclassLevels2024=[[3,6,10,14],[3,6,14],[3,6,17],[3,6,10,14],[3,7,10,15,18],[3,6,11,17],[3,7,15,20],[3,7,11,15],[3,9,13,17],[3,6,14,18],[3,6,10,14],[3,6,10,14],[3,5,9,15]];
function customSubs(){return Array.isArray(db.subclasses)?db.subclasses:[];}
function subCatalog(cl,ed){if(!cl)return [];const i=classes.indexOf(cl), editions=ed==='Homebrew'?['2014','2024']:[ed];const names=new Set(cl.subs||[]);if(i>=0)for(const e of editions)for(const name of (subclassNames[e]?.[i]||[]))names.add(name);const rows=[...names].map(name=>({classId:cl.id,edition:ed,name,unlock:classUnlock(cl,ed),progression:i<0?[]:(ed==='2024'?subclassLevels2024:subclassLevels2014)[i].map(level=>({level,name:'Capacidade de subclasse — preencher regras próprias'})),source:'Referência nominal / níveis indicativos'}));for(const r of customSubs().filter(r=>r.classId===cl.id&&(r.edition===ed||r.edition==='Ambas'||ed==='Homebrew'))){const j=rows.findIndex(x=>x.name===r.name);if(j>=0)rows[j]=r;else rows.push(r);}return rows;}
function subUnlock(cl,ed,name){return subCatalog(cl,ed).find(r=>r.name===name)?.unlock||classUnlock(cl,ed);}
function subDetail(r){return `<details><summary>${esc(r.name)} · Nv. ${r.unlock}</summary>${r.image?img(r.image,'itemimg',''):''}<p>${esc(r.description||r.source||'Homebrew')}</p>${(r.progression||[]).map(x=>`<p>Nv. ${x.level} — ${esc(x.name)}</p>`).join('')}</details>`;}
function subclassLibrary(){const host=$('subLibrary');if(!host)return;host.innerHTML=`<h3>Grande Compêndio das Subclasses</h3><p>Referências nominais; regras não incluídas. Níveis indicativos. Artífice: referências da versão anterior, não validadas para 2024.</p><label>Edição</label><select id="scEd">${options(['2014','2024','Homebrew'],'2024')}</select><label>Classe</label><select id="scClass"></select><label>Pesquisar</label><input id="scSearch"><button id="scNew">+ Subclasse</button><button id="scExport">Exportar Homebrew JSON</button><label>Importar Homebrew JSON</label><input id="scFile" type="file" accept=".json"><button id="scImport">Importar</button><div id="scEdit"></div><div id="scResults"></div>`;
function cls(){return classList(val('scEd')).find(c=>c.id===val('scClass'));}function results(){const q=val('scSearch').toLowerCase();const rows=subCatalog(cls(),val('scEd')).filter(r=>r.name.toLowerCase().includes(q));$('scResults').innerHTML=rows.map((r,i)=>`<section>${subDetail(r)}<button data-sc="${i}">Personalizar / editar</button><button data-dup="${i}">Duplicar</button></section>`).join('');host.querySelectorAll('[data-sc]').forEach(b=>b.onclick=()=>editor(rows[Number(b.dataset.sc)]));host.querySelectorAll('[data-dup]').forEach(b=>b.onclick=()=>editor({...rows[Number(b.dataset.dup)],name:rows[Number(b.dataset.dup)].name+' (variante)',id:undefined}));}
function refresh(){ $('scClass').innerHTML=classList(val('scEd')).map(c=>`<option value="${esc(c.id)}">${esc(c.name)}</option>`).join('');results();}function editor(r={}){const cl=cls();if(!cl)return;const ed=val('scEd');$('scEdit').innerHTML=`<section><label>Nome</label><input id="scName" value="${esc(r.name||'')}"><label>Nível de desbloqueio</label><input id="scUnlock" type="number" min="1" max="20" value="${r.unlock||classUnlock(cl,ed)}"><label>Descrição e recursos</label><textarea id="scDesc">${esc(r.description||'')}</textarea><label>Progressão: nível | capacidade (uma por linha)</label><textarea id="scProg">${esc((r.progression||[]).map(x=>x.level+' | '+x.name).join('\n'))}</textarea><label>Imagem</label><input id="scImage" type="file" accept="image/*"><button id="scSave">Guardar subclasse</button></section>`;btn('scSave',async()=>{try{const progression=val('scProg').split(/\r?\n/).filter(x=>x.trim()).map(x=>{const [l,...n]=x.split('|');return {level:Number(l),name:n.join('|').trim()};});const row=validateSub({classId:cl.id,edition:ed,name:val('scName'),unlock:Number(val('scUnlock')),description:val('scDesc'),progression,image:await imageFile($('scImage').files[0])||r.image||''});await mergeSubs([row]);$('scEdit').innerHTML='';results();}catch(e){alert(e.message);}});}
$('scEd').onchange=refresh;$('scClass').onchange=results;$('scSearch').oninput=results;btn('scNew',()=>editor());btn('scExport',()=>{const u=URL.createObjectURL(new Blob([JSON.stringify({subclasses:customSubs()},null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=u;a.download='grimorio-subclasses.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),2000);});btn('scImport',async()=>{try{const f=$('scFile').files[0];if(!f||f.size>20000000)throw Error('Seleciona um JSON até 20 MB.');const data=JSON.parse(await f.text());const rows=Array.isArray(data)?data:data.subclasses;if(!Array.isArray(rows))throw Error('Formato inválido');const clean=rows.map(validateSub);if(confirm('Importar '+clean.length+' subclasses? Nomes iguais na mesma classe e edição serão atualizados.')){await mergeSubs(clean);results();}}catch(e){alert(e.message);}});refresh();}
function validateSub(r){if(!r||![...classes,...db.classes].some(c=>c.id===r.classId)||!['2014','2024','Homebrew','Ambas'].includes(r.edition)||typeof r.name!=='string'||!r.name.trim()||!Number.isInteger(r.unlock)||r.unlock<1||r.unlock>20||!Array.isArray(r.progression)||r.progression.some(x=>!x||!Number.isInteger(x.level)||x.level<r.unlock||x.level>20||typeof x.name!=='string'||!x.name.trim()))throw Error('Subclasse inválida: '+String(r?.name||''));return {classId:r.classId,edition:r.edition,name:r.name.trim(),unlock:r.unlock,description:String(r.description||''),progression:r.progression.map(x=>({level:x.level,name:x.name})),image:typeof r.image==='string'&&/^data:image\/(jpeg|png|webp);base64,/.test(r.image)?r.image:''};}
async function mergeSubs(rows){const before=db.subclasses;const next=[...customSubs()];for(const r of rows){const i=next.findIndex(x=>x.classId===r.classId&&x.edition===r.edition&&x.name===r.name);if(i<0)next.push(r);else next[i]=r;}db.subclasses=next;if(!await save()){db.subclasses=before;throw Error('Não foi possível guardar.');}}

function classProgress(cl,edition,sub=""){
 if(!cl)return [];
 const index=classes.indexOf(cl), modern=edition==="2024";
 let rows=index>=0&&index<classMilestones.length?classMilestones[index][modern?1:0].split(";").map(line=>{const [level,...rest]=line.split(":");return {level:Number(level),name:rest.join(":")};}):[];
 if(index>=0&&index<12){const levels=index===4?[4,6,8,12,14,16,19]:index===8?[4,8,10,12,16,19]:[4,8,12,16,19];rows.push(...levels.map(level=>({level,name:modern&&level===19?"Talento épico":"Melhoria de atributos / talento"})));}
 const unlock=classUnlock(cl,edition);
 if(subCatalog(cl,edition).length)rows.push({level:sub?subUnlock(cl,edition,sub):unlock,name:"Subclasse: "+(sub||"Consultar compêndio")});
 if(sub){const entry=subCatalog(cl,edition).find(r=>r.name===sub);for(const row of entry?.progression||[])rows.push(row);}
 for(const row of cl.progression||[])if(Number.isInteger(row.level)&&row.level>=1&&row.level<=20&&row.name&&(!row.sub||row.sub===sub))rows.push(row);
 return rows.sort((a,b)=>a.level-b.level);
}
function classSummary(cl,edition,level=1,sub=""){
 if(!cl)return "";
 const rows=classProgress(cl,edition,sub), list=rs=>rs.map(r=>`<p><strong>Nv. ${r.level}</strong> — ${esc(r.name)}</p>`).join("")||"<p>Sem registos.</p>";
 return `<details><summary>O Caminho do Aventureiro — ${esc(cl.name)}</summary>${img(cl.image,"portrait","⚔️")}<p>Dado de vida: d${cl.die} · Salvaguardas: ${esc(cl.saves)}</p><p>${esc(cl.proficiencies||"")}</p><p>${esc(cl.resources||"")}</p><small>Marcos selecionados; capacidades descritivas, não automatizadas.</small><h3>Desbloqueadas</h3>${list(rows.filter(r=>r.level<=level))}<h3>Próximas</h3>${list(rows.filter(r=>r.level>level))}</details>`;
}

const skills=[
["Acrobacia",1],["Adestrar animais",4],
["Arcana",3],["Atletismo",0],
["Enganação",5],["História",3],
["Intuição",4],["Intimidação",5],
["Investigação",3],["Medicina",4],
["Natureza",3],["Perceção",4],
["Atuação",5],["Persuasão",5],
["Religião",3],["Prestidigitação",1],
["Furtividade",1],["Sobrevivência",4]
];
let db={characters:[],races:[],classes:[],guild:{name:"A nossa guilda",gold:0,notes:""},selected:null};
let page="Ficha",editing=null;
if(window.grimorioInitialData) db=window.grimorioInitialData;
function status(s){$("status").textContent=s}
let pending=Promise.resolve();
let saveSequence=0;
function save(){
 const sequence=++saveSequence;
 status("A guardar alterações…");
 const snapshot=JSON.parse(JSON.stringify(db));
 const task=pending.then(()=>GrimorioDB.save(snapshot));
 pending=task.catch(()=>{});
 return task.then(()=>{if(sequence===saveSequence)status("✓ Dados guardados em IndexedDB");return true;},e=>{status("Erro ao guardar: "+e.message);alert("Não foi possível guardar. Exporta uma cópia de segurança.");return false;});
}
function character(){
return db.characters.find(c=>c.id===db.selected);
}
function raceList(edition){
return [...races,...modern,...db.races].filter(r=>r.edition===edition||r.edition==="Ambas"||edition==="Homebrew");
}
function classList(edition){
return [...classes,...db.classes].filter(c=>c.edition==="Ambas"||c.edition===edition||edition==="Homebrew");
}
function fresh(){
return {id:uid(),name:"",type:"Aventureiro",edition:"2014",race:"r0",cls:"c4",sub:"",level:1,xp:0,base:[15,14,13,12,10,8],origin:zero(),hp:null,hpOverride:"",acOverride:"",speedOverride:"",portrait:"",accent:"#d5b36c",items:[],coins:{Platina:0,Ouro:0,Prata:0,Cobre:0,Electro:0},skills:{},notes:"",background:""};
}
// Secondary classes are optional; legacy characters keep their original fields.
function multiRows(c){return Array.isArray(c.multiclass)?c.multiclass:[];}
function primaryLevel(c){return c.level-multiRows(c).reduce((a,r)=>a+num(r.level),0);}
function findClass(id){return [...classes,...db.classes].find(r=>r.id===id);}
function multiHP(c,con){const die=findClass(c.cls)?.die||8;return Math.max(1,die+con)+(primaryLevel(c)-1)*Math.max(1,Math.floor(die/2)+1+con)+multiRows(c).reduce((a,r)=>a+r.level*Math.max(1,Math.floor((findClass(r.cls)?.die||8)/2)+1+con),0);}
function multiSummary(c){const rows=multiRows(c);return classSummary(findClass(c.cls),c.edition,primaryLevel(c),c.sub)+rows.map(r=>classSummary(findClass(r.cls),r.edition,r.level,r.sub)).join('')+(rows.length?`<section><h3>Múltiplos Caminhos</h3>${[{cls:c.cls,level:primaryLevel(c),sub:c.sub},...rows].map(r=>`<p>${esc(findClass(r.cls)?.name||r.cls)} · Nv. ${r.level} · ${r.level}d${findClass(r.cls)?.die||8} · ${esc(r.sub||'Sem subclasse')}</p>`).join('')}<small>Salvaguardas da classe inicial; outras proficiências são manuais. Ataques Extra não se acumulam.</small></section>`:'');}
function multiRequirement(id,s){const req=[[0],[5],[4],[4],[0,1],[1,4],[0,5],[1,4],[1],[5],[5],[3],[3]][classes.findIndex(r=>r.id===id)];return !req|| (id==='c4'?req.some(i=>s[i]>=13):req.every(i=>s[i]>=13));}
function calc(c){
const r=[...races,...modern,...db.races].find(r=>r.id===c.race);
const cl=[...classes,...db.classes].find(r=>r.id===c.cls);
const equipped=c.items.filter(i=>i.equipped&&i.qty>0&&window.GrimorioEquipment?.canUse?.(c,i)!==false);
const scores=c.base.map((b,i)=>num(b)+num(r?.bonus?.[i])+num(cl?.bonus?.[i])+num(c.origin?.[i])+equipped.reduce((s,it)=>s+num(it.bonus?.[i]),0));
const mods=scores.map(v=>Math.floor((v-10)/2));
const prof=2+Math.floor((c.level-1)/4);
const die=cl?.die||8;
const autoHP=multiHP(c,mods[2]);
const hp=c.hpOverride!==""?Math.max(1,num(c.hpOverride)):autoHP;
const ac=10+mods[1]+equipped.reduce((s,i)=>s+num(i.ac),0);
return {r,cl,scores,mods,prof,hp,ac:c.acOverride!==""?num(c.acOverride):ac,speed:c.speedOverride!==""?num(c.speedOverride):r?.speed||9};
}
function signed(n){return (n>=0?"+":"")+n}
function img(src,cls,icon){
return src&&/^data:image\/(jpeg|png|webp);base64,/.test(src)?`<img class="${cls}" src="${esc(src)}">`:`<div class="placeholder">${icon}</div>`;
}
function imageFile(file){
return new Promise((resolve,reject)=>{
if(!file)return resolve(null);
const reader=new FileReader();
reader.onerror=reject;
reader.onload=()=>{
const im=new Image();
im.onerror=()=>reject(new Error("Imagem inválida"));
im.onload=()=>{
const scale=Math.min(1,600/Math.max(im.width,im.height));
const canvas=document.createElement("canvas");
canvas.width=Math.max(1,Math.round(im.width*scale));
canvas.height=Math.max(1,Math.round(im.height*scale));
canvas.getContext("2d").drawImage(im,0,0,canvas.width,canvas.height);
resolve(canvas.toDataURL("image/jpeg",0.7));
};
im.src=reader.result;
};
reader.readAsDataURL(file);
});
}
function btn(id,fn){$(id).onclick=fn}
function go(p){page=p;render()}
function render(){
const c=character();
document.documentElement.style.setProperty("--accent",c?.accent||"#d5b36c");
$("nav").innerHTML=["Salão","Ficha","Inventário","Carteira","Guilda","Homebrew","Equipamentos","Mais"].map(p=>`<button data-page="${p}" class="${page===p?"":"secondary"}">${p}</button>`).join("");
document.querySelectorAll("[data-page]").forEach(b=>b.onclick=()=>go(b.dataset.page));
if(page==="Salão"){app.replaceChildren();return;}
if(page==="Homebrew")return library();
if(page==="Equipamentos"){app.replaceChildren();return;}
if(page==="Guilda")return guild();
if(page==="Mais")return settings();
if(page==="Editar")return edit(editing);
if(!c||page==="Ficha")return sheet();
if(page==="Inventário")return inventory(c);
if(page==="Carteira")return wallet(c);
}
function sheet(){
const c=character();
app.innerHTML=`<label>Selecionar personagem</label><select id="choose"><option value="">Escolher...</option>${db.characters.map(x=>`<option value="${esc(x.id)}" ${x.id===db.selected?"selected":""}>${esc(x.name)} · ${esc(x.type)}</option>`).join("")}</select><button id="new">+ Nova personagem</button><div id="sheet"></div>`;
btn("new",()=>{editing=fresh();go("Editar")});
$("choose").onchange=async()=>{db.selected=val("choose");await save();render()};
if(!c){$("sheet").innerHTML="<section>Cria o teu primeiro aventureiro.</section>";return}
const d=calc(c);
const hp=Math.max(0,Math.min(d.hp,c.hp??d.hp));
const next=xpTable[c.level];
const start=xpTable[c.level-1]||0;
const progress=next?Math.max(0,Math.min(100,(c.xp-start)/(next-start)*100)):100;
$("sheet").innerHTML=`<section>${img(c.portrait,"portrait","⚔️")}<h2>${esc(c.name)}</h2><p>${esc(d.r?.name||"")} ${esc(d.r?.sub||"")} · ${esc(d.cl?.name||"")} ${esc(c.sub)}${multiRows(c).map(r=>" / "+esc(findClass(r.cls)?.name||r.cls)+" "+r.level).join("")} · Nível ${c.level}</p><small>Regras ${esc(c.edition)}</small><h3>Vida: ${hp}/${d.hp}</h3><div class="bar"><div style="width:${hp/d.hp*100}%;background:#b24c4c"></div></div><div class="grid"><button id="damage">− Dano</button><button id="heal">+ Cura</button></div><h3>XP: ${c.xp} / ${next??"Máximo"}</h3><div class="bar"><div style="width:${progress}%"></div></div><button id="xpadd">+ Experiência</button><button id="levelup" class="secondary">Subir nível</button></section>
<div class="stats">${attrs.map((a,i)=>`<div class="stat"><small>${a}</small><strong>${d.scores[i]}</strong>${signed(d.mods[i])}</div>`).join("")}</div>
<section class="grid"><div>Armadura <h2>${d.ac}</h2></div><div>Proficiência <h2>+${d.prof}</h2></div><div>Iniciativa <h2>${signed(d.mods[1])}</h2></div><div>Velocidade <h2>${d.speed} m</h2></div></section>
<section><h3>Salvaguardas</h3>${attrs.map((a,i)=>`<p>${a}: ${signed(d.mods[i]+((d.cl?.saves||"").split(",").includes(a)?d.prof:0))}</p>`).join("")}<h3>Perícias</h3>${skills.map(([s,i])=>`<label>${s}: ${signed(d.mods[i]+Math.floor(d.prof*num(c.skills[s])))}</label><select data-skill="${esc(s)}">${[[0,"Sem proficiência"],[0.5,"Meia proficiência"],[1,"Proficiência"],[2,"Especialização"]].map(([j,x])=>`<option value="${j}" ${num(c.skills[s])===j?"selected":""}>${x}</option>`).join("")}</select>`).join("")}</section>
<section><h3>História e habilidades</h3><p>${esc(c.notes)}</p><p>${esc(d.r?.notes||"")}</p><p>${esc(d.cl?.notes||"")}</p>${originSummary(d.r,c)}${multiSummary(c)}</section><button id="edit">Editar personagem</button>`;
btn("edit",()=>{editing=JSON.parse(JSON.stringify(c));go("Editar")});
async function changeHP(sign){
const v=prompt("Quantidade de pontos de vida","1");
if(v===null)return;
if(window.grimVitalChange){await window.grimVitalChange(c,sign,Math.max(0,num(v)));return;}c.hp=Math.max(0,Math.min(d.hp,hp+sign*Math.max(0,num(v))));await save();render();
}
btn("damage",()=>changeHP(-1));
btn("heal",()=>changeHP(1));
btn("xpadd",async()=>{const v=prompt("XP a adicionar","100");if(v===null)return;c.xp=Math.max(0,c.xp+num(v));await save();render()});
btn("levelup",async()=>{if(c.level<20){if(multiRows(c).length){editing=JSON.parse(JSON.stringify(c));go("Editar");return;}c.level++;await save();render()}});
document.querySelectorAll("[data-skill]").forEach(el=>el.onchange=async()=>{c.skills[el.dataset.skill]=num(el.value);await save();render()});
}
function edit(c){
app.innerHTML=`<section><h2>Editar personagem</h2>
<label>Nome</label><input id="name" value="${esc(c.name)}">
<label>Tipo</label><select id="type">${options(["Aventureiro","NPC","Familiar","Invocação","Companheiro"],c.type)}</select>
<label>Regras</label><select id="edition">${options(["2014","2024","Homebrew"],c.edition)}</select>
<label>Raça / Sub-raça</label><select id="race"></select>
<label>Classe</label><select id="cls"></select>
<label>Subclasse</label><select id="sub"></select><small id="subHint"></small>
<section><h3>Múltiplos Caminhos</h3><small>O nível abaixo é o nível da classe inicial. O total inclui as classes secundárias.</small><div id="multiRows"></div><button type="button" id="multiAdd" class="secondary">+ Classe secundária</button><p id="multiTotal"></p></section><label>Antecedente</label><input id="background" value="${esc(c.background)}"><small>Em 2024, introduz os bónus do antecedente nos campos de origem / extra abaixo. Os valores existentes não são substituídos.</small><div id="originInfo"></div><details><summary>Características de origem — alterações manuais</summary>${originFields(c.originDetails||{},true)}</details>
<div class="grid"><div><label>Nível</label><input type="number" id="level" min="1" max="20" value="${primaryLevel(c)}"></div><div><label>XP</label><input type="number" id="xp" min="0" value="${c.xp}"></div></div>
<h3>Atributos base</h3><div class="stats">${attrs.map((a,i)=>`<div><label>${a}</label><input id="base${i}" type="number" value="${c.base[i]}"><label>Bónus de origem / extra</label><input id="origin${i}" type="number" value="${c.origin[i]}"></div>`).join("")}</div>
<div id="preview"></div>
<h3>Valores manuais (opcionais)</h3>
<label>PV máximos</label><input id="hpOverride" type="number" value="${esc(c.hpOverride)}">
<label>Classe de armadura</label><input id="acOverride" type="number" value="${esc(c.acOverride)}">
<label>Velocidade</label><input id="speedOverride" type="number" value="${esc(c.speedOverride)}">
<label>Retrato</label><input id="portrait" type="file" accept="image/*">
<label>Cor do tema</label><input id="accent" type="color" value="${esc(c.accent)}">
<label>História, habilidades e notas</label><textarea id="notes">${esc(c.notes)}</textarea>
<button id="saveChar">Guardar personagem</button><button id="cancel" class="secondary">Cancelar</button></section>`;
let secondary=JSON.parse(JSON.stringify(multiRows(c)));
function drawMulti(){const host=$("multiRows");host.innerHTML=secondary.map((r,i)=>{const list=classList(r.edition);const cl=findClass(r.cls);return `<section><label>Edição</label><select data-me="${i}">${options(["2014","2024","Homebrew"],r.edition)}</select><label>Classe secundária</label><select data-mc="${i}">${list.map(x=>`<option value="${esc(x.id)}" ${x.id===r.cls?'selected':''}>${esc(x.name)}</option>`).join('')}</select><label>Subclasse</label><select data-ms="${i}"><option value="">Sem subclasse</option>${options([...new Set([...subCatalog(cl,r.edition).map(x=>x.name),...(r.sub?[r.sub]:[])])],r.sub)}</select><small>Desbloqueio: nível ${subUnlock(cl,r.edition,r.sub)}</small><label>Nível</label><input type="number" min="1" max="20" data-ml="${i}" value="${r.level}"><button type="button" data-mr="${i}">Remover classe</button></section>`}).join('');for(const e of host.querySelectorAll('select,input,button')){const d=e.dataset;if(d.mr!==undefined)e.onclick=()=>{secondary.splice(+d.mr,1);drawMulti();preview()};else e.onchange=()=>{if(d.me!==undefined){const r=secondary[+d.me];r.edition=e.value;r.cls=classList(r.edition)[0]?.id||'';r.sub='';}if(d.mc!==undefined){const r=secondary[+d.mc];r.cls=e.value;r.sub='';}if(d.ms!==undefined)secondary[+d.ms].sub=e.value;if(d.ml!==undefined)secondary[+d.ml].level=Math.max(1,Math.min(20,Math.floor(num(e.value,1))));drawMulti();preview();};}}
btn('multiAdd',()=>{const ed=val('edition'),used=new Set([val('cls'),...secondary.map(r=>r.cls)]),cl=classList(ed).find(x=>!used.has(x.id));if(!cl)return alert('Sem outras classes disponíveis.');secondary.push({cls:cl.id,edition:ed,sub:'',level:1});drawMulti();preview();});
function subs(selected){
const cl=classList(val("edition")).find(x=>x.id===val("cls"));
const unlock=subUnlock(cl,val("edition"),selected);
const available=[...new Set([...subCatalog(cl,val("edition")).map(r=>r.name),...(selected&&cl?.id===c.cls&&selected===c.sub?[selected]:[])])];
$("sub").innerHTML='<option value="">Sem subclasse</option>'+options(available,selected);
$("subHint").textContent=available.length?`Desbloqueio normal: nível ${unlock}. Antes desse nível, a escolha é apenas planeada ou uma exceção autorizada pelo Mestre.`:"Não existem subclasses registadas para esta classe. Podes criar uma classe Homebrew na Biblioteca.";
}
function lists(){
const edition=val("edition");
$("race").innerHTML=raceList(edition).map(r=>`<option value="${esc(r.id)}" ${r.id===c.race?"selected":""}>${esc(r.name)}${r.sub?" — "+esc(r.sub):""}</option>`).join("");
$("cls").innerHTML=classList(edition).map(r=>`<option value="${esc(r.id)}" ${r.id===c.cls?"selected":""}>${esc(r.name)}</option>`).join("");
subs(c.sub);
}
function read(){
return {...c,originDetails:readOriginFields(true),name:val("name").trim(),type:val("type"),edition:val("edition"),race:val("race"),cls:val("cls"),sub:val("sub"),multiclass:secondary.map(r=>({...r})),level:Math.max(1,Math.min(20,Math.floor(n("level"))))+secondary.reduce((a,r)=>a+r.level,0),xp:Math.max(0,n("xp")),base:attrs.map((a,i)=>n("base"+i)),origin:attrs.map((a,i)=>n("origin"+i)),background:val("background"),notes:val("notes"),hpOverride:val("hpOverride"),acOverride:val("acOverride"),speedOverride:val("speedOverride"),accent:val("accent")};
}
function preview(){
const x=read(),d=calc(x);
$("multiTotal").textContent="Nível total: "+x.level+(x.level>20?" — máximo 20":"");
$("originInfo").innerHTML=originSummary(d.r,read());
$("preview").innerHTML=`<h3>Resultado automático</h3><div class="stats">${attrs.map((a,i)=>`<div class="stat">${a}<strong>${d.scores[i]}</strong>${signed(d.mods[i])}</div>`).join("")}</div><p>PV: ${d.hp} · CA: ${d.ac} · Proficiência: +${d.prof} · Velocidade: ${d.speed} m</p>`;
}
lists();drawMulti();preview();
$("edition").onchange=()=>{lists();preview()};
$("cls").onchange=()=>{subs("");preview()};
$("level").oninput=()=>{subs(val("sub"));preview()};
app.querySelectorAll("input,select").forEach(el=>el.addEventListener("change",preview));
btn("cancel",()=>go("Ficha"));
btn("saveChar",async()=>{
const x=read();
if(!x.name)return alert("Introduz o nome.");
if(x.level>20)return alert('O nível total não pode exceder 20.');
const rows=multiRows(x),ids=[x.cls,...rows.map(r=>r.cls)];if(new Set(ids).size!==ids.length)return alert('Não podes repetir a mesma classe.');
if(rows.some(r=>!classList(r.edition).some(cl=>cl.id===r.cls)))return alert('Classe secundária inválida.');
const scores=calc({...x,items:[]}).scores;
if(rows.length&&(!ids.every(id=>multiRequirement(id,scores))||rows.some(r=>r.edition!==x.edition||r.sub&&r.level<subUnlock(findClass(r.cls),r.edition,r.sub)))&&!confirm('Existem requisitos de atributos, edição ou subclasse por cumprir. Autorizar exceção / escolha planeada?'))return;
const chosen=classList(x.edition).find(cl=>cl.id===x.cls);
if(x.sub&&primaryLevel(x)<subUnlock(chosen,x.edition,x.sub)&&!(x.sub===c.sub&&x.cls===c.cls&&x.edition===c.edition&&x.level===c.level)&&!confirm("Subclasse antes do nível normal. Guardar como escolha planeada ou exceção autorizada pelo Mestre?"))return;
$("saveChar").disabled=true;
try{
const photo=await imageFile($("portrait").files[0]);
if(photo)x.portrait=photo;
const old=db.characters.findIndex(y=>y.id===x.id);
if(old<0)db.characters.push(x);else db.characters[old]=x;
db.selected=x.id;
if(await save())go("Ficha");
}catch(e){alert(e.message)}
finally{if($("saveChar"))$("saveChar").disabled=false}
});
}
function inventory(c){
app.innerHTML=`<h2>Mochila de ${esc(c.name)}</h2><button id="addItem">+ Novo objeto</button><div class="grid">${c.items.map((it,i)=>`<section>${img(it.image,"itemimg","🎒")}<h3>${esc(it.name)}</h3><small>${esc(it.type)} · ${esc(it.rarity)}</small><p>Quantidade: ${it.qty}</p>${window.GrimorioCapacity?`<small class="carry-item-weight">${window.GrimorioCapacity.weight(it)===null?"Peso não definido":window.GrimorioCapacity.format(window.GrimorioCapacity.weight(it))+" kg/un. · "+window.GrimorioCapacity.format(window.GrimorioCapacity.weight(it)*Math.max(0,it.qty))+" kg total"}</small>`:""}<p>${esc(it.notes)}</p><button data-equip="${i}">${it.equipped?"Desequipar":"Equipar"}</button><button class="secondary" data-item="${i}">Editar</button></section>`).join("")}</div><div id="itemEditor"></div>`;
btn("addItem",()=>itemEditor(c,-1));
document.querySelectorAll("[data-item]").forEach(b=>b.onclick=()=>itemEditor(c,num(b.dataset.item)));
document.querySelectorAll("[data-equip]").forEach(b=>b.onclick=async()=>{const i=num(b.dataset.equip),it=c.items[i];if(window.GrimorioEquipment){b.disabled=true;try{const r=await window.GrimorioEquipment.toggle(c,i);if(r.ok)render();}finally{b.disabled=false;}return;}it.equipped=!it.equipped;await save();render()});
}
function itemEditor(c,i){
if(c.items[i]?.gearCatalogId&&window.GrimorioCatalog&&!window.GrimorioCatalog.isAdmin()){alert("Este artigo foi atribuído a partir da biblioteca. Só a gestão local do DM pode editar as suas características.");return;}
const it=c.items[i]||{name:"",type:"Arma",rarity:"Comum",qty:1,notes:"",image:"",bonus:zero(),ac:0,equipped:false};
$("itemEditor").innerHTML=`<section><h3>Editar objeto</h3><label>Nome</label><input id="iname" value="${esc(it.name)}"><label>Categoria</label><select id="itype">${options([...new Set(["Arma","Armadura","Escudo","Acessório","Bolsa","Poção","Pergaminho","Material","Comida","Bebida","Vestuário","Livro","Instrumento","Tesouro","Chave","Ferramenta","Ingrediente","Artefacto","Objeto","Outro",...(it.type?[it.type]:[])])],it.type)}</select>${window.GrimorioEquipment?'<label for="igear">Posição de equipamento</label><select id="igear">'+window.GrimorioEquipment.kindOptions(it)+'</select><small>Escolhe uma posição ou deixa a aplicação sugerir pelo nome e categoria.</small>':''}${window.GrimorioInventory?`<label for="invItemCategory">Separador de inventário</label><select id="invItemCategory">${window.GrimorioInventory.categoryOptions(c,it)}</select>`:""}<label>Raridade</label><select id="rarity">${options(["Comum","Incomum","Raro","Muito raro","Lendário","Artefacto"],it.rarity)}</select><label>Quantidade</label><input id="qty" type="number" min="0" value="${it.qty}">${window.GrimorioCapacity?.fields(it)||""}<label>Imagem</label><input id="iphoto" type="file" accept="image/*"><label>Descrição, dano e efeitos</label><textarea id="inotes">${esc(it.notes)}</textarea><h3>Bónus quando equipado</h3><div class="stats">${attrs.map((a,j)=>`<div><label>${a}</label><input id="ib${j}" type="number" value="${it.bonus[j]}"></div>`).join("")}</div><label>Bónus adicional de CA</label><input id="iac" type="number" value="${it.ac}"><button id="isave">Guardar objeto</button>${i>=0?'<button id="idelete" class="secondary">Eliminar</button>':""}</section>`;
window.GrimorioCapacity?.bindFields();
$("itemEditor").scrollIntoView();
btn("isave",async()=>{
if(!val("iname").trim())return alert("Introduz um nome.");
$("isave").disabled=true;
try{
const x={...it,name:val("iname").trim(),type:val("itype"),rarity:val("rarity"),qty:Math.max(0,Math.floor(n("qty"))),notes:val("inotes"),bonus:attrs.map((a,j)=>n("ib"+j)),ac:n("iac")};
const photo=await imageFile($("iphoto").files[0]);
if(photo)x.image=photo;
if($("igear"))x.gearKind=val("igear");
if($("invItemCategory")){const category=val("invItemCategory");if(category)x.inventoryCategory=category;else delete x.inventoryCategory;}
if(window.GrimorioCapacity){window.GrimorioCapacity.readFields(x);const result=window.GrimorioCapacity.checkAddition(c,i,x);if(!result.ok){alert(result.message);return;}}
if(i<0)c.items.push(x);else c.items[i]=x;
if(await save())render();else if(i<0)c.items.pop();else c.items[i]=it;
}catch(e){alert(e.message)}
finally{if($("isave"))$("isave").disabled=false}
});
if(i>=0)btn("idelete",async()=>{if(confirm("Eliminar objeto?")){c.items.splice(i,1);await save();render()}});
}
function wallet(c){
app.innerHTML=`<h2>Carteira</h2>${Object.entries(c.coins).map(([k,v],i)=>`<section><h3>🪙 ${esc(k)}</h3><input type="number" min="0" id="coin${i}" value="${v}"></section>`).join("")}<button id="moneySave">Guardar carteira</button><button id="newCoin" class="secondary">+ Nova moeda</button>`;
btn("moneySave",async()=>{Object.keys(c.coins).forEach((k,i)=>c.coins[k]=Math.max(0,n("coin"+i)));await save();render()});
btn("newCoin",async()=>{const k=prompt("Nome da moeda");if(k&&!(k in c.coins)){c.coins[k]=0;await save();render()}});
}
function guild(){
app.innerHTML=`<section><h2>Guilda</h2><label>Nome</label><input id="gname" value="${esc(db.guild.name)}"><label>Ouro coletivo</label><input id="ggold" type="number" value="${db.guild.gold}"><label>Missões e notas</label><textarea id="gnotes">${esc(db.guild.notes)}</textarea><button id="gsave">Guardar guilda</button></section><h2>Membros locais</h2>${db.characters.map(c=>`<section><h3>${esc(c.name)}</h3><p>${esc(c.type)} · Nível ${c.level}</p></section>`).join("")}`;
btn("gsave",async()=>{db.guild={...db.guild,name:val("gname"),gold:Math.max(0,n("ggold")),notes:val("gnotes")};await save()});
}
function originFields(d,optional=false){
 return [['size','Tamanho'],['darkvision','Visão no escuro (m)'],['fly','Voo (m)'],['swim','Natação (m)'],['climb','Escalada (m)'],['languages','Idiomas'],['proficiencies','Proficiências'],['resistances','Resistências'],['immunities','Imunidades'],['vulnerabilities','Vulnerabilidades'],['traits','Capacidades e requisitos por nível']].map(([k,label])=>`<label>${label}</label><input id="od_${k}" ${['darkvision','fly','swim','climb'].includes(k)?'type="number" min="0" step="0.5"':''} value="${esc(d[k]??'')}" placeholder="${optional?'Herdar da origem':'Não definido'}">`).join('');
}
function readOriginFields(optional=false){const out={};for(const k of ['size','darkvision','fly','swim','climb','languages','proficiencies','resistances','immunities','vulnerabilities','traits']){const v=val('od_'+k).trim();if(v!=='')out[k]=['darkvision','fly','swim','climb'].includes(k)?Math.max(0,num(v)):v;}return out;}
function library(){
app.innerHTML=`<h2>Biblioteca Homebrew</h2><button id="newRace">+ Raça / Sub-raça</button><button id="newClass">+ Classe / Subclasse</button><div id="libEdit"></div><section id="subLibrary"></section><details><summary>O Livro das Origens — catálogo existente</summary>${[...races,...modern].map(r=>originSummary(r)).join("")}</details><details><summary>O Caminho do Aventureiro — catálogo</summary>${["2014","2024"].map(ed=>`<h3>${ed}</h3>${classList(ed).map(cl=>classSummary(cl,ed)).join("")}`).join("")}</details><h3>Raças personalizadas</h3>${db.races.map((r,i)=>`<section>${esc(r.name)} — ${esc(r.sub)} <button data-r="${i}">Editar</button></section>`).join("")}<h3>Classes personalizadas</h3>${db.classes.map((c,i)=>`<section>${esc(c.name)} <button data-c="${i}">Editar</button></section>`).join("")}`;
subclassLibrary();
btn("newRace",()=>libEdit("race",-1));
btn("newClass",()=>libEdit("class",-1));
document.querySelectorAll("[data-r]").forEach(b=>b.onclick=()=>libEdit("race",num(b.dataset.r)));
document.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>libEdit("class",num(b.dataset.c)));
}
function libEdit(type,i){
const isRace=type==="race";
const list=isRace?db.races:db.classes;
const x=list[i]||{id:uid(),name:"",sub:"",bonus:zero(),speed:9,die:8,subs:[],unlock:3,saves:"",notes:"",edition:"Ambas"};
$("libEdit").innerHTML=`<section><h3>${isRace?"Raça / Sub-raça":"Classe / Subclasse"}</h3><label>Nome</label><input id="lname" value="${esc(x.name)}"><label>Edição</label><select id="ledition">${options(["Ambas","2014","2024","Homebrew"],x.edition)}</select>${isRace?`<label>Sub-raça</label><input id="lsub" value="${esc(x.sub)}"><label>Velocidade em metros</label><input id="lspeed" type="number" value="${x.speed}">${originFields(x.details||{})}<label>Imagem da origem</label><input id="limage" type="file" accept="image/*">`:`<label>Dado de vida</label><select id="ldie">${options(["6","8","10","12"],String(x.die))}</select><label>Subclasses separadas por vírgulas</label><input id="lsubs" value="${esc(x.subs.join(","))}"><label>Nível de desbloqueio (2014/Homebrew)</label><input id="lunlock" type="number" value="${x.unlock}"><label>Salvaguardas proficientes (ex.: FOR,CON)</label><input id="lsaves" value="${esc(x.saves)}">`}${!isRace?`<label>Proficiências de classe</label><textarea id="lprofs">${esc(x.proficiencies||"")}</textarea><label>Recursos de classe (descrição)</label><textarea id="lresources">${esc(x.resources||"")}</textarea><label>Progressão: nível | capacidade | subclasse opcional (uma por linha)</label><textarea id="lprogress">${esc((x.progression||[]).map(r=>[r.level,r.name,r.sub||""].join(" | ")).join("\n"))}</textarea><label>Imagem da classe</label><input id="lclassimage" type="file" accept="image/*">`:""}<h3>Modificadores automáticos</h3><div class="stats">${attrs.map((a,j)=>`<div><label>${a}</label><input id="lb${j}" type="number" value="${x.bonus[j]}"></div>`).join("")}</div><label>Habilidades e regras especiais</label><textarea id="lnotes">${esc(x.notes)}</textarea><button id="lsave">Guardar na biblioteca</button></section>`;
btn("lsave",async()=>{
if(!val("lname").trim())return alert("Introduz um nome.");
const y={...x,name:val("lname").trim(),edition:val("ledition"),bonus:attrs.map((a,j)=>n("lb"+j)),notes:val("lnotes")};
if(isRace){y.sub=val("lsub");y.speed=n("lspeed");y.details=readOriginFields();try{const photo=await imageFile($("limage").files[0]);if(photo)y.image=photo;}catch(e){return alert(e.message||"Imagem inválida");}}
else{y.die=n("ldie");y.subs=val("lsubs").split(",").map(s=>s.trim()).filter(Boolean);y.unlock=Math.max(1,Math.min(20,Math.floor(n("lunlock"))));y.proficiencies=val("lprofs");y.resources=val("lresources");y.progression=[];for(const line of val("lprogress").split(/\r?\n/).filter(v=>v.trim())){const [l,name,sub=""]=line.split("|").map(v=>v.trim());const level=Number(l);if(!Number.isInteger(level)||level<1||level>20||!name)return alert("Progressão inválida: "+line);y.progression.push({level,name,sub});}try{const photo=await imageFile($("lclassimage").files[0]);if(photo)y.image=photo;}catch(e){return alert(e.message||"Imagem inválida");}y.saves=val("lsaves").toUpperCase().replace(/\s/g,"")}
if(i<0)list.push(y);else list[i]=y;
if(await save())render();
});
}
function settings(){
app.innerHTML=`<section><h2>Definições</h2><p>Os dados estão guardados neste navegador.</p><button id="export">Exportar cópia de segurança</button><label>Importar cópia da versão 0.3</label><input id="import" type="file" accept=".json"><button id="restore">Importar dados</button><p><small>Modo local. Sem contas ou sincronização.</small></p></section>`;
btn("export",()=>{
const url=URL.createObjectURL(new Blob([JSON.stringify(db)],{type:"application/json"}));
const a=document.createElement("a");a.href=url;a.download="grimorio-backup.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
});
btn("restore",async()=>{
try{
const file=$("import").files[0];
if(!file)return alert("Seleciona um ficheiro.");
const data=JSON.parse(await file.text());
if(!Array.isArray(data.characters)||!Array.isArray(data.races)||!Array.isArray(data.classes)||!data.guild)throw new Error("Cópia incompatível");
if(confirm("Substituir os dados atuais?")){db=data;await save();go("Ficha")}
}catch(e){alert(e.message)}
});
}
render();
