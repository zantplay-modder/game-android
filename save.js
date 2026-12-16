// Menu inicial e salvamento. Roda depois do jogo principal e usa as mesmas variáveis dele.
(function(){
'use strict';
var CHAVE='alcsim_save_v1',VER=1;
window.pausa=true; // o jogo fica parado até escolher no menu
function sobrescreve(o,v){
  if(Array.isArray(o)){o.length=0;for(var i=0;i<v.length;i++)o.push(v[i])}
  else{for(var k in o)delete o[k];Object.assign(o,v)}
}
var TAB=[
  ['money',()=>money,v=>{money=v}],
  ['clock',()=>clock,v=>{clock=v}],
  ['consultas',()=>consultas,v=>{consultas=v}],
  ['sc',()=>sc,v=>{sc=v}],
  ['sack',()=>sack,v=>{sack=v}],
  ['pack',()=>pack,v=>{pack=v}],
  ['items',()=>items,v=>{items=v}],
  ['lz',()=>lz,v=>{lz=v}],
  ['dosesBeb',()=>dosesBeb,v=>{dosesBeb=v}],
  ['dosesDia',()=>dosesDia,v=>{dosesDia=v||{}}],
  ['tolNote',()=>tolNote,v=>{tolNote=v}],
  ['lemb',()=>lemb,v=>{lemb=v}],
  ['lembNovo',()=>lembNovo,v=>{lembNovo=v}],
  ['etanol',()=>etanol,v=>{etanol=v}],
  ['fluido',()=>fluido,v=>{fluido=v}],
  ['etLog',()=>etLog,v=>{etLog=v}],
  ['fumo',()=>fumo,v=>{fumo=v}],
  ['fumoDoses',()=>fumoDoses,v=>{fumoDoses=v}],
  ['honra',()=>honra,v=>{honra=v}],
  ['procurado',()=>procurado,v=>{procurado=v}],
  ['procNivel',()=>procNivel,v=>{procNivel=v}],
  ['procAtrop',()=>procAtrop,v=>{procAtrop=v}],
  ['procRoubos',()=>procRoubos,v=>{procRoubos=v}],
  ['procRoubosDia',()=>procRoubosDia,v=>{procRoubosDia=v}],
  ['procCrimes',()=>procCrimes,v=>{procCrimes=v}],
  ['procCrimeDia',()=>procCrimeDia,v=>{procCrimeDia=v}],
  ['procViaFicha',()=>procViaFicha,v=>{procViaFicha=v}],
  ['relDia',()=>relDia,v=>{relDia=v}],
  ['avisoOk',()=>avisoOk,v=>{avisoOk=v}],
  ['caloteOk',()=>caloteOk,v=>{caloteOk=v}],
  ['procReb',()=>procReb,v=>{procReb=v}],
  ['procMot',()=>procMot,v=>{procMot=v}],
  ['polT',()=>polT,v=>{polT=v}],
  ['vistoT',()=>vistoT,v=>{vistoT=v}],
  ['docs',()=>docs,v=>{docs=v}],
  ['carro',()=>carro,v=>{carro=v}],
  ['NT',()=>NT,v=>{NT=v}],
  ['vmet',()=>vmet,v=>{vmet=v}],
  ['jmet',()=>jmet,v=>{jmet=v}],
  ['jobTip',()=>jobTip,v=>{jobTip=v}],
  ['REL',()=>REL,v=>{REL=v}],
  ['turnoDia',()=>turnoDia,v=>{turnoDia=v}],
  ['turno',()=>turno,v=>{turno=v}],
  ['cesta',()=>cesta,v=>{cesta=v}],
  ['fcesta',()=>fcesta,v=>{fcesta=v}],
  ['estFala',()=>estFala,v=>{estFala=v}],
  ['armExit',()=>armExit,v=>{armExit=v}],
  ['padEx',()=>padEx,v=>{padEx=v}],
  ['padCnt',()=>padCnt,v=>{padCnt=v}],
  ['atropelou',()=>atropelou,v=>{atropelou=v}],
  ['BRUM',()=>BRUM,v=>{BRUM=v}],
  ['rumMerc',()=>rumMerc,v=>{rumMerc=v}],
  ['patioAberto',()=>patioAberto,v=>{patioAberto=v}],
  ['boatePasse',()=>boatePasse,v=>{boatePasse=v}],
  ['luxoMet',()=>luxoMet,v=>{luxoMet=v}],
  ['busAqui',()=>busAqui,v=>{busAqui=v}],
  ['busMet',()=>busMet,v=>{busMet=v}],
  ['padreDia',()=>padreDia,v=>{padreDia=v}],
  ['obraPronta',()=>obraPronta,v=>{obraPronta=v}],
  ['sei',()=>sei,v=>{sei=v}],
  ['sei2',()=>sei2,v=>{sei2=v||{pago:false,aulas:0,ultimoDia:0}}],
  ['mpFala',()=>mpFala,v=>{mpFala=v}],
  ['lvPerf',()=>lvPerf,v=>{lvPerf=v}],['lvRep',()=>lvRep,v=>{lvRep=v}],['lvSeq',()=>lvSeq,v=>{lvSeq=v}],
  ['lvDia',()=>lvDia,v=>{lvDia=v}],
  ['lvN',()=>lvN,v=>{lvN=v}],
  ['capFeito',()=>capFeito,v=>{capFeito=v}],
  ['descVisto',()=>descVisto,v=>{descVisto=v}],
  ['aluguel',()=>aluguel,v=>{aluguel=v}],
  ['invest',()=>invest,v=>{invest=v}],
  ['pedDica',()=>pedDica,v=>{pedDica=v}],
  ['peaoAtual',()=>peaoAtual,v=>{peaoAtual=v}],
  ['CN',()=>CN,v=>{CN=v}],
  ['BN',()=>BN,v=>{BN=v}],
  ['darkK',()=>darkK,v=>{darkK=v}],
  ['PATGATE',()=>PATGATE,v=>sobrescreve(PATGATE,v)],
  ['GC',()=>GC,v=>sobrescreve(GC,v)],
  ['BL',()=>BL,v=>sobrescreve(BL,v)],
  ['mp',()=>mp,v=>sobrescreve(mp,v)]
];
function copia(x){return x===undefined?undefined:JSON.parse(JSON.stringify(x))}
function coletar(){
  var d={ver:VER,quando:Date.now(),v:{},P:copia(P),x:P.x,y:P.y};
  for(var i=0;i<TAB.length;i++){var e=TAB[i];try{d.v[e[0]]=copia(e[1]())}catch(err){}}
  return d;
}
function aplicar(d){
  reset();
  for(var i=0;i<TAB.length;i++){var e=TAB[i];if(d.v[e[0]]!==undefined){try{e[2](copia(d.v[e[0]]))}catch(err){}}}
  Object.assign(P,d.P);P.dead=false;
  try{obraAplica()}catch(err){}
  if(sc==='cacada'||sc==='cacada2'){sc='rural';P.x=195;P.y=366} // a mata é gerada na hora: não dá para continuar de dentro dela
  dirigindo=false;cam=0;H.length=0;
  trafego(sc==='resid'||sc==='rural'||sc==='favela'?sc:'city');
  if(sc==='city')camMinS=P.y<250?-620:-470;
  if(sc==='bar'){try{setupBar()}catch(err){}}
  ui=false;dlg=null;bagOpen=false;$('bag').hidden=true;$('mm').hidden=true;$('msg').textContent='';
  say('Jogo carregado. Dia '+day()+', '+clockText()+'.',4);
}
function seguro(){
  return !P.dead&&!mg.on&&!dlg&&!ui&&!bagOpen&&!cut.on&&!est&&!cela.on&&!anim&&!viagem&&!dirigindo&&!turno.on;
}
var slot=0,NSLOT=3;
function chave(n){return 'alcsim_slot_'+n}
function guardar(){
  if(!slot)return false;
  try{localStorage.setItem(chave(slot),JSON.stringify(coletar()));return true}catch(e){return false}
}
function lerSave(n){
  try{var s=localStorage.getItem(chave(n));if(!s)return null;var d=JSON.parse(s);return d&&d.ver===VER?d:null}catch(e){return null}
}
function apagarSave(n){try{localStorage.removeItem(chave(n))}catch(e){}}
// o save único da versão anterior vira o espaço 1
try{var velho=localStorage.getItem(CHAVE);if(velho){if(!localStorage.getItem(chave(1)))localStorage.setItem(chave(1),velho);localStorage.removeItem(CHAVE)}}catch(e){}
function codigo(){return 'ALC1:'+btoa(unescape(encodeURIComponent(JSON.stringify(coletar()))))}
function decodifica(s){
  s=(s||'').trim();if(s.indexOf('ALC1:')!==0)return null;
  try{var d=JSON.parse(decodeURIComponent(escape(atob(s.slice(5)))));return d&&d.ver===VER&&d.v?d:null}catch(e){return null}
}
function resumo(d){
  if(!d)return 'Vazio';
  var v=d.v,dia=Math.floor((v.clock-PERIOD*18/12)/(2*PERIOD))+1;
  return 'Dia '+dia+' · R$ '+(v.money/100).toFixed(2).replace('.',',');
}
// ---------- interface ----------
var css=document.createElement('style');
css.textContent='#mn{position:absolute;inset:0;z-index:20;display:none;flex-direction:column;align-items:center;justify-content:center;gap:calc(var(--cw)/70);background:#0a080ef2;font-family:inherit;color:#e8e0d0;text-align:center;padding:3%}'
+'#mn.op{gap:calc(var(--cw)/180);overflow-y:auto;justify-content:flex-start;padding-top:2%}#mn.op button{font-size:calc(var(--cw)/52);padding:calc(var(--cw)/300) 0;width:min(72%,calc(var(--cw)*.62));flex:0 0 auto}#mn.op .sub{font-size:calc(var(--cw)/62);margin-bottom:0;flex:0 0 auto}#mn.op h1{flex:0 0 auto}'
+'#mn.on{display:flex}#mn.bg{background:#0a080e;overflow:hidden}'
+'#mn.bg::before{content:"";position:absolute;inset:-7%;z-index:0;background:url(menu.jpg) 50% 72%/cover no-repeat;filter:url(#mnd);animation:mnb 12s ease-in-out infinite alternate}'
+'@keyframes mnb{0%{transform:translateX(-2.5%) rotate(-.3deg) scale(1.02)}100%{transform:translateX(2.5%) rotate(.3deg) scale(1.02)}}'
+'#mn.bg.v::after{content:"";position:absolute;inset:0;z-index:0;background:#0a080ed0}'
+'#mn.bg>*{z-index:1}#mn.morte{background:#12040af4;animation:mnm 1.4s ease-out}#mn.morte h1{color:#c8283a}@keyframes mnm{from{opacity:0}to{opacity:1}}'
+'#mn.t .tb{position:absolute;left:50%;top:40%;transform:translateX(-50%);display:flex;flex-direction:column;align-items:stretch;gap:calc(var(--cw)/110);white-space:nowrap;min-width:calc(var(--cw)*.3)}'
+'#mn.t .tb{filter:url(#mnw)}'
+'#mn.t .tb button{width:auto;padding:calc(var(--cw)/130) calc(var(--cw)/50);font-size:calc(var(--cw)/42);background:#0a080ed8;border-width:2px}'
+'#mn.t .tb button:hover,#mn.t .tb button.f{background:#3a3f7aee}'
+'#mn.t .inf{position:absolute;left:0;right:0;top:86%;text-shadow:2px 2px 0 #000}'
+'#mn h1{margin:0;font-size:calc(var(--cw)/16);letter-spacing:.06em;color:#e8c14a;text-shadow:3px 3px 0 #000;font-weight:600;line-height:1}'
+'#mn .sub{font-size:calc(var(--cw)/45);color:#8a8092;margin-bottom:calc(var(--cw)/50)}'
+'#mn button{font:inherit;font-size:calc(var(--cw)/34);width:min(70%,calc(var(--cw)*.55));padding:calc(var(--cw)/110) 0;background:#1a1d44;border:3px solid #e8e0d0;color:#fff;cursor:pointer}'
+'#mn button:hover,#mn button.f{background:#3a3f7a}'
+'#mn button[disabled]{opacity:.4;cursor:default}'
+'#mn .inf{font-size:calc(var(--cw)/52);color:#9ac0a0;min-height:1.2em}'
+'#mn textarea{width:min(80%,calc(var(--cw)*.7));height:calc(var(--cw)/8);background:#10122a;color:#e8e0d0;border:3px solid #3a3f7a;font:inherit;font-size:calc(var(--cw)/60);resize:none;user-select:text;-webkit-user-select:text}'
+'#mn .lin{display:flex;gap:calc(var(--cw)/100);width:min(70%,calc(var(--cw)*.55))}#mn .lin button{width:auto;flex:1}#mn .lin button.x{flex:0 0 auto;padding-left:calc(var(--cw)/60);padding-right:calc(var(--cw)/60);border-color:#8a8092;color:#d9a0a0}'
+'#av{position:absolute;inset:0;z-index:30;background:#000;display:flex;align-items:center;justify-content:center;text-align:center;color:#e8e0d0;font-family:inherit;padding:6%;transition:opacity 1.4s ease}'
+'#av[hidden]{display:none}#av.sai{opacity:0}'
+'#av .cx{max-width:min(88%,calc(var(--cw)*.7));opacity:0;transition:opacity 1.6s ease;display:flex;flex-direction:column;align-items:center;gap:calc(var(--cw)/45)}'
+'#av .cx.v{opacity:1}#av .cx.f{opacity:0;transition:opacity .8s ease}'
+'#av h2{margin:0;font-size:calc(var(--cw)/26);letter-spacing:.12em;color:#e8c14a;font-weight:600}'
+'#av p{margin:0;font-size:calc(var(--cw)/50);line-height:1.5;color:#c8c0b8}'
+'#av button{font:inherit;font-size:calc(var(--cw)/36);padding:calc(var(--cw)/110) calc(var(--cw)/18);background:#1a1d44;border:3px solid #e8e0d0;color:#fff;cursor:pointer;margin-top:calc(var(--cw)/80)}'
+'#av button:hover,#av button:focus{background:#3a3f7a;outline:none}'
+'#mnb{align-self:center;font:inherit;font-size:13px;padding:2px 12px;opacity:.8}';
document.head.appendChild(css);
var svgd=document.createElementNS('http://www.w3.org/2000/svg','svg');svgd.setAttribute('width','0');svgd.setAttribute('height','0');svgd.style.position='absolute';
svgd.innerHTML='<filter id="mnw" x="-5%" y="-30%" width="110%" height="160%"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.02" numOctaves="1" seed="7" result="n"><animate attributeName="baseFrequency" dur="6s" values="0.012 0.02;0.02 0.012;0.012 0.02" repeatCount="indefinite"/></feTurbulence><feDisplacementMap in="SourceGraphic" in2="n" scale="7" xChannelSelector="R" yChannelSelector="G"/></filter><filter id="mnd" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.006 0.009" numOctaves="1" seed="3" result="n"><animate attributeName="baseFrequency" dur="14s" values="0.006 0.009;0.009 0.006;0.006 0.009" repeatCount="indefinite"/></feTurbulence><feDisplacementMap in="SourceGraphic" in2="n" scale="10" xChannelSelector="R" yChannelSelector="G"/></filter>';
document.body.appendChild(svgd);
var cont=document.getElementById('c').parentNode,mn=document.createElement('div');mn.id='mn';cont.appendChild(mn);
var dica=document.querySelector('.dica');
var bt=document.createElement('button');bt.id='mnb';bt.className='b';bt.textContent='Menu (Esc)';bt.addEventListener('click',function(){if(!pausaOk())return;abrir('pausa')});
if(dica&&dica.parentNode)dica.parentNode.insertBefore(bt,dica.nextSibling);
var modo='inicio',aberto=false,painel='',info='',confirma='';
function pausaOk(){return !aberto&&!(window.alcCheats&&alcCheats.aberto())&&!window.alcIntroOn&&!P.dead&&!mg.on&&!dlg&&!ui&&!bagOpen&&!cut.on&&!est&&!cela.on}
function btn(id,txt,off,cls){return '<button data-a="'+id+'"'+(off?' disabled':'')+(cls?' class="'+cls+'"':'')+'>'+txt+'</button>'}
var guardado='';
function marca(){var d=new Date();guardado=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')}
function maisRecente(){var m=0,t=-1;for(var i=1;i<=NSLOT;i++){var d=lerSave(i);if(d&&(d.quando||0)>t){t=d.quando||0;m=i}}var au=lerSave('auto');if(au&&(au.quando||0)>t)m='auto';return m}
function primeiroLivre(){for(var i=1;i<=NSLOT;i++)if(!lerSave(i))return i;return 0}
function desenha(){
  var h='',i,d;
  if(painel==='opcoes'){
    var T=window.alcTouch,m=T?T.modo():'auto',nome={auto:'Automático',on:'Ligado',off:'Desligado'}[m];
    h='<h1 style="font-size:calc(var(--cw)/22)">Opções</h1><div class="sub">Modo celular: botões na tela e zoom no personagem. Em Automático, liga só em telas de toque. Câmbio manual: F sobe a marcha, Shift desce.</div>'
      +(T?btn('celular','Modo celular: '+nome):'<div class="sub">Modo celular indisponível.</div>')
      +(window.alcEscala&&!window.alcTelaLarga?btn('escala','Tamanho da tela: '+(alcEscala.ligado()?'Preencher (pixel perfeito)':'Clássico')):'')
      +(window.alcRetro?btn('retro','Visual retrô: '+(alcRetro.modoNome?alcRetro.modoNome():(alcRetro.ligado()?'TV antiga':'Desligado'))):'')
      +(window.alcEscala&&document.documentElement.requestFullscreen?btn('telacheia','Tela cheia: '+(alcEscala.cheia()?'Ligada':'Desligada')):'')
      +(window.cambioManual?btn('cambio','Câmbio manual: '+(cambioManual()?'Ligado':'Desligado')):'')
      +(window.alcSom?btn('som','Som: '+(alcSom.mudo()?'Desligado':'Ligado'))+btn('vol','Volume: '+Math.round(alcSom.vol()*100)+'%'):'')
      +(window.alcCheats?btn('cheats','Painel de cheats (tecla \')'):'')
      +btn('voltar','Voltar');
  }else if(painel==='salvarEm'){
    h='<h1 style="font-size:calc(var(--cw)/22)">Salvar em qual espaço?</h1><div class="sub">Escolha um espaço. Se já tiver um jogo, ele será substituído.</div>';
    for(i=1;i<=NSLOT;i++)h+=btn('sv'+i,'Espaço '+i+' · '+resumo(lerSave(i)));
    h+=btn('voltar','Voltar');
  }else if((modo==='inicio'||modo==='morte')&&painel==='saves'){
    var mo=modo==='morte';
    h='<h1 style="font-size:calc(var(--cw)/22)">'+(mo?'Carregar':'Saves')+'</h1><div class="sub">'+(mo?'Escolha o jogo que quer continuar':'Espaço usado: continua dele · vazio: começa um jogo novo')+'</div>';
    for(i=1;i<=NSLOT;i++){d=lerSave(i);
      h+='<div class="lin">'+btn('esp'+i,'Espaço '+i+' · '+resumo(d),mo&&!d)+(d&&!mo?btn('apg'+i,confirma==='apg'+i?'Apagar?':'✕','','x'):'')+'</div>';}
    h+='<div class="lin">'+btn('espauto','Autosave · '+resumo(lerSave('auto')),!lerSave('auto'))+'</div>';
    h+=btn('voltar','Voltar');
  }else if(modo==='morte'){
    h='<h1 style="font-size:calc(var(--cw)/16)">Você morreu</h1><div class="sub" style="font-size:calc(var(--cw)/38);color:#d9a0a0;max-width:80%">'+(morteMsg||'Seu corpo desistiu.')+'</div>'
      +btn('trocar','Voltar ao menu')+btn('saves','Carregar',!maisRecente())+btn('espauto','Carregar autosave',!lerSave('auto'))+btn('novo','Recomeçar');
  }else if(modo==='inicio'){
    var rec=maisRecente(),livre=primeiroLivre();
    h='<div class="tb">'+btn('continuar','Continuar',!rec)+btn('novoj','Novo jogo',!livre)+btn('saves','Saves')+btn('opcoes','Opções')+'</div>';
    if(!livre)info='Todos os espaços estão ocupados. Apague um em Saves.';
  }else{
    h='<h1 style="font-size:calc(var(--cw)/22)">Pausa</h1><div class="sub">'+(guardado?'Último save às '+guardado+' (espaço '+slot+')':'Ainda não salvo')+'</div>'
      +btn('voltar','Voltar ao jogo')+btn('salvar','Salvar agora',!seguro())+btn('opcoes','Opções')+btn('trocar','Voltar ao menu')+btn('novo',confirma==='novo'?'Recomeçar do zero?':'Recomeçar');
  }
  mn.className='on'+(modo==='inicio'?' bg'+(painel?' v':' t'):modo==='morte'?' morte':'')+(painel==='opcoes'?' op':'');
  mn.innerHTML=h+'<div class="inf">'+info+'</div>';
  var f=mn.querySelector('button:not([disabled]):not(.x)');if(f)f.classList.add('f');
}
var ESC_TELA=[];
function telaInicial(on){
  if(!ESC_TELA.length){['.hud','#inv','.dica','#mnb'].forEach(function(q){var e=document.querySelector(q);if(e)ESC_TELA.push(e)});var h=document.getElementById('hour');if(h&&h.parentNode)ESC_TELA.push(h.parentNode)}
  ESC_TELA.forEach(function(e){e.style.display=on?'none':''});
}
// música do menu: toca enquanto o menu está aberto; some devagar ao jogar. O navegador só libera som depois de um toque/tecla.
var mus=null,musFade=null,musPedida=false;
function musica(on){
  try{
    if(!mus){mus=new Audio('musica-menu.mp3');mus.loop=true;mus.preload='auto'}
    var lento=on==='lento';if(lento)on=false; // 'lento': some aos poucos (uns 9 segundos), sem cortar
    clearInterval(musFade);musPedida=on;
    if(on){ // entra devagar, do começo, junto com o menu
      if(mus.paused||mus.volume<.01){try{mus.currentTime=0}catch(e){}mus.volume=0}
      var p=mus.play();if(p&&p.catch)p.catch(function(){});
      musFade=setInterval(function(){if(!mus||mus.volume>=.5){clearInterval(musFade);return}mus.volume=Math.min(.5,mus.volume+.04)},80)}
    else if(lento){var passo=Math.max(.0008,(mus.volume||.15)/110);musFade=setInterval(function(){if(!mus||mus.volume<=passo*1.5){clearInterval(musFade);if(mus){mus.pause();mus.volume=.5}return}mus.volume=Math.max(0,mus.volume-passo)},80)}
    else{musFade=setInterval(function(){if(!mus||mus.volume<=.06){clearInterval(musFade);if(mus){mus.pause();mus.volume=.5}return}mus.volume=Math.max(0,mus.volume-.06)},80)}
  }catch(e){}
}
['pointerdown','pointerup','keydown','touchstart','touchend','touchmove','click','mousedown'].forEach(function(ev){document.addEventListener(ev,function(){if(musPedida&&mus&&mus.paused){try{var p=mus.play();if(p&&p.catch)p.catch(function(){})}catch(e){}}},{passive:true,capture:true})});
// novo jogo: a música do menu continua baixinha durante a cutscene da chegada (para quando o jogador pula a cena ou chega em casa)
function musicaBaixa(){
  try{if(!mus||mus.paused){musica(false);return}
    clearInterval(musFade);musPedida=true;
    musFade=setInterval(function(){if(!mus||mus.volume<=.15){clearInterval(musFade);if(mus)mus.volume=.15;return}mus.volume=Math.max(.15,mus.volume-.04)},80)}catch(e){}
}
// música do menu entrando baixinha (usada na cena do padre): sobe do zero até 15% de volume
function musicaSuave(){
  try{if(!mus){mus=new Audio('musica-menu.mp3');mus.loop=true;mus.preload='auto'}
    clearInterval(musFade);musPedida=true;try{mus.currentTime=0}catch(e){}mus.volume=0;
    var p=mus.play();if(p&&p.catch)p.catch(function(){});
    musFade=setInterval(function(){if(!mus||mus.volume>=.15){clearInterval(musFade);return}mus.volume=Math.min(.15,mus.volume+.02)},80)}catch(e){}
}
var semMus=false;
function abrir(m){telaInicial(m==='inicio');if(m==='inicio'&&!avOn)musica(true); // música só no menu principal
  modo=m;painel='';info='';confirma='';aberto=true;window.pausa=true;mn.classList.add('on');desenha()}
function fechar(){musica(false);telaInicial(false);aberto=false;painel='';mn.classList.remove('on');window.pausa=false;last=performance.now()}
function acao(a){
  info='';var n=+a.slice(-1);
  if(a==='continuar'){var r=maisRecente();if(r)acao('esp'+r);return}
  if(a==='novoj'){var l=primeiroLivre();if(l)acao('esp'+l);return}
  if(a==='saves'){painel='saves';desenha();return}
  if(a==='espauto'){var da=lerSave('auto');if(!da)return;slot=0;aplicar(da);guardado='';ultSc=sc;fechar();return}
  if(a.indexOf('esp')===0){var d=lerSave(n);if(modo==='morte'&&!d)return;slot=n;if(d)aplicar(d);else{reset()}guardado='';ultSc=null;
    if(!d&&window.alcIntro){musicaBaixa();aberto=false;painel='';mn.classList.remove('on');alcIntro.tocar(function(){musica('lento');telaInicial(false);window.pausa=false;last=performance.now()});return}
    fechar();return}
  if(a.indexOf('apg')===0){if(confirma!==a){confirma=a;desenha();return}apagarSave(n);confirma='';desenha();return}
  if(a==='novo'){if(modo!=='morte'&&confirma!=='novo'){confirma='novo';desenha();return}reset();fechar();return}
  if(a==='trocar'){slot=0;abrir('inicio');return}
  if(a==='voltar'){if(painel){painel='';desenha()}else if(modo==='pausa')fechar();return}
  if(a==='opcoes'){painel='opcoes';desenha();return}
  if(a==='som'){if(window.alcSom)alcSom.alterna();desenha();return}
  if(a==='vol'){if(window.alcSom)alcSom.passoVol();desenha();return}
  if(a==='telacheia'){if(window.alcEscala)alcEscala.tela();setTimeout(desenha,250);return}
  if(a==='retro'){if(window.alcRetro){if(alcRetro.proximo)alcRetro.proximo();else alcRetro.set(!alcRetro.ligado())}desenha();return}
  if(a==='escala'){if(window.alcEscala)alcEscala.set(!alcEscala.ligado());desenha();return}
  if(a==='cambio'){if(window.cambioSet)cambioSet(!cambioManual());desenha();return}
  if(a==='cheats'){fechar();if(window.alcCheats)alcCheats.abrir();return}
  if(a==='celular'){var T=window.alcTouch;if(T){T.set({auto:'on',on:'off',off:'auto'}[T.modo()]);}desenha();return}
  if(a==='salvar'){if(seguro())painel='salvarEm';else info='Não dá para salvar agora.';desenha();return}
  if(a.indexOf('sv')===0){if(seguro()){slot=n;if(guardar()){marca();info='Jogo salvo no espaço '+n+'.'}else info='Não foi possível salvar.'}else info='Não dá para salvar agora.';painel='';desenha();return}
}
function desenha2(){var inf=mn.querySelector('.inf');if(inf)inf.textContent=info}
mn.addEventListener('click',function(e){var a=e.target&&e.target.dataset&&e.target.dataset.a;if(a)acao(a)});
// teclado: com o menu aberto, nada chega ao jogo
addEventListener('keydown',function(e){
  if(avOn)return; // o aviso inicial cuida das teclas enquanto está na tela
  if(!aberto){
    if(e.key==='Escape'&&pausaOk()){e.stopImmediatePropagation();e.preventDefault();abrir('pausa')}
    return;
  }
  e.stopImmediatePropagation();
  var tag=e.target&&e.target.tagName;
  if(e.key==='Escape'){e.preventDefault();if(painel){painel='';desenha()}else if(modo==='pausa')fechar();return}
  if(tag==='TEXTAREA')return;
  var bs=[].slice.call(mn.querySelectorAll('button:not([disabled])')),i=bs.findIndex(function(b){return b.classList.contains('f')});
  var prox=e.key==='ArrowDown'||e.key==='s'||e.key==='ArrowRight'||e.key==='d';
  if(prox||e.key==='ArrowUp'||e.key==='w'||e.key==='ArrowLeft'||e.key==='a'){
    e.preventDefault();if(!bs.length)return;var j=(i+(prox?1:-1)+bs.length)%bs.length;
    bs.forEach(function(b){b.classList.remove('f')});bs[j].classList.add('f');return}
  if(e.key==='Enter'||e.key===' '||e.key==='e'){e.preventDefault();if(bs[i])acao(bs[i].dataset.a)}
},true);
addEventListener('keyup',function(e){if(aberto)e.stopImmediatePropagation()},true);
// Autosave: um espaço à parte, regravado toda vez que o cenário muda de fato (qualquer save em uso). Só grava em momento seguro; se não der, tenta de novo logo depois.
var ultSc=null;
function autoSave(){
  try{
    if(aberto||window.pausa||window.alcIntroOn||typeof sc==='undefined'||!seguro())return;
    if(ultSc===null){ultSc=sc;return}
    if(sc===ultSc)return;
    localStorage.setItem(chave('auto'),JSON.stringify(coletar()));ultSc=sc;
  }catch(e){}
}
setInterval(autoSave,400);
// ---------- aviso de conteúdo: tela preta > fade in do aviso > OK > fade out > fade in do menu ----------
var avOn=true,av=document.createElement('div');av.id='av';av.className='ov';
av.innerHTML='<div class="cx"><h2>AVISO</h2>'
 +'<p>Este jogo aborda temas sensíveis: alcoolismo, dependência, violência e abuso psicológico.</p>'
 +'<p>Ele não é uma recomendação de consumo de álcool ou de qualquer outra substância. É ficção, feita para provocar reflexão.</p>'
 +'<p>Se você ou alguém próximo está passando por isso, procure ajuda. No Brasil, o CVV atende 24 horas pelo telefone 188.</p>'
 +'<button type="button" id="avok">OK</button></div>';
cont.appendChild(av);
var avCx=av.firstChild;
setTimeout(function(){avCx.classList.add('v');var b=document.getElementById('avok');if(b)b.focus()},900);
function avOk(){
  if(!avOn)return;avOn=false;
  avCx.classList.remove('v');avCx.classList.add('f');
  // a música do menu entra já no clique do OK (também libera o som do navegador), mas só se o menu inicial ainda estiver aberto: quem já iniciou o save não pode ganhar a música depois
  if(aberto&&modo==='inicio')musica(true);
  setTimeout(function(){av.classList.add('sai')},1100); // fica um instante no preto; a música entra junto com o menu
  setTimeout(function(){av.hidden=true},2600);
}
document.getElementById('avok').addEventListener('click',avOk);
addEventListener('keydown',function(e){
  if(!avOn)return;
  e.stopImmediatePropagation();e.preventDefault();
  if(e.key==='Enter'||e.key===' '||e.key==='e')avOk();
},true);
// tela de morte: abre sozinha um instante depois de o personagem morrer
var mortoT=0;
setInterval(function(){
  if(!P.dead){mortoT=0;return}
  if(aberto||avOn||window.alcIntroOn)return;
  mortoT+=.1;if(mortoT<1.6)return;
  mortoT=0;ui=false;dlg=null;bagOpen=false;$('bag').hidden=true;$('mm').hidden=true;$('msg').textContent='';mt=0;
  abrir('morte');
},100);
// o jogo só salva quando o jogador pede (Esc > Salvar agora)
abrir("inicio"); // a música só começa quando o menu aparece (depois do aviso)
window.alcMenu={musica:musica,musicaSuave:musicaSuave,musVol:function(){return mus?{vol:mus.volume,pausada:mus.paused}:null},abrir:abrir,guardar:guardar,coletar:coletar,aplicar:aplicar,lerSave:lerSave,codigo:codigo,decodifica:decodifica,TAB:TAB,slot:function(){return slot},acao:acao};
})();
