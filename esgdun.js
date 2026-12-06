// ================= DUNGEON DO ESGOTO DO CENTRO (opcional, sem ligação com a Torre Ônix) =================
// Entrada: a tampa de bueiro da Rua 4 (esgoto.js). Sempre começa escura. A sala 2 (bombas) liga uma luz fraca e amarelada na dungeon inteira.
// Salas (plano): 1 labirinto escuro com água caindo nas bordas · 2 bombas de energia · 3 exploração (jacarés, água, tesouros)
//   4 controle do fluxo da água · 5 depósito de caixas e válvula · 6 labirinto de tubulação · chefe: jacaré gigante (2 fases).
// PRONTO ATÉ AGORA: estrutura + sala 1. Estado no save: NT.esg.
(function(){
'use strict';
function D(){if(!NT.esg)NT.esg={v:1,luz:0,t1:{}};if(!NT.esg.t1)NT.esg.t1={};return NT.esg}
function hs(a,b){return Math.abs(Math.sin(a*12.9898+b*78.233)*43758.5453)%1}
function pino(ok,x,y,w,h){R(ok,x,y,w,h)}

// ---------- luz: sempre escuro; com a luz ligada (sala 2) fica fraca e amarelada, num raio maior ----------
function vigEsg(){
  var ligada=!!D().luz,px=P.x,py=P.y-8,r0=ligada?44:16,r1=ligada?140:68,gr=g.createRadialGradient(px,py,r0,px,py,r1);
  if(ligada){gr.addColorStop(0,'rgba(20,14,4,0)');gr.addColorStop(1,'rgba(8,6,2,.86)')}
  else{gr.addColorStop(0,'rgba(2,3,3,0)');gr.addColorStop(1,'rgba(2,3,3,.97)')}
  g.fillStyle=gr;g.fillRect(cam-4,camY-4,250,190);
  if(ligada){g.globalAlpha=.07;R('#e8c060',cam-4,camY-4,250,190);g.globalAlpha=1}
}
window.ESG={D:D,vig:vigEsg};

// ---------- sala 1: labirinto de água ----------
var M1={C:14,R:6,ox:34,oy:84,cs:38,th:12,ent:2};
M1.W=M1.ox+M1.C*M1.cs+44;M1.H=M1.oy+M1.R*M1.cs+44;
var WALLS=[],DEAD=[],EXROW=0;
(function(){
  var C=M1.C,R2=M1.R,seed=23,V=[],Hh=[],seen=[],r,c;
  function rn(){seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff}
  for(r=0;r<R2;r++){V[r]=[];Hh[r]=[];seen[r]=[];for(c=0;c<=C;c++){V[r][c]=1;Hh[r][c]=1;seen[r][c]=0}}
  var st=[[0,M1.ent]];seen[M1.ent][0]=1;
  while(st.length){
    var cur=st[st.length-1],cx=cur[0],cy=cur[1],nb=[];
    if(cx>0&&!seen[cy][cx-1])nb.push([cx-1,cy,'w']);
    if(cx<C-1&&!seen[cy][cx+1])nb.push([cx+1,cy,'e']);
    if(cy>0&&!seen[cy-1][cx])nb.push([cx,cy-1,'n']);
    if(cy<R2-1&&!seen[cy+1][cx])nb.push([cx,cy+1,'s']);
    if(!nb.length){st.pop();continue}
    var n=nb[Math.floor(rn()*nb.length)];
    if(n[2]==='e')V[cy][cx+1]=0;else if(n[2]==='w')V[cy][cx]=0;else if(n[2]==='s')Hh[cy+1][cx]=0;else Hh[cy][cx]=0;
    seen[n[1]][n[0]]=1;st.push([n[0],n[1]]);
  }
  // V[r][c]=parede vertical à esquerda da célula c (c=C é a borda direita); Hh[r][c]=parede horizontal acima da célula (r=R2 é a borda de baixo)
  Hh[R2]=[];for(c=0;c<C;c++)Hh[R2][c]=1;
  function abre(cx,cy){var o=[];if(cx>0&&!V[cy][cx])o.push([cx-1,cy]);if(cx<C-1&&!V[cy][cx+1])o.push([cx+1,cy]);if(cy>0&&!Hh[cy][cx])o.push([cx,cy-1]);if(cy<R2-1&&!Hh[cy+1][cx])o.push([cx,cy+1]);return o}
  var dist=[];for(r=0;r<R2;r++){dist[r]=[];for(c=0;c<C;c++)dist[r][c]=-1}
  var q=[[0,M1.ent]];dist[M1.ent][0]=0;
  while(q.length){var a=q.shift();abre(a[0],a[1]).forEach(function(b){if(dist[b[1]][b[0]]<0){dist[b[1]][b[0]]=dist[a[1]][a[0]]+1;q.push(b)}})}
  var ex=0;for(r=1;r<R2;r++)if(dist[r][C-1]>dist[ex][C-1])ex=r;EXROW=ex;
  V[M1.ent][0]=0;V[ex][C]=0; // entrada a oeste e saída a leste
  var ox=M1.ox,oy=M1.oy,cs=M1.cs,th=M1.th,h2=th/2;
  for(r=0;r<R2;r++)for(c=0;c<=C;c++)if(V[r][c])WALLS.push([ox+c*cs-h2,oy+r*cs-h2,th,cs+th,'v']);
  for(r=0;r<=R2;r++)for(c=0;c<C;c++)if(Hh[r][c])WALLS.push([ox+c*cs-h2,oy+r*cs-h2,cs+th,th,'h']);
  var dead=[];
  for(r=0;r<R2;r++)for(c=0;c<C;c++){if(abre(c,r).length===1&&!(c===0&&r===M1.ent)&&!(c===C-1&&r===ex))dead.push({c:c,r:r,d:dist[r][c]})}
  dead.sort(function(a,b){return b.d-a.d});
  DEAD=dead.slice(0,4).map(function(d){return {x:ox+d.c*cs+cs/2,y:oy+d.r*cs+cs/2+2,d:d.d}});
  M1.dist=dist;
})();
var PREMIOS; // sorteados uma vez por jogo e guardados no save
function premios(){
  var d=D();
  if(!d.pr){var tz=window.TESOUROS?TESOUROS.sorteia(2):[];d.pr=[{k:tz[0]||'bala',n:1},{k:tz[1]||'bala',n:1},{k:'bala',n:6},{k:'curativo',n:1}]}
  return d.pr;
}
SC.esg1={w:M1.W,h:M1.H,x0:12,x1:M1.W-12,y0:M1.oy+6,y1:M1.oy+M1.R*M1.cs-8,sol:WALLS};
ABRE.esg1=function(){return true};FECH.esg1='';

// ----- visual: calçada de pedra no meio da água suja. A água dos canos cai na correnteza e é a mesma água (mesma paleta e mesmo fluxo). -----
var AG={b:'#3c3f27',m:'#4b4d2e',l:'#66673a',s:'#8a8a4c',f:'#c4c27c',k:'#14150a'};
function paredeDeTijolo(x0,y0,w,h){
  R('#1e2423',x0,y0,w,h);
  for(var y=y0;y<y0+h;y+=8){
    var off=((y/8)|0)%2?8:0;
    R('#171c1b',x0,y,w,1);
    for(var x=x0-off+8;x<x0+w;x+=16){if(x>=x0)R('#171c1b',x,y,1,8)}
    for(var x2=x0;x2<x0+w;x2+=8){var q=hs(x2,y);if(q<.18)R('#283030',x2+1,y+2,6,4);else if(q>.9)R('#1a2a22',x2+2,y+1,4,5)}
  }
}
// um filete de água: vert = corre para baixo; senão corre para a direita. Mesmo desenho nos canais e nas quedas dos canos.
function fluxo(x,y,w,h,vert,vel){
  // fios ancorados no mundo (mesma coluna = mesmo fio em qualquer retângulo), então os canais emendam sem cortes
  var P0=170,n=vert?w:h,len=vert?h:w,o=vert?x:y,a0=vert?y:x,i,k,m;
  for(i=Math.ceil(o/2)*2;i<o+n-1;i+=2){
    var q=hs(i+11,vert?5:9),sp=vel*(.7+q*.8),L=10+((q*20)|0),s0=(t*sp+q*P0*3)%P0,col=q<.3?AG.m:q<.7?AG.l:AG.s,base=Math.floor(a0/P0)*P0;
    for(m=-1;m<=1;m++){
      var st=base+m*P0+s0;
      for(k=0;k<L;k++){
        var p=st+k;if(p<a0||p>=a0+len)continue;
        var off=Math.round(Math.sin(p*.3+t*2+i)*1.2),pos=i+off;if(pos<o||pos>=o+n)continue;
        var c=(k<2||k>L-3)?AG.m:col;
        if(vert)R(c,pos,p,1,1);else R(c,p,pos,1,1);
      }
      if(q>.65){var hp=Math.floor(st+L/2);if(hp>=a0&&hp<a0+len){if(vert)R(AG.f,i,hp,1,1);else R(AG.f,hp,i,1,1)}}
    }
  }
}
var LISTA=WALLS;
function coberto(px,py,self){
  for(var j=0;j<LISTA.length;j++){var w=LISTA[j];if(w===self)continue;if(px>=w[0]&&px<w[0]+w[2]&&py>=w[1]&&py<w[1]+w[3])return true}
  return false;
}
function aguaBase(r){var x=r[0],y=r[1],w=r[2],h=r[3];R(AG.b,x,y,w,h);fluxo(x,y,w,h,r[4]==='v',r[4]==='v'?30:26)}
function aguaBorda(r){ // mureta e espuma só onde o canal realmente acaba (nas emendas não há linha)
  var x=r[0],y=r[1],w=r[2],h=r[3],i;
  for(i=-1;i<=w;i++){
    if(!coberto(x+i,y-1,r)){R('#6a706a',x+i,y-1,1,1);if(i>=0&&i<w&&hs(x+i,y)<.2)R(AG.s,x+i,y,1,1)}
    if(!coberto(x+i,y+h,r)){R('#52584f',x+i,y+h,1,1);if(i>=0&&i<w&&hs(x+i,y+h)<.2)R(AG.s,x+i,y+h-1,1,1)}
  }
  for(i=0;i<h;i++){
    if(!coberto(x-1,y+i,r)){R('#6a706a',x-1,y+i,1,1);if(hs(y+i,x)<.2)R(AG.s,x,y+i,1,1)}
    if(!coberto(x+w,y+i,r)){R('#52584f',x+w,y+i,1,1);if(hs(y+i,x+w)<.2)R(AG.s,x+w-1,y+i,1,1)}
  }
}
function cano(x0,y,w,hh,seed,saidas){ // cano grande na parede, enferrujado; as saídas despejam água
  R('#0c0e0d',x0,y-1,w,hh+2);R('#454a4a',x0,y,w,hh);R('#667070',x0,y+1,w,2);R('#2a2f30',x0,y+hh-3,w,3);for(var rx=x0+hs(seed,1)*30;rx<x0+w;rx+=37+hs(seed,rx)*30)R('#6a4a28',rx,y+3,5,hh-7);
  for(var i=x0+10;i<x0+w-6;i+=hs(seed,i)<.5?44:56){R('#2a2f30',i,y-2,6,hh+4);R('#59615f',i+1,y-2,2,hh+4)}
  (saidas||[]).forEach(function(sx){ // bocal
    R('#0c0e0d',sx-6,y+hh-2,12,6);R('#2a251c',sx-5,y+hh-2,10,4);R(AG.m,sx-3,y+hh+1,6,2);
  });
}
function queda(sx,y0,y1){ // queda de água do bocal até a correnteza
  var h=y1-y0,w=8,x=sx-w/2;
  R(AG.b,x,y0,w,h);fluxo(x,y0,w,h,true,52);
  R(AG.f,x+1,y0,2,1);R(AG.l,x+w-2,y0,1,h);
  for(var k=0;k<5;k++){var ph=(t*2.2+k*.37+hs(sx,k))%1;R(AG.f,x-2+((k*3+ph*4)|0),y1-1-Math.round(Math.sin(ph*3.14)*3),1,1);R(AG.s,x+w+1-((k*2+ph*3)|0),y1-Math.round(Math.sin(ph*3.14)*2),1,1)}
}
var SAIDAS=[];for(var sxi=M1.ox+M1.cs*1.5;sxi<M1.W-40;sxi+=M1.cs*3)SAIDAS.push(Math.round(sxi));
function drawEsg1(){
  var d=D(),x0=Math.floor(cam)-4,y0=Math.floor(camY)-4,x1=x0+250,y1=y0+190,i,w;
  R('#0a0d0c',x0,y0,250,190);
  var topo=M1.oy-M1.th/2,fx=M1.ox-24,fy=topo,fw=M1.W-fx,fh=M1.R*M1.cs+M1.th;
  // calçada: lajes claras de pedra, com rejunte e desgaste
  R('#4a504a',fx,fy,fw,fh);
  for(i=Math.max(fx,x0-x0%20);i<Math.min(fx+fw,x1);i+=20)R('#3a403b',i,fy,1,fh);
  for(i=fy;i<fy+fh;i+=20)R('#3a403b',fx,i,fw,1);
  for(var gx=Math.max(fx,x0-x0%10);gx<Math.min(fx+fw,x1);gx+=10)for(var gy=fy;gy<fy+fh;gy+=10){
    var q=hs(gx,gy);if(q<.14)R('#555c55',gx+2,gy+2,6,5);else if(q>.92)R('#3d3a2a',gx+1,gy+3,8,3);else if(q>.86)R('#425044',gx+2,gy+2,3,3)
  }
  // parede de cima: tijolos e canos grandes que despejam na correnteza do topo
  paredeDeTijolo(0,0,M1.W,topo);
  cano(0,18,M1.W,14,5);cano(0,42,M1.W,12,9,SAIDAS);
  SAIDAS.forEach(function(sx){queda(sx,54,topo)});
  var by=M1.oy+M1.R*M1.cs+M1.th/2;paredeDeTijolo(0,by,M1.W,M1.H-by);cano(0,by+10,M1.W,14,13);
  // escada de ferro presa na parede de cima (canto oeste) e o feixe de luz fria que desce da tampa
  var lx=20;
  g.globalAlpha=.14;R('#b8c8d8',lx-10,0,20,topo+34);g.globalAlpha=.1;R('#b8c8d8',lx-8,topo+34,16,26);g.globalAlpha=1;
  R('#0c0e0d',lx-6,16,12,topo-16);R('#6a6a60',lx-5,16,1,topo-16);R('#6a6a60',lx+4,16,1,topo-16);R('#2a2a26',lx-4,16,1,topo-16);R('#2a2a26',lx+5,16,1,topo-16);
  for(var k=22;k<topo-2;k+=7)R('#56564c',lx-5,k,10,2);
  // grade enferrujada encaixada na parede leste, no fim do túnel
  var gy2=M1.oy+EXROW*M1.cs+M1.cs/2,gx2=M1.W-22;
  R('#0c0e0d',gx2-3,gy2-18,25,36);R('#2a2f30',gx2-2,gy2-17,24,2);R('#2a2f30',gx2-2,gy2-17,2,34);R('#2a2f30',gx2-2,gy2+15,24,2);
  R('#4a3a28',gx2,gy2-15,22,30);
  for(i=2;i<22;i+=4)R('#14100a',gx2+i,gy2-15,1,30);R('#14100a',gx2,gy2-5,22,1);R('#14100a',gx2,gy2+6,22,1);
  R('#7a5a30',gx2+3,gy2-15,1,3);R('#6a4a28',gx2+12,gy2+8,3,4);
  for(i=0;i<WALLS.length;i++){w=WALLS[i];if(w[0]+w[2]<x0||w[0]>x1||w[1]+w[3]<y0||w[1]>y1)continue;aguaBase(w)}
  for(i=0;i<WALLS.length;i++){w=WALLS[i];if(w[0]+w[2]<x0||w[0]>x1||w[1]+w[3]<y0||w[1]>y1)continue;aguaBorda(w)}
  // achados nos becos sem saída
  DEAD.forEach(function(dd,n){
    if(d.t1[n])return;
    R('#00000066',dd.x-6,dd.y+4,12,3);R('#3a2c18',dd.x-6,dd.y-4,12,9);R('#5a4426',dd.x-6,dd.y-4,12,2);R('#241a0c',dd.x-6,dd.y+1,12,1);R('#8a6a30',dd.x-1,dd.y-1,2,3);
  });
  vigEsg();
}
SUBDRAWREG('esg1',drawEsg1);
function SUBDRAWREG(id,fn){window.SUBDRAW[id]=fn}

// ---------- interação ----------
function sobe(){go('city',-424,664)}
function pega(n){
  var d=D(),p=premios()[n];if(d.t1[n]||dlg||P.dead)return;
  d.t1[n]=1;
  if(p.k==='bala'){var a=pack.bala||0,g2=Math.min(p.n,30-a);pack.bala=a+g2;talk([['Você','Uma sacola mofada entre os canos. Dentro, '+(g2>0?p.n+' balas de chumbo, secas por algum milagre.':'balas de chumbo, mas já estou com o máximo.')]]);if(window.combateFx)combateFx(P.x,P.y-6,6,'#c8ccd4');return}
  pack[p.k]=(pack[p.k]||0)+p.n;
  talk([['Você','Uma sacola mofada, esquecida no beco. Dentro: '+(ITEMS[p.k]?ITEMS[p.k].n.toLowerCase():p.k)+'.']]);
}
OBS.esg1=[
  {x:20,y:M1.oy+10,my:-18,r:16,f:function(){
    if(dlg||P.dead)return;
    talk([['Você','A escada de ferro sobe até a tampa. A rua está lá em cima.']],function(){sobe()});
  }},
  {x:M1.W-24,y:M1.oy+EXROW*M1.cs+M1.cs/2,my:-14,r:16,f:function(){
    if(dlg||P.dead)return;
    talk([['Você','A grade do fim do túnel está solta nas dobradiças. Empurro, e ela range.']],function(){go('esg2',26,128)});
  }}
].concat(DEAD.map(function(dd,n){return {x:dd.x,y:dd.y,my:-6,r:14,hide:function(){return !!D().t1[n]},f:function(){pega(n)}}}));

// ---------- água suja: encostar nas paredes queima ----------
function toca(){
  var a=P.x-6,b=P.y-5,c=P.x+6,e=P.y+5;
  for(var i=0;i<WALLS.length;i++){var w=WALLS[i];if(a<w[0]+w[2]&&c>w[0]&&b<w[1]+w[3]&&e>w[1])return true}
  return false;
}
function passo(dt){
  if(sc!=='esg1'||dlg||cut.on||bagOpen||mg.on||P.dead||ui)return;
  if(hitCd<=0&&toca()){
    P.V-=3;hitCd=.9;flash=.25;
    if(P.V<=0)morteMsg='A água do esgoto me queimou até eu desistir de levantar.';
    say(['A água suja queima na pele.','Esse líquido corrói. Melhor não encostar.','Ardeu. Preciso ficar longe das bordas.'][Math.floor(Math.random()*3)],2);
  }
}
var upE=update;
update=function(dt){var r=upE.apply(this,arguments);try{passo(dt)}catch(e){window.__esgErro=e}return r};

// ---------- entrada (chamada pela tampa em esgoto.js) ----------
window.esgEntrar=function(){
  var d=D();
  var ir=function(){go('esg1',20,M1.oy+16)};
  if(!d.vis){
    d.vis=1;
    lembrar('esg2','Esgoto','Desci pela tampa da Rua 4. Lá embaixo é escuro e as paredes de um labirinto são água suja caindo: encostar queima. Preciso achar o caminho certo.');
    return talk([['Você','(Desço pela escada de ferro, degrau por degrau.)'],['Você','O ar é grosso. Sinto o gosto de ferrugem na língua.'],['Você','Não enxergo quase nada. Só uma luz fria que vem lá de cima.']],ir);
  }
  ir();
};

// ================= SALA 2: BOMBAS DE ENERGIA =================
// Cinco bombas na parede de cima. Cada uma tem um manômetro. A placa só diz "quem respira pouco acorda primeiro": ligar da MENOR pressão para a MAIOR acende uma luz fraca e amarelada na dungeon inteira.
// Errar a ordem desliga tudo e dá um choque. A sala pode ser ignorada: sem a luz a dungeon fica mais difícil de enxergar (sala 3 em diante).
var B2={W:320,H:190,n:5,px:[78,124,170,216,262],py:58,my:132};
SC.esg2={w:B2.W,h:B2.H,x0:12,x1:B2.W-12,y0:64,y1:148,sol:B2.px.map(function(x){return [x-15,52,30,36]})};
ABRE.esg2=function(){return true};FECH.esg2='';
var lig=[],falhaT=0,okT=0,pulaT=0;
function ranks(){var d=D();if(!d.bo){var a=[0,1,2,3,4],i,j,x;for(i=4;i>0;i--){j=Math.floor(Math.random()*(i+1));x=a[i];a[i]=a[j];a[j]=x}
  var ident=a.every(function(v,k){return v===k});if(ident){x=a[0];a[0]=a[1];a[1]=x}d.bo=a}return d.bo}
function grade(x,y,flip){ // grade enferrujada encaixada na parede lateral
  var f=flip?-1:1;
  R('#0c0e0d',x-3,y-18,25,36);R('#2a2f30',x-2,y-17,24,2);R('#2a2f30',x-2,y-17,2,34);R('#2a2f30',x-2,y+15,24,2);R('#4a3a28',x,y-15,22,30);
  for(var i=2;i<22;i+=4)R('#14100a',x+i,y-15,1,30);R('#14100a',x,y-5,22,1);R('#14100a',x,y+6,22,1);R('#7a5a30',x+3,y-15,1,3);
}
var DIG={1:['.#.','##.','.#.','.#.','###'],2:['###','..#','###','#..','###'],3:['###','..#','.##','..#','###'],4:['#.#','#.#','###','..#','..#'],5:['###','#..','###','..#','###']};
function numero(n,x,y){R('#14110e',x-1,y-1,5,7);var r=DIG[n],a,b;for(a=0;a<5;a++)for(b=0;b<3;b++)if(r[a][b]==='#')R('#d8d4c0',x+b,y+a,1,1)}
function drawBomba(i,on){
  var cx=B2.px[i],x=cx-14,y=B2.py-6,rk=ranks()[i],tr=on?(Math.floor(t*30)%2?1:0):0;
  R('#00000066',x-1,y+30,32,4);
  R('#242a2b',x-1,y+28,32,5);R('#3a4244',x,y+28,30,2);                       // base chumbada
  R('#0c0e0d',x+2+tr,y+3,26,27);R('#485052',x+3+tr,y+4,24,25);R('#667070',x+3+tr,y+4,24,2);R('#2a3032',x+24+tr,y+6,3,23); // corpo
  R('#39413f',x+8+tr,y-4,14,8);R('#4c5654',x+9+tr,y-4,12,2);for(var k=0;k<3;k++)R('#262c2b',x+9+tr,y-1+k*2,12,1); // motor
  var pis=on?Math.round(Math.sin(t*18+i)*2):0;R('#a0a8a8',x+14+tr,y-9+pis,2,6);R('#6a7272',x+12+tr,y-10+pis,6,2); // haste
  R('#5a3a1c',x+5+tr,y+20,4,3);R('#5a3a1c',x+18+tr,y+9,3,4);                   // ferrugem
  // manômetro
  var mx=x+13+tr,my=y+15;R('#14110e',mx-6,my-6,13,13);R('#d8d4c0',mx-5,my-5,11,11);R('#ece6d0',mx-4,my-5,9,1);R('#14110e',mx-5,my-5,1,1);R('#14110e',mx+5,my-5,1,1);
  for(var m=0;m<5;m++){var ta=(200+m*35)*Math.PI/180;R('#8a8470',mx+Math.round(Math.cos(ta)*5),my+Math.round(Math.sin(ta)*5),1,1)}
  R('#a8323e',mx+4,my+2,2,3);R('#2a7a44',mx-5,my+2,2,3);
  var an=(200+rk*35)*Math.PI/180,jit=on?Math.sin(t*25)*.06:0;
  for(var L=0;L<=4;L++)R('#14110e',mx+Math.round(Math.cos(an+jit)*L),my+Math.round(Math.sin(an+jit)*L),1,1);
  R('#14110e',mx,my,1,1);
  numero(i+1,x+13+tr,y+23);
  // lâmpada de estado
  var ok=lig.indexOf(i)>=0,lc=falhaT>0?'#e0382a':ok||D().luz?'#e8c860':'#3a1a14';
  R('#0c0e0d',x+22+tr,y+5,5,5);R(lc,x+23+tr,y+6,3,3);
  if(ok||D().luz||falhaT>0){g.globalAlpha=.25+.1*Math.sin(t*6);R(lc,x+19+tr,y+2,11,11);g.globalAlpha=1}
}
function drawEsg2(){
  var d=D(),x0=Math.floor(cam)-4,y0=Math.floor(camY)-4,i;
  R('#0a0d0c',x0,y0,250,190);
  var W=B2.W,H=B2.H;
  // calçada de pedra e piso
  R('#4a504a',0,60,W,92);
  for(i=0;i<W;i+=20)R('#3a403b',i,60,1,92);for(i=60;i<152;i+=20)R('#3a403b',0,i,W,1);
  for(var gx=0;gx<W;gx+=10)for(var gy=60;gy<152;gy+=10){var q=hs(gx,gy+400);if(q<.14)R('#555c55',gx+2,gy+2,6,5);else if(q>.92)R('#3d3a2a',gx+1,gy+3,8,3);else if(q>.86)R('#425044',gx+2,gy+2,3,3)}
  // parede de cima, canos e a fiação dos cinco lampiões
  paredeDeTijolo(0,0,W,60);cano(0,12,W,12,21);cano(0,32,W,10,22);
  for(i=0;i<5;i++){var lx=B2.px[i];R('#14110e',lx,42,1,6);var lit=d.luz;R('#0c0e0d',lx-4,46,9,5);R(lit?'#f0d078':'#2a2418',lx-3,47,7,3);if(lit){g.globalAlpha=.22;R('#e8c060',lx-14,44,29,18);g.globalAlpha=1}}
  // placa de instruções, presa na parede
  R('#0c0e0d',17,34,34,22);R('#2c3030',18,35,32,20);R('#14100a',19,36,30,18);
  for(i=0;i<4;i++)R('#8a8470',22,39+i*3,22-(i%2)*6,1);
  R('#a8323e',40,50,6,2);
  // bombas
  for(i=0;i<5;i++)drawBomba(i,lig.indexOf(i)>=0||(d.luz&&true));
  // correnteza de baixo (mesma água da sala 1)
  var cy=152;R(AG.b,0,cy,W,H-cy);fluxo(0,cy,W,H-cy,false,26);R('#6a706a',0,cy-1,W,1);R('#52584f',0,H-2,W,2);
  // grades laterais (oeste volta, leste segue)
  grade(0,128,true);grade(W-22,128,false);
  // choque na falha
  if(falhaT>0){g.globalAlpha=.35*Math.min(1,falhaT);R('#d8e8ff',x0,y0,250,190);g.globalAlpha=1;for(i=0;i<5;i++){var sx=B2.px[i]+((hs(i,Math.floor(t*20))*10-5)|0);R('#fff8c0',sx,B2.py+8+((hs(sx,t*9)*10)|0),2,2)}}
  vigEsg();
}
window.SUBDRAW.esg2=drawEsg2;
function dica(){
  if(dlg||P.dead)return;
  var pr=ranks().indexOf(0)+1; // a primeira bomba a ligar (a de menor pressão), pelo número gravado nela
  lembrar('esg3','Esgoto','A placa da sala das bombas começa com "Ordem das Bombas: '+pr+'..." e o resto está ilegível. A primeira bomba a ligar é a número '+pr+'. Errar desliga tudo e dá choque.');
  talk([['Você','Uma placa presa na parede, quase apagada pela umidade:'],['Placa','BOMBAS · PARTIDA'],['Placa','Ordem das Bombas: '+pr+'...'],['Você','O resto está apagado. Não dá mais pra ler nada.']]);
}
function liga(i){
  var d=D();if(dlg||P.dead||falhaT>0||okT>0)return;
  if(d.luz)return talk([['Você','As cinco bombas já estão rodando. Uma luz amarelada fraca pulsa nos canos.']]);
  if(lig.indexOf(i)>=0)return say('Essa já está ligada.',2);
  var rk=ranks()[i];
  if(rk!==lig.length){
    lig=[];falhaT=1.4;P.V-=4;flash=.3;hitCd=.9;if(P.V<=0)morteMsg='Levei um choque do quadro das bombas. Não levantei mais.';
    return say('A bomba engasga. O quadro solta faíscas e tudo desliga.',3.5);
  }
  lig.push(i);
  if(lig.length===5){d.luz=1;okT=3;lig=[];
    talk([['Você','(Aciono a última bomba.)'],['','(Um estrondo longo corre pelos canos. As bombas pegam, uma por uma.)'],['Você','Uma luz amarelada, fraca, acende nos lampiões. Dá para enxergar mais longe em toda parte.']]);
    lembrar('esg4','Esgoto','Liguei as bombas na ordem certa. Uma luz fraca e amarelada acendeu em toda a dungeon.');
  }else say('A bomba pega. '+lig.length+' de 5.',2);
}
OBS.esg2=[
  {x:34,y:68,my:-20,r:16,f:dica},
  {x:20,y:128,my:-14,r:16,f:function(){if(dlg||P.dead)return;go('esg1',M1.W-30,M1.oy+EXROW*M1.cs+M1.cs/2)}},
  {x:B2.W-24,y:128,my:-14,r:16,f:function(){if(dlg||P.dead)return;talk([['Você','A grade do lado leste dá para um túnel mais largo.']],function(){go('esg3',26,166)})}}
].concat(B2.px.map(function(x,i){return {x:x,y:94,my:-24,r:16,f:function(){liga(i)}}}));
var upE2=update;
update=function(dt){var r=upE2.apply(this,arguments);try{if(sc==='esg2'&&!dlg){if(falhaT>0)falhaT-=dt;if(okT>0)okT-=dt}if(sc!=='esg2')lig=[]}catch(e){window.__esgErro=e}return r};
window.ESG.B2=B2;window.ESG.liga=liga;window.ESG.ranks=ranks;
window.ESG.H={D:D,hs:hs,AG:AG,fluxo:fluxo,aguaBase:aguaBase,aguaBorda:aguaBorda,paredeDeTijolo:paredeDeTijolo,cano:cano,grade:grade,vig:vigEsg,numero:numero,lista:function(l){LISTA=l||WALLS}};
window.ESG.M1=M1;window.ESG.EX=EXROW;window.ESG.WALLS=WALLS;window.ESG.DEAD=DEAD;
})();
