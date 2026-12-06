// ================= TRUCO PAULISTA (Bar dos Amigos): 1 contra 1 ou em dupla (você + Tião contra Baiano + Dona Cida) =================
// Baralho de 40 cartas (sem 8, 9 e 10). Valem: 4<5<6<7<Q<J<K<A<2<3; a manilha é a carta seguinte à vira e vence todas
// (paus > copas > espadas > ouros). Melhor de 3 vazas. Truco vale 3, depois seis, nove e doze. Jogo vai a 12 pontos.
// Mão de onze (quem tem 11 vê as cartas, joga valendo 3 ou corre dando 1 ponto; ninguém trucada) e mão de ferro (11 x 11: cartas às cegas, vale o jogo).
(function(){
if(typeof MINI==='undefined'||typeof EXTH==='undefined'||typeof EXTR==='undefined'||typeof OBS==='undefined'||typeof setupBar!=='function'||typeof drawBar!=='function')return;
var APOSTAS=[1000,2000,3000,5000],aposta=1000,modo=2;
var ORD=['4','5','6','7','Q','J','K','A','2','3'],RK=['A','2','3','4','5','6','7','Q','J','K'],NA=['P','C','E','O'],SUITR={P:4,C:3,E:2,O:1};
var NEXT={1:3,3:6,6:9,9:12},GRITO={3:'TRUCO!',6:'SEIS!',9:'NOVE!',12:'DOZE!'};
var CW=22,CH=30;
function rnd(a,b){return a+Math.random()*(b-a)}
function nomes(c){return c.np===2?['Você',c.opp||'Baiano']:['Você','Baiano','Tião','Dona Cida']}
// banca dos NPCs: cada um perde no máximo 2 jogos por dia; depois disso não senta mais até o dia seguinte
var LIM=2,ADV=['Baiano','Dona Cida'];
function perdas(){if(!NT.trcPerd||NT.trcDiaT!==day()){NT.trcPerd={};NT.trcDiaT=day()}return NT.trcPerd}
function quebrado(n){return (perdas()[n]||0)>=LIM}
function livres(){return ADV.filter(function(n){return !quebrado(n)})}
function modoLivre(m){return m===1?livres().length>0:livres().length===2}
// ---------- regras ----------
function baralho(){var d=[];for(var i=0;i<RK.length;i++)for(var j=0;j<4;j++)d.push({r:RK[i],s:NA[j]});
  for(var k=d.length-1;k>0;k--){var q=Math.floor(Math.random()*(k+1)),t=d[k];d[k]=d[q];d[q]=t}return d}
function forca(card,man){return card.r===man?100+SUITR[card.s]:ORD.indexOf(card.r)}
function manilhaDe(vira){return ORD[(ORD.indexOf(vira.r)+1)%10]}
function peso(card,man){var f=forca(card,man);if(f>=100)return [0,.85,.9,.95,1][f-100];return [.05,.05,.05,.1,.12,.2,.25,.4,.55,.7][f]}
function hs(cards,man){ // força da mão: média das duas melhores
  var p=cards.map(function(x){return peso(x,man)}).sort(function(a,b){return b-a});
  if(!p.length)return 0;if(p.length===1)return p[0];return (p[0]*1.2+p[1])/2.2}
function time(p){return p%2}
function novaMao(c){
  var d=baralho();c.hands=[];for(var p=0;p<c.np;p++)c.hands.push(d.splice(0,3));
  c.vira=d.pop();c.man=manilhaDe(c.vira);c.rounds=[];c.mesa=[];c.jog=[];c.stake=1;c.ult=null;c.pedido=null;c.ferro=false;c.onze=null;c.noTruco=false;c.sel=1;c.opcao=0;
  c.mao++;c.lead=Math.floor(Math.random()*c.np);c.turn=c.lead;c.grito=null;c.ultVaza=null;
  var a=c.pts[0],b=c.pts[1];
  if(a===11&&b===11){c.ferro=true;c.noTruco=true;c.fase='ini';c.d=1.6;c.msg='Mão de ferro! Onze a onze: cartas às cegas, vale o jogo.';return}
  if(a===11||b===11){c.onze=a===11?0:1;c.noTruco=true;c.fase='ini';c.d=1.6;c.msg=(a===11?'Você está':'Eles estão')+' com 11 pontos: mão de onze.';return}
  c.fase='ini';c.d=1.6;c.msg='Embaralhando e dando as cartas...'}
function maoStatus(c){
  var r=c.rounds,w0=0,w1=0;for(var i=0;i<r.length;i++){if(r[i]===0)w0++;else if(r[i]===1)w1++}
  if(w0>=2)return 0;if(w1>=2)return 1;
  if(r.length>=2){
    if(r[0]==='T'&&r[1]!=='T')return r[1];
    if(r[0]!=='T'&&r[1]==='T')return r[0];
    if(r.length===3){if(r[2]!=='T')return r[2];if(r[0]!=='T')return r[0];return 'N'}}
  return null}
function podeTruco(c,t){return !c.noTruco&&!c.ferro&&c.stake<12&&c.ult!==t&&!c.pedido&&c.fase==='jogo'}
function gritar(c,p,txt){c.grito={p:p,txt:txt,t:0}}
function pedirTruco(c,p){
  var t=time(p),v=NEXT[c.stake];c.pedido={de:t,valor:v,por:p};gritar(c,p,GRITO[v]);
  c.fase='resp';c.opcao=0;
  var resp=1-t;c.msg=(p===0?'Você pediu ':nomes(c)[p]+' pediu ')+GRITO[v].replace('!','')+'!';
  if(resp===0)c.d=0;else c.d=rnd(1.8,3.2)}
// ---------- IA: simula o resto da mão (Monte Carlo) com as cartas que ela não viu sorteadas ----------
function fechaVaza(mesa,man){
  var mx=-1;for(var i=0;i<mesa.length;i++)mx=Math.max(mx,forca(mesa[i].card,man));
  var topo=mesa.filter(function(m){return forca(m.card,man)===mx}),ts={};topo.forEach(function(m){ts[time(m.p)]=1});
  if(Object.keys(ts).length>1)return {r:'T',lead:null};
  return {r:time(topo[0].p),lead:topo[0].p}}
function sorteia(c,p){ // mãos possíveis dos outros jogadores, dado o que o jogador p já viu
  var vistas={};function k(x){return x.r+x.s}
  vistas[k(c.vira)]=1;(c.jog||[]).forEach(function(x){vistas[k(x)]=1});c.hands[p].forEach(function(x){vistas[k(x)]=1});
  var pool=baralho().filter(function(x){return !vistas[k(x)]}),hs2=[];
  for(var q=0;q<c.np;q++){if(q===p){hs2.push(c.hands[p].slice());continue}var n=c.hands[q].length;hs2.push(pool.splice(0,n))}
  return hs2}
function simula(c,hands,primeira){ // joga o resto da mão com a heurística; devolve 0, 1 ou 'N' (time vencedor)
  var s={np:c.np,man:c.man,ferro:false,hands:hands.map(function(h){return h.slice()}),mesa:c.mesa.map(function(m){return {p:m.p,card:m.card}}),rounds:c.rounds.slice(),lead:c.lead,turn:c.turn};
  var guard=0;
  while(guard++<30){
    var st=maoStatus(s);if(st!==null)return st;
    if(s.mesa.length===s.np){var v=fechaVaza(s.mesa,s.man);s.rounds.push(v.r);if(v.lead!==null)s.lead=v.lead;s.mesa=[];s.turn=s.lead;continue}
    var p=s.turn,idx=(primeira&&primeira.p===p&&!primeira.feito)?primeira.i:escolheCarta(s,p);if(primeira&&primeira.p===p)primeira.feito=true;
    s.mesa.push({p:p,card:s.hands[p].splice(idx,1)[0]});if(s.mesa.length<s.np)s.turn=(s.turn+1)%s.np}
  return 'N'}
function chance(c,p,N,cartaIdx){ // chance do time de p vencer a mão (N sorteios); cartaIdx: força a primeira jogada de p
  var t=time(p),w=0;
  for(var i=0;i<N;i++){var hs2=sorteia(c,p),r=simula(c,hs2,cartaIdx===undefined?null:{p:p,i:cartaIdx,feito:false});w+=(r===t)?1:(r==='N'?.5:0)}
  return w/N}
function analisa(c,p){ // melhor carta e chance de vitória
  var h=c.hands[p],best=-1,bi=0,res=[];
  for(var i=0;i<h.length;i++){var ch=chance(c,p,50,i)+Math.random()*.02;res.push(ch);if(ch>best){best=ch;bi=i}}
  return {i:bi,pw:best}}
function melhorNPC(c,t){ // qual NPC do time decide: o de mão mais forte
  var b=-1,bp=t===0?0:1;for(var p=t;p<c.np;p+=2){var v=hs(c.hands[p],c.man);if(v>b){b=v;bp=p}}return bp}
function respostaNPC(c){
  var t=1-c.pedido.de,vez=c.mesa!==undefined&&time(c.turn)===t&&c.hands[c.turn].length,q=vez?c.turn:melhorNPC(c,t),pw=vez?analisa(c,q).pw:chance(c,q,90),v=c.pedido.valor,s=c.stake;
  var lim=(v-s)/(2*v)+.07+Math.random()*.08-.04; // limite de equilíbrio: aceitar só se compensa o risco
  if(c.pts[1-t]+s>=12)lim=.08; // correr já daria o jogo ao adversário
  if(c.pts[t]+v>=12&&pw>.4)lim=Math.min(lim,.3);
  if(pw>=.8&&v<12&&Math.random()<.55)return 'aumenta';
  if(v<12&&pw>.45&&pw<.6&&Math.random()<.04)return 'aumenta'; // blefe
  return pw>=lim?'aceita':'corre'}
function responder(c,acao){
  var ped=c.pedido,asker=ped.de,resp=1-asker;
  if(acao==='aceita'){c.stake=ped.valor;c.ult=asker;c.pedido=null;c.fase='jogo';c.msg=(resp===0?'Você aceitou.':'Eles aceitaram.')+' Agora vale '+c.stake+'.';c.d=rnd(1.4,2.6);return}
  if(acao==='corre'){c.msg=(resp===0?'Você correu.':'Eles correram.');c.pedido=null;fimMao(c,asker,c.stake);return}
  if(acao==='aumenta'){c.stake=ped.valor;c.ult=resp;var nv=NEXT[c.stake],por=resp===0?0:(function(){for(var p=1;p<c.np;p+=2)return p})();
    c.pedido={de:resp,valor:nv,por:por};gritar(c,por,GRITO[nv]);c.fase='resp';c.opcao=0;c.msg=(resp===0?'Você aumentou: ':'Eles aumentaram: ')+GRITO[nv].replace('!','')+'!';
    if(1-resp===0)c.d=0;else c.d=rnd(1.8,3.2)}}
function fimMao(c,t,v){
  c.pts[t]+=v;c.fase='mao';c.d=2.4;c.grito=null;
  c.msg=(t===0?'Nós ganhamos a mão! ':'Eles ganharam a mão. ')+'+'+v+(v>1?' pontos':' ponto');
  c.placar={t:t,v:v}}
function acabaJogo(c,t){c.fase='fim';c.t=0;c.venc=t;c.ganhou=t===0;c.premio=c.ganhou?c.ap*2:0;
  c.msg=c.ganhou?'Ganhamos o jogo! Você leva '+fm(c.ap*2)+'.':'Eles ganharam o jogo. Você perdeu '+fm(c.ap)+'.'}
function jogarCarta(c,p,idx){
  var card=c.hands[p].splice(idx,1)[0];c.mesa.push({p:p,card:card,t0:mg.t,i:idx});c.jog.push(card);
  if(c.mesa.length<c.np){c.turn=(c.turn+1)%c.np;c.d=rnd(1.8,3.8);c.fase='jogo';return}
  // fecha a vaza
  var v=fechaVaza(c.mesa,c.man);
  if(v.r==='T'){c.rounds.push('T');c.ultVaza='empate';c.msg='Empatou (embuchou).'}
  else{c.rounds.push(v.r);c.lead=v.lead;c.ultVaza=v.r;c.msg=v.r===0?'Nossa vaza.':'Vaza deles.'}
  c.fase='vaza';c.d=1.8}
function depoisVaza(c){
  var st=maoStatus(c);c.mesa=[];c.turn=c.lead;
  if(st==null){c.fase='jogo';c.d=rnd(1.8,3.8);return}
  if(st==='N'){c.msg='Mão empatada: ninguém pontua.';c.fase='mao';c.d=2.2;c.grito=null;c.placar=null;return}
  fimMao(c,st,c.stake)}
// ---------- IA dos NPCs ----------
function escolheCarta(c,p){
  var h=c.hands[p],man=c.man,idx=h.map(function(x,i){return i}).sort(function(a,b){return forca(h[a],man)-forca(h[b],man)});
  if(c.ferro)return idx[Math.floor(Math.random()*idx.length)];
  var r=c.rounds.length;
  if(!c.mesa.length){ // abre a vaza
    if(r===0)return idx.length===3?(Math.random()<.35?idx[2]:idx[1]):idx[idx.length-1];
    return idx[idx.length-1]}
  var best=-1,bt=null;c.mesa.forEach(function(m){var f=forca(m.card,man);if(f>best){best=f;bt=time(m.p)}});
  var meu=time(p);
  if(bt===meu&&c.mesa.length>=1){return idx[0]} // parceiro ganhando: joga a menor
  for(var k=0;k<idx.length;k++)if(forca(h[idx[k]],man)>best)return idx[k]; // menor que vence
  return idx[0]}
function npcAgir(c){
  var p=c.turn,tm=time(p),an=c.ferro?{i:Math.floor(Math.random()*c.hands[p].length),pw:.5}:analisa(c,p);
  if(podeTruco(c,tm)){
    var pw=an.pw,pr=pw>=.8?.6:pw>=.66?.3:pw>=.55?.1:pw<.28?.03:.01;
    if(c.np===4&&tm===0)pr*=.5; // parceiro pede menos
    if(c.pts[1-tm]>=11)pr=0;
    if(Math.random()<pr){pedirTruco(c,p);return}}
  jogarCarta(c,p,an.i)}
function onzeNPC(c){ // time NPC com 11 decide jogar ou correr
  var q=melhorNPC(c,1);return chance(c,q,100)+Math.random()*.08-.04>=.42}
// ---------- início ----------
window.trucoIniciar=function(ap,md){
  if(P.dead||mg.on)return;
  if(money<ap)return say('Não tenho dinheiro para essa aposta.',3);
  var lv=livres();if(md===1?!lv.length:lv.length<2)return say('O pessoal da mesa está sem dinheiro por hoje. Volte amanhã.',4);
  money-=ap;mt=0;$('msg').textContent='';keys.ArrowLeft=keys.ArrowRight=keys.ArrowUp=keys.ArrowDown=false;
  mg={on:true,ext:true,tipo:'truco',st:'task',t:0,pv:{}};
  var np=md===1?2:4,c={opp:md===1?lv[Math.floor(Math.random()*lv.length)]:null,ap:ap,np:np,pts:[0,0],mao:0,inicio:Math.floor(Math.random()*np),hands:[],mesa:[],rounds:[],stake:1,fase:'ini',d:1.2,msg:'',sel:1,opcao:0,k:{l:0,r:0,u:0,d:0},des:0,t:0,grito:null,ganhou:false,fimm:null};
  mg.c=c;novaMao(c)};
// ---------- entrada ----------
function opcoesResp(c){var o=['Aceitar','Correr'];if(c.pedido&&c.pedido.valor<12&&!c.noTruco)o.splice(1,0,'Aumentar ('+GRITO[NEXT[c.pedido.valor]].replace('!','')+')');return o}
function tAct(){
  var c=mg.c;if(!c)return;
  if(c.fase==='fim'){if(c.t>.6)tSai();return}
  if(c.fase==='jogo'&&c.turn===0&&c.hands[0].length){jogarCarta(c,0,Math.min(c.sel,c.hands[0].length-1));return}
  if(c.fase==='resp'&&1-c.pedido.de===0){var o=opcoesResp(c)[c.opcao];responder(c,o==='Aceitar'?'aceita':o==='Correr'?'corre':'aumenta');return}
  if(c.fase==='onze'&&c.onze===0){if(c.opcao===0){c.stake=3;c.fase='jogo';c.turn=c.lead;c.msg='Valendo 3. Sem truco nessa mão.';c.d=rnd(1.4,2.2)}else{c.msg='Você correu da mão de onze.';fimMao(c,1,1)}return}
}
function tSai(){
  var c=mg.c;
  var quebrou=[];
  if(c.ganhou){money+=c.premio;NT.trcV=(NT.trcV||0)+1;(c.np===2?[c.opp]:ADV).forEach(function(n){var pf=perdas();pf[n]=(pf[n]||0)+1;if(pf[n]>=LIM)quebrou.push(n)});lembrar('truco1','Bar dos Amigos','Joguei truco valendo dinheiro no Bar dos Amigos. Ganhamos. Truco é jogo de blefe, e eu sou péssimo em perder.')}
  else{NT.trcD=(NT.trcD||0)+1;lembrar('truco1','Bar dos Amigos','Joguei truco valendo dinheiro no Bar dos Amigos. Perdi a aposta. Truco é jogo de blefe, e eu sou péssimo em perder.')}
  mg={on:false};mgLimpa();
  var hs=c.np===4?1.5:1;clock+=hs*PERIOD/12; // a partida leva tempo: 1 h (1x1) ou 1 h 30 (em dupla)
  say((c.ganhou?'Ganhei '+fm(c.premio)+' no truco (apostei '+fm(c.ap)+').':'Perdi '+fm(c.ap)+' no truco.')+' Passou '+(hs===1?'1 hora':'1 hora e meia')+'. Agora: '+clockText()+'.'+(quebrou.length?' '+quebrou.join(' e ')+(quebrou.length>1?' ficaram':' ficou')+' sem dinheiro: não '+(quebrou.length>1?'jogam':'joga')+' mais hoje.':''),quebrou.length?8:6)}
function tStep(dt){
  var c=mg.c;if(!c)return;mg.t+=dt;c.t+=dt;if(c.grito){c.grito.t+=dt;if(c.grito.t>1.6&&c.fase!=='resp')c.grito=null}
  var K=keys,l=!!(K.ArrowLeft||K.a),r=!!(K.ArrowRight||K.d),u=!!(K.ArrowUp||K.w),dn=!!(K.ArrowDown||K.s);
  var el=l&&!c.k.l,er=r&&!c.k.r,eu=u&&!c.k.u;c.k.l=l;c.k.r=r;c.k.u=u;c.k.d=dn;
  var f=c.fase;
  if(f==='ini'){c.d-=dt;if(c.d<=0){
    if(c.onze!=null){c.fase='onze';c.opcao=0;c.d=rnd(2,3.2);c.msg=c.onze===0?'Mão de onze: você vê as cartas. Jogar valendo 3 ou correr?':'Eles estão decidindo a mão de onze...'}
    else{c.fase='jogo';c.d=rnd(1.6,3);c.msg=c.turn===0?'Sua vez.':''}}}
  else if(f==='onze'){
    if(c.onze===0){if(el||er)c.opcao=1-c.opcao}
    else{c.d-=dt;if(c.d<=0){if(onzeNPC(c)){c.stake=3;c.fase='jogo';c.turn=c.lead;c.msg='Eles jogam a mão de onze valendo 3.';c.d=rnd(1.8,3)}else{c.msg='Eles correram da mão de onze: +1 ponto para nós.';fimMao(c,0,1)}}}}
  else if(f==='jogo'){
    if(c.turn===0){
      var n=c.hands[0].length;if(c.sel>=n)c.sel=n-1;if(c.sel<0)c.sel=0;
      if(el)c.sel=(c.sel-1+n)%n;if(er)c.sel=(c.sel+1)%n;
      if(eu&&podeTruco(c,0)&&!c.ferro){pedirTruco(c,0)}
      if(dn&&!l&&!r){c.des+=dt;if(c.des>=2){c.fase='fim';c.t=0;c.venc=1;c.ganhou=false;c.msg='Você desistiu e perdeu a aposta.';c.des=0}}else c.des=0}
    else{c.d-=dt;if(c.d<=0)npcAgir(c)}}
  else if(f==='resp'){
    var resp=1-c.pedido.de;
    if(resp===0){var no=opcoesResp(c).length;if(el)c.opcao=(c.opcao-1+no)%no;if(er)c.opcao=(c.opcao+1)%no}
    else{c.d-=dt;if(c.d<=0){var a=respostaNPC(c);if(a==='aumenta'&&(c.pedido.valor>=12||c.noTruco))a='aceita';responder(c,a)}}}
  else if(f==='vaza'){c.d-=dt;if(c.d<=0)depoisVaza(c)}
  else if(f==='mao'){c.d-=dt;if(c.d<=0){
    if(c.pts[0]>=12)acabaJogo(c,0);else if(c.pts[1]>=12)acabaJogo(c,1);else novaMao(c)}}
}
// ---------- desenho ----------
var GL={A:['010','101','111','101','101'],'2':['110','001','010','100','111'],'3':['110','001','110','001','110'],'4':['101','101','111','001','001'],'5':['111','100','110','001','110'],'6':['011','100','111','101','111'],'7':['111','001','010','010','010'],Q:['010','101','101','111','011'],J:['001','001','001','101','010'],K:['101','101','110','101','101']};
var NP={P:['..###..','..###..','##.#.##','#######','##.#.##','...#...','..###..'],
  C:['.##.##.','#######','#######','.#####.','..###..','...#...'],
  E:['...#...','..###..','.#####.','#######','#######','...#...','..###..'],
  O:['...#...','..###..','.#####.','#######','.#####.','..###..','...#...']};
function glifo(x,y,ch,col){var m=GL[ch];for(var r=0;r<5;r++)for(var c2=0;c2<3;c2++)if(m[r].charAt(c2)==='#'||m[r].charAt(c2)==='1')R(col,x+c2,y+r,1,1)}
function naipe(x,y,s,col){var m=NP[s];for(var r=0;r<m.length;r++)for(var c2=0;c2<7;c2++)if(m[r].charAt(c2)==='#')R(col,x+c2,y+r,1,1)}
function carta(x,y,card,man,est,alfa){
  x=Math.round(x);y=Math.round(y);if(alfa!==undefined)g.globalAlpha=alfa;
  var vm=card.r===man,cor=(card.s==='C'||card.s==='O')?'#c0302a':'#1a1a22';
  R('#00000055',x+2,y+2,CW,CH);
  if(est==='sel')R('#ffe080',x-2,y-2,CW+4,CH+4);else if(est==='ok')R('#c8a030',x-1,y-1,CW+2,CH+2);
  R(vm?'#e8c14a':'#2a2218',x-1,y-1,CW+2,CH+2);R('#f4ecd8',x,y,CW,CH);R('#fffdf2',x,y,CW,1);R('#fffdf2',x,y,1,CH);R('#cfc4a8',x,y+CH-1,CW,1);R('#cfc4a8',x+CW-1,y,1,CH);
  glifo(x+2,y+2,card.r,cor);glifo(x+CW-5,y+CH-7,card.r,cor);
  naipe(x+7,y+(card.s==='C'?11:10),card.s,cor);
  if(vm){R('#e8c14a',x+9,y+CH-5,4,2)}
  if(est==='dim'){g.globalAlpha=.35;R('#3a3226',x,y,CW,CH)}
  g.globalAlpha=1}
function verso(x,y,w,h){x=Math.round(x);y=Math.round(y);R('#00000050',x+1,y+1,w,h);R('#14100c',x-1,y-1,w+2,h+2);R('#9a2a34',x,y,w,h);R('#c8424e',x,y,w,1);
  if(w>=12){for(var i=2;i<w-2;i+=4)for(var j=2;j<h-2;j+=4)R('#e8d8c0',x+i,y+j,1,1);R('#f4ecd8',x+2,y+2,w-4,1);R('#f4ecd8',x+2,y+h-3,w-4,1)}else{R('#f4ecd8',x+2,y+2,w-4,h-4);R('#9a2a34',x+3,y+3,w-6,h-6)}}
function fundoMesa(){
  R('#140c08',-4,-4,248,184);for(var i=0;i<24;i++)R(i%2?'#1c120c':'#180f0a',-4+i*11,-4,6,184);
  if(typeof luzS==='function')luzS(120,86,170,90,'#ffd890',.16);
  R('#1e0e06',2,10,236,154);R('#5a3218',4,12,232,150);R('#7a4a26',4,12,232,2);R('#3a1e0e',4,160,232,2);R('#6a3e1e',4,12,2,150);R('#2a1608',234,12,2,150);
  for(var i2=0;i2<16;i2++)R(i2%2?'#4a2a14':'#6a3e1e',8+((i2*61)%216),13+(i2%2)*145,14,1);
  R('#2a1608',8,16,224,142);R('#1f5a38',10,18,220,138);R('#2a6e46',14,22,212,130);R('#32805a',44,34,152,98);
  for(var i3=0;i3<60;i3++)R(i3%3?'#2a6e46':'#245e3c',12+((i3*37)%214),20+((i3*23)%132),3,1);
  g.globalAlpha=.22;R('#000',10,18,220,3);R('#000',10,153,220,3);R('#000',10,18,3,138);R('#000',227,18,3,138);g.globalAlpha=1;
  R('#2a6a42',150,60,5,1);g.globalAlpha=.35;R('#0a2a18',88,128,10,1);g.globalAlpha=1}
function copo(x,y){R('#00000050',x-1,y+11,9,2);R('#c8e0e8',x,y,7,12);R('#e8a830',x+1,y+3,5,8);R('#f8e8a0',x+1,y+1,5,2);R('#ffffff',x+1,y+2,1,6);R('#a8c0c8',x+6,y+1,1,10)}
var POS={0:[109,78],1:[76,54],2:[109,30],3:[142,54]};
function posFinal(c,p){if(c.np===2)return p===0?POS[0]:POS[2];return POS[p]}
function origem(c,p,i){if(p===0)return [handX(c,i),116];if(c.np===2||p===2)return [109,14];return p===1?[14,54]:[206,54]}
function handX(c,i){var n=3,sp=30;return Math.round(120-(n*sp)/2+4)+i*sp}
function tDraw(){
  var c=mg.c;g.setTransform(1,0,0,1,0,0);VX0=-4;VX1=246;VY0=-4;VY1=180;
  fundoMesa();
  var N=nomes(c),tt=mg.t,pens=(c.fase==='jogo'&&c.turn!==0)||(c.fase==='resp'&&1-c.pedido.de!==0)||(c.fase==='onze'&&c.onze===1)||(c.fase==='ini'&&false);
  // placar, vazas e valor da mão
  mgTx('NÓS '+c.pts[0]+'  x  '+c.pts[1]+' ELES',14,13,'#ffe9b0','left',8);
  for(var i=0;i<3;i++){var rr=c.rounds[i],col=rr===undefined?'#1a3a28':rr==='T'?'#e8c14a':rr===0?'#4a90e8':'#e8503a';R('#0a1a10',14+i*8-1,19,7,7);R(col,14+i*8,20,5,5)}
  mgTx('Vale '+c.stake+(c.ferro?' · mão de ferro':c.onze!=null?' · mão de onze':''),226,13,'#ffd890','right',7);
  // vira e manilha
  carta(40,84,c.vira,null,'n');mgTx('VIRA · manilha '+c.man,51,124,'#e8e0c0','center',6);
  // adversários (cartas viradas)
  var ordem=c.np===2?[1]:[1,2,3];
  for(var oi=0;oi<ordem.length;oi++){var p=ordem[oi],n=c.hands[p].length,nm=N[p],ativo=(c.fase==='jogo'&&c.turn===p)||(c.fase==='resp'&&c.pedido&&1-c.pedido.de===time(p)&&false),
      pn=pens&&((c.fase==='jogo'&&c.turn===p)||(c.fase==='resp'&&time(p)===1-c.pedido.de&&p===(c.np===2?1:1))||(c.fase==='onze'&&time(p)===1&&p===1));
    var dots=pn?' '+'.'.repeat(1+Math.floor(tt*2)%3):'';
    var mostra=c.fase==='onze'&&c.onze===0&&c.np===4&&p===2; // vê as cartas do parceiro na mão de onze
    if(p===2||c.np===2){mgTx(nm+dots,120,11,ativo||pn?'#ffe080':'#e8e0d0','center',7);
      for(var k=0;k<n;k++){if(mostra)carta(96+k*16,14,c.hands[p][k],c.man,'n');else verso(105+k*8,14,7,10)}}
    else if(p===1){mgTx(nm+dots,14,38,ativo||pn?'#ffe080':'#e8e0d0','left',7);for(var k2=0;k2<n;k2++)verso(14,48+k2*12,10,8)}
    else{mgTx(nm+dots,226,38,ativo||pn?'#ffe080':'#e8e0d0','right',7);for(var k3=0;k3<n;k3++)verso(216,48+k3*12,10,8)}}
  // cartas na mesa
  for(var m=0;m<c.mesa.length;m++){var e=c.mesa[m],pf=posFinal(c,e.p),or=origem(c,e.p,e.i||0),f=Math.min(1,(tt-e.t0)/.35),e2=1-(1-f)*(1-f);
    carta(or[0]+(pf[0]-or[0])*e2,or[1]+(pf[1]-or[1])*e2-Math.sin(f*Math.PI)*6,e.card,c.man,'n')}
  // sua mão
  var h=c.hands[0],meu=c.fase==='jogo'&&c.turn===0,cego=c.ferro;
  for(var q=0;q<h.length;q++){var sel=meu&&q===c.sel,x=handX(c,q),y=sel?111:116;
    if(cego)verso(x,y,CW,CH);else carta(x,y,h[q],c.man,sel?'sel':(meu?'ok':'n'))}
  if(c.fase==='onze'&&c.onze===0&&c.np===4){/*parceiro aparece no topo*/}
  copo(212,124);
  // gritos
  if(c.grito){var gx=120,gy=70;
    R('#00000060',gx-34,gy-9,70,17);R('#f4ecd8',gx-35,gy-10,70,17);R('#e8c14a',gx-35,gy-10,70,2);mgTx(c.grito.txt,gx,gy+3,'#a8323e','center',10)}
  // mensagens e comandos
  var pad=!!(window.padLigado&&padLigado()),bt=pad?'A':'E';
  var cor=c.fase==='fim'?(c.ganhou?'#8aff9a':'#ff8a8a'):'#ffffff';
  if(!(c.fase==='resp'&&1-c.pedido.de===0))mgTx(c.msg||' ',120,154,cor,'center',7);
  if(c.fase==='resp'&&1-c.pedido.de===0){var os=opcoesResp(c),tot=0,xs=[];os.forEach(function(o){tot+=o.length*4+12});var x0=120-tot/2;
    mgTx(N[c.pedido.por]+' pediu '+GRITO[c.pedido.valor].replace('!','')+'! Vale '+c.pedido.valor+'.',120,154,'#ffe080','center',8);
    var xx=x0;os.forEach(function(o,i){var w=o.length*4+10,sl=i===c.opcao;R(sl?'#ffe080':'#00000070',xx-1,160,w+2,11);R(sl?'#5a3a10':'#2a1a0e',xx,161,w,9);mgTx(o,xx+w/2,169,sl?'#ffe080':'#d8d0b8','center',7);xx+=w+6})}
  else if(c.fase==='onze'&&c.onze===0){var os2=['Jogar valendo 3','Correr (+1 para eles)'],xx2=34;
    os2.forEach(function(o,i){var w=o.length*4+10,sl=i===c.opcao;R(sl?'#ffe080':'#00000070',xx2-1,160,w+2,11);R(sl?'#5a3a10':'#2a1a0e',xx2,161,w,9);mgTx(o,xx2+w/2,169,sl?'#ffe080':'#d8d0b8','center',7);xx2+=w+10})}
  else if(c.fase==='jogo'&&c.turn===0){mgTx('◀ ▶ escolhe · '+bt+' joga'+(podeTruco(c,0)?' · ↑ pede '+GRITO[NEXT[c.stake]].replace('!',''):''),120,163,'#d8d0b8','center',7);
    mgTx(c.des>0?'Desistindo... perde a aposta':'Segure ↓ por 2s para desistir',120,171,c.des>0?'#ff8a8a':'#7a7060','center',6)}
  else if(c.fase==='fim')mgTx(bt+' para sair',120,165,'#d8d0b8','center',7);
}
MINI.jogos.truco={act:tAct,step:tStep,draw:tDraw};
window.TRUCO_T={chance:chance,analisa:analisa,respostaNPC:respostaNPC,onzeNPC:onzeNPC,baralho:baralho,forca:forca,manilhaDe:manilhaDe,maoStatus:maoStatus,tStep:tStep,tAct:tAct,hs:hs};
// ---------- painel de aposta ----------
function render(){
  var h='<div class="it"><b>Truco · mesa do bar</b><span>'+(money<1000?'Você precisa de pelo menos R$10,00 para sentar.':'"Truco paulista, rapaz. Baralho de 40, manilha na vira, doze pontos e muita cara de pau."')+'</span></div>';
  h+='<div class="it"><span>Modo de jogo</span></div><div class="it"><button class="b" data-j="trc_m_1"'+(modo===1?' style="outline:2px solid #e8c14a"':'')+(modoLivre(1)?'':' disabled')+'>1 contra 1 ('+(livres().length?livres().join(' ou '):'ninguém')+')</button><button class="b" data-j="trc_m_2"'+(modo===2?' style="outline:2px solid #e8c14a"':'')+(modoLivre(2)?'':' disabled')+'>Em dupla (com Tião)</button></div>';
  h+='<div class="it"><span>Aposta (cada lado põe o mesmo valor)</span></div><div class="it">';
  APOSTAS.forEach(function(a){h+='<button class="b" data-j="trc_a_'+a+'"'+(aposta===a?' style="outline:2px solid #e8c14a"':'')+(money<a?' disabled':'')+'>'+fm(a)+'</button>'});
  h+='</div><div class="it"><span>'+(!modoLivre(1)?'Baiano e Dona Cida estão sem dinheiro: só voltam a jogar amanhã.':modo===1?'Você contra '+livres().join(' ou ')+'.':!modoLivre(2)?'Para jogar em dupla é preciso Baiano e Dona Cida com dinheiro. Hoje só dá 1 contra 1.':'Você e o Tião contra o Baiano e a Dona Cida.')+' Se ganhar, leva '+fm(aposta*2)+'. Se perder, perde '+fm(aposta)+'.</span></div>';
  h+='<div class="it"><button class="b" data-j="trc_go"'+(money<aposta||!modoLivre(modo)?' disabled':'')+'>Jogar</button><button class="b" data-j="trc_fala">Só conversar</button><button class="b" data-x="1">Sair</button></div>';
  $('bag').innerHTML=h}
function abre(){if(!modoLivre(modo)&&modoLivre(1))modo=1;if(APOSTAS.indexOf(aposta)<0||aposta>money)aposta=APOSTAS.filter(function(a){return a<=money}).pop()||APOSTAS[0];bagMode='trc';bagOpen=true;$('bag').hidden=false;$('mm').hidden=true;ui=true;render()}
function fecha(){bagOpen=false;$('bag').hidden=true;$('mm').hidden=true;ui=false}
EXTR.trc=render;
EXTH.trc=function(j){
  var a=j.split('_'),op=a[1];
  if(op==='m'){if(modoLivre(+a[2]))modo=+a[2];return render()}
  if(op==='a'){var v=+a[2];if(APOSTAS.indexOf(v)>=0&&money>=v)aposta=v;return render()}
  if(op==='go'){if(money<aposta||!modoLivre(modo))return;fecha();window.trucoIniciar(aposta,modo);return}
  if(op==='fala'){fecha();var L=[['Baiano','Truco é isso: quem tem medo, corre. Quem não tem, mente.'],['Tião','Zap é zap. Não tem conversa. Paus manda em tudo.'],['Dona Cida','Nunca confie em quem pede seis com a cara de santo.'],['Baiano','Já perdi casa no truco. Mas era casa alugada, então vale.']];talk([L[Math.floor(Math.random()*L.length)]])}};
window.trucoAbrir=abre;
// ---------- mesa de truco no Bar dos Amigos ----------
var TX=184,TY=104,SIT=[{x:176,y:124,c:{h:'#14110e',s:'#8a5a3a',b:'#6a3a2a',l:'#2a2f3a'}},{x:200,y:105,c:{h:'#3a2418',s:'#c9a07a',b:'#3a5a7a',l:'#2a2a32'}},{x:224,y:124,c:{h:'#9a9a9a',s:'#b88a60',b:'#8a2a5a',l:'#3a3a42'}}];
var db=drawBar;
drawBar=function(){db();
  // jogadores sentados e bancos
  for(var i=0;i<SIT.length;i++){var s=SIT[i];R('#14110e',s.x-6,s.y-1,12,5);R('#7a2a2a',s.x-5,s.y,10,3);R('#a04040',s.x-5,s.y,10,1);R('#2a2d33',s.x-1,s.y+3,2,5);R('#2a2d33',s.x-3,s.y+7,6,1);person(s.x,s.y,s.c,0,i===1?false:false)}
  // mesa de truco: tampo de feltro com borda de madeira, cartas, copos e moedas
  R('#00000030',TX+2,TY+21,30,3);R('#3b2a1c',TX+3,TY+16,3,6);R('#3b2a1c',TX+26,TY+16,3,6);
  R('#4a3220',TX,TY+10,32,6);R('#2a1810',TX,TY+15,32,1);
  R('#14110e',TX-1,TY-1,34,12);R('#6b4a2e',TX,TY,32,10);R('#2a6e46',TX+2,TY+2,28,6);R('#32805a',TX+6,TY+3,20,4);R('#8a6240',TX,TY,32,1);
  R('#f4ecd8',TX+8,TY+3,5,4);R('#a8323e',TX+9,TY+4,3,2);R('#f4ecd8',TX+15,TY+4,5,4);R('#1a1a22',TX+16,TY+5,3,2);R('#9a2a34',TX+22,TY+3,5,4);
  R('#c8ccd2',TX+3,TY+2,3,4);R('#e8c14a',TX+3,TY+3,3,2);R('#e8c14a',TX+27,TY+6,2,1);R('#c8ccd2',TX+27,TY+5,2,1);
  g.globalAlpha=.1;R('#ffd890',TX-6,TY-12,44,40);g.globalAlpha=1};
var sb=setupBar;
setupBar=function(){sb();
  SC.bar.sol=SC.bar.sol.concat([[TX,TY,32,16],[SIT[0].x-5,SIT[0].y-8,10,12],[SIT[1].x-5,SIT[1].y-8,10,10],[SIT[2].x-5,SIT[2].y-8,10,12]]);
  OBS.bar.unshift({x:200,y:142,my:-26,r:24,f:function(){if(dlg||P.dead)return;abre()}})};
})();
