// SERVIÇO DE LAVOURA (Fazenda do Celeiro): um NPC fica no portão da fazenda quando há serviço (de 7 em 7 dias, das 7h às 15h).
// Minigame de trator: plante e regue uma lavoura grande antes do tempo acabar. Precisa do diploma de Ofícios.
// Dificuldades: tempo, tanque de água e caixa de sementes pequenos (reabastecer no poço e na caixa), pedras e tocos,
// lama que segura o trator, vacas atravessando o campo, corvos que comem sementes e o volante fugindo quando se está bêbado.
(function(){
'use strict';
var LAV={dur:210,meta:.9,paga:20000,hDur:3,semana:7,agua:60,sem:80,
  W:400,H:288,FX:40,FY:44,COLS:20,ROWS:12,CS:16,vel:62,
  poco:[18,96],caixa:[18,200],raio:26,
  ini:7,fim:15,nome:'Hélio',gx:652,gy:382};
var NOME=LAV.nome;

// ---------------- disponibilidade e NPC da entrada ----------------
function disp(){return NT.lavDia==null||day()-NT.lavDia>=LAV.semana}
function aberto(){return sc==='rural'&&disp()&&hora()>=LAV.ini&&hora()<LAV.fim&&!P.dead}
window.lavDisponivel=disp;
window.lavDias=function(){return NT.lavDia==null?0:Math.max(0,LAV.semana-(day()-NT.lavDia))};

function npcDesenha(){
  if(!aberto())return;
  var x=LAV.gx,y=LAV.gy,bob=Math.floor(t*1.2)%2;
  if(x<VX0-12||x>VX1+12||y<VY0-4||y>VY1+30)return;
  R('#00000040',x-6,y,12,2);
  if(typeof person==='function')person(x,y,{h:'#3a2a1a',s:'#c08a5a',b:'#5a7a9a',l:'#3a3a40'},bob);
  R('#d8b860',x-6,y-17,12,2);R('#e8cc78',x-4,y-20,8,3);R('#a88a3a',x-4,y-18,8,1);       // chapéu de palha
  R('#c8ccd0',x+5,y-9+bob,3,5);R('#8a6a3a',x+5,y-9+bob,3,1);                            // prancheta
}
var d0=window.SUBDRAW&&window.SUBDRAW.rural;
if(d0)window.SUBDRAW.rural=function(){var r=d0.apply(this,arguments);try{npcDesenha()}catch(e){}return r};
var obs={x:LAV.gx,y:LAV.gy,my:-26,r:20,hide:function(){return !aberto()},f:function(){fala()}};
OBS.rural.push(obs);

var modo='ini',ptxt='';
function escolha(m,t0){modo=m;ptxt=t0||'';bagMode='lav';bagOpen=true;$('bag').hidden=false;$('mm').hidden=true;ui=true;render()}
function fecha(){bagOpen=false;$('bag').hidden=true;$('mm').hidden=true;ui=false}
function render(){
  var h='<div class="it"><b>'+NOME+'</b><span>"'+ptxt+'"</span></div>';
  if(modo==='ini')h+='<div class="it"><button class="b" data-j="lav_conv">Conversar</button><button class="b" data-j="lav_job">Pedir trabalho</button><button class="b" data-x="1">Sair</button></div>';
  else h+='<div class="it"><button class="b" data-j="lav_go">Começar o serviço</button><button class="b" data-x="1">Agora não</button></div>';
  $('bag').innerHTML=h;
}
EXTR.lav=render;
var CONV=['Lavoura boa é a que se cuida todo dia. Quem planta e esquece, colhe mato.','Corvo é esperto. Se ele vê a semente descoberta, não perdoa.','Esse trator já passou por três donos. Dos três, eu sou o que menos bateu.','Vaca no meio da lavoura é o pior pesadelo. Ela não sai do lugar por ninguém.','Quando chove forte a lama não deixa nem o trator andar. Aí eu fico em casa tomando café.'],convI=0;
function fala(){
  if(dlg||P.dead)return;
  if(!NT.lavViu){NT.lavViu=1;return talk([[NOME,'Bom dia. Sou o Hélio, cuido das lavouras desta fazenda.'],[NOME,'Quando sobra serviço, eu fico aqui no portão esperando alguém. Costuma ser uma vez por semana.']],function(){escolha('ini','Precisando de algo?')})}
  escolha('ini','Pois não?');
}
EXTH.lav=function(j){
  if(j==='lav_conv'){fecha();escolha('ini',CONV[convI++%CONV.length]);return}
  if(j==='lav_job'){
    fecha();
    if(!docs.diploma){
      lembrar('lav0',NOME,'O Hélio, da Fazenda do Celeiro, só põe gente no trator com o diploma de Ofícios da Construção do SEINAO, a escola do centro. Paga a inscrição, faz as 3 aulas (uma por dia) e volta com o diploma.');
      return talk([['Você','Tem serviço para mim?'],[NOME,'Tem, mas eu não entrego trator para quem não tem diploma de Ofícios. É exigência do seguro.'],[NOME,'No centro tem o SEINAO. Faz o curso de Ofícios da Construção e volta aqui.']]);
    }
    lembrar('lav1',NOME,'Fazenda do Celeiro, serviço de lavoura: dirigir o trator numa lavoura grande e plantar e regar tudo antes de o tempo acabar. Uma vez por semana, paga '+fm(LAV.paga)+'.');
    var L=[['Você','Tem serviço para mim?'],
      [NOME,'Tem. Uma lavoura grande lá nos fundos e eu estou sem ninguém para o trator.'],
      [NOME,'F troca entre plantadeira e regador. Planta tudo e depois rega. Precisa fechar '+Math.round(LAV.meta*100)+'% dos dois em '+Math.floor(LAV.dur/60)+' min e '+(LAV.dur%60)+' s.'],
      [NOME,'O tanque e a caixa de sementes são pequenos: reabastece no poço e na caixa, ali na lateral.'],
      [NOME,'Cuidado com pedra, toco e lama. Vaca atravessando o campo: atropelou, está fora. Corvo também come semente, passa perto que ele sai.'],
      [NOME,'Pago '+fm(LAV.paga)+'. Só tem esse serviço por semana, então não erra.']];
    if(P.L>=80)L.push([NOME,'Esse cheiro de pinga... o volante vai fugir de você. Já avisei.']);
    return talk(L,function(){escolha('go','Topa?')});
  }
  if(j!=='lav_go')return;
  fecha();
  if(!docs.diploma)return say('Sem o diploma de Ofícios não dá para pegar o serviço.',3);
  if(!disp())return say('Hoje não tem serviço.',3);
  if(hora()>=LAV.fim)return say('Já é tarde para começar o serviço.',3);
  iniciar();
};

// ---------------- o minigame ----------------
function iniciar(){
  if(P.dead||mg.on)return;
  NT.lavDia=day(); // o serviço da semana é gasto assim que começa
  mg={on:true,ext:true,tipo:'lavoura',st:'intro',t:0,pv:{}};
  mt=0;$('msg').textContent='';keys.ArrowLeft=keys.ArrowRight=keys.ArrowUp=keys.ArrowDown=false;
}
window.lavIniciar=iniciar;
function cel(c,i,j){return c.g[j*LAV.COLS+i]}
function monta(){
  var C=LAV.COLS,Rw=LAV.ROWS,g_=[],i,j,k;
  for(j=0;j<Rw;j++)for(i=0;i<C;i++)g_.push({p:0,w:0,ok:1});
  var rocks=[],stumps=[],mud=[],usados={};
  function livre(i,j,w,h){for(var a=i;a<i+w;a++)for(var b=j;b<j+h;b++){if(a<0||b<0||a>=C||b>=Rw||usados[a+','+b])return false}return true}
  function marca(i,j,w,h){for(var a=i;a<i+w;a++)for(var b=j;b<j+h;b++)usados[a+','+b]=1}
  function sorteia(w,h,tent){for(var n=0;n<(tent||60);n++){var i=1+Math.floor(Math.random()*(C-2-w)),j=Math.floor(Math.random()*(Rw-h+1));if(livre(i,j,w,h)&&livre(i-1,j-1,w+2,h+2))return [i,j]}return null}
  for(k=0;k<7;k++){var q=sorteia(1,1);if(q){marca(q[0],q[1],1,1);rocks.push({i:q[0],j:q[1]});g_[q[1]*C+q[0]].ok=0}}
  for(k=0;k<3;k++){var q2=sorteia(1,1);if(q2){marca(q2[0],q2[1],1,1);stumps.push({i:q2[0],j:q2[1]});g_[q2[1]*C+q2[0]].ok=0}}
  for(k=0;k<5;k++){var q3=sorteia(2,2);if(q3){marca(q3[0],q3[1],2,2);mud.push({i:q3[0],j:q3[1]})}}
  var cows=[{y:LAV.FY+3*LAV.CS+8,x:LAV.FX+60,dir:1,pause:0,pt:0},{y:LAV.FY+8*LAV.CS+8,x:LAV.FX+250,dir:-1,pause:1.5,pt:0}];
  return {g:g_,rocks:rocks,stumps:stumps,mud:mud,cows:cows,total:g_.filter(function(c){return c.ok}).length};
}
function comeca(){
  var m=monta();
  mg.st='task';mg.t=0;
  mg.c={t:0,x:LAV.FX-14,y:LAV.FY+LAV.ROWS*LAV.CS/2,fx:1,fy:0,modo:0,agua:LAV.agua,sem:LAV.sem,np:0,nw:0,
    g:m.g,rocks:m.rocks,stumps:m.stumps,mud:m.mud,cows:m.cows,total:m.total,crows:[],corvoT:14,danos:0,cd:0,stun:0,
    msg:'',mt:0,fim:null,fimT:0,fx_:[],rod:0,mov:false,fill:0,perdeu:0};
  say_('Pegue as sementes na caixa e comece pela plantadeira (F).',4);
}
function say_(s,t0){var c=mg.c;if(!c)return;c.msg=s;c.mt=t0||2}
function ciclo(){
  var c=mg.c;if(!c||c.fim)return;
  c.modo=(c.modo+1)%3;
  say_(c.modo===1?'Plantadeira ligada.':c.modo===2?'Regador ligado.':'Implemento desligado.',1.6);
}
function act(){
  if(mg.st==='intro'){if(mg.t>.5)comeca();return}
  if(mg.c&&!mg.c.fim)ciclo();
}
addEventListener('keydown',function(ev){
  if(!(mg&&mg.on&&mg.tipo==='lavoura'))return;
  var k=(ev.key||'').toLowerCase();
  if(k==='f'){ev.stopImmediatePropagation();ev.preventDefault();if(!ev.repeat&&mg.st==='task')ciclo()}
  if(ev.key==='Shift')ev.stopImmediatePropagation();
},true);
function teclas(){
  var K=keys,T2=touch;
  return{u:!!(K.ArrowUp||K.w||K.W||T2.u),d:!!(K.ArrowDown||K.s||K.S||T2.d),l:!!(K.ArrowLeft||K.a||K.A||T2.l),r:!!(K.ArrowRight||K.d||K.D||T2.r)};
}
function rectsHit(a,b){return a[0]<b[0]+b[2]&&a[0]+a[2]>b[0]&&a[1]<b[1]+b[3]&&a[1]+a[3]>b[1]}
function caixa(c,x,y){return [x-7,y-6,14,9]}
function obstaculos(c){
  var L=[],CS=LAV.CS;
  c.rocks.forEach(function(o){L.push({r:[LAV.FX+o.i*CS+2,LAV.FY+o.j*CS+3,12,11],n:'pedra'})});
  c.stumps.forEach(function(o){L.push({r:[LAV.FX+o.i*CS+2,LAV.FY+o.j*CS+3,12,11],n:'toco'})});
  return L;
}
function dano(c,why){
  if(c.cd>0)return;
  c.cd=1.2;c.danos++;c.t+=4;c.perdeu+=4;c.stun=.55;
  for(var i=0;i<7;i++)c.fx_.push({x:c.x,y:c.y-4,vx:(Math.random()-.5)*60,vy:-20-Math.random()*30,l:.45,col:'#e8c14a'});
  if(c.danos>=4){c.fim='batidas';c.fimT=0;say_('Quatro batidas: o trator quebrou.',3);return}
  say_('Bateu na '+why+'! -4 s ('+c.danos+'/4)',1.6);
}
function pct(c){return {p:c.total?c.np/c.total:0,w:c.total?c.nw/c.total:0}}
function passo(dt){
  mg.t+=dt;
  if(mg.st==='intro')return;
  var c=mg.c;if(!c)return;
  if(c.fim){c.fimT+=dt;if(c.fimT>2.2)finaliza();return}
  c.t+=dt;if(c.cd>0)c.cd-=dt;if(c.mt>0)c.mt-=dt;
  var k=teclas(),tor=mgTorp(),CS=LAV.CS,ox=(k.r?1:0)-(k.l?1:0),oy=(k.d?1:0)-(k.u?1:0);
  // lama segura o trator
  var emLama=c.mud.some(function(m){var r=[LAV.FX+m.i*CS,LAV.FY+m.j*CS,2*CS,2*CS];return c.x>r[0]&&c.x<r[0]+r[2]&&c.y>r[1]&&c.y<r[1]+r[3]});
  var v=LAV.vel*(emLama?.5:1);if(c.stun>0){c.stun-=dt;v=0}
  var vx=0,vy=0;
  if(ox||oy){var n=Math.hypot(ox,oy);vx=ox/n*v;vy=oy/n*v;c.fx=ox||0;c.fy=oy||0;if(!ox&&!oy)c.fx=1}
  // o trator anda reto; só com torpor acima de 90 o volante foge (força de lado que cresce de 90 a 100)
  var tf=Math.max(0,(P.L-90)/10);
  if((ox||oy)&&tf>0){vx+=Math.sin(c.t*2.3+1)*tf*20;vy+=Math.cos(c.t*1.9)*tf*20}
  var nx=c.x+vx*dt,ny=c.y+vy*dt,obs_=obstaculos(c),hit=null;
  nx=Math.max(8,Math.min(LAV.W-8,nx));ny=Math.max(14,Math.min(LAV.H-6,ny));
  var bx=caixa(c,nx,c.y),by=caixa(c,c.x,ny);
  for(var i=0;i<obs_.length;i++){if(rectsHit(bx,obs_[i].r)){nx=c.x;hit=obs_[i].n}if(rectsHit(by,obs_[i].r)){ny=c.y;hit=obs_[i].n}}
  var d=Math.hypot(nx-c.x,ny-c.y);c.x=nx;c.y=ny;c.mov=d>.02;c.rod+=d;
  if(hit&&(ox||oy))dano(c,hit);
  if(window.tratorAnima)tratorAnima(d,c.mov);
  // reabastecer: perto do poço (água) ou da caixa (sementes); leva um tempinho
  var dp=Math.hypot(c.x-LAV.poco[0],c.y-LAV.poco[1]),dc=Math.hypot(c.x-LAV.caixa[0],c.y-LAV.caixa[1]);
  if(dp<LAV.raio&&c.agua<LAV.agua){c.agua=Math.min(LAV.agua,c.agua+34*dt);if(Math.random()<.5)c.fx_.push({x:LAV.poco[0]+(Math.random()-.5)*8,y:LAV.poco[1],vx:(Math.random()-.5)*20,vy:-25-Math.random()*20,l:.4,col:'#6ab4e4'});if(c.agua>=LAV.agua)say_('Tanque cheio.',1.4)}
  if(dc<LAV.raio&&c.sem<LAV.sem){c.sem=Math.min(LAV.sem,c.sem+34*dt);if(Math.random()<.3)c.fx_.push({x:LAV.caixa[0]+(Math.random()-.5)*8,y:LAV.caixa[1],vx:(Math.random()-.5)*20,vy:-20-Math.random()*15,l:.4,col:'#e8c840'});if(c.sem>=LAV.sem)say_('Caixa de sementes cheia.',1.4)}
  // implemento: um quadrado de 2x2 células logo atrás do trator
  if(c.modo&&c.mov){
    var cx=c.x-c.fx*17,cy=c.y-c.fy*17+(c.fy?0:0),i0=Math.floor((cx-LAV.FX)/CS)-1,j0=Math.floor((cy-LAV.FY)/CS)-1;
    for(var j=j0;j<=j0+2;j++)for(var i=i0;i<=i0+2;i++){
      if(i<0||j<0||i>=LAV.COLS||j>=LAV.ROWS)continue;
      var cc=cel(c,i,j),mx=LAV.FX+i*CS+CS/2,my=LAV.FY+j*CS+CS/2;
      if(!cc.ok||Math.abs(mx-cx)>=CS||Math.abs(my-cy)>=CS)continue;
      if(c.modo===1&&!cc.p){
        if(c.sem<1){if(!c.semAv||c.t-c.semAv>4){c.semAv=c.t;say_('Acabaram as sementes. Caixa ali na lateral.',2.2)}continue}
        c.sem-=1;cc.p=1;c.np++;
      }else if(c.modo===2&&cc.p&&!cc.w){
        if(c.agua<1){if(!c.aguaAv||c.t-c.aguaAv>4){c.aguaAv=c.t;say_('Tanque vazio. Poço ali na lateral.',2.2)}continue}
        c.agua-=1;cc.w=1;c.nw++;
        if(Math.random()<.6)c.fx_.push({x:mx,y:my-2,vx:(Math.random()-.5)*20,vy:-16,l:.3,col:'#6ab4e4'});
      }
    }
  }
  // vacas
  c.cows.forEach(function(w){
    if(w.pause>0){w.pause-=dt}
    else{
      var nxw=w.x+w.dir*(18*dt+9),bloq=Math.abs(c.x-nxw)<15&&Math.abs(c.y-w.y)<14;
      if(bloq)w.pause=.3;
      else{w.x+=w.dir*18*dt;if(w.x>LAV.W-24){w.x=LAV.W-24;w.dir=-1;w.pause=1}if(w.x<24){w.x=24;w.dir=1;w.pause=1}if(Math.random()<.35*dt)w.pause=1.4}
    }
    if(!c.fim&&Math.abs(c.x-w.x)<9&&Math.abs(c.y-4-w.y)<8){c.fim='vaca';c.fimT=0;say_('Atropelou a vaca!',3)}
  });
  // corvos: pousam numa célula plantada e seca; saem se o trator chega perto, senão comem
  c.corvoT-=dt;
  if(c.corvoT<=0&&c.crows.length<2){
    var cand=[];c.g.forEach(function(cc,idx){if(cc.p&&!cc.w&&cc.ok&&!c.crows.some(function(q){return q.idx===idx}))cand.push(idx)});
    if(cand.length){var idx=cand[Math.floor(Math.random()*cand.length)];c.crows.push({idx:idx,t:0});say_('Corvo na plantação! Chegue perto para espantar.',2.2)}
    c.corvoT=7+Math.random()*4;
  }
  c.crows.forEach(function(q){
    q.t+=dt;var i=q.idx%LAV.COLS,j=Math.floor(q.idx/LAV.COLS),qx=LAV.FX+i*CS+CS/2,qy=LAV.FY+j*CS+CS/2;
    if(Math.hypot(c.x-qx,c.y-qy)<28){q.fora=1;for(var f=0;f<4;f++)c.fx_.push({x:qx,y:qy-4,vx:(Math.random()-.5)*50,vy:-30,l:.4,col:'#14141c'})}
    else if(q.t>3.2){var cc=c.g[q.idx];if(cc.p&&!cc.w){cc.p=0;c.np--;say_('O corvo comeu as sementes!',1.8)}q.fora=1}
  });
  c.crows=c.crows.filter(function(q){return !q.fora});
  c.fx_.forEach(function(p){p.l-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=80*dt});c.fx_=c.fx_.filter(function(p){return p.l>0});
  var p=pct(c);
  if(!c.fim&&p.p>=LAV.meta&&p.w>=LAV.meta){c.fim='ok';c.fimT=0}
  else if(!c.fim&&c.t>LAV.dur){c.fim='tempo';c.fimT=0;say_('Acabou o tempo!',3)}
}
function finaliza(){
  var c=mg.c,fim=c.fim,ok=fim==='ok',p=pct(c),pay=ok?LAV.paga:0;
  var seg=Math.round(LAV.hDur*PERIOD/12);
  for(var i=0;i<seg;i++){P.L=Math.max(0,P.L-PACE.L*suave());P.F=Math.max(0,P.F-(P.L<=0?PACE.F0:P.L>35?PACE.Fn:PACE.Fh));clock+=1}
  if(pay>0){money+=pay;honraAdd(5)}
  mg={on:false};if(typeof mgLimpa==='function')mgLimpa();
  var L=[];
  if(fim==='vaca')L.push([NOME,'Você atropelou a vaca! O dono vai querer a minha cabeça. Hoje não rende nada.']);
  else if(fim==='batidas')L.push([NOME,'Você quase desmonta o trator. Chega por hoje, não rende nada.']);
  else if(ok)L.push([NOME,'Lavoura plantada e regada. Serviço de quem entende.']);
  else L.push([NOME,'Acabou o tempo e a lavoura ficou pela metade. Hoje não rende nada.']);
  if(fim!=='vaca'&&fim!=='batidas')L.push([NOME,'Plantado: '+Math.round(p.p*100)+'% · Regado: '+Math.round(p.w*100)+'% (precisava de '+Math.round(LAV.meta*100)+'%).']);
  L.push([NOME,pay>0?'Toma: '+fm(pay)+'. Semana que vem tem mais.':'Semana que vem eu volto, se tiver serviço.']);
  talk(L);
}

// ---------------- desenho ----------------
function Q(col,x,y,w,h){R(col,Math.round(x-CX),Math.round(y-CY),w,h)}
var CX=0,CY=0;
function grama(x0,y0,x1,y1){
  var CS=LAV.CS;
  for(var j=Math.floor(y0/CS);j<=Math.floor(y1/CS);j++)for(var i=Math.floor(x0/CS);i<=Math.floor(x1/CS);i++){
    var h=rhs(i+3,j+7),col=h<.3?'#2e4a24':h<.65?'#34542a':'#3a5c2e';
    Q(col,i*CS,j*CS,CS,CS);
    if(h>.55)Q('#4a7a38',i*CS+((h*97)%11|0),j*CS+((h*53)%9|0),1,2);
    if(h<.2)Q('#274020',i*CS+3,j*CS+8,2,1);
  }
}
function planta(x,y,seco){
  // muda pequena (plantada, seca) ou maior e verde (regada)
  if(seco){Q('#7a5a2a',x+6,y+9,4,2);Q('#9aa04a',x+7,y+6,1,3);Q('#9aa04a',x+8,y+7,2,1)}
  else{Q('#2f7a36',x+7,y+3,2,9);Q('#4aa04a',x+4,y+5,4,2);Q('#4aa04a',x+8,y+3,4,2);Q('#6ac060',x+3,y+8,3,2);Q('#6ac060',x+9,y+7,3,2)}
}
function celula(cc,x,y,T){
  var mol=cc.w;
  Q(mol?'#26170d':'#4a2e1c',x+1,y+1,14,14);
  Q(mol?'#1a0e08':'#3a2314',x+2,y+5,12,1);Q(mol?'#1a0e08':'#3a2314',x+2,y+10,12,1);
  Q(mol?'#38200f':'#6a4428',x+2,y+3,12,1);Q(mol?'#38200f':'#6a4428',x+2,y+8,12,1);Q(mol?'#38200f':'#6a4428',x+2,y+13,12,1);
  if(cc.p)planta(x,y,!cc.w);
}
function rocha(x,y){Q('#00000040',x+1,y+12,13,3);Q('#3a3c42',x+2,y+4,12,10);Q('#6a6d74',x+3,y+4,10,8);Q('#8a8e96',x+4,y+4,6,3);Q('#9aa0a8',x+5,y+5,3,1);Q('#4a4c52',x+3,y+11,10,2)}
function toco(x,y){Q('#00000040',x+1,y+12,13,3);Q('#3a2214',x+3,y+5,10,9);Q('#7a5232',x+4,y+5,8,7);Q('#c8a070',x+4,y+4,8,3);Q('#a8794a',x+6,y+5,4,1);Q('#5a3a22',x+4,y+11,8,2)}
function lama(x,y){g.globalAlpha=.9;Q('#3a2a1a',x+1,y+3,30,26);Q('#4a3622',x+3,y+2,26,26);Q('#2a1c10',x+6,y+8,20,14);g.globalAlpha=1;Q('#6a5030',x+8,y+10,5,2);Q('#6a5030',x+18,y+17,6,2)}
function vaca(w,T){
  var x=Math.round(w.x),y=Math.round(w.y),mv=w.pause<=0,pata=mv?Math.floor(T*4)%2:0,s=w.dir;
  Q('#00000040',x-8,y+1,16,3);
  Q('#14141c',x-8,y-9,16,9);Q('#f0ece4',x-7,y-8,14,7);Q('#14141c',x-5,y-8,4,3);Q('#14141c',x+2,y-5,4,3);Q('#14141c',x-3,y-4,3,2);
  Q('#f0ece4',x-7,y-8,14,1);
  Q('#14141c',x-7,y+(pata?0:-1),2,3);Q('#14141c',x-3,y+(pata?-1:0),2,3);Q('#14141c',x+2,y+(pata?0:-1),2,3);Q('#14141c',x+6,y+(pata?-1:0),2,3);
  var hx=s>0?x+7:x-11;Q('#14141c',hx,y-10,5,6);Q('#e8b8a0',hx+(s>0?1:0),y-8,4,4);Q('#14141c',hx+(s>0?3:1),y-8,1,1);Q('#d8d0a8',hx+(s>0?1:2),y-11,2,2);
  Q('#e8b8a0',s>0?x-9:x+8,y-6,1,3);
}
function corvo(x,y,T,t0){
  var asa=Math.floor(T*10)%2;
  Q('#00000040',x-3,y+3,7,2);Q('#14141c',x-3,y-2,7,4);Q('#2a2a34',x-2,y-2,5,1);Q('#14141c',x+3,y-4,3,3);Q('#e8a838',x+6,y-3,2,1);Q('#14141c',x-5,y-1+(asa?-2:0),3,2);
  if(t0>2.2&&Math.floor(T*6)%2){Q('#ff4a3a',x-1,y-8,2,2)}
}
function poco(x,y,T){
  Q('#00000050',x-12,y+8,26,4);
  Q('#14141c',x-11,y-4,24,14);Q('#8a8e96',x-10,y-3,22,12);Q('#b4b8c0',x-10,y-3,22,2);Q('#5a5e66',x-9,y+4,20,4);Q('#1a3a5a',x-6,y,14,6);Q('#4a8ac0',x-5,y+1,12,2);
  Q('#4a3220',x-9,y-16,2,14);Q('#4a3220',x+9,y-16,2,14);Q('#6a4a2c',x-11,y-19,26,4);Q('#8a3a2a',x-12,y-22,28,4);Q('#a8483a',x-12,y-22,28,1);
  Q('#c8a070',x-1,y-13,2,8);
}
function caixaSem(x,y){
  Q('#00000050',x-12,y+8,26,4);
  Q('#14100c',x-11,y-8,24,18);Q('#9a7a4a',x-10,y-7,22,16);Q('#c8a46a',x-10,y-7,22,3);Q('#6a4a2c',x-10,y+6,22,3);Q('#7a5a38',x-1,y-4,2,12);
  Q('#e8c840',x-7,y-9,5,3);Q('#c8a030',x-6,y-9,3,1);Q('#8ac05a',x+2,y-10,5,4);Q('#5a9a3a',x+3,y-10,3,1);
  Q('#f0e8d0',x-6,y-1,12,5);Q('#2a2a30',x-4,y,8,1);Q('#2a2a30',x-4,y+2,6,1);
}
function cerca(){
  var W=LAV.W,H=LAV.H;
  for(var x=0;x<=W;x+=16){Q('#3a2a18',x,6,2,10);Q('#6a4a2c',x,6,2,2);Q('#3a2a18',x,H-4,2,8);Q('#6a4a2c',x,H-4,2,2)}
  Q('#5a3e22',0,9,W,2);Q('#5a3e22',0,12,W,1);Q('#5a3e22',0,H-1,W,2);
  for(var y=8;y<=H;y+=16){Q('#3a2a18',-1,y,2,10);Q('#3a2a18',W-1,y,2,10)}
}
function barra(x,y,w,v,mx,col,fundo){
  R('#06050a',x-1,y-1,w+2,6);R(fundo,x,y,w,4);R(col,x,y,Math.max(0,Math.round(w*v/mx)),4);
}
function box(x,y,w,h){R('#e8e0d0',x-2,y-2,w+4,h+4);R('#0d0b10',x-1,y-1,w+2,h+2);R('#3a3f7a',x,y,w,h);R('#10122a',x+1,y+1,w-2,h-2)}
function desenha(){
  g.setTransform(1,0,0,1,0,0);VX0=-4;VX1=246;VY0=-4;VY1=180;
  var c=mg.c,T=typeof t==='number'?t:0,CS=LAV.CS;
  var tx=c?c.x:LAV.FX,ty=c?c.y:LAV.FY+80;
  CX=Math.max(0,Math.min(LAV.W-240,Math.round(tx-120)));CY=Math.max(0,Math.min(LAV.H-176,Math.round(ty-92)));
  grama(CX,CY,CX+240,CY+176);
  cerca();
  // lavoura
  var i,j;
  for(j=0;j<LAV.ROWS;j++)for(i=0;i<LAV.COLS;i++){
    var x=LAV.FX+i*CS,y=LAV.FY+j*CS;if(x+CS<CX||x>CX+240||y+CS<CY||y>CY+176)continue;
    celula(c?cel(c,i,j):{p:0,w:0},x,y,T);
  }
  // borda da lavoura
  Q('#2a1c10',LAV.FX-2,LAV.FY-2,LAV.COLS*CS+4,2);Q('#2a1c10',LAV.FX-2,LAV.FY+LAV.ROWS*CS,LAV.COLS*CS+4,2);
  if(c){
    c.mud.forEach(function(m){lama(LAV.FX+m.i*CS,LAV.FY+m.j*CS)});
    c.crows.forEach(function(q){var ci=q.idx%LAV.COLS,cj=Math.floor(q.idx/LAV.COLS);corvo(LAV.FX+ci*CS+8-CX+CX,LAV.FY+cj*CS+6,T,q.t)});
  }
  // objetos e pessoas de trás para a frente
  var L=[{y:LAV.poco[1]+8,f:function(){poco(LAV.poco[0],LAV.poco[1],T)}},{y:LAV.caixa[1]+8,f:function(){caixaSem(LAV.caixa[0],LAV.caixa[1])}}];
  if(c){
    c.rocks.forEach(function(o){L.push({y:LAV.FY+o.j*CS+14,f:function(){rocha(LAV.FX+o.i*CS,LAV.FY+o.j*CS)}})});
    c.stumps.forEach(function(o){L.push({y:LAV.FY+o.j*CS+14,f:function(){toco(LAV.FX+o.i*CS,LAV.FY+o.j*CS)}})});
    c.cows.forEach(function(w){L.push({y:w.y,f:function(){vaca(w,T)}})});
    L.push({y:c.y,f:function(){
      if(window.tratorSpr)tratorSpr(Math.round(c.x-CX),Math.round(c.y-CY),c.fx,c.fy,true,c.modo===1?2:c.modo===2?3:0);
      else{Q('#c43a22',c.x-8,c.y-12,16,12)}
    }});
  }
  L.sort(function(a,b){return a.y-b.y}).forEach(function(o){o.f()});
  if(c)c.fx_.forEach(function(p){Q(p.col,p.x,p.y,2,2)});
  // alcance dos reabastecimentos (quando o trator está perto)
  if(c){
    [[LAV.poco,c.agua<LAV.agua],[LAV.caixa,c.sem<LAV.sem]].forEach(function(o){
      if(o[1]&&Math.hypot(c.x-o[0][0],c.y-o[0][1])<LAV.raio+30&&Math.floor(T*3)%2){g.globalAlpha=.5;R('#ffe08a',Math.round(o[0][0]-CX-LAV.raio),Math.round(o[0][1]-CY+10),LAV.raio*2,1);g.globalAlpha=1}
    });
  }
  // painel
  if(c){
    var p=pct(c),rest=Math.max(0,Math.ceil(LAV.dur-c.t)),mm=Math.floor(rest/60),ss=rest%60;
    g.globalAlpha=.8;R('#06050a',0,0,240,14);R('#06050a',0,162,240,14);g.globalAlpha=1;R('#c9a24a',0,14,240,1);
    mgTx('Plantio '+Math.round(p.p*100)+'%',6,10,p.p>=LAV.meta?'#9ac8a0':'#e8e0d0','left',7);
    mgTx('Rega '+Math.round(p.w*100)+'%',72,10,p.w>=LAV.meta?'#9ac8a0':'#e8e0d0','left',7);
    var dn='';for(i=0;i<4;i++)dn+=i<c.danos?'● ':'○ ';
    mgTx(dn+' '+mm+':'+(ss<10?'0':'')+ss,234,10,rest<30||c.danos>=2?'#ff8a7a':'#e8e0d0','right',7);
    mgTx('Água',6,172,'#8ac8e8','left',6);barra(28,167,38,c.agua,LAV.agua,c.agua<8?'#d86a5a':'#4a8ac0','#10223a');
    mgTx('Sem.',72,172,'#e8c840','left',6);barra(92,167,38,c.sem,LAV.sem,c.sem<8?'#d86a5a':'#c8a030','#2a2410');
    mgTx(c.modo===1?'PLANTADEIRA':c.modo===2?'REGADOR':'DESLIGADO',234,172,c.modo?'#ffe8a0':'#9a9aa0','right',7);
    if(c.mt>0){box(20,142,200,13);mgTx(c.msg,120,152,'#ffd0a0','center',7)}
  }
  if(mg.st==='intro'){
    g.globalAlpha=.55;R('#000',0,0,240,176);g.globalAlpha=1;
    box(14,32,212,112);
    mgTx('SERVIÇO DE LAVOURA',120,50,'#e8c14a','center',10);
    mgTx('Plante (F: plantadeira) e depois regue (F: regador) a lavoura toda.',120,66,'#e8e0d0','center',6);
    mgTx('Feche '+Math.round(LAV.meta*100)+'% dos dois antes do tempo acabar.',120,77,'#e8e0d0','center',6);
    mgTx('Reabasteça água no poço e sementes na caixa, nas laterais.',120,88,'#e8e0d0','center',6);
    mgTx('Pedra e toco: -4 s (4 batidas e acabou). Lama: devagar.',120,99,'#ffd0a0','center',6);
    mgTx('Atropelou uma vaca? Fim do serviço. Espante os corvos.',120,110,'#ff9a8a','center',6);
    mgTx(Math.floor(T*2)%2?'E: começar':'',120,132,'#e8c14a','center',8);
  }
  if(c&&c.fim){
    g.globalAlpha=.55;R('#000',0,66,240,44);g.globalAlpha=1;
    var ok=c.fim==='ok';
    mgTx(ok?'Lavoura pronta!':c.fim==='tempo'?'Acabou o tempo':c.fim==='vaca'?'Atropelou a vaca':'Trator quebrado',120,94,ok?'#9ac8a0':'#ff9a8a','center',10);
  }
}
window.MINI.jogos.lavoura={act:act,step:passo,draw:desenha};
// som: o motor do trator toca durante o serviço (som.js)
window.lavMotor=function(){return mg&&mg.on&&mg.tipo==='lavoura'&&mg.st==='task'&&mg.c&&!mg.c.fim?(mg.c.mov?.34:.14):-1};
window.LAV=LAV;
})();
