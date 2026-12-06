// App "Lugares" do notebook: conta o que o jogador já descobriu, por categoria (casas, estabelecimentos, áreas, dungeons).
// Os lugares ainda não descobertos aparecem como "???" (com a região, para o jogador não ficar perdido).
// >>> MANUTENÇÃO: sempre que criar um interior, casa, área ou dungeon novo, adicione UMA linha em CATALOGO (e em IGNORA se for só parte de outro lugar).
// A bateria de testes avisa se existir uma cena que não está em nenhuma das duas listas.
// Estado (no save): NT.desc = cenas já visitadas. Os lugares ao ar livre usam NT.mapaC (mapas.js).
(function(){
'use strict';
function nt(){if(typeof NT==='undefined')return null;if(!NT.desc)NT.desc={};return NT}
function viu(sc){var n=nt();return !!(n&&n.desc[sc])}
function mapa(id){return !!(typeof NT!=='undefined'&&NT.mapaC&&NT.mapaC[id])}
function dun(){return (typeof NT!=='undefined'&&NT.dun)||{}}
// cat: casa (só as que dá para alugar ou comprar) | est ("Lugares": todo o resto com interior ou para ir e vir) | area (as 4 regiões) | dun (5 dungeons; o Mausoléu é parte da Pirâmide)  | reg: região onde fica (dica) | ok: função que diz se foi descoberto
var CATALOGO=[
  // ---- casas ----
  {cat:'casa',nome:'Casa do Centro',reg:'Centro',ok:function(){return true}},
  {cat:'casa',nome:'Apartamento 12',reg:'Área residencial',cena:'aptor',ok:function(){return viu('aptor')}},
  {cat:'casa',nome:'Casa da Padaria',reg:'Área residencial',cena:'casal',ok:function(){return viu('casal')}},
  // ---- estabelecimentos: centro ----
  {cat:'est',nome:'Mercado',reg:'Centro',cena:'shop',ok:function(){return viu('shop')}},
  {cat:'est',nome:'Ferro-velho',reg:'Centro',cena:'junk',ok:function(){return viu('junk')}},
  {cat:'est',nome:'Bar dos Amigos',reg:'Centro',cena:'bar',ok:function(){return viu('bar')}},
  {cat:'est',nome:'Consultório',reg:'Centro',cena:'office',ok:function(){return viu('office')}},
  {cat:'est',nome:'Farmácia',reg:'Centro',cena:'pharm',ok:function(){return viu('pharm')}},
  {cat:'est',nome:'Posto de gasolina',reg:'Centro',ok:function(){return mapa('posto')}},
  {cat:'est',nome:'Casa de obras',reg:'Centro',cena:'obraCasa',ok:function(){return viu('obraCasa')}},
  {cat:'est',nome:'Igreja',reg:'Centro',cena:'igreja',ok:function(){return viu('igreja')}},
  {cat:'est',nome:'SEINAO',reg:'Centro',cena:'seinao',ok:function(){return viu('seinao')}},
  {cat:'est',nome:'Delegacia',reg:'Centro',cena:'delegacia',ok:function(){return viu('delegacia')}},
  {cat:'est',nome:'Boate Eclipse',reg:'Centro',cena:'boate',ok:function(){return viu('boate')}},
  {cat:'est',nome:'Torre Ônix',reg:'Centro',cena:'luxo',ok:function(){return viu('luxo')}},
  {cat:'est',nome:'Loja de penhores',reg:'Centro',cena:'penhor',ok:function(){return viu('penhor')}},
  {cat:'est',nome:'Bar Aurum',reg:'Centro',cena:'aurum',ok:function(){return viu('aurum')}},
  {cat:'est',nome:'Joalheria clandestina',reg:'Centro',cena:'ourives',ok:function(){return viu('ourives')}},
  {cat:'est',nome:'Jogo do Bicho',reg:'Centro',cena:'bicho',ok:function(){return viu('bicho')}},
  // ---- estabelecimentos: área residencial ----
  {cat:'est',nome:'Tem Tudo Store',reg:'Área residencial',cena:'temtudo',ok:function(){return viu('temtudo')}},
  {cat:'est',nome:'Posto da área residencial',reg:'Área residencial',cena:'postoR',ok:function(){return viu('postoR')}},
  {cat:'est',nome:'Padaria',reg:'Área residencial',cena:'padaria',ok:function(){return viu('padaria')}},
  {cat:'est',nome:'Brechó',reg:'Área residencial',cena:'brecho',ok:function(){return viu('brecho')}},
  {cat:'est',nome:'Bar do Italiano',reg:'Área residencial',cena:'baritaliano',ok:function(){return viu('baritaliano')}},
  {cat:'est',nome:'Restaurante Sete Reis',reg:'Área residencial',cena:'sete',ok:function(){return viu('sete')}},
  {cat:'est',nome:'Mansão do Seu Heitor',reg:'Área residencial',cena:'mansao',ok:function(){return viu('mansao')}},
  {cat:'est',nome:'Casa abandonada',reg:'Área residencial',cena:'casaab',ok:function(){return viu('casaab')}},
  {cat:'est',nome:'Casa do guarda',reg:'Área residencial',cena:'guardaC',ok:function(){return viu('guardaC')}},
  {cat:'est',nome:'Mecânico',reg:'Área residencial',ok:function(){return mapa('rmec')}},
  {cat:'est',nome:'Lava-rápido',reg:'Área residencial',ok:function(){return mapa('rlv')}},
  {cat:'est',nome:'Bar do Maluco',reg:'Área rural',cena:'barmaluco',ok:function(){return viu('barmaluco')}},
  {cat:'est',nome:'Posto de saúde',reg:'Área rural',cena:'saudeR',ok:function(){return viu('saudeR')}},
  {cat:'est',nome:'Pesqueiro',reg:'Área rural',cena:'pesqueiro',ok:function(){return viu('pesqueiro')}},
  {cat:'est',nome:'Igrejinha',reg:'Área rural',cena:'igrejaR',ok:function(){return viu('igrejaR')}},
  {cat:'est',nome:'Agropecuária',reg:'Área rural',cena:'agro',ok:function(){return viu('agro')}},
  {cat:'est',nome:'Boteco do Zé',reg:'Favela',cena:'botC',ok:function(){return viu('botC')}},
  {cat:'est',nome:'Bailão',reg:'Favela',cena:'bailao',ok:function(){return viu('bailao')}},
  {cat:'est',nome:'Festa da quadra',reg:'Favela',cena:'quadraF',ok:function(){return viu('quadraF')}},
  {cat:'est',nome:'Hamburgueria da Tia Vera',reg:'Favela',cena:'hambC',ok:function(){return viu('hambC')}},
  {cat:'est',nome:'Lava-jato',reg:'Favela',cena:'lavaJ',ok:function(){return viu('lavaJ')}},
  {cat:'est',nome:'Esquina da Carne',reg:'Favela',cena:'esqC',ok:function(){return viu('esqC')}},
  {cat:'est',nome:'Mercadinho da Dona Cida',reg:'Área rural',cena:'mercR',ok:function(){return viu('mercR')}},
  {cat:'est',nome:'Mata dos cachorros',reg:'Área rural',cena:'cacada',ok:function(){return viu('cacada')}},
  {cat:'casa',nome:'Casa da Roça',reg:'Área rural',cena:'casaP',ok:function(){return viu('casaP')}},
  {cat:'casa',nome:'Casa de Tijolo',reg:'Área rural',cena:'barraco',ok:function(){return viu('barraco')}},
  {cat:'casa',nome:'Barraco da Viela',reg:'Favela',cena:'favA',ok:function(){return viu('favA')}},
  {cat:'casa',nome:'Casa do Beco',reg:'Favela',cena:'favB',ok:function(){return viu('favB')}},
  // ---- áreas ----
  {cat:'area',nome:'Centro',reg:'',ok:function(){return viu('city')||viu('room')}},
  {cat:'area',nome:'Área residencial',reg:'',cena:'resid',ok:function(){return viu('resid')}},
  {cat:'area',nome:'Favela',reg:'',cena:'favela',ok:function(){return viu('favela')}},
  {cat:'area',nome:'Área rural',reg:'',cena:'rural',ok:function(){return viu('rural')}},
  // ---- dungeons ----
  {cat:'dun',nome:'Subsolo da Torre Ônix',reg:'Centro',cena:'sub0',ok:function(){return viu('sub0')}},
  {cat:'dun',nome:'A segunda Torre Ônix',reg:'Área residencial',cena:'t2r',ok:function(){return viu('t2r')||!!dun().t2porta}},
  {cat:'dun',nome:'Pirâmide Ônix',reg:'Área rural',cena:'pi1',det:'Com o Mausoléu da Ônix',ok:function(){return viu('pi1')}}, // o Mausoléu é parte desta dungeon e só aparece depois de entrar na pirâmide
  {cat:'dun',nome:'Esgoto da Rua 4',reg:'Centro',cena:'esg1',ok:function(){return viu('esg1')}},
  {cat:'dun',nome:'Casa estranha',reg:'Centro',ok:function(){return !!dun().olho||!!(typeof NT!=='undefined'&&NT.olho)}}
];
// cenas que não precisam de linha própria no catálogo (partes de outro lugar, ou já contadas)
var IGNORA=['nobre','mausA','room','city','resid','rural','sala','estoque','garagem','garagemA','garagemC','garagemT','garagemFA','garagemFB','garagemR','recep','sub0','sub1','sub2','sub3','sub4','t2a','t2b','t2c','t2m','t2w','t2e','t2f','cacada2','mausB','pi2','pi3','pi4','pi5','pi6','pi7','pi8','pi9','pi10','pi11','esg2','esg3','esg4','esg5','esg6','esg7','esg8'];
var CATS=[['dun','Dungeons'],['casa','Casas'],['est','Lugares'],['area','Áreas']];
// marca a cena atual como visitada
function marca(){
  var n=nt();if(!n||typeof sc==='undefined')return;
  if(!n.desc[sc])n.desc[sc]=1;
}
setInterval(marca,300);
function html(){
  marca();
  var h='';
  CATS.forEach(function(c){
    var lista=CATALOGO.filter(function(x){return x.cat===c[0]});
    var achou=lista.filter(function(x){return x.ok()}).length;
    h+='<div class="cx"><h2>'+c[1]+'</h2><div class="ln"><span class="dim">Descobertos</span><b>'+achou+' de '+lista.length+'</b></div>';
    lista.forEach(function(x){
      var ok=x.ok();
      if(ok){h+='<div class="ln"><span class="ok">'+x.nome+'</span><span class="dim">'+(x.reg||'')+'</span></div>';if(x.det)h+='<div class="dim" style="font-size:.9em;margin:0 0 .4em .8em">'+x.det+'</div>';return}
      var p=x.pista&&x.pista();
      h+='<div class="ln"><span class="dim">???</span><span class="dim">'+(x.reg||'')+'</span></div>';
      if(p)h+='<div class="dim" style="font-size:.9em;margin:0 0 .4em .8em">“'+p+'”</div>';
    });
    h+='</div>';
  });
  return h+'<p class="dim">Os lugares aparecem aqui quando você os visita. Alguns estão bem escondidos.</p>';
}
function registra(){
  if(!window.alcNote){setTimeout(registra,100);return}
  alcNote.addApp({nome:'Lugares',titulo:'Lugares',icone:'🧭',cor:'#ffd21a',html:html});
}
registra();
// usado pela bateria de testes: cenas do jogo que ninguém catalogou
window.alcLugares={catalogo:CATALOGO,ignora:IGNORA,faltando:function(){
  var cat=CATALOGO.map(function(x){return x.cena});
  return Object.keys(SC).filter(function(k){return IGNORA.indexOf(k)<0&&cat.indexOf(k)<0})
}};
})();
