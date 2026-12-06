// ================= PIRÂMIDE ÔNIX (3ª dungeon, versão de teste SEM o chefe) =================
// Planta em cruz (10 salas, todas fechadas e sem janelas; a 1 é a recepção no padrão das outras duas torres):
//            [10]
//            [ 9 ]            9 e 7 começam trancadas (chave da 7 na sala 6, chave da 9 na sala 8)
//   [6][5]   [ 4 ]   [7][8]
//            [ 3 ]
//            [ 2 ]
//            [ 1 ]
// 1 recepção · 2 relógio gigante (hora deduzida por pistas) · 3 seis alavancas (errar faz cair crias do teto)
// 4 sala central: saliva pingando; os três mecanismos (6 vasos de raiz, 8 dentes, 10 sinos) convergem aqui para soltar o chefe (ainda não existe).
// Estado no save: NT.pir.
(function(){
'use strict';
var ID=['pi1','pi2','pi3','pi4','pi5','pi6','pi7','pi8','pi9','pi10','pi11'];
function som(n){try{if(window.alcSom&&alcSom.tocar)alcSom.tocar(n)}catch(e){}}
function hs(a,b){return Math.abs(Math.sin(a*12.9898+b*78.233)*43758.5453)%1}
function rnd(n){return Math.floor(Math.random()*n)}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=rnd(i+1),x=a[i];a[i]=a[j];a[j]=x}return a}

// ---------- itens: as duas chaves de osso ----------
ITEMS.chavePir7={n:'Chave de osso (leste)',tip:'Uma chave feita de um osso longo, com o dente de uma fechadura esculpido na ponta. Não tem preço.',tesouro:true};
ITEMS.chavePir9={n:'Chave de osso (norte)',tip:'Outra chave de osso, mais fina. Cheira a terra molhada. Não tem preço.',tesouro:true};
ICON.chavePir7={p:{o:'#2a2418',b:'#cfc8b0',h:'#f4eedc'},m:['..ooo....','.obhbo...','.obbbo...','..ooo....','...ob....','...ob....','..oob....','...ob....','..oobo...','...oo....']};
ICON.chavePir9={p:{o:'#1a2a1c',b:'#a8c0a0',h:'#e0f0d8'},m:['..ooo....','.obhbo...','.obbbo...','..ooo....','...ob....','..oob....','...ob....','..oob....','...ob....','...oo....']};

// ---------- estado ----------
function D(){
  if(!NT.pir)NT.pir={};
  var d=NT.pir;
  if(!d.v){
    d.v=1;d.rd={};d.set={h:12,m:0};d.clk=genClock();d.lev=[0,0,0,0,0,0];d.vaso=[0,0,0,0];d.sino={n:1,seq:genSeq()};
    d.dentes=genDentes();
  }
  // saves antigos: a dica do ponteiro grande foi removida do jogo; se o relógio ainda não foi resolvido, sorteia de novo (as pistas já lidas do relógio são apagadas)
  if(d.clk&&!d.clk.ok&&d.clk.cl&&d.clk.cl.some(function(c){return /ponteiro grande aponta/.test(c)})){
    d.clk=genClock();Object.keys(d.rd).forEach(function(k){if(k.indexOf('rel')===0)delete d.rd[k]});
  }
  return d;
}
function ler(id,txt){D().rd[id]=txt}

// ---------- puzzle do relógio: a hora é deduzida por pistas gravadas nas salas ----------
function hh(h){return h<10?String(h):String(h)}
function mm(m){return (m<10?'0':'')+m}
function genClock(){
  var all=[],h,m;for(h=1;h<=12;h++)for(m=0;m<60;m+=5)all.push([h,m]);
  var PR=[2,3,5,7,11];
  for(var tent=0;tent<400;tent++){
    var tg=all[rnd(all.length)],th=tg[0],tm=tg[1],pn=(tm/5)||12,pool=[];
    pool.push({f:function(S){return function(a){return a[0]+a[1]===S}}(th+tm),t:'A hora e os minutos, somados como números, dão '+(th+tm)+'.'});
    [10,15,20,30].forEach(function(M){if(tm%M===0&&tm>0)pool.push({f:function(M){return function(a){return a[1]%M===0&&a[1]>0}}(M),t:'Os minutos são um múltiplo de '+M+', e não são zero.'})});
    if(tm===0)pool.push({f:function(a){return a[1]===0},t:'O ponteiro grande está parado no topo.'});
    pool.push({f:function(p){return function(a){return (PR.indexOf(a[0])>=0)===p}}(PR.indexOf(th)>=0),t:PR.indexOf(th)>=0?'A hora é um número primo.':'A hora não é um número primo.'});
    pool.push({f:function(p){return function(a){return (a[0]%2===0)===p}}(th%2===0),t:th%2===0?'A hora é um número par.':'A hora é um número ímpar.'});
    var X=th-1-rnd(Math.min(4,th));if(X>=0&&X<th)pool.push({f:function(X){return function(a){return a[0]>X}}(X),t:'A hora é maior que '+X+'.'});
    var Y=th+1+rnd(Math.min(4,12-th+1));if(Y>th&&Y<=13)pool.push({f:function(Y){return function(a){return a[0]<Y}}(Y),t:'A hora é menor que '+Y+'.'});
    var X2=tm-5-5*rnd(3);if(X2>=0&&X2<tm)pool.push({f:function(X){return function(a){return a[1]>X}}(X2),t:'Os minutos passam de '+X2+'.'});
    var Y2=tm+5+5*rnd(3);if(Y2>tm&&Y2<=60)pool.push({f:function(Y){return function(a){return a[1]<Y}}(Y2),t:'Os minutos ainda não chegam a '+Y2+'.'});
    pool=shuf(pool);
    var cand=all.slice(),cl=[];
    for(var i=0;i<pool.length&&cl.length<4;i++){
      var nc=cand.filter(pool[i].f);
      if(nc.length<cand.length||(cl.length<3&&cand.length===1)){cand=nc;cl.push(pool[i].t)}
      if(cand.length===1&&cl.length>=3)break;
    }
    if(cand.length===1&&cl.length>=3&&cl.length<=4)return {h:th,m:tm,cl:shuf(cl)};
  }
  return {h:7,m:25,cl:['A hora e os minutos, somados como números, dão 32.','A hora é um número primo.','A hora é maior que 5.']}; // reserva (nunca usada na prática)
}
// ---------- sinos (memória) e dentes ----------
function genSeq(){var s=[];for(var i=0;i<6;i++)s.push(rnd(4));return s}
function genDentes(){
  var d=[0,0,0,0,0,0,0,0];
  while(d.every(function(v){return !v})){
    d=[0,0,0,0,0,0,0,0];
    var n=5+rnd(4);for(var i=0;i<n;i++)dentePress(d,rnd(8));
  }
  return d;
}
function dentePress(d,i){for(var k=i-1;k<=i+1;k++)if(k>=0&&k<8)d[k]=d[k]?0:1}
var VASO_N=['Terra','Água','Sangue','Cinza'],VASO_SOL=[2,1,3,0]; // sangue, água, cinza, terra (da esquerda para a direita)
window.cheatFimDungeon3=function(){ // teste: dá a 3ª dungeon como concluída (chefe morto, selo quebrado, buraco fechado)
  if(window.cheatPiramide)cheatPiramide();
  var d=D();d.fim=1;d.boss=2;d.p11=2;d.sel11=2;d.selbocaDado=1;d.pago11=1;pack.seloboca=Math.max(1,pack.seloboca||0);
  if(window.BOCA&&BOCA.limpa)try{BOCA.limpa()}catch(e){}
  say('Terceira dungeon concluída (teste). O buraco da sala central se fechou.',4);
};
window.cheatPiramide=function(){ // pula a quest do guarda/mausoléu: o lote já vira a pirâmide
  NT.maus=Object.assign(NT.maus||{},{boss:2,selo:1});pack.selomao=Math.max(1,pack.selomao||0);
  say('Pirâmide Ônix liberada na área rural.',4);
};
window.PIR={D:D,genClock:genClock,genDentes:genDentes,dentePress:dentePress,VASO_SOL:VASO_SOL,VASO_N:VASO_N,ID:ID};

// ---------- janelinha de puzzle (por cima do canvas) ----------
var css=document.createElement('style');css.id='pirCss';
css.textContent='#pirM{position:fixed;z-index:99990;box-sizing:border-box;background:#0c0b11;border:2px solid #6a5a9a;color:#d8d2ee;font-family:inherit;font-size:calc(var(--cw,720px)/50);line-height:1.35;padding:1.2em 1.4em;text-align:center;overflow:auto;box-shadow:0 0 0 2px #000}'
+'#pirM h3{margin:0 0 .5em;font-size:1.1em;color:#b8a8ff;letter-spacing:.06em}#pirM p{margin:.3em 0}#pirM .pl{font-size:.82em;color:#a49cc0;text-align:left;margin:.6em 0;padding:.5em .8em;border-left:3px solid #4a3a7a;background:#100e18}'
+'#pirM button{font-family:inherit;font-size:1em;background:#1c1830;color:#e0dcf4;border:2px solid #5a4a8a;padding:.3em .8em;margin:.2em;cursor:pointer}#pirM button:hover{background:#2c2650}#pirM button.on{background:#5a3aa8;border-color:#b8a8ff}'
+'#pirM .g{display:flex;justify-content:center;gap:.3em;flex-wrap:wrap}#pirM .v{min-width:4.2em}#pirM .sn{width:4em;height:4em;border-radius:50%;border:3px solid #000}';
document.head.appendChild(css);
var MD=null,MDK=null;
function fechaM(){
  if(!MD)return;var f=MD.fim;
  if(MD.el.parentNode)MD.el.parentNode.removeChild(MD.el);
  window.removeEventListener('keydown',MDK,true);MD=null;ui=false;if(f)f();
}
function abreM(o){ // o: {t:título, r:()=>html, a:(acao,el)=>true se precisa redesenhar, fim:()=>void}
  if(MD)fechaM();
  var el=document.createElement('div');el.id='pirM';
  var rc=cv.getBoundingClientRect();
  el.style.left=(rc.left+rc.width*.12)+'px';el.style.top=(rc.top+rc.height*.08)+'px';el.style.width=(rc.width*.76)+'px';el.style.maxHeight=(rc.height*.84)+'px';
  document.body.appendChild(el);
  MD={el:el,o:o,fim:o.fim};ui=true;
  function draw(){el.innerHTML='<h3>'+o.t+'</h3>'+o.r()+'<div class="g"><button data-a="x">Fechar</button></div>'}
  draw();
  el.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('button');if(!b)return;e.stopPropagation();e.preventDefault();
    var a=b.getAttribute('data-a');if(a==='x')return fechaM();
    var r=o.a(a);if(r!==false)draw();
  });
  MDK=function(e){if(e.key==='Escape'){e.stopPropagation();e.preventDefault();fechaM()}};
  window.addEventListener('keydown',MDK,true);
}
window.PIR.modal=function(){return MD};window.PIR.fechaM=fechaM;
function pistas(grupo){ // lista de pistas já lidas, para o jogador não precisar decorar
  var d=D(),h='',n=0;
  Object.keys(d.rd).forEach(function(k){if(k.indexOf(grupo)===0){n++;h+='<div class="pl">'+d.rd[k]+'</div>'}});
  return n?'<p style="font-size:.85em;color:#a49cc0">Pistas que li até agora:</p>'+h:'<p style="font-size:.85em;color:#a49cc0">Ainda não li nenhuma pista. Elas estão gravadas pelas salas.</p>';
}

// ---------- desenho: base das salas ----------
var WALL='#17161c',WALL2='#0f0e13',JOINT='#0a090d',HI='#2c2b36',FL1='#1d1c22',FL2='#18171c',BONE='#cfc8b0',BONE2='#a49c84',MOSS='#2e4a2c',MOSS2='#3e6a38',ROOT='#3a2a1a';
function osso(x,y,k){
  var c=k%4===0?'#8a8470':k%4===1?BONE2:k%4===2?'#6e6858':'#b4ac94',t=k%5;
  if(t===0){R(c,x,y,6,1);R(c,x-1,y-1,2,3);R(c,x+5,y-1,2,3);R('#2a2822',x,y+1,6,1)}
  else if(t===1){R(c,x,y,5,4);R(c,x+1,y+4,3,1);R('#0a0a0c',x+1,y+1,1,2);R('#0a0a0c',x+3,y+1,1,2);R('#2a2822',x,y+4,1,1)}
  else if(t===2){R(c,x,y,1,3);R(c,x+1,y-1,3,1);R(c,x+4,y,1,3);R('#2a2822',x+1,y+3,3,1)}
  else if(t===3){R(c,x,y,3,1);R(c,x+1,y+1,2,1)}
  else{R(c,x,y,2,2);R('#2a2822',x,y+2,2,1)}
}
function raiz(x,y,len,sd){
  for(var i=0;i<len;i++){var xx=x+Math.round(Math.sin(i*.45+sd)*1.6);R(i%5===3?'#4a3620':ROOT,xx,y+i,1,1);if(i%6===4)R(MOSS2,xx+(sd%2?1:-1),y+i,1,1)}
  R(MOSS,x-1,y+len-1,3,1);
}
function musgo(x,y,w){for(var i=0;i<w;i++){R(i%3?MOSS:MOSS2,x+i,y-(i%2),1,1+(i%2))}}
function esqueleto(x,y,sd){ // um corpo caído com uma raiz crescendo no peito
  R('#00000040',x-2,y+8,24,2);
  R(BONE2,x+10,y,6,5);R('#0a0a0c',x+11,y+1,1,2);R('#0a0a0c',x+14,y+1,1,2);R(BONE,x+11,y+4,4,1);        // crânio
  for(var i=0;i<4;i++){R(BONE2,x+2,y+3+i*1,10,1);i++}                                                       // costelas
  R(BONE,x-2,y+5,4,1);R(BONE,x+16,y+6,6,1);R(BONE2,x+4,y+8,8,1);R(BONE,x+14,y+8,5,1);
  raiz(x+6,y-4,9,sd);R(MOSS2,x+5,y+3,3,1);
}
function cogumelos(x,y){R('#1a3a30',x,y,3,2);R('#2ac8b0',x,y-1,3,1);R('#7fe0c0',x+1,y-1,1,1);R('#1a3a30',x+4,y+1,2,1);R('#2ac8b0',x+4,y,2,1);luzS(x+2,y,16,11,'#2ac8b0',.16)}
function baseSala(sd,t,W,H){
  W=W||240;H=H||176;var i,x,y,k=W*H/(240*176);
  R('#050508',0,0,W,H);
  R(WALL,0,0,W,52);
  for(var r=0;r<5;r++){R(JOINT,0,r*10+9,W,1);for(var b=(r%2)*14;b<W;b+=28)R(JOINT,b,r*10,1,10)}
  for(i=0;i<Math.round(9*W/240);i++){var bx=Math.floor(hs(i,sd+1)*(W-4)),by=Math.floor(hs(i,sd+2)*40);R('#1f1e26',bx,by,6,3);R('#0e0d12',bx,by+3,6,1)}
  R('#00000060',0,0,W,5);R('#0a090d',0,46,W,6);R(HI,0,46,W,1);
  for(i=0;i<Math.round(4*W/240);i++){var sx=18+Math.floor(hs(i,sd+3)*(W-40));R('#0a090d',sx,36,5,6);R('#6e6858',sx+1,37,3,3);R('#0a090d',sx+1,38,1,1);R('#0a090d',sx+3,38,1,1)}
  // piso de lajes quebradas
  for(y=52;y<H;y+=12)for(x=-8;x<W+8;x+=24){var ox=x+((y/12|0)%2?12:0);R(((ox/24|0)+(y/12|0))%2?FL1:FL2,ox,y,24,12);R(JOINT,ox,y,24,1);R(JOINT,ox,y,1,12)}
  for(i=0;i<Math.round(5*k);i++){var cx=16+Math.floor(hs(i,sd+4)*(W-32)),cy=60+Math.floor(hs(i,sd+5)*(H-76));R(JOINT,cx,cy,5,1);R(JOINT,cx+4,cy+1,1,3);R(JOINT,cx+5,cy+3,4,1)}
  for(i=0;i<Math.round(10*k);i++)musgo(14+Math.floor(hs(i,sd+6)*(W-28)),58+Math.floor(hs(i,sd+7)*(H-78)),3+Math.floor(hs(i,sd+8)*5));
  for(i=0;i<Math.round(16*k);i++){var ox2=14+Math.floor(hs(i,sd+9)*(W-30)),oy=62+Math.floor(hs(i,sd+10)*(H-80));osso(ox2,oy,i+sd)}
  for(i=0;i<Math.round(5*W/240);i++)raiz(10+Math.floor(hs(i,sd+11)*(W-20)),0,14+Math.floor(hs(i,sd+12)*30),i+sd);
  R('#0b0a0e',0,52,10,H-52);R('#0b0a0e',W-10,52,10,H-52);R(HI,10,52,1,H-52);R(HI,W-11,52,1,H-52);
}
function vig(a){a*=.78;
  var px=P.x,py=P.y-8,gr=g.createRadialGradient(px,py,18,px,py,118);
  gr.addColorStop(0,'rgba(3,3,8,0)');gr.addColorStop(1,'rgba(3,3,8,'+a+')');
  g.fillStyle=gr;g.fillRect(cam-4,camY-4,250,190);
}
// ---------- portas ----------
var PORTAS={}; // id -> lista {l:'n|s|e|w',x|y,al,ax,ay,trava:fn,msg:[...],nome}
function pdesenha(id){
  (PORTAS[id]||[]).forEach(function(p){
    var tr=(p.trava&&p.trava())||(id==='pi4'&&window.BOCA&&BOCA.ativo()),aberta=!tr,pu=.5+.5*Math.sin(t*2);
    if(p.l==='n'){
      var dx=p.x;
      R('#050508',dx-11,26,22,30);R('#050508',dx-9,24,18,2);
      R('#22212b',dx-14,22,28,3);R('#22212b',dx-14,24,3,32);R('#22212b',dx+11,24,3,32);R(HI,dx-14,22,28,1);
      if(tr){for(var k=0;k<3;k++)R('#6a1a22',dx-11,32+k*8,22,2);g.globalAlpha=.5+.4*pu;R('#d9372f',dx-1,40,2,3);g.globalAlpha=1;luzS(dx,44,18,16,'#a8323e',.16)}
      else luzS(dx,42,20,16,'#2ac8b0',.14);
    }else if(p.l==='s'){
      var sx=p.x;
      R('#050508',sx-11,162,22,14);R('#22212b',sx-14,158,28,3);R('#22212b',sx-14,160,3,16);R('#22212b',sx+11,160,3,16);
      R('#0a0a0e',sx-11,160,22,2);
    }else{
      var west=p.l==='w',x0=west?0:(SC[id]||{w:240}).w-12,dy=p.y;
      R('#050508',x0,dy-14,12,28);R('#22212b',x0,dy-17,12,3);R('#22212b',west?9:x0,dy-14,3,28);R(HI,x0,dy-17,12,1);
      if(tr){for(var k2=0;k2<3;k2++)R('#6a1a22',x0,dy-9+k2*8,12,2);g.globalAlpha=.5+.4*pu;R('#d9372f',x0+5,dy-1,2,3);g.globalAlpha=1;luzS(west?6:x0+6,dy,16,18,'#a8323e',.16)}
      else luzS(west?6:x0+6,dy,16,18,'#2ac8b0',.12);
    }
  });
}
function pobs(id){
  return (PORTAS[id]||[]).map(function(p){
    var o=p.l==='n'?{x:p.x,y:58,my:-10,r:18}:p.l==='s'?{x:p.x,y:158,my:-6,r:18}:p.l==='w'?{x:16,y:p.y,my:-10,r:16}:{x:(SC[id]||{w:240}).w-16,y:p.y,my:-10,r:16};
    o.f=function(){
      if(dlg||P.dead||MD)return;
      if(id==='pi4'&&window.BOCA&&BOCA.ativo()){say('A pedra se fechou sobre todas as portas. Só há um jeito de sair: acabar com ela.',3.5);return}
      if(p.trava&&p.trava()){if(p.abre&&p.abre())return;return talk(p.msg||[['Você','Trancada.']])}
      go(p.al,p.ax,p.ay);
    };
    return o;
  });
}
function cena(id,sol){SC[id]={w:240,x0:12,x1:228,y0:58,y1:156,sol:sol||[]};ABRE[id]=function(){return true};FECH[id]='';OBS[id]=OBS[id]||[]}
var CEN={};
function reg(id,drawFn,sol,obs){
  cena(id,sol);CEN[id]=drawFn;
  window.SUBDRAW[id]=function(){drawFn();pdesenha(id)};
  OBS[id]=pobs(id).concat(obs||[]);
}
// ---------- placas de parede ----------
function placa(x,y,w,h){R('#050508',x-1,y-1,w+2,h+2);R('#2c2b36',x,y,w,h);R('#3a3946',x,y,w,1);R('#14131a',x+1,y+1,w-2,h-2);
  for(var i=0;i<h-4;i+=3){R('#6e6858',x+3,y+3+i,w-6-((i/3|0)%2?4:0),1)}}
function placaClue(id,grupo,txt,titulo){ // devolve a ação de ler uma placa: mostra a pista e guarda na lista
  return function(){if(dlg||P.dead||MD)return;var tx=typeof txt==='function'?txt():txt;ler(grupo+id,tx);talk([['Você',titulo||'Há texto gravado a faca num osso longo preso à parede.'],['Gravado',tx]])};
}

// ================= SALA 1: RECEPÇÃO =================
var recepN=0;
function recepFala(){
  if(dlg||P.dead||MD)return;
  var d=D();
  if(!d.met){
    d.met=1;
    lembrar('pi_rec','Pirâmide Ônix','Dentro da pirâmide existe uma recepção igual à das Torres, com a mesma recepcionista de sorriso estranho. Ela disse que a boca está faminta e que ela mesma tem que ficar sentada para não ser a refeição.');
    return talk([['Recepcionista','Boa noite. Ou bom dia.'],['Você','Você de novo. Como foi que chegou aqui?'],['Recepcionista','Eu não cheguei. O senhor é quem andou até onde eu sempre estive.'],['Recepcionista','Aqui o prédio não sobe. Aqui ele desce, com fome.'],['Você','Fome de quê?'],['Recepcionista','De ser dito.']]);
  }
  var L=[
    [['Recepcionista','As salas são fechadas porque o que mora aqui não gosta de luz.']],
    [['Recepcionista','Dentro, dez cômodos. O senhor só precisa de sete.'],['Você','E os outros três?'],['Recepcionista','Alimentam os sete.']],
    [['Recepcionista','Quem entra por conta própria acha tudo mais difícil. Quem é chamado, mais fácil.'],['Você','E eu?'],['Recepcionista','O senhor trouxe o selo. Ele não saiu do seu bolso. O senhor decide o que isso quer dizer.']],
    [['Recepcionista','A boca no centro está seca. Salivar é o primeiro sinal.']]
  ];
  talk(L[(recepN++)%L.length]);
}
function drawPi1(){
  window.t2DrawRecepcao();
  // porta de pedra negra no alto, entre os dois retratos da direita (leva à sala do relógio)
  var dx=186;
  R('#050508',dx-11,6,22,34);R('#22212b',dx-14,4,28,3);R('#22212b',dx-14,6,3,34);R('#22212b',dx+11,6,3,34);R('#c9a24a',dx-14,4,28,1);
  for(var k=0;k<4;k++)R('#0e0f13',dx-9,10+k*8,18,5);
  g.globalAlpha=.5+.3*Math.sin(t*2);R('#8a6aff',dx-1,22,2,6);g.globalAlpha=1;luzS(dx,24,22,20,'#8a6aff',.14);
}
PORTAS.pi1=[{l:'n',x:186,al:'pi2',ax:120,ay:146}];
cena('pi1',[[86,52,68,19],[17,123,14,22],[210,123,14,22]]);SC.pi1.x0=10;SC.pi1.x1=230;SC.pi1.y0=56;
CEN.pi1=drawPi1;window.SUBDRAW.pi1=drawPi1;
OBS.pi1=[
  {x:120,y:70,my:-32,r:28,f:recepFala},
  {x:128,y:160,f:function(){if(dlg||P.dead)return;go('rural',510,132)}},
  {x:186,y:50,my:-14,r:20,f:function(){if(dlg||P.dead||MD)return;talk([['Você','Uma porta de pedra negra, sem maçaneta, que não existe nas outras recepções.'],['Você','Ela está aberta. Atrás, uma sala funda e fria.']],function(){go('pi2',120,146);lembrar('pi_s2','Pirâmide Ônix','Atrás da recepção da pirâmide há uma porta de pedra negra. A primeira sala tem um relógio gigante na parede.')})}},
  {x:120,y:132,my:-14,r:16,f:function(){talk([['Você','O mesmo tapete bordô, os mesmos anéis dentro de anéis. Mas esse parece mais gasto, como se tivessem arrastado alguma coisa por cima.']])}},
  {x:44,y:60,my:-34,r:22,f:function(){talk([['Você','Retratos de olhos, só olhos, em molduras de ouro. Aqui um deles está aberto demais.']])}}
];

// ================= SALA 2: RELÓGIO GIGANTE =================
function relogioGrande(cx,cy,r,hh_,mm_,vivo){
  var pu=.5+.5*Math.sin(t*2);
  pkDisc('#050508',cx,cy,r+4,r+4);pkDisc('#2c2b36',cx,cy,r+2,r+2);pkDisc(BONE2,cx,cy,r,r);pkDisc('#d8d2c0',cx,cy,r-3,r-3);pkDisc('#bdb4a0',cx,cy,r-5,r-5);
  for(var i=0;i<12;i++){var a=i*Math.PI/6-Math.PI/2,x1=cx+Math.cos(a)*(r-6),y1=cy+Math.sin(a)*(r-6),x2=cx+Math.cos(a)*(r-10),y2=cy+Math.sin(a)*(r-10);pkLine(i%3?'#4a4030':'#7a1a24',Math.round(x1),Math.round(y1),Math.round(x2),Math.round(y2))}
  var am=(mm_/60)*Math.PI*2-Math.PI/2,ah=(((hh_%12)+mm_/60)/12)*Math.PI*2-Math.PI/2;
  pkLine('#1a1410',cx,cy,Math.round(cx+Math.cos(ah)*(r-14)),Math.round(cy+Math.sin(ah)*(r-14)));pkLine('#1a1410',cx+1,cy,Math.round(cx+1+Math.cos(ah)*(r-14)),Math.round(cy+Math.sin(ah)*(r-14)));
  pkLine('#3a2a1a',cx,cy,Math.round(cx+Math.cos(am)*(r-7)),Math.round(cy+Math.sin(am)*(r-7)));
  pkDisc(vivo?'#8a6aff':'#7a1a24',cx,cy,2,2);
  if(vivo){g.globalAlpha=.25+.15*pu;pkDisc('#8a6aff',cx,cy,r,r);g.globalAlpha=1}
}
function drawPi2(){
  var d=D();baseSala(20);
  relogioGrande(96,26,23,d.set.h,d.set.m,d.clk.ok);
  placa(32,16,16,26);placa(144,16,16,26);
  // inscrições gastas no chão
  placa(52,126,56,18);placa(148,126,56,18); // mesma pedra gravada das placas da parede, só que deitada no chão
  esqueleto(176,92,3);esqueleto(32,100,5);cogumelos(60,70);cogumelos(210,140);
  if(d.clk.ok){g.globalAlpha=.4+.2*Math.sin(t*3);R('#8a6aff',190,30,1,1);g.globalAlpha=1}
  vig(.82);
}
PORTAS.pi2=[{l:'s',x:120,al:'pi1',ax:186,ay:66},{l:'n',x:190,al:'pi3',ax:120,ay:146,trava:function(){return !D().clk.ok},msg:[['Você','A porta tem um buraco de fechadura em forma de ponteiro. Nada gira.'],['Você','O relógio inteiro precisa estar certo antes.']]}];
function abreRelogio(){
  if(dlg||P.dead||MD)return;var d=D();
  if(d.clk.ok)return talk([['Você','O relógio marca '+hh(d.clk.h)+':'+mm(d.clk.m)+', e o mostrador brilha em roxo. Os ponteiros estão presos nesta hora.']]);
  abreM({t:'Relógio gigante',r:function(){
    return '<p>Marca <b>'+hh(d.set.h)+':'+mm(d.set.m)+'</b></p><div class="g"><button data-a="h-">Hora −</button><button data-a="h+">Hora +</button><button data-a="m-">Minuto −5</button><button data-a="m+">Minuto +5</button></div><div class="g"><button data-a="ok">Prender os ponteiros</button></div>'+pistas('rel')
  },a:function(a){
    if(a==='h+')d.set.h=d.set.h%12+1;
    if(a==='h-')d.set.h=d.set.h===1?12:d.set.h-1;
    if(a==='m+')d.set.m=(d.set.m+5)%60;
    if(a==='m-')d.set.m=(d.set.m+55)%60;
    if(a==='ok'){
      if(d.set.h===d.clk.h&&d.set.m===d.clk.m){
        d.clk.ok=1;som('abalo');
        lembrar('pi_rel','Pirâmide Ônix','Acertei o relógio gigante da pirâmide: '+hh(d.clk.h)+':'+mm(d.clk.m)+'. A porta do norte abriu. Parece que essa hora vai servir para outra coisa.');
        fechaM();say('Os ponteiros travam. Em algum lugar, uma porta de pedra desliza.',5);return false;
      }
      say('Os ponteiros tremem e escorregam de volta. Não é essa hora.',3.5);
    }
  }});
}
OBS.pi2=[
  {x:96,y:56,my:-30,r:26,f:abreRelogio},
  {x:40,y:56,my:-30,r:18,f:placaClue(1,'rel',function(){return D().clk.cl[0]},'Num osso preso à parede, um aviso gravado a faca:')},
  {x:152,y:56,my:-30,r:18,f:placaClue(2,'rel',function(){return D().clk.cl[1]},'Outro osso, outro aviso:')},
  {x:76,y:134,my:-8,r:22,f:placaClue(3,'rel',function(){return D().clk.cl[2]},'Riscado no chão, em letras fundas:')},
  {x:180,y:134,my:-8,r:22,f:function(){if(dlg||P.dead||MD)return;var c=D().clk.cl[3];if(!c)return talk([['Você','Alguém raspou o chão aqui, até não sobrar letra. O que estava escrito já foi tirado.']]);ler('rel4',c);talk([['Você','Riscado no chão, ao lado de uma costela:'],['Gravado',c]])}}
];

// registra a sala 2 (relógio)
cena('pi2',[]);
CEN.pi2=drawPi2;window.SUBDRAW.pi2=function(){drawPi2();pdesenha('pi2')};
OBS.pi2=pobs('pi2').concat(OBS.pi2);

// ================= LABIRINTO DA SALA 5 (gerado sempre igual) =================
var MZ={C:18,R:6,ox:18,oy:64,cs:24,th:6,W:468,H:232,ent:2};
(function(){
  var C=MZ.C,R2=MZ.R,seed=11,V=[],H=[],seen=[],r,c;
  function rn(){seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff}
  for(r=0;r<R2;r++){V[r]=[];H[r]=[];seen[r]=[];for(c=0;c<C;c++){V[r][c]=1;H[r][c]=1;seen[r][c]=0}}
  var st=[[0,MZ.ent]];seen[MZ.ent][0]=1;
  while(st.length){
    var cur=st[st.length-1],cx=cur[0],cy=cur[1],nb=[];
    if(cx>0&&!seen[cy][cx-1])nb.push([cx-1,cy,'w']);
    if(cx<C-1&&!seen[cy][cx+1])nb.push([cx+1,cy,'e']);
    if(cy>0&&!seen[cy-1][cx])nb.push([cx,cy-1,'n']);
    if(cy<R2-1&&!seen[cy+1][cx])nb.push([cx,cy+1,'s']);
    if(!nb.length){st.pop();continue}
    var n=nb[Math.floor(rn()*nb.length)];
    if(n[2]==='e')V[cy][cx]=0;else if(n[2]==='w')V[cy][cx-1]=0;else if(n[2]==='s')H[cy][cx]=0;else H[cy-1][cx]=0;
    seen[n[1]][n[0]]=1;st.push([n[0],n[1]]);
  }
  function abre(cx,cy){var o=[];if(cx>0&&!V[cy][cx-1])o.push([cx-1,cy]);if(cx<C-1&&!V[cy][cx])o.push([cx+1,cy]);if(cy>0&&!H[cy-1][cx])o.push([cx,cy-1]);if(cy<R2-1&&!H[cy][cx])o.push([cx,cy+1]);return o}
  var dist=[];for(r=0;r<R2;r++){dist[r]=[];for(c=0;c<C;c++)dist[r][c]=-1}
  var q=[[0,MZ.ent]];dist[MZ.ent][0]=0;
  while(q.length){var a=q.shift();abre(a[0],a[1]).forEach(function(b){if(dist[b[1]][b[0]]<0){dist[b[1]][b[0]]=dist[a[1]][a[0]]+1;q.push(b)}})}
  var ex=0;for(r=1;r<R2;r++)if(dist[r][C-1]>dist[ex][C-1])ex=r;
  var dead=[],all=[];
  for(r=0;r<R2;r++)for(c=0;c<C;c++){
    var nn=abre(c,r).length;all.push({c:c,r:r,d:dist[r][c]});
    if(nn===1&&!(c===0&&r===MZ.ent)&&!(c===C-1&&r===ex))dead.push({c:c,r:r,d:dist[r][c]});
  }
  dead.sort(function(a,b){return a.d-b.d});all.sort(function(a,b){return a.d-b.d});
  MZ.V=V;MZ.HH=H;MZ.dist=dist;MZ.exit=ex;
  MZ.clue=[dead[Math.floor(dead.length*.35)],dead[Math.floor(dead.length*.8)]];
  // 5 monstros em células espalhadas, longe da entrada
  var cand=all.filter(function(a){return a.d>=10&&!MZ.clue.some(function(k){return k.c===a.c&&k.r===a.r})});
  MZ.mon=[];for(var i=0;i<5;i++){var m=cand[Math.floor((i+.5)*cand.length/5)];MZ.mon.push({c:m.c,r:m.r})}
  MZ.xy=function(c,r){return {x:MZ.ox+c*MZ.cs+MZ.cs/2,y:MZ.oy+r*MZ.cs+MZ.cs/2}};
  // paredes sólidas (retângulos)
  var sol=[],cs=MZ.cs,th=MZ.th,ox=MZ.ox,oy=MZ.oy;
  for(r=0;r<R2;r++){
    var yy=oy+r*cs;
    if(r!==MZ.ent)sol.push([ox-th/2,yy-th/2,th,cs+th]);else sol.push([ox-th/2,yy-th/2,th,0]);
    if(r!==ex)sol.push([ox+C*cs-th/2,yy-th/2,th,cs+th]);
    for(c=0;c<C-1;c++)if(V[r][c]){var wv=[ox+(c+1)*cs-th/2,yy-th/2,th,cs+th];wv.k='v'+r+','+c;sol.push(wv)}
  }
  sol=sol.filter(function(w){return w[3]>0});
  for(c=0;c<C;c++){
    var xx=ox+c*cs;sol.push([xx-th/2,oy-th/2,cs+th,th]);sol.push([xx-th/2,oy+R2*cs-th/2,cs+th,th]);
    for(r=0;r<R2-1;r++)if(H[r][c]){var wh=[xx-th/2,oy+(r+1)*cs-th/2,cs+th,th];wh.k='h'+r+','+c;sol.push(wh)}
  }
  MZ.sol=sol;
  // atalho: um caminho reto da porta de saída até a de entrada (só some com o botão)
  MZ.atalho={};
  for(c=0;c<C-1;c++)MZ.atalho['v'+ex+','+c]=1;
  for(r=Math.min(ex,MZ.ent);r<Math.max(ex,MZ.ent);r++)MZ.atalho['h'+r+',0']=1;
  MZ.abreAtalho=function(){for(var i=MZ.sol.length-1;i>=0;i--)if(MZ.sol[i].k&&MZ.atalho[MZ.sol[i].k])MZ.sol.splice(i,1);MZ.aberto=1};
  // as paredes da entrada/saída: cantos que fecham o vão da porta
  MZ.entY=oy+MZ.ent*cs+cs/2;MZ.exitY=oy+ex*cs+cs/2;
})();
window.PIR.MZ=MZ;

// ================= SALA 3: SEIS ALAVANCAS =================
var QUEDA=[]; // crias caindo do teto: {x,y,t}
var QUEDA10=[]; // minhocas caindo do teto na sala dos sinos
function dividePor(h,k){return h%k===0}
function alavSol(){var h=D().clk.h,s=[];for(var k=1;k<=6;k++)s.push(dividePor(h,k)?1:0);return s}
window.PIR.alavSol=alavSol;
function crias(n){
  var vivos=combateVivos('pi3');
  for(var i=0;i<n&&vivos+QUEDA.length<4;i++)QUEDA.push({x:50+rnd(140),y:84+rnd(60),t:0});
}
function drawPi3(){
  var d=D(),i;baseSala(30);
  R('#0a090d',20,18,150,28);R('#2c2b36',20,16,150,2);
  for(i=0;i<6;i++){
    var lx=32+i*24,up=d.lev[i];
    R('#050508',lx-3,22,6,20);R('#3a3946',lx-1,24,2,16);
    var ty=up?24:36;R('#8a7a5a',lx-1,ty,2,6);pkDisc(d.lev.ok?'#8a6aff':(up?'#d9b24a':'#a8323e'),lx,ty,3,3);
    R(BONE,lx-3,43,6,1);R('#0a090d',lx-2,43,1,1);
  }
  placa(164,16,16,26);
  R('#26252e',44,134,150,10);R('#6e6858',48,137,140,1);R('#6e6858',48,140,100,1);
  esqueleto(40,100,7);esqueleto(176,110,9);cogumelos(210,70);cogumelos(24,148);
  QUEDA.forEach(function(q){
    var k=Math.min(1,q.t/1.2);
    g.globalAlpha=.15+.35*k;pkDisc('#000',q.x,q.y+4,2+k*7,1+k*3);g.globalAlpha=1;
    var yy=q.y-(1-k)*120;R('#6a2a30',q.x-3,yy-5,7,6);R('#a8323e',q.x-2,yy-5,4,3);R('#e8c0a0',q.x-1,yy-3,1,1);
  });
  vig(.82);
}
PORTAS.pi3=[{l:'s',x:120,al:'pi2',ax:190,ay:66},{l:'n',x:210,al:'pi4',ax:120,ay:146,trava:function(){return !D().lev.ok},msg:[['Você','A porta de pedra está fechada por dentro, sem fechadura. Deve haver outra forma de abrir.']]}];
function abreAlavancas(){
  if(dlg||P.dead||MD)return;var d=D();
  if(d.lev.ok)return talk([['Você','As seis alavancas travaram nas posições certas. Os discos brilham em roxo.']]);
  abreM({t:'Seis alavancas',r:function(){
    var b='';for(var i=0;i<6;i++)b+='<button class="v'+(d.lev[i]?' on':'')+'" data-a="l'+i+'">'+(i+1)+(d.lev[i]?' ▲':' ▼')+'</button>';
    return '<p>Alavancas de 1 a 6, da esquerda para a direita.</p><div class="g">'+b+'</div><div class="g"><button data-a="ok">Puxar a corrente</button></div>'+pistas('alv')+pistas('rel')
  },a:function(a){
    if(a[0]==='l'&&a.length===2){var i=+a[1];d.lev[i]=d.lev[i]?0:1;som('porta');return}
    if(a==='ok'){
      var s=alavSol(),ok=true;for(var i=0;i<6;i++)if(!!d.lev[i]!==!!s[i])ok=false;
      if(ok){d.lev.ok=1;som('abalo');lembrar('pi_alv','Pirâmide Ônix','Acertei as seis alavancas da pirâmide. Usei a hora do relógio da sala anterior. A porta do norte abriu.');fechaM();say('A corrente desce. Em algum lugar, uma porta de pedra desliza.',5);return false}
      var n=2;fechaM();say('O teto estala. Algo está caindo.',3.5);crias(n);return false;
    }
  }});
}
OBS.pi3=pobs('pi3').concat([
  {x:100,y:60,my:-30,r:48,f:abreAlavancas},
  {x:172,y:58,my:-30,r:14,f:placaClue(1,'alv',function(){return 'As alavancas obedecem ao relógio da sala anterior: puxe para cima apenas as que têm número divisor exato da hora que ele marca. As outras ficam para baixo.'},'Um osso gravado, preso à parede, ao lado das alavancas:')},
  {x:116,y:140,my:-8,r:30,f:placaClue(2,'alv',function(){return 'Quem erra é servido ao que mora aqui.'},'Riscado no chão, raso e pressa:')}
]);
cena('pi3',[]);
window.SUBDRAW.pi3=function(){drawPi3();pdesenha('pi3')};

// ================= SALA 4: CENTRAL (a boca) =================
function mecs(){var d=D();return (d.m6?1:0)+(d.m8?1:0)+(d.m10?1:0)}
function checaFim(){
  var d=D();
  if(d.m6&&d.m8&&d.m10&&!d.fim){d.fim=1;som('abalo');lembrar('pi_fim','Pirâmide Ônix','Os três mecanismos da pirâmide estão ativados. Lá embaixo, na sala do centro, algo grande se mexeu.');say('Os três mecanismos convergem. Lá no centro da pirâmide, algo grande se mexe.',6)}
  else if(!d.fim)say('Um mecanismo estala e se acomoda. '+(mecs()===1?'Falta mais dois.':'Falta mais um.'),4.5);
}
var BOCA4=[{x:78,y:46},{x:162,y:46}];
function bocaPorta(x,i){
  var d=D(),fe=d.boc&&d.boc[i],pu=.5+.5*Math.sin(t*3+i);
  R('#050508',x-11,33,22,17);R('#22212b',x-12,32,24,2);R('#22212b',x-12,34,2,16);R('#22212b',x+10,34,2,16);
  if(fe){ // fechada: lábios de pedra costurados, rachados
    R('#2a2933',x-9,36,18,12);R('#363541',x-9,36,18,1);R('#14131a',x-8,42,16,2);
    for(var k=0;k<5;k++)R('#14131a',x-7+k*3,41,1,4);
    R('#14131a',x-3,36,1,5);R('#14131a',x+4,44,1,4);R('#6a1a22',x+1,38,1,3);
  }else{ // aberta: goela escura, dentes e língua pulsando
    R('#0a0508',x-9,36,18,12);R('#3a1018',x-6,43,12,4);g.globalAlpha=.5+.4*pu;R('#a8323e',x-5,44,10,2);g.globalAlpha=1;
    for(var k2=0;k2<5;k2++){R('#e8e0c8',x-8+k2*4,36,2,3+(k2%2));R('#cfc8b0',x-7+k2*4,46,2,2)}
    R('#9ec8a0',x-1,41,1,3+Math.round(pu*2));luzS(x,42,18,12,'#a8323e',.12);
  }
}
// alvos das duas bocas (só um tiro de verdade abre: o facão só arranha)
BOCA4.forEach(function(b,i){
  if(window.combateAlvo)combateAlvo({sc:'pi4',on:function(){var d=D();return !(d.boc&&d.boc[i])},x:function(){return b.x},y:function(){return b.y+1},r:10,
    hit:function(dano){
      if(dano<6){say('O facão só arranha a pedra da boca.',2);return}
      var d=D();d.boc=d.boc||[0,0];if(d.boc[i])return;d.boc[i]=1;som('abalo');
      if(window.combateFx)combateFx(b.x,b.y+4,12,'#9a9484');
      if(d.boc[0]&&d.boc[1]){d.u9=1;lembrar('pi_bocas','Pirâmide Ônix','Atirei nas duas bocas da parede da sala central com o bacamarte. Elas se fecharam e a porta do norte abriu.');say('As duas bocas se fecham de vez. Atrás de mim, uma porta de pedra desliza.',5)}
      else say('A boca engole o tiro e se fecha, rangendo. Falta a outra.',4);
    }});
});
function drawPi4(){
  var d=D(),i,pu=.5+.5*Math.sin(t*2);baseSala(40);
  // veias luminosas até o centro, uma por mecanismo
  function veia(ok,x0,y0,x1,y1){var n=24;for(var k=0;k<=n;k++){var x=x0+(x1-x0)*k/n,y=y0+(y1-y0)*k/n;g.globalAlpha=ok?.4+.3*pu:.18;R(ok?'#8a6aff':'#2a2430',Math.round(x),Math.round(y),2,2);g.globalAlpha=1}}
  veia(d.m6,14,110,100,110);veia(d.m8,226,110,140,110);veia(d.m10,120,58,120,92);
  // poça de saliva e anel de dentes
  g.globalAlpha=.3;pkDisc('#9ec8a0',120,110,42,20);g.globalAlpha=.4;pkDisc('#c8e8c0',120,110,32,15);g.globalAlpha=1;
  if(d.boss===2&&d.sel11===2){ // depois do selo da Boca, o chão volta a ser pedra lisa
    pkDisc('#2e2d36',120,110,22,11);pkDisc('#22212b',120,110,18,9);R('#14131a',104,110,32,1)
  }else if(d.boss===2){ // o chão se abriu: boca escura, borda de saliva seca e um brilho que sobe do fundo
        pkDisc('#3a3a2c',120,110,24,12);pkDisc('#14130e',120,110,21,10);pkDisc('#000',120,110,18,9);
    g.globalAlpha=.25+.2*pu;pkDisc('#8a6aff',120,112,12,6);g.globalAlpha=1;
    for(i=0;i<5;i++){var ha=t*.8+i*1.26;R('#c8b0ff',Math.round(120+Math.cos(ha)*10),Math.round(112+Math.sin(ha)*5),1,1)}
  }else pkDisc('#050508',120,110,16,8);
  var nd=14;for(i=0;i<nd;i++){var a=i/nd*Math.PI*2,tx=120+Math.cos(a)*30,ty=110+Math.sin(a)*14;R(d.fim?'#e8e0c8':'#8a8470',Math.round(tx)-1,Math.round(ty)-1,3,3)}
  if(d.fim&&!(d.boss===2)){g.globalAlpha=.3+.2*pu;pkDisc('#8a6aff',120,110,14,7);g.globalAlpha=1}
  // gotas do teto
  for(i=0;i<7;i++){var ph=(t*.55+i*.31)%1,gx=90+((i*37)%60),gy=48+ph*(i%2?62:80);g.globalAlpha=.8;R('#cfe8c8',gx,Math.round(gy),1,2+Math.round(ph*2));g.globalAlpha=1;
    if(ph>.94){g.globalAlpha=.5;R('#cfe8c8',gx-2,Math.round(48+(i%2?62:80)+1),5,1);g.globalAlpha=1}}
  for(i=0;i<4;i++){var fx=94+i*16;R('#7fb88a',fx,46+i%2,1,5+(i%3)*2);R('#cfe8c8',fx,50+(i%3)*2,1,2)}
  esqueleto(30,76,11);esqueleto(176,132,13);cogumelos(210,70);cogumelos(28,140);
  bocaPorta(BOCA4[0].x,0);bocaPorta(BOCA4[1].x,1);
  if(window.BOCA)BOCA.chao();
  vig(.86);
}
PORTAS.pi4=[
  {l:'s',x:120,al:'pi3',ax:210,ay:66},
  {l:'w',y:110,al:'pi5',ax:MZ.W-30,ay:MZ.exitY},
  {l:'e',y:110,al:'pi7',ax:24,ay:110,trava:function(){return !D().u7},msg:[['Você','Uma porta de pedra com um buraco de fechadura em forma de osso. Trancada.']],abre:function(){if(pack.chavePir7>0){pack.chavePir7--;if(!pack.chavePir7)delete pack.chavePir7;D().u7=1;som('porta');say('A chave de osso gira. A porta leste destrava.',4);return true}}},
  {l:'n',x:120,al:'pi9',ax:120,ay:146,trava:function(){return !D().u9},msg:[['Você','A porta de pedra está selada. Dos dois lados dela, na parede, há uma boca aberta, seca e cheia de dentes.'],['Você','Acho que elas precisam ser acertadas. De longe.']]}
];
OBS.pi4=pobs('pi4').concat([{x:120,y:110,my:-4,r:28,f:function(){
  if(dlg||P.dead||MD)return;var d=D();
  if(!d.fim)return talk([['Você','Um líquido grosso e morno pinga do teto e se junta numa poça redonda, com dentes de osso em volta.'],['Você','Parece saliva. Alguma coisa aqui está esperando. Ainda está dormindo, ou presa.'],['Você','As três veias no chão levam às portas. Nenhuma está acesa.'.replace('Nenhuma está acesa.',mecs()?'Algumas já estão acesas.':'Nenhuma está acesa.')]]);
  if(d.boss===2&&d.sel11===2)return talk([['Você','O chão do meio da sala voltou a ser pedra lisa, sem fresta. Como se nunca tivesse se aberto.'],['Você','O que havia embaixo já me deu o que tinha para dar.']]);
  if(d.boss===2)return talk([['Você','O chão se abriu no meio da sala, onde ficava a poça. Dentro do buraco não há fundo, só um brilho roxo, devagar, como uma respiração.'],['Você','Não tem escada. Só dá para descer de um jeito.']],function(){
    pirFade(function(){go('pi11',120,138);dlg=null},'Eu me jogo.')
  });
  if(window.BOCA&&BOCA.ativo())return;
}}]);
cena('pi4',[]);
window.SUBDRAW.pi4=function(){drawPi4();pdesenha('pi4')};
OBS.pi4=pobs('pi4').concat(OBS.pi4.slice(pobs('pi4').length));

// ================= salas laterais =================
// ---- SALA 5: labirinto (pistas dos vasos escondidas em dois becos sem saída) ----
function drawPi5(){
  var d=D(),i;baseSala(50,0,MZ.W,MZ.H);
  esqueleto(MZ.xy(0,MZ.ent).x+6,MZ.oy-2,15);cogumelos(MZ.W-30,MZ.H-26);cogumelos(60,MZ.H-30);
  // paredes do labirinto: cume de pedra com sombra
  MZ.sol.forEach(function(w){
    var x=w[0],y=w[1],ww=w[2],hh2=w[3];
    R('#050508',x-1,y-1,ww+2,hh2+3);R('#22212b',x,y,ww,hh2);R('#33323d',x,y,ww,2);R('#14131a',x,y+hh2-1,ww,1);
    if(ww>hh2){for(var j=x+6;j<x+ww-2;j+=12)R('#14131a',j,y+2,1,hh2-3)}else{for(var j2=y+6;j2<y+hh2-2;j2+=12)R('#14131a',x+1,j2,ww-2,1)}
  });
  // lajes gravadas nos dois becos
  MZ.clue.forEach(function(k,n){var p=MZ.xy(k.c,k.r);placa(p.x-7,p.y-6,14,11);luzS(p.x,p.y,16,12,'#8a6aff',.1)});
  // botão de pedra perto da porta final (oeste, a que leva à sala 6), e a trilha de luz que ele abre
  var bx=28,by=MZ.entY-9;
  if(d.atalho){
    var yy2=MZ.exitY;g.globalAlpha=.55+.25*Math.sin(t*3);
    for(var xx=MZ.ox+12;xx<MZ.W-34;xx+=8)R('#2ac8b0',xx,yy2,3,1);
    for(var y3=MZ.exitY;y3<MZ.entY;y3+=8)R('#2ac8b0',MZ.ox+12,y3,1,3);
    g.globalAlpha=1;
  }
  R('#050508',bx-7,by-4,14,11);R('#2c2b36',bx-6,by-3,12,9);R('#3a3946',bx-6,by-3,12,1);
  if(d.atalho){R('#14131a',bx-4,by-1,8,5);R('#1f6a60',bx-3,by,6,3);R('#2ac8b0',bx-3,by,6,1);luzS(bx,by+1,16,10,'#2ac8b0',.18)}
  else{R('#14131a',bx-4,by-2,8,6);R('#a8323e',bx-3,by-3,6,5);R('#d9372f',bx-3,by-3,6,2);R('#ff8a7a',bx-2,by-3,2,1);g.globalAlpha=.4+.3*Math.sin(t*3);luzS(bx,by,16,10,'#d9372f',.2);g.globalAlpha=1}
  vig(.84);
}
PORTAS.pi5=[{l:'e',y:MZ.exitY,al:'pi4',ax:26,ay:110},{l:'w',y:MZ.entY,al:'pi6',ax:216,ay:110}];
reg('pi5',drawPi5,[],[]);
SC.pi5={w:MZ.W,h:MZ.H,x0:12,x1:MZ.W-12,y0:58,y1:MZ.H-14,sol:MZ.sol};
OBS.pi5=pobs('pi5').concat([{x:28,y:MZ.entY-6,my:-8,r:16,f:function(){
  if(dlg||P.dead||MD)return;var d=D();
  if(d.atalho)return talk([['Você','O botão já está afundado. O caminho reto continua aberto.']]);
  d.atalho=1;MZ.abreAtalho();som('abalo');
  talk([['Você','Um botão de pedra, perto da porta. Aperto.'],['','(Pedra arrastando em todo o labirinto. Um caminho reto se abriu até a porta de trás.)']]);
}}]).concat(MZ.clue.map(function(k,n){
  var p=MZ.xy(k.c,k.r);
  return {x:p.x,y:p.y,my:-6,r:18,f:placaClue(n+1,'vas',function(){return n===0?'A Terra não fica ao lado da Água.':'O Sangue fica à esquerda da Cinza.'},'Uma laje gravada, caída no chão do beco:')};
}));
// ---- SALA 6: vasos ----
function drawPi6(){
  var d=D(),i;baseSala(60);
  R('#0a090d',40,22,140,22);R('#2c2b36',40,20,140,2);
  var cor=['#6a4a2a','#3a6ab8','#a8323e','#8a8478'];
  for(i=0;i<4;i++){var vx=56+i*32;R('#050508',vx-8,26,16,18);pkDisc('#3a3946',vx,34,7,8);R(cor[d.vaso[i]],vx-5,28,10,4);R('#1a1a20',vx-6,38,12,5);R(d.vaso.ok?'#8a6aff':'#6e6858',vx-4,45,8,1)}
  // pedestal de osso
  R('#050508',186,22,26,22);R('#3a3946',188,34,22,10);R('#5a5848',190,32,18,3);
  if(d.m6&&!d.k7)pkDisc('#cfc8b0',199,28,3,4);
  placa(10,16,16,26);esqueleto(70,100,19);esqueleto(150,120,21);cogumelos(210,140);
  vig(.84);
}
PORTAS.pi6=[{l:'e',y:110,al:'pi5',ax:30,ay:MZ.entY}];
reg('pi6',drawPi6,[],[
  {x:112,y:62,my:-24,r:44,f:function(){
    if(dlg||P.dead||MD)return;var d=D();
    if(d.m6)return talk([['Você','Os quatro vasos estão na ordem certa. O mecanismo já destravou.']]);
    abreM({t:'Quatro vasos',r:function(){
      var b='';for(var i=0;i<4;i++)b+='<button class="v" data-a="v'+i+'">'+VASO_N[d.vaso[i]]+'</button>';
      return '<p>Da esquerda para a direita. Toque num vaso para trocar o que há dentro.</p><div class="g">'+b+'</div><div class="g"><button data-a="ok">Despejar tudo</button></div>'+pistas('vas')
    },a:function(a){
      if(a[0]==='v'&&a.length===2){var i=+a[1];d.vaso[i]=(d.vaso[i]+1)%4;return}
      if(a==='ok'){
        var ok=true;for(var i=0;i<4;i++)if(d.vaso[i]!==VASO_SOL[i])ok=false;
        if(ok){d.vaso.ok=1;d.m6=1;som('abalo');fechaM();lembrar('pi_vaso','Pirâmide Ônix','Resolvi os vasos de raiz da sala do oeste. Um pedestal revelou uma chave de osso.');say('Os vasos escorrem para dentro do chão. No pedestal, uma chave de osso.',5);checaFimLater();return false}
        say('Tudo se mistura e escorre de volta. A ordem não está certa.',3.5);fechaM();return false;
      }
    }});
  }},
  {x:199,y:60,my:-20,r:18,f:function(){
    if(dlg||P.dead||MD)return;var d=D();
    if(!d.m6)return talk([['Você','Um pedestal de osso, vazio. Parece esperar alguma coisa.']]);
    if(!d.k7){d.k7=1;pack.chavePir7=(pack.chavePir7||0)+1;som('item');return talk([['Você','Pego a chave de osso. Ela é quente.'],['','(Chave de osso (leste) adicionada.)']])}
    talk([['Você','O pedestal está vazio. Levei a chave.']])
  }},
  {x:18,y:58,my:-30,r:12,f:placaClue(3,'vas',function(){return 'A Cinza fica entre a Água e a Terra. A Água nunca fica numa ponta.'},'Num osso do canto, gravado fundo:')}
]);
// ---- SALA 7: o chão que cai (a trilha segura; pistas de um lado, regra dos dentes do outro) ----
var T7={x:48,y:58,cs:24,C:6,R:4};
var PATH7=[[0,1],[1,1],[2,1],[2,2],[3,2],[3,3],[4,3],[5,3]]; // coluna,linha (oeste→leste, de cima para baixo)
function seguro7(c,r){return PATH7.some(function(p){return p[0]===c&&p[1]===r})}
function tile7(x,y){
  if(x<T7.x||x>=T7.x+T7.C*T7.cs)return null;
  var c=Math.floor((x-T7.x)/T7.cs),r=Math.max(0,Math.min(T7.R-1,Math.floor((y-T7.y)/T7.cs)));
  return [c,r];
}
window.PIR.PATH7=PATH7;window.PIR.tile7=tile7;window.PIR.seguro7=seguro7;
function drawPi7(){
  var d=D(),c,r;baseSala(70);
  // poço
  R('#020204',T7.x,T7.y,T7.C*T7.cs,T7.R*T7.cs);
  for(r=0;r<T7.R*3;r++){R(r%2?'#07040a':'#0a0508',T7.x,T7.y+r*8,T7.C*T7.cs,3)}
  g.globalAlpha=.25+.1*Math.sin(t*1.5);R('#a8323e',T7.x+30,T7.y+40,2,2);R('#a8323e',T7.x+96,T7.y+70,2,2);g.globalAlpha=1;
  d.f7=d.f7||[];
  for(c=0;c<T7.C;c++)for(r=0;r<T7.R;r++){
    var x=T7.x+c*T7.cs,y=T7.y+r*T7.cs;
    if(d.f7.indexOf(c+','+r)>=0){ // laje que já cedeu: sobram dentes de pedra na borda
      R('#2c2b36',x,y,3,2);R('#2c2b36',x+21,y,3,3);R('#2c2b36',x,y+22,2,2);R('#2c2b36',x+22,y+21,2,3);continue}
    if(d.ok7&&seguro7(c,r)){R('#050508',x,y,24,24);R('#1c4a44',x+1,y+1,22,22);R('#2ac8b0',x+1,y+1,22,1);R('#2ac8b0',x+1,y+1,1,22);R('#12302c',x+2,y+21,21,2);R('#3ee0c8',x+2,y+2,20,1);luzS(x+12,y+12,20,14,'#2ac8b0',.14)}
    else{R('#050508',x,y,24,24);R('#2a2933',x+1,y+1,22,22);R('#363541',x+1,y+1,22,1);R('#363541',x+1,y+1,1,22);R('#17161c',x+2,y+21,21,2)}
    var k=(c*7+r*13)%5;R('#17161c',x+4+k*3,y+5,1,3);R('#17161c',x+5+k*3,y+8,3,1);R('#3d3c49',x+14,y+14,5,1);
  }
  // bordas das plataformas
  R('#050508',T7.x-3,58,3,96);R(HI,T7.x-2,58,1,96);R('#050508',T7.x+T7.C*T7.cs,58,3,96);R(HI,T7.x+T7.C*T7.cs+1,58,1,96);
  placa(14,16,16,26);placa(32,16,16,26);placa(196,16,16,26);placa(214,16,16,26);
  esqueleto(14,108,23);cogumelos(210,130);
  vig(.84);
}
PORTAS.pi7=[{l:'w',y:110,al:'pi4',ax:214,ay:110},{l:'e',y:110,al:'pi8',ax:24,ay:110}];
reg('pi7',drawPi7,[],[
  {x:22,y:58,my:-30,r:14,f:placaClue(1,'cai',function(){return 'Só pisei em oito lajes. Contando de oeste para leste, cada coluna tem: 1, 1, 2, 2, 1 e 1 lajes seguras.'},'Gravado num osso preso à parede:')},
  {x:40,y:58,my:-30,r:14,f:placaClue(2,'cai',function(){return 'Contando de cima para baixo, cada linha tem: nenhuma, 3, 2 e 3 lajes seguras.'},'Outro osso gravado:')},
  {x:22,y:118,my:-6,r:22,f:function(){if(dlg||P.dead)return;talk([['Você','Um esqueleto no limite do poço. Na mão, um osso gravado.'],['Gravado','"A trilha é uma só. Sem ramos, sem saltos na diagonal. Duas lajes seguras só se encostam quando uma leva à outra. Eu entrei pela segunda linha, contando de cima."']])}},
  {x:204,y:58,my:-30,r:14,f:placaClue(1,'den',function(){return 'Cada dente, ao ser empurrado, empurra também os dois vizinhos. Os das pontas só têm um.'},'Gravado num osso preso à parede:')},
  {x:222,y:58,my:-30,r:14,f:placaClue(2,'den',function(){return 'A boca só descansa com todos os dentes recolhidos.'},'Outro osso gravado:')}
]);
function cai7(c,r){
  var d=D();d.f7=d.f7||[];d.f7.push(c+','+r);
  P.V-=10;flash=.35;som('abalo');
  P.x=30;P.y=108;
  if(P.V<=0){morteMsg='O chão cedeu. Não houve fundo para encontrar.'}
  say('A laje desaba. Caio, bato nas pedras do fundo e subo de volta, sangrando.',4);
}
// ---- SALA 8: dentes ----
function drawPi8(){
  var d=D(),i;baseSala(80);
  R('#0a090d',28,22,170,22);R('#2c2b36',28,20,170,2);
  for(i=0;i<8;i++){var tx=38+i*20,up=d.dentes[i];R('#050508',tx-5,24,10,18);R(up?'#e8e0c8':'#5a5848',tx-3,up?24:30,6,up?14:6);R(up?'#fff':'#7a7868',tx-1,up?26:31,1,3)}
  R('#050508',208,22,22,22);R('#3a3946',210,34,18,10);R('#5a5848',212,32,14,3);
  if(d.m8&&!d.k9){luzS(219,30,24,12,'#c9a24a',.2);window.spriteBacamarte(212,32,-.25,false,true)}
  placa(10,16,16,26);esqueleto(70,100,27);esqueleto(150,124,29);cogumelos(30,140);
  vig(.84);
}
PORTAS.pi8=[{l:'w',y:110,al:'pi7',ax:214,ay:110}];
reg('pi8',drawPi8,[],[
  {x:112,y:62,my:-24,r:50,f:function(){
    if(dlg||P.dead||MD)return;var d=D();
    if(d.m8)return talk([['Você','Os oito dentes estão recolhidos. O mecanismo já destravou.']]);
    abreM({t:'Oito dentes',r:function(){
      var b='';for(var i=0;i<8;i++)b+='<button class="v'+(d.dentes[i]?' on':'')+'" data-a="d'+i+'">'+(i+1)+(d.dentes[i]?' ▲':' ▽')+'</button>';
      return '<p>▲ é dente de fora. Quero todos ▽ (recolhidos).</p><div class="g">'+b+'</div>'+pistas('den')
    },a:function(a){
      if(a[0]==='d'&&a.length===2){
        dentePress(d.dentes,+a[1]);som('porta');
        if(d.dentes.every(function(v){return !v})){d.m8=1;fechaM();lembrar('pi_dentes','Pirâmide Ônix','Recolhi os oito dentes da sala do leste. Um pedestal revelou um bacamarte moldado em osso.');say('Os dentes se recolhem. No pedestal, uma arma de osso.',5);checaFimLater();return false}
      }
    }});
  }},
  {x:219,y:60,my:-20,r:18,f:function(){
    if(dlg||P.dead||MD)return;var d=D();
    if(!d.m8)return talk([['Você','Um pedestal de osso, vazio.']]);
    if(!d.k9){d.k9=1;som('item');window.combateDarArma&&combateDarArma('bacamarte');pack.bala=Math.min(30,(pack.bala||0)+30);return talk([['Você','No pedestal, uma arma moldada em osso: cano largo, boca em sino, coronha lisa de tanto ser segurada.'],['Você','É pesada. Deve demorar a recarregar, mas vai bater forte.'],['','(Bacamarte de osso na mochila, com 30 balas de chumbo. Ele foi para um quadrado de uso rápido no canto da tela. Em Mochila > Equipamentos dá para trocar.)']])}
    talk([['Você','O pedestal está vazio.']])
  }},
  {x:18,y:58,my:-30,r:12,f:placaClue(3,'den',function(){return 'Se o dente da ponta estiver de fora, comece por ele.'},'Num osso do canto, gravado fundo:')}
]);
// ---- SALA 9: antecâmara norte (regra dos sinos) ----
function drawPi9(){baseSala(90);placa(60,16,16,26);placa(150,16,16,26);esqueleto(100,100,31);esqueleto(176,130,33);cogumelos(30,70);vig(.84)}
PORTAS.pi9=[{l:'s',x:120,al:'pi4',ax:120,ay:66},{l:'n',x:120,al:'pi10',ax:120,ay:146}];
reg('pi9',drawPi9,[],[
  {x:68,y:58,my:-30,r:16,f:placaClue(1,'sin',function(){return 'Quatro sinos repetem o que a boca ouviu. Ouça a ordem inteira e repita sem errar.'},'Gravado num osso preso à parede:')},
  {x:158,y:58,my:-30,r:16,f:placaClue(2,'sin',function(){return 'Cada rodada é um toque mais longa que a anterior. Seis vezes até ela se calar.'},'Outro osso gravado:')},
  {x:100,y:112,my:-6,r:24,f:function(){if(dlg||P.dead)return;talk([['Você','Um esqueleto sentado com uma corda de sino enrolada no pescoço.'],['Gravado','"Eu esqueci o quinto toque."']])}}
]);
// ---- SALA 10: sinos ----
var SCOR=['#d9372f','#3a6ab8','#e0c84a','#4aa860'];
function drawPi10(){
  var d=D(),i,sn=d.sino;baseSala(100);
  R('#0a090d',40,18,160,30);R('#2c2b36',40,16,160,2);
  for(i=0;i<4;i++){var bx=62+i*38,lit=window.PIR.luz===i&&performance.now()<(window.PIR.luzFim||0);R('#3a3946',bx,18,1,8);pkDisc(lit?'#fff':(sn.n>6?'#8a6aff':SCOR[i]),bx,32,7,8);R('#1a1a20',bx-7,38,14,2);if(lit)luzS(bx,32,22,18,SCOR[i],.4)}
  placa(10,16,16,26);esqueleto(70,100,35);esqueleto(150,120,37);cogumelos(210,140);
  QUEDA10.forEach(function(q){
    var k=Math.min(1,q.t/1.2);
    g.globalAlpha=.15+.35*k;pkDisc('#000',Math.round(q.x),Math.round(q.y+4),Math.round(2+k*7),Math.round(1+k*3));g.globalAlpha=1;
    var vt=window.COMBATE_API&&COMBATE_API.TIPOS.verme;
    if(vt)vt.draw({x:q.x,y:q.y-(1-k)*130,hp:1,nasc:1,ph:0,flash:0});
  });
  vig(.84);
}
PORTAS.pi10=[{l:'s',x:120,al:'pi9',ax:120,ay:66}];
function caiMinhocas(){
  var vivos=window.INIM.filter(function(e){return e.sc==='pi10'&&e.k==='verme'&&e.hp>0}).length;
  for(var i=0;i<2&&vivos+QUEDA10.length<6;i++)QUEDA10.push({x:50+rnd(140),y:84+rnd(60),t:0});
}
window.PIR.QUEDA10=QUEDA10;
function tocaSino(i,dur){som('sininho');window.PIR.luz=i;window.PIR.luzFim=performance.now()+(dur?dur*1000:450)}
var seqToca=false;
function abreSinos(){
  if(dlg||P.dead||MD||seqToca)return;var d=D(),sn=d.sino;
  if(d.m10)return talk([['Você','Os quatro sinos ficaram quietos. O mecanismo já destravou.']]);
  var entrada=[];
  abreM({t:'Quatro sinos',r:function(){
    var b='';for(var i=0;i<4;i++)b+='<button data-a="s'+i+'"><span class="sn" style="display:inline-block;background:'+SCOR[i]+'"></span></button>';
    return '<p>Rodada '+sn.n+' de 6. Ouça e repita.</p><div class="g"><button data-a="ouvir">Ouvir a sequência</button></div><div class="g">'+b+'</div><p>Toques: '+entrada.length+'/'+sn.n+'</p>'
  },a:function(a){
    if(a==='ouvir'){ // fecha o painel e mostra os sinos tocando na sala; depois o painel volta
      fechaM();seqToca=true;ui=true;
      for(var k=0;k<sn.n;k++)(function(k){setTimeout(function(){tocaSino(sn.seq[k],.55)},700+k*900)})(k);
      setTimeout(function(){seqToca=false;ui=false;if(sc==='pi10'&&!dlg&&!P.dead)abreSinos()},700+sn.n*900+400);
      return false;
    }
    if(a[0]==='s'&&a.length===2){
      var i=+a[1];tocaSino(i);entrada.push(i);
      for(var k=0;k<entrada.length;k++)if(entrada[k]!==sn.seq[k]){entrada.length=0;caiMinhocas();fechaM();say('Errado! Os sinos se calam e duas minhocas despencam do teto.',4);return false}
      if(entrada.length===sn.n){
        entrada.length=0;sn.n++;
        if(sn.n>6){d.m10=1;fechaM();lembrar('pi_sinos','Pirâmide Ônix','Repeti os seis toques dos sinos na sala do norte. O terceiro mecanismo da pirâmide está pronto.');say('O último toque ecoa para baixo. Os sinos se calam.',5);checaFimLater();return false}
        say('Certo. A boca pede mais um toque.',3);
      }
    }
  }});
}
reg('pi10',drawPi10,[],[
  {x:120,y:62,my:-24,r:56,f:abreSinos},
  {x:18,y:58,my:-30,r:12,f:placaClue(3,'sin',function(){return 'Seis é o fim. Depois, silêncio.'},'Num osso do canto, gravado fundo:')}
]);

// ================= SALA 11: a sala do mendigo (depois da Boca) =================
// Cai-se do buraco da sala 4. Olho laranja no chão, o mendigo sozinho, de frente. No fim da conversa o selo laranja sobe do olho (mesma animação da Torre II).
function pirFade(meio,msg,fim){
  ui=true;
  var dv=document.createElement('div'),r=cv.getBoundingClientRect();
  dv.style.cssText='position:fixed;left:'+r.left+'px;top:'+r.top+'px;width:'+r.width+'px;height:'+r.height+'px;background:#000;opacity:0;transition:opacity .9s;z-index:99999;pointer-events:none';
  document.body.appendChild(dv);
  setTimeout(function(){dv.style.opacity='1'},30);
  if(msg)setTimeout(function(){say(msg,3)},300);
  setTimeout(function(){meio()},1100);
  setTimeout(function(){dv.style.opacity='0'},2000);
  setTimeout(function(){dv.remove();ui=false;if(fim)fim()},3000);
}
var selT11=null;
var SELY11=112; // pé do jogador acima disso = está atrás do selo, que então é desenhado por cima dele
function selo11(d){
  if(d.sel11===1){
    if(selT11===null)selT11=t;
    var h=selHp11(),k=Math.min(1,(t-selT11)/1.8),p=.5+.5*Math.sin(t*4),ph=Math.round(9*k),ok=Math.max(0,(k-.5)*2);
    g.globalAlpha=(.25+.2*p)*k;pkDisc('#ff7a10',120,114,24,12);g.globalAlpha=1;
    pkDisc('#3a1604',120,114,Math.round(12*k)+1,Math.round(6*k)+1);
    pkDisc('#2a303a',120,114,10,5);pkDisc('#4a5260',120,113,8,4);
    R('#3a4250',116,114-ph,8,ph);R('#5a6474',116,114-ph,2,ph);R('#1e2430',122,114-ph,2,ph);
    R('#8a96a8',114,112-ph,12,1);R('#6a7686',114,113-ph,12,1);
    if(k>=1){R('#ff9a30',119,108,2,3);R('#ffd890',119,108,2,1)}
    var oy=Math.round(114-ph-3-ok*6+Math.sin(t*3)*1.6),rr=Math.round(5*ok);
    if(rr>0){
      g.globalAlpha=.2+.2*p;pkDisc('#ff7a10',120,oy,rr+4,rr+4);g.globalAlpha=1;
      pkDisc('#3a1604',120,oy,rr+1,rr+1);pkDisc('#ff7a10',120,oy,rr,rr);pkDisc('#ffb050',119,oy-1,Math.max(1,rr-2),Math.max(1,rr-2));R('#fff0d0',118,oy-3,2,2);
      for(var q2=0;q2<4;q2++){var a=t*2+q2*1.57;R(q2%2?'#ffd890':'#ff9a30',Math.round(120+Math.cos(a)*(rr+5)),Math.round(oy+Math.sin(a)*(rr+2)),1,1)}
      for(var c2=0;c2<4-h;c2++){R('#1a0802',117+c2*2,oy-3+c2,1,3);R('#1a0802',118+c2,oy+c2,3,1)}
    }
  }else if(d.sel11===2){for(var i3=0;i3<7;i3++)R(i3%2?'#c85a10':'#ffb050',104+i3*5,112+(i3*7)%7,2,1)}
}
function drawPi11(){
  var d=D(),pu=.5+.5*Math.sin(t*3);
  baseSala(110);
  // olho no chão, enorme, que acompanha o jogador (laranja)
  for(var q=9;q>=1;q--)pkDisc(q%2?'#160c04':'#2a1608',120,114,q*14,Math.round(q*7));
  var dx=Math.max(-7,Math.min(7,Math.round((P.x-120)/12))),dy=Math.max(-3,Math.min(3,Math.round((P.y-114)/14)));
  pkDisc('#4a2208',120,114,32,16);pkDisc('#e8e0cc',120,114,28,14);pkDisc('#f4eee0',116,111,20,8);
  pkDisc('#b4500c',120+dx,114+dy,13,7);pkDisc('#ff9a20',120+dx,114+dy,9,5);pkDisc('#08060a',120+dx,114+dy,4,3);
  g.globalAlpha=.1+.06*pu;pkDisc('#ff8a20',120,114,36,18);g.globalAlpha=1;
  // selo laranja: pedestal sobe do centro do olho e a bolinha surge flutuando
  SC.pi11.sol=d.sel11===1?[[100,62,40,26],[110,100,20,16]]:[[100,62,40,26]];
  if(P.y>=SELY11)selo11(d); // jogador na frente do selo: o selo fica atrás dele
  // o mendigo, sozinho, de frente (gorro, saco)
  var by=84,mx=120;
  g.globalAlpha=.35;R('#0a0a10',mx-7,by+1,14,3);g.globalAlpha=1;
  R('#5a4a38',mx+6,by-9,6,8);R('#7a6a50',mx+6,by-9,6,1);R('#3e3226',mx+8,by-8,1,5);
  person(mx,by,{s:'#c9a07a',b:'#5a4a3a',h:'#3a3a40',l:'#3a3a48',fixo:1},0,false);
  R('#2a3a5a',mx-4,by-15,8,4);R('#3a4c70',mx-4,by-15,8,1);R('#1e2a44',mx-4,by-12,8,1);
  vig(.8);
}
ITEMS.seloboca={n:'Selo da Boca',tip:'Um selo laranja, quente como uma língua. Não tem preço: ninguém compraria isto.',tesouro:true};
ICON.seloboca={p:{o:'#3a1604',b:'#ff7a10',h:'#ffb050',w:'#fff0d0'},m:['...oooo...','..obbbbo..','.obhhbbbo.','.obhwbbbo.','.obbbhbbo.','.obbbbbbo.','.obbbbbbo.','..obbbbo..','...oooo...','..........']};
function selHp11(){var d=D();return d.selhp11===undefined?4:d.selhp11}
function ceuEstrelado(meio,depois){ // 3 s de céu estrelado (galáxia em forma de olho de muitas cores) + 3 s tremendo com a cena rolando, fade para branco, troca de lugar e fade in vindo do branco
  ui=true;
  var r=cv.getBoundingClientRect(),c=document.createElement('canvas');c.width=240;c.height=176;
  c.style.cssText='position:fixed;left:'+r.left+'px;top:'+r.top+'px;width:'+r.width+'px;height:'+r.height+'px;image-rendering:pixelated;opacity:0;transition:opacity .5s;z-index:99999;pointer-events:none;background:#000';
  document.body.appendChild(c);var x=c.getContext('2d'),T0=0,est=[],gal=[],i;
  function rr(n){return Math.random()*n}
  for(i=0;i<150;i++)est.push({x:rr(240),y:rr(176),f:rr(6),b:.3+rr(.7)});
  for(i=0;i<420;i++){ // olho: contorno de amêndoa + íris de estrelas coloridas embaralhadas
    var a=rr(Math.PI*2),k=Math.sqrt(rr(1)),ex=Math.cos(a)*70*k,ey=Math.sin(a)*(26*(1-Math.pow(Math.abs(Math.cos(a))*k,2.2)*.35))*k;
    gal.push({x:120+ex,y:88+ey,h:rr(360),b:.4+rr(.6),f:rr(6)})}
  for(i=0;i<160;i++){var a2=rr(Math.PI*2),k2=Math.sqrt(rr(1))*17;gal.push({x:120+Math.cos(a2)*k2,y:88+Math.sin(a2)*k2*.9,h:rr(360),b:.7+rr(.3),f:rr(6)})}
  function quad(){
    var tt=T0;x.fillStyle='#02030a';x.fillRect(0,0,240,176);
    var gr=x.createRadialGradient(120,88,6,120,88,110);gr.addColorStop(0,'rgba(90,40,120,.45)');gr.addColorStop(.5,'rgba(30,20,70,.3)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,0,240,176);
    est.forEach(function(e){x.globalAlpha=e.b*(.5+.5*Math.sin(tt*3+e.f));x.fillStyle='#e8ecff';x.fillRect(Math.round(e.x),Math.round(e.y),1,1)});
    gal.forEach(function(e){x.globalAlpha=Math.min(1,e.b*(.55+.45*Math.sin(tt*4+e.f)));x.fillStyle='hsl('+Math.round((e.h+tt*40)%360)+',90%,68%)';x.fillRect(Math.round(e.x),Math.round(e.y),1,1)});
    x.globalAlpha=.9;x.fillStyle='#fff6d8';x.fillRect(119,87,2,2);x.globalAlpha=1;
    if(tt>3){ // fase do tremor: tudo bizarro e piscando, como a igreja sinistra
      var f=Math.floor(tt*1000/70)%2,k=Math.min(1,(tt-3)/3);
      x.globalAlpha=(f?.5:.32)*(.5+.5*k);x.fillStyle=f?'#0a0004':'#4a0610';x.fillRect(0,0,240,176);x.globalAlpha=1;
      // olhos abertos pelo céu, que se abrem mais com o tempo e olham em direção ao centro
      [[22,20],[70,12],[196,18],[224,56],[30,140],[84,158],[168,150],[214,128],[120,40],[120,140]].forEach(function(o,n){
        if(k<n/12)return;var pr=f?2:-1,w=8+(n%3)*2;
        x.fillStyle='#1a0004';x.beginPath();x.ellipse(o[0],o[1],w+1,5,0,0,6.3);x.fill();
        x.fillStyle='#d8d0b8';x.beginPath();x.ellipse(o[0],o[1],w,4,0,0,6.3);x.fill();
        x.fillStyle='#e0a020';x.beginPath();x.ellipse(o[0]+pr,o[1],3,3,0,0,6.3);x.fill();
        x.fillStyle='#000';x.fillRect(o[0]+pr,o[1]-1,1,3)});
      if(f&&Math.random()<.35){x.globalCompositeOperation='difference';x.fillStyle='#fff';x.fillRect(0,0,240,176);x.globalCompositeOperation='source-over'}
      c.style.filter=f?'hue-rotate('+Math.round(k*140)+'deg) contrast(1.4)':'none';
    }
  }
  quad();setTimeout(function(){c.style.opacity='1'},30);
  var iv=setInterval(function(){T0+=.04;quad();
    if(T0>3){var k=Math.min(1,(T0-3)/3),m=1+k*5;c.style.transform='translate('+Math.round((Math.random()-.5)*2*m)+'px,'+Math.round((Math.random()-.5)*2*m)+'px) scale(1.03)'}
  },40);
  var w=document.createElement('div');
  w.style.cssText='position:fixed;left:'+r.left+'px;top:'+r.top+'px;width:'+r.width+'px;height:'+r.height+'px;background:#fff;opacity:0;transition:opacity .9s;z-index:100000;pointer-events:none';
  document.body.appendChild(w);
  setTimeout(function(){w.style.opacity='1'},6000);                 // fade out para branco
  setTimeout(function(){clearInterval(iv);c.remove();if(meio)meio()},7100); // tela toda branca: troca de lugar
  setTimeout(function(){w.style.opacity='0'},7300);                 // fade in vindo do branco
  setTimeout(function(){w.remove();if(depois)depois()},8300);
}
function quebraSelo(){
  var d=D();d.sel11=2;
  if(!d.selbocaDado){d.selbocaDado=1;pack.seloboca=(pack.seloboca||0)+1}
  if(window.combateFx){combateFx(120,100,40,'#ff7a10');combateFx(120,100,30,'#ffd890');combateFx(100,112,14,'#c85a10');combateFx(140,112,14,'#c85a10')}
  lembrar('pi_selo','Pirâmide Ônix','Quebrei o selo laranja que subiu do olho. Vi um céu cheio de estrelas, com uma galáxia no meio que parecia um olho feito de cores embaralhadas. Acordei em casa com o Selo da Boca e R$ 500,00 no bolso.');
  say('O selo se parte.',2.5);ui=true;
  setTimeout(function(){
    ceuEstrelado(function(){
      var aw=(window.alcAluguel&&alcAluguel.acordar)?alcAluguel.acordar():null;
      if(aw){go(aw.cena,aw.x,aw.y);if(!aw.semCasa&&window.alcCarroParaCasa)d.carM=alcCarroParaCasa()}else go('city',-140,330);
      dlg=null;
      if(!d.pago11){d.pago11=1;money+=50000}
    },function(){
      ui=false;
      var L=[['','Acordei com o selo partido na palma da mão. Virou um selo laranja, quente como uma língua. Não parece algo que alguém compraria.'],['','(Selo da Boca guardado)'],['','(+R$ 500,00)']];
      if(d.carM)L.push(['',d.carM]);
      talk(L);
    });
  },600);
}
if(window.combateAlvo)combateAlvo({sc:'pi11',r:13,x:function(){return 120},y:function(){return 104},on:function(){return D().sel11===1&&!ui},
  hit:function(){
    var d=D();d.selhp11=selHp11()-1;
    if(window.combateFx){combateFx(120,100,10,'#ff7a10');combateFx(120,100,5,'#ffd890')}
    if(d.selhp11<=0)quebraSelo();
  }});
var MEND11A=[['Mendigo?','Caiu bem. A Boca sempre engole para o mesmo lugar.'],['Você','Ainda é o mesmo lugar?'],['Mendigo?','As entradas são infinitas. Dessa vez você foi engolido.'],['Você','A Boca morreu.'],['Mendigo?','Ela não morre. Ela abre.'],['Você','Abre o quê?'],['Mendigo?','Abre o apetite pelo saber. A minhoca era o caminho, a boca é o que sobrou de uma fome muito velha.'],['Você','Fome por saber? Mas saber o quê?'],['Mendigo?','Ele te viu. Ele só vê quem sabe.'],['Você','Tudo fica mais confuso a cada passo.'],['Mendigo?','Não conseguiu agarrar nem mastigar, mas continua vendo.'],['Você','Quem está vendo?'],['Mendigo?','Quer tentar ver de volta?']];
var MEND11R=[
  [['Mendigo?','Quem come também é comido. É só uma questão de ordem.']],
  [['Mendigo?','Ela está com fome desde antes do chão ter nome.']],
  [['Mendigo?','O selo não é a saída. É só o que a saída deixa para trás.']]
];
function sobeSelo(){var d=D();d.sel11=1;selT11=null;if(d.selhp11===undefined)d.selhp11=4}
function perguntaVer(){
  var d=D();d.p11=1;
  abreM({t:'Mendigo?',r:function(){return '<p>Quer tentar ver de volta?</p><div class="g"><button data-a="sim">Sim</button><button data-a="nao">Não</button></div>'},
    a:function(a){
      if(a!=='sim'&&a!=='nao')return false;
      fechaM();d.p11=2;
      var L=a==='sim'?[['Você','Quero.'],['Mendigo?','Então talvez você precise de um novo selo.']]:[['Você','Não.'],['Mendigo?','Tudo bem, vai olhar de volta um dia.'],['Mendigo?','Não se esqueça de levar o selo. É importante.']];
      talk(L,function(){sobeSelo();talk([['','No meio do olho do chão, uma luz laranja acende em forma de selo. Pulsa devagar, como uma pálpebra tentando abrir.']])});
      return false;
    }});
}
reg('pi11',drawPi11,[[100,62,40,26]],[
  {x:120,y:94,my:-26,r:15,f:function(){
    if(dlg||P.dead||MD)return;
    var d=D();
    if(!d.p11){
      lembrar('pi_mend','Pirâmide Ônix','Caí do buraco da sala central numa sala com um olho laranja no chão. O mendigo estava lá, de pé, sozinho. Disse que as entradas são infinitas, que a Boca não morre, que ela abre, e que eu fui visto por alguém que só vê quem sabe.');
      return talk(MEND11A,perguntaVer);
    }
    if(d.p11===1)return talk([['Mendigo?','Quer tentar ver de volta?']],perguntaVer);
    d.mendV11=(d.mendV11||0)+1;
    talk(MEND11R[(d.mendV11-1)%MEND11R.length]);
  }}
]);

var dsP11=drawSparks;
drawSparks=function(){
  dsP11.apply(this,arguments);
  try{if(sc==='pi11'&&P.y<SELY11)selo11(D())}catch(e){console.error(e)}
};
function checaFimLater(){setTimeout(function(){try{checaFim()}catch(e){}},50)}

// ---------- fim das salas 5-10 já registradas; atualização por quadro ----------
var sp5=false,sp9=false;
var up=update;update=function(dt){
  var r=up.apply(this,arguments);
  try{
    if(sc==='pi5'){
      if(!sp5){sp5=true;var d5=D();d5.mz=d5.mz||[];if(d5.atalho&&!MZ.aberto)MZ.abreAtalho();
        MZ.mon.forEach(function(m,i){
          if(d5.mz[i]||window.INIM.some(function(e){return e.mzi===i&&e.hp>0&&e.sc==='pi5'}))return;
          var p=MZ.xy(m.c,m.r),e=combateInimigo('carne',p.x,p.y+4,'pi5',function(){d5.mz[i]=1});if(e){e.mzi=i;e.aggro=88}
        });}
    }else sp5=false;
    if(sc==='pi9'){
      if(!sp9){sp9=true;var d9=D();d9.g9=d9.g9||[0,0];
        [[62,96],[178,96]].forEach(function(p,i){
          if(d9.g9[i]||window.INIM.some(function(e){return e.gi===i&&e.hp>0&&e.sc==='pi9'}))return;
          var e=combateInimigo('gigante',p[0],p[1],'pi9',function(){d9.g9[i]=1;if(d9.g9[0]&&d9.g9[1]){say('Os dois montes de carne ficam parados, escorrendo. A sala fica em silêncio.',5);lembrar('pi_gig','Pirâmide Ônix','Na antecâmara do norte enfrentei duas crias de carne gigantes. Foram bem mais fortes que as pequenas das alavancas.')}});
          if(e){e.gi=i;e.aggro=120}
        });}
    }else sp9=false;
    if(sc==='pi7'&&!P.dead&&P.x>=T7.x+T7.C*T7.cs+4&&!D().ok7){D().ok7=1;som('abalo');say('As lajes certas se acendem, uma por uma. Agora dá para ver a trilha inteira.',5)}
    if(sc==='pi7'&&!P.dead&&!dlg){
      var tl=tile7(P.x,P.y);
      if(tl&&!seguro7(tl[0],tl[1])&&(D().f7||[]).indexOf(tl[0]+','+tl[1])<0)cai7(tl[0],tl[1]);
    }
    if(sc==='pi10'){
      for(var j=QUEDA10.length-1;j>=0;j--){var q10=QUEDA10[j];q10.t+=dt;if(q10.t>=1.2){QUEDA10.splice(j,1);combateInimigo('verme',q10.x,q10.y,'pi10');som('abalo')}}
    }else if(QUEDA10.length)QUEDA10.length=0;
    if(typeof sc==='string'&&sc==='pi3'){
      for(var i=QUEDA.length-1;i>=0;i--){var q=QUEDA[i];q.t+=dt;if(q.t>=1.2){QUEDA.splice(i,1);combateInimigo('carne',q.x,q.y,'pi3');som('abalo')}}
    }
  }catch(e){}
  return r;
};
window.PIR.QUEDA=QUEDA;window.PIR.mecs=mecs;window.PIR.checaFim=checaFim;
})();
