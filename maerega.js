// AJUDAR A MÃE: minigame simples de regar o repolhal nos fundos da casa dela. Sem obstáculos, sem animais, sem sementes.
// Com trator (sempre, se o jogador tem um) ou a pé com qualquer regador. Os dois regam uma área de 3x3 e a água não acaba.
// Lote 30% menor que o da lavoura. Ajudar com sucesso sobe 1 de confiança com a Mãe (REL.mae).
(function(){
'use strict';
var NOME='Mãe';
var CF={dur:90,meta:.9,hDur:2,W:288,H:256,FX:32,FY:36,COLS:14,ROWS:12,CS:16,velT:62,velP:44,aguaT:400,aguaP:300};
var TOTAL=CF.COLS*CF.ROWS; // 168 = 30% a menos que os 240 (20x12) da lavoura

function cel(c,i,j){return c.g[j*CF.COLS+i]}
window.maeRegaIniciar=function(modo){
  if(P.dead||mg.on)return;
  mg={on:true,ext:true,tipo:'maerega',st:'intro',t:0,modo:modo==='trator'?'trator':'regador'};
  mt=0;$('msg').textContent='';keys.ArrowLeft=keys.ArrowRight=keys.ArrowUp=keys.ArrowDown=false;
};
function comeca(){
  var g_=[];for(var k=0;k<TOTAL;k++)g_.push({w:0});
  mg.st='task';mg.t=0;
  mg.c={t:0,x:CF.FX-14,y:CF.FY+CF.ROWS*CF.CS/2,fx:1,fy:0,mov:false,g:g_,nw:0,agua:mg.modo==='trator'?CF.aguaT:CF.aguaP,fim:null,fimT:0,fx_:[],rod:0,msg:'',mt:0};
  mg.c.msg=mg.modo==='trator'?'Passe com o trator por cima do repolho: a rega pega 3x3.':'Ande pelo repolhal: o regador molha 3x3 à sua volta.';mg.c.mt=3.5;
}
function act(){if(mg.st==='intro'){if(mg.t>.5)comeca()}}
function teclas(){var K=keys,T2=touch;return{u:!!(K.ArrowUp||K.w||K.W||T2.u),d:!!(K.ArrowDown||K.s||K.S||T2.d),l:!!(K.ArrowLeft||K.a||K.A||T2.l),r:!!(K.ArrowRight||K.d||K.D||T2.r)}}
function pct(c){return c.nw/TOTAL}
function passo(dt){
  mg.t+=dt;if(mg.st==='intro')return;
  var c=mg.c;if(!c)return;
  if(c.fim){c.fimT+=dt;if(c.fimT>2)finaliza();return}
  c.t+=dt;if(c.mt>0)c.mt-=dt;
  var k=teclas(),CS=CF.CS,ox=(k.r?1:0)-(k.l?1:0),oy=(k.d?1:0)-(k.u?1:0),trator=mg.modo==='trator',v=trator?CF.velT:CF.velP,vx=0,vy=0;
  if(ox||oy){var n=Math.hypot(ox,oy);vx=ox/n*v;vy=oy/n*v;c.fx=ox||0;c.fy=oy||0}
  if(trator&&(ox||oy)){var tf=Math.max(0,(P.L-90)/10);if(tf>0){vx+=Math.sin(c.t*2.3+1)*tf*20;vy+=Math.cos(c.t*1.9)*tf*20}} // só balança com torpor acima de 90
  var nx=Math.max(8,Math.min(CF.W-8,c.x+vx*dt)),ny=Math.max(14,Math.min(CF.H-6,c.y+vy*dt)),d=Math.hypot(nx-c.x,ny-c.y);
  c.x=nx;c.y=ny;c.mov=d>.02;c.rod+=d;
  if(trator&&window.tratorAnima)tratorAnima(d,c.mov);
  // rega 3x3: o trator rega atrás de si; a pé, em volta do jogador
  if(c.mov){
    var cx=trator?c.x-c.fx*14:c.x,cy=trator?c.y-c.fy*14:c.y-3,ci=Math.floor((cx-CF.FX)/CS),cj=Math.floor((cy-CF.FY)/CS);
    for(var j=cj-1;j<=cj+1;j++)for(var i=ci-1;i<=ci+1;i++){
      if(i<0||j<0||i>=CF.COLS||j>=CF.ROWS)continue;
      var cc=cel(c,i,j);if(cc.w)continue;
      cc.w=1;c.nw++;c.agua=Math.max(0,c.agua-1);
      if(Math.random()<.7)c.fx_.push({x:CF.FX+i*CS+CS/2,y:CF.FY+j*CS+CS/2-2,vx:(Math.random()-.5)*20,vy:-16,l:.3,col:'#6ab4e4'});
    }
  }
  c.fx_.forEach(function(p){p.l-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=80*dt});c.fx_=c.fx_.filter(function(p){return p.l>0});
  if(pct(c)>=CF.meta){c.fim='ok';c.fimT=0}
  else if(c.t>CF.dur){c.fim='tempo';c.fimT=0;c.msg='Acabou o tempo!';c.mt=3}
}
function finaliza(){
  var c=mg.c,ok=c.fim==='ok',p=pct(c);
  var seg=Math.round(CF.hDur*PERIOD/12);
  for(var i=0;i<seg;i++){P.L=Math.max(0,P.L-PACE.L*suave());P.F=Math.max(0,P.F-(P.L<=0?PACE.F0:P.L>35?PACE.Fn:PACE.Fh));clock+=1}
  mg={on:false};if(typeof mgLimpa==='function')mgLimpa();
  var L=[];
  if(ok){
    try{relGarante('mae');relMeet('mae');relAdd('mae',1)}catch(e){}
    var cf=(typeof REL!=='undefined'&&REL.mae)?REL.mae.conf:1;
    L.push([NOME,'Está regado.']);
    L.push([NOME,cf<=2?'Não pense que isso muda alguma coisa.':cf<=5?'Você ainda sabe fazer alguma coisa direito.':cf<=8?'Faz tempo que ninguém me ajudava aqui.':'...Obrigada. Não se acostuma.']);
  }else{
    L.push([NOME,'Ficou metade seco. Deixa, eu termino.']);
    L.push([NOME,'Regado: '+Math.round(p*100)+'%. Precisava de '+Math.round(CF.meta*100)+'%.']);
  }
  talk(L);
}

// ---------------- desenho ----------------
function Q(col,x,y,w,h){R(col,Math.round(x-CX),Math.round(y-CY),w,h)}
var CX=0,CY=0;
function grama(x0,y0,x1,y1){
  var CS=CF.CS;
  for(var j=Math.floor(y0/CS);j<=Math.floor(y1/CS);j++)for(var i=Math.floor(x0/CS);i<=Math.floor(x1/CS);i++){
    var h=rhs(i+3,j+7),col=h<.3?'#2e4a24':h<.65?'#34542a':'#3a5c2e';
    Q(col,i*CS,j*CS,CS,CS);
    if(h>.55)Q('#4a7a38',i*CS+((h*97)%11|0),j*CS+((h*53)%9|0),1,2);
  }
}
function repolho(x,y,seco){
  if(seco){ // murcho: pequeno e amarelado
    Q('#00000030',x+3,y+12,10,2);Q('#8a9a5a',x+4,y+7,8,6);Q('#a8b46a',x+5,y+6,6,3);Q('#c8c88a',x+6,y+7,3,2);Q('#6a7a44',x+4,y+11,8,2);
  }else{
    Q('#00000030',x+2,y+13,12,2);Q('#2a7a34',x+3,y+5,10,9);Q('#3f9a4a',x+4,y+4,8,8);Q('#6ac060',x+5,y+4,5,3);Q('#8ad878',x+6,y+5,3,2);Q('#1f5a28',x+4,y+11,8,2);Q('#4aa04a',x+7,y+6,1,6);
  }
}
function celula(cc,x,y){
  var mol=cc.w;
  Q(mol?'#26170d':'#4a2e1c',x+1,y+1,14,14);
  Q(mol?'#1a0e08':'#3a2314',x+2,y+5,12,1);Q(mol?'#1a0e08':'#3a2314',x+2,y+10,12,1);
  repolho(x,y,!mol);
}
function cerca(){
  var W=CF.W,H=CF.H;
  for(var x=0;x<=W;x+=16){Q('#3a2a18',x,6,2,10);Q('#6a4a2c',x,6,2,2);Q('#3a2a18',x,H-4,2,8);Q('#6a4a2c',x,H-4,2,2)}
  Q('#5a3e22',0,9,W,2);Q('#5a3e22',0,12,W,1);Q('#5a3e22',0,H-1,W,2);
  for(var y=8;y<=H;y+=16){Q('#3a2a18',-1,y,2,10);Q('#3a2a18',W-1,y,2,10)}
}
function barra(x,y,w,v,mx,col,fundo){R('#06050a',x-1,y-1,w+2,6);R(fundo,x,y,w,4);R(col,x,y,Math.max(0,Math.round(w*v/mx)),4)}
function box(x,y,w,h){R('#e8e0d0',x-2,y-2,w+4,h+4);R('#0d0b10',x-1,y-1,w+2,h+2);R('#3a3f7a',x,y,w,h);R('#10122a',x+1,y+1,w-2,h-2)}
function jogador(x,y,c,T){
  // o próprio jogador a pé, com o regador na mão
  var bob=c.mov&&Math.floor(T*8)%2?1:0,fx=c.fx,back=c.fy<0&&!fx;
  Q('#00000040',x-5,y,10,2);
  Q(AP.C,x-4,y-2,3,4+bob);Q(AP.C,x+1,y-2,3,4+(1-bob));Q('#14110e',x-4,y+1+bob,3,1);Q('#14110e',x+1,y+2-bob,3,1);
  var hy=y-bob;
  Q(AP.J,x-5,hy-8,10,6);Q(AP.JL,x-3,hy-8,6,1);Q(AP.JS,x-5,hy-8,1,6);Q(AP.JS,x+4,hy-8,1,6);Q(AP.JS,x-4,hy-3,8,1);
  Q('#c9a07a',x-4,hy-12,8,5);
  if(back)Q('#1a1410',x-4,hy-12,8,4);
  else{Q('#1a1410',x-4,hy-12,1,2);Q('#1a1410',x+3,hy-12,1,2);Q('#14110e',fx>0?x:fx<0?x-3:x-2,hy-10,1,1);Q('#14110e',fx>0?x+2:fx<0?x-1:x+1,hy-10,1,1)}
  Q('#1a1410',x-4,hy-14,8,3);
  // regador na mão e gotas
  var rx=fx<0?x-10:x+5;Q('#5a7088',rx,hy-5,6,4);Q('#8aa0b8',rx,hy-5,6,1);Q('#c8d8e8',rx+(fx<0?-3:6),hy-6,3,1);
  if(c.mov&&Math.floor(T*10)%2){Q('#6ab4e4',rx+(fx<0?-3:7),hy-4,1,2)}
}
function desenha(){
  g.setTransform(1,0,0,1,0,0);VX0=-4;VX1=246;VY0=-4;VY1=180;
  var c=mg.c,T=typeof t==='number'?t:0,CS=CF.CS,tx=c?c.x:CF.FX,ty=c?c.y:CF.FY+80;
  CX=Math.max(0,Math.min(CF.W-240,Math.round(tx-120)));CY=Math.max(0,Math.min(CF.H-176,Math.round(ty-92)));
  grama(CX,CY,CX+240,CY+176);cerca();
  var i,j;
  for(j=0;j<CF.ROWS;j++)for(i=0;i<CF.COLS;i++){
    var x=CF.FX+i*CS,y=CF.FY+j*CS;if(x+CS<CX||x>CX+240||y+CS<CY||y>CY+176)continue;
    celula(c?cel(c,i,j):{w:0},x,y);
  }
  Q('#2a1c10',CF.FX-2,CF.FY-2,CF.COLS*CS+4,2);Q('#2a1c10',CF.FX-2,CF.FY+CF.ROWS*CS,CF.COLS*CS+4,2);
  if(c){
    if(mg.modo==='trator'){if(window.tratorSpr)tratorSpr(Math.round(c.x-CX),Math.round(c.y-CY),c.fx,c.fy,true,3);else Q('#c43a22',c.x-8,c.y-12,16,12)}
    else jogador(c.x,c.y,c,T);
    c.fx_.forEach(function(p){Q(p.col,p.x,p.y,2,2)});
    var rest=Math.max(0,Math.ceil(CF.dur-c.t)),mm=Math.floor(rest/60),ss=rest%60;
    g.globalAlpha=.8;R('#06050a',0,0,240,14);R('#06050a',0,162,240,14);g.globalAlpha=1;R('#c9a24a',0,14,240,1);
    mgTx('Rega '+Math.round(pct(c)*100)+'%',6,10,pct(c)>=CF.meta?'#9ac8a0':'#e8e0d0','left',7);
    mgTx(mm+':'+(ss<10?'0':'')+ss,234,10,rest<20?'#ff8a7a':'#e8e0d0','right',7);
    mgTx('Água',6,172,'#8ac8e8','left',6);barra(28,167,60,c.agua,mg.modo==='trator'?CF.aguaT:CF.aguaP,'#4a8ac0','#10223a');
    mgTx(mg.modo==='trator'?'TRATOR · REGADOR':'REGADOR',234,172,'#ffe8a0','right',7);
    if(c.mt>0){box(10,142,220,13);mgTx(c.msg,120,152,'#ffd0a0','center',6)}
  }
  if(mg.st==='intro'){
    g.globalAlpha=.55;R('#000',0,0,240,176);g.globalAlpha=1;
    box(14,38,212,100);
    mgTx('AJUDAR A MÃE',120,56,'#e8c14a','center',10);
    mgTx('Regue o repolhal dos fundos antes do tempo acabar.',120,72,'#e8e0d0','center',6);
    mgTx(mg.modo==='trator'?'Dirija o trator por cima do repolho.':'Ande entre os repolhos com o regador.',120,83,'#e8e0d0','center',6);
    mgTx('A rega pega 3x3 e a água não acaba. Feche '+Math.round(CF.meta*100)+'%.',120,94,'#e8e0d0','center',6);
    mgTx(Math.floor(T*2)%2?'E: começar':'',120,122,'#e8c14a','center',8);
  }
  if(c&&c.fim){
    g.globalAlpha=.55;R('#000',0,66,240,44);g.globalAlpha=1;
    var ok=c.fim==='ok';mgTx(ok?'Repolhal regado!':'Acabou o tempo',120,94,ok?'#9ac8a0':'#ff9a8a','center',10);
  }
}
window.MINI.jogos.maerega={act:act,step:passo,draw:desenha};
// o motor do trator toca durante a ajuda (som.js)
var lm=window.lavMotor;
window.lavMotor=function(){
  if(mg&&mg.on&&mg.tipo==='maerega'&&mg.modo==='trator'&&mg.st==='task'&&mg.c&&!mg.c.fim)return mg.c.mov?.34:.14;
  return lm?lm():-1;
};
window.MAEREGA=CF;
})();
