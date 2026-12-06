// ===== CdC News (Casa do Caralho Notícias): site no app Internet =====
// Arquivo isolado. Mostra notícias aleatórias do dia e, por 3 dias, as notícias dos crimes do jogador
// (todo crime que passa por infracao() e roubos caros: sair sem pagar com R$ 50 ou mais). Ninguém abre a internet, então o jogo não reage a isso.
(function(){
var CAROS=50,DIAS=3,MAXN=12;
var LUG={city:'no centro',resid:'na área residencial',favela:'na favela',rural:'na área rural',esq:'na favela'};
function lugar(){var s;try{s=sc}catch(e){}return LUG[s]||'na cidade'}
function h(d,i){var x=Math.sin(d*127.1+i*311.7)*43758.5453;return x-Math.floor(x)}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function fm2(c){return typeof fm==='function'?fm(c):'R$ '+(c/100).toFixed(2).replace('.',',')}
// manchetes de crime: [título, texto]; {L} = lugar, {V} = valor
var CRIME={
 'Atropelamento':[
  ['Pedestre é atropelado {L} e motorista foge','Testemunhas dizem que o condutor não prestou socorro. A polícia procura um suspeito sem identificação.'],
  ['Atropelamento {L} deixa a cidade em alerta','Quem viu fala em direção perigosa e fuga em alta velocidade. Ninguém foi preso até agora.'],
  ['Motorista imprudente atropela pedestre {L}','A vítima foi socorrida por moradores. O suspeito sumiu antes da chegada da polícia.']],
 'Fugir do local do acidente':[
  ['Motorista bate e foge sem prestar socorro {L}','A polícia pede que quem tiver imagens ajude a achar o condutor.'],
  ['Fuga após acidente {L} revolta moradores','O veículo foi deixado para trás. O motorista continua desconhecido.']],
 'Saiu sem pagar':[
  ['Homem enche a cesta e sai sem pagar {L}','Segundo o caixa, o suspeito levou {V} em mercadorias e saiu andando como se nada tivesse acontecido.'],
  ['Roubo de {V} em mercadorias abala o comércio {L}','Lojistas pedem mais policiamento. A polícia diz que o suspeito já é conhecido da região.'],
  ['Suspeito leva {V} de loja {L} e escapa da polícia','O dono diz que não foi a primeira vez e que o prejuízo é grande.']],
 '_':[
  ['Polícia investiga ocorrência {L}','Detalhes ainda não foram divulgados. Um suspeito é procurado.'],
  ['Crime {L} mobiliza a polícia','Moradores relatam correria. A polícia pede calma e informações.']]
};
// notícias aleatórias do dia (título, texto)
var GERAL=[
 ['Prefeitura promete tapar buracos "até o fim do ano"','É a quarta promessa seguida. Moradores já apelidaram os buracos de piscinas.'],
 ['Preço da pinga sobe e o centro reclama','Donos de bar dizem que a culpa é do dólar. O dólar não comentou.'],
 ['Cachorro caramelo é visto dirigindo carrinho de supermercado','A polícia diz que não há crime. O cachorro não deu entrevista.'],
 ['Fazenda da área rural bate recorde de abóbora','A maior pesou mais que o dono. A família pede para não ser comparada a uma.'],
 ['Moradores da favela pedem luz nova nos postes','A prefeitura diz que "está em análise". Os postes seguem apagados.'],
 ['Padre pede mais gente na missa e menos gente no bar','O bar da esquina respondeu com promoção de dose dupla.'],
 ['Torre Ônix abre vagas e exige "perfil"','Candidatos reclamam que o perfil nunca é explicado, mas todos sabem qual é.'],
 ['Moto sem placa vira assunto nas ruas','A polícia diz que está atenta. Os motoqueiros também.'],
 ['Calor forte deixa a cidade sem ânimo','Especialistas recomendam água. A cidade prefere cerveja.'],
 ['Feirante jura ter visto um fantasma no mausoléu','A prefeitura nega e pede que ninguém vá lá à noite.'],
 ['Pit bull comunitário vira mascote da quadra','Ele tem nome, apelido e três donos diferentes, todos convencidos.'],
 ['Preço do pão francês faz padaria virar assunto','Clientes dizem que o pãozinho encolheu. A padaria jura que foi o cliente que cresceu.'],
 ['Festa no Bailão termina às 7 da manhã','A vizinhança reclama do som. O som reclama da vizinhança.'],
 ['Trator da roça é visto atravessando a estrada sozinho','O dono diz que estacionou direito. O trator não confirmou.'],
 ['Cidade bate recorde de gente dizendo "é só uma dose"','Pesquisa mostra que a dose nunca é só uma.'],
 ['Vendedor de rua diz que o centro "nunca vendeu tanto"','Os clientes dizem que nunca pagaram tanto.'],
 ['Casa na favela é a mais procurada no AlugaFácil','Quem aluga diz que o preço é justo. Quem mora diz que o telhado não.'],
 ['Moradores se unem para consertar o poço da roça','O poço agradece. Ninguém sabe como um poço agradece.'],
 ['Mendigo do parque ganha fama entre os moradores','Todo mundo conhece e ninguém sabe o nome. Ele nunca pediu nada.'],
 ['Delegacia pede mais verba e mais café','Os dois acabaram na terça. O café acabou primeiro.'],
 ['Lanchonete da Tia Vera ganha elogios na vizinhança','Os clientes dizem que o hambúrguer é o melhor da favela. A Tia Vera diz que é o único.'],
 ['Ônibus atrasa de novo e passageiros fazem festa na calçada','Quando o ônibus chegou, ninguém queria mais ir embora.']
];
function reg(motivo,dia,reais){
  if(typeof NT==='undefined')return;var L=NT.noticias=NT.noticias||[];
  L.push({d:dia,m:motivo,l:lugar(),v:reais||0,s:Math.floor(Math.random()*1e6)});
  while(L.length>MAXN)L.shift();
}
function wrap(){
  if(typeof window.infracao!=='function'||window.infracao.cdc){setTimeout(wrap,200);return}
  var o=window.infracao;
  var f=function(motivo){
    var r=o.apply(this,arguments);
    try{
      var cal=motivo==='Saiu sem pagar'?(window._caloteReais||0):0;
      if(motivo!=='Saiu sem pagar'||cal>=CAROS)reg(motivo,day(),cal);
    }catch(e){}
    return r;
  };
  f.cdc=1;window.infracao=f;
  try{infracao=f}catch(e){}
}
wrap();
function manchete(n){
  var arr=CRIME[n.m]||CRIME._;var it=arr[n.s%arr.length];
  var v=n.v?'R$ '+Math.round(n.v):'';
  function sub(t){return t.replace(/\{L\}/g,n.l||'na cidade').replace(/\{V\}/g,v||'vários itens')}
  return [sub(it[0]),sub(it[1])];
}
function pagina(chrome){
  var d=day(),h2=chrome('cdcnews.com'),L=(typeof NT!=='undefined'&&NT.noticias||[]).filter(function(n){return d-n.d<=DIAS}).reverse();
  h2+='<div class="nt-pg cdc"><div class="cdc-top"><div class="cdc-logo">CdC <span>News</span></div><div class="cdc-sub">Casa do Caralho Notícias · Dia '+d+'</div></div><div class="cdc-fd">';
  if(L.length){
    h2+='<div class="cdc-sec">Plantão policial</div>';
    L.forEach(function(n){var m=manchete(n),q=d-n.d;
      h2+='<div class="cdc-it cdc-cr"><div class="cdc-dt">'+(q===0?'Hoje':q===1?'Ontem':'Há '+q+' dias')+'</div><h3>'+esc(m[0])+'</h3><p>'+esc(m[1])+'</p></div>'});
  }
  h2+='<div class="cdc-sec">Notícias do dia</div>';
  var pool=GERAL.map(function(_,i){return i}),pick=[];
  for(var k=0;k<5&&pool.length;k++)pick.push(pool.splice(Math.floor(h(d,k+3)*pool.length),1)[0]);
  pick.forEach(function(i){h2+='<div class="cdc-it"><h3>'+esc(GERAL[i][0])+'</h3><p>'+esc(GERAL[i][1])+'</p></div>'});
  return h2+'</div><div class="cdc-rod">CdC News · a cidade que você conhece, do jeito que ela é.</div></div>';
}
window.cdcNews={pagina:pagina,reg:reg,lista:function(){return (typeof NT!=='undefined'&&NT.noticias||[]).slice()}};
var css=document.createElement('style');
css.textContent=''
+'.cdc,.cdc div{white-space:normal}.cdc{background:#f4efe6;font-family:Georgia,"Times New Roman",serif;color:#1c1a16;min-height:100%}'
+'.cdc-top{padding:calc(var(--cw)/45) calc(var(--cw)/40);background:#8a1a1a;color:#fff;border-bottom:calc(var(--cw)/300) solid #e8c14a}'
+'.cdc-logo{font-size:calc(var(--cw)/20);font-weight:700;letter-spacing:.02em}.cdc-logo span{color:#e8c14a}.cdc-sub{font-size:calc(var(--cw)/62);opacity:.9}'
+'.cdc-fd{padding:calc(var(--cw)/80) calc(var(--cw)/45)}'
+'.cdc-sec{margin:calc(var(--cw)/60) 0 calc(var(--cw)/120);font-size:calc(var(--cw)/58);font-weight:700;color:#8a1a1a;text-transform:uppercase;letter-spacing:.06em;border-bottom:2px solid #8a1a1a}'
+'.cdc-it{padding:calc(var(--cw)/90) 0;border-bottom:1px solid #d8d0c0}.cdc-it h3{margin:0;font-size:calc(var(--cw)/46);line-height:1.2}.cdc-it p{margin:calc(var(--cw)/200) 0 0;font-size:calc(var(--cw)/60);color:#4a443a}'
+'.cdc-cr h3{color:#8a1a1a}.cdc-dt{font-size:calc(var(--cw)/76);color:#8a1a1a;font-weight:700;text-transform:uppercase}'
+'.cdc-rod{padding:calc(var(--cw)/50);text-align:center;color:#7a7060;font-size:calc(var(--cw)/76)}';
document.head.appendChild(css);
})();
