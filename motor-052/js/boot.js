(async()=>{try{
let data=await GrimorioDB.load();
if(!data){const raw=localStorage.getItem('grimorio_online_v03');data=raw?JSON.parse(raw):{characters:[],races:[],classes:[],guild:{name:'A nossa guilda',gold:0,notes:''},selected:null};GrimorioDB.validate(data);await GrimorioDB.save(data);const check=await GrimorioDB.load();if(JSON.stringify(check)!==JSON.stringify(data))throw new Error('Verificação da migração falhou');}
window.grimorioInitialData=data;
for(const name of ['core','atlas-audio','storage','characters','migration','themes','backgrounds','portraits','heraldry','animations','navigation','knowledge','soul','vitality','harmony','identity','art','salon']){await new Promise((ok,no)=>{const s=document.createElement('script');s.src='motor-052/js/'+name+'.js';s.onload=ok;s.onerror=()=>no(new Error('Módulo indisponível: '+name));document.body.append(s);});}
}catch(e){document.getElementById('status').textContent='Erro ao iniciar: '+e.message;}finally{window.grimBusy?.end();}})();