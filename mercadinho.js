// ================= MERCADINHO DA RONDA · mercadinho de interior (área rural, entre a agropecuária e o terreno da Ônix) =================
// Ocupa o lugar da casinha vermelha e do depósito vermelho. Fachada + interior + loja (LOJAR.mercR) + dona Cida.
(function(){
'use strict';
var X=250,Y=48,W=100,H=82,PX=300,PY=134; // fachada (centrada entre a agropecuária e a cerca da propriedade) e ponto da porta
var N='Dona Cida';
function t0(){return typeof t==='number'?t:0}
function sombra(x,y,w,h,a){g.globalAlpha=a;R('#060a06',x,y,w,h);g.globalAlpha=1}
function caixaFrutas(x,y,c1,c2,c3){ // caixote de feira com frutas
  R('#00000030',x,y+8,16,2);R('#6a4a2c',x,y+3,16,6);R('#8a6a42',x,y+3,16,1);R('#4a3220',x,y+6,16,1);
  for(var i=0;i<4;i++){R(i%2?c2:c1,x+1+i*4,y,4,4);R(c3,x+2+i*4,y,1,1)}
}
// ---------- fachada ----------
window.mercRuralDraw=function(night){
  var T=t0(),dl=typeof daylight==='function'?daylight():1,kn=typeof luzNoite==='function'?luzNoite():0;
  if(!(X+W>=VX0&&X<=VX1&&Y+H>=VY0&&Y<=VY1))return;
  sombra(X+W,Y+8,4,H-6,.14+.2*dl);sombra(X+4,Y+H,W,3,.14+.2*dl);
  // telhado de barro
  R('#4a1f1a',X-3,Y,W+6,24);
  for(var r=0;r<5;r++){var yy=Y+1+r*4;R(r%2?'#a8503a':'#b85c44',X-2,yy,W+4,3);R('#d0705a',X-2,yy,W+4,1);R('#7a3228',X-2,yy+3,W+4,1);
    for(var x=-2+(r%2)*5;x<W+2;x+=10)R('#8a3e30',X+x,yy+1,1,3)}
  R('#d98068',X-3,Y,W+6,2);R('#3a1612',X-3,Y+22,W+6,2);
  for(var m=0;m<3;m++)R('#4f7a34',X+10+m*34,Y+5+(m%2)*7,8,2); // musgo
  R('#5a4a40',X+78,Y-9,8,12);R('#7a6a5a',X+78,Y-9,8,2);R('#2a201c',X+80,Y-7,4,2); // chaminé
  // parede de reboco amarelado com rodapé
  R('#d8c48a',X,Y+24,W,H-24);R('#e8d8a0',X,Y+24,W,2);R('#c4ac74',X,Y+H-8,W,8);R('#a8905e',X,Y+H-8,W,1);
  for(var k=0;k<W;k+=12)R('#c8b27a',X+k+3,Y+30+((k*7)%30),2,1); // manchas do reboco
  // letreiro pintado
  R('#2a1a10',X+8,Y+26,W-16,13);R('#2f5a3a',X+9,Y+27,W-18,11);R('#4a8a5a',X+9,Y+27,W-18,1);R('#1e4028',X+9,Y+37,W-18,1);
  g.font='9px Pixelify Sans,monospace';g.fillStyle='#f0d878';g.textAlign='center';g.fillText('MERCADINHO',X+W/2,Y+36,W-24);g.textAlign='left';
  // toldo listrado
  var ay=Y+41;R('#00000038',X+4,ay+11,W-8,3);
  for(var i=0;i<W-6;i+=6){R('#b8323a',X+3+i,ay,3,9);R('#f0e4cc',X+6+i,ay,3,9);R('#8a2028',X+3+i,ay+8,3,2);R('#d8ccb4',X+6+i,ay+8,3,2)}
  R('#7a1c24',X+3,ay,W-6,1);R('#d85a62',X+3,ay+1,W-6,1);
  R('#4a3420',X+5,ay+9,2,H-(ay-Y)-9-8);R('#4a3420',X+W-7,ay+9,2,H-(ay-Y)-9-8);
  // vitrines
  function vitrine(wx,ww){
    R('#2a1a10',wx-1,Y+52,ww+2,17);
    if(night&&kn>.15){R('#e8c870',wx,Y+53,ww,15);R('#f8e4a0',wx,Y+53,ww,4)}
    else{R('#7a98aa',wx,Y+53,ww,15);R('#a8c4d4',wx,Y+53,ww,4);R('#c8dce6',wx+1,Y+54,2,2)}
    R('#6a4a2c',wx,Y+60,ww,1);R('#6a4a2c',wx+Math.floor(ww/2),Y+53,1,15);
    var cs=['#d85a3a','#e8c14a','#5a9a4a','#3a78c8'];for(var q=0;q<Math.floor(ww/4);q++){R(cs[q%4],wx+1+q*4,Y+56,3,4);R(cs[(q+2)%4],wx+2+q*4,Y+63,3,4)}
    R('#4a3420',wx-2,Y+69,ww+4,2);R('#6a4a2c',wx-2,Y+69,ww+4,1);
  }
  vitrine(X+8,24);vitrine(X+66,22);
  // porta de madeira com vidro
  var dx=PX-9;R('#2a1a10',dx-2,Y+52,22,H-52-8);R('#6a4428',dx,Y+54,18,H-54-8);R('#8a5c38',dx,Y+54,18,1);R('#4a2c18',dx+8,Y+54,1,H-54-8);
  R('#7a98aa',dx+3,Y+57,5,9);R('#7a98aa',dx+10,Y+57,5,9);R('#a8c4d4',dx+3,Y+57,5,2);R('#a8c4d4',dx+10,Y+57,5,2);
  R('#c8a050',dx+7,Y+68,1,3);R('#c8a050',dx+10,Y+68,1,3);
  R('#f0e8d0',dx+4,Y+66-0,10,0);
  // degrau e capacho
  R('#8a8478',dx-3,Y+H-8,24,3);R('#a8a296',dx-3,Y+H-8,24,1);R('#6a4a2c',dx+2,Y+H-6,14,2);
  // lampião ao lado da porta
  var lx=dx+21;R('#2a2a30',lx,Y+52,1,3);R('#2a2a30',lx-2,Y+55,5,5);R(night?'#ffe08a':'#c8b070',lx-1,Y+56,3,3);
  // freezer de bebida
  R('#00000030',X+W-27,Y+H-9,20,2);R('#b83a3a',X+W-26,Y+H-26,18,18);R('#d85a5a',X+W-26,Y+H-26,18,2);R('#e8e8e8',X+W-24,Y+H-22,14,8);R('#2a5a8a',X+W-23,Y+H-21,12,6);
  R('#f0f0f0',X+W-22,Y+H-20,3,4);R('#e8c14a',X+W-17,Y+H-20,3,4);R('#c8c8d0',X+W-26,Y+H-10,18,2);
  // caixotes de frutas e saco de feijão na frente
  caixaFrutas(X+4,Y+H-13,'#e8872b','#e8c14a','#fff0b0');caixaFrutas(X+22,Y+H-13,'#d83a4a','#c02a3a','#ffb0b0');
  R('#00000030',X+61,Y+H-8,14,2);R('#c8b890',X+62,Y+H-19,12,11);R('#a89868',X+62,Y+H-19,12,2);R('#8a7a50',X+65,Y+H-15,6,1);
  if(night&&kn>0){g.globalAlpha=.2*kn;R('#ffe9a0',dx-8,Y+H-6,34,6);g.globalAlpha=1}
};
// brilho das luzes à noite (por cima da escuridão)
{var dcl=drawCarLights;drawCarLights=function(dl){dcl.apply(this,arguments);if(sc!=='rural'||dl>=.6)return;
  if(X+W<VX0-30||X>VX1+30||Y+H<VY0||Y>VY1)return;var k=Math.min(1,(.6-dl)/.35),fl=.96+.04*Math.sin(t*7)*Math.sin(t*2.3);
  luzJ(PX+12,Y+57,16,.5*k*fl,1,'255,226,150');luzJ(X+20,Y+60,22,.3*k,.8,'255,226,150');luzJ(X+77,Y+60,20,.28*k,.8,'255,226,150');luzJ(PX,Y+H,26,.22*k,.4,'255,226,150')}}
// ---------- interior ----------
SC.mercR={w:240,x0:10,x1:230,y0:56,y1:156,sol:[[56,62,128,18],[14,96,52,30],[94,96,52,30],[174,96,52,30],[12,44,40,16]]};
ABRE.mercR=function(h){return h>=6.5&&h<19};
FECH.mercR='O Mercadinho está fechado. Abre das 6h30 às 19h.';
// ---------- mercadinho: prateleiras, cesta, caixa e roubo ----------
Object.assign(PRECO,{banana:100,maca:150,laranja:120,mamao:350,broa:250,rosca:300,bolo:450});
Object.assign(CNOME,{banana:'banana',maca:'maçã',laranja:'laranja',mamao:'mamão',broa:'broa de milho',rosca:'rosca doce',bolo:'bolo de fubá'});
(function(){
  function ic(p,m){return {p:p,m:m}}
  var fr=function(F,txt,n){return {n:n,use:function(){P.F=Math.min(100,P.F+F);curar(2);say(txt)}}};
  if(!ITEMS.banana){
    ITEMS.banana=fr(12,'Comi a banana. Barriga enganada por um tempo.','Banana-prata');
    ITEMS.maca=fr(12,'Comi a maçã. Crocante e doce.','Maçã');
    ITEMS.laranja=fr(12,'Chupei a laranja. Azedinha, mas faz bem.','Laranja');
    ITEMS.mamao=fr(20,'Comi o mamão. Pesado e docinho, enche bem.','Mamão');
    ITEMS.broa=fr(28,'Comi a broa de milho. Farelenta e boa.','Broa de milho');
    ITEMS.rosca=fr(26,'Comi a rosca doce. Cheiro de infância.','Rosca doce');
    ITEMS.bolo=fr(32,'Comi o bolo de fubá. Ainda com gosto de forno.','Bolo de fubá');
    ICON.maca=ic({r:'#c02a3a',h:'#f08a8a',s:'#4a7a2a',k:'#6a4a22'},['.....k....','....kss...','..rrrkrr..','.rhrrrrrr.','.rhrrrrrr.','.rrrrrrrr.','.rrrrrrrr.','..rrrrrr..','...rr.rr..','..........']);
    ICON.laranja=ic({r:'#e8872b',h:'#ffd08a',s:'#4a7a2a',k:'#b8561a'},['.....s....','....sss...','..rrrrrr..','.rhrrrrrr.','.rhrrrrrr.','.rrrrrrkr.','.rrrrrrrr.','..rrrrrr..','...rrrr...','..........']);
    ICON.banana=ic({y:'#e8c14a',h:'#f8e48a',k:'#6a4a22',d:'#b8962a'},['..........','.......kk.','......yyk.','.....yyyd.','....yyyyd.','...yyyyd..','.hyyyyd...','.yyyyd....','..ddd.....','..........']);
    ICON.mamao=ic({g:'#6a9a3a',o:'#e8872b',d:'#b8561a',h:'#ffc070'},['..........','...gggg...','..goooog..','.gohooood.','.gooooood.','.gooooood.','.gooooodd.','..gooood..','...dddd...','..........']);
    ICON.broa=ic({d:'#8a5a22',t:'#c28a3a',s:'#e8b860',y:'#f0d08a'},['..........','...dddd...','..dtssyd..','.dtsyyytd.','.dttttttd.','.dtttttttd','.dtttttttd','..dttttd..','...dddd...','..........']);
    ICON.rosca=ic({d:'#8a5a22',t:'#c28a3a',s:'#e8b860',y:'#f0d08a'},['..........','..dddddd..','.dttsyttd.','dttd..dttd','dtd....dtd','dtd....dtd','dttd..dttd','.dttttttd.','..dddddd..','..........']);
    ICON.bolo=ic({d:'#a8821e',f:'#e8c14a',h:'#f4dc7a',a:'#fff6d8'},['..........','.dddddddd.','.dhhhhhhd.','dffffffffd','dfafffafdd','dffffffffd','dffffffffd','.dddddddd.','..........','..........']);
  }
})();
var PRAT_M={
  f:{nome:'Frutas',fala:'Fruta da roça, colhida de manhã.',itens:[['banana','Banana-prata'],['maca','Maçã'],['laranja','Laranja'],['mamao','Mamão']]},
  p:{nome:'Pães',fala:'Tudo assado hoje, ainda quentinho.',itens:[['pao','Pão caseiro'],['broa','Broa de milho'],['rosca','Rosca doce'],['bolo','Bolo de fubá']]},
  b:{nome:'Bebidas',fala:'Gelada, só na geladeira. Quente, só a pinga.',itens:[['cerveja','Cerveja gelada'],['pinga','Pinga da casa'],['vodca','Vodca'],['vinho','Vinho tinto']]}
};
function abrirPrat(k){if(dlg||P.dead)return;lojaAtual='mercR_'+k;lojaMsg='';bagMode='lojaR';bagOpen=true;$('bag').hidden=false;$('mm').hidden=true;ui=true;renderLojaR()}
{var rlO=renderLojaR;renderLojaR=function(){
  if(!/^mercR_/.test(lojaAtual))return rlO.apply(this,arguments);
  var S=PRAT_M[lojaAtual.slice(6)],h='<div class="it"><b>Mercadinho · '+S.nome+'</b><span>'+(lojaMsg||S.fala)+'</span><span>'+fm(money)+'</span></div>';
  S.itens.forEach(function(it,i){h+='<div class="it"><span>'+it[1]+' · '+fm(PRECO[it[0]])+'</span><button class="b" data-j="lr" data-k="'+i+'">Pôr na cesta</button></div>'});
  if(cestaN())h+='<div class="it"><span>Na cesta: '+cestaN()+' item(ns) · '+fm(cestaTotal())+'. Pague no caixa.</span></div>';
  $('bag').innerHTML=h+'<div class="it"><button class="b" data-x="1">Sair</button></div>'}}
{var lcO=lojaCompra;lojaCompra=function(i){
  if(!/^mercR_/.test(lojaAtual))return lcO.apply(this,arguments);
  var it=PRAT_M[lojaAtual.slice(6)].itens[i];if(!it)return;
  if(cestaN()>=CESTA_MAX)lojaMsg='A cesta está cheia ('+CESTA_MAX+' itens). Pague no caixa ou devolva algo antes.';
  else{cesta[it[0]]=(cesta[it[0]]||0)+1;lojaMsg=it[1]+' na cesta. Total: '+fm(cestaTotal())+'. Pague no caixa.'}
  renderLojaR()}}
{var rcO=renderCaixa;renderCaixa=function(){
  if(sc!=='mercR')return rcO.apply(this,arguments);
  var n=cestaN(),h='<div class="it"><b>Caixa · Mercadinho da Dona Cida</b><span>'+fm(money)+'</span></div>';
  h+='<div class="it"><span>'+(n?'Cesta: '+Object.keys(cesta).filter(function(k){return cesta[k]}).map(function(k){return cesta[k]+' '+CNOME[k]}).join(', ')+' = '+fm(cestaTotal()):'Cesta vazia. Pega o que quiser nas prateleiras e volta aqui para pagar.')+'</span>'+(n?'<button class="b" data-j="pay">Pagar</button>':'')+'</div>';
  $('bag').innerHTML=h+'<div class="it"><button class="b" data-x="1">Fechar</button></div>'}}
function falaCida(){
  if(dlg||P.dead)return;
  if(!NT.mercVis){
    NT.mercVis=1;
    lembrar('merc1',N,'O mercadinho da área rural tem prateleiras de frutas, pães e bebidas: pego o que quero na cesta e pago no caixa com a Dona Cida. Sair sem pagar é roubo. Abre das 6h30 às 19h.');
    return talk([[N,'Bom dia! Mercadinho da Cida, o único num raio de léguas.'],[N,'Pega o que quiser nas prateleiras, põe na cesta e paga aqui comigo. Fiado, não. E sair sem pagar eu conto pra polícia.']],function(){openCaixa()});
  }
  openCaixa();
}
OBS.mercR=[{x:120,y:78,my:-30,r:28,f:falaCida},{x:40,y:112,my:-24,r:36,f:function(){abrirPrat('f')}},{x:120,y:112,my:-24,r:36,f:function(){abrirPrat('p')}},{x:200,y:112,my:-24,r:36,f:function(){abrirPrat('b')}},{x:128,y:160,f:function(){go('rural',PX,PY+4)}}];
OBS.rural.push({x:PX,y:PY,my:-24,r:22,f:function(){entrar('mercR',128,148)}});
{var goO=go;go=function(s,x,y){var r=goO.apply(this,arguments);if(s==='mercR'&&prim('mercR'))say('Mercadinho: cheiro de pão, de queijo curado e de café coado. Um rádio de pilha toca modão baixinho.',5);return r}}
function gond(gx,gy,lab,cor,desenha){
  R('#0000002e',gx,gy+30,52,4);R('#6a4a2c',gx,gy,52,30);R('#8a6a42',gx,gy,52,2);
  R(cor,gx+1,gy+2,50,7);g.font='6px Pixelify Sans,monospace';g.fillStyle='#f4ecd0';g.textAlign='center';g.fillText(lab,gx+26,gy+8,48);g.textAlign='left';
  R('#4a3220',gx+1,gy+9,50,19);R('#7a5a36',gx+1,gy+17,50,2);R('#7a5a36',gx+1,gy+27,50,2);
  for(var i=0;i<4;i++){desenha(i,gx+3+i*12,gy+10);desenha(i,gx+3+i*12,gy+20)}
}
function fruta(i,x,y){
  if(i===0){R('#e8c14a',x,y+3,8,2);R('#e8c14a',x+1,y+5,6,1);R('#e8c14a',x+6,y+1,2,3);R('#6a4a22',x+7,y,1,1)}
  else if(i===1){R('#c02a3a',x+1,y+2,7,5);R('#c02a3a',x,y+3,9,3);R('#f08a8a',x+2,y+3,2,1);R('#4a7a2a',x+4,y,2,2)}
  else if(i===2){R('#e8872b',x+1,y+2,7,5);R('#e8872b',x,y+3,9,3);R('#ffd08a',x+2,y+3,2,1);R('#4a7a2a',x+4,y+1,2,1)}
  else{R('#6a9a3a',x+1,y+1,8,1);R('#e8872b',x,y+2,10,5);R('#ffc070',x+2,y+3,3,1)}
}
function pao(i,x,y){
  if(i===0){R('#c28a3a',x,y+2,10,5);R('#8a5a22',x+1,y+1,8,1);R('#f0d08a',x+3,y+3,4,1)}
  else if(i===1){R('#d8a050',x+1,y+1,8,6);R('#8a5a22',x+4,y+2,2,4);R('#e8b860',x+2,y+2,2,1)}
  else if(i===2){R('#c28a3a',x+1,y+1,8,6);R('#8a5a22',x+3,y+3,4,2);R('#f0d08a',x+2,y+2,2,1)}
  else{R('#a8821e',x,y+2,10,5);R('#e8c14a',x+1,y+2,8,4);R('#fff6d8',x+2,y+3,2,1);R('#fff6d8',x+6,y+4,2,1)}
}
function garrafa(i,x,y){
  var c=['#7a4a1a','#d8e4ec','#9ac8e0','#6a1428'][i],r=['#e8c14a','#3a8a3a','#3a8fc0','#d8c8a0'][i];
  R(c,x+2,y+3,5,6);R(c,x+3,y,3,4);R(r,x+2,y+5,5,2);R('#ffffff50',x+3,y+4,1,4);R('#2a2a30',x+3,y,3,1);
}
function drawMercR(){
  var T=t0(),hs=function(a,b){return rhs(a|0,b|0)};
  // piso de ladrilho e parede de tábuas
  for(var y=56;y<176;y+=16)for(var x=0;x<240;x+=16)R((x+y)/16%2?'#bca67c':'#c8b288',x,y,16,16);
  for(var y2=56;y2<176;y2+=16)R('#a8926a',0,y2,240,1);
  R('#8a6a44',0,0,240,56);for(var x2=0;x2<240;x2+=10){R('#7a5a38',x2,0,1,56);if(hs(x2,3)<.4)R('#94744c',x2+2,hs(x2,5)*50|0,3,1)}
  R('#5a3e24',0,52,240,4);R('#a88454',0,52,240,1);
  // letreiro
  R('#2a1a10',78,4,84,13);R('#2f5a3a',79,5,82,11);g.font='8px Pixelify Sans,monospace';g.fillStyle='#f0d878';g.textAlign='center';g.fillText('MERCADINHO DA CIDA',120,14,78);g.textAlign='left';
  // estante de mantimentos atrás do balcão
  R('#4a3220',60,22,120,30);R('#6a4a2c',60,22,120,2);
  for(var r=0;r<2;r++){R('#8a6a42',62,34+r*14,116,2);
    for(var i=0;i<14;i++){var c=['#d85a3a','#e8c14a','#5a9a4a','#3a78c8','#c8c0a8','#a8323e'][(i*3+r*2)%6];R(c,64+i*8,25+r*14,6,9);R('#00000028',64+i*8,31+r*14,6,3);R('#ffffff40',64+i*8,25+r*14,1,9)}}
  // geladeira de bebidas
  R('#2a3a4a',12,20,40,38);R('#d8e4ec',14,22,36,34);R('#8ab0c4',16,29,32,23);
  for(var j=0;j<6;j++){R('#e8c14a',18+j*5,31,3,9);R('#3a6a2a',18+j*5,42,3,8)}
  R('#2a3a4a',14,38,36,1);R('#b83a3a',14,22,36,6);g.font='6px Pixelify Sans,monospace';g.fillStyle='#f0f4f8';g.textAlign='center';g.fillText('GELADA',32,27,32);g.textAlign='left';
  // linguiças e alhos pendurados
  for(var q=0;q<5;q++){R('#4a3220',190+q*7,0,1,8+q%2*3);R(q%2?'#a8503a':'#e8e0c8',189+q*7,8+q%2*3,3,5)}
  // calendário e relógio de parede
  R('#e8e0d0',186,24,18,22);R('#a8323e',186,24,18,5);R('#2a2a30',190,32,10,1);R('#2a2a30',190,36,10,1);R('#2a2a30',190,40,7,1);
  R('#3a2a1c',212,22,14,14);R('#e8e0d0',213,23,12,12);R('#2a2a30',219,25,1,5);R('#2a2a30',219,29,4,1);
  // balcão: tampo, frente e gaveta
  R('#00000030',58,80,128,4);R('#4a3220',56,62,128,18);R('#8a6a44',56,62,128,4);R('#a88454',56,62,128,1);R('#6a4a2c',56,70,128,10);
  for(var k=0;k<128;k+=16)R('#4a3220',56+k,70,1,10);
  // em cima do balcão: balança, caixa registradora, cesta de pães, vidro de balas
  R('#c8ccd4',70,56,14,3);R('#8a8e96',74,50,6,6);R('#e8e0d0',72,46,10,5);R('#a8323e',76,48,2,2);
  R('#3a3a42',146,54,16,9);R('#6a6e76',146,54,16,2);R('#c8c040',150,57,4,2);R('#1a1a1e',156,56,4,3);
  R('#8a6a44',102,56,22,8);R('#c28a3a',104,52,6,5);R('#e8b860',111,51,6,6);R('#c28a3a',118,53,5,4);
  R('#c8dce6',172,50,8,12);R('#e8c14a',173,53,2,2);R('#d83a4a',176,56,2,2);R('#6a4a2c',172,48,8,3);
  // Dona Cida atrás do balcão: avental vermelho, cabelo grisalho em coque
  person(120,60,{h:'#b8b4ac',s:'#c9a07a',b:'#c8503a',l:'#3a3a48'},Math.floor(T*1.2)%2,false);R('#b8b4ac',118,40,5,3);
  // três gôndolas: frutas, pães e bebidas (4 variedades por prateleira)
  gond(14,96,'FRUTAS','#3a6a2a',fruta);gond(94,96,'PÃES','#8a5a22',pao);gond(174,96,'BEBIDAS','#2a4a7a',garrafa);
  // lâmpada pendente com brilho morno
  R('#1a1a1e',119,0,1,12);R('#2a2a30',116,12,7,2);R('#fff2c0',117,14,5,3);if(typeof luzJ==='function')luzJ(120,22,70,.18,.8,'255,226,150');
  // rádio de pilha no balcão
  R('#3a2a1c',130,56,10,7);R('#8a8e96',131,57,5,5);R('#c8c8d0',139,52,1,5);
  // porta de saída com capacho
  R('#4a3624',112,160,32,16);R('#6a4a2c',108,164,40,8);
}
window.SUBDRAW=window.SUBDRAW||{};window.SUBDRAW.mercR=drawMercR;
window.MERC={x:X,y:Y,w:W,h:H,px:PX,py:PY};
})();
