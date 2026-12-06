// ================= DIVERSIDADE DOS NPCs · tons de pele, cabelo e estilos =================
// Todo NPC desenhado por person() (e os pedestres) ganha pele, cabelo e estilo conforme a REGIÃO onde está.
// A escolha é determinística: o mesmo NPC (mesmas cores de roupa + semente k) sempre tem a mesma cara.
// Para ajustar a proporção de cada lugar, mexa só na tabela REGIOES abaixo.
// Só entra quem tem uma semente k nas cores (multidão, clientes e pedestres). Atendentes e personagens sem k ficam exatamente como foram desenhados.
(function(){
'use strict';
if(typeof person!=='function')return;
var ESTILOS=['l','l','l','l','l','r','c','a']; // todos os grupos usam os mesmos estilos de cabelo (sem estilo próprio por cor de pele)
var GRUPOS={
  b:{peles:['#e6c3a0','#dcb890','#d9b08a','#c9a07a'],
     cabelos:['#2a1e14','#4a3220','#6a4a30','#8a5a2a','#d8b058','#8a3a1a','#1a1210'],
     estilos:ESTILOS},
  p:{peles:['#c4986a','#b98d62','#a8764a','#9c6a42'],
     cabelos:['#1a1210','#2a1810','#3a2a1a','#4a2a14'],
     estilos:ESTILOS},
  n:{peles:['#7a4a2e','#6e4028','#8a5a3a','#5a3320'],
     cabelos:['#0e0a08','#14100e','#1a1210'],
     estilos:ESTILOS}
};
// pesos por região: b = brancos, p = pardos, n = pretos. Torre Ônix: só brancos (retrato da desigualdade).
var REGIOES={padrao:{b:1,p:1,n:1},torre:{b:1,p:0,n:0}};
var TORRE=['luxo','t2r','t2a','t2b','t2c','t2m','t2w','t2e','t2f'];
function regiao(){return TORRE.indexOf(typeof sc==='string'?sc:'')>=0?'torre':'padrao'}
// ---- utilidades de cor e sorteio ----
function hex(h){h=String(h||'');if(h[0]!=='#'||h.length<7)return null;return [parseInt(h.substr(1,2),16),parseInt(h.substr(3,2),16),parseInt(h.substr(5,2),16)]}
function hsl(c){var r=c[0]/255,g=c[1]/255,b=c[2]/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,s=0,h=0;
  if(mx!==mn){var d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;h*=60}
  return [h,s,l]}
function ehPele(h){var c=hex(h);if(!c)return false;var q=hsl(c);return q[0]>=10&&q[0]<=40&&q[1]>=.18&&q[1]<=.7&&q[2]>=.22&&q[2]<=.82} // tom de pele humano (não pega verde, cinza, azul...)
function grisalho(h){var c=hex(h);if(!c)return false;var q=hsl(c);return q[1]<.16&&q[2]>.45}
function mistura(a,b,k){var x=hex(a),y=hex(b);if(!x||!y)return a;var m=function(i){return Math.round(x[i]*(1-k)+y[i]*k)};return '#'+[m(0),m(1),m(2)].map(function(v){return ('0'+v.toString(16)).slice(-2)}).join('')}
function hash(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}h^=h>>>13;h=Math.imul(h,1274126177);h^=h>>>16;return (h>>>0)/4294967296}
function escolheGrupo(u,reg){var w=REGIOES[reg]||REGIOES.padrao,t=(w.b||0)+(w.p||0)+(w.n||0),x=u*t;if(x<(w.b||0))return 'b';if(x<(w.b||0)+(w.p||0))return 'p';return 'n'}
function pk(a,u){return a[Math.min(a.length-1,Math.floor(u*a.length))]}
var CACHE={};
function cara(chave,corCabelo,reg){
  var ck=reg+'|'+chave+'|'+corCabelo;if(CACHE[ck])return CACHE[ck];
  var g=GRUPOS[escolheGrupo(hash(chave+'g'),reg)];
  var r={s:pk(g.peles,hash(chave+'s')),h:grisalho(corCabelo)?corCabelo:pk(g.cabelos,hash(chave+'h')),e:pk(g.estilos,hash(chave+'e'))};
  return CACHE[ck]=r;
}
function chaveDe(c){return (c.k!==undefined?c.k:'')+'|'+c.s+'|'+c.b+'|'+c.l+'|'+c.h}
function mapa(c){
  if(!c||c.fixo||c.k===undefined||!c.s||!ehPele(c.s))return null; // só multidões, clientes e pedestres (têm k); atendentes e personagens ficam como foram desenhados
  return cara(chaveDe(c),c.h,regiao());
}
// ---- estilos de cabelo, desenhados por cima do cabelo liso padrão (coordenadas de person(): y = pés) ----
function estilo(x,y,pele,cabelo,e,costas){
  if(!e||e==='l')return;
  var hl=typeof shd==='function'?shd(cabelo,1.5):cabelo;
  if(e==='r'){ // raspado: só uma sombra de cabelo
    var m=mistura(pele,cabelo,.5);
    R(m,x-4,y-14,8,3);R(pele,x-4,y-12,1,2);R(pele,x+3,y-12,1,2);
    if(costas)R(m,x-4,y-12,8,4);
  }else if(e==='v'){ // volumoso / crespo
    R(cabelo,x-5,y-16,10,3);R(hl,x-3,y-16,4,1);R(cabelo,x-5,y-14,1,4);R(cabelo,x+4,y-14,1,4);
    if(costas)R(cabelo,x-5,y-14,10,6);
  }else if(e==='c'){ // cacheado
    R(cabelo,x-4,y-16,8,1);R(cabelo,x-5,y-15,10,2);R(cabelo,x-5,y-13,1,3);R(cabelo,x+4,y-13,1,3);
    R(hl,x-3,y-15,1,1);R(hl,x+1,y-16,1,1);R(hl,x+3,y-15,1,1);
    if(costas)R(cabelo,x-5,y-13,10,5);
  }else if(e==='k'){ // coque no alto
    R(cabelo,x-1,y-17,3,3);R(hl,x-1,y-17,1,1);
  }else if(e==='a'){ // calvície no topo
    R(pele,x-3,y-14,6,2);
  }
}
// ---- person(): remapeia pele, cabelo e estilo ----
var person0=person;
person=function(x,y,c,bob,back){
  var m=mapa(c);
  if(!m)return person0.apply(this,arguments);
  var c2={};for(var k in c)c2[k]=c[k];c2.s=m.s;c2.h=m.h;
  var r=person0(x,y,c2,bob,back);
  estilo(x,y,m.s,m.h,m.e,back);
  return r;
};
// pele que person() vai usar para um conjunto de cores (para quem desenha braços e mãos por fora, como a pista da Eclipse e do Bailão)
function pele(c){var m=mapa(c);return m?m.s:c.s}
// pedestres: sorteio com os mesmos pesos da região (os pedestres só andam ao ar livre, então vale o padrão)
function ped(){
  var g=GRUPOS[escolheGrupo(Math.random(),'padrao')];
  var a=function(l){return l[Math.floor(Math.random()*l.length)]};
  var e=a(g.estilos);
  return {skin:a(g.peles),hair:Math.random()<.1?'#b8b4aa':a(g.cabelos),est:e};
}
window.alcDiv={GRUPOS:GRUPOS,REGIOES:REGIOES,TORRE:TORRE,pele:pele,ped:ped,estilo:estilo,mapa:mapa,regiao:regiao,ehPele:ehPele};
})();
