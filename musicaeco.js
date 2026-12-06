// ================= ECO DA MÚSICA DO MENU: lembranças que voltam =================
// Dois usos da mesma música (musica-menu.mp3), os dois bem baixinhos:
//  1) MOMENTOS MARCANTES: ela entra devagar, do começo, e some. Hoje: o fim de cada dungeon (chefe morto / selo final) e o primeiro encontro com a mãe.
//     (O assassinato do padre continua com a música própria dele, em padrefaca.js, num volume maior.) Para marcar outro momento: acrescente em MARCOS.
//  2) RUÍDO ALEATÓRIO, BEM RARO: de tempos em tempos, enquanto o jogador anda a pé ou de carro, um trecho curto toca abafado e mono, como vindo de longe.
//     O trecho começa sempre em um dos pontos de TONICA (acorde de ré menor, achados analisando o áudio).
// Nada aqui mexe em regra do jogo: só observa as marcas de progresso (NT) e toca som. Respeita o volume e o mudo do jogo (alcSom).
(function(){
'use strict';
var ARQ='musica-menu.mp3';
var VOL_MARCO=.09;   // o do padre é .15: aqui é mais baixo
var VOL_RUIDO=.4;    // pico do ruído, multiplicado pelo volume do jogo (fica na faixa do som ambiente)
// segundos do arquivo em que um acorde de tônica (ré menor) começa: o ruído sorteia entre estes
var TONICA=[28.3,62.0,117.1,157.2,163.1];
var MODO_TESTE=false; // TESTE: com true o ruído toca 5 s de caminhada depois do anterior (só para ouvir o som). Para voltar ao normal (10 a 25 min), troque por false.
var ESPERA_MIN=MODO_TESTE?5:600,ESPERA_MAX=MODO_TESTE?5:1500; // segundos de caminhada/direção entre um ruído e o próximo
var PAUSA_APOS_MARCO=300;           // depois de um momento marcante, descansa 5 minutos antes de poder sortear
// momentos marcantes: nome -> como saber que aconteceu (observado a cada quadro; só vale a mudança de falso para verdadeiro durante o jogo)
var MARCOS={
  mae:    function(){return !!(NT.mae&&NT.mae.v)},           // primeira vez que bate na porta da mãe
  esgoto: function(){return !!(NT.esg&&NT.esg.b7)}            // esgoto: o jacaré gigante morre
};

// última sala de cada dungeon (onde o mendigo espera): a música entra quando o jogador CHEGA, enquanto a conversa com ele ainda não aconteceu,
// fica baixinho durante a conversa e some devagar (6 s) quando ela termina. Se o jogador sair da sala antes, some em 3 s.
var ENTRADAS={
  subsolo:{cena:'sub4',pend:function(){return !(NT.dun&&NT.dun.fim)}},        // 1ª dungeon: Sala do Olho
  torre2: {cena:'t2f', pend:function(){return !(NT.dun2&&NT.dun2.mendV)}},    // 2ª dungeon: Sala do Olho II
  pir:    {cena:'pi11',pend:function(){return !(NT.pir&&NT.pir.p11)}}         // 3ª dungeon: a sala do mendigo
};
var SEM_DIALOGO=1.5,OUT_DIALOGO=6,OUT_SAIU=3,MAX_DIALOGO=170;

function vol(){try{return window.alcSom?(alcSom.mudo()?0:alcSom.vol()):1}catch(e){return 1}}
function livre(){ // o jogo está "rodando" para o jogador (sem menu, cena, diálogo, minigame...)
  try{
    if(window.pausa||window.alcIntroOn||document.hidden)return false;
    if(dlg||ui||bagOpen||P.dead||anim)return false;
    if(cut&&cut.on)return false;
    if(typeof mg==='object'&&mg&&mg.on)return false;
    return true;
  }catch(e){return false}
}
var FORA=['city','resid','rural','favela','cacada']; // áreas abertas (as mesmas do som de portas); interiores e minigames ficam de fora
var BARES=['bar','aurum','baritaliano','barmaluco','botC']; // únicos interiores onde o ruído continua
function aberto(){try{return (FORA.indexOf(sc)>=0||BARES.indexOf(sc)>=0)&&!(typeof mg==='object'&&mg&&mg.on)}catch(e){return false}}
// dentro de bar (e no primeiro ruído do jogo, que toca durante a conversa com o mendigo) o ruído continua mesmo com diálogo, cardápio ou mochila abertos
function livreRuido(){
  try{
    if(BARES.indexOf(sc)<0&&!rd.forca)return livre();
    if(window.pausa||window.alcIntroOn||document.hidden||P.dead||anim)return false;
    if(cut&&cut.on)return false;
    return true;
  }catch(e){return false}
}
function outraMusica(){try{var m=window.alcMenu&&alcMenu.musVol&&alcMenu.musVol();return !!(m&&!m.pausada&&m.vol>.01)}catch(e){return false}}

// volume (0 a 1) da música mais alta tocando agora fora esta: boate, trilha de minigame, música do menu/padre. O ruído é substituído por ela.
function nivelOutras(){
  var m=0,x;
  try{x=alcSom.boate();if(x&&x.tocando)m=Math.max(m,x.vol||0)}catch(e){}try{x=alcSom.bailao();if(x&&x.tocando)m=Math.max(m,x.vol||0)}catch(e){}
  try{x=alcSom.trilha();if(x&&x.tocando)m=Math.max(m,x.vol||0)}catch(e){}
  try{x=alcSom.musDebug&&alcSom.musDebug();if(x&&!x.pausada)m=Math.max(m,x.vol||0)}catch(e){}
  try{x=alcMenu.musVol();if(x&&!x.pausada)m=Math.max(m,x.vol||0)}catch(e){}
  return m;
}
// ---------------- momento marcante: entra devagar, fica um pouco, some devagar ----------------
var mc={el:null,t:0,ativo:false,nome:''};
// o trecho nunca é cortado no meio da frase: termina sempre no acorde de tônica (ou no fim da música) e some depois dele
var DUR_MIN=18,FIM_MUSICA=189.7,APOS_TONICA=.3,SUMIR=4;
function tonicaDepois(a){for(var i=0;i<TONICA.length;i++)if(TONICA[i]>=a+DUR_MIN)return TONICA[i];return FIM_MUSICA}
var MC_IN=4,MC_FICA=tonicaDepois(0)+APOS_TONICA-4,MC_OUT=SUMIR; // marcos começam em 0 s
var MC_FIM=tonicaDepois(0)+APOS_TONICA+SUMIR;
function marco(nome,opc){
  if(mc.ativo||outraMusica())return false;
  try{
    if(!mc.el){mc.el=new Audio(ARQ);mc.el.preload='auto'}
    mc.el.loop=false;try{mc.el.currentTime=0}catch(e){}mc.el.volume=0;
    var p=mc.el.play();if(p&&p.catch)p.catch(function(){});
    mc.ativo=true;mc.t=0;mc.nome=nome;acc=-PAUSA_APOS_MARCO;
    mc.modo=opc&&opc.modo||null;mc.cena=opc&&opc.cena||null;mc.visto=false;mc.sem=0;mc.fimT=null;mc.out=OUT_DIALOGO;
    return true;
  }catch(e){return false}
}
function passoMarco(dt){
  if(!mc.ativo)return;
  var e=mc.el;
  if(window.pausa||document.hidden){if(!e.paused)e.pause();return}
  if(e.paused){try{var p=e.play();if(p&&p.catch)p.catch(function(){})}catch(x){}}
  mc.t+=dt;
  var f,fim=false;
  if(mc.modo==='dlg'){
    try{if(dlg&&dlg.l&&dlg.l.some(function(x){return /^Mendigo/.test(x[0])}))mc.visto=true}catch(x){} // só conta a conversa com o mendigo (não a fala de entrada da sala)
    if(mc.fimT===null){
      if(dlg||ui||bagOpen)mc.sem=0;else mc.sem+=dt;
      if(sc!==mc.cena){mc.fimT=mc.t;mc.out=OUT_SAIU}
      else if((mc.visto&&mc.sem>=SEM_DIALOGO)||mc.t>MAX_DIALOGO){mc.fimT=mc.t;mc.out=OUT_DIALOGO}
    }
    f=mc.t<MC_IN?mc.t/MC_IN:1;
    if(mc.fimT!==null){f*=Math.max(0,1-(mc.t-mc.fimT)/mc.out);fim=mc.t-mc.fimT>=mc.out}
  }else{
    f=mc.t<MC_IN?mc.t/MC_IN:mc.t<MC_FIM-MC_OUT?1:Math.max(0,(MC_FIM-mc.t)/MC_OUT);
    fim=mc.t>=MC_FIM;
  }
  e.volume=Math.max(0,Math.min(1,VOL_MARCO*f*(vol()>0?1:0)));
  if(fim){e.pause();e.volume=0;mc.ativo=false}
}

// ---------------- ruído aleatório: abafado, mono, baixo ----------------
var rd={cede:false,el:null,ac:null,gain:null,ok:false,ativo:false,t:0,dur:0,ini:0};
var acc=0,alvo=0,ult=null;
function sorteiaEspera(){alvo=ESPERA_MIN+Math.random()*(ESPERA_MAX-ESPERA_MIN)}
function montaRuido(){
  if(rd.el)return;
  rd.el=new Audio(ARQ);rd.el.preload='auto';
  try{
    var C=window.AudioContext||window.webkitAudioContext;
    if(!C)return;
    var ac=new C(),src=ac.createMediaElementSource(rd.el);
    var lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=760;lp.Q.value=.6;   // abafado
    var hp=ac.createBiquadFilter();hp.type='highpass';hp.frequency.value=90;                  // tira o peso do grave
    var mono=ac.createGain();mono.channelCount=1;mono.channelCountMode='explicit';mono.channelInterpretation='speakers'; // mono: sai igual dos dois lados
    var g=ac.createGain();g.gain.value=0;
    src.connect(hp);hp.connect(lp);lp.connect(mono);mono.connect(g);g.connect(ac.destination);
    var an=ac.createAnalyser();an.fftSize=512;g.connect(an); // só para conferir em teste que sai som (não vai para a caixa de som)
    rd.ac=ac;rd.gain=g;rd.an=an;rd.ok=true;
  }catch(e){rd.ok=false}
}
function ruido(inicio,forca){
  if(rd.ativo||mc.ativo||outraMusica()||nivelOutras()>.03)return false; // já tem música tocando: não começa
  try{
    montaRuido();
    if(rd.ac&&rd.ac.state==='suspended')rd.ac.resume();
    rd.ini=typeof inicio==='number'?inicio:TONICA[Math.floor(Math.random()*TONICA.length)];
    var E=tonicaDepois(rd.ini);rd.dur=E>=FIM_MUSICA?FIM_MUSICA-rd.ini:E-rd.ini+APOS_TONICA+SUMIR;rd.sai=E>=FIM_MUSICA?rd.dur-SUMIR:E-rd.ini+APOS_TONICA;rd.t=0;rd.cede=false;rd.forca=!!forca;
    rd.el.loop=false;try{rd.el.currentTime=rd.ini}catch(e){}
    if(!rd.ok)rd.el.volume=0;
    var p=rd.el.play();if(p&&p.catch)p.catch(function(){});
    rd.ativo=true;return true;
  }catch(e){rd.ativo=false;return false}
}
function passoRuido(dt){
  if(!rd.ativo)return;
  var e=rd.el,fim=false;
  if((!livreRuido()||mc.ativo)&&!rd.cede){rd.cede=rd.t;rd.fade=2.5} // menu, diálogo, loja, cena...: o ruído some com fade, nunca de repente
  if(!aberto()&&!rd.cede){rd.cede=rd.t;rd.fade=1.0} // entrou em interior ou minigame: some rápido, com fade
  if(window.pausa||document.hidden){if(!e.paused)e.pause();return}
  if(e.paused){try{var pp=e.play();if(pp&&pp.catch)pp.catch(function(){})}catch(x){}}
  // outra música ficou mais alta que o ruído: ele cede o lugar (some em 1,5 s)
  if(!rd.cede&&!fim&&nivelOutras()>VOL_RUIDO*vol()*.5){rd.cede=rd.t;rd.fade=1.5}
  rd.t+=dt;
  var IN=3.5,f=rd.t<IN?rd.t/IN:rd.t<rd.sai?1:Math.max(0,(rd.dur-rd.t)/(rd.dur-rd.sai));
  if(fim)f=0;
  if(rd.cede!==undefined&&rd.cede!==false)f*=Math.max(0,1-(rd.t-rd.cede)/(rd.fade||1.5));
  var v=VOL_RUIDO*vol()*f;
  if(rd.ok&&rd.gain)rd.gain.gain.value=v;else e.volume=Math.max(0,Math.min(1,v*.6));
  if(fim||rd.t>=rd.dur||(rd.cede&&rd.t-rd.cede>=(rd.fade||1.5))){e.pause();if(rd.gain)rd.gain.gain.value=0;rd.ativo=false;rd.cede=false;sorteiaEspera();acc=0}
}

// ---------------- observador (roda a cada quadro) ----------------
var scAnt2=null,primeiro=false,ant=null,antNT=null,px=null,py=null;
function observa(dt){
  if(typeof NT!=='object'||!NT)return;
  if(NT!==antNT){ // jogo novo ou save carregado: só anota o que já estava feito, sem tocar nada
    antNT=NT;ant={};for(var k in MARCOS){try{ant[k]=!!MARCOS[k]()}catch(e){ant[k]=false}}
    primeiro=(NT.mendEst===3);acc=0;sorteiaEspera();px=null;scAnt2=sc;return;
  }
  // PRIMEIRO RUÍDO DO JOGO: no instante em que o jogador decide falar sobre si (segunda escolha) com o mendigo caído; toca durante a conversa
  if(!primeiro&&NT.mendEst===3){primeiro=true;ruido(undefined,true);acc=0}
  if(sc!==scAnt2){var ant2=scAnt2;scAnt2=sc;if(ant2!==null)for(var en in ENTRADAS){var E2=ENTRADAS[en];if(E2.cena===sc){var pd=false;try{pd=!!E2.pend()}catch(e){}if(pd)marco(en,{modo:'dlg',cena:sc})}}}
  for(var n in MARCOS){
    var v=false;try{v=!!MARCOS[n]()}catch(e){}
    if(v&&!ant[n]){ant[n]=true;marco(n)}else if(!v)ant[n]=false;
  }
}
function andou(){
  var m=false;
  try{if(px!==null)m=Math.hypot(P.x-px,P.y-py)>.02;px=P.x;py=P.y}catch(e){}
  return m||!!(typeof dirigindo!=='undefined'&&dirigindo);
}
function tick(dt){
  if(!(dt>0)||dt>1)dt=.016;
  observa(dt);passoMarco(dt);passoRuido(dt);
  var mov=andou();
  if(!livre()||!aberto()||rd.ativo||mc.ativo||vol()<=0||!mov)return;
  try{if(window.combateVivos&&combateVivos(sc)>0)return}catch(e){}
  acc+=dt;
  if(acc>=alvo){ruido();acc=0}
}
var u0=update;
update=function(dt){var r=u0.apply(this,arguments);try{tick(dt)}catch(e){window.__ecoErr=e.message}return r};

function nivel(){try{if(!rd.an)return 0;var b=new Float32Array(rd.an.fftSize);rd.an.getFloatTimeDomainData(b);var q=0;for(var i=0;i<b.length;i++)q+=b[i]*b[i];return Math.sqrt(q/b.length)}catch(e){return 0}}
window.alcEco={
  marco:marco,ruido:ruido,tonica:TONICA,
  estado:function(){return {marco:mc.ativo?{nome:mc.nome,t:mc.t,vol:mc.el?mc.el.volume:0}:null,ruido:rd.ativo?{ini:rd.ini,t:rd.t,dur:rd.dur,vol:rd.ok&&rd.gain?rd.gain.gain.value:(rd.el?rd.el.volume:0),filtrado:rd.ok,nivel:nivel()}:null,acc:acc,alvo:alvo}},
  _acc:function(v,a){if(typeof v==='number')acc=v;if(typeof a==='number')alvo=a}
};
})();
