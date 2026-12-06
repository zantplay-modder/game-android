// ================= MOTOBOY DA TIA VERA · minigame de entregas na favela =================
// A moto é da Tia Vera: só existe durante o trabalho. Mapa = a própria favela (sem entrar em nada), com mais trânsito e menos gente.
// Pagamento: sem RG 50/60/70, com RG 100/125/150 (sobe de nível a cada 3 trabalhos bem feitos). Sem RG 1 trabalho por dia, com RG 2.
// Bater: perde o pagamento e o trabalho do dia. A segunda batida (num trabalho seguinte) veta por 7 dias (a Tia Vera não diz quanto tempo).
(function(){
'use strict';
if(typeof OBS==='undefined'||!window.FAVDBG||typeof EXTH==='undefined'||typeof EXTR==='undefined')return;
var N='Tia Vera',HID='hambC';
var Y=6;                                   // pedidos por trabalho
var PAGA_SEM=[5000,6000,7000],PAGA_COM=[10000,12500,15000]; // centavos
var VETO_DIAS=7,LENTO=.3,TRAFEGO=5;
var NOMES=['Seu Zé','Dona Neide','Beto da Laje','Dona Cida','Seu Raimundo','Tati','Dona Lourdes','Cabeça','Seu Tonho','Dona Marta','Juninho','Dona Preta','Seu Osvaldo','Nando','Dona Sônia','Paulão','Dona Iraci','Seu Valdir'];
var MOTO={on:false,vel:.8,corre:1.25,vk:.8}; // vel: fração da velocidade do carro (a moto anda um pouco mais devagar para dar tempo de ver o trânsito)
window.MOTO=MOTO;
var J=null,snap=null,painel='info',aviso='';
function S(){if(!NT.mb)NT.mb={dia:0,usos:0,ban:0,hits:0,bem:0,tot:0,vis:0,bateu:0};return NT.mb}
function maxDia(){return docs.rg?2:1}
function usos(){var m=S();if(m.dia!==day()){m.dia=day();m.usos=0}return m.usos}
function vetado(){var m=S();if(m.ban&&day()<m.ban)return true;if(m.ban&&day()>=m.ban){m.ban=0;m.hits=0}return false}
function nivel(){return Math.min(2,Math.floor(S().bem/3))}
function paga(){return (docs.rg?PAGA_COM:PAGA_SEM)[nivel()]}
function tempoTxt(s){s=Math.max(0,Math.ceil(s));return Math.floor(s/60)+':'+('0'+(s%60)).slice(-2)}
window.motoboyInfo=function(){return {on:MOTO.on,job:J,estado:JSON.parse(JSON.stringify(S())),paga:paga(),vetado:vetado(),usos:usos()}};

// ---------- conversa com a Tia Vera ----------
function pedeTrabalho(){
  if(dlg||P.dead)return;
  var m=S();
  if(bagOpen)toggleBag();
  if(vetado())return talk([[N,'Não tenho trabalho pra você por enquanto, meu bem. Não sei até quando. Acidente é coisa séria.']]);
  if(usos()>=maxDia()){
    if(m.bateu===day())return talk([[N,'Depois da batida de hoje, hoje você não pega mais a moto. Volta amanhã e vê se presta atenção.']]);
    return talk([[N,docs.rg?'Você já fez as suas duas de hoje. Amanhã tem mais.':'Hoje já te dei o que podia sem o seu RG. Amanhã tem mais.']]);
  }
  var L=[];
  if(!m.vis){
    m.vis=1;
    L.push([N,'Tô precisando de motoboy pros pedidos da casa. Você faz '+Y+' entregas aqui na favela e eu te pago no balcão.']);
    L.push([N,docs.rg
      ?'Como você tem RG, eu pago R$ 100 por trabalho. Aqui a comunidade e a polícia cobram, eles gostam de saber quem tá atuando na área. Com documento ninguém reclama.'
      :'Sem RG eu só posso pagar R$ 50. Aqui a comunidade e a polícia cobram, eles gostam de saber quem tá atuando na área. Com RG eu pago R$ 100 e você pode fazer duas por dia.']);
    L.push([N,'A moto é minha. A primeira batida eu releve, mas na segunda você perde o pagamento e o trabalho do dia. Se isso acontecer em dois trabalhos, eu te barro. Acidente é crítico, não tem conversa.']);
    L.push([N,'E se atropelar alguém, não volta pra cá não: a polícia vai atrás de você e eu não te conheço.']);
    L.push([N,'Se você terminar tudo sem bater, a gente vai se entendendo: a cada três trabalhos bem feitos eu aumento o seu pagamento.']);
    if(docs.rg)m.rgV=1;
  }else if(docs.rg&&!m.rgV){
    m.rgV=1;
    L.push([N,'Você tirou o RG! Agora ninguém reclama de você aqui: pago R$ 100 por trabalho e você pode fazer duas por dia.']);
  }else if(nivel()>0&&m.avN!==nivel()){
    m.avN=nivel();
    L.push([N,'Você tem se saído bem. Agora eu pago R$ '+(paga()/100)+' por trabalho.']);
  }else L.push([N,'Quer pegar a moto?']);
  talk(L,function(){painel='oferta';abrirPainel()});
}
function abrirPainel(){bagMode='mb';bagOpen=true;$('bag').hidden=false;$('mm').hidden=true;ui=true;renderMb()}
function renderMb(){
  var h='';
  if(painel==='oferta'){
    h='<div class="it"><b>Trabalho de motoboy</b><span>'+Y+' entregas na favela, com tempo limitado. Paga '+fm(paga())+(docs.rg?' (com RG)':' (sem RG)')+'. A moto é da Tia Vera: a segunda batida acaba o trabalho e perde o dia. Atropelar alguém é a polícia.</span></div>'
      +'<div class="it"><button class="b" data-j="mb_go">Pegar a moto</button><button class="b" data-j="mb_no">Agora não</button></div>';
  }else{
    var f=J?J.feitas:0;
    h='<div class="it"><b>Moto da Tia Vera</b><span>Entregas: '+f+'/'+Y+' · Batidas: '+(J?J.batidas:0)+'/2 · Tempo: '+tempoTxt(J?J.t:0)+(aviso?' · '+aviso:'')+'</span></div>'
      +'<div class="it"><button class="b" data-j="mb_cont">Continuar</button><button class="b" data-j="mb_des">Desistir (paga só o que entregou)</button></div>';
  }
  $('bag').innerHTML=h;
}
EXTR.mb=renderMb;
EXTH.mb=function(j){
  if(j==='mb_job'){return pedeTrabalho()}
  if(j==='mb_go'){bagOpen=false;ui=false;$('bag').hidden=true;return inicia()}
  if(j==='mb_no'){bagOpen=false;ui=false;$('bag').hidden=true;return}
  if(j==='mb_cont'){bagOpen=false;ui=false;$('bag').hidden=true;return}
  if(j==='mb_des'){bagOpen=false;ui=false;$('bag').hidden=true;return fim('desistiu')}
};
// botão no balcão da Tia Vera (menu da lanchonete)
{var rlO=renderLojaR;renderLojaR=function(){
  var r=rlO.apply(this,arguments);
  if(typeof lojaAtual!=='undefined'&&lojaAtual===HID+'_m'){
    var b=$('bag'),x=b.querySelector('[data-x]');
    var d=document.createElement('div');d.className='it';
    d.innerHTML='<span>Precisando de trabalho? Fala com a Tia Vera.</span><button class="b" data-j="mb_job">Pedir trabalho</button>';
    if(x&&x.parentNode)x.parentNode.parentNode.insertBefore(d,x.parentNode);else b.appendChild(d);
  }
  return r}}

// ---------- alvos: casas da favela alcançáveis pela moto ----------
function alcance(x0,y0){
  var c=SC.favela,st=6,vis={},fila=[[x0,y0]],k=function(x,y){return Math.round(x/st)+','+Math.round(y/st)},pts=[];
  vis[k(x0,y0)]=1;
  while(fila.length){
    var q=fila.pop();pts.push(q);
    var d=[[st,0],[-st,0],[0,st],[0,-st]];
    for(var i=0;i<4;i++){var nx=q[0]+d[i][0],ny=q[1]+d[i][1],kk=k(nx,ny);if(vis[kk])continue;vis[kk]=1;if(hitCar(nx,ny,'h'))continue;fila.push([nx,ny])}
  }
  return {pts:pts,tem:vis,k:k,st:st};
}
function escolheAlvos(x0,y0){
  var casas=FAVDBG.casas(),R_=alcance(x0,y0),cand=[];
  casas.forEach(function(c){
    var px=Math.round(c.x+c.w/2),py=c.y+c.h+8,melhor=null,md=99;
    R_.pts.forEach(function(p){if(Math.abs(p[0]-px)<14&&Math.abs(p[1]-py)<12){var dd=Math.abs(p[0]-px)+Math.abs(p[1]-py);if(dd<md){md=dd;melhor=p}}});
    if(melhor)cand.push({x:melhor[0],y:melhor[1],dx:px,dy:py,nome:NOMES[Math.floor(Math.random()*NOMES.length)]});
  });
  var out=[],ult=[x0,y0],guard=0;
  while(out.length<Y&&cand.length&&guard++<400){
    var c=cand[Math.floor(Math.random()*cand.length)],d=Math.hypot(c.x-ult[0],c.y-ult[1]);
    if(d<220||d>760||out.some(function(o){return Math.hypot(o.x-c.x,o.y-c.y)<60}))continue;
    out.push(c);ult=[c.x,c.y];
  }
  while(out.length<Y&&cand.length){var c2=cand[Math.floor(Math.random()*cand.length)];if(!out.includes(c2))out.push(c2)}
  return out;
}

// ---------- início e fim do trabalho ----------
function livre(x,y){for(var r=0;r<=80;r+=4)for(var a=0;a<16;a++){var xx=x+Math.round(Math.cos(a*Math.PI/8)*r),yy=y+Math.round(Math.sin(a*Math.PI/8)*r);if(!hitCar(xx,yy,'h'))return [xx,yy]}return [x,y]}
function inicia(){
  if(MOTO.on||P.dead)return;
  var m=S();usos();m.usos++;      // abrir o trabalho gasta uma das vagas do dia
  var pt=FAVDBG.portas().hamb;
  snap=JSON.parse(JSON.stringify(carro));snap.dirigindo=dirigindo;
  MOTO.on=true;
  go('favela',pt[0],pt[1]+30);
  var s=livre(pt[0],pt[1]+30);P.x=s[0];P.y=s[1];
  Object.assign(carro,{loc:'rua',reg:'favela',x:P.x,y:P.y,o:'h',f:1,a:0,gas:GAS.tanque,dano:0,parado:0,v:0,marcha:1});
  dirigindo=true;
  var al=escolheAlvos(P.x,P.y);
  if(al.length<2){MOTO.on=false;dirigindo=false;restaura();m.usos--;return say('A Tia Vera não tem pedido agora. Volto daqui a pouco.',4)}
  var tot=0,u=[P.x,P.y];al.forEach(function(a){tot+=Math.hypot(a.x-u[0],a.y-u[1])*1.4;u=[a.x,a.y]});
  var X=Math.ceil(tot/(GAS.vel*MOTO.vel*.6)+14*al.length);
  J={t:X,X:X,al:al,i:0,feitas:0,pay:paga(),lvl:nivel(),bateu:false,batidas:0,ped:0,pedT:0};
  PED.length=0;
  say('Moto da Tia Vera. '+al.length+' entregas em '+tempoTxt(X)+'. E para pausar ou desistir.',6);
  aviso='';
}
function restaura(){
  if(snap)Object.keys(snap).forEach(function(k){if(k!=='dirigindo')carro[k]=snap[k]});
  dirigindo=false;snap=null;
}
function fim(tipo){
  if(!MOTO.on||!J)return;
  var m=S(),f=J.feitas,total=J.al.length,lvl0=nivel(),pay=0,L=[];
  var ok=tipo==='ok',atrop=tipo==='atropelou',bateu=tipo==='bateu'||atrop;
  MOTO.on=false;
  restaura();
  keys.ArrowLeft=keys.ArrowRight=keys.ArrowUp=keys.ArrowDown=false;
  if(ok){pay=J.pay;m.bem++;m.tot++}
  else if(!bateu)pay=Math.floor(J.pay*f/total/100)*100;
  if(bateu){
    m.bateu=day();m.usos=maxDia();m.hits++;
    if(m.hits>=2){m.ban=day()+VETO_DIAS}
  }
  money+=pay;
  var jj=J;J=null;
  go(HID,128,148);dlg=null;
  if(atrop){infracao('Atropelamento',20,false,true);L.push([N,'Você atropelou alguém com a minha moto?! Sai daqui antes que a polícia chegue. Eu não te conheço.']);L.push([N,m.hits>=2?'E eu não tenho mais trabalho pra você. Não sei até quando.':'Sem pagamento e sem moto hoje. Some.']);lembrar('mb_atrop','Motoboy','Atropelei uma pessoa com a moto da Tia Vera. Ela me mandou embora, estou sendo procurado e perdi o trabalho do dia.')}
  else if(bateu){
    L.push([N,'Eu vi o barulho daqui. Você bateu a minha moto duas vezes!']);
    L.push([N,m.hits>=2?'De novo. Eu avisei que acidente é crítico. Não tenho mais trabalho pra você. Não sei até quando.':'Sem pagamento, e hoje você não pega mais a moto. Se acontecer em outro trabalho, eu te barro. Presta atenção.']);
    lembrar('mb_bateu','Motoboy','Bati duas vezes a moto da Tia Vera. Perdi o pagamento e o trabalho do dia.'+(m.hits>=2?' Ela me barrou, sem dizer até quando.':' Ela avisou: se bater de novo, me barra.'));
  }else if(ok){
    L.push([N,'Tudo entregue e a moto inteira. É assim que eu gosto. Toma: '+fm(pay)+'.']);
    if(nivel()>lvl0){m.avN=nivel();L.push([N,'Já são '+m.bem+' trabalhos bem feitos. Daqui pra frente eu pago '+fm(paga())+' por trabalho.']);if(window.lembrar)lembrar('mb_nivel'+nivel(),'Motoboy','A Tia Vera aumentou o meu pagamento: agora '+fm(paga())+' por trabalho.')}
    if(window.lembrar&&m.tot===1)lembrar('mb_1','Motoboy','Terminei o primeiro trabalho de motoboy da Tia Vera. Sem bater, paga a tabela cheia; a cada 3 bem feitos ela aumenta.');
  }else{
    L.push([N,tipo==='tempo'?'O tempo acabou. Você entregou '+f+' de '+total+'.':'Desistiu? Tudo bem. Você entregou '+f+' de '+total+'.']);
    L.push([N,pay?'Pago só o que foi entregue: '+fm(pay)+'. Sem bater, eu não te barro, mas também não conta como trabalho bem feito.':'Nada entregue, nada pago. Mas pelo menos a moto voltou inteira.']);
  }
  talk(L);
}
window.motoboyFim=fim;

// ---------- conversas curtas nas entregas ----------
var CONV=[
  [['N','Chegou quentinho? Valeu, moço!']],
  [['N','Demorou, hein? Brincadeira. Obrigado!'],['Você','De nada. Boa refeição.']],
  [['N','Ih, o cheiro tá ótimo. A Tia Vera não erra.']],
  [['N','Pode deixar aqui. Toma cuidado com os carros por aí.'],['Você','Pode deixar.']],
  [['N','Minha família inteira tava esperando isso!']],
  [['N','Tá aqui o X-Tudo? Perfeito, obrigado.']],
  [['N','De moto nessa rua? Segura firme, hein.'],['Você','Tô tentando.']],
  [['N','Eu já ia ligar reclamando. Mas chegou, então tá perdoado.'],['Você','Foi mal pela demora.']],
  [['N','Tem batata aí também? Melhor dia da semana.']],
  [['N','Ô, obrigada! Diz pra Tia Vera que eu mando um abraço.'],['Você','Digo, sim.']],
  [['N','Tá fria a bebida? Ah, que bom. Valeu!']],
  [['N','Deixa que eu pego. Você é novo por aqui, né?'],['Você','Comecei agora.']]
];
var ultConv=-1;
function conversa(nome){
  var i;do{i=Math.floor(Math.random()*CONV.length)}while(i===ultConv&&CONV.length>1);ultConv=i;
  return CONV[i].map(function(l){return [l[0]==='N'?nome:l[0],l[1]]});
}

// ---------- frame a frame ----------
{var upO=update;update=function(dt){
  if(MOTO.on)MOTO.vk=(keys.Shift&&!ui&&!dlg&&!bagOpen)?MOTO.corre:MOTO.vel;
  var c0=clock,r=upO.apply(this,arguments);
  if(MOTO.on){clock=c0+(clock-c0)*LENTO;try{tick(dt)}catch(e){console.error(e)}}
  return r}}
function tick(dt){
  if(!J)return;
  if(P.dead||sc!=='favela'){MOTO.on=false;J=null;restaura();return}
  if(ui||bagOpen||dlg||mg.on)return;
  J.t-=dt;J.pedT-=dt;if(J.pedT<=0){J.pedT=10+Math.random()*8;J.ped=Math.random()<.4?1:0}
  var a=J.al[J.i];
  if(a&&Math.hypot(P.x-a.x,P.y-a.y)<15){
    J.feitas++;J.i++;
    ['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','w','a','s','d','W','A','S','D'].forEach(function(k){keys[k]=false});
    var ult=J.i>=J.al.length,n=J.al[J.i];
    talk(conversa(a.nome),function(){
      if(ult)return fim('ok');
      say('Entregue! Próxima: '+n.nome+' ('+J.feitas+'/'+J.al.length+').',3.5);
    });
    return;
  }
  if(J&&J.t<=0)fim('tempo');
}
// batida contra o trânsito e atropelamento de pedestre
{var acO=acidente;acidente=function(o){
  if(!MOTO.on)return acO.apply(this,arguments);
  var ox=carPos(o)[0],oy=carPos(o)[1];sparks((P.x+ox)/2,(P.y+oy)/2-4,24);flash=.5;
  if(!J)return;
  J.batidas++;
  if(J.batidas>=2)return fim('bateu');
  carro.parado=1.2;o.stop=2;
  say('Batida! 1/2. Mais uma e a Tia Vera acaba com o trabalho.',4)}}
{var atO=atropela;atropela=function(){
  if(!MOTO.on)return atO.apply(this,arguments);
  var b=carBox(carro.o);
  for(var i=0;i<PED.length;i++){var o=PED[i];if(o.caido||!pedVisivel(o))continue;var p=pedPos(o);
    if(Math.abs(p[0]-P.x)<b[0]+2&&Math.abs(p[1]-P.y)<b[1]+3){o.caido=true;o.conv=false;atropelou=true;sparks(P.x,P.y-4,24);flash=.5;return fim('atropelou')}}}}
// colisão contra os carros do trânsito: a moto é estreita, então só bate quando o desenho de fato encosta
{var cbO=carroBate;carroBate=function(){
  if(!MOTO.on)return cbO.apply(this,arguments);
  var b=carBox(carro.o);
  for(var i=0;i<CARS.length;i++){var o=CARS[i];if(o.busca&&o.estado==='persegue')continue;var p=carPos(o),bn=carBoxN(o);
    if(Math.abs(P.x-p[0])<b[0]+bn[0]-4&&Math.abs(P.y-p[1])<b[1]+bn[1]-3)return o}
  return null}}
// mais trânsito, menos pedestres
{var csO=carStep;carStep=function(dt){if(MOTO.on){carAlvo=Math.max(carAlvo,TRAFEGO);carTimer=Math.min(carTimer,.7)}return csO.apply(this,arguments)}}
{var psO=pedStep;pedStep=function(dt){var r=psO.apply(this,arguments);if(MOTO.on)pedAlvo=Math.min(pedAlvo,J&&J.ped?1:0);return r}}
// nada de viajar de moto pelas pontas do mapa
{var vcO=viajarCheck;viajarCheck=function(){if(MOTO.on)return;return vcO.apply(this,arguments)}}
// E ao volante: painel da moto
{var avO=abrirVolante;abrirVolante=function(){if(!MOTO.on)return avO.apply(this,arguments);if(dlg||P.dead)return;painel='info';abrirPainel()}}

// ---------- desenho da moto, setinha e painel de tela ----------
// moto: modelo 3D simples (caixas com altura) girado em 8 direções e guardado em cache, como o trator e o carro; o piloto é o próprio personagem
var SPR={},SS=48,CC=24,RED='#c8301f',RED2='#e04a3a',RED3='#8a1a12';
function sprite(k,parte,ph){
  var key=k+parte+ph;if(SPR[key]!==undefined)return SPR[key];
  var out=null;
  try{
    var th=k*Math.PI/4,cs=document.createElement('canvas');cs.width=SS;cs.height=SS;var a=cs.getContext('2d');
    var box=function(mx,my,len,wid,col,sy){a.save();a.translate(CC,CC+(sy||0));a.rotate(th);a.fillStyle=col;a.fillRect(mx-len/2,my-wid/2,len,wid);a.restore()};
    var blk=function(mx,my,len,wid,h,top,side,base){base=base||0;for(var i=0;i<h;i++)box(mx,my,len,wid,side,base-i);box(mx,my,len,wid,top,base-h)};
    if(parte==='bau'){ // baú de entrega na garupa
      blk(-9,0,8,9,6,'#e8c14a','#a8841a',-3);box(-9,0,4,4,RED,-9);box(-9,0,2,2,'#fff',-9);
    }else{
      var roda=function(mx){blk(mx,0,6,2.4,1,'#2a2a32','#14141a',1);for(var i=0;i<3;i++){var off=((i*2+ph*1.5)%6)-3+.5;box(mx+off,0,1,2.4,'#4a4a54',0)}};
      roda(-7);roda(7);
      blk(-5,2.4,6,1.2,1,'#9a9aa4','#4a4a52',-3);                 // escapamento
      blk(-1,0,9,3.4,3,RED2,RED3,-1);                             // corpo
      blk(2.5,0,5,3.6,2,'#f06a56',RED3,-4);                       // tanque
      blk(-5,0,6,3,1,'#2a2a30','#16161a',-4);                     // banco
      blk(7,0,1.4,1.4,5,'#9a9ea8','#4a4e58',-1);                  // garfo
      box(7.5,0,1.6,9,'#14141a',-7);box(7.5,-4.5,1.6,1.4,'#6a6a72',-7);box(7.5,4.5,1.6,1.4,'#6a6a72',-7); // guidão
      box(9,0,1.6,3,'#f8f0a8',-4);                                // farol
    }
    var ca=document.createElement('canvas');ca.width=SS;ca.height=SS;var b=ca.getContext('2d');
    if(parte==='moto'){b.save();b.translate(CC,CC+3);b.rotate(th);b.fillStyle='rgba(0,0,0,.35)';b.fillRect(-11,-4,23,8);b.restore()}
    b.drawImage(cs,0,0);out=ca;
  }catch(e){out=null}
  SPR[key]=out;return out;
}
var rodaFase=0,ult=null;
function piloto(px,py,fx,fy,fase){
  var AP_=window.AP;if(!AP_||!AP_.J)return;
  var back=fy<0&&!fx,hy=py-6,L=fx*1; // sentado no banco: quadril na altura do assento, levemente inclinado para a frente
  px+=L;
  // pernas dobradas: coxa para o lado/frente e canela para baixo, em volta da moto
  if(fx){var d=fx>0?1:-1;R(AP_.C,px-1,hy-3,6,3);R(AP_.CS,px-1,hy-1,6,1);R(AP_.C,px+(d>0?3:-1),hy-1,2,4);R('#14110e',px+(d>0?3:-1),hy+3,3,1)}
  else{R(AP_.C,px-7,hy-3,4,3);R(AP_.C,px+3,hy-3,4,3);R(AP_.C,px-7,hy-1,2,4);R(AP_.C,px+5,hy-1,2,4);R('#14110e',px-7,hy+3,3,1);R('#14110e',px+4,hy+3,3,1)}
  // jaqueta, braços esticados até o guidão
  R(AP_.J,px-5,hy-8,10,6);R(AP_.JL,px-3,hy-8,6,1);R(AP_.JS,px-5,hy-8,1,6);R(AP_.JS,px+4,hy-8,1,6);R(AP_.JS,px-4,hy-3,8,1);
  if(!back){if(AP_.terno&&AP_.peito)AP_.peito(px-5,hy-8,10,6);else{R(AP_.JG,px-1,hy-8,2,1);R(AP_.JZ,px,hy-7,1,4)}}
  R('#c9a07a',px-5,hy-3,1,1);R('#c9a07a',px+4,hy-3,1,1);
  // cabeça: cabelo e olhos como o personagem
  R('#c9a07a',px-4,hy-12,8,5);
  if(back){R('#1a1410',px-4,hy-12,8,4);R('#0e0a08',px-4,hy-9,8,1)}
  else{
    R('#1a1410',px-4,hy-12,1,2);R('#1a1410',px+3,hy-12,1,2);
    if(fx>0)R('#1a1410',px-4,hy-12,2,3);else if(fx<0)R('#1a1410',px+2,hy-12,2,3);
    var e1=fx>0?px:fx<0?px-3:px-2,e2=fx>0?px+2:fx<0?px-1:px+1;
    R('#14110e',e1,hy-10,1,1);R('#14110e',e2,hy-10,1,1);R('#a07a5a',e1,hy-9,1,1);R('#a07a5a',e2,hy-9,1,1);
  }
  R('#1a1410',px-4,hy-14,8,3);R('#3a2c22',px-3,hy-14,4,1);R('#2e241c',px+1,hy-13,2,1);
}
function drawMoto(x,y,a){
  x=Math.round(x);y=Math.round(y);
  if(ult){var dd=Math.hypot(x-ult[0],y-ult[1]);if(dd>.2)rodaFase+=dd*.6}ult=[x,y];
  var k=((Math.round((a||0)/(Math.PI/4))%8)+8)%8,ph=Math.floor(rodaFase)%4,th=k*Math.PI/4,fx=Math.round(Math.cos(th)),fy=Math.round(Math.sin(th));
  var m=sprite(k,'moto',ph),bau=sprite(k,'bau',0),cy=y-4;
  if(!m){R('#c8301f',x-8,y-10,16,10);return}
  var ptr=fy<0; // virada para cima (de costas para a câmera): o baú fica na frente do piloto
  g.drawImage(m,x-CC,cy-CC);
  if(!ptr&&bau)g.drawImage(bau,x-CC,cy-CC);
  piloto(x,y-2,fx,fy);
  if(ptr&&bau)g.drawImage(bau,x-CC,cy-CC);
}
{var dcO=drawCarro;drawCarro=function(x,y,a,o,f){if(MOTO.on&&dirigindo)return drawMoto(x,y,a);return dcO.apply(this,arguments)}}
window.motoDesenha=drawMoto;
function seta(x,y,ang,cor){ // seta cheia (cabeça triangular + haste) com contorno escuro
  var c=Math.cos(ang),s=Math.sin(ang),px=-s,py=c;
  [['#0a0810',1],[cor,0]].forEach(function(o){
    var e=o[1];
    for(var i=0;i<6;i++){var h=(5-i)*.9+e,cx=x+c*(7+i),cy=y+s*(7+i);for(var k=-Math.ceil(h);k<=Math.ceil(h);k++)if(Math.abs(k)<=h)R(o[0],Math.round(cx+px*k),Math.round(cy+py*k),1+(e?0:1),1+(e?0:1))}
    for(var i2=0;i2<8;i2++)for(var k2=-1;k2<=0;k2++)R(o[0],Math.round(x+c*i2+px*(k2+(e?-1:0))),Math.round(y+s*i2+py*(k2+(e?-1:0))),2+(e?1:0),2+(e?1:0));
  });
}
{var dsO=drawSparks;drawSparks=function(){
  dsO.apply(this,arguments);
  if(!MOTO.on||!J||sc!=='favela')return;
  try{
    var T=typeof t==='number'?t:0,a=J.al[J.i];
    if(a){
      // marcador na casa: anel que pulsa e uma caixinha que sobe e desce
      var pul=Math.floor(T*4)%2;
      for(var n=0;n<28;n++){var an=n/28*6.283;R(pul?'#ffd23a':'#ff8a2a',Math.round(a.x+Math.cos(an)*14),Math.round(a.y+Math.sin(an)*7),1,1)}
      var by=Math.round(a.y-26+Math.sin(T*5)*2);
      R('#a8841a',a.x-4,by,9,7);R('#e8c14a',a.x-4,by,9,6);R('#c8301f',a.x-1,by+1,3,4);R('#14110e',a.x-1,by+8,3,1);R('#ffd23a',a.x-2,by+9,5,1);
      // seta em volta da moto
      var ang=Math.atan2(a.y-P.y,a.x-P.x);seta(P.x+Math.cos(ang)*26,P.y-8+Math.sin(ang)*18,ang,'#ffd23a');
    }
    // alerta de carro perto: "!" vermelho piscando em cima da moto
    for(var ci=0;ci<CARS.length;ci++){var cp=carPos(CARS[ci]);if(Math.hypot(cp[0]-P.x,cp[1]-P.y)<46){if(Math.floor(T*8)%2){R('#0a0810',P.x-2,P.y-33,5,9);R('#ff4a3a',P.x-1,P.y-32,3,5);R('#ff4a3a',P.x-1,P.y-26,3,2)}break}}
    // painel no alto da tela
    var bx=cam+82,by2=camY+4,w=154;
    R('#0a0810d8',bx,by2,w,19);R('#ffd23a',bx,by2,w,1);R('#4a3c58',bx,by2+18,w,1);
    g.font='7px Pixelify Sans,monospace';g.fillStyle='#fff6d0';
    g.fillText('ENTREGAS '+J.feitas+'/'+J.al.length+'  BATIDAS '+J.batidas+'/2',bx+4,by2+8,100);
    g.fillStyle=J.t<20?'#ff6a5a':'#9fe8b4';g.fillText(tempoTxt(J.t),bx+w-30,by2+8,26);
    g.fillStyle='#bba8d8';g.font='6px Pixelify Sans,monospace';g.fillText(a?'Para: '+a.nome:'',bx+4,by2+16,w-8);
  }catch(e){console.error(e)}
}}
})();
