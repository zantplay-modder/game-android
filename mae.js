// A MÃE: mora na casa grande da fazenda do açude (perto do ponto de ônibus, do outro lado da estrada do lote da Casa da Roça).
// Só se fala com ela pela porta, uma vez por dia, com o torpor até 70. Ela já deu o filho como perdido.
// Humor do dia (sorteado): cansada, fria ou debochada. O tom certo (apaziguador, neutro, soberbo) agrada. 3 acertos acumulados com conquistas
// diferentes e ela conta onde o RG foi parar (esgoto do centro). Estado em NT.mae (vai no save). NT.rgEsgoto=1 libera a pista para a futura dungeon.
(function(){
'use strict';
var NOME='Mãe',TORP=70,DIN=50000; // menos de R$ 500 = "sem dinheiro"
var DOOR={x:364,y:672};

function M(){return NT.mae||(NT.mae={v:0,d:-1,irr:0,hits:0,us:{},hum:0,hd:-1,tail:0,contou:0})}
function semCasa(){try{return !!alcAluguel.acordar().semCasa}catch(e){return false}}

// conquistas que o jogador pode contar; "s" soberbo, "n" neutro, "a" apaziguador
var CONQ=[
 {id:'alug',nome:'O aluguel em dia',ok:function(){return alcAluguel.inicialAtiva()},
  s:'Pago meu aluguel em dia. Tem muito homem que não consegue isso.',n:'O aluguel está em dia.',a:'Eu sei que não é muito, mas estou conseguindo manter a casa. Queria que a senhora soubesse.'},
 {id:'apto',nome:'O apartamento',ok:function(){var u=alcAluguel.unidade('ap12');return !!u&&!u.despejado},
  s:'Tenho um apartamento. Subi de vida, goste ou não.',n:'Aluguei um apartamento no prédio.',a:'Consegui um apartamento. Não é nada demais, mas é o meu teto.'},
 {id:'roca',nome:'O lote ao lado',ok:function(){return !!(window.CASAP&&CASAP.lote)},
  pre:'Eu vi a placa, o movimento no lote ao lado. Só não imaginei que fosse você.',
  s:'Comprei o lote ao lado. Agora sou seu vizinho, queira a senhora ou não.',n:'O lote ao lado é meu. Eu comprei.',a:'Comprei o lote aqui do lado. É pequeno e está em ruínas, mas é meu. Queria que a senhora soubesse.'},
 {id:'gar',nome:'A garagem',ok:function(){return !!(window.CASAP&&CASAP.lote&&CASAP.it&&CASAP.it.garagem)},
  pre:'Ouvi as obras. Barulho o dia inteiro.',
  s:'Construí uma garagem no lote. Tenho vaga própria para o meu carro.',n:'Construí uma garagem no lote.',a:'Construí uma garagem. Nada demais, mas me dá um pouco de ordem.'},
 {id:'trat',nome:'O trator e a lavoura',ok:function(){return !!((window.CASAP&&CASAP.tr)||NT.lavDia!=null)},
  pre:'Vi o trator passando. Achei que era outra pessoa.',
  s:'Estou lavrando terra com trator. Tem gente que me paga por isso.',n:'Trabalho com trator e lavoura.',a:'Tenho trabalhado na terra, de trator mesmo. Cansa, mas me faz bem.'},
 {id:'dip',nome:'O diploma de Ofícios',ok:function(){return !!docs.diploma},
  s:'Tirei o diploma de Ofícios. Me aceitam em qualquer obra.',n:'Tenho o diploma de Ofícios da Construção.',a:'Fiz o curso e tirei o diploma de Ofícios. Foi difícil, mas eu fiz.'},
 {id:'honra',nome:'A honra limpa',ok:function(){return honra>=65&&!honraSuja()},
  s:'Ninguém na cidade fala mal de mim. Meu nome está limpo.',n:'Meu nome está limpo. Sem ficha na polícia.',a:'Estou me mantendo longe de confusão. As pessoas já me olham diferente.'},
 {id:'din',nome:'O dinheiro guardado',ok:function(){return money>=300000},
  s:'Tenho dinheiro guardado. Não passo mais aperto.',n:'Tenho dinheiro guardado.',a:'Estou conseguindo guardar um pouco. Pela primeira vez em muito tempo.'}
];
var CERTO=['a','n','s']; // humor 0 cansada -> apaziguador; 1 fria -> neutro; 2 debochada -> soberbo
var ABRE=[
 ['Eu já nem tenho forças pra isso.','Eu só queria um dia de paz...','(Ela suspira do outro lado da porta.) Como eu estou cansada.'],
 ['Fala logo.','Tenho o que fazer. Fala.','(Um silêncio longo.) ...Fala.'],
 ['Olha só, o grande homem. O que o rei quer hoje?','Ora, ora. Veio mendigar de novo, ou veio me contar uma piada?','Mais uma visita ilustre. Estou até emocionada.']
];
var RE=[
 {a:'...Eu ouvi. Pelo menos você disse sem gritar.',s:'Isso é um troféu pra você? Sai daqui.',n:'Nem pra tentar me alcançar. Tchau.'},
 {n:'Anotado.',s:'Não estou impressionada. Nunca vou estar.',a:'Para de me pedir colo.'},
 {s:'Humpf. Pelo menos levantou a voz por algo que presta.',a:'Chorando de novo. Sai.',n:'Fala alguma coisa, então. Ou vai embora.'}
];
var BEBADO=['Olha o seu estado. Você nunca vai mudar.','(Ela sente o cheiro pela fresta da porta.) Você nunca vai mudar.','Bêbado de novo. Você nunca vai mudar. Vai embora.'];
var IRRITA=['Eu já falei com você hoje. Vai embora.','Já disse para sair! Você não escuta nada?','SAI DA MINHA PORTA!'];
var PROM=[['Eu vou melhorar.','Promessa. Eu já ouvi mil. Some.'],['Estou tentando, mãe.','Tentando o quê? Esvaziar outra garrafa?'],['Preciso de uma chance.','Chance eu te dei todas. Acabaram.']];
var RG0=['Não vou ajudar um bêbado a cuidar das próprias coisas.','Vai embora.'];
var RG1=['Eu não ajudo bêbado a cuidar das próprias coisas.','Mas você veio sóbrio. Eu reparei.'];
var RG2=['Ainda não vou te ajudar. Mas você não está mais tão bêbado quanto antes.','...Não parece.'];
var HIST=[
 'Você veio de madrugada. Batendo, chorando, fedendo.',
 'Eu abri uma fresta. Você caiu de joelhos e disse que tinha jogado tudo no esgoto.',
 'Tudo. Documentos, carteira, até o que sobrou de dignidade.',
 'Disse que foi no esgoto do centro. Se ainda estiver lá, é um milagre. Deve ter ido embora com a correnteza faz tempo.',
 'Eu não vou te ajudar a procurar. Lá embaixo é a sua conta.',
 'Isso não é perdão. É só pra você parar de aparecer aqui perguntando.'
];
function pk(a){return a[Math.floor(Math.random()*a.length)]}
function M_(l){return l.map(function(t){return [NOME,t]})}

// ---------------- painel de escolhas ----------------
var modo='menu',ptxt='',sel=-1,ordem=['s','n','a'];
function humor(){var m=M();if(m.hd!==day()){m.hd=day();m.hum=Math.floor(Math.random()*3);m.tail=Math.floor(Math.random()*3)}return (ABRE[m.hum]&&ABRE[m.hum][m.tail])||'Então? Fala.'}
function fr(){return humor()}
function abre(m,t0){if(m==='menu')t0=humor();modo=m;ptxt=t0||'';bagMode='mae';bagOpen=true;$('bag').hidden=false;$('mm').hidden=true;ui=true;render()}
function fecha(){bagOpen=false;$('bag').hidden=true;$('mm').hidden=true;ui=false}
function disponiveis(){return CONQ.map(function(c,i){return i}).filter(function(i){var c=CONQ[i];return !M().us[c.id]&&c.ok()})}
function render(){
  var h='<div class="it"><b>'+NOME+'</b><span>"'+ptxt+'"</span></div><div class="it">';
  if(modo==='fim3')h+='<button class="b" data-j="mae_rg">Perguntar sobre o RG</button><button class="b" data-x="1">Sair</button>';
  else if(modo==='so')h+='<button class="b" data-j="mae_aj">Oferecer ajuda</button><button class="b" data-x="1">Sair</button>';
  else if(modo==='menu')h+='<button class="b" data-j="mae_rg">Perguntar sobre o RG</button><button class="b" data-j="mae_mud">Falar sobre mudança</button>'+(M().contou?'<button class="b" data-j="mae_aj">Oferecer ajuda</button>':'')+'<button class="b" data-x="1">Sair</button>';
  else if(modo==='conq'){disponiveis().forEach(function(i){h+='<button class="b" data-j="mae_c'+i+'">'+CONQ[i].nome+'</button>'});h+='<button class="b" data-j="mae_vol">Voltar</button>'}
  else if(modo==='tom'){ordem.forEach(function(k,i){h+='<button class="b" data-j="mae_t'+i+'">'+CONQ[sel][k]+'</button>'});h+='<button class="b" data-j="mae_vol">Voltar</button>'}
  else if(modo==='prom'){PROM.forEach(function(p,i){h+='<button class="b" data-j="mae_p'+i+'">'+p[0]+'</button>'});h+='<button class="b" data-j="mae_vol">Voltar</button>'}
  $('bag').innerHTML=h+'</div>';
}
EXTR.mae=render;

function historia(m){
  m.contou=1;NT.rgEsgoto=1;
  try{relGarante('mae');relMeet('mae')}catch(e){}
  lembrar('mae1',NOME,'A minha mãe disse que, num porre, joguei o RG e tudo mais no esgoto do centro. Pode já ter sido levado pela correnteza.');
}
function rg(){
  var m=M(),L;
  var volta=function(){abre('menu',fr())};
  if(m.contou)return talk([[NOME,'Já te falei. No esgoto do centro. Não me pergunta de novo.']],volta);
  if(m.hits>=3){L=[['Você','Perdi meu RG. Você sabe de alguma coisa?']].concat(M_(HIST));return talk(L,function(){historia(m);abre('menu')})}
  L=[['Você','Perdi meu RG. Você sabe de alguma coisa?']].concat(M_(m.hits===0?RG0:m.hits===1?RG1:RG2));
  talk(L,volta);
}
function tenta(i,k){
  var m=M(),c=CONQ[i],hit=k===CERTO[m.hum],L=[['Você',c[k]]];
  if(c.pre)L.push([NOME,c.pre]);
  L.push([NOME,RE[m.hum][k]]);
  if(hit){
    m.hits++;m.us[c.id]=1;
  }
  talk(L,function(){
    if(hit&&m.hits>=3&&!m.contou){m.irr=3;m.agiu=1;abre('fim3',humor())} // só RG ou sair; se sair, ela não fala mais hoje
  });
}
function temTrator(){try{return !!CASAP.tr}catch(e){return false}}
function temRegador(){try{return (pack.regador||0)>0||(pack.regadorG||0)>0||(pack.regadorX||0)>0}catch(e){return false}}
function ajuda(){
  var m=M(),tr=temTrator(),rd=temRegador(),L;
  if(!tr&&!rd){
    m.pendAj=day();
    return talk([['Você','Posso ajudar com a horta.'],[NOME,'...Pode.'],[NOME,'Mas não vou te emprestar o meu regador. Compra um na agropecuária e volta.'],[NOME,'Hoje ainda. Eu não mudo de ideia até de noite.']],function(){fecha()});
  }
  m.pendAj=-1;
  if(tr){
    L=m.aj?[['Você','Vim ajudar na horta.'],[NOME,'Vai. O repolho não se rega sozinho.']]:[['Você','Posso ajudar na horta. Tenho um trator.'],[NOME,'...Um trator.'],[NOME,'Pode. Passa por cima do repolho, mas devagar.']];
  }else{
    L=m.aj?[['Você','Vim ajudar na horta.'],[NOME,'Vai.']]:[['Você','Posso ajudar na horta. Já tenho um regador.'],[NOME,'...Pode. Vai pelos fundos.']];
  }
  if(!m.aj)lembrar('mae2',NOME,'Minha mãe aceitou minha ajuda na horta de repolho, nos fundos da casa dela. Ajudar aumenta a confiança dela comigo.');
  m.aj=1;
  talk(L,function(){fecha();window.maeRegaIniciar(tr?'trator':'regador')});
}
EXTH.mae=function(j){
  var m=M(),n=+(j.replace(/\D/g,''));
  if(j==='mae_aj'||j==='mae_rg'||j==='mae_mud')m.agiu=1;
  if(j==='mae_rg'&&modo==='fim3')m.irr=0;
  if(j==='mae_aj'){fecha();ajuda();return}
  if(j==='mae_rg'){fecha();rg();return}
  if(j==='mae_mud'){
    if(semCasa()||money<DIN||!disponiveis().length)return abre('prom','Então fala.');
    return abre('conq','Então fala.');
  }
  if(j==='mae_vol'){return abre('menu',fr())}
  if(j.indexOf('mae_c')===0){sel=n;ordem=['s','n','a'].sort(function(){return Math.random()-.5});return abre('tom','Estou ouvindo.')}
  if(j.indexOf('mae_t')===0){fecha();tenta(sel,ordem[n]);return}
  if(j.indexOf('mae_p')===0){fecha();talk([['Você',PROM[n][0]],[NOME,PROM[n][1]]]);return}
};

// ---------------- a porta ----------------
function fala(){
  if(dlg||P.dead)return;
  var m=M();
  if(m.contou)try{relGarante('mae');relMeet('mae')}catch(e){}
  if(P.L>TORP)return talk([['Você','(Bato na porta.)'],[NOME,pk(BEBADO)]]);
  if(!m.v){
    m.v=1;m.d=day();
    lembrar('mae0',NOME,'Minha mãe mora na casa grande perto do ponto de ônibus, na área rural. Só fala pela porta, uma vez por dia, e só se eu estiver sóbrio.');
    return talk([['Você','(Bato na porta.)'],[NOME,'Quem é?'],[NOME,'...'],[NOME,'...Eu sei quem é. Pela batida.'],[NOME,'Não abro. Fala daí.']],function(){
      abre('prim','Fala.');
    });
  }
  if(m.pendAj===day()&&m.contou)return talk([['Você','(Bato na porta.)'],[NOME,'Voltou. Trouxe o regador?']],function(){abre('so','Então?')});
  if(m.d===day()&&m.frd===day()&&!m.agiu)return talk([['Você','(Bato na porta.)'],[NOME,humor()]],function(){abre('menu')});
  if(m.d===day()){
    var s=Math.min(m.irr,3);m.irr++;
    if(s>=3)return say('Ela não responde mais.',3);
    return talk([[NOME,IRRITA[s]]]);
  }
  m.d=day();m.irr=0;
  if(m.hd!==day()){m.hd=day();m.hum=Math.floor(Math.random()*3);m.tail=Math.floor(Math.random()*3)}
  m.frd=day();m.agiu=0;
  // só a mãe cansada abre com "Você de novo..."; as falas da fria e da debochada já são o cumprimento (senão ela dá oi duas vezes)
  talk(m.hum===0?[[NOME,'Você de novo. O que quer dessa vez?'],[NOME,humor()]]:[[NOME,humor()]],function(){abre('menu')});
}
// primeira visita: três jeitos de chegar na porta
var PRIM=[['Mãe, sou eu.','Sei. Meu filho morreu faz tempo. Quem ficou foi o que bate na porta.'],['Preciso de ajuda.','Todo mundo precisa, mas aqui você não encontra mais nada. Eu parei de atender.'],['Só vim ver se você estava bem.','Estou bem há anos. Desde que você parou de aparecer.']];
var rend=render;
render=function(){
  if(modo!=='prim')return rend();
  var h='<div class="it"><b>'+NOME+'</b><span>"'+ptxt+'"</span></div><div class="it">';
  PRIM.forEach(function(p,i){h+='<button class="b" data-j="mae_f'+i+'">'+p[0]+'</button>'});
  $('bag').innerHTML=h+'</div>';
};
EXTR.mae=function(){render()};
var h0=EXTH.mae;
EXTH.mae=function(j){
  if(j.indexOf('mae_f')===0){var n=+j.replace(/\D/g,'');fecha();talk([['Você',PRIM[n][0]],[NOME,PRIM[n][1]]]);return}
  h0(j);
};

OBS.rural.push({x:DOOR.x,y:DOOR.y,my:-24,r:20,f:fala});
window.maeFala=fala;window.MAE={conq:CONQ,estado:M};
})();
