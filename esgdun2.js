// ================= ESGOTO · salas 3 (exploração) e 4 (controle da água) + o jacaré =================
// Sala 3: sala larga, três faixas (norte, meio, sul) separadas por água; uma comporta fechada protege um bolsão com tesouro (alavanca na faixa norte); 3 jacarés.
// Sala 4: três válvulas no hall abrem/fecham comportas nos corredores; só o corredor do meio leva à saída; os de cima e de baixo têm tesouros.
// Estado no save: NT.esg (g3, j3, c3, l3, bs, s4, c4, l4).
(function(){
'use strict';
var H=ESG.H,D=H.D,hs=H.hs,AG=H.AG,CS=24,Y0=70;
function rectC(c,r,nc,nr){var w=nc*CS,h=nr*CS;return [c*CS,Y0+r*CS,w,h,w>=h?'h':'v']}

// ---------- o jacaré: fica parado (tocaia), abre a boca e avisa, dá o bote e depois persegue devagar ----------
var TP=window.combateTipos;
function msgJ(){return ['O jacaré fecha a mandíbula na minha perna.','Dentes grossos prendem meu braço e me sacodem.','Uma mordida seca, e o couro dele me arrasta pelo chão.'][Math.floor(Math.random()*3)]}
function iaJacare(e,dt){
  var T=TP.jacare,dx=P.x-e.x,dy=P.y-e.y,m=Math.hypot(dx,dy)||1;
  e.tm-=dt;e.cdm=Math.max(0,(e.cdm||0)-dt);
  if(!e.st){e.st='dorm';e.tm=0}
  if(Math.abs(dx)>1&&e.st!=='bote')e.fx=dx>0?1:-1;
  if(e.st==='dorm'){if(m<T.aggro||e.hp<e.max){e.st='prep';e.tm=.6}return}
  if(e.st==='prep'){if(e.tm<=0){e.st='bote';e.tm=.32;e.lx=dx/m;e.ly=dy/m}return}
  if(e.st==='bote'){
    combateAnda(e,e.lx,e.ly,150,dt);
    if(Math.hypot(P.x-e.x,P.y-e.y)<T.r+6&&combateFerePlayer(9,msgJ(),T.morte,e.lx*6,e.ly*6)){e.st='rec';e.tm=.9;return}
    if(e.tm<=0){e.st='rec';e.tm=.8}
    return;
  }
  if(e.st==='rec'){if(e.tm<=0){e.st='caca';e.tm=3}return}
  combateAnda(e,dx/m,dy/m,T.vel,dt);
  if(m<T.r+7&&e.cdm<=0&&combateFerePlayer(5,msgJ(),T.morte,-dx/m*4,-dy/m*4))e.cdm=1.2;
  if(e.tm<=0){if(m<100){e.st='prep';e.tm=.6}else e.st='dorm'}
}
function desenhaJacare(e){
  var x=Math.round(e.x),y=Math.round(e.y),f=e.fx||1,mor=e.hp<=0;
  function r(c,dx,dy,w,h){R(c,f>0?x+dx:x-dx-w,y+dy,w,h)}
  var fl=e.flash>0&&!mor;
  var cA=fl?'#f4f8e0':'#2f4a24',cB=fl?'#ffffff':'#46683a',cC=fl?'#e0e8c8':'#1d3016',cD=fl?'#f0f4d8':'#6f8c44',cV=fl?'#fff':'#a8b070',cO=fl?'#e8e8d0':'#3a5a2e',i;
  if(mor){ // caído de lado, achatado no chão, como os cachorros: some aos poucos
    g.globalAlpha=Math.max(0,.6+e.flash);
    R('#00000055',x-17,y-1,35,4);
    for(i=0;i<6;i++){var h2=Math.max(1,4-((i/2)|0));r(cA,-12-i*4,-3-(i>3?0:1),4,h2);r(cB,-12-i*4,-3-(i>3?0:1),4,1)} // cauda estendida
    r(cA,-11,-8,22,7);r(cB,-10,-8,20,1);r(cV,-9,-2,18,1);r(cC,-11,-1,22,1);                // corpo deitado
    for(i=-9;i<10;i+=3)r(cC,i,-9,2,1);for(i=-8;i<9;i+=4){r(cO,i,-6,1,1);r(cO,i+2,-4,1,1)}
    r(cC,-7,-10,3,2);r(cC,3,-10,3,2);r(cA,-6,0,4,1);r(cA,4,0,4,1);                         // patas moles
    r(cA,10,-6,13,5);r(cB,10,-6,13,1);r(cV,11,-2,11,1);r('#8a2a34',13,-3,8,1);r('#f4f0dc',14,-3,1,1);r('#f4f0dc',18,-3,1,1); // cabeça caída, boca frouxa
    r('#0c0d0a',22,-6,1,1);r(cC,13,-8,3,2);r('#0c0d0a',13,-7,2,1);                          // narina e olho fechado
    g.globalAlpha=1;return}
  var abre=e.st==='prep'||e.st==='bote',mov=e.st==='caca'||e.st==='bote',dorm=e.st==='dorm';
  var ph=mov?Math.floor(t*(e.st==='bote'?16:8))%2:0,resp=dorm?Math.round(Math.sin(t*2+e.x)*.6+.4):0;
  var tremer=e.st==='prep'?(Math.floor(t*30)%2?1:-1):0,x0=x+tremer;
  function q(c,dx,dy,w,h){R(c,f>0?x0+dx:x0-dx-w,y+dy,w,h)}
  R('#00000055',x-17,y-1,35,4);R('#00000033',x-20,y,41,3);
  var amp=mov?2:.8;
  for(i=0;i<7;i++){var cx=-10-i*4,sw=Math.round(Math.sin(t*(mov?7:3)-i*.7)*amp*(i+1)/4),h=Math.max(2,6-i);
    q(cA,cx,-6+sw,4,h);q(cB,cx,-6+sw,4,1);if(i%2==0)q(cC,cx+1,-7+sw,2,1);if(i<5)q(cV,cx,-6+h-1+sw,4,1)}
  q(cC,-9,-3+(ph?-1:0),4,3);q(cC,-9,-1,5,1);q(cC,5,-3+(ph?0:-1),4,3);q(cC,5,-1,5,1);
  q(cA,-11,-11+resp,22,9-resp);q(cB,-10,-11+resp,20,2);q(cV,-10,-3,20,2);q(cC,-11,-3,22,1);
  for(i=-9;i<10;i+=3){q(cC,i,-10+resp,2,2);q(cD,i,-13+resp,2,2);q(cB,i,-12+resp,2,1)}
  for(i=-9;i<9;i+=4){q(cO,i,-7,1,1);q(cO,i+2,-5,1,1);q(cC,i+1,-9,1,1)}
  q(cA,-8,-3+(ph?0:-1),5,4);q(cC,-8,0,6,1);q('#d8d0a8',-3,0,1,1);
  q(cA,6,-3+(ph?-1:0),5,4);q(cC,6,0,6,1);q('#d8d0a8',11,0,1,1);
  var j=abre?3:0;
  q(cA,10,-10-j+resp,14,4);q(cB,10,-10-j+resp,14,1);q(cA,22,-9-j+resp,3,3);
  q(cA,10,-4+(abre?1:0),14,3);q(cV,11,-2+(abre?1:0),12,1);q(cC,10,-1+(abre?1:0),14,1);
  if(abre){
    q('#8a2a34',11,-6-j+resp,13,j+3);q('#c05060',13,-4,8,1);
    for(i=11;i<24;i+=3){q('#f4f0dc',i,-6-j+resp,1,2);if(i<22)q('#f4f0dc',i+1,-5,1,2)}
  }else{q(cC,10,-6,14,1);for(i=12;i<23;i+=4)q('#d8d4b8',i,-6,1,1)}
  q('#0c0d0a',23,-9-j+resp,1,1);
  q(cA,12,-13-j+resp,4,3);q(cC,12,-13-j+resp,4,1);
  if(dorm)q('#0c0d0a',12,-12+resp,4,1);
  else{q('#e8c040',13,-12-j+resp,3,2);q('#0c0d0a',14,-12-j+resp,1,2)}
}
TP.jacare={n:'Jacaré',hp:8,vel:30,dano:9,r:10,semNasc:true,aggro:58,ia:iaJacare,draw:desenhaJacare,morte:'O jacaré do esgoto me arrastou para a água. Ninguém procurou.'};

// ---------- peças comuns ----------
function piso(x0,y0,w,h,sd){
  var i;R('#4a504a',x0,y0,w,h);
  for(i=x0;i<x0+w;i+=20)R('#3a403b',i,y0,1,h);for(i=y0;i<y0+h;i+=20)R('#3a403b',x0,i,w,1);
  var xa=Math.max(x0,Math.floor(cam/10)*10-10),xb=Math.min(x0+w,cam+VW+10);
  for(var gx=xa;gx<xb;gx+=10)for(var gy=y0;gy<y0+h;gy+=10){var q=hs(gx,gy+sd);if(q<.14)R('#555c55',gx+2,gy+2,6,5);else if(q>.92)R('#3d3a2a',gx+1,gy+3,8,3);else if(q>.86)R('#425044',gx+2,gy+2,3,3)}
}
function baus(x,y,aberto){
  R('#00000066',x-8,y+4,16,3);R('#0c0e0d',x-8,y-7,16,12);R('#6a4a26',x-7,y-6,14,10);R('#8a6430',x-7,y-6,14,2);
  R('#3a2c18',x-7,y,14,1);R('#aab0b0',x-7,y-6,1,10);R('#aab0b0',x+6,y-6,1,10);
  if(aberto){R('#14110e',x-6,y-5,12,4);R('#3a2c18',x-7,y-9,14,3)}else{R('#d8b040',x-1,y-2,2,3);R('#14110e',x,y-1,1,1)}
}
function lootDe(chave,n){ // sorteia o conteúdo uma vez e guarda no save
  var d=D(),k='l'+chave;
  if(!d[k]){var tz=window.TESOUROS?TESOUROS.sorteia(2):['tzMoedaC','tzBotao'],o=[];
    if(chave==='3a')o=[{k:tz[0],n:1},{k:tz[1],n:1},{k:'curativo',n:1}];
    else if(chave==='3b')o=[{k:tz[0],n:1},{k:'bala',n:4}];
    else if(chave==='3c')o=[{k:tz[0],n:1},{k:tz[1],n:1},{k:'bala',n:6}];
    else if(chave==='5a')o=[{k:tz[0],n:1},{k:tz[1],n:1},{k:'curativo',n:1}];
    else if(chave==='6a')o=[{k:tz[0],n:1},{k:tz[1],n:1},{k:'bala',n:6}];
    else if(chave==='6b')o=[{k:tz[0],n:1},{k:'curativo',n:1},{k:'bala',n:4}];
    else if(chave==='4t')o=[{k:tz[0],n:1},{k:tz[1],n:1},{k:'curativo',n:1}];
    else o=[{k:tz[0],n:1},{k:tz[1],n:1},{k:'bala',n:4}];
    d[k]=o}
  return d[k];
}
function abreBau(chave){
  var d=D(),f='c'+chave.charAt(0);if(!d[f])d[f]={};
  if(d[f][chave]||dlg||P.dead)return;
  d[f][chave]=1;var L=lootDe(chave),nomes=[];
  L.forEach(function(it){
    if(it.k==='bala'){var a=pack.bala||0,g2=Math.min(it.n,30-a);pack.bala=a+g2;nomes.push(g2>0?it.n+' balas de chumbo':'balas (já estou no máximo)')}
    else{pack[it.k]=(pack[it.k]||0)+it.n;nomes.push(ITEMS[it.k]?ITEMS[it.k].n.toLowerCase():it.k)}
  });
  talk([['Você','(Levanto a tampa emperrada do baú.)'],['Você','Dentro: '+nomes.join(', ')+'.']]);
}
function bolso(c,x,y){ // sacola mofada
  R('#00000066',x-6,y+4,12,3);R('#3a2c18',x-6,y-4,12,9);R('#5a4426',x-6,y-4,12,2);R('#241a0c',x-6,y+1,12,1);R('#8a6a30',x-1,y-1,2,3);
}
var prev='';
function burnBox(lista){
  var a=P.x-6,b=P.y-5,c=P.x+6,e=P.y+5;
  for(var i=0;i<lista.length;i++){var w=lista[i];if(a<w[0]+w[2]&&c>w[0]&&b<w[1]+w[3]&&e>w[1])return true}
  return false;
}
function queima(lista){
  if(hitCd<=0&&burnBox(lista)){
    P.V-=3;hitCd=.9;flash=.25;if(P.V<=0)morteMsg='A água do esgoto me queimou até eu desistir de levantar.';
    say(['A água suja queima na pele.','Esse líquido corrói. Melhor não encostar.'][Math.floor(Math.random()*2)],2);
  }
}
function aguas(lista,x0,x1,y0,y1){
  var i,w;H.lista(lista);
  for(i=0;i<lista.length;i++){w=lista[i];if(w[0]+w[2]<x0||w[0]>x1||w[1]+w[3]<y0||w[1]>y1)continue;H.aguaBase(w)}
  for(i=0;i<lista.length;i++){w=lista[i];if(w[0]+w[2]<x0||w[0]>x1||w[1]+w[3]<y0||w[1]>y1)continue;H.aguaBorda(w)}
  H.lista(null);
}
// ================= SALA 3 · exploração =================
var W3={W:528,H:290};
var A3=[rectC(2,2,6,2),rectC(10,2,5,2),rectC(17,2,3,2),rectC(2,5,9,1),rectC(13,5,7,1),rectC(7,4,1,1)];
var G3=rectC(2,4,1,1); // comporta: fechada = água
function lista3(){return D().g3?A3:A3.concat([G3])}
function sol3(){SC.esg3.sol=lista3()}
SC.esg3={w:W3.W,h:W3.H,x0:12,x1:W3.W-12,y0:74,y1:Y0+8*CS-6,sol:A3.concat([G3])};
ABRE.esg3=function(){return true};FECH.esg3='';
var JAC=[[276,106],[204,226],[372,250]];
function drawEsg3(){
  var d=D(),x0=Math.floor(cam)-4,y0=Math.floor(camY)-4,x1=x0+250,y1=y0+190,i;
  R('#0a0d0c',x0,y0,250,190);
  piso(0,Y0,W3.W,8*CS,300);
  H.paredeDeTijolo(0,0,W3.W,Y0);H.cano(0,16,W3.W,14,31);H.cano(0,40,W3.W,12,33);
  var by=Y0+8*CS;H.paredeDeTijolo(0,by,W3.W,W3.H-by);H.cano(0,by+8,W3.W,12,35);
  // alavanca da comporta (faixa norte) e a sacola de balas
  var lx=324,ly=82,aberta=!!d.g3;
  R('#00000066',lx-6,ly+4,12,3);R('#2a2f30',lx-5,ly+1,10,4);R('#5a6262',lx-4,ly+1,8,1);
  for(i=0;i<9;i++)R('#9aa2a2',lx+(aberta?1:-1)*Math.round(i*.5)+0,ly-i,2,1);R('#c0392b',lx+(aberta?5:-5),ly-9,3,3);
  if(!d.bs)bolso('#3a2c18',108,82);
  baus(132,178,!!(d.c3&&d.c3['3a']));baus(444,178,!!(d.c3&&d.c3['3b']));baus(444,226,!!(d.c3&&d.c3['3c']));
  H.grade(0,166,true);H.grade(W3.W-22,166,false);
  aguas(lista3(),x0,x1,y0,y1);
  H.vig();
}
window.SUBDRAW.esg3=drawEsg3;
function alavanca3(){
  var d=D();if(dlg||P.dead)return;
  if(d.g3)return talk([['Você','A alavanca já está para baixo. A comporta lá do oeste continua aberta.']]);
  d.g3=1;sol3();
  talk([['Você','(Puxo a alavanca enferrujada com as duas mãos.)'],['','(Um rangido longo vem do lado oeste. A água de uma comporta escoa para dentro da parede.)']]);
  lembrar('esg5','Esgoto','Na sala larga do esgoto, puxei uma alavanca na faixa norte. Uma comporta do lado oeste abriu e deixou à mostra um bolsão com um baú.');
}
OBS.esg3=[
  {x:20,y:166,my:-14,r:16,f:function(){if(dlg||P.dead)return;go('esg2',B2x(),128)}},
  {x:W3.W-24,y:166,my:-14,r:16,f:function(){if(dlg||P.dead)return;go('esg4',26,166)}},
  {x:324,y:90,my:-14,r:16,f:alavanca3},
  {x:108,y:84,my:-8,r:14,hide:function(){return !!D().bs},f:function(){var d=D();if(d.bs||dlg||P.dead)return;d.bs=1;var a=pack.bala||0,g2=Math.min(4,30-a);pack.bala=a+g2;talk([['Você','Uma sacola mofada. '+(g2>0?'4 balas de chumbo, secas por algum milagre.':'Balas de chumbo, mas já estou com o máximo.')]])}},
  {x:132,y:182,my:-8,r:14,hide:function(){return !D().g3},f:function(){abreBau('3a')}},
  {x:444,y:182,my:-8,r:14,f:function(){abreBau('3b')}},
  {x:444,y:230,my:-8,r:14,f:function(){abreBau('3c')}}
];
function B2x(){return ESG.B2.W-30}
function spawn3(){
  var d=D();if(!d.j3)d.j3=[0,0,0];
  combateLimpa('esg3');
  JAC.forEach(function(p,i){if(d.j3[i])return;combateInimigo('jacare',p[0],p[1],'esg3',function(){d.j3[i]=1})});
}
// ================= SALA 4 · controle da água =================
var W4={W:432,H:196};
var A4=[rectC(4,1,11,1),rectC(4,3,11,1),rectC(14,0,1,1),rectC(14,4,1,1)];
var G4=[rectC(8,0,1,1),rectC(6,2,1,1),rectC(9,2,1,1),rectC(12,2,1,1),rectC(8,4,1,1)]; // A, M1, M2, M3, D
var NG=['Corredor de cima','Meio 1','Meio 2','Meio 3','Corredor de baixo'];
var VAL=[[],[],[],[],[]],VCOR=['#d8493a','#4a8ad8','#e0c040','#58b86a','#b070d8'],VX=[28,54,80,106,132];
// cada válvula mexe em 2 ou 3 comportas, sorteado por save; sempre dá para abrir o corredor do meio, mas só girando 3 ou mais válvulas
function mapa4(){
  var d=D();
  if(!d.m4){
    var sd=(Math.random()*1e9)|0,rnd=function(){sd=(sd*1664525+1013904223)>>>0;return sd/4294967296},m;
    for(var tent=0;tent<500;tent++){
      m=[];for(var v=0;v<5;v++){var q=[0,1,2,3,4],n=2+(rnd()<.5?1:0),l=[];while(l.length<n)l.push(q.splice((rnd()*q.length)|0,1)[0]);m.push(l.sort())}
      var min=99;
      for(var c=1;c<32;c++){var st=[1,1,1,1,1],np=0;for(v=0;v<5;v++)if(c>>v&1){np++;m[v].forEach(function(k){st[k]^=1})}
        if(!st[1]&&!st[2]&&!st[3]&&np<min)min=np}
      if(min>=3&&min<99)break}
    d.m4=m}
  for(var i=0;i<5;i++){VAL[i].length=0;d.m4[i].forEach(function(k){VAL[i].push(k)})}
}

function s4(){var d=D();mapa4();if(!d.s4)d.s4=[1,1,1,1,1];return d.s4}
function lista4(){var s=s4();return A4.concat(G4.filter(function(g,i){return s[i]}))}
function sol4(){SC.esg4.sol=lista4()}
SC.esg4={w:W4.W,h:W4.H,x0:12,x1:W4.W-12,y0:74,y1:Y0+5*CS-6,sol:A4.concat(G4)};
ABRE.esg4=function(){return true};FECH.esg4='';
function drawEsg4(){
  var d=D(),x0=Math.floor(cam)-4,y0=Math.floor(camY)-4,x1=x0+250,y1=y0+190,i,s=s4();
  R('#0a0d0c',x0,y0,250,190);
  piso(0,Y0,W4.W,5*CS,500);
  // corredores secos onde a comporta está aberta: piso escurecido e úmido
  G4.forEach(function(g,k){if(!s[k]){R('#343a36',g[0],g[1],g[2],g[3]);for(var j=0;j<g[2];j+=4)if(hs(g[0]+j,k)<.5)R('#3f5a46',g[0]+j,g[1]+8+((hs(j,k)*8)|0),3,2)}});
  H.paredeDeTijolo(0,0,W4.W,Y0);H.cano(0,16,W4.W,14,41);H.cano(0,40,W4.W,10,43);
  var by=Y0+5*CS;H.paredeDeTijolo(0,by,W4.W,W4.H-by);
  // painel esquemático na parede do hall: cada lâmpada é uma comporta; os pontos coloridos dizem quais válvulas mexem nela
  var PX=250;R('#0c0e0d',10+PX,22,76,46);R('#2c3030',11+PX,23,74,44);R('#14100a',12+PX,24,72,42);
  var LP=[[48+PX,32],[30+PX,44],[48+PX,44],[66+PX,44],[48+PX,58]];
  R('#2a2f30',24+PX,32,48,1);R('#2a2f30',24+PX,44,48,1);R('#2a2f30',24+PX,58,48,1);
  LP.forEach(function(p,k){
    var aberta=!s[k];R('#0c0e0d',p[0]-3,p[1]-3,7,7);R(aberta?'#f0d078':'#3a1a14',p[0]-2,p[1]-2,5,5);
    if(aberta){g.globalAlpha=.25;R('#e8c060',p[0]-6,p[1]-6,13,13);g.globalAlpha=1}
  });
  // válvulas
  VX.forEach(function(x,vi){
    R('#0c0e0d',x-8,58,16,16);R('#2a2f30',x-7,59,14,14);R(VCOR[vi],x-5,61,10,10);R('#14110e',x-3,63,6,6);
    var an=(t*0+vi)*0+(d.vr&&d.vr[vi]||0)*1.2;R('#9aa2a2',x-4+Math.round(Math.cos(an)*3),66+Math.round(Math.sin(an)*3)-1,2,2);R('#9aa2a2',x-1,64,2,5);R('#9aa2a2',x-4,65,8,2);
  });
  baus(324,82,!!(d.c4&&d.c4['4t']));baus(324,178,!!(d.c4&&d.c4['4d']));
  H.grade(0,166,true);H.grade(W4.W-22,166,false);
  aguas(lista4(),x0,x1,y0,y1);
  H.vig();
}
window.SUBDRAW.esg4=drawEsg4;
function gira(vi){
  var d=D();if(dlg||P.dead)return;
  if(!d.vr)d.vr=[0,0,0,0,0];d.vr[vi]++;
  var s=s4();VAL[vi].forEach(function(k){s[k]=s[k]?0:1});sol4();
  say('A roda range. Em algum lugar, a água sobe ou desce.',2.5);
  if(!d.vis4){d.vis4=1;lembrar('esg6','Esgoto','Na sala das válvulas há cinco rodas, e no fundo da sala um painel com cinco lâmpadas (as comportas). Ninguém escreveu qual roda mexe em quê. Só o corredor do meio leva à saída; os de cima e de baixo têm baús.')}
}
OBS.esg4=[
  {x:20,y:166,my:-14,r:16,f:function(){if(dlg||P.dead)return;go('esg3',W3.W-30,166)}},
  {x:W4.W-24,y:166,my:-14,r:16,f:function(){if(dlg||P.dead)return;talk([['Você','Um túnel largo continua depois da grade. Empurro, e ela cede.']],function(){go('esg5',26,Y0+3*CS+12)})}},
  {x:324,y:86,my:-8,r:14,f:function(){abreBau('4t')}},
  {x:324,y:182,my:-8,r:14,f:function(){abreBau('4d')}}
].concat(VX.map(function(x,vi){return {x:x,y:80,my:-12,r:14,f:function(){gira(vi)}}}));
// ---------- passo ----------
var upJ=update;
update=function(dt){
  var r=upJ.apply(this,arguments);
  try{
    if(sc!==prev){
      if(sc==='esg3'){sol3();spawn3()}
      if(sc==='esg4'){sol4()}
      prev=sc;
    }
    if(sc==='esg3'&&combateVivos('esg3')<(D().j3?D().j3.filter(function(k){return !k}).length:3)){sol3();spawn3()} // recarregou o save dentro da sala: os jacarés voltam
    if(!(dlg||cut.on||bagOpen||mg.on||P.dead||ui)){
      if(sc==='esg3')queima(lista3());
      else if(sc==='esg4')queima(lista4());
    }
  }catch(e){window.__esgErro2=e}
  return r;
};
window.ESG.K={piso:piso,baus:baus,aguas:aguas,queima:queima,abreBau:abreBau,bolso:bolso,rectC:rectC,CS:CS,Y0:Y0,msgJ:msgJ};
window.ESG.S3={W3:W3,A3:A3,G3:G3,JAC:JAC,spawn:spawn3};window.ESG.S4={W4:W4,A4:A4,G4:G4,VAL:VAL,gira:gira,s4:s4};
})();
