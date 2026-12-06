// ================= POKER (Texas Hold'em) no Bar Aurum: sessão com buy-in contra 3 clientes da casa =================
// Só joga quem está de terno completo. Cada cliente tem uma banca por dia: se o jogador levar tudo, ele deixa a mesa até o dia seguinte.
// Regras: 2 cartas fechadas, flop, turn e river; blinds fixos; correr, passar/pagar, apostar/aumentar e all-in; potes laterais; empate divide.
(function(){
if(typeof MINI==='undefined'||typeof EXTH==='undefined'||typeof EXTR==='undefined'||typeof OBS==='undefined'||typeof SC==='undefined'||!SC.aurum||!window.drawAurumInt)return;
var BUYS=[5000,10000,20000],buy=10000;          // buy-in do jogador (centavos): R$ 50, R$ 100, R$ 200
var BLIND_DIV=50;                               // big blind = buy-in / 50 (R$ 1, R$ 2, R$ 4); small blind = metade
var BANCA=30000;                                // banca diária de cada cliente: R$ 300
var CL=[ // os três clientes: estilo de jogo (aperto = exige mais da mão; agr = quanto aumenta; blefe = chance de blefar)
  {n:'Dr. Álvaro',aperto:.03,agr:.8,blefe:.05,pal:{h:'#1a1a22',s:'#c9a07a',b:'#2a3a5a',l:'#14141a'}},
  {n:'Madame Lúcia',aperto:-.02,agr:.65,blefe:.12,pal:{h:'#d9cfc0',s:'#e0c0a0',b:'#5a1428',l:'#1a1a22'}},
  {n:'Coronel Vasco',aperto:.0,agr:1,blefe:.08,pal:{h:'#8a8a92',s:'#d9b08a',b:'#2f5a44',l:'#1a1a22'}}];
function rnd(a,b){return a+Math.random()*(b-a)}
function fmc(v){return 'R$ '+(v/100).toFixed(v%100?2:0).replace('.',',')}
function num(v){return (v/100).toFixed(v%100?2:0).replace('.',',')}

// ---------- baralho e avaliador de mãos ----------
// carta: {r:2..14, s:0..3}  (s: 0 espadas, 1 copas, 2 ouros, 3 paus)
function baralho(){var d=[];for(var s=0;s<4;s++)for(var r=2;r<=14;r++)d.push({r:r,s:s});return d}
function embaralha(d){for(var i=d.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=d[i];d[i]=d[j];d[j]=t}return d}
// pontua 5 cartas: categoria (0 carta alta ... 8 straight flush) e desempates, tudo num número só
function rank5(a){
  var rs=[a[0].r,a[1].r,a[2].r,a[3].r,a[4].r].sort(function(x,y){return y-x}),fl=a[0].s===a[1].s&&a[0].s===a[2].s&&a[0].s===a[3].s&&a[0].s===a[4].s;
  var cnt={},i;for(i=0;i<5;i++)cnt[rs[i]]=(cnt[rs[i]]||0)+1;
  var gr=Object.keys(cnt).map(function(k){return [cnt[k],+k]}).sort(function(x,y){return y[0]-x[0]||y[1]-x[1]});
  var seq=gr.length===5&&(rs[0]-rs[4]===4||(rs[0]===14&&rs[1]===5&&rs[4]===2)),top=rs[0];if(seq&&rs[0]===14&&rs[1]===5)top=5;
  var cat,tb;
  if(seq&&fl){cat=8;tb=[top]}else if(gr[0][0]===4){cat=7;tb=[gr[0][1],gr[1][1]]}
  else if(gr[0][0]===3&&gr[1][0]===2){cat=6;tb=[gr[0][1],gr[1][1]]}
  else if(fl){cat=5;tb=rs}else if(seq){cat=4;tb=[top]}
  else if(gr[0][0]===3){cat=3;tb=[gr[0][1],gr[1][1],gr[2][1]]}
  else if(gr[0][0]===2&&gr[1][0]===2){cat=2;tb=[gr[0][1],gr[1][1],gr[2][1]]}
  else if(gr[0][0]===2){cat=1;tb=[gr[0][1],gr[1][1],gr[2][1],gr[3][1]]}
  else{cat=0;tb=rs}
  var v=cat;for(i=0;i<5;i++)v=v*15+(tb[i]||0);return v}
var COMBS=[];(function(){for(var a=0;a<7;a++)for(var b=a+1;b<7;b++)COMBS.push([a,b])})(); // as duas cartas deixadas de fora (7 cartas -> 5)
function melhor(c7){ // melhor mão de 5 entre 5, 6 ou 7 cartas
  var n=c7.length,best=-1,i,j,k;
  if(n===5)return rank5(c7);
  if(n===6){for(i=0;i<6;i++){var f=[];for(j=0;j<6;j++)if(j!==i)f.push(c7[j]);var v=rank5(f);if(v>best)best=v}return best}
  for(k=0;k<COMBS.length;k++){var h=[];for(j=0;j<7;j++)if(j!==COMBS[k][0]&&j!==COMBS[k][1])h.push(c7[j]);var v2=rank5(h);if(v2>best)best=v2}
  return best}
var NCAT=['Carta alta','Par','Dois pares','Trinca','Sequência','Flush','Full house','Quadra','Straight flush'];
function catDe(v){return Math.floor(v/759375)} // 15^5
// equidade (chance de ganhar, empate dividido) por simulação: sorteia o resto da mesa e as mãos dos adversários que seguem na mão
function equidade(c,i,N){
  var me=c.pl[i],vis=me.h.concat(c.board),usados={},k,j;
  for(k=0;k<vis.length;k++)usados[vis[k].r*4+vis[k].s]=1;
  var rest=[];for(k=0;k<52;k++){var cd={r:2+Math.floor(k/4),s:k%4};if(!usados[cd.r*4+cd.s])rest.push(cd)}
  var opp=0;for(k=0;k<c.pl.length;k++)if(k!==i&&c.pl[k].em&&!c.pl[k].fold)opp++;
  if(!opp)return 1;
  var falta=5-c.board.length,sum=0;
  for(var s=0;s<N;s++){
    var need=falta+opp*2,m=rest.length;
    for(k=0;k<need;k++){j=k+Math.floor(Math.random()*(m-k));var t=rest[k];rest[k]=rest[j];rest[j]=t}
    var bd=c.board.slice();for(k=0;k<falta;k++)bd.push(rest[k]);
    var mine=melhor(me.h.concat(bd)),better=0,tie=1;
    for(k=0;k<opp;k++){var o=melhor([rest[falta+k*2],rest[falta+k*2+1]].concat(bd));if(o>mine){better=1;break}if(o===mine)tie++}
    if(!better)sum+=1/tie}
  return sum/N}

// ---------- estado da sessão ----------
function bancaDia(){if(!NT.pkBanca||NT.pkDia!==day()){NT.pkBanca={};NT.pkDia=day()}for(var i=0;i<CL.length;i++)if(NT.pkBanca[CL[i].n]===undefined)NT.pkBanca[CL[i].n]=BANCA;return NT.pkBanca}
function minBuy(){return Math.round(BUYS[0]/BLIND_DIV)*10} // o mínimo para um cliente sentar: 10 big blinds do menor buy-in
function livres(){var b=bancaDia();return CL.filter(function(x){return b[x.n]>=minBuy()})}
function temTerno(){return !!(window.aurFormal&&window.aurFormal())}
function aberto(){return !ABRE.aurum||ABRE.aurum(hora())}

window.pokerIniciar=function(bi){
  if(P.dead||mg.on)return;
  if(!temTerno())return say('Sem terno completo não me aceitam na mesa.',4);
  if(money<bi)return say('Não tenho dinheiro para esse buy-in.',3);
  var lv=livres();if(!lv.length)return say('Os clientes da mesa estão sem dinheiro por hoje. Volte amanhã.',4);
  var b=bancaDia(),bb=Math.round(bi/BLIND_DIV),sb=Math.round(bb/2),pl=[{n:'Você',st:bi,npc:false,em:true}];
  CL.forEach(function(x){var ok=b[x.n]>=minBuy();
    var s=ok?Math.min(bi,b[x.n]):0;if(ok)b[x.n]-=s; // o que ele leva para a mesa sai da banca
    pl.push({n:x.n,st:s,npc:true,em:ok&&s>0,cl:x,res:0})});
  if(pl.filter(function(p){return p.em}).length<2)return say('Os clientes da mesa estão sem dinheiro por hoje. Volte amanhã.',4);
  money-=bi;mt=0;$('msg').textContent='';keys.ArrowLeft=keys.ArrowRight=keys.ArrowUp=keys.ArrowDown=false;
  mg={on:true,ext:true,tipo:'poker',st:'task',t:0,pv:{}};
  var c={pl:pl,bi:bi,bb:bb,sb:sb,board:[],pot:0,cur:0,minR:bb,dealer:Math.floor(Math.random()*4),fase:'ini',turn:-1,d:1.2,msg:'A mesa está pronta.',opcao:0,k:{l:0,r:0,u:0,d:0},des:0,t:0,maos:0,sair:false,pend:[],raises:0,vencedores:[],hist:'',fimMsg:'',ganho:0};
  mg.c=c;SESS=c;
  pl.forEach(function(p){if(p.npc&&!p.em)p.out=true});
  novaMao(c)};

function ativos(c){return c.pl.filter(function(p){return p.em})}
function proximo(c,i,f){for(var k=1;k<=4;k++){var j=(i+k)%4;if(f(c.pl[j],j))return j}return -1}
function novaMao(c){
  var p0=c.pl[0];
  // clientes quebrados recompram (se a banca deixar) ou saem da mesa
  var b=bancaDia();
  c.pl.forEach(function(p,i){if(!p.npc)return;
    if(p.em&&p.st<=0){var r=Math.min(c.bi,b[p.n]);if(r>=minBuy()){b[p.n]-=r;p.st=r;p.msgR=p.n+' recomprou '+fmc(r)+'.'}else{p.em=false;p.out=true;p.msgR=p.n+' ficou sem dinheiro e deixou a mesa.'}}});
  var msgs=c.pl.map(function(p){var m=p.msgR;p.msgR=null;return m}).filter(Boolean);
  if(p0.st<=0){return fim(c,'Você perdeu tudo.')}
  if(ativos(c).length<2){return fim(c,'A mesa esvaziou: os clientes estão sem dinheiro por hoje.')}
  if(c.sair)return fim(c,'Você se levantou da mesa.');
  c.maos++;c.board=[];c.pot=0;c.cur=c.bb;c.minR=c.bb;c.raises=0;c.vencedores=[];c.fimMsg='';c.fase='deal';c.d=1.1;c.revel=false;c.ganho=0;
  c.deck=embaralha(baralho());
  c.pl.forEach(function(p){p.h=[];p.ap=0;p.tot=0;p.fold=!p.em;p.allin=false;p.ult='';p.sc=null});
  c.dealer=proximo(c,c.dealer,function(p){return p.em});
  var dl=c.dealer,hu=ativos(c).length===2;
  var isb=hu?dl:proximo(c,dl,function(p){return p.em}),ibb=proximo(c,isb,function(p){return p.em});
  c.isb=isb;c.ibb=ibb;
  for(var r=0;r<2;r++)c.pl.forEach(function(p){if(p.em)p.h.push(c.deck.pop())});
  poe(c,isb,c.sb);poe(c,ibb,c.bb);
  c.pl[isb].ult='SB';c.pl[ibb].ult='BB';
  c.pend=[];var ord=hu?isb:proximo(c,ibb,function(p){return p.em&&!p.allin});
  // preflop: age primeiro quem está depois do big blind; o big blind ainda tem a opção
  for(var k=0,j=ord;k<4;k++,j=(j+1)%4){if(c.pl[j].em&&!c.pl[j].allin&&c.pend.indexOf(j)<0)c.pend.push(j)}
  c.turn=c.pend[0];c.street=0;
  if(!c.pend.length){c.fase='rev';c.d=1.3;c.turn=-1}
  c.msg=(msgs.join(' ')+' Mão '+c.maos+': blinds '+fmc(c.sb)+' / '+fmc(c.bb)+'.').trim();
  c.opcao=0}
function poe(c,i,v){var p=c.pl[i],x=Math.min(v,p.st);p.st-=x;p.ap+=x;p.tot+=x;c.pot+=x;if(p.st===0)p.allin=true;return x}
function vivos(c){return c.pl.filter(function(p){return p.em&&!p.fold})}
function podem(c){return c.pl.filter(function(p){return p.em&&!p.fold&&!p.allin})}

// ---------- ações ----------
function acao(c,i,k,to){
  var p=c.pl[i],nome=p.npc?p.n:'Você',pr=c.cur;
  if(k==='fold'){p.fold=true;p.ult='correu';c.msg=nome+' correu.'}
  else if(k==='call'){var d=Math.min(c.cur-p.ap,p.st);poe(c,i,d);p.ult=d===0?'passou':(p.allin?'all-in':'pagou');c.msg=d===0?nome+' passou.':nome+(p.allin?' foi all-in ('+fmc(p.ap)+').':' pagou '+fmc(d)+'.')}
  else{ // aumentar / apostar até "to" (total na rodada)
    to=Math.min(to,p.ap+p.st);var d2=to-p.ap;poe(c,i,d2);var full=p.ap-pr>=c.minR;
    if(p.ap>c.cur){if(full)c.minR=p.ap-pr;c.cur=p.ap}
    c.raises++;p.ult=p.allin?'all-in':(pr===0?'apostou':'aumentou');
    c.msg=nome+(p.allin?' foi all-in com ':pr===0?' apostou ':' aumentou para ')+fmc(p.ap)+'.';
    c.pend=[];for(var j=(i+1)%4,n=0;n<3;j=(j+1)%4,n++){var q=c.pl[j];if(q.em&&!q.fold&&!q.allin&&q.ap<c.cur||(q.em&&!q.fold&&!q.allin&&full))c.pend.push(j)}
  }
  var ix=c.pend.indexOf(i);if(ix>=0)c.pend.splice(ix,1);
  depoisAcao(c)}
function depoisAcao(c){
  if(vivos(c).length===1){c.fase='res';c.d=.9;c.turn=-1;c.pend=[];return}
  if(!c.pend.length){fimRodada(c);return}
  c.turn=c.pend[0];c.opcao=0;c.d=rnd(1.1,2.6);if(c.pl[c.turn].npc)c.fase='bet';else{c.fase='bet';c.d=0}}
function fimRodada(c){
  c.pl.forEach(function(p){p.ap=0;if(p.ult!=='correu'&&p.ult!=='all-in')p.ult=''});c.cur=0;c.minR=c.bb;c.raises=0;c.turn=-1;
  if(c.board.length>=5){c.fase='show';c.d=1.2;return}
  c.fase='rev';c.d=1.1}
function revela(c){
  var n=c.board.length===0?3:1;c.deck.pop();for(var k=0;k<n;k++)c.board.push(c.deck.pop());
  c.street=c.board.length===3?1:c.board.length===4?2:3;
  var pd=podem(c);
  if(pd.length<2){ // ninguém mais pode apostar: abre o resto da mesa
    c.fase=c.board.length>=5?'show':'rev';c.d=c.fase==='show'?1.4:1.3;c.msg=c.board.length>=5?'Hora de mostrar as cartas.':'Ninguém mais aposta: abrindo a mesa...';return}
  c.pend=[];var i0=proximo(c,c.dealer,function(p){return p.em&&!p.fold&&!p.allin});
  for(var k2=0,j=i0;k2<4;k2++,j=(j+1)%4)if(c.pl[j].em&&!c.pl[j].fold&&!c.pl[j].allin&&c.pend.indexOf(j)<0)c.pend.push(j);
  c.turn=c.pend[0];c.opcao=0;c.fase='bet';c.d=c.pl[c.turn].npc?rnd(1.1,2.2):0;c.msg=(c.street===1?'Flop':c.street===2?'Turn':'River')+'.'}

// ---------- fim da mão: potes (com laterais) ----------
function resolve(c){
  var v=vivos(c),total=c.pot,ganhos=[0,0,0,0],i;
  if(v.length===1){var wi=c.pl.indexOf(v[0]);ganhos[wi]=total;c.vencedores=[wi];c.fimMsg=(wi===0?'Você leva':v[0].n+' leva')+' o pote de '+fmc(total)+'.'}
  else{
    v.forEach(function(p){p.sc=melhor(p.h.concat(c.board))});
    var niveis=[];c.pl.forEach(function(p){if(p.tot>0&&niveis.indexOf(p.tot)<0)niveis.push(p.tot)});niveis.sort(function(a,b){return a-b});
    var prev=0,vencs={};
    niveis.forEach(function(lv){
      var camada=0;c.pl.forEach(function(p){camada+=Math.max(0,Math.min(p.tot,lv)-prev)});
      var el=c.pl.map(function(p,j){return j}).filter(function(j){var p=c.pl[j];return p.em&&!p.fold&&p.tot>=lv});
      prev=lv;if(!el.length||!camada)return;
      var mx=-1;el.forEach(function(j){if(c.pl[j].sc>mx)mx=c.pl[j].sc});
      var ws=el.filter(function(j){return c.pl[j].sc===mx}),cota=Math.floor(camada/ws.length),sobra=camada-cota*ws.length;
      ws.forEach(function(j){ganhos[j]+=cota;vencs[j]=1});
      // o resto indivisível vai para quem está mais perto à esquerda do dealer
      for(var s=1;sobra>0&&s<=4;s++){var jj=(c.dealer+s)%4;if(ws.indexOf(jj)>=0){ganhos[jj]+=sobra;sobra=0}}
    });
    c.vencedores=Object.keys(vencs).map(Number);
    var best=c.vencedores[0],nm=best===0?'Você':c.pl[best].n,cat=NCAT[catDe(c.pl[best].sc)];
    c.fimMsg=(c.vencedores.length>1?'Empate: ':'')+nm+(best===0?' ganhou com ':' ganhou com ')+cat.toLowerCase()+' ('+fmc(ganhos[best])+').'}
  for(i=0;i<4;i++)c.pl[i].st+=ganhos[i];
  c.ganho=ganhos[0]-c.pl[0].tot;c.pot=0;c.msg=c.fimMsg;c.fase='res';c.d=4.2;c.revel=v.length>1}

// ---------- fim da sessão ----------
var SESS=null; // sessão em andamento (se o minigame for fechado de fora, por exemplo com Esc, o que sobrou das fichas é devolvido)
function liquida(c){ // devolve as fichas do jogador e as dos clientes (para a banca do dia); só roda uma vez
  if(c.pago)return;c.pago=true;
  if(c.pot>0){var cs=c.pl.filter(function(p){return p.npc&&p.em&&!p.fold});if(!cs.length)cs=c.pl.filter(function(p){return p.npc&&p.em}); // saiu no meio da mão: a aposta já feita fica com a mesa
    if(cs.length){var cota=Math.floor(c.pot/cs.length);cs.forEach(function(p,i){p.st+=cota+(i===0?c.pot-cota*cs.length:0)});c.pot=0}}
  c.fimSt=c.pl[0].st;c.saldo=c.fimSt-c.bi;money+=c.fimSt;c.pl[0].st=0;
  var b=bancaDia();c.pl.forEach(function(p){if(p.npc&&p.st>0){b[p.n]+=p.st;p.st=0}});
  if(SESS===c)SESS=null}
function fim(c,msg){c.fase='fim';c.t=0;c.msg=msg;c.sair=true;liquida(c)}
setInterval(function(){if(SESS&&(!mg||!mg.on||mg.tipo!=='poker'||mg.c!==SESS)){liquida(SESS);SESS=null}},300);
function pSai(){
  var c=mg.c;liquida(c);
  var real=mg.t,hs=real>=1200?3:real>=600?2:1; // 1 h ao sentar; mais de 10 min reais de jogo: 2 h; mais de 20 min: 3 h (máximo)
  clock+=hs*PERIOD/12;
  mg={on:false};mgLimpa();
  NT.pkMaos=(NT.pkMaos||0)+c.maos;
  lembrar('poker1','Aurum','Joguei poker de terno no Aurum. A mesa só aceita quem veste terno completo, e os clientes jogam sério.');
  var l=c.saldo,tempo=hs+(hs===1?' hora':' horas');
  say('Saí da mesa com '+fmc(c.fimSt)+(l>=0?' (+'+fmc(l)+').':' (-'+fmc(-l)+').')+' Passou '+tempo+'. Agora: '+clockText()+'.',7)}

// ---------- IA dos clientes ----------
function opcoes(c,i){
  var p=c.pl[i],toCall=c.cur-p.ap,out=[],maxTo=p.ap+p.st,pt=c.pot,ap=c.cur===0;
  out.push({k:'fold',t:'Correr'});
  out.push({k:'call',t:toCall<=0?'Passar':(toCall>=p.st?'ALL-IN':'Pagar '+num(Math.min(toCall,p.st))),all:toCall>=p.st&&toCall>0});
  if(maxTo>c.cur&&p.st>toCall){
    var minTo=c.cur===0?c.bb:c.cur+c.minR,pot2=pt+toCall,rd=function(v){return Math.max(minTo,Math.round(v/c.sb)*c.sb)},to=[];
    [minTo,c.cur+pot2/2,c.cur+pot2].forEach(function(v){v=Math.min(rd(v),maxTo);if(v>c.cur&&to.indexOf(v)<0&&v<maxTo)to.push(v)});
    to.sort(function(a,b){return a-b});
    to.forEach(function(v,q){out.push({k:'raise',to:v,t:'^ '+num(v),dica:(ap?'Apostar ':'Aumentar para ')+fmc(v)})});
    out.push({k:'raise',to:maxTo,t:'ALL-IN',dica:'All-in: '+fmc(maxTo)+' (tudo)'})}
  return out}
function npcAgir(c,i){
  var p=c.pl[i],cl=p.cl,toCall=Math.min(c.cur-p.ap,p.st),nAct=vivos(c).length;
  var eq=equidade(c,i,110)+rnd(-.04,.04),need=toCall/(c.pot+toCall||1);
  var rt=.35+.6/nAct+cl.aperto,op=opcoes(c,i),raise=function(f){var r=op.filter(function(o){return o.k==='raise'});if(!r.length)return false;
    var pick=f>.8?r[r.length-1]:r[Math.min(r.length-1,Math.floor(f*r.length))];
    if(pick===r[r.length-1]&&r.length>1&&Math.random()<.75)pick=r[r.length-2];return pick};
  var ag=cl.agr;
  if(toCall<=0){
    if(eq>rt&&c.raises<3&&Math.random()<.85*ag){var r1=raise(eq>.8?.9:eq>.7?.5:.1);if(r1)return acao(c,i,'raise',r1.to)}
    if(c.street<3&&Math.random()<cl.blefe&&c.raises<1){var r0=raise(0);if(r0)return acao(c,i,'raise',r0.to)}
    return acao(c,i,'call')}
  if(eq>rt+.08&&c.raises<3&&Math.random()<.6*ag){var r2=raise(eq>.85?.9:.4);if(r2)return acao(c,i,'raise',r2.to)}
  if(eq>=need+.01||(toCall<=c.bb&&eq>need*.7))return acao(c,i,'call');
  if(Math.random()<cl.blefe*.5)return acao(c,i,'call');
  return acao(c,i,'fold')}

// ---------- laço do minigame ----------
function pStep(dt){
  var c=mg.c;if(!c)return;mg.t+=dt;c.t+=dt;
  var K=keys,l=!!(K.ArrowLeft||K.a),r=!!(K.ArrowRight||K.d),dn=!!(K.ArrowDown||K.s);
  var el=l&&!c.k.l,er=r&&!c.k.r;c.k.l=l;c.k.r=r;c.k.d=dn;
  var f=c.fase;
  if(f==='fim')return;
  if(dn&&!l&&!r&&f!=='fim'){c.des+=dt;if(c.des>=1.5&&!c.sair){c.sair=true;c.des=0;
      if(f==='bet'&&c.turn===0){acao(c,0,'fold');c.msg='Você correu e vai se levantar ao fim da mão.'}else c.msg='Você vai se levantar ao fim desta mão.'}}else c.des=0;
  if(f==='deal'){c.d-=dt;if(c.d<=0){if(c.turn<0){c.fase='rev';c.d=.5;return}c.fase='bet';c.d=c.pl[c.turn].npc?rnd(1.1,2.4):0}}
  else if(f==='bet'){
    var p=c.pl[c.turn];
    if(!p.npc){var op=opcoes(c,0),n=op.length;if(c.opcao>=n)c.opcao=n-1;if(el)c.opcao=(c.opcao-1+n)%n;if(er)c.opcao=(c.opcao+1)%n}
    else{c.d-=dt;if(c.d<=0)npcAgir(c,c.turn)}}
  else if(f==='rev'){c.d-=dt;if(c.d<=0)revela(c)}
  else if(f==='show'){c.revel=true;c.d-=dt;if(c.d<=0)resolve(c)}
  else if(f==='res'){
    if(vivos(c).length===1&&c.fimMsg===''){c.d-=dt;if(c.d<=0)resolve(c);return}
    c.d-=dt;if(c.d<=0)novaMao(c)}
}
function pAct(){
  var c=mg.c;if(!c)return;
  if(c.fase==='fim'){if(c.t>.5)pSai();return}
  if(c.fase==='res'&&c.fimMsg!==''){c.d=Math.min(c.d,0);return}
  if(c.fase==='bet'&&c.turn===0){var op=opcoes(c,0),o=op[Math.min(c.opcao,op.length-1)];acao(c,0,o.k,o.to)}
}

// ---------- desenho ----------
var GL={'0':'111101101101111','1':'010110010010111','2':'110001010100111','3':'110001110001110','4':'101101111001001','5':'111100110001110','6':'011100111101111','7':'111001010010010','8':'111101111101111','9':'111101111001110',A:'010101111101101',J:'001001001101010',Q:'010101101111011',K:'101101110101101'};
var SU={0:['...#...','..###..','.#####.','#######','#######','...#...','..###..'],1:['.##.##.','#######','#######','.#####.','..###..','...#...'],2:['...#...','..###..','.#####.','#######','.#####.','..###..','...#...'],3:['..###..','..###..','##.#.##','#######','##.#.##','...#...','..###..']};
function rk(r){return r===14?'A':r===13?'K':r===12?'Q':r===11?'J':r===10?'10':''+r}
function glifo(x,y,ch,col){var m=GL[ch];for(var i=0;i<15;i++)if(m.charAt(i)==='1')R(col,x+i%3,y+Math.floor(i/3),1,1)}
function naipe(x,y,s,col){var m=SU[s];for(var r=0;r<m.length;r++)for(var q=0;q<7;q++)if(m[r].charAt(q)==='#')R(col,x+q,y+r,1,1)}
function carta(x,y,w,h,cd,est){
  x=Math.round(x);y=Math.round(y);
  var cor=(cd.s===1||cd.s===2)?'#c0302a':'#1a1a22';
  R('#00000055',x+1,y+1,w,h);if(est==='win')R('#ffe080',x-2,y-2,w+4,h+4);
  R('#2a2218',x-1,y-1,w+2,h+2);R('#f4ecd8',x,y,w,h);R('#fffdf2',x,y,w,1);R('#fffdf2',x,y,1,h);R('#cfc4a8',x,y+h-1,w,1);
  var s=rk(cd.r);if(s==='10'){glifo(x+2,y+2,'1',cor);glifo(x+5,y+2,'0',cor)}else glifo(x+2,y+2,s,cor);
  naipe(x+Math.floor((w-7)/2),y+Math.floor(h/2)+(h>24?1:0),cd.s,cor)}
function verso(x,y,w,h){x=Math.round(x);y=Math.round(y);R('#00000050',x+1,y+1,w,h);R('#14100c',x-1,y-1,w+2,h+2);R('#1c2c6a',x,y,w,h);R('#2c4296',x,y,w,1);
  for(var i=2;i<w-2;i+=3)for(var j=2;j<h-2;j+=3)R('#c8a050',x+i,y+j,1,1);R('#e8d8c0',x+1,y+1,w-2,1);R('#e8d8c0',x+1,y+h-2,w-2,1)}
function fundo(){
  R('#0a0f0c',-4,-4,248,184);for(var i=0;i<24;i++)R(i%2?'#0e1410':'#0b110d',-4+i*11,-4,6,184);
  if(typeof luzS==='function')luzS(120,80,170,90,'#ffe8a8',.14);
  R('#1a0a10',2,6,236,160);R('#4a1824',4,8,232,156);R('#7a2a38',4,8,232,2);R('#c9a050',4,10,232,1);R('#c9a050',4,162,232,1);R('#2a0a12',4,163,232,1);
  R('#14301f',8,14,224,146);R('#1c4a30',10,16,220,142);R('#256a44',14,20,212,134);R('#2e7c52',50,40,140,80);
  for(var k=0;k<60;k++)R(k%3?'#256a44':'#205c3a',12+((k*37)%214),20+((k*23)%132),3,1);
  g.globalAlpha=.25;R('#000',10,16,220,3);R('#000',10,155,220,3);g.globalAlpha=1;
  R('#c9a05060',60,45,120,1);R('#c9a05060',60,122,120,1);R('#c9a05060',60,45,1,78);R('#c9a05060',179,45,1,78)}
function fichas(x,y,v){ // pilha de fichas pequena (cor pela grandeza)
  var n=Math.max(1,Math.min(4,Math.ceil(Math.log(v/100+1)/Math.log(3.2))));
  for(var i=0;i<n;i++){var cy=y-i*2;R('#00000050',x,cy+1,6,2);R(i%2?'#e8e0d0':'#c8424e',x,cy,6,2);R('#ffffff60',x,cy,6,1)}}
var POSN={1:{x:34,y:58,al:'center'},2:{x:120,y:10,al:'center'},3:{x:206,y:58,al:'center'}};
function pDraw(){
  var c=mg.c;g.setTransform(1,0,0,1,0,0);VX0=-4;VX1=246;VY0=-4;VY1=180;
  fundo();var tt=mg.t;
  mgTx('POKER · AURUM',14,13,'#f0d070','left',8);mgTx('Blinds '+num(c.sb)+' / '+num(c.bb),226,13,'#ffd890','right',7);
  // adversários
  [1,2,3].forEach(function(i){
    var p=c.pl[i],ps=POSN[i],vez=c.fase==='bet'&&c.turn===i,gan=c.fase==='res'&&c.vencedores.indexOf(i)>=0;
    var col=!p.em?'#5a6a60':p.fold?'#7a8a80':vez?'#ffe080':gan?'#8aff9a':'#e8e0d0';
    var dots=vez?' '+'.'.repeat(1+Math.floor(tt*2)%3):'';
    mgTx((c.dealer===i&&p.em?'(D) ':'')+p.n+dots,ps.x,ps.y,col,'center',7);
    if(!p.em){mgTx(p.out?'sem dinheiro':'',ps.x,ps.y+9,'#7a8a80','center',6);return}
    mgTx(fmc(p.st)+(p.allin?' · all-in':''),ps.x,ps.y+8,p.allin?'#ff9a6a':'#c8d8c0','center',6);
    if(!p.fold){var rv=c.revel&&(c.fase==='res'||c.fase==='show'),cx=ps.x-(rv?15:10),cy=i===2?ps.y+12:ps.y+12;
      if(rv){carta(ps.x-17,cy,15,21,p.h[0],gan?'win':'n');carta(ps.x+2,cy,15,21,p.h[1],gan?'win':'n')}
      else{verso(ps.x-11,cy,10,14);verso(ps.x+2,cy,10,14)}
      if(rv&&p.sc!==null)mgTx(NCAT[catDe(p.sc)],ps.x,cy+30,'#f0d070','center',6)}
    else mgTx(p.ult==='correu'?'correu':'',ps.x,ps.y+20,'#7a8a80','center',6);
    if(p.ap>0){var bx=i===1?66:i===3?174:148,by=i===2?24:98;fichas(bx-3,by+6,p.ap);mgTx(num(p.ap),bx+(i===3?-7:i===1?10:9),by+(i===2?3:7),'#ffe9b0',i===3?'right':'left',6)}
  });
  // mesa: pote e cartas comunitárias
  mgTx('Pote '+fmc(c.pot),120,56,'#ffe9b0','center',8);
  for(var k=0;k<5;k++){var bx2=64+k*22,by2=60;
    if(c.board[k]){var gb=c.fase==='res'&&c.revel&&c.vencedores.length&&false;carta(bx2,by2,20,27,c.board[k],'n')}
    else{R('#00000040',bx2,by2,20,27);R('#1d5a3a',bx2+1,by2+1,18,25)}}
  // você
  var me=c.pl[0],h=me.h,vez0=c.fase==='bet'&&c.turn===0,ganhei=c.fase==='res'&&c.vencedores.indexOf(0)>=0;
  if(h.length&&!me.fold){carta(96,104,22,30,h[0],ganhei?'win':vez0?'sel':'n');carta(122,104,22,30,h[1],ganhei?'win':vez0?'sel':'n')}
  else if(h.length){verso(98,112,22,30);verso(122,112,22,30)}
  mgTx((c.dealer===0?'(D) ':'')+'Você · '+fmc(me.st)+(me.allin?' · all-in':''),120,141,ganhei?'#8aff9a':vez0?'#ffe080':'#e8e0d0','center',7);
  if(me.ap>0){fichas(158,112,me.ap);mgTx(num(me.ap),168,114,'#ffe9b0','left',6)}
  if(me.sc!==null&&c.revel&&c.fase!=='deal'&&!me.fold)mgTx(NCAT[catDe(me.sc)],120,99,'#f0d070','center',6);
  // mensagem e comandos
  var pad=!!(window.padLigado&&padLigado()),bt=pad?'A':'E';
  if(c.fase==='fim'){mgTx(c.msg,120,150,'#ffe080','center',7);mgTx(bt+' para sair',120,165,'#d8d0b8','center',7);return}
  mgTx(c.msg||' ',120,152,c.fase==='res'?(ganhei?'#8aff9a':(c.fimMsg?'#ffd890':'#ffffff')):'#ffffff','center',7);
  if(vez0){var op=opcoes(c,0),tot=0;op.forEach(function(o){tot+=o.t.length*4+10});var xx=120-tot/2-op.length*2;
    op.forEach(function(o,i){var w=o.t.length*4+8,sl=i===c.opcao;R(sl?'#ffe080':'#00000070',xx-1,158,w+2,12);R(sl?'#5a3a10':'#16241a',xx,159,w,10);mgTx(o.t,xx+w/2,167,sl?'#ffe080':'#d8d0b8','center',6);xx+=w+4});
    var sel=op[Math.min(c.opcao,op.length-1)];mgTx((sel.dica||(sel.k==='fold'?'Desistir da mão':sel.all?'Pagar tudo o que resta':sel.t.indexOf('Pagar')===0?'Pagar '+fmc(c.cur-me.ap):'Passar sem apostar'))+'  ·  ◀ ▶ escolhe · '+bt+' confirma',120,175,'#8a9a8a','center',5)}
  else if(c.fase==='res'&&c.fimMsg)mgTx(bt+' continua · segure ↓ para sair',120,167,'#d8d0b8','center',6);
  else mgTx(c.des>0?'Levantando da mesa...':'Segure ↓ por 1,5 s para se levantar',120,167,c.des>0?'#ffb08a':'#6a7a6a','center',6);
}
MINI.jogos.poker={act:pAct,step:pStep,draw:pDraw};
window.POKER_T={rank5:rank5,melhor:melhor,catDe:catDe,equidade:equidade,resolve:resolve,opcoes:opcoes,acao:acao,pStep:pStep,pAct:pAct,novaMao:novaMao,livres:livres,bancaDia:bancaDia,CL:CL,minBuy:minBuy,BANCA:BANCA,BUYS:BUYS};

// ---------- painel de buy-in ----------
var NPCN=function(){return CL.map(function(x){var b=bancaDia()[x.n];return x.n+(b>=minBuy()?'':' (sem dinheiro)')}).join(', ')};
function render(){
  var lv=livres(),h='<div class="it"><b>Poker · mesa do Aurum</b><span>'+(lv.length?'"Texas Hold\'em, senhor. Fichas na mesa, silêncio no salão."':'Os clientes estão sem dinheiro por hoje. Voltam amanhã.')+'</span></div>';
  h+='<div class="it"><span>Na mesa: '+NPCN()+'</span></div><div class="it"><span>Buy-in (blinds = 1/50 do buy-in)</span></div><div class="it">';
  BUYS.forEach(function(b){h+='<button class="b" data-j="pkr_b_'+b+'"'+(buy===b?' style="outline:2px solid #e8c14a"':'')+(money<b?' disabled':'')+'>'+fmc(b)+'</button>'});
  h+='</div><div class="it"><span>Blinds '+fmc(Math.round(buy/BLIND_DIV/2))+' / '+fmc(Math.round(buy/BLIND_DIV))+'. Você pode sair quando quiser e leva as fichas que tiver.</span></div>';
  h+='<div class="it"><button class="b" data-j="pkr_go"'+(money<buy||!lv.length?' disabled':'')+'>Sentar</button><button class="b" data-j="pkr_fala">Só conversar</button><button class="b" data-x="1">Sair</button></div>';
  $('bag').innerHTML=h}
function fecha(){bagOpen=false;$('bag').hidden=true;$('mm').hidden=true;ui=false}
function abre(){
  if(dlg||P.dead||mg.on)return;
  if(!aberto())return say('O Aurum está fechado.',3);
  if(!temTerno()){
    var parc=!!(window.aurParcial&&window.aurParcial());
    return talk(parc?[['Dr. Álvaro','Quase, meu caro. Mas só se senta a esta mesa de terno completo: paletó e calça.'],['Madame Lúcia','O conjunto, querido, o conjunto.']]
      :[['Dr. Álvaro','Esta mesa é reservada, rapaz. Aqui só se joga de terno.'],['Madame Lúcia','Volte quando estiver vestido para a ocasião.']])}
  if(buy>money)buy=BUYS.filter(function(b){return b<=money}).pop()||BUYS[0];
  bagMode='pkr';bagOpen=true;$('bag').hidden=false;$('mm').hidden=true;ui=true;render()}
EXTR.pkr=render;
EXTH.pkr=function(j){
  var a=j.split('_'),op=a[1];
  if(op==='b'){var v=+a[2];if(BUYS.indexOf(v)>=0&&money>=v)buy=v;return render()}
  if(op==='go'){if(money<buy||!temTerno())return;fecha();window.pokerIniciar(buy);return}
  if(op==='fala'){fecha();var L=[['Dr. Álvaro','Poker é paciência. O resto é cara de pau.'],['Madame Lúcia','Nunca aposte o que não pode perder. Aposte o que o outro não aguenta perder.'],['Coronel Vasco','Já ganhei uma fazenda numa mão. Perdi duas na seguinte.']];talk([L[Math.floor(Math.random()*L.length)]])}};
window.pokerAbrir=abre;

// ---------- mesa de poker no Bar Aurum ----------
var TX=18,TY=91,SEAT=[{x:26,y:88},{x:46,y:88},{x:63,y:102}]; // no lugar da mesa de cima da esquerda: lugares dos clientes (cima-esquerda, cima-direita, lado direito)
var desenhaAntes=window.drawAurumInt;
window.drawAurumInt=function(){
  desenhaAntes();
  var b=bancaDia();
  // cadeiras e clientes (os que estão sem dinheiro somem da mesa)
  var vistos=CL.map(function(x,i){return b[x.n]>=minBuy()});
  [0,1,2].forEach(function(i){var s=SEAT[i];
    R('#00000040',s.x-5,s.y-1,10,2);R('#4a1824',s.x-4,s.y-9,8,4);
    if(vistos[i]){var T=typeof t==='number'?t:0;person(s.x,s.y,Object.assign({k:'pk'+i},CL[i].pal),Math.floor(T*.7+i*3)%9===0?1:0,false)}});
  // mesa: tampo de madeira, feltro verde, cartas, fichas e uma taça
  R('#00000040',TX+1,TY+19,38,3);R('#3b2a1c',TX+3,TY+15,3,6);R('#3b2a1c',TX+32,TY+15,3,6);
  R('#14110e',TX-1,TY-1,40,20);R('#5a3a24',TX,TY,38,18);R('#7a5a3a',TX,TY,38,1);R('#14301f',TX+2,TY+2,34,14);R('#256a44',TX+3,TY+3,32,12);R('#2e7c52',TX+8,TY+5,22,8);
  R('#f4ecd8',TX+10,TY+6,4,5);R('#c0302a',TX+11,TY+7,2,2);R('#f4ecd8',TX+16,TY+6,4,5);R('#1a1a22',TX+17,TY+7,2,2);R('#f4ecd8',TX+22,TY+6,4,5);R('#c0302a',TX+23,TY+7,2,2);
  R('#c8424e',TX+5,TY+11,3,2);R('#e8e0d0',TX+5,TY+9,3,2);R('#1c2c6a',TX+30,TY+11,3,2);R('#c8424e',TX+30,TY+9,3,2);
  R('#c8d8e0',TX+29,TY+4,2,1);R('#c8d8e0',TX+30,TY+5,1,2);
  if(typeof luzS==='function'&&typeof daylight==='function'&&daylight()<.8){g.globalAlpha=.08;R('#ffd890',TX-6,TY-10,50,34);g.globalAlpha=1}
};
// a mesa e o cliente da antiga mesa de cima da esquerda saem (colisão e conversa); entram a mesa de poker e as cadeiras
SC.aurum.sol=SC.aurum.sol.filter(function(r){return !(r[0]===14&&r[1]===100&&r[2]===48)});
for(var oi=OBS.aurum.length-1;oi>=0;oi--)if(OBS.aurum[oi].x===26&&OBS.aurum[oi].y===102)OBS.aurum.splice(oi,1);
SC.aurum.sol.push([TX,TY,38,18],[SEAT[0].x-5,SEAT[0].y-9,10,11],[SEAT[1].x-5,SEAT[1].y-9,10,11],[SEAT[2].x-5,SEAT[2].y-9,10,11]);
OBS.aurum.push({x:44,y:122,my:-24,r:26,f:function(){if(dlg||P.dead||bagOpen)return;abre()}});
})();
