// ================= SUBSOLO DA TORRE ÔNIX (primeira dungeon do centro) =================
// Sem inimigos. Puzzles com solução lógica, pistas espalhadas, uma lente que revela o que estava escondido.
// Salas: sub0 Átrio do elevador, sub1 Câmara dos Relógios (hub), sub2 Arquivo, sub3 Câmara dos Espelhos, sub4 Sala do Olho.
// Cadeia: relógios (9:00) -> Arquivo -> balança (2+9 = 4+7) -> chave de ônix -> Espelhos -> feixe de luz -> lente -> portão dos anéis -> Olho.
(function(){
'use strict';
var CY='#7fe0c0',CYD='#2f7a68',INK='#02060a';
// ---------- sorteio por jogo: relógios, pesos da balança, layout dos espelhos e guardiões dos anéis (salvos em NT.dun.rnd) ----------
var VARS=[{"src":2,"tgt":4,"mir":[[3,2],[3,5],[7,5],[7,0],[11,0],[11,4]],"pil":[[5,3],[9,2],[1,4],[9,4],[5,1],[0,0],[12,5],[1,0]],"ini":["/","\\","\\","/","/","/"],"certo":["\\","\\","/","/","\\","\\"]},{"src":3,"tgt":0,"mir":[[3,3],[3,5],[8,5],[8,2],[10,2],[10,0]],"pil":[[4,4],[11,5],[9,1],[8,1],[3,2],[2,1],[9,3],[6,3]],"ini":["/","\\","\\","/","/","\\"],"certo":["\\","\\","/","/","/","/"]},{"src":1,"tgt":5,"mir":[[3,1],[3,3],[7,3],[7,0],[11,0],[11,5]],"pil":[[9,3],[12,2],[7,4],[10,3],[0,5],[5,5],[5,1],[6,5]],"ini":["/","\\","/","\\","/","/"],"certo":["\\","\\","/","/","\\","\\"]},{"src":0,"tgt":2,"mir":[[4,0],[4,2],[6,2],[6,4],[9,4],[9,2]],"pil":[[5,0],[1,3],[8,2],[3,4],[7,5],[5,1],[4,3],[0,2]],"ini":["\\","\\","/","/","/","\\"],"certo":["\\","\\","\\","\\","/","/"]},{"src":0,"tgt":4,"mir":[[6,0],[6,3],[9,3],[9,0],[11,0],[11,4]],"pil":[[8,5],[8,0],[6,5],[8,2],[12,0],[10,2],[7,2],[7,5]],"ini":["/","\\","/","\\","/","/"],"certo":["\\","\\","/","/","\\","\\"]},{"src":5,"tgt":2,"mir":[[3,5],[3,2],[5,2],[5,5],[8,5],[8,2]],"pil":[[12,3],[0,3],[9,5],[4,5],[9,1],[2,3],[9,3],[7,2]],"ini":["\\","\\","\\","/","/","/"],"certo":["/","/","\\","\\","/","/"]},{"src":2,"tgt":1,"mir":[[5,2],[5,0],[7,0],[7,4],[10,4],[10,1]],"pil":[[5,3],[8,3],[4,0],[12,0],[2,5],[3,3],[0,0],[4,1]],"ini":["/","\\","\\","/","\\","\\"],"certo":["/","/","\\","\\","/","/"]},{"src":4,"tgt":0,"mir":[[2,4],[2,1],[5,1],[5,3],[7,3],[7,0]],"pil":[[3,4],[12,5],[8,3],[3,5],[11,3],[4,3],[10,1],[10,3]],"ini":["\\","\\","/","\\","/","\\"],"certo":["/","/","\\","\\","/","/"]},{"src":2,"tgt":1,"mir":[[2,2],[2,5],[5,5],[5,3],[9,3],[9,1]],"pil":[[7,2],[1,0],[8,4],[6,2],[4,0],[0,0],[12,4],[12,5]],"ini":["\\","/","/","/","\\","\\"],"certo":["\\","\\","/","/","/","/"]},{"src":3,"tgt":4,"mir":[[2,3],[2,5],[4,5],[4,2],[10,2],[10,4]],"pil":[[9,0],[9,3],[11,2],[7,0],[11,1],[2,1],[8,4],[2,0]],"ini":["/","\\","\\","/","\\","/"],"certo":["\\","\\","/","/","\\","\\"]},{"src":0,"tgt":5,"mir":[[3,0],[3,5],[5,5],[5,3],[7,3],[7,5]],"pil":[[11,1],[12,0],[6,2],[5,1],[1,1],[7,2],[1,2],[10,0]],"ini":["/","/","/","\\","/","\\"],"certo":["\\","\\","/","/","\\","\\"]},{"src":4,"tgt":0,"mir":[[3,4],[3,1],[5,1],[5,4],[9,4],[9,0]],"pil":[[7,1],[1,0],[11,5],[5,5],[6,3],[5,0],[7,5],[2,3]],"ini":["\\","\\","/","\\","/","/"],"certo":["/","/","\\","\\","/","/"]},{"src":4,"tgt":0,"mir":[[3,4],[3,0],[5,0],[5,3],[7,3],[7,0]],"pil":[[1,0],[4,2],[4,4],[2,5],[9,5],[10,1],[11,4],[6,5]],"ini":["\\","\\","\\","/","\\","\\"],"certo":["/","/","\\","\\","/","/"]},{"src":3,"tgt":0,"mir":[[3,3],[3,0],[5,0],[5,4],[10,4],[10,0]],"pil":[[0,5],[5,5],[7,2],[4,5],[2,0],[6,5],[1,1],[8,3]],"ini":["\\","/","/","/","/","\\"],"certo":["/","/","\\","\\","/","/"]},{"src":3,"tgt":3,"mir":[[3,3],[3,0],[6,0],[6,3],[7,3],[7,0],[8,0],[8,3],[2,5],[7,5]],"pil":[[11,1],[5,3],[0,4],[9,4],[1,0],[2,2],[4,4],[0,5],[9,2],[1,4],[10,1],[10,2],[12,2]],"ini":["\\","\\","/","/","\\","/","\\","/","/","/"],"certo":["/","/","\\","\\","/","/","\\","\\","\\","\\"]},{"src":2,"tgt":0,"mir":[[1,2],[1,0],[2,0],[2,2],[6,2],[6,1],[9,1],[9,0],[1,4],[10,3]],"pil":[[8,3],[10,2],[10,4],[3,5],[6,4],[3,3],[4,4],[9,5],[12,2],[2,4],[2,5],[6,3],[4,3]],"ini":["/","\\","/","/","\\","\\","\\","\\","\\","\\"],"certo":["/","/","\\","\\","/","/","/","/","\\","\\"]},{"src":0,"tgt":0,"mir":[[3,0],[3,3],[4,3],[4,0],[7,0],[7,4],[8,4],[8,0],[6,5],[5,4]],"pil":[[2,3],[5,5],[12,1],[5,1],[6,2],[4,4],[9,1],[9,2],[1,5],[10,1],[2,5],[1,4],[6,1]],"ini":["/","/","\\","\\","/","/","\\","\\","\\","/"],"certo":["\\","\\","/","/","\\","\\","/","/","\\","\\"]},{"src":2,"tgt":5,"mir":[[3,2],[3,1],[5,1],[5,2],[7,2],[7,4],[4,4],[4,5],[9,4],[2,1]],"pil":[[0,1],[8,0],[12,2],[9,1],[9,3],[10,1],[6,1],[11,4],[12,1],[0,4],[9,0],[10,3],[2,5]],"ini":["\\","\\","/","/","/","\\","\\","/","/","/"],"certo":["/","/","\\","\\","\\","/","/","\\","\\","\\"]},{"src":4,"tgt":4,"mir":[[1,4],[1,0],[2,0],[2,4],[4,4],[4,0],[7,0],[7,4],[7,5],[5,1]],"pil":[[10,3],[5,2],[10,0],[11,1],[3,5],[8,2],[10,5],[4,5],[8,1],[3,2],[10,2],[5,5],[12,5]],"ini":["\\","\\","/","/","\\","/","/","/","/","/"],"certo":["/","/","\\","\\","/","/","\\","\\","\\","\\"]},{"src":0,"tgt":1,"mir":[[2,0],[2,3],[3,3],[3,0],[5,0],[5,3],[9,3],[9,1],[9,5],[6,0]],"pil":[[4,1],[7,2],[6,5],[8,2],[12,3],[0,4],[8,5],[7,0],[7,5],[11,2],[11,0],[5,4],[6,2]],"ini":["/","/","/","\\","/","/","/","\\","/","\\"],"certo":["\\","\\","/","/","\\","\\","/","/","\\","\\"]},{"src":4,"tgt":1,"mir":[[1,4],[1,0],[4,0],[4,1],[3,1],[3,4],[5,4],[5,1],[9,5],[4,5]],"pil":[[10,3],[6,4],[11,0],[11,4],[6,5],[4,3],[0,2],[12,4],[7,3],[9,4],[5,0],[11,5],[10,0]],"ini":["\\","\\","\\","/","\\","/","\\","\\","/","/"],"certo":["/","/","\\","/","/","\\","/","/","\\","\\"]},{"src":0,"tgt":1,"mir":[[3,0],[3,3],[4,3],[4,4],[8,4],[8,2],[6,2],[6,1],[6,5],[4,1]],"pil":[[11,3],[2,3],[12,0],[9,0],[10,4],[12,4],[5,5],[0,4],[6,0],[9,4],[2,4],[12,5],[8,0]],"ini":["/","/","/","/","\\","/","/","/","\\","/"],"certo":["\\","\\","\\","\\","/","\\","\\","/","\\","\\"]},{"src":0,"tgt":4,"mir":[[3,0],[3,3],[4,3],[4,0],[5,0],[5,3],[8,3],[8,4],[8,0],[11,3]],"pil":[[4,5],[3,5],[0,5],[0,4],[6,4],[12,1],[10,1],[9,0],[6,0],[4,4],[12,0],[11,5],[10,0]],"ini":["/","/","\\","\\","/","/","/","\\","\\","/"],"certo":["\\","\\","/","/","\\","\\","\\","\\","\\","\\"]},{"src":5,"tgt":2,"mir":[[3,5],[3,1],[7,1],[7,4],[4,4],[4,5],[8,5],[8,2],[10,4],[4,3]],"pil":[[6,2],[1,2],[9,5],[10,5],[5,2],[2,3],[8,1],[11,3],[12,4],[12,5],[12,3],[11,1],[0,4]],"ini":["\\","\\","/","/","\\","/","\\","/","/","/"],"certo":["/","/","\\","/","/","\\","/","/","\\","\\"]},{"src":2,"tgt":4,"mir":[[4,2],[4,3],[3,3],[3,4],[6,4],[6,3],[9,3],[9,4],[8,0],[4,5]],"pil":[[2,1],[6,1],[7,1],[2,3],[10,1],[0,1],[8,2],[12,1],[11,0],[5,0],[0,4],[12,0],[12,3]],"ini":["/","\\","\\","/","\\","\\","/","/","/","/"],"certo":["\\","/","/","\\","/","/","\\","\\","\\","\\"]},{"src":4,"tgt":4,"mir":[[2,4],[2,1],[4,1],[4,0],[8,0],[8,3],[4,3],[4,4],[5,5],[9,2]],"pil":[[7,2],[9,1],[1,5],[11,3],[11,5],[12,5],[9,5],[1,2],[0,1],[0,0],[12,0],[0,5],[6,1]],"ini":["\\","\\","/","\\","/","\\","\\","/","\\","\\"],"certo":["/","/","/","/","\\","/","/","\\","\\","\\"]}];
var VARS_VELHAS=14; // as 14 primeiras são as antigas (fáceis): só saves que já estavam com elas as mantêm; jogos novos sorteiam entre as novas, mais difíceis
var GLIFOS=['Olho','Relógio','Ampulheta','Boca','Mão','Lua','Chave','Porta'];
var ENIGMA=['o que vê','o que mede o tempo andando','o que mede o tempo escorrendo','o que fala','o que segura','o que ilumina a noite','o que abre o que está trancado','o que se atravessa']; // um enigma por desenho
var RND_APL=null;
function solsPesos(a){ // duas ampulhetas de cada prato com soma igual, a mais pesada de fora (e mais uma de fora)
  var r=[],rest=a.slice(0,5);
  for(var o=0;o<5;o++){var q=rest.filter(function(_,i){return i!==o});
    [[0,1,2,3],[0,2,1,3],[0,3,1,2]].forEach(function(p){if(q[p[0]]+q[p[1]]===q[p[2]]+q[p[3]])r.push([[q[p[0]],q[p[1]]],[q[p[2]],q[p[3]]]])})}
  return r;
}
function gerPesos(){
  for(var t=0;t<3000;t++){
    var a=[];while(a.length<6){var x=2+Math.floor(Math.random()*17);if(a.indexOf(x)<0)a.push(x)}
    a.sort(function(x,y){return x-y});
    if(a[5]-a[4]>=2&&solsPesos(a).length===1)return a;
  }
  return [2,3,4,7,9,15];
}
function rndNovo(){
  var step=1+Math.floor(Math.random()*4),dir=Math.random()<.5?1:-1,st=Math.floor(Math.random()*12),rel=[];
  for(var i=0;i<5;i++)rel.push((((st+dir*step*i)%12)+12)%12+1);
  var an=[];while(an.length<3){var g=Math.floor(Math.random()*8);if(an.indexOf(g)<0)an.push(g)}
  return {rel:rel,pas:step*dir,pesos:gerPesos(),v:VARS_VELHAS+Math.floor(Math.random()*(VARS.length-VARS_VELHAS)),anel:an};
}
function rndLegado(){return {rel:[1,3,5,7,9],pas:2,pesos:[2,3,4,7,9,15],v:0,anel:[0,1,2],leg:1}} // saves que já estavam dentro da dungeon antes do sorteio
function D(){
  if(!NT.dun)NT.dun={v:{}};if(!NT.dun.v)NT.dun.v={};
  var d=NT.dun;
  if(!d.rnd)d.rnd=d.v.chegou?rndLegado():rndNovo();
  if(d.rnd.leg){ // save antigo: o que ainda não foi resolvido ganha valores sorteados (o que já foi resolvido não muda)
    var nv=rndNovo();delete d.rnd.leg;
    if(!d.relogio){d.rnd.rel=nv.rel;d.rnd.pas=nv.pas}
    if(!d.chave)d.rnd.pesos=nv.pesos;
    if(!d.chave)d.rnd.v=nv.v;
    if(!d.lente)d.rnd.anel=nv.anel;
  }
  if(d.pago===1){d.pago=2;money+=9900;say('Acerto: a Torre pagou R$ 100 de verdade pela noite perdida (antes tinha contado só R$ 1).',7)} // o pagamento antigo somava centavos
  if(RND_APL!==d.rnd)aplicaRnd(d.rnd);
  return d;
}
function hh2(h){return (h<10?'0':'')+h+':00'}
function aplicaRnd(r){
  RND_APL=r;
  RELOGIOS=r.rel.map(function(h){return [h,0]});
  PESOS=r.pesos.slice();
  var v=VARS[r.v]||VARS[0];
  ESP.src=v.src;ESP.tgt=v.tgt;ESP.mir=v.mir;ESP.pil=v.pil;ESP.ini=v.ini;ESP.certo=v.certo;
  if(SC.sub3)SC.sub3.sol=espSol();
  if(OBS.sub3){OBS.sub3.length=0;obsSub3().forEach(function(o){OBS.sub3.push(o)})}
}
var apagaT=0,sussT=26,revT=0,hist=[],trancaT=0;
function apaga(s){apagaT=Math.max(apagaT,s)}

// ---------- cenas ----------
var BASE={w:240,x0:10,x1:230,y0:56,y1:156};
function cena(sol){var o={w:240,x0:10,x1:230,y0:56,y1:156,sol:sol};return o}
// grade do puzzle dos espelhos (16px por célula, origem em 16,60)
var GR={x:16,y:60,cs:16,cols:13,rows:6};
var ESP={src:2,tgt:4,mir:[[3,2],[3,5],[7,5],[7,0],[11,0],[11,4]],pil:[[5,3],[9,2],[1,4],[9,4],[5,1],[0,0],[12,5],[1,0]],ini:['/','\\','\\','/','/','/'],certo:['\\','\\','/','/','\\','\\']};
function espSol(){
  var s=[];
  ESP.mir.forEach(function(m){s.push([GR.x+m[0]*GR.cs+1,GR.y+m[1]*GR.cs+1,14,14])});
  ESP.pil.forEach(function(m){s.push([GR.x+m[0]*GR.cs+1,GR.y+m[1]*GR.cs+2,14,13])});
  return s;
}
SC.sub0=cena([[150,68,26,14],[196,118,24,20]]);
SC.sub1=cena([[34,88,14,16],[192,88,14,16]]);
SC.sub2=cena([[84,86,72,26],[10,96,16,48]]);
SC.sub3=cena(espSol());
SC.sub4=cena([[108,58,24,12]]);

// ---------- peças de desenho ----------
function bloco(x,y,w,h,sd){
  var v=mod(sd*7+x*3+y*5,6);
  R(v<2?'#232932':v<4?'#1e232b':'#282f39',x,y,w,h);R('#0d0f13',x,y+h-1,w,1);R('#0d0f13',x+w-1,y,1,h);R('#303845',x,y,w,1);
  if(v===3)R('#14171c',x+3,y+2,5,1);
}
function parede(h){
  R('#0d0f13',0,0,240,176);
  for(var y=0;y<h;y+=8){var off=((y/8)%2)?8:0;for(var x=-off;x<240;x+=16)bloco(x,y,16,8,(y/8)+x)}
  R('#090a0d',0,h,240,3);R('#2a303a',0,h+3,240,1);
}
function piso(y0){
  for(var y=y0;y<176;y+=16)for(var x=0;x<240;x+=16){
    var v=mod(x*5+y*11,7);
    R(v<3?'#1d222a':v<6?'#222831':'#282e38',x,y,16,16);R('#10131a',x,y+15,16,1);R('#10131a',x+15,y,1,16);R('#2c333e',x,y,16,1);
    if(v===1){R('#2e3541',x+3,y+4,6,1);R('#2e3541',x+8,y+5,3,1)}
    if(v===5){R('#0e1015',x+9,y+7,1,5);R('#0e1015',x+10,y+11,3,1)}
  }
}
function lados(){R('#08090c',0,0,9,176);R('#08090c',231,0,9,176);R('#1a1e25',8,0,1,176);R('#1a1e25',231,0,1,176)}
function portaLado(x,y,lado,cor){ // abertura escura numa parede lateral (lado -1 esquerda, 1 direita)
  var bx=lado<0?0:226;
  R('#06070a',bx,y,14,44);R('#0e1014',bx+(lado<0?0:3),y,11,44);
  R('#3a2f1c',lado<0?10:bx,y-2,4,48);R(cor||'#8a6a2a',lado<0?10:bx,y-2,4,2);
  g.globalAlpha=.25;R(cor||CY,bx,y+8,14,28);g.globalAlpha=1;
}
function portaBaixo(x,cor){R('#06070a',x-14,150,28,26);R('#0e1014',x-12,152,24,24);R('#3a2f1c',x-15,148,3,28);R('#3a2f1c',x+12,148,3,28);R('#3a2f1c',x-15,148,30,3);g.globalAlpha=.22;R(cor||CY,x-12,152,24,24);g.globalAlpha=1}
function brilho(x,y,r,a){luzJ(x,y,r,a,1,'127,224,192')}
function escuro(base){
  var d=D(),px=P.x,py=P.y-8,r=d.lente?104:84,fl=1+.05*Math.sin(t*9)*Math.sin(t*3.3);
  var b=apagaT>0?1:Math.min(.96,base*fl);
  var gr=g.createRadialGradient(px,py,10,px,py,r);
  gr.addColorStop(0,'rgba(2,4,10,0)');gr.addColorStop(.6,'rgba(2,4,10,'+(b*.55).toFixed(3)+')');gr.addColorStop(1,'rgba(2,4,10,'+b.toFixed(3)+')');
  g.fillStyle=gr;g.fillRect(-4,-4,VW+10,VH+14);
}
function olho(x,y,k){ // um olho de parede, só visível com a lente; a pupila acompanha o jogador
  var dx=Math.max(-2,Math.min(2,Math.round((P.x-x)/38))),dy=Math.max(-1,Math.min(1,Math.round((P.y-y)/50)));
  var pis=(Math.floor(t*.7+x)%9)===0;
  R('#031014',x-3,y-4,7,1);R('#031014',x-5,y-3,11,1);R('#031014',x-5,y+2,11,1);R('#031014',x-3,y+3,7,1);
  if(pis){R(CYD,x-4,y-1,9,2);R('#031014',x-4,y-2,9,1)}
  else{R(CYD,x-2,y-3,5,1);R(CY,x-4,y-2,9,5);R(CYD,x-2,y+3,5,1);R('#d8fff2',x-3,y-2,6,1);R(INK,x-1+dx,y-1+dy,3,3);R('#d8fff2',x+dx,y-1+dy,1,1)}
  if(k)brilho(x,y,10,.12);
}
var OLHOS={
  sub0:[[18,20],[96,12],[110,34],[190,18],[208,40],[134,10]],
  sub1:[[8+12,12],[56,38],[84,40],[156,40],[184,38],[226,14],[100,8]],
  sub2:[[30,20],[84,8],[150,10],[196,28],[226,12],[60,36]],
  sub3:[[20,14],[60,6],[168,6],[204,16],[26,40],[220,40]],
  sub4:[[20,26],[58,12],[180,12],[222,28],[40,44],[200,44]]
};
function olhosLente(){
  if(!D().lente)return;
  var l=OLHOS[sc]||[];
  for(var i=0;i<l.length;i++)olho(l[i][0],l[i][1],i%2);
}
function texto(s,x,y,cor,al){g.font='7px Pixelify Sans,monospace';g.fillStyle=cor;g.textAlign=al||'left';g.fillText(s,x,y);g.textAlign='left'}
function ang(h,m){return {h:((h%12)+m/60)/12*Math.PI*2-Math.PI/2,m:m/60*Math.PI*2-Math.PI/2}}
function relogio(cx,cy,h,m,viva,estado){
  // estado: 0 normal, 1 sem ponteiros (o buraco), 2 resolvido/ao vivo
  R('#0a0b0e',cx-10,cy-10,20,20);R('#3a2f1c',cx-9,cy-9,18,18);pkDisc('#14171c',cx,cy,8,8);pkDisc('#cfc7b2',cx,cy,7,7);pkDisc('#e6dfcc',cx,cy,6,6);
  for(var i=0;i<12;i++){var a=i/12*Math.PI*2;R('#2a2418',Math.round(cx+Math.cos(a)*5.4),Math.round(cy+Math.sin(a)*5.4),1,1)}
  if(estado===1){texto('?',cx,cy+3,'#7a2a2a','center');return}
  var a=ang(h,m);
  pkLine('#14110a',cx,cy,Math.round(cx+Math.cos(a.h)*3.4),Math.round(cy+Math.sin(a.h)*3.4));
  pkLine('#a8323e',cx,cy,Math.round(cx+Math.cos(a.m)*5),Math.round(cy+Math.sin(a.m)*5));
  R('#14110a',cx,cy,1,1);
}
function relogioQuebrado(cx,cy){ // enfeite: sem ponteiros, vidro rachado e ferrugem (não faz parte do puzzle; o "?" é o quinto)
  R('#0a0b0e',cx-10,cy-10,20,20);R('#2e2618',cx-9,cy-9,18,18);pkDisc('#14171c',cx,cy,8,8);pkDisc('#6e6a5e',cx,cy,7,7);pkDisc('#827d6c',cx,cy,6,6);
  R('#14110a',cx-3,cy-5,1,3);R('#14110a',cx-2,cy-3,2,1);R('#14110a',cx,cy-2,1,3);R('#14110a',cx+1,cy+1,2,1);R('#14110a',cx+3,cy+2,1,3);R('#14110a',cx-1,cy+1,1,4);
  R('#3a2a18',cx-6,cy+2,3,2);R('#3a2a18',cx+3,cy-5,2,2);R('#14171c',cx+3,cy-2,3,3);
  R('#14110a',cx-1,cy-1,2,2);
}
function ampulheta(x,y,areia,c){
  R('#5a4a2a',x-3,y-6,7,1);R('#5a4a2a',x-3,y+5,7,1);
  R('#cfe4ee',x-2,y-5,5,2);R('#cfe4ee',x-1,y-3,3,2);R('#cfe4ee',x,y-1,1,2);R('#cfe4ee',x-1,y+1,3,2);R('#cfe4ee',x-2,y+3,5,2);
  R(c||'#e8c860',x-1,y+(areia>0?2:-4),3,areia>0?2:1);R(c||'#e8c860',x,y-2,1,3);
}
function tecla(){}

// ---------- A. Átrio (chegada do elevador) ----------
function drawSub0(){
  parede(50);piso(50);lados();
  // elevador de aço escovado (porta fechada), placa e seta apagada
  R('#0a0b0e',24,12,46,42);R('#8a6a2a',26,14,42,40);R('#101216',28,16,38,38);
  R('#6a6e78',30,18,17,36);R('#6a6e78',49,18,17,36);R('#8a8e98',30,18,17,1);R('#8a8e98',49,18,17,1);R('#3a3e48',47,18,2,36);
  for(var y=22;y<52;y+=6){R('#565a64',31,y,15,1);R('#565a64',50,y,15,1)}
  R('#1a1c22',70,28,5,10);R(D().relogio?CY:'#5a2a2a',72,31,1,4);R(D().relogio?CY:'#5a2a2a',71,32,3,1);
  // reflexo estranho nas portas (um instante a cada tanto)
  if(mod(t*.11,1)<.035){R(INK,36,30,8,16);R(CY,38,34,1,2);R(CY,41,34,1,2);}
  // riscos de giz na parede: contagem de dias que nunca passa de zero
  for(var gI=0;gI<5;gI++)for(var k=0;k<4;k++)R('#b9b2a2',92+gI*9+k*2,14,1,8);
  for(var gJ=0;gJ<5;gJ++)pkLine('#b9b2a2',92+gJ*9-1,22,92+gJ*9+8,14);
  texto('DIA 0',96,34,'#a8323e');texto('DIA 0',96,41,'#a8323e');R('#8a2a2a',96,43,26,1);
  // caixotes e uma banqueta
  R('#1a1209',150,66,28,16);R('#3a2a16',151,67,26,14);R('#4a361c',151,67,26,2);R('#14100a',163,67,1,14);R('#14100a',151,74,26,1);
  R('#2a1e0e',196,116,24,22);R('#3a2a16',197,117,22,20);R('#4a361c',197,117,22,2);R('#14100a',197,127,22,1);
  // uma lâmpada fraca no teto, que balança
  var sw=Math.round(Math.sin(t*1.3)*2);R('#14171c',118+sw,0,1,18);R('#5a5648',116+sw,18,5,3);R('#e8dfb8',117+sw,20,3,2);
  escuro(.8);
  g.globalAlpha=.9;luzJ(118+sw,24,70,.3,.8,'255,226,150');g.globalAlpha=1;
  portaLado(0,84,1,'#8a6a2a');
  if(D().lente){texto('SE ESTÁ LENDO, JÁ FOI VISTO.',102,52,CY);texto('DESÇA.',134,59,CY)}
  olhosLente();
}
OBS.sub0=[
  {x:48,y:62,my:-30,r:26,f:function(){
    if(!D().relogio){return talk([['Você','Aperto o botão. Nada acende.'],['Você','O elevador desceu e fechou atrás de mim. Não sobe por vontade minha.'],['Você','Parece que aqui embaixo a gente só sai depois de pagar alguma coisa.']])}
    talk([['Você','O botão acendeu de novo. Posso subir, se quiser.'],['Você','...Mas já vim até aqui.']],function(){
      D().subiu=1;subFade(function(){go('luxo',120,80)},'O elevador sobe devagar, mais do que devia.');
    })}},
  {x:112,y:58,my:-28,r:24,f:function(){
    lembrar('sub_giz','Subsolo','Na parede do átrio, riscos de giz contam dias. Todos dizem "DIA 0". Alguém contou o mesmo dia muitas vezes.');
    talk([['Você','Riscos de giz em grupos de cinco. E embaixo, em vermelho: "DIA 0". "DIA 0".'],['Você','Quem escreveu isso não parava de contar. Ou não conseguia passar do primeiro.']])}},
  {x:136,y:62,my:-26,r:24,hide:function(){return !D().lente},f:function(){
    lembrar('sub_lente0','Subsolo','Pela lente, na parede do átrio: "Se está lendo isto, já foi visto. Desça." E a parede inteira está cheia de olhos.');
    talk([['Você','Pela lente, o muro fala: "SE ESTÁ LENDO, JÁ FOI VISTO. DESÇA."'],['Você','E o muro está cheio de olhos. Todos me olham. Todos piscam em tempos diferentes.']])}},
  {x:164,y:90,my:-22,r:18,f:function(){talk([['Você','Caixotes lacrados com "ÔNIX" a ferro quente. Dentro, areia fina e escura, que escorre pelas frestas mesmo sem inclinar.']])}},
  {x:226,y:106,my:-26,r:18,f:function(){
    var d=D();
    if(!d.v.hubIni){d.v.hubIni=1}
    go('sub1',120,146)}}
];

// ---------- B. Câmara dos Relógios (hub) ----------
var RELOGIOS=[[1,0],[3,0],[5,0],[7,0],[9,0]];
var CXREL=[26,56,86,154,184],CXQUEBR=214; // fora da faixa de cima da tela (onde ficam as barras); o portão ocupa o meio
function drawSub1(){
  var d=D();
  parede(52);piso(52);lados();
  // faixa dos cinco relógios e o portão do Olho embaixo do relógio do meio
  R('#0a0b0e',6,26,228,24);R('#14171c',8,28,224,20);
  for(var i=0;i<5;i++){
    var cx=CXREL[i],hh=RELOGIOS[i][0],mm=RELOGIOS[i][1];
    if(revT>0){var f=-(3-revT)*2.4;hh=((hh+f)%12+12)%12;mm=((mm+f*12)%60+60)%60}
    if(i===4){if(d.relogio)relogio(cx,38,RELOGIOS[4][0],0,true,2);else relogio(cx,38,0,0,false,1)}
    else{var viva=d.relogio?(t*.5):0;relogio(cx,38,hh+viva*.08,mm+viva,true,0)}
  }
  relogioQuebrado(CXQUEBR,38);
  // portão do Olho: ônix, três anéis
  R('#06070a',104,28,32,26);R('#3a2f1c',103,27,34,2);R('#101218',106,30,28,24);
  for(var rI=3;rI>=1;rI--){pkDisc(d.olho?CY:'#242a34',120,42,rI*4,rI*4);pkDisc('#101218',120,42,rI*4-1,rI*4-1)}
  pkDisc(d.olho?CY:'#3a424e',120,42,2,2);
  if(d.olho){R('#02060a',100,30,40,24);brilho(120,42,40,.4)}
  // porta oeste (selada por pedra até acertar o relógio) e porta leste (fechadura de ônix)
  portaLado(0,88,-1,d.relogio?'#8a6a2a':'#5a2a2a');
  if(!d.relogio){R('#2a2f39',0,88,14,44);R('#3a424e',1,90,12,40);R('#14171c',6,98,2,24);for(var k=0;k<3;k++)R('#a8323e',3,104+k*6,8,1)}
  portaLado(0,88,1,d.chave&&d.leste?'#8a6a2a':'#3a424e');
  if(!d.leste){R('#2a2f39',226,88,14,44);R('#3a424e',227,90,12,40);R('#c9a24a',231,106,4,5);R(INK,232,108,2,3)}
  // pilares e o olho no chão
  R('#14171c',34,86,14,18);R('#2a303a',35,87,12,16);R('#0d0f13',34,104,14,2);
  R('#14171c',192,86,14,18);R('#2a303a',193,87,12,16);R('#0d0f13',192,104,14,2);
  for(var q=6;q>=1;q--){pkDisc(q%2?'#10161c':'#1b2630',120,116,q*8,Math.round(q*4));}
  pkDisc(d.olho||d.relogio?CY:CYD,120,116,6,3);pkDisc(INK,120,116,3,2);
  // porta de baixo (volta ao átrio)
  portaBaixo(120,'#8a6a2a');
  escuro(.7);
  if(d.relogio){g.globalAlpha=.6;brilho(120,116,50,.18);g.globalAlpha=1}
  brilho(120,42,26,d.olho?.4:.08);
  olhosLente();
}
function lerRelogio(i){
  var h=RELOGIOS[i][0];
  if(i===4){
    if(D().relogio)return talk([['Você','O último relógio marca '+hh2(h)+'. Todos andam agora, sem ruído.']]);
    return painelRel();
  }
  talk([['Você','Parado em '+hh2(h)+'. O vidro está frio e o ponteiro não treme.']]);
}
OBS.sub1=[
  {x:26,y:56,my:-30,r:18,f:function(){lerRelogio(0)}},
  {x:56,y:56,my:-30,r:18,f:function(){lerRelogio(1)}},
  {x:154,y:56,my:-30,r:18,f:function(){lerRelogio(3)}},
  {x:184,y:56,my:-30,r:18,f:function(){lerRelogio(4)}},
  {x:214,y:56,my:-30,r:18,f:function(){talk([['Você','Vidro rachado, ferrugem e nenhum ponteiro. Este nem tenta marcar a hora.']])}},
  {x:120,y:56,my:-28,r:20,f:function(){
    var d=D();
    if(d.olho)return go('sub4',120,148);
    if(!d.lente&&!d.v.portaVi){d.v.portaVi=1;lembrar('sub_portao','Subsolo','Na Câmara dos Relógios há um portão de ônix com três anéis giratórios. Cada anel tem oito desenhos.')}
    painelAneis()}},
  {x:86,y:56,my:-30,r:18,f:function(){lerRelogio(2)}},
  {x:14,y:112,my:-26,r:20,f:function(){
    var d=D();
    if(!d.relogio)return talk([['Você','Uma laje de pedra sela a porta. Em cima, uma faixa de cinco relógios: quatro parados, o quinto sem ponteiros.'],['Você','Se esses relógios têm a ver com a laje... falta o último.']]);
    go('sub2',216,110)}},
  {x:226,y:112,my:-26,r:20,f:function(){
    var d=D();
    if(!d.chave)return talk([['Você','A porta tem uma fechadura de ônix em forma de ampulheta. Falta a chave.']]);
    if(!d.leste){d.leste=1;lembrar('sub_leste','Subsolo','A chave de ônix abriu a porta leste: a Câmara dos Espelhos.');return talk([['Você','A chave de ônix gira sozinha. A laje desce para dentro do chão.']],function(){go('sub3',24,110)})}
    go('sub3',24,110)}},
  {x:120,y:160,my:-20,r:18,f:function(){go('sub0',216,106)}}
];

// ---------- C. Arquivo (balança das ampulhetas) ----------
var PESOS=[2,3,4,7,9,15];
function balEsq(){var s=0;(D().bal||[]).forEach(function(v,i){if(v===0)s+=PESOS[i]});return s}
function balDir(){var s=0;(D().bal||[]).forEach(function(v,i){if(v===1)s+=PESOS[i]});return s}
function drawSub2(){
  var d=D(),b=d.bal||[2,2,2,2,2,2];
  parede(52);piso(52);lados();
  // estantes com livros-razão ao fundo
  for(var s=0;s<3;s++){var sx=12+s*58;
    R('#0d0f13',sx,8,52,38);R('#2a1f12',sx+1,9,50,36);R('#3a2a16',sx+1,9,50,2);
    for(var p=0;p<3;p++){R('#4a361c',sx+1,18+p*12,50,2);
      for(var k=0;k<8;k++){var h=6+mod(k*5+p*3+s,5);R(['#6a2a2a','#2a4a5a','#4a4a2a','#3a2a4a','#5a3a1a'][mod(k+p+s,5)],sx+3+k*6,18+p*12-h,5,h);R('#00000040',sx+3+k*6,18+p*12-h,1,h)}}}
  // placa da balança na parede esquerda
  R('#0a0b0e',10,54,0,0);
  R('#2a2418',188,10,46,32);R('#3a2f1c',189,11,44,30);texto('BALANÇA',194,21,'#c9a24a');R('#c9a24a',194,23,34,1);texto('DO TEMPO',194,32,'#8a6a2a');
  // a balança no centro: mesa, coluna e pratos
  R('#0d0f13',84,84,72,28);R('#3a2a16',85,85,70,26);R('#4a361c',85,85,70,3);R('#14100a',85,108,70,3);
  var dif=Math.max(-8,Math.min(8,Math.round((balEsq()-balDir())*.8)));
  R('#8a6a2a',119,70,2,16);R('#c9a24a',100,70+Math.round(dif*.3),40,2);pkLine('#8a6a2a',101,72+Math.round(dif*.3),101,78+Math.round(dif*.3)-dif);
  var yl=78-Math.round(dif*.5),yr=78+Math.round(dif*.5);
  R('#c9a24a',100,yl,1,1);R('#c9a24a',139,yr,1,1);
  R('#8a6a2a',94,yl+4,14,2);R('#c9a24a',94,yl+4,14,1);R('#8a6a2a',132,yr+4,14,2);R('#c9a24a',132,yr+4,14,1);
  var nL=0,nR=0;
  for(var i=0;i<6;i++){if(b[i]===0){ampulheta(97+nL*6,yl-1,i%2,'#e8c860');nL++}else if(b[i]===1){ampulheta(135+nR*6,yr-1,i%2,'#e8c860');nR++}}
  // as seis ampulhetas na prateleira da mesa, com o número gravado
  for(var i2=0;i2<6;i2++){var ax=92+i2*11;if(b[i2]===2)ampulheta(ax,96,i2%2,'#e8c860');texto(String(PESOS[i2]),ax-(PESOS[i2]>9?3:1),108,b[i2]===2?'#e8c860':'#5a4a2a')}
  if(!d.balanca){R('#5a4a2a',110,111,20,1)}
  else{R('#c9a24a',112,108,16,2);R('#e8c860',116,104,8,4);R('#fff2c0',118,105,2,1);brilho(120,106,26,.4)}
  // mapa de um poço, desbotado, e uma poltrona vazia
  R('#2a2a30',198,100,24,22);R('#3a3a42',199,101,22,20);R('#14171c',199,118,22,3);
  portaLado(0,88,1,'#8a6a2a');
  escuro(.7);brilho(120,92,60,.12);
  if(d.lente){texto('MENOS QUE O QUE FALTA.',22,56,CY)}
  olhosLente();
}
OBS.sub2=[
  {x:38,y:58,my:-26,r:26,f:function(){
    lembrar('sub_livro1','Arquivo','Livro de turnos I: "Oito homens desceram e oito subiram. O relógio do saguão atrasou uma hora. Ninguém lembra de ter parado."');
    talk([['Você','Livro de turnos, volume I: "Turno 1. Oito homens desceram, oito subiram. O relógio do saguão atrasou uma hora."'],['Você','"Ninguém lembra de ter parado. Ninguém lembra de ter trabalhado."']])}},
  {x:96,y:58,my:-26,r:26,f:function(){
    lembrar('sub_livro2','Arquivo','Livro de turnos II: quem dorme no subsolo acorda dias depois, e a cidade ganha o tempo perdido por quem dormiu.');
    talk([['Você','Volume II: "Turno 40. Sônia dormiu embaixo, encostada na parede. Para ela passou meia hora. Lá em cima, três dias."'],['Você','"A Torre não rouba o tempo. Ela empresta o tempo de quem dorme à cidade. Ruas, relógios, rodovias."']])}},
  {x:154,y:58,my:-26,r:26,f:function(){
    lembrar('sub_livro3','Arquivo','Livro de turnos III: o Olho não pertence à Torre. A Torre só o alimenta. Quem desce vê o Olho antes dos outros.');
    talk([['Você','Volume III, a última página: "O Olho não é nosso. Nós o alimentamos."'],['Você','"Quem desce vê o Olho antes dos outros. A Torre empresta as pálpebras da gente."'],['Você','Embaixo, com letra trêmula: "Ele me viu."']])}},
  {x:210,y:58,my:-30,r:22,f:function(){
    lembrar('sub_placa','Arquivo','A placa da balança diz: "O que passou iguala o que falta. Duas ampulhetas de cada lado. A mais pesada fica de fora."');
    talk([['Você','Placa de bronze: "O QUE PASSOU IGUALA O QUE FALTA."'],['Você','"DUAS AMPULHETAS DE CADA LADO. A MAIS PESADA FICA DE FORA."']])}},
  {x:120,y:124,my:-24,r:28,f:function(){
    var d=D();
    if(d.balanca)return talk([['Você','A gaveta da mesa está aberta e vazia. A chave de ônix já está comigo.']]);
    painelBalanca()}},
  {x:226,y:112,my:-26,r:20,f:function(){go('sub1',28,112)}}
];

// ---------- D. Câmara dos Espelhos (feixe de luz) ----------
function espTrace(){
  var d=D(),o=d.esp||ESP.ini,m={};
  ESP.mir.forEach(function(p,i){m[p[0]+','+p[1]]=o[i]});
  var seg=[],c=0,r=ESP.src,dx=1,dy=0,ok=false;
  var cx=function(c){return GR.x+c*GR.cs+8},cy=function(r){return GR.y+r*GR.cs+8};
  var x0=GR.x-4,y0=cy(r);
  for(var n=0;n<200;n++){
    if(c<0||c>=GR.cols||r<0||r>=GR.rows){
      var ex=c>=GR.cols?GR.x+GR.cols*GR.cs:c<0?GR.x:cx(Math.max(0,Math.min(GR.cols-1,c))),ey=r>=GR.rows?GR.y+GR.rows*GR.cs:r<0?GR.y:cy(Math.max(0,Math.min(GR.rows-1,r)));
      seg.push([x0,y0,ex,ey]);ok=(c>=GR.cols&&r===ESP.tgt);break}
    var bad=ESP.pil.some(function(p){return p[0]===c&&p[1]===r});
    if(bad){seg.push([x0,y0,cx(c)-dx*8,cy(r)-dy*8]);break}
    var k=m[c+','+r];
    if(k){seg.push([x0,y0,cx(c),cy(r)]);x0=cx(c);y0=cy(r);
      if(k==='/'){var t0=dx;dx=-dy;dy=-t0}else{var t1=dx;dx=dy;dy=t1}}
    c+=dx;r+=dy;
  }
  return {seg:seg,ok:ok};
}
function espOk(){return espTrace().ok}
function drawSub3(){
  var d=D(),o=d.esp||ESP.ini,tr=espTrace();
  parede(50);piso(50);lados();
  // espelho grande na parede do fundo, com o reflexo do jogador atrasado
  R('#0a0b0e',70,4,100,42);R('#8a6a2a',72,6,96,38);R('#1c2a30',74,8,92,34);R('#2c4048',74,8,92,6);
  for(var i=0;i<6;i++)R('#ffffff10',80+i*14,8,4,34);
  var h0=hist.length?hist[Math.max(0,hist.length-50)]:{x:P.x,y:P.y};
  var rx=Math.max(86,Math.min(154,Math.round(h0.x*.4+120*.6))),ry=44;
  var estatico=!!d.espelho;
  g.globalAlpha=.7;
  person(estatico?120:rx,ry,{s:'#9ab8b0',b:'#2a3a3a',h:'#101818',l:'#202c2c'},0,false);
  g.globalAlpha=1;
  if(estatico){R(INK,117,36,6,3);R(CY,118,37,1,1);R(CY,121,37,1,1)}else if(mod(t*.13,1)<.04){R(INK,rx-3,34,7,4);R(CY,rx-2,35,1,1);R(CY,rx+1,35,1,1)}
  // fonte do feixe (olho negro na parede esquerda) e encaixe do alvo na direita
  R('#0a0b0e',9,GR.y+ESP.src*16-2,9,20);R('#14171c',10,GR.y+ESP.src*16,7,16);pkDisc('#0c1a1c',13,GR.y+ESP.src*16+8,4,4);pkDisc(CY,13,GR.y+ESP.src*16+8,2,2);R(INK,13,GR.y+ESP.src*16+7,1,3);
  R('#0a0b0e',222,GR.y+ESP.tgt*16-2,9,20);R('#14171c',223,GR.y+ESP.tgt*16,7,16);
  pkDisc(tr.ok?CY:'#1b2630',226,GR.y+ESP.tgt*16+8,3,3);pkDisc(INK,226,GR.y+ESP.tgt*16+8,1,1);
  // grade tênue no chão
  g.globalAlpha=.06;for(var cx=0;cx<=GR.cols;cx++)R('#9ac0c0',GR.x+cx*16,GR.y,1,GR.rows*16);for(var cy=0;cy<=GR.rows;cy++)R('#9ac0c0',GR.x,GR.y+cy*16,GR.cols*16,1);g.globalAlpha=1;
  // pilares
  ESP.pil.forEach(function(p){var x=GR.x+p[0]*16,y=GR.y+p[1]*16;R('#06070a',x+1,y+13,14,3);R('#14171c',x+2,y+2,12,12);R('#2a303a',x+3,y+3,10,10);R('#3a424e',x+3,y+3,10,2);R('#0d0f13',x+3,y+12,10,2);R('#1e2830',x+7,y+6,2,2)});
  // espelhos giratórios
  ESP.mir.forEach(function(m,i){
    var x=GR.x+m[0]*16,y=GR.y+m[1]*16;
    R('#06070a',x+1,y+13,14,3);R('#2a303a',x+3,y+10,10,4);R('#3a424e',x+3,y+10,10,1);
    R('#c9a24a',x+2,y+1,12,1);R('#c9a24a',x+2,y+1,1,10);R('#c9a24a',x+13,y+1,1,10);
    if(o[i]==='/'){pkLine('#dffaf4',x+3,y+10,x+12,y+2);pkLine('#7fb0b0',x+4,y+10,x+13,y+2);pkLine('#ffffff',x+3,y+9,x+11,y+2)}
    else{pkLine('#dffaf4',x+3,y+2,x+12,y+10);pkLine('#7fb0b0',x+4,y+2,x+13,y+10);pkLine('#ffffff',x+4,y+3,x+12,y+9)}
  });
  // baú do livro (lado esquerdo, encostado na parede): fechado e escuro; depois do puzzle abre e brilha
  (function(){var x=20,y=38,ab=!!d.espelho,vazio=!!d.livro;
    R('#06070a',x,y+13,26,3);R('#1a1e26',x,y+4,26,10);R('#2a303a',x+1,y+5,24,8);R('#0d0f13',x,y+12,26,2);
    if(!ab){R('#14171c',x,y,26,6);R('#2a303a',x+1,y+1,24,4);pkDisc('#0c1a1c',x+13,y+3,3,2);R(INK,x+12,y+2,3,1)}
    else{R('#14171c',x,y-4,26,4);R('#2a303a',x+1,y-3,24,2);R(vazio?'#0d0f13':'#0c1a1c',x+2,y+2,22,3);if(!vazio){R('#3a2a4a',x+8,y+1,10,4);R('#c9a24a',x+9,y+2,8,1);brilho(x+13,y+2,10,.2)}}
  })();
  escuro(.5);
  // o baú aberto, com o livro ainda lá dentro, brilha por cima do escuro: pulsa e solta faíscas até o jogador pegar o livro
  if(d.espelho&&!d.livro){
    var pu=.5+.5*Math.sin(t*4);
    brilho(33,46,15+Math.round(pu*4),.3+pu*.12);
    for(var q=0;q<5;q++){var fy=((t*14+q*9)%30);R(q%2?'#c9a24a':'#dffaf4',24+((q*7+Math.floor(t*3))%20),44-Math.round(fy),1,1)}
    texto('O BAÚ SE ABRIU',14,32,'#c9a24a');
  }
  // feixe de luz negra e verde: dois traços para brilhar
  for(var s=0;s<tr.seg.length;s++){
    var a=tr.seg[s],x1=Math.min(a[0],a[2]),y1=Math.min(a[1],a[3]),w=Math.abs(a[2]-a[0])||2,h=Math.abs(a[3]-a[1])||2;
    g.globalAlpha=.35;R(CY,x1-1,y1-2,w+2,h+4);g.globalAlpha=1;R('#d8fff2',x1,y1-0,w,h>2?h:2);
  }
  if(tr.ok)brilho(226,GR.y+ESP.tgt*16+8,34,.5);
  if(tr.seg.length)brilho(tr.seg[0][0]+8,tr.seg[0][1],26,.2);
  if(D().lente){texto('O ESPELHO SÓ MOSTRA QUEM JÁ FOI VISTO.',60,52,CY)}
  olhosLente();
}
function espToggle(i){
  var d=D();if(!d.esp)d.esp=ESP.ini.slice();
  if(d.espelho)return say('Os espelhos não mexem mais. Encaixados, como se sempre estivessem assim.',3);
  d.esp[i]=d.esp[i]==='/'?'\\':'/';
  say('O espelho gira com um estalo seco.',1.6);
  if(espOk()&&!d.espelho){
    d.espelho=1;d.lente=1;apaga(.5);
    lembrar('sub_lente','Câmara dos Espelhos','O feixe chegou ao encaixe e uma lente de vidro preto saiu da parede. Com ela, o que estava escondido nas paredes aparece, e os olhos também. Um baú de ônix se abriu na parede da esquerda da câmara.');
    talk([['Você','O feixe chega ao encaixe da parede. O encaixe bebe a luz.'],['Você','Uma lente de vidro preto se solta e cai na minha mão. Fria, como se estivesse debaixo da água.'],['Você','No espelho grande, meu reflexo parou de me imitar. Está de pé, me olhando.'],['Você','Pela lente, as paredes ficam cobertas de olhos. Todos abertos.'],['','Um estalo pesado ecoa pelo lado esquerdo da câmara. Algo se abriu.'],['Você','O baú de ônix, encostado na parede da esquerda. A tampa se ergueu, e de dentro vem uma luz.']])
  }
}
function obsSub3(){
  var l=ESP.mir.map(function(m,i){return {x:GR.x+m[0]*16+8,y:GR.y+m[1]*16+8,my:-16,r:22,f:function(){espToggle(i)}}});
  l.push({x:120,y:60,my:-34,r:24,f:function(){
    var d=D();
    if(!d.v.espVi){d.v.espVi=1;lembrar('sub_esp','Câmara dos Espelhos','Na Câmara dos Espelhos há seis espelhos giratórios e um olho negro na parede que dispara um feixe de luz. Do outro lado, um encaixe vazio espera.')}
    talk([['Você','Um espelho enorme. Meu reflexo anda atrasado, um segundo atrás de mim.'],['Você','Na parede esquerda, um olho de vidro negro emite um feixe. Na direita, um encaixe vazio.'],['Você','Seis espelhos giratórios no meio. Uma luz só precisa chegar ao encaixe.']])}});
  l.push({x:33,y:58,my:-16,r:22,f:function(){bau()}}); // baú do livro (lado esquerdo)
  l.push({x:14,y:112,my:-26,r:20,f:function(){go('sub1',212,112)}});
  return l}
OBS.sub3=obsSub3();

// baú do livro dos guardiões: abre depois do puzzle dos espelhos; o livro vira tesouro e pode ser relido na aba Tesouros
function livroLinhas(){
  var an=D().rnd.anel,c=['maior','do meio','menor'];
  var L=[['Você','Na capa de couro negro: "Os Guardiões do Portão".']];
  for(var i=0;i<3;i++)L.push(['Você','"'+ENIGMA[an[i]].charAt(0).toUpperCase()+ENIGMA[an[i]].slice(1)+' guarda o círculo '+c[i]+'."']);
  return L;
}
function bau(){
  var d=D();
  if(!d.espelho)return talk([['Você','Um baú de ônix, lacrado. Não tem fechadura, nem dobradiça. Só um olho gravado na tampa, fechado.']]);
  if(d.livro)return talk([['Você','O baú está vazio. O livro está comigo, na aba Tesouros da mochila.']]);
  d.livro=1;pack.livroG=1;
  lembrar('sub_livroG','Câmara dos Espelhos','Um baú se abriu quando a luz chegou ao encaixe. Dentro havia o livro "Os Guardiões do Portão", que diz o que guarda cada círculo do portão de ônix. Ele fica na aba Tesouros da mochila.');
  talk([['Você','A tampa do baú se abriu sozinha quando a luz chegou ao encaixe. Dentro, um livro fino.']].concat(livroLinhas(),[['','Você guardou o livro. Ele virou um tesouro: se quiser ler de novo, é só abrir a aba Tesouros da mochila.']]));
}
ITEMS.livroG={n:'Os Guardiões do Portão',tip:'Livro do baú da Câmara dos Espelhos.',tesouro:true,ler:function(){talk(livroLinhas())}};
ICON.livroG={p:{o:'#14110a',b:'#3a2a4a',c:'#5a4a6a',g:'#c9a24a',w:'#d8d0b8'},m:['..........','.oooooooo.','.obbbbbbco','.obgggggco','.obbbbbbco','.obbgbbbco','.obbbbbbco','.owwwwwwwo','..oooooooo','..........']};

// ---------- E. Sala do Olho ----------
function drawSub4(){
  var d=D();
  parede(48);piso(48);lados();
  // o olho no chão, enorme, que acompanha a posição do jogador
  for(var q=9;q>=1;q--){pkDisc(q%2?'#0e1519':'#1b2a30',120,112,q*14,Math.round(q*7))}
  var dx=Math.max(-8,Math.min(8,Math.round((P.x-120)/12))),dy=Math.max(-4,Math.min(4,Math.round((P.y-112)/14)));
  pkDisc(CYD,120,112,26,13);pkDisc('#7fe0c0',120,112,20,10);pkDisc('#bff5e4',120,112,12,6);pkDisc(INK,120+dx,112+dy,7,4);
  // parede do fundo: relevo de um olho fechado e um altar rachado
  R('#0a0b0e',96,6,48,38);R('#14171c',98,8,44,34);pkDisc('#1b2630',120,24,18,9);pkDisc('#0e1519',120,24,15,7);R('#2a303a',102,22,36,2);
  R('#14171c',108,58,24,14);R('#2a303a',109,59,22,12);R('#0d0f13',108,70,24,2);
  if(!d.fim){
    // a figura de costas, de gorro azul, com o saco nas costas
    var x=120,y=66;
    g.globalAlpha=.35;R('#0a0a10',x-6,y+1,12,3);g.globalAlpha=1;
    R('#5a4a38',x-8,y-12,4,7);R('#7a6a50',x-8,y-12,4,1);R('#3e3226',x-5,y-11,1,5);
    person(x,y,{s:'#c9a07a',b:'#5a4a3a',h:'#3a3a40',l:'#3a3a48',fixo:1},0,!(dlg&&dlg.mend&&dlg.i>=1)); // depois da primeira fala ele se vira pro jogador
    R('#2a3a5a',x-4,y-15,8,4);R('#3a4c70',x-4,y-15,8,1);R('#1e2a44',x-4,y-12,8,1);
  }
  portaBaixo(120,'#8a6a2a');
  escuro(.72);
  brilho(120,112,70,.22);
  olhosLente();
}
OBS.sub4=[
  {x:120,y:80,my:-30,r:22,hide:function(){return !!D().fim},f:function(){fimEvento()}},
  {x:120,y:160,my:-20,r:18,f:function(){go('sub1',120,70)}}
];
function fimEvento(){
  var d=D();
  talk([
    ['','De costas, de gorro azul, carregando um saco. É o mendigo do parque.'],
    ['Você','Ei. Sou eu. Vim te buscar.'],
    ['Mendigo?','Você demorou. Aqui embaixo as horas não passam. Ficam paradas, esperando alguém lembrar delas.'],
    ['Mendigo?','Eu bebi aquele álcool, entrei na casa e acordei na sua porta. Tenho certeza. Mas também tenho certeza de que nunca saí daqui.'],
    ['Você','Como assim?'],
    ['Mendigo?','A cidade só anda porque a Torre puxa o tempo de quem dorme. Cada noite perdida paga uma estrada, um ônibus, um relógio.'],
    ['Mendigo?','Você perdeu uma noite na casa. Ela não sumiu. Está aqui, comigo. Olha.'],
    ['','Você parece ver o tempo passar dentro dos olhos dele. Você vê coisas das quais não se lembra, mas sabe que aconteceram.'],
    ['Mendigo?','Agora que você esteve aqui embaixo, vai passar a ver coisas que não via antes.'],
    ['Mendigo?','Procure os selos. Junte todos, e algo pode acontecer.'],
    ['Mendigo?','Volta quando tiver menos tempo para perder. Eu guardo o seu lugar.']
  ],function(){
    d.fim=1;
    lembrar('sub_fim','Subsolo','No fundo da Torre, alguém com o gorro e o saco do mendigo me disse que a Torre empresta o tempo de quem dorme à cidade. Que a noite perdida na casa ainda está lá embaixo. E que guarda o meu lugar. Disse também que agora vou ver coisas que não via, e que devo procurar os selos: juntando todos, algo pode acontecer.');
    subFade(function(){
      var dh=(5-hora()+24)%24;if(dh<.01)dh+=24;
      var seg=Math.round(dh*PERIOD/12);
      for(var i=0;i<seg;i++){P.L=Math.max(0,P.L-PACE.L*suave());P.F=Math.max(10,P.F-(P.L<=0?PACE.F0:P.L>35?PACE.Fn:PACE.Fh));clock+=1}
      etanol=0;H.length=0;
      var aw=(window.alcAluguel&&alcAluguel.acordar)?alcAluguel.acordar():null;
      if(aw){go(aw.cena,aw.x,aw.y);if(!aw.semCasa&&window.alcCarroParaCasa)d.carM=alcCarroParaCasa()}else go('city',652,84);
    },'O chão se abre como uma pálpebra. Tudo fica escuro.',function(){
      if(!d.pago){d.pago=2;money+=10000;
        lembrar('sub_pago','Subsolo','Acordei com cinco notas de vinte frias no bolso. A Torre paga a noite perdida: cada noite empresta tempo à cidade, e alguém tem que ser pago por isso. Ou então foi o mendigo.');
        talk([['','Tem algo no bolso do casaco. Cinco notas de vinte, dobradas ao meio e tão frias que doem.'],['Você','A Torre puxa a noite de quem dorme e paga por ela. Foi o que ele disse.'],['Você','Ou foi o mendigo que enfiou isso aqui. Ou foi o porre.'],['','(+R$ 100)']].concat(d.carM?[['',d.carM.trim()]]:[]))}
      else say('Dia '+day()+', '+clockText()+'. Acordei em casa, com o sol vindo. Ainda sinto o olho me contando.'+(d.carM||''),9);
    });
  });
  if(dlg)dlg.mend=1; // o mendigo se vira depois da primeira fala
}

// ---------- painéis (relógio, balança, anéis) ----------
var SP=null;
function abre(p){SP=p;bagMode='sub';bagOpen=true;$('bag').hidden=false;$('mm').hidden=true;ui=true;render()}
function render(){$('bag').innerHTML=SP?SP.html():''}
EXTR.sub=render;
function dialHtml(p){
  var h='<div class="it"><b>'+p.titulo+'</b><span>'+p.sub+'</span></div>';
  p.dials.forEach(function(dd,i){
    h+='<div class="it"><span>'+dd.n+'</span><button class="b" data-j="sub_d_'+i+'_-1">◀</button><span>'+dd.opts[dd.v]+'</span><button class="b" data-j="sub_d_'+i+'_1">▶</button></div>';
  });
  if(p.extra)h+='<div class="it"><span>'+p.extra()+'</span></div>';
  h+='<div class="it"><button class="b" data-j="sub_ok">'+(p.ok||'Confirmar')+'</button><button class="b" data-x="1">Sair</button></div>';
  return h;
}
EXTH.sub=function(j){
  if(!SP)return;
  var a=j.split('_');
  if(a[1]==='d'){var dd=SP.dials[+a[2]],n=dd.opts.length;dd.v=(dd.v+(+a[3])+n)%n;render();return}
  if(a[1]==='ok'){SP.confirma()}
};
function fecha(){if(bagOpen)toggleBag();SP=null}
function painelRel(){
  var rel=RELOGIOS,resp=rel[4][0],txt=rel.slice(0,4).map(function(x){return hh2(x[0])});
  abre({titulo:'Último relógio',sub:'Os outros quatro estão parados em '+txt[0]+', '+txt[1]+', '+txt[2]+' e '+txt[3]+', nesta ordem. Qual horário vem depois?',
    dials:[{n:'Hora',opts:['1','2','3','4','5','6','7','8','9','10','11','12'],v:(resp-1+6)%12}],
    html:function(){return dialHtml(this)},
    confirma:function(){
      var h=+this.dials[0].opts[this.dials[0].v];
      fecha();
      if(h===resp){
        var d=D();d.relogio=1;
        var p=Math.abs(d.rnd.pas);
        lembrar('sub_rel','Câmara dos Relógios','Quatro relógios paravam em passos iguais de '+p+' hora'+(p>1?'s':'')+(d.rnd.pas<0?', para trás':'')+'. O quinto marcava '+hh2(resp)+'. Quando acertei, todos começaram a andar e a laje da porta oeste afundou.');
        talk([['Você','As agulhas encaixam em '+hh2(resp)+'. O vidro estremece.'],['Você','Todos os relógios andam ao mesmo tempo. Sem tique, sem som nenhum.'],['Você','Atrás de mim, a laje de pedra afunda no chão. O elevador, lá no átrio, voltou a funcionar.']]);
      }else{
        apaga(.6);say('As agulhas voltam sozinhas para o buraco. O relógio estala como um osso.',5);
      }
    }});
}
function painelBalanca(){
  var d=D();if(!d.bal)d.bal=[2,2,2,2,2,2];
  var nomes=['Esquerdo','Direito','Fora'];
  abre({titulo:'Balança do tempo',sub:'Cada ampulheta guarda um número de minutos.',
    dials:PESOS.map(function(p,i){return {n:p+' min',opts:nomes,v:d.bal[i]}}),
    html:function(){var self=this;self.dials.forEach(function(dd,i){D().bal[i]=dd.v});return dialHtml(self)},
    extra:function(){return 'Prato esquerdo: '+balEsq()+' min · Prato direito: '+balDir()+' min'},
    ok:'Soltar a trava',
    confirma:function(){
      var b=D().bal,e=0,dr=0,sl=0,sr=0,mais=b[5]===2;
      b.forEach(function(v,i){if(v===0){e++;sl+=PESOS[i]}if(v===1){dr++;sr+=PESOS[i]}});
      fecha();
      if(e===2&&dr===2&&sl===sr&&mais){
        var dd=D();dd.balanca=1;dd.chave=1;
        var sp=solsPesos(PESOS)[0];lembrar('sub_bal','Arquivo','Duas ampulhetas de cada lado, a mais pesada de fora: '+sp[0][0]+' e '+sp[0][1]+' contra '+sp[1][0]+' e '+sp[1][1]+'. A gaveta da balança abriu e tinha uma chave de ônix em forma de ampulheta.');
        talk([['Você','A balança se nivela com um suspiro. Dois contra dois, e a mais pesada de fora.'],['Você','A gaveta da mesa se abre sozinha. Dentro, uma chave de ônix em forma de ampulheta, ainda quente.'],['Você','Algo, na parede, respira aliviado.']]);
      }else{
        apaga(.5);say('As ampulhetas escorrem para cima, ao contrário. A trava não solta.',4);
      }
    }});
}
function painelAneis(){
  var an=D().rnd.anel;
  abre({titulo:'Portão de ônix',sub:'Três anéis, oito desenhos em cada um.',
    dials:[{n:'Anel maior',opts:GLIFOS,v:(an[0]+3)%8},{n:'Anel do meio',opts:GLIFOS,v:(an[1]+4)%8},{n:'Anel menor',opts:GLIFOS,v:(an[2]+5)%8}],
    html:function(){return dialHtml(this)},
    confirma:function(){
      var v=this.dials.map(function(x){return x.v});
      fecha();
      if(v[0]===an[0]&&v[1]===an[1]&&v[2]===an[2]){
        D().olho=1;apaga(.6);
        lembrar('sub_aneis','Câmara dos Relógios','O portão pedia '+ENIGMA[an[0]]+', '+ENIGMA[an[1]]+' e '+ENIGMA[an[2]]+': '+GLIFOS[an[0]].toLowerCase()+', '+GLIFOS[an[1]].toLowerCase()+' e '+GLIFOS[an[2]].toLowerCase()+'. Ele abriu.');
        talk([['Você',GLIFOS[an[0]]+', '+GLIFOS[an[1]].toLowerCase()+', '+GLIFOS[an[2]].toLowerCase()+'. Os anéis travam um por um.'],['Você','O portão abre para dentro, sem puxar nada. Do outro lado, uma luz verde bem fraca.']],function(){go('sub4',120,148)});
      }else{
        apaga(.5);say('Os anéis giram de volta sozinhos. Uma voz muito baixa diz: "ainda não".',4);
      }
    }});
}

// ---------- fade (usa uma camada HTML, igual ao homem de terno) ----------
function subFade(meio,msg,fim){
  ui=true;
  var d=document.createElement('div'),r=cv.getBoundingClientRect();
  d.style.cssText='position:fixed;left:'+r.left+'px;top:'+r.top+'px;width:'+r.width+'px;height:'+r.height+'px;background:#000;opacity:0;transition:opacity .9s;z-index:99999;pointer-events:none';
  document.body.appendChild(d);
  setTimeout(function(){d.style.opacity='1'},30);
  if(msg)setTimeout(function(){say(msg,3)},400);
  setTimeout(function(){meio()},1100);
  setTimeout(function(){d.style.opacity='0'},2300);
  setTimeout(function(){d.remove();ui=false;if(fim)fim()},3300);
}

// ---------- entrada, passo a passo ----------
var goS=go;
go=function(s,x,y){
  var r=goS.apply(this,arguments);
  if(typeof s==='string'&&s.slice(0,3)==='sub'&&sc===s)subEntra(s);
  return r;
};
function quando(cena,fn,tries){ // espera o jogador estar livre (sem diálogo nem painel) antes de mostrar a fala de entrada
  tries=tries===undefined?20:tries;
  setTimeout(function(){
    if(sc!==cena)return;
    if(dlg||bagOpen||cut.on||anim){if(tries>0)quando(cena,fn,tries-1);return}
    fn();
  },500);
}
function subEntra(s){
  var d=D(),v=d.v;sussT=24+Math.random()*10;hist.length=0;
  if(s==='sub0'&&!v.chegou){
    v.chegou=1;
    lembrar('sub_desce','Subsolo','Desci pelo elevador da Torre Ônix. As portas se fecharam e, no aço polido, meus olhos estavam errados por um instante.');
    quando('sub0',function(){talk([['Você','As portas do elevador se fecham atrás de mim. No aço polido, meu reflexo tem os olhos errados por um instante.'],['Você','Só existe uma porta. Para a direita.']])});
  }
  if(s==='sub1'&&!v.hub){
    v.hub=1;apaga(.8);
    quando('sub1',function(){talk([['Você','Cinco relógios na parede, todos parados. Um deles não tem ponteiros.'],['Você','No chão, círculos dentro de círculos. Os mesmos da cabana.']])});
  }
  if(s==='sub2'&&!v.arq){v.arq=1}
  if(s==='sub3'&&!v.esp){v.esp=1}
  if(s==='sub4'&&!v.olho){v.olho=1;apaga(1);quando('sub4',function(){say('O chão inteiro é um olho. E ele acompanha onde eu piso.',6)})}
}

// ---------- passo de tempo: sussurros, centro da câmara, histórico do reflexo ----------
var SUSS=['(Alguém sussurra: "...tempo...")','(O ar pesa. Algo respira junto comigo.)','(Um relógio, muito longe, bate uma hora que não existe.)','(Passos atrás de mim. Quando me viro, nada.)','(A luz demora um segundo a mais para voltar.)','(Alguém repete meu nome, sem pressa, de baixo do chão.)'];
var upS=update;
update=function(dt){
  upS.apply(this,arguments);
  if(typeof sc!=='string'||sc.slice(0,3)!=='sub')return;
  if(apagaT>0)apagaT-=dt;
  if(revT>0)revT-=dt;
  if(sc==='sub3'){hist.push({x:P.x,y:P.y});if(hist.length>80)hist.shift()}
  if(dlg||cut.on||bagOpen)return;
  sussT-=dt;
  if(sussT<=0){sussT=34+Math.random()*30;say(SUSS[Math.floor(Math.random()*SUSS.length)],4)}
  if(sc==='sub1'){
    var d=D();
    if(!d.v.centro&&Math.hypot(P.x-120,(P.y-116)*2)<22){
      d.v.centro=1;revT=3;apaga(1.2);
      say('Todos os relógios giram para trás ao mesmo tempo. Depois, param.',5);
    }
  }
};
// desenho das cenas
window.cheatFimDungeon1=function(){var d=D();d.fim=1;if(!d.t2vista)d.t2vista=0;say('Primeira dungeon concluída (teste). A segunda Torre apareceu no bairro.',4)};
window.SUBDRAW={sub0:drawSub0,sub1:drawSub1,sub2:drawSub2,sub3:drawSub3,sub4:drawSub4};
// o elevador da torre agora desce
var el=OBS.luxo.find(function(o){return o.x===120&&o.y===62});
if(el)el.f=function(){
  var d=D();
  lembrar('olho5','Torre Ônix','De noite, depois que vi os círculos, a recepção da Torre some e aparece um elevador com um único botão: o desenho do olho.');
  talk([['Você','A recepção sumiu. Onde ficava o balcão, agora há um elevador que ninguém instalou.'],['Você','Um botão só, com os círculos. As portas se abrem sobre um escuro que parece respirar.'],['Você','Se eu entrar, não sei se saio como entrei.']],function(){
    subFade(function(){go('sub0',60,100)},'As portas se fecham. O elevador desce muito mais do que o prédio tem.');
  });
};

// ---------- Segunda torre (lote vazio no canto nordeste da área residencial) ----------
var T2={x:1178,y:134}; // porta
function t2On(){return !!D().fim&&!(NT.dun2&&NT.dun2.fim2)} // some depois de concluir a 2ª dungeon
// o lote precisa estar limpo: sem árvores nem tufos de grama dentro dele
for(var ti=RTREES.length-1;ti>=0;ti--){var tr=RTREES[ti];if(tr[0]>1130&&tr[0]<1222&&tr[1]<150)RTREES.splice(ti,1)}
SC.resid.sol.push([1146,92,64,42],[1154,28,48,66]);
OBS.resid.push({x:T2.x,y:T2.y+2,my:-26,r:20,hide:function(){return !t2On()},f:function(){
  var d=D();
  if(!d.t2porta){d.t2porta=1;lembrar('sub_t2','Área residencial','No lote vazio do canto nordeste do bairro apareceu do nada uma segunda Torre Ônix, igual à do centro, só que mais estreita. Não estava aí antes de eu descer na torre do centro.')}
  if(d.t2abre)return go('t2r',128,148); // já encaixou o terço: entra direto, sem diálogo
  // primeiro é preciso examinar a fechadura; o terço branco é encaixado na tela dela
  if(!d.t2sem){d.t2sem=1;lembrar('sub_t2b','Área residencial','A porta da segunda Torre Ônix está trancada. Uma plaquinha dourada diz: "Entrada somente com o sinal". O Gennaro também só confiava em quem mostrasse o sinal do padre.')}
  if(window.t2PortaExame)return t2PortaExame();
  return talk([['','A porta de vidro está trancada. O saguão, lá dentro, está escuro e vazio.'],['','Ao lado, uma plaquinha dourada: "ENTRADA SOMENTE COM O SINAL."'],['Você','O sinal. Onde foi que eu já ouvi isso?']])
}});
function drawTorre2(night){
  // a mesma torre do centro, só que errada: dourado manchado, mármore rachado, vidro escuro, luzes doentes e o olho no topo
  var G='#7a6a40',G2='#a8925a',GE='#4a4028',pu=.5+.5*Math.sin(t*1.4);
  if(1146>VX1+20||1210<VX0-20)return;
  var J=window.onixJan,P2=window.onixPedra,C=window.onixColuna;
  // sombra projetada, comprida e pesada
  g.globalAlpha=.5;R('#000',1142,128,76,9);R('#000',1210,96,6,34);g.globalAlpha=1;
  function andar(x0,y0,w,h,s){
    P2(x0,y0,w,h,s,true);
    R(GE,x0,y0,w,2);R(G2,x0,y0,w,1);R(GE,x0,y0+h-2,w,2);
    R('#a8a49a',x0,y0,2,h);R('#7a776e',x0+1,y0,1,h);R('#a8a49a',x0+w-2,y0,2,h);R('#7a776e',x0+w-1,y0,1,h); // cunhais de mármore gasto
    g.globalAlpha=.4;R('#000',x0+2,y0+2,3,h-4);g.globalAlpha=1;
  }
  function janelas(x0,x1,y0,y1,sd,dy){
    for(var wy=y0;wy<y1;wy+=(dy||16))for(var wx=x0;wx<x1;wx+=14){
      J(wx,wy,8,10,night,sd,true);
      if(rhs(wx,wy+sd)<.5){g.globalAlpha=.35;R('#000',wx+2,wy+13,1,5+Math.floor(rhs(wy,wx)*5));g.globalAlpha=1} // escorrido escuro sob o peitoril
    }
  }
  // andar 1 (base larga)
  andar(1146,92,64,40,71);
  janelas(1152,1166,96,106,1);janelas(1194,1208,96,106,2);
  R(GE,1146,110,64,2);R(G2,1146,110,64,1);
  // andar 2
  andar(1154,58,48,36,72);janelas(1160,1198,64,88,3);
  // andar 3
  andar(1162,30,32,30,73);janelas(1167,1190,34,56,4,13);
  // rachaduras no mármore
  R('#3a3830',1209,98,1,3);R('#3a3830',1208,101,1,3);R('#3a3830',1209,104,1,2);R('#3a3830',1155,66,1,4);R('#3a3830',1156,70,1,3);
  // coroa, agulha e antena; no topo, o olho dos círculos
  R(GE,1160,26,36,4);R(G2,1160,26,36,1);for(var cx=1161;cx<1196;cx+=3)R('#0c0d10',cx,29,1,1);
  R(GE,1172,19,12,7);R(G,1173,20,10,5);R(G2,1173,20,10,1);
  if(typeof olhoSimbolo==='function')olhoSimbolo(1178,23,4,'#7fe0c0','#14110e',.35+.35*pu*(night?1:.5));
  R(G,1177,6,2,13);R(G2,1177,6,1,13);R('#2a261e',1175,12,6,1);
  R(night&&Math.sin(t*2)>0?'#ff4a4a':'#5a1e1e',1177,4,2,2);
  // letreiro dourado (o X falha de vez em quando)
  R('#06060a',1152,94,52,13);R(GE,1153,95,50,11);R(G2,1153,95,50,1);R('#08080a',1155,97,46,7);
  var fal=Math.sin(t*7.3)>.86||Math.floor(t*3)%11===0;
  g.font='8px Pixelify Sans,monospace';g.textAlign='left';g.fillStyle=night?'#c8b878':'#a8925a';g.fillText('TORRE ÔNI',1156,104,40);
  g.fillStyle=fal?'#2a261e':(night?'#c8b878':'#a8925a');g.fillText('X',1197,104,6);
  // jardineiras com plantas secas
  for(var bx of [1149,1192]){R('#06060a',bx,126,15,6);R(GE,bx,126,15,1);R('#3a2e20',bx+1,127,13,1);
    for(var k=0;k<4;k++){R('#5a4a32',bx+2+k*3,121+(k%2)*2,1,5);R('#6a5a3e',bx+1+k*3,122+(k%2)*2,1,1)}}
  // pórtico: colunas de mármore encardido, toldo vinho escuro e rasgado, porta de vidro escura
  C(1165,109,23,true);C(1186,109,23,true);
  R('#1a0a0e',1168,110,20,8);R('#2e0e14',1168,110,20,6);R('#401820',1168,110,20,2);R('#0c0408',1181,114,3,4);
  for(var i=0;i<5;i++)if(i!==3)R(G,1169+i*4,118,3,1);R(G,1183,118,1,2); // franja faltando um pedaço
  g.globalAlpha=.5;R('#000',1170,119,16,3);g.globalAlpha=1;
  R('#06060a',1169,119,18,13);R(GE,1170,120,16,12);R(G2,1170,120,16,1);
  R(night?'#0e1a18':'#16242a',1171,121,6,11);R(night?'#0e1a18':'#16242a',1179,121,6,11);
  if(!night){for(var r=0;r<4;r++){R('#3e5a62',1176-r,122+r,1,1);R('#3e5a62',1184-r,122+r,1,1)}}
  R(G,1177,121,2,11);
  if(typeof olhoSimbolo==='function')olhoSimbolo(1178,126,4,'#7fe0c0','#0e1a18',night?.22+.18*pu:.1); // reflexo no vidro
  // lanternas apagadas (uma piscando) e a plaquinha dourada
  var lf=night&&Math.sin(t*13)*Math.sin(t*3.7)>.1;
  R('#06060a',1161,115,4,6);R(lf?'#c8e0b0':'#3a3a2a',1162,116,2,4);R('#06060a',1191,115,4,6);R('#3a3a2a',1192,116,2,4);
  R(GE,1190,123,5,4);R(G2,1190,123,5,1);R('#2a261e',1191,125,3,1);
  // caminho de mármore xadrez até a calçada, com névoa rasteira
  for(var py=132;py<137;py+=2)for(var px=1170;px<1186;px+=2)R(((px+py)/2)%2?'#a8a49a':'#16161a',px,py,2,2);
  g.globalAlpha=.16+.06*Math.sin(t*.8);R('#2a3a36',1142,128,76,4);R('#2a3a36',1150,125,60,3);g.globalAlpha=1;
  if(night)luzJ(1178,128,24,.12,.6,'127,224,192');
}
var drR=drawResid;
drawResid=function(){
  drR();
  if(!t2On())return;
  drawTorre2(daylight()<.5);
  var d=D();
  if(!d.t2vista&&sc==='resid'&&Math.hypot(P.x-1178,P.y-130)<230&&!dlg&&!bagOpen&&!cut.on){
    d.t2vista=1;
    lembrar('sub_t2a','Área residencial','Outra Torre Ônix surgiu do nada no lote vazio do canto nordeste da área residencial, parecida com a do centro. Ninguém no bairro parece ter notado.');
    say('No lote vazio do canto... outra Torre Ônix. Igualzinha à do centro. Não estava aí.',8);
  }
};
window.subsolo={VARS:VARS,velhas:VARS_VELHAS,rndNovo:rndNovo,espToggle:espToggle,reaplica:function(){RND_APL=null;return D()},D:D,espTrace:espTrace,ESP:ESP,painelRel:painelRel,painelBalanca:painelBalanca,painelAneis:painelAneis,fimEvento:fimEvento};
})();
