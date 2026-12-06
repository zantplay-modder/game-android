// ================= SOM: efeitos básicos (gerados no navegador, sem arquivos) + ambientes (arquivos de áudio opcionais) =================
// Efeitos: passos, texto dos diálogos, item, dinheiro, porta, beber, comer, baú, cliques, golpes, dano, motor do carro e ônibus, encaixe do terço.
// Quase tudo é detectado sozinho (mudança de dinheiro, mochila, cena...), sem mexer no resto do jogo. Chamadas diretas: alcSom.tocar('nome').
// Ambientes: tabela AMB logo abaixo. Para usar, é só colocar os arquivos na pasta "som/" com os nomes da tabela. Arquivo que não existe é ignorado.
(function(){
'use strict';
// ---------- AMBIENTES: um arquivo para o dia e outro (opcional) para a noite; toca em loop, com transição suave ao trocar de lugar ----------
var AMB={
  centro:   {cenas:['city','favela'],dia:'som/amb-centro-dia.mp3',noite:'som/amb-centro-noite.mp3',vol:.7},
  resid:    {cenas:['resid'],dia:'som/amb-resid-dia.mp3',noite:'som/amb-resid-noite.mp3',vol:.7},
  rural:    {cenas:['rural','cacada'],dia:'som/amb-rural-dia.mp3',noite:'som/amb-rural-noite.mp3',vol:.7},
  // interiores comerciais quietos (bares e boates ficam de fora)
  lojas:    {cenas:['guardaC','shop','estoque','pharm','padaria','brecho','temtudo','postoR','agro','saudeR','penhor','junk','ourives','bicho','mercR','esqC','hambC','botC'],dia:'som/amb-interior-quieto.mp3',vol:.7},
  caverna:  {cenas:['cacada2'],dia:'som/amb-caverna.mp3',vol:.7},
  subsolo:  {cenas:['sub0','sub1','sub2','sub3','sub4'],dia:'som/amb-subsolo.mp3',vol:.7},
  mausoleu: {cenas:['mausA','mausB','pi1','pi2','pi3','pi4','pi5','pi6','pi7','pi8','pi9','pi10','pi11'],dia:'som/amb-interior-quieto.mp3',vol:.6},
  torre2:   {cenas:['t2a','t2b','t2c','t2m','t2w','t2e','t2f'],dia:'som/amb-torre2.mp3',vol:.7}
};
var FADE=1.6; // segundos de transição entre ambientes

var AC=null,mestre=null,gest=false,cfg={vol:.7,mudo:false},ruidoBuf=null;
try{var sv=JSON.parse(localStorage.getItem('alcSom')||'null');if(sv&&typeof sv==='object'){if(typeof sv.vol==='number')cfg.vol=Math.max(0,Math.min(1,sv.vol));cfg.mudo=!!sv.mudo}}catch(e){}
function salva(){try{localStorage.setItem('alcSom',JSON.stringify(cfg))}catch(e){}}
function ctx(){
  if(AC)return AC;
  try{
    var C=window.AudioContext||window.webkitAudioContext;if(!C)return null;
    AC=new C();mestre=AC.createGain();mestre.connect(AC.destination);aplica();
    var n=AC.sampleRate,b=AC.createBuffer(1,n,n),d=b.getChannelData(0);for(var i=0;i<n;i++)d[i]=Math.random()*2-1;ruidoBuf=b;
  }catch(e){AC=null}
  return AC;
}
function aplica(){if(mestre)mestre.gain.value=cfg.mudo?0:cfg.vol}
function destrava(){
  gest=true;var a=ctx();
  if(a&&a.state==='suspended'){try{var p=a.resume();if(p&&p.catch)p.catch(function(){})}catch(e){}}
}
['pointerdown','keydown','touchstart','mousedown','click'].forEach(function(ev){window.addEventListener(ev,destrava,{capture:true,passive:true})});

// ---------- peças básicas ----------
var escala=1; // volume extra por chamada (sons de longe)
function tom(f0,f1,dur,tipo,vol,atraso,fim){ // oscilador com glissando e envelope
  var a=ctx();if(!a||cfg.mudo||cfg.vol<=0)return;
  var t0=a.currentTime+(atraso||0),o=a.createOscillator(),g=a.createGain();
  o.type=tipo||'square';o.frequency.setValueAtTime(f0,t0);if(f1&&f1!==f0)o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t0+dur);
  g.gain.setValueAtTime(0.0001,t0);g.gain.exponentialRampToValueAtTime(Math.max(.0002,(vol||.1)*escala),t0+.008);g.gain.exponentialRampToValueAtTime(.0001,t0+dur);
  o.connect(g);g.connect(mestre);o.start(t0);o.stop(t0+dur+.03);
}
function ruido(dur,fc,q,vol,tipo,atraso,fc2){ // ruído filtrado (passos, porta, golpes)
  var a=ctx();if(!a||!ruidoBuf||cfg.mudo||cfg.vol<=0)return;
  var t0=a.currentTime+(atraso||0),s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();
  s.buffer=ruidoBuf;s.loop=true;f.type=tipo||'bandpass';f.frequency.setValueAtTime(fc,t0);if(fc2)f.frequency.exponentialRampToValueAtTime(Math.max(40,fc2),t0+dur);f.Q.value=q||1;
  g.gain.setValueAtTime(0.0001,t0);g.gain.exponentialRampToValueAtTime(Math.max(.0002,(vol||.1)*escala),t0+.006);g.gain.exponentialRampToValueAtTime(.0001,t0+dur);
  s.connect(f);f.connect(g);g.connect(mestre);s.start(t0,Math.random()*.5);s.stop(t0+dur+.03);
}
var rd=function(a,b){return a+Math.random()*(b-a)};

// ---------- os sons ----------
var SONS={
  // passos: baixinhos de propósito (cerca de metade do volume dos outros efeitos)
  passoDuro:function(){tom(rd(125,150),82,.075,'triangle',.05);ruido(.05,rd(900,1200),1,.018,'bandpass')},          // calçada e asfalto: batida surda, sem chiado
  passoTerra:function(){tom(rd(95,115),65,.09,'sine',.045);ruido(.09,rd(420,600),.8,.04,'lowpass')},      // roça e terra: abafado
  passoGrama:function(){tom(rd(95,120),70,.07,'sine',.03);ruido(.1,rd(900,1400),.6,.024,'bandpass')},                // grama baixa
  passoMato:function(){tom(rd(90,110),65,.07,'sine',.025);ruido(.15,rd(700,1100),.5,.035,'bandpass',0,rd(1500,2000))}, // mato alto e plantação
  passoFolha:function(){tom(rd(90,110),65,.07,'sine',.03);ruido(.05,rd(1800,2400),1,.025,'bandpass');ruido(.06,rd(900,1300),1,.025,'bandpass',.035)}, // folhas secas da mata
  passoAgua:function(){ruido(.16,rd(500,800),.8,.05,'lowpass',0,rd(1300,1800));tom(rd(280,380),150,.11,'sine',.025)},           // raso da água
  passoCascalho:function(){tom(rd(100,120),70,.05,'sine',.025);ruido(.04,rd(1400,1900),1.2,.035,'bandpass');ruido(.045,rd(1100,1600),1.2,.03,'bandpass',.05)},     // terra batida
  passoMadeira:function(){tom(rd(150,190),95,.08,'triangle',.055);ruido(.05,rd(700,950),1,.022,'bandpass')},      // dentro das casas
  passoPedra:function(){ruido(.07,rd(900,1300),2,.04,'bandpass');tom(rd(80,100),55,.1,'sine',.045)},              // torres e subsolo
  clique:function(){tom(760,560,.04,'triangle',.05);tom(1200,900,.025,'sine',.025)},
  hover:function(){tom(1250,1250,.022,'sine',.022)},                                    // passar o mouse por cima de uma opção
  abre:function(){tom(380,560,.09,'triangle',.05);ruido(.07,1800,1,.012,'bandpass')},   // abrir mochila, painel ou menu
  fecha:function(){tom(520,330,.09,'triangle',.045);ruido(.06,1200,1,.01,'bandpass')},
  item:function(){tom(660,990,.08,'triangle',.11);tom(990,1320,.1,'triangle',.1,.07)},
  moeda:function(){tom(988,988,.07,'square',.07);tom(1319,1319,.22,'square',.07,.07)},
  pagar:function(){tom(520,380,.12,'triangle',.1);ruido(.05,3500,1,.04,'highpass',.02)},
  porta:function(){ruido(.16,380,1.2,.18,'lowpass');tom(120,70,.14,'sine',.16);tom(1100,900,.03,'square',.04,.12)},
  beber:function(){for(var i=0;i<3;i++)tom(rd(230,290),rd(120,150),.11,'sine',.15,i*.16)},
  comer:function(){for(var i=0;i<3;i++)ruido(.045,rd(2200,3000),1.4,.14,'bandpass',i*.12)},
  bau:function(){tom(140,320,.34,'sawtooth',.06);ruido(.3,500,2,.05,'bandpass');tom(1568,1568,.3,'sine',.09,.34);tom(2093,2093,.35,'sine',.08,.43)},
  golpe:function(){ruido(.1,1200,.8,.2,'bandpass');tom(220,80,.12,'triangle',.18)},     // acertou um inimigo
  ataque:function(){ruido(.12,500,1,.07,'bandpass',0,2200)},                            // balança a arma
  dano:function(){tom(260,90,.22,'sawtooth',.13);ruido(.15,700,1,.13,'lowpass')},       // o jogador se feriu
  matou:function(){tom(300,60,.35,'sawtooth',.14);ruido(.3,500,1,.12,'lowpass')},
  encaixe:function(){for(var i=0;i<10;i++)tom(520+i*40,520+i*40,.05,'square',.05,i*.2); // um estalo por conta do terço
    tom(1046,1046,.5,'sine',.1,2.7);tom(1568,1568,.6,'sine',.09,2.8);tom(2093,2093,.8,'sine',.07,2.9)},
  ignicao:function(){for(var i=0;i<3;i++){tom(52+i*3,64+i*3,.12,'triangle',.035,i*.16);ruido(.08,250,1,.02,'lowpass',i*.16)}tom(55,80,.4,'triangle',.04,.5)}, // dá a partida no carro
  // minigames (só efeitos; cada um terá a própria música)
  mgInicio:function(){tom(392,392,.1,'sine',.06);tom(523,523,.1,'sine',.06,.1);tom(659,659,.2,'triangle',.06,.2)},
  mgOk:function(){tom(880,1320,.08,'sine',.055)},
  mgErro:function(){tom(210,140,.16,'triangle',.08);ruido(.08,500,1,.04,'lowpass')},
  mgBatida:function(){ruido(.05,900,1,.07,'lowpass');tom(190,95,.07,'sine',.08)},
  mgVitoria:function(){[523,659,784,1046].forEach(function(f,i){tom(f,f,.16,'triangle',.07,i*.11)});tom(1046,1046,.5,'sine',.06,.46);tom(1568,1568,.5,'sine',.04,.5)},
  mgDerrota:function(){[392,349,294,196].forEach(function(f,i){tom(f,f*.97,.22,'triangle',.07,i*.17)})},
  mgSai:function(){tom(440,330,.12,'triangle',.04)},
  // sons do mundo
  sino:function(){[[196,.16],[392,.09],[541,.07],[1058,.035],[1480,.02]].forEach(function(p){tom(p[0],p[0]*.998,2.6,'sine',p[1])});ruido(.05,2500,1,.03,'bandpass')}, // badalada do sino da igreja
  sininho:function(){tom(2093,2093,.45,'sine',.05);tom(2637,2637,.5,'sine',.04,.1);tom(3136,3136,.3,'sine',.015,.2)}, // sino da porta da loja
  estalo:function(){ruido(rd(.015,.04),rd(1600,4200),2,rd(.03,.07),'bandpass')},                                   // fogueira estalando
  abalo:function(){tom(60,28,.9,'sine',.2);ruido(.7,260,1,.18,'lowpass',.0)},
  giro:function(){ruido(1.2,900,2,.1,'bandpass',.02);tom(220,420,1.2,'sawtooth',.03)},
  osso:function(){ruido(.05,2400,2,.08,'bandpass');tom(520,300,.07,'square',.04)},
  aviso:function(){tom(880,880,.12,'square',.05);tom(660,660,.12,'square',.05,.14)},
  ranger:function(){tom(rd(150,190),rd(105,135),.3,'sawtooth',.045);ruido(.14,rd(700,1000),3,.03,'bandpass',.03)}, // tábua do chão rangendo
  chave:function(){for(var i=0;i<4;i++)tom(rd(2400,3600),rd(2000,3000),.06,'triangle',.05,i*.045)}, // molho de chaves tilintando
  estaloG:function(){ruido(.05,rd(700,1200),1.5,.09,'bandpass');ruido(.03,3000,2,.05,'highpass',.01)},
  galinha:function(){var b=rd(480,560),n=2+Math.floor(Math.random()*3);for(var i=0;i<n;i++)tom(b+i*18,b*1.3+i*18,.07,'triangle',.05,i*.11);tom(b*1.25,b*.8,.2,'triangle',.05,n*.11)},
  galo:function(){tom(520,760,.22,'sawtooth',.03);tom(760,980,.18,'sawtooth',.03,.24);tom(980,760,.25,'sawtooth',.03,.46);tom(760,430,.6,'sawtooth',.03,.72);tom(1040,640,.5,'sine',.02,.72)},
  // corpo: batimento (vida baixa)
  coracao:function(){tom(64,42,.15,'sine',.2);tom(128,90,.05,'sine',.04);tom(56,40,.13,'sine',.15,.17)},
  // bichos da mata
  passoCao:function(){ruido(.035,rd(1500,2200),1,.05,'bandpass');tom(rd(110,150),80,.04,'sine',.02)},
  passoAlfa:function(){tom(rd(58,72),36,.16,'sine',.13);ruido(.07,300,1,.08,'lowpass')},
  rosnado:function(){for(var i=0;i<9;i++)tom(rd(78,98),rd(60,78),.055,'sawtooth',.04,i*.05);ruido(.45,380,1,.035,'lowpass')},
  alfaGarra:function(){ruido(.2,1700,1,.11,'bandpass',0,380);tom(220,110,.15,'triangle',.05)},
  alfaRaspa:function(){for(var i=0;i<4;i++)ruido(.09,rd(900,1500),1.4,.06,'bandpass',i*.1)},
  alfaCarga:function(){tom(78,52,.55,'sawtooth',.05);ruido(.55,320,1,.08,'lowpass',0,160)},
  alfaPisada:function(){tom(74,30,.4,'sine',.22);ruido(.28,220,1,.17,'lowpass');tom(46,30,.3,'sine',.14,.05)},
  uivo:function(){[0,.04].forEach(function(d,k){var v=k?.05:.09;tom(300,620,.55,'sine',v,d);tom(620,590,.9,'sine',v,.55+d);tom(590,250,.9,'sine',v*.9,1.45+d)});ruido(.5,900,2,.012,'bandpass',.3)},
  tremor:function(){tom(60,40,.5,'sine',.15)}
};
var ult={};
function tocarV(n,esc){escala=Math.max(0,Math.min(1,esc));try{tocar(n)}finally{escala=1}}
function tocar(n,vol){ // vol não é usado; os sons já vêm balanceados
  if(!SONS[n]||cfg.mudo||cfg.vol<=0)return;
  var agora=Date.now();if(ult[n]&&agora-ult[n]<45)return;ult[n]=agora; // evita rajada do mesmo som
  if(!ctx())return;
  try{SONS[n]()}catch(e){}
}

// ---------- caixa de diálogo: um único som curto cada vez que uma nova caixa abre (mais agudo ou grave conforme quem fala) ----------
function hashN(s){var h=0;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return Math.abs(h)}
function fala(linha){
  if(!linha||cfg.mudo||cfg.vol<=0||!gest)return;
  var quem=String(linha[0]||''),base=!quem?300:quem==='Você'?340:260+(hashN(quem)%180);
  tom(base,base*1.5,.07,'triangle',.07);
}

// ---------- motor do carro e do ônibus (um zumbido contínuo) ----------
var mot=null,vmax=1;
function motorOn(vel,onibus,forte){
  var a=ctx();if(!a||cfg.mudo)return motorOff();
  if(!mot){
    var o1=a.createOscillator(),o2=a.createOscillator(),f=a.createBiquadFilter(),g=a.createGain();
    o1.type='triangle';o2.type='sine';f.type='lowpass';f.frequency.value=150;g.gain.value=0;
    var lf=a.createOscillator(),lg=a.createGain();lf.frequency.value=.35;lg.gain.value=1.6;lf.connect(lg);lg.connect(o1.frequency);lf.start(); // leve variação lenta
    o1.connect(f);o2.connect(f);f.connect(g);g.connect(mestre);o1.start();o2.start();
    var ns=a.createBufferSource(),nf=a.createBiquadFilter(),ng=a.createGain(); // rodagem: chiado grave do pneu e do vento
    if(ruidoBuf){ns.buffer=ruidoBuf;ns.loop=true;nf.type='lowpass';nf.frequency.value=320;ng.gain.value=0;ns.connect(nf);nf.connect(ng);ng.connect(mestre);ns.start()}
    mot={o1:o1,o2:o2,f:f,g:g,lf:lf,ns:ns,ng:ng};
  }
  var t=a.currentTime,fr=(onibus?30:44)+vel*(onibus?30:55);
  mot.o1.frequency.setTargetAtTime(fr,t,.6);mot.o2.frequency.setTargetAtTime(fr*1.5,t,.6);
  mot.f.frequency.setTargetAtTime(130+vel*130,t,.6);
  mot.g.gain.setTargetAtTime(forte?.035+.04*vel:.012+.02*vel,t,.5);
  if(mot.ng)mot.ng.gain.setTargetAtTime(forte?.012+.02*vel:0,t,.6);
}
function motorOff(){
  if(!mot||!AC)return;
  var m=mot;mot=null;try{m.g.gain.setTargetAtTime(0,AC.currentTime,.08);setTimeout(function(){try{m.o1.stop();m.o2.stop();m.lf.stop();if(m.ng){m.ng.gain.setTargetAtTime(0,AC.currentTime,.08);m.ns.stop()}}catch(e){}},500)}catch(e){}
}

// ---------- trânsito: cada carro das ruas faz barulho conforme a distância (volume), o lado (estéreo) e a aproximação (efeito de sirene) ----------
var vozes=[],RAIO=190;
function criaVoz(c){
  var a=ctx();if(!a||!ruidoBuf)return null;
  var o1=a.createOscillator(),o2=a.createOscillator(),f=a.createBiquadFilter(),g=a.createGain(),
      sr=a.createBufferSource(),fr=a.createBiquadFilter(),gr=a.createGain(),pan=a.createStereoPanner?a.createStereoPanner():null,saida=a.createGain();
  o1.type='triangle';o2.type='sine';f.type='lowpass';f.frequency.value=140;g.gain.value=0;
  sr.buffer=ruidoBuf;sr.loop=true;fr.type='lowpass';fr.frequency.value=500;fr.Q.value=.5;gr.gain.value=0;
  o1.connect(f);o2.connect(f);f.connect(g);g.connect(saida);sr.connect(fr);fr.connect(gr);gr.connect(saida);
  if(pan){saida.connect(pan);pan.connect(mestre)}else saida.connect(mestre);
  saida.gain.value=0;o1.start();o2.start();sr.start(0,Math.random()*.5);
  return {fase:Math.random()*6.28,o:c,o1:o1,o2:o2,f:f,g:g,gr:gr,pan:pan,saida:saida,sr:sr,d0:null,vr:0};
}
function apagaVoz(v){
  try{v.saida.gain.setTargetAtTime(0,AC.currentTime,.08);setTimeout(function(){try{v.o1.stop();v.o2.stop();v.sr.stop()}catch(e){}},400)}catch(e){}
}
function transito(dt){
  var a=AC,vivos=[];
  if(a&&!cfg.mudo&&!window.pausa&&!(typeof mg==='object'&&mg&&mg.on)&&typeof CARS!=='undefined'&&typeof carPos==='function'&&(sc==='city'||sc==='resid'||sc==='rural'||sc==='favela')){
    for(var i=0;i<CARS.length;i++){
      var c=CARS[i];if(c.dead)continue;
      var p=carPos(c),dx=p[0]-P.x,dy=p[1]-P.y,d=Math.hypot(dx,dy);
      if(d<RAIO)vivos.push({c:c,d:d,dx:dx,dy:dy});
    }
    vivos.sort(function(x,y){return x.d-y.d});vivos=vivos.slice(0,5);
  }
  // some quem saiu de perto
  for(var j=vozes.length-1;j>=0;j--){
    if(!vivos.some(function(v){return v.c===vozes[j].o})){apagaVoz(vozes[j]);vozes.splice(j,1)}
  }
  var t=a?a.currentTime:0;
  vivos.forEach(function(v){
    var vz=vozes.find(function(x){return x.o===v.c});
    if(!vz){vz=criaVoz(v.c);if(!vz)return;vozes.push(vz)}
    var raw=vz.d0===null?0:(vz.d0-v.d)/Math.max(.008,dt); // positivo = se aproximando (px/s)
    vz.vr+=(Math.max(-90,Math.min(90,raw))-vz.vr)*Math.min(1,dt*6);vz.d0=v.d;
    var vel=Math.max(0,v.c.v||0),perto=Math.pow(1-v.d/RAIO,2),dop=260/(260-vz.vr); // 260 px/s: "velocidade do som" do jogo
    vz.fase+=dt*(.4+.3*Math.sin(vz.fase*.13));var fb=(34+vel*1.1)*dop*(1+.03*Math.sin(vz.fase)); // variação lenta
    vz.o1.frequency.setTargetAtTime(fb,t,.5);vz.o2.frequency.setTargetAtTime(fb*1.5,t,.5);
    vz.f.frequency.setTargetAtTime(110+vel*4,t,.6);
    vz.g.gain.setTargetAtTime((.5+.5*Math.min(1,vel/40))*(.85+.15*Math.sin(vz.fase*.7)),t,.5);                  // parado, só o ronco baixo
    vz.gr.gain.setTargetAtTime(Math.min(1,vel/50)*.25,t,.5);                    // o pneu no asfalto
    vz.saida.gain.setTargetAtTime(.07*perto,t,.4);
    if(vz.pan)vz.pan.pan.setTargetAtTime(Math.max(-.9,Math.min(.9,v.dx/110)),t,.08);
  });
}

// ---------- ambientes (loop suave: o fim de cada volta se dissolve no começo da próxima, com dois players alternados) ----------
var amb={};
var XF=4; // segundos de dissolução entre o fim e o começo do loop (no máximo 30% do arquivo)
function ambDe(sc_){for(var k in AMB)if(AMB[k].cenas.indexOf(sc_)>=0)return k;return null}
function ambArq(k){
  var c=AMB[k],noite=false;try{noite=typeof daylight==='function'&&daylight()<.4}catch(e){}
  return noite&&c.noite?c.noite:c.dia;
}
function novoEl(arq){var el=new Audio();el.loop=true;el.preload='auto';el.volume=0;el.src=arq;return el}
function ambEl(arq){
  if(amb[arq])return amb[arq];
  var o={a:novoEl(arq),b:novoEl(arq),ativo:null,vol:0,alvo:0,morto:false,trocas:0};
  o.a.addEventListener('error',function(){o.morto=true;o.vol=0});
  o.ativo=o.a;amb[arq]=o;return o;
}
function toca(el){try{var p=el.play();if(p&&p.catch)p.catch(function(){})}catch(e){}}
function ganho(e,xf){ // nível de um player conforme a posição: abre no começo (se veio de uma dissolução) e fecha no fim
  var d=e.duration,pos=e.currentTime;if(!(xf>0)||!isFinite(d))return 1;
  var fo=Math.max(0,Math.min(1,(d-pos)/xf)),fi=e._xin?Math.max(0,Math.min(1,pos/xf)):1;
  if(e._xin&&pos>=xf)e._xin=false;
  return Math.sqrt(fo)*Math.sqrt(fi);
}
function ambPassa(dt){
  var pausado=false;
  try{var mn=document.getElementById('mn');pausado=!!window.alcIntroOn||!!(typeof mg==='object'&&mg&&mg.on)||!!(mn&&mn.classList.contains('on'))}catch(e){}
  if(pausado||window.pausa){while(vozes.length)apagaVoz(vozes.pop());motorOff()} // menu, pausa ou cutscene: carros e motor não podem ficar ligados
  var k=pausado?null:ambDe(sc),arq=k?ambArq(k):null,alvos={};
  if(arq)alvos[arq]=AMB[k].vol;
  if(arq&&!amb[arq]&&gest)ambEl(arq);
  for(var n in amb){
    var o=amb[n];if(o.morto)continue;
    o.alvo=(alvos[n]||0)*(cfg.mudo?0:cfg.vol);
    var passo=dt/FADE*Math.max(.3,o.alvo);
    o.vol+=Math.max(-passo,Math.min(passo,o.alvo-o.vol));
    try{
      var A=o.ativo,B=A===o.a?o.b:o.a;
      if(o.vol>.001&&gest){
        var d=A.duration,xf=isFinite(d)&&d>0?Math.min(XF,d*.3):0;
        A.loop=B.loop=xf<=0; // sem duração conhecida, usa o loop comum do navegador
        if(A.paused&&B.paused)toca(A);
        else if(xf>0&&A.currentTime>=d-xf&&B.paused){B.currentTime=0;B._xin=true;toca(B);o.ativo=B;o.trocas++;A=o.ativo;B=A===o.a?o.b:o.a} // dissolve para o começo
        else if(xf>0&&A.paused&&!B.paused){o.ativo=B;A=B;B=A===o.a?o.b:o.a}
        A.volume=Math.max(0,Math.min(1,o.vol*ganho(A,xf)));
        B.volume=B.paused?0:Math.max(0,Math.min(1,o.vol*ganho(B,xf)));
      }else if(o.alvo<=0){
        if(!o.a.paused)o.a.pause();if(!o.b.paused)o.b.pause();
        o.a.volume=o.b.volume=0;
      }
    }catch(e){}
  }
}

// ---------- detecção automática dos eventos (roda a cada quadro do jogo) ----------
var S={x:null,y:null,sc:null,dist:0,money:null,pack:null,L:null,F:null,V:null,t0:Date.now(),cena:0,inim:new WeakMap()};
function superf(){
  var s_=typeof sc==='string'?sc:'';
  if(s_==='rural'&&window.RURT){ // o piso exato debaixo dos pés
    var tp=window.RURT[Math.floor(P.y)*1260+Math.floor(P.x)];
    if(tp===1||tp===2)return 'passoDuro';if(tp===5)return 'passoAgua';if(tp===0)return 'passoGrama';if(tp===9||tp===7)return 'passoMato';if(tp===6)return 'passoFolha';if(tp===8)return 'passoCascalho';
  }
  if(s_==='cacada')return 'passoFolha';
  if(s_==='city'||s_==='resid'||s_==='favela')return 'passoDuro';
  if(s_==='rural'||s_==='cacada')return 'passoTerra';
  if(s_==='cacada2'||/^sub\d/.test(s_)||/^t2/.test(s_))return 'passoPedra';
  return 'passoMadeira';
}
function totalPack(){var n=0;try{for(var k in pack)n+=pack[k]||0}catch(e){}return n}
var ambT=0;
// o jogo congela o laço (cheats, caderno, porta do prédio...) mas o som ambiente continua: este relógio assume quando o jogo não chama
setInterval(function(){var n=performance.now();if(n-ambT>150){var dt=Math.min(.25,(n-ambT)/1000);ambT=n;try{ambPassa(dt);boateTick(dt);trTick()}catch(e){}}},100);
function detecta(dt){
  if(typeof P!=='object'||!P)return;
  var agora=Date.now(),livre=agora-S.cena>500; // logo depois de trocar de cena/carregar, não toca nada
  // cena nova: porta
  if(S.sc!==sc){
    if(S.sc!==null&&agora-S.t0>1500){
      var fora=['city','resid','rural','favela','cacada'],a=fora.indexOf(S.sc)>=0,b=fora.indexOf(sc)>=0;
      if(!(a&&b)){tocar('porta');if(['shop','pharm','padaria','brecho','temtudo','postoR','penhor','junk','ourives','bicho','agro','saudeR','mercR','esqC','hambC','botC'].indexOf(sc)>=0)tocarV('sininho',1)}
    }
    S.sc=sc;S.cena=agora;S.x=null;S.money=money;S.pack=totalPack();S.L=P.L;S.F=P.F;S.V=P.V;livre=false;
  }
  // passos
  var anda=!ui&&!dlg&&!mg.on&&!cut.on&&!dirigindo&&!est&&!viagem&&!P.dead&&!window.pausa;
  if(S.x!==null&&anda){
    var dx=P.x-S.x,dy=P.y-S.y,d=Math.hypot(dx,dy);
    if(d>.2&&d<20){S.dist+=d;if(S.dist>=11){S.dist=0;tocar(superf())}}
  }
  S.x=P.x;S.y=P.y;
  // dinheiro, itens, bebida e comida
  if(livre){
    if(S.money!==null&&money!==S.money){tocar(money>S.money?'moeda':'pagar')}
    var np=totalPack();if(S.pack!==null&&np>S.pack)tocar('item');
    if(S.L!==null&&P.L-S.L>2.5)tocar('beber');else if(S.F!==null&&P.F-S.F>2.5)tocar('comer');
    if(S.V!==null&&S.V-P.V>1.5)tocar('dano');
  }
  S.money=money;S.pack=totalPack();S.L=P.L;S.F=P.F;S.V=P.V;
  // inimigos feridos ou mortos
  try{
    if(typeof INIM!=='undefined'&&INIM.length){
      for(var i=0;i<INIM.length;i++){var e=INIM[i],h0=S.inim.get(e);
        if(h0!==undefined&&e.hp<h0){tocar(e.hp<=0?'matou':'golpe')}
        S.inim.set(e,e.hp)}
    }
  }catch(e2){}
  // bichos: passos por perto, rosnados, ataques do alfa
  try{bichos(dt)}catch(e3){}
  // motor
  var vel=0,mo=false,onibus=false,forte=false;
  if(dirigindo&&!window.pausa){mo=true;vmax=Math.max(vmax,carro.v||0,.5);vel=Math.min(1,(carro.v||0)/vmax)}
  else if(window.tratorMontado&&tratorMontado()&&!window.pausa){mo=true;forte=false;vel=window.tratorVel&&tratorVel()?.34:.14; // trator: o mesmo motor do carro, em primeira marcha
    if(!S.trat&&gest)tocar('ignicao')}
  else if(window.lavMotor&&lavMotor()>=0&&!window.pausa){mo=true;forte=false;vel=lavMotor()}
  else if(est&&!window.pausa){mo=true;vel=.6;onibus=est.veh==='bus';forte=true}
  else if(typeof viagem!=='undefined'&&viagem&&!window.pausa){mo=true;vel=.55;onibus=true;forte=true} // ônibus entre as regiões
  if(introMot){}else if(mo)motorOn(vel,onibus,forte);else motorOff();

  S.trat=!!(window.tratorMontado&&tratorMontado()&&!window.pausa);
  if(dirigindo&&!S.dir&&livre&&gest)tocar('ignicao');S.dir=dirigindo;
  transito(dt);
  ambT=performance.now();ambPassa(dt);
  mgWatch();musTick();trTick();boateTick(dt);mundo(dt);
}

// ---------- ligações com o jogo ----------
var upS=update;
update=function(dt){var r=upS.apply(this,arguments);try{detecta(dt)}catch(e){window.__somErro=e}return r};
// texto dos diálogos
var showL0=showL;
showL=function(){var r=showL0.apply(this,arguments);try{if(dlg&&dlg.l)fala(dlg.l[dlg.i])}catch(e){}return r};
// cliques nos botões
document.addEventListener('click',function(ev){var t=ev.target;if(t&&t.closest&&t.closest('button'))tocar('clique')},true);

// passar o mouse por cima de botões e opções (no celular não existe, então nada toca)
// ---------- minigames: começo, acertos, erros, fim (vitória, derrota ou saída) lidos dos números que cada minigame já mantém ----------
var MW={on:false,snap:{},fim:false,m0:0,v0:0};
var MG_OK=['srv','bom','pegos','done','perf','mov'],MG_ERRO=['lost','err','danos'],MG_FIM_BOM=['ok','p','tempo','fim'];
function mgWatch(){
  var m=(typeof mg==='object'&&mg)?mg:{on:false};
  if(m.on&&m.tipo==='fech')return; // a fechadura tem o som de encaixe
  if(m.on&&!MW.on){MW.on=true;MW.snap={};MW.fim=false;MW.m0=money;MW.v0=P.V;tocar('mgInicio');return}
  if(m.on){
    var c=m.c&&typeof m.c==='object'?m.c:null,sn=MW.snap,ok=false,er=false;
    if(c){
      MG_OK.forEach(function(k){if(typeof c[k]==='number'){if(sn[k]!==undefined&&c[k]>sn[k])ok=true;sn[k]=c[k]}});
      MG_ERRO.forEach(function(k){if(typeof c[k]==='number'){if(sn[k]!==undefined&&c[k]>sn[k])er=true;sn[k]=c[k]}});
      if(typeof c.tacadas==='number'){if(sn.tacadas!==undefined&&c.tacadas>sn.tacadas)tocar('mgBatida');sn.tacadas=c.tacadas}
    }
    if(Array.isArray(m.sc)){if(sn.sc!==undefined&&m.sc.length>sn.sc)ok=true;sn.sc=m.sc.length}
    if(er)tocar('mgErro');else if(ok)tocar('mgOk');
    if(c&&c.fim&&!MW.fim){MW.fim=true;var bom=typeof c.fim==='number'||MG_FIM_BOM.indexOf(c.fim)>=0;tocar(bom?'mgVitoria':'mgDerrota')}
  }else if(MW.on){
    MW.on=false;
    if(!MW.fim)tocar(money>MW.m0?'mgVitoria':P.V<MW.v0-1?'mgDerrota':'mgSai');
  }
}
// música do show: a faixa toca sincronizada com o relógio do minigame (a primeira nota cai em 3,2 s; cada faixa tem 75 s)
var MUS=['som/musica-90.mp3','som/musica-104.mp3','som/musica-119.mp3'],musEl=null,musArq=null;
function musParar(){if(musEl){try{musEl.pause()}catch(e){}musEl=null;musArq=null}}
function musTick(){
  var m=(typeof mg==='object'&&mg)?mg:null;
  if(!m||!m.on||m.tipo!=='musica'||m.venue||m.st!=='task'||!m.c||typeof m.c.t!=='number'||cfg.mudo||!gest){musParar();return}
  var q=(typeof NT==='object'&&NT&&NT.musSeq)||0,arq=MUS[q>=6?2:q>=3?1:0],c=m.c;
  if(musArq!==arq){musParar();var el=new Audio();el.preload='auto';el.src=arq;el.addEventListener('error',function(){el._morto=true});musEl=el;musArq=arq}
  var el_=musEl;if(!el_||el_._morto)return;
  var mn=document.getElementById('mn'),parado=!!window.pausa||!!(mn&&mn.classList.contains('on'));
  var dur=(typeof MU==='object'&&MU.dur)||75;
  if(parado||c.t>=dur||(c.fim&&c.fim!=='ok')){ // pausa do jogo, fim do tempo ou show perdido
    if(!el_.paused)el_.pause();if(c.fim&&c.fim!=='ok'&&c.fim!==undefined&&c.fim)musParar();return}
  var f=Math.min(1,Math.max(0,(dur-c.t)/2.5)); // última parte some devagar
  el_.volume=Math.max(0,Math.min(1,cfg.vol*.9*f));
  if(el_.paused){try{if(Math.abs(el_.currentTime-c.t)>.05)el_.currentTime=c.t}catch(e){}toca(el_)}
  else if(Math.abs(el_.currentTime-c.t)>.25){try{el_.currentTime=c.t}catch(e){}}
}
// ---------- trilha dos minigames de trabalho (som/pixelado.mp3): bem baixinha, em loop, entra e sai suave ----------
// Só nos minigames que não têm música própria: ficam de fora o show ao vivo, o garçom da pista da Eclipse, a dança e os quebra-cabeças das dungeons.
var TR={arq:'som/pixelado.mp3',el:null,v:0,vol:.14,morto:false};
function trOk(m){return !!(m&&m.on&&(m.tur||m.lv||m.cap||m.ord||m.tipo==='garcom'||m.tipo==='pesca'||m.tipo==='empilha'||(m.tipo==='sinuca'&&sc!=='bailao')||m.tipo==='domino'||m.tipo==='truco'))}
var trT=0;
function trTick(){
  var agora=performance.now(),dt=trT?Math.min(.25,(agora-trT)/1000):0;trT=agora; // tem relógio próprio: pode ser chamada do quadro e do intervalo sem contar o tempo duas vezes
  var m=(typeof mg==='object'&&mg)?mg:null,mn=document.getElementById('mn'),parado=!!window.pausa||!!(mn&&mn.classList.contains('on'));
  var alvo=trOk(m)&&!cfg.mudo&&gest&&!parado?1:0;
  if(alvo&&!TR.el&&!TR.morto){var el=new Audio();el.preload='auto';el.loop=true;el.src=TR.arq;el.volume=0;el.addEventListener('error',function(){TR.morto=true});TR.el=el}
  var e=TR.el;if(!e||TR.morto)return;
  TR.v+=Math.max(-dt/1,Math.min(dt/1.5,alvo-TR.v)); // entra em 1,5 s e sai em 1 s
  e.volume=Math.max(0,Math.min(1,cfg.vol*TR.vol*TR.v));
  if(alvo&&e.paused)toca(e);
  else if(!alvo&&TR.v<=0&&!e.paused){e.pause();if(!trOk(m)&&!parado){try{e.currentTime=0}catch(x){}}} // acabou o minigame: o próximo recomeça do início (pausar o jogo mantém o ponto)
}
// ---------- música da boate Eclipse: dá para ouvir de longe, na rua, e vai ficando mais alta ao se aproximar; dentro toca cheia ----------
// Começa na batida (0:17) sempre que estava parada; segue contínua da rua para dentro e durante o minigame; ao fim volta à batida.
var BO={arq:'som/eclipse.mp3',ini:17,el:null,vol:0,morto:false,parada:true,porta:[-240,547],alcance:110,fora:.5};
var BF={arq:'som/tamborzao.mp3',ini:0,el:null,vol:0,morto:false,parada:true,alcance:110,fora:.5}; // música própria do Bailão e da festa da quadra
function boateAlvo(){ // Eclipse: quanto da música deve estar audível agora (0 a 1)
  if(sc==='boate')return 1;
  if(sc==='city'&&typeof aberto==='function'&&aberto('boate')){
    var d=dist(P.x,P.y,BO.porta[0],BO.porta[1]);
    return BO.fora*Math.pow(Math.max(0,1-d/BO.alcance),1.5);
  }
  return 0;
}
function bailaoAlvo(){ // Bailão: dentro toca cheia; na rua da favela dá pra ouvir o grave de longe. Festa da quadra: cheia dentro da quadra, some com a distância
  if(sc==='bailao')return 1;
  if(sc==='favela'&&window.bailaoAberto&&window.FAVDBG){
    if(window.quadraAberta()){
      var c=FAVDBG.lotes().campo,qx=Math.max(c[0]-P.x,0,P.x-(c[0]+c[2])),qy=Math.max(c[1]-P.y,0,P.y-(c[1]+c[3])),dq=Math.hypot(qx,qy);
      return dq<=0?1:Math.pow(Math.max(0,1-dq/190),1.5);
    }
    if(window.bailaoAberto()){var pt=FAVDBG.portas().borr;return BF.fora*Math.pow(Math.max(0,1-dist(P.x,P.y,pt[0],pt[1])/BF.alcance),1.5)}
  }
  return 0;
}
function boateUm(B,nivel,dt,parado){
  if(!B.el&&nivel>.01&&gest&&!B.morto){
    var el=new Audio();el.preload='auto';el.src=B.arq;el.volume=0;el.addEventListener('error',function(){B.morto=true});
    el.addEventListener('ended',function(){try{el.currentTime=B.ini;toca(el)}catch(e){}}); // rede de segurança do loop
    B.el=el;B.parada=true;
  }
  var el_=B.el;if(!el_||B.morto)return;
  var alvo=!parado&&!cfg.mudo?cfg.vol*.8*nivel:0,passo=dt/1.8*Math.max(.25,alvo);
  B.vol+=Math.max(-passo,Math.min(passo,alvo-B.vol));
  try{
    if(!parado&&gest&&nivel>.01){
      if(B.parada){B.parada=false;try{el_.currentTime=B.ini}catch(e){}}
      if(el_.paused)toca(el_);
      var d=el_.duration;if(isFinite(d)&&d>0&&el_.currentTime>=d-.2){el_.currentTime=B.ini} // loop: volta à batida
    }else if(!parado&&nivel<=.01&&B.vol<=.001&&!el_.paused){el_.pause();B.parada=true} // longe: para; na volta recomeça
    else if(parado&&!el_.paused)el_.pause(); // pausa do jogo: segura onde está
    el_.volume=Math.max(0,Math.min(1,B.vol));
  }catch(e){}
}
function boateTick(dt){
  var mn=document.getElementById('mn'),parado=!!window.pausa||!!window.alcIntroOn||!!(mn&&mn.classList.contains('on'));
  boateUm(BO,boateAlvo(),dt,parado);
  var m=(typeof mg==='object'&&mg)?mg:null,dj=m&&m.on&&m.tipo==='musica'&&m.venue;
  if(dj&&m.st==='task'&&m.c&&!m.c.fim&&BF.el&&!BF.morto&&!parado){ // minigame de DJ: a música da balada vira a trilha e segue o relógio do set (as notas caem na batida)
    var c=m.c;
    if(!c._sync){c._sync=1;try{BF.el.currentTime=0}catch(e){}BF.parada=false}
    else if(!BF.el.paused&&Math.abs(BF.el.currentTime-c.t)>.25){try{BF.el.currentTime=c.t}catch(e){}}
    boateUm(BF,1,dt,parado);  // não corta no fim: depois do set ela continua de onde parou
  }else boateUm(BF,bailaoAlvo(),dt,parado);
}
// ---------- sons do mundo: sino da igreja nas horas, fogueira, galinheiro e galo ----------
var MD={h:null,prox:{gal:3,galo:30},est:0,sinoT:[]};
function dist(ax,ay,bx,by){return Math.hypot(ax-bx,ay-by)}
function mundo(dt){
  if(window.pausa||(typeof mg==='object'&&mg&&mg.on)||window.alcIntroOn)return;
  var hh=typeof hora==='function'?hora():null;
  if(hh!==null){
    var h=Math.floor(hh);
    if(MD.h!==null&&h!==MD.h&&((h-MD.h+24)%24)===1&&h>=6&&h<=22){ // virou uma hora cheia
      var esc=0;
      if(sc==='city')esc=Math.pow(Math.max(0,1-dist(P.x,P.y,262,545)/480),1.4);
      else if(sc==='igreja')esc=.4;
      esc=esc*.9;
      if(esc>.03){var n=Math.min(6,h%12||12);for(var i=0;i<n;i++)(function(i){var id=setTimeout(function(){if(!window.pausa)tocarV('sino',esc)},i*1800);MD.sinoT.push(id)})(i)}
    }
    MD.h=h;
  }
  // fogueira: estalos baixinhos enquanto ela aparece na tela
  var fg=window.__fog;
  if(sc==='cacada'&&fg&&performance.now()-fg.t<250){
    var e=Math.pow(Math.max(0,1-dist(P.x,P.y,fg.x,fg.y)/130),1.3);
    MD.est-=dt;
    if(MD.est<=0&&e>.03){MD.est=rd(.05,.35);tocarV(Math.random()<.12?'estaloG':'estalo',e)}
  }
  // zona rural: galinheiro (de dia, perto) e galo (de manhã cedo)
  if(sc==='rural'){
    MD.prox.gal-=dt;MD.prox.galo-=dt;
    var dg=dist(P.x,P.y,330,325);
    if(MD.prox.gal<=0){MD.prox.gal=rd(5,13);var eg=Math.pow(Math.max(0,1-dg/260),1.3);if(eg>.05&&hh!==null&&hh>=5.5&&hh<20)tocarV('galinha',eg)}
    if(MD.prox.galo<=0){MD.prox.galo=rd(40,90);if(hh!==null&&hh>=4.8&&hh<8.5)tocarV('galo',.5)}
  }
}
var BI=new WeakMap();
function bichos(dt){
  if(typeof INIM==='undefined'||!INIM.length||window.pausa)return;
  for(var i=0;i<INIM.length;i++){
    var e=INIM[i];if(e.sc!==sc||e.hp<=0)continue;
    var o=BI.get(e);if(!o){o={x:e.x,y:e.y,st:e.st||'',gl:e.gl||0,pl:e.pl||0,al:e.alerta||0,bate:e.bate||0,d:0};BI.set(e,o);continue}
    var d=dist(P.x,P.y,e.x,e.y),esc=Math.pow(Math.max(0,1-d/190),1.3);
    if(esc>.02){
      var alfa=e.k==='alfa',st=e.st||'';
      // passos: um a cada tanto andado
      o.d+=dist(e.x,e.y,o.x,o.y);
      if(o.d>(alfa?18:10)){o.d=0;if(!/prep|uivo/.test(st))tocarV(alfa?'passoAlfa':'passoCao',esc)}
      if(!o.al&&e.alerta&&e.k==='cao')tocarV('rosnado',Math.min(1,esc*1.4));
      if(alfa){
        if(st!==o.st){
          if(st==='gprep')tocarV('alfaGarra',Math.min(1,esc*1.3));
          else if(st==='cprep')tocarV('alfaRaspa',esc);
          else if(st==='carga')tocarV('alfaCarga',Math.min(1,esc*1.3));
          else if(st==='uivo')tocarV('uivo',Math.max(.5,esc));
        }
        if((e.pl||0)>o.pl)tocarV('alfaPisada',Math.min(1,esc*1.4));
        if(e.bate&&!o.bate)tocarV('golpe',esc);
      }
    }
    o.x=e.x;o.y=e.y;o.st=e.st||'';o.gl=e.gl||0;o.pl=e.pl||0;o.al=e.alerta||0;o.bate=e.bate||0;
  }
}
var ultHov=null;
document.addEventListener('mouseover',function(ev){
  var t=ev.target&&ev.target.closest?ev.target.closest('button,[data-a],[data-i],[data-k],.it,.slot'):null;
  if(!t||t===ultHov||t.disabled)return;
  ultHov=t;tocar('hover');
},true);
document.addEventListener('mouseout',function(ev){var t=ev.target&&ev.target.closest?ev.target.closest('button,[data-a],[data-i],[data-k],.it,.slot'):null;if(t&&t===ultHov&&!(ev.relatedTarget&&t.contains(ev.relatedTarget)))ultHov=null},true);
// abrir e fechar mochila, painel de cheats e menus
// ---------- estado do personagem: batimento com a vida baixa e zumbido abafado quando está muito bêbado (só detalhe, bem baixinho) ----------
var EP={prox:0,hum:null,humZero:0};
function humOn(){
  var a=ctx();if(!a||EP.hum)return;
  var o1=a.createOscillator(),o2=a.createOscillator(),f=a.createBiquadFilter(),g=a.createGain(),lf=a.createOscillator(),lg=a.createGain();
  o1.type='sine';o2.type='sine';o1.frequency.value=92;o2.frequency.value=97.5; // a diferença faz um batido lento
  f.type='lowpass';f.frequency.value=220;g.gain.value=0;lf.frequency.value=.23;lg.gain.value=.25;
  o1.connect(f);o2.connect(f);f.connect(g);g.connect(mestre);
  lf.connect(lg);lg.connect(g.gain);
  o1.start();o2.start();lf.start();EP.hum={o1:o1,o2:o2,lf:lf,g:g,lg:lg};
}
function humOff(){var h=EP.hum;if(!h||!AC)return;EP.hum=null;try{h.g.gain.setTargetAtTime(0,AC.currentTime,.4);setTimeout(function(){try{h.o1.stop();h.o2.stop();h.lf.stop()}catch(e){}},2500)}catch(e){}}
function estadoPers(){
  var ok=typeof P==='object'&&P&&!P.dead&&gest&&!cfg.mudo&&!window.pausa&&!window.alcIntroOn&&!(typeof mg==='object'&&mg&&mg.on);
  var mn=document.getElementById('mn');if(mn&&mn.classList.contains('on'))ok=false;
  var agora=performance.now();
  // zumbido: só acima de 90 de álcool, sobe até o máximo em 100
  var lv=ok?Math.max(0,Math.min(1,(P.L-90)/10)):0;
  if(lv>0.001){humOn();if(EP.hum){var a=AC.currentTime;EP.hum.g.gain.setTargetAtTime(.012+.014*lv,a,.8);EP.hum.lg.gain.value=(.012+.014*lv)*.45}}
  else if(EP.hum){EP.hum.g.gain.setTargetAtTime(0,AC.currentTime,.6);EP.humZero=EP.humZero||agora;if(agora-EP.humZero>4000){humOff();EP.humZero=0}}
  if(lv>0.001)EP.humZero=0;
  // batimento: vida abaixo de 35; quanto menor, mais rápido e um pouco mais presente
  if(ok&&P.V<35){
    var k=Math.max(0,Math.min(1,(35-P.V)/30)); // 0 (35) a 1 (5)
    if(agora>=EP.prox){tocarV('coracao',.45+.4*k);EP.prox=agora+60000/(64+54*k)}
  }else EP.prox=0;
}
var jan={},introMot=false;
function introSom(){ // a cena de chegada em casa congela o jogo: o motor do carro é decidido aqui
  var f=null;try{f=window.alcIntro&&window.alcIntro.fase&&window.alcIntro.fase()}catch(e){}
  var carro=window.alcIntroOn&&(f==='carro'||f==='saida');
  if(carro){introMot=true;if(!cfg.mudo&&gest)motorOn(f==='carro'?.6:.15,false,true);else motorOff()}
  else if(introMot){introMot=false;motorOff()}
}
setInterval(function(){
  introSom();try{estadoPers()}catch(e){}
  if(!gest)return;
  var mn=document.getElementById('mn'),ch=document.getElementById('ch');
  var est_={bag:typeof bagOpen!=='undefined'&&!!bagOpen,ch:!!(ch&&!ch.hidden),mn:!!(mn&&mn.classList.contains('on'))};
  for(var k in est_){if(jan[k]!==undefined&&jan[k]!==est_[k])tocar(est_[k]?'abre':'fecha');jan[k]=est_[k]}
},80);
window.alcSom={bailao:function(){return {tocando:!!(BF.el&&!BF.el.paused),t:BF.el?BF.el.currentTime:null,vol:BF.vol,alvo:bailaoAlvo(),morto:BF.morto}},trilha:function(){return {quer:trOk(typeof mg==='object'?mg:null),v:TR.v,vol:TR.el?TR.el.volume:0,tocando:!!(TR.el&&!TR.el.paused)}},vozes:function(){return vozes.length},motor:function(){return !!mot},boate:function(){return {tocando:!!(BO.el&&!BO.el.paused),t:BO.el?BO.el.currentTime:null,dur:BO.el?BO.el.duration:null,vol:BO.vol,alvo:boateAlvo(),morto:BO.morto}},_estado:estadoPers,humDebug:function(){return !!EP.hum},_bichos:bichos,superf:superf,_mg:mgWatch,_mus:musTick,musDebug:function(){return musEl?{arq:musArq,t:musEl.currentTime,pausada:musEl.paused,vol:musEl.volume,dur:musEl.duration}:null},
  tocar:tocar,sons:SONS,amb:AMB,
  vol:function(){return cfg.vol},mudo:function(){return cfg.mudo},
  setVol:function(v){cfg.vol=Math.max(0,Math.min(1,v));aplica();salva()},
  setMudo:function(m){cfg.mudo=!!m;aplica();salva();if(cfg.mudo)motorOff()},
  alterna:function(){this.setMudo(!cfg.mudo);if(!cfg.mudo)tocar('item')},
  passoVol:function(){var o=[1,.7,.4,.15],i=0,d=1e9;o.forEach(function(x,k){var dd=Math.abs(x-cfg.vol);if(dd<d){d=dd;i=k}});this.setVol(o[(i+1)%o.length]);if(!cfg.mudo)tocar('item')},
  debug:function(){return {ctx:!!AC,gesto:gest,transito:vozes.length,amb:Object.keys(amb).map(function(k){return [k,amb[k].vol,amb[k].morto,amb[k].trocas]})}}
};
})();
