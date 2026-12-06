// Investimentos no notebook: renda fixa (segura, rende pouco) e renda variável (ideias que sobem e caem a cada dia do jogo).
// Arquivo isolado. Registra o app "Invest" no notebook. Estado salvo em `invest`.
var invest=null;
(function(){
'use strict';
var fm2=function(c){return typeof fm==='function'?fm(c):'R$ '+(c/100).toFixed(2).replace('.',',')};
var POU={taxa:.008};                 // poupança: 0,8% ao dia, saque livre
var CDB={dias:7,taxa:.07};           // CDB: trava 7 dias, rende 7% no fim; resgate antes devolve só o que foi aplicado
var VALS=[1000,5000,10000];          // botões de valor (centavos)
var IDEIAS=[                         // preço inicial em centavos por cota; dr = tendência diária; vol = oscilação diária
  {id:'pad',n:'PPQT3 · Pão Quente S.A.',d:'Negócio pequeno e estável.',p0:1000,dr:.004,vol:.025},
  {id:'mer',n:'TMTD3 · Tem Tudo Varejo',d:'Cresce mais, mas balança mais.',p0:1500,dr:.005,vol:.05},
  {id:'bar',n:'VLDR4 · Valdir Bebidas',d:'Vende bem, mas depende da noite. Balança um pouco mais.',p0:1200,dr:.004,vol:.075},
  {id:'fer',n:'RCLR4 · Reciclar Metais',d:'Preço do metal muda toda hora. Oscila bastante.',p0:700,dr:.005,vol:.095}
];
var NOMES=['Pirâmide Turbo','Rifa Dourada','Cripto Foguete','Clube do Lucro Fácil','Mega Sociedade','Fundo Garantido'];
function nomeI(i){return i.golpe?NOMES[(invest&&invest.gn||0)%NOMES.length]:i.n}
function novo(){
  var o={seed:Math.floor(Math.random()*2147483647),ult:null,pou:0,cdb:[],rv:{},preco:{},hist:{},fim:{}};
  IDEIAS.forEach(function(i){o.rv[i.id]={q:0,custo:0};o.preco[i.id]=i.p0;o.hist[i.id]=[i.p0]});
  return o;
}
invest=novo();
var resetOrig=reset;
reset=function(){resetOrig.apply(this,arguments);invest=novo();aba='rf';msg=''};
function garante(){ // estado antigo de um save sem investimentos
  if(!invest||!invest.rv||!invest.preco){invest=novo()}
  IDEIAS.forEach(function(i){if(!invest.rv[i.id]){invest.rv[i.id]={q:0,custo:0};invest.preco[i.id]=i.p0;invest.hist[i.id]=[i.p0]}});
  if(!invest.fim)invest.fim={};
  Object.keys(invest.rv).forEach(function(k){ // ideias que saíram do jogo: devolve o valor ao jogador
    if(IDEIAS.some(function(i){return i.id===k}))return;
    var r=invest.rv[k];if(r&&r.q>0&&!(invest.fim&&invest.fim[k]))money+=Math.round(r.q*(invest.preco[k]||0));
    delete invest.rv[k];delete invest.preco[k];delete invest.hist[k];if(invest.fim)delete invest.fim[k];
  });
  if(!invest.seed)invest.seed=Math.floor(Math.random()*2147483647);
}
// ---- um dia passa ----
// O acaso de cada dia é fixo para cada jogo (semente + dia + ideia): voltar o save não muda o que acontece.
function hash(t){var h=2166136261;for(var k=0;k<t.length;k++)h=Math.imul(h^t.charCodeAt(k),16777619);return h>>>0}
function gerador(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
var R=Math.random;
function rnd(){return (R()+R()+R()-1.5)*2} // aprox. normal, desvio ~1
function passaDia(){
  invest.pou=Math.round(invest.pou*(1+POU.taxa));
  IDEIAS.forEach(function(i){
    R=gerador(hash(invest.seed+':'+i.id+':'+invest.ult));
    if(invest.fim[i.id]){ // o golpe some, mas no dia seguinte aparece outro com cara nova
      if(i.golpe&&invest.volta!=null&&invest.ult>=invest.volta){
        invest.fim[i.id]=0;invest.preco[i.id]=i.p0;invest.hist[i.id]=[i.p0];invest.rv[i.id]={q:0,custo:0};
        invest.gn=(invest.gn||0)+1;invest.idade=0;invest.volta=null;
        say('Apareceu um negócio novo no notebook: '+nomeI(i)+'. "Garantido!"',6);
      }
      return;
    }
    var p=invest.preco[i.id],dr=i.dr;
    if(i.golpe){
      var idade=invest.idade=(invest.idade||0)+1;
      dr=idade<=3?.02:idade<=6?.05:.11;            // começa fraco e vai engordando para atrair
      if(R()<(idade>5?.12:i.golpe)){
        invest.fim[i.id]=1;invest.preco[i.id]=0;invest.volta=invest.ult+1;
        var r=invest.rv[i.id];
        if(r.q>0){r.q=0;r.custo=0;say('A '+nomeI(i)+' ruiu. Quem estava dentro perdeu tudo.',8)}
        invest.hist[i.id].push(0);return;
      }
    }
    var f=1+dr+i.vol*rnd();f=Math.max(.5,Math.min(1.6,f));
    p=Math.max(100,Math.round(p*f));
    invest.preco[i.id]=p;var h=invest.hist[i.id];h.push(p);if(h.length>8)h.shift();
  });
}
function tick(){
  if(window.pausa||window.alcIntroOn||P.dead)return;
  garante();
  var d=day();
  if(invest.ult==null){invest.ult=d;return}
  if(invest.ult<d-30)invest.ult=d-30;
  while(invest.ult<d){invest.ult++;passaDia()}
}
setInterval(tick,1000);
// ---- valores ----
function valorRV(id){return Math.round(invest.rv[id].q*invest.preco[id])}
function totalRV(){return IDEIAS.reduce(function(a,i){return a+valorRV(i.id)},0)}
function totalCDB(){return invest.cdb.reduce(function(a,l){return a+l.v},0)}
function totalInv(){return invest.pou+totalCDB()+totalRV()}
// ---- operações ----
function aplicarPou(v){if(money<v)return 'Falta dinheiro.';money-=v;invest.pou+=v;return 'Aplicado na poupança: '+fm2(v)+'.'}
function resgatarPou(){if(invest.pou<=0)return 'A poupança está vazia.';var v=invest.pou;money+=v;invest.pou=0;return 'Resgatado da poupança: '+fm2(v)+'.'}
function aplicarCDB(v){if(money<v)return 'Falta dinheiro.';money-=v;invest.cdb.push({v:v,ap:v,fim:day()+CDB.dias});return 'CDB aplicado: '+fm2(v)+'. Trava por '+CDB.dias+' dias.'}
function resgatarCDB(n){
  var l=invest.cdb[n];if(!l)return '';
  var pronto=day()>=l.fim,v=pronto?Math.round(l.ap*(1+CDB.taxa)):l.ap;
  money+=v;invest.cdb.splice(n,1);
  return pronto?'CDB venceu: resgatou '+fm2(v)+'.':'Resgate antecipado: voltou só o que você aplicou ('+fm2(v)+'), sem rendimento.';
}
function comprar(id,v){
  var i=IDEIAS.filter(function(x){return x.id===id})[0];if(!i||invest.fim[id])return '';
  if(money<v)return 'Falta dinheiro.';
  var p=invest.preco[id];money-=v;var r=invest.rv[id];r.q+=v/p;r.custo+=v;
  return 'Comprou '+fm2(v)+' de '+nomeI(i)+'.';
}
function vender(id){
  var r=invest.rv[id];if(!r||r.q<=0)return '';
  var v=valorRV(id),lucro=v-r.custo;money+=v;r.q=0;r.custo=0;
  return 'Vendeu por '+fm2(v)+(lucro>=0?' (lucro de '+fm2(lucro)+').':' (prejuízo de '+fm2(-lucro)+').');
}
// ---- tela ----
var aba='rf',msg='';
var BL='▁▂▃▄▅▆▇█';
function spark(h){
  if(!h||h.length<2)return '';
  var mx=Math.max.apply(null,h),mn=Math.min.apply(null,h),s='';
  h.forEach(function(x){s+=BL.charAt(mx===mn?3:Math.round((x-mn)/(mx-mn)*7))});
  return s;
}
function pct(a,b){if(!b)return '0%';var p=(a-b)/b*100;return (p>=0?'+':'')+p.toFixed(1).replace('.',',')+'%'}
function botoes(acao,id,rot){
  return VALS.map(function(v){return '<button data-ap="'+acao+'" data-id="'+id+'" data-v="'+v+'"'+(money>=v?'':' disabled')+'>'+rot+' '+fm2(v)+'</button>'}).join(' ');
}
function html(){
  garante();
  var h='<div class="cx"><div class="ln"><span>Seu dinheiro</span><b>'+fm2(money)+'</b></div><div class="ln"><span>Investido</span><b>'+fm2(totalInv())+'</b></div></div>';
  h+='<div style="margin-bottom:.4em"><button data-ap="aba" data-id="rf"'+(aba==='rf'?' disabled':'')+'>Renda fixa</button> <button data-ap="aba" data-id="rv"'+(aba==='rv'?' disabled':'')+'>Renda variável</button></div>';
  if(msg)h+='<p class="ok">'+msg+'</p>';
  if(aba==='rf'){
    h+='<div class="cx"><h2>Poupança</h2><div class="ln"><span>Saldo</span><b>'+fm2(invest.pou)+'</b></div><div class="dim">Rende 0,8% ao dia. Pode sacar quando quiser.</div>'
     +botoes('pap','pou','+')+(invest.pou>0?' <button data-ap="pres">Resgatar tudo</button>':'')+'</div>';
    h+='<div class="cx"><h2>CDB de '+CDB.dias+' dias</h2><div class="dim">Rende '+Math.round(CDB.taxa*100)+'% se esperar o prazo. Resgatar antes devolve só o que aplicou.</div>';
    invest.cdb.forEach(function(l,n){
      var r=l.fim-day(),pronto=r<=0;
      h+='<div class="ln"><span>'+fm2(l.ap)+' → '+fm2(Math.round(l.ap*(1+CDB.taxa)))+' · '+(pronto?'<b class="ok">pronto</b>':'faltam '+r+' dia'+(r>1?'s':''))+'</span><button data-ap="cres" data-id="'+n+'">Resgatar</button></div>';
    });
    h+=botoes('cap','cdb','+')+'</div>';
    h+='<p class="dim">Renda fixa é lenta, mas não perde dinheiro.</p>';
  }else{
    h+='<p class="dim">O preço muda uma vez por dia do jogo. Pode subir e pode cair.</p>';
    IDEIAS.forEach(function(i){
      var r=invest.rv[i.id],p=invest.preco[i.id],hh=invest.hist[i.id],ant=hh.length>1?hh[hh.length-2]:p,fim=invest.fim[i.id];
      h+='<div class="cx"><h2>'+nomeI(i)+'</h2><div class="dim">'+i.d+'</div>';
      if(fim){h+='<div class="ln"><span class="ruim">Encerrada. Não vale mais nada.</span></div></div>';return}
      h+='<div class="ln"><span>Cota '+fm2(p)+' <b class="'+(p>=ant?'ok':'ruim')+'">'+pct(p,ant)+'</b></span><span class="dim">'+spark(hh)+'</span></div>';
      if(r.q>0){var v=valorRV(i.id),l=v-r.custo;h+='<div class="ln"><span>Você tem '+fm2(v)+'</span><b class="'+(l>=0?'ok':'ruim')+'">'+(l>=0?'+':'-')+fm2(Math.abs(l))+'</b></div>'}
      h+=botoes('rcomp',i.id,'Comprar')+(r.q>0?' <button data-ap="rvend" data-id="'+i.id+'">Vender tudo</button>':'')+'</div>';
    });
    h+='<p class="dim">Só invista o que você pode perder.</p>';
  }
  return h;
}
function click(d){
  var a=d.ap,v=+d.v;
  if(a==='aba'){aba=d.id;msg='';return true}
  if(a==='pap')msg=aplicarPou(v);
  else if(a==='pres')msg=resgatarPou();
  else if(a==='cap')msg=aplicarCDB(v);
  else if(a==='cres')msg=resgatarCDB(+d.id);
  else if(a==='rcomp')msg=comprar(d.id,v);
  else if(a==='rvend')msg=vender(d.id);
  else return false;
  return true;
}
function registra(){
  if(!window.alcNote){setTimeout(registra,100);return}
  alcNote.addApp({nome:'Invest',titulo:'Investimentos',icone:'📈',cor:'#7ad88a',
    abrir:function(){msg='';garante();if(invest.ult!=null)tick()},
    html:html,click:click});
}
registra();
window.alcInvest={estado:function(){return invest},passaDia:passaDia,total:totalInv};
})();
