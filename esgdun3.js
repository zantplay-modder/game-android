// ================= ESGOTO · sala 5 (depósito de caixas) e sala 6 (labirinto de tubulação) =================
// Sala 5: empurre caixas para dentro da água (elas entopem o canal e viram ponte) até chegar na válvula, que abre o cano grande da parede leste.
// Sala 6: labirinto dentro de uma tubulação gigante, com jatos de vapor, jacarés e tesouros nos becos sem saída. A saída leva à sala final (ainda não feita).
// Estado no save: NT.esg (v5, c5, l5, j6, c6, l6, t6).
(function(){
'use strict';
var K=ESG.K,H=ESG.H,D=H.D,hs=H.hs,AG=H.AG,CS=K.CS,Y0=K.Y0;
var prev='';

// ================= SALA 5 · o depósito =================
var C5=20,R5=7,W5=C5*CS,H5=Y0+R5*CS+44;
// # = pilha fixa · ~ = canal de água · B = caixa · V = válvula · C = baú · . = chão
var GR=[
  '..#B.#'+'#'+'#..#..'+'#'+'.#V#.#',
  '...B.#'+'~'+'......'+'~'+'..~...',
  '......'+'~'+'#..B##'+'~'+'..#.##',
  '...#..'+'~'+'.B.#..'+'~'+'.....#',
  '..#..#'+'~'+'......'+'~'+'.#..C#',
  '..#...'+'~'+'.##...'+'~'+'.B....',
  '#.#...'+'#'+'..#...'+'#'+'.B....'
];
var VALV={c:16,r:0},FIX={},AGUA={},CAIXAS=[],FILL={};
function key(c,r){return c+','+r}
(function(){
  for(var r=0;r<R5;r++)for(var c=0;c<C5;c++){
    var ch=GR[r].charAt(c);
    if(ch==='#'||ch==='V'||ch==='C')FIX[key(c,r)]=ch;
  }
})();
function iniciaS5(){
  var d=D();CAIXAS=[];FILL={};AGUA={};
  for(var r=0;r<R5;r++)for(var c=0;c<C5;c++){
    var ch=GR[r].charAt(c);
    if(ch==='B')CAIXAS.push({c:c,r:r,sl:null,pt:0,ft:0});
    if(ch==='~')AGUA[key(c,r)]=1;
  }
  if(d.v5){CAIXAS=[];for(var k in AGUA)FILL[k]=1;AGUA={}} // puzzle já resolvido: pontes em todos os canais e sem caixas no caminho
}
function livre5(c,r,ign){ // célula onde uma caixa pode parar (água aberta também vale: a caixa afunda e entope)
  if(c<0||r<0||c>=C5||r>=R5)return false;
  if(FIX[key(c,r)])return false;
  for(var i=0;i<CAIXAS.length;i++){var b=CAIXAS[i];if(b===ign)continue;
    if(b.sl){if(b.sl.tc===c&&b.sl.tr===r)return false;if(b.sl.fc===c&&b.sl.fr===r)return false}
    else if(b.c===c&&b.r===r)return false}
  return true;
}
function rectCaixa(b){
  var x=b.c*CS,y=Y0+b.r*CS;
  if(b.sl){var k=Math.min(1,b.sl.t/b.sl.dur);x=(b.sl.fc+(b.sl.tc-b.sl.fc)*k)*CS;y=Y0+(b.sl.fr+(b.sl.tr-b.sl.fr)*k)*CS}
  return [Math.round(x),Math.round(y),CS,CS];
}
function aguaRects(){
  var o=[];for(var k in AGUA){var p=k.split(',');o.push([p[0]*CS,Y0+p[1]*CS,CS,CS,'v'])}return o;
}
function sol5(){
  var L=[];for(var k in FIX){var p=k.split(',');L.push([p[0]*CS,Y0+p[1]*CS,CS,CS])}
  CAIXAS.forEach(function(b){L.push(rectCaixa(b))});
  SC.esg5.sol=L.concat(aguaRects());
}
SC.esg5={w:W5,h:H5,x0:12,x1:W5-12,y0:Y0+4,y1:Y0+R5*CS-5,sol:[]};
ABRE.esg5=function(){return true};FECH.esg5='';
// empurra uma caixa na direção (dc,dr); devolve true se começou a deslizar
function empurra(b,dc,dr){
  if(b.sl||dlg||P.dead)return false;
  var tc=b.c+dc,tr=b.r+dr;
  if(!livre5(tc,tr,b))return false;
  b.sl={t:0,dur:.22,fc:b.c,fr:b.r,tc:tc,tr:tr};
  return true;
}
function fimDesliza(b){
  var s=b.sl;b.c=s.tc;b.r=s.tr;b.sl=null;
  if(AGUA[key(b.c,b.r)]){ // cai na água: a caixa afunda e vira ponte
    delete AGUA[key(b.c,b.r)];FILL[key(b.c,b.r)]=1;
    var i=CAIXAS.indexOf(b);if(i>=0)CAIXAS.splice(i,1);
    if(window.combateFx)combateFx(b.c*CS+12,Y0+b.r*CS+12,10,'#8a8a4c');
    if(window.alcSom)try{alcSom.tocar('abalo')}catch(e){}
    if(!D().pont5){D().pont5=1;lembrar('esg7','Esgoto','No depósito do esgoto, empurrar uma caixa para dentro do canal de água a faz afundar e virar ponte. Se eu errar e travar uma caixa, é só sair da sala e voltar: as caixas voltam ao lugar.')}
  }
  sol5();
}
function dirEntrada(){
  var dx=(keys.ArrowRight||keys.d||(typeof touch!=='undefined'&&touch.r)?1:0)-(keys.ArrowLeft||keys.a||(typeof touch!=='undefined'&&touch.l)?1:0);
  var dy=(keys.ArrowDown||keys.s||(typeof touch!=='undefined'&&touch.d)?1:0)-(keys.ArrowUp||keys.w||(typeof touch!=='undefined'&&touch.u)?1:0);
  var pv=window.padVec;if(pv&&pv.m>0){dx=pv.x;dy=pv.y}
  return [dx,dy];
}
function passo5(dt){
  var i,b;
  for(i=CAIXAS.length-1;i>=0;i--){b=CAIXAS[i];if(b.sl){b.sl.t+=dt;if(b.sl.t>=b.sl.dur)fimDesliza(b)}}
  if(dlg||cut.on||bagOpen||mg.on||P.dead||ui)return;
  var d=dirEntrada(),dx=d[0],dy=d[1],ax=Math.abs(dx),ay=Math.abs(dy),sx=0,sy=0;
  if(ax>.5&&ax>=ay)sx=dx>0?1:-1;else if(ay>.5)sy=dy>0?1:-1;
  var alvo=null;
  if(sx||sy){
    var px=P.x+sx*7,py=P.y+sy*6;
    for(i=0;i<CAIXAS.length;i++){b=CAIXAS[i];if(b.sl)continue;var r=rectCaixa(b);
      if(px>=r[0]&&px<r[0]+r[2]&&py>=r[1]&&py<r[1]+r[3]){
        if(sx&&Math.abs(P.y-(r[1]+12))<=10)alvo=b;
        if(sy&&Math.abs(P.x-(r[0]+12))<=9)alvo=b}}
  }
  CAIXAS.forEach(function(c){if(c!==alvo)c.pt=0});
  if(alvo){alvo.pt+=dt;if(alvo.pt>=.2){if(empurra(alvo,sx,sy)){alvo.pt=0;sol5()}else alvo.pt=.2}}
}
// ---------- desenho ----------
function caixote(x,y,fixo,sd){
  R('#00000066',x+1,y+20,24,4);
  var m=fixo?'#5a4426':'#8a6430',cl=fixo?'#6a5430':'#a47c3c',es=fixo?'#2c2012':'#3a2a14',pl=fixo?'#4a361c':'#6a4a26';
  R(es,x,y+1,24,22);R(m,x+2,y+3,20,18);R(cl,x+2,y+3,20,2);
  for(var i=8;i<20;i+=6)R(pl,x+2,y+i,20,1);
  R(pl,x+11,y+3,1,18);
  for(i=0;i<14;i++){R(es,x+4+i,y+5+Math.round(i*.9),2,1)}
  R('#aab0b0',x,y+1,3,3);R('#aab0b0',x+21,y+1,3,3);R('#aab0b0',x,y+20,3,3);R('#aab0b0',x+21,y+20,3,3);
  if(fixo){ // empilhado: segundo caixote por cima, limo e um cadeado enferrujado
    R('#3f5a46',x+3,y+4,5,1);R('#3f5a46',x+14,y+18,6,2);R('#6a4a28',x+10,y+10,4,4);R('#2a1c0c',x+11,y+11,2,2);
    if(hs(sd,7)<.5){R('#454a4a',x+5,y+8,5,6);R('#667070',x+5,y+8,5,1);R('#2a2f30',x+5,y+13,5,1)}
  }else{R('#c0a060',x+9,y+9,6,6);R('#14110e',x+11,y+11,2,2)} // a caixa que se empurra tem uma argola
}
function valvula(x,y,aberta){
  R('#00000066',x+2,y+20,20,3);R('#2a2f30',x+3,y+16,18,6);R('#454a4a',x+4,y+16,16,2);
  R('#667070',x+10,y+4,4,14);R('#9aa2a2',x+10,y+4,1,14);
  var c=aberta?'#58b86a':'#d8493a',cx=x+12,cy=y+9;
  R(c,cx-8,cy-1,16,3);R(c,cx-1,cy-8,3,16);R(c,cx-6,cy-6,3,3);R(c,cx+3,cy-6,3,3);R(c,cx-6,cy+3,3,3);R(c,cx+3,cy+3,3,3);
  R('#14110e',cx-1,cy,3,1);
  if(!aberta&&Math.floor(t*2)%2){R('#e8c060',cx-1,cy-1,3,3)}
}
function bocaCano(aberto){ // carcaça do cano grande na parede leste: ocupa as 3 células da coluna 19 (linhas 2 a 4)
  var x=W5-CS,y=Y0+2*CS,h=3*CS,cy=Y0+3*CS+12;
  R('#0c0e0d',x-2,y-1,CS+2,h+2);R('#454a4a',x,y,CS,h);R('#667070',x,y+1,CS,2);R('#2a2f30',x,y+h-3,CS,3);R('#59615f',x+1,y,3,h);
  for(var k=0;k<4;k++){R('#14110e',x+8+(k%2)*10,y+5+((k/2)|0)*58,2,2)} // parafusos
  if(!aberto){
    R('#0c0e0d',x+3,cy-14,CS-3,28);R('#3a3f3f',x+4,cy-13,CS-4,26);R('#4a4f4f',x+4,cy-13,CS-4,2);
    for(var i=0;i<3;i++){R('#14110e',x+7,cy-9+i*8,3,3);R('#8a8a8a',x+7,cy-9+i*8,1,1)}
    R('#6a4a28',x+13,cy-10,5,9);R('#6a4a28',x+16,cy+3,4,6);R('#c0392b',x+5,cy-1,CS-6,2);
  }else{
    R('#0c0e0d',x+3,cy-14,CS-3,28);R('#050606',x+4,cy-13,CS-4,26);
    R('#4b3a24',x+4,cy+7,CS-4,5);R(AG.m,x+4,cy+8,CS-4,1);
    for(var q=0;q<3;q++)R('#6f5a38',x+5+((q*6+t*14)%(CS-8))|0,cy+9,2,1);
  }
}
function drawEsg5(){
  var d=D(),x0=Math.floor(cam)-4,y0=Math.floor(camY)-4,i,k;
  R('#0a0d0c',x0,y0,250,190);
  K.piso(0,Y0,W5,R5*CS,500);
  H.paredeDeTijolo(0,0,W5,Y0);H.cano(0,16,W5,14,51);H.cano(0,40,W5,10,53);
  var by=Y0+R5*CS;H.paredeDeTijolo(0,by,W5,H5-by);
  // placa presa na parede, perto da entrada (igual à da sala das bombas)
  R('#0c0e0d',19,45,34,22);R('#2c3030',20,46,32,20);R('#14100a',21,47,30,18);
  for(i=0;i<4;i++)R('#8a8470',24,50+i*3,22-(i%2)*6,1);
  R('#a8323e',42,61,6,2);
  // lugares onde uma caixa já afundou: ponte de tábuas encharcada
  for(k in FILL){var p=k.split(','),fx=p[0]*CS,fy=Y0+p[1]*CS;
    R('#1d2018',fx,fy,CS,CS);R('#4b4d2e',fx+1,fy+1,CS-2,CS-2);R('#8a6430',fx+2,fy+2,CS-4,CS-4);R('#6a4a26',fx+2,fy+8,CS-4,1);R('#6a4a26',fx+2,fy+15,CS-4,1);R('#a47c3c',fx+2,fy+2,CS-4,2);R('#3f5a46',fx+4,fy+18,8,2)}
  // água ainda aberta
  K.aguas(aguaRects(),x0,x0+250,y0,y0+190);
  // objetos por linha (de cima para baixo)
  for(var r=0;r<R5;r++){
    for(var c=0;c<C5;c++){
      var ch=FIX[key(c,r)],px=c*CS,py=Y0+r*CS;
      if(px+CS<x0||px>x0+250)continue;
      if(ch==='#'&&!(c===19&&r>=2&&r<=4))caixote(px,py,true,c*7+r);
      else if(ch==='V')valvula(px,py,!!d.v5);
      else if(ch==='C')K.baus(px+12,py+16,!!(d.c5&&d.c5['5a']));
    }
    CAIXAS.forEach(function(b){var rc=rectCaixa(b);if(Math.round((rc[1]-Y0)/CS)===r||(b.sl&&b.sl.tr===r))caixote(rc[0],rc[1],false,0)});
  }
  // bordas da sala: paredes onde o jogador não passa (coincidem com os limites de colisão)
  H.paredeDeTijolo(0,Y0,17,R5*CS);H.paredeDeTijolo(W5-17,Y0,17,R5*CS);
  bocaCano(!!d.v5);
  H.grade(0,Y0+3*CS+12,true);
  H.vig();
}
window.SUBDRAW.esg5=drawEsg5;
function placa5(){
  if(dlg||P.dead)return;
  talk([['Você','Uma placa presa na parede, riscada à mão com a ponta de um prego:'],['Placa','NÃO DESISTA.']]);
}
OBS.esg5=[
  {x:36,y:Y0+8,my:-20,r:16,f:placa5},
  {x:20,y:Y0+3*CS+12,my:-14,r:16,f:function(){if(dlg||P.dead)return;go('esg4',ESG.S4.W4.W-30,166)}},
  {x:VALV.c*CS+12,y:Y0+VALV.r*CS+16,my:-12,r:20,f:function(){
    var d=D();if(dlg||P.dead)return;
    if(d.v5)return talk([['Você','A roda já está virada. O cano grande, lá no leste, está aberto.']]);
    d.v5=1;
    talk([['Você','(Seguro a roda enferrujada com as duas mãos e giro com todo o peso.)'],['','(Um estrondo longo vem da parede leste. A tampa do cano grande rola para o lado.)']],function(){
      lembrar('esg8','Esgoto','Girei a válvula do depósito. O cano grande da parede leste se abriu e dá para entrar nele.');
    });
  }},
  {x:18*CS+12,y:Y0+4*CS+16,my:-8,r:16,f:function(){K.abreBau('5a')}},
  {x:W5-26,y:Y0+3*CS+12,my:-14,r:18,f:function(){
    var d=D();if(dlg||P.dead)return;
    if(!d.v5)return talk([['Você','Uma tampa de ferro lacra a boca de um cano enorme. Deve existir uma válvula neste depósito.']]);
    talk([['Você','O cano é largo o bastante para entrar de cabeça baixa. Cheira a coisa antiga.']],function(){go('esg6',M6.ox-12,M6.oy+M6.ent*M6.cs+M6.cs/2)});
  }}
];

// ================= SALA 6 · o labirinto de tubulação =================
var M6={C:12,R:6,ox:44,oy:84,cs:34,th:10,ent:2,seed:61};
M6.W=M6.ox+M6.C*M6.cs+44;M6.H=M6.oy+M6.R*M6.cs+44;
var WALLS=[],EXR=0,DEAD=[],CAMINHO=[],VENTS=[],JACS=[];
(function(){
  var C=M6.C,R2=M6.R,seed=M6.seed,V=[],Hh=[],seen=[],r,c;
  function rn(){seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff}
  for(r=0;r<R2;r++){V[r]=[];Hh[r]=[];seen[r]=[];for(c=0;c<=C;c++){V[r][c]=1;Hh[r][c]=1;seen[r][c]=0}}
  var st=[[0,M6.ent]];seen[M6.ent][0]=1;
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
  Hh[R2]=[];for(c=0;c<C;c++)Hh[R2][c]=1;
  function abre(cx,cy){var o=[];if(cx>0&&!V[cy][cx])o.push([cx-1,cy]);if(cx<C-1&&!V[cy][cx+1])o.push([cx+1,cy]);if(cy>0&&!Hh[cy][cx])o.push([cx,cy-1]);if(cy<R2-1&&!Hh[cy+1][cx])o.push([cx,cy+1]);return o}
  var dist=[],par=[];for(r=0;r<R2;r++){dist[r]=[];par[r]=[];for(c=0;c<C;c++){dist[r][c]=-1;par[r][c]=null}}
  var q=[[0,M6.ent]];dist[M6.ent][0]=0;
  while(q.length){var a=q.shift();abre(a[0],a[1]).forEach(function(b){if(dist[b[1]][b[0]]<0){dist[b[1]][b[0]]=dist[a[1]][a[0]]+1;par[b[1]][b[0]]=a;q.push(b)}})}
  var ex=0;for(r=1;r<R2;r++)if(dist[r][C-1]>dist[ex][C-1])ex=r;EXR=ex;
  V[M6.ent][0]=0;V[ex][C]=0;
  var ox=M6.ox,oy=M6.oy,cs=M6.cs,th=M6.th,h2=th/2;
  for(r=0;r<R2;r++)for(c=0;c<=C;c++)if(V[r][c])WALLS.push([ox+c*cs-h2,oy+r*cs-h2,th,cs+th,'v']);
  for(r=0;r<=R2;r++)for(c=0;c<C;c++)if(Hh[r][c])WALLS.push([ox+c*cs-h2,oy+r*cs-h2,cs+th,th,'h']);
  // caminho certo até a saída
  var p=[C-1,ex],onp={};while(p){CAMINHO.unshift(p);onp[p[0]+','+p[1]]=1;p=par[p[1]][p[0]]}
  // becos sem saída, do mais fundo para o mais raso
  var dead=[];
  for(r=0;r<R2;r++)for(c=0;c<C;c++){if(abre(c,r).length===1&&!(c===0&&r===M6.ent)&&!(c===C-1&&r===ex))dead.push({c:c,r:r,d:dist[r][c]})}
  dead.sort(function(a,b){return b.d-a.d});
  DEAD=dead.slice(0,3).map(function(d){return {x:ox+d.c*cs+cs/2,y:oy+d.r*cs+cs/2+2,c:d.c,r:d.r}});
  // jatos de vapor no caminho certo (ainda no começo e no fim ficam livres)
  [.22,.4,.6,.8].forEach(function(f,i){var cel=CAMINHO[Math.round((CAMINHO.length-1)*f)];VENTS.push({c:cel[0],r:cel[1],x:ox+cel[0]*cs+cs/2,y:oy+cel[1]*cs+cs/2,off:i*1.15})});
  // dois jacarés fora do caminho certo, longe um do outro
  var cand=[];for(r=0;r<R2;r++)for(c=0;c<C;c++)if(!onp[c+','+r]&&dist[r][c]>=6)cand.push({c:c,r:r,d:dist[r][c]});
  cand.sort(function(a,b){return hs(a.c,a.r)-hs(b.c,b.r)});
  cand.forEach(function(k){if(JACS.length>=2)return;
    var longe=JACS.every(function(j){return Math.abs(j[2]-k.c)+Math.abs(j[3]-k.r)>=5});
    var naoLoot=DEAD.every(function(dd){return !(dd.c===k.c&&dd.r===k.r)});
    if(longe&&naoLoot)JACS.push([ox+k.c*cs+cs/2,oy+k.r*cs+cs/2+2,k.c,k.r])});
  M6.dist=dist;
})();
SC.esg6={w:M6.W,h:M6.H,x0:12,x1:M6.W-12,y0:M6.oy+6,y1:M6.oy+M6.R*M6.cs-8,sol:WALLS};
ABRE.esg6=function(){return true};FECH.esg6='';
function spawn6(){
  var d=D();if(!d.j6)d.j6=[0,0];
  combateLimpa('esg6');
  JACS.forEach(function(p,i){if(d.j6[i])return;combateInimigo('jacare',p[0],p[1],'esg6',function(){d.j6[i]=1})});
}
function cicloVapor(v){return (t+v.off)%3.6} // 0..2.2 calmo · 2.2..2.8 chiando · 2.8..3.6 jato
function estadoVapor(v){var c=cicloVapor(v);return c>=2.8?2:c>=2.2?1:0}
function noVapor(v){return Math.abs(P.x-v.x)<M6.cs/2-2&&Math.abs(P.y-v.y)<M6.cs/2-2}
function vaporQueima(){
  if(hitCd>0)return;
  for(var i=0;i<VENTS.length;i++){var v=VENTS[i];
    if(estadoVapor(v)===2&&noVapor(v)){
      P.V-=4;hitCd=.9;flash=.25;if(P.V<=0)morteMsg='O vapor do cano me cozinhou devagar.';
      say(['O vapor ferve a minha pele.','Um jato de vapor me acerta em cheio.'][Math.floor(Math.random()*2)],2);return}}
}
function placaCano(w){
  var x=w[0],y=w[1],ww=w[2],hh=w[3],v=w[4]==='v';
  R('#0c0e0d',x-1,y-1,ww+2,hh+2);R('#3a4040',x,y,ww,hh);
  if(v){R('#667070',x+1,y,2,hh);R('#2a2f30',x+ww-3,y,3,hh);for(var k=4;k<hh-3;k+=9){R('#59615f',x+ww/2-1,y+k,3,3);R('#2a2f30',x+ww/2,y+k+2,2,1)}}
  else{R('#667070',x,y+1,ww,2);R('#2a2f30',x,y+hh-3,ww,3);for(k=4;k<ww-3;k+=9){R('#59615f',x+k,y+hh/2-1,3,3);R('#2a2f30',x+k+1,y+hh/2+1,2,1)}}
  var s=Math.floor(x/3+y/5);if(hs(s,3)<.35){R('#6a4a28',x+1+((hs(s,5)*ww*.6)|0),y+2+((hs(s,6)*hh*.5)|0),3,2)}
}
function drawEsg6(){
  var d=D(),x0=Math.floor(cam)-4,y0=Math.floor(camY)-4,x1=x0+250,y1=y0+190,i,c,r;
  R('#070909',x0,y0,250,190);
  var ox=M6.ox,oy=M6.oy,cs=M6.cs;
  // interior da tubulação: chão de chapa
  R('#242a2a',ox,oy,M6.C*cs,M6.R*cs);
  for(c=0;c<M6.C;c++)for(r=0;r<M6.R;r++){
    var cx=ox+c*cs,cy=oy+r*cs;if(cx+cs<x0||cx>x1||cy+cs<y0||cy>y1)continue;
    R('#2c3232',cx+1,cy+1,cs-2,cs-2);R('#1e2323',cx,cy,cs,1);R('#1e2323',cx,cy,1,cs);
  }
  // boca por onde entrei (a oeste)
  R('#0c0e0d',0,oy-8,ox,M6.R*cs+16);R('#454a4a',0,oy+M6.ent*cs-14,ox-2,cs+28);R('#667070',0,oy+M6.ent*cs-13,ox-2,2);R('#2a2f30',0,oy+M6.ent*cs+cs+10,ox-2,3);R('#0c0e0d',6,oy+M6.ent*cs-6,ox,cs+12);
  // vapor: as grelhas no chão
  VENTS.forEach(function(v){
    if(v.x<x0-20||v.x>x1+20)return;
    var e=estadoVapor(v);
    R('#0c0e0d',v.x-9,v.y-6,18,12);R(e?'#5a2a14':'#171a1a',v.x-8,v.y-5,16,10);
    for(i=0;i<4;i++)R(e===2?'#f0a050':e===1?'#8a4a24':'#2a2f30',v.x-6+i*4,v.y-4,2,8);
  });
  for(i=0;i<WALLS.length;i++){var w=WALLS[i];if(w[0]+w[2]<x0||w[0]>x1||w[1]+w[3]<y0||w[1]>y1)continue;placaCano(w)}
  // fumaça do vapor por cima das paredes
  VENTS.forEach(function(v){
    var e=estadoVapor(v);if(!e||v.x<x0-20||v.x>x1+20)return;
    var n=e===2?14:5;
    for(i=0;i<n;i++){var ph=(t*(e===2?1.6:.9)+i*.37+v.off)%1,h=e===2?26:10;
      g.globalAlpha=(1-ph)*(e===2?.55:.3);R('#e8ece8',v.x-6+((hs(i,v.c)*12)|0)+Math.round(Math.sin(ph*6+i)*2),v.y-3-Math.round(ph*h),e===2?4:2,e===2?4:2)}
    g.globalAlpha=1;
  });
  // baús e sacola nos becos
  DEAD.forEach(function(dd,n){
    if(n<2)K.baus(dd.x,dd.y+4,!!(d.c6&&d.c6['6'+'ab'.charAt(n)]));
    else if(!(d.t6&&d.t6.s))K.bolso('#3a2c18',dd.x,dd.y);
  });
  H.grade(M6.W-22,oy+EXR*cs+cs/2-16,false);
  H.vig();
}
window.SUBDRAW.esg6=drawEsg6;
OBS.esg6=[
  {x:16,y:M6.oy+M6.ent*M6.cs+M6.cs/2,my:-14,r:18,f:function(){if(dlg||P.dead)return;go('esg5',W5-44,Y0+3*CS+12)}},
  {x:M6.W-24,y:M6.oy+EXR*M6.cs+M6.cs/2,my:-14,r:16,f:function(){
    if(dlg||P.dead)return;
    talk([['Você','Do outro lado da grade o túnel se abre numa câmara enorme. Dá para ouvir algo grande respirando lá dentro.']],function(){go('esg7',ESG.S7.W7/2,Y0+ESG.S7.FH-30)});
  }}
].concat(DEAD.map(function(dd,n){
  if(n<2)return {x:dd.x,y:dd.y+4,my:-8,r:14,f:function(){K.abreBau('6'+'ab'.charAt(n))}};
  return {x:dd.x,y:dd.y,my:-6,r:14,hide:function(){return !!(D().t6&&D().t6.s)},f:function(){
    var d=D();if(!d.t6)d.t6={};if(d.t6.s||dlg||P.dead)return;d.t6.s=1;
    var a=pack.bala||0,g2=Math.min(5,30-a);pack.bala=a+g2;
    talk([['Você','Uma sacola presa entre dois canos. '+(g2>0?'5 balas de chumbo, secas por algum milagre.':'Balas de chumbo, mas já estou com o máximo.')]]);
  }};
}));

// ---------- passo ----------
var upL=update;
update=function(dt){
  var r=upL.apply(this,arguments);
  try{
    if(sc!==prev){
      if(sc==='esg5'){iniciaS5();sol5()}
      if(sc==='esg6'){spawn6();var d=D();if(!d.vis6){d.vis6=1;lembrar('esg9','Esgoto','Depois do cano grande vem um labirinto dentro da tubulação. Há jatos de vapor no caminho certo (chiam um pouco antes de soltar) e jacarés nos cantos.')}}
      prev=sc;
    }
    if(sc==='esg6'&&combateVivos('esg6')<(D().j6?D().j6.filter(function(k){return !k}).length:2))spawn6(); // recarregou o save dentro da sala: os jacarés voltam
    if(sc==='esg5'){passo5(dt);if(!(dlg||cut.on||bagOpen||mg.on||P.dead||ui))K.queima(aguaRects())}
    else if(sc==='esg6'&&!(dlg||cut.on||bagOpen||mg.on||P.dead||ui))vaporQueima();
  }catch(e){window.__esgErro3=e}
  return r;
};
window.ESG.S5={GR:GR,FIX:FIX,CAIXAS:function(){return CAIXAS},FILL:function(){return FILL},AGUA:function(){return AGUA},C5:C5,R5:R5,W5:W5,empurra:empurra,passo:passo5,livre:livre5,rects:rectCaixa,key:key,ini:iniciaS5,sol:sol5};
window.ESG.S6={M6:M6,WALLS:WALLS,EXR:EXR,DEAD:DEAD,VENTS:VENTS,JACS:JACS,CAMINHO:CAMINHO,estadoVapor:estadoVapor,spawn:spawn6};
})();
