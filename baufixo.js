// ================= BAÚS FIXOS DAS DUNGEONS =================
// 1ª dungeon (Subsolo da Torre Ônix): 2 baús. 2ª (Torre Ônix II): 2 baús. 3ª (Pirâmide Ônix): 4 baús.
// Cada baú guarda 1 tesouro simples sorteado; os da faixa do meio (R$ 30 a 75) saem mais.
// O baú aberto fica aberto (NT.bausFixos). Mesmo desenho dos baús da mata.
(function(){
'use strict';
var BAUS=[
 ['sub0',34,138],['sub2',210,138],
 ['t2a',34,140],['t2c',206,142],
 ['pi2',28,142],['pi3',212,112],['pi6',212,140],['pi8',212,122]
];
var ESCURAS={sub0:84,sub1:84,sub2:84,sub3:84,sub4:84,pi2:130,pi3:130,pi6:130,pi8:130};
function aberto(id){return !!(NT.bausFixos&&NT.bausFixos[id])}
function sorteia(){
  var L=window.TESOUROS&&TESOUROS.lista||[],B={b:[],m:[],a:[]};
  L.forEach(function(k){var v=ITEMS[k].v;(v<3000?B.b:v<=7500?B.m:B.a).push(k)});
  var n=1,o=[];
  for(var i=0;i<n;i++){
    var r=Math.random(),f=r<.6?B.m:r<.85?B.b:B.a;
    if(!f.length)f=B.m.length?B.m:L;
    o.push(f[Math.floor(Math.random()*f.length)]);
  }
  return o;
}
function desenha(id,bx,by){
  var x=bx,y=by,T=typeof t==='number'?t:0,A=1,raio=ESCURAS[id];
  if(raio){var d=Math.hypot(P.x-x,(P.y-8)-(y-4));A=Math.max(.12,Math.min(1,1-(d-raio*.55)/(raio*.6)))}
  g.globalAlpha=A;
  R('#00000040',x-9,y+1,18,3);
  if(!aberto(id)){
    R('#2a1608',x-7,y-8,14,10);R('#6a4020',x-6,y-7,12,8);R('#8a5a30',x-6,y-7,12,2);R('#4a2a12',x-6,y-3,12,1);
    R('#b89a40',x-6,y-8,1,10);R('#b89a40',x+5,y-8,1,10);R('#e8c860',x-1,y-5,3,3);R('#3a2a10',x,y-4,1,1);
    if(Math.sin(T*3+x)>.6){R('#fff8d0',x+4,y-10,1,3);R('#fff8d0',x+3,y-9,3,1)}
  }else{
    R('#2a1608',x-7,y-12,14,5);R('#6a4020',x-6,y-11,12,3);R('#b89a40',x-6,y-12,12,1);
    R('#2a1608',x-7,y-7,14,9);R('#4a2a12',x-6,y-6,12,2);R('#1a0e06',x-5,y-6,10,2);R('#6a4020',x-6,y-4,12,6);R('#b89a40',x-6,y-7,1,9);R('#b89a40',x+5,y-7,1,9);R('#e8c860',x-1,y-2,3,2);
  }
  g.globalAlpha=1;
}
function abre(id){
  if(dlg||P.dead||aberto(id))return;
  if(!NT.bausFixos)NT.bausFixos={};
  NT.bausFixos[id]=1;
  if(window.alcSom)alcSom.tocar('bau');
  var it=sorteia();
  var nomes=it.map(function(k){pack[k]=(pack[k]||0)+1;return ITEMS[k].n.toLowerCase()});
  var lista=nomes.length>1?nomes.slice(0,-1).join(', ')+' e '+nomes[nomes.length-1]:nomes[0];
  talk([['','Você levanta a tampa do baú. A madeira geme.'],['','Dentro: '+lista+'.']]);
}
window.__sorteiaBau=sorteia;
if(window.TESOUROS)TESOUROS.sorteiaMeio=function(){return sorteia()[0]}; // usado também pela pesca
BAUS.forEach(function(b){
  var id=b[0],x=b[1],y=b[2];
  if(!SC[id])return;
  (SC[id].sol=SC[id].sol||[]).push([x-7,y-6,14,7]);
  var o=window.SUBDRAW&&SUBDRAW[id];
  if(o)SUBDRAW[id]=function(){o.apply(this,arguments);desenha(id,x,y)};
  ovr(id,x-8,y-14,16,16,y,function(){desenha(id,x,y)}); // por cima de quem passa atrás
  (OBS[id]=OBS[id]||[]).push({x:x,y:y+4,my:-8,r:18,hide:function(){return aberto(id)},f:function(){abre(id)}});
});
})();
