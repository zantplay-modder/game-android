// ================= BOTECO DO ZÉ · interior (favela) =================
// Bar de favela, aberto 24h. Bebida em aberto, mesas de plástico, TV velha. Enche aos poucos com a noite: de dia é o horário mais vazio.
(function(){
'use strict';
var ID='botC',N='Zé';
function t0(){return typeof t==='number'?t:0}
var BASE=[[56,62,128,18],[12,44,36,16],[196,46,30,12],[166,98,40,16],[166,128,40,16],[16,108,64,34]]; // balcão, freezer, engradados, 2 mesas e a sinuca
SC[ID]={w:240,x0:10,x1:230,y0:56,y1:156,sol:BASE.slice()};
ABRE[ID]=function(h){return true};
FECH[ID]='O Boteco do Zé está fechado.';
// ---------- lotação pela hora: vazio de dia, enchendo até a madrugada ----------
function lotacao(){
  var h=typeof hora==='function'?hora():12;
  if(h>=0&&h<3)return 8;if(h>=3&&h<5)return 5;if(h>=5&&h<7)return 2;if(h>=7&&h<12)return 1;
  if(h>=12&&h<17)return 2;if(h>=17&&h<19)return 3;if(h>=19&&h<21)return 5;if(h>=21)return 7;return 2;
}
var FREG=[
 {x:84,y:90,n:'Cabeção',c:{h:'#1a1410',s:'#a8744e',b:'#5a6a3a',l:'#2a2a30'},f:['Bebo aqui desde antes de ter asfalto na rua. O Zé sabe a minha conta de cabeça.','Pinga é remédio. Só muda a dose.']},
 {x:48,y:104,n:'Nando',sinuca:true,c:{h:'#1a1a1e',s:'#b8946a',b:'#5a3a5a',l:'#2a2a30'},f:['Aposto uma rodada: se eu errar essa, eu pago.','Madrugada é o melhor horário. O barulho some e sobra o taco.']},
 {x:48,y:152,n:'Gordo',sinuca:true,c:{h:'#3a2a1a',s:'#c9a07a',b:'#2a2a30',l:'#4a4a52'},f:['Essa mesa tem um desnível. Quem conhece joga a favor, quem não conhece paga a rodada.','Esse boteco não fecha. Quem fecha é a gente, quando cai.']},
 {x:164,y:90,n:'Lúcio',c:{h:'#4a3a2a',s:'#c9a07a',b:'#8a3a30',l:'#2a2a30'},f:['Dia fraco hoje. De noite isso aqui lota e ninguém escuta ninguém.','Se o Zé disser que o caderno tá cheio, ele não tá mentindo.']},
 {x:172,y:96,n:'Rita',c:{h:'#2a1a14',s:'#8a5a3a',b:'#c8a030',l:'#3a3a48'},f:['Trabalho o dia inteiro pra gastar a noite aqui. Sinto que é um bom negócio.','A cerveja do Zé é quente de propósito. Pra gente conversar mais.']},
 {x:198,y:96,n:'Jair',c:{h:'#8a8a84',s:'#b8946a',b:'#3a4a6a',l:'#2a2a30'},f:['Dominó é o único jogo em que eu ganho. Por isso só jogo dominó.','Aqui ninguém pergunta de onde você veio. Só se você paga a rodada.']},
 {x:172,y:126,n:'Zequinha',c:{h:'#5a2a1a',s:'#d0a078',b:'#2a6a6a',l:'#2a2a30'},f:['Só mais uma, e eu vou pra casa. Há três horas eu falo isso.','A TV pegou o jogo de ontem. Eu vi ontem. Vou ver de novo.']},
 {x:198,y:126,n:'Bete',c:{h:'#a8a8a0',s:'#8a5a3a',b:'#a8323e',l:'#3a3a48'},f:['Vendo bala no sinal e gasto no Zé. A conta fecha, de um jeito torto.','Moço, tem trocado? Brincadeira. Sente aí e escuta.']}
];
function visiveis(){var n=lotacao();return FREG.slice(0,n)}
Object.defineProperty(SC[ID],'sol',{configurable:true,get:function(){var s=BASE.slice(),v=visiveis();for(var i=0;i<v.length;i++)s.push([v[i].x-5,v[i].y-3,10,5]);return s}});
// ---------- cardápio: levar na mochila ou beber em aberto no balcão ----------
LOJAR.boteco={nome:'Boteco do Zé',fala:'Fala, freguês! Aqui é bebida gelada e conversa fiada. Fiado, só no céu.',itens:[
  {n:'Cerveja gelada (beber aqui)',p:500,l:32,v:1},
  {n:'Dose de pinga (beber aqui)',p:300,l:40,v:2},
  {n:'Cerveja gelada (levar)',p:550,k:'cerveja'},
  {n:'Dose de pinga (levar)',p:350,k:'pinga'},
  {n:'Vodca barata',p:700,k:'vodca'},
  {n:'Cigarro avulso',p:120,k:'cigarro'},
  {n:'Torresmo',p:400,k:'torresmo'},
  {n:'Pastel de carne',p:600,k:'pastel'},
  {n:'Ovo cozido do pote',p:200,k:'ovo'}]};
function falaZe(){
  if(dlg||P.dead)return;
  if(!NT.botVis){
    NT.botVis=1;
    lembrar('bot1',N,'O Boteco do Zé, na favela, fica aberto o dia todo e a noite toda. Bebida no balcão com o Zé, e o bar vai enchendo com a madrugada. Fiado, só no céu.');
    return talk([[N,'Entra, entra. Sem porta, sem hora e sem fiado.'],[N,'De dia é só eu e a TV. De noite, é só barulho. Escolhe o seu horário.']],function(){abrirLoja('boteco')});
  }
  abrirLoja('boteco');
}
OBS[ID]=[{x:120,y:78,my:-30,r:34,f:falaZe}];
FREG.forEach(function(q,i){OBS[ID].push({x:q.x,y:q.y,my:-24,r:18,hide:function(){return i>=lotacao()},f:function(){window.falaFreg&&window.falaFreg(q)}})});
OBS[ID].push({x:128,y:160,f:function(){var p=FAVDBG.portas().bote;go('favela',p[0],p[1]+4)}});
(function(){var p=FAVDBG.portas().bote;for(var i=0;i<OBS.favela.length;i++){var o=OBS.favela[i];if(o.x===p[0]&&o.y===p[1]){o.f=function(){entrar(ID,128,148)};break}}})();
{var goO=go;go=function(s,x,y){var r=goO.apply(this,arguments);if(s===ID&&prim(ID))say('Boteco do Zé: cheiro de cerveja derramada e de cigarro. A TV passa um jogo que ninguém está vendo.',5);return r}}
// ---------- desenho ----------
function mancha(x,y,w,h,cor,a){g.globalAlpha=a*.5;R(cor,x,y,w,h);g.globalAlpha=a*.6;R(cor,x+1,y+1,w-2,h-2);g.globalAlpha=a;R(cor,x+2,y+2,Math.max(1,w-4),Math.max(1,h-4));g.globalAlpha=1}
function tijolo(x,y,w,h){R('#8a3a28',x,y,w,h);for(var yy=0;yy<h;yy+=3){R('#5a2218',x,y+yy,w,1);for(var xx=(yy/3%2)*3;xx<w;xx+=6)R('#5a2218',x+xx,y+yy,1,3)}}
function garrafaMesa(x,y,c){R(c,x,y+2,2,5);R(c,x,y,1,3);R('#ffffff50',x,y+3,1,3)}
function mesa(mx,my,n){
  R('#00000030',mx+1,my+16,42,3);
  R('#b8302a',mx,my,40,14);R('#d8483a',mx,my,40,2);R('#7a1a14',mx,my+13,40,1);R('#c43a30',mx+2,my+2,36,10);
  R('#e8e4d8',mx+6,my+5,6,1);R('#e8e4d8',mx+28,my+8,6,1);
  R('#7a1a14',mx+3,my+14,2,3);R('#7a1a14',mx+35,my+14,2,3);
  var gs=['#3a8a3a','#7a4a1a','#d8a840','#3a8a3a','#7a4a1a'];
  for(var i=0;i<Math.min(5,1+n);i++)garrafaMesa(mx+6+i*6,my+3,gs[i]);
  R('#f0f0e8',mx+30,my+4,3,4);R('#c8c8c0',mx+30,my+4,3,1);
  for(var cx of [mx-5,mx+41]){R('#e8e4d8',cx,my+1,4,10);R('#f4f0e8',cx,my+1,4,1);R('#b8b4a8',cx,my+11,4,1)}
}
function sinuca(){ // mesa de sinuca no lado esquerdo, com luz verde por cima e tacos dos jogadores
  var x=16,y=108;
  R('#00000038',x+2,y+34,64,3);
  R('#3a2210',x,y,64,34);R('#5a3a1c',x,y,64,2);R('#2a1608',x,y+32,64,2);
  R('#2f6a46',x+4,y+4,56,26);R('#3a7a54',x+4,y+4,56,2);R('#245a38',x+4,y+28,56,2);
  mancha(x+14,y+12,12,6,'#1a3a24',.35);mancha(x+40,y+18,10,5,'#8a7a3a',.18);
  for(var p of [[x+1,y+1],[x+31,y],[x+59,y+1],[x+1,y+30],[x+31,y+31],[x+59,y+30]]){R('#0a0806',p[0],p[1],4,3)}
  R('#f4f4ec',x+14,y+16,3,3);R('#e8e8e0',x+14,y+16,1,1);
  var bc=['#c83a3a','#e8c030','#3a6ac8','#c83a3a','#e8c030','#3a6ac8','#c8302a','#2a2a30'];
  for(var i=0;i<8;i++){var cx=x+38+Math.floor(i/3)*3,cy=y+14+(i%3)*3-(Math.floor(i/3)%2);R(bc[i],cx,cy,2,2)}
  R('#c8a060',x+4,y+36,1,1);
  R('#c8a050',x-6,y+6,1,28);R('#3a2a1a',x-6,y+6,1,3);R('#c8a050',x+68,y+2,1,28);R('#3a2a1a',x+68,y+28,1,3); // tacos encostados
}
function drawBot(){
  var T=t0(),hs=function(a,b){return rhs(a|0,b|0)},n=lotacao(),vis=FREG.slice(0,n);
  var fl=.96+.04*Math.sin(T*7)*Math.sin(T*2.3),neon=Math.sin(T*3.3)>-.88;
  // ---- piso: cimento queimado verde-acinzentado, liso, com manchas largas
  for(var y=56;y<176;y+=16)for(var x=0;x<240;x+=16)R(((x+y)/16)%2?'#7c8076':'#767a70',x,y,16,16);
  for(var yy=56;yy<176;yy+=16)R('#5e6258',0,yy,240,1);for(var xx=0;xx<240;xx+=16)R('#5e6258',xx,56,1,120);
  mancha(70,84,50,20,'#3a3a2c',.16);mancha(10,118,36,18,'#3a3a2c',.14);mancha(176,130,40,16,'#3a3a2c',.14);mancha(100,146,40,12,'#4a4a3c',.14);mancha(186,72,30,12,'#3a3a2c',.12);
  mancha(22,92,22,10,'#8a7a3a',.12);mancha(150,98,18,8,'#8a7a3a',.12);                                  // cerveja derramada
  R('#5e6258',90,120,6,1);R('#5e6258',95,121,1,6);R('#5e6258',200,100,1,7);R('#5e6258',201,106,4,1);
  // ---- parede: azul-petróleo desbotado com reboco caído
  R('#5f8f8a',0,0,240,52);R('#78a8a0',0,0,240,3);R('#4a766f',0,3,240,1);R('#3f5f5a',0,40,240,12);R('#2a4642',0,40,240,1);
  for(var i=0;i<6;i++){var px=[10,64,118,160,206,38][i],py=[6,12,8,26,14,28][i];R('#cfc5a4',px,py,12,8);R('#b8ae8e',px,py+7,12,1)}
  tijolo(0,30,8,10);tijolo(232,34,8,10);
  R('#2a4642',0,50,240,2);R('#3a362e',0,52,240,4);R('#6a665c',0,52,240,1);
  // ---- neon "CERVEJA" e cardápio pintado
  R('#2a1a14',20,8,46,14);R(neon?'#ff5a4a':'#6a2a24',24,12,38,2);g.font='8px Pixelify Sans,monospace';g.textAlign='center';g.fillStyle=neon?'#ff7a6a':'#7a3a32';g.fillText('CERVEJA',43,19,40);g.textAlign='left';
  R('#e8e0c8',150,6,30,24);R('#b8321f',152,8,26,3);for(var k=0;k<4;k++){R('#3a3020',153,14+k*4,16,1);R('#3a3020',172,14+k*4,5,1)}
  R('#f0e8d0',188,24,22,8);R('#3a3020',190,26,18,1);R('#3a3020',190,29,12,1);                         // aviso escrito à mão
  // ---- TV velha no canto, brilhando
  R('#1a1a1e',212,8,22,17);R('#2a2a30',214,10,18,13);R(Math.floor(T*2)%3?'#6a8a9a':'#aac0c8',215,11,16,11);R('#3a4a52',215,11,16,2);R('#8a8e94',220,25,8,2);R('#1a1a1e',222,4,1,4);R('#1a1a1e',226,3,1,5);
  // ---- prateleiras atrás do balcão: garrafas sem rótulo e garrafão com torneira
  R('#4a3220',66,20,108,3);R('#6a4a2c',66,20,108,1);R('#4a3220',66,32,108,3);R('#6a4a2c',66,32,108,1);R('#4a3220',66,44,108,3);R('#6a4a2c',66,44,108,1);
  for(var q=0;q<17;q++){var c=['#7a4a1a','#3a8a3a','#e8e0c0','#c8423a','#3a8fc0','#d8a840'][q%6];R(c,70+q*6,12,3,8);R('#ffffff50',70+q*6,12,1,5);R(c,70+q*6,24,3,8);R('#ffffff50',70+q*6,24,1,5)}
  R('#c8a050',68,35,10,9);R('#e0b860',68,35,3,9);R('#7a5a20',70,31,6,4);R('#8a8e94',77,42,3,2);R('#d8a840',134,36,16,8);R('#f0c860',134,36,16,2);   // garrafão de pinga
  R('#a8323e',152,38,9,6);R('#e8e0d0',156,34,4,4);                                                  // lata e pote
  // ---- freezer de bar (esquerda) e engradados
  R('#00000030',12,58,38,3);R('#b83a3a',12,44,36,14);R('#d85a5a',12,44,36,2);R('#7a1a1a',12,56,36,2);R('#a8c4d4',14,46,32,6);R('#c8dce6',14,46,32,1);R('#3a6a8a',15,48,30,3);R('#8a8e94',12,52,36,1);
  R('#e8e4d8',18,53,6,2);R('#e8c14a',30,53,8,2);
  R('#00000030',196,58,30,2);R('#b83a2a',196,46,14,12);R('#d85a42',196,46,14,2);R('#e8b82a',211,46,15,12);R('#f0cc48',211,46,15,2);R('#7a1a14',196,52,14,1);R('#a8801a',211,52,15,1);
  // ---- balcão de madeira e cimento
  R('#00000038',58,80,128,4);R('#3a2a1c',56,62,128,18);R('#8a5a30',56,62,128,5);R('#a87a42',56,62,128,1);R('#5a3a20',56,67,128,13);R('#b8321f',56,70,128,3);R('#7a2018',56,73,128,1);
  mancha(90,63,6,3,'#4a2a18',.4);mancha(130,63,8,3,'#4a2a18',.4);
  for(var kk=0;kk<128;kk+=16)R('#3a2a1c',56+kk,73,1,7);
  // em cima do balcão: caixa de dinheiro, copos, pote de ovos, prato de torresmo, rádio
  R('#3a3a42',146,54,16,9);R('#6a6e76',146,54,16,2);R('#c8c040',150,57,4,2);
  R('#e8e4d8',74,58,3,4);R('#c8c4b8',74,58,3,1);R('#e8e4d8',80,58,3,4);R('#c8c4b8',80,58,3,1);
  R('#c8dce6',100,54,10,8);R('#d8c8a0',101,57,2,3);R('#d8c8a0',104,58,2,3);R('#6a4a2c',100,52,10,3);
  R('#c8c4b8',120,60,12,2);R('#8a5a22',122,58,3,2);R('#8a5a22',126,58,3,2);
  R('#3a2a1c',168,56,10,6);R('#8a8e94',169,57,5,4);R('#c8c8d0',177,52,1,5);
  // ---- clientes em pé no balcão e atrás das mesas (aparecem conforme a lotação)
  vis.forEach(function(q){if(q.y<145)person(q.x,q.y,Object.assign({k:q.x+','+q.y},q.c),Math.floor(T*1.2+q.x)%2,false)});
  // ---- Zé: regata, pano no ombro
  person(120,60,{h:'#1a1410',s:'#a8744e',b:'#d8d4c8',l:'#3a3a48'},Math.floor(T*1.2)%2,false);R('#a8323e',113,47,4,3);
  // ---- mesas de plástico com garrafas (mais garrafas quanto mais gente)
  mesa(166,98,Math.min(5,Math.max(0,n-4)));mesa(166,128,Math.min(5,Math.max(0,n-6)));sinuca();
  vis.forEach(function(q){if(q.y>=145)person(q.x,q.y,Object.assign({k:q.x+','+q.y},q.c),Math.floor(T*1.2+q.x)%2,false)}); // quem está embaixo da sinuca aparece na frente dela
  // ---- banquinhos junto ao balcão
  for(var sx of [78,118,158]){R('#00000030',sx,92,10,2);R('#2a5aa8',sx,86,9,5);R('#4a7ac8',sx,86,9,1)}
  // ---- luz fraca e amarelada: lâmpadas nuas, TV e neon
  R('#1a1a1e',60,0,1,8);R('#fff2c0',58,8,5,3);R('#1a1a1e',180,0,1,6);R('#fff2c0',178,6,5,3);
  if(typeof luzJ==='function'){
    luzJ(60,50,56,.15*fl,.9,'255,214,140');luzJ(180,48,56,.13,.9,'255,214,140');luzJ(120,84,70,.10,.6,'255,214,140');
    if(neon)luzJ(43,26,30,.18,1,'255,110,90');luzJ(222,36,28,.14,1,'150,200,230');luzJ(48,126,36,.14*fl,.9,'190,255,200');luzJ(120,120,90,.06,.6,'255,214,140');
  }
  var nk=1-(typeof daylight==='function'?daylight():1);
  g.globalAlpha=.10+.16*nk;R('#080c12',0,0,240,176);g.globalAlpha=1;
  // ---- saída
  R('#3a3228',112,160,32,16);R('#5a4a38',108,164,40,8);R('#8a7a5a',116,166,24,3);
}
window.SUBDRAW=window.SUBDRAW||{};window.SUBDRAW[ID]=drawBot;
})();
