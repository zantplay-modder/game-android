// Prédio residencial (Edifício Primavera, lote abaixo do Tem Tudo): recepção, zelador, recepcionista e o apartamento 12 para alugar.
// Arquivo isolado. Depende de aluguel.js (várias moradias) e do notebook (aba Moradias também funciona no apartamento).
// Regras do apartamento 12: R$ 300,00 a cada 2 semanas, pago adiantado; só aluga com honra acima de 70 e sóbrio.
// Aluguel acima de R$ 150,00 ganha depósito (armário): os itens guardados continuam lá mesmo se for despejado.
(function(){
'use strict';

var APTO='ap12',HONRA_MIN=70;
var PR=RPREDIOS[1];                               // [x,y,w,h] do prédio
var PORTA={x:PR[0]+Math.floor(PR[2]/2),y:PR[1]+PR[3]+3}; // 1017,515

// ---------- cenas ----------
SC.recep={w:240,x0:10,x1:230,y0:56,y1:156,sol:[[76,64,88,20],[18,100,40,18],[30,122,20,10],[12,132,14,16],[190,102,24,18],[214,128,14,20],[218,98,10,10]]};
SC.aptor={w:240,x0:10,x1:230,y0:38,y1:156,sol:[[16,36,32,48],[84,31,26,20],[196,12,28,46],[160,104,52,24],[12,128,14,16],[106,83,30,12]]};

// ---------- zelador: varre o saguão de um lado para o outro ----------
var zel={ph:0,t0:null,x:90,d:1};
function zelAnda(){
  var tt=typeof t==='number'?t:0;
  if(zel.t0===null)zel.t0=tt;
  var dt0=Math.min(.1,Math.max(0,tt-zel.t0));zel.t0=tt;
  if(!ui&&!dlg)zel.ph+=dt0;
  var u=Math.sin(zel.ph*.32);                       // vai e volta suave
  var nx=125+u*66;zel.d=Math.cos(zel.ph*.32)>=0?1:-1;zel.x=nx;
}
var ZY=140;
function noite(){var h=hora();return !(h>=6&&h<18)}   // fora do horário da recepção (só morador entra)
function hx(c){return [parseInt(c.substr(1,2),16),parseInt(c.substr(3,2),16),parseInt(c.substr(5,2),16)]}
function mx(a,b,k){var A=hx(a),B=hx(b);return '#'+[0,1,2].map(function(i){var v=Math.round(A[i]+(B[i]-A[i])*k);return (v<16?'0':'')+v.toString(16)}).join('')}
// elevador: as portas abrem, o jogador sobe e chega ao apartamento
var elev={on:false,k0:0};
function elevAbre(){
  if(!elev.on)return 0;var tt=typeof t==='number'?t:0,ph=tt-elev.k0;
  if(ph<.5)return ph/.5;if(ph<1.3)return 1;if(ph<1.8)return 1-(ph-1.3)/.5;return 0;
}
// se o jogador sair do saguão no meio da subida (menu, novo jogo, morte), a subida é cancelada: não pode "sobrar" para a próxima visita
function elevCancela(){if(elev.on){elev.on=false;ui=false}}
var elevGoOrig=go;
go=function(s){if(elev.on&&s!=='aptor')elevCancela();return elevGoOrig.apply(this,arguments)};
var elevResetOrig=reset;
reset=function(){elevCancela();return elevResetOrig.apply(this,arguments)};
function elevTick(){
  if(!elev.on)return;var tt=typeof t==='number'?t:0;
  if(tt-elev.k0>=1.9){elev.on=false;ui=false;go('aptor',128,148);say('Subi de elevador. Apartamento 12.',4)}
}

// ---------- desenho: recepção ----------
function drawRecepInt(){
  // Mudou: saguão de classe média anos 90 (sem ouro/mármore): piso cerâmico bege com rejunte e marcas de uso, parede texturizada,
  // lambri de pinho com rodapé, caixas de correio de alumínio, quadro de chaves, relógio e mural de avisos, arandelas de vidro fosco,
  // espelho, extintor, tapete vermelho com borda simples, capacho, porta-guarda-chuva, lixeira e interfone. Móveis, elevador, zelador e noite iguais.
  var t0=typeof t==='number'?t:0,dl=daylight(),nt=noite();
  zelAnda();elevTick();
  // piso cerâmico bege 30x30 com rejunte e marcas de uso
  for(var y=44;y<176;y+=12)for(var x=0;x<240;x+=12){var q=rhs(x*3+1,y*7+2);R(q<.33?'#c2b498':q<.66?'#c8ba9e':'#bdaf93',x,y,12,12);R('#a89a80',x,y+11,12,1);R('#a89a80',x+11,y,1,12);R('#d4c8ae',x,y,11,1);if(q>.9)R('#b0a288',x+3,y+5,4,1)}
  g.globalAlpha=.18;R('#8a7c64',112,86,32,72);R('#8a7c64',150,58,60,8);g.globalAlpha=1; // caminho gasto até o balcão e o elevador
  // parede texturizada e lambri de pinho com rodapé
  R('#d8ccb2',0,0,240,24);R('#c8bca2',0,0,240,2);
  for(var v=0;v<60;v++)R(rhs(v,3)<.5?'#ddd2ba':'#d0c4aa',Math.floor(rhs(v,4)*236),3+Math.floor(rhs(v,5)*18),2,1);
  R('#8a6a44',0,22,240,2);R('#a8865a',0,22,240,1);
  R('#9a7650',0,24,240,16);for(var p=0;p<240;p+=6){R('#8a6844',p,24,1,16);R('#a8845c',p+3,24,1,16)}
  R('#5a3e26',0,40,240,4);R('#6e4e32',0,40,240,1);R('#00000030',0,44,240,3);
  // caixas de correio de alumínio
  R('#4a4e56',12,6,40,26);R('#9aa0a8',13,7,38,24);
  for(var cy=0;cy<3;cy++)for(var cx=0;cx<4;cx++){var bx=15+cx*9,by=9+cy*7;R('#b8bec6',bx,by,8,6);R('#d0d6dc',bx,by,8,1);R('#4a4e56',bx+2,by+2,4,1);R('#e8e0d0',bx+1,by+4,3,1)}
  R('#e8e0d0',24,8,4,1);R('#a8323e',40,22,3,3); // um papel e um adesivo
  // extintor no lambri
  R('#00000030',56,40,5,2);R('#a8323e',56,28,5,12);R('#c84a52',56,28,2,12);R('#2a2a30',57,26,3,2);R('#e8e0d0',57,33,3,2);R('#7a1e24',55,24,7,2);
  // arandelas de vidro fosco
  [66,172].forEach(function(lx){
    if(!nt){g.globalAlpha=.14;R('#ffe8b0',lx-12,2,30,34);g.globalAlpha=1}
    R('#6a6e76',lx,16,3,3);R('#e8e2d0',lx-2,7,7,9);R('#f6f0e0',lx-1,8,5,3);R('#c8c0ae',lx-2,15,7,1);R('#9aa0a8',lx-1,6,5,1)
  });
  // espelho com moldura de madeira simples
  R('#5a3e26',74,4,10,18);R('#9ab0b8',75,5,8,16);R('#c4d4da',75,5,8,1);R('#c4d4da',76,8,1,6);R('#7a8e96',75,19,8,2);
  // quadro de chaves, relógio e mural de avisos acima da recepção
  R('#5a3e26',88,5,22,17);R('#7a5a3a',89,6,20,15);for(var kk=0;kk<6;kk++){R('#9aa0a8',91+(kk%3)*6,8+(kk/3|0)*7,1,2);R(kk===4?'#7a5a3a':'#c8ccd0',90+(kk%3)*6,10+(kk/3|0)*7,3,3)}
  R('#2a2a30',112,5,16,16);R('#f2efe6',113,6,14,14);R('#2a2a30',119,8,1,6);R('#2a2a30',119,13,4,1);R('#a8323e',120,12,1,1);
  R('#5a3e26',131,5,24,17);R('#b88a5a',132,6,22,15);for(var n=0;n<14;n++)R('#9a6e44',133+Math.floor(rhs(n,9)*20),7+Math.floor(rhs(n,10)*13),1,1);
  R('#e8e0d0',134,8,7,6);R('#3a3a40',135,10,5,1);R('#3a3a40',135,12,4,1);R('#e8c14a',143,7,6,5);R('#3a3a40',144,9,4,1);R('#d8e4ea',140,15,9,5);R('#3a5a8a',141,17,6,1);R('#a8323e',137,8,1,1);R('#3a8a4a',145,7,1,1);
  // elevador (portas de aço que abrem quando ele chega)
  R('#3a3c44',182,4,44,42);R('#8a8e96',182,4,44,1);R('#2a2c32',182,45,44,1);
  R('#2a2d36',184,6,40,38);
  var ab=elevAbre();R('#12121a',186,8,36,36);R(ab>0?'#e8d08a':'#2a2a34',186,8,36,2);
  if(ab>0){R('#d8c88a',188,12,32,28);R('#a8a498',188,12,32,1);R('#c8c0a0',190,14,12,10);R('#e8e0c0',190,14,12,1)}
  var dw=Math.round(18*(1-ab));
  if(dw>0){R('#9a9ea8',186,8,dw,36);R('#b8bcc6',186,8,dw,1);R('#7a7e88',186+dw-1,8,1,36);R('#9a9ea8',222-dw,8,dw,36);R('#b8bcc6',222-dw,8,dw,1);R('#7a7e88',222-dw,8,1,36)}
  R('#1a1a20',196,0,20,6);R('#0a2a14',198,1,16,4);R(ab>0||!(Math.floor(t0*2)%2)?'#5aff7a':'#2a7a3a',203,2,6,2);   // indicador de andar
  R('#1a1a20',227,20,3,10);R(ab>0?'#e8c14a':'#5aff7a',228,22,1,2);R('#c9a86a',228,26,1,2);                      // botão de chamada
  // luz da rua pela porta (reflexo no piso perto da saída)
  if(dl>.3){g.globalAlpha=.1*dl;for(var d=0;d<5;d++)R('#fff2c0',100+d*8,150+d*2,14,3);g.globalAlpha=1}
  // tapete vermelho com borda simples, da porta até a recepção
  R('#00000028',108,86,44,72);
  R('#5a1a1e',108,84,40,72);R('#8a2a2e',110,86,36,68);R('#9a3a3a',110,86,36,1);
  R('#c8b89a',113,89,30,1);R('#c8b89a',113,150,30,1);R('#c8b89a',113,89,1,62);R('#c8b89a',142,89,1,62);
  for(var r=98;r<146;r+=12){R('#6a1e22',124,r,8,2);R('#6a1e22',127,r-2,2,6)}
  // recepcionista (atrás do balcão)
  if(!nt)person(120,66,{h:'#1a1410',s:'#d9b08a',b:'#2a3a5a',l:'#1a1a22'},Math.floor(t0*1.1)%9===0?1:0,false);
  if(!nt){R('#d8d2c4',119,56,3,6);R('#a8323e',120,57,1,5)} // gravata
  // balcão de madeira com tampo de fórmica
  R('#00000040',78,82,88,4);
  R('#3a2414',76,64,88,20);R('#7a5434',77,70,86,13);R('#8a6440',77,70,86,1);R('#4a2e1a',77,82,86,2);
  for(var qq=0;qq<=70;qq+=14){R('#6a4628',79+qq,73,11,8);R('#8a6238',79+qq,73,11,1);R('#5a3a20',79+qq,80,11,1)}
  R('#d8d0c0',74,62,92,8);R('#ece6d8',74,62,92,1);R('#a89e8c',74,69,92,1);
  R('#2a2a30',108,74,24,5);R('#e8e0d0',111,75,18,3);R('#3a3a40',113,76,14,1); // plaquinha "recepção"
  // sineta, telefone, livro de registro, interfone e planta
  R('#9aa0a8',92,59,5,3);R('#c8ccd0',93,57,3,3);
  R('#2a2a30',80,57,7,4);R('#3a3a40',80,57,7,1);R('#2a2a30',81,56,5,1);
  R('#2a3a2a',142,56,3,6);R('#3f8a4a',138,52,11,5);R('#5aaa5a',140,50,7,4);R('#3f8a4a',134,55,5,3);R('#a85a42',141,59,5,3);
  R('#3a5a8a',100,59,12,3);R('#e8e0d0',100,59,12,1);R('#3a3a40',101,60,10,1);
  R('#c8ccd0',152,57,6,5);R('#3a3a40',153,58,4,1);R('#5aaa5a',156,60,1,1);
  // sofá verde de couro, mesinha de centro e revistas
  R('#00000030',18,116,42,4);
  R('#1f3d2e',18,100,40,18);R('#2f5a44',20,102,36,12);R('#3d7058',20,102,36,2);R('#1f3d2e',18,100,4,18);R('#1f3d2e',54,100,4,18);R('#3d7058',20,108,36,1);
  R('#00000020',37,102,1,12);R('#4a8068',22,103,3,1);R('#264a38',44,110,6,2); // brilho e um desgaste no couro
  R('#00000030',30,130,22,3);R('#7a5a3a',30,122,20,10);R('#8a6a44',30,122,20,1);R('#5a3a22',32,131,3,2);R('#5a3a22',45,131,3,2);R('#9ac8d8',33,124,14,5);R('#e8f4ff',33,124,14,1);
  R('#a8323e',36,124,6,3);R('#e8e0d0',44,125,4,2);R('#e8c14a',35,128,5,2);
  // lixeira ao lado do sofá
  R('#00000030',62,114,6,2);R('#5a5e66',62,107,6,7);R('#7a7e86',62,107,6,1);R('#3a3e46',63,109,4,1);
  // poltronas e mesa lateral com abajur (lado direito)
  R('#00000030',190,118,26,3);R('#4a2a1a',190,102,24,18);R('#6a3a28',192,104,20,12);R('#7a4a34',192,104,20,2);R('#4a2a1a',190,102,3,18);R('#4a2a1a',211,102,3,18);R('#5a3222',196,110,12,1);
  R('#00000030',218,106,12,3);R('#5a3a22',218,98,10,10);R('#7a5230',218,98,10,2);R('#e8e2d0',221,91,5,6);R('#f6f0e0',222,92,3,3);R('#6a6e76',223,97,1,2);
  if(!nt){g.globalAlpha=.12;R('#ffe8b0',212,86,30,30);g.globalAlpha=1}
  // plantas grandes em vasos de cerâmica
  R('#00000030',12,146,16,3);R('#8a4a38',12,138,14,10);R('#a85a42',12,138,14,2);R('#6a3a2a',12,146,14,2);R('#3a8a4a',10,124,6,16);R('#5aaa5a',15,120,6,20);R('#3a8a4a',20,125,6,15);R('#2f7a3a',13,128,3,8);
  R('#00000030',212,148,18,3);R('#8a4a38',214,138,14,10);R('#a85a42',214,138,14,2);R('#6a3a2a',214,146,14,2);R('#3a8a4a',212,122,6,18);R('#5aaa5a',218,118,6,22);R('#3a8a4a',224,123,6,17);R('#2f7a3a',216,126,3,8);
  // porta-guarda-chuva perto da saída
  R('#00000030',97,154,7,2);R('#4a4e56',97,147,7,8);R('#6a6e76',97,147,7,1);R('#2a3a6a',98,143,1,5);R('#a8323e',100,144,1,4);R('#3a3a40',102,142,1,6);
  // zelador varrendo
  var zx=Math.round(zel.x),mv=Math.floor(zel.ph*6)%2;
  if(!nt){R('#00000040',zx-5,ZY,10,2);
  person(zx,ZY,{h:'#8a8478',s:'#c9a07a',b:'#3a6a8a',l:'#2a2f3a'},mv,false);
  var dd=zel.d,sw=Math.round(Math.sin(zel.ph*7)*2);
  R('#7a5a2a',zx+dd*6,ZY-9,1,9);R('#7a5a2a',zx+dd*7,ZY-6,1,6);                          // cabo
  R('#c9a850',zx+dd*8+(dd<0?-3:0)+sw,ZY-1,4,2);R('#a88830',zx+dd*8+(dd<0?-3:0)+sw,ZY,4,1);   // cerdas
  for(var s=0;s<3;s++){var pt=Math.floor(zel.ph*5+s)%4;R('#b8b2a4',zx-dd*(5+s*3)-pt,ZY-1-(s%2),1,1)}}  // poeirinha atrás
  // capacho de boas-vindas
  R('#3a2e22',112,150,32,7);R('#5a4632',113,151,30,5);for(var c2=115;c2<142;c2+=3)R('#4a3a28',c2,151,1,5);
  // porta de saída (parede de baixo) e interfone
  R('#9a7650',0,160,240,16);R('#5a3e26',0,160,240,2);R('#a8845c',0,162,240,1);
  R('#3a2414',108,157,40,19);R('#5a3a22',110,159,36,17);R('#7a5230',110,159,36,1);
  R('#9ac8d8',114,162,12,11);R('#9ac8d8',130,162,12,11);R('#e8f4ff',114,162,12,1);R('#e8f4ff',130,162,12,1);R('#3a2414',127,159,2,17);R('#c8ccd0',142,169,2,3);R('#c8ccd0',124,169,2,3);
  R('#3a3c44',152,164,5,7);R('#9aa0a8',153,165,3,2);R('#5aaa5a',154,168,1,1);
  if(nt){ // saguão vazio e quase sem luz: só o elevador e a porta da rua ficam acesos (luz suave, sem caixas duras)
    g.globalAlpha=.68;R('#070914',0,0,240,176);g.globalAlpha=1;
    g.save();g.globalCompositeOperation='lighter';
    var pu=.92+.08*Math.sin(t0*3);
    // elevador: luz quente que sai do painel e das portas, banhando a parede e caindo sobre o piso
    var e1=g.createRadialGradient(204,26,2,204,26,58);e1.addColorStop(0,'rgba(255,214,140,'+(.46*pu).toFixed(3)+')');e1.addColorStop(.45,'rgba(235,175,95,'+(.2*pu).toFixed(3)+')');e1.addColorStop(1,'rgba(200,140,70,0)');
    g.fillStyle=e1;g.fillRect(130,0,110,100);
    g.save();g.translate(204,60);g.scale(1,.5);
    var e2=g.createRadialGradient(0,0,2,0,0,46);e2.addColorStop(0,'rgba(255,205,130,'+(.26*pu).toFixed(3)+')');e2.addColorStop(1,'rgba(220,160,80,0)');
    g.fillStyle=e2;g.fillRect(-50,-50,100,100);g.restore();
    // porta da rua: luz fria do poste entrando pelos vidros e espalhando no piso e no tapete
    var d1=g.createRadialGradient(128,168,2,128,168,50);d1.addColorStop(0,'rgba(170,208,240,.36)');d1.addColorStop(.5,'rgba(120,165,215,.13)');d1.addColorStop(1,'rgba(90,130,190,0)');
    g.fillStyle=d1;g.fillRect(70,112,116,64);
    g.save();g.translate(128,158);g.scale(1,.55);
    var d2=g.createRadialGradient(0,0,2,0,0,36);d2.addColorStop(0,'rgba(160,200,235,.2)');d2.addColorStop(1,'rgba(120,160,210,0)');
    g.fillStyle=d2;g.fillRect(-40,-40,80,80);g.restore();
    g.restore();
    R('#5aff7a',203,2,6,2);R('#9aff9a',204,2,3,1);
    // vidros da porta mais acesos pela luz de fora
    g.globalAlpha=.5;R('#9ac8d8',114,162,12,11);R('#9ac8d8',130,162,12,11);g.globalAlpha=1;
  }
}
window.drawRecepInt=drawRecepInt;

// ---------- desenho: apartamento ----------
function drawAptorInt(){
  // Mudou: apartamento limpo e acolhedor (piso de tábua com veios, parede sálvia com sanca e rodapé, cama arrumada com manta, criado-mudo com livros
  // e porta-retrato virado, calendário riscado, prateleira de livros intocados, caixa de mudança em cima do armário, jaqueta no cabide, planta lutando,
  // tapete de bordas, sofá com manta e almofadas, luz de abajur à noite); janela, garrafa, feixe de luz, mesa/notebook e porta nos mesmos lugares.
  var t0=typeof t==='number'?t:0,dl=daylight(),ga=function(a){g.globalAlpha=a};
  // piso de tábua corrida clara, com veios e nós discretos
  for(var y=28;y<176;y+=10)for(var x=-14;x<252;x+=36){var ox=x+((y/10)%2?18:0),hv=rhs(ox+40,y);
    R(hv<.33?'#b88a56':hv<.66?'#c29660':'#bc8e5a',ox,y,36,10);R('#9a7044',ox,y+9,36,1);R('#a87c4c',ox,y,1,10);R('#cca06a',ox+1,y,35,1);
    R('#b0844f',ox+4+Math.floor(hv*14),y+4,10+Math.floor(hv*8),1);if(hv>.85)R('#9a7044',ox+20,y+5,2,2)}
  for(var f=0;f<12;f++)R('#ffffff14',(f*57)%210+10,40+(f*41)%110,10,1);
  // parede verde-sálvia com textura suave, sanca branca e rodapé
  R('#8fa08a',0,0,240,28);for(var w=0;w<240;w+=8){R('#889883',w,0,3,28);R('#98a993',w+5,0,1,28)}
  R('#e8e4da',0,0,240,2);R('#c8c2b4',0,2,240,1);
  R('#e8e4da',0,24,240,5);R('#ffffff',0,24,240,1);R('#c8c2b4',0,28,240,1);R('#00000030',0,29,240,3);
  // janela grande com vista do bairro residencial
  var WX=76,WY=4,WW=112,WH=19;
  R('#e8e4da',WX-3,WY-2,WW+6,WH+4);R('#ffffff',WX-3,WY-2,WW+6,1);
  g.save();g.beginPath();g.rect(WX,WY,WW,WH);g.clip();
  // céu: do dia claro à noite estrelada, com faixa alaranjada no entardecer/amanhecer
  var ceuT=mx('#0b1230','#5aa6e0',Math.min(1,dl*1.2)),ceuH=mx('#1c2a4a','#c4e2f2',Math.min(1,dl*1.2)),dus=Math.max(0,1-Math.abs(dl-.25)*4);
  for(var sy=0;sy<WH;sy++){var kk=sy/(WH-1);R(mx(mx(ceuT,ceuH,kk),'#f0a060',dus*.55*kk),WX,WY+sy,WW,1)}
  if(dl<.6){g.globalAlpha=Math.min(1,(.6-dl)*2);for(var st=0;st<26;st++){var sx=WX+(st*37)%WW,sy2=WY+(st*13)%11;R(st%4?'#cfd8f0':'#fff6d0',sx,sy2,1,1)}R('#f4efd8',WX+92,WY+3,4,4);R('#0b1230',WX+94,WY+3,2,3);g.globalAlpha=1}   // estrelas e lua
  if(dl>.25){R('#fff2b0',WX+20+Math.round(dl*0),WY+3,3,3);g.globalAlpha=.3;R('#fff2b0',WX+19,WY+2,5,5);g.globalAlpha=1}                                                      // sol
  var nv=mx('#f2f6fa','#3a4560',1-dl);for(var cl=0;cl<3;cl++){var cx0=WX+((t0*(1.2+cl*.4)+cl*47)%(WW+30))-14;R(nv,cx0,WY+3+cl*3,12,2);R(nv,cx0+3,WY+2+cl*3,7,1);R(nv,cx0+2,WY+5+cl*3,9,1)}  // nuvens
  // colinas ao fundo
  for(var hxx=0;hxx<WW;hxx++){var hh=Math.round(3+Math.sin(hxx*.09)*2+Math.sin(hxx*.23)*1);R(mx('#2a3a4a','#7a9a8a',dl),WX+hxx,WY+13-hh,1,hh+2)}
  // casas distantes e casas próximas, telhados e janelas acesas à noite
  var ac=1-dl,paredes=['#e8d8b8','#d8c0a0','#c8d4d8','#e0c8c0','#d0d8b8'],tel=['#a04a28','#6a6a76','#8a3a28','#5a5a68'];
  for(var hs=0;hs<9;hs++){var hx0=WX+4+hs*13+((hs*7)%5),hy=WY+12;
    R(mx(paredes[hs%5],'#1a2038',ac*.65),hx0,hy,9,6);
    for(var tr=0;tr<3;tr++)R(mx(tel[hs%4],'#14182a',ac*.6),hx0-1+tr,hy-1-tr,11-tr*2,1);
    if(ac>.35&&hs%3!==1){R('#ffd870',hx0+2,hy+2,2,2)}if(ac>.35&&hs%2===0){R('#ffd870',hx0+6,hy+2,2,2)}}
  for(var h2=0;h2<6;h2++){var gx=WX+10+h2*20+((h2*11)%6),gy=WY+16;
    R(mx(paredes[(h2+2)%5],'#1a2038',ac*.65),gx,gy,12,5);
    for(var t2=0;t2<4;t2++)R(mx(tel[(h2+1)%4],'#14182a',ac*.6),gx-1+t2,gy-1-t2,14-t2*2,1);
    R(mx('#5a3a22','#14182a',ac*.6),gx+5,gy+2,2,3);if(ac>.35)R('#ffd870',gx+2,gy+2,2,2);}
  // árvores e poste de luz da rua
  [[WX+6,18],[WX+44,19],[WX+86,18],[WX+104,19]].forEach(function(a){R(mx('#3a8a4a','#12261c',ac*.7),a[0],WY+a[1]-3,5,4);R(mx('#5aaa5a','#1c3a2a',ac*.7),a[0]+1,WY+a[1]-4,3,2)});
  R('#2a2f3a',WX+64,WY+11,1,8);R('#2a2f3a',WX+64,WY+11,3,1);if(ac>.3){R('#ffe08a',WX+66,WY+12,2,2);g.globalAlpha=.25;R('#ffe08a',WX+61,WY+9,10,9);g.globalAlpha=1}
  // carrinho passando na rua
  var cxx=WX+((t0*6)%(WW+20))-10;R('#a8323e',cxx,WY+18,5,2);R('#e8e0d0',cxx+1,WY+17,3,1);
  R(mx('#4a5058','#14182a',ac*.5),WX,WY+WH-1,WW,1);
  g.restore();
  // esquadrias, peitoril com vasinho, cortinas presas com laço e luz entrando
  R('#e8e4da',WX+28,WY,2,WH);R('#e8e4da',WX+56,WY,2,WH);R('#e8e4da',WX+84,WY,2,WH);R('#e8e4da',WX,WY+9,WW,1);R('#ffffff',WX+28,WY,1,WH);R('#ffffff',WX+56,WY,1,WH);R('#ffffff',WX+84,WY,1,WH);
  R('#c8c2b4',WX-3,WY+WH+1,WW+6,2);R('#e8e4da',WX-3,WY+WH+1,WW+6,1);
  R('#a85a42',WX+40,WY+WH-3,5,4);R('#c86a4e',WX+40,WY+WH-3,5,1);R('#4a8a4a',WX+40,WY+WH-6,2,3);R('#5aaa5a',WX+42,WY+WH-7,2,4);R('#3a7a3a',WX+44,WY+WH-5,1,2); // vasinho
  R('#8a6a3a',WX-8,WY-4,WW+16,2);R('#a88a5a',WX-8,WY-4,WW+16,1);R('#6a4e2a',WX-9,WY-5,2,4);R('#6a4e2a',WX+WW+7,WY-5,2,4);
  R('#d8c8a8',WX-6,WY-2,8,WH+6);R('#e8d8b8',WX-4,WY-2,3,WH+6);R('#c4b494',WX-6,WY-2,1,WH+6);R('#d8c8a8',WX+WW-2,WY-2,8,WH+6);R('#e8d8b8',WX+WW+3,WY-2,3,WH+6);R('#c4b494',WX+WW+5,WY-2,1,WH+6);
  R('#8a6a3a',WX-6,WY+11,8,1);R('#8a6a3a',WX+WW-2,WY+11,8,1);
  if(dl>.3){ga(.15*dl);for(var d=0;d<6;d++)R('#ffe8a0',WX+4+d*16,30+d*4,24,5);ga(.06*dl);for(var d2=0;d2<6;d2++)R('#ffe8a0',WX+8+d2*16,34+d2*4,16,4);ga(1)}
  // calendário com os dias riscados
  R('#c8c2b4',57,6,12,15);R('#f2efe6',58,7,10,13);R('#a8323e',58,7,10,3);R('#e8e4da',60,8,6,1);
  for(var cd=0;cd<12;cd++){var cxx=59+(cd%4)*2,cyy=11+(cd/4|0)*3;R(cd<7?'#a8323e':'#8a8478',cxx,cyy,1,1)}R('#6a6e76',63,5,1,2);
  // quadro de paisagem e prateleira com livros que ninguém abre (parede acima da cama)
  R('#5a3e26',22,6,18,13);R('#e8e0d0',23,7,16,11);R('#7aaacc',24,8,14,5);R('#4a8a5a',24,13,14,4);R('#e8c14a',31,9,3,3);R('#3a6a4a',27,12,4,1);
  R('#00000030',43,17,12,1);R('#8a6a3a',42,15,14,2);R('#a88a5a',42,15,14,1);
  R('#3a5a8a',43,9,2,6);R('#a8323e',45,10,2,5);R('#e8c14a',47,8,2,7);R('#4a7a5a',49,10,2,5);R('#6a4a7a',51,11,4,4);R('#d8d0c0',51,11,4,1);
  // jaqueta pendurada no cabide (parede à direita do armário)
  R('#8a6a3a',228,4,6,1);R('#5a3e26',230,3,2,2);
  R('#2a3a2a',226,6,10,13);R('#3a4a34',227,6,8,12);R('#2a3a2a',230,7,2,9);R('#4a5a40',227,6,3,1);R('#4a5a40',232,6,3,1);R('#c8ccd0',230,10,1,1);R('#c8ccd0',230,13,1,1);R('#2a3a2a',226,18,3,3);R('#2a3a2a',233,18,3,3);
  // cama arrumada, simples no meio (área da animação de deitar)
  ga(.35);R('#000',18,82,32,5);R('#000',48,38,2,46);ga(1);
  R('#3a2818',16,36,32,48);R('#5e4630',16,36,32,6);R('#7a5c3e',17,37,30,1);R('#4a3624',16,41,32,1);
  R('#e8e4da',19,42,26,8);R('#ffffff',20,42,12,2);R('#ffffff',33,42,11,2);R('#d0ccc0',19,49,26,1);R('#d0ccc0',32,43,1,6);
  R('#3a5a8a',18,50,28,32);R('#4a6a9a',18,50,28,3);R('#e8e4da',18,50,28,1);R('#2f4a72',18,80,28,2);R('#2f4a72',44,53,2,27);
  R('#8a6a3a',18,74,28,6);R('#a88a5a',18,74,28,1);R('#6a4e2a',18,79,28,1);for(var mt2=20;mt2<46;mt2+=4)R('#c8a870',mt2,76,2,1); // manta dobrada aos pés
  R('#4a3624',16,82,3,2);R('#4a3624',45,82,3,2);
  // criado-mudo com abajur, livros empilhados e porta-retrato virado
  R('#00000030',50,52,10,3);R('#4a2e1a',50,42,10,10);R('#7a5230',50,42,10,2);R('#5a3a22',51,47,8,1);R('#c9a86a',54,49,2,1);
  R('#f6e6b0',52,34,6,7);R('#fff6d0',53,35,4,3);R('#e0d0a0',52,40,6,1);R('#8a6a3a',54,41,2,2);
  R('#3a2818',57,43,3,3);R('#5a3e26',57,43,3,1);
  if(dl<.5){ga(.16*(1-dl));R('#ffe08a',40,28,34,34);ga(.08*(1-dl));R('#ffe08a',34,22,46,46);ga(1)}
  // tapete com borda trabalhada e mesa de centro (no meio da sala), com a garrafa de vinho
  R('#00000020',88,76,70,34);R('#4a3a6a',86,74,70,34);R('#c9a86a',86,74,70,1);R('#c9a86a',86,107,70,1);R('#c9a86a',86,74,1,34);R('#c9a86a',155,74,1,34);
  R('#6a5a8a',89,77,64,28);R('#5a4a7a',91,79,60,24);R('#6a5a8a',93,81,56,20);
  for(var rr=0;rr<5;rr++){R('#c9a86a',96+rr*12,89,6,1);R('#c9a86a',98+rr*12,87,2,5)}
  for(var fr=88;fr<156;fr+=3){R('#d8c8a0',fr,73,1,1);R('#d8c8a0',fr,108,1,1)}
  R('#00000030',107,96,30,3);R('#6a4a28',105,82,32,14);R('#8a6a3a',106,83,30,12);R('#a88a52',106,83,30,2);R('#6a4a28',106,93,30,2);R('#5a3a22',108,95,3,3);R('#5a3a22',131,95,3,3);
  R('#a8323e',110,88,7,3);R('#e8e0d0',111,87,5,1);R('#7a1f2c',110,90,7,1); // revista
  R('#c8e0e8',128,87,3,4);R('#e8f4ff',128,87,3,1);R('#7a1f34',128,89,3,2);R('#c8e0e8',129,91,1,2);R('#a8b8c0',128,93,3,1); // taça
  var gl=(aluguel.casas&&aluguel.casas.ap12&&aluguel.casas.ap12.goles!=null)?aluguel.casas.ap12.goles:UNIDADES.ap12.garrafa.goles;
  if(gl>0){var fh=Math.max(1,Math.round(gl/UNIDADES.ap12.garrafa.goles*7));
    R('#1e3a2c',119,76,4,12);R('#2c5a44',120,76,2,12);R('#3a6a50',120,78,1,8);R('#7a1f34',119,88-fh,4,fh);R('#a8324a',120,88-fh,1,fh);
    R('#1e3a2c',120,72,2,5);R('#b89a52',120,71,2,2);R('#e8dcc0',119,82,4,3);R('#a8323e',120,83,2,1)}
  // sofá azul-acinzentado com almofadas e manta
  R('#00000030',160,126,52,4);R('#3a4a5e',160,104,52,24);R('#52667e',162,108,48,16);R('#62788e',162,108,48,2);R('#3a4a5e',160,104,5,24);R('#3a4a5e',207,104,5,24);R('#2a3646',160,124,52,4);
  R('#4a5e74',185,110,1,13);R('#2a3646',160,104,52,1);
  R('#a8323e',166,110,10,10);R('#c8424e',166,110,10,2);R('#8a2a34',170,114,2,2);R('#e8c14a',196,110,10,10);R('#f0d46a',196,110,10,2);R('#c8a43a',200,114,2,2);
  R('#c8b890',178,108,12,15);R('#d8c8a0',178,108,12,2);for(var mm=180;mm<190;mm+=3)R('#b8a880',mm,111,1,11);R('#c8b890',176,121,4,4); // manta jogada
  // armário-depósito alto (mesmo lugar da geladeira), com a caixa de mudança em cima
  ga(.4);R('#000',194,58,32,5);ga(1);
  R('#2a1810',196,12,28,46);R('#6a4428',197,13,26,44);R('#7a5230',197,13,26,2);R('#4a2e1a',199,16,10,38);R('#4a2e1a',211,16,10,38);
  R('#7a5230',200,17,8,36);R('#7a5230',212,17,8,36);R('#8a6238',200,17,8,1);R('#8a6238',212,17,8,1);
  R('#c9a86a',207,32,2,8);R('#c9a86a',211,32,2,8);R('#e8d08a',207,32,1,8);
  R('#c9a86a',204,44,4,5);R('#e8d08a',205,45,2,1);R('#3a2a14',205,47,2,1);   // cadeado
  R('#2a1810',196,58,28,2);
  R('#7a5a32',201,6,18,9);R('#a8824a',202,7,16,7);R('#c4a066',202,7,16,1);R('#8a6a3a',209,7,2,7);R('#d8d0b8',203,9,5,3);R('#3a3a40',204,10,3,1);R('#b8945a',198,8,4,2);R('#b8945a',218,8,4,2); // caixa de mudança aberta
  // planta grande tentando sobreviver (uma folha amarelando)
  R('#00000030',12,146,16,3);R('#8a4a38',12,138,14,10);R('#a85a42',12,138,14,2);R('#6a3a2a',12,146,14,2);R('#3a2a1c',13,139,12,1);
  R('#3a8a4a',10,124,6,16);R('#5aaa5a',15,120,6,20);R('#3a8a4a',20,125,6,15);R('#2f7a3a',13,128,3,8);R('#c8b04a',21,128,4,3);R('#a8903a',23,131,2,2);
  // luminária de chão
  R('#00000030',167,98,8,2);R('#5a4a3a',168,96,6,2);R('#8a6a3a',170,64,2,34);R('#a88a5a',170,64,1,34);R('#c9a86a',166,60,10,5);R('#e8d8a8',166,60,10,1);R('#fff6d0',168,61,6,3);
  if(dl<.5){ga(.14*(1-dl));R('#ffe08a',154,50,36,40);ga(.07*(1-dl));R('#ffe08a',146,44,52,60);ga(1)}
  // mesa e notebook (notebook.js)
  if(window.alcNote)alcNote.draw();
  // porta de saída
  R('#c8c2b4',0,160,240,16);R('#e8e4da',0,160,240,2);R('#a8a294',0,162,240,1);
  R('#5a3a22',109,157,38,19);R('#7a5230',110,157,36,19);R('#8a6238',112,159,32,17);R('#9a7248',112,159,32,1);R('#6a4428',116,163,10,10);R('#6a4428',130,163,10,10);R('#7a5230',117,164,8,8);R('#7a5230',131,164,8,8);R('#e8d08a',141,169,2,3);
  R('#7a1f2c',106,148,44,9);R('#e8d9b8',108,150,40,1);R('#e8d9b8',108,154,40,1);R('#5a1620',106,156,44,1);
}
window.drawAptorInt=drawAptorInt;

// ---------- fachada do Edifício Primavera ----------
// Mudou: o prédio PR agora é desenhado inteiro aqui (laje com caixa d'água, antena e ar-condicionado; reboco bege anos 90 com
// faixas de pastilha marrom, janelas com moldura/cortinas, varandas com grade e plantas, varal, umidade leve; térreo com
// revestimento de pedra, marquise, letreiro na platibanda, porta de vidro centralizada em x=1017, interfone, número e degrau). Outros prédios: original.
var resPredioOrig=resPredio;
resPredio=function(p,night,sd){
  if(p!==PR)return resPredioOrig.apply(this,arguments);
  var x=p[0],y=p[1],w=p[2],h=p[3],rh=Math.round(h*.26),fy=y+rh,cx=x+Math.floor(w/2),by=y+h,i,f;
  if(x>VX1||x+w<VX0||y>VY1||by+4<VY0)return;
  var q=function(a,b){return rhs(a*13+7,b*29+sd)};
  R('#00000045',x+3,by-1,w,4);
  // ---- laje: platibanda, impermeabilização manchada, ralos, claraboias, casa de máquinas com caixa d'água, antena, ar-condicionado
  R('#4a4c54',x,y,w,rh);R('#55575f',x+3,y+3,w-6,rh-5);
  for(i=0;i<40;i++)R(q(i,1)<.5?'#5e6068':'#4e5058',x+4+Math.floor(q(i,2)*(w-12)),y+4+Math.floor(q(i,3)*(rh-8)),2+Math.floor(q(i,4)*4),1);
  R('#4c4e56',x+60,y+6,14,5);R('#4c4e56',x+150,y+9,10,4); // manchas de chuva
  R('#7a7c84',x,y,w,2);R('#6a6c74',x,y,2,rh);R('#6a6c74',x+w-2,y,2,rh);R('#3a3c44',x+2,y+2,w-4,1);
  R('#2a2c32',x+5,y+rh-5,3,2);R('#2a2c32',x+w-8,y+rh-5,3,2); // ralos
  [x+8,x+w-28].forEach(function(sx){R('#2e3038',sx,y+5,20,9);R('#7a8a96',sx+1,y+6,18,7);R('#9aaab6',sx+1,y+6,18,1);R('#5a6a76',sx+9,y+6,1,7);R('#00000030',sx,y+14,20,1)});
  R('#2e3038',cx-13,y+3,26,15);R('#8a8478',cx-12,y+4,24,13);R('#a8a296',cx-12,y+4,24,1);R('#6a665c',cx-12,y+16,24,1); // casa de máquinas
  R('#6a7e8a',cx-8,y+6,16,7);R('#8a9eaa',cx-8,y+6,16,1);R('#4a5a66',cx-8,y+12,16,1);R('#5a3a2a',cx+5,y+14,3,3); // caixa d'água e porta
  R('#2a2a30',cx+30,y+2,1,12);R('#2a2a30',cx+27,y+4,7,1);R('#2a2a30',cx+28,y+7,5,1);R('#2a2a30',cx+29,y+10,3,1);R('#00000040',cx+31,y+4,1,10); // antena
  [x+44,x+w-56].forEach(function(ax){R('#00000030',ax+1,y+13,9,2);R('#b8bcc0',ax,y+7,9,6);R('#d0d4d8',ax,y+7,9,1);R('#7a7e86',ax+2,y+9,4,3);R('#9aa0a8',ax+3,y+10,2,1)});
  // ---- cornija entre laje e fachada
  R('#e0d8c6',x,fy-1,w,2);R('#8a8478',x,fy+1,w,1);
  // letreiro discreto na platibanda
  R('#4a3a2c',cx-25,fy-9,50,10);R('#e8e0cc',cx-24,fy-8,48,8);R('#c8bea8',cx-24,fy-1,48,1);
  g.font='7px Pixelify Sans,monospace';g.fillStyle='#4a3a2c';g.fillText('PRIMAVERA',cx-20,fy-2,40);
  // ---- fachada: reboco bege com textura leve
  R('#c4b9a2',x,fy+2,w,h-rh-2);
  for(i=0;i<70;i++)R(q(i,5)<.5?'#cbc0aa':'#bdb29b',x+2+Math.floor(q(i,6)*(w-6)),fy+3+Math.floor(q(i,7)*(h-rh-22)),2,1);
  R('#d2c8b2',x,fy+2,2,h-rh-2);R('#a89e88',x+w-2,fy+2,2,h-rh-2);
  // ---- três andares: faixa de pastilha marrom, janelas, varandas
  var nj=Math.floor((w-22)/14)+1,x0=x+Math.round((w-((nj-1)*14+8))/2),fl=Math.floor((h-rh-14)/13);
  for(f=0;f<fl;f++){
    var wy=fy+4+f*13;
    R('#7a5a44',x,wy+11,w,2);R('#8a6a52',x,wy+11,w,1);for(i=x+1;i<x+w;i+=3)R('#6a4c38',i,wy+12,1,1); // pastilhas
    for(i=0;i<nj;i++){
      var wx=x0+i*14,lit=night&&mod(sd+i*5+f*3,6)<3,cv=Math.floor(q(i,f+20)*4),bal=(i%4===1||i%4===2)&&f<fl;
      // moldura e vidro
      R('#7a7262',wx-1,wy-1,10,11);R('#e8e2d4',wx-1,wy-1,10,1);
      if(lit){R('#f0d890',wx,wy,8,9);R('#fff0b8',wx,wy,8,2);if(cv===1){R('#c8905a',wx,wy,2,9);R('#c8905a',wx+6,wy,2,9)}else if(cv===2)R('#d8c098',wx,wy,8,4)}
      else if(night){R('#1b1d26',wx,wy,8,9);R('#262a36',wx,wy,8,2);if(cv===1){R('#2a2228',wx,wy,2,9);R('#2a2228',wx+6,wy,2,9)}}
      else{R('#7a98ac',wx,wy,8,9);R('#a4bccb',wx,wy,8,2);R('#c4d6e0',wx+1,wy+3,1,1);R('#c4d6e0',wx+2,wy+2,1,1);R('#5e7a8e',wx,wy+7,8,2);
        if(cv===1){var cc=['#a85a4a','#6a7a5a','#c8a870','#5a6a8a'][mod(i+f,4)];R(cc,wx,wy,2,9);R(cc,wx+6,wy,2,9)}else if(cv===2){R('#d8d0c0',wx,wy,8,3);R('#b8b0a0',wx,wy+2,8,1)}else if(cv===3)R('#e0d8c8',wx,wy+5,8,4)}
      R('#9a9282',wx+4,wy,1,9);R('#9a9282',wx,wy+4,8,1);
      // varanda pequena com grade, ou peitoril simples
      if(bal){R('#00000030',wx-2,wy+10,12,1);R('#8a8478',wx-2,wy+8,12,2);R('#a8a296',wx-2,wy+8,12,1);for(var k=wx-2;k<wx+10;k+=2)R('#4a4c54',k,wy+6,1,2);R('#4a4c54',wx-2,wy+6,12,1);
        var it=Math.floor(q(i,f+40)*4);
        if(it===0){R('#8a4a38',wx-1,wy+6,3,2);R('#3a7a44',wx-1,wy+4,3,2);R('#d85a7a',wx,wy+4,1,1)}
        else if(it===1){R('#8a4a38',wx+7,wy+6,3,2);R('#4a8a4a',wx+7,wy+3,3,3);R('#5aaa5a',wx+8,wy+3,1,1)}
        else if(it===2&&!night){R('#5a5e66',wx-1,wy+3,10,1);R('#a8323e',wx,wy+4,2,2);R('#e8e0d0',wx+3,wy+4,2,3);R('#3a5a8a',wx+6,wy+4,2,2)}} // varal
      else{R('#e0d8c6',wx-1,wy+9,10,1);R('#a89e88',wx-1,wy+10,10,1)}
      // ar-condicionado de janela, umidade escorrendo
      if(!bal&&q(i,f+60)<.22){R('#b8bcc0',wx+9,wy+3,4,4);R('#d0d4d8',wx+9,wy+3,4,1);R('#7a7e86',wx+10,wy+5,2,1);R('#a89e88',wx+11,wy+7,1,3)}
      if(q(i,f+80)<.3){g.globalAlpha=.35;R('#8a8068',wx+1+Math.floor(q(i,f+81)*5),wy+10,1,3+Math.floor(q(i,f+82)*3));g.globalAlpha=1}
    }
  }
  // ---- térreo: revestimento de pedra, janelas da portaria com grade, marquise, porta, interfone, número, degrau
  var gy=fy+4+fl*13;
  R('#8a8274',x,gy,w,by-gy);R('#a0988a',x,gy,w,1);
  for(var yy=gy+2;yy<by;yy+=4)for(i=x+((yy/4|0)%2)*5;i<x+w;i+=10)R('#7a7264',i,yy,1,3);
  for(i=gy+3;i<by;i+=4)R('#7e7668',x,i,w,1);
  [cx-62,cx-38,cx+24,cx+48].forEach(function(px){R('#4a4438',px-1,gy+2,14,10);R(night?'#d8c080':'#6e8a9c',px,gy+3,12,8);R(night?'#f0d890':'#98b0c0',px,gy+3,12,2);for(var b=px+1;b<px+12;b+=3)R('#3a3a40',b,gy+3,1,8);R('#3a3a40',px,gy+7,12,1)});
  R('#00000040',cx-20,gy+1,40,3);R('#d8d0be',cx-20,gy-3,40,4);R('#f0e8d6',cx-20,gy-3,40,1);R('#8a8274',cx-20,gy,40,1); // marquise
  R('#1b1d26',cx-7,by-14,14,14);R('#3a3c44',cx-7,by-14,14,1);
  R(night?'#e8d090':'#6aa8d8',cx-6,by-13,5,13);R(night?'#e8d090':'#6aa8d8',cx+1,by-13,5,13);R(night?'#fff0c0':'#9ac8e8',cx-6,by-13,5,2);R(night?'#fff0c0':'#9ac8e8',cx+1,by-13,5,2);
  R('#c8ccd0',cx-2,by-7,1,3);R('#c8ccd0',cx+1,by-7,1,3);
  R('#3a3c44',cx+9,by-11,4,6);R('#9aa0a8',cx+10,by-10,2,2);R('#5aaa5a',cx+10,by-7,1,1); // interfone
  R('#e8e0d0',cx-13,by-12,5,4);R('#3a3a40',cx-12,by-11,1,2);R('#3a3a40',cx-10,by-11,2,2); // número
  R('#a8a296',cx-9,by-2,18,2);R('#c8c2b4',cx-9,by-2,18,1);
  if(night){g.globalAlpha=.22;R('#ffe8a0',cx-14,by-12,28,14);g.globalAlpha=1}
};

// ---------- entrada pela rua ----------
OBS.resid.push({x:PORTA.x,y:PORTA.y,my:-24,r:22,f:function(){entrar('recep',128,148)}});

// ---------- interações na recepção ----------
var DESK_NPC={x:120,y:72,my:-30,r:30,f:function(){recepcionista()}};
var ZEL_NPC={get x(){return zel.x},y:ZY,my:-28,r:24,f:function(){zelador()}};
var ELEV={x:204,y:58,my:-18,r:24,f:function(){elevador()}};
var SAIDA={x:128,y:160,f:function(){go('resid',PORTA.x,PORTA.y+4)}};
// à noite (depois das 18h) só o morador entra, e o saguão fica vazio: sem recepcionista nem zelador
Object.defineProperty(OBS,'recep',{configurable:true,enumerable:true,get:function(){return noite()?[ELEV,SAIDA]:[DESK_NPC,ZEL_NPC,ELEV,SAIDA]}});
ABRE.recep=function(h){return !!unidade()||(h>=6&&h<18)};
FECH.recep='O saguão do Edifício Primavera está fechado. Visitantes das 6h às 18h; depois disso, só moradores.';
function unidade(){return window.alcAluguel?alcAluguel.unidade(APTO):null}
function elegivel(){return honra>HONRA_MIN&&!notaBebado()}

function zelador(){
  if(dlg||P.dead)return;
  var n=NT.zelN=(NT.zelN||0);NT.zelN++;
  var L=[
    [['Zelador','Bom dia. Cuidado onde pisa, acabei de passar a vassoura.'],['Zelador','Esse prédio é de gente de prestígio. A administração não gosta de confusão.']],
    [['Zelador','Já vi morador ser barrado por andar mal falado na vizinhança. Honra aqui pesa mais que dinheiro.'],['Zelador','Dizem que, pra morar aqui, a pessoa precisa de honra bem alta. Coisa de setenta pra cima, se não me engano.']],
    [['Zelador','E bebida? Nem pense. O Seu da recepção tem faro para bafo. Quem chega cambaleando ouve "volte amanhã".'],['Zelador','Se o senhor quer o apartamento: honra acima de setenta e sóbrio. Simples assim.']],
    [['Zelador','Limpar isso aqui é meu orgulho. Um prédio decente se vê pelo chão.']]
  ];
  talk(L[Math.min(n,L.length-1)]);
}

function elevador(){
  if(dlg||P.dead||elev.on)return;
  var u=unidade();
  if(!u)return talk([['Você','(aperta o botão do elevador)'],['Você','Ele só sobe com a chave de morador. Quem aluga é a recepção.']]);
  if(u.despejado)return go('aptor',128,148); // atrasado: aluguel.js pede o pagamento
  elev.on=true;elev.k0=typeof t==='number'?t:0;ui=true;keys.ArrowLeft=keys.ArrowRight=keys.ArrowUp=keys.ArrowDown=false;
}

var rcp={passo:'q'};
function recepcionista(){
  if(dlg||P.dead)return;
  var u=unidade();
  if(u){
    if(u.despejado)return talk([['Recepcionista','Boa tarde. O apartamento 12 está com o aluguel atrasado, e a porta fica trancada até o pagamento.'],['Recepcionista','Mas fique tranquilo: tudo o que o senhor guardou no depósito continua lá.']]);
    return talk([['Recepcionista','Boa tarde! O apartamento 12 está em dia. Se precisar de algo, é só chamar.']]);
  }
  if(notaBebado())return talk([['Recepcionista','Boa tarde... o senhor está bem? Prefiro que volte quando estiver mais disposto.'],['Recepcionista','Os moradores não gostam de... certos odores no saguão.']]);
  if(honra<=HONRA_MIN)return talk([['Recepcionista','Boa tarde. Posso ajudar?'],['Você','Só olhando.'],['Recepcionista','Claro. Fique à vontade, mas por favor não demore no saguão.']]);
  rcp.passo='q';
  talk([['Recepcionista','Boa tarde! O senhor veio pelo aluguel do apartamento 12?']],function(){abrirRcp()});
}
function abrirRcp(){bagMode='rcp';bagOpen=true;$('bag').hidden=false;$('mm').hidden=true;ui=true;renderRcp()}
function antigas(){return alcAluguel.lista().filter(function(c){return c.id!==APTO&&!c.st.despejado&&!c.propria})}
function textoAntigas(){
  var a=antigas(),n=a.length;
  var ls=a.map(function(c){return '<br>• '+c.nome+(c.st.due!=null?' (próximo vencimento: dia '+c.st.due+')':'')}).join('');
  return 'Você não precisa fazer nada: cada casa tem o seu aluguel e todas ficam ativas ao mesmo tempo. Para se livrar de '+(n>1?'uma delas':'a antiga')+' há dois jeitos: <b>entregar</b> na hora, pelo notebook (aba Moradias, botão Entregar), ou <b>não pagar</b> a próxima cobrança e esperar o despejo. Nos dois casos a casa fica trancada e para de cobrar, e o que você guardou no depósito continua lá. Se mudar de ideia, basta pagar o aluguel de novo para voltar a entrar. Sem multa.<br><br>Suas casas agora:'+ls;
}
function renderRcp(){
  var v=UNIDADES[APTO],tem=money>=v.valor,h='';
  if(rcp.passo==='q'){
    h='<div class="it"><b>Recepcionista</b><span>"O senhor veio pelo aluguel do apartamento 12?"</span></div>'
     +'<div class="it"><button class="b" data-j="rcp_sim">Sim, vim pelo apartamento</button><button class="b" data-j="rcp_nao">Não, obrigado</button></div>';
  }else if(rcp.passo==='termos'){
    h='<div class="it"><b>Apartamento 12</b><span>'+fm(v.valor)+' a cada 2 semanas, pago adiantado. Tem cama de verdade (descansa melhor), mesa para o notebook, cozinha americana e um depósito: o que o senhor guardar lá fica seguro, mesmo se o aluguel atrasar.</span></div>'
     +'<div class="it"><span>Seu dinheiro: '+fm(money)+(tem?'':' · falta dinheiro')+'</span></div>'
     +'<div class="it"><button class="b" data-j="rcp_alugar"'+(tem?'':' disabled')+'>Alugar e pagar '+fm(v.valor)+'</button><button class="b" data-j="rcp_nao">Vou pensar</button>'
     +(antigas().length?'<button class="b" data-j="rcp_antigas">'+(antigas().length>1?'O que fazer com minhas casas antigas?':'O que fazer com minha casa antiga?')+'</button>':'')+'</div>';
  }else if(rcp.passo==='antigas'){
    h='<div class="it"><b>Minhas casas antigas</b><span>'+textoAntigas()+'</span></div>'
     +'<div class="it"><button class="b" data-j="rcp_volta">Voltar</button></div>';
  }
  $('bag').innerHTML=h;
}
function fechaAluguel(){
  var v=UNIDADES[APTO];
  if(!alcAluguel.alugar(APTO))return;
  lembrar('apto12','Recepcionista','Aluguei o apartamento 12 do prédio por '+fm(v.valor)+' a cada 2 semanas. Tem cama melhor, mesa para o notebook, cozinha americana e um depósito que guarda minhas coisas mesmo se eu atrasar.');
  toggleBag();
  talk([['Recepcionista','Perfeito! Aqui estão as chaves. Apartamento 12, é a porta à direita. Bem-vindo ao prédio.'],['Você','(Alugado. O primeiro pagamento já foi feito.'+(window.garMsgTp?garMsgTp():'')+')']]);
}
EXTR.rcp=renderRcp;
EXTH.rcp=function(j){
  if(j==='rcp_sim'){rcp.passo='termos';return renderRcp()}
  if(j==='rcp_nao'){toggleBag();return talk([['Você','Deixa eu pensar um pouco.'],['Recepcionista','Claro. Quando quiser, é só falar comigo.']])}
  if(j==='rcp_volta'){rcp.passo='termos';return renderRcp()}
  if(j==='rcp_alugar'){
    if(money<UNIDADES[APTO].valor)return;
    return fechaAluguel();
  }
  if(j==='rcp_antigas'){rcp.passo='antigas';return renderRcp()}
};

// ---------- apartamento: cama, notebook, depósito, saída ----------
OBS.aptor=[
  {x:32,y:60,f:function(){cama()}},
  {x:97,y:52,r:28,f:function(){alcNote.abrir()}},
  {x:210,y:68,my:-20,r:28,f:function(){abrirDep()}},
  {x:121,y:89,my:-18,r:26,f:function(){beberGarrafa()}},
  {x:128,y:160,f:function(){go('recep',204,62);say('Desci de elevador.',3)}}
];
function dep(){return alcAluguel.dep(APTO)||{}}
function abrirDep(){if(dlg||P.dead)return;bagMode='dpt';bagOpen=true;$('bag').hidden=false;$('mm').hidden=true;ui=true;renderDpt()}
function renderDpt(){
  var d=dep(),h='<div class="it"><b>Depósito · Apartamento 12</b><span>Guarde o que não quer carregar. Fica aqui mesmo se o aluguel atrasar.</span></div>',n=0;
  Object.keys(pack).forEach(function(k){
    if(!(pack[k]>0)||!ITEMS[k])return;n++;
    if(n===1)h+='<div class="it"><b>Na mochila</b></div>';
    h+='<div class="it">'+ico(k,24)+'<span>'+ITEMS[k].n+' ×'+pack[k]+'</span><button class="b" data-j="dpt_g1_'+k+'">Guardar 1</button>'+(pack[k]>1?'<button class="b" data-j="dpt_gt_'+k+'">Todos</button>':'')+'</div>';
  });
  if(!n)h+='<div class="it"><span>Nada na mochila para guardar.</span></div>';
  var m=0;
  Object.keys(d).forEach(function(k){
    if(!(d[k]>0)||!ITEMS[k])return;m++;
    if(m===1)h+='<div class="it"><b>No depósito</b></div>';
    h+='<div class="it">'+ico(k,24)+'<span>'+ITEMS[k].n+' ×'+d[k]+'</span><button class="b" data-j="dpt_p1_'+k+'">Pegar 1</button>'+(d[k]>1?'<button class="b" data-j="dpt_pt_'+k+'">Todos</button>':'')+'</div>';
  });
  h+='<div class="it"><button class="b" data-x="1">Fechar</button></div>';
  $('bag').innerHTML=h;
}
EXTR.dpt=renderDpt;
EXTH.dpt=function(j){
  var a=j.split('_'),op=a[1],k=a.slice(2).join('_'),d=alcAluguel.dep(APTO);if(!d||!ITEMS[k])return;
  if(op==='g1'||op==='gt'){var q=op==='gt'?pack[k]:1;if(!(pack[k]>=q&&q>0))return;pack[k]-=q;d[k]=(d[k]||0)+q}
  else if(op==='p1'||op==='pt'){var r=op==='pt'?d[k]:1;if(!(d[k]>=r&&r>0))return;d[k]-=r;pack[k]=(pack[k]||0)+r;if(d[k]<=0)delete d[k]}
  renderDpt();
};

// garrafa da mesa de centro: vinho tinto, 5 goles (a casa inicial tem 3). Cada moradia tem a sua garrafa; o apartamento não tem cigarros.
function beberGarrafa(){
  var u=unidade();if(!u)return;var G=UNIDADES[APTO].garrafa;
  if(u.goles==null||u.goles>G.goles)u.goles=G.goles;
  if(u.goles<=0){
    if(pack.vinho>0){pack.vinho--;u.goles=G.goles;return say('Abri uma garrafa nova de vinho e pus na mesa. '+G.goles+' goles de novo.')}
    return say('A garrafa de vinho acabou. Preciso comprar mais vinho.');
  }
  u.goles--;P.L+=beber(G.k,G.dose);P.V-=1;
  say('Um gole de '+G.nome+', encorpado. Sobe devagar. Restam '+u.goles+' goles.'+tolNote);
}

// dormir na cama do apartamento descansa melhor
var dormirOrig=dormir;
dormir=function(i){
  if(sc!=='aptor')return dormirOrig.apply(this,arguments);
  var f=SONO.fator,h=VIDA.sonoHora;SONO.fator=f*.7;VIDA.sonoHora=h*1.5;
  try{dormirOrig.apply(this,arguments)}finally{SONO.fator=f;VIDA.sonoHora=h}
  var m=$('msg');if(m&&m.textContent)m.textContent+=' Cama de verdade: descansei melhor.';
};

// primeira visita
var goOrig=go;
go=function(s,x,y){
  var r=goOrig.apply(this,arguments);
  if(s==='recep'&&sc==='recep'&&noite()&&prim('recepN'))say('O saguão está vazio e na penumbra. Só o elevador continua aceso.',5);
  else if(s==='recep'&&sc==='recep'&&prim('recep'))say('Edifício Primavera: piso de cerâmica, tapete vermelho e cheiro de lustra-móveis. Um lugar que cobra bom comportamento.',6);
  if(s==='aptor'&&sc==='aptor'&&prim('aptor'))say('Apartamento 12: pequeno, limpo e silencioso. É estranho ter paredes sem mofo.',6);
  return r;
};
})();
