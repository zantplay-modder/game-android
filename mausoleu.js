// ================= MAUSOLÉU DA ÔNIX · interior (3ª dungeon, introdução) =================
// Uma sala de pedra com caixões nas paredes e uma porta bloqueada por um esqueleto grande demais para ser humano.
// De noite, com etanol no corpo, o esqueleto desperta: chefe "Aquele que Viu" (2 fases, espada de duas mãos).
// Ataque: carrega a espada nas costas e bate (terremoto na arena toda: dano sempre; a espada em si, -50). Fase 2: também gira a espada (com aviso).
// Estado no save: NT.maus = {boss: 0|2}.
(function(){
'use strict';
var K='mausA',KB='mausB';
function D(){if(!NT.maus)NT.maus={boss:0};return NT.maus}
var noite=function(){return luzNoite()>.3};
SC.mausA={w:240,x0:16,x1:224,y0:54,y1:158,sol:[[90,40,60,26]]};
ABRE.mausA=function(){return true};FECH.mausA='';
// 2ª sala (ossuário): escura, cheia de ossos, com o encaixe de mão na parede do fundo. Aqui o Selo da Mão (fica no inventário) encerra a introdução da dungeon.
SC.mausB={w:240,x0:16,x1:224,y0:58,y1:158,sol:[[18,56,34,16],[188,56,34,16],[26,118,22,10],[196,126,24,10]]};
ABRE.mausB=function(){return true};FECH.mausB='';
var FIM={on:0,t:0,dust:[],fade:0,aca:0,ab:0};

// ---------- o chefe ----------
var OS='#d8d0b8',OS2='#a89c80',OS3='#6a604c',DK='#14110e';
var B={st:'dorm',x:120,y:70,hp:46,max:46,t:0,fase:1,tx:120,ty:100,ang:0,fl:0,tr:0,nt:null,anda:2.4,giros:0,golpes:0,ondas:[],rach:[],cd:0,fx:1};
function resetB(){
  B.nt=NT;B.st=D().boss===2?'morto':'dorm';B.x=120;B.y=70;B.hp=B.max;B.t=0;B.fase=1;B.fl=0;B.tr=0;B.anda=2.4;B.giros=0;B.golpes=0;B.ondas=[];B.rach=[];B.cd=0;B.ang=0;
  SC.mausA.sol=B.st==='morto'?[]:[[90,40,60,26]];
}
function vivo(){return B.st!=='dorm'&&B.st!=='morto'&&B.st!=='morre'}
function ativo(){return vivo()&&B.st!=='acorda'}
function som(n){if(window.alcSom&&alcSom.tocar)alcSom.tocar(n)}
window.alcTremor=function(){return sc===K&&B.tr>0?Math.sin(performance.now()/1000*70)*Math.min(1.6,B.tr*2.2):(sc===KB&&FIM.on?Math.sin(performance.now()/1000*70)*Math.min(1.8,FIM.t*.6):0)};

function fereP(d,msg,mor,forca){
  if(P.dead)return false;
  if(!forca&&hitCd>0)return false;
  P.V-=d;hitCd=.9;flash=.3;
  if(P.V<=0)morteMsg=mor;
  say(msg,3);
  return true;
}
var MOR='Aquele que Viu me esmagou contra a pedra. Foi a última coisa que eu vi.';
function bossHit(d){
  if(!ativo()||B.st==='fase2')return;
  B.hp-=d;B.fl=.18;combateFx(B.x,B.y-16,5,OS);som('osso');
  if(B.hp<=0){B.hp=0;B.st='morre';B.t=0;B.ondas=[];return}
  if(B.fase===1&&B.hp<=B.max/2){B.fase=2;B.st='fase2';B.t=0;B.giros=0;say('Algo muda nas órbitas dele. A luz vira sangue.',4)}
}
combateAlvo({sc:K,r:14,x:function(){return B.x},y:function(){return B.y-15},on:function(){return ativo()&&B.st!=='fase2'},hit:bossHit});

function livreXY(x,y){return !hit(x,y)}
function segue(dt,v){
  var dx=P.x-B.x,dy=P.y-B.y,m=Math.hypot(dx,dy)||1;
  if(Math.abs(dx)>2)B.fx=dx>0?1:-1;
  if(m>26){var nx=B.x+dx/m*v*dt,ny=B.y+dy/m*v*dt;if(nx>SC.mausA.x0+10&&nx<SC.mausA.x1-10)B.x=nx;if(ny>SC.mausA.y0+6&&ny<SC.mausA.y1)B.y=ny}
}
function passo(dt){
  if(dlg||cut.on||bagOpen||mg.on||P.dead||ui)return;
  if(B.nt!==NT)resetB();
  if(sc!==K){if(B.st!=='dorm'&&B.st!=='morto')resetB();return}
  if(B.fl>0)B.fl-=dt;if(B.tr>0)B.tr-=dt;
  B.ondas=B.ondas.filter(function(o){o.t+=dt;return o.t<1.1});
  B.rach=B.rach.filter(function(r){r.t+=dt;return r.t<7});
  var s=B.st;B.t+=dt;
  if(s==='acorda'){if(B.t>=2.6){B.st='anda';B.t=0;B.anda=1.6;say('AQUELE QUE VIU',3)}return}
  if(s==='fase2'){if(B.t>=1.8){B.st='anda';B.t=0;B.anda=1.2}return}
  if(s==='anda'){
    segue(dt,B.fase===2?30:24);
    B.anda-=dt;
    if(B.anda<=0){
      var rodada=B.golpes;
      if(B.fase===2&&B.giros<=rodada/2&&Math.random()<.5&&rodada>0){B.st='giraP';B.t=0;B.giros++;say('Ele vai girar a espada! Afaste-se!',3);som('aviso')}
      else{B.st='carga';B.t=0;B.golpes++}
    }
    return}
  if(s==='carga'){
    var T=B.fase===2?1.0:1.25;
    segue(dt,10);
    if(B.t<T*.6){B.tx=P.x;B.ty=P.y}
    // o alvo fica sempre ao alcance da espada
    var ax=B.tx-B.x,ay=B.ty-B.y,am=Math.hypot(ax,ay);if(am>46){B.tx=B.x+ax/am*46;B.ty=B.y+ay/am*46}
    if(Math.abs(ax)>2)B.fx=ax>0?1:-1;
    if(B.t>=T){B.st='bate';B.t=0;golpe()}
    return}
  if(s==='bate'){if(B.t>=.25){B.st='rec';B.t=0}return}
  if(s==='rec'){if(B.t>=(B.fase===2?1.2:1.7)){B.st='anda';B.t=0;B.anda=B.fase===2?1.0+Math.random()*.9:1.6+Math.random()*1.2}return}
  if(s==='giraP'){if(B.t>=1.25){B.st='gira';B.t=0;B.ang=Math.atan2((P.y-B.y)/.6,P.x-B.x)-1.2;som('giro')}return}
  if(s==='gira'){
    B.ang+=8*dt;segue(dt,13);
    var dx=P.x-B.x,dy=(P.y-B.y)/.6,r=Math.hypot(dx,dy);
    if(r<46&&r>4){
      var d=Math.atan2(dy,dx)-B.ang;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;
      for(var k=0;k<2;k++){var dd=d+k*2*Math.PI;if(Math.abs(d)<.5||Math.abs(d-Math.PI)<.0){break}}
      if(Math.abs(d)<.5&&fereP(30,'A espada me varre como um furacão.',MOR))combateFx(P.x,P.y-8,6,'#7a1a24');
    }
    if(B.t>=2.6){B.st='tonto';B.t=0}
    return}
  if(s==='tonto'){if(B.t>=1.6){B.st='anda';B.t=0;B.anda=1.2}return}
  if(s==='morre'){
    if(B.t>=2.4){
      B.st='morto';D().boss=2;SC.mausA.sol=[];
      var bx=B.x,by=B.y-14;combateFx(bx,by,40,OS);combateFx(bx,by,24,OS2);combateFx(bx-12,by,12,'#7fe0c0');combateFx(bx+12,by,12,'#7fe0c0');
      som('abalo');B.tr=.8;
      setTimeout(function(){if(sc===K&&!dlg)talk([['Você','Os ossos desabam num monte. As órbitas, por último, se apagam.'],['Você','Aquele que Viu... não vê mais nada.'],['Você','A porta está livre.']])},600);
    }
    return}
}
function golpe(){
  // a espada cai em (tx,ty); o terremoto sacode a arena inteira
  var dx=(P.x-B.tx)/19,dy=(P.y-B.ty)/11,dentro=dx*dx+dy*dy<1;
  B.ondas.push({t:0,x:B.tx,y:B.ty});B.rach.push({t:0,x:B.tx,y:B.ty,a:Math.random()*6});
  B.tr=.9;som('abalo');
  combateFx(B.tx,B.ty,16,'#8a8478');combateFx(B.tx,B.ty-6,8,'#c0b8a8');
  if(dentro)fereP(50,'A espada me atinge em cheio. O chão cede.',MOR,true);
  else fereP(8,'O chão inteiro treme. A sala me joga contra a parede.',MOR,true);
}

// ---------- desenho do esqueleto ----------
function olhoCor(){return B.fase===2?'#ff4a3a':'#7fe0c0'}
function esqueleto(x,y,o){
  var fl=o.fl,c1=fl?'#ffffff':OS,c2=fl?'#ffd8d0':OS2,i,sx=o.fx||1,ly=o.ly||0;
  R('#00000060',x-13,y-1,26,3);
  // pernas (coxa, joelho, canela, pé)
  for(var s=-1;s<=1;s+=2){var lx=x+s*5-1;
    R(c1,lx,y-12,3,6);R(c2,lx+2,y-12,1,6);R(DK,lx-1,y-7,5,1);R(c1,lx,y-6,3,4);R(c2,lx+2,y-6,1,4);R(c1,lx-1,y-2,5,2);R(c2,lx-1,y-1,5,1)}
  // pélvis e coluna
  R(c1,x-7,y-15,14,4);R(c2,x-7,y-12,14,1);R(DK,x-2,y-13,4,2);
  R(c1,x-1,y-25+ly,3,10-ly);for(i=0;i<4;i++)R(DK,x-1,y-24+ly+i*3,3,1);
  // costelas
  for(i=0;i<5;i++){var w=7-(i>2?i-2:0);R(c1,x-w,y-25+ly+i*2,w*2,1);R(DK,x-w+1,y-24+ly+i*2,w*2-2,1)}
  R(c2,x-7,y-21+ly,1,6);R(c2,x+6,y-21+ly,1,6);
  // ombros e braços (ossos dos braços até as mãos)
  R(c1,x-10,y-26+ly,20,2);R(c2,x-10,y-25+ly,20,1);R(c1,x-12,y-27+ly,3,3);R(c1,x+9,y-27+ly,3,3);
  if(o.bracos){
    var h=o.bracos;
    pkLine(DK,x-10,y-25+ly,h[0]-1,h[1]);pkLine(c1,x-11,y-25+ly,h[0]-2,h[1]);pkLine(c1,x-10,y-25+ly,h[0]-1,h[1]);
    pkLine(DK,x+10,y-25+ly,h[0]+2,h[1]);pkLine(c1,x+11,y-25+ly,h[0]+3,h[1]);pkLine(c1,x+10,y-25+ly,h[0]+2,h[1]);
    R(c1,h[0]-2,h[1]-1,5,3);R(DK,h[0]-2,h[1]+2,5,1);
  }else{
    for(var s2=-1;s2<=1;s2+=2){var ax=x+s2*11;R(c1,ax-1,y-25,3,9);R(c2,ax+s2*1,y-25,1,9);R(DK,ax-1,y-17,3,1);R(c1,ax-1,y-16,3,7);R(c1,ax-2,y-9,5,3)}
  }
  // crânio: grande, órbitas fundas, mandíbula com dentes
  var sy=y-34+ly+(o.cab||0);
  R(DK,x-6,sy,12,9);R(c1,x-5,sy,10,8);R(c2,x+3,sy+1,2,7);R(c1,x-6,sy+2,1,4);R(c1,x+5,sy+2,1,4);
  R('#000',x-4,sy+3,3,3);R('#000',x+1,sy+3,3,3);
  if(o.olho){R(o.olho,x-3,sy+4,2,2);R(o.olho,x+2,sy+4,2,2);R('#fff',x-3,sy+4,1,1);R('#fff',x+2,sy+4,1,1);luzS(x,sy+5,12,8,o.olho,.35)}
  R(DK,x-1,sy+6,2,2);R(c1,x-4,sy+8,8,3);for(i=0;i<4;i++)R(DK,x-3+i*2,sy+9,1,2);
}
// espada grande de duas mãos: do punho (x0,y0) até a ponta (x1,y1)
function espada(x0,y0,x1,y1,cab){
  var dx=x1-x0,dy=y1-y0,m=Math.hypot(dx,dy)||1,nx=-dy/m,ny=dx/m;
  pkLine('#0e1014',x0-nx,y0-ny,x1-nx,y1-ny);pkLine('#0e1014',x0+nx*2,y0+ny*2,x1+nx*2,y1+ny*2);
  pkLine('#9aa4b4',x0,y0,x1,y1);pkLine('#c8d0dc',x0+nx,y0+ny,x1+nx,y1+ny);pkLine('#e8eef6',x0+nx,y0+ny,x0+dx*.55+nx,y0+dy*.55+ny);
  // guarda e cabo
  var gx=x0+dx*.12,gy=y0+dy*.12;pkLine('#3a2a1a',gx-nx*4,gy-ny*4,gx+nx*4,gy+ny*4);pkLine('#6a5030',gx-nx*4,gy-ny*4+1,gx+nx*4,gy+ny*4+1);
  pkLine('#4a2a1a',x0-dx/m*5,y0-dy/m*5,x0,y0);R('#8a6a3a',Math.round(x0-dx/m*5)-1,Math.round(y0-dy/m*5)-1,3,3);
}
function sentado(x,y,fl,tr){
  var c1=fl?'#ffffff':OS,c2=OS2,j=tr?(Math.floor(performance.now()/40)%2?1:-1):0;x+=j;
  R('#00000060',x-17,y-1,34,4);
  // pernas dobradas à frente, joelhos altos
  for(var s=-1;s<=1;s+=2){var lx=x+s*9;R(c1,lx-2,y-9,5,5);R(c2,lx+1,y-9,2,5);R(DK,lx-2,y-5,5,1);R(c1,lx-3,y-4,7,4);R(c2,lx-3,y-1,7,1)}
  // tronco curvado, costelas, cabeça caída
  R(c1,x-7,y-14,14,5);R(DK,x-2,y-12,4,2);
  for(var i=0;i<5;i++){var w=7-(i>2?i-2:0);R(c1,x-w,y-26+i*2+2,w*2,1);R(DK,x-w+1,y-25+i*2+2,w*2-2,1)}
  R(c1,x-11,y-26,22,2);R(c2,x-11,y-25,22,1);
  R(c1,x-13,y-25,3,12);R(c1,x+10,y-25,3,12);R(c1,x-14,y-14,5,3);R(c1,x+9,y-14,5,3);
  // crânio baixo, entre os ombros
  R(DK,x-6,y-30,12,9);R(c1,x-5,y-30,10,8);R('#000',x-4,y-27,3,3);R('#000',x+1,y-27,3,3);R(c1,x-4,y-22,8,2);
}
function desenhaChefe(){
  var s=B.st,fl=B.fl>0&&Math.floor(B.fl*40)%2===0,x=Math.round(B.x),y=Math.round(B.y),fx=B.fx||1,olho=olhoCor();
  if(s==='morto'){desenhaOssos();return}
  var pulsa=.5+.5*Math.sin(performance.now()/1000*14);
  if(s==='dorm'){
    sentado(120,70,false,false);
    // espada cravada no chão ao lado
    espada(146,40,146,66,0);
    return}
  if(s==='acorda'){
    var k=B.t/2.6;
    if(k<.6){sentado(120,70,false,true);if(k>.25){R('#7fe0c0',116,43+0,2,2);R('#7fe0c0',121,43,2,2);luzS(120,44,14,8,'#7fe0c0',.3*k)}espada(146,40,146,66,0)}
    else{var q=(k-.6)/.4;esqueleto(120,y-Math.round((1-q)*0),{fl:fl,olho:olho,fx:1,cab:Math.round((1-q)*4),ly:Math.round((1-q)*3),bracos:[133,y-16-q*2]});espada(133,y-17,146,y-2,0)}
    return}
  if(s==='morre'){
    var j=Math.floor(B.t*40)%2?2:-2;
    esqueleto(x+j,y,{fl:true,olho:'#ffffff',fx:fx,ly:Math.min(8,Math.round(B.t*3)),cab:Math.min(6,Math.round(B.t*3))});
    return}
  var hands,eixo,c=Math.floor(performance.now()/260)%2,bob=s==='anda'?c:0;
  if(s==='carga'){
    // espada carregada nas costas: lâmina para cima e para trás; o corpo se inclina
    var q2=Math.min(1,B.t/(B.fase===2?1:1.25)),tr=q2>.6?(Math.floor(performance.now()/35)%2?1:-1):0;
    esqueleto(x+tr,y,{fl:fl,olho:olho,fx:fx,cab:-1,ly:-2,bracos:[x+6*fx,y-30]});
    espada(x+6*fx,y-28,x+6*fx-fx*14,y-62-q2*4,0);
  }else if(s==='bate'){
    var q3=Math.min(1,B.t/.2);
    esqueleto(x,y,{fl:fl,olho:olho,fx:fx,cab:2,ly:3,bracos:[x+10*fx,y-18+q3*8]});
    espada(x+10*fx,y-14+q3*4,B.tx,B.ty-2,0);
  }else if(s==='rec'){
    esqueleto(x,y,{fl:fl,olho:olho,fx:fx,cab:2,ly:3,bracos:[x+10*fx,y-14]});
    espada(x+10*fx,y-12,B.tx,B.ty,0);
  }else if(s==='giraP'||s==='gira'){
    var a=s==='gira'?B.ang:-.9;
    esqueleto(x,y+bob*0,{fl:fl,olho:olho,fx:fx,cab:s==='giraP'?-1:0,bracos:[x+2,y-26]});
    // lâmina na altura da cintura girando em volta do corpo (achatada pela perspectiva)
    var px=x+Math.cos(a)*42,py=y-14+Math.sin(a)*42*.6;
    espada(x,y-17,px,py,0);
    if(s==='gira'){g.globalAlpha=.25;pkDisc('#c8d0dc',x,y-14,40,24);g.globalAlpha=1}
  }else if(s==='tonto'){
    var j2=Math.sin(performance.now()/1000*9)*2;
    esqueleto(x+j2,y,{fl:fl,olho:olho,fx:fx,cab:3,ly:4,bracos:[x+10*fx,y-10]});
    espada(x+10*fx,y-10,x+14*fx+j2,y+6,0);
  }else if(s==='fase2'){
    var j3=Math.floor(B.t*30)%2?1:-1;
    esqueleto(x+j3,y,{fl:fl,olho:'#ff4a3a',fx:fx,cab:-2,ly:-2,bracos:[x+6*fx,y-34]});
    espada(x+6*fx,y-34,x+6*fx,y-70,0);
  }else{ // anda: espada no ombro
    esqueleto(x,y-bob,{fl:fl,olho:olho,fx:fx,bracos:[x+7*fx,y-22]});
    espada(x+7*fx,y-24-bob,x-fx*8,y-56-bob,0);
  }
}
function desenhaOssos(){
  // monte de ossos onde o chefe caiu, com a espada caída
  var x=Math.round(B.x),y=Math.round(B.y);
  R('#00000050',x-16,y-1,32,4);
  for(var i=0;i<14;i++){var q=hs(i,3),ox=Math.round((q-.5)*30),oy=Math.round((hs(i,9)-.5)*8);R(i%3?OS:OS2,x+ox,y-3+oy,i%4?5:3,2)}
  R(OS,x-4,y-9,9,7);R(DK,x-3,y-7,2,2);R(DK,x+1,y-7,2,2);R(OS2,x-3,y-3,7,2);
  for(var k=0;k<6;k++)R(OS2,x-9+k*3,y-5-(k%2),2,3);
  espada(x+8,y-2,x+30,y+6,0);
}
function hs(a,b){return typeof rhs==='function'?rhs(a|0,b|0):Math.abs(Math.sin(a*12.9898+b*78.233)*43758.5453)%1}

// ---------- cenário ----------
var PD='#3a3832',PM='#5a574f',PL='#74706a',PL2='#8a867a';
function nicho(x,y,w,h,k){
  R('#0a0a0e',x-1,y-1,w+2,h+2);R('#14141a',x,y,w,h);R('#1c1c24',x,y,w,2);
  // caixão de pedra deitado no nicho, com tampa entalhada
  R('#4a473f',x+2,y+3,w-4,h-4);R(PM,x+2,y+3,w-4,h-6);R(PL,x+2,y+3,w-4,1);R(PL2,x+2,y+3,w-4,1);R('#3a3832',x+2,y+h-2,w-4,1);
  R('#3a3832',x+w-9,y+4,1,h-7);R('#3a3832',x+4,y+4,1,h-7);
  if(k%3===0){R('#8a6a1e',x+w/2-1,y+5,3,1);R('#8a6a1e',x+w/2-2,y+6,5,2);R('#14141a',x+w/2-1,y+6,3,1)} // olhinho entalhado
  else R('#3a3832',x+10,y+6,w-20,1);
  if(k%4===1){R('#3f5a28',x+3,y+h-3,8,2);R('#5a7a32',x+4,y+h-3,4,1)}
  R('#00000050',x,y+h,w,2);
}
var rach=[];
function desenhaSala(){
  var T=performance.now()/1000,fl=.6+.4*Math.sin(T*3.3)*Math.sin(T*1.7);
  R('#08080c',0,0,240,176);
  // parede dos fundos: blocos de pedra
  R(PD,0,0,240,50);
  for(var r=0;r<5;r++){R('#2e2c28',0,r*10+9,240,1);for(var b=(r%2)*14;b<240;b+=28)R('#2e2c28',b,r*10,1,10)}
  for(var i=0;i<26;i++)R(hs(i,5)>.5?'#46433c':'#34322c',(i*37)%230,2+(i*13)%40,5+(i%4)*2,2);
  R('#0e0e12',0,44,240,6);R('#5a574f',0,44,240,1);
  // caixões nas paredes: 2 fileiras de 3 de cada lado da porta
  for(var c=0;c<2;c++)for(var rr=0;rr<3;rr++){nicho(8+rr*28,4+c*20,26,16,c*3+rr);nicho(148+rr*28,4+c*20,26,16,c*3+rr+1)}
  // pilastras laterais e porta
  R(PM,0,0,6,176);R(PL,0,0,2,176);R(PM,234,0,6,176);R(PL2,238,0,2,176);R('#2e2c28',6,0,1,176);R('#2e2c28',233,0,1,176);
  var aberta=B.st==='morto';
  R('#0a0a0e',96,2,48,46);R('#46433c',98,4,44,44);
  if(aberta){R('#04040a',100,6,40,42);for(var k=0;k<5;k++){g.globalAlpha=.5-k*.08;R('#2ac8b0',108+k*2,12+k*7,24-k*4,2);g.globalAlpha=1}luzS(120,40,30,22,'#2ac8b0',.25+.1*fl)}
  else{R('#3a3832',100,6,40,42);for(var y2=10;y2<46;y2+=10)R('#1e1c18',100,y2,40,2);R('#14141a',119,6,2,42);for(var x2=104;x2<138;x2+=9)R('#2a2826',x2,6,1,42);
    R('#6a3a1c',102,18,5,2);R('#6a3a1c',133,32,5,2); olhoSimbolo(120,20,6,'#8a6a1e','#3a3832',.9)}
  R('#5a574f',94,0,4,48);R('#5a574f',142,0,4,48);R('#74706a',94,0,1,48);R('#74706a',142,0,1,48);R('#5a574f',94,0,52,3);
  // piso de lajes
  for(var y=50;y<176;y+=12)for(var x=-8;x<248;x+=24){var ox=x+((y/12|0)%2?12:0);R(((ox/24|0)+(y/12|0))%2?'#3c3a34':'#34322c',ox,y,24,12);R('#232220',ox,y,24,1);R('#232220',ox,y,1,12)}
  for(i=0;i<18;i++)R(hs(i,2)>.5?'#2a2826':'#46433c',(i*41)%220+8,56+(i*29)%110,3+i%3,1);
  // o olho gravado no chão, no centro da arena
  olhoSimbolo(120,108,22,'#2a5a60','#34322c',.7+.1*fl);olhoSimbolo(120,108,8,'#7fe0c0','#34322c',.25+.12*fl);
  // marcas de terremoto
  for(var q=0;q<B.rach.length;q++){var rc=B.rach[q],al=Math.min(1,(7-rc.t)/2);g.globalAlpha=al*.9;for(var s=0;s<5;s++){var a=rc.a+s*1.25;pkLine('#0a0a0e',rc.x,rc.y,rc.x+Math.cos(a)*(10+s*3),rc.y+Math.sin(a)*(6+s*2))}g.globalAlpha=1}
  // escada de volta, embaixo
  R('#0a0a0e',92,160,56,16);for(var e=0;e<4;e++){R(e%2?'#4a473f':'#5a574f',92+e*3,160+e*4,56-e*6,3);R('#2a2824',92+e*3,163+e*4,56-e*6,1)}
  R('#5a574f',88,158,4,18);R('#5a574f',148,158,4,18);
  // velas / tochas frias
  for(var v=0;v<4;v++){var vx=[14,224,14,224][v],vy=[70,70,130,130][v];R('#3a3832',vx-2,vy,5,10);R('#d8d0b8',vx-1,vy-6,3,6);R('#7fe0c0',vx,vy-9+Math.floor(Math.sin(T*9+v)*1),1,3);luzS(vx,vy-6,24,18,'#2ac8b0',.18+.06*Math.sin(T*7+v))}
  luzS(120,108,70,44,'#2ac8b0',.05+.03*fl);
}
function desenhaOndas(){
  for(var i=0;i<B.ondas.length;i++){var o=B.ondas[i],q=o.t/1.1,rr=14+q*230;g.globalAlpha=Math.max(0,.5*(1-q));g.strokeStyle='#b8a898';g.lineWidth=2;g.beginPath();g.ellipse(o.x,o.y+2,rr,rr*.55,0,0,6.2832);g.stroke();g.globalAlpha=1}
  // poeira caindo do teto durante o tremor
  if(B.tr>0)for(var d=0;d<14;d++){var x=(d*53+Math.floor(performance.now()/17)*7)%236+2,y=(d*29+Math.floor(performance.now()/9)*3)%150+4;g.globalAlpha=Math.min(1,B.tr)*.7;R('#9a948a',x,y,1,2);g.globalAlpha=1}
}
function desenhaAvisos(){
  var s=B.st,T=performance.now()/1000;
  if(s==='carga'){
    var T2=B.fase===2?1.0:1.25,q=Math.min(1,B.t/T2),trava=B.t>=T2*.6,pulso=trava?(Math.floor(T*14)%2?1:.6):.45;
    g.globalAlpha=.22+.25*q;g.fillStyle=trava?'#ff3a28':'#ffb030';g.beginPath();g.ellipse(B.tx,B.ty+2,19,11,0,0,6.2832);g.fill();
    g.globalAlpha=pulso;g.strokeStyle=trava?'#ff6a50':'#ffd080';g.lineWidth=1;g.beginPath();g.ellipse(B.tx,B.ty+2,19,11,0,0,6.2832);g.stroke();g.globalAlpha=1;
  }
  if(s==='giraP'){
    var q2=Math.min(1,B.t/1.25),p=Math.floor(T*16)%2;
    g.globalAlpha=.16+.2*q2;g.fillStyle='#ff3a28';g.beginPath();g.ellipse(B.x,B.y+1,46,28,0,0,6.2832);g.fill();
    g.globalAlpha=p?.9:.5;g.strokeStyle='#ff6a50';g.lineWidth=1;g.beginPath();g.ellipse(B.x,B.y+1,46,28,0,0,6.2832);g.stroke();g.globalAlpha=1;
    g.fillStyle='#ffb0a0';g.font='bold 9px monospace';g.fillText('!',B.x-2,B.y-44);
  }
  if(s==='gira'){g.globalAlpha=.12;g.strokeStyle='#ff6a50';g.lineWidth=1;g.beginPath();g.ellipse(B.x,B.y+1,46,28,0,0,6.2832);g.stroke();g.globalAlpha=1}
}
function drawMausA(){
  desenhaSala();
  desenhaAvisos();
  if(B.y<=P.y||B.st==='morto'||B.st==='dorm'||B.st==='acorda')desenhaChefe();
  desenhaOndas();
  // penumbra nos cantos
  var vg=g.createRadialGradient(120,100,70,120,100,160);vg.addColorStop(0,'rgba(4,6,10,0)');vg.addColorStop(1,'rgba(4,6,10,.62)');g.fillStyle=vg;g.fillRect(0,0,VW,VH);
}
window.SUBDRAW[K]=drawMausA;
// o chefe à frente do jogador (mais abaixo na tela) e a barra de vida ficam por cima do jogador
var dsM=drawSparks;
drawSparks=function(){
  dsM.apply(this,arguments);
  if(sc!==K)return;
  if(B.y>P.y&&B.st!=='morto'&&B.st!=='dorm'&&B.st!=='acorda')desenhaChefe();
  if(ativo()||B.st==='fase2'||B.st==='morre'){
    var bx=cam+30,by=camY+8,w=180,k=Math.max(0,B.hp/B.max);
    R('#000000cc',bx-2,by-2,w+4,12);R('#2a0c0c',bx,by,w,6);R(B.fase===2?'#d8402a':'#d8d8e8',bx,by,Math.round(w*k),6);R('#fff',bx,by,Math.round(w*k),1);
    g.fillStyle='#f4f0e8';g.font='bold 7px monospace';g.fillText('AQUELE QUE VIU',bx+2,by+16);
  }
};

// ---------- interações ----------
OBS.mausA=[
  {x:120,y:164,r:22,f:function(){go('rural',510,110)}},
  {x:120,y:68,my:-30,r:34,hide:function(){return B.st==='morto'||vivo()},f:function(){esqueletoFala()}},
  {x:120,y:50,my:-14,r:18,hide:function(){return B.st!=='morto'},f:function(){talk([['Você','A porta está aberta. Uma escada ainda mais funda desce na escuridão, com uma luz fria lá embaixo.'],['Você','Eu desço.']],function(){go(KB,120,148);lembrar('maus2b','Mausoléu da Ônix','Atrás do esqueleto, uma escada desce para uma sala escura, cheia de ossos.')})}},
  {x:50,y:54,my:-18,r:30,f:function(){
    lembrar('mausc1','Mausoléu da Ônix','Os caixões de pedra do mausoléu têm um olhinho entalhado nas tampas. Nenhum tem nome.');
    talk([['Você','Caixões de pedra nas paredes, em fileiras, como gavetas. Nas tampas, um olhinho entalhado.'],['Você','Nenhum nome. Só o olho, repetido.']])}},
  {x:190,y:54,my:-18,r:30,f:function(){talk([['Você','Mais caixões. Um deles está com a tampa um dedo fora do lugar.'],['Você','Eu não vou olhar o que tem dentro.']])}},
  {x:120,y:108,my:-8,r:18,f:function(){talk([['Você','Um olho enorme gravado no chão, os anéis um dentro do outro.'],['Você','Fica exatamente no meio da sala. Quem quer que seja, queria ser visto.']])}}
];
var FA=0;
function esqueletoFala(){
  if(dlg||P.dead||vivo())return;
  var noit=noite(),et=etanol>0;
  if(noit&&et){
    talk([['Você','O esqueleto não se mexe. Mas as órbitas vazias estão voltadas para mim, e eu estou tonto o bastante para ouvir um sussurro.'],['???','Você veio... com o gosto que ele deixou na boca.'],['???','Eu vi. Eu vi tudo. Agora vê você.'],['Você','A tontura recua de repente. Não vai embora, mas dá para enxergar o que vem.']],function(){
      if(P.dead||sc!==K)return;
      B.st='acorda';B.t=0;B.fase=1;B.hp=B.max;B.x=120;B.y=70;B.fx=1;B.golpes=0;B.giros=0;SC.mausA.sol=[];som('abalo');B.tr=.5;
      lembrar('mausc2','Mausoléu da Ônix','O esqueleto gigante acordou com o etanol no corpo e a noite lá fora. Quem fala por ele se chama "Aquele que Viu".');
    });
    return;
  }
  FA++;
  var L=[
    [['Você','Um esqueleto sentado diante da porta, com um corpo que não cabe em nenhum ser humano. O crânio é o dobro do meu.'],['Você','Ao lado dele, cravada no chão, uma espada que eu não conseguiria levantar. Ele bloqueia a porta inteira.']],
    [['Você','Cutuco o esqueleto. É pedra fria e osso seco, pesado como uma parede. Não adianta empurrar.'],['Você','Ele não sai do lugar. Alguma coisa precisa acordá-lo.']],
    [['Você','Os olhos vazios parecem me seguir.'],['Você','Mas é só o jeito da luz fria nas órbitas.']]
  ];
  if(et&&!noit)L=[[['Você','Estou tonto, e por um instante as órbitas do esqueleto parecem brilhar. Mas passa.'],['Você','Algo diz que não é a hora certa. O dia pesa sobre este lugar.']]];
  talk(L[(FA-1)%L.length]);
}
// entrada no mausoléu (rural)
OBS.rural.push({x:510,y:105,my:-24,r:16,hide:function(){return !!(NT.maus&&NT.maus.selo)},f:function(){
  if(dlg||P.dead)return;
  if(!NT.maus)NT.maus={boss:0};
  talk([['Você','A porta aberta do mausoléu. A escada desce para uma luz fria.']],function(){
    go(K,120,150);
    lembrar('mausc0','Mausoléu da Ônix','Desci a escada do mausoléu. Lá dentro: uma sala de pedra, caixões nas paredes e uma porta bloqueada por um esqueleto enorme.');
  });
}});

// ---------- ossuário ----------
function bossoD(){return !!D().selo}
function osso(x,y,k){ // um osso solto no piso (fêmur, crânio, costela ou caco)
  var c=k%4===0?'#8a8470':k%4===1?'#a49c84':k%4===2?'#6e6858':'#b4ac94';
  var t=k%5;
  if(t===0){R(c,x,y,6,1);R(c,x-1,y-1,2,3);R(c,x+5,y-1,2,3);R('#2a2822',x,y+1,6,1)}
  else if(t===1){R(c,x,y,5,4);R(c,x+1,y+4,3,1);R('#0a0a0c',x+1,y+1,1,2);R('#0a0a0c',x+3,y+1,1,2);R('#2a2822',x,y+4,1,1)}
  else if(t===2){R(c,x,y,1,3);R(c,x+1,y-1,3,1);R(c,x+4,y,1,3);R('#2a2822',x+1,y+3,3,1)}
  else if(t===3){R(c,x,y,3,1);R(c,x+1,y+1,2,1)}
  else{R(c,x,y,2,2);R('#2a2822',x,y+2,2,1)}
}
function monte(x,y,w,h,sd){ // pilha de ossos encostada
  R('#14130f',x,y+h-2,w,3);
  for(var i=0;i<Math.floor(w*h/5);i++){var px=x+Math.floor(hs(i,sd)*(w-6)),py=y+h-5-Math.floor(hs(i,sd+9)*h*(1-Math.abs((px-x-w/2)/(w/2))*.7));osso(px,Math.max(y,py),i+sd)}
}
function encaixe(){ // pequeno: do tamanho de um selo que cabe no bolso
  var lit=bossoD()||FIM.on,cor=lit?'#4a90ff':'#1d3342',cl=lit?'#bfe0ff':'#2f6a82';
  R(PM,111,14,18,21);R(PL,111,14,18,1);R(PL,111,14,1,21);R('#2e2c28',128,14,1,21);R('#0a0a0e',113,16,14,17);
  // a mão (palma, quatro dedos e polegar) gravada em baixo-relevo
  R(cor,117,25,7,5);R(cor,117,19,1,6);R(cor,119,18,1,7);R(cor,121,18,1,7);R(cor,123,19,1,6);R(cor,115,26,2,2);R(cor,114,28,2,2);
  R(lit?'#8ac0ff':'#2a4658',118,26,5,3);
  if(lit){R(cl,120,27,1,1)}
}
function drawMausB(){
  var i,fl=1+.05*Math.sin(t*9);
  R('#050507',0,0,240,176);
  // parede dos fundos de pedra escura, com fileiras de crânios nas frestas
  R('#1a1816',0,0,240,52);
  for(var r=0;r<5;r++){R('#0e0d0c',0,r*10+9,240,1);for(var b=(r%2)*14;b<240;b+=28)R('#0e0d0c',b,r*10,1,10)}
  for(i=0;i<22;i++){var sx=8+i*10+((i*7)%3);if(sx>96&&sx<146)continue;R('#0a0a0c',sx,6+(i%3)*14,5,6);R('#7e7864',sx+1,7+(i%3)*14,3,3);R('#0a0a0c',sx+1,8+(i%3)*14,1,1);R('#0a0a0c',sx+3,8+(i%3)*14,1,1)}
  R('#0a0908',0,46,240,6);R('#3a3832',0,46,240,1);
  encaixe();
  R(PM,0,0,6,176);R(PD,0,0,2,176);R(PM,234,0,6,176);R(PD,238,0,2,176);
  // piso de lajes escuras, quebradas, cobertas de ossos
  for(var y=52;y<176;y+=12)for(var x=-8;x<248;x+=24){var ox=x+((y/12|0)%2?12:0);R(((ox/24|0)+(y/12|0))%2?'#1e1d19':'#191815',ox,y,24,12);R('#0e0d0b',ox,y,24,1);R('#0e0d0b',ox,y,1,12)}
  for(i=0;i<46;i++){var ox2=14+Math.floor(hs(i,31)*210),oy=62+Math.floor(hs(i,32)*100);if(ox2>100&&ox2<140&&oy<76)continue;osso(ox2,oy,i)}
  monte(18,56,34,16,3);monte(188,56,34,16,7);
  monte(24,116,26,12,11);monte(194,124,28,12,15);
  // escada de subida (de onde o jogador veio)
  R('#0a0a0e',100,152,40,26);for(i=0;i<4;i++){R(i%2?'#3a3832':'#46433c',100,152+i*6,40,5)}
  R('#2ac8b0',104,150,32,1);
  // escuridão: só uma pequena área em volta do jogador enxerga; o encaixe tem uma luz fria própria
  var px=P.x,py=P.y-8,gr=g.createRadialGradient(px,py,8,px,py,66),b0=Math.min(.98,.94*fl);
  gr.addColorStop(0,'rgba(2,3,8,0)');gr.addColorStop(.55,'rgba(2,3,8,'+(b0*.55).toFixed(3)+')');gr.addColorStop(1,'rgba(2,3,8,'+b0.toFixed(3)+')');
  g.fillStyle=gr;g.fillRect(-4,-4,VW+10,VH+14);
  var lit=bossoD()||FIM.on;
  luzS(120,26,lit?18:10,lit?16:9,lit?'#4a90ff':'#2a8aa0',lit?.38+.1*Math.sin(t*4):.14+.05*Math.sin(t*2));
  if(lit)encaixeBrilho();
  // poeira caindo do teto durante o tremor
  if(FIM.on||FIM.dust.length){
    g.globalAlpha=Math.min(.5,FIM.t*.12);R('#3a342c',0,0,240,176);g.globalAlpha=1;
    for(i=0;i<FIM.dust.length;i++){var d=FIM.dust[i];g.globalAlpha=Math.min(1,d.l*2);R(d.c,Math.round(d.x),Math.round(d.y),d.s,d.s);g.globalAlpha=1}
  }
}
function encaixeBrilho(){R('#8ac0ff',118,26,5,3);R('#e8f4ff',120,27,1,1)}
window.SUBDRAW[KB]=drawMausB;

function fimPasso(dt){
  if(sc!==KB){if(FIM.on||FIM.dust.length){FIM.on=0;FIM.t=0;FIM.dust=[];FIM.fade=0}return}
  var i,d;
  for(i=FIM.dust.length-1;i>=0;i--){d=FIM.dust[i];d.y+=d.vy*dt;d.x+=d.vx*dt;d.vy+=90*dt;d.l-=dt;if(d.l<=0||d.y>176)FIM.dust.splice(i,1)}
  if(!FIM.on)return;
  FIM.t+=dt;
  var n=Math.floor((4+FIM.t*14)*dt*60/12);while(n-->0&&FIM.dust.length<260){
    var big=Math.random()<.18;
    FIM.dust.push({x:8+Math.random()*224,y:-2,vx:(Math.random()-.5)*8,vy:20+Math.random()*50,l:1.4+Math.random()*1.2,s:big?3:1+(Math.random()<.4?1:0),c:big?'#4a463c':(Math.random()<.5?'#8a8470':'#5a5446')})
  }
  FIM.ab-=dt;if(FIM.ab<=0){FIM.ab=.9;som('abalo')}
  if(FIM.t>=3.6&&!FIM.fade){
    FIM.fade=1;
    var dv=document.createElement('div'),rc=cv.getBoundingClientRect();
    dv.style.cssText='position:fixed;left:'+rc.left+'px;top:'+rc.top+'px;width:'+rc.width+'px;height:'+rc.height+'px;background:#000;opacity:0;transition:opacity 1.1s;z-index:99999;pointer-events:none';
    document.body.appendChild(dv);
    setTimeout(function(){dv.style.opacity='1'},30);
    setTimeout(function(){
      FIM.on=0;FIM.t=0;FIM.dust=[];FIM.fade=0;
      var aw=(window.alcAluguel&&alcAluguel.acordar)?alcAluguel.acordar():null,cm='';
      if(aw){go(aw.cena,aw.x,aw.y);if(!aw.semCasa&&window.alcCarroParaCasa)cm=alcCarroParaCasa()}else go('resid',1178,146);
      ui=false;dlg=null;
      lembrar('maus3','Mausoléu da Ônix','No fundo do mausoléu, numa sala escura cheia de ossos, havia um encaixe de mão na parede. O Selo da Mão coube nele. Tudo tremeu, caiu poeira do teto e eu acordei em casa. O selo continua comigo.');
      say('Acordei em casa, com poeira nos cabelos e gosto de osso na boca. O Selo da Mão continua no meu bolso.'+(cm||''),8);
      setTimeout(function(){dv.style.opacity='0'},400);
      setTimeout(function(){if(dv.parentNode)dv.parentNode.removeChild(dv)},1700);
    },1400);
  }
}
function selarEncaixe(){
  talk([['Você','Tiro o Selo da Mão do bolso. Está quente, azul, e treme como se tivesse pressa.'],['Você','Encosto no encaixe. Cabe. Cabe como se a pedra tivesse sido talhada em volta do meu braço.'],['','(O selo não sai do meu inventário. A luz azul sobe da pedra como se viesse de dentro.)'],['','Um estalo seco. Depois outro. O chão começa a tremer.']],function(){
    if(P.dead||sc!==KB)return;
    D().selo=1;FIM.on=1;FIM.t=0;FIM.ab=0;FIM.fade=0;ui=true;som('abalo');
  });
}
OBS.mausB=[
  {x:120,y:164,r:22,f:function(){go(K,120,66)}},
  {x:120,y:58,my:-24,r:22,f:function(){
    if(FIM.on)return;
    if(bossoD())return talk([['Você','O encaixe ainda brilha, azul. O selo continua no meu bolso. Nada mais responde.']]);
    if(!(pack.selomao>0))return talk([['Você','No meio da parede, um encaixe do tamanho de uma mão aberta. A pedra em volta está gasta, como se muitas mãos tivessem tentado.'],['Você','Falta alguma coisa que caiba aqui.']]);
    selarEncaixe()}},
  {x:60,y:100,my:-6,r:26,f:function(){talk([['Você','Ossos até onde a luz alcança. Não são de gente só. Alguns eu não sei de que bicho são.']])}},
  {x:180,y:104,my:-6,r:26,f:function(){talk([['Você','Crânios nas frestas da parede, enfileirados. Todos olhando para o centro, onde está o encaixe.']])}}
];
var upM=update;
// Alívio da tontura: o etanol é exigido para ACORDAR o esqueleto, mas durante a luta (só nela) a tontura cai para um nível leve:
// o etanol fica preso num valor baixo (lentidão e borrão pequenos) e o cambaleio/torpor alto (tontoK, em centro.js) vale só 25%.
function alivio(){
  var on=sc===K&&vivo()&&!P.dead;
  window.alcAlivio=on?.25:0;
  if(on&&etanol>0)etanol=3;
}
update=function(dt){var r=upM.apply(this,arguments);try{alivio();fimPasso(dt);passo(dt)}catch(e){window.__mausErro=e}return r};
window.MAUS={B:B,reset:resetB,golpe:golpe,passo:passo};
// o chefe da cripta está desperto (as portas ficam trancadas)
window.bossMaus=function(){return sc===K&&vivo()};
})();
