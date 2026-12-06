// ================= DOMINÓ DA PRAÇA (favela): 3 jogadores, 7 pedras cada, 7 no monte, regras básicas =================
// Você + Mané + Alfredo. Cada um põe a aposta; quem bater (ficar sem pedras) leva o bolo. Jogo fechado: vence quem tiver menos pontos.
// As pedras formam UMA fileira só (uma cobra): quando a ponta chega na borda da mesa, a fileira vira
// e continua no sentido contrário, sempre ligada às pedras já jogadas. Direções fixas: a ponta da direita SOBE, a da esquerda DESCE.
(function(){
if(typeof MINI==='undefined'||typeof EXTH==='undefined'||typeof EXTR==='undefined'||typeof OBS==='undefined')return;
var APOSTAS=[500,1000,1500,2000],aposta=1000,NOMES=['Você','Mané','Alfredo'];
var TW=20,TH=10,XMIN=20,XMAX=220,Y0=72,CX0=120;
function rnd(a,b){return a+Math.random()*(b-a)}
// ---------- lógica ----------
function monta(){var t=[];for(var a=0;a<=6;a++)for(var b=a;b<=6;b++)t.push([a,b]);
  for(var i=t.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),x=t[i];t[i]=t[j];t[j]=x}
  return t}
function pts(h){var s=0;for(var i=0;i<h.length;i++)s+=h[i][0]+h[i][1];return s}
function pontas(c){return c.cad.length?[c.cad[0][0],c.cad[c.cad.length-1][1]]:null}
// geometria: onde a pedra t entraria na ponta 'e' (esquerda) ou 'd' (direita). null se não cabe / não encaixa
function plano(c,t,lado){
  var p=pontas(c);if(!p)return null;
  var m=lado==='e'?p[0]:p[1],near,far;
  if(t[0]===m){near=t[0];far=t[1]}else if(t[1]===m){near=t[1];far=t[0]}else return null;
  var e=lado==='e'?c.fe:c.fd,s=e.d==='E'?1:-1,px=e.x,py=e.y,dbl=near===far&&!e.fresh,need=dbl?10:20,room=s>0?XMAX-px:px-XMIN;
  if(room>=need){
    var rec,cx=px+s*need/2;
    if(dbl)rec={x:cx-5,y:py-10,w:10,h:20,a:near,b:near,vert:true,dbl:true};
    else rec={x:cx-10,y:py-5,w:20,h:10,a:s>0?near:far,b:s>0?far:near,vert:false,dbl:false};
    return {rec:rec,fim:{x:px+s*need,y:py,d:e.d,st:e.st,fresh:false},near:near,far:far,vira:false}}
  if(e.st!==0)return null;
  // vira a fileira: a da direita SOBE, a da esquerda DESCE; segue no sentido contrário
  var baixo=lado==='e',ccx=px+s*5,ccy=py+(baixo?5:-5);
  var rec2={x:ccx-5,y:ccy-10,w:10,h:20,a:baixo?near:far,b:baixo?far:near,vert:true,dbl:false};
  return {rec:rec2,fim:{x:px+s*10,y:py+(baixo?20:-20),d:e.d==='E'?'W':'E',st:1,fresh:true},near:near,far:far,vira:baixo?'baixo':'cima'}}
function jogadas(c,h){ // [{i,lado}]
  var out=[];
  if(!c.cad.length){for(var i=0;i<h.length;i++)out.push({i:i,lado:'d'});return out}
  for(var i2=0;i2<h.length;i2++){var t=h[i2];
    if(plano(c,t,'e'))out.push({i:i2,lado:'e'});
    if(plano(c,t,'d'))out.push({i:i2,lado:'d'})}
  return out}
function coloca(c,q,i,lado){var h=c.m[q],t=h.splice(i,1)[0];
  if(!c.cad.length){
    c.cad.push(t);var dbl=t[0]===t[1],rec=dbl?{x:CX0-5,y:Y0-10,w:10,h:20,a:t[0],b:t[1],vert:true,dbl:true}:{x:CX0-10,y:Y0-5,w:20,h:10,a:t[0],b:t[1],vert:false,dbl:false};
    c.geo.push(rec);var hw=dbl?5:10;c.fe={x:CX0-hw,y:Y0,d:'W',st:0};c.fd={x:CX0+hw,y:Y0,d:'E',st:0};c.ultRec=rec;return rec}
  var pl=plano(c,t,lado);if(!pl)return null;
  if(lado==='e'){c.cad.unshift([pl.far,pl.near]);c.geo.unshift(pl.rec);c.fe=pl.fim}
  else{c.cad.push([pl.near,pl.far]);c.geo.push(pl.rec);c.fd=pl.fim}
  c.ultRec=pl.rec;return pl.rec}
function comeca(c){ // quem abre é sorteado a cada partida; ele abre com a maior carroça (ou a pedra mais pesada)
  var q0=Math.floor(Math.random()*3),best=-1,i0=0;
  for(var i=0;i<c.m[q0].length;i++){var t=c.m[q0][i],v=t[0]===t[1]?100+t[0]:t[0]+t[1];if(v>best){best=v;i0=i}}
  return [q0,i0]}
// ---------- início ----------
window.dominoIniciar=function(ap){
  if(P.dead||mg.on)return;
  if(money<ap)return say('Não tenho dinheiro para essa aposta.',3);
  money-=ap;mt=0;$('msg').textContent='';keys.ArrowLeft=keys.ArrowRight=keys.ArrowUp=keys.ArrowDown=false;
  mg={on:true,ext:true,tipo:'domino',st:'task',t:0,pv:{}};
  var m=monta(),c={ap:ap,m:[m.slice(0,7),m.slice(7,14),m.slice(14,21)],monte:m.slice(21),cad:[],geo:[],fe:null,fd:null,vez:0,fase:'abre',sel:0,lado:'d',passes:0,d:rnd(2,3),msg:'Embaralhando as pedras...',fim:null,gan:[],t:0,des:0,k:{l:0,r:0,u:0,d:0},ultRec:null,anim:null};
  mg.c=c;
  var s=comeca(c);c.vez=s[0];c.abre=s;
  c.msg=(s[0]===0?'Você tem a maior pedra e abre o jogo.':NOMES[s[0]]+' tem a maior pedra e abre o jogo.');
};
function handX(c,i){var n=c.m[0].length,sp=Math.min(13,Math.floor(210/Math.max(1,n)));return Math.round(120-(n*sp)/2)+i*sp}
function inicioAnim(c,q,i,rec){ // a pedra voa da mão até a mesa
  var de=q===0?[handX(c,i),122]:(q===1?[24+i*7,20]:[214-i*7,20]);
  c.anim={rec:rec,de:de,t:0,dur:.5}}
function vezDe(c){
  var q=c.vez,h=c.m[q],jg=jogadas(c,h);
  if(q===0){
    if(jg.length){c.fase='escolhe';c.sel=jg[0].i;c.msg='Sua vez.'}
    else if(c.monte.length){c.fase='compra';c.msg='Sem pedra que encaixe. E para comprar do monte.'}
    else{c.fase='passa';c.d=1.6;c.msg='Monte vazio e nenhuma pedra encaixa. Você passa.'}
  }else{c.fase='npc';c.d=rnd(2,5)}
}
function proximo(c){c.vez=(c.vez+1)%3;vezDe(c)}
function fimCheck(c){
  var q=c.vez;
  if(c.m[q].length===0){c.fim='bateu';c.gan=[q];acaba(c);return true}
  if(c.passes>=3){
    var p=c.m.map(pts),mn=Math.min(p[0],p[1],p[2]);c.gan=[];for(var i=0;i<3;i++)if(p[i]===mn)c.gan.push(i);
    c.fim='fechou';acaba(c);return true}
  return false}
function acaba(c){
  c.fase='fim';c.t=0;
  var pot=c.ap*3,eu=c.gan.indexOf(0)>=0;
  c.ganhou=eu;c.premio=eu?Math.floor(pot/c.gan.length):0;
  var nm=c.gan.map(function(q){return NOMES[q]}).join(' e ');
  if(c.fim==='bateu')c.msg=eu?'Você bateu e levou o bolo de '+fm(pot)+'!':nm+' bateu e levou o bolo de '+fm(pot)+'.';
  else c.msg='Jogo fechado. '+(eu?(c.gan.length>1?'Empate: você divide o bolo.':'Você tem menos pontos e leva o bolo!'):nm+' tem menos pontos e leva o bolo.');
}
function npcAgir(c){
  var q=c.vez,h=c.m[q],jg=jogadas(c,h);
  if(c.fase==='abre'){var i=c.abre[1],r0=coloca(c,q,i,'d');inicioAnim(c,q,i,r0);c.passes=0;c.msg=NOMES[q]+' abre o jogo.';if(fimCheck(c))return;proximo(c);return}
  if(jg.length){
    var best=null,bv=-1;
    for(var k=0;k<jg.length;k++){var t=h[jg[k].i],pl=plano(c,t,jg[k].lado),v=(t[0]===t[1]?20:0)+t[0]+t[1]+Math.random()*2,fim=pl.far,ter=0;
      for(var z=0;z<h.length;z++)if(z!==jg[k].i&&(h[z][0]===fim||h[z][1]===fim))ter++;
      v+=ter*3;if(v>bv){bv=v;best=jg[k]}}
    var rc=coloca(c,q,best.i,best.lado);inicioAnim(c,q,best.i,rc);c.passes=0;c.msg=NOMES[q]+' jogou.';
    if(c.m[q].length===1)c.msg=NOMES[q]+': "Última pedra, hein!"';
    if(fimCheck(c))return;proximo(c);return}
  if(c.monte.length){h.push(c.monte.pop());c.msg=NOMES[q]+' comprou do monte.';c.d=rnd(1.2,2.2);
    if(jogadas(c,h).length)c.d=rnd(1.5,3);return}
  c.passes++;c.msg=NOMES[q]+': "Passo."';if(fimCheck(c))return;proximo(c)}
// ---------- entrada ----------
function jogou(c,i,lado){var r=coloca(c,0,i,lado);inicioAnim(c,0,i,r);c.passes=0;c.sel=0;if(fimCheck(c))return;proximo(c)}
function dAct(){
  var c=mg.c;if(!c)return;
  if(c.fase==='fim'){if(c.t>.6)dSai();return}
  if(c.vez!==0||c.fase==='abre')return;
  if(c.fase==='escolhe'){
    var jg=jogadas(c,c.m[0]).filter(function(j){return j.i===c.sel});
    if(!jg.length){c.msg='Essa pedra não encaixa.';return}
    if(jg.length>1){c.fase='lado';c.lado=jg[0].lado;c.msg='Em qual ponta? ◀ ▶ e E.';return}
    jogou(c,c.sel,jg[0].lado);return}
  if(c.fase==='lado'){jogou(c,c.sel,c.lado);return}
  if(c.fase==='compra'){c.m[0].push(c.monte.pop());c.msg='Você comprou uma pedra.';var jg2=jogadas(c,c.m[0]);
    if(jg2.length){c.fase='escolhe';c.sel=c.m[0].length-1}else if(!c.monte.length){c.fase='passa';c.d=1.6;c.msg='Acabou o monte e nada encaixa. Você passa.'}
    return}
}
function dSai(){
  var c=mg.c;
  if(c.ganhou){money+=c.premio;NT.domV=(NT.domV||0)+1;lembrar('domino1','Praça','Joguei dominó valendo dinheiro na praça. Ganhei o bolo. Os velhos jogam desde antes de a praça ter nome.')}
  else{NT.domD=(NT.domD||0)+1;lembrar('domino1','Praça','Joguei dominó valendo dinheiro na praça. Perdi a aposta. Os velhos jogam desde antes de a praça ter nome.')}
  mg={on:false};mgLimpa();clock+=PERIOD/12; // a partida leva 1 hora
  say((c.ganhou?'Ganhei '+fm(c.premio)+' no dominó (apostei '+fm(c.ap)+').':'Perdi '+fm(c.ap)+' no dominó.')+' Passou 1 hora. Agora: '+clockText()+'.',6);
}
function dStep(dt){
  var c=mg.c;if(!c)return;mg.t+=dt;c.t+=dt;
  if(c.anim){c.anim.t+=dt;if(c.anim.t>=c.anim.dur)c.anim=null}
  var K=keys,l=!!(K.ArrowLeft||K.a),r=!!(K.ArrowRight||K.d),dn=!!(K.ArrowDown||K.s);
  var el=l&&!c.k.l,er=r&&!c.k.r,ed=dn&&!c.k.d;c.k.l=l;c.k.r=r;c.k.d=dn;
  if(c.fase==='escolhe'){
    var n=c.m[0].length;if(c.sel>=n)c.sel=n-1;
    if(el)c.sel=(c.sel-1+n)%n;if(er)c.sel=(c.sel+1)%n;
    if(dn&&!l&&!r){c.des+=dt;if(c.des>=2){c.fase='fim';c.fim='desistiu';c.gan=[1];c.ganhou=false;c.t=0;c.msg='Você desistiu e perdeu a aposta.';c.des=0}}else c.des=0;
  }else if(c.fase==='lado'){
    var okE=!!plano(c,c.m[0][c.sel],'e'),okD=!!plano(c,c.m[0][c.sel],'d');
    if(el&&okE)c.lado='e';if(er&&okD)c.lado='d';if(ed){c.fase='escolhe';c.msg='Sua vez.'}
  }
  if(c.fase==='abre'){c.d-=dt;if(c.d<=0){var q=c.vez;
    if(q===0){var r0=coloca(c,0,c.abre[1],'d');inicioAnim(c,0,c.abre[1],r0);c.passes=0;c.msg='Você abriu o jogo.';if(!fimCheck(c))proximo(c)}
    else npcAgir(c)}}
  else if(c.fase==='npc'){c.d-=dt;if(c.d<=0){npcAgir(c);if(c.fase==='npc'&&c.d<=0)c.d=rnd(2,5)}}
  else if(c.fase==='passa'){c.d-=dt;if(c.d<=0){c.passes++;c.msg='Você passou.';if(!fimCheck(c))proximo(c)}}
}
// ---------- desenho: mesa de bar, feltro, pedras de marfim com sombra e brilho ----------
var PAD={0:[],1:[[1,1]],2:[[0,0],[2,2]],3:[[0,0],[1,1],[2,2]],4:[[0,0],[2,0],[0,2],[2,2]],5:[[0,0],[2,0],[1,1],[0,2],[2,2]],6:[[0,0],[2,0],[0,1],[2,1],[0,2],[2,2]]};
var GX=[1,4,7];
function pip(x,y){R('#14100c',x,y,2,2);R('#4a4036',x,y,1,1)}
function meia(ox,oy,n){var p=PAD[n];for(var i=0;i<p.length;i++)pip(ox+GX[p[i][0]],oy+GX[p[i][1]])}
function peca(x,y,a,b,vert,est,alfa){ // x,y = canto; vert: 10x20, senão 20x10
  x=Math.round(x);y=Math.round(y);var w=vert?TH:TW,h=vert?TW:TH;
  if(alfa!==undefined)g.globalAlpha=alfa;
  R('#00000055',x+2,y+2,w,h);R('#00000040',x+1,y+h,w+1,2);
  if(est==='sel')R('#ffe080',x-2,y-2,w+4,h+4);else if(est==='ok')R('#c8a030',x-1,y-1,w+2,h+2);
  R('#2a2218',x-1,y-1,w+2,h+2);
  R('#c8bc9c',x,y,w,h);R(est==='dim'?'#b0a890':'#ece4d0',x+1,y+1,w-2,h-2);
  R('#fffaf0',x+1,y+1,w-2,1);R('#fffaf0',x+1,y+1,1,h-2);R('#b8ac90',x+1,y+h-2,w-2,1);R('#b8ac90',x+w-2,y+1,1,h-2);
  if(vert){R('#7a6a48',x+2,y+h/2,w-4,1);R('#fffaf0',x+2,y+h/2+1,w-4,1);R('#c8a030',x+w/2-1,y+h/2-1,2,2);R('#fff0a0',x+w/2-1,y+h/2-1,1,1);meia(x,y,a);meia(x,y+h/2,b)}
  else{R('#7a6a48',x+w/2,y+2,1,h-4);R('#fffaf0',x+w/2+1,y+2,1,h-4);R('#c8a030',x+w/2-1,y+h/2-1,2,2);R('#fff0a0',x+w/2-1,y+h/2-1,1,1);meia(x,y,a);meia(x+w/2,y,b)}
  if(est==='dim'){g.globalAlpha=(alfa===undefined?1:alfa)*.35;R('#3a3226',x,y,w,h)}
  g.globalAlpha=1}
function verso(x,y,vert){ // pedra virada para baixo (preta, de costas)
  x=Math.round(x);y=Math.round(y);var w=vert?6:12,h=vert?12:6;
  R('#00000050',x+1,y+1,w,h);R('#0e0c0a',x-1,y-1,w+2,h+2);R('#2a2622',x,y,w,h);R('#4a443c',x,y,w,1);R('#4a443c',x,y,1,h);R('#1a1816',x,y+h-1,w,1);R('#1a1816',x+w-1,y,1,h)}
function fundoMesa(){
  R('#140c08',-4,-4,248,184);for(var i=0;i<24;i++)R(i%2?'#1c120c':'#180f0a',-4+i*11,-4,6,184);
  if(typeof luzS==='function')luzS(120,86,170,90,'#ffd890',.16);
  R('#1e0e06',2,10,236,154);R('#5a3218',4,12,232,150);R('#7a4a26',4,12,232,2);R('#3a1e0e',4,160,232,2);R('#6a3e1e',4,12,2,150);R('#2a1608',234,12,2,150);
  for(var i2=0;i2<16;i2++)R(i2%2?'#4a2a14':'#6a3e1e',8+((i2*61)%216),13+(i2%2)*145,14,1);
  R('#2a1608',8,16,224,142);
  R('#1f5a38',10,18,220,138);R('#2a6e46',14,22,212,130);R('#32805a',44,34,152,98);
  for(var i3=0;i3<60;i3++)R(i3%3?'#2a6e46':'#245e3c',12+((i3*37)%214),20+((i3*23)%132),3,1);
  g.globalAlpha=.22;R('#000',10,18,220,3);R('#000',10,153,220,3);R('#000',10,18,3,138);R('#000',227,18,3,138);g.globalAlpha=1;
  R('#2a6a42',150,60,5,1);R('#1a4e30',156,62,4,1);g.globalAlpha=.35;R('#0a2a18',88,128,10,1);g.globalAlpha=1;
}
function copoCerveja(x,y){R('#00000050',x-1,y+11,9,2);R('#c8e0e8',x,y,7,12);R('#e8a830',x+1,y+3,5,8);R('#f8e8a0',x+1,y+1,5,2);R('#ffffff',x+1,y+2,1,6);R('#a8c0c8',x+6,y+1,1,10)}
function cinzeiro(x,y,tt){R('#00000050',x,y+5,12,2);R('#6a6e76',x,y+1,12,5);R('#9aa0a8',x,y+1,12,1);R('#3a3d44',x+2,y+2,8,3);R('#d8d0b8',x+3,y+2,4,1);R('#e8c14a',x+3,y+2,1,1);R('#6a3a1c',x+8,y+3,2,1);
  g.globalAlpha=.28;for(var q=0;q<3;q++)R('#d0d0d0',x+3+Math.round(Math.sin(tt*1.6+q)*1.5),y-2-q*3,2,2);g.globalAlpha=1}
function dinheiro(x,y,n){
  for(var q=0;q<n;q++){var o=q%2?1:0;R('#00000040',x+o+1,y-q*2+2,14,6);R('#5a8a4a',x+o,y-q*2,14,6);R('#7aaa66',x+o,y-q*2,14,1);R('#3a6a30',x+o,y-q*2+5,14,1)}
  R('#e8e0c0',x+4,y-n*2+1,6,3);R('#3a6a30',x+6,y-n*2+2,2,1);R('#8a8e96',x+10,y+6,5,3);R('#c8ced6',x+10,y+6,5,1)}
function dDraw(){
  var c=mg.c;g.setTransform(1,0,0,1,0,0);VX0=-4;VX1=246;VY0=-4;VY1=180;
  fundoMesa();
  var tt=mg.t,pens=c.fase==='npc'||(c.fase==='abre'&&c.vez!==0);
  // adversários sentados, com as pedras em pé na frente deles
  for(var q=1;q<=2;q++){var n=c.m[q].length,px=q===1?64:176,ativo=c.vez===q&&c.fase!=='fim',pn=pens&&c.vez===q;
    mgTx(NOMES[q]+'  '+(n?n:'—')+(pn?'  '+'.'.repeat(1+Math.floor(tt*2)%3):''),px,12,ativo?'#ffe080':'#e8e0d0','center',7);
    var sp=7,tot=n*sp,x0=q===1?Math.max(12,Math.round(px-tot/2)):Math.min(228-tot,Math.round(px-tot/2));
    var hv=pn?Math.floor(tt*1.4)%Math.max(1,n):-1;
    for(var k=0;k<n;k++)verso(x0+k*sp,20-(k===hv?2:0),true)}
  // monte (pedras viradas, espalhadas)
  var nm=c.monte.length;mgTx('Monte '+nm,120,12,'#d8d0b8','center',7);
  for(var k2=0;k2<nm;k2++){var jx=104+((k2*13)%27)-((k2%3)*2),jy=18+((k2*7)%9);verso(jx,jy,k2%2===0)}
  // fileira única de pedras
  var G=c.geo;
  if(!G.length)mgTx('Mesa vazia',120,72,'#cfe8cf','center',8);
  for(var j=0;j<G.length;j++){var o=G[j];if(c.anim&&c.anim.rec===o)continue;peca(o.x,o.y,o.a,o.b,o.vert,'n')}
  if(c.anim){var an=c.anim,f=Math.min(1,an.t/an.dur),e2=1-(1-f)*(1-f),o2=an.rec,ax=an.de[0]+(o2.x-an.de[0])*e2,ay=an.de[1]+(o2.y-an.de[1])*e2-Math.sin(f*Math.PI)*8;
    peca(ax,ay,o2.a,o2.b,o2.vert,'n')}
  // pontas abertas e, na sua vez, a sombra de onde a pedra escolhida vai entrar
  var p=pontas(c);
  if(p){
    var pis=Math.floor(tt*3)%2===0,marca=function(e,num,forte){var s=e.d==='E'?1:-1;R('#ffe080',e.x+(s>0?1:-3),e.y-6,2,12);if(forte||pis)mgTx(String(num),e.x+s*6,e.y-16,'#ffe080','center',8)};
    marca(c.fe,p[0],c.fase==='lado'&&c.lado==='e');marca(c.fd,p[1],c.fase==='lado'&&c.lado==='d');
    if(c.vez===0&&(c.fase==='escolhe'||c.fase==='lado')&&c.m[0][c.sel]){
      var tl=c.m[0][c.sel],ls=c.fase==='lado'?[c.lado]:['e','d'];
      for(var z=0;z<ls.length;z++){var pl=plano(c,tl,ls[z]);if(!pl)continue;var o3=pl.rec;
        peca(o3.x,o3.y,o3.a,o3.b,o3.vert,'ok',.45+.2*Math.sin(tt*6));
        if(pl.vira&&c.fase==='lado')mgTx(pl.vira==='baixo'?'▼ a fileira desce':'▲ a fileira sobe',120,38,'#ffe080','center',7)}}
  }
  // sua mão
  var h=c.m[0],n0=h.length,jg=jogadas(c,h),ok={};
  for(var z2=0;z2<jg.length;z2++)ok[jg[z2].i]=1;
  var meu=c.vez===0&&(c.fase==='escolhe'||c.fase==='lado'||c.fase==='compra');
  mgTx('Você  '+n0,14,112,c.vez===0&&c.fase!=='fim'?'#ffe080':'#e8e0d0','left',8);
  for(var m=0;m<n0;m++){var sel=meu&&m===c.sel&&(c.fase==='escolhe'||c.fase==='lado'),est=sel?'sel':(meu&&ok[m]?'ok':(meu?'dim':'n'));
    peca(handX(c,m),sel?118:123,h[m][0],h[m][1],true,est)}
  // bolo, copo e cinzeiro
  dinheiro(204,136,3);mgTx('Bolo '+fm(c.ap*3),212,122,'#ffd890','center',6);
  copoCerveja(16,126);cinzeiro(38,140,tt);
  // mensagens
  var pad=!!(window.padLigado&&padLigado()),bt=pad?'A':'E';
  mgTx(c.msg,120,153,c.fase==='fim'?(c.ganhou?'#8aff9a':'#ff8a8a'):'#ffffff','center',8);
  if(c.fase==='escolhe'){var mine=jg.filter(function(j2){return j2.i===c.sel}),pl2=mine.length?plano(c,c.m[0][c.sel],mine[0].lado):null;
    mgTx((pl2&&pl2.vira?(pl2.vira==='baixo'?'A fileira vai descer · ':'A fileira vai subir · '):'◀ ▶ escolhe a pedra · ')+bt+' joga',120,164,'#d8d0b8','center',7)}
  else if(c.fase==='lado')mgTx('◀ ▶ escolhe a ponta · '+bt+' confirma · ↓ volta',120,164,'#d8d0b8','center',7);
  else if(c.fase==='compra')mgTx(bt+' compra do monte',120,164,'#d8d0b8','center',7);
  else if(c.fase==='fim')mgTx(bt+' para sair',120,164,'#d8d0b8','center',7);
  if(c.fase==='escolhe'&&c.des>0)mgTx('Desistindo... perde a aposta',120,173,'#ff8a8a','center',7);
  else if(c.fase==='escolhe')mgTx('Segure ↓ por 2s para desistir',120,173,'#7a7060','center',6);
}
MINI.jogos.domino={act:dAct,step:dStep,draw:dDraw};
window.DOMINO_T={monta:monta,jogadas:jogadas,coloca:coloca,comeca:comeca,pts:pts,dStep:dStep,dAct:dAct,plano:plano};
// ---------- painel de aposta (conversa com os velhos da mesa) ----------
function render(){
  var h='<div class="it"><b>Dominó · mesa da praça</b><span>'+(money<500?'Você precisa de pelo menos R$5,00 para sentar.':'"Senta aí! São três jogadores, sete pedras cada e sete no monte. Quem bater leva o bolo."')+'</span></div>';
  h+='<div class="it"><span>Aposta (cada um dos três põe o mesmo valor)</span></div><div class="it">';
  APOSTAS.forEach(function(a){h+='<button class="b" data-j="dom_a_'+a+'"'+(aposta===a?' style="outline:2px solid #e8c14a"':'')+(money<a?' disabled':'')+'>'+fm(a)+'</button>'});
  h+='</div><div class="it"><span>Mané e Alfredo jogam contra você. Se bater, leva '+fm(aposta*3)+'. Se perder, perde '+fm(aposta)+'. Se o jogo fechar, ganha quem tiver menos pontos.</span></div>';
  h+='<div class="it"><button class="b" data-j="dom_go"'+(money<aposta?' disabled':'')+'>Jogar</button><button class="b" data-j="dom_fala">Só conversar</button><button class="b" data-x="1">Sair</button></div>';
  $('bag').innerHTML=h}
function abre(){aposta=Math.min(aposta,Math.max(500,Math.floor(money/500)*500))||500;bagMode='dom';bagOpen=true;$('bag').hidden=false;$('mm').hidden=true;ui=true;render()}
function fecha(){bagOpen=false;$('bag').hidden=true;$('mm').hidden=true;ui=false}
EXTR.dom=render;
EXTH.dom=function(j){
  var a=j.split('_'),op=a[1];
  if(op==='a'){var v=+a[2];if(APOSTAS.indexOf(v)>=0&&money>=v)aposta=v;return render()}
  if(op==='go'){if(money<aposta)return;fecha();window.dominoIniciar(aposta);return}
  if(op==='fala'){fecha();var L=[['Mané','Dobrou a esquina e ainda quer jogar? Senta aí, rapaz.'],['Alfredo','Aqui a gente joga desde antes da praça ter nome.'],['Mané','Cuidado com o bêbado do banco. Ele já foi bom de bola.'],['Alfredo','Carroça de seis abre o jogo. Tá na regra, não adianta chorar.']];talk([L[Math.floor(Math.random()*L.length)]])}
};
window.dominoAbrir=abre;
})();
