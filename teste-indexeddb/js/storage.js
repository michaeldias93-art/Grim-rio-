(() => {
'use strict';
const keys=['grimorio_online_v03','grimorio_audio_v04'];
const database='grimorio_test_atlas';
const request=r=>new Promise((ok,no)=>{
  r.onsuccess=()=>ok(r.result);
  r.onerror=()=>no(r.error);
});

async function open(){
  const r=indexedDB.open(database,1);
  r.onupgradeneeded=()=>r.result.createObjectStore('files');
  return request(r);
}

async function readAtlas(){
  const d=await open();
  try{
    const s=d.transaction('files').objectStore('files');
    const [k,v]=await Promise.all([
      request(s.getAllKeys()),
      request(s.getAll())
    ]);
    return k.map((x,i)=>[x,v[i]]);
  }finally{d.close();}
}

async function writeAtlas(entries){
  const d=await open();
  try{
    await new Promise((ok,no)=>{
      const t=d.transaction('files','readwrite');
      t.oncomplete=ok;
      t.onabort=()=>no(t.error||Error('Transação cancelada'));
      const s=t.objectStore('files');
      s.clear();
      for(const [k,v] of entries)s.put(v,k);
    });
  }finally{d.close();}
}

function encode(v){
  if(!(v instanceof Blob))
    return Promise.resolve({kind:'json',value:v});
  return new Promise((ok,no)=>{
    const r=new FileReader();
    r.onload=()=>ok({kind:'blob',value:r.result});
    r.onerror=()=>no(r.error);
    r.readAsDataURL(v);
  });
}

async function decode(v){
  if(v?.kind==='json')return v.value;
  if(v?.kind==='blob'&&typeof v.value==='string'&&v.value.startsWith('data:'))
    return (await fetch(v.value)).blob();
  throw Error('Anexo inválido');
}

async function snapshot(){
  const local=Object.fromEntries(
    keys.map(k=>[k,k===keys[0]?JSON.stringify(db):localStorage.getItem("grimorio_test_audio")])
  );
  const atlas=await readAtlas();
  return {
    format:'grimorio-cofre',
    version:1,
    date:new Date().toISOString(),
    local,
    atlas:await Promise.all(
      atlas.map(async ([k,v])=>[k,await encode(v)])
    )
  };
}

function download(data){
  const url=URL.createObjectURL(
    new Blob([JSON.stringify(data)],{type:'application/json'})
  );
  const a=document.createElement('a');
  a.href=url;
  a.download='grimorio-cofre-'+new Date().toISOString().replace(/[:.]/g,'-')+'.json';
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),60000);
}

async function validate(b){
  if(b?.format!=='grimorio-cofre'||b.version!==1||!b.local||!Array.isArray(b.atlas))
    throw Error('Cópia incompatível');

  for(const k of keys){
    const v=b.local[k];
    if(v!==null&&typeof v!=='string')
      throw Error('Dados inválidos');
    if(v!==null){
      const p=JSON.parse(v);
      if(!p||typeof p!=='object')
        throw Error('Dados inválidos');
      if(k===keys[0]&&(
        !Array.isArray(p.characters)||
        !Array.isArray(p.races)||
        !Array.isArray(p.classes)||
        !p.guild
      ))throw Error('Fichas inválidas');
    }
  }

  const seen=new Set();
  return Promise.all(b.atlas.map(async e=>{
    if(!Array.isArray(e)||e.length!==2||typeof e[0]!=='string'||seen.has(e[0]))
      throw Error('Entrada inválida');
    seen.add(e[0]);
    const v=await decode(e[1]);
    if(e[0]==='maps'?!Array.isArray(v):!(v instanceof Blob))
      throw Error('Mapa ou ficheiro inválido');
    return [e[0],v];
  }));
}

async function writeLocal(o){
  for(const k of keys){
    if(k===keys[0]){
      const data=o[k]===null?{characters:[],races:[],classes:[],guild:{name:"A nossa guilda",gold:0,notes:""},selected:null}:JSON.parse(o[k]);
      await pending; await GrimorioDB.save(data); db=data;
    }else if(o[k]===null)localStorage.removeItem("grimorio_test_audio");
    else localStorage.setItem("grimorio_test_audio",o[k]);
  }
}

const previous=render;

render=function(){
  previous();
  if(page!=='Mais')return;

  const panel=document.createElement('section');

  panel.innerHTML=`
    <h2>🔐 Cofre do Grimório</h2>
    <p>Cópia completa das fichas, atlas e áudio guardados neste navegador.</p>
    <button id="vault-export">Exportar cópia completa</button>
    <label>Restaurar cópia completa</label>
    <input id="vault-file" type="file" accept=".json,application/json">
    <button class="secondary" id="vault-restore">Restaurar dados</button>
    <p id="vault-space"></p>
    <p id="vault-msg" role="status"></p>
    <small>Guarda as cópias fora do navegador. Não partilhes ficheiros com segredos da campanha.</small>
  `;

  document.getElementById('app').append(panel);

  const q=id=>document.getElementById(id);
  const msg=s=>q('vault-msg').textContent=s;
  const busy=v=>{
    q('vault-export').disabled=v;
    q('vault-restore').disabled=v;
  };

  q('vault-export').onclick=async()=>{
    busy(true);
    try{
      msg('A preparar cópia...');
      download(await snapshot());
      msg('Cópia preparada. Confirma o ficheiro nas Transferências.');
    }catch(e){
      msg('Erro: '+e.message);
    }finally{
      busy(false);
    }
  };

  q('vault-restore').onclick=async()=>{
    const f=q('vault-file').files[0];
    if(!f)return msg('Seleciona uma cópia.');

    busy(true);
    try{
      const b=JSON.parse(await f.text());
      const entries=await validate(b);

      if(!confirm('Substituir TODOS os dados atuais? Será descarregada primeiro uma cópia de recuperação.'))
        return;

      const old=await snapshot();
      const oldEntries=await validate(old);
      download(old);

      if(!confirm('Confirma que guardaste a cópia de recuperação. Continuar?'))
        return;

      try{
        await writeLocal(b.local);
        await writeAtlas(entries);
      }catch(e){
        try{
          await writeLocal(old.local);
          await writeAtlas(oldEntries);
        }catch(r){
          throw Error('Falha no restauro e na recuperação automática. Usa a cópia descarregada. '+r.message);
        }
        throw e;
      }

      location.reload();

    }catch(e){
      msg('Erro: '+e.message);
    }finally{
      busy(false);
    }
  };

  if(navigator.storage?.estimate)
    navigator.storage.estimate().then(x=>{
      if(panel.isConnected)
        q('vault-space').textContent=
          'Espaço estimado da origem: '+
          ((x.usage||0)/1048576).toFixed(2)+
          ' MB utilizados.';
    }).catch(()=>{});
};

render();
})();
