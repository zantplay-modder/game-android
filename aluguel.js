// Aluguel: a casa inicial custa R$ 150 a cada 2 semanas (o primeiro vence em 10 dias). Outras moradias (ex.: apartamento do prédio) entram em aluguel.casas.
// Atrasou: despejo (só entra na casa pagando). Moradia com depósito guarda os itens mesmo despejada.
// Arquivo isolado. Paga-se no notebook (aba Moradias) ou, se despejado, na porta da casa.
var ALUGUEL={valor:15000,prazo:10,ciclo:14,abre:14}; // valor em centavos; "abre": a cobrança só pode ser paga faltando até 14 dias
var aluguel={due:null,despejado:false,aviso:-1}; // casa inicial; aluguel.casas = {id:{due,despejado,aviso,dep}} das outras moradias
var UNIDADES={ // moradias que podem ser alugadas além da casa inicial
  ap12:{id:'ap12',nome:'Apartamento 12',valor:30000,ciclo:14,deposito:true,cena:'aptor',entrada:[128,148],saida:['recep',200,60],fora:['resid',1017,520],cama:[60,96],
    garrafa:{k:'vinho',nome:'vinho tinto',goles:5,dose:20}} // cada moradia tem a sua garrafa: quanto mais cara, mais goles (casa inicial: 3 goles de 28)
};
(function(){
'use strict';
var fm2=function(c){return typeof fm==='function'?fm(c):'R$ '+(c/100).toFixed(2).replace('.',',')};
var ROCA_ST={due:null,despejado:false,aviso:-1,dep:{}};
var ROCA_U={id:'roca',nome:'Casa da Roça',valor:0,ciclo:14,cena:'casaP',entrada:[128,148],saida:['rural',988,700],fora:['rural',988,700],cama:[34,78]};
function casas(){return aluguel.casas||(aluguel.casas={})}
// lista de moradias que o jogador tem: [{id,nome,valor,st,cena[]}]
function lista(){
  var l=[{id:'ini',nome:'Casa',valor:ALUGUEL.valor,st:aluguel,cenas:CASA}];
  Object.keys(casas()).forEach(function(id){var u=UNIDADES[id];if(u)l.push({id:id,nome:u.nome,valor:u.valor,st:casas()[id],cenas:u.cenas||[u.cena],u:u})});
  // Casa da Roça: é do jogador (comprada), então não tem aluguel nem despejo, mas conta como moradia ativa (apagão, carro, polícia)
  if(window.CASAP&&CASAP.lote)l.push({id:'roca',nome:'Casa da Roça',valor:0,propria:true,st:ROCA_ST,cenas:['casaP','garagemR'],u:ROCA_U});
  return l;
}
function achar(id){return lista().filter(function(h){return h.id===id})[0]||null}
function dasCenas(s){return lista().filter(function(h){return h.cenas.indexOf(s)>=0})[0]||null}
function aberta(h){return h.st.due!=null&&(h.st.due-day())<=ALUGUEL.abre}
function resta(h){return h.st.due-day()}
function ciclo(h){return h.u?h.u.ciclo:ALUGUEL.ciclo}

// ---- recomeço (jogo novo, morte): o prazo é calculado quando o jogo começa de fato ----
var resetOrig=reset;
reset=function(){resetOrig.apply(this,arguments);aluguel={due:null,despejado:false,aviso:-1}};

// ---- pagamento ----
function pagar(h){
  h=h||achar('ini');
  if(money<h.valor)return false;
  money-=h.valor;
  if(h.st.despejado){h.st.despejado=false;h.st.entregue=false;h.st.due=day()+ciclo(h)}
  else h.st.due=Math.max(h.st.due+ciclo(h),day()+1);
  h.st.aviso=-1;
  return true;
}

// ---- alugar uma moradia nova (a recepção do prédio chama isto) ----
function alugar(id){
  var u=UNIDADES[id];if(!u||casas()[id]||money<u.valor)return false;
  money-=u.valor;casas()[id]={due:day()+u.ciclo,despejado:false,aviso:-1,dep:{},goles:u.garrafa?u.garrafa.goles:0};if(window.garTeleporta)garTeleporta(id);return true;
}
// entregar a casa inicial: ela fica trancada, sem cobrança; para voltar é só pagar (como num despejo)
function entregarInicial(){aluguel.despejado=true;aluguel.entregue=true;aluguel.aviso=-1}
function ativa(h){return !h.st.despejado}
// entregar uma moradia na hora (botão do notebook): fica trancada e sem cobrança; para voltar é só pagar. O depósito fica guardado.
function entregar(h){
  h.st.despejado=true;h.st.entregue=true;h.st.aviso=-1;
  if(h.cenas.indexOf(sc)>=0){if(window.alcNote)alcNote.fechar();var f=h.u?h.u.saida:['city',344,70];goOrig(f[0],f[1],f[2]);say('Entreguei '+(h.u?'o '+h.nome:'a casa')+'. A porta ficou trancada e não pago mais aluguel.',6)}
}

// apagão: onde o jogador acorda. Moradia ativa (a última usada, senão a mais nova); sem nenhuma, na porta da última que teve.
// casa principal escolhida no notebook (aba Moradias): vale primeiro, se estiver ativa
function principal(){var p=aluguel.princ?achar(aluguel.princ):null;return p&&ativa(p)?p:null}
function acordar(){
  var ls=lista().filter(ativa),h=principal()||achar(aluguel.ultima);
  if(!(h&&ativa(h)))h=ls.length?ls[ls.length-1]:null;
  if(h)return h.u?{cena:h.u.cena,x:h.u.cama[0],y:h.u.cama[1],semCasa:false}:{cena:'room',x:58,y:96,semCasa:false};
  var u=achar(aluguel.ultima)||achar('ini'),f=u.u?u.u.fora:['city',344,70];
  return {cena:f[0],x:f[1],y:f[2],semCasa:true};
}
// a moradia ativa agora (mesma regra do apagão), ou null se o jogador está sem casa
function ativaAtual(){
  var ls=lista().filter(ativa),h=principal()||achar(aluguel.ultima);
  if(!(h&&ativa(h)))h=ls.length?ls[ls.length-1]:null;
  return h;
}
// ---- despejo e entrada em casa ----
var goOrig=go;
go=function(s,x,y){
  var h=dasCenas(s);
  if(h&&h.st.despejado&&!P.dead&&!window.__alugueLiberado){abrirPorta(h,s,x,y);return}
  return goOrig.apply(this,arguments);
};
function despejar(h){
  h.st.despejado=true;
  if(h.cenas.indexOf(sc)>=0){if(h.u)goOrig(h.u.saida[0],h.u.saida[1],h.u.saida[2]);else goOrig('city',344,70)}
  say(h.u?'Despejado do '+h.nome+'. Mudaram a fechadura. Meus itens ficam guardados no depósito até eu pagar.':'Despejado. Mudaram a fechadura. Só entro em casa se pagar o aluguel.',8);
}
// aviso antes do vencimento e despejo quando o prazo passa
function tick(){
  lista().forEach(function(h){if(h.cenas.indexOf(sc)>=0&&!h.st.despejado)aluguel.ultima=h.id}); // lembra a última moradia ativa em que o jogador esteve
  if(window.pausa||window.alcIntroOn||P.dead)return;
  if(aluguel.due==null){aluguel.due=day()+ALUGUEL.prazo;return}
  var ls=lista();
  for(var i=0;i<ls.length;i++){
    var h=ls[i];
    if(h.st.despejado||h.st.due==null)continue;
    if(day()>h.st.due){
      if(mg.on||dlg||cut.on||anim||viagem||ui||bagOpen||est||cela.on)return; // espera um momento livre
      despejar(h);return;
    }
    if(h.st.aviso!==day()){
      var r=resta(h),n=ls.length>1?' ('+h.nome+')':'';
      if(r===3||r===1||r===0){h.st.aviso=day();say(r===0?'O aluguel vence hoje'+n+'. Se eu não pagar, sou despejado.':'O aluguel vence em '+r+' dia'+(r>1?'s':'')+n+'. Dá para pagar no notebook, na aba Moradias.',7);return}
    }
  }
}
setInterval(tick,700);

var el=document.createElement('div');el.id='alq';
var css=document.createElement('style');
css.textContent='#alq{position:absolute;inset:0;z-index:19;display:none;align-items:center;justify-content:center;background:#05030acc;font-family:inherit;color:#e8e0d0;text-align:center}'
+'#alq.on{display:flex}#alq .cx{width:min(86%,calc(var(--cw)*.72));background:#10122af2;border:4px solid #e8e0d0;box-shadow:0 0 0 3px #0d0b10,inset 0 0 0 3px #3a3f7a;padding:calc(var(--cw)/40)}'
+'#alq h2{margin:0 0 calc(var(--cw)/90);font-size:calc(var(--cw)/30);color:#ff9a7a}#alq p{margin:0 0 calc(var(--cw)/60);font-size:calc(var(--cw)/50);line-height:1.5}'
+'#alq button{font:inherit;font-size:calc(var(--cw)/46);margin:calc(var(--cw)/200);background:#1a1d44;color:#fff;border:3px solid #e8e0d0;padding:calc(var(--cw)/150) calc(var(--cw)/45);cursor:pointer}'
+'#alq button.pg{background:#2a7a3a}#alq button[disabled]{opacity:.4;cursor:default}';
document.head.appendChild(css);
document.getElementById('c').parentNode.appendChild(el);
var porta=false,portaH=null,portaDest=null;
function render(){
  var h=portaH,tem=money>=h.valor,ent=h.st.entregue;
  el.innerHTML='<div class="cx"><h2>'+(ent?'Casa entregue':'Despejado')+'</h2><p>'+(ent
   ?'Você entregou esta casa. Para voltar a morar nela, é preciso pagar o aluguel: <b>'+fm2(h.valor)+'</b>.'
   :'A fechadura foi trocada. Para entrar, é preciso pagar o aluguel atrasado: <b>'+fm2(h.valor)+'</b>.'+(h.u?' Seus itens continuam no depósito.':''))+'</p><p>Você tem '+fm2(money)+'.'+(tem?'':' Falta dinheiro.')+'</p><button class="pg" data-q="pagar"'+(tem?'':' disabled')+'>Pagar e entrar</button><button data-q="sair">Agora não</button></div>';
}
function abrirPorta(h,s,x,y){
  if(porta){render();return}if(dlg||mg.on)return;portaH=h;portaDest=[s,x,y];porta=true;ui=true;window.pausa=true;keys.ArrowLeft=keys.ArrowRight=keys.ArrowUp=keys.ArrowDown=false;render();el.classList.add('on');
}
function fechaPorta(){if(!porta)return;porta=false;el.classList.remove('on');ui=false;window.pausa=false;last=performance.now()}
el.addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('[data-q]');if(!b)return;
  if(b.dataset.q==='sair'){fechaPorta();return}
  if(b.dataset.q==='pagar'&&pagar(portaH)){
    var h=portaH,d=portaDest;fechaPorta();say('Aluguel pago. A porta se abre. Próximo vencimento: dia '+h.st.due+'.',7);
    window.__alugueLiberado=true;
    if(h.u)goOrig(h.u.cena,h.u.entrada[0],h.u.entrada[1]);else goOrig('room',128,146);
    window.__alugueLiberado=false;
  }
});
addEventListener('keydown',function(e){
  if(!porta)return;e.stopImmediatePropagation();
  if(e.key==='Escape'||e.key==='e'||e.key==='Enter'||e.key===' '){e.preventDefault();if(e.key==='Escape')fechaPorta()}
},true);
addEventListener('keyup',function(e){if(porta)e.stopImmediatePropagation()},true);

// ---- viagem rápida entre as casas ativas (pelo notebook, aba Moradias): de carro, sem gastar gasolina ----
// Precisa do carro liberado (fora do pátio do guincho). O carro vai junto: garagem da casa, ou parado na frente da Casa da Roça.
function soltaTeclas(){['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','w','a','s','d','W','A','S','D'].forEach(function(k){keys[k]=false})}
function viajarCasa(id){
  var h=achar(id);
  if(!h||!ativa(h))return 'Essa casa não está ativa.';
  if(h.cenas.indexOf(sc)>=0)return 'Já estou nesta casa.';
  if(P.dead||dlg||mg.on||cut.on||anim||cela.on||viagem||est)return 'Agora não dá para viajar.';
  if(window.carroPreso&&carroPreso())return 'Meu carro está preso no pátio do guincho. Preciso liberar o carro antes de viajar.';
  if(typeof ehProcurado==='function'&&ehProcurado())return 'Com a polícia atrás de mim não dá para viajar assim.';
  if(!(carro.gas>0))return 'O carro está sem gasolina. Preciso abastecer antes de viajar.';
  if(window.alcNote)alcNote.fechar();
  var d=h.u?[h.u.cena,h.u.entrada[0],h.u.entrada[1]]:['room',128,146];
  soltaTeclas();
  // cena da estrada (a mesma da viagem de carro até a área residencial); a gasolina não é gasta
  est={t:0,dir:1,dest:'resid',orig:'city',fim:function(){
    clock+=VIAJ.hor;
    var cm='';
    dirigindo=false;
    if(window.GARS&&GARS[h.id]&&window.garTeleporta&&(!window.garTem||garTem(h.id))){garTeleporta(h.id);garMsgTp();carro.desde=null;carro.parado=0;cm=' O carro ficou na garagem.'}
    else{carro.loc='rua';carro.reg='rural';carro.x=761;carro.y=691;carro.o='v';carro.a=Math.PI/2;carro.desde=null;carro.parado=0;cm=' O carro ficou parado ao lado do terreno, na estrada (sem garagem).'}
    goOrig(d[0],d[1],d[2]);
    soltaTeclas(); // o soltar da tecla pode ter sido engolido pelo notebook/cena: sem isso o jogador sai andando sozinho
    say('Cheguei de carro em '+(h.id==='ini'?'casa':h.nome)+'.'+cm,6);
  }};
  say('Pegando a estrada...',5);
  return '';
}
// ---- aba Moradias no notebook ----
var msgPago='',confEntrega=null;
function situacao(h){
  if(h.st.entregue)return ['Entregue (sem cobrança)','dim'];
  if(h.st.despejado)return ['Atrasado','ruim'];
  var r=resta(h);
  if(!aberta(h))return ['Em dia','ok'];
  return r<=1?['Vence '+(r===0?'hoje':'amanhã'),'ruim']:['Em aberto: vence em '+r+' dias','dim'];
}
function html(){
  var ls=lista(),h='';
  var preso=!!(window.carroPreso&&carroPreso()),semGas=!preso&&!(carro.gas>0),pr=principal(),ativas=ls.filter(ativa).length;
  ls.forEach(function(c){
    var s=c.propria?['Própria','ok']:situacao(c),op=!c.propria&&(c.st.despejado||aberta(c)),tem=money>=c.valor;
    h+='<div class="cx"><h2>'+(ls.length>1?c.nome:'Aluguel')+(pr&&pr.id===c.id?' ★':'')+'</h2>'
     +(c.propria?'<div class="ln"><span>Contrato</span><b>Vitalício</b></div>':'<div class="ln"><span>Valor</span><b>'+fm2(c.valor)+'</b></div>')
     +(c.st.entregue||c.propria?'':'<div class="ln"><span>Vencimento</span><b>Dia '+c.st.due+'</b></div>')
     +'<div class="ln"><span>Situação</span><b class="'+s[1]+'">'+s[0]+'</b></div>'
     +(c.u&&c.u.deposito?'<div class="ln"><span>Depósito</span><b>'+(c.st.despejado?'Trancado até pagar':'Disponível')+'</b></div>':'')
     +'</div>';
    if(!c.st.despejado){
      if(ativas>1||(pr&&pr.id===c.id)){
        h+=(pr&&pr.id===c.id)?'<div class="ln"><span>Casa principal</span><b class="ok">★ Esta casa</b></div>':'<button data-ap="princ" data-casa="'+c.id+'">Definir como casa principal</button>';
      }
      if(c.cenas.indexOf(sc)<0)h+='<button data-ap="viajar" data-casa="'+c.id+'"'+((preso||semGas)?' disabled':'')+'>Viajar para '+(c.id==='ini'?'a casa':c.nome.toLowerCase())+'</button>'+(preso?' <span class="ruim">Carro preso no guincho.</span>':semGas?' <span class="ruim">Carro sem gasolina.</span>':'');
    }
    if(!c.st.despejado&&!c.propria){
      if(confEntrega===c.id)h+='<p class="ruim">Entregar '+c.nome+'? A casa fica trancada e sem cobrança'+(c.u&&c.u.deposito?'; seus itens continuam no depósito':'')+'. Para voltar, é só pagar o aluguel.</p><button data-ap="entregar" data-casa="'+c.id+'">Sim, entregar</button><button data-ap="cancela">Não</button>';
      else h+='<button data-ap="entregar" data-casa="'+c.id+'">Entregar '+(ls.length>1?c.nome.toLowerCase():'a casa')+'</button>';
    }
    if(op)h+='<button data-ap="pagar" data-casa="'+c.id+'"'+(tem?'':' disabled')+'>'+(c.st.despejado?'Pagar e reativar':'Pagar')+(ls.length>1?' '+c.nome.toLowerCase():(c.st.despejado?'':' aluguel'))+'</button>'+(tem?'':' <span class="ruim">Falta dinheiro.</span>');
  });
  h+='<div class="ln"><span>Seu dinheiro</span><b>'+fm2(money)+'</b></div>';
  if(!ls.some(function(c){return !c.propria&&(aberta(c)||c.st.despejado)}))h+='<div class="dim">Nenhuma cobrança aberta para pagar agora. A próxima abre faltando '+ALUGUEL.abre+' dias para o vencimento.</div>';
  if(msgPago)h+='<p class="ok">'+msgPago+'</p>';
  h+='<p class="dim">O aluguel é cobrado a cada 2 semanas. Atrasou, perde a casa até pagar.</p>';
  if(ativas>1)h+='<p class="dim">Viagem rápida: de carro, sem gastar gasolina, só entre casas ativas. A casa principal é onde você acorda depois de um apagão.</p>';
  return h;
}
function registra(){
  if(!window.alcNote){setTimeout(registra,100);return}
  alcNote.addApp({nome:'Moradias',titulo:'Moradias',icone:'🏠',cor:'#e8e0d0',
    abrir:function(){msgPago='';confEntrega=null},
    html:html,
    click:function(d){if(d.ap==='cancela'){confEntrega=null;return true}
      if(d.ap==='entregar'){var e=achar(d.casa||'ini');if(!e||e.st.despejado)return false;if(confEntrega!==e.id){confEntrega=e.id;msgPago='';return true}confEntrega=null;entregar(e);msgPago=e.nome+' entregue. Sem cobrança até você pagar de novo.';return true}
      if(d.ap==='princ'){var pc=achar(d.casa);if(pc&&ativa(pc)){aluguel.princ=pc.id;msgPago=pc.nome+' é a sua casa principal agora.'}return true}
      if(d.ap==='viajar'){var er=viajarCasa(d.casa);if(er)msgPago=er;return true}
      if(d.ap==='pagar'){var c=achar(d.casa||'ini');if(c&&pagar(c))msgPago='Aluguel pago. Próximo vencimento: dia '+c.st.due+'.';return true}return false}});
}
registra();
// depósito: itens guardados em cada moradia (continuam lá mesmo despejado)
function dep(id){var h=achar(id);if(!h||!h.st)return null;return h.st.dep||(h.st.dep={})}
// cenas das moradias do jogador (qualquer uma que ele tenha ou já tenha tido), inclusive a recepção do prédio quando é dono do apartamento: o procurado pela polícia pode entrar nelas
window.casaMinha=function(s){try{return lista().some(function(h){return h.cenas.indexOf(s)>=0})||(s==='recep'&&!!casas().ap12)}catch(e){return false}};
window.alcAluguel={renovavel:function(id){var h=achar(id);return !!h&&!h.propria&&!h.st.despejado&&aberta(h)},pagar:function(){return pagar(achar('ini'))},pagarId:function(id){var h=achar(id);return h?pagar(h):false},estado:function(){return aluguel},unidade:function(id){return casas()[id]||null},lista:lista,alugar:alugar,entregar:function(id){var h=achar(id);if(h&&!h.st.despejado)entregar(h)},entregarInicial:entregarInicial,
  inicialAtiva:function(){return !aluguel.despejado},dep:dep,acordar:acordar,ativaAtual:ativaAtual};
})();
