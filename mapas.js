// Mapas no notebook. Um mapa por região: imagem do próprio mapa do jogo (vista de cima, de dia) com os lugares que o jogador já viu de perto.
// Cada mapa só fica disponível depois que o jogador visita a região (o Centro, ao sair de casa pela primeira vez).
// Arquivo isolado. Registra o app "Mapas" no notebook. Estado (no save): NT.mapaU = mapas liberados, NT.mapaC = lugares vistos.
(function(){
'use strict';
// lado: onde fica o texto em relação ao ponto (b = abaixo, b2 = abaixo, mais longe, be = abaixo alinhado à direita, c = acima, d = direita)
var MAPAS=[
  {id:'city',nome:'Centro',img:'mapa-centro.png',x0:-620,y0:0,w:1340,h:720,cena:'city',lugares:[
    {id:'bus',  t:'Ônibus',        x:-540,y:172,lado:'d',sempre:1},
    {id:'casa', t:'Sua casa',      x:344, y:62, lado:'b',sempre:1},
    {id:'junk', t:'Ferro-velho',   x:46,  y:62, lado:'b'},
    {id:'shop', t:'Mercado',       x:208, y:62, lado:'b2'},
    {id:'bar',  t:'Bar',           x:535, y:62, lado:'b2'},
    {id:'luxo', t:'Torre Ônix',    x:652, y:64, lado:'be'},
    {id:'off',  t:'Consultório',   x:184, y:238,lado:'b'},
    {id:'farm', t:'Farmácia',      x:546, y:238,lado:'b'},
    {id:'posto',t:'Posto',         x:285, y:392,lado:'b'},
    {id:'obra', t:'Casa de obras', x:473, y:392,lado:'b'},
    {id:'igr',  t:'Igreja',        x:262, y:592,lado:'c'},
    {id:'sei',  t:'SEINAO',        x:151, y:613,lado:'b'},
    {id:'del',  t:'Delegacia',     x:517, y:608,lado:'b'},
    {id:'boate',t:'Boate Eclipse', x:-240,y:547,lado:'b'},
    {id:'parq', t:'Parque',        x:-220,y:293,lado:'c'}
  ]},
  {id:'resid',nome:'Área residencial',img:'mapa-resid.png',x0:0,y0:0,w:1249,h:800,cena:'resid',lugares:[
    {id:'rbus', t:'Ônibus',        x:905, y:762,lado:'c',sempre:1},
    {id:'rtt',  t:'Tem Tudo',      x:1017,y:300,lado:'b'},
    {id:'rlv',  t:'Lava-rápido',   x:1108,y:394,lado:'be'},
    {id:'rpos', t:'Posto',         x:796, y:504,lado:'b'},
    {id:'rpad', t:'Padaria',       x:552, y:516,lado:'b'},
    {id:'rmec', t:'Mecânico',      x:906, y:664,lado:'b'},
    {id:'rbre', t:'Brechó',        x:670, y:672,lado:'c'},
    {id:'rit',  t:'Bar do Italiano',x:425, y:672,lado:'c'},
    {id:'rsete',t:'Sete Reis',     x:518, y:288,lado:'b'},
    {id:'rpr',  t:'Praça',         x:233, y:520,lado:'c'}
  ]},
  {id:'rural',nome:'Área rural',img:'mapa-rural.png',x0:0,y0:0,w:1260,h:800,cena:'rural',lugares:[
    {id:'ubus', t:'Ônibus',        x:187, y:719,lado:'d',sempre:1},
    {id:'umal', t:'Bar do Maluco', x:570, y:522,lado:'b'},
    {id:'usau', t:'Posto de saúde', x:842, y:524,lado:'b'},
    {id:'upes', t:'Pesqueiro', x:954, y:126,lado:'b'},
    {id:'uigr', t:'Igrejinha', x:1042, y:528,lado:'b'},
    {id:'uagr', t:'Agropecuária', x:166, y:134,lado:'b'},
    {id:'umerc', t:'Mercadinho', x:300, y:134,lado:'b'}
  ]},
  {id:'favela',nome:'Favela',img:'mapa-favela.png',x0:0,y0:0,w:1260,h:800,cena:'favela',lugares:[
    {id:'fbus', t:'Ônibus',        x:252, y:752,lado:'d',sempre:1},
    {id:'ffab', t:'Fábrica',       x:321, y:118,lado:'b'},
    {id:'fbor', t:'Bailão',        x:338, y:384,lado:'b'},
    {id:'fmer', t:'Esquina da Carne',x:508, y:384,lado:'b'},
    {id:'fham', t:'Hamburgueria',  x:902, y:118,lado:'b'},
    {id:'fbot', t:'Boteco do Zé',  x:1139,y:644,lado:'b'},
    {id:'fpos', t:'Posto',         x:1046,y:384,lado:'b'},
    {id:'fpra', t:'Praça',         x:652, y:520,lado:'c'},
    {id:'flav', t:'Lava-jato',     x:242, y:644,lado:'b'},
    {id:'fapo', t:'Grupo de apoio',x:456, y:644,lado:'b'},
    {id:'fdes', t:'Desmanche',     x:821, y:644,lado:'b'}
  ]}
];
var RAIO=85,sel='city';
function est(){if(typeof NT==='undefined')return {u:{},c:{}};if(!NT.mapaU)NT.mapaU={};if(!NT.mapaC)NT.mapaC={};return {u:NT.mapaU,c:NT.mapaC}}
function liberado(m){return !!est().u[m.id]}
// ao andar pela região, o mapa é liberado e os lugares por perto passam a aparecer
function olha(){
  if(typeof sc==='undefined'||typeof NT==='undefined')return;
  var e=est();
  MAPAS.forEach(function(m){
    if(sc===m.cena)e.u[m.id]=1;
    if(!e.u[m.id]&&m.lugares.some(function(l){return e.c[l.id]}))e.u[m.id]=1; // saves antigos
  });
  if(window.pausa||P.dead)return;
  MAPAS.forEach(function(m){
    if(sc!==m.cena)return;
    m.lugares.forEach(function(l){if(!e.c[l.id]&&Math.hypot(P.x-l.x,P.y-l.y)<RAIO)e.c[l.id]=1});
  });
}
setInterval(olha,400);
function marca(l){
  var dx=l.lado==='d'?24:l.lado==='be'?16:0,dy=(l.lado==='b'||l.lado==='be')?54:l.lado==='b2'?94:l.lado==='c'?-24:9,anc=l.lado==='d'?'start':l.lado==='be'?'end':'middle';
  return '<circle cx="'+l.x+'" cy="'+l.y+'" r="11" fill="#ffd21a" stroke="#0a1226" stroke-width="5"/>'
   +'<text x="'+(l.x+dx)+'" y="'+(l.y+dy)+'" text-anchor="'+anc+'" font-size="28" font-weight="700" fill="#ffd21a" stroke="#0a1226" stroke-width="7" paint-order="stroke">'+l.t+'</text>';
}
function voce(m){
  if(typeof sc==='undefined'||sc!==m.cena)return '';
  return '<circle cx="'+P.x+'" cy="'+P.y+'" r="13" fill="#ff4a5a" stroke="#fff" stroke-width="4"/>'
   +'<text x="'+(P.x+20)+'" y="'+(P.y+9)+'" font-size="28" font-weight="700" fill="#ff8a96" stroke="#0a1226" stroke-width="7" paint-order="stroke">Você</text>';
}
function html(){
  olha();
  var e=est(),m=MAPAS.filter(function(x){return x.id===sel&&liberado(x)})[0]||MAPAS.filter(liberado)[0];
  if(m)sel=m.id;
  var h='<div style="margin-bottom:.4em">'+MAPAS.map(function(x){
    var ok=liberado(x);
    return '<button data-ap="aba" data-id="'+x.id+'"'+(ok&&m&&m.id!==x.id?'':' disabled')+'>'+x.nome+(ok?'':' · Indisponível')+'</button>';
  }).join(' ')+'</div>';
  if(!m)return h+'<p class="dim">Nenhum mapa disponível ainda. Cada mapa fica disponível quando você chega à região.</p>';
  var achados=0,total=m.lugares.filter(function(l){return !l.sempre}).length,svg='';
  m.lugares.forEach(function(l){if(l.sempre||e.c[l.id]){svg+=marca(l);if(!l.sempre)achados++}});
  return h+'<div class="cx"><h2>'+m.nome+'</h2>'
   +'<svg viewBox="'+m.x0+' '+m.y0+' '+m.w+' '+m.h+'" style="width:100%;display:block;background:#0a1226;border:2px solid #2f6fb0" role="img" aria-label="Mapa: '+m.nome+'">'
   +'<image href="'+m.img+'" x="'+m.x0+'" y="'+m.y0+'" width="'+m.w+'" height="'+m.h+'" style="image-rendering:pixelated"/>'
   +svg+voce(m)+'</svg></div>'
   +'<div class="ln"><span class="dim">Lugares descobertos</span><b>'+achados+' de '+total+'</b></div>'
   +'<p class="dim">Os lugares aparecem no mapa quando você passa por perto. O ponto vermelho é você.</p>';
}
function click(d){
  if(d.ap==='aba'){var m=MAPAS.filter(function(x){return x.id===d.id})[0];if(m&&liberado(m)){sel=m.id;return true}}
  return false;
}
function registra(){
  if(!window.alcNote){setTimeout(registra,100);return}
  alcNote.addApp({nome:'Mapas',titulo:'Mapas',icone:'🗺️',cor:'#7ac8ff',html:html,click:click});
}
registra();
window.alcMapas={mapas:MAPAS,estado:est};
})();
