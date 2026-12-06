// ================= DESISTIR DE QUALQUER MINIGAME: Esc (no celular, o botão Menu) =================
// Primeiro Esc avisa; o segundo (dentro de 3 s) desiste. Desistir = sem pagamento, sem gastar tempo e sem consumir o "uma vez por dia".
(function(){
'use strict';
var ult=null,arma=0,msg=0;
function sai(){
  var m=mg;
  try{mgLimpa()}catch(e){}
  mg={on:false};
  try{ui=false}catch(e){}
  try{if(typeof keys==='object')for(var k in keys)keys[k]=false}catch(e){}
  if(m&&m.cap&&m.pos){P.x=m.pos[0];P.y=m.pos[1]} // captura: volta para onde estava
  else if(ult&&ult.sc===sc){P.x=ult.x;P.y=ult.y}
  else if(ult){go(ult.sc,ult.x,ult.y)}
  arma=0;
  say('Desisti.',2.5);
}
window.alcMgSair=sai;sai.zera=function(){arma=0};
window.addEventListener('keydown',function(e){
  if(e.key!=='Escape'||!mg||!mg.on)return;
  e.stopImmediatePropagation();e.preventDefault();
  if(window.alcIntroOn||P.dead)return;
  if(mg.tur){sai();return} // tutorial: sai direto
  if(arma>0){sai();return}
  arma=3;say('Esc de novo para desistir do minigame (sem pagamento).',3);
},true);
var up=update;update=function(dt){
  var r=up.apply(this,arguments);
  try{
    if(arma>0)arma-=dt;
    if(!mg.on&&!window.pausa&&!dlg&&!ui)ult={sc:sc,x:P.x,y:P.y}; // onde o jogador estava antes de entrar num minigame
  }catch(e){}
  return r;
};
var dr=draw;draw=function(){
  var r=dr.apply(this,arguments);
  try{
    if(mg&&mg.on&&!mg.tur){
      g.save();g.setTransform(1,0,0,1,0,0);g.font='6px monospace';g.textAlign='left';
      g.globalAlpha=.8;g.fillStyle='#000';g.fillText('Esc: desistir',3,175);g.fillStyle=arma>0?'#e8c14a':'#9a9484';g.fillText('Esc: desistir',2,174);
      g.restore();
    }
  }catch(e){}
  return r;
};
})();
