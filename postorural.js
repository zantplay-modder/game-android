// ================= POSTO DA ÁREA RURAL =================
// No terreno livre entre o Bar do Maluco e a estrada de terra (onde ficava o salgueiro): duas bombas, uma cobertura
// improvisada de zinco sobre postes de madeira e um asfalto mal colocado ligando as duas. O resto é o chão normal da área rural.
(function(){
'use strict';
var UP=6;                                     // o posto foi levantado 6 px em relação ao desenho original
var OX=404,DY=118-UP;                            // deslocamento do desenho das bombas (mesmas peças do posto do centro)
window.PUMPSU=[[674,500-UP],[704,500-UP]];          // onde o carro precisa estar para abastecer
// colisão: só o corpo de cada bomba e o pé dos dois postes
SC.rural.sol.push([665,489-UP,19,22],[695,489-UP,19,22],[655,516-UP,6,5],[717,516-UP,6,5]);
OBS.rural.push({x:674,y:504-UP,my:-34,r:28,f:function(){abrirBomba()}},{x:704,y:504-UP,my:-34,r:28,f:function(){abrirBomba()}});
var H=function(a,b){return typeof rhs==='function'?rhs(a,b):Math.abs(Math.sin(a*12.9898+b*78.233)*43758.5453)%1};

// asfalto mal colocado: remendos de bordas irregulares que ligam as duas bombas, com emendas tortas e rachaduras
function asfalto(){
  var A='#3c3d44',B='#44454c',C='#34353b';
  function faixa(y0,y1,x0,x1,jit,seed){for(var y=y0;y<y1;y+=2){var l=x0+Math.floor(H(y,seed)*jit),r=x1-Math.floor(H(y,seed+9)*jit);R((y%6<2)?B:A,l,y,r-l,2)}}
  faixa(492,512,661,691,6,11);   // remendo sob a bomba da esquerda
  faixa(494,512,692,719,6,23);   // remendo sob a bomba da direita
  faixa(508,528,660,720,8,37);   // faixa que liga as duas, mais larga e mais baixa
  // emendas tortas (uma tira mais clara, de outra leva)
  R('#4c4d54',664,516,26,2);R('#4c4d54',690,518,4,2);R('#4c4d54',694,520,22,2);
  R(C,672,524,16,2);R(C,700,526,12,2);
  // rachaduras e remendos de piche
  R('#26272c',678,512,1,5);R('#26272c',679,516,3,1);R('#26272c',682,517,1,4);R('#26272c',706,514,1,4);R('#26272c',707,518,4,1);R('#26272c',711,519,1,4);
  R('#1e1f23',668,520,6,3);R('#1e1f23',712,521,5,2);
  // migalhas de asfalto e terra pelas bordas
  for(var i=0;i<26;i++){var x=658+Math.floor(H(i,5)*64),y=490+Math.floor(H(i,6)*40);R(i%3?'#5a4a38':'#34353b',x,y,1,1)}
}

// bomba (mesmo desenho do posto do centro, sem a ilha de concreto)
function bomba(Q,bx,c,lit,et){
  var cd=shd(c,.62),cl=shd(c,1.25);
  Q('#0000003a',bx+1,391,12,3);
  Q(cd,bx-1,371,14,22);Q(c,bx,372,12,20);Q(cl,bx,372,1,20);Q(shd(c,.78),bx+10,372,2,20);
  Q('#d9cfc0',bx,372,12,4);Q('#f0e8d8',bx,372,12,1);Q(c,bx+1,373,10,1);
  Q('#14181c',bx+1,375,10,7);Q('#2a3a4a',bx+2,376,8,5);Q(lit?'#9ae0c0':'#7ac0a0',bx+3,377,6,3);
  Q('#2a3a4a',bx+5,377,1,3);Q('#2a3a4a',bx+3,378,6,1);
  Q('#c9ccd0',bx+2,383,3,2);Q('#c9ccd0',bx+6,383,3,2);
  Q(et?'#3fbf6a':'#e8c14a',bx+2,386,8,3);Q(et?'#e8e0d0':'#a8323e',bx+3,387,2,1);Q(et?'#e8e0d0':'#a8323e',bx+6,387,3,1);
  Q('#e8e0d080',bx+1,374,1,1);Q(cd,bx+8,384,1,2);Q(cd,bx+3,390,2,1);
  Q('#0000002e',bx,388,12,4);
  Q('#c9ccd0',bx+12,378,2,3);Q('#2a2a30',bx+12,377,2,1);
  Q('#1b1d26',bx+12,381,2,6);Q('#1b1d26',bx+13,387,2,3);Q('#1b1d26',bx+12,390,2,1);Q('#1b1d26',bx+11,389,1,2);Q('#3a3d46',bx+12,381,1,6);
  if(lit){g.globalAlpha=.3;Q('#9ae0c0',bx+1,375,10,7);g.globalAlpha=1}
}

// cobertura improvisada: telhado de zinco remendado, com tabuleta pintada à mão
function telhado(k){
  var lit=k>.3,x0=652,w=74;
  // sombra no chão (dia) ou luz da lâmpada (noite)
  g.globalAlpha=.22*(1-k);R('#000',657,481,64,40);g.globalAlpha=1;
  R('#3a3f45',x0,466,w,12);
  for(var c=0;c<w;c+=3){R(H(c,3)>.7?'#a0a6ac':'#8f959c',x0+c,467,2,9);R('#6f757c',x0+c+2,467,1,9)}
  R('#b4babf',x0,467,w,1);
  // ferrugem e remendos
  R('#8a5a3a',x0+9,469,6,3);R('#a06a42',x0+10,469,3,1);R('#8a5a3a',x0+58,471,7,3);R('#a06a42',x0+60,471,3,1);
  R('#6a7a88',x0+24,468,10,4);R('#7a8a98',x0+24,468,10,1);
  // beira do telhado e viga de madeira
  R('#4a4f55',x0,475,w,2);R('#2a2e34',x0,477,w,1);
  R('#5a4128',x0+2,478,w-4,2);R('#7a5a38',x0+2,478,w-4,1);
  // tabuleta pintada à mão
  R('#3a2a1a',x0+22,466,30,11);R('#e8e0d0',x0+23,467,28,9);R('#c9bfa8',x0+23,475,28,1);
  g.font='bold 8px Pixelify Sans,monospace';g.fillStyle='#b82a2a';
  var tw=Math.min(26,g.measureText('POSTO').width);g.fillText('POSTO',x0+24+Math.floor((26-tw)/2),474,26);
  // lâmpada pendurada sob a viga
  R('#2a2a30',x0+37,480,1,3);R(lit?'#fff4c0':'#c9bfa8',x0+36,483,3,3);
}
function postes(){
  [656,718].forEach(function(x){
    R('#00000030',x-1,519,6,3);
    R('#4a3622',x,480,4,40);R('#6a4e30',x,480,1,40);R('#3a2a1a',x+3,480,1,40);R('#5a4128',x+1,490,2,1);R('#3a2a1a',x,500,4,1);R('#3a2a1a',x+1,510,3,1);
    R('#6a6760',x-1,518,6,3);R('#8a8780',x-1,518,6,1);
  });
}

window.postoRuralDraw=function(night){
  if(650>VX1||732<VX0||462-UP>VY1||532<VY0)return;
  var k=1-daylight(),lit=k>.3,Q=pstQ(OX,DY,0);
  g.save();g.translate(0,-UP);
  asfalto();
  bomba(Q,264,'#a8323e',lit,false);bomba(Q,294,'#3a6a9a',lit,true);
  postes();telhado(k);
  pstPneus(726,506);
  g.restore();
};
// quem passa atrás do telhado e dos postes fica por baixo deles
ovr('rural',650,464-UP,80,18,480-UP,function(){g.save();g.translate(0,-UP);telhado(1-daylight());g.restore()});
ovr('rural',654,480-UP,70,42,521-UP,function(){g.save();g.translate(0,-UP);postes();g.restore()});
// luz da lâmpada: brilho redondo e suave (por cima do escurecimento da noite), clareando o telhado, as bombas e o asfalto
{var dclU=drawCarLights;drawCarLights=function(dl){dclU.apply(this,arguments);if(sc!=='rural'||dl>=.6)return;
  var k=Math.min(1,(.6-dl)/.35),lx=690,ly=484-UP,fl=.96+.04*Math.sin(t*7)*Math.sin(t*2.3);
  luzS(lx,ly+16,74,50,'#ffc870',.30*k*fl);   // área do posto
  luzS(lx,ly+14,46,34,'#ffd890',.42*k*fl);   // miolo mais claro
  luzS(lx,ly+2,22,16,'#fff0c0',.5*k*fl);     // em volta da lâmpada
  luzS(lx,ly+38,64,20,'#ffc870',.16*k*fl);   // reflexo no asfalto
  luzS(lx,ly-10,40,12,'#ffd890',.18*k*fl);   // brilho no zinco
}}
})();
