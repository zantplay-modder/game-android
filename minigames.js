// MINIGAMES: arquivo único para todos os minigames novos (de qualquer região).
// Os minigames antigos continuam no arquivo principal. Ganchos no principal: MINI.act / MINI.step / MINI.draw (mg.ext).
// Cada minigame novo entra aqui como uma função de início + uma entrada em MINI.jogos.
(function(){
'use strict';
var MINI={jogos:{},
  act:function(){var j=MINI.jogos[mg.tipo];if(j&&j.act)j.act()},
  step:function(dt){var j=MINI.jogos[mg.tipo];if(j&&j.step)j.step(dt)},
  draw:function(){var j=MINI.jogos[mg.tipo];if(j&&j.draw)j.draw()}};
window.MINI=MINI;
function R0(a,b){return a+Math.random()*(b-a)}
function pick(a){return a[Math.floor(Math.random()*a.length)]}
function limpaTeclas(){mt=0;$('msg').textContent='';keys.ArrowLeft=keys.ArrowRight=keys.ArrowUp=keys.ArrowDown=false}
function pic(n,x,y){var ic=ICON[n];if(!ic)return;ic.m.forEach(function(row,j){for(var i=0;i<row.length;i++){var c=row[i];if(c!=='.')R(ic.p[c],x+i,y+j,1,1)}})}

// =====================================================================================
// GARÇOM DO BAR DO ITALIANO (3 minutos; um turno por dia)
// Três momentos: 1) anotar os pedidos no salão  2) montar as bandejas na tela do balcão (o salão congela)
// 3) levar as bandejas às mesas antes que os clientes percam a paciência.
// =====================================================================================
var GA={dur:120,hDur:2,perdMax:4,perdOk:2,servOk:5,base:[4000,4500,5500]}; // 40, depois 45, depois 55 (centavos)
var MESAS=[[36,104],[36,138],[204,104],[204,138]];
var ESTACAO=[206,86];                              // cozinha: aqui abre a tela de montar bandejas
var SLOTX=[72,104,136,168];                        // lugares das bandejas prontas, em cima do balcão
var SOL=[[22,96,28,17],[22,130,28,17],[190,96,28,17],[190,130,28,17]];
var PRAT=['espresso','pao','chope','vinho','lasanha'];
var ITM={espresso:{ic:'itespresso',nome:'Espresso',min:0},pao:{ic:'itpao',nome:'Pão de alho',min:0},chope:{ic:'itchope',nome:'Chope',min:0},vinho:{ic:'itvinho',nome:'Vinho',min:.2},lasanha:{ic:'itlasanha',nome:'Lasanha',min:.3}};
var PAL=[['#1a1410','#c9a07a','#a8323e'],['#4a3220','#d9b08a','#3a5a8a'],['#2a1810','#b8906a','#6a5a7a'],['#8a6a44','#c9a07a','#2f7a4a'],['#d9cfc0','#d9b08a','#8a7a4a'],['#1a1410','#8a5a3a','#c43d3d']];
function seq(){return NT.garcSeq||0}
function nivel(){var q=seq();return q>=6?2:q>=3?1:0}
function pagaAtual(){return GA.base[nivel()]}
window.garcomPaga=pagaAtual;
window.garcomFeitoHoje=function(){return NT.garcDia===day()};
window.garcomIniciar=function(){
  if(P.dead||mg.on)return;
  NT.garcDia=day(); // o turno do dia é gasto assim que começa
  mg={on:true,ext:true,tipo:'garcom',st:'intro',t:0,pv:{}};
  limpaTeclas();
};
function begin(){
  var seats=[],n=0;
  MESAS.forEach(function(m,i){
    var d=i<2?1:-1;
    seats.push({x:m[0]+15*d,y:m[1]+6,ix:m[0]+10*d,iy:m[1]+14,lado:1,mi:i,num:++n});
    seats.push({x:m[0]-15*d,y:m[1]+6,ix:m[0]-16*d,iy:m[1]+14,lado:0,mi:i,num:++n});
  });
  seats.forEach(function(s){s.st='livre';s.pac=0;s.max=30;s.need=[];s.items=[];s.t=0;s.rt=0;s.pal=PAL[0];s.slot=-1});
  mg.st='task';mg.t=0;
  mg.c={t:0,x:128,y:132,vx:0,vy:0,seats:seats,slots:[-1,-1,-1,-1],carry:[],tips:0,srv:0,lost:0,err:0,gol:0,msg:'',mt:0,fx:[],spawn:1.2,gn:{st:'n',t:R0(6,10)},fim:null};
}
function dificuldade(c){return Math.min(1,c.t/GA.dur)}
function ativos(c){return c.seats.filter(function(s){return s.st!=='livre'&&s.st!=='resto'}).length}
function anotados(c){return c.seats.filter(function(s){return s.st==='anotado'})}
function noBalcao(c){return c.slots.filter(function(i){return i>=0}).length}
function sorteiaPedido(f){
  var n=2+(Math.random()<.2+.4*f?1:0),pool=Object.keys(ITM).filter(function(k){return ITM[k].min<=f}),r=[];
  for(var i=0;i<n;i++)r.push(pick(pool));return r;
}
function msg(c,s,t){c.msg=s;c.mt=t||1.2}
function pfx(c,x,y,col,n){for(var i=0;i<n;i++)c.fx.push({x:x,y:y,vx:(Math.random()-.5)*50,vy:-20-Math.random()*30,l:.5,col:col})}
function igual(a,b){return a.length===b.length&&a.slice().sort().join()===b.slice().sort().join()}
function perde(c,s,txt){
  pfx(c,s.x,s.y-14,'#d46a6a',7);c.lost++;
  if(s.slot>=0){c.slots[s.slot]=-1;s.slot=-1}
  c.carry=c.carry.filter(function(q){return q!==s});
  s.st='livre';msg(c,txt+' ('+c.lost+'/'+GA.perdMax+')',1.6);
}
function seatIdx(c,s){return c.seats.indexOf(s)}
// a mesa inteira (com os clientes e as cadeiras) vale como ponto de interação
function naZona(c,s){var m=MESAS[s.mi];return c.x>m[0]-30&&c.x<m[0]+30&&c.y>m[1]-17&&c.y<m[1]+28}
function alvoMesa(c,ok){
  var best=null,bp=9,bd=999;
  c.seats.forEach(function(s){
    if(s.st==='livre'||s.st==='come'||!naZona(c,s))return;
    var p=(s.st==='bandeja'&&c.carry.indexOf(s)>=0)?0:s.st==='espera'?1:s.st==='resto'?2:3;
    if(ok&&!ok(s))return;
    var d=Math.hypot(c.x-s.x,c.y-s.y);
    if(p<bp||(p===bp&&d<bd)){bp=p;bd=d;best=s}
  });
  return best;
}
function act(){
  if(mg.st==='intro'){if(mg.t>.5)begin();return}
  if(mg.st==='monta')return actMonta();
  var c=mg.c;if(!c||mg.st!=='task')return;
  var best=alvoMesa(c);
  if(best){
    var s=best;
    if(s.st==='espera'){
      if(anotados(c).length>=3){msg(c,'Bloco cheio. Leve os pedidos à cozinha.',1.4);return}
      if(anotados(c).length+noBalcao(c)>=4){msg(c,'Balcão cheio. Entregue as bandejas.',1.4);return}
      s.need=sorteiaPedido(dificuldade(c));s.items=[];s.st='anotado';msg(c,'Anotado! Mesa '+s.num+'.',.9);return;
    }
    if(s.st==='bandeja'){
      var k=c.carry.indexOf(s);
      if(k<0){msg(c,c.carry.length?'Essa não é a bandeja desta mesa.':'Pegue a bandeja no balcão.',1.2);return}
      c.carry.splice(k,1);
      if(igual(s.items,s.need)){
        var fr=Math.max(0,1-s.pac/s.max),tip=38+Math.round(112*fr);c.tips+=tip;c.srv++;s.st='come';s.t=R0(4,7);
        c.fx.push({x:s.x,y:0,y0:s.y-30,vx:0,vy:0,l:.9,lm:.9,txt:'+'+fm(tip)});pfx(c,s.x,s.y-18,'#fff6c0',8);msg(c,'Servido!',.8);
      }else{c.err++;perde(c,s,'Pedido errado! O cliente reclamou.')}
      return;
    }
    if(s.st==='resto'){s.st='livre';c.tips+=15;c.fx.push({x:s.x,y:0,y0:s.y-24,vx:0,vy:0,l:.7,lm:.7,txt:'+'+fm(15)});msg(c,'Mesa limpa.',.7);return}
    if(s.st==='anotado'){msg(c,'Pedido anotado. Leve à cozinha.',1.1);return}
  }
  // cozinha: monta as bandejas dos pedidos anotados
  if(Math.hypot(c.x-ESTACAO[0],c.y-ESTACAO[1])<22){
    if(!anotados(c).length){msg(c,'Sem pedidos anotados.',1);return}
    openMonta(c);return;
  }
  // balcão: pega uma bandeja pronta (até 2 de cada vez)
  var sl=-1,sd=99;
  c.slots.forEach(function(si,i){if(si<0)return;var d=Math.hypot(c.x-SLOTX[i],c.y-88);if(d<20&&d<sd){sd=d;sl=i}});
  if(sl>=0){
    if(c.carry.length>=2){msg(c,'Só dá para levar duas bandejas.',1.2);return}
    var st=c.seats[c.slots[sl]];c.slots[sl]=-1;st.slot=-1;c.carry.push(st);msg(c,'Bandeja da mesa '+st.num+'.',.8);return;
  }
  msg(c,'Nada por aqui.',.6);
}
function bl(x,y){
  if(x<14||x>226||y<80||y>152)return true;
  return SOL.some(function(r){return x>r[0]-3&&x<r[0]+r[2]+3&&y>r[1]-2&&y<r[1]+r[3]+3});
}
function teclas(){
  var K=keys,Tc=touch,cur={l:!!(K.ArrowLeft||K.a||Tc.l),r:!!(K.ArrowRight||K.d||Tc.r),u:!!(K.ArrowUp||K.w||Tc.u),d:!!(K.ArrowDown||K.s||Tc.d),f:!!(K.f||K.F)};
  var e={l:cur.l&&!mg.pv.l,r:cur.r&&!mg.pv.r,u:cur.u&&!mg.pv.u,d:cur.d&&!mg.pv.d,f:cur.f&&!mg.pv.f};mg.pv=cur;return{cur:cur,e:e};
}
function step(dt){
  mg.t+=dt;
  var T=teclas(),cur=T.cur,e=T.e;
  if(mg.st==='monta')return stepMonta(dt,e);
  if(mg.st!=='task')return;
  var c=mg.c;if(c.fim)return;
  var f=dificuldade(c),lag=mgTorp(),tr=mgTremor();
  c.t+=dt;c.mt-=dt;
  c.fx.forEach(function(p){p.l-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=120*dt});c.fx=c.fx.filter(function(p){return p.l>0});
  // clientes chegam
  c.spawn-=dt;
  if(c.spawn<=0){
    c.spawn=8.5-4*f+R0(0,2);
    if(ativos(c)<4+Math.round(3*f)){
      var liv=c.seats.filter(function(s){return s.st==='livre'});
      if(liv.length){var s=pick(liv);s.st='espera';s.pac=0;s.max=30-9*f;s.pal=pick(PAL);s.need=[];s.items=[]}
    }
  }
  c.seats.forEach(function(s){
    if(s.st==='espera'){s.pac+=dt;if(s.pac>s.max)perde(c,s,'Um cliente foi embora sem pedir!')}
    else if(s.st==='bandeja'){s.pac+=dt;if(s.pac>s.max)perde(c,s,'A bandeja demorou. O cliente foi embora!')}
    else if(s.st==='come'){s.t-=dt;if(s.t<=0){s.st=Math.random()<.7?'resto':'livre';s.rt=14}}
    else if(s.st==='resto'){s.rt-=dt;if(s.rt<=0)s.st='livre'}
  });
  // movimento
  var ix=(cur.r?1:0)-(cur.l?1:0),iy=(cur.d?1:0)-(cur.u?1:0),n=Math.hypot(ix,iy)||1;ix/=n;iy/=n;
  var sp=66-3*c.carry.length,kk=Math.min(1,dt*(15-10*lag));
  c.vx+=(ix*sp-c.vx)*kk;c.vy+=(iy*sp-c.vy)*kk;
  var dx=(c.vx+Math.sin(c.t*2.7)*tr*5)*dt,dy=(c.vy+Math.cos(c.t*2.1)*tr*5)*dt;
  if(!bl(c.x+dx,c.y))c.x+=dx;else c.vx=0;
  if(!bl(c.x,c.y+dy))c.y+=dy;else c.vy=0;
  // Gennaro vigia o salão
  var g0=c.gn;g0.t-=dt;
  if(g0.st==='n'&&g0.t<=0){g0.st='a';g0.t=.9}
  else if(g0.st==='a'&&g0.t<=0){g0.st='o';g0.t=2.2}
  else if(g0.st==='o'&&g0.t<=0){g0.st='n';g0.t=R0(5,11)-3*f}
  // gole escondido nas sobras
  if(e.f){
    var r=alvoMesa(c,function(s){return s.st==='resto'});
    if(!r)msg(c,'Nada para beber. Ainda bem.',1);
    else if(g0.st==='o'){c.fim='pego';return finaliza()}
    else{r.st='livre';c.gol++;P.L=Math.min(100,P.L+10);P.V-=1;msg(c,'Um gole escondido... a mão já tremeu.',1.6)}
  }
  if(c.lost>=GA.perdMax){c.fim='demora';return finaliza()}
  if(c.t>=GA.dur){c.fim='fim';return finaliza()}
}
// ---------------- tela de montar bandejas ----------------
function openMonta(c){
  var tr=anotados(c).sort(function(a,b){return a.num-b.num}).map(function(s){return {s:s,items:[]}});
  mg.st='monta';
  mg.m={tr:tr,it:0,ti:0,tmax:10+6*tr.length,t:10+6*tr.length,fb:0,done:0};
  mg.pv={};
}
function trayFull(t){return t.items.length>=t.s.need.length}
function actMonta(){
  var m=mg.m;if(!m||m.done>0)return;
  var t=m.tr[m.ti];if(!t||trayFull(t)){m.fb=-.3;return}
  t.items.push(PRAT[m.it]);m.fb=.2;
  if(m.tr.every(trayFull))m.done=.7;
}
function stepMonta(dt,e){
  var m=mg.m,c=mg.c;
  if(m.done>0){m.done-=dt;if(m.done<=0)closeMonta();return}
  m.t-=dt;m.fb+=(m.fb>0?-dt:m.fb<0?dt:0);
  if(e.l)m.it=(m.it+PRAT.length-1)%PRAT.length;
  if(e.r)m.it=(m.it+1)%PRAT.length;
  if(e.u)m.ti=(m.ti+m.tr.length-1)%m.tr.length;
  if(e.d)m.ti=(m.ti+1)%m.tr.length;
  if(e.f){var t=m.tr[m.ti];if(t&&t.items.length)t.items.pop()}
  if(m.t<=0)closeMonta();
}
function closeMonta(){
  var m=mg.m,c=mg.c,f=dificuldade(c);
  m.tr.forEach(function(t){
    var s=t.s,i=c.slots.indexOf(-1);if(i<0)i=0;
    s.items=t.items;s.st='bandeja';s.pac=0;s.max=34-10*f;s.slot=i;c.slots[i]=c.seats.indexOf(s);
  });
  mg.st='task';mg.m=null;mg.pv={};
  msg(c,'Bandejas no balcão. Leve às mesas!',1.6);
}
// ---------------- fim do turno ----------------
function finaliza(){
  var c=mg.c,fim=c.fim,pego=fim==='pego',seqAntes=seq();
  var ok=!pego&&fim!=='demora'&&c.srv>=GA.servOk&&c.lost<=GA.perdOk;
  var base=pagaAtual(),pay=0,bonus=0;
  if(!pego){pay=ok?base:(c.srv>=2?Math.round(base/2):0);pay+=c.tips;if(c.gol===0&&c.srv>=3){bonus=200;pay+=bonus}}
  var seg=Math.round(GA.hDur*PERIOD/12);
  for(var i=0;i<seg;i++){P.L=Math.max(0,P.L-PACE.L*suave());P.F=Math.max(0,P.F-(P.L<=0?PACE.F0:P.L>35?PACE.Fn:PACE.Fh));clock+=1}
  money+=pay;
  if(ok){NT.garcSeq=seqAntes+1;relAdd('gennaro',1);honraAdd(3)}
  else{NT.garcSeq=seqAntes>=6?3:0;if(pego)relAdd('gennaro',-2)}
  var srv=c.srv,lost=c.lost,err=c.err,tips=c.tips;
  mg={on:false};mgLimpa();P.x=128;P.y=120;
  var L=[];
  if(pego)L.push(['Gennaro','Eu vi, amico. Beber do copo dos clientes? Aqui não. Está dispensado por hoje.'],['Gennaro','E a minha confiança em você caiu.']);
  else if(fim==='demora')L.push(['Gennaro','Cinco clientes foram embora sem ser atendidos. Assim não dá, amico.']);
  else if(ok)L.push(['Gennaro','Bom serviço! O salão ficou em ordem.']);
  else L.push(['Gennaro','Foi corrido, e faltou. Dá para melhorar.']);
  if(!pego){
    L.push(['Gennaro','Servidos: '+srv+' · Perdidos: '+lost+(err?' · Pedidos errados: '+err:'')+'.']);
    if(bonus)L.push(['Gennaro','Você não bebeu em serviço. Isso vale uma gorjeta extra de '+fm(bonus)+'.']);
    L.push(['Gennaro',pay>0?'Toma: '+fm(pay)+' ('+fm(tips)+' de gorjetas'+(bonus?' e '+fm(bonus)+' de bônus':'')+').':'Hoje não rende nada.']);
    if(ok&&NT.garcSeq===3)L.push(['Gennaro','Três turnos bons seguidos. Agora pago '+fm(GA.base[1])+' pelo turno.']);
    else if(ok&&NT.garcSeq===6)L.push(['Gennaro','Mais três. Daqui para frente, '+fm(GA.base[2])+' pelo turno.']);
    else if(!ok&&seqAntes>=3)L.push(['Gennaro','Perdeu o embalo. O valor volta para '+fm(pagaAtual())+', mas dá para recuperar.']);
  }
  talk(L);
}
// ---------------- desenho ----------------
function pic(n,x,y,sc){var ic=ICON[n];if(!ic)return;sc=sc||1;ic.m.forEach(function(row,j){for(var i=0;i<row.length;i++){var c=row[i];if(c!=='.')R(ic.p[c],x+i*sc,y+j*sc,sc,sc)}})}
function olhos(c){
  var st=c.gn.st,x=120,y=47;
  if(st==='n'){R('#2a1810',x-8,y+1,5,1);R('#2a1810',x+3,y+1,5,1);return}
  if(st==='a'){R('#f2efe6',x-8,y,5,2);R('#f2efe6',x+3,y,5,2);R('#2a1810',x-6,y,1,2);R('#2a1810',x+5,y,1,2);return}
  var px=Math.max(-1,Math.min(1,(c.x-120)/60));
  R('#d46a6a',x-10,y-6,20,1);R('#f2efe6',x-8,y-3,6,5);R('#f2efe6',x+2,y-3,6,5);R('#2a1810',x-6+Math.round(px),y-1,2,3);R('#2a1810',x+4+Math.round(px),y-1,2,3);
  R('#d46a6a',x-9,y-5,2,1);R('#d46a6a',x+7,y-5,2,1);
}
function drawTrayMini(items,x,y){ // bandeja pronta com itens visíveis
  R('#00000040',x-14,y+2,28,2);R('#6a6e76',x-14,y,28,3);R('#c9c2b0',x-14,y,28,1);
  items.forEach(function(k,j){pic(ITM[k].ic,x-15+j*10,y-10)});
}
function drawMonta(){
  var m=mg.m,c=mg.c;
  g.setTransform(1,0,0,1,0,0);VX0=-4;VX1=246;VY0=-4;VY1=180;
  R('#1a110a',-4,0,248,176);R('#3a2414',0,26,240,150);R('#4a3020',0,26,240,2);
  for(var y=30;y<176;y+=10)R('#00000018',0,y,240,1);
  R('#2f5a44',0,0,240,26);R('#3d7058',0,0,240,1);R('#2a1810',0,25,240,1);
  mgTx('Montar as bandejas',6,12,'#f2efe6','left',8);
  var fr=Math.max(0,m.t/m.tmax),cor=fr>.5?'#e8c14a':fr>.25?'#e8872b':'#d46a6a';
  R('#06050a',5,16,150,8);R('#1b1d26',6,17,148,6);R(cor,7,18,Math.round(146*fr),4);
  mgTx(Math.ceil(Math.max(0,m.t))+'s',234,12,'#e8e0d0','right',8);
  mgTx('O salão está parado',234,22,'#9ac8a0','right',6);
  var n=m.tr.length,cw=76,x0=(240-n*cw)/2;
  m.tr.forEach(function(t,i){
    var X=x0+i*cw,need=t.s.need,sel=i===m.ti;
    // comanda
    R('#2a1810',X+4,32,cw-8,24);R('#f2efe6',X+5,33,cw-10,22);R('#c9c2b0',X+5,54,cw-10,1);
    mgTx('Mesa '+t.s.num,X+cw/2,41,'#3a2a1a','center',6);
    var cnt={};t.items.forEach(function(k){cnt[k]=(cnt[k]||0)+1});
    need.forEach(function(k,j){
      var ox=X+cw/2-need.length*6+j*12+1,ok=cnt[k]>0;if(ok)cnt[k]--;
      pic(ITM[k].ic,ox,43);if(ok){R('#3fbf6a',ox+3,53,4,1)}
    });
    // bandeja
    R(sel?'#e8c14a':'#06050a',X+3,60,cw-6,38);R('#6a6e76',X+4,61,cw-8,36);R('#8a8e96',X+4,61,cw-8,2);R('#4a4e56',X+4,95,cw-8,2);
    var cnt2={};need.forEach(function(k){cnt2[k]=(cnt2[k]||0)+1});
    need.forEach(function(k,j){
      var sx=X+cw/2-need.length*11+j*22+1,it=t.items[j];
      R('#3a3e46',sx,68,20,20);R('#4a4e56',sx+1,69,18,18);
      if(it){
        var good=cnt2[it]>0;if(good)cnt2[it]--;
        R(good?'#2f7a4a':'#a8323e',sx,68,20,1);R(good?'#2f7a4a':'#a8323e',sx,87,20,1);R(good?'#2f7a4a':'#a8323e',sx,68,1,20);R(good?'#2f7a4a':'#a8323e',sx+19,68,1,20);
        pic(ITM[it].ic,sx+5,73);
      }
    });
  });
  // prateleira dos itens prontos
  R('#2a1810',6,108,228,52);R('#5a3a22',7,109,226,50);R('#7a5230',7,109,226,2);R('#00000030',7,157,226,2);
  PRAT.forEach(function(k,i){
    var X=14+i*44,sel=i===m.it;
    R(sel?'#e8c14a':'#2a1810',X-2,112,42,44);R('#3a2414',X-1,113,40,42);
    pic(ITM[k].ic,X+8,118,2);
    mgTx(ITM[k].nome,X+19,148,sel?'#e8c14a':'#c9c2b0','center',6);
  });
  if(m.fb<0)R('#d46a6a',0,26,240,1);
  mgTx('◀ ▶ item · ▲ ▼ bandeja · E põe · F tira',120,172,'#c9c2b0','center',6);
  if(m.done>0)mgTx('Pronto!',120,102,'#3fbf6a','center',10);
}
function draw(){
  var c0=mg.c;
  if(mg.st==='monta')return drawMonta();
  g.setTransform(1,0,0,1,0,0);VX0=-4;VX1=246;VY0=-4;VY1=180;
  if(window.drawBarItalianoInt)window.drawBarItalianoInt(true);else R('#3a2414',-4,0,248,176);
  // estação da cozinha (onde se monta as bandejas)
  R('#3a2414',184,66,44,16);R('#5a3a22',185,67,42,14);R('#c9a06a',185,67,42,1);R('#2a1810',185,80,42,2);
  R('#e8872b',190,64,32,2);var pul=.6+.4*Math.sin(t*5);g.globalAlpha=.25*pul;R('#ffd28a',188,68,36,12);g.globalAlpha=1;
  R('#f2efe6',192,73,8,3);R('#f2efe6',204,73,8,3);R('#f2efe6',216,73,8,3);R('#a8323e',194,72,4,2);R('#e8c14a',206,72,4,2);R('#3a8a4a',218,72,4,2);
  mgTx('Cozinha',206,63,'#e8c14a','center',6);
  if(mg.st==='intro'){
    R('#06050a',18,30,204,116);R('#2f5a44',19,31,202,114);R('#e8d9b8',21,33,198,110);R('#2a1810',22,34,196,108);R('#3a2414',23,35,194,106);R('#2f5a44',22,34,196,14);
    mgTx('Bar do Italiano · um turno de garçom',120,45,'#f2efe6','center',8);
    mgTx('3 minutos no salão',120,62,'#e8d9b8','center',9);
    ['1. E na mesa anota o pedido (até 3 por vez).','2. E na Cozinha: monte as bandejas; o salão para.','3. Pegue as bandejas no balcão e leve às mesas.','F bebe as sobras, mas se o Gennaro vir, é demissão.'].forEach(function(s,i){mgTx(s,120,78+i*10,'#c9c2b0','center',6)});
    mgTx('Pagamento: '+fm(pagaAtual())+' + gorjetas',120,125,'#9ac8a0','center',7);mgTx(GA.perdMax+' clientes perdidos = fim do turno',120,134,'#9ac8a0','center',6);
    if(Math.floor(t*2)%2)mgTx('E para começar',120,142,'#f2efe6','center',7);
    return;
  }
  var c=c0;if(!c)return;
  // bandejas prontas em cima do balcão
  c.slots.forEach(function(si,i){if(si<0)return;var s=c.seats[si];drawTrayMini(s.items,SLOTX[i],66);mgTx(String(s.num),SLOTX[i],78,'#f2efe6','center',6)});
  var its=[];
  c.seats.forEach(function(s){
    if(s.st==='livre')return;
    its.push([s.y,function(){
      if(s.st==='resto'){R('#c8d4dc',s.ix-2,s.iy-14,3,4);R('#f2efe6',s.ix,s.iy-12,2,2);if(Math.floor(t*4)%2)R('#fff6c0',s.ix-3,s.iy-17,1,1);return}
      person(s.x,s.y,{h:s.pal[0],s:s.pal[1],b:s.pal[2],l:'#2a2335'},0,false);
    }]);
  });
  its.push([c.y,function(){
    var x=Math.round(c.x),y=Math.round(c.y),mov=Math.abs(c.vx)+Math.abs(c.vy)>8,bob=mov&&Math.floor(t*8)%2?1:0,st=mov?Math.floor(t*8)%2:0;
    R('#00000050',x-6,y,12,2);
    R('#14141a',x-4,y-4,3,4-st);R('#14141a',x+1,y-4,3,3+st);
    R('#e8e0d0',x-5,y-10-bob,10,7);R('#14141a',x-5,y-8-bob,3,5);R('#14141a',x+2,y-8-bob,3,5);R('#2f5a44',x-1,y-10-bob,2,1);R('#f2efe6',x-3,y-6-bob,6,5);
    R('#c9a07a',x-4,y-15-bob,8,5);R('#1a1410',x-4,y-17-bob,8,3);R('#1a1410',x-4,y-15-bob,1,2);R('#1a1410',x+3,y-15-bob,1,2);
    R('#c9a07a',x+5,y-18-bob,2,5);
    c.carry.forEach(function(s,j){drawTrayMini(s.items,x+(j?9:-9)*(c.carry.length>1?1:0),y-19-bob-j*2)});
  }]);
  its.sort(function(a,b){return a[0]-b[0]}).forEach(function(a){a[1]()});
  olhos(c);
  // balões
  c.seats.forEach(function(s){
    if(s.st==='livre'||s.st==='come'||s.st==='resto')return;
    var fr=s.st==='anotado'?1:Math.max(0,1-s.pac/s.max),urg=fr<.25&&Math.floor(t*6)%2,bc=urg?'#d46a6a':'#1b1d26',cor=fr>.5?'#3fbf6a':fr>.25?'#e8c14a':'#d46a6a';
    var rs=s.st==='bandeja'?s.need:null,n=rs?rs.length:1,w=n*11+5,x=Math.round(s.x-w/2),y=s.y-30-(s.lado?0:10);
    R(bc,x,y,w,16);R('#e8e0d0',x+1,y+1,w-2,14);R('#c9c2b0',x+1,y+14,w-2,1);R(bc,s.x-1,y+16,3,2);R('#e8e0d0',s.x,y+15,1,2);
    if(rs)rs.forEach(function(k,j){pic(ITM[k].ic,x+3+j*11,y+3)});
    else if(s.st==='anotado'){R('#6a6e76',x+3,y+3,10,1);R('#6a6e76',x+3,y+6,8,1);R('#6a6e76',x+3,y+9,10,1);R('#3fbf6a',x+11,y+8,2,2);R('#3fbf6a',x+12,y+9,2,2)}
    else{R('#6a6e76',x+3,y+3,10,1);R('#6a6e76',x+3,y+6,8,1);R('#6a6e76',x+3,y+9,10,1);var pe=Math.floor(t*3)%2;R('#d46a6a',x+11,y+6+pe,2,3)}
    if(s.st!=='anotado'){R('#1b1d26',x,y+17,w,3);for(var k2=0;k2<5;k2++)R(k2<Math.ceil(fr*5)?cor:'#3a3a46',x+1+Math.round(k2*(w-4)/5),y+18,Math.max(1,Math.floor((w-4)/5)-1),1)}
    mgTx(String(s.num),s.x,s.y+10,'#e8c14a','center',6);
  });
  c.fx.forEach(function(p){
    if(p.txt){var a=Math.max(0,p.l/p.lm);mgTx(p.txt,p.x,p.y0-(p.lm-p.l)*24,a>.4?'#e8c14a':'#a89a5a','center',8);return}
    R(p.col,p.x,p.y,2,2);
  });
  // HUD
  R('#06050a',5,17,102,8);R('#1b1d26',6,18,100,6);R('#e8c14a',7,19,Math.round(98*Math.max(0,1-c.t/GA.dur)),4);R('#f0d070',7,19,Math.round(98*Math.max(0,1-c.t/GA.dur)),1);
  mgTx('Garçom · Bar do Italiano',6,12,'#e8e0d0','left',7);
  mgTx('Servidos: '+c.srv,234,12,'#e8e0d0','right',7);
  mgTx('Perdidos: '+c.lost+'/'+GA.perdMax,234,22,c.lost?'#d46a6a':'#c9c2b0','right',7);
  mgTx('Gorjetas: '+fm(c.tips),234,32,'#e8c14a','right',7);
  var an=anotados(c).length;if(an)mgTx('Pedidos anotados: '+an+' · leve à Cozinha',6,32,'#9ac8a0','left',6);
  if(c.gn.st==='o')mgTx('O Gennaro está olhando!',120,40,'#d46a6a','center',7);
  if(c.mt>0)mgTx(c.msg,120,56,'#e8e0d0','center',8);
  mgTx('Setas andam · E anota/pega/entrega · F gole nas sobras',120,172,'#c9c2b0','center',6);
}
MINI.jogos.garcom={act:act,step:step,draw:draw};

// =====================================================================================
// MÚSICA AO VIVO NO RESTAURANTE SETE REIS (um show por dia, 18h às 22h, exige o diploma de música do SEINAO)
// Jogo de ritmo: as notas descem em 4 pistas (setas ou WASD) e é preciso acertar na linha. A plateia reage.
// =====================================================================================
var MU={vBpm:130.4,vFase:.38,dur:75,fall:1.485,hDur:2,base:[7000,8000,9500],lanes:['#d9372f','#3a9a5a','#3a6fc0','#e8c14a'],hy:140,y0:48,x0:72,lw:24};
window.musicaPaga=function(){var q=NT.musSeq||0;return MU.base[q>=6?2:q>=3?1:0]};
window.musicaFeitaHoje=function(){return NT.musDia===day()};
// opts (opcional): turno de DJ numa festa. {key:'djSeq' (chave da sequência em NT), base:[3 valores], tip:multiplicador de gorjeta, titulo, intro, quem, pos:[x,y]}
window.musicaIniciar=function(opts){
  if(P.dead||mg.on)return;
  if(!opts)NT.musDia=day(); // o show do dia é gasto assim que começa (o turno de DJ controla o seu próprio limite)
  MU.lw=opts?30:24;MU.x0=opts?60:72;MU.dur=opts?120:75; // DJ de festa: set de 120 s (o show do restaurante segue com 75 s)
   // DJ de festa: pistas mais largas e afastadas (240 px de tela; 4 pistas)
  mg={on:true,ext:true,tipo:'musica',st:'intro',t:0,pv:{},venue:opts||null};
  limpaTeclas();
};
function muNotas(q){
  var N=[],bpm=(q>=6?132:q>=3?116:100)*.9,b=60/bpm/2,pr=q>=6?.72:q>=3?.62:.52,last=-1,rep=0,tt=3.2,i=0,pad=[[0,1,2,3],[0,2,1,3],[3,2,1,0],[1,2,2,1],[0,0,1,2],[3,3,2,1]];
  if(mg.venue){b=60/MU.vBpm;pr=q>=6?.8:q>=3?.7:.55;tt=MU.vFase+Math.ceil((3.2-MU.vFase)/b)*b} // balada: as notas seguem a batida da música do Bailão (som/tamborzao.mp3)
  while(tt<MU.dur-2){
    if(i%8===0&&Math.random()<.5)pad.sort(function(){return Math.random()-.5});
    var skip=Math.random()>pr&&(i%2===1||i%4!==0);
    if(!skip){
      var l=Math.random()<.45?pad[0][i%4]:Math.floor(Math.random()*4);
      if(l===last){rep++;if(rep>=2){l=(l+1+Math.floor(Math.random()*3))%4;rep=0}}else rep=0;
      last=l;N.push({t:tt,l:l,st:0});
    }
    tt+=b;i++;
  }
  return N;
}
function muQ(){return mg.venue?(NT[mg.venue.key]||0):(NT.musSeq||0)}
function muBegin(){
  var q=muQ();
  mg.st='task';mg.t=0;
  mg.c={t:0,N:muNotas(q),crowd:50,comb:0,maxC:0,per:0,bom:0,err:0,tips:0,fx:[],fl:[0,0,0,0],hit:[0,0,0,0],pops:[],fim:null,fimT:0,pulo:0,mx:0};
  mg.c.tot=mg.c.N.length;
}
window.musicaToque=function(l){if(mg.on&&mg.tipo==='musica'){mg.pv.tap=mg.pv.tap||[];mg.pv.tap[l]=true}};
function muTeclas(){
  var K=keys,Tc=touch,cur=[!!(K.ArrowLeft||K.a||K.A||Tc.l),!!(K.ArrowDown||K.s||K.S||Tc.d),!!(K.ArrowUp||K.w||K.W||Tc.u),!!(K.ArrowRight||K.d||K.D||Tc.r)],ed=cur.map(function(v,i){return v&&!(mg.pv.m&&mg.pv.m[i])});
  var tp=mg.pv.tap||[];ed=ed.map(function(v,i){return v||!!tp[i]});mg.pv.tap=[];mg.pv.m=cur;return ed;
}
function muPop(c,l,s,col){c.pops.push({l:l,s:s,col:col,t:.7})}
function muJan(){var tor=mgTorp(),v=mg.venue?1.35:1;return{per:.06*v*(1-.5*tor),bom:.13*v*(1-.5*tor),mau:.22*v*(1-.4*tor)}} // DJ de festa: janelas 35% maiores // janelas de tempo (s): perfeito, bom, cedo/tarde
function muAcerta(c,l){
  var J=muJan(),tor=mgTorp(),jit=(Math.random()-.5)*.1*tor,tc=c.t+jit,best=null,bd=9;
  c.N.forEach(function(n){if(n.st===0&&n.l===l){var d=Math.abs(n.t-tc);if(d<bd){bd=d;best=n}}});
  c.fl[l]=.2;
  if(!best||bd>J.mau)return; // toque sem nota por perto: ignorado (não pune quem só está treinando o dedo)
  var dif=best.t-tc,lx=MU.x0+l*MU.lw+12;
  if(bd<=J.bom){
    best.st=1;c.comb++;if(c.comb>c.maxC)c.maxC=c.comb;
    var p=bd<=J.per;
    if(p){c.per++;c.crowd=Math.min(100,c.crowd+2);muPop(c,l,'PERFEITO','#f0d070')}else{c.bom++;c.crowd=Math.min(100,c.crowd+1);muPop(c,l,dif>0?'BOM · cedo':'BOM · tarde','#9ac8a0')}
    if(c.comb>=20)c.tips+=p?20:10;else if(c.comb>=10)c.tips+=p?10:5;
    c.hit[l]=.22;for(var k=0;k<(p?7:4);k++)c.fx.push({x:lx,y:MU.hy,vx:(Math.random()-.5)*60,vy:-25-Math.random()*35,l:.45,col:p?'#fff2b0':MU.lanes[l]});
    if(c.comb>0&&c.comb%10===0)c.fx.push({txt:c.comb+' seguidas!',x:120,y0:100,l:1,lm:1});
  }else{ // apertou perto demais da nota, mas fora do tempo: a nota é perdida
    best.st=2;c.comb=0;c.err++;c.crowd=Math.max(0,c.crowd-2);muPop(c,l,dif>0?'CEDO':'TARDE','#e8a060');
  }
}
function muAct(){
  if(mg.st==='intro'){if(mg.t>.5)muBegin();return}
}
function muStep(dt){
  mg.t+=dt;
  if(mg.st==='intro'){muTeclas();return}
  var c=mg.c;if(!c)return;
  if(c.fim){c.fimT+=dt;if(c.fimT>2)muFinaliza();return}
  var ed=muTeclas();
  c.t+=dt;
  if(c.pulo>0)c.pulo-=dt;
  for(var i=0;i<4;i++){if(c.fl[i]>0)c.fl[i]-=dt;if(c.hit[i]>0)c.hit[i]-=dt}
  c.pops.forEach(function(p){p.t-=dt});c.pops=c.pops.filter(function(p){return p.t>0});
  ed.forEach(function(e,l){if(e)muAcerta(c,l)});
  var win=muJan().mau;
  c.N.forEach(function(n){if(n.st===0&&c.t-n.t>win){n.st=2;c.comb=0;c.err++;c.crowd=Math.max(0,c.crowd-(mg.venue?2:4));muPop(c,n.l,'PERDEU','#d46a6a')}});
  c.fx.forEach(function(p){p.l-=dt;if(!p.txt){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=90*dt}});c.fx=c.fx.filter(function(p){return p.l>0});
  if(c.crowd<=0&&c.t>6){c.fim='vaia';c.fimT=0;return}
  if(c.t>MU.dur){c.fim='ok';c.fimT=0}
}
function muFinaliza(){
  var c=mg.c,fim=c.fim,V=mg.venue,q=muQ(),Q=V?V.quem:'Caixa',B=V?V.base:MU.base,acc=c.tot?(c.per+.7*c.bom)/c.tot:0;
  var lim=V?.5:.6,ok=fim==='ok'&&acc>=lim,meio=fim==='ok'&&!ok&&acc>=lim-.2,base=B[q>=6?2:q>=3?1:0],pay=0;
  if(V&&V.tip)c.tips=Math.round(c.tips*V.tip);
  if(fim==='ok')pay=(ok?base:(meio?Math.round(base/2):0))+c.tips;
  var seg=Math.round(MU.hDur*PERIOD/12);
  for(var i=0;i<seg;i++){P.L=Math.max(0,P.L-PACE.L*suave());P.F=Math.max(0,P.F-(P.L<=0?PACE.F0:P.L>35?PACE.Fn:PACE.Fh));clock+=1}
  money+=pay;
  var SK=V?V.key:'musSeq';
  if(ok){NT[SK]=q+1;try{honraAdd(2)}catch(e){}}else NT[SK]=q>=6?3:0;
  var per=c.per,bom=c.bom,mx=c.maxC,tips=c.tips,pc=Math.round(acc*100);
  mg={on:false};mgLimpa();P.x=V&&V.pos?V.pos[0]:150;P.y=V&&V.pos?V.pos[1]:112;
  var L=[];
  if(fim==='vaia')L.push([Q,'A plateia perdeu a paciência e a casa vaiou. Hoje não rende nada.']);
  else if(ok)L.push([Q,'Que show! A casa aplaudiu de pé.']);
  else if(meio)L.push([Q,'Foi mais ou menos. Deu para segurar o jantar da galera.']);
  else L.push([Q,'Faltou ensaio. A plateia mal percebeu que tinha música.']);
  if(fim!=='vaia'){
    L.push([Q,'Acertos: '+per+' perfeitos e '+bom+' bons · Sequência máxima: '+mx+' · Aproveitamento: '+pc+'%.']);
    L.push([Q,pay>0?'Toma: '+fm(pay)+(tips?' ('+fm(tips)+' de gorjetas do público)':'')+'.':'Hoje não rende nada.']);
    if(ok&&NT[SK]===3)L.push([Q,'Três shows bons seguidos. Agora pago '+fm(B[1])+' pelo show.']);
    else if(ok&&NT[SK]===6)L.push([Q,'Mais três. Daqui para frente, '+fm(B[2])+' pelo show.']);
    else if(!ok&&q>=3)L.push([Q,'Perdeu o embalo. O valor volta para '+fm(B[(NT[SK]||0)>=6?2:(NT[SK]||0)>=3?1:0])+', mas dá para recuperar.']);
  }
  talk(L);
}
function muSeta(x,y,d,col,s){ // seta de pixels: d 0 esquerda,1 baixo,2 cima,3 direita
  var m=[[[3,0],[2,1],[1,2],[0,3],[1,4],[2,5],[3,6]],[[0,3],[1,4],[2,5],[3,6],[4,5],[5,4],[6,3]],[[0,3],[1,2],[2,1],[3,0],[4,1],[5,2],[6,3]],[[0,0],[1,1],[2,2],[3,3],[2,4],[1,5],[0,6]]][d];
  m.forEach(function(p){R(col,x+p[0]*(s||1),y+p[1]*(s||1),(s||1)*2,(s||1)*2)});
}
function muDraw(){
  g.setTransform(1,0,0,1,0,0);VX0=-4;VX1=246;VY0=-4;VY1=180;
  var c=mg.c,now=c?c.t:0,tor=mgTremor(),T=typeof t==='number'?t:0;
  // salão: parede, piso, palco e plateia
  if(!mg.venue){
  R('#2a1a14',-4,-4,248,70);R('#3a2218',-4,56,248,10);R('#1a100a',-4,66,248,2);
  for(var wx=0;wx<240;wx+=20)R('#321e16',wx,0,1,56);
  R('#5a2a20',20,8,26,18);R('#e8c14a',22,10,22,14);R('#2a1a14',23,11,20,12);R('#e8c14a',27,15,4,6);R('#e8c14a',34,15,4,6); // quadro
  R('#4a2e1c',-4,68,248,112);for(var fy=68;fy<176;fy+=12)for(var fx=-12;fx<252;fx+=24){var ox=fx+((fy/12)%2?12:0);R('#00000022',ox,fy+11,24,1);R('#ffffff08',ox,fy,24,1)}
  // palco à esquerda
  R('#1a100a',4,96,62,46);R('#7a4a2a',5,97,60,43);R('#9a6038',5,97,60,2);R('#5a3018',5,138,60,4);R('#a8323e',5,92,60,5);R('#c9a24a',5,92,60,1);
  g.globalAlpha=.16+.05*Math.sin(T*3);R('#ffe8a0',18,66,34,34);R('#ffe8a0',24,66,22,60);g.globalAlpha=1;
  // artista (o jogador) com violão e microfone
  var py=c&&c.pulo>0?-2:0,mx=36,my=124+py,sw=c&&c.t>0?Math.floor(T*6)%2:0;
  R('#00000040',mx-8,my+2,16,3);
  person(mx,my,{h:'#2a1e14',s:'#c9a07a',b:'#a8323e',l:'#2a2f3a'},sw);
  R('#8a5a2a',mx-9,my-9,10,7);R('#6a3e1a',mx-8,my-8,8,5);R('#1a0e08',mx-5,my-6,3,2);R('#6a3e1a',mx+1,my-12,10,2);R('#c8c0b0',mx+9,my-13,2,3);
  R('#2a2a30',mx+14,my-16,1,18);R('#2a2a30',mx+12,my+1,5,1);R('#6a6a72',mx+13,my-19,3,4);
  // plateia à direita: mesas com gente, que reage à satisfação
  var hp=c?c.crowd:50,pal=[['#2a1e14','#c9a07a','#3a5a8a'],['#6a4a30','#d9b08a','#2f7a4a'],['#d9cfc0','#c9a07a','#a8323e'],['#3a2a1a','#b8906a','#6a5a7a'],['#2a1810','#d9b08a','#c8a040'],['#8a6a44','#c9a07a','#3a7a8a']];
  [[186,78],[206,78],[186,106],[206,106],[186,134],[206,134]].forEach(function(p,i){
    var bx=p[0],by=p[1];if(i%2===0){R('#2a1810',bx+8,by+8,18,4);R('#6a4a32',bx+7,by+6,20,3)}
    var feliz=hp>60,ent=hp>30,bo=feliz?Math.floor(T*4+i)%2:0;
    person(bx+(i%2?14:0),by+bo*-1,{h:pal[i][0],s:pal[i][1],b:pal[i][2],l:'#2a2f3a'},0);
    if(feliz&&Math.floor(T*3+i)%3===0)R('#f2efe6',bx+(i%2?14:0)-5,by-14,2,3);
    if(!ent&&Math.floor(T*2+i)%4===0)mgTx('...',bx+(i%2?14:0),by-16,'#8a8a92','center',6);
  });
  }else muClubBg(c,T);
  // pista de notas
  var x0=MU.x0,lw=MU.lw,sx=Math.sin(T*3)*tor*2;
  g.globalAlpha=.78;R('#06040a',x0-3,MU.y0-4,lw*4+6,MU.hy-MU.y0+30);g.globalAlpha=1;
  R('#c9a24a',x0-4,MU.y0-4,1,MU.hy-MU.y0+30);R('#c9a24a',x0+lw*4+3,MU.y0-4,1,MU.hy-MU.y0+30);
  for(var l=0;l<4;l++){
    var lx=x0+l*lw;R(l%2?'#120e18':'#17121e',lx,MU.y0-4,lw,MU.hy-MU.y0+30);
    if(c&&c.fl[l]>0){g.globalAlpha=.4*(c.fl[l]/.18);R(MU.lanes[l],lx,MU.y0,lw,MU.hy-MU.y0+22);g.globalAlpha=1}
    R('#2a2236',lx,MU.y0-4,1,MU.hy-MU.y0+30);
    // receptor na linha de acerto
    if(c&&c.hit[l]>0){g.globalAlpha=Math.min(1,c.hit[l]/.22);R('#ffffff',lx+1,MU.hy-8,lw-2,18);g.globalAlpha=1}
    R('#06040a',lx+3,MU.hy-5,lw-6,12);R(MU.lanes[l],lx+4,MU.hy-4,lw-8,10);R('#ffffff',lx+4,MU.hy-4,lw-8,1);g.globalAlpha=.55;R('#000',lx+5,MU.hy-3,lw-10,8);g.globalAlpha=1;
    muSeta(lx+Math.round(lw/2)-3,MU.hy-2,[0,1,2,3][l],MU.lanes[l],1);
  }
  R('#fff',x0,MU.hy-6,lw*4,1);
  if(c){
    c.N.forEach(function(n){
      if(n.st===1)return;
      var dy=(n.t-c.t)/MU.fall,y=MU.hy-dy*(MU.hy-MU.y0);if(y<MU.y0-8||y>MU.hy+22)return;
      var lx=x0+n.l*lw+Math.round(Math.sin(c.t*4+n.l)*tor*5);
      var a=n.st===2?.35:1;g.globalAlpha=a;
      R('#06040a',lx+2,Math.round(y)-5,lw-4,11);R(MU.lanes[n.l],lx+3,Math.round(y)-4,lw-6,9);R('#ffffff',lx+3,Math.round(y)-4,lw-6,2);
      muSeta(lx+Math.round(lw/2)-3,Math.round(y)-3,n.l,'#0a0a10',1);g.globalAlpha=1;
      if(tor>.4&&n.st===0){g.globalAlpha=.3*tor;var gx=lx+Math.round(Math.sin(c.t*2.3+n.t)*tor*7);R(MU.lanes[n.l],gx+3,Math.round(y)-4+Math.round(Math.cos(c.t*3+n.l)*3),lw-6,9);g.globalAlpha=1}
    });
    c.fx.forEach(function(p){
      if(p.txt){var a=Math.max(0,p.l/p.lm);mgTx(p.txt,p.x,p.y0-(p.lm-p.l)*24,a>.4?'#e8c14a':'#a89a5a','center',8);return}
      R(p.col,Math.round(p.x),Math.round(p.y),2,2);
    });
    c.pops.forEach(function(p){var a=p.t/.7;mgTx(p.s,x0+p.l*lw+Math.round(lw/2),MU.hy+24-Math.round((1-a)*10),a>.4?p.col:'#8a8a92','center',6)});
  }
  // HUD
  mgTx(mg.venue?mg.venue.titulo:'Música ao vivo · Sete Reis',6,12,'#e8e0d0','left',7);
  if(c){
    R('#06050a',5,17,102,8);R('#1b1d26',6,18,100,6);R('#e8c14a',7,19,Math.round(98*Math.max(0,1-c.t/MU.dur)),4);R('#f0d070',7,19,Math.round(98*Math.max(0,1-c.t/MU.dur)),1);
    var cr=c.crowd,cc=cr>60?'#3fbf6a':cr>30?'#e8c14a':'#d46a6a';
    mgTx('Plateia',6,38,'#c9c2b0','left',6);R('#06050a',34,32,72,7);R('#1b1d26',35,33,70,5);R(cc,36,34,Math.round(68*cr/100),3);
    mgTx('Sequência: '+c.comb,234,12,c.comb>=10?'#e8c14a':'#e8e0d0','right',7);
    mgTx('Gorjetas: '+fm(c.tips),234,22,'#e8c14a','right',7);
    mgTx('Acertos: '+(c.per+c.bom)+'/'+c.tot,234,32,'#c9c2b0','right',6);
    if(c.t<3.2){mgTx(String(Math.max(1,Math.ceil(3.2-c.t-.2))),x0+lw*2,70,'#fff2c0','center',24)}
    if(c.fim){R('#06050a',44,60,152,40);R('#e8c14a',45,61,150,38);R('#1b1d26',46,62,148,36);mgTx(c.fim==='vaia'?(mg.venue?'A pista esvaziou!':'A casa vaiou!'):(mg.venue?'Fim do set!':'Fim do show!'),120,86,c.fim==='vaia'?'#d46a6a':'#e8c14a','center',12)}
  }
  mgTx('Setas ou WASD acertam a nota na linha',120,172,'#c9c2b0','center',6);
  if(mg.st==='intro'){
    R('#06050a',18,30,204,116);R('#a8323e',19,31,202,114);R('#e8d9b8',21,33,198,110);R('#2a1810',22,34,196,108);R('#3a2414',23,35,194,106);R('#a8323e',22,34,196,14);
    mgTx(mg.venue?mg.venue.intro:'Restaurante Sete Reis · música ao vivo',120,45,'#f2efe6','center',8);
    mgTx('Um show de '+MU.dur+' segundos',120,62,'#e8d9b8','center',9);
    ['1. As notas descem por 4 pistas. Use as setas (ou A S W D).','2. Aperte a tecla quando a nota chegar na linha.','3. Perfeito ou bom enche a plateia. Cedo, tarde ou perdida esvazia.','4. Sequências rendem gorjetas. Bêbado, as notas tremem e acertar fica bem mais difícil.'].forEach(function(s,i){mgTx(s,30,78+i*12,'#c9c2b0','left',6)});
    if(Math.floor(T*2)%2||mg.t<.5)mgTx(mg.t>.5?'E para começar o show':'...',120,138,'#e8c14a','center',8);
  }
}

// fundo do turno de DJ (Bailão e festa da quadra): paredão e cabine à esquerda, pista cheia à direita, feixes de luz rosa e roxa
function muClubBg(c,T){
  var hp=c?c.crowd:50,bt=Math.floor(T*4.2)%2,pk=['#ff3da8','#9a4bff','#3de0ff','#ff3da8'];
  R('#0a0612',-4,-4,248,184);R('#140a22',-4,60,248,120);R('#1c0e30',-4,60,248,2);
  for(var k=0;k<5;k++){var ax=30+k*46,ph=Math.sin(T*1.7+k*1.3);g.globalAlpha=.10+.05*Math.abs(ph);for(var j=0;j<9;j++)R(pk[k%4],Math.round(ax+ph*40+(j-4)*3*(1+j*.2))-4,j*8,8,8);g.globalAlpha=1}
  for(var sx=0;sx<2;sx++){var bx=sx?196:6; // paredões laterais
    R('#06040a',bx,66,38,84);for(var r=0;r<4;r++)for(var cc=0;cc<2;cc++){var X=bx+2+cc*18,Y=68+r*20;R('#14101c',X,Y,16,18);var rr=3+((bt+r+cc)%2);R('#2a2236',X+8-rr,Y+9-rr,rr*2,rr*2);R('#06040a',X+6,Y+7,4,4)}}
  R('#1a1224',50,108,40,26);R('#2e2240',50,108,40,2);R('#0a0612',52,118,36,16);
  R('#ff3da8',58,112,6,3);R('#3de0ff',70,112,6,3);R('#9a4bff',80,112,5,3); // decks e mixer
  person(70,112,{h:'#1a1210',s:'#c9a07a',b:'#ff3da8',l:'#1a1a24'},bt);
  var cols=[['#2a1e14','#c9a07a','#9a4bff'],['#6a4a30','#d9b08a','#ff3da8'],['#d9cfc0','#c9a07a','#3de0ff'],['#3a2a1a','#b8906a','#e8c14a']];
  for(var i=0;i<24;i++){var px=150+(i%6)*14+((i*7)%5),py=100+Math.floor(i/6)*18,o=hp>60?Math.floor(T*4.2+i)%2:(hp>30?(i%3?0:Math.floor(T*2+i)%2):0);
    if(hp<=12&&i>8)continue;var cl=cols[i%4];person(px,py-o*2,{h:cl[0],s:cl[1],b:cl[2],l:'#1a1a24',k:'md'+i},(i+bt)%2)}
}
MINI.jogos.musica={act:muAct,step:muStep,draw:muDraw};

// =====================================================================================
// PESCARIA (lago do Pesqueiro, área rural): varas de vários preços, peixes e um minigame de fisgar e puxar.
// A loja do Pesqueiro (rural.js) vende as varas e compra os peixes. Quanto mais cara a vara, mais eficiente.
// =====================================================================================
// zh: altura da zona de captura (de 100) · wait: espera pela mordida (s) · jan: tempo para fisgar (s) · gan/per: ganho/perda de progresso por segundo
var VARAS=[
 {k:'vara0',n:'Vara de bambu',p:800,zh:22,wait:[3.5,9],jan:.8,gan:.17,per:.17,cor:'#c8a860',dica:'Barata e pesada de usar. Pega o que aparecer.'},
 {k:'vara1',n:'Vara de fibra',p:2500,zh:27,wait:[3,8],jan:.9,gan:.2,per:.15,cor:'#6a8a5a',dica:'Mais leve, a zona de captura é maior.'},
 {k:'vara2',n:'Vara telescópica',p:6000,zh:31,wait:[2.5,7],jan:1,gan:.23,per:.14,cor:'#3a8aa8',dica:'Guarda pequena, morde mais rápido.'},
 {k:'vara3',n:'Vara com molinete',p:14000,zh:35,wait:[2,6],jan:1.1,gan:.26,per:.12,cor:'#a8323e',dica:'Peixe graúdo aparece de vez em quando.'},
 {k:'vara4',n:'Vara de carbono',p:30000,zh:40,wait:[1.5,5],jan:1.2,gan:.3,per:.1,cor:'#2a2a34',dica:'Levíssima e firme. Segura peixe brabo.'},
 {k:'vara5',n:'Vara profissional',p:70000,zh:46,wait:[1,4],jan:1.3,gan:.34,per:.08,cor:'#d8a020',dica:'A melhor. Dourado e tucunaré ainda são raros, mas dão pra pegar.'}];
// dificuldade do minigame (um pouco mais difícil): zona de captura menor, janela de fisgar mais curta, progresso mais lento e perda mais rápida
VARAS.forEach(function(v){v.zh=Math.round(v.zh*.92);v.jan=+(v.jan*.92).toFixed(2);v.gan=+(v.gan*.93).toFixed(3);v.per=+(v.per*1.08).toFixed(3)});
// w: chance relativa por vara (0 a 5) · d: velocidade do peixe · p: preço em centavos
var PEIXES=[
 {k:'f_lamb',n:'Lambari',p:120,d:.6,w:[8,6,5,4,3,2],pal:{d:'#b8c4cc',l:'#e8ecf0',a:'#d8603a'}},
 {k:'f_tila',n:'Tilápia',p:350,d:.8,w:[4,5,5,5,4,3],pal:{d:'#7a8a78',l:'#c8d0c0',a:'#5a6a58'}},
 {k:'f_trai',n:'Traíra',p:500,d:1,w:[1,2,3,4,4,4],pal:{d:'#4a5a3a',l:'#8a9a6a',a:'#3a4a2a'}},
 {k:'f_carp',n:'Carpa',p:700,d:1,w:[0,1,2,3,4,4],pal:{d:'#c8842a',l:'#e8c878',a:'#a8601a'}},
 {k:'f_pint',n:'Pintado',p:1200,d:1.2,w:[0,0,1,1.5,2.5,3],pal:{d:'#8a8a94',l:'#e8e4e0',a:'#5a5a64'}},
 {k:'f_tucu',n:'Tucunaré',p:2000,d:1.4,w:[0,0,0,.5,1,1.5],pal:{d:'#6a8a3a',l:'#e8c848',a:'#d8602a'}},
 {k:'f_dour',n:'Dourado',p:4500,d:1.7,w:[0,0,0,0,.25,.6],pal:{d:'#e8a020',l:'#f8d870',a:'#c87810'}}];
var LIXOS=[{k:'bota',n:'Bota velha',w:[2,1.5,1,1,.8,.5]},{k:'lata',n:'Latinha',w:[2,1.5,1,1,.5,.3]}];
// iscas: h = duração em horas de jogo (começa a contar no primeiro lance) · f = força. O efeito real depende da vara:
// quanto melhor a vara, mais ela aproveita a isca (e = f × fator da vara) e mais os peixes caros ficam prováveis.
var ISCAS=[
 {k:'is0',n:'Minhoca fresca',p:600,h:3,f:.5,dica:'Isca comum. Chama peixe médio.'},
 {k:'is1',n:'Massa de milho',p:1800,h:4,f:.9,dica:'Cheirosa. Atrai peixe de fundo.'},
 {k:'is2',n:'Camarão vivo',p:4500,h:5,f:1.4,dica:'A que os peixes grandes procuram.'}];
var TZ_PESO=[.65,.72,.78,.85,.91,.98]; // peso do grupo "tesouro simples" no sorteio da pesca, por vara
function iscaFator(tier){return .3+.14*tier} // vara de bambu aproveita 30% da isca; a profissional, 100%
function iscaEfeito(I,tier){return I.f*iscaFator(tier===undefined?window.pescaVara():tier)}
window.PESCA={varas:VARAS,peixes:PEIXES,iscas:ISCAS,efeito:iscaEfeito,sorteia:function(t){return sorteia(t)}};
// isca ativa: NT.isca={k,ate} (ate = relógio em que acaba; null = ainda não usada). Devolve a definição ou null.
window.pescaIsca=function(){
  var q=NT.isca;if(!q)return null;
  if(q.ate!=null&&clock>=q.ate){NT.isca=null;return null}
  for(var i=0;i<ISCAS.length;i++)if(ISCAS[i].k===q.k)return ISCAS[i];
  NT.isca=null;return null;
};
function iscaRest(){var q=NT.isca,I=window.pescaIsca();if(!I)return '';
  var m=q.ate==null?I.h*60:Math.round((q.ate-clock)/(PERIOD/12)*60);
  return Math.floor(m/60)+'h'+String(m%60).padStart(2,'0')}
(function(){
  var FM=['............','..oooooo..o.','.oddddddooao','okdddddddaao','.ollllllooao','..oooooo..o.','............'];
  PEIXES.forEach(function(f){
    ICON[f.k]={p:{o:'#14181e',d:f.pal.d,l:f.pal.l,a:f.pal.a,k:'#0a0a10'},m:FM};
    ITEMS[f.k]={n:f.n,tip:'peixe fresco · venda no Pesqueiro'};
  });
  ICON.bota={p:{o:'#14110e',b:'#5a4028',l:'#7a5a38',s:'#3a2a1a'},m:['............','...oooo.....','...obbo.....','...obbo.....','...obbo.....','..oobblo....','.obbbbblooo.','.obbbbbbbbbo','.oossssssso.','..oooooooo..','............','............']};
  ITEMS.bota={n:'Bota velha',tip:'lixo. Nem o ferro-velho quer.'};
  VARAS.forEach(function(v,i){
    var rows=[];for(var y=0;y<12;y++){rows.push('............'.split(''))}
    for(var k=0;k<11;k++){rows[11-k][k]='r'}rows[0][11]='r';rows[11][0]='h';rows[10][1]='h';rows[11][1]='h';rows[9][2]='c';
    if(i>=3){rows[10][3]='c';rows[9][3]='c'}
    ICON[v.k]={p:{r:v.cor,h:'#3a2a1a',c:'#c8ccd4'},m:rows.map(function(r){return r.join('')})};
    ITEMS[v.k]={n:v.n,tip:'use no lago do Pesqueiro. '+v.dica};
  });
})();
window.pescaVara=function(){var m=-1;for(var i=0;i<VARAS.length;i++)if(pack[VARAS[i].k]>0)m=i;return m};
function pescaGasta(h){ // o tempo passa enquanto se pesca: a bebida baixa e a fome aperta, como nos outros turnos
  var seg=Math.round(h*PERIOD/12);
  for(var i=0;i<seg;i++){P.L=Math.max(0,P.L-PACE.L*suave());P.F=Math.max(0,P.F-(P.L<=0?PACE.F0:P.L>35?PACE.Fn:PACE.Fh));clock+=1}
}
function sorteia(tier){
  var noite=daylight()<.35,pool=[],I=window.pescaIsca(),e=I?iscaEfeito(I,tier):0,n=PEIXES.length;
  PEIXES.forEach(function(f,i){ // peixe mais caro (posição maior) ganha mais com a isca
    var q=n>1?i/(n-1):0,w=f.w[tier]*(noite&&f.d>=1.2?1.15:1)*(1+e*3*Math.pow(q,1.3));if(w>0)pool.push([f,w])});
  LIXOS.forEach(function(f){var w=f.w[tier]/(1+e*2);if(w>0)pool.push([f,w])});
  if(window.TESOUROS&&TESOUROS.sorteiaMeio)pool.push([{tz:1},(TZ_PESO[tier]||1)*(1+e*.7)]); // a isca não diminui a chance de tesouro
  var tot=0;pool.forEach(function(q){tot+=q[1]});var r=Math.random()*tot,o=pool[0][0];
  for(var i=0;i<pool.length;i++){r-=pool[i][1];if(r<=0){o=pool[i][0];break}}
  if(o.tz){var k=TESOUROS.sorteiaMeio();o={k:k,n:ITEMS[k].n,p:ITEMS[k].v,d:.7,tesouro:true}}
  return o;
}
window.pescaIniciar=function(){
  if(P.dead||mg.on)return;
  var t0=window.pescaVara();
  if(t0<0)return say('Preciso de uma vara. O Pesqueiro vende ali ao lado.',4);
  mg={on:true,ext:true,tipo:'pesca',st:'task',t:0,pv:{}};
  mg.c={tier:t0,v:VARAS[t0],fase:'cast',t:0,w:0,nib:[],jan:0,fish:null,res:null,pegos:0,ganho:0,fx:[],msg:'',mt:0};
  var I0=window.pescaIsca();if(I0&&NT.isca.ate==null)NT.isca.ate=clock+I0.h*PERIOD/12; // a isca começa a valer no primeiro lance
  limpaTeclas();pescaGasta(.12);
};
function pcLance(c){
  c.fase='cast';c.t=0;c.fish=null;c.res=null;
  pescaGasta(.12);
}
function pcEspera(c){
  c.fase='espera';c.t=0;c.w=R0(c.v.wait[0],c.v.wait[1])*(daylight()<.35?.85:1);c.nib=[];
  var n=Math.random()<.6?1:0;if(c.w>4&&Math.random()<.5)n++;
  for(var i=0;i<n;i++)c.nib.push([R0(1,c.w-1.2),0]);
  if(NT.isca&&!window.pescaIsca()){c.msg='A isca acabou.';c.mt=2.2}
  c.fish=sorteia(c.tier);
}
function pcFim(c,ok,txt){c.fase='res';c.t=0;c.res={ok:ok,txt:txt,f:c.fish}}
function pcLuta(c){
  c.fase='luta';c.t=0;var f=c.fish,H=100;
  c.H=H;c.zh=c.v.zh;c.hy=H-c.zh;c.hv=0;c.fy=H*.5;c.ft=H*.5;c.ftT=.5;c.p=.35;c.sp=40*f.d;c.shake=0;
}
function pcPega(c){
  var f=c.fish;c.pegos++;
  if(f.k==='bota'){pcFim(c,true,'Puxei uma bota velha. Ao menos não é uma conta.');return}
  if(f.k==='lata'){pack.lata=(pack.lata||0)+1;pcFim(c,true,'Uma latinha! O ferro-velho paga por ela.');return}
  if(f.tesouro){pack[f.k]=(pack[f.k]||0)+1;pcFim(c,true,'Fisgou '+f.n+'! Dá para vender.');return}
  pack[f.k]=(pack[f.k]||0)+1;c.ganho+=f.p;NT.pescaTot=(NT.pescaTot||0)+1;
  if(!NT.pescaRec||f.p>NT.pescaRec)NT.pescaRec=f.p;
  lembrar('pesca1','Pesqueiro','Pesquei num lago. O Dito, do Pesqueiro, compra os peixes e vende varas melhores: quanto mais cara a vara, mais eficiente.');
  pcFim(c,true,'Pegou '+f.n+'! Vale '+fm(f.p)+' no Pesqueiro.');
}
function pcSair(){mg={on:false};mgLimpa();say('Recolhi a linha. '+(NT.pescaTot?'Peixes na mochila: leve ao Dito.':''),4)}
function pAct(){
  var c=mg.c;if(!c)return;
  if(c.fase==='espera'){
    var n=c.nib.some(function(q){return c.t>=q[0]&&c.t<q[0]+.7});
    if(n){c.msg='Puxei cedo demais! O peixe desconfiou.';c.mt=1.4;c.t=Math.max(0,c.t-.6)}
    return;
  }
  if(c.fase==='fisgou'){
    if(c.fish.k==='bota'||c.fish.k==='lata'){pcPega(c);return}
    pcLuta(c);return;
  }
  if(c.fase==='luta'){c.hv=Math.max(c.hv-62,-88);return}
  if(c.fase==='res'){if(c.t>.4)pcLance(c);return}
}
function pStep(dt){
  var c=mg.c;if(!c)return;mg.t+=dt;if(c.mt>0)c.mt-=dt;
  c.fx.forEach(function(p){p.l-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=60*dt});c.fx=c.fx.filter(function(p){return p.l>0});
  var arrows=keys.ArrowLeft||keys.ArrowRight||keys.ArrowDown||keys.a||keys.d||keys.s;
  c.t+=dt;
  if(c.fase==='cast'){if(c.t>.9)pcEspera(c);return}
  if(c.fase==='espera'){
    if(arrows&&c.t>.4){pcSair();return}
    if(c.t>=c.w){c.fase='fisgou';c.t=0;for(var i=0;i<8;i++)c.fx.push({x:150+R0(-6,6),y:96,vx:R0(-30,30),vy:R0(-50,-15),l:.5,col:'#bfe0f0'})}
    return;
  }
  if(c.fase==='fisgou'){if(c.t>c.v.jan){pcFim(c,false,'Fugiu! Foi rápido demais.')}return}
  if(c.fase==='luta'){
    var H=c.H,tr=mgTremor();
    // zona do jogador: cai sozinha, sobe com E (toques) ou segurando ▲
    c.hv+=108*dt;if(keys.ArrowUp)c.hv-=190*dt;
    c.hv+=tr*Math.sin(mg.t*13)*60*dt;
    c.hy+=c.hv*dt;
    if(c.hy<0){c.hy=0;c.hv=Math.max(0,c.hv*-.3)}
    if(c.hy>H-c.zh){c.hy=H-c.zh;c.hv=c.hv>0?-c.hv*.25:c.hv}
    // peixe: corre para pontos sorteados
    c.ftT-=dt;if(c.ftT<=0){c.ft=R0(6,H-6);c.ftT=R0(.5,1.4)/Math.max(.7,c.fish.d*.9)}
    var dy=c.ft-c.fy,mv=c.sp*dt;c.fy+=Math.abs(dy)<mv?dy:Math.sign(dy)*mv;c.fy+=Math.sin(mg.t*9)*.4*c.fish.d;
    c.fy=Math.max(3,Math.min(H-3,c.fy));
    var dentro=c.fy>=c.hy&&c.fy<=c.hy+c.zh;
    c.p+=(dentro?c.v.gan:-c.v.per*(.8+.3*c.fish.d))*dt;
    if(c.p>=1){c.p=1;pcPega(c)}
    else if(c.p<=0){pcFim(c,false,'A linha afrouxou: o '+c.fish.n+' escapou.')}
    return;
  }
  if(c.fase==='res'){if(arrows&&c.t>.5)pcSair();return}
}
function pDraw(){
  var c=mg.c;g.setTransform(1,0,0,1,0,0);VX0=-4;VX1=246;VY0=-4;VY1=180;
  var dl=daylight(),T=t;
  // céu, morros e mata ao fundo
  R(dl>.5?'#8ac4e8':dl>.15?'#e8a068':'#0a1226',-4,0,248,70);R(dl>.5?'#b8e0f0':dl>.15?'#f0c090':'#14203a',-4,40,248,30);
  if(dl>.5){for(var i=0;i<4;i++){var cx=((T*3+i*70)%300)-30;R('#f4f8fc',cx,12+i*7,26,6);R('#dcecf4',cx+4,18+i*7,18,2)}}
  else if(dl<.2){for(var j=0;j<22;j++)R('#f2efe6',(j*37)%238,(j*13)%46,1,1);R('#f0e8c8',206,12,8,8);R('#0a1226',210,12,6,6)}
  var tc=dl>.5?'#3a6a3a':dl>.15?'#4a5030':'#0c1a14';
  for(var x=-4;x<244;x+=6){var h=8+((x*13)%7)+Math.round(Math.sin(x/17)*3);R(tc,x,66-h,7,h+4)}
  R(dl>.5?'#2a5a2e':dl>.15?'#36402a':'#08140e',-4,62,248,8);
  // água com faixas e reflexos
  var wc=dl>.5?['#3a7aa0','#2f6a90','#255a80','#1d4a6c']:dl>.15?['#6a6a7a','#4a5a78','#34486a','#243858']:['#14243c','#102034','#0c1a2c','#091424'];
  for(var k=0;k<4;k++)R(wc[k],-4,70+k*20,248,21);
  for(var q=0;q<26;q++){var yy=72+(q*17)%70,xx=((q*47)+Math.floor(T*(6+q%4)))%240;R(dl>.5?'#8ac8e4':'#6a8ab0',xx,yy,6+q%5,1)}
  // píer de tábuas na frente
  R('#2a1c10',-4,140,248,36);R('#6a4a2c',-4,142,248,34);
  for(var px=-4;px<244;px+=14){R('#4a3420',px,142,1,34);R('#8a6642',px+1,142,12,2)}
  for(var py=146;py<176;py+=9)R('#4a3420',-4,py,248,1);
  R('#a8845a',-4,142,248,1);R('#3a281a',20,128,4,16);R('#5a4028',20,128,1,16);R('#3a281a',200,128,4,16);R('#5a4028',200,128,1,16);
  lnP2(24,132,200,132,'#d8c890');
  // jogador de costas, com a vara
  person(100,150,{h:'#2a1e14',s:'#c9a07a',b:AP.J,l:AP.C,fixo:1},0,true);
  var tip=[148,70],hand=[106,138],bx=150,by=88;
  if(c){
    var dip=0;
    if(c.fase==='espera'){var nib=c.nib.some(function(q){return c.t>=q[0]&&c.t<q[0]+.7});dip=nib?2+Math.round(Math.sin(T*30)):0;if(!nib&&Math.floor(T*2)%2)dip=0}
    if(c.fase==='fisgou')dip=4+Math.round(Math.sin(T*40)*2);
    if(c.fase==='luta')dip=2+Math.round(Math.sin(T*25)*2);
    if(c.fase==='cast'){var u=Math.min(1,c.t/.9);bx=hand[0]+(150-hand[0])*u;by=70-Math.sin(u*Math.PI)*30+ (88-70)*u}
    by+=dip;
    // vara e linha
    var tx=(c.fase==='luta'?144:148)-(dip?1:0),ty=(c.fase==='luta'?76:70);
    lnP2(hand[0],hand[1],tx,ty,c.v.cor);lnP2(hand[0]-1,hand[1],tx-1,ty,c.v.cor);
    lnP2(tx,ty,bx,by,'#e8ecf0');
    // boia e ondas
    if(c.fase!=='cast'||c.t>.85){R('#c8402e',bx-2,by-3,4,3);R('#f2efe6',bx-2,by-1,4,2);R('#2a2a30',bx,by-6,1,3);
      var ro=(T*1.6)%1;g.globalAlpha=.5*(1-ro);R('#cfe8f4',bx-3-Math.round(ro*8),by+1,6+Math.round(ro*16),1);g.globalAlpha=1}
    if(c.fase==='fisgou'){mgTx('!',bx,by-12,'#ffe14a','center',18);if(Math.floor(T*10)%2)mgTx('AGORA!',120,40,'#ffe14a','center',9)}
    c.fx.forEach(function(p){R(p.col,p.x,p.y,2,2)});
    // painel da luta
    if(c.fase==='luta'){
      var X=206,Y=38,H=c.H;
      R('#06050a',X-3,Y-3,22,H+6);R('#10223a',X-2,Y-2,20,H+4);R('#1d3f5c',X,Y,16,H);
      for(var m=10;m<H;m+=10)R('#2a5272',X+14,Y+m,2,1);
      var dentro=c.fy>=c.hy&&c.fy<=c.hy+c.zh;
      g.globalAlpha=.85;R(dentro?'#3fbf6a':'#6aa08a',X,Y+c.hy,16,c.zh);g.globalAlpha=1;R('#c8f0d0',X,Y+c.hy,16,1);R('#c8f0d0',X,Y+c.hy+c.zh-1,16,1);
      var ic=ICON[c.fish.k];if(ic)ic.m.forEach(function(row,j){for(var i=0;i<row.length;i++){var ch=row[i];if(ch!=='.')R(ic.p[ch],X+2+i,Y+Math.round(c.fy)-4+j,1,1)}});
      R('#06050a',X+23,Y-3,7,H+6);R('#10223a',X+24,Y-2,5,H+4);var pf=Math.round(H*Math.max(0,Math.min(1,c.p)));R(c.p>.66?'#3fbf6a':c.p>.33?'#e8c14a':'#d46a6a',X+25,Y+H-pf,3,pf);
      mgTx('Fisgou: '+c.fish.n+'!',120,20,'#e8e0d0','center',8);
      mgTx('Toque E ou segure ▲ para manter a zona verde no peixe',120,30,'#9ac8a0','center',6);
    }
  }
  g.globalAlpha=.5;R('#06121c',-4,0,248,36);R('#06121c',-4,166,248,12);g.globalAlpha=1;
  mgTx('Pesca · '+c.v.n,6,12,'#e8e0d0','left',7);
  mgTx('Peixes: '+c.pegos+' · '+fm(c.ganho),234,12,'#e8c14a','right',7);
  var Ia=window.pescaIsca();if(Ia)mgTx('Isca: '+Ia.n+' · '+iscaRest(),6,21,'#9ac8a0','left',6);
  if(c.mt>0)mgTx(c.msg,120,56,'#ffb0a0','center',7);
  if(c.fase==='cast')mgTx('Lançando a linha...',120,26,'#e8e0d0','center',7);
  if(c.fase==='espera'){
    var nb=c.nib.some(function(q){return c.t>=q[0]&&c.t<q[0]+.7});
    mgTx(nb?'Está beliscando... espere!':'Esperando o peixe morder...',120,26,nb?'#e8c14a':'#e8e0d0','center',8);
    mgTx('◀ ▶ ▼ recolhem a linha e saem',120,172,'#c9c2b0','center',6);
  }
  if(c.fase==='res'){
    var r=c.res;R('#06050a',46,48,148,56);R(r.ok?'#2f7a4a':'#a8323e',47,49,146,54);R('#10223a',48,50,144,52);
    if(r.f&&r.ok&&ICON[r.f.k]){var ic2=ICON[r.f.k];ic2.m.forEach(function(row,j){for(var i=0;i<row.length;i++){var ch=row[i];if(ch!=='.')R(ic2.p[ch],54+i*2,60+j*2,2,2)}})}
    mgTx(r.txt,124,66,'#f2efe6','center',6);
    mgTx(r.ok?'Bom trabalho!':'Não foi dessa vez.',124,78,r.ok?'#9ac8a0':'#d9a0a0','center',7);
    if(Math.floor(T*2)%2)mgTx('E: lançar de novo',120,98,'#e8c14a','center',7);
    mgTx('◀ ▶ ▼ para sair',120,172,'#c9c2b0','center',6);
  }
}
function lnP2(x0,y0,x1,y1,col){var n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0))||1;for(var i=0;i<=n;i++)R(col,Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n),1,1)}
MINI.jogos.pesca={act:pAct,step:pStep,draw:pDraw};

// =====================================================================================
// EMPILHADEIRA DO ARMAZÉM (área rural): turno de 2 h, um por dia. Dirija (◀▶ gira, ▲ acelera, ▼ ré), pegue os paletes do
// recebimento com os garfos alinhados (E) e guarde cada um no corredor da letra certa (E). Bater, atropelar o conferente
// e perder tempo custam o serviço. Quanto mais bêbado, mais o volante foge.
// =====================================================================================
var EM={dur:110,total:6,base:[6000,8000,10000],hDur:2,
  FL:[12,44,228,160],
  bays:[
    {l:'A',x:60,y:53,w:28,h:14,a:0},{l:'B',x:120,y:53,w:28,h:14,a:0},{l:'C',x:180,y:53,w:28,h:14,a:0},
    {l:'D',x:19,y:80,w:14,h:28,a:-Math.PI/2},{l:'E',x:19,y:128,w:14,h:28,a:-Math.PI/2},
    {l:'F',x:221,y:80,w:14,h:28,a:Math.PI/2},{l:'G',x:221,y:128,w:14,h:28,a:Math.PI/2}],
  spots:[[44,142],[120,142],[196,142]],
  fixos:[[92,66,8,8],[140,66,8,8]],wy:104};
MINI.EMBAYS=EM.bays;
window.empPaga=function(){var q=NT.empSeq||0;return EM.base[q>=6?2:q>=3?1:0]};
window.empFeitoHoje=function(){return NT.empDia===day()};
window.empIniciar=function(){
  if(P.dead||mg.on)return;
  NT.empDia=day(); // o turno do dia é gasto assim que começa
  mg={on:true,ext:true,tipo:'empilha',st:'intro',t:0,pv:{}};
  limpaTeclas();
};
function emBegin(){
  var ls=EM.bays.map(function(b){return b.l}).sort(function(){return Math.random()-.5}).slice(0,EM.total);
  mg.st='task';mg.t=0;
  mg.c={t:0,x:150,y:128,a:0,v:0,carry:null,queue:ls,dock:[],spawnT:.4,done:0,perf:0,danos:0,cd:0,msg:'',mt:0,fim:null,fimT:0,full:{},
    w:{x:40,dir:1,pause:0},fx:[],erros:0};
}
function emDif(a,b){var d=Math.abs(a-b)%(Math.PI*2);return d>Math.PI?Math.PI*2-d:d}
function emEixo(a){var m=Math.round(a/(Math.PI/2))*(Math.PI/2);return emDif(a,m)}
function emPts(c,x,y,a,carry){
  var sa=Math.sin(a),ca=Math.cos(a),out=[];
  function w(lx,ly,tipo){out.push({x:x+ca*lx+sa*ly,y:y+sa*lx-ca*ly,t:tipo})}
  // coordenadas locais: lx para a direita, ly para a frente
  [[-6,-8],[6,-8],[-6,8],[6,8],[0,8],[0,-8],[-6,0],[6,0]].forEach(function(p){w(p[0],p[1],'c')});
  if(carry){[[-8,10],[8,10],[-8,26],[8,26],[0,26]].forEach(function(p){w(p[0],p[1],'p')})}
  else{[[-3,17],[3,17]].forEach(function(p){w(p[0],p[1],'c')})}
  return out;
}
function emBloq(c,x,y,a){
  var P2=emPts(c,x,y,a,!!c.carry),F=EM.FL;
  for(var i=0;i<P2.length;i++){
    var p=P2[i];
    var mg2=p.t==='p'?-3:1;
    if(p.x<F[0]+mg2||p.x>F[2]-mg2||p.y<F[1]+mg2||p.y>F[3]-mg2)return 'parede';
    for(var j=0;j<EM.fixos.length;j++){var o=EM.fixos[j];if(p.x>o[0]&&p.x<o[0]+o[2]&&p.y>o[1]&&p.y<o[1]+o[3])return 'obs'}
    if(p.t==='c')for(var k=0;k<EM.bays.length;k++){var b=EM.bays[k];if(p.x>b.x-b.w/2&&p.x<b.x+b.w/2&&p.y>b.y-b.h/2&&p.y<b.y+b.h/2)return 'estante'}
    var wk=c.w;if(p.x>wk.x-4&&p.x<wk.x+4&&p.y>EM.wy-9&&p.y<EM.wy+2)return 'conf';
  }
  return null;
}
function emMsg(c,s,t){c.msg=s;c.mt=t||1.6}
function emDano(c,n,why){
  if(c.cd>0&&n<3)return;
  c.danos+=n;c.cd=1.2;
  for(var i=0;i<6;i++)c.fx.push({x:c.x,y:c.y,vx:(Math.random()-.5)*60,vy:-20-Math.random()*30,l:.4,col:'#e8c14a'});
  if(why==='conf'){emMsg(c,'Atropelou o conferente!',3);c.fim='demitido';c.fimT=0;return}
  emMsg(c,why==='obs'?'Bateu na coluna!':why==='estante'?'Bateu na estante!':'Bateu!',1.3);
  if(c.danos>=3){c.fim='demitido';c.fimT=0}
}
function emTor(){return mgTorp()}
function emAct(){
  if(mg.st==='intro'){if(mg.t>.5)emBegin();return}
  var c=mg.c;if(!c||c.fim)return;
  var a=c.a,tx=c.x+Math.sin(a)*18,ty=c.y-Math.cos(a)*18;
  if(!c.carry){
    var best=null,bd=99;
    c.dock.forEach(function(p){var d=Math.hypot(p.x-tx,p.y-ty);if(d<bd){bd=d;best=p}});
    if(!best||bd>10)return emMsg(c,'Aproxime os garfos do palete.');
    if(emEixo(a)>.55)return emMsg(c,'Palete torto: alinhe os garfos.');
    c.dock.splice(c.dock.indexOf(best),1);c.carry={l:best.l};emMsg(c,'Palete '+best.l+' no garfo. Leve ao corredor '+best.l+'.',2);
    c.spawnT=.8;
    return;
  }
  var b=EM.bays.filter(function(q){return q.l===c.carry.l})[0],d=Math.hypot(b.x-tx,b.y-ty),ad=emDif(a,b.a);
  var dx=tx-b.x,dy=ty-b.y,prof=b.a===0?Math.abs(dy):Math.abs(dx),lat=b.a===0?Math.abs(dx):Math.abs(dy);
  if(prof<=13&&lat<=14&&ad<=.55){
    c.full[b.l]=true;c.done++;
    if(d<=5&&ad<=.2){c.perf++;emMsg(c,'Encaixe perfeito!',1.4)}else emMsg(c,'Guardado no '+b.l+'.',1.2);
    c.carry=null;
    for(var i=0;i<8;i++)c.fx.push({x:b.x,y:b.y,vx:(Math.random()-.5)*50,vy:-15-Math.random()*25,l:.5,col:'#f0e4c0'});
    if(c.done>=EM.total){c.fim='ok';c.fimT=0}
    return;
  }
  var perto=EM.bays.filter(function(q){return Math.hypot(q.x-tx,q.y-ty)<=12})[0];
  if(perto&&perto.l!==c.carry.l){c.erros++;return emMsg(c,'Esse é o '+perto.l+'. O palete é do '+c.carry.l+'.',1.8)}
  if(perto)return emMsg(c,'Desalinhado: encare a estante de frente.',1.6);
  emMsg(c,'Aqui não é lugar de palete.',1.2);
}
function emTeclas(){
  var K=keys,T2=touch;
  return{u:!!(K.ArrowUp||K.w||K.W||T2.u),d:!!(K.ArrowDown||K.s||K.S||T2.d),l:!!(K.ArrowLeft||K.a||K.A||T2.l),r:!!(K.ArrowRight||K.d||K.D||T2.r)};
}
function emStep(dt){
  mg.t+=dt;
  if(mg.st==='intro'){return}
  var c=mg.c;if(!c)return;
  if(c.fim){c.fimT+=dt;if(c.fimT>2.2)emFinaliza();return}
  c.t+=dt;if(c.cd>0)c.cd-=dt;if(c.mt>0)c.mt-=dt;
  var k=emTeclas(),tor=emTor(),vmax=c.carry?32:44,vre=c.carry?28:36;
  // aceleração
  if(k.u&&!k.d)c.v=Math.min(vmax,c.v+150*dt);
  else if(k.d&&!k.u)c.v=Math.max(-vre,c.v-150*dt);
  else c.v-=Math.sign(c.v)*Math.min(Math.abs(c.v),90*dt);
  // direção (e o volante fugindo quando está bêbado)
  var st=(k.r?1:0)-(k.l?1:0),rate=st*1.9*Math.min(1,.4+Math.abs(c.v)/vmax*.6),dr=(Math.sin(c.t*2.3)+Math.sin(c.t*3.7+1))*.2*tor*(.3+Math.abs(c.v)/vmax);
  // ajuda de mira: perto do corredor certo, com o palete quase de frente, o volante se endireita sozinho
  if(c.carry&&Math.abs(c.v)<26&&!st){
    var bb=EM.bays.filter(function(q){return q.l===c.carry.l})[0],px=c.x+Math.sin(c.a)*18,py=c.y-Math.cos(c.a)*18;
    if(Math.hypot(bb.x-px,bb.y-py)<46){var er=emDif(bb.a,c.a);if(er>.02&&er<.75){var sg=((bb.a-c.a+Math.PI*3)%(Math.PI*2))-Math.PI;c.a+=Math.sign(sg)*Math.min(er,1.1*dt)*(1-tor)}}
  }
  var na=c.a+(rate+dr)*dt,preso=emBloq(c,c.x,c.y,c.a);
  if(!emBloq(c,c.x,c.y,na))c.a=na;
  else if(!preso||Math.abs(na-c.a)>0){ // encostado: gira empurrando um pouco para trás ou para a frente
    var sa=Math.sin(c.a),ca=Math.cos(c.a),ok=false;
    [[-1.6,0],[1.6,0],[-3,0],[3,0]].forEach(function(d){if(ok)return;var ex=c.x+sa*d[0],ey=c.y-ca*d[0];if(!emBloq(c,ex,ey,na)){c.x=ex;c.y=ey;c.a=na;ok=true}});
  }
  // movimento
  var nx=c.x+Math.sin(c.a)*c.v*dt,ny=c.y-Math.cos(c.a)*c.v*dt,bl=emBloq(c,nx,ny,c.a);
  if(bl&&bl!=='conf'&&emBloq(c,c.x,c.y,c.a)&&c.v<0)bl=null; // já encostado e dando ré: deixa sair
  if(!bl){c.x=nx;c.y=ny;if(Math.abs(c.v)>8){var tr=c.trail=c.trail||[];if(!tr.length||Math.hypot(tr[tr.length-1].x-c.x,tr[tr.length-1].y-c.y)>3){tr.push({x:c.x,y:c.y,a:c.a});if(tr.length>70)tr.shift()}}}
  else{
    if(Math.abs(c.v)>(bl==='conf'?8:14))emDano(c,bl==='conf'?3:1,bl);
    c.v=-c.v*.25;
    if(bl!=='conf'&&!emBloq(c,c.x-Math.sin(c.a)*Math.sign(c.v||1)*0,c.y,c.a)){}
  }
  // conferente que anda pelo corredor
  var w=c.w;
  if(w.pause>0)w.pause-=dt;
  else{
    // o conferente olha antes de andar: se a empilhadeira estaria no caminho, ele espera
    var nxw=w.x+w.dir*(20*dt+7),bloq=emPts(c,c.x,c.y,c.a,!!c.carry).some(function(p){return p.x>nxw-5&&p.x<nxw+5&&p.y>EM.wy-12&&p.y<EM.wy+5});
    if(bloq)w.pause=.25;
    else{w.x+=w.dir*20*dt;if(w.x>190){w.x=190;w.dir=-1;w.pause=1}if(w.x<34){w.x=34;w.dir=1;w.pause=1}if(Math.random()<.4*dt)w.pause=1.2}
  }
  // paletes chegando no recebimento
  if(c.dock.length<2&&c.queue.length){
    c.spawnT-=dt;
    if(c.spawnT<=0){
      var livres=EM.spots.filter(function(s){return !c.dock.some(function(p){return p.x===s[0]})&&Math.hypot(c.x-s[0],c.y-s[1])>26});
      if(livres.length){var sp=livres[Math.floor(Math.random()*livres.length)];c.dock.push({x:sp[0],y:sp[1],l:c.queue.shift()})}
      else c.spawnT=.5;
    }
  }
  c.fx.forEach(function(p){p.l-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=80*dt});c.fx=c.fx.filter(function(p){return p.l>0});
  if(c.t>EM.dur&&!c.fim){c.fim='tempo';c.fimT=0;emMsg(c,'Acabou o expediente!',3)}
}
function emFinaliza(){
  var c=mg.c,fim=c.fim,q=NT.empSeq||0,n=c.done;
  var ok=fim!=='demitido'&&n>=5&&c.danos<=2,meio=fim!=='demitido'&&!ok&&n>=3&&c.danos<=2,base=window.empPaga(),pay=fim==='demitido'?0:(ok?base:(meio?Math.round(base/2):0));
  var seg=Math.round(EM.hDur*PERIOD/12);
  for(var i=0;i<seg;i++){P.L=Math.max(0,P.L-PACE.L*suave());P.F=Math.max(0,P.F-(P.L<=0?PACE.F0:P.L>35?PACE.Fn:PACE.Fh));clock+=1}
  money+=pay;if(pay>0)honraAdd(5); // trabalho honesto: +5 de honra quando o turno rende
  if(ok)NT.empSeq=q+1;else NT.empSeq=q>=6?3:0;
  var perf=c.perf,danos=c.danos;
  mg={on:false};mgLimpa();
  var L=[];
  if(fim==='demitido'&&danos>=3&&n<EM.total&&c.msg.indexOf('Atropelou')<0)L.push(['Orlando','Chega. Você amassou o armazém inteiro. Vai embora, hoje não rende nada.']);
  else if(fim==='demitido')L.push(['Orlando','Você atropelou o conferente! Fora da minha empilhadeira. Hoje não rende nada.']);
  else if(ok)L.push(['Orlando','Serviço limpo. Paletes no lugar e nada amassado.']);
  else if(meio)L.push(['Orlando','Faltou palete e sobrou susto, mas deu para segurar o dia.']);
  else L.push(['Orlando','Assim não dá. Metade do recebimento ficou para amanhã.']);
  if(fim!=='demitido'){
    L.push(['Orlando','Guardados: '+n+' de '+EM.total+' · Batidas: '+danos+' · Encaixes perfeitos: '+perf+'.']);
    L.push(['Orlando',pay>0?'Toma: '+fm(pay)+'.':'Hoje não rende nada.']);
    if(ok&&NT.empSeq===3)L.push(['Orlando','Três turnos bons seguidos. Agora pago '+fm(EM.base[1])+' por turno.']);
    else if(ok&&NT.empSeq===6)L.push(['Orlando','Mais três. Daqui para a frente, '+fm(EM.base[2])+' por turno.']);
    else if(!ok&&q>=3)L.push(['Orlando','O valor volta para '+fm(window.empPaga())+', mas dá para recuperar.']);
  }
  talk(L);
}
// ---------------- desenho ----------------
// ---- arte: mesmo acabamento dos interiores do jogo (concreto rachado, chapa ondulada, prateleiras azuis e laranja) ----
function emHs(a,b){return rhs(a|0,b|0)}
function emPalete(x,y,l,alt){ // palete de sacas de grão visto de cima e um pouco de frente (x,y = centro)
  R('#00000045',x-7,y+7,17,3);
  R('#3a2a18',x-8,y+4,16,4);R('#6a4a2c',x-8,y+4,16,3);R('#8a6642',x-8,y+4,16,1);for(var k=-6;k<8;k+=5)R('#3a2a18',x+k,y+4,2,3); // vão do palete
  R('#1e1810',x-9,y-7,18,12);R('#d8c8a0',x-8,y-6,16,10);R('#f0e4c0',x-8,y-6,16,2);R('#b8a470',x-8,y+2,16,2);
  R('#a89458',x-1,y-6,2,10);R('#a89458',x-8,y-2,16,1);
  for(var i=0;i<3;i++)R('#c8b078',x-6+i*5,y-4+((i+1)%2),3,1); // costuras das sacas
  R('#fffaf0',x-3,y-4,7,6);R('#2a2a30',x-3,y-4,7,1);R('#2a2a30',x-3,y+1,7,1);R('#2a2a30',x-3,y-4,1,6);R('#2a2a30',x+3,y-4,1,6);
  R('#6a8a5a',x-6,y-5,2,2);
  mgTx(l,x,y+1,'#a8323e','center',7);
}
function emPiso(){
  R('#2c2e32',0,0,240,176);
  // concreto em placas grandes, com juntas, manchas, rachaduras e marcas de pneu
  for(var sy=44,r=0;sy<176;sy+=30,r++)for(var sx=-((r%2)*20);sx<240;sx+=40){
    var q=emHs(sx+7,sy+3),c=q<.3?'#53565a':q<.7?'#585b5f':'#5d6064',x0=Math.max(0,sx),x1=Math.min(240,sx+40);
    R(c,x0,sy,x1-x0,30);R('#6a6d71',x0,sy,x1-x0,1);if(sx>=0)R('#6a6d71',sx,sy,1,30);R('#3e4044',x0,sy+29,x1-x0,1);if(sx+39<240)R('#3e4044',sx+39,sy,1,30);
  }
  for(var i=0;i<420;i++){var px=(emHs(i,1)*240)|0,py=44+((emHs(i,2)*132)|0);R(emHs(i,3)>.5?'#64676b':'#4a4c50',px,py,1+((emHs(i,4)*2)|0),1)}
  [[30,110,24,14],[150,126,30,10],[96,62,18,10],[200,100,16,12]].forEach(function(o,j){ // manchas de óleo
    g.globalAlpha=.28;R('#14120e',o[0],o[1],o[2],o[3]);R('#14120e',o[0]+3,o[1]-2,o[2]-6,o[3]+4);g.globalAlpha=.4;R('#1a1814',o[0]+4,o[1]+3,o[2]-9,o[3]-6);g.globalAlpha=1});
  [[20,92,10],[210,64,8],[132,112,9],[70,140,7]].forEach(function(o,j){ // rachaduras
    var x=o[0],y=o[1];for(var k=0;k<o[2];k++){R('#2e3034',x,y,2,1);x+=1+((emHs(j,k)*3)|0)-0;y+=((emHs(j,k+9)*3)|0)-1}});
  // faixa de pedestres do conferente (y 74..86), com hachura amarela e preta
  for(var x=30;x<198;x+=6){R('#2a2a2e',x,98,3,2);R('#2a2a2e',x,108,3,2)}
  for(var x=30;x<198;x+=12)R('#e8c14a',x,98,6,1),R('#e8c14a',x+6,109,6,1);
  g.globalAlpha=.1;R('#e8c14a',28,100,172,8);g.globalAlpha=1;
  // zona de recebimento
  g.globalAlpha=.16;R('#e8c14a',12,130,216,30);g.globalAlpha=1;
  for(var x=12;x<228;x+=6)R(Math.floor(x/6)%2?'#e8c14a':'#1a1a1e',x,129,6,2);
  for(var x=12;x<228;x+=6)R(Math.floor(x/6)%2?'#e8c14a':'#1a1a1e',x,159,6,2);
  EM.spots.forEach(function(s){var x=s[0],y=s[1];
    [[-11,-9],[8,-9],[-11,8],[8,8]].forEach(function(p){R('#e8c14a',x+p[0],y+p[1],4,1);R('#e8c14a',x+p[0]+(p[0]<0?0:3),y+p[1]+(p[1]<0?0:-2),1,3)});
    R('#2a2a2e',x-3,y+11,7,1)});
  // setas de sentido no chão
  [[110,110],[130,110]].forEach(function(p){R('#d8d0a0',p[0],p[1],1,6);R('#d8d0a0',p[0]-2,p[1]+1,5,1);R('#d8d0a0',p[0]-1,p[1],3,1)});
}
function emParede(){
  // parede do fundo: chapa ondulada com rodapé, vigas e equipamentos
  R('#3a3e46',0,0,240,44);
  for(var x=0;x<240;x++)R(x%4<2?'#464a52':'#3e424a',x,0,1,38);
  for(var x=0;x<240;x+=4)R('#585c64',x,0,1,38);
  R('#2a2c32',0,0,240,3);R('#5a5e66',0,3,240,1);R('#2a2c32',0,18,240,2);R('#565a62',0,20,240,1);
  for(var x=4;x<240;x+=12){R('#2a2c32',x,18,1,2)}
  R('#2e3036',0,36,240,8);R('#6a6e76',0,36,240,1);R('#1a1c20',0,43,240,1);for(var x=0;x<240;x+=20)R('#25272c',x,37,1,6);
  // lateral e fundo
  for(var y=44;y<176;y++){R('#34373d',0,y,12,1);R('#34373d',228,y,12,1)}
  for(var y=44;y<176;y+=4){R('#43464c',0,y,12,1);R('#43464c',228,y,12,1)}
  R('#6a6e76',12,44,1,116);R('#1a1c20',11,44,1,116);R('#6a6e76',227,44,1,116);R('#1a1c20',228,44,1,116);
  R('#1e2024',0,160,240,16);R('#3a3e46',0,160,240,1);for(var x=0;x<240;x+=4)R('#2a2c32',x,161,2,15);
  // equipamentos na parede
  // quadro de avisos
  R('#14161a',6,8,32,20);R('#c8c2b0',7,9,30,18);R('#2a4a8a',7,9,30,3);R('#e8e0d0',9,14,12,1);R('#e8e0d0',9,17,18,1);R('#a8323e',9,20,10,1);R('#e8e0d0',9,23,14,1);R('#e8c14a',29,14,6,6);R('#8a8478',29,14,6,1);
  // relógio
  R('#14161a',82,6,16,16);R('#e8e0d0',83,7,14,14);R('#f6f0e0',84,8,12,2);R('#2a2a30',89,9,1,6);R('#2a2a30',89,14,4,1);R('#a8323e',89,14,1,1);
  // extintor
  R('#14161a',141,10,8,20);R('#c8302a',142,12,6,16);R('#e8584a',142,12,2,16);R('#2a2a30',143,9,4,3);R('#e8e0d0',142,18,6,4);
  // painel elétrico
  R('#14161a',154,8,18,22);R('#5a5e66',155,9,16,20);R('#7a7e86',155,9,16,1);R('#2a2c32',157,12,12,6);R('#3fbf6a',158,14,2,2);R('#e8c14a',162,14,2,2);R('#c8302a',166,14,2,2);R('#2a2c32',157,21,12,5);
  // porta de enrolar fechada e lanterna giratória
  R('#14161a',199,6,34,30);R('#3a3e48',200,7,32,28);for(var y=8;y<35;y+=3){R('#4a4e58',200,y,32,2);R('#2a2c32',200,y+2,32,1)}R('#e8c14a',200,31,32,2);for(var x=200;x<232;x+=4)R('#1a1a1e',x,31,2,2);
  R('#c8302a',214,3,4,3);
  // placa "ARMAZÉM"
  R('#14161a',104,14,32,14);R('#e8c14a',105,15,30,12);R('#8a6a22',105,15,30,1);R('#8a6a22',105,26,30,1);
  R('#a8741e',119,18,2,7);for(var k=0;k<3;k++){R('#c4902c',117,k*2+19,2,2);R('#c4902c',121,k*2+18,2,2)}
}
function emRack(b){
  var x0=Math.round(b.x-b.w/2),y0=Math.round(b.y-b.h/2);
  if(b.a===0){ // prateleira de frente, encostada na parede: compartimento de cima com caixas e o vão de baixo
    R('#00000040',x0-3,y0+b.h+1,b.w+8,3);
    R('#14161a',x0-4,24,b.w+8,y0+b.h-22);
    R('#1b1d22',x0,y0,b.w,b.h);R('#2e3036',x0,y0,b.w,2);R('#10121a',x0,y0+b.h-1,b.w,1);
    for(var k=0;k<4;k++){var bx=x0+1+k*7,c=['#b89a64','#a8845a','#c8a870','#9a7a50'][k];R('#14100c',bx,26,7,15);R(c,bx,27,6,14);R('#e0c890',bx,27,6,2);R('#7a5a38',bx+3,27,1,14)}
    R('#2a4f8a',x0-4,24,4,y0+b.h-22);R('#4a74b8',x0-4,24,1,y0+b.h-22);R('#2a4f8a',x0+b.w,24,4,y0+b.h-22);R('#1a3466',x0+b.w+3,24,1,y0+b.h-22);
    R('#d8782a',x0-4,43,b.w+8,3);R('#f0a050',x0-4,43,b.w+8,1);R('#a85a1a',x0-4,45,b.w+8,1);
    R('#d8782a',x0-4,y0+b.h,b.w+8,3);R('#f0a050',x0-4,y0+b.h,b.w+8,1);R('#a85a1a',x0-4,y0+b.h+2,b.w+8,1);
  }else{ // prateleira de lado, na parede lateral
    R('#00000040',x0+(b.a<0?b.w:-2),y0+2,3,b.h);
    R('#14161a',x0-1,y0-1,b.w+2,b.h+2);R('#1b1d22',x0+1,y0+1,b.w-2,b.h-2);
    R('#2a4f8a',x0,y0,b.w,2);R('#2a4f8a',x0,y0+b.h-2,b.w,2);R('#4a74b8',x0,y0,b.w,1);
    R('#d8782a',x0,y0+(b.h/2|0)-1,b.w,2);R('#f0a050',x0,y0+(b.h/2|0)-1,b.w,1);
    R('#d8782a',b.a<0?x0+b.w-2:x0,y0,2,b.h);R('#f0a050',b.a<0?x0+b.w-2:x0,y0,1,b.h);
  }
}
function emLampada(x){
  R('#14161a',x-1,0,2,12);R('#2a2c32',x-5,10,10,3);R('#ffe9a0',x-4,13,8,2);R('#fff6d0',x-2,13,4,1);
}
function emBake(){
  g.setTransform(1,0,0,1,0,0);VX0=-4;VX1=246;VY0=-4;VY1=180;
  emPiso();emParede();
  EM.bays.forEach(emRack);
  // luz das lâmpadas no piso e nas prateleiras
  [60,120,180].forEach(function(lx){
    for(var k=0;k<5;k++){g.globalAlpha=.045;g.fillStyle='#ffe9a0';g.beginPath();g.ellipse(lx,100,70-k*10,46-k*7,0,0,Math.PI*2);g.fill()}
    g.globalAlpha=1;emLampada(lx);
  });
  // cantos escuros
  var gr=g.createRadialGradient(120,100,60,120,100,150);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.42)');g.fillStyle=gr;g.fillRect(0,0,240,176);
  EM.bg=g.getImageData(0,0,240,176);
}
function emColuna(o){ // coluna de concreto em perspectiva: base 8x8 no chão, corpo alto
  var x=o[0],y=o[1];
  R('#00000045',x+1,y+6,12,4);
  R('#14161a',x-1,y-17,10,26);R('#8a8e96',x,y-16,8,24);R('#b4b8c0',x,y-16,2,24);R('#5a5e66',x+6,y-16,2,24);R('#a8acb4',x,y-17,8,2);
  for(var k=0;k<24;k+=6)R('#7a7e86',x,y-12+k,8,1);
  for(var k=0;k<8;k+=2){R('#e8c14a',x+k,y+2,1,6);R('#1a1a1e',x+k+1,y+2,1,6)} // faixa de aviso
  R('#14161a',x,y+8,8,1);
}
function emCaixas(o){ // pilha de duas caixas de papelão grandes
  var x=o[0],y=o[1],w=o[2];
  R('#00000045',x+1,y+10,w+2,3);
  R('#14100c',x-1,y-12,w+2,24);
  R('#b89a64',x,y,w,12);R('#d8bc84',x,y,w,3);R('#8a6a40',x,y+10,w,2);R('#7a5a38',x+(w/2|0),y,1,12);R('#e8e0d0',x+2,y+5,5,4);R('#a8323e',x+3,y+6,3,1);
  R('#a8845a',x+1,y-11,w-2,11);R('#c8a870',x+1,y-11,w-2,3);R('#7a5a38',x+(w/2|0),y-11,1,11);R('#6a8aa0',x+3,y-6,4,3);
}
function emConferente(c,T){
  var w=c.w,x=Math.round(w.x),y=EM.wy,mv=w.pause<=0,bob=mv?Math.floor(T*5)%2:0;
  R('#00000045',x-6,y,13,3);
  person(x,y,{h:'#2a1e14',s:'#c9a07a',b:'#e8872b',l:'#2a2f3a'},bob,w.dir<0&&false);
  R('#f0b04a',x-4,y-8,8,1);R('#f6e8b0',x-4,y-6,8,1); // colete reflexivo
  R('#e8c14a',x-5,y-15,10,3);R('#f6d870',x-4,y-15,6,1);R('#e8c14a',x-6,y-12,12,1); // capacete
  R('#c8ccd0',x+(w.dir>0?5:-8),y-6,3,4);R('#8a6a3a',x+(w.dir>0?5:-8),y-6,3,1); // prancheta
  if(Math.hypot(c.x-w.x,c.y-y)<36&&Math.floor(T*6)%2){R('#14161a',x-3,y-24,7,9);R('#ffd84a',x-2,y-23,5,7);mgTx('!',x,y-17,'#a8323e','center',8)}
}
function emEmpilhadeira(c,T){
  var fx=Math.round(c.x),fy=Math.round(c.y);
  g.save();g.translate(fx,fy);g.rotate(c.a);
  function f(col,x,y,w,h){g.fillStyle=col;g.fillRect(x,y,w,h)}
  g.globalAlpha=.38;f('#000',-6,-8,16,19);g.globalAlpha=1; // sombra
  // rodas com banda de rodagem
  [[-8,-8,3,7],[5,-8,3,7],[-8,3,3,6],[5,3,3,6]].forEach(function(w){f('#0e0e12',w[0]-1,w[1]-1,w[2]+2,w[3]+2);f('#2a2a30',w[0],w[1],w[2],w[3]);for(var k=0;k<w[3];k+=2)f('#4a4a52',w[0],w[1]+k,w[2],1)});
  // contrapeso traseiro com faixas
  f('#2a1c08',-7,0,14,10);f('#c8842a',-6,1,12,8);f('#e8a82a',-6,1,12,5);f('#f6c850',-6,1,12,1);
  for(var k=-6;k<6;k+=3){f('#1a1a1e',k,7,2,2)}
  // carroceria e capô
  f('#2a1c08',-6,-6,12,9);f('#e8a82a',-5,-5,10,7);f('#f6c850',-5,-5,10,2);f('#b8801c',-5,0,10,1);
  // motorista: ombros, cabeça e capacete
  f('#3a5a8a',-3,-2,6,3);f('#c9a07a',-2,-4,4,3);f('#f0c030',-3,-5,6,3);f('#fff0a0',-2,-5,3,1);
  // volante e rollbar
  f('#1a1a1e',-2,-6,4,1);
  f('#3a3a42',-6,-6,1,12);f('#3a3a42',5,-6,1,12);f('#2a2a30',-6,5,12,1);f('#5a5a62',-6,-6,1,1);f('#5a5a62',5,-6,1,1);
  // lanterna giratória
  var on=Math.floor(T*6)%2===0;f('#2a1c08',-1,6,3,3);f(on?'#ff8a2a':'#8a3a10',0,7,1,1);
  // mastro e carro dos garfos
  f('#3a3e46',-6,-12,2,8);f('#3a3e46',4,-12,2,8);f('#6a6e76',-6,-12,1,8);f('#6a6e76',4,-12,1,8);
  f('#8a8e96',-6,-10,12,2);f('#b4b8c0',-6,-10,12,1);f('#1a1a1e',-1,-12,2,4);
  // garfos
  f('#4a4e56',-4,-18,3,10);f('#8a8e96',-4,-18,2,10);f('#b4b8c0',-4,-18,1,10);f('#4a4e56',1,-18,3,10);f('#8a8e96',1,-18,2,10);f('#b4b8c0',1,-18,1,10);
  if(c.carry){
    f('#1e1810',-9,-27,18,18);f('#3a2a18',-8,-26,16,16);f('#6a4a2c',-8,-26,16,3);f('#6a4a2c',-8,-19,16,2);f('#6a4a2c',-8,-12,16,2);f('#8a6642',-8,-26,16,1);
    f('#d8c8a0',-7,-24,14,12);f('#f0e4c0',-7,-24,14,2);f('#b8a470',-7,-14,14,2);f('#a89458',-1,-24,2,12);f('#a89458',-7,-19,14,2);
    f('#fffaf0',-3,-22,7,6);f('#a8323e',-1,-20,3,2);
  }
  g.restore();
  // farol da lanterna
  if(on){g.globalAlpha=.25;R('#ff8a2a',fx-3+Math.round(Math.sin(c.a+Math.PI)*7),fy-3-Math.round(Math.cos(c.a+Math.PI)*7),7,7);g.globalAlpha=1}
}
function emBox(x,y,w,h,borda){R('#e8e0d0',x-2,y-2,w+4,h+4);R('#0d0b10',x-1,y-1,w+2,h+2);R('#3a3f7a',x,y,w,h);R('#10122a',x+1,y+1,w-2,h-2)}
function emDraw(){
  g.setTransform(1,0,0,1,0,0);VX0=-4;VX1=246;VY0=-4;VY1=180;
  var c=mg.c,T=typeof t==='number'?t:0;
  if(!EM.bg)emBake();
  g.putImageData(EM.bg,0,0);
  // marcas de pneu
  if(c&&c.trail){c.trail.forEach(function(p,i){g.globalAlpha=.22*(i/c.trail.length);var px=Math.cos(p.a)*4,py=Math.sin(p.a)*4;R('#14120e',Math.round(p.x+px),Math.round(p.y+py),2,2);R('#14120e',Math.round(p.x-px),Math.round(p.y-py),2,2)});g.globalAlpha=1}
  // paletes no chão do recebimento e nas estantes
  if(c){c.dock.forEach(function(p){emPalete(p.x,p.y,p.l)});
    EM.bays.forEach(function(b){
      var alvo=c.carry&&c.carry.l===b.l,blink=alvo&&Math.floor(T*4)%2===0,x0=Math.round(b.x-b.w/2),y0=Math.round(b.y-b.h/2),usada=!c.queue.concat(c.dock.map(function(p){return p.l}),c.carry?[c.carry.l]:[],Object.keys(c.full)).some(function(l){return l===b.l});
      if(c.full[b.l])emPalete(b.x,b.y,b.l);else mgTx(b.l,b.x,b.y+3,usada?'#4a4e56':alvo?'#ffe08a':'#c9c2b0','center',7);
      if(blink){var m=1;R('#ffd84a',x0-m,y0-m,b.w+2*m,1);R('#ffd84a',x0-m,y0+b.h,b.w+2*m,1);R('#ffd84a',x0-m,y0-m,1,b.h+2*m);R('#ffd84a',x0+b.w,y0-m,1,b.h+2*m);g.globalAlpha=.2;R('#ffd84a',x0,y0,b.w,b.h);g.globalAlpha=1}
    })}
  // objetos altos e pessoas, de trás para a frente
  var L=[{y:74,f:function(){emColuna(EM.fixos[0])}},{y:74,f:function(){emColuna(EM.fixos[1])}}];
  if(c){L.push({y:EM.wy,f:function(){emConferente(c,T)}});L.push({y:c.y+8,f:function(){emEmpilhadeira(c,T)}})}
  L.sort(function(a,b){return a.y-b.y}).forEach(function(o){o.f()});
  if(c)c.fx.forEach(function(p){R(p.col,Math.round(p.x),Math.round(p.y),2,2)});
  // painel do topo, fino, sobre a parede
  if(c){
    var rest=Math.max(0,Math.ceil(EM.dur-c.t)),mm=Math.floor(rest/60),ss=rest%60;
    g.globalAlpha=.78;R('#06050a',0,0,240,14);g.globalAlpha=1;R('#c9a24a',0,14,240,1);
    mgTx('Paletes '+c.done+'/'+EM.total,6,10,'#9ac8a0','left',7);
    var alvo=c.carry?'Leve ao corredor '+c.carry.l:(c.queue.length||c.dock.length?'Pegue um palete':'');
    mgTx(alvo,120,10,'#e8c14a','center',7);
    var dn='';for(var i=0;i<3;i++)dn+=i<c.danos?'● ':'○ ';
    mgTx(dn+' '+mm+':'+(ss<10?'0':'')+ss,234,10,rest<20||c.danos>=2?'#ff8a7a':'#e8e0d0','right',7);
    if(c.mt>0){emBox(24,162,192,13);mgTx(c.msg,120,172,'#ffd0a0','center',7)}
    else mgTx('▲ acelera · ▼ ré · ◀ ▶ gira · E: pegar/soltar',120,171,'#8a8e96','center',6);
  }
  if(mg.st==='intro'){
    g.globalAlpha=.55;R('#000',0,0,240,176);g.globalAlpha=1;
    emBox(22,44,196,100);
    mgTx('EMPILHADEIRA',120,62,'#e8c14a','center',10);
    mgTx('Leve cada palete do recebimento ao corredor da mesma letra.',120,78,'#e8e0d0','center',6);
    mgTx('Alinhe os garfos antes de pegar ou soltar (E).',120,89,'#e8e0d0','center',6);
    mgTx('Cuidado com colunas, estantes e o conferente.',120,100,'#e8e0d0','center',6);
    mgTx('3 batidas ou um atropelamento e você está na rua.',120,111,'#ff9a8a','center',6);
    mgTx(Math.floor(T*2)%2?'E: começar':'',120,132,'#e8c14a','center',8);
  }
  if(c&&c.fim){
    g.globalAlpha=.55;R('#000',0,66,240,44);g.globalAlpha=1;
    mgTx(c.fim==='ok'?'Tudo guardado!':c.fim==='tempo'?'Fim do expediente':'Você foi mandado embora',120,94,c.fim==='ok'?'#9ac8a0':'#ff9a8a','center',10);
  }
}
MINI.EMBLOQ=emBloq;MINI.EM=EM;
MINI.jogos.empilha={act:emAct,step:emStep,draw:emDraw};
})();
