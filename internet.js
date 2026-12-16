// App "Internet" do notebook: um navegador com lista de sites. Primeiro site: alugafacil.com (casas para alugar, com foto do exterior tirada do próprio jogo).
// Arquivo isolado. Depende de notebook.js (addApp, modo "pleno"), aluguel.js (alcAluguel) e dos desenhos das áreas (modo foto em draw()).
(function(){
'use strict';
var fm2=function(c){return typeof fm==='function'?fm(c):'R$ '+(c/100).toFixed(2).replace('.',',')};
var pg='home',conf=null,msg='',fotos={};
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}

// ---------- fotos do exterior: o jogo desenha a fachada de dia e a imagem é guardada ----------
var FOTOS={
  ini:{sc:'city',x:224,y:0,h:132},
  casal:{sc:'resid',x:305,y:430,h:150},
  ap12:{sc:'resid',x:897,y:402,h:160},
  roca:{sc:'rural',x:850,y:614,h:150},
  barraco:{sc:'rural',x:60,y:430,h:150},
  favA:{sc:'favela',x:82,y:300,h:130},
  favB:{sc:'favela',x:862,y:562,h:130}
};
function tira(id){
  if(fotos[id])return fotos[id];
  var f=FOTOS[id];if(!f)return '';
  var sv={sc:sc,x:P.x,y:P.y,clock:clock,ped:PED,cars:CARS,tt:t};
  try{
    sc=f.sc;P.x=-9999;P.y=-9999;clock=14*PERIOD+PERIOD*5/2;PED=[];CARS=[];t+=.1;
    window.__foto=[f.x,f.y];draw();window.__foto=null;
    var c=document.createElement('canvas');c.width=240;c.height=f.h;
    c.getContext('2d').drawImage(cv,0,0,240,f.h,0,0,240,f.h);
    fotos[id]=c.toDataURL('image/png');
  }catch(e){window.__foto=null;fotos[id]=''}
  sc=sv.sc;P.x=sv.x;P.y=sv.y;clock=sv.clock;PED=sv.ped;CARS=sv.cars;
  try{draw()}catch(e){}
  return fotos[id];
}

// ---------- anúncios ----------
function anuncios(){
  var A=window.alcAluguel,ini=!A.estado().despejado;
  return [
    {id:'ini',nome:'Casa do Centro',lugar:'Rua 1 · Centro',valor:15000,
     txt:'Quarto único com cama, mesa, geladeira e uma janela que não quer ser olhada. Perto de tudo, longe de qualquer conforto.',tags:['Quarto único','Sem depósito','Centro'],
     estado:ini?(A.renovavel('ini')?'renovar':'mora'):'livre',alugar:function(){return A.pagar()}},
    {id:'casal',nome:'Casa da Padaria',lugar:'Área residencial · ao lado da padaria',valor:23000,
     txt:'Quarto e sala com sofá, cama melhor, mesa para o notebook e armário-depósito que guarda suas coisas mesmo se o aluguel atrasar. Vem com uma garrafa de vodca barata na mesa de centro.',tags:['Depósito','Sofá','Vodca inclusa'],
     estado:est('casal'),alugar:function(){return A.alugar('casal')}},
    {id:'ap12',nome:'Apartamento 12',lugar:'Edifício Primavera · Área residencial',valor:30000,
     txt:'Cozinha americana, cama de verdade, mesa para o notebook e depósito seguro. Prédio com porteiro e garagem. Vem com vinho tinto.',tags:['Cozinha americana','Depósito','Garagem'],
     estado:est('ap12'),alugar:function(){return A.alugar('ap12')}},
    {id:'barraco',nome:'Casa de Tijolo',lugar:'Área rural · Vila',valor:17000,
     txt:'Quarto único de tijolo à vista, tão decadente quanto o do centro, só que mais barato. Cama, mesa, geladeira e uma garrafa de uísque que já veio aberta. Sem depósito. Aluga-se também pela porta, das 06h às 22h.',tags:['Quarto único','Tijolo à vista','Sem depósito'],
     estado:est('barraco'),alugar:function(){return A.alugar('barraco')}},
    {id:'favA',nome:'Barraco da Viela',lugar:'Favela · lote oeste',valor:8000,
     txt:'O aluguel mais barato da rede: um quarto só, de tijolo nu e cimento rachado. Tem cama, uma mesinha para o notebook e uma mesa com pinga barata. Sem depósito. Aluga-se também pela porta, das 06h às 22h.',tags:['Quarto único','Tijolo nu','Mais barato'],
     estado:est('favA'),alugar:function(){return A.alugar('favA')}},
    {id:'favB',nome:'Casa do Beco',lugar:'Favela · lote leste',valor:10000,
     txt:'Quarto único de paredes pintadas de verde, já descascando. Cama, mesa para o notebook, mesa com pinga barata e uma geladeira que funciona. Sem depósito. Aluga-se também pela porta, das 06h às 22h.',tags:['Geladeira','Quarto único','Sem depósito'],
     estado:est('favB'),alugar:function(){return A.alugar('favB')}},
    {id:'roca',venda:true,nome:'Casa da Roça',lugar:'Área rural · terreno abandonado',valor:100000,
     txt:'Casa velha no meio do mato, com terreno. Não é aluguel: é compra de verdade, em taxa única, e o imóvel passa a ser seu para sempre. Está vazia e precisa de reforma: limpeza, janela e móveis, tudo por sua conta.',tags:['À venda','Compra definitiva','Precisa de reforma'],
     estado:window.casaRocaSite&&casaRocaSite.comprada()?'mora':'livre',alugar:function(){var ok=casaRocaSite.comprar();if(ok)delete fotos.roca;return ok}}
  ];
}
function est(id){var u=alcAluguel.unidade(id);return !u?'livre':u.despejado?'atrasada':alcAluguel.renovavel(id)?'renovar':'mora'}

// ---------- páginas ----------
function chrome(url,tit){
  return '<div class="nt-bar"><button class="nt-b" data-ap="back"'+(pg==='home'?' disabled':'')+'>‹</button><div class="nt-url"><span class="nt-lock">●</span> '+esc(url)+'</div><button class="nt-b nt-x" data-a="volta">✕</button></div>';
}
function home(){
  return chrome('inicio.rede')+'<div class="nt-pg nt-home"><div class="nt-logo">REDE<span>.</span></div><div class="nt-sub">Sites disponíveis</div>'
   +'<div class="nt-tiles"><button class="nt-tile" data-ap="site" data-s="alq"><span class="nt-fav" style="background:#ff6a2b">af</span><b>alugafacil.com</b><small>Casas e apartamentos para alugar</small></button><button class="nt-tile" data-ap="site" data-s="emp"><span class="nt-fav" style="background:#2f6bff">eJ</span><b>empregaja.com</b><small>Vagas de emprego da cidade</small></button><button class="nt-tile" data-ap="site" data-s="bet"><span class="nt-fav" style="background:#0d7a3a;color:#ffd21a">S7</span><b>sorte7.bet</b><small>Cassino online: tigrinho e roleta</small></button><button class="nt-tile" data-ap="site" data-s="tag"><span class="nt-fav" style="background:#7a4ab8;color:#fff">tg</span><b>tagarela.com</b><small>A rede social da cidade. Só texto, nenhum filtro</small></button><button class="nt-tile" data-ap="site" data-s="cdc"><span class="nt-fav" style="background:#8a1a1a;color:#e8c14a">CdC</span><b>cdcnews.com</b><small>CdC News: as notícias da cidade</small></button></div>'
   +'<div class="nt-rod">Mais sites em breve.</div></div>';
}
function alq(){
  var L=anuncios(),h=chrome('alugafacil.com');
  h+='<div class="nt-pg af"><div class="af-top"><div class="af-logo"><span>aluga</span>fácil<i>.com</i></div><div class="af-din">Seu saldo: <b>'+fm2(money)+'</b></div></div>'
   +'<div class="af-hero"><h1>Achou. Alugou. Mudou.</h1><p>Sem fiador, sem fila e sem ninguém olhando para você de cima a baixo.</p></div>';
  if(msg)h+='<div class="af-msg">'+msg+'</div>';
  h+='<div class="af-ttl">'+L.length+' imóveis disponíveis</div><div class="af-lista">';
  L.forEach(function(a){
    var tem=money>=a.valor,foto=tira(a.id),vd=a.venda;
    h+='<div class="af-card"><div class="af-foto">'+(foto?'<img alt="Fachada: '+esc(a.nome)+'" src="'+foto+'">':'')+(vd?'<b class="af-vd">COMPRA</b>':'')+((a.estado==='mora'||a.estado==='renovar')?'<em>'+(vd?'Você é o dono':'Você mora aqui')+'</em>':'')+'</div>'
     +'<div class="af-info"><h3>'+esc(a.nome)+'</h3><div class="af-lug">'+esc(a.lugar)+'</div><p>'+esc(a.txt)+'</p>'
     +'<div class="af-tags">'+a.tags.map(function(t){return '<span>'+esc(t)+'</span>'}).join('')+'</div>'
     +'<div class="af-pre"><div><b>'+fm2(a.valor)+'</b><small>'+(vd?' taxa única, sem aluguel':' a cada 2 semanas, pago adiantado')+'</small></div>';
    if(a.estado==='mora')h+='<button class="af-btn" disabled>'+(vd?'Imóvel comprado':'Alugada por você')+'</button>';
    else{
      var rot=vd?'Comprar a casa':a.estado==='atrasada'?'Pagar atraso e reativar':a.estado==='renovar'?'Renovar aluguel':'Alugar agora';
      if(conf===a.id&&vd)h+='<div class="af-aviso"><b>Atenção: você está COMPRANDO a casa de fato.</b> Não é aluguel: é pagamento único de '+fm2(a.valor)+' e o imóvel passa a ser seu. A casa está abandonada e <b>precisa de reforma</b> (limpeza, janela e móveis), e esses gastos são todos por sua conta.</div>';
      if(conf===a.id)h+='<button class="af-btn go" data-ap="alugar" data-id="'+a.id+'"'+(tem?'':' disabled')+'>Confirmar: pagar '+fm2(a.valor)+'</button><button class="af-btn ghost" data-ap="cancela">Cancelar</button>';
      else h+='<button class="af-btn" data-ap="alugar" data-id="'+a.id+'"'+(tem?'':' disabled')+'>'+rot+'</button>';
      if(!tem)h+='<div class="af-falta">Saldo insuficiente.</div>';
    }
    h+='</div></div></div>';
  });
  h+='</div><div class="af-rod">AlugaFácil Intermediações Ltda. · Aluguéis: o contrato vale a partir do pagamento; a primeira cobrança é debitada na hora e as próximas vencem a cada 2 semanas.</div></div>';
  return h;
}
// ---------- empregaja.com: sorteio diário de vagas (1 nos dias 1-10, 2 nos dias 11-20, 3 do dia 21 em diante) ----------
function pf(fn,d){try{var v=fn();return typeof v==='number'?v:d}catch(e){return d}}
var VAGAS=[
 {id:'obra',ativa:function(){return typeof obraPronta==='undefined'||!obraPronta},cargo:'Servente de obra',emp:'Obra do Centro',lugar:'Centro',qual:true,ini:'OB',cor:'#e08a00',
  pag:function(){return 'por serviço'},txt:'Obra em andamento procura gente para carriola, nível e massa.'},
 {id:'merc',cargo:'Auxiliar de estoque',emp:'Mercado do Seu Almir',lugar:'Centro',qual:false,ini:'MA',cor:'#2a9a6a',
  pag:function(){return fm2(pf(function(){return TURNO.pago},2000))+' por turno'},txt:'Descarga de caixas e organização do estoque. Pontualidade e sobriedade.'},
 {id:'garc',cargo:'Garçom',emp:'Bar do Italiano',lugar:'Centro',qual:false,ini:'BI',cor:'#a8323e',
  pag:function(){return fm2(pf(function(){return garcomPaga()},4000))+' por turno + gorjetas'},txt:'Atendimento no salão. Agilidade e boa memória para pedidos.'},
 {id:'mus',cargo:'Músico ao vivo',emp:'Restaurante Sete Reis',lugar:'Área residencial',qual:true,ini:'SR',cor:'#7a4ab8',
  pag:function(){return fm2(pf(function(){return musicaPaga()},0))+' por show + gorjetas'},txt:'Apresentação noturna para o público da casa.'},
 {id:'lav',ativa:function(){return !!(window.lavDisponivel&&lavDisponivel())},cargo:'Operador de trator (lavoura)',emp:'Fazenda do Celeiro',lugar:'Área rural',qual:true,ini:'HL',cor:'#4a8a3a',
  pag:function(){return fm2(window.LAV?LAV.paga:12000)+' por serviço · 1 por semana'},txt:'Plantar e regar a lavoura com o trator, contra o relógio. O Hélio fica no portão da fazenda quando há serviço.'},
 {id:'emp',cargo:'Operador de empilhadeira',emp:'Armazém da Roça',lugar:'Área rural',qual:true,ini:'AR',cor:'#c0a020',
  pag:function(){return fm2(pf(function(){return empPaga()},0))+' por turno'},txt:'Movimentação de paletes no recebimento do armazém.'},
 {id:'lava',cargo:'Lavador de carros',emp:'Estacionamento da TEM TUDO',lugar:'Área residencial',qual:false,ini:'LR',cor:'#2a8ab8',
  pag:function(){return 'por carro limpo, até '+fm2(typeof lvTeto==='function'?lvTeto():5000)+' · 24h'},txt:'Lava-rápido do estacionamento. Cuidado para não arranhar: o dono desconta de cada arranhão.'},
 {id:'capi',cargo:'Capinagem de quintal',emp:'Moradores da região',lugar:'Área residencial',qual:false,ini:'CQ',cor:'#5a9a3a',
  pag:function(){return 'até '+fm2(typeof CAP==='object'?CAP.base+CAP.extra:3000)+' por quintal'},txt:'Pagam para capinar o quintal, das 6h às 18h. Bata de porta em porta: nem todo mundo precisa de serviço no dia.'},
 {id:'gcp',cargo:'Garçom na pista',emp:'Boate Eclipse',lugar:'Centro',qual:false,ini:'EC',cor:'#c43d6b',
  pag:function(){return fm2(typeof gcPagoAtual==='function'?gcPagoAtual():2000)+' por noite'},txt:'Levar copos do bar até as mesas sem esbarrar em ninguém. Copo que some da bandeja é descontado. Fale com o barman.'},
 {id:'dj',cargo:'DJ',emp:'Bailão · Festa da quadra',lugar:'Favela',qual:true,ini:'BA',cor:'#c8329a',
  pag:function(){return fm2(typeof djPagaBailao==='function'?djPagaBailao():9000)+' por set + gorjetas'},txt:'Cabine do DJ no Bailão (seg a sáb, 20h às 4h) e na festa da quadra (domingo). Um set por noite. Exige o diploma de Iniciação Musical.'},
 {id:'cac',cargo:'Controle de pragas',emp:'Sítio do Seu Anselmo',lugar:'Área rural',qual:false,ini:'SA',cor:'#4a6a3a',
  pag:function(){return 'por cabeça'},txt:'Propriedade rural com problemas de fauna. Serviço de risco.'}
];
var OPORT=[
 {id:'pesq',cargo:'Compra de peixes',emp:'Pesqueiro',lugar:'Área rural',ini:'PQ',cor:'#2a7a9a',pag:'pagamento por peixe',txt:'O Pesqueiro compra os peixes pescados no lago (a pesca é livre) e vende varas melhores.'},
 {id:'agro',cargo:'Compra de colheita e gado',emp:'Agropecuária',lugar:'Área rural',ini:'AG',cor:'#8a6a2a',pag:'pagamento por item',txt:'Compra colheita e gado, e também vende sementes e animais para quem quer plantar ou criar.'}
];
// Regra do anúncio: do dia 1 ao 10, UM só item por dia (vaga ou oportunidade, sorteado). Do dia 11 em diante o que já apareceu fica e entra um item novo por dia.
function vagasHoje(){
  var d=day(),pool=VAGAS.filter(function(v){return !v.ativa||v.ativa()}).concat(OPORT),livres=pool.map(function(v){return v.id});
  var o=NT.vagasSite;
  if(o&&o.ids)o.ids=o.ids.filter(function(id){return livres.indexOf(id)>=0}); // vaga que deixou de existir (obra concluída) sai do anúncio
  function novo(ids){var r=livres.filter(function(id){return ids.indexOf(id)<0});return r.length?r[Math.floor(Math.random()*r.length)]:null}
  if(!o||!o.ids||!o.ids.length){var a=novo([]);o=NT.vagasSite={dia:d,ids:a?[a]:[]}}
  else if(o.dia!==d){
    if(d<=10)o=NT.vagasSite={dia:d,ids:[novo([])].filter(Boolean)};
    else{var ids=o.ids.slice(),n=d-Math.max(o.dia,10);while(n-->0){var a=novo(ids);if(!a)break;ids.push(a)}o=NT.vagasSite={dia:d,ids:ids}}
  }
  return o.ids.map(function(id){return pool.filter(function(v){return v.id===id})[0]}).filter(Boolean);
}
function emp(){
  var L=vagasHoje(),V=L.filter(function(v){return !v.pag||typeof v.pag==='function'}),O=L.filter(function(v){return typeof v.pag==='string'}),h=chrome('empregaja.com');
  h+='<div class="nt-pg ej"><div class="ej-top"><div class="ej-logo">emprego<b>já</b></div><div class="ej-dia">Dia '+day()+'</div></div>'
   +'<div class="ej-hero"><h1>Vagas de hoje</h1><p>Atualizado todos os dias. Candidate-se pessoalmente.</p></div>';
  if(V.length){
    h+='<div class="ej-ttl">'+V.length+(V.length===1?' vaga anunciada':' vagas anunciadas')+'</div><div class="ej-lista">';
    V.forEach(function(v){
      h+='<div class="ej-card"><div class="ej-ini" style="background:'+v.cor+'">'+v.ini+'</div><div class="ej-info"><h3>'+esc(v.cargo)+'</h3>'
       +'<div class="ej-emp">'+esc(v.emp)+' · '+esc(v.lugar)+'</div><p>'+esc(v.txt)+'</p>'
       +'<div class="ej-tags">'+(v.qual?'<span class="eq">Mão de obra qualificada</span>':'<span>Sem exigência de curso</span>')+'<span class="ep">'+esc(v.pag())+'</span></div></div></div>';
    });
    h+='</div>';
  }
  if(O.length){
    h+='<div class="ej-ttl">Oportunidades</div><div class="ej-lista">';
    O.forEach(function(v){
      h+='<div class="ej-card"><div class="ej-ini" style="background:'+v.cor+'">'+v.ini+'</div><div class="ej-info"><h3>'+esc(v.cargo)+'</h3>'
       +'<div class="ej-emp">'+esc(v.emp)+' · '+esc(v.lugar)+'</div><p>'+esc(v.txt)+'</p>'
       +'<div class="ej-tags"><span class="eq">Oportunidade, não é vaga</span><span class="ep">'+esc(v.pag)+'</span></div></div></div>';
    });
    h+='</div>';
  }
  h+='<div class="ej-rod">emprego já · Novas vagas todos os dias.</div></div>';
  return h;
}

// ---------- sorte7.bet: cassino online (tigrinho e roleta) ----------
// O resultado é sorteado na hora do clique e NUNCA vai para o save: voltar o save não repete nem revela o resultado.
// Todas as chances pagam menos do que se aposta, em média (a casa sempre ganha).
var bGame='tig',bVal=1,bMsg='',bSai=null,bPerd=0; // bPerd: saldo desta sessão de jogo (some ao fechar o jogo)
var BVALS=[500,1000,2000,5000];
var TSIM=['🐯','💰','🍊','🍋','🍒'],TPESO=[6,10,16,24,44],T3=[100,40,15,6,3];
var VERM={1:1,3:1,5:1,7:1,9:1,12:1,14:1,16:1,18:1,19:1,21:1,23:1,25:1,27:1,30:1,32:1,34:1,36:1};
function tigSorteia(){var r=[];for(var i=0;i<3;i++){var x=Math.random()*100,a=0,k=0;for(;k<TPESO.length-1;k++){a+=TPESO[k];if(x<a)break}r.push(k)}return r}
function tigMult(r){
  if(r[0]===r[1]&&r[1]===r[2])return T3[r[0]];
  var c=[0,0,0,0,0];r.forEach(function(k){c[k]++});
  if(c[0]===2)return 2;     // dois tigres
  if(c[4]===2)return 1;     // duas cerejas: devolve a aposta
  return 0;
}
window.betTig={sorteia:tigSorteia,mult:tigMult,peso:TPESO};
function jogou(v,ganho,msg){money-=v;money+=ganho;bPerd+=ganho-v;bMsg=msg}
function girar(){
  var v=BVALS[bVal];if(money<v){bMsg='Saldo insuficiente na carteira.';return}
  var r=tigSorteia(),m=tigMult(r);bSai=r;
  var ganho=v*m,msg;
  if(m>=15)msg='JACKPOT! O tigrinho pagou '+m+'x: '+fm2(ganho)+'!';
  else if(m>=3)msg='Ganhou '+fm2(ganho)+' ('+m+'x). O tigrinho está generoso!';
  else if(m===2)msg='Dois tigres! Pagou '+fm2(ganho)+'.';
  else if(m===1)msg='Duas cerejas: sua aposta voltou.';
  else msg=['Não foi dessa vez. O tigrinho agradece.','Quase! Só que não.','Perdeu. A casa respeita sua persistência.','O tigrinho dormiu. Tenta de novo?'][Math.floor(Math.random()*4)];
  jogou(v,ganho,msg);
}
function roleta(c){
  var v=BVALS[bVal];if(money<v){bMsg='Saldo insuficiente na carteira.';return}
  var n=Math.floor(Math.random()*37),cor=n===0?'v':VERM[n]?'r':'p';bSai=[n,cor];
  var ganho=0;if(c===cor)ganho=v*(c==='v'?36:2);
  var nome=cor==='v'?'verde':cor==='r'?'vermelho':'preto';
  jogou(v,ganho,ganho?'Caiu '+n+' ('+nome+'). Você ganhou '+fm2(ganho)+'!':'Caiu '+n+' ('+nome+'). Não foi dessa vez.');
}
window.betRoleta={sorteia:function(){return Math.floor(Math.random()*37)},verm:VERM};
function bet(){
  var h=chrome('sorte7.bet');
  h+='<div class="nt-pg bt"><div class="bt-top"><div class="bt-logo">sorte<b>7</b></div><div class="bt-din">Carteira <b>'+fm2(money)+'</b></div></div>'
   +'<div class="bt-hero"><h1>Cassino online</h1><p>Bônus de boas-vindas*. *Não existe bônus.</p></div>'
   +'<div class="bt-tabs"><button class="bt-tab'+(bGame==='tig'?' on':'')+'" data-ap="bg" data-g="tig">🐯 Tigrinho</button><button class="bt-tab'+(bGame==='rol'?' on':'')+'" data-ap="bg" data-g="rol">🎡 Roleta</button></div>'
   +'<div class="bt-box"><div class="bt-lbl">Valor da aposta</div><div class="bt-vals">';
  BVALS.forEach(function(v,i){h+='<button class="bt-v'+(i===bVal?' on':'')+'" data-ap="bv" data-v="'+i+'">'+(i===bVal?'✓ ':'')+fm2(v)+'</button>'});
  h+='</div>';
  if(bGame==='tig'){
    var r=bSai&&bSai.length===3?bSai:[0,2,4];
    h+='<div class="bt-slot">'+r.map(function(k){return '<span>'+TSIM[k]+'</span>'}).join('')+'</div>'
     +'<button class="bt-go" data-ap="bgo">GIRAR · '+fm2(BVALS[bVal])+'</button>'
     +'<div class="bt-tab-pg">🐯🐯🐯 100x · 💰💰💰 40x · 🍊🍊🍊 15x · 🍋🍋🍋 6x · 🍒🍒🍒 3x · dois tigres 2x · duas cerejas devolvem</div>';
  }else{
    var rs=bSai&&bSai.length===2&&typeof bSai[0]==='number'&&bSai[1].length===1&&bGame==='rol'?bSai:null;
    h+='<div class="bt-rol'+(rs?' '+rs[1]:'')+'">'+(rs?rs[0]:'?')+'</div>'
     +'<div class="bt-cores"><button class="bt-c r" data-ap="bro" data-c="r">Vermelho · 2x</button><button class="bt-c p" data-ap="bro" data-c="p">Preto · 2x</button><button class="bt-c v" data-ap="bro" data-c="v">Verde (0) · 36x</button></div>'
     +'<div class="bt-tab-pg">Roleta europeia: 37 números. Apostou, girou.</div>';
  }
  h+='</div>'+(bMsg?'<div class="bt-msg">'+esc(bMsg)+'</div>':'')
   +'<div class="bt-rod">Resultado do saldo nesta sessão: <b>'+(bPerd<0?'-':'+')+fm2(Math.abs(bPerd))+'</b><br>Jogue com responsabilidade. Ou não jogue. A casa sempre ganha.</div></div>';
  return h;
}

// ---------- tagarela.com: paródia de rede social, só texto ----------
// O mural é gerado pelo dia (nada dele vai para o save). Só as curtidas do jogador ficam guardadas em NT.tagCurt.
var TAGP=[
 {a:'dj_quaresma',n:'DJ Quaresma',t:'Se o grave não bate no peito, você está ouvindo errado. Se bate no estômago, você bebeu antes de comer.',r:['kaue_barman: Tem água aqui. Ninguém pede.']},
 {a:'gennaro_oficial',n:'Gennaro',t:'Cliente pediu o fiado de novo. Respondi que fiado só com indicação. Ele pediu indicação do fiado. Fechei a porta, abri o coração, fechei de novo.',r:['dona_marta: Esse é dos meus.']},
 {a:'kaue_barman',n:'Kauê',t:'Quem pede água na Eclipse geralmente tá bebendo demais. Quem não pede... também.',r:['dj_quaresma: Verdade absoluta.']},
 {a:'tonho_lavajato',n:'Tonho do Lava-Rápido',t:'Carro limpo de manhã, arranhado à tarde. O dono desconta. O dono sempre desconta.',r:['zeca_do_beco: Eu também sou descontado, irmão.']},
 {a:'dona_marta',n:'Marta Antunes',t:'Antigamente o centro tinha feira, banda na praça e gente rindo alto. Hoje tem tapume e promessa.',r:['careca_opina: Promessa é o que mais tem.']},
 {a:'seu_almir',n:'Mercado do Almir',t:'AVISO: caixa de cerveja não se descarrega sozinha. Quem sabe levantar caixa sabe onde me achar.',r:[]},
 {a:'zeca_do_beco',n:'Zeca',t:'Dica de ouro: o melhor lugar pra pensar na vida é o beco. O pior lugar pra pensar na vida também é o beco.',r:['dona_marta: Zeca, vai pra casa.']},
 {a:'careca_opina',n:'Careca Opina',t:'Opinião impopular: diploma é só um papel. Também opinião impopular: sem o papel ninguém te contrata. Fechamos o ciclo.',r:['mestre_da_obra: Sem o papel eu não contrato mesmo, desculpa.']},
 {a:'mestre_da_obra',n:'Mestre de Obras',t:'Obra parada não existe. Obra em ritmo reflexivo, sim.',r:['dona_marta: Reflexivo faz quanto tempo?','mestre_da_obra: Não vem ao caso.']},
 {a:'padre_oficial',n:'Pe. da Paróquia',t:'Missa quarta e domingo. Peço apenas que cheguem sóbrios. Ou que ao menos finjam.',r:['gennaro_oficial: Amém. De coração.']},
 {a:'insone_da_rua',n:'Acordado de Novo',t:'Quem mais tá acordado essa hora? Combinei comigo mesmo que ia dormir cedo. Combinei errado.',r:['dj_quaresma: Eu tô trabalhando, mas me sinto incluído.']},
 {a:'motorista_zen',n:'Motorista Zen',t:'Estacionei em fila dupla "só um minutinho". Há 40 minutos. A fé move montanhas, mas não o carro de trás.',r:[]},
 {a:'pescador_dito',n:'Dito do Pesqueiro',t:'Peixe grande não existe. O que existe é história de peixe. Compro os dois, mas só pago o peixe.',r:['pescador_dito: (o peixe, não a história)']},
 {a:'agro_da_roca',n:'Agropecuária da Roça',t:'Quem planta colhe, quem esquece de regar colhe aprendizado. Aprendizado a gente não compra.',r:[]},
 {a:'cobrador_bio',n:'Tio do Bicho',t:'Hoje deu vaca. Ontem deu cachorro. Amanhã dá o que eu não apostei. A ciência não explica.',r:['careca_opina: A ciência explica sim. A fé é que atrapalha.']},
 {a:'cobrador_bio',n:'Tio do Bicho',t:'Aposta de R$ 5 no elefante. Sorte vem de graça. O elefante é que cobra caro.',r:[]},
 {a:'moto_boy_ze',n:'Moto Boy',t:'Entreguei pizza gelada, devolvi o dinheiro e ainda levei bronca. Aprendi que o cliente sempre tem razão e o frio também.',r:[]},
 {a:'dona_neide',n:'Dona Neide',t:'Meu quintal está ótimo. Obrigada a quem veio de roçadeira. As flores sobreviveram, o orgulho também.',r:['seu_ze: Cuidado com as pedras no mato. Por experiência.']},
 {a:'seu_ze',n:'Seu Zé',t:'Hoje não preciso de capina. Amanhã não sei. Pergunta amanhã.',r:[]},
 {a:'porteiro_noite',n:'Porteiro da Madrugada',t:'Vi um vulto na rua. Era um bêbado. Vi outro vulto. Era outro bêbado. Cidade cheia de vultos.',r:['insone_da_rua: Eu sou um dos vultos.']},
 {a:'contador_anonimo',n:'Contador Triste',t:'Planilha do mês: dinheiro entrando 3, dinheiro saindo 12. Culpa da planilha.',r:['gennaro_oficial: Culpa da fé no troco.']},
 {a:'biblioteca_vazia',n:'Biblioteca da Esquina',t:'Hoje ninguém passou. Mas o silêncio estava ótimo. Obrigada, silêncio.',r:[]},
 {a:'cachorro_da_praca',n:'Totó (cachorro)',t:'AU. AU AU. au. (Quem trouxe o osso, aparece.)',r:['dona_marta: Totó, volta pra praça.']},
 {a:'bar_dos_amigos',n:'Bar dos Amigos',t:'Aqui a conta chega sempre. O que muda é o susto.',r:['contador_anonimo: Eu me identifiquei.']},
 {a:'pedreiro_sonhador',n:'Pedreiro Sonhador',t:'Casa de tijolo à vista é estética. Casa de tijolo à vista porque faltou reboco é história de vida.',r:[]},
 {a:'sete_reis',n:'Restaurante Sete Reis',t:'PF do dia: feijão, arroz, bife acebolado. Cardápio fixo, expectativa fixa, felicidade variável.',r:['seu_almir: Eu fui ontem. A felicidade veio.']},
 {a:'garcom_cansado',n:'Garçom Cansado',t:'Bandeja cheia, mesa cheia, pista cheia. Copo que some da bandeja não foi eu. Foi o mistério.',r:['kaue_barman: O mistério vai descontar da sua noite.']},
 {a:'cobrador_onibus',n:'Ônibus da Linha 1',t:'O ônibus nunca passa na hora. O ônibus nunca passou na hora. O ônibus é uma ideia, não um horário.',r:['motorista_zen: Peço desculpas em nome da frota.']},
 {a:'dono_oculto',n:'Dono (não identificado)',t:'Quem manda aqui é um profissional que prefere não ser identificado. Parabéns por ter lido isso.',r:[]},
 {a:'professor_aula',n:'Professor de Ofícios',t:'Aula de hoje: o diploma não ensina a levantar caixa, mas ensina a levantar o diploma.',r:['careca_opina: Aprendi muito.']},
 {a:'morador_novo',n:'Morador Novo',t:'Mudei pra cá faz uma semana. Já descobri o beco, o bicho e o bar. A vida é bela e a conta é pior.',r:['zeca_do_beco: Bem-vindo, irmão.']},
 {a:'psicologa_aberta',n:'Psicóloga de Esquina',t:'Atendimento hoje: três clientes, uma crise existencial e uma pessoa que só queria desabafar sobre o ônibus.',r:['cobrador_onibus: Foi justo.']},
 {a:'cobrador_bio',n:'Tio do Bicho',t:'Aviso: só uma aposta por dia. A casa te ama, mas não tanto.',r:[]},
 {a:'dj_quaresma',n:'DJ Quaresma',t:'Meus ouvidos pediram demissão ontem. Hoje voltaram. Só pelo salário.',r:[]},
 {a:'gennaro_oficial',n:'Gennaro',t:'Sou um homem devoto. Peço que o povo também seja. Fiado, só com indicação. Gorjeta, só com sorriso.',r:[]}
];
var TAGT=['#bichodehoje','#fiadonão','#obraparada','#ônibusatrasado','#grave','#vidaébela','#contachegou','#diplomaouaprende','#silêncio','#pistacheia'];
function tagHora(i,k){var h=Math.floor(rhs(i,k)*23)+1;return h<=1?'agora':'há '+h+' h'}
function tagCond(){
  var c=[];
  if(typeof obraPronta!=='undefined'&&obraPronta)c.push({a:'dona_marta',n:'Marta Antunes',t:'A obra do centro terminou! Agora falta o resto da cidade. O resto da cidade nunca termina.',r:['mestre_da_obra: Entregue, hein.']});
  try{if(hora()>=22||hora()<5)c.push({a:'insone_da_rua',n:'Acordado de Novo',t:'Alguém acordado? Só pergunto. Já sei que sim.',r:[]})}catch(e){}
  return c;
}
function tagFeed(){
  var d=day(),idx=[],pool=TAGP.map(function(_,i){return i});
  var N=8;while(idx.length<N&&pool.length)idx.push(pool.splice(Math.floor(rhs(d,idx.length+7)*pool.length),1)[0]);
  var itens=idx.map(function(i){return {id:'p'+i,p:TAGP[i],seed:i}});
  tagCond().forEach(function(p,k){itens.unshift({id:'c'+d+'_'+k,p:p,seed:50+k})});
  return itens;
}
function tag(){
  var h=chrome('tagarela.com'),d=day();
  h+='<div class="nt-pg tg"><div class="tg-top"><div class="tg-logo">tagarela</div><div class="tg-sub">Dia '+d+' · o que a cidade está dizendo</div></div>'
   +'<div class="tg-tr"><b>Assuntos do dia</b>';
  for(var i=0;i<3;i++)h+=' <span>'+TAGT[Math.floor(rhs(d,100+i)*TAGT.length)]+'</span>';
  h+='</div><div class="tg-fd">';
  var cur=NT.tagCurt||{};
  tagFeed().forEach(function(it){
    var p=it.p,base=Math.floor(rhs(it.seed,d)*90)+3,on=!!cur[it.id];
    h+='<div class="tg-p"><div class="tg-av" style="background:hsl('+(Math.floor(rhs(it.seed,3)*360))+',45%,45%)">'+esc(p.n.charAt(0))+'</div><div class="tg-bd"><div class="tg-nm"><b>'+esc(p.n)+'</b> <span>@'+esc(p.a)+' · '+tagHora(it.seed,d)+'</span></div>'
     +'<div class="tg-tx">'+esc(p.t)+'</div>';
    if(p.r&&p.r.length){h+='<div class="tg-rs">';p.r.forEach(function(r){var j=r.indexOf(': ');h+='<div><b>@'+esc(r.slice(0,j))+'</b> '+esc(r.slice(j+2))+'</div>'});h+='</div>'}
    h+='<div class="tg-ac"><button class="tg-b'+(on?' on':'')+'" data-ap="tc" data-p="'+it.id+'">'+(on?'♥':'♡')+' '+(base+(on?1:0))+'</button></div></div></div>';
  });
  h+='</div><div class="tg-rod">tagarela · só texto, nenhum filtro. As opiniões são dos personagens.</div></div>';
  return h;
}
function html(){return pg==='alq'?alq():pg==='emp'?emp():pg==='bet'?bet():pg==='tag'?tag():pg==='cdc'&&window.cdcNews?cdcNews.pagina(chrome):home()}
function click(d){
  if(d.ap==='site'){pg=d.s;conf=null;msg='';return true}
  if(d.ap==='back'){pg='home';conf=null;msg='';return true}
  if(d.ap==='cancela'){conf=null;return true}
  if(d.ap==='tc'){NT.tagCurt=NT.tagCurt||{};if(NT.tagCurt[d.p])delete NT.tagCurt[d.p];else NT.tagCurt[d.p]=1;return true}
  if(d.ap==='bg'){bGame=d.g;bMsg='';bSai=null;return true}
  if(d.ap==='bv'){bVal=+d.v;return true}
  if(d.ap==='bgo'){if(bGame==='tig')girar();return true}
  if(d.ap==='bro'){if(bGame==='rol')roleta(d.c);return true}
  if(d.ap==='alugar'){
    var a=anuncios().filter(function(x){return x.id===d.id})[0];if(!a)return false;
    if(conf!==a.id){conf=a.id;msg='';return true}
    conf=null;
    var nova=a.estado==='livre'&&a.id!=='ini'&&!a.venda;
    var ok=(a.estado==='atrasada'||a.estado==='renovar')?alcAluguel.pagarId(a.id):a.alugar();
    if(ok){
      msg=a.estado==='renovar'?'Aluguel renovado: <b>'+esc(a.nome)+'</b>.':a.estado==='atrasada'?'Aluguel pago: <b>'+esc(a.nome)+'</b> reativada. A porta já abre para você.':a.venda?'Compra concluída: <b>'+esc(a.nome)+'</b> agora é sua. Lembre: a casa está vazia e precisa de reforma antes de morar.':'Contrato assinado: <b>'+esc(a.nome)+'</b>. A porta já abre para você.';
      if(nova)lembrar('alq_'+a.id,'AlugaFácil','Aluguei '+a.nome+' pelo site alugafacil.com, por '+fm2(a.valor)+' a cada 2 semanas ('+a.lugar+').');
    }else msg='Não foi possível fechar o contrato. Confira o seu saldo.';
    return true;
  }
  return false;
}
function registra(){
  if(!window.alcNote||!window.alcAluguel){setTimeout(registra,100);return}
  alcNote.addApp({nome:'Internet',titulo:'Internet',icone:'🌐',cor:'#7ad8ff',pleno:true,html:html,click:click,
    abrir:function(){pg='home';conf=null;msg='';bMsg='';bSai=null;bPerd=0},
    voltar:function(){if(pg!=='home'){pg='home';conf=null;msg='';return true}return false}});
}
registra();

var css=document.createElement('style');
css.textContent=''
+'#nb .appc.pleno{padding:0;display:flex;flex-direction:column;overflow:hidden;background:#dfe3ea;line-height:1.35}'
+'.nt-bar{display:flex;gap:calc(var(--cw)/110);align-items:center;padding:calc(var(--cw)/120) calc(var(--cw)/80);background:#c9cfda;border-bottom:2px solid #8b94a6}'
+'#nb .appc .nt-b{font:inherit;font-size:calc(var(--cw)/42);line-height:1;width:calc(var(--cw)/22);padding:calc(var(--cw)/200) 0;background:#eef1f6;color:#2a3140;border:2px solid #8b94a6;border-radius:6px;cursor:pointer}'
+'#nb .appc .nt-b[disabled]{opacity:.35;cursor:default}#nb .appc .nt-x{background:#e8a0a0}'
+'.nt-url{flex:1;background:#fff;color:#2a3140;border:2px solid #8b94a6;border-radius:calc(var(--cw)/60);padding:calc(var(--cw)/200) calc(var(--cw)/60);font-size:calc(var(--cw)/52);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
+'.nt-lock{color:#2a9a4a;font-size:.8em}'
+'.nt-pg{flex:1;overflow:auto;color:#1c2230}'
// início
+'.nt-home{background:radial-gradient(circle at 20% 0,#2a2f6a,#14172e 60%);color:#e8ecff;padding:calc(var(--cw)/18) calc(var(--cw)/12);text-align:center}'
+'.nt-logo{font-size:calc(var(--cw)/9);font-weight:700;letter-spacing:.08em;color:#fff}.nt-logo span{color:#7ad8ff}'
+'.nt-sub{margin:calc(var(--cw)/70) 0 calc(var(--cw)/40);color:#9aa4d8;font-size:calc(var(--cw)/50);text-transform:uppercase;letter-spacing:.2em}'
+'.nt-tiles{display:flex;flex-wrap:wrap;gap:calc(var(--cw)/50);justify-content:center}'
+'#nb .appc .nt-tile{font:inherit;display:flex;flex-direction:column;align-items:center;gap:calc(var(--cw)/150);width:calc(var(--cw)/3.2);padding:calc(var(--cw)/50);background:#1d2250;border:2px solid #4a55b8;border-radius:calc(var(--cw)/50);color:#fff;cursor:pointer}'
+'#nb .appc .nt-tile:hover{background:#2a3170;border-color:#7ad8ff}.nt-tile b{font-size:calc(var(--cw)/48)}.nt-tile small{font-size:calc(var(--cw)/68);color:#9aa4d8}'
+'.nt-fav{width:calc(var(--cw)/11);height:calc(var(--cw)/11);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:calc(var(--cw)/22);font-weight:700;color:#fff}'
+'.nt-rod{margin-top:calc(var(--cw)/25);color:#6a74b0;font-size:calc(var(--cw)/70)}'
// alugafacil
+'.af{background:#fffaf4;font-family:Georgia,"Times New Roman",serif}'
+'.af-top{display:flex;justify-content:space-between;align-items:center;padding:calc(var(--cw)/80) calc(var(--cw)/40);background:#fff;border-bottom:3px solid #ff6a2b}'
+'.af-logo{font-size:calc(var(--cw)/30);font-weight:700;color:#0f7f86;letter-spacing:-.02em}.af-logo span{color:#ff6a2b}.af-logo i{font-style:normal;font-size:.5em;color:#8a8f9a;font-weight:400}'
+'.af-din{font-size:calc(var(--cw)/56);color:#4a5060;font-family:inherit}.af-din b{color:#0f7f86}'
+'.af-hero{padding:calc(var(--cw)/30) calc(var(--cw)/40);background:linear-gradient(120deg,#ff6a2b,#ff9a4a);color:#fff}'
+'.af-hero h1{margin:0;font-size:calc(var(--cw)/22);line-height:1.1}.af-hero p{margin:calc(var(--cw)/110) 0 0;font-size:calc(var(--cw)/52);opacity:.95}'
+'.af-msg{margin:calc(var(--cw)/60) calc(var(--cw)/40) 0;padding:calc(var(--cw)/70) calc(var(--cw)/50);background:#e2f6ee;border:2px solid #2a9a6a;color:#0d5a3a;font-size:calc(var(--cw)/54);border-radius:calc(var(--cw)/90)}'
+'.af-ttl{padding:calc(var(--cw)/50) calc(var(--cw)/40) calc(var(--cw)/90);font-size:calc(var(--cw)/50);color:#6a6f7a;text-transform:uppercase;letter-spacing:.12em}'
+'.af-lista{display:flex;flex-direction:column;gap:calc(var(--cw)/50);padding:0 calc(var(--cw)/40) calc(var(--cw)/40)}'
+'.af-card{display:flex;flex-wrap:wrap;background:#fff;border:2px solid #ead9c8;border-radius:calc(var(--cw)/60);overflow:hidden;box-shadow:0 calc(var(--cw)/200) 0 #ead9c8}'
+'.af-foto{position:relative;flex:0 0 calc(var(--cw)/2.6);max-width:100%;background:#cfd6dc;min-height:calc(var(--cw)/5)}'
+'.af-foto img{display:block;width:100%;height:100%;object-fit:cover;image-rendering:pixelated}'
+'.af-foto em{position:absolute;left:calc(var(--cw)/90);top:calc(var(--cw)/90);font-style:normal;background:#0f7f86;color:#fff;font-size:calc(var(--cw)/70);padding:calc(var(--cw)/400) calc(var(--cw)/90);border-radius:calc(var(--cw)/200);font-family:inherit}'
+'.af-info{flex:1 1 calc(var(--cw)/3);padding:calc(var(--cw)/70) calc(var(--cw)/50);min-width:0}'
+'.af-info h3{margin:0;font-size:calc(var(--cw)/36);color:#1c2230}.af-lug{font-size:calc(var(--cw)/64);color:#0f7f86;margin:calc(var(--cw)/400) 0 calc(var(--cw)/120);font-family:inherit}'
+'.af-info p{margin:0 0 calc(var(--cw)/110);font-size:calc(var(--cw)/62);color:#4a5060}'
+'.af-tags{display:flex;flex-wrap:wrap;gap:calc(var(--cw)/200);margin-bottom:calc(var(--cw)/90)}.af-tags span{font-size:calc(var(--cw)/76);background:#fdeede;color:#a8480f;border-radius:calc(var(--cw)/100);padding:0 calc(var(--cw)/110)}'
+'.af-pre{display:flex;flex-wrap:wrap;align-items:center;gap:calc(var(--cw)/110)}.af-pre>div:first-child{flex:1 1 100%}.af-pre b{font-size:calc(var(--cw)/30);color:#ff6a2b}.af-pre small{font-size:calc(var(--cw)/76);color:#7a7f8a}'
+'#nb .appc .af-btn{font:inherit;font-size:calc(var(--cw)/58);background:#ff6a2b;color:#fff;border:0;border-radius:calc(var(--cw)/110);padding:calc(var(--cw)/170) calc(var(--cw)/50);cursor:pointer;box-shadow:0 calc(var(--cw)/260) 0 #b84a14}'
+'#nb .appc .af-btn.go{background:#0f7f86;box-shadow:0 calc(var(--cw)/260) 0 #095a60}#nb .appc .af-btn.ghost{background:#e7e2dc;color:#4a5060;box-shadow:none}'
+'.af-vd{position:absolute;right:calc(var(--cw)/90);top:calc(var(--cw)/90);background:#1c2230;color:#ffd21a;font-size:calc(var(--cw)/76);padding:calc(var(--cw)/400) calc(var(--cw)/90);border-radius:calc(var(--cw)/200);letter-spacing:.1em}'
+'.af-aviso b{font-size:inherit;color:#6a4a00}.af-aviso{flex:1 1 100%;background:#fff3cd;border:2px solid #e0a800;color:#6a4a00;font-size:calc(var(--cw)/66);padding:calc(var(--cw)/120) calc(var(--cw)/70);border-radius:calc(var(--cw)/110)}'
+'#nb .appc .af-btn[disabled]{background:#cfc9c2;color:#fff;box-shadow:none;cursor:default}'
+'.af-falta{font-size:calc(var(--cw)/70);color:#c0392b;flex:1 1 100%}'
+'.ej{background:#f3f6fb;font-family:"Trebuchet MS",Arial,sans-serif;min-height:100%}'
+'.ej-top{display:flex;justify-content:space-between;align-items:center;padding:calc(var(--cw)/80) calc(var(--cw)/40);background:#0e2a66;color:#fff}'
+'.ej-logo{font-size:calc(var(--cw)/30);font-weight:700;letter-spacing:.02em}.ej-logo b{color:#6fe3a0}.ej-dia{font-size:calc(var(--cw)/56);background:#1d4296;border-radius:calc(var(--cw)/90);padding:0 calc(var(--cw)/70)}'
+'.ej-hero{padding:calc(var(--cw)/36) calc(var(--cw)/40);background:linear-gradient(110deg,#1d4296,#2f6bff);color:#fff}.ej-hero h1{margin:0;font-size:calc(var(--cw)/24)}.ej-hero p{margin:calc(var(--cw)/120) 0 0;font-size:calc(var(--cw)/56);opacity:.9}'
+'.ej-ttl{padding:calc(var(--cw)/50) calc(var(--cw)/40) calc(var(--cw)/90);font-size:calc(var(--cw)/54);color:#5a6a8a;font-weight:700}'
+'.ej-lista{display:flex;flex-direction:column;gap:calc(var(--cw)/70);padding:0 calc(var(--cw)/40) calc(var(--cw)/40)}'
+'.ej-card{display:flex;gap:calc(var(--cw)/60);background:#fff;border:2px solid #d6def0;border-left:calc(var(--cw)/120) solid #2f6bff;border-radius:calc(var(--cw)/90);padding:calc(var(--cw)/60)}'
+'.ej-ini{flex:0 0 calc(var(--cw)/9);height:calc(var(--cw)/9);border-radius:calc(var(--cw)/60);display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;font-size:calc(var(--cw)/28)}'
+'.ej-info{flex:1;min-width:0}.ej-info h3{margin:0;font-size:calc(var(--cw)/34);color:#0e2a66}.ej-emp{font-size:calc(var(--cw)/62);color:#2f6bff;margin:calc(var(--cw)/400) 0 calc(var(--cw)/160)}'
+'.ej-info p{margin:0 0 calc(var(--cw)/120);font-size:calc(var(--cw)/62);color:#4a5570}'
+'.ej-tags{display:flex;flex-wrap:wrap;gap:calc(var(--cw)/200)}.ej-tags span{font-size:calc(var(--cw)/72);background:#e6edfb;color:#1d4296;border-radius:calc(var(--cw)/100);padding:0 calc(var(--cw)/100)}.ej-tags .eq{background:#fff0cc;color:#8a5a00}.ej-tags .ep{background:#dff5e8;color:#16683f}'
+'.ej-rod{padding:calc(var(--cw)/50);background:#e3e9f5;color:#7a86a0;font-size:calc(var(--cw)/80);text-align:center}'
+'.bt{background:linear-gradient(#07261a,#04140d);color:#e8f4ea;min-height:100%;font-family:"Trebuchet MS",Arial,sans-serif;padding-bottom:calc(var(--cw)/30)}'
+'.bt-top{display:flex;justify-content:space-between;align-items:center;padding:calc(var(--cw)/80) calc(var(--cw)/40);background:#03100a;border-bottom:3px solid #ffd21a}'
+'.bt-logo{font-size:calc(var(--cw)/28);font-weight:700;color:#fff}.bt-logo b{color:#ffd21a;font-size:1.2em}.bt-din{font-size:calc(var(--cw)/56);color:#9ad8aa}.bt-din b{color:#ffd21a}'
+'.bt-hero{padding:calc(var(--cw)/36) calc(var(--cw)/40);background:linear-gradient(120deg,#0d7a3a,#18a050)}.bt-hero h1{margin:0;font-size:calc(var(--cw)/24);color:#ffd21a}.bt-hero p{margin:calc(var(--cw)/110) 0 0;font-size:calc(var(--cw)/58);opacity:.9}'
+'.bt-tabs{display:flex;gap:calc(var(--cw)/90);padding:calc(var(--cw)/50) calc(var(--cw)/40) 0}'
+'#nb .appc .bt-tab{font:inherit;font-size:calc(var(--cw)/52);background:#0a2a1a;color:#9ad8aa;border:2px solid #1a5a3a;padding:calc(var(--cw)/150) calc(var(--cw)/45);cursor:pointer;border-radius:calc(var(--cw)/110) calc(var(--cw)/110) 0 0}'
+'#nb .appc .bt-tab.on{background:#ffd21a;color:#14110e;border-color:#fff6b0;font-weight:700}'
+'.bt-box{margin:0 calc(var(--cw)/40);padding:calc(var(--cw)/50);background:#0a2a1a;border:2px solid #1a5a3a;border-radius:0 0 calc(var(--cw)/90) calc(var(--cw)/90);text-align:center}'
+'.bt-lbl{font-size:calc(var(--cw)/62);color:#9ad8aa;margin-bottom:calc(var(--cw)/130)}.bt-vals{display:flex;gap:calc(var(--cw)/110);justify-content:center;flex-wrap:wrap}'
+'#nb .appc .bt-v{font:inherit;font-size:calc(var(--cw)/54);background:#103a24;color:#e8f4ea;border:2px solid #2a7a4a;padding:calc(var(--cw)/200) calc(var(--cw)/60);cursor:pointer}'
+'#nb .appc .bt-v.on{background:#ffd21a;color:#14110e;border-color:#fff6b0;font-weight:700}'
+'.bt-slot{display:flex;justify-content:center;gap:calc(var(--cw)/90);margin:calc(var(--cw)/50) 0}.bt-slot span{width:calc(var(--cw)/9);height:calc(var(--cw)/9);display:flex;align-items:center;justify-content:center;font-size:calc(var(--cw)/12);background:#fff;border:3px solid #ffd21a;border-radius:calc(var(--cw)/70)}'
+'#nb .appc .bt-go{font:inherit;font-size:calc(var(--cw)/40);background:#d8232a;color:#fff;border:3px solid #ffd21a;padding:calc(var(--cw)/120) calc(var(--cw)/16);cursor:pointer;font-weight:700;border-radius:calc(var(--cw)/60)}'
+'#nb .appc .bt-go:active{background:#a8181e}'
+'.bt-tab-pg{margin-top:calc(var(--cw)/70);font-size:calc(var(--cw)/76);color:#7ab88a}'
+'.bt-rol{width:calc(var(--cw)/7);height:calc(var(--cw)/7);margin:calc(var(--cw)/50) auto;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:calc(var(--cw)/14);font-weight:700;background:#14110e;border:4px solid #ffd21a;color:#fff}'
+'.bt-rol.r{background:#c0262d}.bt-rol.p{background:#14110e}.bt-rol.v{background:#0d7a3a}'
+'.bt-cores{display:flex;gap:calc(var(--cw)/110);justify-content:center;flex-wrap:wrap}'
+'#nb .appc .bt-c{font:inherit;font-size:calc(var(--cw)/54);color:#fff;border:2px solid #fff6b0;padding:calc(var(--cw)/160) calc(var(--cw)/60);cursor:pointer}'
+'#nb .appc .bt-c.r{background:#c0262d}#nb .appc .bt-c.p{background:#14110e}#nb .appc .bt-c.v{background:#0d7a3a}'
+'.bt-msg{margin:calc(var(--cw)/60) calc(var(--cw)/40) 0;padding:calc(var(--cw)/70) calc(var(--cw)/50);background:#103a24;border:2px solid #ffd21a;color:#ffd21a;font-size:calc(var(--cw)/52);text-align:center;border-radius:calc(var(--cw)/90)}'
+'.bt-rod{margin-top:calc(var(--cw)/40);text-align:center;color:#5a9a6a;font-size:calc(var(--cw)/76);padding:0 calc(var(--cw)/40)}.bt-rod b{color:#9ad8aa}'
+'.tg,.tg div{white-space:normal}.tg{background:#f5f1fb;font-family:"Trebuchet MS",Arial,sans-serif;color:#231a33;min-height:100%}'
+'.tg-top{padding:calc(var(--cw)/45) calc(var(--cw)/40);background:linear-gradient(120deg,#5a2fb8,#8a4ad8);color:#fff}'
+'.tg-logo{font-size:calc(var(--cw)/22);font-weight:700;letter-spacing:.02em}.tg-sub{font-size:calc(var(--cw)/62);opacity:.9}'
+'.tg-tr{padding:calc(var(--cw)/70) calc(var(--cw)/40);background:#e8defa;font-size:calc(var(--cw)/58)}.tg-tr span{display:inline-block;margin-left:calc(var(--cw)/90);color:#5a2fb8;font-weight:700}'
+'.tg-fd{display:flex;flex-direction:column;gap:calc(var(--cw)/110);padding:calc(var(--cw)/70) calc(var(--cw)/50)}'
+'.tg-p{display:flex;gap:calc(var(--cw)/70);background:#fff;border:2px solid #dccdf5;border-radius:calc(var(--cw)/70);padding:calc(var(--cw)/60)}'
+'.tg-av{flex:0 0 auto;width:calc(var(--cw)/16);height:calc(var(--cw)/16);border-radius:50%;color:#fff;display:flex;align-items:center;justify-content:center;font-size:calc(var(--cw)/28);font-weight:700}'
+'.tg-bd{flex:1;min-width:0}.tg-nm{font-size:calc(var(--cw)/52)}.tg-nm span{color:#7a6a99;font-size:calc(var(--cw)/68)}.tg-tx{margin-top:calc(var(--cw)/200);font-size:calc(var(--cw)/50);line-height:1.4}'
+'.tg-rs{margin-top:calc(var(--cw)/110);padding-left:calc(var(--cw)/70);border-left:3px solid #dccdf5;font-size:calc(var(--cw)/62);color:#4a3a6a}.tg-rs b{color:#5a2fb8}'
+'.tg-ac{margin-top:calc(var(--cw)/120)}#nb .appc .tg-b{font:inherit;font-size:calc(var(--cw)/58);background:transparent;border:2px solid #cdbbec;color:#5a2fb8;border-radius:calc(var(--cw)/40);padding:calc(var(--cw)/300) calc(var(--cw)/60);cursor:pointer}'
+'#nb .appc .tg-b.on{background:#8a4ad8;color:#fff;border-color:#5a2fb8}'
+'.tg-rod{text-align:center;color:#7a6a99;font-size:calc(var(--cw)/76);padding:calc(var(--cw)/50)}'
+'.af-rod{padding:calc(var(--cw)/50) calc(var(--cw)/40);background:#f1e8de;color:#8a8f9a;font-size:calc(var(--cw)/80);text-align:center}';
document.head.appendChild(css);
})();
