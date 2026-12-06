// OTÁVIO: o intermediário do bar Aurum. Fica atrás do balcão, no canto esquerdo (não é o maître).
// Compra tudo que tem valor por um bom preço (55%: mais que a loja de penhores, menos que o Dedé), sem custar honra,
// a qualquer hora em que o bar estiver aberto, mas só de quem estiver de terno completo (blusa de terno + calça preta).
// Sem o aparencia.js ninguém tem terno, então ele só conversa. Arquivo isolado: tirar este arquivo apenas remove o Otávio.
(function(){
'use strict';
if(typeof SC==='undefined'||!SC.aurum||typeof OBS==='undefined'||!OBS.aurum||typeof EXTH==='undefined'||typeof EXTR==='undefined'||!window.drawAurumInt)return;
var NOME='Otávio',PAGA=.55,X=52,Y=54;
var pk=function(a){return a[Math.floor(Math.random()*a.length)]};
var formal=function(){return !!(window.APAR&&APAR.ternoCompleto&&APAR.ternoCompleto())};
var aberto=function(){return !ABRE.aurum||ABRE.aurum(hora())};
var preco=function(k){return Math.round(ITEMS[k].v*PAGA)};
var raros=function(){return Object.keys(ITEMS).filter(function(k){return ITEMS[k].v&&pack[k]>0})};

// ---------- desenho: por cima do interior do Aurum ----------
var desenhaAntes=window.drawAurumInt;
window.drawAurumInt=function(){
  desenhaAntes();
  var T=typeof t==='number'?t:0;
  // caderno de contas e caneta sobre o balcão
  R('#2a1018',44,57,14,5);R('#7a1f2c',45,57,12,4);R('#c9a050',45,57,12,1);R('#e8e0d0',46,61,10,1);R('#c9a050',59,59,5,1);
  // Otávio: cabelo grisalho, colete verde-escuro, corrente de relógio e monóculo
  R('#00000040',X-6,Y-1,12,2);
  person(X,Y,{h:'#8a8a92',s:'#c9a07a',b:'#1f3a2c',l:'#14141a'},Math.floor(T*1.0+3)%10===0?1:0,false);
  R('#c9a050',X-4,Y-6,6,1);R('#e8c040',X+2,Y-6,2,2);R('#e8e0d0',X-1,Y-8,2,2);
  R('#c9a050',X+1,Y-11,4,1);R('#c9a050',X+1,Y-9,4,1);R('#c9a050',X+1,Y-11,1,3);R('#c9a050',X+4,Y-11,1,3);R('#c9a050',X+4,Y-8,1,3);
};

// ---------- conversa ----------
function fala(){
  if(dlg||P.dead||bagOpen)return;
  relMeet('otavio');
  var ok=formal();
  if(!ok){
    NT.otaV=1;
    lembrar('otavio1','Otávio','No Aurum, um homem atrás do balcão faz negócios com relíquias, mas só com quem é respeitado. Vestido assim, não serei.');
    return talk([
      [NOME,'Boa noite. Receio que, vestido assim, o senhor não será respeitado aqui.'],
      [NOME,'Eu faço negócios com relíquias, a um bom preço. Mas só com quem é respeitado.']
    ]);
  }
  if(!aberto())return talk([[NOME,'O bar vai fechar, senhor. Amanhã o senhor volta.']]);
  if(!NT.otaT){
    NT.otaT=1;NT.otaV=1;
    lembrar('otavio2','Otávio','De terno completo, o Otávio, do Aurum, compra relíquias por um bom preço.');
    return talk([
      [NOME,'Boa noite, senhor. Agora sim.'],
      [NOME,'Faço negócios com relíquias, a um bom preço, com quem é respeitado. O senhor é.'],
      [NOME,'Mostre o que tem.']
    ],abre);
  }
  talk([[NOME,pk(['Pois não, senhor. Mostre.','Sempre um prazer, senhor.','Às ordens. O que o senhor trouxe?'])]],abre);
}
function abre(){bagMode='otavio';bagOpen=true;$('bag').hidden=false;$('mm').hidden=true;ui=true;render()}
function render(){
  var ks=raros();
  var h='<div class="it"><b>'+NOME+' · Aurum</b><span>'+(ks.length?'Bom preço, e sem perguntas.':'O senhor não tem nada que me interesse hoje.')+'</span><span>'+fm(money)+'</span></div>';
  ks.forEach(function(k){h+='<div class="it"><span>'+ITEMS[k].n+' ×'+pack[k]+' · '+fm(preco(k))+'</span><button class="b" data-j="otv_'+k+'">Vender</button></div>'});
  h+='<div class="it">'+(ks.length>1?'<button class="b" data-j="otall">Vender tudo</button>':'')+'<button class="b" data-j="otchat">Conversar</button><button class="b" data-x="1">Sair</button></div>';
  $('bag').innerHTML=h;
}
EXTR.otavio=render;
function pode(){ // confere de novo na hora de vender: terno e bar aberto
  if(formal()&&aberto())return true;
  toggleBag();
  talk([[NOME,formal()?'O bar vai fechar, senhor. Amanhã o senhor volta.':'Sem terno completo eu não negocio, senhor.']]);
  return false;
}
EXTH.otv=function(j){
  if(!pode())return;
  var k=j.slice(4);if(!ITEMS[k]||!ITEMS[k].v||!(pack[k]>0))return;
  pack[k]--;var p=preco(k);money+=p;
  say(NOME+' anota no caderno e paga '+fm(p)+' por '+ITEMS[k].n.toLowerCase()+'. '+pk(['"Justo, senhor."','"Um prazer fazer negócios."','"Discrição é parte do preço."']),6);
  render();
};
EXTH.otall=function(){
  if(!pode())return;
  var tot=0;Object.keys(ITEMS).forEach(function(k){if(ITEMS[k].v&&pack[k]>0){tot+=preco(k)*pack[k];pack[k]=0}});
  if(tot){money+=tot;say(NOME+' fecha o caderno e paga '+fm(tot)+' pelo lote. "Justo, senhor."',6)}
  render();
};
EXTH.otchat=function(){
  toggleBag();
  talk(pk([
    [[NOME,'Relíquia boa não se vende a qualquer um. Nem se compra de qualquer um.']],
    [[NOME,'Aqui se fala baixo, se veste bem e se paga em dia.']],
    [[NOME,'Discrição faz parte do preço, senhor.']]
  ]));
};

// ---------- ponto de conversa: atrás do balcão, no canto esquerdo ----------
OBS.aurum.push({x:X,y:86,my:-32,r:26,f:fala});
})();
