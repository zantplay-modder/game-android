// ===== BAILÃO (favela) e FESTA DA QUADRA =====
// Bailão: baile funk / balada underground a céu aberto no lote onde era a borracharia. Entrada R$ 10, das 20h às 04h, de segunda a sábado.
// Domingo ele não abre: a festa é na quadra da favela, das 20h às 04h, sem entrada e com bem mais gente (o segurança avisa).
// Quem tem o diploma de Iniciação Musical (SEINAO) pode trabalhar de DJ na cabine (um set por noite; reaproveita o jogo de ritmo da música ao vivo).
// Arquivo isolado. Depende de favela.js (lotBailao/portas), minigames.js (musicaIniciar com opções), barraco.js (tijoloNu) e dos globais do jogo.
(function(){
'use strict';
if(!window.FAVDBG||typeof SC==='undefined')return;
var ID='bailao',QD='quadraF',ENTRADA=1000;
var DJ_BASE=[9000,10500,12500];
var ga=function(a){g.globalAlpha=a};
var pk=function(a,i){return a[((i%a.length)+a.length)%a.length]};
var PORTAL=function(){return FAVDBG.portas().borr};              // [x,y] da porta do Bailão na rua
var CAMPO=function(){return FAVDBG.lotes().campo};               // quadra da favela [x,y,w,h]
var PORTQ=function(){var c=CAMPO();return [c[0]+c[2]/2,c[1]+c[3]-8]};  // portão aberto ao sul da quadra

// ---------- horários: a "noite" começa às 20h e vai até as 04h do dia seguinte (domingo à noite inclui a madrugada de segunda) ----------
function aNoite(){var h=hora();return h>=20||h<4}
function noiteId(){return hora()<4?day()-1:day()}
function dowNoite(){return noiteId()%7}                               // 0 = domingo (o dia 1 é segunda)
window.bailaoAberto=function(){return aNoite()&&dowNoite()!==0};
window.quadraAberta=function(){return aNoite()&&dowNoite()===0};
function dowProx(){return aNoite()?dowNoite():day()%7}               // a próxima noite (ou a de agora) cai num domingo?

// ---------- cenas ----------
var CFG={};
CFG[ID]={nome:'Bailão',titulo:'DJ · Bailão',quem:'Marlon (dono)',key:'djSeq',tip:1,saida:function(){var p=PORTAL();return ['favela',p[0],p[1]+4]},aberta:window.bailaoAberto};
CFG[QD]={nome:'Festa da quadra',titulo:'DJ · Festa da quadra',quem:'Dona Zefa',key:'djSeqQ',tip:2,aberta:window.quadraAberta};
// pista do Bailão (como na Eclipse): dançarinos em posições fixas, sólidos, com um vão livre no meio para o jogador dançar
var DANC=[[262,108],[122,124],[220,102],[167,118],[248,149],[241,123],[119,149],[191,98],[218,127],[137,140],[246,106],[263,128],[170,98],[208,148],[268,150],[146,121],[186,152],[228,145]]; // espalhados de forma irregular; sempre sobra caminho até o bar, a pista e a porta
var DSPOT=[196,128];
// jogadores de sinuca (mesma mecânica da sinuca do Pé Sujo e do Boteco, com nomes de gente jovem)
var SINQ=[{x:88,y:112,n:'Kauã',sinuca:true,c:{h:'#1a1210',s:'#c9a07a',b:'#9a4bff',l:'#1a1a24'},f:['Aposto uma rodada: se eu errar essa, eu pago.','Treino aqui toda noite. O Bailão é a única mesa que tem som decente.']},{x:62,y:127,n:'Duda',sinuca:true,c:{h:'#6a3a2a',s:'#d9b08a',b:'#ff3da8',l:'#1a1a24'},f:['Cuidado que eu tô de olho na sua bola branca.','Quem perde paga a rodada. E eu nunca pago.']}];
var MESAS=[[36,134],[72,146]];
function solB(){
  var r=[[200,62,72,20],[172,84,24,16],[276,84,36,16],[98,76,72,20],[16,98,64,22]];
  DANC.forEach(function(d){r.push([d[0]-5,d[1]-4,10,5])});
  SINQ.forEach(function(q){r.push([q.x-7,q.y-7,14,10])});
  MESAS.forEach(function(m){r.push([m[0]-2,m[1],20,8]);r.push([m[0]-15,m[1]+1,14,10]);r.push([m[0]+17,m[1]+1,14,10])});
  return r;
}
[ID].forEach(function(id){
  SC[id]={w:320,x0:14,x1:306,y0:84,y1:158,sol:solB()};
  ABRE[id]=function(){return CFG[id].aberta()};FECH[id]='O Bailão está fechado.';
  var cx=160;
  OBS[id]=[{x:cx,y:156,my:-8,r:16,f:function(){var s=CFG[id].saida();go(s[0],s[1],s[2])}}];
  window.SUBDRAW=window.SUBDRAW||{};window.SUBDRAW[id]=function(){desenhaB()};
});
OBS[ID].push({x:133,y:104,my:-14,r:24,f:function(){abreBar(ID)}});
var CONV=[['Você','Tá lotado, hein.'],['Dançarino','O grave aqui faz o chão tremer. Dá pra sentir até no copo.']],
    CONV2=[['Você','Quem é o DJ de hoje?'],['Dançarina','Vem gente de longe só pra ouvir. Mas ele é bem humilde.']],
    CONV3=[['Você','Dá pra dançar aqui?'],['Dançarino','Dá. Só não pisa no pé de quem tá com a cerveja.']],
    CONV4=[['Você','A sinuca tá livre?'],['Jogador','Tá valendo uma rodada. Quem perder paga, e eu não perco.']];
// dançar na pista, igual à Eclipse (danca.js)
OBS[ID].push({x:DSPOT[0],y:DSPOT[1],my:-18,r:20,hide:function(){return window.alcDanca&&alcDanca.on},f:function(){
  if(dlg||P.dead||ui)return;
  say('Você se joga na pista.',2.5);if(window.alcDanca)alcDanca.comeca();
}});
OBS[ID].push({x:167,y:118,my:-14,r:14,f:function(){if(!dlg)talk(CONV)}},{x:263,y:128,my:-14,r:14,f:function(){if(!dlg)talk(CONV2)}});
SINQ.forEach(function(q){OBS[ID].push({x:q.x,y:q.y,my:-20,r:20,f:function(){if(dlg||P.dead||ui)return;if(window.sinucaAbrir)window.sinucaAbrir(q);else talk([[q.n,q.f[0]]])}})});

// ---------- porta do Bailão (na rua) ----------
window.bailaoPorta=function(){
  if(dlg||P.dead||mg.on||bagOpen)return;
  if(dowProx()===0)return talk([['Você','(Um cartaz de papel colado na chapa: "BAILÃO · SEG A SÁB · 20h ÀS 04h".)'],['Segurança','Hoje o Bailão não abre. Domingo a festa é na quadra da favela, das 20h às 4h, e lá a entrada é de graça.'],['Segurança','Fica ali no meio das casas, onde tem o alambrado. Pode ir, vai estar cheio.']].concat(lembrarQuadra()));
  if(!aNoite())return talk([['Você','(Letreiro apagado. Um cartaz: "BAILÃO · SEG A SÁB · 20h ÀS 04h · ENTRADA R$ 10".)'],['','Ouvindo de fora: nada. Só o bairro dormindo.']]);
  if(NT.bailPg===noiteId())return go(ID,160,150);
  bagMode='bail';bagOpen=true;$('bag').hidden=false;$('mm').hidden=true;ui=true;renderPorta();
};
function lembrarQuadra(){lembrar('bailao_quadra','Segurança do Bailão','O Bailão não abre aos domingos. Domingo, das 20h às 4h, tem festa na quadra da favela (o campo com alambrado, no meio das casas). Não cobra entrada.');return[]}
function renderPorta(){
  var tem=money>=ENTRADA;
  $('bag').innerHTML='<div class="it"><b>Bailão · entrada</b><span>'+('O segurança olha você de cima a baixo e aponta a maquininha: R$ 10,00 pra entrar. Dá pra ficar até fechar, às 4h.')+'</span><span>'+fm(money)+'</span></div>'+
   '<div class="it"><button class="b" data-j="bail_pg"'+(tem?'':' disabled')+'>Pagar '+fm(ENTRADA)+'</button><button class="b" data-x="1">Agora não</button></div>'+(tem?'':'<div class="it"><span>Falta dinheiro.</span></div>');
}
EXTR.bail=renderPorta;
EXTH.bail=function(j){
  if(j!=='bail_pg'||money<ENTRADA)return;
  money-=ENTRADA;NT.bailPg=noiteId();toggleBag();
  lembrar('bailao_1','Bailão','O Bailão é um baile funk a céu aberto no lote da antiga borracharia. Entrada R$ 10, segunda a sábado das 20h às 4h. Aos domingos a festa é na quadra, sem entrada. Com o diploma de Iniciação Musical dá para trabalhar de DJ na cabine.');
  go(ID,160,150);
};

// ---------- bar ----------
var BAR=[['Cerveja gelada',800,function(){P.L=Math.min(100,P.L+beber('padaria',32));P.V-=1}],['Dose de pinga',500,function(){P.L=Math.min(100,P.L+beber('pinga',26));P.V-=2}],['Água gelada',300,function(){P.L=Math.max(0,P.L-6);P.V=Math.min(100,P.V+4)}]];
var barId=ID;
function abreBar(id){if(dlg||P.dead||mg.on||bagOpen)return;barId=id;bagMode='bbar';bagOpen=true;$('bag').hidden=false;$('mm').hidden=true;ui=true;renderBar('')}
function renderBar(m){
  var h='<div class="it"><b>'+(barId===ID?'Bar do Bailão':'Barraca da festa')+'</b><span>'+(m||'Gelada, baratinha e sem pressa.')+'</span><span>'+fm(money)+'</span></div>';
  BAR.forEach(function(b,i){h+='<div class="it"><span>'+b[0]+' · '+fm(b[1])+'</span><button class="b" data-j="bbar_'+i+'"'+(money<b[1]?' disabled':'')+'>Pedir</button></div>'});
  h+='<div class="it"><span>Procurando trabalho? Fala com '+(barId===ID?'o Marlon, o dono':'a Dona Zefa')+'.</span><button class="b" data-j="bbar_job">Pedir trabalho</button></div>';
  $('bag').innerHTML=h+'<div class="it"><button class="b" data-x="1">Sair</button></div>';
}
EXTR.bbar=function(){renderBar('')};
EXTH.bbar=function(j){if(j==='bbar_job'){var id=barId;toggleBag();return cabine(id)}var b=BAR[+j.slice(5)];if(!b||money<b[1])return;money-=b[1];b[2]();renderBar(b[0]+'. '+(typeof tolNote==='string'&&tolNote?tolNote:''))};

// ---------- cabine do DJ ----------
function cabine(id){
  if(dlg||P.dead||mg.on||bagOpen)return;
  var C=CFG[id],dj=id===ID?'Marlon':'Zefa';
  if(!docs.diplomaMus)return talk([['Você','Vocês precisam de DJ? Eu queria trabalhar.'],[dj,'Quem assume a cabine é gente que estudou. Aqui precisa do diploma de Iniciação Musical, do SEINAO.'],[dj,'Procura a escola no centro. Fazendo o curso, o '+(id===ID?'Marlon':'pessoal da festa')+' libera o set pra você.']]);
  if(NT.djNoite===noiteId())return talk([['Você','Dá pra assumir a cabine mais um pouco?'],[dj,'Hoje você já mandou o seu set. Volta amanhã, o povo ainda tá falando.']]);
  var h=hora();
  if(h>=2&&h<20)return talk([['Você','Dá pra tocar agora?'],[dj,'Já tá tarde: o set leva umas duas horas e a casa fecha às 4h. Vem mais cedo amanhã.']]);
  lembrar('dj_1','Bailão','Com o diploma de música, dá pra assumir a cabine do DJ no Bailão (segunda a sábado) e na festa da quadra (domingo), um set por noite, entre 20h e 2h. É jogo de ritmo, quanto mais acerta mais a pista enche.');
  talk([['Você','Eu tenho o diploma de Iniciação Musical. Tem vaga na cabine?'],[dj,'Tem mesmo. Então é seu.'],[dj,'Um set de uns 120 segundos. A pista enche quando acerta o tempo e esvazia quando erra. Pago '+fm(baseDj(id))+' mais as gorjetas.']],function(){
    NT.djNoite=noiteId();
    musicaIniciar({key:C.key,base:id===QD?DJ_BASE.map(function(v){return Math.round(v*1.2)}):DJ_BASE,tip:C.tip,titulo:C.titulo,intro:id===ID?'Bailão · cabine do DJ':'Festa da quadra · cabine do DJ',quem:C.quem,pos:id===ID?[236,90]:[590,230]});
  });
}
function baseDj(id){var q=NT[CFG[id].key]||0,b=id===QD?DJ_BASE.map(function(v){return Math.round(v*1.2)}):DJ_BASE;return b[q>=6?2:q>=3?1:0]}
window.djPagaBailao=function(){return baseDj(ID)};

// ---------- a casa fecha às 4h (a quadra também): todo mundo é mandado para a rua ----------
setInterval(function(){
  var id=sc===ID?sc:null;if(!id||mg.on||dlg||bagOpen||ui||P.dead)return;
  if(CFG[id].aberta())return;
  var s=CFG[id].saida();go(s[0],s[1],s[2]);say(id===ID?'O Bailão fechou. As luzes acenderam e o segurança foi mandando todo mundo embora.':'Acabou a festa da quadra. O som desligou e o povo foi saindo, cada um pro seu rumo.',6);
},800);

// ---------- fachada do Bailão (lote 142 x 70): quintal visto de cima + frente com telhado e letreiro ----------
window.bailaoFachada=function(r,night){
  var x=r[0],y=r[1],w=r[2],h=r[3],T=typeof t==='number'?t:0,on=window.bailaoAberto(),bt=Math.floor(T*4.27)%2,fy=y+h-46,dx=x+Math.round(w/2)-11,P=['#ff3da8','#9a4bff','#3de0ff','#e8c14a'];
  R('#00000038',x+1,y+h,w,2);
  // ---- quintal (visto de cima), comprimido para caber no lote ----
  var YH=h-44;
  R('#3a3842',x,y,w,YH);for(var gx=0;gx<w;gx+=12){R(((gx/12)|0)%2?'#403e48':'#36343e',x+gx,y+5,12,YH-5)}
  tijoloNu(x,y,w,5,31);R('#8a867c',x,y,w,2);                  // muro do fundo com capa de concreto
  tijoloNu(x,y,5,YH,17);tijoloNu(x+w-5,y,5,YH,23);R('#8a867c',x,y,1,YH);R('#8a867c',x+w-1,y,1,YH);
  // paredes do quintal com volume: sombra para dentro (altura do muro) e para fora, sobre o concreto da viela
  R('#00000050',x+5,y+5,w-10,3);R('#00000040',x+5,y+8,w-10,1);R('#00000050',x+5,y+5,1,YH-5);R('#00000050',x+w-6,y+5,1,YH-5);
  R('#00000045',x-2,y-2,w+4,2);R('#00000045',x-2,y,2,YH);R('#00000045',x+w,y,2,YH);
  R('#2a2832',x+4,y+YH-2,w-8,2);
  // pista de dança: círculos roxos no chão
  var pc=[[w/2+2,15,6],[w/2-10,14,3],[w/2+14,14,3]];
  pc.forEach(function(c,i){ga(on?(.5+.2*((bt+i)%2)):.25);for(var a=0;a<18;a++){var an=a/18*6.283;R(i%2?'#ff3da8':'#9a4bff',Math.round(x+c[0]+Math.cos(an)*c[2]),Math.round(y+c[1]+Math.sin(an)*c[2]*.6),1,1)}ga(1)});
  if(on){ga(.2);R('#9a4bff',x+w/2-16,y+10,24,10);ga(1)}
  // bar coberto à esquerda: telhado de zinco, prateleira, lâmpadas amarelas
  R('#2a2230',x+6,y+5,40,15);R('#3a2a22',x+6,y+5,40,1);
  for(var zs=0;zs<40;zs+=3){R(zs%6?'#8a7a6c':'#6a5a4e',x+6+zs,y+6,2,12)}
  R('#a8541a',x+6,y+18,40,2);R('#3a2a22',x+6,y+20,40,1);
  R('#14101a',x+10,y+8,32,3);for(var bq=0;bq<8;bq++)R(pk(['#3a8a3a','#c8a040','#d9372f','#cfd6d8'],bq),x+12+bq*4,y+8,2,3);
  for(var lm=0;lm<3;lm++){R('#e8c14a',x+12+lm*14,y+14,2,2);if(on){luzJ(x+13+lm*14,y+15,9,.22,1,'255,200,70')}}
  // mesas e cadeiras de plástico amarelas
  [[x+54,y+5],[x+w-60,y+21]].forEach(function(p){R('#00000040',p[0],p[1]+4,9,1);R('#e8c14a',p[0],p[1],8,4);R('#f4dc6a',p[0],p[1],8,1);R('#e8c14a',p[0]-3,p[1]+1,2,2);R('#e8c14a',p[0]+9,p[1]+1,2,2);R('#d9372f',p[0]+3,p[1]+2,1,1)});
  R('#3a2414',x+6,y+20,24,6);R('#1f6a40',x+8,y+21,20,4);R('#05030a',x+7,y+20,2,2);R('#05030a',x+27,y+20,2,2);R('#e8c14a',x+14,y+23,1,1);R('#fff',x+20,y+22,1,1); // sinuca
  // palco com treliça e refletores (direita), cabine do DJ e pilhas de caixas
  var sx=x+w-48;R('#2a2230',sx,y+7,40,13);R('#4a3c58',sx,y+7,40,2);R('#1a1420',sx,y+17,40,3);
  R('#6a6a74',sx+1,y+5,38,1);for(var tr=0;tr<38;tr+=4){R('#6a6a74',sx+1+tr,y+5,1,2);R('#8a8a94',sx+3+tr,y+6,1,1)}
  for(var sp=0;sp<4;sp++){R('#14101a',sx+4+sp*10,y+6,3,1);if(on){ga(.22);R(P[(sp+bt)%4],sx+2+sp*10,y+7,7,10);ga(1)}}
  R('#1a1424',sx+14,y+10,12,7);R('#0a0612',sx+15,y+13,10,4);R(P[0],sx+16,y+11,3,2);R(P[2],sx+21,y+11,3,2);
  R('#c9a07a',sx+19,y+8,2,2);R('#c43d6b',sx+18,y+9,4,1);
  for(var k=0;k<2;k++){var bx=k?sx+31:sx+1;R('#0a0810',bx,y+7,8,13);for(var q=0;q<3;q++){R('#1c1626',bx+1,y+8+q*4,6,3);R('#05030a',bx+3,y+9+q*4,2,1);if(on&&bt)R('#2a2236',bx+2,y+8+q*4,4,1)}}
  // caixa d'água azul
  R('#2a6ac8',x+47,y+11,6,9);R('#5a9ae8',x+47,y+11,6,2);R('#1a4a98',x+47,y+17,6,3);R('#8a867c',x+46,y+10,8,1);
  // fios de luz cruzando o quintal
  for(var f=0;f<w/5;f++){var ly=y+3+Math.round(Math.sin(f/(w/5)*Math.PI)*2);R('#1a1218',x+f*5,ly,5,1);R(on?pk(P,f+bt*(f%2)):'#5a4a5a',x+f*5+2,ly+1,1,1)}
  // ---- frente: telhado de zinco ondulado largo ----
  R('#00000050',x-2,fy+9,w+4,3);R('#6a5a4e',x-2,fy,w+4,9);
  for(var s=0;s<w+4;s+=3){R(s%6?'#9a8a7c':'#7a6a5e',x-2+s,fy,2,8);R('#a8541a',x-2+s,fy+5,1,2)}
  R('#3a2a22',x-2,fy+8,w+4,2);
  // parede de concreto e tijolo
  R('#6a665c',x,fy+10,w,32);tijoloNu(x,fy+10,w,32,7);tijoloNu(x+w-12,fy+10,12,32,19); // parede da frente toda de tijolo (não some no concreto da viela)
  R('#5a564c',x,y+h-4,w,4);R('#7a766c',x+12,fy+10,w-24,1);for(var c=0;c<5;c++){R('#4a463c',x+14+((c*27)%(w-40)),fy+24+(c%2)*6,6,2)}
  // letreiro: caixa preta com caixas de som, equalizador roxo e "BAILÃO" em neon
  var mx=x+14,mw=w-28,my=fy+11;
  R('#00000050',mx+1,my+15,mw,2);R('#0a0810',mx,my,mw,15);R('#2a1e34',mx,my,mw,1);R('#2a1e34',mx,my+14,mw,1);R('#9a4bff',mx,my+15,mw,1);
  for(var e=0;e<2;e++){var ex=e?mx+mw-11:mx+1;R('#12101a',ex,my+1,10,13);R('#05030a',ex+2,my+2,6,5);R('#2a2438',ex+3,my+3,4,3);R('#05030a',ex+3,my+9,4,3);if(on&&bt)R('#3a3256',ex+4,my+4,2,1)}
  for(var eq=0;eq<7;eq++){var eh=on?2+Math.round((Math.sin(T*7+eq*1.7)+1)*2.2):1;R(on?'#9a4bff':'#3a2a52',mx+14+eq*2,my+13-eh,1,eh);R(on?'#9a4bff':'#3a2a52',mx+mw-26+eq*2+0,my+13-eh,1,eh)}
  g.font='10px Pixelify Sans,monospace';var tx=mx+mw/2-20;
  if(on||night){var fl=on?(Math.sin(T*23)>.94?.55:1):.35;ga(.3*fl);g.fillStyle='#ff3da8';g.fillText('BAILÃO',tx-1,my+11,40);g.fillText('BAILÃO',tx+1,my+12,40);ga(fl);g.fillStyle='#ff6ac0';g.fillText('BAILÃO',tx,my+11,40);ga(.75*fl);g.fillStyle='#fff';g.fillText('BAILÃO',tx,my+10.5,40);ga(1)}
  else{g.fillStyle='#5a3a52';g.fillText('BAILÃO',tx,my+11,40)}
  if(on){ga(.12);R('#ff3da8',mx-4,my-3,mw+8,22);ga(1)}
  // lâmpadas nas pontas
  [x+5,x+w-8].forEach(function(lx){R('#3a3a44',lx,fy+13,3,1);R('#8a8a94',lx+1,fy+14,1,3);R(on?'#ffe08a':'#6a6a58',lx,fy+17,3,2);if(on)luzJ(lx+1,fy+18,12,.18,1,'255,220,120')});
  // bilheteria (janela com grade) à esquerda
  var by=y+h-25;R('#14110e',x+8,by,26,17);R('#2a2a32',x+9,by+1,24,15);R('#e8c14a',x+11,by+3,20,8);R('#a87a1a',x+11,by+3,20,1);
  for(var gr=0;gr<20;gr+=4)R('#2a2a32',x+12+gr,by+3,1,8);
  R('#e8e0d0',x+10,by-6,22,6);g.font='5px Pixelify Sans,monospace';g.fillStyle='#14110e';g.fillText('BILHETERIA',x+11,by-1,20);
  R('#e8e0d0',x+12,by+12,18,4);g.fillStyle='#a8323e';g.fillText('R$10 · 20h–4h',x+12.5,by+15.5,17);
  // cartaz do DJ e pichação "FUNK"
  R('#e8e0d0',x+w-34,by-1,12,16);R('#9a4bff',x+w-33,by,10,14);R('#ff3da8',x+w-32,by+1,8,5);R('#14110e',x+w-31,by+8,6,1);R('#14110e',x+w-31,by+10,4,1);
  g.font='7px Pixelify Sans,monospace';g.fillStyle='#3de0ff';g.fillText('FUNK',x+w-20,by+12,16);g.fillStyle='#14101c';g.fillText('FUNK',x+w-19,by+13,16);
  // porta dupla de ferro (centro = x + w/2)
  R('#14110e',dx-1,y+h-24,24,24);R('#4a4a54',dx,y+h-23,10,23);R('#4a4a54',dx+12,y+h-23,10,23);R('#2a2a32',dx,y+h-23,22,2);R('#2a2a32',dx+10,y+h-23,2,23);
  R('#c8329a',dx,y+h-13,22,1);R('#8a8a94',dx+8,y+h-10,1,3);R('#8a8a94',dx+13,y+h-10,1,3);
  R(on?'#ff3da8':'#5a3a52',dx+2,y+h-27,18,2);
  if(on){ga(.3);R('#ff3da8',dx-2,y+h-1,26,5);R('#9a4bff',dx+2,y+h+3,18,3);ga(1);luzJ(x+w/2,y+h-8,32,.22,1,'255,60,170')}
  // barreiras de ferro dos dois lados da porta
  [dx-9,dx+24].forEach(function(bx){R('#3a3a44',bx,y+h-5,8,1);R('#8a8a94',bx,y+h-6,8,1);R('#3a3a44',bx+1,y+h-5,1,5);R('#3a3a44',bx+6,y+h-5,1,5)});
  R('#6a665c',x,y+h-1,w,1);
  // domingo à noite: fechado, a festa é na quadra
  if(!on&&aNoite()&&dowNoite()===0){R('#e8e0d0',x+w/2-30,y+h-34,60,8);g.font='4px Pixelify Sans,monospace';g.fillStyle='#a8323e';g.fillText('FECHADO · FESTA NA QUADRA',x+w/2-29,y+h-28,58)}
};
// ---------- festa da quadra: acontece na própria quadra (sem trocar de cena) ----------
// Domingo, das 20h às 4h. A multidão só existe (e só bloqueia o caminho) quando o jogador está perto, antes de a quadra entrar na tela.
var QCROWD=[[631,287],[639,243],[549,289],[517,259],[556,265],[545,225],[606,266],[678,246],[540,244],[645,263],[500,245],[624,225],[666,262],[609,285],[567,249],[613,243],[570,286],[537,263],[565,225],[650,226],[626,268],[525,229]];
var QTALK=[[517,259],[645,263],[613,243]];
var QBARS=[[500,278,36,12],[644,278,36,12]];       // barracas de bebida (sólidas)
var QSOL=[[496,204,22,32],[662,204,22,32],[552,200,76,18]].concat(QBARS);
var QSPOT=[590,250];                                  // vão livre no meio da pista para dançar
var QF={ativo:false,sols:[]};
window.quadraNaFesta=function(){return QF.ativo};    // danca.js: pode dançar aqui?
function quadraPerto(){
  if(sc!=='favela'||!window.quadraAberta())return false;
  var c=CAMPO(),dx=Math.max(c[0]-P.x,0,P.x-(c[0]+c[2])),dy=Math.max(c[1]-P.y,0,P.y-(c[1]+c[3]));
  return Math.hypot(dx,dy)<190;
}
function quadraDentro(){var c=CAMPO();return sc==='favela'&&P.x>c[0]&&P.x<c[0]+c[2]&&P.y>c[1]&&P.y<c[1]+c[3]}
function quadraSolidos(on){
  var sol=SC.favela&&SC.favela.sol;if(!sol)return;
  if(on){
    if(!QF.sols.length){QSOL.forEach(function(r){QF.sols.push(r.slice())});QCROWD.forEach(function(d){QF.sols.push([d[0]-5,d[1]-4,10,5])})}
    QF.sols.forEach(function(r){if(sol.indexOf(r)<0)sol.push(r)}); // o mapa pode ser remontado: repõe se sumir
  }else if(QF.sols.length){QF.sols.forEach(function(r){var i=sol.indexOf(r);if(i>=0)sol.splice(i,1)})}
}
setInterval(function(){
  var on=quadraPerto();
  if(on!==QF.ativo){QF.ativo=on}
  quadraSolidos(on);
  if(on&&quadraDentro()&&typeof NT==='object'){NT.desc=NT.desc||{};if(!NT.desc.quadraF){NT.desc.quadraF=1;lembrarFesta()}}
  if(!on&&window.alcDanca&&alcDanca.on&&sc==='favela')alcDanca.para();
},200);
function lembrarFesta(){lembrar('quadra_festa','Festa da quadra','Aos domingos, das 20h às 4h, a quadra da favela vira festa: paredão, palco e bar, sem cobrar entrada. Dá pra dançar e, com o diploma de música, trabalhar de DJ pedindo no bar.')}
window.quadraFora=function(r,night){
  if(!QF.ativo||!window.quadraAberta())return;
  var T=typeof t==='number'?t:0,bt=T*4.27,bb=Math.floor(bt)%2,pal=['#ff3da8','#9a4bff','#3de0ff','#e8c14a'],x=r[0],y=r[1],w=r[2],h=r[3];
  // pista de dança no gramado: círculos roxos e rosa, pulsando
  [[QSPOT[0],QSPOT[1],40],[QSPOT[0],QSPOT[1],26],[QSPOT[0],QSPOT[1],13]].forEach(function(c,i){ga(.55+.2*((Math.floor(bt)+i)%2));for(var a=0;a<46;a++){var an=a/46*6.283;R(i%2?'#ff3da8':'#9a4bff',Math.round(c[0]+Math.cos(an)*c[2]*1.5),Math.round(c[1]+Math.sin(an)*c[2]*.55),1,1)}ga(1)});
  ga(.16);R('#9a4bff',QSPOT[0]-48,QSPOT[1]-14,96,28);ga(1);
  // palco com treliça no fundo (norte) e a cabine do DJ
  var sx=552,sy=200;R('#00000040',sx,sy+18,76,3);R('#2a2230',sx,sy,76,18);R('#4a3c58',sx,sy,76,2);R('#1a1420',sx,sy+12,76,6);R(pal[bb?0:1],sx,sy+16,76,1);
  R('#6a6a74',sx+1,sy-3,74,1);for(var tr=0;tr<74;tr+=4){R('#6a6a74',sx+1+tr,sy-3,1,3);R('#8a8a94',sx+3+tr,sy-2,1,1)}
  for(var sp=0;sp<6;sp++){R('#14101a',sx+6+sp*12,sy-2,3,2);ga(.2);R(pal[(sp+bb)%4],sx+4+sp*12,sy,8,16);ga(1)}
  R('#1a1424',sx+28,sy+4,20,10);R('#0a0612',sx+30,sy+8,16,6);R(pal[0],sx+31,sy+5,4,2);R(pal[2],sx+38,sy+5,4,2);
  person(sx+38,sy+4,{h:'#1a1210',s:'#c9a07a',b:pal[0],l:'#1a1a24'},bb);R('#1a1a24',sx+32,sy-6,12,2);
  // paredões de caixas nos dois lados
  caixa(496,204,22,32,bb,1);caixa(662,204,22,32,bb,1);
  // barracas de bebida nos cantos de baixo
  QBARS.forEach(function(q,i){var tc=i?['#2a9a6a','#1a7a4a']:['#d9372f','#a8231f'];
    R('#00000040',q[0],q[1]+q[3],q[2],2);R('#6a5a4a',q[0],q[1]+2,q[2],q[3]-2);R('#8a7a6a',q[0],q[1]+2,q[2],2);
    for(var tz=0;tz<q[2];tz+=6)R(tz%12?tc[0]:'#e8e0d0',q[0]+tz,q[1]-5,6,5);R(tc[1],q[0],q[1],q[2],1);
    for(var cc=0;cc<5;cc++)R(pk(['#d9372f','#e8c14a','#cfd6d8','#3a8a3a'],cc+i),q[0]+4+cc*6,q[1]+3,3,4);
    person(q[0]+q[2]/2,q[1]+3,{h:'#1a1210',s:'#c9a07a',b:i?'#e8c14a':'#3a3a44',l:'#1a1a24'},0)});
  // multidão (cada um no seu tempo), de trás pra frente
  QCROWD.map(function(d,i){return [d,i]}).sort(function(a,b){return a[0][1]-b[0][1]}).forEach(function(q){dep(q[0][1],function(){pessoa(q[0][0],q[0][1],q[1],bt,1)})});
  // fios de luz cruzando a quadra
  for(var ln=0;ln<2;ln++)for(var f=0;f<w/5;f++){var fy=y+6+ln*14+Math.round(Math.sin(f/(w/5)*Math.PI)*4);R('#14101c',x+f*5,fy,5,1);R(pk([pal[0],pal[1],pal[3],pal[2]],f+ln+(bb&&f%2?1:0)),x+f*5+2,fy+1,2,2)}
  // luzes e feixes
  for(var bm=0;bm<5;bm++){var ph=Math.sin(T*1.9+bm*1.2);ga(.1+.06*Math.abs(ph));for(var j=0;j<10;j++)R(pal[bm%3],Math.round(x+60+bm*20+ph*j*4)-3,y+10+j*7,5+j,7);ga(1)}
  luzJ(sx+14,sy+10,70,.28,.8,'255,60,170');luzJ(sx+62,sy+10,70,.28,.8,'160,80,255');luzJ(QSPOT[0],QSPOT[1],70,.16,1,'61,224,255');
  if(bb)luzJ(sx+38,sy+8,34,.12,1,'255,255,255');
};
// interações da festa (só enquanto ela está rolando e o jogador está perto)
(function(){
  var vis=function(){return !QF.ativo};
  QBARS.forEach(function(q){OBS.favela.push({x:q[0]+q[2]/2,y:q[1]+q[3]+6,my:-14,r:22,hide:vis,f:function(){abreBar(QD)}})});
  OBS.favela.push({x:QSPOT[0],y:QSPOT[1],my:-18,r:20,hide:function(){return !QF.ativo||(window.alcDanca&&alcDanca.on)},f:function(){
    if(dlg||P.dead||ui)return;say('Você se joga na pista.',2.5);if(window.alcDanca)alcDanca.comeca();
  }});
  [CONV,CONV2,CONV3].forEach(function(cv,i){var d=QTALK[i];OBS.favela.push({x:d[0],y:d[1],my:-14,r:14,hide:vis,f:function(){if(!dlg)talk(cv)}})});
})();

// ---------- desenho dos interiores (a céu aberto) ----------
// ---- profundidade local: quem está mais perto da câmera (y maior) que o jogador é desenhado depois dele ----
var FILA=[];
function dep(y,fn){if(P&&y>P.y+3){if(FILA.length>80)FILA=[];FILA.push(fn)}else fn()}
var dsBF=drawSparks;
drawSparks=function(){
  dsBF.apply(this,arguments);
  if(FILA.length){var q=FILA;FILA=[];try{ga(1);q.forEach(function(f){f()})}catch(e){console.error(e)}ga(1)}
};
function caixa(x,y,w,h,p,ac){ // torre de som: caixas pretas com cones que pulsam no grave
  R('#06040a',x,y,w,h);R('#1a1424',x,y,w,1);
  var cols=Math.max(1,Math.floor(w/16)),rows=Math.max(1,Math.floor(h/12)),cw=Math.floor(w/cols),ch=Math.floor(h/rows);
  for(var r=0;r<rows;r++)for(var c=0;c<cols;c++){
    var X=x+c*cw,Y=y+r*ch;R('#12101a',X+1,Y+1,cw-2,ch-2);R('#1e1a2a',X+1,Y+1,cw-2,1);
    var rr=2+((p+r+c)%2)*(ac?1:0),mx=X+cw/2,my=Y+ch/2+1;
    R('#2a2438',Math.round(mx-rr-1),Math.round(my-rr-1),rr*2+2,rr*2+2);R('#05030a',Math.round(mx-rr),Math.round(my-rr),rr*2,rr*2);R('#3a3450',Math.round(mx-1),Math.round(my-1),2,2);
    if(c===0&&r%2===0){R('#3a3a44',X+2,Y+2,1,1)}
  }
}
function pessoa(x,y,i,bt,anim){
  var cl=[['#2a1e14','#c9a07a','#9a4bff'],['#6a4a30','#d9b08a','#ff3da8'],['#d9cfc0','#c9a07a','#3de0ff'],['#3a2a1a','#b8906a','#e8c14a'],['#1a1210','#8a6a4a','#e8e0d0'],['#8a6a44','#c9a07a','#3a9a5a'],['#2a1810','#d9b08a','#d9372f']][i%7];
  var cc={h:cl[0],s:cl[1],b:cl[2],l:'#1a1a24',k:i};
  if(!anim){person(x,y,cc,0);return}
  var T=typeof t==='number'?t:0,ph=T*(5.5+(i%5)*.7)+i*1.7,bob=Math.sin(ph)>0?1:0,up=Math.sin(ph*.5+i)>0?3:0;  // cada um no seu tempo, como na Eclipse
  R('#00000040',x-5,y,10,2);
  person(x,y-bob,cc,0,i%3!==0);
  var pl=window.alcDiv?alcDiv.pele(cc):cl[1];
  R(pl,x-7,y-11-up,2,5);R(pl,x+5,y-11-(3-up),2,5);
}
function mesaPlastico(tx,ty,bt,i){
  R('#00000040',tx-1,ty+8,18,2);R('#b8b4a8',tx+1,ty+6,2,4);R('#b8b4a8',tx+13,ty+6,2,4);R('#ddd9cc',tx,ty,16,8);R('#eeeade',tx,ty,16,1);R('#d9372f',tx+5,ty+2,2,3);R('#cfd6d8',tx+10,ty+2,2,3);
  R('#a83a3a',tx-8,ty+4,3,4);R('#a83a3a',tx+21,ty+4,3,4);pessoa(tx-8,ty+8,i+2,bt,0);pessoa(tx+24,ty+8,i+5,bt,0);
}
function desenhaB(){
  var T=typeof t==='number'?t:0,bt=T*4.27,bb=Math.floor(bt)%2,S=29,pal=['#ff3da8','#9a4bff','#3de0ff','#e8c14a'],W=320;
  R('#05030a',0,0,W,176);
  for(var y=8;y<46;y++){var k=(y-8)/38;R(k<.5?'#0a0818':k<.8?'#150c28':'#26103a',8,y,W-16,1)}
  for(var s=0;s<36;s++)if(rhs(s,S)>.35)R(rhs(s,S+3)>.8?'#fff6d0':'#8a8ab0',10+((s*53)%296),9+((s*17)%26),1,1);
  R('#fff6d0',280,14,5,5);R('#0a0818',282,14,4,5);
  for(var b=0;b<16;b++){var bx=8+b*19,bh=10+((b*37+S)%14);R('#0a0610',bx,46-bh,18,bh);R('#14101c',bx,46-bh,18,1);if(b%2===0)R('#6a1a4a',bx+3,46-bh+4,2,2);if(b%3===1)R('#3a2a6a',bx+10,46-bh+7,2,2)}
  for(var ln=0;ln<2;ln++)for(var f=0;f<30;f++){var fx=10+f*10,fy=20+ln*8+Math.round(Math.sin(f/29*Math.PI)*5);R('#14101c',fx,fy,10,1);R(pk([pal[0],pal[1],pal[2]],f+ln+(bb&&f%2?1:0)),fx+4,fy+1,2,2)}
  // muros de tijolo e zinco
  tijoloNu(8,44,W-16,26,S);R('#14101c',8,68,W-16,2);R('#3a3a44',8,66,W-16,3);
  for(var m=0;m<2;m++){var wx=m?W-14:8;R('#5a4a40',wx,44,6,120);for(var yy=44;yy<164;yy+=3){R(yy%6?'#8a7a6c':'#6a5a4e',wx,yy,6,2)}R('#a8541a',wx+1,60+m*20,2,10);R('#a8541a',wx+3,110+m*8,2,8)}
  R('#2a2a32',8,160,W-16,6);tijoloNu(8,160,138,6,S+5);tijoloNu(174,160,138,6,S+9);
  // chão de concreto rachado
  R('#3e3c44',14,70,W-28,90);
  for(var gy=70,r=0;gy<160;gy+=10,r++)for(var gx=14;gx<W-14;gx+=36+((r*11)%12)){var v=rhs(gx+r*5,gy+S);R(v<.33?'#444250':v<.66?'#3a3846':'#484654',gx,gy,Math.min(35,W-14-gx),10);R('#2a2832',gx,gy,1,10);R('#2a2832',gx,gy+9,Math.min(35,W-14-gx),1)}
  // pista: círculos roxos e rosa no chão, pulsando
  [[196,128,42,.3],[196,128,28,.5],[196,128,14,.8]].forEach(function(c,i){ga(.5+.2*((Math.floor(bt)+i)%2));for(var a=0;a<44;a++){var an=a/44*6.283;R(i%2?'#ff3da8':'#9a4bff',Math.round(c[0]+Math.cos(an)*c[2]*1.5),Math.round(c[1]+Math.sin(an)*c[2]*.55),1,1)}ga(1)});
  ga(.14);R('#9a4bff',150,108,92,40);ga(1);
  // ---- bar coberto (pedir trabalho aqui) ----
  R('#00000040',98,96,72,3);R('#2a2230',98,48,72,10);for(var zs=0;zs<72;zs+=3)R(zs%6?'#8a7a6c':'#6a5a4e',98+zs,48,2,8);R('#a8541a',98,56,72,3);R('#3a2a22',98,59,72,1);
  R('#14101a',102,62,64,10);for(var bq=0;bq<14;bq++)R(pk(['#3a8a3a','#c8a040','#d9372f','#cfd6d8','#5a7a2a'],bq),104+bq*4.5|0,63,3,8);
  R('#6a5a4a',98,78,72,18);R('#8a7a6a',98,76,72,3);R('#3a2a22',98,94,72,2);R('#4a3a2c',100,82,68,10);
  for(var ps=0;ps<2;ps++)R('#6a5a4a',98+ps*69,58,3,20);
  R(bb?'#ffcf3a':'#ff9a2a',110,59,44,2);if(true)luzJ(132,62,36,.2,1,'255,200,70');
  person(133,76,{h:'#1a1210',s:'#b8906a',b:'#3a3a44',l:'#1a1a24'},0);R('#8a8a94',128,70,8,1);
  R('#e8e0d0',122,40,22,7);g.font='5px Pixelify Sans,monospace';g.fillStyle='#a8323e';g.fillText('BAR',129,45.5,14);
  // ---- sinuca e mesas (lado esquerdo, o que dá pra ver da rua) ----
  R('#00000050',16,120,66,3);R('#3a2414',16,98,64,22);R('#5a3a22',17,99,62,1);R('#1f6a40',20,102,56,14);R('#2a7a4a',20,102,56,2);
  [[20,102],[48,102],[75,102],[20,114],[48,114],[75,114]].forEach(function(p){R('#05030a',p[0]-1,p[1]-1,3,3)});
  [['#e8c14a',30,108],['#d9372f',36,110],['#3a6fc0',42,106],['#fff',58,108],['#1a1a1a',50,111],['#3a9a5a',64,107]].forEach(function(b){R(b[0],b[1],2,2)});
  R('#c9a07a',24,112,22,1);R('#3a2414',45,112,3,1);
  ga(.15);R('#9fe8b4',20,100,56,18);ga(1);luzJ(48,106,40,.14,1,'120,255,170');
  R('#0a0810',26,52,40,12);R('#2a1e34',26,52,40,1);g.font='7px Pixelify Sans,monospace';g.fillStyle='#3de0ff';g.fillText('SINUCA',29,61,34);ga(.4);g.fillStyle='#fff';g.fillText('SINUCA',29,60.5,34);ga(1);
  for(var ck=0;ck<4;ck++){R('#8a6a44',70+ck*5,50,2,14);R('#c9a07a',70+ck*5,50,2,2)}
  MESAS.forEach(function(m,i){dep(m[1]+8,function(){mesaPlastico(m[0],m[1],bt,i)})});
  SINQ.forEach(function(q,i){dep(q.y,function(){R('#00000040',q.x-5,q.y,10,2);person(q.x,q.y,Object.assign({k:q.x+','+q.y},q.c),Math.floor(T*1.2+q.x)%2);var a=i?-1:1;for(var k=0;k<10;k++)R('#c8a050',q.x+(i?-5-k:5+k),q.y-6+Math.floor(k*.5*a*-1+k*.5),1,1);R('#3a2a1a',q.x+(i?-6:5),q.y-6,1,1)})});
  // ---- palco, cabine e paredão ----
  ga(.4);R('#000',200,80,72,4);ga(1);
  R('#2a2230',200,62,72,18);R('#4a3c58',200,62,72,2);R('#1a1420',200,74,72,6);R(pal[bb?0:1],200,78,72,1);
  R('#1a1424',220,56,32,14);R('#2e2440',220,56,32,2);R('#0a0612',222,62,28,8);
  R(pal[0],224,58,6,3);R(pal[2],235,58,6,3);R(pal[1],246,58,4,3);for(var kn=0;kn<4;kn++)R('#fff',225+kn*2,60,1,1);
  person(236,60,{h:'#1a1210',s:'#c9a07a',b:pal[0],l:'#1a1a24'},bb);R('#1a1a24',230,50,12,2);R('#3a3a44',229,52,3,3);R('#3a3a44',240,52,3,3);
  caixa(172,52,24,48,bb,1);caixa(276,52,36,48,bb,1);
  // ---- dançarinos: posições fixas, cada um no seu tempo, como na Eclipse ----
  DANC.map(function(d,i){return [d,i]}).sort(function(a,b){return a[0][1]-b[0][1]}).forEach(function(q){dep(q[0][1],function(){pessoa(q[0][0],q[0][1],q[1],bt,1)})});
  for(var c=0;c<10;c++){var cx=20+((c*61+S)%280),cy=90+((c*29)%64);R(pk(['#d9372f','#cfd6d8','#e8c14a'],c),cx,cy,2,2)}
  // portão (saída)
  R('#14101c',146,158,28,8);R('#4a4a54',148,160,24,6);R('#c8329a',148,162,24,1);R('#8a8a94',168,163,1,2);
  // luzes coloridas
  for(var bm=0;bm<6;bm++){var ph=Math.sin(T*1.9+bm*1.2),bx2=150+bm*18;ga(.1+.06*Math.abs(ph));for(var j=0;j<12;j++)R(pal[bm%3],Math.round(bx2+ph*(j*4))-3,48+j*6,5+j,6);ga(1)}
  luzJ(204,70,70,.28,.8,'255,60,170');luzJ(268,70,70,.28,.8,'160,80,255');luzJ(196,128,70,.14,1,'61,224,255');
  if(bb)luzJ(236,64,36,.12,1,'255,255,255');
  for(var vi=0;vi<7;vi++){ga(.06);R('#05030a',8,44,6+vi*4,122);R('#05030a',W-8-6-vi*4,44,6+vi*4,122);R('#05030a',8,166-vi*3,W-16,3+vi*3)}ga(1);
}
})();
