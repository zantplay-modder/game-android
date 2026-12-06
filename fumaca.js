// ================= FUMAÇA DO CIGARRO =================
// Ao fumar, sai fumaça da boca por ~2 s. Se fumou pela mochila, ao fechá-la o jogador fica parado 2 s soltando a fumaça
// (não importa quantos cigarros foram fumados). Fumar de novo só renova os 2 s, não soma.
(function(){
'use strict';
var FU={em:0,parado:0,bolsa:false,p:[]};
var f0=fumar;
fumar=function(){
  var r=f0.apply(this,arguments);
  FU.em=2.2;
  if(bagOpen)FU.bolsa=true;else FU.parado=0;
  return r;
};
function puff(){
  var fx=(typeof pFace==='object'&&pFace&&pFace.x)?(pFace.x>0?1:-1):0,costas=typeof pFace==='object'&&pFace&&pFace.y<0&&!fx;
  FU.p.push({x:P.x+fx*3+(Math.random()-.5)*2,y:P.y-(costas?17:12),vx:fx*(6+Math.random()*8)+(Math.random()-.5)*5,vy:-(3+Math.random()*5),t:0,l:1.1+Math.random()*.9,r:1.6+Math.random()*1.4});
}
var u0=update,acc=0;
update=function(dt){
  // pela mochila: ao fechá-la, começa a pausa de 2 s
  if(FU.bolsa&&!bagOpen&&!ui){FU.bolsa=false;FU.parado=2;FU.em=Math.max(FU.em,2)}
  else if(FU.bolsa&&!bagOpen)FU.bolsa=false;
  var seguro=!(dlg||cut.on||mg.on||P.dead||(viagem));
  if(!ui&&seguro){
    if(FU.em>0){FU.em-=dt;acc+=dt;while(acc>.09){acc-=.09;puff()}}
    if(FU.parado>0)FU.parado-=dt;
  }
  for(var i=FU.p.length-1;i>=0;i--){var q=FU.p[i];q.t+=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vx*=.985;q.r+=dt*1.6;if(q.t>=q.l)FU.p.splice(i,1)}
  if(FU.parado>0&&!ui){
    var salvo={};for(var k in keys){if(keys[k]){salvo[k]=true;keys[k]=false}}
    try{return u0.apply(this,arguments)}finally{for(var k2 in salvo)keys[k2]=true}
  }
  return u0.apply(this,arguments);
};
var a0=act;
act=function(){if(FU.parado>0)return;return a0.apply(this,arguments)};
var ds=drawSparks;
drawSparks=function(){
  ds.apply(this,arguments);
  for(var i=0;i<FU.p.length;i++){
    var q=FU.p[i],k=q.t/q.l;g.globalAlpha=Math.max(0,.85*(1-k));
    var s=Math.max(1,Math.round(q.r));R(k<.5?'#e4e2e8':'#b8b4c0',Math.round(q.x-s/2),Math.round(q.y-s/2),s,s);
  }
  g.globalAlpha=1;
};
window.FUMACA=FU;
})();
