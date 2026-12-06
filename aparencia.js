// Aparência do jogador: ÚNICO lugar com as cores da roupa dele. Todo desenho do jogador (andando, deitado, dançando, golpe, cenas, minigames) lê daqui.
// A roupa escolhida fica em NT.roupa ({j:jaqueta, c:calça}) e vai junto com o save. Só visual: nada aqui mexe em polícia, honra ou combate.
(function(){
'use strict';
// Peças de fábrica (as cores originais do jogo, exatamente como eram escritas nos desenhos).
var PADRAO={
  jaqueta:{J:'#4d5a42',JL:'#64735a',JS:'#3a4432',JS2:'#3d4a34',JZ:'#2f3828',JG:'#8a8478'}, // corpo, luz, sombra, sombra das cenas, zíper, gola
  calca:{C:'#2a2f3a',CS:'#1e222b'} // calça e sombra dela
};
function sh(hex,f){var n=parseInt(hex.slice(1),16),r=Math.min(255,Math.round((n>>16&255)*f)),g=Math.min(255,Math.round((n>>8&255)*f)),b=Math.min(255,Math.round((n&255)*f));return '#'+((1<<24)|(r<<16)|(g<<8)|b).toString(16).slice(1)}
// Catálogo (o brechó vai vender estas peças). 'padrao' é a roupa de fábrica e todo jogador já tem.
var JAQUETAS={
  padrao:{nome:'Jaqueta verde gasta',cor:PADRAO.jaqueta},
  azul:{nome:'Jaqueta azul',cor:fazJ('#3a5a8a')},
  vermelha:{nome:'Jaqueta vermelha',cor:fazJ('#a8323e')},
  terno:{nome:'Blusa de terno preta',terno:true,cor:{J:'#1c1c24',JL:'#34343f',JS:'#101016',JS2:'#14141a',JZ:'#101016',JG:'#e8e4da'}}
};
var CALCAS={
  padrao:{nome:'Calça azul-escura gasta',cor:PADRAO.calca},
  azul:{nome:'Calça azul',cor:fazC('#3a5a8a')},
  vermelha:{nome:'Calça vermelha',cor:fazC('#8a2a34')},
  preta:{nome:'Calça preta de terno',cor:fazC('#16161c')}
};
function fazJ(b){return {J:b,JL:sh(b,1.27),JS:sh(b,.75),JS2:sh(b,.8),JZ:sh(b,.62),JG:'#8a8478'}}
function fazC(b){return {C:b,CS:sh(b,.72)}}
// AP: as cores EM USO agora. Objeto único e mutável: os desenhos leem AP.J, AP.C... a cada quadro.
var AP=window.AP||(window.AP={terno:false,peito:function(){}}),atual=''; // o objeto nasce na página principal; aqui só é preenchido
function escolhe(j,c){
  if(!JAQUETAS[j])j='padrao';if(!CALCAS[c])c='padrao';
  var cj=JAQUETAS[j].cor,cc=CALCAS[c].cor,k;
  for(k in cj)AP[k]=cj[k];for(k in cc)AP[k]=cc[k];
  AP.terno=!!JAQUETAS[j].terno;atual=j+'|'+c;
}
escolhe('padrao','padrao');
// Gola, camisa e gravata do terno, desenhados por cima do tronco (x,y,l,a = caixa do tronco, de frente).
AP.peito=function(x,y,w,h){
  var cx=x+Math.floor(w/2),n=Math.max(2,Math.round(h/3)),i;
  for(i=0;i<h&&i<Math.max(n+1,3);i++){if(i<n)R('#e8e4da',cx-2,y+i,4,1);else R('#e8e4da',cx-1,y+i,2,1)}
  for(i=0;i<3&&i<h-1;i++){R(AP.JL,cx-3,y+i,1,1);R(AP.JL,cx+2,y+i,1,1)}
  if(h>=4)R('#8a1c2c',cx-1,y+1,2,h-1);R('#b02838',cx-1,y+1,1,h-1);
};
// A roupa escolhida mora em NT.roupa (vai no save); confere a cada quadro desenhado, então vale para jogo novo, carregado ou troca pelo painel.
function sync(){try{var r=(typeof NT==='object'&&NT&&NT.roupa)||null,j=r?r.j:'padrao',c=r?r.c:'padrao';if(j+'|'+c!==atual)escolhe(j,c)}catch(e){}} // nunca deixa um erro daqui chegar ao desenho
// ---- o que o jogador tem (vai no save, em NT.roupa.tem). As peças de fábrica são sempre dele; as compradas nunca somem (não podem ser roubadas nem vendidas). ----
function rr(){
  if(typeof NT!=='object'||!NT)return null;
  var r=NT.roupa||(NT.roupa={j:'padrao',c:'padrao'});
  if(!JAQUETAS[r.j])r.j='padrao';if(!CALCAS[r.c])r.c='padrao';
  if(!r.tem)r.tem={j:['padrao'],c:['padrao']};
  if(r.tem.j.indexOf('padrao')<0)r.tem.j.unshift('padrao');if(r.tem.c.indexOf('padrao')<0)r.tem.c.unshift('padrao');
  if(r.tem.j.indexOf(r.j)<0)r.tem.j.push(r.j);if(r.tem.c.indexOf(r.c)<0)r.tem.c.push(r.c); // save antigo ou painel: o que está vestido já é dele
  return r;
}
function cat(t){return t==='j'?JAQUETAS:CALCAS}
function tem(t,id){var r=rr();return !!r&&cat(t)[id]&&r.tem[t].indexOf(id)>=0}
function da(t,id){var r=rr();if(!r||!cat(t)[id]||r.tem[t].indexOf(id)>=0)return false;r.tem[t].push(id);return true} // true = peça nova
function veste(j,c){ // só veste o que já tem
  var r=rr();if(!r)return false;var feito=false;
  if(j&&tem('j',j)){r.j=j;feito=true}
  if(c&&tem('c',c)){r.c=c;feito=true}
  sync();return feito;
}
// Seção "Roupas" da aba Mochila > Equipamentos (a aba chama isto se o arquivo existir).
function equipHtml(){
  var r=rr();if(!r)return '';
  var h='<div class="row"><span class="g">Roupas</span><span class="d">só visual · não mudam nada no jogo</span></div>';
  [['j','Jaqueta'],['c','Calça']].forEach(function(q){
    var t=q[0],C=cat(t);
    h+='<div class="row"><span class="d">'+q[1]+'</span></div>';
    Object.keys(C).filter(function(id){return r.tem[t].indexOf(id)>=0}).forEach(function(id){
      var cor=t==='j'?C[id].cor.J:C[id].cor.C,vest=r[t]===id;
      h+='<div class="row"><span style="display:inline-block;width:14px;height:14px;background:'+cor+';border:2px solid #8a8092;box-sizing:border-box;flex:0 0 14px"></span><span class="g">'+C[id].nome+'</span>'+(vest?'<span class="d">vestida</span>':'<button class="b" data-j="rop_'+t+'_'+id+'">Vestir</button>')+'</div>';
    });
  });
  return h;
}
document.addEventListener('DOMContentLoaded',function(){ // o botão "Vestir" (data-j="rop_j_azul"); EXTH nasce em outro arquivo, então se liga depois que todos carregaram
  if(window.EXTH)EXTH.rop=function(j){var q=j.split('_');if(veste(q[1]==='j'?q[2]:null,q[1]==='c'?q[2]:null)&&typeof renderBag==='function')renderBag()};
});
// novo jogo (reset) zera o NT, mas as cores em uso ficavam as do jogo anterior até o primeiro quadro do jogo: a cutscene inicial vestia o terno do save antigo. Confere já no reset.
var rs=window.reset;
if(typeof rs==='function')window.reset=reset=function(){var r=rs.apply(this,arguments);sync();return r};
var dr=window.draw;
if(typeof dr==='function')window.draw=draw=function(){sync();return dr.apply(this,arguments)};
function ternoCompleto(){var r=rr();return !!r&&r.j==='terno'&&r.c==='preta'} // blusa de terno + calça preta, vestidas juntas
function ternoParcial(){var r=rr();return !!r&&((r.j==='terno')!==(r.c==='preta'))} // só uma das duas peças vestida
window.APAR={ternoParcial:ternoParcial,ternoCompleto:ternoCompleto,padrao:PADRAO,jaquetas:JAQUETAS,calcas:CALCAS,escolhe:escolhe,veste:veste,tem:tem,da:da,equipHtml:equipHtml,lista:rr,sync:sync,aplica:function(){escolhe('padrao','padrao')}};
})();
