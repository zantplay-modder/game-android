// ================= ESGOTO · sala 7 (câmara final) · o Jacaré Gigante =================
// O jogador chega pelo sul. O jacaré só leva dano com a BOCA ABERTA; ataca com mordidas (às vezes fica com a boca aberta por mais tempo).
// Sem fase 2. Recompensa: baú com o RG e tesouros. Estado no save: NT.esg (b7, c7, t7, vis7).
(function(){
'use strict';
var K=ESG.K,H=ESG.H,D=H.D,hs=H.hs,AG=H.AG,CS=K.CS,Y0=K.Y0,TP=window.combateTipos;
var C7=17,R7=11,W7=C7*CS,FH=R7*CS,H7=Y0+FH+44;
var prev='';
ITEMS.chaveEsg={n:'Chave enferrujada',tip:'Uma chave de ferro cheia de ferrugem, achada no baú do jacaré gigante. Serve numa porta trancada da câmara dele.'};
var DX=314; // porta trancada na parede norte da câmara
var W8=240,H8=250,CX8=92,CW8=56,HOLE=72; // corredor escuro: piso de x 92 a 148, buraco no fim (norte)

// ---------- sprite do jacaré, desenhado de cima olhando para a LESTE e girado em passos de 45° ----------
var SWd=100,SHt=56,CY=28,BX=47;
var PAL=[null,'#3f7f3a','#69b24c','#2b5a2d','#b9c57c','#e8c040','#14110e','#7a1c28','#d86a7c','#f4f0dc','#d8d0a8','#14110e','#c08a4a'];
var PAL_FL=[null,'#f4fff0','#ffffff','#d8ecd0','#ffffff','#fff8c0','#ffffff','#ffe0e0','#fff0f0','#ffffff','#ffffff','#ffffff','#ffffff'];
var CACHE={};
function gerar(lp,tp,gap,fl){
  var k=lp+'_'+tp+'_'+gap+'_'+fl;if(CACHE[k])return CACHE[k];
  var cv=document.createElement('canvas');cv.width=SWd;cv.height=SHt;var cx=cv.getContext('2d');
  var px=new Array(SWd*SHt),i,x,y;for(i=0;i<px.length;i++)px[i]=0;
  function P_(x,y,c){x=Math.round(x);y=Math.round(y);if(x<0||y<0||x>=SWd||y>=SHt)return;px[y*SWd+x]=c}
  function rc(x,y,w,h,c){for(var a=0;a<w;a++)for(var b=0;b<h;b++)P_(x+a,y+b,c)}
  // ----- cauda: balança, afina até a ponta
  var tcy=function(x){return CY+Math.sin(tp*Math.PI/4-x*.16)*6*((30-x)/30)};
  for(x=0;x<=32;x++){
    var c0=tcy(x),hw=1+Math.round(x/30*5);
    for(y=Math.round(c0-hw);y<=Math.round(c0+hw);y++)P_(x,y,Math.abs(y-c0)<hw-1?1:2);
    if(x%3===1)P_(x,c0,3);if(x%3===1&&hw>3){P_(x,c0-2,3);P_(x,c0+2,3)}
  }
  // ----- pernas (atrás do corpo): par diagonal em fase
  var sw=[[-2,2],[0,0],[2,-2],[0,0]][lp%4],sw2=[[2,-2],[0,0],[-2,2],[0,0]][lp%4];
  function perna(bx,lado,off){
    var y0=CY+lado*14;
    // coxa grossa saindo do corpo, joelho dobrado para trás, pé com três dedos
    for(var a=0;a<4;a++)for(var b=0;b<5;b++)P_(bx-2+off*(a/3)+b-1,y0+lado*a,b===0||b===4?2:1);
    for(a=0;a<5;a++)for(b=0;b<6;b++)P_(bx-3+off+b,y0+lado*(4+a),a<1||b===0?2:1);
    for(var d=0;d<3;d++){var tx=bx-4+off+d*3;P_(tx,y0+lado*9,1);P_(tx+1,y0+lado*9,1);P_(tx,y0+lado*10,10);P_(tx+1,y0+lado*10,10)}
  }
  perna(38,-1,sw[0]);perna(38,1,sw[1]);perna(58,-1,sw2[0]);perna(58,1,sw2[1]);
  // ----- corpo
  for(x=30;x<=66;x++){
    var hw2=Math.round(14*Math.sqrt(Math.max(0,1-Math.pow((x-48)/19,2))));if(hw2<5)hw2=5;
    for(y=CY-hw2;y<=CY+hw2;y++)P_(x,y,Math.abs(y-CY)>=hw2-1?2:1);
  }
  // placas do dorso em duas fileiras
  for(x=36;x<=62;x+=4)for(var q=-1;q<=1;q+=2){for(var r2=0;r2<3;r2++){rc(x,CY+q*(3+r2*4)-(q>0?0:1),3,3,3)}}
  for(x=36;x<=62;x+=4)rc(x+1,CY,2,1,3);
  // ----- cabeça vista de cima (a lógica da boca fechada vem primeiro; a aberta é derivada dela)
  // FECHADA: crânio largo com sobrancelhas, focinho que afina, crista clara no meio com duas linhas escuras ao lado,
  //          narinas na ponta e os dentes da mandíbula de baixo aparecendo pelos dois lados do focinho (branco e marrom).
  // ABERTA : o focinho de cima fica mais curto (a ponta sobe) e termina numa fileira de presas; para além dele aparece a
  //          mandíbula de baixo, mais larga e clara, com a goela vermelha, a língua e dentes pelas bordas.
  function hwS(x){return x<=72?8+(x-64)*.3:Math.max(4.6,10.4-(x-72)*.27)}
  var op=gap>0,xu=op?93-gap*3:97;
  function cabecaDeCima(xe){
    for(x=64;x<=xe;x++){
      var h=Math.round(hwS(x));
      for(y=CY-h;y<=CY+h;y++){
        var dy=Math.abs(y-CY),col=dy>=h-1?2:1;
        if(x>=74&&x<=xe-3){if(dy<=1)col=2;else if(dy===2&&x<=xe-5)col=3}
        P_(x,y,col);
      }
    }
    // dentes pelos lados do focinho (só com a boca fechada)
    if(!op)for(x=80;x<=93;x++){var hh=Math.round(hwS(x));P_(x,CY-hh-1,x%2?9:12);P_(x,CY+hh+1,x%2?12:9)}
    // narinas na ponta
    for(var sn=-1;sn<=1;sn+=2){P_(xe-2,CY+sn*2,11);P_(xe-1,CY+sn*2,11)}
  }
  if(op){
    // mandíbula de baixo (mais larga e clara) vai por baixo; o focinho de cima é desenhado por cima
    for(x=70;x<=97;x++){
      var hl=Math.round(hwS(Math.min(x,93)))+1+Math.round(gap*.6*Math.min(1,(x-70)/14));
      for(y=CY-hl;y<=CY+hl;y++){var d2=Math.abs(y-CY);P_(x,y,d2>=hl-1?4:(x>=xu-1?7:4))}
      if(x>=xu&&x<=96){for(y=CY-1-Math.round(hl*.18);y<=CY+1+Math.round(hl*.18);y++)if(Math.abs(y-CY)<hl-2)P_(x,y,8)} // língua
      if(x>xu+1&&x<=96&&x%2===0){P_(x,CY-hl+2,9);P_(x,CY+hl-2,9)} // dentes da mandíbula de baixo
    }
    cabecaDeCima(xu);
    // presas penduradas na ponta do focinho de cima
    var hu=Math.round(hwS(xu));
    for(y=CY-hu+1;y<=CY+hu-1;y++){P_(xu+1,y,y%2?9:0);if(y%2)P_(xu+2,y,9)}
  }else cabecaDeCima(97);
  // olhos (calombos) e sobrancelha
  for(var s2=-1;s2<=1;s2+=2){var ey=CY+s2*9;rc(68,ey-1,4,3,1);P_(70,ey,5);P_(71,ey,6);rc(67,ey-2*(s2>0?-1:1),6,1,3)}
  // ----- contorno escuro
  var pal=fl?PAL_FL:PAL,img=cx.createImageData(SWd,SHt),d=img.data,oc=fl?[255,255,255]:[14,26,16];
  for(y=0;y<SHt;y++)for(x=0;x<SWd;x++){
    var v=px[y*SWd+x],o=(y*SWd+x)*4,col=null;
    if(v)col=pal[v];
    else{
      var viz=(x>0&&px[y*SWd+x-1])||(x<SWd-1&&px[y*SWd+x+1])||(y>0&&px[(y-1)*SWd+x])||(y<SHt-1&&px[(y+1)*SWd+x]);
      if(viz){d[o]=oc[0];d[o+1]=oc[1];d[o+2]=oc[2];d[o+3]=255}
      continue;
    }
    d[o]=parseInt(col.substr(1,2),16);d[o+1]=parseInt(col.substr(3,2),16);d[o+2]=parseInt(col.substr(5,2),16);d[o+3]=255;
  }
  cx.putImageData(img,0,0);CACHE[k]=cv;return cv;
}

// ---------- o chefe ----------
function dirDe(e){var A=e.a8*Math.PI/4;return [Math.cos(A),Math.sin(A)]}
function partes(e){
  var u=dirDe(e),ux=u[0],uy=u[1];
  return [{x:e.x+ux*36,y:e.y+uy*36-4,r:9},{x:e.x+ux*20,y:e.y+uy*20-4,r:12},{x:e.x,y:e.y-4,r:14},{x:e.x-ux*16,y:e.y-uy*16-4,r:12},{x:e.x-ux*32,y:e.y-uy*32-4,r:7},{x:e.x-ux*44,y:e.y-uy*44-4,r:5}];
}
function msgB(){return ['O gigante fecha a mandíbula em mim e me sacode como um boneco.','Dentes do tamanho de facas me atravessam. A água fica vermelha.','Uma mordida que ecoa na câmara inteira.'][Math.floor(Math.random()*3)]}
var LIM={x0:40,x1:W7-40,y0:Y0+26,y1:Y0+FH-26}; // o corpo pode ir quase até as bordas: a boca sempre alcança o jogador, mesmo encostado na parede
function mover(e,vx,vy,sp,dt){e.x=Math.max(LIM.x0,Math.min(LIM.x1,e.x+vx*sp*dt));e.y=Math.max(LIM.y0,Math.min(LIM.y1,e.y+vy*sp*dt))}
function iaBoss(e,dt){
  if(e.hp<=0)return;
  if(e.bg===undefined){e.bg=0;e.a8=2;e.st='dorm';e.at=0;e.tm=0;e.lp=0}
  e.tm-=dt;e.at-=dt;e.cdm=Math.max(0,(e.cdm||0)-dt);e.lp+=dt*(e.st==='andar'?5:0);
  var u=dirDe(e),ux=u[0],uy=u[1],hx=e.x+ux*36,hy=e.y+uy*36-4,dxp=P.x-e.x,dyp=P.y-e.y,m=Math.hypot(dxp,dyp)||1;
  function vira(){
    if(e.at>0)return;
    var alvo=Math.round(Math.atan2(dyp,dxp)/(Math.PI/4)),dif=(((alvo-e.a8+4)%8)+8)%8-4;
    if(dif!==0){e.a8=(e.a8+(dif>0?1:-1)+8)%8;e.at=.2}
  }
  var abre=(e.st==='abre'||e.st==='aberta'||e.st==='morde'||e.st==='ruge')?3:0;
  e.bg+=(abre-e.bg)*Math.min(1,dt*(abre?16:16));
  if(e.st==='dorm'){if(m<120||e.hp<e.max){e.st='ruge';e.tm=1.1;say('O jacaré gigante abre os olhos e ruge. A câmara toda treme.',3.5)}}
  else if(e.st==='ruge'){if(e.tm<=0){e.st='andar';e.tm=.6+Math.random()*.4;e.lutou=1}}
  else if(e.st==='andar'){
    vira();var d=Math.hypot(dxp-ux*30,dyp-uy*30)||1;mover(e,dxp/m,dyp/m,m>60?54:24,dt);
    if(e.tm<=0||m<56){e.st='abre';e.tm=.22;e.rs=0}
  }
  else if(e.st==='abre'){e.rs=e.rs||0;vira();if(m>44)mover(e,dxp/m,dyp/m,40,dt);if(e.tm<=0){var lg=Math.random()<.3;e.st='aberta';e.tm=lg?1.1:.4;e.longa=lg}}
  else if(e.st==='aberta'){
    vira();if(m>44)mover(e,dxp/m,dyp/m,40,dt);
    if(Math.hypot(P.x-hx,P.y-4-hy)<16&&e.cdm<=0&&combateFerePlayer(14,msgB(),TP.jacareBoss.morte,ux*7,uy*7)){e.st='rec';e.tm=1;e.cdm=1.2;return}
    if(e.tm<=0){e.st='morde';e.tm=.2}
  }
  else if(e.st==='morde'){
    mover(e,ux,uy,270,dt);
    hx=e.x+ux*36;hy=e.y+uy*36-4;
    if(Math.hypot(P.x-hx,P.y-4-hy)<15&&combateFerePlayer(14,msgB(),TP.jacareBoss.morte,ux*8,uy*8)){e.st='rec';e.tm=.7;return}
    if(e.tm<=0){e.st='rec';e.tm=.55}
  }
  else if(e.st==='rec'){vira();if(e.tm<=0){e.st='andar';e.tm=.6+Math.random()*.4}}
  // o corpo é sólido: empurra o jogador para fora
  var ps=partes(e);
  for(var i=0;i<ps.length;i++){
    var q=ps[i],ddx=P.x-q.x,ddy=(P.y-4)-q.y,dd=Math.hypot(ddx,ddy);
    if(dd<q.r+5){var f=(q.r+5-dd)/(dd||1);var nx=P.x+ddx*f,ny=P.y+ddy*f;if(!hit(nx,P.y))P.x=nx;if(!hit(P.x,ny))P.y=ny}
  }
}
function desenhaBoss(e){
  if(e.bg===undefined){e.bg=0;e.a8=2;e.st='dorm';e.lp=0}
  var mor=e.hp<=0,tm=0,alfa=1,ox=0,oy=0;
  if(mor){
    if(e.mt0===undefined)e.mt0=t;
    tm=t-e.mt0;
    if(tm<.8){ox=Math.round(Math.sin(tm*60)*1.5)}
    if(tm>1.2)alfa=Math.max(0,1-(tm-1.2)/2.4);
    if(alfa<=0)return;
  }
  var gap=mor?3:Math.max(0,Math.min(3,Math.round(e.bg))),lp=Math.floor(e.lp||0)%4,tp=Math.floor(t*(e.st==='andar'?6:2.2))%8,fl=(e.flash>0&&!mor)||(mor&&tm<.15);
  var cv=gerar(lp,tp,gap,fl?1:0),A=e.a8*Math.PI/4,x=Math.round(e.x)+ox,y=Math.round(e.y)+oy;
  g.save();
  g.globalAlpha=.35*alfa;g.fillStyle='#000';g.beginPath();g.ellipse(x,y+4,46,16,0,0,6.283);g.fill();
  g.globalAlpha=alfa;g.translate(x,y);g.rotate(A);g.imageSmoothingEnabled=false;g.drawImage(cv,-BX,-CY);
  g.restore();
  // aviso: a boca aberta é o ponto fraco (brilho vermelho no focinho enquanto vulnerável)
  if(e.bg>=1.5&&!mor){var u=dirDe(e);g.globalAlpha=.14+.08*Math.sin(t*14);g.fillStyle='#ff5040';g.beginPath();g.arc(e.x+u[0]*38,e.y+u[1]*38-4,13,0,6.283);g.fill();g.globalAlpha=1}
}
function aoFerirBoss(e){
  // levou dano com a boca aberta: desiste do ataque, fecha a boca e se recompõe (vale para qualquer arma, sem limite)
  if(e.st!=='abre'&&e.st!=='aberta'&&e.st!=='morde')return;
  e.st='rec';e.tm=1.1;e.cdm=Math.max(e.cdm||0,1.1);e.longa=0;
}
TP.jacareBoss={n:'Jacaré Gigante',aoFerir:aoFerirBoss,barra:function(e){return !!e.lutou},hp:80,vel:36,dano:14,r:14,boss:true,pesado:true,fica:true,semNasc:true,aggro:120,
  ia:iaBoss,draw:desenhaBoss,partes:partes,
  imune:function(e){
    if(e.bg>=1.5)return false; // qualquer abertura de boca (abrindo, aberta, no bote) pode ser acertada
    if(!e.dica){e.dica=1;say('O couro dele é grosso demais. Só a boca aberta é frágil.',3.5)}
    return true;
  },
  morte:'O jacaré gigante do esgoto me engoliu inteiro. Ninguém procurou.'};

// ---------- a câmara ----------
var WAT=[[0,Y0,CS,FH,'v'],[W7-CS,Y0,CS,FH,'v']];
SC.esg7={w:W7,h:H7,x0:12,x1:W7-12,y0:Y0+4,y1:Y0+FH-5,sol:WAT};
ABRE.esg7=function(){return true};FECH.esg7='';
function bossVivo(){return combateVivos('esg7')>0}
function spawn7(){
  var d=D();combateLimpa('esg7');
  if(d.b7)return;
  var e=combateInimigo('jacareBoss',W7/2,Y0+84,'esg7',function(){
    D().b7=1;
    say('O gigante desaba, e a água lava o sangue dele. No fundo da câmara, algo brilha.',5);
  });
  if(e){e.bg=0;e.a8=2;e.st='dorm';e.lp=0;e.tm=0}
}
function baus7(x,y,aberto){K.baus(x,y,aberto)}
function desenhaPorta7(aberta){
  var x=DX-11,y=Y0-30;
  R('#0c0e0d',x-3,y-3,28,33);R('#3a3f3d',x-2,y-2,26,2);R('#3a3f3d',x-2,y-2,2,32);R('#3a3f3d',x+22,y-2,2,32);
  if(aberta){R('#030404',x,y,22,30);R('#0a0d0c',x+2,y,18,2);R('#171c1b',x,y+26,22,4);return}
  R('#4a4036',x,y,22,30);R('#5a4e42',x,y,22,2);R('#2c261f',x+10,y,2,30);
  R('#2c261f',x,y+9,22,1);R('#2c261f',x,y+21,22,1);
  R('#7a5a30',x+3,y+3,2,2);R('#7a5a30',x+17,y+3,2,2);R('#7a5a30',x+3,y+25,2,2);R('#7a5a30',x+17,y+25,2,2);
  R('#14100a',x+14,y+13,4,5);R('#a88a4a',x+15,y+14,2,2); // fechadura
  R('#5a3a1c',x+5,y+12,3,6);R('#5a3a1c',x+8,y+22,5,3);   // ferrugem
}
function drawEsg7(){
  var d=D(),x0=Math.floor(cam)-4,y0=Math.floor(camY)-4,i;
  R('#0a0d0c',x0,y0,250,190);
  K.piso(0,Y0,W7,FH,700);
  H.paredeDeTijolo(0,0,W7,Y0);H.cano(0,14,W7,16,71);H.cano(0,38,W7,12,73);
  // piscina de onde o gigante sai, junto da parede de cima
  K.aguas([[W7/2-70,Y0,140,22,'h']],x0,x0+250,y0,y0+190);
  desenhaPorta7(!!d.p7);
  var by=Y0+FH;H.paredeDeTijolo(0,by,W7,H7-by);H.cano(0,by+8,W7,12,75);
  K.aguas(WAT,x0,x0+250,y0,y0+190);
  // sacolas de balas (o gigante exige tiro)
  if(!(d.t7&&d.t7.a))K.bolso('#3a2c18',52,Y0+FH-26);
  if(!(d.t7&&d.t7.b))K.bolso('#3a2c18',W7-52,Y0+FH-26);
  // baú do fundo (só depois do chefe)
  if(d.b7)baus7(W7/2,Y0+14,!!(d.c7&&d.c7.a));
  // saída sul: grade no chão da parede de baixo
  var gx=W7/2-14,gy=by-2;R('#0c0e0d',gx-2,gy,32,12);R('#2a2f30',gx,gy+1,28,10);R('#4a3a28',gx+1,gy+2,26,8);for(i=0;i<26;i+=4)R('#14100a',gx+2+i,gy+2,1,8);R('#14100a',gx+1,gy+5,26,1);
  H.vig();
}
window.SUBDRAW.esg7=drawEsg7;
function bau7(){
  var d=D();if(dlg||P.dead||!d.b7)return;if(!d.c7)d.c7={};if(d.c7.a)return;
  d.c7.a=1;
  var tz=window.TESOUROS?TESOUROS.sorteia(3):['tzMoedaC','tzBotao','tzMoedaC'],nomes=[];
  tz.forEach(function(k){pack[k]=(pack[k]||0)+1;nomes.push(ITEMS[k]?ITEMS[k].n.toLowerCase():k)});
  pack.curativo=(pack.curativo||0)+2;
  var a=pack.bala||0,g2=Math.min(8,30-a);pack.bala=a+g2;
  if(typeof docs!=='undefined')docs.rg=true;
  pack.chaveEsg=1;d.k7=1;
  lembrar('esg11','Esgoto','Derrotei o jacaré gigante no fundo do esgoto. No baú dele estava o meu RG, junto com alguns tesouros.');
  talk([['Você','(Levanto a tampa do baú. A madeira está podre, mas aguenta.)'],['Você','Entre os tesouros, um cartão plastificado coberto de lodo. É o meu RG.'],['Você','Que clichê. Parece até um videogame.'],['Você','Embaixo do RG, uma chave de ferro enferrujada. Deve abrir alguma coisa por aqui.'],['Você','Também: '+nomes.join(', ')+', 2 curativos'+(g2>0?' e '+g2+' balas.':'.')]]);
}
OBS.esg7=[
  {x:DX,y:Y0+4,my:-10,r:18,f:function(){
    if(dlg||P.dead)return;var d=D();
    if(d.p7)return go('esg8',W8/2,H8-30);
    if(!pack.chaveEsg)return talk([['Você','Uma porta de ferro trancada, escondida entre os canos. Preciso de uma chave.']]);
    d.p7=1;lembrar('esg12','Esgoto','Abri a porta trancada da câmara do jacaré com a chave do baú. Atrás dela há um corredor escuro com um buraco no fim: pular nele me leva de volta ao começo do esgoto.');
    talk([['Você','(A chave gira com um estalo seco. A porta range e se abre.)']],function(){go('esg8',W8/2,H8-30)})}},
  {x:W7/2,y:Y0+FH-10,my:-12,r:18,f:function(){if(dlg||P.dead)return;go('esg6',ESG.S6.M6.W-30,ESG.S6.M6.oy+ESG.S6.EXR*ESG.S6.M6.cs+ESG.S6.M6.cs/2)}},
  {x:W7/2,y:Y0+22,my:-10,r:18,hide:function(){return !D().b7},f:bau7},
  {x:52,y:Y0+FH-26,my:-6,r:14,hide:function(){return !!(D().t7&&D().t7.a)},f:function(){
    var d=D();if(!d.t7)d.t7={};if(d.t7.a||dlg||P.dead)return;d.t7.a=1;var a=pack.bala||0,g2=Math.min(5,30-a);pack.bala=a+g2;
    talk([['Você','Uma sacola presa a um cano. '+(g2>0?'5 balas de chumbo.':'Balas de chumbo, mas já estou com o máximo.')]])}},
  {x:W7-52,y:Y0+FH-26,my:-6,r:14,hide:function(){return !!(D().t7&&D().t7.b)},f:function(){
    var d=D();if(!d.t7)d.t7={};if(d.t7.b||dlg||P.dead)return;d.t7.b=1;var a=pack.bala||0,g2=Math.min(5,30-a);pack.bala=a+g2;
    talk([['Você','Outra sacola, escondida atrás de um cano. '+(g2>0?'5 balas de chumbo.':'Balas de chumbo, mas já estou com o máximo.')]])}}
];

// ---------- sala 8: corredor escuro com um buraco no fim ----------
SC.esg8={w:W8,h:H8,x0:CX8+4,x1:CX8+CW8-4,y0:HOLE-14,y1:H8-18,sol:[]};
ABRE.esg8=function(){return true};FECH.esg8='';
function drawEsg8(){
  var x0=Math.floor(cam)-4,y0=Math.floor(camY)-4,i;
  R('#050707',x0,y0,250,190);
  K.piso(CX8,HOLE-20,CW8,H8-HOLE+20-8,880);
  H.paredeDeTijolo(0,0,CX8,H8);H.paredeDeTijolo(CX8+CW8,0,W8-CX8-CW8,H8);H.paredeDeTijolo(0,0,W8,HOLE-26);
  H.paredeDeTijolo(0,H8-8,W8,8);
  // canos velhos ao longo da parede
  R('#171c1b',CX8-8,HOLE,8,H8-HOLE-8);R('#2a3032',CX8-7,HOLE,2,H8-HOLE-8);
  R('#171c1b',CX8+CW8,HOLE,8,H8-HOLE-8);R('#2a3032',CX8+CW8+1,HOLE,2,H8-HOLE-8);
  // buraco no fim
  R('#3a3f3d',CX8-2,HOLE-26,CW8+4,32);R('#0c0e0d',CX8,HOLE-24,CW8,28);R('#000',CX8+3,HOLE-22,CW8-6,22);
  for(i=0;i<CW8;i+=6)R('#1a1c1b',CX8+i,HOLE+4,3,2);
  // porta de volta (sul)
  R('#0c0e0d',W8/2-12,H8-22,24,14);R('#4a4036',W8/2-10,H8-20,20,12);R('#2c261f',W8/2-1,H8-20,2,12);
  // escuridão fechada em volta do jogador
  var px=P.x,py=P.y-8,gr=g.createRadialGradient(px,py,6,px,py,58);
  gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.985)');
  g.fillStyle=gr;g.fillRect(x0,y0,250,190);
  H.vig();
}
window.SUBDRAW.esg8=drawEsg8;
OBS.esg8=[
  {x:W8/2,y:H8-20,my:-10,r:16,f:function(){if(dlg||P.dead)return;go('esg7',DX,Y0+12)}}
];
var caindo=0;
function cai(){
  caindo=1;
  talk([['Você','(Piso do fim do corredor cede. Não tem fundo.)'],['Você','Caio, caio... e bato de costas na água suja, de volta ao começo do esgoto.']],function(){
    caindo=0;go('esg1',20,100); // mesma entrada de quando se desce pela tampa
  });
}

// ---------- passo ----------
var upB=update;
update=function(dt){
  var r=upB.apply(this,arguments);
  try{
    if(sc!==prev){
      if(sc==='esg7'){
        spawn7();var d=D();
        if(!d.vis7){d.vis7=1;talk([['Você','A câmara é enorme. A água escorre das paredes e um som grave sobe do fundo, junto da piscina.'],['Você','Alguma coisa muito grande dorme ali.']])}
      }
      prev=sc;
    }
    if(sc==='esg7'&&!D().b7&&combateVivos('esg7')===0&&!INIM.some(function(e){return e.sc==='esg7'&&e.k==='jacareBoss'}))spawn7(); // recarregou o save dentro da sala: o chefe volta
    if(sc==='esg7'&&D().c7&&D().c7.a&&!D().k7&&!dlg){D().k7=1;pack.chaveEsg=1;say('Achei uma chave enferrujada no fundo do baú.',4)} // saves em que o baú já tinha sido aberto
    if(sc==='esg8'&&!caindo&&!dlg&&!cut.on&&!P.dead&&P.y<HOLE+4)cai();
    if(sc==='esg7'&&!(dlg||cut.on||bagOpen||mg.on||P.dead||ui))K.queima(WAT);
  }catch(e){window.__esgErro4=e}
  return r;
};
window.ESG.S8={W8:W8,H8:H8,HOLE:HOLE,DX:DX};
window.ESG.S7={W7:W7,H7:H7,FH:FH,WAT:WAT,spawn:spawn7,partes:partes,gerar:gerar,LIM:LIM,bau:bau7};
})();
