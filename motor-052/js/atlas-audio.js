
(() => {
"use strict";

const atlasKey = "grimorio_atlas_v04";
const audioKey = "grimorio_audio_v04";
const el = id => document.getElementById(id);
let maps = [];
let currentMap = null;
let mode = "move";
let points = [];
let zoom = 1;
let audioContext;
let musicTimer;
let musicPlayer;
let musicURL;
let musicIndex = 0;
let musicGeneration=0, trackIndex=0, paused=false, lastProfile=null;
const library=()=>Array.isArray(audio.library)?audio.library:[];
const profileKey=()=>String(character()?.id||'');
function profile(){return audio.profiles?.[profileKey()]||audio.general||{tracks:[],mode:'legacy',shuffle:false,repeat:'all',volume:null};}
function editableProfile(){if(!audio.general)audio.general={tracks:[],mode:'legacy',shuffle:false,repeat:'all',volume:null};if(!audio.profiles)audio.profiles={};return el('musicScope')?.value==='general'||!profileKey()?audio.general:(audio.profiles[profileKey()]??=JSON.parse(JSON.stringify(audio.general)));}
let scope='character';
function playlist(){return (profile().tracks||[]).filter(k=>library().some(t=>t.id===k));}
function musicVolume(){return Math.max(0,Math.min(1,Number(profile().volume??audio.music)||0));}

let audio = {
  enabled:false,
  music:0.25,
  effects:0.65,
  theme:"Arcano"
};

try {
  Object.assign(audio, JSON.parse(
    localStorage.getItem(audioKey) || "{}"
  ));
} catch(e) {}

audio.enabled = false;

const storage = new Promise((resolve,reject)=>{
  const req = indexedDB.open(atlasKey,1);
  req.onupgradeneeded = () => {
    req.result.createObjectStore("files");
  };
  req.onsuccess = () => resolve(req.result);
  req.onerror = () => reject(req.error);
});

async function store(key,value){
  const database = await storage;
  return new Promise((resolve,reject)=>{
    const tx = database.transaction("files","readwrite");
    tx.objectStore("files").put(value,key);
    tx.oncomplete = resolve;
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error);
  });
}

async function load(key){
  const database = await storage;
  return new Promise((resolve,reject)=>{
    const req = database.transaction("files")
      .objectStore("files").get(key);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

function notify(message){
  el("status").textContent = message;
}

async function saveMaps(){
  try{
    await store("maps",maps);
    notify("✓ Atlas guardado");
    return true;
  }catch(e){
    alert("Erro ao guardar o atlas: "+e.message);
    return false;
  }
}

const safe = value => String(value ?? "")
  .replace(/[&<>"']/g,c=>({
    "&":"&amp;",
    "<":"&lt;",
    ">":"&gt;",
    '"':"&quot;",
    "'":"&#39;"
  })[c]);

const id = () => Date.now().toString(36)
  + Math.random().toString(36).slice(2);

const style = document.createElement("style");

style.textContent = `
.atlas-toolbar{
  display:flex;
  flex-wrap:wrap;
  gap:5px;
}
.atlas-toolbar button{
  flex:1;
  font-size:13px;
}
.atlas-window{
  overflow:auto;
  max-height:65vh;
  background:#101116;
  border:1px solid var(--accent);
  border-radius:12px;
}
.atlas-stage{
  position:relative;
  line-height:0;
  min-width:100%;
}
.atlas-stage img{
  display:block;
  width:100%;
  user-select:none;
  -webkit-user-drag:none;
}
.atlas-stage svg{
  position:absolute;
  inset:0;
  width:100%;
  height:100%;
}
.atlas-card{
  border:1px solid #66573e;
  border-radius:12px;
  padding:12px;
  margin:10px 0;
  background:#202129;
}
.atlas-card img{
  width:100%;
  max-height:190px;
  object-fit:cover;
  border-radius:8px;
}
.audio-float{
  position:fixed;
  right:14px;
  bottom:65px;
  z-index:20;
  width:48px;
  height:48px;
  border-radius:50%;
  box-shadow:0 3px 15px #0008;
}
.atlas-muted{
  font-size:12px;
  color:#b7afa2;
}
`;

document.head.appendChild(style);

/* SISTEMA SONORO */

function context(){
  if(!audioContext){
    const AC = window.AudioContext ||
      window.webkitAudioContext;
    if(!AC) throw new Error("Áudio indisponível");
    audioContext = new AC();
  }
  if(audioContext.state === "suspended"){
    audioContext.resume().catch(()=>{});
  }
  return audioContext;
}

function tone(freq,duration,volume,type="sine",delay=0,endFreq=null){
  if(!audio.enabled || volume<=0) return;

  try{
    const ctx = context();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const t = ctx.currentTime+delay;

    osc.type = type;
    osc.frequency.setValueAtTime(freq,t);

    if(endFreq){
      osc.frequency.exponentialRampToValueAtTime(
        endFreq,t+duration
      );
    }

    gain.gain.setValueAtTime(0.001,t);
    gain.gain.linearRampToValueAtTime(
      Math.max(0.001,volume),t+0.02
    );
    gain.gain.exponentialRampToValueAtTime(
      0.001,t+duration
    );

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t+duration+0.02);
  }catch(e){}
}

function noise(duration,volume,frequency=1500,delay=0){
  if(!audio.enabled || volume<=0) return;

  try{
    const ctx = context();
    const length = Math.ceil(ctx.sampleRate*duration);
    const buffer = ctx.createBuffer(1,length,ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for(let i=0;i<length;i++){
      data[i]=(Math.random()*2-1)*(1-i/length);
    }

    const source = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    source.buffer=buffer;
    filter.type="bandpass";
    filter.frequency.value=frequency;
    filter.Q.value=0.8;
    gain.gain.value=volume;

    source.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    source.start(ctx.currentTime+delay);
  }catch(e){}
}


const effectLabels={coin:'Moedas (original)',receive:'Receber dinheiro',spend:'Gastar dinheiro',armor:'Equipar armadura',armorOff:'Desequipar armadura',sword:'Equipar arma',swordOff:'Desequipar arma',shield:'Equipar escudo',shieldOff:'Desequipar escudo',accessory:'Equipar acessório',accessoryOff:'Desequipar acessório',bag:'Mochila (original)',inventory:'Abrir inventário',add:'Novo artigo (abrir editor)',remove:'Remover artigo (futuro)',potion:'Beber poção',food:'Comer (futuro)',scroll:'Pergaminho (futuro)',magic:'Magia',xp:'Experiência',level:'Subir de nível',damage:'Receber dano',heal:'Recuperar vida',map:'Mapa',discover:'Descobrir local (futuro)',save:'Confirmação',page:'Mudar menu'};
const fallback={receive:'coin',spend:'coin',armorOff:'armor',swordOff:'sword',shield:'armor',shieldOff:'armor',accessory:'bag',accessoryOff:'bag',inventory:'bag',add:'bag',remove:'bag',food:'potion',scroll:'magic',xp:'magic',heal:'magic',discover:'map'};
let fxScope='character',fxType='sword',fxEpoch=0;
const fxPlayers=new Set();
function stopEffects(){fxEpoch++;for(const p of fxPlayers){p.pause();p.release();}}
function fxConfig(scope,type){return audio.fx?.[scope]?.[type];}
function resolveEffect(scope,type){const c=fxConfig(scope,type);if(c&&c.mode!=='inherit')return c;return fxConfig('general',type)||{mode:'original',volume:100};}
function playEffect(type,scope=profileKey(),preview=false){
 if(!preview&&!audio.enabled)return;
 const c=resolveEffect(scope?'char:'+scope:'general',type),v=Math.max(0,Math.min(1,Number(c.volume??100)/100))*audio.effects;
 if(c.mode==='silent'||!v)return;
 if(c.mode==='custom'&&c.key){const epoch=fxEpoch;load(c.key).then(file=>{if(epoch!==fxEpoch||(!preview&&!audio.enabled))return;if(!(file instanceof Blob))throw Error('Ficheiro indisponível');const url=URL.createObjectURL(file),p=new Audio(url);p.volume=v;p.release=()=>{URL.revokeObjectURL(url);fxPlayers.delete(p);};p.onended=p.release;p.onerror=p.release;fxPlayers.add(p);p.play().catch(()=>{p.release();notify('Não foi possível reproduzir o efeito.');});}).catch(()=>notify('Efeito personalizado indisponível.'));return;}
 const old=audio.enabled;try{if(preview)audio.enabled=true;originalSound(fallback[type]||type,v);}finally{audio.enabled=old;}
}
function sound(type){playEffect(type);}
window.GrimorioEquipmentAudio=type=>sound(type);
function effectsPanel(){
 const section=document.createElement('section'),scope=fxScope==='general'||!profileKey()?'general':'char:'+profileKey(),c=fxConfig(scope,fxType)||{mode:scope==='general'?'original':'inherit',volume:100};
 section.innerHTML=`<h3>🔊 Ecos dos Aventureiros</h3><label>Perfil</label><select id="fxScope"><option value="character">Personagem selecionada</option><option value="general">Campanha geral</option></select><label>Ação</label><select id="fxType">${Object.entries(effectLabels).map(([k,t])=>`<option value="${k}">${safe(t)}</option>`).join('')}</select><label>Fonte</label><select id="fxMode">${scope==='general'?'':'<option value="inherit">Herdar campanha</option>'}<option value="original">Original</option><option value="custom">Personalizado</option><option value="silent">Sem som</option></select><label>Volume individual (%)</label><input id="fxVolume" type="number" min="0" max="100" value="${Number(c.volume??100)}"><p>${safe(c.name||'Nenhum ficheiro próprio')}</p><label>Importar som (até 5 MB)</label><input id="fxFile" type="file" accept="audio/*,.mp3,.wav,.ogg,.m4a,.aac,.flac"><button id="fxSave">Guardar efeito</button><button id="fxPreview">Experimentar efeito guardado</button><button id="fxReset" class="secondary">Repor efeito</button><p class="atlas-muted">As ações futuras já podem ser configuradas e experimentadas. O volume geral multiplica o individual.</p>`;
 app.appendChild(section);el('fxScope').value=fxScope;el('fxType').value=fxType;el('fxMode').value=c.mode;
 el('fxScope').onchange=e=>{fxScope=e.target.value;audioPage();};el('fxType').onchange=e=>{fxType=e.target.value;audioPage();};
 el('fxPreview').onclick=()=>playEffect(fxType,scope==='general'?'':profileKey(),true);
 async function removeBlob(key){if(!key)return;const d=await storage;await new Promise((ok,no)=>{const t=d.transaction('files','readwrite');t.objectStore('files').delete(key);t.oncomplete=ok;t.onabort=()=>no(t.error);});}
 el('fxSave').onclick=async()=>{const b=el('fxSave'),type=fxType,mode=el('fxMode').value,f=el('fxFile').files[0],volume=Math.max(0,Math.min(100,Number(el('fxVolume').value)||0));b.disabled=true;let key=c.key,name=c.name;try{if(mode==='custom'&&f){if(!f.size||f.size>5*1024*1024||(!f.type.startsWith('audio/')&&!/\.(mp3|wav|ogg|m4a|aac|flac)$/i.test(f.name)))throw Error('Seleciona áudio válido até 5 MB.');key='fx_'+id();await store(key,f);name=f.name;}if(mode==='custom'&&!key)throw Error('Seleciona um ficheiro.');audio.fx??={};audio.fx[scope]??={};audio.fx[scope][type]={mode,volume,...(mode==='custom'?{key,name}:{})};try{localStorage.setItem(audioKey,JSON.stringify(audio));}catch(e){audio.fx[scope][type]=c;if(key!==c.key)await removeBlob(key);throw e;}if(c.key&&(mode!=='custom'||key!==c.key))await removeBlob(c.key);if(page==='Áudio')audioPage();notify('✓ Efeito guardado');}catch(e){alert(e.message);}finally{b.disabled=false;}};
 el('fxReset').onclick=async()=>{if(!confirm('Repor este efeito?'))return;try{if(audio.fx?.[scope]){delete audio.fx[scope][fxType];try{localStorage.setItem(audioKey,JSON.stringify(audio));}catch(e){audio.fx[scope][fxType]=c;throw e;}await removeBlob(c.key);}audioPage();}catch(e){alert(e.message);}};
}

function originalSound(type,volume){
  if(!audio.enabled) return;
  const v=volume*0.15;

  switch(type){

    case "coin":
      [1300,1850,2400,1600].forEach((f,i)=>{
        tone(f,0.22,v,"sine",i*0.065);
      });
      break;

    case "armor":
      noise(0.2,v,2600);
      tone(410,0.24,v,"triangle");
      tone(810,0.16,v*0.6,"triangle",0.12);
      noise(0.15,v,1800,0.18);
      break;

    case "sword":
      noise(0.32,v,3800);
      tone(900,0.25,v*0.5,"triangle",0,250);
      break;

    case "bag":
      noise(0.18,v,500);
      noise(0.3,v,900,0.12);
      break;

    case "potion":
      [300,480,350,620,400].forEach((f,i)=>{
        tone(f,0.12,v,"sine",i*0.09,f*1.6);
      });
      tone(1700,0.2,v*0.5,"sine",0.48);
      break;

    case "magic":
      [392,523,659,784].forEach((f,i)=>{
        tone(f,0.5,v,"sine",i*0.1);
      });
      break;

    case "level":
      [262,330,392,523,659,784].forEach((f,i)=>{
        tone(f,0.65,v,"triangle",i*0.12);
      });
      break;

    case "damage":
      noise(0.2,v,180);
      tone(100,0.22,v,"triangle",0,45);
      break;

    case "map":
      noise(0.4,v,1100);
      noise(0.2,v*0.5,2200,0.15);
      break;

    case "save":
      tone(660,0.15,v,"sine");
      tone(880,0.25,v,"sine",0.12);
      break;

    default:
      noise(0.16,v*0.7,1700);
      noise(0.09,v*0.4,2400,0.12);
  }
}

const melodies={
  "Taberna":[262,330,392,330,294,349,440,349],
  "Sombrio":[110,131,165,123,110,147,131,98],
  "Floresta":[392,440,523,659,587,523,440,392],
  "Batalha":[110,110,147,165,110,196,147,165],
  "Arcano":[220,330,440,523,392,330,262,196]
};

function stopMusic(){
  musicGeneration++;
  clearInterval(musicTimer);
  musicTimer=null;

  if(musicPlayer){
    musicPlayer.pause();
    musicPlayer=null;
  }

  if(musicURL){
    URL.revokeObjectURL(musicURL);
    musicURL=null;
  }
}

async function startMusic(){
  stopMusic();
  const generation=musicGeneration;
  if(!audio.enabled || paused || musicVolume()<=0) return;
  const p=profile();
  if(p.mode==='playlist'){
    const list=playlist();
    if(!list.length){notify('Adiciona músicas à lista ativa.');return;}
    trackIndex=(trackIndex+list.length)%list.length;
    try{
      const file=await load('music_track_'+list[trackIndex]);
      if(generation!==musicGeneration)return;
      if(!(file instanceof Blob))throw Error('Música não encontrada');
      musicURL=URL.createObjectURL(file);musicPlayer=new Audio(musicURL);
      musicPlayer.volume=musicVolume();musicPlayer.loop=p.repeat==='one';
      musicPlayer.onended=()=>{if(generation!==musicGeneration)return;if(p.repeat==='none'&&trackIndex===list.length-1){paused=true;stopMusic();return;}nextTrack(1);};
      await musicPlayer.play();
      notify('♫ '+(library().find(t=>t.id===list[trackIndex])?.name||'Música'));
    }catch(e){if(generation===musicGeneration){stopMusic();notify('Não foi possível reproduzir. Toca em Reproduzir.');}}
    return;
  }

  if(audio.theme==="Personalizado"){
    try{
      const file=await load("music");
      if(!file){
        notify("Carrega primeiro uma música.");
        return;
      }

      if(generation!==musicGeneration || !audio.enabled || audio.theme!=="Personalizado") return;

      musicURL=URL.createObjectURL(file);
      musicPlayer=new Audio(musicURL);
      musicPlayer.loop=true;
      musicPlayer.volume=musicVolume();

      await musicPlayer.play();
    }catch(e){
      notify("Toca novamente para ativar a música.");
    }
    return;
  }

  const notes=melodies[audio.theme] || melodies.Arcano;
  musicIndex=0;

  const play=()=>{
    if(!audio.enabled) return;
    const f=notes[musicIndex++%notes.length];
    const v=musicVolume()*0.09;
    tone(f,1.8,v,"sine");
    tone(f/2,2.1,v*0.4,"sine");
    tone(f*1.5,1.4,v*0.25,"triangle");
  };

  play();

  musicTimer=setInterval(
    play,audio.theme==="Batalha"?650:1900
  );
}

function saveAudio(){
  try{
    localStorage.setItem(audioKey,JSON.stringify(audio));
  }catch(e){
    notify("Não foi possível guardar as preferências.");
  }
}

function nextTrack(delta){const list=playlist();if(!list.length)return;trackIndex=profile().shuffle&&profile().repeat!=='none'&&list.length>1&&delta>0?(trackIndex+1+Math.floor(Math.random()*(list.length-1)))%list.length:(trackIndex+delta+list.length)%list.length;paused=false;startMusic();}
function musicPanel(){
 const section=document.createElement('section');
 const p=scope==='general'||!profileKey()?(audio.general||{}):(audio.profiles?.[profileKey()]||audio.general||{});
 section.innerHTML=`<h3>♫ Biblioteca musical</h3><p>Perfil ativo: ${safe(character()?.name||'Campanha')}</p>
 <label>Editar perfil</label><select id="musicScope"><option value="character">Personagem selecionada</option><option value="general">Campanha geral</option></select>
 <label>Fonte musical</label><select id="playlistMode"><option value="legacy">Ambientes originais</option><option value="playlist">Lista personalizada</option></select>
 <label>Importar músicas (até 25 MB por ficheiro)</label><input id="playlistFiles" type="file" accept="audio/*,.mp3,.ogg,.wav,.m4a,.aac,.flac" multiple><button id="playlistImport">Importar músicas</button>
 <div>${library().map(t=>`<p><label><input type="checkbox" data-track="${safe(t.id)}" ${(p.tracks||[]).includes(t.id)?'checked':''}> ${safe(t.name)}</label><button class="secondary" data-track-delete="${safe(t.id)}">Eliminar da biblioteca</button></p>`).join('')||'Biblioteca vazia.'}</div>
 <label>Repetição</label><select id="playlistRepeat"><option value="all">Toda a lista</option><option value="one">Uma música</option><option value="none">Sem repetição</option></select>
 <label><input type="checkbox" id="playlistShuffle" ${p.shuffle?'checked':''}> Reprodução aleatória</label>
 <label>Volume do perfil (vazio = geral)</label><input id="playlistVolume" type="number" min="0" max="100" placeholder="Volume geral" value="${p.volume==null?'':Math.round(p.volume*100)}">
 <button id="playlistSave">Guardar perfil</button><button id="playlistInherit" class="secondary">Usar perfil da campanha</button>
 <div class="atlas-toolbar"><button id="playlistPrev">⏮</button><button id="playlistPlay">▶ Reproduzir</button><button id="playlistPause">⏸ Pausa</button><button id="playlistNext">⏭</button></div><p class="atlas-muted">Os controlos reproduzem o perfil ativo, não necessariamente o perfil em edição. Os ficheiros ficam neste dispositivo.</p>`;
 app.appendChild(section);el('musicScope').value=scope;el('playlistMode').value=p.mode||'legacy';el('playlistRepeat').value=p.repeat||'all';
 el('musicScope').onchange=e=>{scope=e.target.value;audioPage();};
 function saveProfile(){const q=editableProfile();q.mode=el('playlistMode').value;q.tracks=[...section.querySelectorAll('[data-track]:checked')].map(x=>x.dataset.track);q.repeat=el('playlistRepeat').value;q.shuffle=el('playlistShuffle').checked;const v=el('playlistVolume').value;q.volume=v===''?null:Math.max(0,Math.min(100,Number(v)||0))/100;saveAudio();}
 el('playlistSave').onclick=()=>{saveProfile();trackIndex=0;paused=false;startMusic();notify('✓ Perfil guardado');};
 el('playlistInherit').onclick=()=>{if(!profileKey())return;if(audio.profiles)delete audio.profiles[profileKey()];saveAudio();trackIndex=0;startMusic();audioPage();};
 el('playlistImport').onclick=async()=>{const files=[...el('playlistFiles').files];if(!files.length)return alert('Seleciona músicas.');saveProfile();const q=editableProfile();audio.library=library();const b=el('playlistImport');b.disabled=true;let errors=[];for(const f of files){try{if(!f.size||f.size>25*1024*1024)throw Error('Limite de 25 MB');if(!f.type.startsWith('audio/')&&!/\.(mp3|ogg|wav|m4a|aac|flac)$/i.test(f.name))throw Error('Formato inválido');const k=id();await store('music_track_'+k,f);audio.library.push({id:k,name:f.name});q.tracks.push(k);saveAudio();}catch(e){errors.push(f.name+': '+e.message);}}q.mode='playlist';saveAudio();if(page==='Áudio')audioPage();if(errors.length)alert(errors.join('\n'));};
 section.querySelectorAll('[data-track-delete]').forEach(b=>b.onclick=async()=>{if(!confirm('Eliminar esta música de todas as listas?'))return;const k=b.dataset.trackDelete;try{const d=await storage;await new Promise((ok,no)=>{const t=d.transaction('files','readwrite');t.objectStore('files').delete('music_track_'+k);t.oncomplete=ok;t.onabort=()=>no(t.error);});audio.library=library().filter(t=>t.id!==k);for(const q of [audio.general,...Object.values(audio.profiles||{})])if(q)q.tracks=(q.tracks||[]).filter(x=>x!==k);saveAudio();trackIndex=0;startMusic();audioPage();}catch(e){alert(e.message);}});
 el('playlistPlay').onclick=()=>{audio.enabled=true;paused=false;context();saveAudio();startMusic();};el('playlistPause').onclick=()=>{paused=true;stopMusic();};el('playlistPrev').onclick=()=>nextTrack(-1);el('playlistNext').onclick=()=>nextTrack(1);
}
function audioPage(){
  app.innerHTML=`
  <section>
    <h2>♫ Ecos do Grimório</h2>
    <p>Música ambiente e efeitos sonoros.</p>
    <button id="audioToggle">
      ${audio.enabled?"Desativar":"Ativar"} áudio
    </button>

    <label>Ambiente musical original (quando o perfil usa ambientes originais)</label>
    <select id="audioTheme">
      ${[...Object.keys(melodies),"Personalizado"]
      .map(t=>`<option ${t===audio.theme?"selected":""}>
      ${t}</option>`).join("")}
    </select>

    <label>Música: <span id="musicValue">
      ${Math.round(audio.music*100)}%
    </span></label>
    <input id="musicVolume" type="range"
      min="0" max="100"
      value="${audio.music*100}">

    <label>Efeitos: <span id="effectsValue">
      ${Math.round(audio.effects*100)}%
    </span></label>
    <input id="effectsVolume" type="range"
      min="0" max="100"
      value="${audio.effects*100}">

    <h3>Música personalizada</h3>
    <input id="musicFile" type="file" accept="audio/*">
    <button id="uploadMusic">Guardar música</button>

    <p class="atlas-muted">
      Os ambientes incluídos são melodias sintetizadas.
      Podes carregar a tua própria música.
    </p>
  </section>

  <section>
    <h3>Experimentar efeitos</h3>
    <div class="grid">
      ${[
        ["coin","🪙 Moedas"],
        ["armor","🛡️ Armadura"],
        ["sword","⚔️ Espada"],
        ["bag","🎒 Mochila"],
        ["potion","🧪 Poção"],
        ["magic","✨ Magia"],
        ["level","🏆 Nível"],
        ["map","🗺️ Mapa"]
      ].map(([k,t])=>`
        <button data-sound="${k}">${t}</button>
      `).join("")}
    </div>
  </section>`;

  musicPanel();
  effectsPanel();
  el("audioToggle").onclick=()=>{
    audio.enabled=!audio.enabled;
  if(!audio.enabled)stopEffects();
  paused=false;
    saveAudio();

    if(audio.enabled){
      context();
      startMusic();
    }else{
      stopMusic();
    }

    audioPage();
  };

  el("audioTheme").onchange=e=>{
    audio.theme=e.target.value;
    saveAudio();
    startMusic();
  };

  el("musicVolume").oninput=e=>{
    audio.music=Number(e.target.value)/100;
    el("musicValue").textContent=e.target.value+"%";
    if(musicPlayer) musicPlayer.volume=musicVolume();
    saveAudio();
  };

  el("musicVolume").onchange=()=>{
    if(!musicPlayer) startMusic();
  };

  el("effectsVolume").oninput=e=>{
    audio.effects=Number(e.target.value)/100;
    el("effectsValue").textContent=e.target.value+"%";
    saveAudio();
  };

  el("uploadMusic").onclick=async()=>{
    const file=el("musicFile").files[0];
    if(!file) return alert("Seleciona uma música.");

    try{
      await store("music",file);
      audio.theme="Personalizado";
      saveAudio();
      await startMusic();
      audioPage();
      notify("✓ Música guardada");
    }catch(e){
      alert("Erro: "+e.message);
    }
  };

  document.querySelectorAll("[data-sound]")
    .forEach(b=>b.onclick=()=>{
      if(!audio.enabled){
        audio.enabled=true;
        paused=false;
        context();
        startMusic();
        audioPage();
      }
      sound(b.dataset.sound);
    });
}

/* EFEITOS ASSOCIADOS ÀS AÇÕES */

document.addEventListener("click",event=>{
  const b=event.target.closest("button");
  if(!b || !audio.enabled) return;

  const p=b.dataset.page;

  if(p){
    sound(p==="Inventário"?"inventory":
      p==="Carteira"?"coin":
      p==="Atlas"?"map":"page");
    return;
  }

  if(b.hasAttribute("data-equip")){
    if(window.GrimorioEquipment)return;
    const c=character();
    const item=c?.items[Number(b.dataset.equip)];

    const kind=item?.type==="Armadura"?"armor":item?.type==="Arma"?"sword":item?.type==="Escudo"?"shield":"accessory";
    sound(kind+(item?.equipped?"Off":""));
    return;
  }

  if(b.id==="moneySave"){const c=character();let up=false,down=false;Object.values(c?.coins||{}).forEach((v,i)=>{const n=Number(el("coin"+i)?.value);if(n>v)up=true;if(n<v)down=true;});if(up)sound("receive");if(down)sound("spend");return;}
  const effects={
    levelup:"level",
    xpadd:"xp",
    damage:"damage",
    heal:"heal",
    addItem:"add"
  };

  if(effects[b.id]) sound(effects[b.id]);
},true);

/* ATLAS INTERATIVO */

let mapURL=null;

function releaseMapURL(){
  if(mapURL){
    URL.revokeObjectURL(mapURL);
    mapURL=null;
  }
}

async function atlasPage(){
  releaseMapURL();
  currentMap=null;

  app.innerHTML=`
  <section>
    <h2>🗺️ Atlas da campanha</h2>
    <p>Carrega mapas do teu mundo.</p>

    <label>Nome do mapa</label>
    <input id="mapName" placeholder="Reino de Valdoria">

    <label>Categoria</label>
    <select id="mapType">
      <option>Mundo</option>
      <option>Continente</option>
      <option>Reino</option>
      <option>Região</option>
      <option>Cidade</option>
      <option>Masmorra</option>
      <option>Edifício</option>
    </select>

    <label>Imagem do mapa</label>
    <input id="mapFile" type="file" accept="image/*">
    <button id="mapUpload">+ Adicionar mapa</button>
  </section>

  <h2>Os teus mapas</h2>
  <div id="mapList"></div>`;

  el("mapUpload").onclick=async()=>{
    const file=el("mapFile").files[0];
    const name=el("mapName").value.trim();
    const type=el("mapType").value;

    if(!file || !name){
      return alert("Introduz o nome e seleciona uma imagem.");
    }

    const button=el("mapUpload");
    button.disabled=true;

    try{
      const testURL=URL.createObjectURL(file);
      const test=new Image();

      try{
        await new Promise((resolve,reject)=>{
          test.onload=resolve;
          test.onerror=()=>reject(
            new Error("Imagem inválida")
          );
          test.src=testURL;
        });
      }finally{
        URL.revokeObjectURL(testURL);
      }

      const map={
        id:id(),
        name,
        type,
        markers:[],
        routes:[],
        territories:[]
      };

      await store("image_"+map.id,file);
      maps.push(map);

      if(await saveMaps()){
        sound("map");
        atlasPage();
      }else{
        maps.pop();
      }
    }catch(e){
      alert("Erro: "+e.message);
    }finally{
      button.disabled=false;
    }
  };

  el("mapList").innerHTML=maps.length?
    maps.map(m=>`
      <div class="atlas-card">
        <h3>🗺️ ${safe(m.name)}</h3>
        <p>${safe(m.type)}</p>
        <small>
          ${m.markers.length} locais ·
          ${m.routes.length} rotas ·
          ${m.territories.length} territórios
        </small>
        <p><button data-openmap="${m.id}">
          Explorar mapa
        </button></p>
      </div>
    `).join(""):"<p>Ainda não existem mapas.</p>";

  document.querySelectorAll("[data-openmap]")
    .forEach(b=>b.onclick=()=>{
      openMap(b.dataset.openmap);
    });
}

const markerTypes={
  "Missão":"📜",
  "Cidade":"🏘️",
  "Fortaleza":"🏰",
  "Guilda":"🚩",
  "Perigo":"💀",
  "Tesouro":"💎",
  "NPC":"👤",
  "Grupo":"⚔️",
  "Outro":"📍"
};

let layers={
  markers:true,
  routes:true,
  territories:true
};

async function openMap(mapId){
  currentMap=maps.find(m=>m.id===mapId);
  if(!currentMap) return;

  const m=currentMap;
  releaseMapURL();

  try{
    const file=await load("image_"+m.id);
    if(!file) throw new Error("Imagem não encontrada.");
    mapURL=URL.createObjectURL(file);
  }catch(e){
    alert(e.message);
    return;
  }

  mode="move";
  points=[];
  zoom=1;

  app.innerHTML=`
  <button id="atlasBack" class="secondary">
    ← Biblioteca de mapas
  </button>

  <h2>${safe(m.name)}</h2>

  <div class="atlas-toolbar">
    <button data-mode="move">✋ Mover</button>
    <button data-mode="marker">📍 Local</button>
    <button data-mode="route">🛤️ Rota</button>
    <button data-mode="territory">🚩 Território</button>
  </div>

  <div class="atlas-toolbar">
    <button id="zoomOut">− Zoom</button>
    <button id="zoomIn">+ Zoom</button>
    <button id="zoomReset">Ajustar</button>
  </div>

  <p id="mapHint" class="atlas-muted">
    Desliza para navegar no mapa.
  </p>

  <div class="atlas-window">
    <div id="mapStage" class="atlas-stage">
      <img id="mapImage" src="${mapURL}">
      <svg id="mapOverlay"
        viewBox="0 0 1000 1000"
        preserveAspectRatio="none">
      </svg>
    </div>
  </div>

  <div class="atlas-toolbar">
    <button id="finishShape">✓ Concluir desenho</button>
    <button id="undoPoint" class="secondary">
      Desfazer ponto
    </button>
    <button id="cancelShape" class="secondary">
      Cancelar
    </button>
  </div>

  <section>
    <h3>Camadas</h3>
    ${[
      ["markers","Locais e objetivos"],
      ["routes","Rotas"],
      ["territories","Territórios"]
    ].map(([k,t])=>`
      <button data-layer="${k}">
        ${layers[k]?"✓":"○"} ${t}
      </button>
    `).join("")}
  </section>

  <div id="mapDetails"></div>
  <div id="mapEntries"></div>

  <button id="deleteMap" class="secondary">
    Eliminar mapa
  </button>`;

  el("atlasBack").onclick=()=>atlasPage();

  document.querySelectorAll("[data-mode]")
    .forEach(b=>b.onclick=()=>{
      mode=b.dataset.mode;
      points=[];

      el("mapOverlay").style.touchAction=
        mode==="move"?"auto":"none";

      el("mapHint").textContent={
        move:"Desliza para navegar.",
        marker:"Toca no local que queres assinalar.",
        route:"Toca nos pontos da rota e conclui.",
        territory:"Toca nos vértices da fronteira e conclui."
      }[mode];

      drawMap();
    });

  function applyZoom(){
    el("mapStage").style.width=(zoom*100)+"%";
  }

  el("zoomIn").onclick=()=>{
    zoom=Math.min(5,zoom+0.5);
    applyZoom();
  };

  el("zoomOut").onclick=()=>{
    zoom=Math.max(1,zoom-0.5);
    applyZoom();
  };

  el("zoomReset").onclick=()=>{
    zoom=1;
    applyZoom();
  };

  document.querySelectorAll("[data-layer]")
    .forEach(b=>b.onclick=()=>{
      const k=b.dataset.layer;
      layers[k]=!layers[k];
      const label={
        markers:"Locais e objetivos",
        routes:"Rotas",
        territories:"Territórios"
      }[k];

      b.textContent=(layers[k]?"✓ ":"○ ")+label;
      drawMap();
    });

  el("mapOverlay").onclick=e=>{
    if(mode==="move") return;

    const rect=el("mapOverlay").getBoundingClientRect();

    const p={
      x:Math.max(0,Math.min(1000,
        (e.clientX-rect.left)/rect.width*1000)),
      y:Math.max(0,Math.min(1000,
        (e.clientY-rect.top)/rect.height*1000))
    };

    if(mode==="marker"){
      editMarker({
        id:id(),
        x:p.x,
        y:p.y,
        name:"",
        type:"Missão",
        notes:"",
        status:"Por descobrir"
      },true);
      return;
    }

    points.push(p);
    drawMap();
  };

  el("undoPoint").onclick=()=>{
    points.pop();
    drawMap();
  };

  el("cancelShape").onclick=()=>{
    points=[];
    mode="move";
    el("mapOverlay").style.touchAction="auto";
    el("mapHint").textContent="Desenho cancelado.";
    drawMap();
  };

  el("finishShape").onclick=()=>{
    if(mode!=="route" && mode!=="territory"){
      return alert("Seleciona Rota ou Território.");
    }

    const minimum=mode==="route"?2:3;

    if(points.length<minimum){
      return alert("Adiciona pelo menos "+minimum+" pontos.");
    }

    const collection=mode==="route"?
      "routes":"territories";

    editShape(collection,{
      id:id(),
      name:"",
      notes:"",
      color:mode==="route"?"#d5b36c":"#459b63",
      points:points.slice()
    },true);
  };

  el("deleteMap").onclick=async()=>{
    if(!confirm("Eliminar este mapa e todas as marcações?")){
      return;
    }

    const old=maps.slice();
    maps=maps.filter(x=>x.id!==m.id);

    if(await saveMaps()){
      await store("image_"+m.id,null);
      atlasPage();
    }else{
      maps=old;
    }
  };

  drawMap();
  renderEntries();
  sound("map");
}

function drawMap(){
  const m=currentMap;
  const svg=el("mapOverlay");

  if(!m || !svg) return;

  const coords=p=>p.map(
    v=>`${Number(v.x)},${Number(v.y)}`
  ).join(" ");

  const color=c=>/^#[0-9a-f]{6}$/i.test(c)?
    c:"#d5b36c";

  let html="";

  if(layers.territories){
    html+=m.territories.map(t=>`
      <polygon points="${coords(t.points)}"
        fill="${color(t.color)}"
        fill-opacity=".30"
        stroke="${color(t.color)}"
        stroke-width="2"
        vector-effect="non-scaling-stroke"/>
    `).join("");
  }

  if(layers.routes){
    html+=m.routes.map(r=>`
      <polyline points="${coords(r.points)}"
        fill="none"
        stroke="${color(r.color)}"
        stroke-width="3"
        stroke-dasharray="7 5"
        vector-effect="non-scaling-stroke"/>
    `).join("");
  }

  if(points.length){
    html+=`
      <polyline points="${coords(points)}"
        fill="none" stroke="#fff"
        stroke-width="2"
        vector-effect="non-scaling-stroke"/>
      ${points.map(p=>`
        <circle cx="${p.x}" cy="${p.y}"
          r="7" fill="#d5b36c"/>
      `).join("")}
    `;
  }

  if(layers.markers){
    html+=m.markers.map(p=>`
      <g data-pin="${p.id}">
        <circle cx="${p.x}" cy="${p.y}"
          r="21" fill="#17181e"
          stroke="#d5b36c" stroke-width="3"/>
        <text x="${p.x}" y="${p.y+10}"
          font-size="29" text-anchor="middle">
          ${markerTypes[p.type]||"📍"}
        </text>
      </g>
    `).join("");
  }

  svg.innerHTML=html;

  svg.querySelectorAll("[data-pin]")
    .forEach(g=>g.onclick=e=>{
      if(mode!=="move") return;
      e.stopPropagation();

      const p=m.markers.find(
        x=>x.id===g.dataset.pin
      );

      if(p) editMarker(p,false);
    });

  svg.querySelectorAll("[data-pin]")
    .forEach(g=>g.style.cursor="pointer");
}

function editMarker(p,isNew){
  const m=currentMap;

  el("mapDetails").innerHTML=`
  <section>
    <h3>📍 Local e objetivo</h3>

    <label>Nome</label>
    <input id="pinName" value="${safe(p.name)}">

    <label>Categoria</label>
    <select id="pinType">
      ${Object.keys(markerTypes).map(t=>`
        <option ${p.type===t?"selected":""}>
          ${t}
        </option>
      `).join("")}
    </select>

    <label>Estado</label>
    <select id="pinStatus">
      ${["Por descobrir","Ativo","Concluído",
      "Falhado"].map(t=>`
        <option ${p.status===t?"selected":""}>
          ${t}
        </option>
      `).join("")}
    </select>

    <label>Objetivos, descrição e notas</label>
    <textarea id="pinNotes">${safe(p.notes)}</textarea>

    <button id="pinSave">Guardar local</button>

    ${isNew?"":`
      <button id="pinDelete" class="secondary">
        Eliminar local
      </button>
    `}

    <button id="pinCancel" class="secondary">
      Cancelar
    </button>
  </section>`;

  el("mapDetails").scrollIntoView({
    behavior:"smooth"
  });

  el("pinSave").onclick=async()=>{
    const name=el("pinName").value.trim();
    if(!name) return alert("Introduz um nome.");

    const updated={
      ...p,
      name,
      type:el("pinType").value,
      status:el("pinStatus").value,
      notes:el("pinNotes").value
    };

    const old=m.markers.slice();

    if(isNew) m.markers.push(updated);
    else m.markers=m.markers.map(
      x=>x.id===p.id?updated:x
    );

    if(await saveMaps()){
      el("mapDetails").innerHTML="";
      sound("save");
      drawMap();
      renderEntries();
    }else{
      m.markers=old;
    }
  };

  el("pinCancel").onclick=()=>{
    el("mapDetails").innerHTML="";
  };

  if(!isNew){
    el("pinDelete").onclick=async()=>{
      if(!confirm("Eliminar este local?")) return;
      const old=m.markers.slice();
      m.markers=m.markers.filter(x=>x.id!==p.id);

      if(await saveMaps()){
        el("mapDetails").innerHTML="";
        drawMap();
        renderEntries();
      }else{
        m.markers=old;
      }
    };
  }
}

function editShape(collection,p,isNew){
  const m=currentMap;
  const territory=collection==="territories";

  el("mapDetails").innerHTML=`
  <section>
    <h3>${territory?"🚩 Território":"🛤️ Rota"}</h3>

    <label>Nome</label>
    <input id="shapeName" value="${safe(p.name)}">

    <label>Cor</label>
    <input id="shapeColor" type="color"
      value="${safe(p.color)}">

    <label>${territory?
      "Proprietário, recursos e descrição":
      "Destino, distância e notas"}</label>

    <textarea id="shapeNotes">${safe(p.notes)}</textarea>

    <button id="shapeSave">Guardar</button>

    ${isNew?"":`
      <button id="shapeDelete" class="secondary">
        Eliminar
      </button>
    `}

    <button id="shapeCancel" class="secondary">
      Cancelar
    </button>
  </section>`;

  el("mapDetails").scrollIntoView({
    behavior:"smooth"
  });

  el("shapeSave").onclick=async()=>{
    const name=el("shapeName").value.trim();
    if(!name) return alert("Introduz um nome.");

    const updated={
      ...p,
      name,
      color:el("shapeColor").value,
      notes:el("shapeNotes").value
    };

    const old=m[collection].slice();

    if(isNew) m[collection].push(updated);
    else m[collection]=m[collection].map(
      x=>x.id===p.id?updated:x
    );

    if(await saveMaps()){
      points=[];
      mode="move";
      el("mapOverlay").style.touchAction="auto";
      el("mapDetails").innerHTML="";
      el("mapHint").textContent="Desenho guardado.";
      sound("save");
      drawMap();
      renderEntries();
    }else{
      m[collection]=old;
    }
  };

  el("shapeCancel").onclick=()=>{
    el("mapDetails").innerHTML="";
  };

  if(!isNew){
    el("shapeDelete").onclick=async()=>{
      if(!confirm("Eliminar este desenho?")) return;

      const old=m[collection].slice();
      m[collection]=m[collection].filter(
        x=>x.id!==p.id
      );

      if(await saveMaps()){
        el("mapDetails").innerHTML="";
        drawMap();
        renderEntries();
      }else{
        m[collection]=old;
      }
    };
  }
}

function renderEntries(){
  const m=currentMap;

  el("mapEntries").innerHTML=`
    ${[
      ["markers","📍 Locais e objetivos"],
      ["routes","🛤️ Rotas"],
      ["territories","🚩 Territórios"]
    ].map(([k,title])=>`
      <section>
        <h3>${title}</h3>
        ${m[k].length?m[k].map(p=>`
          <div class="atlas-card">
            <strong>${safe(p.name)}</strong>
            <p>${safe(p.status||"")}</p>
            <p>${safe(p.notes||"")}</p>
            <button data-entry="${p.id}"
              data-collection="${k}">
              Editar
            </button>
          </div>
        `).join(""):"<small>Sem elementos.</small>"}
      </section>
    `).join("")}
  `;

  document.querySelectorAll("[data-entry]")
    .forEach(b=>b.onclick=()=>{
      const k=b.dataset.collection;
      const p=m[k].find(x=>x.id===b.dataset.entry);

      if(!p) return;

      if(k==="markers") editMarker(p,false);
      else editShape(k,p,false);
    });
}

/* UTILIZAR POÇÕES */

async function useInventoryPotion(c,index){
  const item=c?.items[index];if(!item||item.type!=="Poção"||item.qty<1)return false;
  if(!confirm("Utilizar "+item.name+"?"))return false;
  const amount=prompt("Pontos de vida a recuperar (0 para outros efeitos)","0");
  if(amount===null)return false;
  const healing=Number(amount);if(!Number.isFinite(healing)||healing<0){alert("Valor inválido.");return false;}
  const d=calc(c),oldHP=c.hp,oldQty=item.qty;
  c.hp=Math.min(d.hp,(c.hp??d.hp)+healing);item.qty--;
  if(await save()){sound("potion");render();return true;}
  c.hp=oldHP;item.qty=oldQty;return false;
}
window.GrimorioPotionUse=useInventoryPotion;
function addPotionButtons(){
  const c=character();if(!c||page!=="Inventário"||app.querySelector(".grim-inventory-v2"))return;
  document.querySelectorAll("[data-item]").forEach(b=>{
    const i=Number(b.dataset.item),item=c.items[i];if(!item||item.type!=="Poção"||item.qty<1)return;
    const use=document.createElement("button");use.textContent="🧪 Beber poção";use.onclick=()=>useInventoryPotion(c,i);b.parentElement.appendChild(use);
  });
}
/* INTEGRAÇÃO COM O GRIMÓRIO 0.3 */

const originalRender=render;

render=function(){
  const current=profileKey();
  if(lastProfile!==current){lastProfile=current;trackIndex=0;if(audio.enabled&&!paused)startMusic();}
  if(page==="Atlas" || page==="Áudio"){
    el("nav").innerHTML=[
      "Salão","Ficha","Inventário","Carteira",
      "Guilda","Homebrew","Equipamentos","Atlas","Áudio","Mais"
    ].map(p=>`
      <button data-page="${p}"
        class="${p===page?"":"secondary"}">
        ${p}
      </button>
    `).join("");

    document.querySelectorAll("[data-page]")
      .forEach(b=>b.onclick=()=>go(b.dataset.page));

    if(page==="Atlas") atlasPage();
    else{
      releaseMapURL();
      audioPage();
    }
    return;
  }

  releaseMapURL();
  originalRender();

  ["Atlas","Áudio"].forEach(p=>{
    const button=document.createElement("button");
    button.textContent=p==="Atlas"?"🗺️ Atlas":"♫ Áudio";
    button.className="secondary";
    button.dataset.page=p;
    button.onclick=()=>go(p);
    el("nav").appendChild(button);
  });

  addPotionButtons();
};

const audioButton=document.createElement("button");
audioButton.className="audio-float";
audioButton.textContent="♫";
audioButton.title="Ativar ou silenciar áudio";

audioButton.onclick=()=>{
  audio.enabled=!audio.enabled;
  if(!audio.enabled)stopEffects();
  paused=false;

  if(audio.enabled){
    context();
    startMusic();
    sound("magic");
    notify("♫ Áudio ativado");
  }else{
    stopMusic();
    notify("Áudio desativado");
  }

  saveAudio();

  if(page==="Áudio") audioPage();
};

document.body.appendChild(audioButton);

load("maps").then(data=>{
  if(Array.isArray(data)) maps=data;
  if(page==="Atlas") atlasPage();
}).catch(e=>{
  notify("Armazenamento do atlas indisponível.");
});

document.querySelector("header small").textContent=
  "Crónicas dos Aventureiros";

// Preserve the release title defined by index.html.

render();

})();
