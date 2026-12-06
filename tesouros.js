// ================= TESOUROS SIMPLES (achados em baús da mata e, no futuro, em outros lugares) =================
// Cada tesouro é um item comum com tesouro:true e valor "v" em centavos. Qualquer comprador do jogo (penhores, ourives) já aceita itens com "v".
// Para usar em outro lugar: TESOUROS.sorteia(n) devolve n chaves de itens (as mais baratas saem mais), e TESOUROS.lista tem todas as chaves.
(function(){
'use strict';
// chave: [nome, descrição, valor em centavos, paleta, ícone 10x10]
var D={
 tzMoedaC:['Moeda de cobre antiga','Verde de cobreiro, com um brasão quase apagado.',2000,{o:'#3a2010',g:'#a8683a',h:'#d89860'},
  ['..........','...oooo...','..oggggo..','.oghhhggo.','.oghggggo.','.ogggggho.','.oggggggo.','..oggggo..','...oooo...','..........']],
 tzMoedaP:['Moeda de prata antiga','Pesada e escura, de um tempo em que prata valia mais.',6000,{o:'#3a3e48',g:'#b8bcc8',h:'#eef0f6'},
  ['..........','...oooo...','..oggggo..','.oghhhggo.','.oghggggo.','.ogggggho.','.oggggggo.','..oggggo..','...oooo...','..........']],
 tzBotao:['Botão de latão','De um casaco militar antigo, ainda brilha um pouco.',1500,{o:'#3a2e12',g:'#d8b040',h:'#f4dc78',k:'#5a4a20'},
  ['..........','...oooo...','..ogggho..','.oggkgkgo.','.oghggggo.','.oggkgkgo.','.oggggggo.','..oggggo..','...oooo...','..........']],
 tzColher:['Colher de estanho','Amassada no cabo, mas inteira.',2500,{o:'#4a4e58',g:'#a8acb8',h:'#dfe2ea'},
  ['...oooo...','..oggggo..','..ogghho..','..oggggo..','...oggo...','....gg....','....gg....','....gg....','....gg....','....oo....']],
 tzCanivete:['Canivete enferrujado','A lâmina emperra, mas o cabo é de madeira boa.',3000,{s:'#a8acb8',r:'#8a5a30',h:'#5a3a1c'},
  ['..........','.......ss.','......sss.','.....sss..','....sss...','...sss....','..rrr.....','.rrr......','hh........','..........']],
 tzBussola:['Bússola quebrada','A agulha gira sem rumo, mas a caixa é de latão.',5500,{o:'#3a2e12',g:'#d8b040',w:'#ece6d0',r:'#c8283a'},
  ['...oooo...','..ogwwgo..','.ogwwrwgo.','.ogwrrwgo.','.ogwwrwgo.','.ogwwwwgo.','..ogwwgo..','...oooo...','..........','..........']],
 tzCachimbo:['Cachimbo de madeira','Cheiro de fumo velho, mordido na ponta.',4000,{d:'#2a1810',b:'#7a4a2a',s:'#3a2a1c'},
  ['..........','..........','.......dd.','......dbbd','.....dbbbd','.ssssdbbbd','.s....dddd','..........','..........','..........']],
 tzGarrafa:['Garrafinha de vidro azul','Vazia, com uma rolha de cortiça.',2000,{d:'#8a6a3a',b:'#3a78c8',h:'#8ac0f0'},
  ['....dd....','....bb....','....bb....','...bbbb...','..bbhbbb..','..bbhbbb..','..bbbbbb..','..bbbbbb..','...bbbb...','..........']],
 tzDedal:['Dedal de prata','Pequeno, cheio de furinhos, de alguma costureira.',3500,{s:'#a8acb8',h:'#eef0f6',d:'#5a5e68'},
  ['..........','...ssss...','..shsssd..','..sdsdsd..','..sssdss..','..sdsdsd..','.ssssssss.','..........','..........','..........']],
 tzPente:['Pente de osso','Faltam dois dentes, mas é bem trabalhado.',2200,{w:'#e8e0c8',s:'#b8ae90'},
  ['..........','.wwwwwwww.','.wwwwwwww.','.ws.ws.ws.','.w..w..w..','.w..w..w..','.w..w..w..','..........','..........','..........']],
 tzFivela:['Fivela de cinto','Latão fosco, de um cinto que se desfez.',3000,{o:'#3a2e12',g:'#d8b040',h:'#f4dc78'},
  ['..........','.oooooooo.','.ogggggho.','.og....go.','.og.gg.go.','.og.gg.go.','.og....go.','.ogggggho.','.oooooooo.','..........']],
 tzMedalhao:['Medalhão vazio','Abre e fecha, mas o retrato de dentro sumiu.',8000,{s:'#a8acb8',o:'#3a2e12',g:'#d8b040',h:'#f4dc78',w:'#ece6d0'},
  ['....ss....','...s..s...','..oggggo..','.ogghhggo.','.oghwwhgo.','.oghwwhgo.','.ogghhggo.','..oggggo..','...oooo...','..........']],
 tzAnel:['Anel de latão','Sem pedra, mas com uma data gravada por dentro.',4500,{g:'#d8b040',o:'#8a6a1a'},
  ['..........','...gggg...','..g....g..','.g......g.','.g......g.','.g......o.','..g....o..','...oooo...','..........','..........']],
 tzCamafeu:['Broche de camafeu','Um perfil de mulher esculpido em concha.',9000,{o:'#3a2e12',g:'#d8b040',b:'#3a78a8',w:'#ece6d0'},
  ['...oooo...','..oggggo..','.ogbbbbgo.','.ogbwwbgo.','.ogbwbbgo.','.ogbbbbgo.','..oggggo..','...oooo...','..........','..........']],
 tzLanterna:['Lanterna de latão','Sem vela, mas o vidro está inteiro.',7000,{o:'#3a2e12',g:'#d8b040',y:'#f0e0a0',w:'#fff8e0'},
  ['....oo....','...o..o...','..oggggo..','..gyyyyg..','..gywwyg..','..gywwyg..','..gyyyyg..','..oggggo..','...oooo...','..........']],
 tzCorrente:['Corrente de relógio','Elos de prata fina, sem o relógio.',6500,{s:'#a8acb8',h:'#eef0f6'},
  ['..........','.ss..ss...','s..ss..ss.','s..ss..ss.','.ss..ss...','...ss..ss.','..s..ss..s','..s..ss..s','...ss..ss.','..........']],
 tzPepita:['Pepita de ouro','Pequena e irregular. Ouro de verdade.',15000,{o:'#5a4010',g:'#d8b040',h:'#fff0a0'},
  ['..........','..........','...ooo....','..ohggo...','.oghgggho.','.ogggghgo.','..oggggo..','...oooo...','..........','..........']],
 tzQuartzo:['Cristal de quartzo','Transparente, com um brilho leitoso no meio.',6000,{w:'#f0f4ff',c:'#b8d0f0',v:'#8ab0e0'},
  ['....ww....','...wcvw...','..wcvvcw..','..wcvvcw..','..wcvvcw..','..wcvvcw..','..wccvcw..','...wwww...','..........','..........']],
 tzAmbar:['Âmbar com inseto','Um mosquitinho preso dentro há muito tempo.',12000,{o:'#5a3010',y:'#e8a030',h:'#ffd870',k:'#2a1808'},
  ['..........','..oooooo..','.oyyyyyyo.','.oyhhyyyo.','.oyykkyyo.','.oyykyyyo.','.oyyyyyyo.','..oooooo..','..........','..........']],
 tzFlecha:['Ponta de flecha de pedra','Lascada à mão por alguém que sabia o que fazia.',5000,{s:'#8a8478',d:'#5a554a',h:'#b8b2a4'},
  ['....s.....','...sss....','...shs....','..sssss...','..sssds...','.sssdsss..','.ssssssss.','....dd....','....dd....','..........']],
 tzFaca:['Faca de caça','Cabo de osso, lâmina com fio. Ainda corta.',8000,{s:'#c8ccd4',h:'#eef0f6',b:'#e8e0c8',d:'#5a3a1c'},
  ['.......ss.','......shs.','.....shs..','....shs...','...shs....','..dds.....','.bbd......','bbb.......','bb........','..........']],
 tzCalice:['Cálice de estanho','Um brinde que ninguém mais vai fazer.',7500,{o:'#4a4e58',g:'#a8acb8',h:'#dfe2ea'},
  ['..oooooo..','..ogghho..','..oggggo..','...oggo...','....oo....','....oo....','....oo....','...oooo...','..oggggo..','..........']],
 tzChave:['Chave antiga','Grande demais para qualquer porta que eu conheça.',3500,{o:'#3a2e12',g:'#a88a30'},
  ['..oooo....','.og..go...','.og..go...','..oooo....','...gg.....','...gg.....','...ggg....','...gg.....','...ggg....','..........']],
 tzEstatua:['Estatueta de madeira','Um homem de chapéu, entalhado com carinho.',5500,{d:'#3a2210',b:'#9a6a3a'},
  ['....dd....','...dbbd...','...dbbd...','....bb....','...dbbd...','..dbbbbd..','..dbbbbd..','...dbbd...','...dbbd...','..dddddd..']],
 tzColar:['Colar de contas','Contas de vidro coloridas num fio gasto.',4200,{r:'#c8283a',b:'#3a78c8',y:'#e8c14a'},
  ['r........r','.b......b.','.y......y.','..r....r..','..b....b..','...y..y...','...r..r...','....bb....','....yy....','..........']],
 tzPote:['Pote de cerâmica pintado','Pintura simples de flores, quase sem lascas.',6800,{o:'#3a1c10',t:'#c8683a',r:'#f0d8a0'},
  ['...oooo...','..otttto..','...tttt...','..tttttt..','.ttrrrrtt.','.tttttttt.','.ttrrrrtt.','..tttttt..','...oooo...','..........']],
 tzDado:['Dado de osso','Gasto de tanto rolar. Quem o perdeu devia estar com sorte.',1800,{o:'#8a7a58',w:'#e8e0c8',k:'#2a2418'},
  ['..........','.oooooooo.','.owwwwwwo.','.owkwwkwo.','.owwwwwwo.','.owkwwkwo.','.owwwwwwo.','.oooooooo.','..........','..........']],
 tzSino:['Sino de bronze','Pequeno, de pescoço de vaca. O badalo ainda toca.',4800,{o:'#3a2410',g:'#b8782a',h:'#e8a850',k:'#2a1808'},
  ['....oo....','...oggo...','..ogggho..','..oggggo..','.ogggggho.','.ogggggho.','.oooooooo.','....kk....','..........','..........']],
 tzTinteiro:['Tinteiro de vidro','Ainda tem um fundinho de tinta preta.',5200,{o:'#2a3a4a',k:'#14141a',w:'#f0ece0',d:'#7a6a3a'},
  ['.......ww.','......ww..','.....w.d..','...oooo...','..okkkko..','..okkkko..','..okkkko..','..oooooo..','..........','..........']],
 tzFossil:['Fóssil de trilobita','Um bichinho de pedra com milhões de anos.',11000,{o:'#3a3428',d:'#8a8068',t:'#b8ae94'},
  ['..........','..oooooo..','.oddddddo.','.odtdtdto.','.oddddddo.','.odtdtdto.','.oddddddo.','..oooooo..','..........','..........']],
 tzPena:['Pena de gavião','Listrada de marrom e branco. Bonita demais para ficar no chão.',1200,{w:'#f0ece0',k:'#5a4030'},
  ['........ww','.......wkw','......wkw.','.....wkw..','....wkw...','...wkw....','..wk......','.k........','k.........','..........']],
 tzPedra:['Pedra polida','Lisa e azulada, de tanto rio que passou por ela.',1500,{o:'#2a3a58',b:'#5a7ab0',h:'#9ab8e0'},
  ['..........','...oooo...','..obbbbo..','.obhbbbbo.','.obbbbbbo.','.obbbbbbo.','..obbbbo..','...oooo...','..........','..........']],
 tzConcha:['Concha do rio','Lisa por dentro, rosada. Cabe na palma da mão.',1800,{o:'#8a6a60',w:'#f0e0d8',p:'#e8a8b0'},
  ['..........','...oooo...','..owpwpo..','.owpwpwpo.','.owpwpwwo.','.owwpwpwo.','..owwwwo..','...oooo...','..........','..........']],
 tzDente:['Dente de javali','Curvo e amarelado. Quem o perdeu estava bravo.',2500,{w:'#e8e0c8',o:'#8a7a58'},
  ['.....ww...','....www...','...www....','...ww.....','..www.....','..www.....','...ww.....','....ww....','.....oo...','..........']]
};
var lista=Object.keys(D);
lista.forEach(function(k){
  ITEMS[k]={n:D[k][0],tip:D[k][1]+' Dá para vender.',v:D[k][2],tesouro:true};
  ICON[k]={p:D[k][3],m:D[k][4]};
});
function peso(k){var v=ITEMS[k].v;return v<=3000?4:v<=6500?3:v<=9000?2:1} // os baratos saem mais
function um(){
  var tot=0,i;for(i=0;i<lista.length;i++)tot+=peso(lista[i]);
  var r=Math.random()*tot;for(i=0;i<lista.length;i++){r-=peso(lista[i]);if(r<=0)return lista[i]}
  return lista[0];
}
window.TESOUROS={lista:lista,sorteia:function(n){var o=[];for(var i=0;i<n;i++)o.push(um());return o}};
})();
