// BRECHÓ da área residencial: a casa de telhado vermelho da fileira de baixo (RCASAS[26]) vira loja de roupa usada.
// Aqui ficam: a fachada (porta na ponta esquerda, garagem aberta, placa), o interior, o caixa e o preço das peças.
// Só vende o que o aparencia.js conhece (APAR). Sem aquele arquivo, a casa continua uma casa comum e o jogo roda igual.
// Compra só no caixa: pagou, a peça vai para Mochila > Equipamentos. Não existe como roubar nem como vender de volta.
(function(){
'use strict';
if(typeof RCASAS==='undefined'||!window.APAR||typeof rcsCasaPre!=='function')return;
var B=RCASAS[26],IDX=26;
if(!B)return;

// ---------- preços (centavos) ----------
var PRECO={
  j:{azul:3000,vermelha:3000,terno:9000},
  c:{azul:2000,vermelha:2000,preta:6000}
};

// ---------- fachada ----------
// Usa o mesmo desenho da casa (telhado, paredes, botijão...) e troca só o miolo: janelas, porta e o que ficava junto da porta.
var pre=null;
try{
  var src=rcsCasaPre.toString()
    .replace('const gar=w>=74&&q(4)<.3,gx=x+w-25;','S.K=S.length;const gar=false,gx=x+w-25;')
    .replace('// botijão de gás e bicicleta encostada','S.K2=S.length;');
  if(src.indexOf('S.K=')>=0&&src.indexOf('S.K2=')>=0)pre=(0,eval)('('+src+')');
}catch(e){pre=null}
if(!pre)return; // não deu para separar o desenho: deixa a casa como está

var D=pre(B,IDX);
// sem morador na porta e sem a casa antiga como "morada"
for(var k=CAPC.length-1;k>=0;k--){if(CAPC[k][0]===IDX)CAPC.splice(k,1)}

var X=B[0],Y=B[1],W=B[2],H=B[3],RH=Math.round(H*.58);
var GX=X+22,GW=44;               // vão da garagem
var DX=X+6;                       // moldura da porta (11 de largura)
var PORTA={x:DX+5,y:Y+H+2},GARA={x:GX+GW/2,y:Y+H+2};


function fachada(night){
  var dl=daylight(),kn=luzNoite(),T=typeof t==='number'?t:0,wall=B[5],S=D.S,i,e;
  g.globalAlpha=.12+.22*dl;R('#060a06',X+W,Y+5,4,H-3);R('#060a06',X+4,Y+H,W,3);R('#060a06',X+W,Y+H,3,2);g.globalAlpha=1;
  for(i=0;i<D.S.K;i++){e=S[i];R(e[0],e[1],e[2],e[3],e[4])}
  for(i=D.S.K2;i<S.length;i++){e=S[i];R(e[0],e[1],e[2],e[3],e[4])}
  // ----- porta, na ponta esquerda -----
  var fy=Y+H-15;
  R(shd(wall,.5),DX,fy,11,15);
  R('#3a4a5a',DX+1,fy+1,9,14);R(shd('#3a4a5a',1.25),DX+1,fy+1,9,1);
  R(shd('#3a4a5a',.75),DX+2,fy+3,3,4);R(shd('#3a4a5a',.75),DX+6,fy+3,3,4);R(shd('#3a4a5a',.75),DX+2,fy+9,3,4);R(shd('#3a4a5a',.75),DX+6,fy+9,3,4);
  R('#c8a85a',DX+7,fy+8,1,2);
  R('#d9cfc0',DX+3,Y+H-18,5,3);R('#3a3a40',DX+4,Y+H-17,1,1);R('#3a3a40',DX+6,Y+H-17,1,1);
  R('#6a665c',DX-1,Y+H,13,3);R('#8a8478',DX-1,Y+H,13,2);R('#a8a296',DX-1,Y+H,13,1);
  // luminária da porta
  var lx=DX+13,ly=Y+H-12;
  R('#2a2a30',lx,ly,2,4);R('#4a4a52',lx,ly,2,1);R(kn>.3?'#ffe9a0':'#8a8478',lx,ly+1,2,2);
  // ----- garagem grande, aberta -----
  var top=Y+RH+5,gh=Y+H-top; // altura do vão
  R(shd(wall,.5),GX-2,top-2,GW+4,gh+2);
  var iy=top+4,ih=Y+H-iy;     // parte de dentro (abaixo do rolo do portão)
  var ab=ABRE.brecho(hora());
  if(ab){
  R('#2a2420',GX,iy,GW,ih);R('#352c26',GX,iy,GW,3);R('#3a342c',GX,Y+H-3,GW,3);
  // luz de dentro (lâmpada no teto) e as peças penduradas no arara
  g.globalAlpha=.16+.12*kn;R('#ffe9b0',GX+10,iy,24,ih);g.globalAlpha=1;
  R('#fff2c0',GX+21,iy,2,1);
  R('#8a8e96',GX+3,iy+2,GW-6,1);
  var cores=['#3a5a8a','#a8323e','#16161c','#4d5a42','#c8a85a','#8a5a8a','#3a5a8a','#a8323e'];
  for(i=0;i<8;i++){var cx=GX+4+i*5,c=cores[i];R('#8a8e96',cx+2,iy+1,1,2);R(c,cx,iy+3,5,6);R(shd(c,.72),cx+4,iy+3,1,6);R(shd(c,1.25),cx,iy+3,5,1)}
  R('#8a6a44',GX+GW-8,Y+H-6,6,5);R('#a8855a',GX+GW-8,Y+H-6,6,1);R('#6a4a2a',GX+2,Y+H-5,5,4);
  }else{
    // fechado: portão de rolo baixado, de lâminas de metal, com puxador e cadeado
    R('#6a6e74',GX,iy,GW,ih);
    for(i=0;i<ih;i+=3){R('#8a8e96',GX,iy+i,GW,1);R('#4a4d52',GX,iy+i+2,GW,1)}
    for(i=0;i<GW;i+=11)R('#5a5e64',GX+i,iy,1,ih);
    R('#4a4d52',GX,Y+H-3,GW,3);R('#a0a4a8',GX,Y+H-3,GW,1);
    R('#2a2a30',GX+GW/2-4,Y+H-6,8,2);R('#c8a85a',GX+GW/2+4,Y+H-9,3,4);R('#8a6a2a',GX+GW/2+5,Y+H-8,1,2);
    R('#2a2a30',GX+7,iy+3,1,5);R('#5e6266',GX+13,iy+2,6,1); // riscos e remendos
    g.globalAlpha=.2;R('#0a0a10',GX,iy,GW,2);g.globalAlpha=1;
  }
  // portão de rolo recolhido
  R('#7e8286',GX,top,GW,4);R('#a0a4a8',GX,top,GW,1);R('#5e6266',GX,top+2,GW,1);R('#3a3d42',GX,top+3,GW,1);
  for(i=3;i<GW;i+=4)R('#5e6266',GX+i,top+1,1,2);
  R('#5e6266',GX-1,top,1,gh);R('#5e6266',GX+GW,top,1,gh);
  // rampa de entrada
  R('#8a8478',GX-2,Y+H,GW+4,2);R('#a8a296',GX-2,Y+H,GW+4,1);
  // ----- placa em cima da garagem -----
  var bx=GX-2,bw=GW+4,by=Y+RH-10,bh=12;
  g.globalAlpha=.3;R('#06080a',bx+2,by+bh,bw,2);g.globalAlpha=1;
  R('#8a8e96',bx+6,by-2,1,3);R('#8a8e96',bx+bw-7,by-2,1,3);
  R('#1e1812',bx,by,bw,bh);R('#6a4a2a',bx+1,by+1,bw-2,bh-2);R('#2f5a4a',bx+2,by+2,bw-4,bh-4);R('#4a7a66',bx+2,by+2,bw-4,1);
  // cabide no canto da placa
  var hx=bx+5,hy=by+3;R('#f0e4c0',hx+2,hy,2,1);R('#f0e4c0',hx+3,hy+1,1,1);R('#f0e4c0',hx+1,hy+2,1,1);R('#f0e4c0',hx+4,hy+2,1,1);R('#f0e4c0',hx,hy+3,1,1);R('#f0e4c0',hx+5,hy+3,1,1);R('#f0e4c0',hx,hy+4,6,1);
  g.font='9px Pixelify Sans,monospace';g.fillStyle='#f0e4c0';g.fillText('BRECHÓ',bx+13,by+9,31);
  if(kn>0&&ab){g.globalAlpha=.16*kn;R('#c8ffe0',bx+2,by+2,bw-4,bh-4);g.globalAlpha=1}
  // luz que escapa da garagem e da porta, de noite
  if(kn>0&&ab){g.globalAlpha=.22*kn;R('#ffe9a0',GX-2,Y+H,GW+4,3);R('#ffe9a0',DX-3,Y+H,17,3);R('#ffe9a0',lx-3,ly-2,8,8);g.globalAlpha=1}
}
var antes=resCasa;
resCasa=function(c,night,sd){
  if(c===B)return fachada(night);
  return antes.apply(this,arguments);
};

// ---------- entradas ----------
var entra=function(){if(dlg||P.dead)return;entrar('brecho',128,148)};
OBS.resid.push({x:PORTA.x,y:PORTA.y,my:-26,r:20,f:entra},{x:GARA.x,y:GARA.y,my:-24,r:26,f:entra});

// ---------- interior ----------
SC.brecho={w:240,x0:10,x1:230,y0:56,y1:156,sol:[[92,56,56,18],[14,76,50,24],[14,112,50,24],[172,76,50,24],[190,112,34,26]]};
ABRE.brecho=function(h){return h>=8}; // das 08h até a meia-noite
FECH.brecho='Brechó fechado. Funciona das 08h à meia-noite.';
var PAL=['#3a5a8a','#a8323e','#16161c','#4d5a42','#c8a85a','#8a5a8a','#e0d8c8','#5a7a6a'];

function estante(sx,modo){
  var yb=[14,23,32],r,i,q,c,hh,x;
  R('#2a1a0e',sx-1,6,54,29);R('#5e4028',sx,7,52,27);
  for(r=0;r<3;r++){
    for(i=0;i<6;i++){
      x=sx+2+i*8;q=rhs(sx+i*3+r,r*7+5);c=PAL[Math.floor(q*8)];
      if(modo==='b'&&r===1){R('#6a4a2a',x,yb[r]-5,8,5);R('#a8855a',x,yb[r]-5,8,2);R('#f0ece0',x+2,yb[r]-3,3,2)}
      else{hh=4+Math.floor(q*4);R(c,x,yb[r]-hh,7,hh);R(shd(c,1.25),x,yb[r]-hh,7,1);R(shd(c,.75),x+6,yb[r]-hh,1,hh);if(hh>5)R(shd(c,.85),x,yb[r]-3,7,1)}
      if(q>.6)R('#f0e4c0',x+3,yb[r]-1,2,1);
    }
    R('#8a6a44',sx,yb[r],52,2);R('#3a281a',sx,yb[r]+2,52,1);
  }
}
function arara(x,y,sd){
  var i,q,c;
  g.globalAlpha=.3;R('#1a1008',x,y+23,50,3);g.globalAlpha=1;
  R('#6a6a72',x+1,y,2,26);R('#6a6a72',x+47,y,2,26);R('#4a4a52',x-1,y+24,8,2);R('#4a4a52',x+43,y+24,8,2);
  R('#8a8e96',x+1,y+1,48,2);R('#b0b4bc',x+1,y+1,48,1);
  for(i=0;i<7;i++){
    q=rhs(sd+i*5,sd+3);c=PAL[(Math.floor(q*8)+i)%8];var gx=x+4+i*6;
    R('#8a8e96',gx+2,y,1,2);
    if(i%3===1){R(c,gx,y+3,2,17);R(c,gx+3,y+3,2,17);R(shd(c,1.2),gx,y+3,5,2);R(shd(c,.7),gx+2,y+5,1,15)}
    else{R(c,gx,y+3,5,12);R(shd(c,.72),gx+4,y+3,1,12);R(shd(c,1.25),gx,y+3,5,1);R(shd(c,.8),gx+2,y+3,1,4)}
  }
}
function atendente(T){
  var x=114;
  person(x,55,{h:'#9a9aa0',s:'#c9a07a',b:'#5a7a6a',l:'#2a2f3a'});
  R('#1a1a1e',x-3,45,3,2);R('#1a1a1e',x+1,45,3,2);R('#1a1a1e',x,45,1,1);
  R('#e8c14a',x-4,50,9,1);R('#a8323e',x+3,50,1,1);
}
function drawInt(){
  var T=typeof t==='number'?t:0,ga=function(a){g.globalAlpha=a},i,x,y,q,c;
  // ---------- piso de tábua, com rugas e manchas ----------
  for(y=36;y<176;y+=8){var off=((y-36)/8%2)?12:0;
    for(x=-28+off;x<240;x+=40){q=rhs(x+3,y+5);c=q<.33?'#a07a50':q<.66?'#94704a':'#a88256';
      R(c,x,y,40,8);R('#5e4430',x,y+7,40,1);R('#5e4430',x+39,y,1,8);R('#b8946a',x,y,39,1);
      if(q>.82)R('#7a5a38',x+8,y+3,10,1);else if(q<.1)R('#8a6a44',x+22,y+4,6,2)}}
  ga(.3);R('#4a3420',60,128,7,3);R('#4a3420',172,100,9,3);ga(1);
  // ---------- parede do fundo: papel vinho, lambri de madeira ----------
  R('#6e3340',0,0,240,36);for(x=0;x<240;x+=8){R('#7e4050',x,0,2,22);R('#5a2832',x+5,0,1,22)}
  ga(.25);R('#2a1018',40,3,5,12);R('#2a1018',204,3,4,9);ga(1);
  R('#8a6a44',0,21,240,2);R('#b08a5a',0,21,240,1);R('#4a3222',0,23,240,13);
  for(x=0;x<240;x+=12){R('#3a281a',x,24,1,10);R('#5a4030',x+1,24,1,10)}
  R('#2a1c12',0,34,240,2);
  ga(.35);R('#1a0c10',0,36,240,4);ga(1);
  // lâmpadas penduradas
  for(i=0;i<2;i++){var lx=i?176:64;R('#2a2a30',lx,0,1,4);R('#c8a85a',lx-3,4,7,3);R('#fff2c0',lx-1,7,3,2);ga(.08);R('#ffe9a0',lx-16,6,33,30);ga(1)}
  // ---------- provador (cortina vermelha) ----------
  R('#1e1812',6,1,34,10);R('#2f5a4a',7,2,32,8);g.font='7px Pixelify Sans,monospace';g.fillStyle='#f0e4c0';g.fillText('PROVADOR',9,9,28);
  R('#1a1014',20,12,6,24);R('#6a4a5a',21,13,1,18);
  R('#8a8e96',7,11,32,1);for(x=9;x<38;x+=5)R('#b0b4bc',x,11,2,2);
  for(x=8;x<20;x+=2){R(x%4?'#9a2e3e':'#7a1f2c',x,12,2,24)}
  for(x=26;x<38;x+=2){R(x%4?'#9a2e3e':'#7a1f2c',x,12,2,24)}
  R('#b04050',9,12,1,24);R('#b04050',31,12,1,24);R('#e8c14a',19,22,2,3);R('#e8c14a',26,22,2,3);
  R('#2a2a30',21,34,4,2);
  // ---------- estantes de roupa dobrada ----------
  estante(44,'a');estante(168,'b');
  // ---------- letreiro e espelho ----------
  R('#8a8e96',106,0,1,3);R('#8a8e96',158,0,1,3);
  R('#1e1812',100,3,64,15);R('#6a4a2a',101,4,62,13);R('#2f5a4a',103,5,58,11);R('#4a7a66',103,5,58,1);
  var hx=106,hy=7;R('#f0e4c0',hx+2,hy,2,1);R('#f0e4c0',hx+3,hy+1,1,1);R('#f0e4c0',hx+1,hy+2,1,1);R('#f0e4c0',hx+4,hy+2,1,1);R('#f0e4c0',hx,hy+3,1,1);R('#f0e4c0',hx+5,hy+3,1,1);R('#f0e4c0',hx,hy+4,6,1);
  hx=152;R('#f0e4c0',hx+2,hy,2,1);R('#f0e4c0',hx+3,hy+1,1,1);R('#f0e4c0',hx+1,hy+2,1,1);R('#f0e4c0',hx+4,hy+2,1,1);R('#f0e4c0',hx,hy+3,1,1);R('#f0e4c0',hx+5,hy+3,1,1);R('#f0e4c0',hx,hy+4,6,1);
  g.font='9px Pixelify Sans,monospace';g.fillStyle='#f0e4c0';g.fillText('BRECHÓ',118,14,34);
  R('#2a1c12',123,19,18,17);R('#c9a86a',124,20,16,15);R('#a8c8d4',126,22,12,11);R('#d0e4ec',126,22,12,2);R('#ffffff60',128,24,2,6);R('#ffffff40',131,27,1,4);
  // ---------- araras e caixas de oferta ----------
  arara(14,72,3);arara(14,108,9);arara(172,72,5);
  g.globalAlpha=.3;R('#1a1008',192,136,32,3);g.globalAlpha=1;
  R('#a8855a',192,126,30,12);R('#c8a070',192,126,30,2);R('#d8c090',205,126,4,12);R('#7a5a38',192,136,30,2);
  R('#98754a',196,116,22,10);R('#b8955a',196,116,22,2);R('#d8c090',205,116,4,10);
  R('#a8323e',201,113,10,3);R('#3a5a8a',197,114,5,3);R('#c8a85a',210,114,6,2);
  R('#f0ece0',194,129,8,5);R('#3a3a36',195,131,6,1);
  R('#6a4a2a',212,111,1,5);R('#e8d8a8',203,102,28,9);R('#a8323e',203,102,28,1);g.font='7px Pixelify Sans,monospace';g.fillStyle='#a8323e';g.fillText('OFERTA',206,110,23);
  // ---------- tapete ----------
  R('#2a1810',84,98,76,42);R('#7a3238',85,99,74,40);R('#c8a85a',86,100,72,38);R('#7a3238',88,102,68,34);
  R('#3a5a6a',91,105,62,28);R('#7a3238',93,107,58,24);
  for(i=0;i<5;i++){R('#c8a85a',98+i*12,115,4,4);R('#c8a85a',100+i*12,113,0+1,1);R('#c8a85a',100+i*12,119,1,1)}
  for(i=0;i<8;i++){R('#c8a85a',82,100+i*5,2,1);R('#c8a85a',160,100+i*5,2,1)}
  // ---------- balcão do caixa (no meio, onde ficava o manequim) ----------
  g.globalAlpha=.3;R('#1a1008',94,72,54,3);g.globalAlpha=1;
  atendente(T);
  R('#2a1a0e',91,55,58,19);R('#c9a86a',92,56,56,4);R('#e8d08a',92,56,56,1);R('#5e3a22',92,60,56,12);
  for(x=104;x<148;x+=14)R('#4a2e1a',x,61,1,10);
  R('#c9a86a',92,70,56,1);R('#2a1a0e',92,72,56,2);
  R('#2a3a4a',131,49,15,8);R('#3a4a5a',132,50,13,6);R('#7ac0a0',133,51,10,3);R('#c9ccd0',131,56,15,2);
  R('#2a2a30',122,53,6,4);R('#3a8f5a',123,54,4,1);
  R('#3a5a8a',94,50,8,6);R('#a8323e',95,47,7,3);R('#e0d8c8',96,44,6,3);
  R('#c8e0e8',103,52,5,5);R('#e8f4ff',103,52,5,1);R('#e8d8a8',104,54,2,2);R('#a8323e',106,55,1,1);
  g.font='9px Pixelify Sans,monospace';g.fillStyle='#e8d8a8';g.fillText('CAIXA',108,70,26);
  // ---------- saída (a porta da garagem) ----------
  R('#3a281a',0,160,240,16);R('#6a4a2a',0,160,240,1);
  R('#1e1812',104,158,48,18);R('#9ab8c8',106,162,44,14);R('#d0e4ec',106,162,44,1);R('#8a8478',106,170,44,6);R('#a8a296',106,170,44,1);R('#ffffff40',110,164,2,10);
  R('#7e8286',104,158,48,4);R('#a0a4a8',104,158,48,1);R('#5e6266',104,160,48,1);for(i=107;i<150;i+=4)R('#5e6266',i,159,1,2);
  R('#0e3a1e',116,151,24,8);R('#3fbf6a',117,152,22,6);g.font='7px Pixelify Sans,monospace';g.fillStyle='#e8fff0';g.fillText('SAÍDA',119,158,18);
  R('#3a2a20',112,144,32,6);R('#4a3a2e',113,145,30,4);for(x=115;x<142;x+=3)R('#3a2a20',x,145,1,4);
  ga(.15);R('#fff4d0',108,128,40,20);ga(1);
}
window.SUBDRAW=window.SUBDRAW||{};window.SUBDRAW.brecho=drawInt;

// ---------- o caixa e a compra ----------
var aviso='';
function caixa(){
  if(dlg||P.dead)return;
  relMeet('brecho');aviso='';bagMode='brecho';bagOpen=true;$('bag').hidden=false;ui=true;renderBrecho();
}
function renderBrecho(){
  var h='<div class="it"><b>Caixa · Brechó</b><span>'+(aviso||'Tudo usado, tudo lavado. O que vai levar?')+'</span><span>'+fm(money)+'</span></div>';
  [['j','Jaquetas',APAR.jaquetas],['c','Calças',APAR.calcas]].forEach(function(q){
    var t=q[0],C=q[2];
    h+='<div class="it"><span>'+q[1]+'</span></div>';
    Object.keys(PRECO[t]).forEach(function(id){
      var p=PRECO[t][id],it=C[id];if(!it)return;
      var cor=t==='j'?it.cor.J:it.cor.C,tem=APAR.tem(t,id);
      h+='<div class="it"><span><span style="display:inline-block;width:12px;height:12px;background:'+cor+';border:2px solid #8a8092;box-sizing:border-box;margin-right:6px"></span>'+it.nome+' · '+fm(p)+'</span>'+
        (tem?'<span>já é sua</span>':'<button class="b" data-j="bre_'+t+'_'+id+'"'+(money<p?' disabled':'')+'>Comprar</button>')+'</div>';
    });
  });
  h+='<div class="it"><button class="b" data-x="1">Sair</button></div>';
  $('bag').innerHTML=h;
}
function comprar(t,id){
  var p=PRECO[t]&&PRECO[t][id],C=t==='j'?APAR.jaquetas:APAR.calcas;
  if(!p||!C[id])return;
  if(APAR.tem(t,id)){aviso='Essa peça já é sua.';return renderBrecho()}
  if(money<p){aviso='Falta dinheiro. '+C[id].nome+' custa '+fm(p)+'.';return renderBrecho()}
  money-=p;APAR.da(t,id);
  aviso='Comprou: '+C[id].nome+' por '+fm(p)+'. Está na mochila, em Equipamentos.';
  renderBrecho();
}
var rb0=renderBag;
renderBag=function(){if(bagMode==='brecho')return renderBrecho();return rb0.apply(this,arguments)};
function ligaBotoes(){if(window.EXTH)EXTH.bre=function(j){var q=j.split('_');comprar(q[1],q[2])}}
if(window.EXTH)ligaBotoes();else document.addEventListener('DOMContentLoaded',ligaBotoes);

OBS.brecho=[
  {x:120,y:80,my:-30,r:28,f:caixa},
  {x:39,y:106,my:-14,r:22,f:function(){say('Jaquetas usadas, penduradas por cor. Pagar é no caixa.',4)}},
  {x:39,y:142,my:-14,r:22,f:function(){say('Calças usadas, dobradas no cabide. Pagar é no caixa.',4)}},
  {x:197,y:106,my:-14,r:22,f:function(){say('Casacos e blusas usados, cada um de um dono. Pagar é no caixa.',4)}},
  {x:128,y:160,f:function(){go('resid',GARA.x,Y+H+10)}}
];

// primeira visita
var goOrig=go;
go=function(s,x,y){
  var r=goOrig.apply(this,arguments);
  if(s==='brecho'&&prim('brecho'))say('O brechó: cheiro de roupa guardada, cabides rangendo e luz amarela. Tudo aqui já teve outro dono.',6);
  return r;
};
})();
