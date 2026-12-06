// Moradias alugáveis na área residencial: casas com interior próprio (o prédio e o apartamento 12 ficam em predio.js).
// Arquivo isolado. Depende de aluguel.js (várias moradias) e do notebook (aba Moradias). A fachada "aluga-se" e a porta ficam em resid.js.
// Casa da Padaria (à esquerda da padaria): R$ 230,00 a cada 2 semanas, pago adiantado. Quarto e sala (320 x 208, a câmera acompanha). Sofá, cama, baú depósito, mesa de centro com
// garrafa de vodca barata (4 goles), mesa com notebook, prateleiras, quadros e janela com vista da vizinhança. Exige honra acima de 49 e torpor até 90; cama descansa um pouco melhor que a da casa inicial.
(function(){
'use strict';

var ID='casal',DONO='Seu Aurélio',HONRA_MIN=50,TORPOR_MAX=90; // honra acima de 49 e torpor até 90
UNIDADES[ID]={id:ID,nome:'Casa da Padaria',valor:23000,ciclo:14,deposito:true,cena:'casal',entrada:[160,152],saida:['resid',425,546],fora:['resid',425,546],cama:[60,96],
  garrafa:{k:'vodca',nome:'vodca barata',goles:4,dose:24}};

// ---------- cena ----------
SC.casal={w:244,h:176,x0:10,x1:234,y0:38,y1:156,sol:[[16,36,32,48],[84,31,26,20],[14,90,36,16],[112,28,8,76],[142,34,64,30],[214,38,20,26],[154,78,44,16],[12,116,26,34],[40,134,16,16],[198,118,36,38],[120,96,16,24]]};
ABRE.casal=function(){return true};FECH.casal='';

function unidade(){return window.alcAluguel?alcAluguel.unidade(ID):null}

// ---------- desenho ----------
// Casa maior que os outros interiores (320 x 208, a câmera acompanha o jogador): quarto à esquerda e sala à direita,
// com uma parede divisória, papel de parede diferente em cada ambiente.
function hx(c){return [parseInt(c.substr(1,2),16),parseInt(c.substr(3,2),16),parseInt(c.substr(5,2),16)]}
function mx(a,b,k){var A=hx(a),B=hx(b);return '#'+[0,1,2].map(function(i){var v=Math.round(A[i]+(B[i]-A[i])*k);return (v<16?'0':'')+v.toString(16)}).join('')}
function drawCasalInt(){
  var t0=typeof t==='number'?t:0,dl=daylight(),ac=1-dl,ga=function(a){g.globalAlpha=a},sh=function(x,y,w,h){ga(.32);R('#0a0a10',x,y,w,h);ga(1)};
  // ---- pisos: tábua escura no quarto e na sala ----
  g.save();g.beginPath();g.rect(0,28,244,132);g.clip();
  for(var y=28;y<208;y+=10)for(var x=-14;x<340;x+=36){var ox=x+((y/10)%2?18:0),hv=rhs(ox+11,y);
    R(hv<.33?'#80603e':hv<.66?'#8a6844':'#846240',ox,y,36,10);R('#5e4228',ox,y+9,36,1);R('#6e5032',ox,y,1,10);R('#94724c',ox+1,y,35,1);
    R('#74563a',ox+5+Math.floor(hv*14),y+4,9+Math.floor(hv*8),1);if(hv>.88)R('#5e4228',ox+22,y+5,2,2)}
  for(var f=0;f<26;f++)R('#ffffff10',(f*61)%290+10,42+(f*37)%114,10,1);
  g.restore();
  // ---- paredes: quarto azul-acinzentado e sala amarelada de papel listrado ----
  R('#a8b6c0',0,0,112,28);for(var w=0;w<112;w+=8){R('#9eacb6',w,0,3,28);R('#b4c2cc',w+5,0,1,28)}
  R('#c9b68c',120,0,124,28);for(var w2=120;w2<244;w2+=6){R('#c0ad82',w2,0,2,28);R('#d2c096',w2+3,0,1,28)}
  R('#a8946a',0,0,244,2);
  ga(.45);R('#8a6a3a',212,0,5,15);R('#8a6a3a',90,2,4,9);ga(1);
  // rodapé em todo o fundo
  R('#7a5a3a',0,24,244,5);R('#9a7a52',0,24,244,1);R('#5a3e26',0,28,244,1);R('#00000030',0,29,244,3);
  // ---- parede divisória entre o quarto e a sala (com vão embaixo) ----
  R('#7a6a54',112,0,8,104);R('#cfc7b2',113,0,5,103);R('#e4dcc8',113,0,1,103);R('#b4ac98',117,0,1,103);R('#5a4a36',112,100,8,4);R('#00000030',120,28,3,76);R('#7a5a3a',112,24,8,5);
  R('#3a2a1a',112,104,8,2);
  // ---- janela da sala com vista da vizinhança ----
  var WX=148,WY=4,WW=48,WH=19;
  R('#f0e8d6',WX-3,WY-2,WW+6,WH+4);R('#ffffff',WX-3,WY-2,WW+6,1);R('#c8bfa8',WX-3,WY+WH+1,WW+6,1);
  g.save();g.beginPath();g.rect(WX,WY,WW,WH);g.clip();
  var ceuT=mx('#0b1230','#5aa6e0',Math.min(1,dl*1.2)),ceuH=mx('#1c2a4a','#c4e2f2',Math.min(1,dl*1.2)),dus=Math.max(0,1-Math.abs(dl-.25)*4);
  for(var sy=0;sy<WH;sy++){var kk=sy/(WH-1);R(mx(mx(ceuT,ceuH,kk),'#f0a060',dus*.55*kk),WX,WY+sy,WW,1)}
  if(dl<.6){ga(Math.min(1,(.6-dl)*2));for(var st=0;st<12;st++)R(st%4?'#cfd8f0':'#fff6d0',WX+(st*23)%WW,WY+(st*7)%9,1,1);R('#f4efd8',WX+36,WY+3,4,4);R('#0b1230',WX+38,WY+3,2,3);ga(1)}
  if(dl>.25){R('#fff2b0',WX+8,WY+3,3,3);ga(.3);R('#fff2b0',WX+7,WY+2,5,5);ga(1)}
  var nv=mx('#f2f6fa','#3a4560',ac);for(var cl=0;cl<2;cl++){var cx0=WX+((t0*(1+cl*.5)+cl*29)%(WW+24))-12;R(nv,cx0,WY+3+cl*4,11,2);R(nv,cx0+3,WY+2+cl*4,6,1)}
  var pr=['#e8d8b8','#d8c0a0','#c8d4d8','#e0c8c0'],tl=['#a04a28','#6a6a76','#8a3a28','#5a5a68'];
  for(var hs=0;hs<3;hs++){var hx0=WX+1+hs*16,hy=WY+9;
    R(mx(pr[hs%4],'#1a2038',ac*.65),hx0,hy,14,10);for(var tr=0;tr<4;tr++)R(mx(tl[hs%4],'#14182a',ac*.6),hx0-1+tr,hy-1-tr,16-tr*2,1);
    R(mx('#8a6a4a','#14182a',ac*.6),hx0+6,hy+5,3,5);if(ac>.35){R('#ffd870',hx0+2,hy+3,3,3);if(hs!==1)R('#ffd870',hx0+10,hy+3,3,3)}else{R('#6e8ca2',hx0+2,hy+3,3,3);R('#6e8ca2',hx0+10,hy+3,3,3)}}
  R(mx('#4a3a28','#14102a',ac*.6),WX+41,WY+10,2,9);R(mx('#3a7a3a','#142a1c',ac*.7),WX+38,WY+5,8,7);R(mx('#4a9a4a','#1a3a24',ac*.7),WX+39,WY+5,5,3);
  R('#2a2a30',WX+30,WY+8,1,11);R('#2a2a30',WX+29,WY+8,3,1);R(ac>.4?'#ffe8a0':'#8a8a80',WX+29,WY+7,3,1);
  R(mx('#8a8a84','#2a2a30',ac*.6),WX,WY+17,WW,2);
  g.restore();
  R('#f0e8d6',WX+23,WY,2,WH);R('#f0e8d6',WX,WY+9,WW,2);R('#c8bfa8',WX+24,WY,1,WH);
  R('#5a7a5a',WX-5,WY-3,8,WH+6);R('#6e8e6e',WX-5,WY-3,8,2);R('#46644a',WX-1,WY-1,1,WH+3);R('#46644a',WX-4,WY,1,WH);        // cortina verde-oliva
  R('#5a7a5a',WX+WW-3,WY-3,8,WH+6);R('#6e8e6e',WX+WW-3,WY-3,8,2);R('#46644a',WX+WW-3,WY-1,1,WH+3);R('#46644a',WX+WW+3,WY,1,WH);
  R('#5a3e26',WX-7,WY-4,WW+14,2);R('#c9a86a',WX-8,WY-4,2,2);R('#c9a86a',WX+WW+6,WY-4,2,2);
  if(dl>.3){ga(.07*dl);R('#fff2c0',WX-8,WY+WH+2,WW+16,26);ga(1)}
  // ---- quadros e enfeites ----
  R('#4a3220',124,8,12,16);R('#c9a86a',125,9,10,14);R('#d8ccb0',126,10,8,12);R('#8a5a3a',128,12,4,5);R('#e8c8a0',129,13,2,3);R('#3a2a1a',128,17,4,5);        // retrato
  R('#4a3220',206,7,20,13);R('#c9a86a',207,8,18,11);R('#e8dcc0',208,9,16,9);R('#6aa05a',208,14,16,4);R('#8ab8d8',208,9,16,5);R('#f0d070',219,10,3,3);R('#5a8a4a',210,13,6,2);   // paisagem
  R('#e8dcc0',186,0,0,0);
  R('#2a2a30',56,6,16,12);R('#e8e0d0',57,7,14,10);R('#6a8ab0',58,8,12,5);R('#5a8a4a',58,13,12,3);R('#f0d070',66,9,3,3);R('#4a3220',56,6,16,1);R('#4a3220',56,17,16,1);R('#4a3220',56,6,1,12);R('#4a3220',71,6,1,12); // quadro do quarto
  R('#3a2a1a',22,5,2,1);R('#a8323e',20,6,16,18);R('#e8e0d0',20,6,16,3);R('#e8e0d0',20,12,16,3);R('#e8e0d0',20,18,16,3);R('#2a2a30',26,10,4,4);R('#e8c14a',27,11,2,2);R('#3a2a1a',20,24,16,1); // flâmula do time
  // ---- QUARTO: cama de madeira com colcha xadrez azul (mesmo lugar da animação de deitar), criado-mudo e tapete trançado ----
  sh(18,82,32,5);ga(.35);R('#000',48,38,2,46);ga(1);
  R('#3a2412',16,34,32,50);R('#6a4020',16,34,32,8);R('#8a5a30',18,35,28,2);R('#4a2e16',16,41,32,1);R('#6a4020',16,36,2,48);R('#6a4020',46,36,2,48);
  R('#e8e4d6',20,42,24,8);R('#fffaf0',21,42,10,2);R('#fffaf0',33,42,10,2);R('#c8c4b2',20,49,24,1);R('#c8c4b2',32,43,1,6);
  R('#3a5a8a',18,50,28,32);R('#4a6a9a',18,50,28,2);R('#e8e4d6',18,50,28,1);R('#2f4a72',18,80,28,2);
  for(var qx=0;qx<7;qx++)for(var qy=0;qy<8;qy++)if((qx+qy)%2===0)R('#5a7aaa',18+qx*4,52+qy*4,4,4);
  R('#e8e0c8',18,70,28,2);R('#c8c0a8',18,72,28,1);
  R('#4a2e16',16,82,3,2);R('#4a2e16',45,82,3,2);
  R('#00000030',50,52,10,3);R('#4a2e1a',50,42,10,10);R('#7a5230',50,42,10,2);R('#5a3a22',51,47,8,1);R('#e8e0d0',51,43,4,3);R('#2a2a30',56,44,3,3);R('#a8323e',57,45,1,1);
  R('#d8c890',52,33,6,8);R('#a8323e',51,32,8,4);R('#c4424e',52,32,6,1);R('#8a6a3a',54,41,2,2);
  if(dl<.5)luzJ(55,40,30,.3*(1-dl),1,'255,208,150');
  pkDisc('#00000028',60,120,26,12);pkDisc('#6a4020',60,118,25,11);pkDisc('#a8784a',60,118,22,9);pkDisc('#8a5a3a',60,118,18,7);pkDisc('#c49a62',60,118,13,5);pkDisc('#8a5a3a',60,118,8,3);pkDisc('#a8784a',60,118,3,1); // tapete trançado
  // ---- baú de madeira (depósito) no pé da cama ----
  sh(16,104,36,3);R('#2a1810',14,90,36,16);R('#6a4428',15,91,34,14);R('#8a5c34',15,91,34,5);R('#4a2e1a',15,96,34,1);R('#8a8478',22,91,3,14);R('#8a8478',39,91,3,14);R('#b8b0a0',22,91,1,14);R('#b8b0a0',39,91,1,14);
  R('#c9a86a',29,95,6,6);R('#e8d08a',30,96,4,2);R('#3a2a14',31,98,2,2);R('#2a1810',14,104,36,2);
  R('#c8c0a8',17,88,10,3);R('#e8e0c8',17,88,10,1);                                                                  // manta dobrada em cima
  // ---- mesa e notebook (notebook.js) e banquinho ----
  R('#00000030',89,60,12,2);R('#6a4a2a',90,54,12,6);R('#8a6a3a',90,54,12,2);R('#4a3018',91,59,2,2);R('#4a3018',99,59,2,2);
  if(window.alcNote)alcNote.draw();
  // ---- SALA: tapete bege com losangos, mesa de centro com a garrafa ----
  R('#00000020',142,70,78,50);R('#5a4030',140,68,78,48);R('#e0cc9a',141,69,76,46);R('#8a6a48',143,71,72,42);R('#d8c48e',145,73,68,38);R('#8a6a48',147,75,64,34);R('#e0cc9a',149,77,60,30);
  for(var ld=0;ld<5;ld++){R('#a8784a',156+ld*11,92,6,1);R('#a8784a',158+ld*11,90,2,5)}
  for(var fr=141;fr<218;fr+=3){R('#c8b078',fr,67,1,1);R('#c8b078',fr,116,1,1)}
  R('#00000030',156,95,42,3);R('#5a3a22',154,80,44,14);R('#7a5230',155,81,42,12);R('#94683a',155,81,42,2);R('#5a3a22',155,91,42,2);R('#4a2e1a',157,93,3,3);R('#4a2e1a',192,93,3,3);
  R('#e8e0d0',160,84,8,5);R('#2a2a30',162,85,4,2);R('#c8c0a8',160,90,10,2);R('#d8d0c0',186,87,8,3);R('#8a8a84',187,86,6,1);R('#e8c14a',188,85,2,1);        // controle remoto, cinzeiro
  var gl=(aluguel.casas&&aluguel.casas[ID]&&aluguel.casas[ID].goles!=null)?aluguel.casas[ID].goles:UNIDADES[ID].garrafa.goles;
  R('#00000030',174,91,6,2);
  if(gl>0){var fh=Math.max(1,Math.round(gl/UNIDADES[ID].garrafa.goles*8));
    R('#9ab8c0',175,75,4,16);R('#c8e0e8',176,75,2,16);R('#e8f4ff',176,77,1,10);R('#d8f0f8',175,91-fh,4,fh);R('#f4fcff',176,91-fh,1,fh);
    R('#9ab8c0',176,71,2,5);R('#e8e0d0',175,70,4,2);R('#e8e0d0',175,81,4,5);R('#2a5a9a',176,83,2,1);R('#a8323e',176,82,2,1)}
  else{R('#9ab8c0',175,85,4,6);R('#c8e0e8',176,85,1,6)}
  // ---- sofá de três lugares bege, com braços, encosto alto, almofadas soltas e crochê no braço ----
  sh(144,63,66,4);
  R('#6a5a40',144,62,3,3);R('#6a5a40',203,62,3,3);R('#6a5a40',172,62,3,3);                                              // pés de madeira
  R('#8a7450',142,36,64,28);                                                                                                // estrutura
  R('#b69e74',146,34,56,14);R('#c9b288',146,34,56,2);R('#8a7450',146,46,56,2);                                             // encosto
  for(var bc=0;bc<3;bc++){R('#c2aa7e',147+bc*18,36,17,10);R('#d4bd92',147+bc*18,36,17,2);R('#a28a62',147+bc*18,45,17,1);R('#a28a62',164+bc*18,36,1,10)}  // almofadas do encosto
  R('#bda57a',146,48,56,12);R('#d4bd92',146,48,56,2);for(var sc2=0;sc2<3;sc2++){R('#c9b288',147+sc2*18,50,17,9);R('#d8c298',147+sc2*18,50,17,1);R('#9a8460',147+sc2*18,59,17,1);R('#a28a62',164+sc2*18,49,1,10)}  // assentos
  R('#a88e64',142,38,6,26);R('#c0a878',143,38,4,3);R('#8a7450',142,62,6,2);R('#a88e64',200,38,6,26);R('#c0a878',201,38,4,3);R('#8a7450',200,62,6,2);        // braços
  R('#e8e0c8',143,42,5,8);R('#f4eedc',144,42,3,1);for(var cr=0;cr<4;cr++)R('#d8ccaa',143,43+cr*2,5,1);                       // crochê
  R('#8a3a2a',151,44,11,10);R('#a8503a',151,44,11,2);R('#6a2a1e',156,48,2,2);R('#3a6a5a',186,44,11,10);R('#4e8a76',186,44,11,2);R('#2a5044',190,48,2,2);          // almofadas decorativas
  // ---- poltrona mostarda ao lado do sofá ----
  sh(214,62,20,3);R('#7a5a28',214,40,20,24);R('#c8982e',216,40,16,10);R('#dcb04a',216,40,16,2);R('#a87a20',216,48,16,1);R('#c8982e',216,50,16,10);R('#dcb04a',216,50,16,2);R('#a87a20',214,42,3,20);R('#a87a20',231,42,3,20);R('#5a3e1a',215,62,3,3);R('#5a3e1a',230,62,3,3);
  // ---- planta de canto (perto do vão da divisória) ----
  R('#00000030',123,118,14,3);R('#8a4a38',124,110,12,9);R('#a85a42',124,110,12,2);R('#6a3a2a',124,117,12,2);
  R('#3a8a4a',121,98,5,14);R('#5aaa5a',126,94,5,18);R('#3a8a4a',131,99,5,12);R('#2f7a3a',125,102,3,8);R('#c8b04a',132,102,3,3);
  var vy1o=VY1;VY1=vy1o+40;g.save();g.translate(0,-32);
  // ---- área de serviço: máquina de lavar e cesto de roupa ----
  sh(14,181,28,3);R('#b8b4a6',14,150,22,32);R('#e8e4da',15,151,20,30);R('#f4f0e6',15,151,20,2);R('#c8c4b6',15,158,20,1);R('#8a8a84',17,153,6,2);R('#2a8a5a',27,153,2,2);R('#a8323e',30,153,2,2);
  pkDisc('#6a7a8a',25,169,7,7);pkDisc('#3a4a5a',25,169,5,5);pkDisc('#8ab0c8',25,169,3,3);R('#c8e0f0',23,166,2,2);R('#b8b4a6',14,181,22,1);
  R('#00000030',40,181,16,2);R('#3a6a9a',40,168,14,13);R('#4a7aaa',40,168,14,2);R('#2a4a7a',40,180,14,1);R('#d8c8a0',42,164,6,5);R('#a8323e',46,163,6,6);R('#e8e0d0',44,166,3,3);
  // ---- caixas de papelão empilhadas ----
  sh(200,187,34,3);R('#8a6a3a',198,168,34,20);R('#a8824a',199,169,32,18);R('#c4a066',199,169,32,2);R('#6a4a2a',199,178,32,1);R('#c8c0a8',210,169,10,4);R('#6a4a2a',215,169,1,19);
  R('#a8824a',202,152,26,17);R('#c4a066',202,152,26,2);R('#8a6a3a',202,160,26,1);R('#3a3a40',206,163,10,1);R('#3a3a40',206,165,6,1);R('#6a4a2a',215,152,1,17);
  // ---- porta de saída com capacho ----
  R('#c8c2b4',0,192,244,16);R('#e0dccc',0,192,244,2);R('#a8a294',0,194,244,1);

  R('#5a3a22',141,189,38,19);R('#7a5230',142,189,36,19);R('#8a6238',144,191,32,17);R('#9a7248',144,191,32,1);R('#6a4428',148,195,10,10);R('#6a4428',162,195,10,10);R('#7a5230',149,196,8,8);R('#7a5230',163,196,8,8);R('#e8d08a',173,201,2,3);
  R('#6a4a2a',138,180,44,9);R('#8a6a3a',140,182,40,1);R('#8a6a3a',140,186,40,1);R('#4a3018',138,188,44,1);
  g.restore();VY1=vy1o;
  // luz geral da sala ao anoitecer
  if(dl<.55)luzJ(176,70,90,.12*(1-dl),.7,'255,224,160');
}
window.drawCasalInt=drawCasalInt;

// ---------- objetos: cama, notebook, depósito, garrafa, janela, sofá, porta ----------
OBS.casal=[
  {x:32,y:60,f:function(){cama()}},
  {x:97,y:52,r:28,f:function(){alcNote.abrir()}},
  {x:32,y:100,my:-12,r:26,f:function(){abrirDep()}},
  {x:176,y:100,my:-18,r:26,f:function(){beberGarrafa()}},
  {x:172,y:70,my:-18,r:24,f:function(){janela()}},
  {x:136,y:70,my:-12,r:22,f:function(){sofa()}},
  {x:160,y:160,f:function(){go('resid',425,546)}}
];
function janela(){
  if(dlg||P.dead)return;
  var h=hora(),n=!(h>=6&&h<18);
  say(n?'Poste aceso e janelas acesas nas casas vizinhas. A vizinhança dorme, e eu aqui acordado.':'Da janela vejo as casas da vizinhança e a calçada em frente. Tudo parece tão normal daqui.',6);
}
function sofa(){
  if(dlg||P.dead)return;
  say('Um sofá de três lugares, bege, com crochê no braço. Parece que a família que morava aqui assistia novela todo dia.',6);
}

// depósito (armário baixo): guarda itens mesmo se o aluguel atrasar
function dep(){return alcAluguel.dep(ID)||{}}
function abrirDep(){if(dlg||P.dead)return;bagMode='dpc';bagOpen=true;$('bag').hidden=false;$('mm').hidden=true;ui=true;renderDpt()}
function renderDpt(){
  var d=dep(),h='<div class="it"><b>Depósito · Casa da Padaria</b><span>Guarde o que não quer carregar. Fica aqui mesmo se o aluguel atrasar.</span></div>',n=0;
  Object.keys(pack).forEach(function(k){
    if(!(pack[k]>0)||!ITEMS[k])return;n++;
    if(n===1)h+='<div class="it"><b>Na mochila</b></div>';
    h+='<div class="it">'+ico(k,24)+'<span>'+ITEMS[k].n+' ×'+pack[k]+'</span><button class="b" data-j="dpc_g1_'+k+'">Guardar 1</button>'+(pack[k]>1?'<button class="b" data-j="dpc_gt_'+k+'">Todos</button>':'')+'</div>';
  });
  if(!n)h+='<div class="it"><span>Nada na mochila para guardar.</span></div>';
  var m=0;
  Object.keys(d).forEach(function(k){
    if(!(d[k]>0)||!ITEMS[k])return;m++;
    if(m===1)h+='<div class="it"><b>No depósito</b></div>';
    h+='<div class="it">'+ico(k,24)+'<span>'+ITEMS[k].n+' ×'+d[k]+'</span><button class="b" data-j="dpc_p1_'+k+'">Pegar 1</button>'+(d[k]>1?'<button class="b" data-j="dpc_pt_'+k+'">Todos</button>':'')+'</div>';
  });
  h+='<div class="it"><button class="b" data-x="1">Fechar</button></div>';
  $('bag').innerHTML=h;
}
EXTR.dpc=renderDpt;
EXTH.dpc=function(j){
  var a=j.split('_'),op=a[1],k=a.slice(2).join('_'),d=alcAluguel.dep(ID);if(!d||!ITEMS[k])return;
  if(op==='g1'||op==='gt'){var q=op==='gt'?pack[k]:1;if(!(pack[k]>=q&&q>0))return;pack[k]-=q;d[k]=(d[k]||0)+q}
  else if(op==='p1'||op==='pt'){var r=op==='pt'?d[k]:1;if(!(d[k]>=r&&r>0))return;d[k]-=r;pack[k]=(pack[k]||0)+r;if(d[k]<=0)delete d[k]}
  renderDpt();
};

// dormir na cama da casa descansa um pouco melhor que na casa inicial (metade do bônus do apartamento 12)
var dormirOrig=dormir;
dormir=function(i){
  if(sc!==ID)return dormirOrig.apply(this,arguments);
  var f=SONO.fator,h=VIDA.sonoHora;SONO.fator=f*.85;VIDA.sonoHora=h*1.25;
  try{dormirOrig.apply(this,arguments)}finally{SONO.fator=f;VIDA.sonoHora=h}
  var m=$('msg');if(m&&m.textContent)m.textContent+=' Cama decente: descansei um pouco melhor.';
};

// garrafa da mesa de centro: vodca barata, 4 goles. Acabou? Se tiver vodca na mochila, repõe.
function beberGarrafa(){
  var u=unidade();if(!u||dlg||P.dead)return;var G=UNIDADES[ID].garrafa;
  if(u.goles==null||u.goles>G.goles)u.goles=G.goles;
  if(u.goles<=0){
    if(pack.vodca>0){pack.vodca--;u.goles=G.goles;return say('Abri uma vodca nova e pus na mesa de centro. '+G.goles+' goles de novo.')}
    return say('A garrafa de vodca acabou. Preciso comprar mais vodca.');
  }
  u.goles--;P.L+=beber(G.k,G.dose);P.V-=1;
  say('Um gole de '+G.nome+'. Queima descendo. Restam '+u.goles+' goles.'+tolNote);
}

// ---------- porta da frente: sem contrato, o dono atende e propõe o aluguel; com contrato, entra (ou paga, se despejado) ----------
var mor={passo:'termos'};
window.moraPorta=function(){
  if(dlg||P.dead||mg.on||bagOpen)return;
  if(unidade())return entrar(ID,UNIDADES[ID].entrada[0],UNIDADES[ID].entrada[1]);       // despejado: aluguel.js pede o pagamento na porta
  var hh=hora();
  if(hh<6||hh>=20)return say('Bati na porta e ninguém atendeu. O Seu Aurélio atende das 06h às 20h.',5);
  mor.passo='termos';
  if(P.L>TORPOR_MAX)return talk([['Você','(toc, toc)'],[DONO,'Já vou! ...Meu Deus, que cheiro é esse? O senhor mal se aguenta em pé.'],[DONO,'Não alugo casa pra quem está nesse estado. Volte quando estiver mais inteiro.']]);
  if(honra<HONRA_MIN)return talk([['Você','(toc, toc)'],[DONO,'Já vou! ...Boa tarde. A casa está para alugar, sim.'],[DONO,'Mas olha, aqui na vizinhança todo mundo se conhece. Eu só alugo pra quem tem nome decente na cidade.'],[DONO,'Volte quando as pessoas falarem melhor do senhor.']]);
  talk([['Você','(toc, toc)'],[DONO,'Já vou! ...Boa tarde. Está aqui pela casa? Está para alugar, sim senhor.'],[DONO,'É pequena, mas arrumada: sala com sofá, cama, um armário bom pra guardar suas coisas e janela pra rua. Quer ver as condições?']],function(){abrirMor()});
};
function abrirMor(){bagMode='mor';bagOpen=true;$('bag').hidden=false;$('mm').hidden=true;ui=true;renderMor()}
function antigas(){return alcAluguel.lista().filter(function(c){return c.id!==ID&&!c.st.despejado&&!c.propria})}
function textoAntigas(){
  var a=antigas(),n=a.length;
  var ls=a.map(function(c){return '<br>• '+c.nome+(c.st.due!=null?' (próximo vencimento: dia '+c.st.due+')':'')}).join('');
  return 'Você não precisa fazer nada: cada casa tem o seu aluguel e todas ficam ativas ao mesmo tempo. Para se livrar de '+(n>1?'uma delas':'a antiga')+' há dois jeitos: <b>entregar</b> na hora, pelo notebook (aba Moradias, botão Entregar), ou <b>não pagar</b> a próxima cobrança e esperar o despejo. Nos dois casos a casa fica trancada e para de cobrar, e o que você guardou no depósito continua lá. Se mudar de ideia, basta pagar o aluguel de novo para voltar a entrar. Sem multa.<br><br>Suas casas agora:'+ls;
}
function renderMor(){
  var v=UNIDADES[ID],tem=money>=v.valor,h='';
  if(mor.passo==='termos'){
    h='<div class="it"><b>Casa da Padaria</b><span>'+fm(v.valor)+' a cada 2 semanas, pago adiantado. Sala com sofá, cama, mesa para o notebook, janela para a vizinhança e um armário depósito: o que você guardar lá continua lá mesmo se o aluguel atrasar. Na mesa de centro vem uma garrafa de vodca barata.</span></div>'
     +'<div class="it"><span>Seu dinheiro: '+fm(money)+(tem?'':' · falta dinheiro')+'</span></div>'
     +'<div class="it"><button class="b" data-j="mor_alugar"'+(tem?'':' disabled')+'>Alugar e pagar '+fm(v.valor)+'</button><button class="b" data-j="mor_nao">Vou pensar</button>'
     +(antigas().length?'<button class="b" data-j="mor_antigas">'+(antigas().length>1?'O que fazer com minhas casas antigas?':'O que fazer com minha casa antiga?')+'</button>':'')+'</div>';
  }else if(mor.passo==='antigas'){
    h='<div class="it"><b>Minhas casas antigas</b><span>'+textoAntigas()+'</span></div>'
     +'<div class="it"><button class="b" data-j="mor_volta">Voltar</button></div>';
  }
  $('bag').innerHTML=h;
}
function fechaAluguel(){
  var v=UNIDADES[ID];
  if(!alcAluguel.alugar(ID))return;
  lembrar('casal1',DONO,'Aluguei a Casa da Padaria, na área residencial, por '+fm(v.valor)+' a cada 2 semanas. Tem cama, mesa para o notebook, depósito que guarda minhas coisas mesmo se eu atrasar e uma garrafa de vodca na mesa de centro.');
  toggleBag();
  talk([[DONO,'Fechado! Aqui estão as chaves. Qualquer problema, é só bater lá na padaria que eu apareço.'],['Você','(Alugado. O primeiro pagamento já foi feito.'+(window.garMsgTp?garMsgTp():'')+')']],function(){dlg=null;ui=false;go(ID,UNIDADES[ID].entrada[0],UNIDADES[ID].entrada[1])});
}
EXTR.mor=renderMor;
EXTH.mor=function(j){
  if(j==='mor_nao'){toggleBag();return talk([['Você','Deixa eu pensar um pouco.'],[DONO,'Sem pressa. A placa fica aí até alguém fechar.']])}
  if(j==='mor_volta'){mor.passo='termos';return renderMor()}
  if(j==='mor_alugar'){
    if(money<UNIDADES[ID].valor||P.L>TORPOR_MAX||honra<HONRA_MIN)return;
    return fechaAluguel();
  }
  if(j==='mor_antigas'){mor.passo='antigas';return renderMor()}
};

// ---------- Apartamento 12: anexo com cozinha americana (o apartamento original, de predio.js, fica igual) ----------
// O apartamento passa a ter 400 de largura (a câmera acompanha). Mesma estética: parede sálvia, sanca branca, madeira clara e metais discretos.
(function(){
  if(!SC.aptor||!window.drawAptorInt)return;
  SC.aptor.w=336;SC.aptor.x1=326;
  SC.aptor.sol.push([238,28,8,64],[250,30,22,24],[272,30,52,22],[262,78,62,16],[268,98,48,10]);
  OBS.aptor.push(
    {x:261,y:58,my:-14,r:22,f:function(){say('Geladeira de inox, vazia e silenciosa. Combina com o resto do apartamento: limpa demais pra mim.',5)}},
    {x:298,y:58,my:-16,r:24,f:function(){say('Fogão de quatro bocas e uma pia que brilha. Eu nem sei cozinhar, mas é bonito de olhar.',5)}},
    {x:292,y:112,my:-14,r:24,f:function(){say('Uma bancada de mármore com banquetas. Dá pra tomar café da manhã aqui como gente de prestígio.',5)}}
  );
  var base=window.drawAptorInt;
  function drawAnexo(){
    var t0=typeof t==='number'?t:0,dl=daylight(),ac=1-dl,ga=function(a){g.globalAlpha=a};
    // piso de tábua clara (continuação do apartamento), recortado para não cobrir o apartamento original
    g.save();g.beginPath();g.rect(238,28,98,132);g.clip();
    for(var y=28;y<160;y+=10)for(var x=214,k=0;x<404;x+=36,k++){var ox=x+((y/10)%2?18:0),hv=rhs(ox+40,y);
      R(hv<.33?'#b88a56':hv<.66?'#c29660':'#bc8e5a',ox,y,36,10);R('#9a7044',ox,y+9,36,1);R('#a87c4c',ox,y,1,10);R('#cca06a',ox+1,y,35,1)}
    g.restore();
    // cozinha: porcelanato claro
    for(var cy=28;cy<112;cy+=12)for(var cx=246;cx<336;cx+=12){var q=((cx-246)/12+(cy-28)/12)%2;R(q?'#dedad0':'#d2cec4',cx,cy,12,12);R('#b8b4a8',cx,cy+11,12,1);R('#b8b4a8',cx+11,cy,1,12)}
    R('#8a7a5a',246,28,1,84);R('#8a7a5a',246,111,90,1);R('#00000022',246,112,90,2);
    // paredes sálvia com sanca (fundo, de x 238 a 400)
    R('#8fa08a',238,0,98,28);for(var w=240;w<334;w+=8){R('#889883',w,0,3,28);R('#98a993',w+5,0,1,28)}
    R('#e8e4da',238,0,98,2);R('#c8c2b4',238,2,98,1);R('#e8e4da',238,24,98,5);R('#ffffff',238,24,98,1);R('#c8c2b4',238,28,98,1);R('#00000030',238,29,98,3);
    // cozinha: revestimento de azulejo branco atrás da bancada
    R('#f0ece4',250,8,76,20);for(var az=250;az<326;az+=8)R('#d8d4cc',az,8,1,20);for(var az2=8;az2<28;az2+=6)R('#d8d4cc',250,az2,76,1);R('#c8c2b4',250,8,76,1);
    // parede divisória (cozinha à direita da sala)
    R('#7a8a76',238,0,8,92);R('#8fa08a',239,0,6,91);R('#e8e4da',239,0,6,2);R('#98a993',239,0,1,91);R('#6a7a66',244,0,1,91);R('#5a6a56',238,88,8,4);
    // ---- cozinha americana ----
    ga(.4);R('#000',250,52,22,3);R('#000',272,50,52,3);ga(1);
    R('#2a2f34',250,12,22,41);R('#c8ccd2',251,13,20,39);R('#e0e4e8',251,13,20,2);R('#a8acb2',251,28,20,2);R('#8a8f96',251,29,20,1);R('#6a6f76',254,17,1,8);R('#6a6f76',254,33,1,12);R('#e8c14a',257,19,3,3);R('#a8323e',263,38,4,4);
    R('#d8d4cc',274,6,50,15);R('#e8e4da',275,7,48,13);R('#f4f0e8',275,7,48,2);R('#c8c2b4',275,13,48,1);for(var ud=0;ud<4;ud++){R('#c8c2b4',286+ud*12,7,1,13);R('#8a7a5a',283+ud*12,15,2,3)}
    R('#a8aeb4',299,6,16,14);R('#c8ccd2',300,7,14,12);R('#e0e4e8',300,7,14,1);R('#8a8f96',301,19,12,1);                      // exaustor
    R('#2a2f34',272,30,52,22);R('#e4dfd2',273,36,50,15);R('#f0ece0',273,36,50,2);R('#c8c2b4',273,43,50,1);for(var bd=0;bd<4;bd++){R('#c8c2b4',284+bd*12,36,1,15);R('#8a7a5a',281+bd*12,40,2,3)}
    R('#c9a86a',272,30,52,6);R('#e0c488',272,30,52,1);R('#a88a52',272,35,52,1);
    R('#8a9098',281,31,16,5);R('#c8ccd2',282,32,14,3);R('#6a7076',288,28,2,3);R('#a8aeb4',286,27,6,1);R('#6a7076',284,32,10,1);                // pia e torneira
    R('#2a2f34',302,31,18,5);for(var bq2=0;bq2<4;bq2++)pkDisc('#4a4f56',305+(bq2%2)*9,33+Math.floor(bq2/2)*0,2,1);R('#8a8f96',301,34,20,2);   // fogão
    R('#a8aeb4',302,25,8,5);R('#6a6f76',303,26,6,3);R('#d8d0c0',324-6,28,5,3);R('#e8e0d0',311,29,3,2);R('#5a3a22',266,30,0,0);                        // panela e cuia
    R('#6a8a3a',275,27,3,3);R('#3a6a2a',274,28,2,2);R('#a8323e',320,27,3,3);
    sh2(264,94,62,3);R('#c8c2b4',262,78,62,16);R('#f0ece4',262,78,62,4);R('#fffaf0',262,78,62,1);R('#d8d4cc',262,81,62,1);R('#b8a888',262,82,62,12);R('#a09070',262,82,62,1);R('#8a7a5a',262,93,62,1);for(var il=0;il<5;il++)R('#9a8a68',266+il*12,84,1,8);
    R('#c9a86a',276,76,3,2);R('#8a3a2a',296,76,10,2);R('#d8d4cc',312,75,5,3);R('#6a8a3a',313,73,3,2);                            // objetos na bancada
    for(var st=0;st<3;st++){var sx=273+st*22;R('#00000030',sx-1,108,10,2);R('#6a4a2a',sx,98,1,10);R('#6a4a2a',sx+7,98,1,10);R('#2a2f3a',sx-1,96,10,3);R('#3a4a5e',sx-1,96,10,2);R('#52667e',sx,96,8,1)}
    if(dl<.55){luzJ(293,64,44,.2*(1-dl),.8,'255,236,190')}
    // parte de baixo da cozinha: parede com rodapé (continua a do apartamento)
    R('#c8c2b4',238,160,98,16);R('#e8e4da',238,160,98,2);R('#a8a294',238,162,98,1);
    // luz do abajur do corredor ao anoitecer
    if(dl<.5){luzJ(270,60,40,.12*(1-dl),1,'255,232,170')}
  }
  function sh2(x,y,w,h){g.globalAlpha=.3;R('#000',x,y,w,h);g.globalAlpha=1}
  window.drawAptorInt=function(){base();drawAnexo()};
})();

// primeira visita
var goOrig=go;
go=function(s,x,y){
  var r=goOrig.apply(this,arguments);
  if(s===ID&&sc===ID&&prim('casal'))say('Casa da Padaria: quarto e sala, com piso rangendo e cheiro de casa fechada. Parece uma casa de gente normal.',6);
  return r;
};
})();

// ---------- Garagens: cada casa tem a sua; o carro fica na última garagem em que foi guardado ----------
// Regras: guardar o carro exige aluguel em dia. Se a casa do carro for despejada, o carro fica trancado lá até o jogador pagar
// ou alugar outra moradia (o carro é teleportado para a garagem da casa nova). Sem moradia, não há garagem.
(function(){
var GARS=window.GARS={
  ini:{nome:'Casa',de:'da casa',cena:'garagem',reg:'city',porta:[383,64],sai:[383,96],o:'v',tp:[383,66]},
  casal:{nome:'Casa da Padaria',de:'da Casa da Padaria',cena:'garagemC',reg:'resid',porta:[447,540],sai:[447,574],o:'h',tp:[447,545]},
  ap12:{nome:'Apartamento 12',de:'do Apartamento 12',cena:'garagemA',reg:'resid',porta:[1073,518],sai:[1073,574],o:'h',tp:[1073,523]}
};
if(UNIDADES.casal)UNIDADES.casal.cenas=['casal','garagemC'];
if(UNIDADES.ap12)UNIDADES.ap12.cenas=['aptor','garagemA'];
// as garagens novas são cópias da garagem original
SC.garagemC=SC.garagemA=SC.garagem;
ABRE.garagemC=ABRE.garagemA=function(){return true};
['garagemC','garagemA'].forEach(function(cena){var id=cena==='garagemC'?'casal':'ap12',G=GARS[id];
  OBS[cena]=[{x:120,y:100,my:-34,r:38,f:function(){carroAgir()}},{x:128,y:160,f:function(){go('resid',G.tp[0],G.tp[1]+4)}}];
});
window.garDeCena=function(s){for(var id in GARS)if(GARS[id].cena===s)return id;return null};
window.garTem=function(id){return id!=='roca'||!!(window.CASAP&&CASAP.lote&&CASAP.it&&CASAP.it.garagem)}; // a Casa da Roça só tem garagem depois de construída
window.garAtiva=function(id){var h=alcAluguel.lista().filter(function(x){return x.id===id})[0];return !!h&&!h.st.despejado};
window.garCarroAqui=function(){var id=garDeCena(sc);return !!id&&carro.loc==='garagem'&&(carro.gar||'ini')===id};
window.garPerto=function(){for(var id in GARS){var G=GARS[id];if(G.reg===sc&&(id==='ini'||alcAluguel.unidade(id)||(id==='roca'&&garTem('roca')))&&carNear(G.porta,70))return id}return null}; // só moradias que o jogador já alugou tem garagem
window.garMsgVaga=function(){
  if(carro.loc==='garagem'){var o=carro.gar||'ini';return 'A vaga está vazia. O carro está na garagem '+GARS[o].de+(garAtiva(o)?'.':', trancada por aluguel atrasado.')}
  return carro.reg==='resid'?'A vaga está vazia. O carro ficou na área residencial.':'A vaga está vazia. O carro ficou na rua.';
};
window.garEntra=function(s){
  say(garCarroAqui()?(carro.gas>0?'A garagem. O carro está aqui, com '+fL(carro.gas)+' L no tanque.':'A garagem. O carro está aqui, de tanque vazio.'):'A garagem. '+garMsgVaga(),5);
};
var tpMsg='';
// carro preso no pátio do guincho (centro, atrás da delegacia): nenhum teleporte o move; só sai pagando a taxa e dirigindo
window.carroPreso=function(){return carro.loc==='rua'&&carro.reg==='city'&&typeof PAT!=='undefined'&&carro.x>PAT.x0&&carro.x<PAT.x1&&carro.y>PAT.y0&&carro.y<PAT.y1};
window.garTeleporta=function(id){
  var G=GARS[id];if(!G||!garTem(id))return;
  if(carroPreso()){tpMsg='';return}
  var ja=carro.loc==='garagem'&&(carro.gar||'ini')===id;
  dirigindo=false;carro.loc='garagem';carro.gar=id;carro.reg=G.reg;
  tpMsg=ja?'':' O carro foi levado para a garagem '+G.de+'.';
};
window.garMsgTp=function(){var m=tpMsg;tpMsg='';return m};
// REGRA: sempre que o jogador é levado para casa (obra, casa estranha, dungeon, apagão...), o carro vai junto para a garagem dessa casa.
// Chame depois de levar o jogador. Devolve a frase para avisar ("" se o carro já estava lá ou a casa não tem garagem ativa).
window.alcCarroParaCasa=function(){
  try{
    var ca=window.alcAluguel&&alcAluguel.ativaAtual?alcAluguel.ativaAtual():null;
    if(!ca||!GARS[ca.id]||!garTem(ca.id)||!garAtiva(ca.id))return '';
    if(carroPreso())return ' Meu carro continua preso no pátio do guincho.';
    var ja=carro.loc==='garagem'&&(carro.gar||'ini')===ca.id;
    garTeleporta(ca.id);garMsgTp();carro.desde=null;carro.parado=0;
    return ja?'':' Meu carro foi levado para a garagem '+GARS[ca.id].de+'.';
  }catch(e){return ''}
};
// portão das garagens na rua: sem contrato, não abre
function porta(id){
  var G=GARS[id];
  return {x:G.porta[0],y:G.porta[1],my:-18,r:11,f:function(){
    if(!alcAluguel.unidade(id)&&id!=='ini')return say(id==='casal'?'Portão fechado. A garagem é da casa para alugar.':'Portão de aço fechado. É a garagem dos moradores do prédio.',4);
    abrirPorta('Garagem '+G.de,function(){go(G.cena,128,146)});
  }};
}
OBS.resid.push(porta('casal'),porta('ap12'));
// portão de aço da garagem do prédio, por cima da fachada (sai uma rampa de concreto até a calçada)
window.garagemPredioDesenha=function(night){
  var x=1060,y=492;
  if(x>VX1+40||x<VX0-60||y>VY1+60||y<VY0-70)return;
  R('#8e8e88',x+1,512,20,40);R('#a4a49e',x+1,512,20,1);R('#7a7a74',x,512,1,40);R('#7a7a74',x+21,512,1,40);
  for(var yy=516;yy<552;yy+=6)R('#7e7e78',x+1,yy,20,1);
  R('#2a2e34',x-1,y-1,24,22);R('#8a8f96',x,y,22,20);
  for(var s=0;s<10;s++){R(s%2?'#7a8088':'#9ba1a9',x,y+s*2,22,2)}
  R('#c9a82e',x,y+18,22,2);for(var h=0;h<22;h+=6)R('#1a1a1a',x+h,y+18,3,2);
  R('#3a8ac8',x+8,y-7,6,6);g.fillStyle='#fff';g.font='6px Pixelify Sans,monospace';g.fillText('P',x+9.5,y-2);
  if(night){g.globalAlpha=.25;R('#06080a',x-1,y-7,24,28);g.globalAlpha=1}
};
})();
