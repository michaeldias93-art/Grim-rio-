(() => {
'use strict';

const KEY = 'grimorio_online_v03';
const clone = v => JSON.parse(JSON.stringify(v));
const uid = () => crypto.randomUUID();

function loadData(){
  const d=clone(db);
  d.recycle=d.recycle||[];
  return d;
}
async function persist(d){
  await pending;
  await GrimorioDB.save(d);
  db=d;
  render();
}

function download(data,name){
  const blob = new Blob(
    [JSON.stringify(data)],
    {type:'application/json'}
  );
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),60000);
}

function pack(c,d){
  return {
    format:'grimorio-character',
    version:1,
    date:new Date().toISOString(),
    character:clone(c),
    races:clone(d.races.filter(r=>r.id===c.race)),
    classes:clone(d.classes.filter(r=>r.id===c.cls||(c.multiclass||[]).some(x=>x.cls===r.id)))
  };
}

function mergeRule(list,rules,id){
  const rule = rules.find(r=>r.id===id);
  if(!rule) return id;

  const existing = list.find(r=>r.id===id);
  if(!existing){
    list.push(clone(rule));
    return id;
  }

  if(JSON.stringify(existing)===JSON.stringify(rule))
    return id;

  const copy = clone(rule);
  copy.id = uid();
  list.push(copy);
  return copy.id;
}

function validate(p){
  if(p?.format!=='grimorio-character'||p.version!==1)
    throw Error('Ficheiro de personagem incompatível.');

  const c = p.character;

  if(!c||typeof c.id!=='string'||
    typeof c.name!=='string'||!c.name.trim()||
    !Array.isArray(c.base)||c.base.length!==6||
    !c.base.every(Number.isFinite)||
    !Array.isArray(c.origin)||c.origin.length!==6||
    !c.origin.every(Number.isFinite)||
    !Array.isArray(c.items)||
    !c.coins||typeof c.coins!=='object'||
    !Number.isFinite(c.level)||
    !Array.isArray(p.races)||
    !Array.isArray(p.classes))
    throw Error('Ficha inválida ou incompleta.');

  for(const r of [...p.races,...p.classes]){
    if(!r||typeof r.id!=='string')
      throw Error('Regra Homebrew inválida.');
  }

  if(!/^#[0-9a-f]{6}$/i.test(c.accent||''))
    c.accent='#d5b36c';

  return clone(c);
}

const previous = render;

render = function(){
  previous();

  if(page!=='Mais') return;

  const panel = document.createElement('section');

  panel.innerHTML = `
    <h2>📜 Personagens Portáteis</h2>
    <p>Exporta, importa e duplica os teus aventureiros.</p>

    <label>Selecionar personagem</label>
    <select id="portable-select"></select>

    <button id="portable-export">
      📤 Exportar personagem
    </button>

    <button id="portable-duplicate">
      📋 Duplicar personagem
    </button>

    <button id="portable-delete">
      🗑️ Mover para a reciclagem
    </button>

    <hr>

    <h3>📥 Importar personagem</h3>

    <input id="portable-file"
      type="file"
      accept=".json,application/json">

    <button id="portable-import">
      Importar personagem
    </button>

    <hr>

    <h3>🗃️ Reciclagem</h3>

    <div id="portable-recycle"></div>

    <p id="portable-msg" role="status"></p>

    <small>
      Importa apenas ficheiros de jogadores
      em quem confias.
    </small>
  `;

  document.getElementById('app').append(panel);

  const q = id => document.getElementById(id);
  const msg = s => q('portable-msg').textContent=s;

  let d;

  try{
    d=loadData();
  }catch(e){
    msg(e.message);
    return;
  }

  const select=q('portable-select');

  for(const c of d.characters){
    const option=document.createElement('option');
    option.value=c.id;
    option.textContent=c.name+' — Nível '+c.level;
    select.append(option);
  }

  if(d.selected)
    select.value=d.selected;

  function selected(data){
    const c=data.characters.find(
      x=>x.id===select.value
    );

    if(!c)throw Error('Seleciona uma personagem.');
    return c;
  }

  async function run(fn){
    try{await fn();}
    catch(e){msg('Erro: '+e.message);}
  }

  q('portable-export').onclick=()=>run(async()=>{
    const data=loadData();
    const c=selected(data);

    download(
      pack(c,data),
      'grimorio-'+c.name.replace(
        /[^a-zA-Z0-9À-ÿ_-]/g,'_'
      )+'.json'
    );

    msg('Exportação preparada. Verifica as Transferências.');
  });

  q('portable-duplicate').onclick=()=>run(async()=>{
    const data=loadData();
    const c=clone(selected(data));

    c.id=uid();
    c.name+=' (Cópia)';

    data.characters.push(c);
    data.selected=c.id;

    await persist(data);
  });

  q('portable-delete').onclick=()=>run(async()=>{
    const data=loadData();
    const c=selected(data);

    if(!confirm(
      'Mover '+c.name+' para a reciclagem?'
    ))return;

    data.recycle.push({
      id:uid(),
      date:new Date().toISOString(),
      package:pack(c,data)
    });

    data.characters=data.characters.filter(
      x=>x.id!==c.id
    );

    if(data.selected===c.id)
      data.selected=data.characters[0]?.id||null;

    await persist(data);
  });

  function insert(data,p,replace){
    const c=validate(p);

    c.race=mergeRule(
      data.races,p.races,c.race
    );

    c.cls=mergeRule(
      data.classes,p.classes,c.cls
    );

    if(Array.isArray(c.multiclass))for(const r of c.multiclass)r.cls=mergeRule(data.classes,p.classes,r.cls);
    const existing=data.characters.findIndex(
      x=>x.id===c.id
    );

    if(existing>=0&&replace){
      data.recycle.push({
        id:uid(),
        date:new Date().toISOString(),
        package:pack(data.characters[existing],data)
      });

      data.characters[existing]=c;
    }else{
      if(existing>=0){
        c.id=uid();
        c.name+=' (Cópia)';
      }

      data.characters.push(c);
    }

    data.selected=c.id;
  }

  q('portable-import').onclick=async()=>{
    try{
      const f=q('portable-file').files[0];

      if(!f)return msg('Seleciona um ficheiro.');

      const p=JSON.parse(await f.text());
      const c=validate(p);
      const data=loadData();

      const exists=data.characters.some(
        x=>x.id===c.id
      );

      let replace=false;

      if(exists){
        replace=confirm(
          'Esta personagem já existe. '+
          'OK: substituir e guardar a anterior na reciclagem. '+
          'Cancelar: importar como cópia independente.'
        );
      }

      if(!confirm(
        'Confirmar importação de '+c.name+'?'
      ))return;

      insert(data,p,replace);
      await persist(data);

    }catch(e){
      msg('Erro: '+e.message);
    }
  };

  const bin=q('portable-recycle');

  if(!d.recycle.length)
    bin.textContent='A reciclagem está vazia.';

  for(const entry of d.recycle){

    const box=document.createElement('div');
    box.style.marginBottom='12px';

    const name=document.createElement('strong');
    name.textContent=entry.package.character.name;

    const date=document.createElement('p');
    date.textContent='Eliminada em: '+
      new Date(entry.date).toLocaleString('pt-PT');

    const restore=document.createElement('button');
    restore.textContent='♻️ Recuperar';

    restore.onclick=()=>run(async()=>{
      const data=loadData();

      const current=data.recycle.find(
        x=>x.id===entry.id
      );

      if(!current)return;

      insert(data,current.package,false);

      data.recycle=data.recycle.filter(
        x=>x.id!==entry.id
      );

      await persist(data);
    });

    const remove=document.createElement('button');
    remove.textContent='Eliminar definitivamente';

    remove.onclick=()=>run(async()=>{
      if(!confirm(
        'Eliminar definitivamente esta personagem?'
      ))return;

      if(!confirm(
        'Esta ação não pode ser desfeita. Confirmas?'
      ))return;

      const data=loadData();

      data.recycle=data.recycle.filter(
        x=>x.id!==entry.id
      );

      await persist(data);
    });

    box.append(name,date,restore,remove);
    bin.append(box);
  }
};

render();
})();
