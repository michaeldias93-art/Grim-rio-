(() => {
'use strict';

const previous = render;

render = function(){

  previous();

  if(page !== 'Mais') return;

  const panel = document.createElement('section');

  panel.innerHTML = `
    <h2>⚙️ Motor de armazenamento</h2>

    <p>Diagnóstico e migração segura para IndexedDB.</p>

    <div id="migration-info">
      A verificar armazenamento...
    </div>

    <button id="migration-test">
      🔍 Verificar armazenamento
    </button>

    <button id="migration-start">
      🛡️ Testar migração segura
    </button>

    <div id="migration-result"
         style="white-space:pre-wrap"
         role="status">
    </div>

    <small>
      Nesta fase, os dados originais permanecem
      intactos. A migração definitiva ainda
      não está ativa.
    </small>
  `;

  document.getElementById('app').append(panel);

  const q = id => panel.querySelector('#'+id);

  const info = q('migration-info');
  const result = q('migration-result');
  const test = q('migration-test');
  const start = q('migration-start');

  function size(bytes){

    if(bytes === null ||
       bytes === undefined)
      return 'Indisponível';

    if(bytes >= 1073741824)
      return (bytes/1073741824)
        .toFixed(2)+' GB';

    return (bytes/1048576)
      .toFixed(2)+' MB';
  }

  function busy(value){
    test.disabled=value;
    start.disabled=value;
  }

  async function refresh(){

    try{

      const data =
        await window.GrimorioDB.information();

      info.textContent='';

      const rows = [
        ['Motor IndexedDB','Disponível'],
        ['Versão da base de dados',data.version],
        ['Dados originais',
          data.legacyExists?'Preservados':'Não encontrados'],
        ['Migração de teste',
          data.migrationPrepared?'Preparada':'Por realizar'],
        ['Novo armazenamento ativo',
          data.active?'Sim':'Não'],
        ['Espaço utilizado na origem',size(data.usage)],
        ['Limite estimado da origem',size(data.quota)]
      ];

      for(const [label,value] of rows){

        const p=document.createElement('p');
        const strong=document.createElement('strong');

        strong.textContent=label+': ';

        p.append(
          strong,
          document.createTextNode(String(value))
        );

        info.append(p);
      }

    }catch(e){

      info.textContent=
        'Erro no armazenamento: '+e.message;
    }
  }

  test.onclick=async()=>{

    busy(true);

    try{

      await refresh();

    }finally{

      busy(false);
    }
  };

  start.onclick=async()=>{

    if(!confirm(
      'Criar uma cópia de teste no IndexedDB? '+
      'Os dados originais não serão substituídos.'
    ))return;

    busy(true);

    result.textContent=
      'A copiar e verificar os dados...';

    try{

      const report =
        await window.GrimorioDB.stageMigration();

      if(!report.success){

        result.textContent=report.message;
        return;
      }

      result.textContent=[
        '✓ MIGRAÇÃO DE TESTE CONCLUÍDA',
        '',
        'Personagens: '+report.characters,
        'Objetos: '+report.items,
        'Raças Homebrew: '+report.races,
        'Classes Homebrew: '+report.classes,
        'Personagens na reciclagem: '+report.recycled,
        'Tamanho dos dados: '+size(report.bytes),
        '',
        '✓ Integridade verificada',
        '✓ Dados originais preservados',
        '✓ Cópia criada em IndexedDB',
        '',
        'A aplicação continua a utilizar',
        'o armazenamento original.'
      ].join('\n');

      await refresh();

    }catch(e){

      result.textContent=
        '❌ Migração interrompida.\n'+
        e.message+
        '\nOs dados originais não foram substituídos.';

    }finally{

      busy(false);
    }
  };

  if(!window.GrimorioDB){

    info.textContent=
      'Motor de armazenamento não encontrado.';

    busy(true);

    return;
  }

  refresh();
};

render();

})();
