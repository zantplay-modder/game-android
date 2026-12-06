// Painel de cheats (tecla ' ou Esc > Opções > Painel de cheats). Arquivo isolado: para desativar, basta tirar a linha <script src="cheats.js"> do jogo.
// Abas: Geral, Itens, Pessoas, Progresso, Teleporte. O jogo fica pausado enquanto o painel está aberto.
(function(){
'use strict';
var aberto=false,aba=0,filtro='',antesPausa=false,painel=null;
var ABAS=['Geral','Itens','Pessoas','Progresso','Teleporte'];
var $_=function(id){return document.getElementById(id)};
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function msg(s){try{say(s+' (cheat)',3)}catch(e){}}
function bt(c,v,txt,on){return '<button class="cb'+(on?' on':'')+'" data-c="'+c+'"'+(v!==undefined?' data-v="'+esc(v)+'"':'')+'>'+txt+'</button>'}
function sec(t,corpo){return '<div class="cs"><div class="ct">'+t+'</div><div class="cb">'+corpo+'</div></div>'}

// ---------- estilo ----------
var css=document.createElement('style');
css.textContent='#ch{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(96%,820px);height:min(94%,560px);background:#17141dfa;border:3px solid #c28a3a;box-shadow:0 0 0 2px #0d0b10,0 8px 0 rgba(0,0,0,.4);display:flex;flex-direction:column;box-sizing:border-box;font-size:14px;z-index:7;color:var(--ink,#d9cfc0)}'
+'#ch[hidden]{display:none}'
+'#ch .ctabs{display:flex;border-bottom:3px solid #2a2433;background:#100e15}'
+'#ch .ctab{flex:1;text-align:center;padding:8px 2px;cursor:pointer;color:#8a8092;border-bottom:3px solid transparent;margin-bottom:-3px;font-size:13px}'
+'#ch .ctab.on{color:#d9cfc0;border-bottom-color:#c28a3a;background:#1e1a26}'
+'#ch .ctab.x{flex:0 0 44px;font-size:18px}'
+'#ch .cmain{flex:1;overflow:auto;padding:8px 12px;display:grid;gap:8px;align-content:start}'
+'#ch .cfoot{border-top:2px solid #2a2433;padding:4px 10px;color:#8a8092;font-size:11px;text-align:center}'
+'#ch .cs{border-left:3px solid #3a3346;padding:2px 0 2px 8px}#ch .ct{color:#c28a3a;font-size:12px;margin-bottom:4px}'
+'#ch .cb{display:flex;flex-wrap:wrap;gap:5px;align-items:center}'
+'#ch .cb{background:#17141d;border:2px solid #2a2433;color:#d9cfc0;font:inherit;font-size:12px;padding:4px 9px;cursor:pointer;touch-action:manipulation}'
+'#ch .cb:hover,#ch .cb:active{background:#2a2433}#ch .cb.on{border-color:#5f8f9a;background:#1e2a30}'
+'#ch .st{color:#8a8092;font-size:12px}'
+'#ch .li{display:flex;align-items:center;gap:8px;width:100%}#ch .li .g{flex:1;min-width:0}#ch .li .d{color:#8a8092;font-size:12px}'
+'#ch input{background:#100e15;border:2px solid #2a2433;color:#d9cfc0;font:inherit;font-size:13px;padding:4px 8px;width:100%;box-sizing:border-box}'
+'#ch .pip i{display:inline-block;width:8px;height:8px;background:#2a2433;margin-left:2px}#ch .pip i.on{background:#c28a3a}'
+'@media (max-width:520px){#ch{font-size:12px}#ch .ctab{font-size:11px}#ch .cb{font-size:11px;padding:4px 6px}}';
document.head.appendChild(css);

// ---------- dados das abas ----------
var CENAS=[ // [rótulo, cena, x, y, extra]
 ['Quarto','room',128,146],['Garagem','garagem',128,146],['Centro (porta de casa)','city',344,64],
 ['Mercado','shop',128,148],['Sala dos fundos','sala',128,148],['Estoque','estoque',128,148],['Farmácia','pharm',128,148],['Bar dos Amigos','bar',128,148],
 ['Psiquiatria','office',128,148],['Ferro-velho','junk',128,148],['SEINAO','seinao',128,148],['Casa de obras','obraCasa',128,148],
 ['Torre Ônix','luxo',128,148],['Eclipse (boate)','boate',128,148],['Igreja do centro','igreja',128,148],['Delegacia','delegacia',128,148],
 ['Área residencial','resid',760,522,'bus1'],['Posto (loja)','postoR',128,148],['Padaria','padaria',128,148],['Brechó','brecho',128,148],['Tem Tudo Store','temtudo',128,148],
 ['Bar do Italiano','baritaliano',128,148],['Restaurante Sete Reis','sete',128,148],
 ['Área rural','rural',196,736,'bus2'],['Favela','favela',252,752,'bus3'],['Bar do Maluco','barmaluco',128,148],['Posto de saúde (rural)','saudeR',128,148],['Igreja rural','igrejaR',128,148],
 ['Pesqueiro','pesqueiro',128,148],['Casa da Roça','casaP',128,148],['Agropecuária','agro',128,148],['Mercadinho (roça)','mercR',128,148],['Esquina da Carne','esqC',128,148],['Hamburgueria','hambC',128,148],['Boteco do Zé','botC',128,148]
];
var DUNGS=[ // [rótulo, função que leva ao início]
 ['1ª dungeon: Subsolo da Torre Ônix (espelhos)',function(){go('sub0',60,100)}],
 ['2ª dungeon: Torre Ônix II',function(){go('t2a',44,112)}],
 ['Mausoléu da Ônix',function(){if(!NT.maus)NT.maus={boss:0};go('mausA',120,150)}],
 ['3ª dungeon: Pirâmide Ônix',function(){go('pi1',120,140)}],
 ['Mata fechada (caçada)',function(){go('rural',510,110);CACADA.entraMata()}]
];
function ocupado(){try{return !!(dlg||mg.on||cela.on||cut.on||est||viagem||P.dead)}catch(e){return false}}

// ---------- ações ----------
var A={
  din:function(v){money=Math.max(0,money+(+v));msg('Dinheiro agora: '+fm(money))},
  dinzero:function(){money=0;msg('Dinheiro zerado')},
  vida:function(){P.V=100;P.dead=false;msg('Vida cheia')},
  fome:function(){P.F=100;msg('Fome cheia')},
  torp:function(v){P.L=+v;msg('Torpor '+v)},
  torpm:function(){cheatTorpor()},
  tudo:function(){P.V=100;P.F=100;P.dead=false;msg('Vida e fome cheias')},
  hora:function(v){clock+=(+v)*PERIOD/12;msg('+'+v+'h. Agora: '+clockText())},
  ate:function(v){var h=+v,d=(h-hora()+24)%24;if(d<.01)d=24;clock+=d*PERIOD/12;msg('Agora: dia '+day()+', '+clockText())},
  dia:function(){clock+=2*PERIOD;msg('Dia '+day())},
  vel:function(){cheatVelocidade()},
  carro:function(){cheatCarro()},
  tanque:function(){carro.gas=GAS.tanque;msg('Tanque cheio')},
  honra:function(v){if(v==='max')honra=100;else if(v==='min')honra=0;else honraAdd(+v);msg('Honra: '+Math.round(honra))},
  ficha:function(v){if(v==='limpa'){procCrimes=0;msg('Ficha limpa')}else{procCrimes+=+v;procCrimeDia=day();msg('Crimes na ficha: '+procCrimes)}},
  proc:function(v){if(v==='off'){procurado=0;procNivel=0;procAtrop=0;msg('Procurado removido')}else{procSobe(v==='on'?1:+v);msg('Procurado: nível '+nivelProc())}},
  matar:function(){P.V=0},
  item:function(v){var p=v.split('|'),k=p[0],n=+p[1];pack[k]=Math.max(0,(pack[k]||0)+n);msg((ITEMS[k]&&ITEMS[k].n||k)+' ×'+pack[k])},
  itzero:function(v){pack[v]=0},
  saco:function(){sack=true;msg('Saco de lixo (15 latinhas)')},
  sacoref:function(){sack=true;NT.sacoRef=true;msg('Saco reforçado (25 latinhas)')},
  facao:function(){if(window.combateDarArma){combateDarArma('facao');msg('Facão na mochila')}},
  arma:function(v){if(!window.combateDarArma)return;if(combateDarArma(v))msg('Arma na mochila');else msg('Você já tem essa arma')},
  armas:function(){if(!window.combateArmasLista)return;combateArmasLista().forEach(function(w){combateDarArma(w.id)});if(window.combateMunCheia)combateMunCheia();msg('Todas as armas e munição cheia')},
  muni:function(){if(window.combateMunCheia){combateMunCheia();msg('Munição no máximo')}},
  conf:function(v){var p=v.split('|'),k=p[0],n=p[1];var r=REL[k];if(!r)return;r.visto=true;r.conf=n==='max'?10:Math.max(0,Math.min(10,r.conf+(+n)));},
  conhecer:function(){for(var k in REL)REL[k].visto=true;msg('Todos conhecidos')},
  tonho:function(v){lvRep=v==='max'?10:Math.max(0,Math.min(10,lvRep+(+v)));try{lembrar('lava1','Tonho','Cheat: Tonho conhecido.')}catch(e){}},
  doc:function(v){
    if(v==='rg')docs.rg=!docs.rg;
    else if(v==='dip'){docs.diploma=!docs.diploma;if(docs.diploma&&typeof sei==='object'){sei.pago=true;sei.aulas=SEI.aulas}}
    else if(v==='mus'){docs.diplomaMus=!docs.diplomaMus;if(docs.diplomaMus&&typeof sei2==='object'){sei2.pago=true;sei2.aulas=CURSOS[2]?CURSOS[2].aulas:3}}
    else if(v==='apto')docs.apto=!docs.apto;
  },
  obra:function(v){
    var n=+v;BL.dia=-1;
    if(n>=BL.meta){BL.n=BL.meta;obraPronta=true}else{BL.n=n;obraPronta=false}
    obraAplica();msg(n>=BL.meta?'Obra concluída: as duas torres foram erguidas':'Obra no dia '+n+' de '+BL.meta);
  },
  dung:function(){if(window.cheatFimDungeon1)cheatFimDungeon1()},
  pir:function(){if(window.cheatPiramide)cheatPiramide()},
  esgoto:function(){NT.rgEsgoto=1;if(window.combateDarArma)combateDarArma('facao');var m=NT.mae||(NT.mae={v:1,d:-1,irr:0,hits:3,us:{},hum:0,hd:-1,tail:0,contou:1});m.v=1;m.hits=Math.max(3,m.hits||0);m.contou=1;try{relGarante('mae');relMeet('mae')}catch(e){}msg('Esgoto liberado: mãe contou do RG + facão na mochila. Tampa na Rua 4.')},
  dung2:function(){if(window.cheatFimDungeon2)cheatFimDungeon2()},
  dung3:function(){if(window.cheatFimDungeon3)cheatFimDungeon3()},
  roca:function(){try{var s=window.casaRocaSite;if(!s)return;if(s.comprada()){msg('Casa da Roça já é sua');return}money+=s.preco;s.comprar();msg('Casa da Roça comprada')}catch(e){}},
  terco:function(){pack.tercoB=Math.max(1,pack.tercoB||0);msg('Terço branco na mochila')},
  roupa:function(v){ // dá a peça ao jogador (como no brechó) e já veste
    var p=v.split('|');
    if(p[0]==='terno2'){APAR.da('j','terno');APAR.da('c','preta');APAR.veste('terno','preta');msg('Terno: blusa e calça na mochila (Equipamentos), vestido')}
    else if(p[0]==='todas'){var n=0;Object.keys(APAR.jaquetas).forEach(function(i){if(APAR.da('j',i))n++});Object.keys(APAR.calcas).forEach(function(i){if(APAR.da('c',i))n++});msg(n?n+' peças novas em Mochila > Equipamentos':'Já tenho todas as roupas')}
    else{var nova=APAR.da(p[0],p[1]);APAR.veste(p[0]==='j'?p[1]:null,p[0]==='c'?p[1]:null);msg((nova?'Peça nova em Equipamentos, vestida':'Roupa trocada'))}},
  hoje:function(){NT.lavDia=null;BL.dia=-1;NT.garcDia=NT.musDia=NT.empDia=-1;try{turnoDia=0}catch(e){}msg('Trabalhos de hoje liberados de novo')},
  tp:function(v){
    var c=CENAS[+v];if(!c||ocupado())return;
    if(dirigindo){dirigindo=false;carro.loc='rua';carro.x=P.x;carro.y=P.y}
    fechar(true);
    if(bagOpen)toggleBag();ui=false;
    var pr=procurado;procurado=0;
    if(c[4]==='bus1')busAqui=1;else if(c[4]==='bus2')busAqui=2;else if(c[4]==='bus3')busAqui=3;
    go(c[1],c[2],c[3]);
    procurado=pr;
  },
  // início de cada dungeon, sem requisitos (não mexe em progresso, chaves nem horário)
  tpd:function(v){
    var d=DUNGS[+v];if(!d||ocupado())return;
    if(dirigindo){dirigindo=false;carro.loc='rua';carro.x=P.x;carro.y=P.y}
    fechar(true);
    if(bagOpen)toggleBag();ui=false;
    var pr=procurado;procurado=0;
    try{d[1]()}catch(e){msg('Não deu para teleportar: '+e.message)}
    procurado=pr;
  }
};

// ---------- conteúdo das abas ----------
function abaGeral(){
  var h='<div class="st">Dia '+day()+' · '+clockText()+' · '+fm(money)+' · Honra '+Math.round(honra)+' · Vida '+Math.round(P.V)+' · Fome '+Math.round(P.F)+' · Torpor '+Math.round(P.L)+'</div>';
  h+=sec('Dinheiro',bt('din',100000,'+R$ 1.000')+bt('din',1000000,'+R$ 10.000')+bt('din',10000000,'+R$ 100.000')+bt('din',-100000,'−R$ 1.000')+bt('dinzero','','Zerar'));
  h+=sec('Barras',bt('tudo','','Vida e fome cheias')+bt('vida','','Vida')+bt('fome','','Fome')+bt('torp',0,'Torpor 0')+bt('torp',50,'Torpor 50')+bt('torp',100,'Torpor 100')+bt('torpm','','Torpor −25'));
  h+=sec('Tempo',bt('hora',1,'+1h')+bt('hora',3,'+3h')+bt('hora',6,'+6h')+bt('ate',6,'Amanhecer (06h)')+bt('ate',12,'Meio-dia')+bt('ate',20,'20h')+bt('ate',0,'Meia-noite')+bt('dia','','+1 dia'));
  if(window.APAR)h+=sec('Roupas (só visual)','<div class="st" style="width:100%">Jaqueta</div>'+['padrao|De fábrica','azul|Azul','vermelha|Vermelha','terno|Blusa de terno'].map(function(x){var q=x.split('|');return bt('roupa','j|'+q[0],q[1],(NT.roupa?NT.roupa.j:'padrao')===q[0])}).join('')+'<div class="st" style="width:100%">Calça</div>'+['padrao|De fábrica','azul|Azul','vermelha|Vermelha','preta|Preta de terno'].map(function(x){var q=x.split('|');return bt('roupa','c|'+q[0],q[1],(NT.roupa?NT.roupa.c:'padrao')===q[0])}).join('')+'<div class="st" style="width:100%">Conjunto</div>'+bt('roupa','terno2','Terno completo')+bt('roupa','todas','Dar todas as roupas'));
  h+=sec('Jogador e carro',bt('vel','','Velocidade +50%',cheatVel>1)+bt('carro','','Carro na rua')+bt('tanque','','Tanque cheio'));
  h+=sec('Honra e polícia',bt('honra',10,'Honra +10')+bt('honra',-10,'Honra −10')+bt('honra','max','Honra 100')+bt('honra','min','Honra 0')+bt('proc','1','Procurado 1 (branco)')+bt('proc','2','Procurado 2 (amarelo)')+bt('proc','3','Procurado 3 (vermelho)')+bt('proc','off','Limpar procurado')+bt('ficha',1,'Ficha +1 crime')+bt('ficha',5,'Ficha +5 crimes')+bt('ficha','limpa','Limpar ficha')+bt('matar','','Morrer'));
  return h;
}
function abaItens(){
  var f=filtro.toLowerCase(),ks=Object.keys(ITEMS).filter(function(k){return !f||(ITEMS[k].n||k).toLowerCase().indexOf(f)>=0||k.toLowerCase().indexOf(f)>=0});
  var h='<input id="chf" placeholder="Filtrar itens… ('+Object.keys(ITEMS).length+' no jogo)" value="'+esc(filtro)+'">';
  h+=sec('Armas e munição',bt('armas','','Todas as armas + munição')+bt('muni','','Munição cheia')+(window.combateArmasLista?combateArmasLista().map(function(w){return bt('arma',w.id,w.n)}).join(''):''));
  h+=sec('Equipamentos e mochila',bt('facao','','Facão')+bt('arma','enxada','Enxada')+bt('arma','foice','Foice')+bt('arma','ceifadeira','Ceifadeira')+bt('saco','','Saco de lixo')+bt('sacoref','','Saco reforçado')+bt('terco','','Terço branco'));
  h+='<div class="cs"><div class="ct">Itens ('+ks.length+')</div>';
  ks.forEach(function(k){
    var it=ITEMS[k],n=pack[k]||0,ic='';try{ic=typeof ico==='function'&&ICON[k]?ico(k,22):''}catch(e){}
    h+='<div class="li"><span>'+ic+'</span><span class="g">'+esc(it.n||k)+' <span class="d">×'+n+'</span></span>'+bt('item',k+'|1','+1')+bt('item',k+'|5','+5')+bt('item',k+'|-1','−1')+bt('itzero',k,'0')+'</div>';
  });
  return h+'</div>';
}
function abaPessoas(){
  var h=bt('conhecer','','Conhecer todos')+'<div class="st" style="margin-bottom:4px">Confiança de 0 a 10 (os que têm cenas só aparecem na aba Pessoas depois de conhecidos).</div>';
  Object.keys(REL).forEach(function(k){
    var r=REL[k],pips='';for(var i=0;i<10;i++)pips+='<i'+(i<r.conf?' class="on"':'')+'></i>';
    h+='<div class="li"><span class="g">'+esc(r.nome)+(r.visto?'':' <span class="d">(não conhecido)</span>')+'</span><span class="pip">'+pips+'</span>'+bt('conf',k+'|-1','−1')+bt('conf',k+'|1','+1')+bt('conf',k+'|max','10')+'</div>';
  });
  var tp='';for(var j=0;j<10;j++)tp+='<i'+(j<lvRep?' class="on"':'')+'></i>';
  h+='<div class="li"><span class="g">Tonho (Lava-rápido)</span><span class="pip">'+tp+'</span>'+bt('tonho',-1,'−1')+bt('tonho',1,'+1')+bt('tonho','max','10')+'</div>';
  return h;
}
function tog(c,v,txt,on){return bt(c,v,txt+': '+(on?'sim':'não'),on)}
function abaProgresso(){
  var dg=false;try{dg=!!(NT.dun&&NT.dun.fim)}catch(e){}
  var h=sec('Documentos',tog('doc','rg','RG',docs.rg)+tog('doc','dip','Diploma de Ofícios (obra e empilhadeira)',docs.diploma)+tog('doc','mus','Diploma de Música',docs.diplomaMus)+tog('doc','apto','Apartamento da Torre Ônix',docs.apto));
  h+=sec('Obra do centro (dia '+BL.n+'/'+BL.meta+(obraPronta?', concluída':'')+')',bt('obra',0,'Recomeçar (dia 0)')+bt('obra',1,'Dia 1')+bt('obra',2,'Dia 2')+bt('obra',3,'Dia 3')+bt('obra',BL.meta,'Concluir obra (torres prontas)'));
  h+=sec('Eventos',bt('dung','','Concluir a 1ª dungeon (libera a Torre II)')+bt('dung2','','Concluir a 2ª dungeon (libera a Excalibur)')+bt('pir','','Liberar a 3ª dungeon (Pirâmide Ônix)')+bt('esgoto','','Liberar o esgoto (mãe falou do RG)')+bt('dung3','','Concluir a 3ª dungeon (fecha o buraco da Boca)')+bt('roca','','Comprar a Casa da Roça')+bt('terco','','Ganhar o terço branco')+bt('hoje','','Liberar os trabalhos de hoje'));
  return h;
}
function abaTele(){
  var h='<div class="st">Teleporta ignorando horário de funcionamento e polícia.</div><div class="cb">';
  CENAS.forEach(function(c,i){h+=bt('tp',i,esc(c[0]))});
  h+='</div>';
  h+='<div class="st" style="margin-top:8px">Dungeons: vai direto para o início, sem precisar de requisitos.</div><div class="cb">';
  DUNGS.forEach(function(d,i){h+=bt('tpd',i,esc(d[0]))});
  return h+'</div>';
}
function conteudo(){return [abaGeral,abaItens,abaPessoas,abaProgresso,abaTele][aba]()}
function desenha(){
  if(!painel)return;
  var foco=document.activeElement&&document.activeElement.id==='chf',pos=foco?document.activeElement.selectionStart:0,sc0=painel.querySelector('.cmain');var top=sc0?sc0.scrollTop:0;
  var t='<div class="ctabs">';ABAS.forEach(function(n,i){t+='<div class="ctab'+(i===aba?' on':'')+'" data-t="'+i+'">'+n+'</div>'});t+='<div class="ctab x" data-x="1">✕</div></div>';
  painel.innerHTML=t+'<div class="cmain">'+conteudo()+'</div><div class="cfoot">Só para testes · tecla \' ou Esc fecha · o jogo fica pausado</div>';
  var m=painel.querySelector('.cmain');if(m)m.scrollTop=top;
  if(foco){var i2=$_('chf');if(i2){i2.focus();try{i2.setSelectionRange(pos,pos)}catch(e){}}}
}

// ---------- abrir / fechar ----------
function abrir(){
  if(aberto)return;
  var mn=$_('mn');if((mn&&mn.classList.contains('on'))||window.pausa||window.alcIntroOn)return;
  if(!painel){painel=document.createElement('div');painel.id='ch';painel.hidden=true;$_('c').parentNode.appendChild(painel);
    painel.addEventListener('click',function(e){
      var t=e.target.closest?e.target.closest('[data-c],[data-t],[data-x]'):null;if(!t)return;
      if(t.dataset.x){fechar();return}
      if(t.dataset.t!==undefined){aba=+t.dataset.t;desenha();return}
      var f=A[t.dataset.c];if(f){try{f(t.dataset.v)}catch(err){try{say('Erro no cheat: '+err.message,4)}catch(x){}}}
      if(aberto)desenha();
    });
    painel.addEventListener('input',function(e){if(e.target.id==='chf'){filtro=e.target.value;desenha()}});
  }
  antesPausa=false;aberto=true;window.pausa=true;painel.hidden=false;
  try{keys.ArrowUp=keys.ArrowDown=keys.ArrowLeft=keys.ArrowRight=false}catch(e){}
  desenha();
}
function fechar(mudou){
  if(!aberto)return;
  aberto=false;painel.hidden=true;window.pausa=false;try{last=performance.now()}catch(e){}
}
addEventListener('keydown',function(e){
  var alvo=e.target,digitando=alvo&&(alvo.tagName==='INPUT'||alvo.tagName==='TEXTAREA');
  if(aberto){
    if(e.key==="'"&&!digitando||e.key==='Escape'){e.stopImmediatePropagation();e.preventDefault();fechar();return}
    if(!digitando){e.stopImmediatePropagation();if(e.key.indexOf('Arrow')===0||e.key===' ')e.preventDefault()}
    else e.stopImmediatePropagation();
    return;
  }
  if(e.key==="'"&&!digitando&&!e.ctrlKey&&!e.metaKey&&!e.altKey){e.preventDefault();e.stopImmediatePropagation();abrir()}
},true);
addEventListener('keyup',function(e){if(aberto)e.stopImmediatePropagation()},true);
window.alcCheats={abrir:abrir,fechar:fechar,aberto:function(){return aberto},acao:A,cenas:CENAS,dungs:DUNGS};
})();
