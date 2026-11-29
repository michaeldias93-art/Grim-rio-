(() => {
'use strict';

const DB_NAME = 'grimorio_test_database';
const DB_VERSION = 1;
const STORE = 'campaign';
const LEGACY_KEY = 'grimorio_test_legacy';

let connection = null;

function request(r){
  return new Promise((resolve,reject)=>{
    r.onsuccess=()=>resolve(r.result);
    r.onerror=()=>reject(r.error);
  });
}

function open(){
  if(connection) return connection;

  connection = new Promise((resolve,reject)=>{

    const r=indexedDB.open(DB_NAME,DB_VERSION);

    r.onupgradeneeded=()=>{
      const database=r.result;

      if(!database.objectStoreNames.contains(STORE)){
        database.createObjectStore(STORE);
      }
    };

    r.onsuccess=()=>{
      const database=r.result;

      database.onversionchange=()=>{
        database.close();
        connection=null;
      };

      resolve(database);
    };

    r.onerror=()=>{
      connection=null;
      reject(r.error);
    };

    r.onblocked=()=>{
      reject(new Error(
        'Fecha os outros separadores do Grimório.'
      ));
    };
  });

  return connection;
}

function validate(data){

  if(!data||
     !Array.isArray(data.characters)||
     !Array.isArray(data.races)||
     !Array.isArray(data.classes)||
     !data.guild){

    throw new Error(
      'Estrutura de dados incompatível.'
    );
  }

  const ids=new Set();

  for(const c of data.characters){

    if(!c||typeof c.id!=='string'||
       typeof c.name!=='string'||
       !Array.isArray(c.items)||
       !Array.isArray(c.base)||
       c.base.length!==6){

      throw new Error(
        'Foi encontrada uma personagem inválida.'
      );
    }

    if(ids.has(c.id)){
      throw new Error(
        'Foram encontrados identificadores duplicados.'
      );
    }

    ids.add(c.id);
  }

  if(data.recycle!==undefined&&
     !Array.isArray(data.recycle)){

    throw new Error('Reciclagem incompatível.');
  }

  return true;
}

async function read(key){

  const database=await open();

  const tx=database.transaction(
    STORE,'readonly'
  );

  return request(
    tx.objectStore(STORE).get(key)
  );
}

async function write(key,value){

  const database=await open();

  return new Promise((resolve,reject)=>{

    const tx=database.transaction(
      STORE,'readwrite'
    );

    tx.oncomplete=()=>resolve(true);

    tx.onabort=()=>reject(
      tx.error||new Error('Escrita cancelada.')
    );

    tx.onerror=()=>reject(
      tx.error||new Error('Erro de armazenamento.')
    );

    tx.objectStore(STORE).put(value,key);
  });
}

async function save(data){

  validate(data);

  const snapshot=JSON.parse(
    JSON.stringify(data)
  );

  await write('active',{
    version:1,
    updated:new Date().toISOString(),
    data:snapshot
  });

  return true;
}

async function load(){

  const record=await read('active');

  if(!record)return null;

  validate(record.data);

  return record.data;
}

async function stageMigration(){

  const raw=localStorage.getItem(LEGACY_KEY);

  if(!raw){

    return {
      success:false,
      message:'Não existem dados antigos para migrar.'
    };
  }

  const original=JSON.parse(raw);

  validate(original);

  await write('migration_candidate',{
    version:1,
    created:new Date().toISOString(),
    data:original
  });

  const candidate=await read(
    'migration_candidate'
  );

  if(!candidate||
     JSON.stringify(candidate.data)!==
     JSON.stringify(original)){

    throw new Error(
      'A verificação da migração falhou.'
    );
  }

  if(localStorage.getItem(LEGACY_KEY)!==raw){

    throw new Error(
      'Os dados originais mudaram durante a migração.'
    );
  }

  return {
    success:true,
    characters:original.characters.length,
    races:original.races.length,
    classes:original.classes.length,
    items:original.characters.reduce(
      (total,c)=>total+c.items.length,0
    ),
    recycled:(original.recycle||[]).length,
    bytes:new Blob([raw]).size,
    verified:true,
    originalPreserved:true
  };
}

async function information(){

  const active=await read('active');
  const candidate=await read(
    'migration_candidate'
  );

  let usage=null;
  let quota=null;

  if(navigator.storage?.estimate){

    const estimate=await navigator.storage.estimate();

    usage=estimate.usage??null;
    quota=estimate.quota??null;
  }

  return {
    database:DB_NAME,
    version:DB_VERSION,
    active:!!active,
    migrationPrepared:!!candidate,
    legacyExists:
      localStorage.getItem(LEGACY_KEY)!==null,
    usage,
    quota
  };
}

window.GrimorioDB=Object.freeze({
  open,
  load,
  save,
  validate,
  stageMigration,
  information
});

})();
