// ================= BEBER COM O TORPOR CHEIO: AVISO, DESCONTROLE E APAGÃO =================
// 1) Beber com o torpor acima de 95 e a dose chegar a 100: o jogo avisa que não é boa ideia beber mais (o torpor chega a 100).
// 2) Se o jogador insistir e beber com o torpor em 100: ~5 s em que o efeito do álcool aumenta, a tela balança e escurece
//    devagar, e ele desmaia: a tela fica preta e ele acorda no dia seguinte (no mesmo lugar; dentro de um interior, do lado de fora),
//    com 25 pontos a menos de vida. Cigarro não conta.
(function(){
'use strict';
if(typeof beber!=='function'||typeof update!=='function'||typeof go!=='function')return;
var PERDA=25,FORA=.9,PRETO=.7,DENTRO=1.1,CAMBALEIA=5,A={est:'',t:0,msg:'',avisou:false,pend:0,dir:null,dt:0},ov=null,bl=null,cv0=null,aliv0=undefined;
function overlay(){
  if(ov)return ov;
  var w=document.getElementById('c').parentNode,m=document.getElementById('msg');
  ov=document.createElement('div');ov.id='apagao';
  ov.style.cssText='position:absolute;inset:0;background:#000;opacity:0;pointer-events:none;z-index:1';
  bl=document.createElement('div');bl.id='apagaoB';
  bl.style.cssText='position:absolute;inset:0;pointer-events:none;z-index:1;backdrop-filter:blur(0px);-webkit-backdrop-filter:blur(0px)';
  w.insertBefore(bl,m);w.insertBefore(ov,m);if(m)m.style.zIndex=2;
  return ov;
}
function op(v){overlay().style.opacity=String(Math.max(0,Math.min(1,v)))}
// para onde ir: quem está num interior é levado para a rua pela própria saída do lugar
function saidaDe(){
  var lista=(typeof OBS==='object'&&OBS[sc])||[],dest=null,g0=go,i,o;
  for(i=0;i<lista.length&&!dest;i++){
    o=lista[i];if(!(o.y>=156)||typeof o.f!=='function')continue;
    go=function(s,x,y){dest=[s,x,y]};
    try{o.f()}catch(e){}finally{go=g0}
  }
  if(!dest||RUAS.indexOf(dest[0])<0){
    var h=window.aluguelFora&&aluguelFora();
    dest=h||['city',344,70];
  }
  return dest;
}
// moradia com aluguel ativo em que o jogador está agora (ou null)
function casaAtiva(){
  try{return alcAluguel.lista().filter(function(h){return h.cenas.indexOf(sc)>=0&&!h.st.despejado})[0]||null}catch(e){return null}
}
function apaga(preta){
  if((A.est&&A.est!=='cambaleia')||P.dead)return;
  A.est='fora';A.t=0;
  A.casa=casaAtiva();
  ui=true;
  try{if(bagOpen)toggleBag()}catch(e){}
  bagOpen=false;try{$('bag').hidden=true;$('mm').hidden=true}catch(e){}
  dlg=null;anim=null;lift=0;
  try{if(window.alcDanca&&alcDanca.on)alcDanca.para()}catch(e){}
  try{carro.v=0}catch(e){}
  if(preta){limpaEfeitos0();op(1);acorda()}
}
function limpaEfeitos0(){var c=document.getElementById('c');c.style.rotate=c.style.translate=c.style.scale='';c.parentNode.style.overflow='';if(bl)bl.style.backdropFilter=bl.style.webkitBackdropFilter='';if(aliv0!==undefined){window.alcAlivio=aliv0;aliv0=undefined}}
function acorda(){
  // passa a noite (até as 6h do dia seguinte), como dormir, mas sem curar
  var dh=(6-hora()+24)%24;if(dh<.01)dh+=24;
  var total=dh*PERIOD/12,el=0;
  while(el<total){
    if(etanol>0){etanol=Math.max(0,etanol-1);P.L=100}else P.L-=PACE.L*SONO.fator*suave();
    P.F-=(P.L<=0?PACE.F0:P.L>35?PACE.Fn:PACE.Fh)*SONO.fatorF;clock+=1;el++;
    if(P.L<=0||P.F<=0)break;
  }
  P.L=Math.max(0,P.L);P.F=Math.max(0,P.F);H.length=0;
  P.V=Math.max(1,P.V-PERDA);
  A.msg='Você bebeu demais.';
  var h=A.casa;A.casa=null;
  if(h){
    // dentro de uma casa com aluguel ativo: acorda na mesma casa, a menos que o aluguel tenha vencido durante o apagão
    if(h.st.due!=null&&day()>h.st.due){
      h.st.despejado=true; // fica fora da MESMA casa, mesmo que haja outra ativa em dia
      var f=h.u?h.u.fora:['city',344,70];
      try{window.__alugueLiberado=true;go(f[0],f[1],f[2])}finally{window.__alugueLiberado=false}
      A.msg='Você bebeu demais. O aluguel venceu enquanto isso: '+(h.u?'despejado do '+h.nome:'despejado')+'.';
    }
  }else if(RUAS.indexOf(sc)<0){
    var d=saidaDe();
    try{caloteOk=true;cesta={};fcesta={};ttCart={}}catch(e){}
    go(d[0],d[1],d[2]);
    try{caloteOk=false}catch(e){}
  }
  A.est='preto';A.t=0;
}
var ub=beber;
beber=function(k,base){
  var pre=P.L,cheio=pre>=100,r=ub.apply(this,arguments);
  if(A.est||P.dead)return r;
  if(cheio||(pre>95&&pre+r>=100)){        // torpor acima de 95 e a dose enche (ou já está cheio)
    if(A.avisou)cambaleia();               // insistiu: perde o controle e desmaia
    else{A.avisou=true;A.pend=.15}         // aviso (aparece depois da fala da bebida)
  }
  return r;
};
function cambaleia(){
  if(typeof dirigindo!=='undefined'&&dirigindo)return apaga(); // no volante: apaga na hora
  A.est='cambaleia';A.t=0;
  A.pend2=.15; // a fala vem depois da fala da bebida
}
// efeitos: a tela balança (rotate/translate/scale não mexem no transform e no filter que o jogo já usa),
// o álcool pesa mais (tontoK x até 2,5) e a tela vai desfocando e escurecendo devagar
function efeitos(k){
  var c=document.getElementById('c');overlay();
  var e=k*k*(3-2*k); // suaviza
  c.style.rotate=(Math.sin(t*1.5)*(.8+3.2*e)).toFixed(2)+'deg';
  c.style.translate=(Math.sin(t*1.1)*(1+6*e)).toFixed(1)+'px '+(Math.cos(t*1.7)*(1+4*e)).toFixed(1)+'px';
  c.style.scale=(1+.14*e).toFixed(3); // cresce o bastante para a inclinação nunca mostrar a borda
  c.parentNode.style.overflow='hidden'; // a tela balança só por dentro do quadrado, sem vazar para fora
  bl.style.backdropFilter=bl.style.webkitBackdropFilter='blur('+(3.5*e).toFixed(2)+'px)';
  op(Math.max(0,(k-.2)/.8));
  if(aliv0===undefined)aliv0=window.alcAlivio;
  window.alcAlivio=(aliv0||1)*(1+1.5*e);
}
function limpaEfeitos(){
  var c=document.getElementById('c');
  c.style.rotate=c.style.translate=c.style.scale='';c.parentNode.style.overflow='';
  if(bl)bl.style.backdropFilter=bl.style.webkitBackdropFilter='';
  if(aliv0!==undefined){window.alcAlivio=aliv0;aliv0=undefined}
}
var up=update;
update=function(dt){
  if(P.L<90)A.avisou=false;
  if(A.pend2>0){A.pend2-=dt;if(A.pend2<=0)say('Tudo gira. A vista começa a escurecer.',4)}
  if(A.pend>0){A.pend-=dt;if(A.pend<=0&&!A.est){
    try{if(bagOpen&&bagMode==='bag')toggleBag()}catch(e){} // bebeu demais pela mochila: fecha a mochila e avisa
    say('Beber mais agora não é uma boa ideia.',5)}}
  if(A.est==='cambaleia'){
    A.t+=dt;
    if(P.dead){limpaEfeitos();op(0);A.est='';return up.apply(this,arguments)}
    try{if(bagOpen)toggleBag()}catch(e){}
    if(A.t>=CAMBALEIA){apaga(true);return}
    efeitos(A.t/CAMBALEIA);
    return up.apply(this,arguments); // o jogador ainda controla o personagem
  }
  if(A.est){
    A.t+=dt;
    if(A.est==='fora'){op(A.t/FORA);if(A.t>=FORA){acorda()}}
    else if(A.est==='preto'){op(1);if(A.t>=PRETO){A.est='dentro';A.t=0;say(A.msg||'Você bebeu demais.',A.msg&&A.msg.length>20?9:6)}}
    else if(A.est==='dentro'){op(1-A.t/DENTRO);if(A.t>=DENTRO){op(0);A.est='';ui=false}}
    return;
  }
  return up.apply(this,arguments);
};
try{overlay()}catch(e){}
window.superdose={limpa:limpaEfeitos,estado:function(){return A.est},perda:PERDA,avisou:function(){return A.avisou},dur:CAMBALEIA};
})();
