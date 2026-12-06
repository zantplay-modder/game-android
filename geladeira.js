// ================= GELADEIRA DAS CASAS =================
// Vale para as geladeiras da Casa do Centro, da Casa de Tijolo, do Apartamento 12 e da Casa da Roça.
// Regras: só guarda comida (item que recupera fome); 1 unidade de cada tipo por vez; cada unidade rende 2 mordidas
// (cada mordida dá metade do efeito da comida inteira); depois da primeira mordida não dá mais para tirar da geladeira ("vai estragar").
// Comida roubada guardada aqui não é apreendida pela polícia (sai da lista de produto de roubo e, fora da mochila, ninguém confisca).
// Estado no save: NT.gel = { <casa>: { <item>: {u: mordidas que restam (2 ou 1)} } }.
(function(){
'use strict';
var NOME={ini:'Casa do Centro',ap12:'Apartamento 12',barraco:'Casa de Tijolo',roca:'Casa da Roça',favB:'Casa do Beco'};
var EXCL={sete_suco:1,sete_refri:1}; // bebidas que só dão um tiquinho de fome: não contam como comida
var msg='';
function casa(){return sc==='room'?'ini':sc==='aptor'?'ap12':sc==='barraco'?'barraco':sc==='casaP'?'roca':sc==='favB'?'favB':null}
function G(){if(!NT.gel)NT.gel={};return NT.gel}
function F(h){var g=G();return g[h]||(g[h]={})}
// comida = item que recupera fome (lê o efeito do item) e não é bebida alcoólica, cigarro nem tesouro
function ehComida(k){
  var it=ITEMS[k];if(!it||typeof it.use!=='function'||it.tesouro||EXCL[k])return false;
  var s=String(it.use);
  return /P\.F\s*=\s*Math\.min\(100,\s*P\.F\s*\+/.test(s)&&!/P\.L|beber|fumar/.test(s);
}
// o que já estava guardado na geladeira velha da Casa da Roça (antes valia qualquer item): comida vira 1 unidade, o resto volta para a mochila
function migra(){
  if(typeof CASAP==='undefined'||!CASAP||CASAP.gelMig)return;
  var d=CASAP.dep;CASAP.gelMig=1;if(!d)return;
  Object.keys(d).forEach(function(k){
    var q=d[k]|0;
    if(q>0&&ehComida(k)&&!F('roca')[k]){F('roca')[k]={u:2};q--}
    if(q>0)pack[k]=(pack[k]|0)+q;
    delete d[k];
  });
}
function abrir(){
  var h=casa();if(!h||dlg||P.dead||anim)return;
  if(h==='roca')migra();
  msg='';bagMode='gel';bagOpen=true;$('bag').hidden=false;$('mm').hidden=true;ui=true;render();
}
function render(){
  var h=casa();if(!h){return}
  var g=F(h),dentro=Object.keys(g).filter(function(k){return g[k]&&g[k].u>0&&ITEMS[k]}),H='';
  H+='<div class="it"><b>Geladeira · '+NOME[h]+'</b><span>Só comida. Uma de cada tipo, e cada uma rende duas mordidas.</span></div>';
  if(msg)H+='<div class="it"><span style="color:#ffd890">'+msg+'</span></div>';
  if(window.items&&items.fridge>0)H+='<div class="it"><span>Um pedaço de pão duro, esquecido no fundo.</span><button class="b" data-j="gel_duro">Comer</button></div>';
  H+='<div class="it"><b>Na geladeira</b></div>';
  if(!dentro.length)H+='<div class="it"><span>Vazia.</span></div>';
  dentro.forEach(function(k){
    var u=g[k].u;
    H+='<div class="it">'+ico(k,24)+'<span>'+ITEMS[k].n+(u>=2?' · inteira':' · mordida (metade)')+'</span><button class="b" data-j="gel_m_'+k+'">Dar uma mordida</button>'
      +(u>=2?'<button class="b" data-j="gel_r_'+k+'">Retirar</button>':'<button class="b" data-j="gel_r_'+k+'" style="opacity:.5">Retirar</button>')+'</div>';
    if(u<2)H+='<div class="it"><span style="opacity:.7">Já foi mordida: se tirar da geladeira, vai estragar.</span></div>';
  });
  var mochila=Object.keys(pack).filter(function(k){return pack[k]>0&&ehComida(k)});
  H+='<div class="it"><b>Comida na mochila</b></div>';
  if(!mochila.length)H+='<div class="it"><span>Nenhuma comida para guardar.</span></div>';
  mochila.forEach(function(k){
    H+='<div class="it">'+ico(k,24)+'<span>'+ITEMS[k].n+' ×'+pack[k]+'</span>'
      +(g[k]&&g[k].u>0?'<span style="opacity:.7">Já tem na geladeira</span>':'<button class="b" data-j="gel_g_'+k+'">Guardar 1</button>')+'</div>';
  });
  H+='<div class="it"><button class="b" data-x="1">Fechar</button></div>';
  $('bag').innerHTML=H;
}
function mordida(h,k){
  var g=F(h),e=g[k];if(!e||!(e.u>0))return;
  if(P.F>=99.5){msg='Estou sem fome. Não vou gastar a comida à toa.';return}
  var F0=P.F,V0=P.V;
  try{ITEMS[k].use()}catch(x){}
  P.F=F0+(P.F-F0)/2;P.V=V0+(P.V-V0)/2; // uma mordida = metade do efeito
  e.u--;
  if(e.u<=0){delete g[k];msg='Terminei: '+ITEMS[k].n.toLowerCase()+' acabou.'}
  else msg='Dei uma mordida em '+ITEMS[k].n.toLowerCase()+'. Sobrou metade.';
  say(msg,3);
}
function retirar(h,k){
  var g=F(h),e=g[k];if(!e||!(e.u>0))return;
  if(e.u<2){msg='Já foi mordida: se eu tirar da geladeira, vai estragar.';return}
  delete g[k];pack[k]=(pack[k]|0)+1;msg='Peguei '+ITEMS[k].n.toLowerCase()+' de volta.';
}
function guardar(h,k){
  if(!ehComida(k)||!(pack[k]>0))return;
  var g=F(h);if(g[k]&&g[k].u>0){msg='Já tem um desses na geladeira.';return}
  pack[k]--;g[k]={u:2};
  // comida roubada guardada na geladeira deixa de ser "produto de roubo" (a polícia só confisca o que está na mochila)
  if(NT.butim&&NT.butim[k]>0)NT.butim[k]--;
  msg='Guardei '+ITEMS[k].n.toLowerCase()+' na geladeira.';
}
EXTR.gel=render;
EXTH.gel=function(j){
  var h=casa();if(!h)return;
  var a=j.split('_'),op=a[1],k=a.slice(2).join('_');
  msg='';
  if(op==='duro'){if(window.items&&items.fridge>0){items.fridge--;P.F=Math.min(100,P.F+18);curar(VIDA.geladeira);msg='Comi o pão duro. Melhor que nada.'}}
  else if(op==='m')mordida(h,k);
  else if(op==='r')retirar(h,k);
  else if(op==='g')guardar(h,k);
  render();
};
window.alcGel={abrir:abrir,ehComida:ehComida,estado:function(h){return F(h||casa())}};
// geladeira de inox do Apartamento 12: antes só tinha uma frase
try{var o=OBS.aptor&&OBS.aptor.filter(function(x){return x.x===261&&x.y===58})[0];if(o)o.f=function(){abrir()}}catch(e){}
})();
