// Vinheta de abertura: "GTD PRODUÇÕES", toda em pixel art (240x176, mesma escala do jogo), antes do aviso de conteúdo.
// Preto > GTD é revelado em degraus > brilho passa pelas letras > PRODUÇÕES letra a letra > escurece em degraus > aviso.
// Qualquer tecla, clique/toque ou botão do controle pula direto para o aviso. Não altera o aviso nem o menu:
// o aviso (save.js) já começa por baixo; esta tela só o cobre e o devolve do começo (fade-in) quando termina.
(function(){
'use strict';
var cv0=document.getElementById('c'),wrap=cv0&&cv0.parentNode;
if(!wrap)return;
var W=240,H=176;
var T={ouro1:'#f4d768',ouro2:'#dcab3a',ouro3:'#a87a28',borda:'#14161c',sombra:'#3a1620',cre:'#d9cfc0',cre2:'#8a8092'};

// ---------- letras grandes: máscaras em blocos, com cantos chanfrados ----------
var LW=28,LH=36;
function mascara(fn){var m=[];for(var y=0;y<LH;y++){m[y]=[];for(var x=0;x<LW;x++)m[y][x]=fn(x,y)?1:0}return m}
function chanfro(x,y,c){ // true se (x,y) cai fora dos cantos chanfrados de tamanho c
  var dx=Math.min(x,LW-1-x),dy=Math.min(y,LH-1-y);return dx+dy>=c;
}
function caixa(x,y,x0,y0,x1,y1){return x>=x0&&x<x1&&y>=y0&&y<y1}
var LETRAS={
  G:mascara(function(x,y){
    var anel=chanfro(x,y,6)&&!caixa(x,y,8,8,20,28);
    var abertura=caixa(x,y,20,10,28,18);
    var barra=caixa(x,y,15,18,28,26);
    return (anel&&!abertura)||barra;
  }),
  T:mascara(function(x,y){return caixa(x,y,0,0,28,8)||caixa(x,y,10,0,18,36)}),
  D:mascara(function(x,y){
    var forma=(LW-1-x)+Math.min(y,LH-1-y)>=7; // chanfro maior só do lado direito
    return forma&&x>=0&&!caixa(x,y,8,8,20,28);
  })
};
// preenche uma letra com sombreado em 3 faixas, brilho em cima/esquerda e sombra embaixo/direita
function pintaLetra(g,m,ox,oy){
  for(var y=0;y<LH;y++)for(var x=0;x<LW;x++){
    if(!m[y][x])continue;
    var c=y<LH*.38?T.ouro1:(y<LH*.74?T.ouro2:T.ouro3);
    // dither de 1 pixel nas divisas das faixas
    var b1=Math.round(LH*.38),b2=Math.round(LH*.74);
    if((y===b1||y===b2)&&((x+y)&1))c=(y===b1)?T.ouro1:T.ouro2;
    var cima=y>0&&m[y-1][x],esq=x>0&&m[y][x-1],baixo=y<LH-1&&m[y+1][x],dir=x<LW-1&&m[y][x+1];
    if(!cima||!esq)c='#fff0a8';
    if(!baixo||!dir)c=T.ouro3;
    if((!baixo||!dir)&&y>LH*.74)c='#6e4c1a';
    g.fillStyle=c;g.fillRect(ox+x,oy+y,1,1);
  }
}
function contorno(g,m,ox,oy,cor,dx,dy){ // 1 px em volta (e deslocado, para a sombra)
  g.fillStyle=cor;
  for(var y=-1;y<=LH;y++)for(var x=-1;x<=LW;x++){
    var dentro=y>=0&&y<LH&&x>=0&&x<LW&&m[y][x];if(dentro)continue;
    var viz=false;
    for(var j=-1;j<=1&&!viz;j++)for(var i=-1;i<=1;i++){if(i&&j)continue;var yy=y+j,xx=x+i;if(yy>=0&&yy<LH&&xx>=0&&xx<LW&&m[yy][xx]){viz=true;break}}
    if(viz)g.fillRect(ox+x+dx,oy+y+dy,1,1);
  }
}
function sombraSolida(g,m,ox,oy,cor,dx,dy){g.fillStyle=cor;for(var y=0;y<LH;y++)for(var x=0;x<LW;x++)if(m[y][x])g.fillRect(ox+x+dx,oy+y+dy,1,1)}

// ---------- fonte de 5x7 para PRODUÇÕES ----------
var F={
 P:['11110','10001','10001','11110','10000','10000','10000'],
 R:['11110','10001','10001','11110','10100','10010','10001'],
 O:['01110','10001','10001','10001','10001','10001','01110'],
 D:['11110','10001','10001','10001','10001','10001','11110'],
 U:['10001','10001','10001','10001','10001','10001','01110'],
 C:['01111','10000','10000','10000','10000','10000','01111'],
 E:['11111','10000','10000','11110','10000','10000','11111'],
 S:['01111','10000','10000','01110','00001','00001','11110']
};
var TEXTO=[['P'],['R'],['O'],['D'],['U'],['C','ced'],['O','til'],['E'],['S']];
function glifo(g,L,x,y,extra,cor){
  var f=F[L];g.fillStyle=cor;
  for(var j=0;j<7;j++)for(var i=0;i<5;i++)if(f[j][i]==='1')g.fillRect(x+i,y+j,1,1);
  if(extra==='ced'){g.fillRect(x+2,y+7,1,1);g.fillRect(x+1,y+8,1,1)}
  if(extra==='til'){g.fillRect(x+1,y-3,2,1);g.fillRect(x+4,y-3,1,1);g.fillRect(x,y-2,1,1);g.fillRect(x+2,y-2,2,1)}
}

// ---------- imagens pré-desenhadas (uma vez só) ----------
var GX=Math.round((W-(LW*3+14))/2),GY=50,ESP=LW+7;
function nova(){var c=document.createElement('canvas');c.width=W;c.height=H;var g=c.getContext('2d');g.imageSmoothingEnabled=false;return [c,g]}
var logo=nova(),mascaraGeral=nova(),texto=[],TX0=Math.round((W-(9*5+8*2))/2),TY=106;
(function(){
  var g=logo[1],ordem=['G','T','D'];
  ordem.forEach(function(L,i){var ox=GX+i*ESP;sombraSolida(g,LETRAS[L],ox,GY,T.sombra,2,3);contorno(g,LETRAS[L],ox,GY,T.sombra,2,3)});
  ordem.forEach(function(L,i){var ox=GX+i*ESP;contorno(g,LETRAS[L],ox,GY,T.borda,0,0)});
  ordem.forEach(function(L,i){pintaLetra(g,LETRAS[L],GX+i*ESP,GY)});
  var m=mascaraGeral[1];m.fillStyle='#fff';
  ordem.forEach(function(L,i){var ox=GX+i*ESP,mk=LETRAS[L];for(var y=0;y<LH;y++)for(var x=0;x<LW;x++)if(mk[y][x])m.fillRect(ox+x,GY+y,1,1)});
  for(var k=0;k<TEXTO.length;k++){
    var t=nova(),gx=t[1],x=TX0+k*7;
    glifo(gx,TEXTO[k][0],x+1,TY+1,TEXTO[k][1],T.borda); // sombra
    glifo(gx,TEXTO[k][0],x,TY,TEXTO[k][1],k%2?T.cre:'#e8e0d0');
    texto.push(t[0]);
  }
})();

// ---------- tela ----------
var css=document.createElement('style');
css.textContent='#gtd{position:absolute;inset:0;z-index:31;background:#000;display:flex;align-items:center;justify-content:center;overflow:hidden;opacity:1;transition:opacity .9s linear}'
 +'#gtd.sai{opacity:0;pointer-events:none}#gtd[hidden]{display:none}'
 +'#gtd canvas{height:100%;aspect-ratio:240/176;max-width:100%;image-rendering:pixelated;image-rendering:crisp-edges;image-rendering:pixelated}';
document.head.appendChild(css);
var tela=document.createElement('div');tela.id='gtd';tela.className='ov';
var cvs=document.createElement('canvas');cvs.width=W;cvs.height=H;tela.appendChild(cvs);
wrap.appendChild(tela);
var g=cvs.getContext('2d');g.imageSmoothingEnabled=false;
var ativa=true,fim=false,t0=performance.now(),fimT=0,timer=0,bloqueio=0;
// tempos (segundos)
var T_REV=.6,D_REV=1.0,T_BRI=1.9,D_BRI=.5,T_TXT=2.5,D_LET=.09,T_SAI=4.6,D_SAI=.7;

function degrau(a,n){return Math.max(0,Math.min(1,Math.round(a*n)/n))} // alpha em poucos níveis: cara de paleta antiga
function desenha(t){
  g.globalAlpha=1;g.fillStyle='#000';g.fillRect(0,0,W,H);
  var fade=1;if(t>T_SAI)fade=degrau(1-(t-T_SAI)/D_SAI,4);
  g.globalAlpha=fade;
  // GTD: revelado em colunas de 4 px, da esquerda para a direita, com alpha em degraus
  if(t>T_REV){
    var p=Math.min(1,(t-T_REV)/D_REV),cols=Math.floor(p*(W/4)),borda=(p*(W/4))-cols;
    g.save();g.beginPath();g.rect(0,0,cols*4,H);g.clip();g.drawImage(logo[0],0,0);g.restore();
    if(p<1){g.globalAlpha=fade*degrau(borda,3);g.save();g.beginPath();g.rect(cols*4,0,4,H);g.clip();g.drawImage(logo[0],0,0);g.restore();g.globalAlpha=fade}
    // brilho: faixa diagonal clara só sobre as letras
    if(t>T_BRI&&t<T_BRI+D_BRI){
      var q=(t-T_BRI)/D_BRI,cx=GX-20+q*(LW*3+14+40),tmp=brilhoTmp;
      var tg=tmp[1];tg.globalCompositeOperation='source-over';tg.clearRect(0,0,W,H);
      tg.fillStyle='#fff7c8';
      for(var y=GY;y<GY+LH;y++){var x0=Math.round(cx-(y-GY)*.6);tg.fillRect(x0,y,4,1)}
      tg.globalCompositeOperation='destination-in';tg.drawImage(mascaraGeral[0],0,0);
      g.drawImage(tmp[0],0,0);
    }
  }
  // PRODUÇÕES: uma letra por vez, e filetes dos lados
  if(t>T_TXT){
    var n=Math.min(TEXTO.length,Math.floor((t-T_TXT)/D_LET)+1);
    for(var k=0;k<n;k++)g.drawImage(texto[k],0,0);
    var r=Math.min(1,(t-T_TXT)/(D_LET*TEXTO.length)),L=Math.round(22*r);
    g.fillStyle=T.ouro3;g.fillRect(TX0-8-L,TY+3,L,1);g.fillRect(TX0+9*5+8*2+8,TY+3,L,1);
    if(r>=1){g.fillStyle=T.ouro2;g.fillRect(TX0-8-22-2,TY+2,2,3);g.fillRect(TX0+9*5+8*2+8+22,TY+2,2,3)}
  }
  g.globalAlpha=1;
}
var brilhoTmp=nova();

function limpaFoco(){try{var a=document.activeElement;if(a&&a!==document.body&&a.blur)a.blur()}catch(e){}}
function termina(){
  if(fim)return;fim=true;fimT=performance.now();
  tela.classList.add('sai');
  var av=document.getElementById('av'),cx=av&&av.firstChild;
  if(cx){cx.classList.remove('v');void cx.offsetWidth} // o aviso (que já subiu por baixo) volta do preto e aparece do começo
  setTimeout(function(){if(cx)cx.classList.add('v');var b=document.getElementById('avok');if(b)b.focus()},500);
  setTimeout(function(){tela.hidden=true;ativa=false;clearInterval(timer);cleanup()},1000);
  // as teclas continuam engolidas por um instante, para o "pular" não apertar o OK do aviso
  bloqueio=performance.now()+700;
}
function pula(){if(!fim){if(performance.now()-t0<150)return;termina()}}
function tecla(e){
  if(!ativa&&performance.now()>bloqueio)return;
  e.stopImmediatePropagation();e.preventDefault();
  if(e.type==='keydown'&&!e.repeat&&ativa)pula();
}
function cleanup(){
  setTimeout(function(){removeEventListener('keydown',tecla,true);removeEventListener('keyup',tecla,true)},800);
}
addEventListener('keydown',tecla,true);addEventListener('keyup',tecla,true);
tela.addEventListener('pointerdown',function(e){e.preventDefault();pula()});
tela.addEventListener('click',function(e){e.preventDefault();e.stopPropagation()});
// controle: qualquer botão
var padAnt=false;
function pad(){
  try{var gps=navigator.getGamepads?navigator.getGamepads():[],alg=false;
    for(var i=0;i<gps.length;i++){var gp=gps[i];if(!gp)continue;for(var b=0;b<gp.buttons.length;b++)if(gp.buttons[b].pressed)alg=true}
    if(alg&&!padAnt)pula();padAnt=alg;
  }catch(e){}
}
limpaFoco();
timer=setInterval(function(){
  if(!ativa)return;
  var t=(performance.now()-t0)/1000;
  var av0=document.getElementById('av');
  if(!fim&&av0&&(av0.classList.contains('sai')||av0.hidden)){ // aviso já foi confirmado por fora (script/teste): não atrapalha
    fim=true;ativa=false;tela.hidden=true;clearInterval(timer);removeEventListener('keydown',tecla,true);removeEventListener('keyup',tecla,true);return}
  if(!fim){pad();limpaFoco();if(t>T_SAI+D_SAI+.15)termina()}
  desenha(t);
},33);
desenha(0);
window.alcGtd={ativa:function(){return ativa},pula:pula};
})();
