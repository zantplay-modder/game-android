// ÁREA RESIDENCIAL: ruas, interiores e mecânicas ligadas à área residencial
// ================= ÁREA RESIDENCIAL (acessível só pelo ônibus) =================
// Malha de ruas ortogonal, coordenadas em px do jogo (mundo 1249 x 800).
const RW=1249,RH=800,SWK=12;
const infl=(r,d)=>[r[0]-d,r[1]-d,r[2]+2*d,r[3]+2*d];
const RHOR=[[100,150,1080,40],[0,312,1249,40],[325,565,855,40],[100,686,1080,40]];
const RVER=[[102,150,40,576],[618,0,40,605],[855,150,40,455],[1140,150,40,576],[325,312,40,293]];
const RPAD=[830,738,150,62];
const RWEST=[0,686,110,40]; // trecho oeste da rua de baixo, saindo do cruzamento até a borda do mapa (estrada para a área rural); mesma largura e calçadas das outras ruas
const RASF=[...RHOR,...RVER,RWEST];
const RSIDE=RASF.map(r=>infl(r,SWK));
const RSW=[...RSIDE,RPAD];
const RTOWN=[60,40,1160,700];
const RWALK=[RTOWN,...RSW]; // gramados e ruas andáveis; só as construções bloqueiam
// casas: [x,y,w,h,telhado,parede]
const RCASAS=[
 [112,92,48,42,'#6a3036','#7a6a5a'],[170,64,74,70,'#5c3344','#7a6a80'],[260,64,76,70,'#2c313b','#7a7488'],[350,64,76,70,'#2c313b','#7a7488'],[440,64,76,70,'#33383f','#6a7a88'],[528,64,74,70,'#6a3a28','#8a7a62'],
 [690,64,76,70,'#2f343c','#7a7a80'],[782,64,76,70,'#52404e','#7a6a7a'],[874,64,74,70,'#7a4a30','#8a7a62'],[966,64,76,70,'#4a4636','#8a8a70'],[1058,64,76,70,'#3a3d46','#7a7a88'],
 [166,214,74,72,'#6a3036','#7a6a5a'],[256,214,74,72,'#5a2c34','#7a6a72'],[346,214,74,72,'#2f4a72','#6a7a88'],[436,214,74,72,'#4f6a5a','#8a8a72'],[526,214,74,72,'#8a4a2a','#8a7a62'],
 [682,214,74,72,'#3a3d46','#7a7a88'],[770,214,70,72,'#7a4a2a','#8a7a62'],
 [388,376,74,64,'#6a3a28','#8a7a62'],[502,376,80,64,'#6a2f40','#7a6a7a'],[388,470,74,64,'#3a3d46','#6a7088'],
 [680,376,74,64,'#4a4636','#8a8a70'],[766,376,70,64,'#3a5a4a','#7a8a7a']
];
[336,434,532,630,728,1022].forEach((x,i)=>RCASAS.push([x,620,80,52,['#6a3036','#6a3a48','#2c313b','#6a3036','#2f3550','#4a4636'][i],['#7a6a5a','#7a6a72','#7a7488','#8a7a62','#6a7a88','#8a8a70'][i]]));
const RPRACA=[154,364,159,310]; // praça no lote oeste (no lugar de três casas)
const RMEC=[826,620,178,52]; // lote da oficina, em frente ao ponto de ônibus (no lugar de duas casas)
const RPREDIOS=[[911,205,212,92],[911,432,212,80]]; // [0] = TEM TUDO STORE (lote inteiro) | [1] = prédio corporativo (mesma largura e alinhamento do Tem Tudo)
const RJARD=[911,512,212,41]; // jardim da frente do prédio corporativo (sem colisão, só o que está na lista RJARD_L e as duas árvores)
const RJARD_L=[[1003,551],[1032,551]]; // postes de luz dos dois lados do caminho
const RLOTES=[[915,366,205,56]]; // estacionamento do Tem Tudo (o de baixo do prédio corporativo foi removido)
const RPISCINA=[468,392,28,36];
const RFRONTS=[[376,364,230,189],[670,364,173,189]];
const rin=(r,x,y,m)=>x>=r[0]-m&&x<r[0]+r[2]+m&&y>=r[1]-m&&y<r[1]+r[3]+m;
const inAsph=(x,y)=>RASF.some(r=>rin(r,x,y,0));
const nearWalk=(x,y,m)=>inW(RSW,x,y)||inW(RSW,x-m,y)||inW(RSW,x+m,y)||inW(RSW,x,y-m)||inW(RSW,x,y+m);
const RPLOT=[672,448,170,104],RPLOT2=[500,456,100,98];
const RLIVRE=[RPRACA,RMEC,...RCASAS,...RPREDIOS,...RLOTES,RJARD,RPISCINA,RPAD,RPLOT,RPLOT2];
const rLivre=(x,y,m)=>!RLIVRE.some(r=>rin(r,x,y,m));
// trânsito e pedestres da área
const RHR=RHOR.map(r=>{const cy=r[1]+20;return{y:[cy+10,cy-10],a:r[0],b:r[0]+r[2]}});
const RVR=RVER.map(r=>{const cx=r[0]+20;return{x:[cx-10,cx+10],y0:r[1],y1:r[1]+r[3]}});
const RPEDL=[];
for(const r of RHOR)RPEDL.push(['h',r[1]-6,r[0],r[0]+r[2]],['h',r[1]+r[3]+6,r[0],r[0]+r[2]]);
for(const r of RVER)RPEDL.push(['v',r[0]-6,r[1],r[1]+r[3]],['v',r[0]+r[2]+6,r[1],r[1]+r[3]]);
const RDASH=[],RZEB=[],RJOINT=[],RLAMPS=[],RTREES=[],RSPECK=[],RPARK=[],RPSOL=[];
(function(){
  const inV=(x,y)=>RVER.some(r=>rin(r,x,y,0)),inH=(x,y)=>RHOR.some(r=>rin(r,x,y,0));
  for(const h of RHOR){const cy=h[1]+20;for(let x=h[0]+4;x<h[0]+h[2]-6;x+=14)if(!inV(x+3,cy))RDASH.push([x,cy-1,7,2])}
  for(const v of RVER){const cx=v[0]+20;for(let y=v[1]+4;y<v[1]+v[3]-6;y+=14)if(!inH(cx,y+3))RDASH.push([cx-1,y,2,7])}
  for(let x=6;x<94;x+=14)RDASH.push([x,RWEST[1]+19,7,2]); // tracejado do trecho oeste, na mesma cadência da rua
  for(const h of [...RHOR,RWEST])for(const v of RVER){
    if(!(v[0]<h[0]+h[2]&&v[0]+v[2]>h[0]&&v[1]<h[1]+h[3]&&v[1]+v[3]>h[1]))continue;
    const w=h===RWEST; // o trecho oeste só acrescenta a faixa do lado esquerdo do cruzamento
    if(!w&&v[1]<h[1]-6)for(let x=v[0]+3;x<v[0]+v[2]-3;x+=6)RZEB.push([x,h[1]-10,3,7]);
    if(!w&&v[1]+v[3]>h[1]+h[3]+6)for(let x=v[0]+3;x<v[0]+v[2]-3;x+=6)RZEB.push([x,h[1]+h[3]+3,3,7]);
    if(h[0]<v[0]-6)for(let y=h[1]+3;y<h[1]+h[3]-3;y+=6)RZEB.push([v[0]-10,y,7,3]);
    if(!w&&h[0]+h[2]>v[0]+v[2]+6)for(let y=h[1]+3;y<h[1]+h[3]-3;y+=6)RZEB.push([v[0]+v[2]+3,y,7,3]);
  }
  for(const h of RHOR){const f=infl(h,SWK);for(let x=f[0];x<f[0]+f[2];x+=12){RJOINT.push([x,f[1],1,SWK]);RJOINT.push([x,f[1]+f[3]-SWK,1,SWK])}}
  {const f=infl(RWEST,SWK);for(let x=88-12*8;x<88;x+=12){RJOINT.push([x,f[1],1,SWK]);RJOINT.push([x,f[1]+f[3]-SWK,1,SWK])}} // juntas das lajes do trecho oeste (mesma grade da rua)
  for(const v of RVER){const f=infl(v,SWK);for(let y=f[1];y<f[1]+f[3];y+=12){RJOINT.push([f[0],y,SWK,1]);RJOINT.push([f[0]+f[2]-SWK,y,SWK,1])}}
  const lampOk=(x,b)=>!inAsph(x,b)&&rLivre(x,b,2)&&!(Math.abs(x-1075)<3&&Math.abs(b-559)<3); // o poste da calçada em frente ao prédio (1075,559) foi removido
  for(const h of RHOR)for(let x=h[0]+70,i=0;x<h[0]+h[2]-10;x+=170,i++){const b=i%2?h[1]+h[3]+7:h[1]-6;if(lampOk(x,b))RLAMPS.push([x,b])}
  if(lampOk(52,RWEST[1]+RWEST[3]+7))RLAMPS.push([52,RWEST[1]+RWEST[3]+7]); // um poste no trecho oeste
  for(const v of RVER)for(let y=v[1]+80,i=0;y<v[1]+v[3]-10;y+=170,i++){const x=i%2?v[0]+v[2]+6:v[0]-6;if(lampOk(x,y))RLAMPS.push([x,y])}
  for(let gy=0;gy<RH;gy+=9)for(let gx=0;gx<RW;gx+=9)if(rhs(gx,gy)<.32&&!nearWalk(gx,gy,0))RSPECK.push([gx+Math.floor(rhs(gy,gx)*7),gy+Math.floor(rhs(gx+3,gy+7)*7)]);
  // carros estacionados: tamanho real (igual aos da rua) e com colisão
  const park=(cx,cy,k)=>{const pk=a=>a[Math.floor(rhs(cx*3,cy*7+a.length)*a.length)];RPARK.push([cx,cy,k,pk(CARMOD),pk(CARCOL)]);const hz=k===0||k===4;RPSOL.push(hz?[cx-14,cy-6.5,28,13]:[cx-6.5,cy-14,13,28])};
  const L=RLOTES[0];
  for(let i=0;i<6;i++){const cx=L[0]+20+i*32;
    if(rhs(i,5)<.65)park(cx,L[1]+3+6.5,rhs(i,2)<.5?0:4);
    if(rhs(i,11)<.55)park(cx,L[1]+L[3]-3-6.5,rhs(i,4)<.5?0:4)}
  const manual=[];
  for(let x=930;x<1115;x+=34)manual.push([x,222]);
  manual.push([270,420],[205,490],[290,580],[196,660],[470,540],[560,548],[620,.0+400],[660,330],[760,545],[850,450]);
  const add=(x,y,r)=>{if(!rLivre(x,y,r)||nearWalk(x,y,r+3))return;RTREES.push([x,y,r])};
  for(const [x,y] of manual)add(x,y,6+Math.floor(rhs(x,y)*2));
  for(let gy=6;gy<RH;gy+=10)for(let gx=6;gx<RW;gx+=10){
    const dentro=rin(RTOWN,gx,gy,0);if(dentro&&rhs(gx,gy)>.025)continue;if(!dentro&&rhs(gx,gy)>.55)continue;
    add(gx+Math.floor(rhs(gy,gx)*8)-4,gy+Math.floor(rhs(gx,gy+1)*8)-4,6+Math.floor(rhs(gx+9,gy)*3));
  }
  RTREES.push([924,546,7],[963,550,5],[1106,545,7]); // árvores do jardim do prédio corporativo (tamanhos diferentes, fora do caminho)
  for(const l of RJARD_L)RLAMPS.push(l);
  RTREES.sort((a,b)=>a[1]-b[1]);
})();
const RBUS=[RPAD[0]+10,RPAD[1]+8,62,24],RDRV=[RPAD[0]+80,RPAD[1]+26],RARR=[RPAD[0]+84,RPAD[1]+48];
SC.resid={w:RW,h:RH,x0:0,x1:RW,y0:0,y1:RH,walk:RWALK,sol:[RBUS,...RPSOL,...RCASAS.map(c=>[c[0],c[1],c[2],c[3]]),...RPREDIOS,RPISCINA]};
for(const l of RJARD_L)SC.resid.sol.push([l[0]-1,l[1]-3,3,3]);
for(const [tx,ty] of RTREES)if(rin(RTOWN,tx,ty,0))SC.resid.sol.push([tx-2,ty-4,4,4]); // tronco de toda árvore da área: vale para jogador e para carro
OBS.resid=[{x:RBUS[0]+RBUS[2]/2,y:RBUS[1]+RBUS[3]/2,my:-5,r:24,z:RBUS,f(){onibus()}}];
function rposte(x,b){R('#1e1e22',x,b-22,2,22);R('#ffe9a0',x-2,b-24,6,3);R('#00000040',x-1,b-1,4,2)}
for(const [x,b] of RLAMPS)ovr('resid',x-4,b-26,10,27,b,()=>rposte(x,b));
const RLAMPG=RLAMPS.map(([x,b])=>[x+1,b-20]);
function trafego(s){const r=s==='resid',u=s==='rural'&&window.RUPEDL,f=s==='favela'&&window.FAVPEDL;PEDL=r?RPEDL:u?window.RUPEDL:f?window.FAVPEDL:PEDL_C;HR=r?RHR:u?window.RUHR:f?window.FAVHR:HR_C;VR=r?RVR:u?window.RUVR:f?window.FAVVR:VR_C;PED=[];CARS=[]}
// árvores que precisam ser redesenhadas na frente de (ax,ay): as que cobrem o corpo e, em ordem de baixo pra cima, toda árvore atrás delas que as encosta (senão a ordem de sobreposição da floresta muda e as copas parecem mexer)
window.arvFrenteSel=function(L,ax,ay,m){
  const sel=[];
  for(const t of L){const [x,y,r]=t;
    if(Math.abs(x-ax)>r+m+120||y<ay-4||y>ay+120)continue;
    let pega=!(y<=ay+1||y-2*r-4>ay+8||Math.abs(x-ax)>r+m);
    if(!pega&&y>ay+1)for(const u of sel){if(Math.abs(u[0]-x)<u[2]+r&&u[1]-2*u[2]-4<y+1&&y-2*r-4<u[1]+1){pega=true;break}}
    if(pega)sel.push(t)}
  return sel;
};
function rarv(x,y,r,semSombra){ // semSombra: redesenho por cima do jogador (a sombra do chão não pode cobrir ninguém)
  if(!semSombra)R('#00000045',x-r+1,y-2,2*r-2,4);R('#3a2a1c',x-1,y-Math.round(r*.6),3,Math.round(r*.6)+1);
  const cy=y-r-3;
  for(let dy=-r;dy<=r;dy++){const hf=Math.floor(Math.sqrt(r*r-dy*dy+.5));R('#1b4128',x-hf,cy+dy,2*hf+1,1)}
  const r2=Math.round(r*.62);
  for(let dy=-r2;dy<=r2;dy++){const hf=Math.floor(Math.sqrt(r2*r2-dy*dy+.5));R('#2a5f38',x-hf-1,cy+dy-2,2*hf+1,1)}
  R('#3a7a46',x-2,cy-r2,3,2);
}
// ---------- Área residencial: gramados, jardins e casas (só visual; tudo pré-calculado com rhs) ----------
const RCS_PAL=['#212f21','#253425','#293828','#2c3b2b','#2f3e2d','#334230'];
const RCS_DRY=['#2e3c2b','#34412e','#3a4631','#3f4a33'];
const RCS_PALO=['#111c14','#142017','#17251a','#1a281c','#1d2b1f'];
function rcsNoise(x,y,s,k){
  const gx=Math.floor(x/s),gy=Math.floor(y/s),fx=x/s-gx,fy=y/s-gy,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy);
  const a=rhs(gx+k*131,gy-k*17),b=rhs(gx+1+k*131,gy-k*17),c=rhs(gx+k*131,gy+1-k*17),d=rhs(gx+1+k*131,gy+1-k*17);
  return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v;
}
const RCS_CS=4,RCS_ROWS=[],RCS_DET=[],RCS_EDGE=[],RCS_YG=[],RCS_YO=[],RCS_D=new WeakMap();
const rcsBk=(arr,y,e)=>{const k=Math.floor(y/32);(arr[k]||(arr[k]=[])).push(e)};
const rcsGrama=(x,y)=>!inW(RSW,x,y)&&!inAsph(x,y)&&rLivre(x,y,0);
(function(){
  // 1) manchas grandes e suaves de tom (clareiras, áreas secas, sombra das árvores), em faixas horizontais já fundidas
  const CS=RCS_CS,NX=Math.ceil(RW/CS),NY=Math.ceil(RH/CS),sombra=new Uint8Array(NX*NY);
  for(const [tx,ty,r] of RTREES){const R0=r+4,cx=tx+2,cy=ty-2;
    for(let yy=cy-R0;yy<=cy+R0;yy+=CS)for(let xx=cx-R0;xx<=cx+R0;xx+=CS){if((xx-cx)*(xx-cx)+(yy-cy)*(yy-cy)>R0*R0)continue;const i=Math.floor(xx/CS),j=Math.floor(yy/CS);if(i>=0&&j>=0&&i<NX&&j<NY)sombra[j*NX+i]=1}}
  for(let j=0;j<NY;j++){
    const row=[];let cur=null;
    for(let i=0;i<NX;i++){
      const x=i*CS,y=j*CS,dentro=rin(RTOWN,x+2,y+2,0);
      let v=.6*rcsNoise(x,y,150,1)+.4*rcsNoise(x,y,56,2)+(rhs(i+311,j+77)-.5)*.07;
      const sh=sombra[j*NX+i];if(sh)v-=.2;
      let col;
      if(!dentro){const P=RCS_PALO;col=P[Math.max(0,Math.min(P.length-1,Math.floor((v-.2)/.6*P.length)))]}
      else if(!sh&&rcsNoise(x,y,110,3)+(rhs(i,j+5)-.5)*.06>.68){const P=RCS_DRY;col=P[Math.max(0,Math.min(P.length-1,Math.floor((v-.2)/.6*P.length)))]}
      else{const P=RCS_PAL;col=P[Math.max(0,Math.min(P.length-1,Math.floor((v-.18)/.62*P.length)))]}
      if(cur&&cur[2]===col)cur[1]+=CS;else{cur=[x,CS,col];row.push(cur)}
    }
    RCS_ROWS.push(row);
  }
  // 2) tufos de capim, folhas secas, pedrinhas e flores minúsculas (muito raras)
  for(let gy=2;gy<RH-4;gy+=6)for(let gx=2;gx<RW-4;gx+=6){
    const q=rhs(gx*3+11,gy*5+3),x=gx+Math.floor(rhs(gy,gx+9)*5),y=gy+Math.floor(rhs(gx+4,gy)*5);
    if(q>.175)continue;
    if(!rcsGrama(x,y)||!rcsGrama(x+3,y+1))continue;
    const sh=rcsNoise(x,y,150,1)<.38,dentro=rin(RTOWN,x,y,0);
    let t;
    if(q<.11)t=0; else if(q<(sh?.16:.14))t=1; else if(q<.172)t=2; else if(q<.1735&&dentro)t=3; else continue;
    rcsBk(RCS_DET,y,[t,x,y,Math.floor(rhs(x,y+1)*4),dentro?1:0]);
  }
  // 3) bordas onde o gramado encontra a calçada: faixinha de terra e grama alta
  for(const r of RSIDE){
    for(const [yy,s] of [[r[1]-1,-1],[r[1]+r[3],1]])for(let x=r[0];x<r[0]+r[2];x+=3)if(rcsGrama(x,yy)&&rcsGrama(x+2,yy))rcsBk(RCS_EDGE,yy,[0,x,yy,s,rhs(x,yy)]);
    for(const [xx,s] of [[r[0]-1,-1],[r[0]+r[2],1]])for(let y=r[1];y<r[1]+r[3];y+=3)if(rcsGrama(xx,y)&&rcsGrama(xx,y+2))rcsBk(RCS_EDGE,y,[1,xx,y,s,rhs(xx,y)]);
  }
  // 4) jardins da frente: caminho até a calçada, cerca viva ou cercadinho, arbustos, caixa de correio, lixeira, varal
  const livre=(x,y,w,h)=>{for(let yy=y;yy<=y+h;yy+=Math.max(1,h))for(let xx=x;xx<=x+w;xx+=Math.max(1,w))if(!rcsGrama(xx,yy))return false;return true};
  RCASAS.forEach((c,i)=>{
    const [x,y,w,h]=c,cx=x+Math.floor(w/2),y0=y+h+3,q=k=>rhs(i*31+k*7,i*17+k);
    let L=-1;
    for(let yy=y0;yy<y0+70;yy++){if(inW(RSW,cx,yy)){L=yy-y0;break}if(!rLivre(cx-5,yy,0)||!rLivre(cx+5,yy,0))break}
    if(L>0)for(let yy=y0,k=0;yy<y0+L;yy+=5,k++)RCS_YG.push([x,y,w,h,'p',cx-4+(k%2),yy,9,Math.min(4,y0+L-yy)]);
    const fy=y0+L-3;
    if(L>=8&&q(1)<.6){
      const tipo=q(2)<.5?'h':'f';
      for(const [a,b] of [[x-2,cx-7],[cx+7,x+w+2]])if(b-a>4&&livre(a,fy-2,b-a,2))RCS_YO.push([x,y,w,h,tipo,a,fy,b-a,0]);
    }
    const bushes=[[x+3,y+h+6],[x+w-10,y+h+6],[x-7,y+h-2],[x+w+1,y+h-2]];
    let nb=0;for(const [bx,by] of bushes){if(nb>=1+(q(3)<.5?1:0))break;if(livre(bx,by-4,7,4)){RCS_YO.push([x,y,w,h,'b',bx,by,7,Math.floor(q(4+nb)*3)]);nb++}}
    const mb=L>=10?[cx+8,y0+L-2]:[x+w+2,y+h+2];
    if(livre(mb[0],mb[1]-6,3,6))RCS_YO.push([x,y,w,h,'m',mb[0],mb[1],0,Math.floor(q(6)*3)]);
    const lb=[x+w-14,y+h+7];if(L>=12&&livre(lb[0],lb[1]-6,4,6))RCS_YO.push([x,y,w,h,'l',lb[0],lb[1],0,0]);
    if(L>=22&&q(8)<.55){const vx=cx-30>x-4?x+2:cx+10;if(livre(vx,y0+4,22,10))RCS_YO.push([x,y,w,h,'v',vx,y0+12,22,i])}
  });
  RCS_YO.sort((a,b)=>a[6]-b[6]);
})();
function rcsDrawGrama(){
  const j0=Math.max(0,Math.floor(VY0/RCS_CS)),j1=Math.min(RCS_ROWS.length-1,Math.ceil(VY1/RCS_CS));
  for(let j=j0;j<=j1;j++){const y=j*RCS_CS;for(const [x,w,c] of RCS_ROWS[j]){if(x+w<VX0||x>VX1)continue;R(c,x,y,w,RCS_CS)}}
  const k0=Math.floor(VY0/32)-1,k1=Math.floor(VY1/32)+1;
  for(let k=k0;k<=k1;k++){const L=RCS_DET[k];if(!L)continue;for(const [t,x,y,v,d] of L){if(x<VX0-4||x>VX1+4)continue;
    if(t===0){const a=d?'#3c4e34':'#24331f',b=d?'#26361f':'#16221a';R(b,x,y,1,2);R(a,x+1,y-1,1,3);R(b,x+2,y,1,2);if(v===1)R(a,x+3,y,1,2)}
    else if(t===1){R(['#4a4028','#55462a','#3e3a26','#5a4a2e'][v],x,y,2,1);if(v>1)R('#3a3222',x+1,y+1,1,1)}
    else if(t===2){R('#4e4e48',x,y,2,1);R('#6a6a62',x,y,1,1)}
    else{R('#2e4a2a',x,y+1,1,1);R(['#c8c2a8','#b8a8b0','#c8bc8a','#a8b0b8'][v],x,y,1,1)}
  }}
}
function rcsDrawBordas(){
  const k0=Math.floor(VY0/32)-1,k1=Math.floor(VY1/32)+1;
  for(let k=k0;k<=k1;k++){const L=RCS_EDGE[k];if(!L)continue;for(const [o,x,y,s,v] of L){if(x<VX0-4||x>VX1+4)continue;
    if(o===0){R('#3a3527',x,y,3,1);R(v<.5?'#33432c':'#2a3a26',x,y+s,3,1);if(v<.3)R('#3e5032',x+1,y-s,1,1);if(v>.85)R('#4a4630',x+2,y,1,1)}
    else{R('#3a3527',x,y,1,3);R(v<.5?'#33432c':'#2a3a26',x+s,y,1,3);if(v<.3)R('#3e5032',x-s,y+1,1,1)}
  }}
}
function rcsVis(e){return !(e[0]>VX1+20||e[0]+e[2]<VX0-20||e[1]>VY1+30||e[1]+e[3]<VY0-30)}
function rcsDrawJardimChao(){
  for(const e of RCS_YG){if(!rcsVis(e))continue;const [,,,, ,px,py,pw,ph]=e;R('#5e5a50',px,py,pw,ph);R('#8a8478',px,py,pw-1,ph-1);R('#9a9488',px,py,pw-1,1);R('#6a665c',px+2+((py>>1)%3),py+1,2,1)}
}
function rcsDrawJardimObj(){
  for(const e of RCS_YO){if(!rcsVis(e))continue;const [,,,,t,x,y,w,v]=e;
    if(t==='h'){R('#0e180e',x,y-1,w,3);R('#1f3a22',x,y-3,w,3);R('#2c4e2e',x,y-3,w,1);for(let i=0;i<w;i+=3)R(i%2?'#365a36':'#1a3220',x+i,y-3+mod(i,2),2,1)}
    else if(t==='f'){R('#00000030',x,y+1,w,1);R('#8a7a5e',x,y-3,w,1);R('#8a7a5e',x,y-1,w,1);for(let i=0;i<w;i+=3){R('#a8977a',x+i,y-5,1,6);R('#6a5a42',x+i,y,1,1)}}
    else if(t==='b'){const G=[['#1e3a22','#2e5230','#3e6a3c'],['#24401f','#365a2a','#4a7036'],['#1c3424','#2a4c34','#3a6444']][v];
      R('#00000040',x+1,y,7,2);R(G[0],x,y-4,7,4);R(G[0],x+1,y-5,5,1);R(G[1],x+1,y-4,5,2);R(G[2],x+2,y-5,2,1);R(G[2],x+4,y-3,1,1);if(v===1)R('#a85a5a',x+5,y-4,1,1)}
    else if(t==='m'){const C=['#a8323e','#3a5a8a','#2a2a30'][v];R('#00000030',x,y,3,1);R('#4a3a2a',x+1,y-4,1,4);R(C,x-1,y-7,5,3);R(shd(C,1.3),x-1,y-7,5,1);R('#e8c14a',x+3,y-8,1,2)}
    else if(t==='l'){R('#00000030',x,y,5,1);R('#2a3a2e',x,y-6,4,6);R('#3a4e3e',x,y-6,4,1);R('#1a2a1e',x,y-3,4,1);R('#2a3a2e',x+4,y-1,1,1)}
    else if(t==='v'){R('#3a3a40',x,y-9,1,9);R('#3a3a40',x+w-1,y-9,1,9);R('#8a8e92',x,y-9,w,1);
      const C=['#a8323e','#d9cfc0','#3a5a8a','#c28a3a','#4d7a4a'];for(let i=0;i<4;i++)if(rhs(v,i)<.8){const cc=C[mod(v+i*2,5)];R(cc,x+3+i*5,y-8,3,4);R(shd(cc,.75),x+3+i*5,y-5,3,1)}}
  }
}
// casa: desenho estático pré-calculado (uma vez por casa) + partes que mudam com dia/noite
function rcsCasaPre(c,i){
  const [x,y,w,h,roof,wall]=c,rh=Math.round(h*.58),fh=h-rh,r45=Math.round(rh*.42),S=[],P=(col,a,b,ww,hh)=>S.push([col,a,b,ww,hh]),q=k=>rhs(i*31+k*7,i*17+k);
  const cx=x+Math.floor(w/2),rl=shd(roof,1.18),rd=shd(roof,.82);
  // telhado: duas águas, fileiras de telha, cumeeira, desgaste
  P(roof,x,y,w,rh);P(rl,x,y,w,r45);
  for(let yy=y+1,r=0;yy<y+rh-3;yy+=3,r++){const b=yy<y+r45?rl:roof;P(shd(b,.8),x,yy+2,w,1);
    for(let xx=x+(r%2)*3;xx<x+w;xx+=6){P(shd(b,.86),xx,yy,1,2);const tq=rhs(xx+i*13,yy+i),tw=Math.min(4,x+w-1-(xx+1));if(tw<1)continue;if(tq<.05)P(shd(b,.7),xx+1,yy,tw,2);else if(tq<.09)P(shd(b,1.12),xx+1,yy,tw,1);else if(tq<.11)P('#3e4a32',xx+1,yy+1,Math.min(3,tw),1)}}
  P(shd(roof,1.4),x,y+r45-1,w,1);P(shd(roof,.55),x,y+r45,w,1);
  P(shd(roof,1.3),x,y,w,1);P(shd(roof,.6),x,y,1,rh);P(shd(roof,.6),x+w-1,y,1,rh);
  P(shd(roof,.5),x,y+rh-2,w,2);P('#7e8286',x,y+rh-1,w,1);P('#5e6266',x+w-3,y+rh,2,fh-3);P('#7e8286',x+w-3,y+rh,1,fh-3);
  // chaminé
  if(q(1)<.5){const hx=x+w-16;P('#2a2420',hx-1,y+2,9,11);P('#5a4038',hx,y+3,7,9);for(let k=0;k<3;k++)P('#3e2c26',hx,y+5+k*3,7,1);P('#6a5048',hx,y+3,7,1);P('#3a2a24',hx-1,y+2,9,2);P('#1a1412',hx+2,y+2,3,1);P('#00000040',hx+7,y+4,2,9)}
  // antena
  if(q(2)<.35){const ax=x+10+Math.floor(q(9)*Math.max(1,w-40));P('#2a2a30',ax,y+1,1,9);P('#2a2a30',ax-3,y+2,7,1);P('#2a2a30',ax-2,y+4,5,1);P('#2a2a30',ax-1,y+6,3,1);P('#00000040',ax+1,y+3,1,8)}
  // paredes: tábuas ou reboco, sombra do beiral, cantos e rodapé
  P(wall,x+2,y+rh,w-4,fh);
  if(q(3)<.5){for(let yy=y+rh+3;yy<y+h-3;yy+=3)P(shd(wall,.9),x+2,yy,w-4,1)}
  else{for(let k=0;k<Math.floor(w*fh/40);k++){const sx=x+3+Math.floor(rhs(i*7+k,3)*(w-7)),sy=y+rh+3+Math.floor(rhs(k,i*5+1)*(fh-6));P(rhs(k,i)<.5?shd(wall,1.08):shd(wall,.9),sx,sy,2,1)}}
  P(shd(wall,.55),x+2,y+rh,w-4,2);P(shd(wall,.78),x+2,y+rh+2,w-4,1);
  P(shd(wall,1.15),x+2,y+rh,1,fh);P(shd(wall,.7),x+w-3,y+rh,1,fh);P(shd(wall,.62),x+2,y+h-3,w-4,3);P(shd(wall,.8),x+2,y+h-3,w-4,1);
  if(q(10)<.4){P(shd(wall,.82),x+3,y+h-7,6,4)} // mancha de umidade
  // garagem aberta (só em casas largas)
  const gar=w>=74&&q(4)<.3,gx=x+w-25;
  if(gar){P(shd(wall,.5),gx-1,y+rh+4,21,fh-4);P('#24221f',gx,y+rh+7,19,fh-7);P('#5e6266',gx,y+rh+5,19,2);P('#7e8286',gx,y+rh+5,19,1);P('#36332e',gx+1,y+rh+9,6,1);P('#4a4238',gx+2,y+rh+10,4,2);P('#6a5a40',gx+12,y+h-6,5,4);P('#2a2a30',gx+3,y+h-4,6,1);P('#8a8478',gx-1,y+h,21,2)}
  // janelas (mesma regra de antes para quais acendem)
  const W=[];
  const wxs=[];for(const sg of [-1,1])for(let m=0;m<1;m++){const wx=cx+sg*(18+13*m)-4;if(wx<x+2||wx+8>x+w-2)break;wxs.push(wx)}
  wxs.sort((p,q)=>p-q);
  for(let k=0;k<wxs.length;k++){const wx=wxs[k];
    if(gar&&wx+10>gx-1)continue;
    P(shd(wall,.5),wx-2,y+rh+2,12,13);P(shd(wall,1.35),wx-1,y+rh+3,10,11);P(shd(wall,1.45),wx-2,y+rh+13,12,1);P(shd(wall,.7),wx-1,y+rh+14,10,1);
    W.push([wx,y+rh+4,k,Math.floor(rhs(i*11+k,wx)*4)]);
  }
  // varanda (alpendre pequeno) e porta com painéis, maçaneta, número e soleira
  const alp=q(5)<.35;
  if(alp){P(shd(roof,.6),cx-10,y+h-19,21,3);P(shd(roof,1.1),cx-10,y+h-19,21,1);P('#5a4a3a',cx-10,y+h-16,1,16);P('#5a4a3a',cx+10,y+h-16,1,16)}
  const dc=['#5a3c26','#3a4a5a','#6a2a2a','#4a5a3a'][Math.floor(q(6)*4)];
  P(shd(wall,.5),cx-5,y+h-15,11,15);P(dc,cx-4,y+h-14,9,14);P(shd(dc,1.25),cx-4,y+h-14,9,1);
  P(shd(dc,.75),cx-3,y+h-12,3,4);P(shd(dc,.75),cx+1,y+h-12,3,4);P(shd(dc,.75),cx-3,y+h-6,3,4);P(shd(dc,.75),cx+1,y+h-6,3,4);P('#c8a85a',cx+2,y+h-7,1,2);
  P('#d9cfc0',cx-2,y+h-18,5,3);P('#3a3a40',cx-1,y+h-17,1,1);P('#3a3a40',cx+1,y+h-17,1,1);
  P('#6a665c',cx-6,y+h,13,3);P('#8a8478',cx-6,y+h,13,2);P('#a8a296',cx-6,y+h,13,1);
  const lx=alp?cx-8:cx+6,ly=y+h-12;P('#2a2a30',lx,ly,2,4);P('#4a4a52',lx,ly,2,1);
  // botijão de gás e bicicleta encostada
  if(q(7)<.3&&!gar){const bx=x+w-9;P('#00000030',bx,y+h-1,5,1);P('#2f4a7a',bx,y+h-7,5,6);P('#4a6a9a',bx,y+h-7,1,6);P('#2a2a30',bx+2,y+h-9,1,2)}
  if(q(8)<.28){const bx=x+5;P('#1e1e22',bx,y+h-5,4,4);P(wall,bx+1,y+h-4,2,2);P('#1e1e22',bx+6,y+h-5,4,4);P(wall,bx+7,y+h-4,2,2);P(['#a8323e','#3a5a8a','#c8a85a'][Math.floor(q(11)*3)],bx+2,y+h-6,6,1);P('#2a2a30',bx+7,y+h-8,1,2)}
  return {S,W,lx,ly,cx};
}
// placa "ALUGA-SE" fincada no jardim da casa à esquerda da padaria (RCASAS[20]); some quando o jogador aluga
function casaAlugaSinal(night){
  if(typeof aluguel!=='undefined'&&aluguel.casas&&aluguel.casas.casal)return;
  const c=RCASAS[20],x=c[0]+c[2]-24,y=c[1]+c[3]+5;
  if(x>VX1+40||x<VX0-60||y>VY1+20||y<VY0-20)return;
  g.globalAlpha=.3;R('#06080a',x+2,y+14,36,3);g.globalAlpha=1;
  R('#5a4a38',x+6,y+9,3,8);R('#5a4a38',x+30,y+9,3,8);R('#3e3226',x+6,y+9,1,8);R('#3e3226',x+30,y+9,1,8);
  R('#3a3226',x,y-1,40,12);R('#f0ece0',x+1,y,38,10);R('#a8323e',x+1,y,38,10);R('#d85a62',x+1,y,38,1);R('#7a1f2c',x+1,y+9,38,1);
  g.font='9px Pixelify Sans,monospace';g.fillStyle='#fff2e8';g.fillText('ALUGA-SE',x+3,y+8,34);
  if(night){g.globalAlpha=.25;R('#06080a',x,y-1,40,12);g.globalAlpha=1}
}
function resCasa(c,night,sd){
  const [x,y,w,h]=c;let D=RCS_D.get(c);if(!D){D=rcsCasaPre(c,Math.round(sd/7));RCS_D.set(c,D)}
  const dl=daylight(),kn=luzNoite();
  // sombra projetada (mais marcada de dia)
  g.globalAlpha=.12+.22*dl;R('#060a06',x+w,y+5,4,h-3);R('#060a06',x+4,y+h,w,3);R('#060a06',x+w,y+h,3,2);g.globalAlpha=1;
  for(const [col,a,b,ww,hh] of D.S)R(col,a,b,ww,hh);
  for(const [wx,wy,k,cur] of D.W){
    const lit=night&&mod(sd+k*3+wx,5)<3,cc=['#8a5a4a','#6a7a5a','#a89a7a','#5a6a8a'][mod(k+sd,4)];
    if(lit){R('#e0c070',wx,wy,8,9);R('#f0d890',wx,wy,8,3);
      if(cur===1){R(shd(cc,.9),wx,wy,2,9);R(shd(cc,.9),wx+6,wy,2,9)}else if(cur===2){R('#d8c08a',wx,wy,8,3);R('#c8a870',wx,wy+1,8,1)}else if(cur===3)R('#e8d8a8',wx,wy+5,8,4);
      R('#8a6a3a',wx+4,wy,1,9);R('#8a6a3a',wx,wy+4,8,1);
      if(kn>0){g.globalAlpha=.18*kn;R('#ffd890',wx-2,wy+10,12,4);g.globalAlpha=1}}
    else if(night){R('#1b1d26',wx,wy,8,9);R('#262a36',wx,wy,8,2);R('#3a4050',wx+1,wy+1,1,1);if(cur===1){R('#2a2228',wx,wy,2,9);R('#2a2228',wx+6,wy,2,9)}R('#3a3a40',wx+4,wy,1,9);R('#3a3a40',wx,wy+4,8,1)}
    else{R('#6e8ca2',wx,wy,8,9);R('#94b2c6',wx,wy,8,3);R('#b8d0de',wx+1,wy+1,1,1);R('#b8d0de',wx+2,wy+2,1,1);R('#5a7486',wx,wy+7,8,2);
      if(cur===1){R(cc,wx,wy,2,9);R(cc,wx+6,wy,2,9);R(shd(cc,.8),wx+1,wy,1,9)}else if(cur===2){R('#c8c0b0',wx,wy,8,3);R('#a8a296',wx,wy+1,8,1)}else if(cur===3){R('#d8d2c4',wx,wy+5,8,4);R('#c8c2b4',wx+2,wy+5,1,4)}
      R(shd(c[5],1.35),wx+4,wy,1,9);R(shd(c[5],1.35),wx,wy+4,8,1)}
  }
  // luminária da porta
  R(kn>.3?'#ffe9a0':'#8a8478',D.lx,D.ly+1,2,2);
  if(kn>0){g.globalAlpha=.22*kn;R('#ffe9a0',D.lx-3,D.ly-2,8,8);R('#ffe9a0',D.cx-6,y+h,13,3);g.globalAlpha=1}
}
// ---------- Jardim da frente do prédio corporativo: caminho de lajes irregulares, canteiros naturais (arbustos, flores e pedras em grupos), tudo plano ou baixo ----------
const RJ={cx:1017,itens:null};
const rjCaminho=y=>RJ.cx+Math.round(Math.sin((y-RJARD[1])*.16)*3.5); // o caminho faz uma curva leve até a calçada
function rjMonta(){
  const It={chao:[],flor:[],pedra:[],arb:[]};
  const X=RJARD[0],Y=RJARD[1],W=RJARD[2],H=RJARD[3];
  const livre=(x,y,m)=>Math.abs(x-rjCaminho(y))>=9+(m||0)&&x>X+2&&x<X+W-2&&y>Y+3&&y<Y+H-1;
  // grupos de plantio: [x, y, raio]; mais cheios nas pontas e junto da fachada, abertos no meio
  const G=[[925,527,11],[950,540,9],[978,523,9],[991,541,7],[1045,525,8],[1060,539,7],[1081,527,10],[1104,538,10],[1000,516,5],[1035,516,5]];
  G.forEach(([gx,gy,gr],gi)=>{
    const q=(a)=>rhs(gx*7+a,gy*3+gi);
    // cobertura de chão (manchas verdes mais escuras) em volta
    for(let i=0;i<14;i++){const ang=q(i)*6.283,d=gr*Math.sqrt(q(i+30)),x=Math.round(gx+Math.cos(ang)*d*1.35),y=Math.round(gy+Math.sin(ang)*d*.8);if(livre(x,y,2))It.chao.push([x,y,2+Math.floor(q(i+60)*3),q(i+90)<.5?'#243f2a':'#2c4a30'])}
    // flores: um ou dois tons por grupo, em pontinhos soltos
    const pal=[['#e8e0d0','#e8c14a'],['#d85a7a','#e8e0d0'],['#9a6ad8','#e8e0d0'],['#e8872b','#e8c14a'],['#c8483a','#e8c14a']][gi%5];
    const nf=7+Math.floor(q(5)*6);
    for(let i=0;i<nf;i++){const ang=q(i+120)*6.283,d=gr*(.35+.75*q(i+150)),x=Math.round(gx+Math.cos(ang)*d*1.3),y=Math.round(gy+Math.sin(ang)*d*.8);if(livre(x,y,0))It.flor.push([x,y,pal[q(i+180)<.7?0:1]])}
    // pedras
    if(q(7)<.7){const x=Math.round(gx+(q(8)-.5)*gr*1.4),y=Math.round(gy+gr*.55);if(livre(x,y,2))It.pedra.push([x,y,2+Math.floor(q(9)*2)])}
    // arbustos de tamanhos e tons diferentes
    const nb=gr<8?1:2+(q(11)<.4?1:0);
    for(let i=0;i<nb;i++){const x=Math.round(gx+(q(i+200)-.5)*gr*1.5),y=Math.round(gy+(q(i+230)-.5)*gr*.7),r=3+Math.floor(q(i+260)*3);if(livre(x,y,r-1))It.arb.push([x,y,r,['#2f5a34','#386a3a','#2a5030','#3f7a44'][Math.floor(q(i+290)*4)]])}
  });
  It.arb.sort((a,b)=>a[1]-b[1]);
  return RJ.itens=It;
}
function drawJardimCorp(night){
  const X=RJARD[0],Y=RJARD[1],W=RJARD[2],H=RJARD[3],cx=RJ.cx;
  if(X>VX1+4||X+W<VX0-4||Y>VY1||Y+H<VY0-30)return;
  const It=RJ.itens||rjMonta();
  // caminho: lajes irregulares (sem cimento contínuo), com a grama aparecendo entre elas
  for(let y=Y,i=0;y<Y+H+3;y+=5,i++){
    const px=rjCaminho(y),w=9+Math.floor(rhs(i,3)*4),off=Math.round((rhs(i,5)-.5)*3);
    R('#5a5448',px-Math.floor(w/2)+off-1,y,w+2,5);R('#8a877c',px-Math.floor(w/2)+off,y,w,4);R('#9a968a',px-Math.floor(w/2)+off,y,w,1);
    if(rhs(i,7)<.5)R('#7a7468',px-Math.floor(w/2)+off+2,y+2,3,1);
  }
  for(const [x,y,r,c] of It.chao)R(c,x-r,y-1,r*2,2);
  for(const [x,y,c] of It.flor){R('#2f5a34',x,y+1,1,2);R(c,x-1,y-1,3,2);R('#ffffff30',x-1,y-1,1,1)}
  for(const [x,y,r] of It.pedra){R('#00000030',x-r,y+1,r*2+1,2);R('#7a7468',x-r,y-1,r*2,3);R('#9a968a',x-r,y-1,r*2,1)}
  for(const [x,y,r,c] of It.arb){R('#00000033',x-r+1,y+r-1,r*2,2);pcirc(c,x,y,r);pcirc('#ffffff12',x-1,y-1,Math.max(1,r-2));R('#ffffff22',x-r+2,y-r+1,2,1)}
  // vasos de pedra com arbusto, encostados na fachada, um de cada lado da porta
  for(const px of [cx-17,cx+10]){R('#00000030',px,Y-1,8,2);R('#7a7468',px,Y-6,8,6);R('#9a968a',px,Y-6,8,1);R('#5a5448',px,Y-1,8,1);R('#2f5a34',px+1,Y-10,6,5);R('#3f7a44',px+1,Y-10,6,1);R('#d85a7a',px+3,Y-11,2,1)}
}
function resPredio(p,night,sd){
  const [x,y,w,h]=p,rh=Math.round(h*.26);
  R('#00000045',x+3,y+h-1,w,4);
  R('#4a4d56',x,y,w,rh);R('#6a6d76',x,y,w,2);R('#00000040',x,y+rh-2,w,2);
  R('#7a7d86',x+8,y+5,20,8);R('#3a3d46',x+10,y+7,16,4);R('#7a7d86',x+w-28,y+5,20,8);R('#3a3d46',x+w-26,y+7,16,4); // claraboias iguais nas duas pontas
  R('#5a5d66',x+Math.floor(w/2)-5,y+4,10,10);
  R('#7a7a84',x,y+rh,w,h-rh);R('#ffffff14',x,y+rh,w,1);
  const fl=Math.floor((h-rh-14)/13);
  const nj=Math.floor((w-22)/14)+1,x0=x+Math.round((w-((nj-1)*14+8))/2); // janelas centralizadas: a margem da esquerda é igual à da direita
  for(let f=0;f<fl;f++)for(let i=0,wx=x0;i<nj;wx+=14,i++){
    const wy=y+rh+4+f*13;
    R('#00000060',wx-1,wy-1,10,11);R(night?(mod(sd+i*5+f*3,6)<3?'#f0d890':'#1b1d26'):'#86a6bc',wx,wy,8,9);R('#00000040',wx+3,wy,1,9);
  }
  R('#00000030',x,y+h-5,w,5);
  const cx=x+Math.floor(w/2);R('#1b1d26',cx-6,y+h-13,12,13);R('#6aa8d8',cx-5,y+h-12,5,12);R('#6aa8d8',cx+1,y+h-12,5,12);
}
// ---------- Praça arborizada (lote grande do oeste, onde ficavam três casas) ----------
const PRX=233,PRY=519; // centro da fonte
const PRARV=[]; // árvores: grade com sorteio fixo, com folga para o jogador andar entre elas
for(let gy=378,ln=0;gy<=672;gy+=22,ln++)for(let gx=164+(ln%2?11:0);gx<=304;gx+=22){
  if(Math.abs(gx-PRX)<16||Math.abs(gy-PRY)<16)continue;          // caminhos
  if(Math.hypot(gx-PRX,gy-PRY)<46)continue;                      // fonte
  PRARV.push([gx,gy,7,0]);                                       // todas iguais, em fileiras escalonadas
}
const PRBAN=[ // [x,y,lado do encosto]
 [214,396,'w'],[244,396,'e'],[214,438,'w'],[244,438,'e'],[214,590,'w'],[244,590,'e'],[214,632,'w'],[244,632,'e'],
 [178,500,'n'],[276,500,'n'],[178,531,'s'],[276,531,'s']
];
const PRLAMP=[[221,468],[247,468],[221,572],[247,572],[221,412],[247,414],[221,624],[247,626]];
const PRLIX=[[251,404],[215,600]];
for(let i=PRARV.length-1;i>=0;i--){const [x,y]=PRARV[i];if(PRBAN.some(b=>x>b[0]-12&&x<b[0]+30&&y>b[1]-8&&y<b[1]+30)||PRLAMP.some(l=>Math.abs(x-l[0])<12&&Math.abs(y-l[1])<12)||PRLIX.some(l=>Math.abs(x-l[0])<12&&Math.abs(y-l[1])<12))PRARV.splice(i,1)}
PRARV.sort((a,b)=>a[1]-b[1]);
SC.resid.sol.push([PRX-15,PRY-13,30,26]);
for(const b of PRBAN){const h=b[2]==='n'||b[2]==='s';SC.resid.sol.push(h?[b[0],b[1]+2,18,4]:[b[0]+2,b[1],4,18])}
for(const a of PRARV)SC.resid.sol.push([a[0]-2,a[1]-4,4,4]);
for(const l of PRLAMP){RLAMPS.push(l);SC.resid.sol.push([l[0]-1,l[1]-3,3,3])}
for(const l of PRLIX)SC.resid.sol.push([l[0],l[1],5,5]);
const pcirc=(c,cx,cy,r)=>{for(let dy=-r;dy<=r;dy++){const hf=Math.floor(Math.sqrt(r*r-dy*dy+.5));R(c,cx-hf,cy+dy,2*hf+1,1)}};
// árvores à frente do jogador/carro (base mais ao sul) são redesenhadas por cima: ele fica atrás da copa
function arvoresFrente(){
  const alvos=[[P.x,P.y,dirigindo?16:6]];
  if(!dirigindo&&carro.loc==='rua'&&carro.reg==='resid')alvos.push([carro.x,carro.y,16]);
  for(const [ax,ay,m] of alvos){
    for(const [x,y,r] of arvFrenteSel(RTREES,ax,ay,m))rarv(x,y,r,1)
    for(const [x,y,r,k] of PRARV){if(y<=ay+1||y-2*r-4>ay+8||Math.abs(x-ax)>r+m)continue;pracaArv(x,y,r,k)}
  }
}
function pracaArv(x,y,r,k){
  const cor=[['#1b4128','#2a5f38','#3a7a46'],['#24502e','#38743f','#4e9456'],['#1b4128','#2a5f38','#3a7a46'],['#1f4a2c','#2f6a3c','#44864c']][k];
  R('#00000045',x-r+1,y-2,2*r-2,4);R('#3a2a1c',x-1,y-Math.round(r*.6),3,Math.round(r*.6)+1);R('#4a3626',x,y-Math.round(r*.6),1,Math.round(r*.6)+1);
  const cy=y-r-3;
  pcirc(cor[0],x,cy,r);
  const r2=Math.round(r*.62);pcirc(cor[1],x-1,cy-2,r2);
  R(cor[2],x-3,cy-r2-1,3,2);R(cor[2],x+2,cy-1,2,2);
}
function pracaBanco(b){
  const [x,y,l]=b,h=l==='n'||l==='s';
  if(h){const by=l==='n'?y:y+4;
    R('#00000040',x+1,y+5,18,3);
    R('#3a2a1c',x+1,y+(l==='n'?3:2),2,4);R('#3a2a1c',x+15,y+(l==='n'?3:2),2,4);
    R('#8a6a44',x,y+(l==='n'?3:0),18,4);R('#a07c52',x,y+(l==='n'?3:0),18,1);
    R('#5e432b',x,l==='n'?y:y+4,18,3);R('#7a5a3a',x,l==='n'?y:y+4,18,1)}
  else{const bx=l==='w'?x:x+4;
    R('#00000040',x+1,y+17,8,2);
    R('#3a2a1c',x+(l==='w'?3:2),y+1,4,2);R('#3a2a1c',x+(l==='w'?3:2),y+15,4,2);
    R('#8a6a44',x+(l==='w'?3:0),y,4,18);R('#a07c52',x+(l==='w'?3:0),y,1,18);
    R('#5e432b',bx,y,3,18);R('#7a5a3a',bx,y,1,18)}
}
function drawPraca(night){
  const [x0,y0,w,h]=RPRACA;
  if(x0>VX1||x0+w<VX0||y0>VY1||y0+h<VY0)return;
  // gramado mais cuidado
  R('#2f4c2e',x0,y0,w,h);
  for(let gy=y0;gy<y0+h;gy+=6)for(let gx=x0;gx<x0+w;gx+=6){const v=rhs(gx,gy);if(v<.22)R('#3a5c37',gx+Math.floor(rhs(gy,gx)*4),gy+Math.floor(v*20),2,1);else if(v>.88)R('#284427',gx+2,gy+1,3,1)}
  // caminhos de pedra
  const P='#a39d8d',PJ='#8d8777',PE='#756f62';
  R(PE,PRX-10,y0,20,h);R(P,PRX-9,y0,18,h);
  R(PE,x0,PRY-10,w,20);R(P,x0,PRY-9,w,18);
  for(let yy=y0;yy<y0+h;yy+=9)R(PJ,PRX-9,yy,18,1);
  for(let xx=x0;xx<x0+w;xx+=9)R(PJ,xx,PRY-9,1,18);
  // praça redonda
  pcirc(PE,PRX,PRY,36);pcirc('#b3ad9c',PRX,PRY,35);pcirc('#a39d8d',PRX,PRY,31);pcirc('#b3ad9c',PRX,PRY,24);
  for(let a=0;a<16;a++){const an=a*Math.PI/8;R(PJ,PRX+Math.round(Math.cos(an)*28),PRY+Math.round(Math.sin(an)*28),2,2)}
  // lixeiras
  for(const [lx,ly] of PRLIX){R('#00000040',lx,ly+5,6,1);R('#3a4a3a',lx,ly,5,5);R('#566a56',lx,ly,5,1);R('#222c22',lx+1,ly+2,3,1)}
  // fonte
  const fx=PRX,fy=PRY;
  pcirc('#5e594f',fx,fy+1,18);pcirc('#8c8678',fx,fy,17);pcirc('#b0aa9a',fx,fy,15);pcirc('#8c8678',fx,fy,14);
  pcirc('#2a6a8a',fx,fy,12);pcirc('#3a86a8',fx,fy,9);
  for(let i=0;i<5;i++){const a=t*.9+i*1.26,d=7+Math.sin(t*1.7+i)*2;R('#7ac0d8',fx+Math.round(Math.cos(a)*d),fy+Math.round(Math.sin(a)*d*.8),2,1)}
  pcirc('#8c8678',fx,fy,4);pcirc('#a8a292',fx,fy-1,3);R('#6a6459',fx-1,fy-6,3,6);
  const jh=7+Math.round(Math.sin(t*3)*1);
  R('#cdeaf4',fx,fy-6-jh,1,jh);R('#9fd0e4',fx-1,fy-6-jh+2,3,1);
  for(let i=0;i<8;i++){const ph=mod(t*1.4+i*.125,1),a=i*.785+Math.sin(i)*.3,d=ph*10;R('#cdeaf4',fx+Math.round(Math.cos(a)*d),fy-6-Math.round(Math.sin(ph*Math.PI)*jh*.9)+Math.round(ph*ph*10),1,1)}
  // brilho e luz da fonte à noite
  const kn=luzNoite();
  if(kn>0){g.globalAlpha=.18*kn;pcirc('#8ad0f0',fx,fy,34);g.globalAlpha=1;R('#c8f0ff',fx-6,fy-3,2,1);R('#c8f0ff',fx+4,fy+3,2,1)}
  // bancos e árvores por ordem de y
  for(const b of PRBAN)pracaBanco(b);
  // pombos na praça
  for(let i=0;i<3;i++){const px=PRX-24+i*22+Math.round(Math.sin(t*.4+i*2)*3),py=PRY+30+i*3-(i===1?58:0),bob=Math.sin(t*5+i)>.85?1:0;
    R('#00000030',px,py+3,5,1);R('#8a8a94',px,py+bob,4,3);R('#a8a8b4',px+(i%2?3:-1),py-1+bob,2,2);R('#d8a050',px+(i%2?5:-2),py+bob,1,1)}
  for(const [ax,ay,ar,ak] of PRARV)pracaArv(ax,ay,ar,ak);
  // folhas caindo
  for(let i=0;i<7;i++){const ph=mod(t*.12+i*.143,1),lx=x0+8+rhs(i,3)*(w-16)+Math.sin(t*1.3+i)*6,ly=y0+ph*h;R(i%2?'#c8a040':'#a8662e',lx,ly,2,1)}
}
// ================= Chão das ruas da área residencial (só visual) =================
// Asfalto, calçadas, guias, tracejado, faixas, rampas, estacionamento e piso do ponto de ônibus.
// Montado UMA vez, pixel a pixel, num canvas fora da tela (RCH_CV), com sorteio determinístico (rhs/rcsNoise).
// A cada quadro só a parte visível (VX0..VX1, VY0..VY1) é copiada. Não muda nenhum retângulo, colisão ou objeto.
const RCH_PADB=[RPAD[0],RPAD[1],86,RPAD[3]],RCH_PADC=[RPAD[0]+86,RPAD[1],RPAD[2]-86,RPAD[3]]; // ponto: baia de asfalto | calçada sob o abrigo
const RCH_C={
  asf:['#2f343e','#313640'],asfL:'#383d48',asfD:'#2b3039',sarj:'#252930',sarj2:'#2c3039',
  rem:'#2d323b',remJ:'#353a44',fis:'#282c33',bue:['#23272e','#434852','#383c46','#525762'],oleo:['#292d35','#2d2c38'],
  laje:['#8a8170','#857c6c','#8e8574'],lajeL:'#928a7a',junta:'#6f6758',guia:'#b0a898',mancha:'#7d7566',
  folha:['#8a5a2a','#9a6a30'],pedra:['#a39b8c','#6f6758'],broto:['#4f6a3a','#5f7a42'],
  faixa:'#d6d2c6',faixaG:'#b6b2a8',faixaG2:'#8f8d88',tr:'#cdc47a',trD:'#b2ab76',
  rampa:'#958c7c',tatil:'#a1966e',tatilP:'#b4a774',vaga:'#cfcbc0',vagaG:'#a9a59c',amar:'#c9c27a'
};
let RCH_CV=null;
(function(){
  const W=RW,H=RH,T=new Uint8Array(W*H),D=new Uint32Array(W*H); // T: 0 nada | 1 calçada | 2 asfalto | 3 estacionamento
  const u32=h=>{const n=parseInt(h.slice(1),16);return (255<<24|(n&255)<<16|(n>>8&255)<<8|n>>16)>>>0};
  const CC={};const cor=h=>CC[h]||(CC[h]=u32(h));
  const ty=(x,y)=>x<0||y<0||x>=W||y>=H?0:T[y*W+x];
  const marca=(r,v)=>{const x0=Math.max(0,r[0]),x1=Math.min(W,r[0]+r[2]),y0=Math.max(0,r[1]),y1=Math.min(H,r[1]+r[3]);for(let y=y0;y<y1;y++)T.fill(v,y*W+x0,y*W+x1)};
  // pinta só onde o tipo é aceito (m = máscara de bits dos tipos)
  const px=(h,x,y,m)=>{if(x<0||y<0||x>=W||y>=H)return;const i=y*W+x;if(m&(1<<T[i]))D[i]=cor(h)};
  const rt=(h,x,y,w,hh,m)=>{for(let yy=y;yy<y+hh;yy++)for(let xx=x;xx<x+w;xx++)px(h,xx,yy,m)};
  const CAL=2,ASF=4|8,ALL=2|4|8;
  RSIDE.forEach(r=>marca(r,1));marca(RCH_PADC,1);
  RASF.forEach(r=>marca(r,2));marca(RCH_PADB,2);
  marca(RLOTES[0],3);
  const noCruz=(x,y)=>RHOR.some(h=>rin(h,x,y,0))&&RVER.some(v=>rin(v,x,y,0));
  // 1) asfalto: dois tons em manchas grandes e granulação fina
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,t=T[i];if(t<2)continue;
    const q=rhs(x*7+3,y*13+1);
    D[i]=q<.028?cor(RCH_C.asfL):q>.978?cor(RCH_C.asfD):cor(RCH_C.asf[rcsNoise(x,y,96,21)>.55?1:0])}
  // 2) calçada: lajes alinhadas com as juntas (cada laje com um tom), detalhes raros
  const laje=(x0,y0,w,h,k)=>{
    const q=rhs(x0*5+k,y0*3+11),c=q<.08?RCH_C.lajeL:RCH_C.laje[Math.floor(rhs(x0+k,y0)*3)];rt(c,x0,y0,w,h,CAL);
    const s=rhs(x0+17,y0+k*7);
    if(s<.06)rt(RCH_C.mancha,x0+2+Math.floor(rhs(x0,y0+1)*6),y0+3+Math.floor(rhs(x0+1,y0)*5),3,2,CAL);
    else if(s<.075){const fx=x0+3+Math.floor(rhs(x0,y0+2)*6),fy=y0+3+Math.floor(rhs(x0+2,y0)*6),fc=RCH_C.folha[Math.floor(s*100)%2];px(fc,fx,fy,CAL);px(fc,fx+1,fy,CAL);px(RCH_C.folha[0],fx+1,fy+1,CAL)}
    else if(s<.085){const fx=x0+2+Math.floor(rhs(x0,y0+3)*7),fy=y0+2+Math.floor(rhs(x0+3,y0)*7);px(RCH_C.pedra[0],fx,fy,CAL);px(RCH_C.pedra[1],fx,fy+1,CAL)}
    else if(s<.093){px(RCH_C.broto[0],x0+w-1,y0+5,CAL);px(RCH_C.broto[1],x0+w-1,y0+4,CAL);px(RCH_C.broto[0],x0+w-2,y0+6,CAL)}
  };
  for(const h of RHOR){const f=infl(h,SWK);for(const by of [f[1],f[1]+f[3]-SWK])for(let x=f[0];x<f[0]+f[2];x+=12)laje(x,by,Math.min(12,f[0]+f[2]-x),SWK,1)}
  {const f=infl(RWEST,SWK);for(const by of [f[1],f[1]+f[3]-SWK])for(let x=88-12*8;x<88;x+=12)laje(x,by,12,SWK,1)}
  for(const v of RVER){const f=infl(v,SWK);for(const bx of [f[0],f[0]+f[2]-SWK])for(let y=f[1];y<f[1]+f[3];y+=12)laje(bx,y,SWK,Math.min(12,f[1]+f[3]-y),2)}
  {const P=RCH_PADC;for(let y=P[1];y<P[1]+P[3];y+=12)for(let x=P[0];x<P[0]+P[2];x+=12){laje(x,y,Math.min(12,P[0]+P[2]-x),Math.min(12,P[1]+P[3]-y),3);rt(RCH_C.junta,x,y,1,12,CAL)}for(let y=P[1];y<P[1]+P[3];y+=12)rt(RCH_C.junta,P[0],y,P[2],1,CAL)}
  for(const j of RJOINT)rt(RCH_C.junta,j[0],j[1],j[2],j[3],CAL);
  // 3) guia contínua (linha clara na calçada) e sombra fina na sarjeta
  const cal=[],sar=[];
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const t=T[y*W+x];
    if(t===1){if(ty(x-1,y)>1||ty(x+1,y)>1||ty(x,y-1)>1||ty(x,y+1)>1)cal.push(x,y)}
    else if(t>1){const a=ty(x-1,y)===1||ty(x+1,y)===1||ty(x,y-1)===1||ty(x,y+1)===1;
      if(a)sar.push(x,y,0);else if(ty(x-2,y)===1||ty(x+2,y)===1||ty(x,y-2)===1||ty(x,y+2)===1)sar.push(x,y,1)}}
  for(let k=0;k<cal.length;k+=2)D[cal[k+1]*W+cal[k]]=cor(RCH_C.guia);
  for(let k=0;k<sar.length;k+=3)D[sar[k+1]*W+sar[k]]=cor(sar[k+2]?RCH_C.sarj2:RCH_C.sarj);
  // borda do estacionamento e da baia do ônibus que encostam no gramado: meio-fio de concreto
  const meioFio=r=>{for(let y=r[1];y<r[1]+r[3];y++)for(let x=r[0];x<r[0]+r[2];x++){if(ty(x,y)<2)continue;if(ty(x-1,y)===0||ty(x+1,y)===0||ty(x,y-1)===0||(ty(x,y+1)===0&&y<H-1))D[y*W+x]=cor(RCH_C.laje[1])}};
  meioFio(RLOTES[0]);meioFio(RCH_PADB);
  // 4) remendos bem feitos (2–3 por trecho longo), fissuras raríssimas e tampas de bueiro espaçadas
  const livreAsf=(x,y,w,h)=>{for(let yy=y-3;yy<=y+h+3;yy+=Math.max(1,(h+6)>>1))for(let xx=x-3;xx<=x+w+3;xx+=Math.max(1,(w+6)>>2))if(ty(xx,yy)!==2||noCruz(xx,yy)||noCruz(xx,yy+12)||noCruz(xx,yy-12)||noCruz(xx+12,yy)||noCruz(xx-12,yy))return false;return true};
  const via=(r,hz)=>{
    const L=hz?r[2]:r[3],c0=hz?r[1]+20:r[0]+20;
    for(let s=40,k=0;s<L-40;s+=150,k++){
      const q=rhs(r[0]+s*3,r[1]+k*7),lane=rhs(s,r[0]+r[1])<.5?-1:1;
      if(q<.5){const a=10+Math.floor(rhs(s,k)*8),b=6+Math.floor(rhs(k,s)*4),o=s+Math.floor(rhs(s+1,k)*60);
        const x=hz?r[0]+o:c0+lane*10-(b>>1),y=hz?c0+lane*10-(b>>1):r[1]+o,w=hz?a:b,h=hz?b:a;
        if(livreAsf(x,y,w,h)){rt(RCH_C.rem,x,y,w,h,ASF);rt(RCH_C.remJ,x,y,w,1,ASF);rt(RCH_C.remJ,x,y,1,h,ASF)}}
      else if(q>.9){let x=hz?r[0]+s+20:c0+lane*8,y=hz?c0+lane*8:r[1]+s+20;
        if(livreAsf(x,y,8,8))for(let i=0;i<8;i++){px(RCH_C.fis,x,y,4);const d=Math.floor(rhs(x+i,y)*3);if(hz){x++;y+=d-1}else{y++;x+=d-1}}}
    }
    for(let s=90,k=0;s<L-60;s+=230,k++){
      if(rhs(r[0]+k*31,r[1]+s)>.65)continue;
      const lane=rhs(k,s+r[0])<.5?-1:1,cx=hz?r[0]+s+Math.floor(rhs(s,k+3)*80):c0+lane*10,cy=hz?c0+lane*10:r[1]+s+Math.floor(rhs(s,k+3)*80);
      if(!livreAsf(cx-4,cy-4,8,8))continue;
      for(let dy=-3;dy<=3;dy++)for(let dx=-3;dx<=3;dx++){const d=dx*dx+dy*dy;if(d<=10)px(d>5?RCH_C.bue[0]:RCH_C.bue[1],cx+dx,cy+dy,ASF)}
      rt(RCH_C.bue[2],cx-2,cy-1,5,1,ASF);rt(RCH_C.bue[2],cx-2,cy+1,5,1,ASF);px(RCH_C.bue[3],cx-1,cy-2,ASF);px(RCH_C.bue[3],cx,cy-2,ASF);
    }
  };
  RHOR.forEach(r=>via(r,true));RVER.forEach(r=>via(r,false));
  // 5) faixas de pedestres brancas, gastas só no meio da faixa de rodagem
  const zebra=[];
  for(const z of RZEB){
    const hz=z[2]<z[3]; // listra em pé = faixa atravessando rua vertical (carros andam em y)
    const via=hz?RVER.find(v=>rin(v,z[0],z[1]+3,0)):RHOR.find(h=>rin(h,z[0]+3,z[1],0));
    const c=via?(hz?via[0]+20:via[1]+20):-99;
    for(let y=z[1];y<z[1]+z[3];y++)for(let x=z[0];x<z[0]+z[2];x++){
      const o=hz?x-c:y-c,ao=Math.abs(o),pneu=Math.abs(ao-6)<=1||Math.abs(ao-14)<=1,q=rhs(x*3+1,y*5+2);
      px(pneu&&q<.1?RCH_C.faixaG2:pneu&&q<.45?RCH_C.faixaG:RCH_C.faixa,x,y,ASF)}
    zebra.push([z[0]-3,z[1]-3,z[2]+6,z[3]+6]);
  }
  // 6) tracejado amarelo: nítido, desbotado em alguns trechos, nunca dentro do cruzamento nem sobre a faixa
  for(const d of RDASH){
    const cx=d[0]+(d[2]>>1),cy=d[1]+(d[3]>>1);
    if(noCruz(cx,cy)||zebra.some(z=>d[0]<z[0]+z[2]&&d[0]+d[2]>z[0]&&d[1]<z[1]+z[3]&&d[1]+d[3]>z[1]))continue;
    const des=rcsNoise(cx,cy,140,33)>.6;
    rt(des?RCH_C.trD:RCH_C.tr,d[0],d[1],d[2],d[3],ASF);
    if(des&&rhs(cx,cy)<.5)px(RCH_C.trD,d[0]+1,d[1],ASF);
  }
  // 7) rampas de acessibilidade com piso tátil nas pontas de cada faixa
  const tatil=(x,y,w,h)=>{rt(RCH_C.rampa,x-1,y-1,w+2,h+2,CAL);rt(RCH_C.tatil,x,y,w,h,CAL);for(let yy=y;yy<y+h;yy+=2)for(let xx=x+((yy-y)>>1)%2;xx<x+w;xx+=2)px(RCH_C.tatilP,xx,yy,CAL)};
  for(const h of [...RHOR,RWEST])for(const v of RVER){
    if(!(v[0]<h[0]+h[2]&&v[0]+v[2]>h[0]&&v[1]<h[1]+h[3]&&v[1]+v[3]>h[1]))continue;
    const w=h===RWEST;
    if(!w&&v[1]<h[1]-6){tatil(v[0]-5,h[1]-10,4,7);tatil(v[0]+v[2]+1,h[1]-10,4,7)}
    if(v[1]+v[3]>h[1]+h[3]+6){tatil(v[0]-5,h[1]+h[3]+3,4,7);tatil(v[0]+v[2]+1,h[1]+h[3]+3,4,7)}
    if(h[0]<v[0]-6){tatil(v[0]-10,h[1]-5,7,4);tatil(v[0]-10,h[1]+h[3]+1,7,4)}
    if(h[0]+h[2]>v[0]+v[2]+6){tatil(v[0]+v[2]+3,h[1]-5,7,4);tatil(v[0]+v[2]+3,h[1]+h[3]+1,7,4)}
  }
  // 8) estacionamento do Tem Tudo: vagas pintadas (mesmas posições das linhas antigas) e manchas de óleo discretas
  {const L=RLOTES[0];
    for(let i=0;i<6;i++)for(const y0 of [L[1]+3,L[1]+L[3]-16]){const x=L[0]+4+i*32;for(let y=y0;y<y0+13;y++)px(rhs(x,y)<.12?RCH_C.vagaG:RCH_C.vaga,x,y,8)}
    for(let i=0;i<6;i++)for(const [y0,k] of [[L[1]+8,0],[L[1]+L[3]-12,1]]){if(rhs(i*7,k+3)>.5)continue;const x=L[0]+14+i*32+Math.floor(rhs(i,k)*6);
      rt(RCH_C.oleo[0],x,y0,6,3,8);rt(RCH_C.oleo[0],x+1,y0+3,4,1,8);px(RCH_C.oleo[1],x+2,y0+1,8);px(RCH_C.oleo[1],x+3,y0+1,8)}}
  // 9) ponto de ônibus: baia de asfalto com contorno branco e a marcação amarela de embarque na calçada
  {const B=RCH_PADB;rt(RCH_C.vaga,B[0]+5,B[1]+5,B[2]-6,1,4);rt(RCH_C.vaga,B[0]+5,B[1]+B[3]-12,B[2]-6,1,4);rt(RCH_C.vaga,B[0]+5,B[1]+5,1,B[3]-16,4);
    for(let k=0;k<5;k++){const x=B[0]+14+k*14;rt(RCH_C.vagaG,x,B[1]+B[3]-11,1,1,4)}
    const x0=RPAD[0]+100,y0=RPAD[1]+50;rt(RCH_C.amar,x0,y0,44,2,2);rt(RCH_C.amar,x0,y0,2,8,2);rt(RCH_C.amar,x0+42,y0,2,8,2)}
  // 10) sombra suave das copas sobre a calçada
  for(const [tx,tyy,r] of RTREES){
    const cx=tx+3,cy=tyy-r+1,rx=r+1,ry=Math.max(3,Math.round(r*.75));
    for(let y=cy-ry;y<=cy+ry;y++)for(let x=cx-rx;x<=cx+rx;x++){
      if(ty(x,y)!==1)continue;const d=((x-cx)*(x-cx))/(rx*rx)+((y-cy)*(y-cy))/(ry*ry);if(d>1)continue;
      const i=y*W+x,c=D[i],f=d>.6?.93:.86;
      D[i]=(255<<24|Math.round((c>>16&255)*f)<<16|Math.round((c>>8&255)*f)<<8|Math.round((c&255)*f))>>>0}
  }
  const cv=document.createElement('canvas');cv.width=W;cv.height=H;
  const X=cv.getContext('2d'),img=X.createImageData(W,H);new Uint32Array(img.data.buffer).set(D);X.putImageData(img,0,0);
  RCH_CV=cv;
})();
function rchDraw(){ // copia só o trecho visível do chão pré-calculado
  const x0=Math.max(0,Math.floor(VX0)),y0=Math.max(0,Math.floor(VY0)),x1=Math.min(RW,Math.ceil(VX1)),y1=Math.min(RH,Math.ceil(VY1));
  if(x1<=x0||y1<=y0)return;
  const sv=g.imageSmoothingEnabled;g.imageSmoothingEnabled=false;
  g.drawImage(RCH_CV,x0,y0,x1-x0,y1-y0,x0,y0,x1-x0,y1-y0);
  g.imageSmoothingEnabled=sv;
}


function drawResid(){
  const night=daylight()<.5;
  rcsDrawGrama(); // gramado: manchas de tom, tufos, folhas, pedrinhas e flores raras (pré-calculado)
  rchDraw();
  rcsDrawBordas();
  for(const [cx,cy,k,mo,co] of RPARK){if(cx<VX0-30||cx>VX1+30||cy<VY0-30||cy>VY1+30)continue;const spr=carSpr(mo,co,k);if(spr)g.drawImage(spr,Math.round(cx)-22,Math.round(cy)-22);else{const hz=k===0||k===4;R(co,cx-(hz?14:6.5),cy-(hz?6.5:14),hz?28:13,hz?13:28)}}
  if(!(LV.x>VX1+20||LV.x<VX0-20)){R('#00000040',LV.x-6,LV.y+1,12,2);person(LV.x,LV.y,{h:'#2a1e14',s:'#c9a07a',b:'#e8872b',l:'#2a2f3a'});R('#3a7aaa',LV.x+7,LV.y-4,6,5);R('#5a9ac8',LV.x+7,LV.y-4,6,1);R('#e8f4ff',LV.x+8,LV.y-5,2,1)}
  for(const f of RFRONTS){R('#5a5448',f[0],f[1],f[2],1);R('#5a5448',f[0],f[1]+f[3]-1,f[2],1);R('#5a5448',f[0],f[1],1,f[3]);R('#5a5448',f[0]+f[2]-1,f[1],1,f[3])}
  R('#c9c2b0',RPISCINA[0]-1,RPISCINA[1]-1,RPISCINA[2]+2,RPISCINA[3]+2);R('#2a6a8a',RPISCINA[0],RPISCINA[1],RPISCINA[2],RPISCINA[3]);R('#4a8aaa',RPISCINA[0]+2,RPISCINA[1]+2,8,2);
  rcsDrawJardimChao(); // caminhos de pedra até a calçada
  RCASAS.forEach((c,i)=>{const cw=i===23?178:i===11?164:i===6?168:i===14?164:c[2];if(c[0]>VX1||c[0]+cw<VX0||c[1]-28>VY1||c[1]+c[3]<VY0)return;resCasa(c,night,i*7)}); // casa 23 = fachada do Bar do Italiano (178 de largura)
  rcsDrawJardimObj();capDraw(); // cercas, arbustos, caixas de correio, lixeiras e varais (sem colisão)
  RPREDIOS.forEach((p,i)=>i===0?drawTemTudoFora(p,night):resPredio(p,night,i*11));
  drawJardimCorp(night);
  drawPraca(night);
  drawRMecanica(night);
  drawRPosto(night);
  for(const [x,y,r] of RTREES){if(x<VX0-12||x>VX1+12||y<VY0||y>VY1+r*2+10)continue;rarv(x,y,r)}
  casaAlugaSinal(night); // por cima de arbustos e árvores
  if(window.garagemPredioDesenha)garagemPredioDesenha(night);
  for(const [x,b] of RLAMPS){if(x<VX0-4||x>VX1+4||b<VY0||b>VY1+30)continue;rposte(x,b)}
  {const dx=RPAD[0]+620,dy=RPAD[1]-146;VX0-=dx;VX1-=dx;VY0-=dy;VY1-=dy;g.save();g.translate(dx,dy);drawPonto(true);g.restore();VX0+=dx;VX1+=dx;VY0+=dy;VY1+=dy}
}
// ---------- Posto (lote da direita, bombas iguais às do centro) e padaria (lote da esquerda) ----------
const PDX=436,PDY=118; // deslocamento do desenho do posto do centro para este lote
ovr('resid',264+PDX,322+PDY,52,32,352+PDY,()=>pstTotem(PDX,PDY,1-daylight()));
SC.resid.sol.push([760,456,78,44],[695,486,22,34],[725,486,22,34],[686,476,3,6],[746,476,3,6],[686,518,3,6],[746,518,3,6],[506,462,88,50],[512,522,20,12],[568,522,20,12]);
OBS.resid.push({x:425,y:540,my:-26,r:20,f(){window.moraPorta&&moraPorta()}},{x:796,y:504,my:-24,r:18,f(){entrar('postoR',128,148)}},{x:552,y:516,my:-24,r:18,f(){entrar('padaria',128,148)}},
 {x:706,y:504,my:-34,r:28,f(){abrirBomba()}},{x:736,y:504,my:-34,r:28,f(){abrirBomba()}});
// ---------- Oficina mecânica (garagem aberta, em frente ao ponto de ônibus) ----------
SC.resid.sol.push([826,620,178,28],[828,654,12,12],[986,656,14,14],[860,656,14,8],[902,659,9,6]);
OBS.resid.push({x:906,y:664,my:-28,r:24,f(){mecanico()}});
function drawRMecanica(night){
  const [x0,y0,w,h]=RMEC;
  if(x0>VX1||x0+w<VX0||y0>VY1||y0+h<VY0)return;
  const k=1-daylight();
  // piso de concreto, com juntas, óleo e marcas de pneu
  R('#8a8780',x0,y0,w,h);
  for(let xx=x0;xx<x0+w;xx+=22)R('#7a776f',xx,y0+28,1,h-28);
  R('#7a776f',x0,y0+50,w,1);R('#9a978f',x0,y0+28,w,1);
  R('#4a4640',872,658,22,9);R('#3c3834',876,660,13,5);R('#5a4a6a',880,661,3,1);R('#3a5a52',884,663,3,1);
  R('#4a4640',944,662,16,6);R('#3c3834',947,664,9,3);
  for(let i=0;i<9;i++){R('#7a766e',918+i*5,664+(i%2),4,1)}
  R('#6a665e',830,646,8,1);R('#6a665e',990,650,10,1);
  // corpo da oficina: telhado de zinco, letreiro e fachada com baias abertas
  R('#00000045',x0+2,y0+27,w,5);
  R('#5e656e',x0,y0,w,20);
  for(let xx=x0;xx<x0+w;xx+=3)R(xx%6?'#69717a':'#535a63',xx,y0,1,20);
  R('#8a9098',x0,y0,w,2);R('#3a3e46',x0,y0+19,w,2);R('#00000040',x0,y0,1,20);R('#00000040',x0+w-1,y0,1,20);
  R('#8a3a32',x0+8,y0+4,10,5);R('#8a3a32',x0+w-22,y0+10,12,5);
  R('#1e2026',x0+58,y0+4,62,14);R('#a8323e',x0+59,y0+5,60,12);R('#e8c14a',x0+59,y0+5,60,1);R('#e8c14a',x0+59,y0+16,60,1);
  g.font='9px Pixelify Sans,monospace';g.fillStyle='#f4ecd8';g.fillText('MECÂNICA',x0+68,y0+15,44);
  R('#cfd2d6',x0+10,y0+11,2,6);R('#cfd2d6',x0+14,y0+11,2,6);R('#cfd2d6',x0+128,y0+11,2,6); // calhas e fixações
  const fy=y0+21;
  R('#b8a890',x0,fy,w,7);R('#9a8a74',x0,fy+6,w,1);
  for(const bx of [x0+6,x0+112]){ // baias abertas: porta de enrolar suspensa, ferramentas ao fundo
    R('#16161a',bx,fy,60,6);R('#2a2a30',bx,fy,60,1);
    for(let i=0;i<6;i++)R('#9aa0a8',bx+2+i*10,fy,8,1);
    R('#e8c14a',bx+10,fy+3,3,2);R('#a8323e',bx+20,fy+3,4,2);R('#4a6a9a',bx+34,fy+3,5,2);R('#cfd2d6',bx+46,fy+2,2,3);
  }
  R('#6a4a2a',x0+86,fy,12,7);R('#8a6a3a',x0+87,fy+1,10,5);R('#e8e0d0',x0+92,fy+3,2,2); // porta do escritório
  R('#2a2a30',x0+76,fy+1,8,4);R('#7aa0b8',x0+77,fy+2,6,2);
  // caixas e peças
  pkDisc('#2a4a82',834,660,6,6);pkDisc('#3a5a9a',834,659,5,5);pkDisc('#1e2c50',834,659,2,2);
  pkDisc('#8a3a32',846,666,4,4);pkDisc('#a84a40',846,665,3,3);
  R('#a8323e',860,656,14,8);R('#c84a52',860,656,14,2);R('#7a2430',860,660,14,1);R('#7a2430',860,663,14,1);R('#e8e0d0',866,657,2,1);
  pkDisc('#1e1e22',992,662,7,7);pkDisc('#3a3a42',992,662,4,4);pkDisc('#6a6a72',992,662,2,2);
  pkDisc('#1e1e22',988,657,6,6);pkDisc('#3a3a42',988,657,3,3);
  R('#e8872b',950,653,4,6);R('#f4ecd8',950,655,4,1);R('#00000030',950,659,5,1);
  R('#6a6a72',920,668,10,1);R('#a8a296',919,667,2,2);
  // o mecânico: macacão azul, boné e chave inglesa
  person(906,664,{h:'#3a2a1a',s:'#c9a07a',b:'#2f4a82',l:'#2a2f3a'});
  R('#1e3258',903,664-8,10,1);R('#a8323e',902,664-15,8,2);R('#cfd2d6',912,664-6,1,5);R('#8a8f98',911,664-7,3,2);
  // noite: holofote sobre a oficina e letreiro aceso
  if(k>.2){
    g.globalAlpha=.22*k;R('#ffd890',x0+4,fy+6,w-8,28);R('#ffe9b0',x0+80,fy+8,52,22);g.globalAlpha=1;
    g.globalAlpha=.4*k;R('#ff6a6a',x0+56,y0+2,66,18);g.globalAlpha=1;
    R('#fff2b0',x0+w/2-2,y0+22,4,1);
  }
}
// ---------- Mecânico: dano do carro e conserto ----------
const DANO_POR=25; // dano do carro por batida
const MEC_PRECO=[[25,5000],[75,9000],[100,15000]]; // centavos por trecho de 25 de dano: leve (até 25), médio (25 a 75), grave (acima de 75)
const mecChunk=d0=>{const top=d0+DANO_POR;for(const [lim,p] of MEC_PRECO)if(top<=lim)return p;return MEC_PRECO[2][1]};
function mecCusto(n){let d=Math.round(carro.dano/DANO_POR)*DANO_POR,c=0;for(let i=0;i<n&&d>0;i++){d-=DANO_POR;c+=mecChunk(d)}return c}
const carroNoPatio=()=>carro.loc==='rua'&&carro.reg==='city'&&carro.x>=PAT.x0&&carro.x<=PAT.x1&&carro.y>=PAT.y0-10&&carro.y<=PAT.y1;
// o carro precisa estar na oficina (dentro do lote, ou colado nele)
const carroNaOficina=()=>carro.loc==='rua'&&carro.reg==='resid'&&!dirigindo&&carro.x>=RMEC[0]-14&&carro.x<=RMEC[0]+RMEC[2]+14&&carro.y>=RMEC[1]+20&&carro.y<=RMEC[1]+RMEC[3]+14;
var mecMsg='';
function mecanico(){
  if(dlg||P.dead)return;
  lembrar('mec1','Mecânico','Oficina no lote em frente ao ponto de ônibus da área residencial. Só conserta com o carro na oficina. Cada batida tira 25 de vida do carro. Conserto por trecho de 25: R$ 50 no leve, R$ 90 no médio e R$ 150 no grave. Abaixo de 30 de vida o carro solta fumaça.');
  mecMsg='';bagMode='mec';bagOpen=true;$('bag').hidden=false;$('mm').hidden=true;ui=true;renderMec();
}
function renderMec(){
  const v=100-carro.dano,aqui=carroNaOficina();
  let h='<div class="it"><b>Oficina · Mecânico</b><span>'+(mecMsg||(!aqui?'Traz o carro aqui na oficina que eu dou uma olhada. Só mexo nele estando aqui.':carro.dano<=0?'Seu carro está inteiro. Volta quando bater.':'Posso arrumar. Qual conserto você quer?'))+'</span><span>'+fm(money)+'</span></div>';
  h+='<div class="it"><span>Estado do carro: '+v+'/100'+(v<30?' (soltando fumaça)':'')+'</span><span>Cada trecho de '+DANO_POR+' de dano: leve (até 25) '+fm(MEC_PRECO[0][1])+' · médio (25 a 75) '+fm(MEC_PRECO[1][1])+' · grave (acima de 75) '+fm(MEC_PRECO[2][1])+'</span></div>';
  if(aqui&&carro.dano>0)h+='<div class="it"><button class="b" data-j="mrep" data-k="1">Consertar o pior trecho ('+fm(mecCusto(1))+')</button>'+(carro.dano>DANO_POR?'<button class="b" data-j="mrep" data-k="99">Consertar tudo ('+fm(mecCusto(99))+')</button>':'')+'</div>';
  $('bag').innerHTML=h+'<div class="it"><button class="b" data-x="1">Sair</button></div>';
}
function mecRepara(n){
  if(carro.dano<=0||!carroNaOficina())return renderMec();
  const c=mecCusto(n);
  if(money<c){mecMsg='Falta dinheiro. Esse conserto custa '+fm(c)+'.';return renderMec()}
  money-=c;carro.dano=Math.max(0,carro.dano-DANO_POR*n);
  mecMsg=carro.dano<=0?'Pronto. Carro novinho, sem arranhão.':'Consertei o pior. Ainda falta arrumar um pouco.';
  renderMec();
}
// fumaça saindo do capô quando a vida do carro está abaixo de 30
function fumacaCarro(x,y,a){
  if(carro.dano<=70)return;
  const grave=carro.dano>=100,n=grave?7:5,fx=x+Math.cos(a||0)*12,fy=y+Math.sin(a||0)*12-5;
  for(let i=0;i<n;i++){
    const u=((t*(grave?1.1:.8)+i/n)%1),r=2+Math.round(u*4);
    g.globalAlpha=Math.min(1,(1-u)*(grave?1.1:.9));
    R(grave?'#222226':'#6a6a72',Math.round(fx+Math.sin(t*3+i*2)*2+u*5)-r,Math.round(fy-u*20)-r,r*2,r*2);
    R(grave?'#3a3a40':'#b0b0b6',Math.round(fx+Math.sin(t*3+i*2)*2+u*5)-r+1,Math.round(fy-u*20)-r,r,r);
  }
  g.globalAlpha=1;
}
function drawRPosto(night){
  if(!(672>VX1||842<VX0||448>VY1||552<VY0)){
    const k=1-daylight();
    pstChao(672,448,170,104);
    pstChaoMarcas(PDX,PDY,672,k);
    pstTotem(PDX,PDY,k);
    pstCobertura(PDX,PDY,672,k);
    // estrutura do posto, à direita das bombas (mesmo estilo da loja do centro)
    R('#00000030',760,498,78,4);
    pstFaixa(758,452,82,20,k);pstLetreiro(783,466,40,k);
    R('#a8a090',760,472,78,28);R('#d9cfc0',761,472,76,27);R('#e8e0d0',761,472,76,1);R('#b8b0a0',834,472,3,27);
    g.globalAlpha=.25;R('#6a6a5a',761,492,76,7);R('#6a6a5a',806,478,3,8);g.globalAlpha=1;
    R('#a89e86',830,474,1,4);R('#a89e86',831,478,1,3);R('#a89e86',763,486,2,1);
    for(let i=0;i<9;i++)R(i%2?'#e8e0d0':'#a8323e',764+i*3,472,3,3);for(let i=0;i<8;i++)R(i%2?'#e8e0d0':'#a8323e',808+i*3,472,3,3);
    R('#00000030',764,475,27,1);R('#00000030',808,475,24,1);
    pstVitrine(766,476,26,12,k);pstPorta(790,486,12,14,k);pstVitrine(810,476,22,12,k);
    R('#2a2d33',793,475,6,9);R('#e8c14a',794,476,4,2);pkDisc('#1b1b20',796,480,2,2);R('#8a8e96',796,480,1,1); // propaganda de pneus/óleo
    R('#4a4a52',788,500,16,2);
    pstGaloes(762,503);pstPneus(818,502);pstCalibrador(750,474);pstCachorro(826,540);
    for(const [cx,cy] of [[676,540],[676,452]]){R('#00000030',cx-1,cy+5,7,1);R('#e8872b',cx+2,cy,2,1);R('#e8872b',cx+1,cy+1,4,2);R('#e8e0d0',cx+1,cy+3,4,1);R('#e8872b',cx,cy+4,6,1);R('#2a2a30',cx-1,cy+5,8,1)}
  }
  if(!(500>VX1||600<VX0||456>VY1||554<VY0)){
    // padaria (lote da esquerda)
    R('#0000002e',506,508,88,6);
    R('#d8c8a0',506,478,88,34);R('#b8a880',506,504,88,8);
    R('#8a5a30',504,460,92,20);R('#5a3a20',504,476,92,4);R('#e8d8b0',504,460,92,1);
    g.font='9px Pixelify Sans,monospace';g.fillStyle='#f0e4c0';g.fillText('PADARIA',528,474,50);
    R('#2a3a4a',512,486,28,16);R(night?'#e6dca0':'#8fb0c8',514,488,24,12);for(let i=0;i<5;i++)R('#c28a3a',516+i*4,494,3,6);
    R('#4a3220',546,494,12,18);R('#b89a52',555,503,2,2);
    R('#2a3a4a',564,486,24,16);R(night?'#e6dca0':'#8fb0c8',566,488,20,12);
    for(let i=0;i<14;i++)R(i%2?'#e8e0d0':'#a8323e',504+i*6.6,480,6.6,5);
    // mesinhas na calçada da frente
    for(const x of [512,568]){R('#0000002e',x,534,20,3);R('#5a4128',x,522,20,8);R('#7a5a3a',x,522,20,2);R('#3b2a1c',x+8,530,3,5);R('#a8323e',x-4,532,4,4);R('#a8323e',x+20,532,4,4)}
  }
}
// ---------- Interiores: posto e padaria ----------
SC.postoR={w:240,x0:10,x1:230,y0:56,y1:156,sol:[[16,96,44,30],[180,82,46,12],[96,40,60,16]]};
SC.padaria={w:240,x0:10,x1:230,y0:56,y1:156,sol:[[50,58,140,16],[14,40,40,22],[190,40,36,24],[22,112,24,12],[188,112,24,12]]};
ABRE.postoR=h=>true;ABRE.padaria=h=>h>=5&&h<20;
FECH.padaria='Padaria fechada. Funciona das 05h às 20h.';
OBS.postoR=[{x:205,y:88,my:-24,r:26,f(){abrirLoja('posto')}},{x:128,y:160,f(){go('resid',796,508)}}];
OBS.padaria=[{x:120,y:80,my:-30,r:30,f(){abrirLoja('padaria')}},{x:128,y:160,f(){go('resid',552,520)}}];
const LOJAR={
 posto:{nome:'Posto · Loja de conveniência',fala:'Pode olhar. A gasolina é lá fora, na bomba.',itens:[
  {n:'Galão vazio (5 L)',p:8000,k:'galao'},
  {n:'Salgado requentado',p:500,f:25},
  {n:'Sanduíche natural',p:700,f:40},
  {n:'Barra de cereal',p:300,f:14},
  {n:'Cigarro avulso',p:200,k:'cigarro'},
  {n:'Fluido de radiador',p:1500,k:'fluido'}]},
 padaria:{nome:'Padaria Pão Quente',fala:'Pão saindo do forno! Aqui só vendo cerveja, nada de cachaça.',itens:[
  {n:'Pão francês (levar)',p:200,k:'pao'},
  {n:'Pão na chapa com café',p:500,f:35},
  {n:'Fatia de bolo de fubá',p:400,f:28},
  {n:'Cerveja gelada',p:600,l:32,v:1}]}
};
var lojaAtual='posto',lojaMsg='';
function abrirLoja(k){if(dlg||P.dead)return;lojaAtual=k;lojaMsg='';bagMode='lojaR';bagOpen=true;$('bag').hidden=false;$('mm').hidden=true;ui=true;renderLojaR()}
function renderLojaR(){
  if(lojaAtual==='merc_beb')return renderMercBeb();
  if(lojaAtual.startsWith('tt_'))return renderTT();
  const L=LOJAR[lojaAtual];
  let h='<div class="it"><b>'+L.nome+'</b><span>'+(lojaMsg||L.fala)+'</span><span>'+fm(money)+'</span></div>';
  L.itens.forEach((it,i)=>{h+='<div class="it"><span>'+it.n+' · '+fm(it.p)+'</span><button class="b" data-j="lr" data-k="'+i+'">Comprar</button></div>'});
  $('bag').innerHTML=h+'<div class="it"><button class="b" data-x="1">Sair</button></div>';
}
function lojaCompra(i){
  if(lojaAtual==='merc_beb')return mercBebAdd(i);
  if(lojaAtual.startsWith('tt_'))return ttAdd(i);
  const it=LOJAR[lojaAtual].itens[i];if(!it||(it.ver&&!it.ver()))return;
  if(it.max&&((pack[it.k]||0)+(ttCart[it.k]||0)+(it.qtd||1)>it.max)){lojaMsg='Não cabe mais: o limite é '+it.max+'.';return renderLojaR()}
  if(money<it.p){lojaMsg='Falta dinheiro. Custa '+fm(it.p)+'.';return renderLojaR()}
  money-=it.p;
  if(it.k){pack[it.k]=(pack[it.k]||0)+1;lojaMsg=it.n+': guardado na mochila.'}
  else if(it.l){P.L=Math.min(100,P.L+beber('padaria',it.l));P.V-=it.v;lojaMsg='Bebi a cerveja ali mesmo. O mundo se afasta um pouco.'+tolNote}
  else{P.F=Math.min(100,P.F+it.f);curar(VIDA.pao);lojaMsg='Comi ali mesmo. A fome recua.'}
  renderLojaR();
}
// ---------- TEM TUDO STORE: hipermercado que ocupa o lote inteiro da área residencial ----------
Object.assign(LOJAR,{
 tt_merc:{nome:'TEM TUDO · Mercearia e padaria',fala:'Pão, salgado, lanche. Preço de atacado, fila de varejo.',itens:[
  {n:'Pão francês',p:200,k:'pao'},
  {n:'Salgado requentado',p:500,k:'salgado'},
  {n:'Sanduíche natural',p:700,k:'sanduiche'},
  {n:'Barra de cereal',p:300,k:'cereal'}]},
 tt_beb:{nome:'TEM TUDO · Bebidas e tabacaria',fala:'Bebida gelada, cigarro e uma moça que finge não ver.',itens:[
  {n:'Cerveja gelada',p:600,k:'cerveja'},
  {n:'Dose de pinga',p:400,k:'pinga'},
  {n:'Vodca barata',p:800,k:'vodca'},
  {n:'Uísque',p:1800,k:'uisque'},
  {n:'Garrafa de vinho tinto',p:3000,k:'vinho'},
  {n:'Cigarro avulso',p:150,k:'cigarro'}]},
 tt_far:{nome:'TEM TUDO · Farmácia',fala:'Sem receita, sem fila, sem perguntas.',itens:[
  {n:'Sanavit Forte',p:2500,k:'cura'},
  {n:'Curabem',p:500,k:'curativo'},
  {n:'Dormix',p:1250,k:'mela'}]},
 tt_casa:{nome:'TEM TUDO · Casa e automotivo',fala:'Limpeza, carro e outras utilidades.',itens:[
  {n:'Etanol Chama Viva',p:600,k:'alcool'},
  {n:'Fluido de radiador',p:1500,k:'fluido'},
  {n:'Galão vazio (5 L)',p:8000,k:'galao'}]},
 tt_eletro:{nome:'TEM TUDO · Eletrônicos',fala:'Seção em montagem. Computadores e celulares chegam em breve.',itens:[]},
 tt_caixa:{nome:'TEM TUDO · Caixa',fala:'Pode passar tudo aqui.',itens:[]},
 tt_armas:{nome:'TEM TUDO · Armas e caça',fala:'Armas para quem sabe usar. Só dá para usar dentro de masmorras.',itens:[
  {n:'Faca militar (dano 0,5)',p:8000,k:'facamil',arma:1,aviso:'Curta, escura e rápida, mas fraca. Não serve para forçar a janela da casa do guarda.'},
  {n:'Facão de caça (dano 1)',p:12000,k:'facaca',arma:1,ver:()=>!!(NT.rgEsgoto||(NT.dun&&NT.dun.fim)),aviso:'Parecido com o facão de açougueiro, mas mais leve. Abre a tampa do esgoto, mas não força a janela do guarda.'},
  {n:'Réplica da Excalibur (dano 3,5)',p:20000,k:'excalibur',arma:1,ver:()=>!!(NT.dun2&&NT.dun2.fim2),aviso:'Comprida e dourada no cabo.'},
  {n:'Glock (dano 4, 50 de munição)',p:50000,k:'glock',arma:1,ver:()=>!!(NT.pir&&NT.pir.sel11===2),aviso:'Vem com 50 munições 9mm.'},
  {n:'Bala de chumbo ×10 (bacamarte, máx. 30)',nc:'balas de chumbo',p:400,k:'bala',qtd:10,max:30},
  {n:'Munição 9mm ×10 (Glock, máx. 50)',nc:'munições 9mm',p:300,k:'bala9',qtd:10,max:50,ver:()=>!!(NT.pir&&NT.pir.sel11===2)}]}
});
var ttCart={};
const TTIT={};for(const k of Object.keys(LOJAR))if(k.startsWith('tt_'))for(const it of LOJAR[k].itens)TTIT[it.k]=it;
const ttN=()=>Object.values(ttCart).reduce((a,b)=>a+b,0);
const ttTotal=()=>Object.keys(ttCart).reduce((a,k)=>a+ttCart[k]*TTIT[k].p,0);
function ttAdd(i){
  if(i===900){const c=ttTotal();if(!ttN())return;
    if(money<c){lojaMsg='Falta dinheiro. O carrinho custa '+fm(c)+'.';return renderLojaR()}
    money-=c;let arm='';for(const k in ttCart){if(TTIT[k].arma&&window.combateDarArma){combateDarArma(k);arm=' '+TTIT[k].n+' equipada no F (Mochila > Equipamentos).'}else pack[k]=(pack[k]||0)+ttCart[k]}ttCart={};lojaMsg='Pago: '+fm(c)+'. Tudo na mochila.'+arm;return renderLojaR()}
  if(i===901){ttCart={};lojaMsg='Carrinho esvaziado.';return renderLojaR()}
  const it=LOJAR[lojaAtual].itens[i];if(!it)return;
  if(it.arma&&((window.combateTem&&combateTem(it.k))||ttCart[it.k])){lojaMsg=ttCart[it.k]?'Já está no carrinho.':'Já tenho essa arma.';return renderLojaR()}
  if(it.max&&((pack[it.k]||0)+(ttCart[it.k]||0)+(it.qtd||1)>it.max)){lojaMsg='Não cabe mais: o limite é '+it.max+'.';return renderLojaR()}
  ttCart[it.k]=(ttCart[it.k]||0)+(it.qtd||1);lojaMsg=it.n+' no carrinho. '+(it.aviso?it.aviso+' ':'')+'Pagar só no caixa.';renderLojaR();
}
function renderTT(){
  const L=LOJAR[lojaAtual],n=ttN();
  let h='<div class="it"><b>'+L.nome+'</b><span>'+(lojaMsg||L.fala)+'</span><span>'+fm(money)+'</span></div>';
  if(lojaAtual==='tt_caixa'){
    if(n){h+='<div class="it"><span>Carrinho: '+Object.keys(ttCart).map(k=>ttCart[k]+' '+(TTIT[k].nc||TTIT[k].n)).join(', ')+' = '+fm(ttTotal())+'</span></div>';
      h+='<div class="it"><button class="b" data-j="lr" data-k="900">Pagar '+fm(ttTotal())+'</button><button class="b" data-j="lr" data-k="901">Esvaziar carrinho</button></div>'}
    else h+='<div class="it"><span>O carrinho está vazio. Escolha nos corredores.</span></div>';
  }else{
    L.itens.forEach((it,i)=>{if(it.ver&&!it.ver()){h+='<div class="it"><span>'+it.n+' · '+fm(it.p*(it.qtd||1))+'</span><span class="d">indisponível</span></div>';return}h+='<div class="it"><span>'+it.n+' · '+fm(it.p*(it.qtd||1))+'</span><button class="b" data-j="lr" data-k="'+i+'">Pôr no carrinho</button></div>'});
    if(n)h+='<div class="it"><span>No carrinho: '+n+' item(ns) · '+fm(ttTotal())+'. Pagar no caixa.</span></div>';
  }
  $('bag').innerHTML=h+'<div class="it"><button class="b" data-x="1">Sair</button></div>';
}
const TTG=[ // gondolas [x,y,w,chave,rotulo,cor1,cor2,breve]
 [24,66,62,'tt_merc','MERCEARIA','#c28a3a','#d9cfc0'],[110,66,62,'tt_beb','BEBIDAS','#3a8fc0','#e8c14a'],[196,66,62,'tt_far','FARMÁCIA','#d9cfc0','#3fbf6a'],
 [24,106,62,'tt_casa','CASA E AUTO','#e8872b','#5f8f9a'],[110,106,62,'tt_eletro','ELETRÔNICOS','#2a2e38','#6aa8d8',1],[196,106,62,'tt_armas','ARMAS','#3a3d46','#a8323e']
];
SC.temtudo={w:320,h:176,x0:10,x1:310,y0:56,y1:156,sol:[...TTG.map(([x,y,w])=>[x,y+2,w,13]),[286,72,24,10],[286,112,24,10]]};
ABRE.temtudo=h=>true;
OBS.temtudo=[...TTG.map(([x,y,w,k])=>({x:x+w/2,y:y+24,my:-18,r:26,f(){abrirLoja(k)}})),{x:298,y:90,my:-14,r:24,f(){abrirLoja('tt_caixa')}},{x:298,y:130,my:-14,r:24,f(){abrirLoja('tt_caixa')}},{x:160,y:162,r:22,f(){go('resid',1017,304)}}];
function drawTemTudo(){
  const night=0;
  // piso de ladrilho claro com reflexo
  for(let y=44;y<176;y+=16)for(let x=0;x<320;x+=16){R((x+y)/16%2?'#9a978c':'#a8a598',x,y,16,16);R('#868276',x,y+15,16,1);R('#868276',x+15,y,1,16)}
  g.globalAlpha=.10;R('#ffffff',0,56,320,8);R('#ffffff',0,96,320,6);R('#ffffff',0,136,320,6);g.globalAlpha=1;
  // faixas amarelas de corredor
  for(const yy of [90,130])for(let x=8;x<280;x+=12)R('#c8a83a',x,yy,6,1);
  // parede dos fundos com prateleiras altas de estoque
  R('#4a5260',0,0,320,44);R('#5a6272',0,3,320,28);R('#6f7a8c',0,0,320,3);R('#2a3038',0,40,320,4);
  for(let x=0;x<320;x+=40){R('#3a4250',x+1,8,38,24);R('#262c36',x+2,9,36,22);
    for(let r=0;r<3;r++){R('#4a5260',x+2,13+r*7,36,1);for(let i=0;i<6;i++){const c=['#c28a3a','#a8323e','#d9cfc0','#5f8f9a','#3fbf6a','#e8c14a'][(i+r*2+(x/40|0))%6];R(c,x+4+i*6,6+r*7+2,5,5);R(shd(c,.7),x+8+i*6,8+r*7,1,5)}}}
  // letreiro grande
  R('#14161c',100,2,120,16);R('#a8323e',102,4,116,12);R('#e8c14a',102,4,116,1);R('#e8c14a',102,15,116,1);
  g.font='10px Pixelify Sans,monospace';g.fillStyle='#fff3c8';g.textAlign='center';g.fillText('TEM TUDO STORE',160,14,110);g.textAlign='left';
  // luminárias
  for(let lx=10;lx<320;lx+=50){R('#5a6a7a',lx,0,30,2);R('#eef6fa',lx+1,1,28,1)}
  g.globalAlpha=.05;for(let lx=0;lx<320;lx+=100)R('#e0f0ff',lx,44,60,120);g.globalAlpha=1;
  // gondolas
  for(const [x,y,w,k,rot,c1,c2,breve] of TTG){
    // placa suspensa
    R('#1e2026',x+8,y-18,w-16,11);R(breve?'#8a7a2a':'#2f4a82',x+9,y-17,w-18,9);R('#6f7a8c',x+14,y-22,1,5);R('#6f7a8c',x+w-15,y-22,1,5);
    g.font='7px Pixelify Sans,monospace';g.fillStyle='#fff3c8';g.textAlign='center';g.fillText(rot,x+w/2,y-10,w-20);g.textAlign='left';
    // sombra e corpo
    R('#0000002e',x,y+16,w,3);R('#2a2f3a',x,y+1,w,15);R('#4a4f5a',x,y,w,2);R('#1b1e26',x+1,y+3,w-2,12);R('#5a606c',x+1,y+9,w-2,1);
    if(breve){
      if(k==='tt_eletro'){for(let i=0;i<5;i++){R('#14161c',x+4+i*12,y+4,10,7);R(i%2?'#1a2a44':'#2a3a54',x+5+i*12,y+5,8,5);R('#6aa8d8',x+6+i*12,y+6,2,1)}for(let i=0;i<5;i++){R('#3a3d46',x+5+i*12,y+11,8,3);R('#8a8e98',x+6+i*12,y+11,6,1)}}
      else{for(let i=0;i<w-2;i+=4)R('#5a5e66',x+1+i,y+2,1,14);R('#5a5e66',x+1,y+8,w-2,1)}
      R('#e8c14a',x+w/2-18,y+3,36,10);R('#1b1d26',x+w/2-17,y+4,34,8);g.font='7px Pixelify Sans,monospace';g.fillStyle='#e8c14a';g.textAlign='center';g.fillText('EM BREVE',x+w/2,y+11,32);g.textAlign='left';
    }else{
      for(let r=0;r<2;r++)for(let i=0;i<12;i++){const c=(i+r)%3===0?c1:(i+r)%3===1?c2:shd(c1,.8);R(c,x+3+i*5,y+4+r*6,4,5);R(shd(c,1.3),x+3+i*5,y+4+r*6,4,1);R(shd(c,.65),x+6+i*5,y+5+r*6,1,4)}
    }
  }
  // caixas registradoras
  for(const cy of [72,112]){
    R('#0000002a',284,cy+10,28,3);R('#2e2016',285,cy,26,11);R('#5a4128',286,cy+1,24,9);R('#7a5a3a',286,cy+1,24,2);
    R('#1e2026',290,cy-6,10,7);R('#2a2d33',291,cy-5,8,5);R('#7ac0a0',292,cy-4,5,2);R('#e8c14a',302,cy-2,4,3);
    person(298,cy-8,{h:'#3a2a1a',s:'#d9b08a',b:'#a8323e',l:'#2a2f3a'});
  }
  // carrinhos perto da entrada
  for(const cx of [30,40,50]){R('#6f7a8c',cx,138,8,1);R('#8a9098',cx,139,8,5);R('#3a3d46',cx+1,144,2,1);R('#3a3d46',cx+5,144,2,1);R('#c84a52',cx+6,136,2,3)}
  // vidraça da frente e capacho
  R('#2a3038',0,164,320,12);
  for(const wx of [10,80,200,250]){R('#1e2026',wx,165,52,9);R('#7fa0b8',wx+1,166,50,7);R('#ffffff30',wx+2,166,3,6);for(let i=wx+17;i<wx+52;i+=17)R('#1e2026',i,166,1,7)}
  R('#2e2418',142,159,36,17);R('#4a3624',143,160,34,16);for(let x=145;x<175;x+=3)R('#3e2c1c',x,161,1,14);R('#5a4430',143,160,34,1);
}
function drawTemTudoFora(p,night){
  const [x,y,w,h]=p;
  if(x>VX1||x+w<VX0||y>VY1||y+h<VY0)return;
  const cx=x+Math.floor(w/2),k=night?1:0;
  R('#00000045',x+3,y+h-1,w,4);
  // telhado com ar-condicionado e caixas d'água
  R('#3a3d46',x,y,w,16);R('#5a5d66',x,y,w,2);R('#00000040',x,y+14,w,2);
  for(const ax of [x+12,x+46,x+w-74,x+w-40]){R('#8a8e98',ax,y+3,22,9);R('#6a6e78',ax,y+3,22,2);R('#3a3d46',ax+3,y+6,16,4);for(let i=0;i<4;i++)R('#5a5e68',ax+4+i*4,y+6,1,4)}
  R('#6a6e78',cx-6,y+2,12,12);R('#8a8e98',cx-6,y+2,12,2);
  // parede principal
  R('#8c909a',x,y+16,w,h-16);R('#9aa0aa',x,y+16,w,2);R('#00000020',x,y+16,w,1);
  for(let yy=y+24;yy<y+h-6;yy+=8)R('#00000010',x,yy,w,1);
  R('#707480',x,y+16,3,h-16);R('#707480',x+w-3,y+16,3,h-16);
  // letreiro
  R('#14161c',cx-62,y+18,124,20);R('#a8323e',cx-60,y+20,120,16);R('#e8c14a',cx-60,y+20,120,1);R('#e8c14a',cx-60,y+35,120,1);
  // carrinho de compras no letreiro
  R('#e8c14a',cx-56,y+25,9,1);R('#e8c14a',cx-49,y+25,1,6);R('#e8c14a',cx-55,y+27,7,1);R('#e8c14a',cx-55,y+30,7,1);R('#e8c14a',cx-54,y+32,1,1);R('#e8c14a',cx-50,y+32,1,1);
  g.font='10px Pixelify Sans,monospace';g.fillStyle='#fff3c8';g.textAlign='center';g.fillText('TEM TUDO STORE',cx+4,y+32,98);g.textAlign='left';
  if(night){g.globalAlpha=.18;R('#ffb060',cx-70,y+14,140,32);g.globalAlpha=1}
  // vitrines laterais com prateleiras à mostra
  for(const vx of [x+8,x+w-92]){
    R('#1e2026',vx-1,y+42,86,40);
    R(night?'#e0c070':'#86a6bc',vx,y+43,84,38);
    for(let r=0;r<3;r++){R(night?'#a88a40':'#5a7486',vx,y+52+r*12,84,1);for(let i=0;i<12;i++){const c=['#a8323e','#e8c14a','#3a8fc0','#3fbf6a','#d9cfc0','#e8872b'][(i+r*3+(vx>cx?2:0))%6];R(c,vx+2+i*7,y+45+r*12,5,6);R(shd(c,.7),vx+5+i*7,y+46+r*12,1,5)}}
    for(let i=vx+21;i<vx+84;i+=21)R('#1e2026',i,y+43,1,38);
    if(!night){R('#ffffff30',vx+3,y+44,4,36)}
  }
  // entrada: portas de vidro com toldo listrado
  R('#1e2026',cx-20,y+h-37,40,37);
  R(night?'#e0c070':'#6aa8d8',cx-18,y+h-35,17,35);R(night?'#e0c070':'#6aa8d8',cx+1,y+h-35,17,35);R('#1e2026',cx-1,y+h-35,2,35);
  R('#ffffff40',cx-16,y+h-33,3,28);R('#ffffff40',cx+3,y+h-33,3,28);
  for(let i=0;i<10;i++)R(i%2?'#e8e0d0':'#a8323e',cx-25+i*5,y+h-45,5,8);R('#00000040',cx-25,y+h-37,50,2);
  R('#c9a85a',cx-4,y+h-22,1,5);R('#c9a85a',cx+3,y+h-22,1,5);
  R('#00000030',x,y+h-5,w,5);
  R('#6a665c',cx-26,y+h,52,3);R('#8a8478',cx-26,y+h,52,2);
  if(night){g.globalAlpha=.2;R('#ffe9a0',cx-30,y+h,60,10);g.globalAlpha=1}
}
OBS.resid.push({x:1017,y:300,my:-26,r:22,f(){entrar('temtudo',160,148)}});
// ---------- Lava-rápido do estacionamento (lote ao sul da TEM TUDO): minigame difícil, serviço 24h com o Zeca ----------
const LV={base:5000,alto:7000,passo:1000,max:10000,pen:450,seg:12,horas:1,porDia:1,x:1108,y:394};
var lvPerf=0,lvRep=0,lvSeq=0,lvDia=-1,lvN=0;
const lvAlto=()=>lvRep>=6||lvSeq>=3;
const lvTeto=()=>lvAlto()?LV.alto:LV.base;
const lvCarros=()=>{const L=RLOTES[0];return RPARK.filter(p=>p[0]>=L[0]&&p[0]<=L[0]+L[2]&&p[1]>=L[1]&&p[1]<=L[1]+L[3])};
function lvRegras(){return [['Tonho','Cada carro limpo rende uma parte, e se limpar TODOS são '+fm(lvTeto())+'.'],['Tonho','Arranhou? Eu desconto '+fm(LV.pen)+' de cada um. O dono não perdoa. Dá até pra sair devendo.'],['Tonho','Só uma rodada por dia, não adianta insistir. E quando o tempo acabar, acabou.'],['Tonho','Preciso de um galão de água cheio. Sem água não lavo nada. Depois do serviço ele volta vazio: é só encher na fonte da praça ou na piscina.']]}
function zecaTrabalho(){
  if(bagOpen)toggleBag();
  const n=lvCarros().length;
  if(!n)return talk([['Tonho','Hoje o estacionamento tá vazio. Sem carro, sem serviço.']]);
  if(lvDia!==day()){lvDia=day();lvN=0}
  lembrar('lava1','Tonho','O Tonho, do estacionamento da TEM TUDO, dá serviço de lavar carro 24 horas. Paga por carro limpo, até '+fm(lvTeto())+' se limpar todos. Arranhou, desconta '+fm(LV.pen)+' de cada arranhão.');
  if(!NT.lvExp){
    NT.lvExp=1;
    const L=[['Você','Tem serviço aí?'],['Tonho','Sempre. Carro sujo não dorme, eu também não.'],['Tonho','Limpa o que conseguir. Cada carro limpo rende uma parte, e se limpar TODOS são '+fm(lvTeto())+'.'],['Tonho','Arranhou? Eu desconto '+fm(LV.pen)+' de cada um. O dono não perdoa. Dá até pra sair devendo.'],['Tonho','Só uma rodada por dia, não adianta insistir. E quando o tempo acabar, acabou.']];
    if(!(pack.galao>0)&&!(pack.galaoa>0)){
      if(!NT.lvEmprest)NT.lvEmprest=1; // empréstimo só para o primeiro serviço: não vira item da mochila
      L.push(['Tonho','Pra lavar eu preciso de água. Como é o seu primeiro serviço, eu te empresto um galão cheio só pra esse trabalho.'],['Tonho','Quando acabar, eu pego ele de volta. Das próximas vezes, o galão é com você: compra um vazio na Tem Tudo e enche na fonte da praça ou na piscina. Topa?']);
    }else L.push(['Tonho','Leva um galão de água cheio, sem água eu não lavo nada. Enche na fonte da praça ou na piscina. Topa?']);
    return talk(L,lvPergunta);
  }
  talk([['Tonho','Fala, chefe.']],lvPergunta);
}
function lvPergunta(){bagMode='lvq';bagOpen=true;$('bag').hidden=false;$('mm').hidden=true;ui=true;renderLvQ()}
function renderLvQ(){$('bag').innerHTML='<div class="it"><b>Tonho · Lava-rápido</b><span>Uma rodada por dia. O que você quer?</span></div><div class="it"><button class="b" data-j="lvok">Fazer o serviço</button><button class="b" data-j="lvinfo">Perguntar sobre trabalho</button><button class="b" data-j="lvno">Agora não</button></div>'}
function lvInfo(){toggleBag();talk(lvRegras(),lvPergunta)}
function lvRecusa(){toggleBag();talk([['Você','Hoje não, Tonho.'],['Tonho','Tranquilo. Carro sujo não foge. Volta quando quiser.']])}
function lvStart(){
  if(P.dead)return;
  if(lvDia!==day()){lvDia=day();lvN=0}
  if(lvN>=LV.porDia)return talk([['Tonho','Hoje já deu: é uma rodada por dia, e você já fez a sua. Os carros ficam sujos de novo amanhã.']]);
  const emp=!(pack.galaoa>0)&&NT.lvEmprest===1;
  if(!(pack.galaoa>0)&&!emp)return talk([['Tonho','Cadê o galão de água? Sem ele eu não deixo você começar.'],['Tonho','Compra um galão vazio, enche na fonte da praça e volta aqui.']]);
  lvN++;
  mg={on:true,lv:true,st:'intro',t:0,pv:{},avt:0,emp:emp};
  mt=0;$('msg').textContent='';keys.ArrowLeft=keys.ArrowRight=keys.ArrowUp=keys.ArrowDown=false;
}
function lvNovoCarro(c){
  const R0=(a,b)=>a+Math.random()*(b-a),k=lvCarros()[c.i],n=3+Math.floor(Math.random()*3),sp=[];
  c.col=k?k[4]:'#a8323e';
  let tent=0;
  while(sp.length<n&&tent++<80){
    const x=R0(44,196),y=R0(64,108),r=R0(8,11);
    if(sp.every(s=>Math.hypot(s.x-x,s.y-y)>s.r0+r+4))sp.push({x,y,r0:r,hp:2+(c.i>2&&Math.random()<.5?1:0),h0:0})
  }
  sp.forEach(s=>s.h0=s.hp);c.sp=sp;c.ar=[];c.fim=0;
}
function lvBegin(){
  const N=lvCarros().length;
  mg.st='task';mg.t=0;
  mg.c={N,i:0,lim:0,ar:[],arr:0,hit:0,tempo:N*LV.seg,tmax:N*LV.seg,x:120,y:90,vx:0,vy:0,cd:0,sh:0,msg:'',mt:0,fx:[],fim:0,wob:0};
  lvNovoCarro(mg.c);
}
const lvMult=c=>Math.max(.55,Math.min(3,1+.25*c.arr-.03*c.hit)); // cada arranhão piora a mão, cada acerto melhora (bem menos)
const lvPay=c=>Math.round(lvTeto()*c.lim/c.N)-LV.pen*c.arr;
function lvAct(){
  if(mg.st==='intro'){if(mg.t>.5)lvBegin();return}
  const c=mg.c;if(!c||c.fim>0||c.cd>0)return;
  c.cd=.22;
  let s=null,bd=1e9;
  for(const q of c.sp){const d=Math.hypot(c.x-q.x,c.y-q.y);if(d<bd){bd=d;s=q}}
  const re=s?s.r0*(.55+.45*s.hp/s.h0):0;
  for(let i=0;i<5;i++)c.fx.push({x:c.x,y:c.y,vx:(Math.random()-.5)*60,vy:-10-Math.random()*30,l:.5,col:'#f4f8ff'});
  if(s&&bd<=re+1){
    s.hp--;c.hit++;c.msg='';
    if(s.hp<=0){c.sp.splice(c.sp.indexOf(s),1);c.msg='Brilhando.';c.mt=.5;for(let i=0;i<8;i++)c.fx.push({x:s.x,y:s.y,vx:(Math.random()-.5)*80,vy:-20-Math.random()*40,l:.6,col:'#fff6c0'})}
    if(!c.sp.length){c.lim++;c.fim=.9;c.msg='Carro limpo!';c.mt=1}
  }else{
    c.arr++;c.ar.push({x:c.x,y:c.y,a:Math.random()*3});c.sh=.3;c.msg='ARRANHOU! -'+fm(LV.pen);c.mt=1.2;
  }
}
function stepLv(dt){
  mg.t+=dt;
  const K=keys,Tc=touch,cur={l:!!(K.ArrowLeft||K.a||Tc.l),r:!!(K.ArrowRight||K.d||Tc.r),u:!!(K.ArrowUp||K.w||Tc.u),d:!!(K.ArrowDown||K.s||Tc.d)};
  mg.pv=cur;
  if(mg.st!=='task')return;
  const c=mg.c,lag=mgTorp(),tr=mgTremor();
  c.tempo-=dt;c.cd-=dt;c.sh-=dt;c.mt-=dt;c.wob+=dt;
  for(const p of c.fx){p.l-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=120*dt}c.fx=c.fx.filter(p=>p.l>0);
  if(c.fim>0){c.fim-=dt;if(c.fim<=0){c.i++;if(c.i>=c.N)return lvFinish();lvNovoCarro(c)}return}
  let ix=(cur.r?1:0)-(cur.l?1:0),iy=(cur.d?1:0)-(cur.u?1:0);const n=Math.hypot(ix,iy)||1;ix/=n;iy/=n;
  const sp=58,kk=Math.min(1,dt*(13-9*lag))*Math.max(.55,Math.min(1.15,1.05-.5*(lvMult(c)-1)));
  // a esponja balança sozinha: mais forte quanto pior o torpor (sóbrio demais ou bêbado demais)
  const amp=(14+46*tr)*lvMult(c);
  const wx=Math.sin(c.wob*5.3)*amp+Math.sin(c.wob*11.1+1)*amp*.5,wy=Math.cos(c.wob*4.1)*amp*.8+Math.sin(c.wob*9.7)*amp*.4;
  c.vx+=(ix*sp+wx-c.vx)*kk;c.vy+=(iy*sp+wy-c.vy)*kk;
  c.x=Math.max(26,Math.min(214,c.x+c.vx*dt));c.y=Math.max(58,Math.min(122,c.y+c.vy*dt));
  if(c.tempo<=0)lvFinish();
}
function lvFinish(){
  const c=mg.c,pay=lvPay(c),lim=c.lim,N=c.N,arr=c.arr;
  const seg=Math.round(LV.horas*PERIOD/12);
  for(let i=0;i<seg;i++){P.L=Math.max(0,P.L-PACE.L*suave());P.F=Math.max(0,P.F-(P.L<=0?PACE.F0:P.L>35?PACE.Fn:PACE.Fh));clock+=1}
  const perdeu=pay<0?Math.min(-pay,Math.max(0,money)):0;
  const perfeito=lim===N&&arr===0,eraAlto=lvAlto();
  money+=pay<0?-perdeu:pay;
  if(perfeito){honraAdd(3);lvRep++;lvSeq++}else{lvSeq=0;if(pay<0||arr>=5)lvRep=Math.max(0,lvRep-1)}
  const subiu=!eraAlto&&lvAlto(),caiu=eraAlto&&!lvAlto();
  const emp=!!mg.emp;mg={on:false};mgLimpa();P.x=LV.x-14;P.y=LV.y;
  if(emp)NT.lvEmprest=2;else if(pack.galaoa>0){pack.galaoa--;pack.galao++}
  const L=[];
  if(lim===N&&arr===0)L.push(['Tonho','Gabaritou. Nem um arranhão. Tá aqui os '+fm(pay)+'.'+(subiu?' Três seguidos sem erro: daqui pra frente eu pago '+fm(LV.alto)+' por rodada.':lvAlto()?'':' Mais '+(3-lvSeq)+' assim e eu aumento o seu pagamento.')]);
  else{
    L.push(['Tonho',lim>=N?'Todos limpos, mas teve '+arr+' arranhão'+(arr>1?'s':'')+'.':'Limpou '+lim+' de '+N+' carros. O tempo acabou.']);
    if(pay>=0)L.push(['Tonho','Descontei o prejuízo. Seu pagamento: '+fm(pay)+'.']);
    else L.push(['Tonho','Você deu mais prejuízo do que lucro: '+fm(-pay)+'. '+(perdeu>0?'Levei o que tinha no bolso ('+fm(perdeu)+').':'Mas você tá sem nada no bolso, então deixa quieto.')]);
  }
  if(emp)L.push(['Tonho','Pronto, o galão que te emprestei eu levo de volta. Da próxima, traz o seu.']);
  if(caiu)L.push(['Tonho','Quebrou a sequência. O pagamento volta pra '+fm(LV.base)+'. Faz três seguidos sem erro que eu volto a pagar mais.']);
  talk(L);
}
function drawLv(){
  const c=mg.c,T=t,ox=c&&c.sh>0?Math.round(Math.sin(T*70)*1.5):0;
  g.setTransform(1,0,0,1,ox,0);VX0=-4;VX1=246;VY0=-4;VY1=180;
  R('#3a3d46',-4,0,248,176);
  for(let y=0;y<176;y+=16)for(let x=0;x<240;x+=16)if((x+y)/16%2)R('#40434c',x,y,16,16);
  R('#d8d4c8',0,132,240,2);R('#d8d4c8',0,46,240,1);
  R('#14161c',0,0,240,22);R('#2a2d38',0,22,240,1);
  if(mg.st==='intro'){
    R('#06050a',18,32,204,112);R('#e8c14a',19,33,202,110);R('#1b1d26',21,35,198,106);R('#100c18',22,36,196,104);
    mgTx('Estacionamento · lava-rápido',120,54,'#e8c14a','center',8);
    mgTx('Limpe o que conseguir',120,72,'#e8e0d0','center',9);
    ['Setas movem a esponja (ela balança sozinha).','E esfrega. Em cima da sujeira limpa, fora dela ARRANHA.','Cada arranhão piora o controle; cada acerto melhora, bem menos.'].forEach((s,i)=>mgTx(s,120,90+i*11,'#c9c2b0','center',7));
    mgTx('Máximo: '+fm(lvTeto())+' · arranhão: -'+fm(LV.pen)+' · '+lvCarros().length+' carros',120,128,'#9ac0a0','center',7);
    if(Math.floor(t*2)%2)mgTx('E para começar',120,138,'#e8e0d0','center',7);
    return;
  }
  // HUD
  const pct=Math.max(0,c.tempo/c.tmax),pay=lvPay(c);
  mgTx('Carro '+Math.min(c.i+1,c.N)+'/'+c.N,6,14,'#e8e0d0','left',8);
  R('#0a0b10',72,7,96,8);R(pct>.25?'#3dc4a8':'#d9372f',73,8,Math.round(94*pct),6);R('#ffffff30',73,8,Math.round(94*pct),1);
  mgTx(fm(pay),234,14,pay>=0?'#9ac0a0':'#e87a7a','right',8);
  mgTx('Arranhões: '+c.arr+' · Acertos: '+c.hit,6,170,c.arr?'#e87a7a':'#c9c2b0','left',7);
  {const ct=Math.round(100/lvMult(c));mgTx('Controle '+ct+'%',234,170,ct>=100?'#9ac0a0':'#e87a7a','right',7)}
  // carro de lado
  const col=c.col||'#a8323e',cd=shd(col,.7),cl=shd(col,1.3);
  R('#00000050',20,126,200,6);
  R(cd,24,86,192,28);R(col,24,84,192,26);R(cl,28,84,184,2);
  R(col,52,58,124,30);R(cl,56,58,116,2);R(cd,52,84,124,2);
  R('#7aa0bc',62,63,50,22);R('#9ac0d8',64,65,46,18);R('#ffffff40',66,66,4,16);
  R('#7aa0bc',118,63,50,22);R('#9ac0d8',120,65,46,18);R('#ffffff40',122,66,4,16);R(cd,114,63,3,23);
  R(cd,120,90,1,20);R(cd,70,90,1,20);R('#c8c0b0',112,96,5,2);R('#c8c0b0',160,96,5,2);
  R('#2a2d33',20,106,10,10);R('#2a2d33',210,106,10,10);R('#e8c14a',208,92,8,6);R('#a8323e',24,92,6,6);R('#14161c',24,112,192,4);
  for(const wx of [58,182]){pkDisc('#14141a',wx,120,12,12);pkDisc('#4a4e56',wx,120,7,7);pkDisc('#8a8e96',wx,120,3,3)}
  // sujeira
  for(const s of c.sp){
    const re=s.r0*(.55+.45*s.hp/s.h0);
    g.globalAlpha=.9;pcirc('#4a3624',Math.round(s.x),Math.round(s.y),Math.round(re)+1);g.globalAlpha=1;
    pcirc('#6a5238',Math.round(s.x),Math.round(s.y),Math.round(re));pcirc('#7a6244',Math.round(s.x-1),Math.round(s.y-1),Math.max(1,Math.round(re*.55)));
    for(let i=0;i<4;i++)R('#3a281a',Math.round(s.x+Math.cos(i*1.9+s.x)*re*.6),Math.round(s.y+Math.sin(i*2.3+s.y)*re*.6),2,1);
  }
  // arranhões deixados
  for(const a of c.ar){R('#f4f4f4',Math.round(a.x)-7,Math.round(a.y),14,1);R('#c8c8c8',Math.round(a.x)-5,Math.round(a.y)+1,10,1);R('#f4f4f4',Math.round(a.x)-3,Math.round(a.y)-2,8,1)}
  // brilho quando limpo
  if(c.fim>0){const k=c.fim/.9;g.globalAlpha=.5*k;R('#ffffff',24,58,192,58);g.globalAlpha=1;for(let i=0;i<6;i++)R('#fff6c0',40+i*28+Math.round(Math.sin(T*9+i)*4),64+(i%3)*18,3,3)}
  for(const p of c.fx){g.globalAlpha=Math.min(1,p.l*3);R(p.col,Math.round(p.x),Math.round(p.y),2,2);g.globalAlpha=1}
  // esponja
  if(c.fim<=0){const sx=Math.round(c.x),sy=Math.round(c.y);
    R('#00000040',sx-7,sy+4,14,2);R('#e8c14a',sx-7,sy-4,14,8);R('#f0d870',sx-7,sy-4,14,2);R('#b8962a',sx-7,sy+3,14,1);for(let i=0;i<4;i++)R('#c8a028',sx-5+i*3,sy-1+(i%2),1,1);
    R('#ffffff',sx-1,sy-1,3,3);R('#1b1d26',sx,sy,1,1);
    if(c.cd>.1){R('#e8f4ff',sx-4,sy-7,2,2);R('#e8f4ff',sx+3,sy-8,2,2)}}
  if(c.mt>0)mgTx(c.msg,120,40,c.msg.startsWith('ARR')?'#e87a7a':'#9ac0a0','center',8);
}
OBS.resid.push({x:LV.x,y:LV.y,my:-28,r:26,f(){zecaTrabalho()}});
// ---------- Capinar quintais: moradores pedem serviço de porta em porta (6h-18h), só alguns aceitam ----------
const CAP={tempo:50,base:2000,extra:1000,penFlor:200,penPedra:150,horas:1,raio:6,vel:52};
const CAP_NOMES=['Dona Neide','Seu Zé','Dona Marta','Seu Carlos','Dona Lúcia','Seu Antônio','Dona Rita','Seu João','Dona Célia','Seu Beto'];
const CAP_ROUPAS=[['#6a3a2a','#c9a07a','#a8532f'],['#d9d4cc','#c9a07a','#4f4a7a'],['#1a1218','#b8946a','#c43d6b'],['#4a3a2a','#d9b08a','#3a6a4a'],['#8a8a8a','#c9a07a','#c28a3a'],['#2a1e14','#a8805a','#2f4a82']];
const CAPC=[]; // casas com onde o morador pode ficar: [índice da casa, [[x,y],...]] (vários pontos perto da porta)
RCASAS.forEach((c,i)=>{ // qualquer casa pode ter morador na porta (com quintal ou sem), menos a Casa da Padaria (para alugar)
  if(i===20)return;
  const [x,y,w,h]=c,cx=x+Math.floor(w/2);
  const acha=(dxs,dys)=>{const sp=[];for(const dx of dxs)for(const dy of dys){
    const sx=cx+dx,py=y+h+dy;
    if(sx<x+2||sx>x+w-2)continue;
    if(!rLivre(sx,py,3)||RTREES.some(t=>Math.hypot(t[0]-sx,t[1]-py)<12))continue;
    sp.push([sx,py])}return sp};
  let sp=acha([-16,-12,12,16],[6,8,10,12]);
  if(!sp.length)sp=acha([-20,-16,-12,-8,8,12,16,20,0],[4,6,8,10,12,14,18,22,26]);
  if(!sp.length)sp=acha([-30,-24,-18,-12,-6,0,6,12,18,24,30],[2,4,8,12,16,20,26,32]);
  if(sp.length)CAPC.push([i,sp]);
});
var capFeito={};
const capSem=()=>day(); // sorteio novo todo dia
function capDia(){ // todo dia: 4 casas sorteadas, cada uma com um morador na porta; cada um aceita com 30% de chance
  const w=capSem(),o=CAPC.map((c,k)=>[rhs(w*131+k,7),k]).sort((a,b)=>a[0]-b[0]).slice(0,4).map(a=>a[1]);
  const ac=o.filter(k=>rhs(w*53+k,19)<.3); // cada morador tem 30% de chance de aceitar
  const nms=CAP_NOMES.map((_,i)=>[rhs(w*29+i,5),i]).sort((a,b)=>a[0]-b[0]).map(a=>a[1]),rps=CAP_ROUPAS.map((_,i)=>[rhs(w*37+i,11),i]).sort((a,b)=>a[0]-b[0]).map(a=>a[1]);
  return o.map((k,n)=>{const sp=CAPC[k][1],p=sp[Math.floor(rhs(w*977+k,3)*sp.length)%sp.length];
    return{k,c:[CAPC[k][0],p[0],p[1]],ac:ac.includes(k),nm:nms[n],rp:rps[n%rps.length]}});
}
var capCache=[-1,[]];
function capLista(){const h=hora();if(h<6||h>=18)return [];if(capCache[0]!==capSem()){capCache=[capSem(),capDia()]}return capCache[1]}
function capPay(k){return CAP.base+Math.round(rhs(k,41)*CAP.extra/50)*50}
function capObs(){
  if(sc!=='resid')return [];
  return capLista().map(m=>({x:m.c[1],y:m.c[2],r:18,my:-26,f(){capFala(m)}}));
}
function capDraw(){
  for(const m of capLista()){const [,x,y]=m.c;if(x<VX0-20||x>VX1+20||y<VY0-20||y>VY1+20)continue;
    const p=CAP_ROUPAS[m.rp],bob=capFeito[m.k]===day()?0:(Math.floor(t*2+m.k)%2);
    R('#00000040',x-6,y+1,12,2);person(x,y-bob,{h:p[0],s:p[1],b:p[2],l:'#2a2f3a'});
    if(!capFeito[m.k]||capFeito[m.k]!==day()){}
  }
}
var capM=null;
function capFala(m){ // o morador na porta: o serviço só começa se o jogador clicar em perguntar
  if(dlg||P.dead||mg.on||bagOpen)return;
  capM=m;bagMode='capn';bagOpen=true;$('bag').hidden=false;$('mm').hidden=true;ui=true;renderCapN();
}
function renderCapN(){
  const nome=CAP_NOMES[capM.nm];
  $('bag').innerHTML='<div class="it"><b>'+nome+'</b><span>Está parado na porta de casa.</span></div><div class="it"><button class="b" data-j="capq">Perguntar se precisa de capina</button><button class="b" data-x="1">Sair</button></div>';
}
function capPerg(m){
  if(dlg||P.dead||mg.on)return;
  const nome=CAP_NOMES[m.nm],pk=a=>a[Math.floor(Math.random()*a.length)];
  if(capFeito[m.k]===day())return talk([[nome,'O quintal ficou ótimo, obrigado! Por hoje chega.']]);
  if(!m.ac)return talk([[nome,pk(['Quintal? Hoje tá bom assim, obrigado.','Já mandei capinar semana passada. Hoje não.','Não preciso de nada hoje. Tenta ali na vizinha.','Hoje não, meu filho. Quem sabe amanhã.'])]]);
  if(notaBebado())return talk([[nome,'Com esse bafo de bebida eu não te empresto a roçadeira. Volta quando estiver melhor.']]);
  const pay=capPay(m.k);
  lembrar('cap1',nome,'Os moradores da área residencial pagam para capinar o quintal, das 6h às 18h. Todo dia quatro casas têm alguém na porta, mas cada um só aceita com 30% de chance. Cada casa só uma vez por dia. É preciso ir de porta em porta e perguntar.');
  talk([['Você','Bom dia. Precisa de alguém pra capinar o quintal?'],[nome,'Preciso, sim! Empresto a roçadeira. Pago até '+fm(pay)+' se deixar tudo baixinho.'],[nome,'Mas cuidado: não passa por cima das minhas flores, e tem umas pedras no meio do mato.'],[nome,'Só dura um tempo. Quanto mais capim cortar, mais eu pago. Bora?']],()=>capStart(m));
}
function capStart(m){
  if(P.dead)return;
  const R0=(a,b)=>a+Math.random()*(b-a),X0=8,Y0=34,CW=28,CH=16,CS=8;
  const fl=[],pe=[];
  const livre=(x,y,r,L)=>L.every(o=>Math.hypot(o.x-x,o.y-y)>o.r+r+6);
  const todos=()=>fl.concat(pe);
  for(let n=0,tt=0;n<5&&tt<200;tt++){const x=R0(30,210),y=R0(52,150);if(Math.hypot(x-120,y-100)>26&&livre(x,y,6,todos())){fl.push({x,y,r:6,v:Math.floor(Math.random()*3),hit:false});n++}}
  for(let n=0,tt=0;n<4&&tt<200;tt++){const x=R0(24,216),y=R0(48,154);if(Math.hypot(x-120,y-100)>26&&livre(x,y,5,todos())){pe.push({x,y,r:5,cd:0,hit:false});n++}}
  const gr=new Uint8Array(CW*CH);let tot=0;
  for(let j=0;j<CH;j++)for(let i=0;i<CW;i++){const cx=X0+i*CS+CS/2,cy=Y0+j*CS+CS/2;
    if(todos().some(o=>Math.hypot(o.x-cx,o.y-cy)<o.r+3))continue;gr[j*CW+i]=1;tot++}
  mg={on:true,cap:true,st:'intro',t:0,pv:{},m,pos:[P.x,P.y],
    c:{X0,Y0,CW,CH,CS,gr,tot,cut:0,fl,pe,x:120,y:100,vx:0,vy:0,tempo:CAP.tempo,wob:0,pen:0,stun:0,sh:0,msg:'',mt:0,fx:[],teto:capPay(m.k),flo:0,ped:0}};
  mt=0;$('msg').textContent='';keys.ArrowLeft=keys.ArrowRight=keys.ArrowUp=keys.ArrowDown=false;
}
function capAct(){if(mg.st==='intro'&&mg.t>.5){mg.st='task';mg.t=0}}
const capPct=c=>c.cut/Math.max(1,c.tot);
const capGanho=c=>Math.max(0,Math.round(c.teto*capPct(c)/50)*50-c.pen);
function stepCap(dt){
  mg.t+=dt;
  const K=keys,Tc=touch,cur={l:!!(K.ArrowLeft||K.a||Tc.l),r:!!(K.ArrowRight||K.d||Tc.r),u:!!(K.ArrowUp||K.w||Tc.u),d:!!(K.ArrowDown||K.s||Tc.d)};
  mg.pv=cur;if(mg.st!=='task')return;
  const c=mg.c,lag=mgTorp(),tr=mgTremor();
  c.tempo-=dt;c.wob+=dt;c.sh-=dt;c.mt-=dt;c.stun-=dt;
  for(const p of c.fx){p.l-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=100*dt}c.fx=c.fx.filter(p=>p.l>0);
  let ix=(cur.r?1:0)-(cur.l?1:0),iy=(cur.d?1:0)-(cur.u?1:0);const n=Math.hypot(ix,iy)||1;ix/=n;iy/=n;
  if(c.stun>0){ix=0;iy=0}
  const sp=CAP.vel,kk=Math.min(1,dt*(11-7*lag));
  const amp=4+26*tr,wx=Math.sin(c.wob*4.7)*amp+Math.sin(c.wob*9.3+1)*amp*.5,wy=Math.cos(c.wob*3.9)*amp*.8+Math.sin(c.wob*8.1)*amp*.4;
  c.vx+=(ix*sp+(c.stun>0?0:wx)-c.vx)*kk;c.vy+=(iy*sp+(c.stun>0?0:wy)-c.vy)*kk;
  c.x=Math.max(c.X0+4,Math.min(c.X0+c.CW*c.CS-4,c.x+c.vx*dt));c.y=Math.max(c.Y0+4,Math.min(c.Y0+c.CH*c.CS-4,c.y+c.vy*dt));
  // lâmina corta o capim em volta
  const r=CAP.raio;
  for(let j=Math.max(0,Math.floor((c.y-r-c.Y0)/c.CS));j<=Math.min(c.CH-1,Math.floor((c.y+r-c.Y0)/c.CS));j++)for(let i=Math.max(0,Math.floor((c.x-r-c.X0)/c.CS));i<=Math.min(c.CW-1,Math.floor((c.x+r-c.X0)/c.CS));i++){
    if(c.gr[j*c.CW+i]!==1)continue;const cx=c.X0+i*c.CS+c.CS/2,cy=c.Y0+j*c.CS+c.CS/2;
    if(Math.hypot(cx-c.x,cy-c.y)<=r+2){c.gr[j*c.CW+i]=2;c.cut++;if(Math.random()<.5)c.fx.push({x:cx,y:cy,vx:(Math.random()-.5)*40,vy:-10-Math.random()*20,l:.4,col:Math.random()<.5?'#6aa84a':'#8cc460'})}
  }
  for(const f of c.fl)if(!f.hit&&Math.hypot(f.x-c.x,f.y-c.y)<f.r+3){f.hit=true;c.pen+=CAP.penFlor;c.flo++;c.msg='FLOR! -'+fm(CAP.penFlor);c.mt=1.1;c.sh=.25;for(let i=0;i<8;i++)c.fx.push({x:f.x,y:f.y,vx:(Math.random()-.5)*60,vy:-15-Math.random()*30,l:.6,col:['#e87a9a','#e8c14a','#c8a0e8'][f.v]})}
  for(const p of c.pe){p.cd-=dt;if(!p.hit&&Math.hypot(p.x-c.x,p.y-c.y)<p.r+3){p.hit=true;c.pen+=CAP.penPedra;c.ped++;c.stun=.6;c.sh=.3;c.msg='PEDRA! -'+fm(CAP.penPedra);c.mt=1.1;for(let i=0;i<7;i++)c.fx.push({x:p.x,y:p.y,vx:(Math.random()-.5)*90,vy:-20-Math.random()*40,l:.5,col:'#d8d4c8'})}}
  if(c.tempo<=0||capPct(c)>=.98)capFinish();
}
function capFinish(){
  const c=mg.c,m=mg.m,pct=capPct(c),pay=capGanho(c),pos=mg.pos;
  const seg=Math.round(CAP.horas*PERIOD/12);
  for(let i=0;i<seg;i++){P.L=Math.max(0,P.L-PACE.L*suave());P.F=Math.max(0,P.F-(P.L<=0?PACE.F0:P.L>35?PACE.Fn:PACE.Fh));clock+=1}
  money+=pay;capFeito[m.k]=day();if(pct>=.9&&c.pen===0)honraAdd(2);
  mg={on:false};mgLimpa();P.x=pos[0];P.y=pos[1];
  const nome=CAP_NOMES[m.nm],pc=Math.round(pct*100),L=[];
  if(pct>=.9&&!c.pen)L.push([nome,'Que capricho! Nem uma flor machucada. Toma: '+fm(pay)+'.']);
  else if(pct>=.6)L.push([nome,'Ficou bom ('+pc+'% capinado).'+(c.pen?' Descontei o que estragou: '+fm(c.pen)+'.':'')+' Toma: '+fm(pay)+'.']);
  else L.push([nome,'Faltou muito mato ('+pc+'% capinado).'+(c.pen?' Ainda estragou umas coisas.':'')+(pay>0?' Toma o que dá: '+fm(pay)+'.':' Não tenho nada pra te pagar.')]);
  talk(L);
}
function drawCap(){
  const c=mg.c,T=t,ox=c&&c.sh>0?Math.round(Math.sin(T*70)*1.5):0;
  g.setTransform(1,0,0,1,ox,0);VX0=-4;VX1=246;VY0=-4;VY1=180;
  R('#2a3a26',-4,0,248,176);R('#14161c',0,0,240,26);R('#2a2d38',0,26,240,1);
  if(mg.st==='intro'){
    R('#06050a',18,32,204,112);R('#6aa84a',19,33,202,110);R('#1b1d26',21,35,198,106);R('#100c18',22,36,196,104);
    mgTx('Quintal · capinar',120,54,'#8cc460','center',8);
    mgTx('Deixe o mato baixinho',120,72,'#e8e0d0','center',9);
    ['Setas movem a roçadeira. Ela corta sozinha o que encosta.','Ela balança com o torpor: bêbado ou sóbrio demais, treme.','FLOR: desconta. PEDRA: desconta e trava a roçadeira.'].forEach((s,i)=>mgTx(s,120,90+i*11,'#c9c2b0','center',7));
    mgTx('Pagamento até '+fm(c.teto)+' · quanto mais capim, mais paga',120,128,'#9ac0a0','center',7);
    if(Math.floor(t*2)%2)mgTx('E para começar',120,138,'#e8e0d0','center',7);
    return;
  }
  // gramado alto e cortado
  for(let j=0;j<c.CH;j++)for(let i=0;i<c.CW;i++){const x=c.X0+i*c.CS,y=c.Y0+j*c.CS,v=c.gr[j*c.CW+i],q=rhs(i,j+3);
    if(v===2){R((i+j)%2?'#4f8a3a':'#4a8236',x,y,c.CS,c.CS)}
    else{R(q<.5?'#2a5a28':'#2e6230',x,y,c.CS,c.CS);if(v===1){R('#3f7f3a',x+1,y+1,1,5);R('#3f7f3a',x+4,y,1,6);R('#1e4420',x+6,y+2,1,4)}}}
  for(const p of c.pe){pkDisc('#00000040',Math.round(p.x),Math.round(p.y)+3,p.r,2);pkDisc('#7a7a74',Math.round(p.x),Math.round(p.y),p.r,p.r-1);pkDisc('#a8a8a0',Math.round(p.x)-1,Math.round(p.y)-1,p.r-2,p.r-3)}
  for(const f of c.fl){if(f.hit){R('#3a3020',Math.round(f.x)-2,Math.round(f.y),4,2);continue}const C=['#e87a9a','#e8c14a','#c8a0e8'][f.v],x=Math.round(f.x),y=Math.round(f.y);
    R('#2a6a2a',x,y,1,4);R(C,x-3,y-3,3,3);R(C,x+1,y-3,3,3);R(C,x-3,y,3,3);R(C,x+1,y,3,3);R('#f4f0d0',x-1,y-1,2,2)}
  for(const p of c.fx){g.globalAlpha=Math.min(1,p.l*3);R(p.col,Math.round(p.x),Math.round(p.y),2,2);g.globalAlpha=1}
  // roçadeira
  const sx=Math.round(c.x),sy=Math.round(c.y),ra=c.stun>0?0:Math.floor(T*30)%2;
  R('#00000040',sx-7,sy+4,14,2);pkDisc('#8a8e96',sx,sy,CAP.raio,CAP.raio);pkDisc(ra?'#c8ccd4':'#5a5e66',sx,sy,CAP.raio-2,CAP.raio-2);R('#e8872b',sx-2,sy-2,5,5);R('#1b1d26',sx,sy,1,1);
  // HUD
  const pct=capPct(c),pt=Math.max(0,c.tempo/CAP.tempo),pay=capGanho(c);
  mgTx('Capim '+Math.round(pct*100)+'%',6,14,'#e8e0d0','left',8);
  R('#0a0b10',72,7,96,8);R(pt>.25?'#6aa84a':'#d9372f',73,8,Math.round(94*pt),6);R('#ffffff30',73,8,Math.round(94*pt),1);
  mgTx(fm(pay),234,14,'#9ac0a0','right',8);
  mgTx('Flores: '+c.flo+' · Pedras: '+c.ped,6,170,c.pen?'#e87a7a':'#c9c2b0','left',7);
  if(c.mt>0)mgTx(c.msg,120,40,'#e87a7a','center',8);
}
function drawPostoR(){
  const k=1-daylight(),pisca=mod(Math.floor(t*6),29)<2;
  // piso de ladrilho xadrez gasto
  for(let y=36;y<176;y+=16)for(let x=0;x<240;x+=16){const q=mod(x*7+y*11,13);R((x+y)/16%2?'#7a7468':'#8c8678',x,y,16,16);R('#6a6458',x,y+15,16,1);R('#6a6458',x+15,y,1,16);
    if(q===1)R('#6e685c',x+3,y+5,6,1);else if(q===4)R('#9a9486',x+2,y+2,5,1);else if(q===7){R('#5e584e',x+9,y+6,1,3);R('#5e584e',x+10,y+9,2,1)}else if(q===10)R('#6a5a4a',x+4,y+9,3,2)}
  g.globalAlpha=.15;R('#b8b2a4',112,96,32,80);R('#b8b2a4',140,84,60,16);g.globalAlpha=1;
  // parede, faixa vermelha e rodapé
  R('#4a5260',0,0,240,36);R('#5a6272',0,3,240,22);R('#a8323e',0,30,240,4);R('#c84a52',0,30,240,1);R('#2f4a82',0,29,240,1);R('#6f7a8c',0,0,240,3);R('#2a3038',0,34,240,2);
  g.globalAlpha=.2;R('#3a3a30',8,20,18,10);R('#3a3a30',150,4,10,14);g.globalAlpha=1;
  // luminárias fluorescentes (uma piscando)
  for(const lx of [20,104,184]){R('#5a6a7a',lx,0,36,3);R(lx===104&&pisca?'#8a9aa8':'#eef6fa',lx+2,1,32,1)}
  g.globalAlpha=.06;for(const lx of [20,184])R('#e0f0ff',lx-10,36,56,140);if(!pisca)R('#e0f0ff',94,36,56,140);g.globalAlpha=1;
  g.font='9px Pixelify Sans,monospace';g.fillStyle='#e8e0d0';g.fillText('POSTO · CONVENIÊNCIA',70,22,100);
  // cartazes: pneus/óleo e promoção; relógio
  R('#1e2026',7,5,26,22);R('#e8c14a',8,6,24,20);R('#1b1d26',10,8,20,10);pkDisc('#2e2e34',15,13,4,4);pkDisc('#5a5e66',15,13,2,2);R('#a8323e',22,10,6,6);R('#e8e0d0',23,12,4,1);R('#1b1d26',10,20,20,1);R('#1b1d26',10,23,14,1);
  R('#1e2026',37,7,24,18);R('#e8e0d0',38,8,22,16);R('#a8323e',38,8,22,4);R('#3a3a40',40,14,16,1);R('#3a3a40',40,17,12,1);R('#e8c14a',48,19,10,4);
  R('#1e2026',201,5,16,16);R('#e8e0d0',202,6,14,14);R('#1b1d26',203,7,12,12);R('#e8e0d0',204,8,10,10);R('#1b1d26',208,9,1,5);R('#1b1d26',208,13,4,1);R('#a8323e',208,13,1,1);
  // prateleira de salgadinhos no fundo, com etiquetas de preço
  R('#2e2016',19,37,72,16);R('#4a3624',20,38,70,14);R('#6a5238',20,38,70,1);R('#3a2a1a',20,45,70,1);
  for(let i=0;i<7;i++){const c=['#c28a3a','#a8323e','#d9cfc0','#5f8f9a'][i%4];R(c,23+i*9,40,7,10);R(shd(c,1.25),23+i*9,40,7,1);R(shd(c,.7),29+i*9,40,1,10);R('#e8e0d0',24+i*9,43,4,2)}
  for(let i=0;i<7;i++){R('#e8c14a',24+i*9,50,5,2);R('#1b1d26',25+i*9,50,3,1)}
  // geladeira de bebidas com luz
  R('#14181c',95,39,62,18);R('#2a3a4a',96,40,60,16);R('#4a6a7a',99,42,54,12);
  g.globalAlpha=.35;R('#c8f0ff',99,42,54,12);g.globalAlpha=1;
  for(let i=0;i<9;i++){const c=['#3a8fc0','#e8c14a','#d9372f'][i%3];R(c,102+i*6,44,4,8);R(shd(c,1.3),102+i*6,44,1,8);R('#e8e0d0',102+i*6,43,4,1)}
  R('#2a3a4a',125,42,1,12);R('#ffffff50',100,43,2,10);R('#ffffff50',127,43,2,10);R('#b8bec6',123,47,1,3);R('#b8bec6',128,47,1,3);
  g.globalAlpha=.12;R('#c8f0ff',94,56,64,10);g.globalAlpha=1;
  // máquina de café
  R('#00000030',160,54,12,2);R('#2a2a30',160,40,12,14);R('#4a4a52',160,40,12,2);R('#1b1d26',162,44,8,4);R('#e8872b',163,45,2,1);R('#3ad070',167,45,1,1);R('#e8e0d0',164,50,4,3);R('#6a4a2a',165,50,2,1);R('#d9cfc0',156,46,3,8);R('#c8c0b0',156,46,3,1);
  // cigarros atrás do caixa
  R('#14161c',173,39,54,16);R('#2a2d33',174,40,52,14);for(let i=0;i<8;i++){const c=['#e8e0d0','#a8323e','#3a6a9a','#e8c14a'][i%4];R(c,177+i*6,42,5,10);R(shd(c,.7),181+i*6,42,1,10);R('#1b1d26',177+i*6,46,5,1)}
  R('#a8323e',174,40,52,1);
  // pilha de galões vermelhos no canto
  R('#0000002e',16,122,44,4);
  for(let r=0;r<2;r++)for(let c=0;c<4;c++){const x=18+c*10,y=98+r*14;R('#5a1a20',x,y+2,9,12);R('#7a2430',x,y+2,9,12);R('#a8323e',x,y,9,12);R('#c84a52',x,y,9,1);R('#c84a52',x,y,1,11);R('#1b1d26',x+2,y-2,4,3);R('#3a3a40',x+2,y-2,4,1);R('#e8e0d0',x+2,y+5,5,3);R('#e8c14a',x+3,y+6,3,1)}
  R('#e8c14a',58,110,2,10);R('#1b1d26',58,110,2,1); // funil
  g.fillStyle='#e8c14a';g.fillText('GALÃO R$80',14,92,50);
  // caixa: frentista, balcão com caixa registradora, papéis e balas
  person(205,78,{h:'#3a2a1a',s:'#d9b08a',b:'#a8323e',l:'#2a2f3a'});
  R('#0000002a',180,94,46,3);R('#2e2016',179,81,48,14);R('#5a4128',180,82,46,12);R('#6b4e30',180,82,46,3);R('#7a5a3a',180,82,46,1);
  for(let x=184;x<224;x+=13)R('#4a3420',x,87,10,5);
  R('#1e2026',189,75,12,8);R('#2a2d33',190,76,10,6);R('#7ac0a0',192,77,6,3);R('#4a4e56',190,81,10,1);R('#b8bec6',191,82,8,1);
  R('#e8e0d0',212,80,6,3);R('#c8c0b0',213,81,4,1);R('#e8c14a',219,79,5,4);for(let i=0;i<3;i++)R(['#c04a4a','#3a8a4a','#e8c14a'][i],220+i,80,1,1);
  R('#3b2a1c',182,94,3,4);R('#3b2a1c',221,94,3,4);
  g.fillStyle='#e8e0d0';g.fillText('CAIXA',150,92,28);
  // vidraça da frente com a rua lá fora, lixeira e capacho
  R('#2a3038',0,164,112,12);R('#2a3038',144,164,96,12);
  for(const [wx,ww] of [[16,80],[156,72]]){R('#1e2026',wx,165,ww,9);R(k>.5?'#1a2438':'#7fa0b8',wx+1,166,ww-2,7);R('#ffffff30',wx+2,166,3,6);for(let i=wx+20;i<wx+ww;i+=20)R('#1e2026',i,166,1,7)}
  R('#3a3d46',100,150,7,9);R('#5a5e66',100,150,7,1);R('#d9cfc0',102,149,3,1);
  R('#2e2418',111,159,34,17);R('#4a3624',112,160,32,16);for(let x=114;x<142;x+=3)R('#3e2c1c',x,161,1,14);R('#5a4430',112,160,32,1);
}
function drawPadaria(){
  for(let y=0;y<176;y+=16)for(let x=0;x<240;x+=16)R((x+y)/16%2?'#b8a07a':'#c4ac84',x,y,16,16);
  R('#8a6a44',0,0,240,36);R('#e8d8b0',0,0,240,3);for(let x=0;x<240;x+=12)R('#7a5a38',x,3,1,33);
  g.font='9px Pixelify Sans,monospace';g.fillStyle='#f0e4c0';g.fillText('PADARIA PÃO QUENTE',66,20,110);
  // geladeira só de cerveja
  R('#2a3a4a',14,40,40,22);R('#4a6a7a',17,43,34,16);for(let i=0;i<5;i++)R('#e8c14a',20+i*6,46,4,10);g.fillStyle='#e8c14a';g.fillText('CERVEJA',16,36,38);
  // forno
  R('#3a3a42',190,40,36,24);R('#1b1d26',194,46,28,14);R(Math.floor(clock*3)%2?'#e8872b':'#c0501f',198,50,20,6);
  // balcão com pães e bolos
  R('#5a4128',50,58,140,16);R('#8a6a44',50,58,140,3);R('#4a3220',50,66,140,8);
  for(let i=0;i<10;i++)R(i%3===0?'#e8b860':'#c28a3a',56+i*13,50,10,8);
  R('#d9cfc0',150,52,18,6);R('#a8323e',154,50,4,3);
  person(120,56,{h:'#2a2a30',s:'#c9a07a',b:'#e8e0d0',l:'#2a2f3a'});R('#e8e0d0',114,40,12,4);
  // mesinhas
  for(const [x,y] of [[22,112],[188,112]]){R('#0000002e',x,y+14,24,3);R('#5a4128',x,y,24,10);R('#7a5a3a',x,y,24,3);R('#3b2a1c',x+10,y+10,4,6);R('#a8323e',x-4,y+12,5,5);R('#a8323e',x+23,y+12,5,5)}
  R('#4a3624',112,160,32,16);
}
// ===== ÁREA RESIDENCIAL · Bar do Italiano (interior e fachada no arquivo principal) =====
// Bar do Italiano: segundo bar do jogo, na fileira de baixo da área residencial (no lugar das duas casas mais à esquerda).
// Arte PROVISÓRIA (fachada e interior): pode ser trocada depois só reescrevendo drawBarItalianoFachada() e drawBarItalianoInt().
// Arquivo isolado. Ganchos no jogo principal: um <script> e uma entrada no mapa de desenho das cenas (baritaliano:drawBarItalianoInt).
(function(){

var BX=336,BY=620,BW=178,BH=52;                 // faixa ocupada pela fachada (duas casas)
var PORTA={x:425,y:672};                        // porta (centro da fachada), em cima da calçada
var SLOTS=[RCASAS[23],RCASAS[24]];              // as duas casas substituídas
var NOME_REL='Gennaro (Bar do Italiano)';

// ---------- cena de dentro ----------
SC.resid.sol.push([416,620,18,52]); // vão entre as duas casas agora é parede do bar
SC.baritaliano={w:240,x0:10,x1:230,y0:56,y1:156,sol:[[62,66,116,14],[22,96,28,17],[22,130,28,17],[190,96,28,17],[190,130,28,17],[212,44,18,18],[10,56,14,12]]};
OBS.baritaliano=[
  {x:120,y:62,my:-32,r:26,f:function(){gen()}},
  {x:128,y:160,f:function(){go('resid',PORTA.x,PORTA.y+10)}}
];
ABRE.baritaliano=function(h){return h>=11};
FECH.baritaliano='O Bar do Italiano está fechado. Funciona das 11h às 00h.';
OBS.resid.push({x:PORTA.x,y:PORTA.y,my:-24,r:22,f:function(){entrar('baritaliano',128,148)}});

// as duas casas somem e a fachada do bar toma o lugar delas
var resCasaOrig=resCasa;
resCasa=function(c,night,sd){
  if(c===SLOTS[1])return;
  if(c===SLOTS[0])return drawBarItalianoFachada(night);
  return resCasaOrig.apply(this,arguments);
};
function limpa(arr){for(var i=arr.length-1;i>=0;i--){var a=arr[i];if(SLOTS.some(function(c){return a[0]===c[0]&&a[1]===c[1]}))arr.splice(i,1)}}
limpa(RCS_YG);limpa(RCS_YO);                    // jardins e caminhos dessas casas
for(var k=CAPC.length-1;k>=0;k--){if(RCASAS[CAPC[k][0]]===SLOTS[0]||RCASAS[CAPC[k][0]]===SLOTS[1])CAPC.splice(k,1)} // sem morador na porta

// ---------- fachada (provisória) ----------
function drawBarItalianoFachada(night){
  var x=BX,y=BY,w=BW,h=BH,t0=typeof t==='number'?t:0;
  
  // telhado de telha cerâmica
  R('#6a2e1e',x,y,w,24);
  for(var r=0;r<5;r++){for(var i=-3;i<w;i+=6){var tx=i+(r%2)*3,tw=5;if(tx<0){tw+=tx;tx=0}if(tx+tw>w)tw=w-tx;if(tw<=0)continue;R(r%2?'#b3552f':'#a04a28',x+tx,y+1+r*4,tw,3);R('#c4683c',x+tx,y+1+r*4,tw,1)}}
  R('#8a3a22',x,y,w,1);R('#4a1e12',x,y+23,w,2);
  // letreiro de madeira
  R('#2a1810',x+54,y+10,70,11);R('#6a4428',x+55,y+11,68,9);R('#8a5c34',x+55,y+11,68,1);
  g.font='7px Pixelify Sans,monospace';g.fillStyle='#f4e6c0';g.textAlign='center';g.fillText('BAR DO ITALIANO',x+89,y+19);g.textAlign='left';
  // parede da frente e rodapé de tijolo
  R('#e8d9b8',x,y+25,w,h-25);R('#d6c4a0',x,y+25,w,1);R('#b0654a',x,y+h-6,w,6);
  for(var j=0;j<w;j+=8){R('#8a4a38',x+j,y+h-6,1,6);R('#8a4a38',x+j+4,y+h-3,1,3)}
  // toldo listrado verde e branco, com babado
  for(var s=0;s<w;s+=4){var sw=Math.min(4,w-s);R((s/4)%2?'#f2efe6':'#2f7a4a',x+s,y+25,sw,8);R((s/4)%2?'#f2efe6':'#2f7a4a',x+s,y+33,sw,2)}
  R('#00000040',x,y+35,w,2);
  // porta de madeira com vidro e janelas com floreira
  R('#2a1810',x+82,y+35,14,h-35);R('#5a3a22',x+83,y+36,12,h-36);R('#9ac8d8',x+85,y+38,8,9);R('#e8f4ff',x+85,y+38,8,1);R('#b89a52',x+93,y+46,1,2);
  [[x+12,34],[x+50,34],[x+116,34],[x+152,34]].forEach(function(p){
    var wx=p[0],wy=y+p[1]+3;
    R('#2a1810',wx,wy,22,11);R(night?'#ffd28a':'#8ab0c8',wx+1,wy+1,20,9);R(night?'#fff0c0':'#bcd8e8',wx+1,wy+1,20,2);R('#2a1810',wx+10,wy,1,11);
    R('#6a3a22',wx-1,wy+11,24,3);for(var f=0;f<5;f++){R(f%2?'#c43d3d':'#e86a6a',wx+1+f*4,wy+11,3,2);R('#2f6a3a',wx+f*4,wy+13,2,1)}
  });
  // lanterna e luzinhas do toldo
  R('#2a1810',x+78,y+36,2,5);R('#e8c14a',x+77,y+41,4,3);R('#fff2c0',x+78,y+42,2,1);
  for(var l=3;l<w-3;l+=10){var on=night||Math.floor(t0*2+l)%5===0;R(on?'#ffe08a':'#b89a52',x+l,y+34,2,2)}
  if(night){g.globalAlpha=.18;R('#ffd28a',x,y+34,w,h-34);g.globalAlpha=1}
}
window.drawBarItalianoFachada=drawBarItalianoFachada;

// ---------- interior (provisório) ----------
function drawBarItalianoInt(semClientes){
  var t0=typeof t==='number'?t:0,dl=daylight();
  // piso de tábuas largas em dois tons
  for(var y=0;y<176;y+=12)for(var x=-12;x<252;x+=24){var ox=x+((y/12)%2?12:0);R(((ox+y*2)/24|0)%2?'#a06a3c':'#946236',ox,y,24,12);R('#00000020',ox,y+11,24,1)}
  for(var i=0;i<14;i++)R('#ffffff10',(i*53)%210+10,50+(i*37)%110,8,1);
  // parede de reboco creme, rodapé verde-garrafa e tijolo aparente
  R('#e8d9b8',0,0,240,36);R('#d6c4a0',0,0,240,2);
  for(var by=22;by<34;by+=4)for(var bx=(by%8?-4:0);bx<240;bx+=12){R('#b0654a',bx,by,11,3);R('#c4785a',bx,by,11,1)}
  R('#2f5a44',0,30,240,6);R('#3d7058',0,30,240,1);R('#2a1810',0,36,240,2);
  // estante com garrafas e espelho de moldura de latão
  R('#2a1810',60,4,120,26);R('#4a3020',61,5,118,24);R('#8a6a3a',62,6,116,1);R('#c9a86a',62,6,116,1);
  for(var s=0;s<2;s++){R('#6a4428',64,s?22:14,112,2);for(var q=0;q<18;q++){var gc=['#2f5a44','#7a1f2c','#d8c070','#3a2a1a','#c8d8d0'][(q+s)%5];R(gc,66+q*6,(s?22:14)-6,3,6);R('#e8e0d0',66+q*6,(s?22:14)-6,3,1)}}
  // janela à esquerda com feixe de luz e vaso de manjericão
  R('#2a1810',12,6,34,22);R(dl>.3?'#bcd8e8':'#1a2a44',13,7,32,20);R('#2a1810',28,7,2,20);R('#2a1810',13,16,32,1);
  if(dl>.3){g.globalAlpha=.14*dl;for(var d=0;d<6;d++)R('#ffe8a0',14+d*4,28+d*4,18,5);g.globalAlpha=1}
  R('#8a4a38',20,26,8,3);R('#3a8a4a',20,22,3,4);R('#5aaa5a',24,21,3,5);R('#3a8a4a',27,22,2,4);
  // quadro-negro com o cardápio (rabiscos) e relógio
  R('#2a1810',190,5,40,26);R('#1e2a26',191,6,38,24);for(var c=0;c<5;c++)R('#e8e0d0',195,9+c*4,10+((c*7)%16),1);R('#c43d3d',216,10,6,1);
  R('#2a1810',176,8,10,10);R('#f2efe6',177,9,8,8);R('#2a1810',181,10,1,4);R('#2a1810',181,13,3,1);
  // guirlanda de luzinhas
  for(var g0=0;g0<240;g0+=8){var sag=Math.round(Math.sin(g0/240*Math.PI*6)*2)+36;R('#2a1810',g0,sag,8,1);var on=Math.floor(t0*1.5+g0/8)%3!==0;R(on?'#ffe08a':'#b89a52',g0+3,sag+1,2,2)}
  // balcão de madeira clara, com tampo polido, e máquina de espresso
  R('#00000030',62,80,116,3);
  R('#5a3a22',62,66,116,14);R('#7a5230',62,66,116,3);R('#c9a06a',62,66,116,1);R('#3a2414',62,78,116,2);
  for(var p=0;p<116;p+=12)R('#6a4428',64+p,70,10,8);
  R('#b87a3a',76,56,14,10);R('#d8a05a',77,57,12,3);R('#2a1810',78,63,10,3);if(Math.floor(t0*3)%4===0)R('#ffffff30',82,52-Math.floor(t0*6)%4,2,3);
  R('#d8c070',150,60,10,6);R('#f2efe6',152,58,6,3);R('#8a6a3a',166,62,8,4);
  // barman: Gennaro, de avental branco
  R('#00000040',114,63,12,2);person(120,62,{h:'#2a1a14',s:'#d9b08a',b:'#f2efe6',l:'#3a3a40'});R('#2f5a44',117,52,6,2);
  // banquetos de couro vinho
  [84,106,134,156].forEach(function(sx){R('#00000030',sx-5,92,10,2);R('#7a1f2c',sx-4,86,8,5);R('#9a3040',sx-4,86,8,1);R('#2a1810',sx-1,91,2,4)});
  // mesas redondas com toalha xadrez e velas; cadeiras
  [[36,104,'#c43d3d'],[36,138,'#2f7a4a'],[204,104,'#2f7a4a'],[204,138,'#c43d3d']].forEach(function(m){
    var mx=m[0],my=m[1];
    // cadeiras dos lados, mesa redonda com pé central apoiado no chão e toalha caindo pela borda
    R('#00000030',mx-17,my+7,34,4);
    R('#6a4428',mx-17,my-2,5,9);R('#a06a3c',mx-16,my+1,4,5);R('#4a3020',mx-17,my+7,5,1);
    R('#6a4428',mx+12,my-2,5,9);R('#a06a3c',mx+12,my+1,4,5);R('#4a3020',mx+12,my+7,5,1);
    R('#00000040',mx-9,my+7,18,3);
    R('#3a2414',mx-6,my+7,12,2);R('#5a3a22',mx-2,my+3,4,5);
    R(m[2],mx-9,my+1,18,5);R('#00000050',mx-9,my+1,18,5);R('#00000030',mx-9,my+5,18,1);
    R('#f2efe6',mx-10,my-7,20,9);R('#f2efe6',mx-9,my-8,18,11);
    for(var cy=0;cy<3;cy++)for(var cx=0;cx<6;cx++)if((cx+cy)%2==0)R(m[2],mx-9+cx*3,my-7+cy*3,3,3);
    R('#ffffff40',mx-9,my-8,18,1);R('#00000020',mx-9,my+2,18,1);
    R('#f2efe6',mx-1,my-6,3,4);R('#e8c14a',mx,my-8,1,2);R(Math.floor(t0*4+mx)%3?'#ffd28a':'#fff2c0',mx,my-9,1,1);
  });
  // jukebox de madeira, tapete na entrada, vaso grande e prateleira de embutidos
  R('#2a1810',212,44,18,18);R('#8a4a28',213,45,16,16);R('#e8c14a',215,47,12,8);R('#c43d3d',216,48,4,6);R('#2f7a4a',222,48,4,6);R('#2a1810',216,58,10,2);
  // porta de saída (parede de baixo) e tapete logo antes dela
  R('#4a3020',0,160,240,16);R('#2a1810',0,160,240,2);R('#6a4428',0,162,240,1);
  R('#2a1810',110,157,36,19);R('#5a3a22',112,159,32,17);R('#7a5230',112,159,32,1);R('#9ac8d8',116,162,10,11);R('#9ac8d8',130,162,10,11);R('#e8f4ff',116,162,10,1);R('#e8f4ff',130,162,10,1);R('#2a1810',127,159,2,17);R('#e8c14a',140,169,2,3);
  R('#7a1f2c',106,148,44,9);R('#e8d9b8',108,150,40,1);R('#e8d9b8',108,154,40,1);R('#2f5a44',110,152,36,1);
  R('#2a1810',14,60,10,10);R('#8a4a38',15,64,8,6);R('#3a8a4a',15,56,3,8);R('#5aaa5a',19,54,3,10);R('#3a8a4a',22,58,2,6);
  R('#4a3020',12,40,40,2);for(var e=0;e<5;e++){R('#a8323e',15+e*7,42,3,7);R('#e8c8b0',16+e*7,43,1,2)}
  if(!semClientes)ITCLI.forEach(function(c){person(c.x,c.y,Object.assign({k:c.x+','+c.y},c.pal),Math.floor(t0*1.2+c.x)%7===0?1:0,false)});
}
window.drawBarItalianoInt=drawBarItalianoInt;
// ---------- clientes sentados nas mesas (conversam, dão rumores e, em certo ponto, pistas sobre o Gennaro) ----------
var ITCLI=[
  {k:'lucca',nome:'Lucca',x:50,y:110,pal:{h:'#2a1810',s:'#d9b08a',b:'#3a5a8a',l:'#2a2335'}},
  {k:'fiorella',nome:'Dona Fiorella',x:22,y:110,pal:{h:'#d9cfc0',s:'#d9b08a',b:'#a8323e',l:'#3a2c20'}},
  {k:'bruno',nome:'Seu Bruno',x:50,y:144,pal:{h:'#8a8478',s:'#c9a07a',b:'#4d5a42',l:'#2a2335'}},
  {k:'carla',nome:'Carla',x:190,y:110,pal:{h:'#4a2a1a',s:'#c9a07a',b:'#6a4ad8',l:'#2a2335'}},
  {k:'dante',nome:'Dante',x:218,y:110,pal:{h:'#1a1410',s:'#8a5a3a',b:'#c8a040',l:'#2a2335'}},
  {k:'nina',nome:'Nina',x:190,y:144,pal:{h:'#c8742a',s:'#d9b08a',b:'#2f7a4a',l:'#2a2335'}}
];
var ITFALA={
  lucca:['Bonito esse lugar, né? Eu venho toda semana.','O chope aqui é o melhor do bairro, e olha que eu já provei todos.'],
  fiorella:['Eu sento nessa mesa desde que o bar abriu.','Cuidado com a grappa, meu filho. Desce macio e cobra caro.'],
  bruno:['Hoje só vim tomar um café e ler o jornal.','A lasanha da casa... aprendi a não pedir de estômago vazio, é muito.'],
  carla:['Acabei de sair do trabalho. Aqui é o único lugar quieto da área.','O Gennaro escolhe bem a música, né?'],
  dante:['Eu só venho pelo vinho. O resto é desculpa.','Gosto de ficar olhando o movimento. Todo mundo tem uma história.'],
  nina:['Meu pai me trazia aqui quando eu era criança.','O bar mudou pouca coisa de lá para cá. Ainda bem.']
};
var ITGEN={
  lucca:['Gennaro? Homem muito reservado. Atende bem, mas nunca conta nada de si.','Se quer saber dele, não pergunte a ele. Informação a gente acha em todo lugar.'],
  fiorella:['Exigente, o Gennaro. Cada copo no lugar, cada cliente com a sua mesa.','Ele tem amigos lá no centro, sabia? Gente que conhece ele há anos.'],
  bruno:['Reservado. Daqueles que só abrem a porta para quem conhece.','Pergunte por aí, principalmente no centro. A cidade fala mais do que parece.'],
  carla:['Ele é muito exigente com quem trabalha aqui. Nada passa batido.','Ouça com atenção que a resposta aparece, em qualquer conversa.'],
  dante:['Poucas palavras, muitas regras. Assim é o Gennaro.','Tem informação em todo canto. O difícil é saber ouvir.'],
  nina:['Meu pai dizia que o Gennaro só confia em quem já provou o seu valor.','Escute as pessoas. Todo mundo sabe um pedaço.']
};
var cliAtual=null;
ITCLI.forEach(function(c){OBS.baritaliano.push({x:c.x,y:c.y,my:-12,r:22,f:function(){cliAtual=c;if(dlg||P.dead)return;msg='';abrirLoja('it_cli')}})});

// ---------- balcão do Gennaro ----------
var CARDAPIO=[
  {n:'Espresso',i:'itespresso',p:400},
  {n:'Pão de alho (porção)',i:'itpao',p:900},
  {n:'Lasanha da casa',i:'itlasanha',p:2800},
  {n:'Chope gelado',i:'itchope',p:700},
  {n:'Taça de vinho tinto',i:'itvinho',p:1200},
  {n:'Grappa',i:'itgrappa',p:1600}
];
// os pedidos vão para a mochila; o efeito acontece quando o jogador usa
ITEMS.itespresso={n:'Espresso',use:function(){P.L=Math.max(0,P.L-7);P.F=Math.min(100,P.F+4);say('Um espresso curto e forte. O café aquece o peito e acalma a cabeça.')}};
ITEMS.itpao={n:'Pão de alho',use:function(){P.F=Math.min(100,P.F+30);curar(VIDA.pao);say('Comi o pão de alho. A fome recua.')}};
ITEMS.itlasanha={n:'Lasanha da casa',use:function(){P.F=Math.min(100,P.F+70);curar(VIDA.pao);say('A lasanha ainda está quente. A fome recua de vez e o corpo agradece.')}};
ITEMS.itchope={n:'Chope gelado',use:function(){P.L=Math.min(100,P.L+beber('itchope',30));P.V-=1;say('Um chope bem tirado, com colarinho. O mundo se afasta um pouco.'+tolNote)}};
ITEMS.itvinho={n:'Taça de vinho tinto',use:function(){P.L=Math.min(100,P.L+beber('itvinho',42));P.V-=1;say('Vinho tinto, redondo e quente. A tensão desce devagar.'+tolNote)}};
ITEMS.itgrappa={n:'Grappa',use:function(){P.L=Math.min(100,P.L+beber('itgrappa',58));P.V-=3;say('Grappa pura, desce queimando. A sala inteira gira de leve.'+tolNote)}};
ICON.itespresso={p:{o:'#3a2a1a',w:'#f2efe6',c:'#6a3a22',h:'#c9a06a',s:'#a8a296'},m:['..........','...s..s...','..........','.wwwwwww..','.wcccccwoo','.wcccccw.o','.wccccwoo.','..wwwww...','.sssssss..','..........']};
ICON.itpao={p:ICON.pao.p,m:ICON.pao.m};
ICON.itlasanha={p:{y:'#e8c14a',r:'#c43d3d',w:'#f2efe6',g:'#2f7a4a',d:'#8a5a22'},m:['..........','.dddddddd.','.dyyyyyyd.','.drrrrrrd.','.dwwwwwwd.','.dgggggg d.'.replace(' ',''),'.drrrrrrd.','.dyyyyyyd.','.dddddddd.','..........']};
ICON.itchope={p:ICON.cerveja.p,m:ICON.cerveja.m};
ICON.itvinho={p:{g:'#e8e0d0',w:'#7a1f2c',r:'#a8323e',d:'#5a1020'},m:['..........','.gggggggg.','.gwwrrwwg.','.gwrrrrwg.','..gwrrwg..','...gwwg...','....gg....','....gg....','...gggg...','..........']};
ICON.itgrappa={p:Object.assign({},ICON.pinga.p,{g:'#d8e8e0',h:'#f2f8f4',k:'#6a3a22'}),m:ICON.pinga.m};
var msg='';
function relG(){if(typeof REL!=='undefined'&&!REL.gennaro)REL.gennaro={nome:NOME_REL,conf:0,visto:false}}
function gen(){
  if(dlg||P.dead)return;
  relG();relMeet('gennaro');
  msg='';abrirLoja('bar_it');
}
function gennaroPerg(k){
  toggleBag();
  if(k==='z'){NT.gensZ=1;lembrar('gen_z','Zeca','Zeca viu o Gennaro só uma vez, no Bar dos Amigos.');
    return talk([['Você','O senhor conhece um tal de Gennaro, do Bar do Italiano?'],['Zeca','Gennaro? Vi ele só uma vez, no Bar dos Amigos, tomando uma e saindo.'],['Zeca','Não sei dizer mais nada do homem, rapaz.']])}
  NT.gensV=1;lembrar('gen_v','Valdir','Segundo o dono do Bar dos Amigos, Gennaro não respeita ninguém mais do que o padre.');
  talk([['Você','Conhece o Gennaro, do Bar do Italiano?'],['Valdir','Conheço de nome. Homem de poucos amigos.'],['Valdir','Ele não respeita ninguém mais do que o padre. Só dele aceita conselho.']]);
}
window.gennaroPerg=gennaroPerg;
window.pedirTrabalhoGennaro=function(){return pedirTrabalhoGennaro()};
function pedirTrabalhoGennaro(){
  toggleBag();relG();
  var c=REL.gennaro?REL.gennaro.conf:0;
  if(c<4){NT.genRej=1;return talk([['Você','O senhor está precisando de ajuda aqui no bar?'],['Gennaro','Mal te conheço, amico. Só contrato gente de confiança.']])}
  if(NT.garcOk)return garcQuer(); // depois de contratado, não precisa mais do terço
  if(NT.padMorto&&pack.tercoB>0&&!NT.genIndic){ // matou o padre e pegou o terço: ninguém sabe que foi ele
    NT.garcOk=1;lembrar('gen_j','Gennaro','Gennaro me contratou como garçom do salão do Bar do Italiano. Ele chorou a morte do padre e nem desconfia de mim. Um turno por dia, quando eu quiser.');
    return talk([['Você','O senhor está precisando de ajuda aqui no bar? Tenho isto comigo.'],['Gennaro','Um terço branco... o sinal do padre. Que perda lastimável, amico. A cidade ficou mais pobre.'],['Gennaro','Ninguém sabe quem fez aquilo, e eu rezo por ele toda noite. Se o sinal está com você, isso me basta.'],['Gennaro','Preciso de alguém no salão. Você anota os pedidos, pega no balcão de saída e serve nas mesas.'],['Gennaro','Bandeja não gosta de pressa nem de mão tremendo. E nada de beber do copo dos clientes, eu estou de olho.'],['Gennaro','Um turno por dia, quando você quiser. Fale comigo e peça trabalho.']])}
  if(NT.genIndic&&pack.tercoB>0){
    NT.garcOk=1;lembrar('gen_j','Gennaro','Gennaro me contratou como garçom do salão do Bar do Italiano. Um turno por dia, quando eu quiser.');
    return talk([['Você','O padre me mandou aqui. Ele me deu isto.'],['Gennaro','Um terço branco... O sinal do padre. Isso me basta, amico.'],['Gennaro','Preciso de alguém no salão. Você anota os pedidos, pega no balcão de saída e serve nas mesas.'],['Gennaro','Bandeja não gosta de pressa nem de mão tremendo. E nada de beber do copo dos clientes, eu estou de olho.'],['Gennaro','Um turno por dia, quando você quiser. Fale comigo e peça trabalho.']]);
  }
  if(NT.genIndic)return talk([['Você','O padre falou comigo sobre o senhor.'],['Gennaro','Falou? Então traga o sinal dele, amico. Sem o terço branco, eu não posso confiar.']]); // TODO: o trabalho em si
  if(!NT.genPerg){NT.genPerg=1;NT.genRej=1;lembrar('gen_p','Gennaro','Gennaro só contrata com indicação de alguém em quem ele confia. Posso perguntar sobre ele ao dono do Bar dos Amigos e ao Zeca.');
    return talk([['Você','O senhor está precisando de ajuda aqui no bar?'],['Gennaro','Você é um cliente fiel, isso eu reconheço.'],['Gennaro','Mas não contrato ninguém sem indicação de alguém em quem eu confio.']])}
  talk([['Você','E sobre aquele trabalho...'],['Gennaro','Sem indicação de alguém em quem eu confio, não tem conversa, amico.']]);
}
function garcQuer(){
  if(dlg||P.dead)return;
  if(window.garcomFeitoHoje&&window.garcomFeitoHoje())return talk([['Gennaro','Hoje você já fez o seu turno, amico. Volte amanhã.']]);
  var h=hora();
  if(h<11)return talk([['Gennaro','O bar só abre às onze. Volte depois.']]); // aberto (11h às 00h): dá para trabalhar a qualquer hora
  if(seiBebado())return talk([['Gennaro','Assim, com esse cheiro? Volte sóbrio, amico.']]);
  msg='';abrirLoja('garc_q');
}
var renderLojaROrig=renderLojaR,lojaCompraOrig=lojaCompra;
renderLojaR=function(){
  if(lojaAtual==='it_cli'&&cliAtual){
    var gen=NT.genRej?'<button class="b" data-j="lr" data-k="912">Perguntar sobre Gennaro</button>':'';
    $('bag').innerHTML='<div class="it"><b>'+cliAtual.nome+'</b><span>Boa tarde. Sente-se à vontade.</span></div><div class="it"><button class="b" data-j="lr" data-k="910">Conversar</button><button class="b" data-j="lr" data-k="911">Perguntar um rumor</button>'+gen+'<button class="b" data-x="1">Sair</button></div>';return}
  if(lojaAtual==='garc_q'){$('bag').innerHTML='<div class="it"><b>Gennaro · turno de garçom</b><span>Três minutos no salão. Pago '+fm(window.garcomPaga())+' mais as gorjetas. Um turno por dia.</span></div><div class="it"><button class="b" data-j="lr" data-k="1">Começar o turno</button><button class="b" data-j="lr" data-k="0">Agora não</button></div>';return}
  if(lojaAtual!=='bar_it')return renderLojaROrig.apply(this,arguments);
  var h='<div class="it"><b>Gennaro · Bar do Italiano</b><span>'+(msg||'Sente-se onde quiser, amico. Aqui ninguém tem pressa.')+'</span><span>'+fm(money)+'</span></div>';
  CARDAPIO.forEach(function(it,i){h+='<div class="it"><span>'+it.n+' · '+fm(it.p)+'</span><button class="b" data-j="lr" data-k="'+i+'">Pedir</button></div>'});
  $('bag').innerHTML=h+'<div class="it"><button class="b" data-j="lr" data-k="900">Conversar</button><button class="b" data-j="lr" data-k="901">Pedir trabalho</button>'+(NT.garcOk?'<button class="b" data-j="lr" data-k="902">Trabalhar</button>':'')+'<button class="b" data-x="1">Sair</button></div>';
};
var CONV=[
  [['Você','Bonito esse lugar.'],['Gennaro','Grazie, amico. Vim de longe, mas aqui eu fiz casa. O segredo é o molho: cozinha devagar, bebe devagar.']],
  [['Você','O senhor serve bastante bebida.'],['Gennaro','Sirvo, mas conheço cada cliente. Quem vem aqui pra conversar, eu escuto. Quem vem pra sumir... eu ofereço um café antes.']],
  [['Gennaro','Vinho bom a gente saboreia, não engole. Quando o copo vira fuga, até o melhor vinho fica ruim.']],
  [['Gennaro','A praça aqui do lado enche no fim de tarde. Tem história pra todo gosto, se você souber ouvir.']]
];
lojaCompra=function(i){
  if(lojaAtual==='it_cli'&&cliAtual){
    toggleBag();var c=cliAtual,F=ITFALA[c.k];
    if(i===910){var n=NT['ic_'+c.k]=(NT['ic_'+c.k]||0);NT['ic_'+c.k]++;return talk([['Você','Tudo bem por aqui?'],[c.nome,F[n%F.length]]])}
    if(i===911)return rumor('it_'+c.k,c.nome);
    if(i===912){lembrar('gen_cli','Clientes do Bar do Italiano','Os clientes dizem que o Gennaro é muito reservado e exigente, e que informação sobre ele se acha em todo lugar.');
      var G=ITGEN[c.k];return talk([['Você','O senhor conhece o Gennaro, do bar?'],[c.nome,G[0]],[c.nome,G[1]]])}
    return;
  }
  if(lojaAtual==='garc_q'){toggleBag();if(i===1)window.garcomIniciar();return}
  if(lojaAtual!=='bar_it')return lojaCompraOrig.apply(this,arguments);
  if(i===902)return garcQuer();
  if(i===901)return pedirTrabalhoGennaro();
  if(i===900){var n=NT.genC=(NT.genC||0);NT.genC++;var l=CONV[n%CONV.length];toggleBag();return talk(l)}
  var it=CARDAPIO[i];if(!it)return;
  if(money<it.p){msg='Falta dinheiro. Custa '+fm(it.p)+'.';return renderLojaR()}
  money-=it.p;pack[it.i]=(pack[it.i]||0)+1;msg=it.n+' guardado na mochila.';
  NT.genN=(NT.genN||0)+1;if(NT.genN%3===0){relG();relAdd('gennaro',1)}
  renderLojaR();
};
// aviso na primeira visita e jogo novo (a lista de relacionamentos nasce de novo)
var goOrig=go;
go=function(s,x,y){
  var r=goOrig.apply(this,arguments);
  if(s==='baritaliano'&&prim('baritaliano'))say('O Bar do Italiano: cheiro de café e molho de tomate, luzes quentes e uma música baixa. Dá vontade de ficar.',6);
  return r;
};
})();


// ===== ÁGUA: encher o galão na fonte da praça ou na piscina =====
function aguaJorra(x,y,n){for(let i=0;i<n;i++){const a=-1.57+(Math.random()-.5)*1.6,v=30+Math.random()*60;FX.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:0,l:.4+Math.random()*.35,c:['#bfe6fa','#6ab4e4','#3a86c4'][i%3]})}}
function enchePonto(x,y){
  if(pack.galao>0){pack.galao--;pack.galaoa=(pack.galaoa||0)+1;aguaJorra(x,y,30);say('Enchi o galão com água.',4)}
  else if(pack.galaoa>0)say('O galão já está cheio de água.',3)
  else say('Preciso de um galão vazio para pegar água. Dá pra comprar na Tem Tudo.',5)}
(function(){
  // a própria colisão da fonte e da piscina aciona o enchimento (só aparece com um galão vazio na mochila)
  for(const z of [[PRX-15,PRY-13,30,26],RPISCINA])OBS.resid.push({x:z[0]+z[2]/2,y:z[1]+z[3]/2,my:-18,r:14,z:z,hide(){return !(pack.galao>0)},f(){enchePonto(Math.max(z[0],Math.min(P.x,z[0]+z[2])),Math.max(z[1],Math.min(P.y,z[1]+z[3]))-6)}});
})();

// ===== CAMPINHO (vazio, só gramado e traves): toma o lugar das duas casas acima da praça (índices 11 e 12) =====
(function(){
  var A=RCASAS[11],B=RCASAS[12],F=[A[0],A[1],B[0]+B[2]-A[0],A[3]]; // 166,214,164 x 72
  var CAMPO=F, cy=F[1]+F[3]/2, cx=F[0]+F[2]/2;
  var GOLS=[[F[0],cy-10,4,20],[F[0]+F[2]-4,cy-10,4,20]];
  // colisão: as casas saem, entram só as traves
  var sol=SC.resid.sol;
  for(var i=sol.length-1;i>=0;i--){var s=sol[i];if((s[0]===A[0]&&s[1]===A[1])||(s[0]===B[0]&&s[1]===B[1]))sol.splice(i,1)}
  GOLS.forEach(function(g){sol.push(g)});
  // sem jardim, caminho, morador na porta nem árvore dentro do campo
  [RCS_YG,RCS_YO].forEach(function(arr){for(var i=arr.length-1;i>=0;i--){var a=arr[i];if((a[0]===A[0]&&a[1]===A[1])||(a[0]===B[0]&&a[1]===B[1]))arr.splice(i,1)}});
  for(var k=CAPC.length-1;k>=0;k--){var c=RCASAS[CAPC[k][0]];if(c===A||c===B)CAPC.splice(k,1)}
  for(var j=RTREES.length-1;j>=0;j--){var tr=RTREES[j];if(tr[0]+tr[2]>F[0]-2&&tr[0]-tr[2]<F[0]+F[2]+2&&tr[1]>F[1]-4&&tr[1]<F[1]+F[3]+8)RTREES.splice(j,1)}
  RLIVRE.push(CAMPO); // fora do alcance de árvores, postes e pedestres novos
  var resCasaAntes=resCasa;
  resCasa=function(c,night,sd){
    if(c===B)return;
    if(c===A)return drawCampo(night);
    return resCasaAntes.apply(this,arguments);
  };
  var hsh=function(x,y){return rhs(x*3+1,y*7+2)};
  var PAL=['#26372a','#2a3b2a'],PALL=['#2b3d2b','#2f412e'];
  // ---------- traves em 3D (vistas de cima, com altura) ----------
  function drawTrave(g,dir,night){ // dir=1: gol da esquerda (abre para a direita); -1: gol da direita
    var gx=g[0],gy=g[1],gw=g[2],gh=g[3],h=5;
    var fx=dir>0?gx:gx+gw-2;               // eixo da trave (poste e travessão)
    // sombra do conjunto no gramado
    R('#0a140c66',fx+(dir>0?2:-3),gy-1,3,gh+3);
    // rede ao fundo (no chão), atrás da linha
    var nx=dir>0?gx-3:gx+gw;               // rede encosta atrás da linha de fundo
    R('#c8ccd222',nx,gy,3,gh);
    for(var yy=0;yy<gh;yy+=2)for(var xx=(yy/2)%2;xx<3;xx+=2)R('#aeb6bcaa',nx+xx,gy+yy,1,1);
    // rede lateral (sobe do chão até o travessão)
    for(var q=0;q<h;q++){var yy2=gy-q,yy3=gy+gh-1-q;R(q%2?'#8a929c88':'#aeb6bc88',fx,yy2,2,1);R(q%2?'#8a929c88':'#aeb6bc88',fx,yy3,2,1)}
    // rede de fundo vista de frente: faixa entre os dois topos, deslocada para cima
    for(var yy4=-h;yy4<gh-h;yy4+=2)R('#aeb6bc55',nx+(dir>0?0:0),gy+yy4,3,1);
    // postes: bases no chão e hastes subindo (cima = -y)
    [gy,gy+gh-1].forEach(function(by){
      R('#00000055',fx-1,by+1,4,1);          // base
      R('#9aa2ac',fx,by-h,2,h+1);R('#f4f4f0',fx,by-h,1,h+1);R('#6a727c',fx+1,by-h,1,h+1); // poste com luz de um lado e sombra do outro
    });
    // travessão ligando o topo dos dois postes
    R('#f4f4f0',fx,gy-h,2,gh);R('#9aa2ac',fx+1,gy-h,1,gh);R('#d8dce0',fx,gy-h,1,gh);
    R('#ffffff',fx,gy-h,1,1);R('#ffffff',fx,gy+gh-1-h,1,1);
  }
  function drawCampo(night){
    var x=F[0],y=F[1],w=F[2],h=F[3],T=typeof t==='number'?t:0;
    R('#111c14',x-1,y-1,w+2,h+2);              // contorno escuro (mesma terra do gramado)
    // gramado na mesma paleta do resto do mapa, com listras suaves de corte
    for(var i=0;i<w;i+=12)R(((i/12)|0)%2?PAL[0]:PAL[1],x+i,y,Math.min(12,w-i),h);
    for(var yy=0;yy<h;yy+=4)for(var xx=0;xx<w;xx+=4){var q=hsh(x+xx,y+yy),c=RCS_PAL[Math.floor(hsh(xx+9,yy)*RCS_PAL.length)];if(q<.5)R(c,x+xx,y+yy,4,4)}
    for(var k=0;k<w*h/26;k++){var tx=x+2+Math.floor(hsh(k,1)*(w-5)),ty=y+2+Math.floor(hsh(k,2)*(h-5)),d=hsh(k,3)<.5;R(d?'#16221a':'#3c4e34',tx,ty,1,2);R(d?'#16221a':'#3c4e34',tx+2,ty+1,1,1)}
    // terra batida nas áreas dos gols e no centro
    [[x+4,cy,10],[x+w-4,cy,10]].forEach(function(p){for(var ddy=-10;ddy<=10;ddy++)for(var ddx=-8;ddx<=8;ddx++){if(ddx*ddx/64+ddy*ddy/100>1)continue;if(hsh(p[0]+ddx,p[1]+ddy)<.28)R(['#4a4028','#55462a','#3e3a26'][Math.abs(ddx+ddy)%3],p[0]+ddx,p[1]+ddy,1,1)}});
    var L='#b8c4b0',lx=x+4,ly=y+4,lw=w-8,lh=h-8;
    R(L,lx,ly,lw,1);R(L,lx,ly+lh-1,lw,1);R(L,lx,ly,1,lh);R(L,lx+lw-1,ly,1,lh);
    R(L,cx,ly,1,lh);
    for(var an=0;an<40;an++){var ang=an/40*6.2832;R(L,Math.round(cx+Math.cos(ang)*10),Math.round(cy+Math.sin(ang)*10),1,1)}
    R(L,cx-1,cy-1,3,3);
    [[lx,1],[lx+lw-1,-1]].forEach(function(p){var bx=p[1]>0?p[0]:p[0]-22;R(L,bx,cy-19,23,1);R(L,bx,cy+19,23,1);R(L,p[1]>0?bx+22:bx,cy-19,1,39);R(L,p[1]>0?p[0]+14:p[0]-14,cy,1,1)});
    drawTrave(GOLS[0],1,night);drawTrave(GOLS[1],-1,night);
    R('#00000050',cx-17,cy+1,4,1);R('#f4f4f0',cx-18,cy-1,3,3);R('#30343a',cx-17,cy,1,1) // uma bola esquecida no meio
    if(night){g.globalAlpha=.08;R('#000010',x,y,w,h);g.globalAlpha=1}
  }
})();

// ===== MANSÃO DO SEU HEITOR (ex-bebedor): toma o lugar das casas 6 e 7, na fileira de cima, logo depois do cruzamento da rua vertical do meio =====
// Só abre a porta para quem está com a bebida muito alta (torpor > 80). Arte e interior simples, podem ser refeitos depois.
(function(){
  var A=RCASAS[6],B=RCASAS[7],M=[A[0],A[1],168,A[3]]; // 690,64, 168 x 70 (cobre as duas casas e o vão)
  var PORTA={x:M[0]+84,y:M[1]+M[3]+2};
  var sol=SC.resid.sol;
  for(var i=sol.length-1;i>=0;i--){var s=sol[i];if((s[0]===A[0]&&s[1]===A[1])||(s[0]===B[0]&&s[1]===B[1]))sol.splice(i,1)}
  sol.push([M[0],M[1],M[2],M[3]]);
  [RCS_YG,RCS_YO].forEach(function(arr){for(var i=arr.length-1;i>=0;i--){var a=arr[i];if((a[0]===A[0]&&a[1]===A[1])||(a[0]===B[0]&&a[1]===B[1]))arr.splice(i,1)}});
  for(var k=CAPC.length-1;k>=0;k--){var c=RCASAS[CAPC[k][0]];if(c===A||c===B)CAPC.splice(k,1)}
  for(var j=RTREES.length-1;j>=0;j--){var t0=RTREES[j];if(t0[0]+t0[2]>M[0]-2&&t0[0]-t0[2]<M[0]+M[2]+2&&t0[1]>M[1]-4&&t0[1]<M[1]+M[3]+8)RTREES.splice(j,1)}
  RLIVRE.push(M);
  var antes=resCasa;
  resCasa=function(c,night,sd){
    if(c===B)return;
    if(c===A)return drawMansaoFachada(night);
    return antes.apply(this,arguments);
  };
  function drawMansaoFachada(night){
    var x=M[0],y=M[1],w=M[2],h=M[3],dl=daylight();
    g.globalAlpha=.12+.22*dl;R('#060a06',x+w,y+5,4,h-3);R('#060a06',x+4,y+h,w,3);g.globalAlpha=1;
    R('#e6dcc4',x,y+34,w,h-34);R('#d4c8aa',x,y+34,w,2);R('#b8ab8c',x,y+h-5,w,5);R('#8a7e66',x,y+h-5,w,1);
    for(var q=0;q<w;q+=14)R('#d9cfb4',x+q,y+40,1,24);
    [[x,60],[x+108,60]].forEach(function(p){
      R('#2e3642',p[0],y,p[1],36);
      for(var r=0;r<9;r++)for(var q=(r%2?-3:0);q<p[1];q+=6){var tx=Math.max(0,q),tw=Math.min(5,p[1]-tx,q+5-tx);if(tw>0)R(r%2?'#3c4756':'#46526a',p[0]+tx,y+1+r*4,tw,3)}
      R('#1a2028',p[0],y+33,p[1],3);R('#6a7688',p[0],y,p[1],1)});
    R('#2f7a6a',x+54,y-2,60,38);
    for(var r2=0;r2<9;r2++)R(r2%2?'#3a8e7a':'#318070',x+54,y+r2*4,60,3);
    R('#5ac0a0',x+54,y-2,60,1);R('#1c5448',x+54,y+34,60,2);
    R('#b8923a',x+82,y-4,4,4);R('#e8c870',x+83,y-6,2,3);
    R('#e8c870',x+78,y+12,12,12);R('#2a1a0c',x+79,y+13,10,10);R(night?'#f0d890':'#9ac0d4',x+80,y+14,8,8);R('#e8c870',x+83,y+14,2,8);R('#e8c870',x+80,y+17,8,2);
    R('#7a3a2a',x+14,y-4,9,14);R('#9a5038',x+14,y-4,9,2);R('#7a3a2a',x+145,y-4,9,14);R('#9a5038',x+145,y-4,9,2);
    [x+10,x+34,x+124,x+148].forEach(function(wx,n){var wy=y+42;
      R('#2a3a2e',wx-3,wy,3,15);R('#2a3a2e',wx+10,wy,3,15);
      R('#e8e0cc',wx-1,wy-2,12,2);R('#e8e0cc',wx-1,wy+15,12,2);
      R(night?((n%2)?'#f0d890':'#1b1d26'):'#86a6bc',wx,wy,10,15);R('#00000050',wx+4,wy,1,15);R('#00000040',wx,wy+7,10,1)});
    R('#f2ecdc',x+58,y+34,52,4);R('#e8c870',x+58,y+34,52,1);R('#c9bfa0',x+58,y+38,52,1);
    [x+60,x+70,x+94,x+104].forEach(function(cx){R('#f4eee0',cx,y+38,5,28);R('#d4cdb8',cx+4,y+38,1,28);R('#ffffff',cx,y+38,1,28);R('#c9bfa0',cx-1,y+38,7,2);R('#c9bfa0',cx-1,y+64,7,2)});
    R('#2a1810',x+78,y+42,12,24);R('#4a2418',x+79,y+43,10,23);R('#5a2e20',x+80,y+44,4,10);R('#5a2e20',x+85,y+44,3,10);R('#5a2e20',x+80,y+56,4,8);R('#5a2e20',x+85,y+56,3,8);
    R('#e8c870',x+83,y+43,2,23);R('#e8c870',x+80,y+55,8,1);R('#f0d890',x+81,y+58,1,2);R('#f0d890',x+86,y+58,1,2);
    R('#9a9488',x+74,y+66,20,2);R('#b8b2a4',x+72,y+68,24,2);
    [x+54,x+114].forEach(function(lx){R('#2a2a2a',lx,y+52,2,14);R(night?'#fff2b0':'#e8c870',lx-1,y+48,4,5);if(night){g.globalAlpha=.25;R('#ffe8a0',lx-4,y+46,10,10);g.globalAlpha=1}});
    [[x+5,y+60],[x+w-11,y+60],[x+46,y+62],[x+w-52,y+62]].forEach(function(p){R('#7a5a3a',p[0]+2,p[1]+6,4,3);R('#2f6a38',p[0],p[1],8,7);R('#46884a',p[0]+1,p[1],4,3);R('#245a2c',p[0],p[1]+5,8,2)});
  }
  var RECUSA=['Não quero nada, obrigado.','Hoje não. Pode ir.','Já falei: não estou recebendo ninguém.','Não tenho nada para você. Por favor, vá embora.','Me deixa em paz, por favor.'];
  var PEDE=['Meu amigo, você está carregado demais hoje. Eu quero muito conversar, mas não assim.','Respeito você, de verdade. Só que hoje o seu corpo não vai deixar nada do que eu disser entrar.','Eu não vou abrir a porta assim. Não é desprezo, é cuidado.'];
  var PEDE2=['Volta um pouco menos afetado, tá bom? A porta continua aqui.','Dá uma descansada, bebe água, e volta. Eu te espero.','Volta mais sóbrio e a gente conversa de verdade.'];
  var pk=function(a){return a[Math.floor(Math.random()*a.length)]};
  OBS.resid.push({x:PORTA.x,y:PORTA.y,my:-26,r:22,f:function(){bate()}});
  function hzN(){return NT.hzN||0}
  function bate(){
    if(dlg||P.dead||mg.on)return;
    var h=hora(),n=hzN(),eu='Você',nome=n>=1?'Seu Heitor':'Voz lá de dentro';
    if(h<6||h>=23)return talk(n>=1?[[eu,'Toc, toc... Seu Heitor?'],[eu,'Nada. Deve estar dormindo a essa hora.']]:[[eu,'Toc, toc... Tem alguém?'],[eu,'Nada. Deve ter alguém dormindo aí a essa hora.']]);
    if(n===0){
      if(P.L>80)return talk([[eu,'Toc, toc.'],['Seu Heitor','...'],['Seu Heitor','Eu conheço essa cara. Já vi ela no espelho por muitos anos.'],['Seu Heitor','Entra. Antes que alguém te veja assim.']],function(){go('mansao',120,148)});
      return talk([[eu,'Toc, toc. Tem alguém?'],[nome,pk(RECUSA)]]);
    }
    if(n<10&&NT.hzDia===day())return talk([[eu,'Toc, toc.'],['Seu Heitor','Hoje já conversamos, meu amigo. Volta quando quiser, a gente continua.']]);
    if(P.L>80)return talk([[eu,'Toc, toc.'],['Seu Heitor',pk(PEDE)],['Seu Heitor',pk(PEDE2)]]);
    talk([[eu,'Toc, toc.'],['Seu Heitor','Que bom te ver de pé. Entra, entra.']],function(){go('mansao',120,148)});
  }
  SC.mansao={w:240,x0:10,x1:230,y0:56,y1:156,sol:[[96,40,48,20],[22,84,26,22],[192,84,26,22],[100,116,40,14],[10,56,14,12],[216,56,14,12]]};
  ABRE.mansao=function(){return true};
  FECH.mansao='';
  OBS.mansao=[
    {x:120,y:84,my:-32,r:26,f:function(){conversa()}},
    {x:120,y:162,f:function(){go('resid',PORTA.x,PORTA.y+10)}}
  ];
  // ---------- as dez conversas (a primeira é a de quem chega bêbado; depois nove temas, uma por dia) ----------
  var H='Seu Heitor',V='Você';
  var CONV=[
   {intro:[[H,'Dezenove anos. Perdi a empresa, a casa de praia e quase perdi minha filha. Essa mansão foi o que sobrou.'],
           [H,'Ninguém me tirou da garrafa. Fui eu que cansei de acordar sem lembrar de nada.'],
           [H,'Mas presta atenção: quem bebe como você não pode largar de uma hora pra outra sozinho. Dá tremedeira, alucinação, e pode matar.'],
           [H,'Procura um médico antes de parar. E come alguma coisa. Bebida em estômago vazio é pior.'],
           [H,'Hoje você está carregado demais pra ouvir direito. Bebe esse café e descansa um pouco.'],
           [H,'Volta quando quiser, um pouco menos afetado. Aí a gente conversa de verdade. Só uma conversa por dia, combinado?']],
    nota:'O Seu Heitor me deixou entrar bêbado, mas pediu que eu volte menos afetado para conversar. Uma conversa por dia.'},
   {intro:[[H,'Que bom que voltou assim, de pé. Hoje eu conto como começou comigo.'],[H,'Foi uma taça num jantar de negócios. Depois duas, pra relaxar. Depois uma pra dormir.'],[H,'Ninguém acorda dependente um dia. A gente vai descendo um degrau de cada vez.']],
    q:'Como você começou a beber?',
    o:[['Pra esquecer os problemas.',[[H,'É o motivo mais comum. A bebida esconde o problema por uma hora e devolve ele maior no dia seguinte.']]],
       ['Por diversão, com os amigos.',[[H,'Comigo também. O perigo é quando o "com os amigos" vira "sozinho, e todo dia".']]],
       ['Eu nem lembro.',[[H,'Esse "nem lembro" já é um sinal. Não lembrar do começo nem do fim da noite é o corpo pedindo socorro.']]]],
    fim:[[H,'Quem enxerga o primeiro degrau consegue ver onde está agora.']],
    nota:'Ninguém acorda dependente de uma vez: é um degrau de cada vez. Olhar para o primeiro ajuda a ver onde estou.'},
   {intro:[[H,'Meu fígado ficou tão ruim que o médico me mostrou o exame e eu não reconheci como meu.'],[H,'Tremor, azia, sono que não descansa, memória que falha. Tudo isso me visitava todo dia.']],
    q:'O que mais te preocupa no seu corpo?',
    o:[['Os tremores nas mãos.',[[H,'O corpo se acostuma com o álcool e, quando falta, reclama. Tremor de manhã é o corpo pedindo a dose. Isso é dependência física, não é frescura.']]],
       ['Não lembrar das noites.',[[H,'Os apagões. Cada um é o cérebro desligando sem aviso. Quem apaga muito acaba se machucando, ou machucando alguém.']]],
       ['A fome que some.',[[H,'Eu trocava comida por bebida. O corpo perde vitamina, perde força. Comer direito já é meio caminho.']]]],
    fim:[[H,'O seu corpo avisa muito antes de quebrar. O difícil é escutar.']],
    nota:'O corpo avisa: tremor, apagão, fome que some. Não é frescura, é dependência física.'},
   {intro:[[H,'Eu tinha uma empresa com quarenta funcionários. Perdi tudo em três anos.'],[H,'Ninguém me demitiu. Eu que parei de aparecer. Depois parei de atender o telefone.'],[H,'Essa mansão foi o que o banco não levou.']],
    q:'O que você acha que mais se perde?',
    o:[['O dinheiro.',[[H,'O dinheiro volta, ou não, mas dá pra viver sem. Foi o menor dos prejuízos.']]],
       ['A confiança dos outros.',[[H,'Essa demora anos pra voltar. Ainda estou reconstruindo. Uma promessa quebrada pesa mais que cem cumpridas.']]],
       ['O respeito por si mesmo.',[[H,'Esse foi o pior. Eu olhava no espelho e não gostava de quem via. Beber era a forma de não olhar.']]]],
    fim:[[H,'A bebida cobra devagar, e cobra tudo.']],
    nota:'O Seu Heitor perdeu a empresa e quase tudo. Para ele, o pior não foi o dinheiro: foi perder o respeito por si mesmo.'},
   {intro:[[H,'Eu tenho uma filha, a Marina. Hoje ela é adulta.'],[H,'Quando ela tinha dez anos, eu prometi ir à formatura dela. Cheguei bêbado e fui embora antes do fim.'],[H,'Ela não disse nada. Só me olhou. Foi pior do que qualquer grito.']],
    q:'E você, o que acha? Será que ela me perdoou?',
    o:[['Acho que sim.',[[H,'Perdão não vem de uma vez. A gente vai merecendo aos poucos. Hoje ela me liga aos domingos. Pra mim é muito.']]],
       ['Acho que não.',[[H,'É uma dúvida justa. Ela esperou muitos anos pra acreditar que eu tinha mudado. Confiança de verdade demora.']]],
       ['Ela não devia ter que perdoar.',[[H,'Tem razão. Perdão não é obrigação de quem foi machucado. Eu precisei ouvir isso de outra pessoa pra entender de verdade.']]]],
    fim:[[H,'Quem sofre com a bebida não é só quem bebe.']],
    nota:'A bebida machuca a família. O Seu Heitor foi bêbado à formatura da filha, Marina, e levou anos para ela voltar a confiar nele.'},
   {intro:[[H,'Sabe o que me manteve preso por mais tempo? A vergonha.'],[H,'Eu achava que pedir ajuda era admitir que eu era fraco.'],[H,'Dependência é uma doença, não um defeito de caráter. Ninguém escolhe ficar assim.']],
    q:'O que você sente quando pensa em pedir ajuda?',
    o:[['Medo de ser julgado.',[[H,'Eu também tinha. Mas quem trabalha com isso já viu de tudo. Ninguém lá vai te julgar mais do que você mesmo se julga.']]],
       ['Acho que consigo sozinho.',[[H,'Eu achei isso por oito anos. Sozinho eu só consegui ficar pior. Pedir ajuda não tira o mérito de ninguém.']]],
       ['Não sinto nada.',[[H,'Esse "nada" costuma ser tudo empurrado pra baixo do tapete. Um dia o tapete levanta.']]]],
    fim:[[H,'Vergonha é o melhor amigo do vício. Não deixa ela decidir por você.']],
    nota:'Dependência é doença, não defeito de caráter. A vergonha segura quem precisa de ajuda.'},
   {intro:[[H,'Aprendi isso do jeito difícil: parar de beber de uma hora pra outra, sozinho, pode ser perigoso.'],[H,'Pra quem bebe muito há muito tempo, a abstinência dá tremor forte, suor, alucinação, até convulsão. Eu vi gente passar muito mal.'],[H,'Por isso o certo é parar com acompanhamento médico, às vezes até com remédio.']],
    q:'O que você faria?',
    o:[['Procuraria um médico.',[[H,'É o caminho. Procura uma unidade de saúde e conta a verdade, inclusive o quanto bebe. Eles precisam saber pra te proteger.']]],
       ['Tentaria diminuir aos poucos.',[[H,'Reduzir pode ajudar, mas funciona melhor com orientação. Pra cada pessoa a conta é diferente. Pergunta pra um médico antes.']]],
       ['Pararia de vez, na raça.',[[H,'Eu admiro a coragem. Mas coragem sem cuidado pode te levar pro hospital em mau estado. Não faz isso sozinho.']]]],
    fim:[[H,'Parar é bravura. Pedir ajuda pra parar é inteligência.']],
    nota:'Parar de beber de uma vez, sozinho, pode ser perigoso (tremor forte, alucinação, convulsão). O certo é procurar um médico.'},
   {intro:[[H,'Quando eu parei, descobri que eu não bebia só por vontade. Bebia por hábito.'],[H,'Saía do trabalho e o corpo ia sozinho pro bar. Brigava com alguém e já pegava o copo.']],
    q:'O que te faz querer beber?',
    o:[['Estresse e falta de dinheiro.',[[H,'Esse é o clássico. Eu troquei o bar por uma caminhada no fim do dia. Sem graça, mas funciona.']]],
       ['Solidão.',[[H,'Esse é o pior de todos, porque a bebida finge ser companhia. Procura gente de verdade. Conversa também é remédio.']]],
       ['Estar perto de quem bebe.',[[H,'Por isso eu mudei meus caminhos. Gatilho a gente não elimina, mas dá pra evitar muitos.']]]],
    fim:[[H,'Conhecer o seu gatilho é metade do trabalho.']],
    nota:'Cada um tem seu gatilho (estresse, solidão, companhia). Conhecer o meu é metade do trabalho.'},
   {intro:[[H,'Eu recaí três vezes. A pior foi depois de dois anos sem beber.'],[H,'Eu me achei um fracasso e bebi ainda mais, de raiva de mim.'],[H,'Recaída não apaga o caminho que você andou. É um tropeço, não o fim.']],
    q:'O que você faria depois de uma recaída?',
    o:[['Desistiria de vez.',[[H,'É exatamente o que o vício quer que você pense. Desistir não é a saída. Recomeçar é.']]],
       ['Esconderia de todo mundo.',[[H,'Segredo é combustível. Contar pra alguém de confiança tira o peso.']]],
       ['Voltaria a procurar ajuda.',[[H,'Isso mesmo. Foi o que eu fiz. E hoje faz onze anos que eu não tomo uma gota.']]]],
    fim:[[H,'Cair faz parte. Ficar no chão é que é escolha.']],
    nota:'Recaída é um tropeço, não o fim. O que importa é recomeçar e contar para alguém de confiança.'},
   {intro:[[H,'Você voltou nove vezes. Eu não esperava isso de ninguém.'],[H,'Não vou dizer que é fácil, nem que acabou. Mas você ouviu, e ouvir já é começar.']],
    q:'O que você leva dessas conversas?',
    o:[['Que eu não estou sozinho.',[[H,'E não está mesmo. Eu também já estive onde você está.']]],
       ['Que existe saída.',[[H,'Existe, e passa por gente. Nunca por uma garrafa.']]],
       ['Que eu preciso de ajuda.',[[H,'É a frase mais difícil de todas. Você acabou de dizer. Eu respeito muito.']]]],
    fim:[[H,'Eu quero te dar uma coisa.'],[H,'(tira uma chave antiga de uma gaveta)'],[H,'É a chave da casa onde eu morei com a minha família, aqui no bairro. Está abandonada há anos.'],[H,'Tem coisas lá que eu nunca consegui jogar fora. Talvez ajudem você mais do que me ajudaram.'],[V,'Obrigado, Seu Heitor.'],[H,'Cuida de você. A porta continua aberta.']],
    nota:'O Seu Heitor me deu a chave da casa abandonada onde ele morou com a família, aqui no bairro. Ele disse que ainda tem coisas lá.',chave:1}
  ];
  var GENERICAS=[[[H,'Senta. Como você está, de verdade?'],[H,'Eu não pergunto pra cobrar. Pergunto porque me importo.']],[[H,'Que bom te ver. Cada dia sem beber é uma vitória, mesmo que ninguém aplauda.']],[[H,'Hoje fiz uma caminhada de manhã. Sabe o que eu percebi? Eu sinto o cheiro das coisas de novo.']]];
  function cafe(){
    if(NT.heitorCafe===day())return;
    NT.heitorCafe=day();P.F=Math.min(100,P.F+25);curar(VIDA.pao);say('Café quente e pão com manteiga. A fome recua.',5);
  }
  var hz=null;
  function conversa(){
    if(dlg||P.dead||bagOpen)return;
    var n=hzN();
    if(n>=CONV.length)return talk(pk(GENERICAS),cafe);
    if(NT.hzDia===day())return talk([[H,'Hoje já conversamos, meu amigo. A gente continua quando você quiser voltar. Descansa um pouco aqui, se quiser.']]);
    hz=CONV[n];
    if(!hz.q){var c0=hz;return talk(c0.intro,function(){fimConversa(c0)})} // primeira conversa: monólogo
    talk(hz.intro,escolhe);
  }
  function escolhe(){bagMode='hz';bagOpen=true;$('bag').hidden=false;$('mm').hidden=true;ui=true;hzRender()}
  window.hzRender=function(){
    var h='<div class="it"><b>Seu Heitor</b><span>'+hz.q+'</span></div>';
    hz.o.forEach(function(o,i){h+='<div class="it"><button class="b" data-j="hz'+i+'">'+o[0]+'</button></div>'});
    $('bag').innerHTML=h;
  };
  EXTH.hz=function(j){hzClick(j)};
  window.hzClick=function(j){
    var k=+j.slice(2);if(!hz||!hz.o[k])return;
    var c=hz;toggleBag();
    talk(c.o[k][1].concat(c.fim),function(){fimConversa(c)});
  };
  function fimConversa(c){
    NT.hzN=hzN()+1;NT.hzDia=day();
    relMeet('heitor');relAdd('heitor',1);
    lembrar('hz'+NT.hzN,'Seu Heitor',c.nota);
    if(c.chave){NT.chaveAb=1;lembrar('chaveab','Seu Heitor','Tenho a chave da casa abandonada. Ainda não sei onde fica.')}
    cafe();hz=null;
  }
  window.drawMansaoInt=function(){
    var t0=typeof t==='number'?t:0;
    for(var y=0;y<176;y+=8)for(var x=-8;x<248;x+=16){var ox=x+((y/8)%2?8:0);R(((ox/16|0)+(y/8|0))%2?'#5a3a24':'#4e3220',ox,y,16,8);R('#00000025',ox,y+7,16,1)}
    R('#3a2a3a',0,0,240,52);for(var q=0;q<240;q+=12){R('#4a3648',q,0,6,40)}for(var q2=0;q2<240;q2+=12)R('#c9a86a',q2+5,6,1,3);
    R('#5a3a24',0,36,240,16);R('#6a4a30',0,36,240,2);R('#2a1810',0,52,240,3);
    R('#2a2a30',96,18,48,36);R('#3a3a42',98,20,44,32);R('#0e0a08',104,28,32,26);R('#5a5a64',94,16,52,4);
    var fl=Math.floor(t0*6)%3;
    R('#c8441a',112,40+fl%2,16,14-fl%2);R('#e88a2a',115,42+fl,10,12-fl);R('#f8d060',118,46,4,8);
    R('#2a1810',108,16,24,2);R('#e8c870',110,12,6,4);R('#d9d0c0',122,10,8,6);
    [[14,12],[176,12]].forEach(function(p,n){R('#2a1810',p[0],p[1],52,40);R('#4a3020',p[0]+2,p[1]+2,48,36);
      for(var s=0;s<3;s++){R('#2a1810',p[0]+2,p[1]+13+s*12,48,2);for(var b=0;b<10;b++){var bc=['#7a1f2c','#2f5a44','#c9a86a','#3a4a7a','#6a4428'][(b+s+n)%5];R(bc,p[0]+3+b*4.6,p[1]+4+s*12,3,9)}}});
    R('#6a1f2c',70,92,100,52);R('#c9a86a',72,94,96,1);R('#c9a86a',72,142,96,1);R('#c9a86a',72,94,1,49);R('#c9a86a',167,94,1,49);
    R('#8a2c3a',78,100,84,38);for(var d=0;d<5;d++){R('#c9a86a',92+d*16,116,5,5);R('#e8d8a0',93+d*16,117,3,3)}
    [[22,84],[192,84]].forEach(function(p){R('#5a2a1a',p[0],p[1],26,22);R('#7a3c26',p[0]+2,p[1]+2,22,14);R('#3a1a10',p[0],p[1]+18,26,4)});
    R('#2a1810',100,116,40,14);R('#4a3020',101,117,38,10);R('#d8d0c0',108,114,8,4);R('#6a4a30',118,114,6,4);
    R('#00000040',114,85,12,2);
    person(120,84,{h:'#b8b0a0',s:'#d9b08a',b:'#2f3a5a',l:'#2a2335'},Math.floor(t0*1.2)%7===0?1:0,false);
    R('#2a1810',108,160,24,12);R('#4a2418',110,162,20,10);R('#e8c870',126,166,2,2);
  };
})();

// ===== CASA ABANDONADA (a chave vem do Seu Heitor): toma o lugar da casa 3, no meio da fileira de casas iguais =====
// Fachada sombria e interior com itens raros (para vender no futuro a um comprador misterioso). Arte simples, pode ser refeita depois.
(function(){
  var A=RCASAS[3],PORTA={x:A[0]+38,y:A[1]+A[3]+2};
  var pk=function(a){return a[Math.floor(Math.random()*a.length)]};
  // sem jardim bem cuidado nem morador capinando
  [RCS_YG,RCS_YO].forEach(function(arr){for(var i=arr.length-1;i>=0;i--){var a=arr[i];if(a[0]===A[0]&&a[1]===A[1])arr.splice(i,1)}});
  for(var k=CAPC.length-1;k>=0;k--){if(RCASAS[CAPC[k][0]]===A)CAPC.splice(k,1)}
  SC.resid.sol.push([A[0]+8,A[1]-12,A[2]-16,12]); // segundo andar (por fora) também é sólido
  var antes=resCasa;
  resCasa=function(c,night,sd){
    if(c===A)return drawCasaabFachada(night);
    return antes.apply(this,arguments);
  };
  function drawCasaabFachada(night){
    var x=A[0],y=A[1],w=A[2],h=A[3],T=typeof t==='number'?t:0;
    g.globalAlpha=.2;R('#060a06',x+w,y+5,4,h-3);R('#060a06',x+4,y+h,w,3);g.globalAlpha=1;
    // paredes de tábua velha, com estragos
    R('#4e5248',x,y+34,w,h-34);for(var q=2;q<w;q+=5)R('#3e4238',x+q,y+34,1,h-34);
    R('#2a2c26',x,y+h-5,w,5);R('#1a1c18',x,y+h-5,w,1);
    R('#2e3028',x+8,y+50,5,9);R('#2e3028',x+58,y+44,4,11);R('#363a30',x+36,y+36,6,3); // tábuas caídas
    for(var m=0;m<5;m++)R('#3a4a34',x+4+m*14,y+h-8,7,3); // mato rente à parede
    // telhado afundado, com buraco e musgo
    R('#34343c',x,y,w,36);
    for(var r=0;r<9;r++)for(var q2=(r%2?-3:0);q2<w;q2+=6){var tx=Math.max(0,q2),tw=Math.min(5,w-tx,q2+5-tx);if(tw>0)R(r%2?'#3e3e48':'#44444e',x+tx,y+1+r*4,tw,3)}
    R('#0c0c10',x+44,y+10,12,9);R('#1a1a20',x+46,y+8,8,3);R('#0c0c10',x+10,y+22,6,5);
    R('#3a4a34',x+4,y+4,9,4);R('#3a4a34',x+60,y+22,10,4);R('#324028',x+28,y+14,7,3);
    R('#1a1a20',x,y+33,w,3);R('#555a68',x,y,w,1);
    R('#4a2a22',x+10,y-4,7,9);R('#34201a',x+10,y-4,7,2);R('#4a2a22',x+14,y-7,3,3); // chaminé quebrada
    // segundo andar (só por fora): mais estreito, torto, com sacada quebrada e telhado em ponta
    var ux=x+10,uw=w-20,uy=y-12,uh=26;
    R('#0a0a0e',ux-1,uy,uw+2,uh+1);R('#3a3e36',ux,uy+1,uw,uh);
    for(var q3=2;q3<uw;q3+=4)R('#2c3028',ux+q3,uy+1,1,uh);
    R('#2e3228',ux+6,uy+4,4,8);R('#2e3228',ux+uw-14,uy+14,5,8); // tábuas caídas
    R('#2f4a2c',ux+1,uy+2,2,12);R('#3a5a34',ux+2,uy+8,2,8);R('#2f4a2c',ux+uw-4,uy+4,2,14); // trepadeira
    [ux+7,ux+uw-19].forEach(function(wx,n){var wy=uy+5;
      R('#0a0a0e',wx-1,wy-1,14,15);R('#101828',wx,wy,12,13);
      if(n===0){R('#3a4458',wx+1,wy+1,4,3);R('#3a4458',wx+7,wy+6,3,4);R('#8a8a98',wx+5,wy+3,1,5);R('#8a8a98',wx+6,wy+7,3,1)} // vidro quebrado
      else{var pal=night&&Math.floor(T*.2)%4===0;if(pal){g.globalAlpha=.55;R('#d8dce8',wx+4,wy+3,4,4);R('#d8dce8',wx+3,wy+7,6,6);g.globalAlpha=1}
        R('#5a2a30',wx,wy,3,11);R('#6a3a40',wx+1,wy,1,9);R('#5a2a30',wx+9,wy,3,6)} // cortina rasgada
      R('#5a4a38',wx-2,wy+13,16,2);R('#3a3028',wx+3,wy-2,1,17)});
    R('#6a5238',ux-5,uy+uh-1,uw+10,3);R('#3a3028',ux-5,uy+uh+2,uw+10,1); // sacada
    for(var rr=0;rr<uw+10;rr+=5){if(rr!==15&&rr!==35)R('#4a3a2c',ux-5+rr,uy+uh-8,1,8)}R('#4a3a2c',ux-5,uy+uh-8,22,1);R('#4a3a2c',ux+uw-12,uy+uh-8,17,1);
    R('#4a3a2c',ux+uw-8,uy+uh-5,1,5); // grade torta
    // telhado em ponta, torto
    for(var gr=0;gr<12;gr++){var gw=(uw+8)-gr*5;if(gw<4)break;var gx=x+w/2-gw/2+(gr>7?1:0);R(gr%2?'#3e3e48':'#34343c',gx,uy-1-gr,gw,1);R('#1a1a20',gx,uy-1-gr,1,1);R('#555a68',gx+gw-1,uy-1-gr,1,1)}
    R('#0c0c10',x+w/2+6,uy-7,5,4);R('#3a4a34',x+w/2-14,uy-6,8,2);
    R('#34343c',x+w/2-1,uy-15,2,4);R('#6a6a72',x+w/2-1,uy-16,2,1); // pararraio torto
    R('#0a0a0e',x+w/2+1,uy-13,3,2);R('#0a0a0e',x+w/2+3,uy-12,1,1); // corvo
    // janelas tapadas com tábuas
    [x+10,x+52].forEach(function(wx,n){var wy=y+42;
      R('#0a0a0e',wx,wy,14,14);R('#1a2030',wx+1,wy+1,12,12);
      if(n===1&&night){var f=.5+.5*Math.sin(T*9)*Math.sin(T*3.7);g.globalAlpha=.3+.5*Math.max(0,f)*(Math.floor(T*.6)%3?0:1);R('#e8c070',wx+2,wy+2,10,10);g.globalAlpha=1}
      R('#6a5238',wx-2,wy+3,18,3);R('#5a4430',wx-1,wy+9,16,3);R('#6a5238',wx+3,wy-2,3,18);
      R('#2a2018',wx+1,wy+4,2,1);R('#2a2018',wx+11,wy+10,2,1)});
    // porta torta, travada com tábuas
    R('#14100c',x+31,y+42,15,28);R('#2a2018',x+32,y+43,13,27);R('#1e1812',x+38,y+43,1,27);
    R('#6a5238',x+29,y+50,19,3);R('#5a4430',x+30,y+58,17,3);R('#c9b068',x+34,y+56,2,2);
    R('#8a8a80',x+30,y+68,17,2);R('#6a6a60',x+32,y+70,13,0);
    // trepadeiras na parede da esquerda
    for(var v=0;v<26;v+=2)R(v%4?'#2f4a2c':'#3a5a34',x+1+((v*3)%5),y+36+v,1,3);
    // árvore morta no canto direito
    R('#241c18',x+68,y+44,3,26);R('#241c18',x+64,y+46,5,2);R('#241c18',x+62,y+42,3,2);R('#241c18',x+71,y+50,4,2);R('#241c18',x+72,y+46,2,5);
    // cerca quebrada
    [2,6,11,16,21,60,64].forEach(function(px,i){R('#3a3228',x+px,y+h-8-(i%3)*2,2,8+(i%3)*2)});R('#3a3228',x+2,y+h-4,20,1);
    // corvo no telhado
    R('#0a0a0e',x+66,y-1,4,3);R('#0a0a0e',x+70,y,2,1);R('#c9a050',x+72,y,1,1);
    // névoa rasteira
    g.globalAlpha=.07+.03*Math.sin(T*.7);for(var f2=0;f2<4;f2++)R('#c8d0e0',x+((T*3+f2*22)%(w+20))-10,y+h-14+f2*3,30,4);g.globalAlpha=1;
    g.globalAlpha=.16;R('#000010',x,y,w,h);g.globalAlpha=1;
  }
  // ---------- porta ----------
  OBS.resid.push({x:PORTA.x,y:PORTA.y,my:-26,r:22,f:function(){
    if(dlg||P.dead||mg.on)return;
    if(!NT.chaveAb)return talk([['Você','Toc, toc... Nada.'],['Você','Está trancada. E parece abandonada há muito tempo.']]);
    talk([['Você','(a chave gira com um rangido)']],function(){go('casaab',60,148)});
  }});
  // ---------- interior ----------
  SC.casaab={w:240,x0:10,x1:230,y0:56,y1:156,sol:[[118,56,6,42],[118,128,6,28],[12,70,20,34],[30,118,46,20],[84,96,30,16],[128,58,30,14],[208,56,22,22],[170,90,36,28],[168,124,44,12]]};
  ABRE.casaab=function(){return true};FECH.casaab='';
  var RARO={
    rrel:{n:'Relógio de bolso antigo',v:35000,i:'Ouro maciço, parado às três e dez.'},
    ranel:{n:'Anel de ouro com rubi',v:28000,i:'Pesado, com uma inscrição por dentro.'},
    rcolar:{n:'Colar de pérolas',v:22000,i:'Pérolas legítimas, fio original.'},
    rmoeda:{n:'Moedas antigas',v:18000,i:'Um saquinho de moedas de outra época.'},
    rretr:{n:'Retrato em moldura de prata',v:12000,i:'Uma família, sorrindo. A moldura vale mais que o papel.'},
    rcaixa:{n:'Caixa de música',v:16000,i:'Mecanismo suíço. Ainda toca, bem devagar.'},
    rmed:{n:'Medalha de honra',v:9000,i:'Medalha de uma associação comercial.'},
    rvinho:{n:'Garrafa de vinho lacrada',v:30000,i:'Safra rara, ainda com o lacre. Para vender, não para beber.'},
    rfaq:{n:'Faqueiro de prata',v:20000,i:'Um conjunto completo, pesado e escurecido.'},
    rced:{n:'Cédulas antigas',v:8000,i:'Notas de uma moeda que já não circula.'}
  };
  var IC={
    rrel:{p:{o:'#3a2e12',g:'#d8b040',w:'#ece6d0',k:'#5a4a20'},m:['....gg....','...g..g...','..oggggo..','.ogwwwwgo.','.ogwkwwgo.','.ogwkkwgo.','.ogwwwwgo.','..oggggo..','...oooo...','..........']},
    ranel:{p:{o:'#3a2e12',g:'#d8b040',h:'#f4dc78',r:'#c8283a',s:'#ff7a88'},m:['..........','....rr....','...rsrr...','....oo....','...g..g...','..g....h..','..g....g..','..g....g..','...gggg...','..........']},
    rcolar:{p:{w:'#ece6d0',s:'#b8b0a0',g:'#d8b040'},m:['w........w','.w......w.','..w....w..','..w....w..','...w..w...','...w..w...','....ww....','....gg....','...gggg...','....gg....']},
    rmoeda:{p:{o:'#3a2e12',g:'#d8b040',h:'#f4dc78'},m:['..........','..........','...oooo...','..ogggho..','..ohhhgo..','.oooooooo.','.ogggggho.','.ohhhhhgo.','..oooooo..','..........']},
    rretr:{p:{s:'#c8ccd4',b:'#6a5a4a',f:'#d9b08a',h:'#2a1810',d:'#3a3028'},m:['ssssssssss','sbbbbbbbbs','sbbhhhhbbs','sbbhffhbbs','sbbffffbbs','sbbbffbbbs','sbbdddddbs','sbbddddbbs','sbbbbbbbbs','ssssssssss']},
    rcaixa:{p:{o:'#2a1810',w:'#7a4a2a',l:'#a8683a',g:'#d8b040'},m:['..........','..........','.oooooooo.','.owwwwwwo.','.olllllllo','.olllggllo'.slice(0,10),'.ollllllo.','.oooooooo.','..o....o..','..........']},
    rmed:{p:{r:'#a8323e',g:'#d8b040',h:'#f4dc78',o:'#3a2e12'},m:['...rrrr...','...r..r...','....rr....','...oooo...','..ogggho..','.oghhhhgo.','.oghggggo.','.oghhhhgo.','..ogggho..','...oooo...']},
    rvinho:{p:{d:'#1a1814',g:'#d8b040',v:'#3a1a2a',w:'#e8e0d0',o:'#14100c'},m:['....dd....','....dd....','....gg....','...vvvv...','...vvvv...','...vwwv...','...vwwv...','...vvvv...','...vvvv...','...oooo...']},
    rfaq:{p:{s:'#c8ccd4',d:'#8a8e98',o:'#5a5e68'},m:['.s......s.','.s..dd..s.','.s..ss..s.','.sssssssss'.slice(0,10),'..ss..ss..','...s..s...','...s..s...','...s..s...','...o..o...','..........']},
    rced:{p:{g:'#4a7a4a',w:'#d8d4b8',d:'#2a4a2a'},m:['..........','gggggggggg','gwwwwwwwwg','gwwdddwwwg','gwdwwwdwwg','gwwdddwwwg','gwwwwwwwwg','gggggggggg','..........','..........']}
  };
  Object.keys(RARO).forEach(function(k){ITEMS[k]={n:RARO[k].n,tip:RARO[k].i+' Vale bastante para o comprador certo.',v:RARO[k].v,tesouro:true};ICON[k]=IC[k]});
  var ACHADOS=[ // [x,y,item,texto, onde]
    [38,62,'rmed','Na lareira apagada, entre as cinzas: uma medalha de honra.'],
    [90,62,'rrel','Entre os livros caídos da estante: um relógio de bolso, dourado.'],
    [40,88,'rcaixa','Debaixo do pano que cobre o piano: uma caixa de música.'],
    [52,110,'rfaq','Na gaveta da mesa de jantar: um faqueiro de prata, escurecido.'],
    [99,120,'rced','Dentro de uma almofada rasgada do sofá: cédulas antigas.'],
    [170,62,'rretr','Pendurado torto na parede: um retrato em moldura de prata.'],
    [140,82,'rcolar','Na gaveta da cômoda: um colar de pérolas.'],
    [219,86,'ranel','No fundo do armário, dentro de uma caixinha: um anel de ouro.'],
    [190,144,'rmoeda','Dentro do baú ao pé da cama: um saquinho de moedas antigas.'],
    [224,100,'rvinho','Atrás das roupas do armário: uma garrafa de vinho, ainda lacrada.']
  ];
  var RUIDOS=['Uma tábua range em algum lugar da casa.','Um vento frio atravessa a sala. As cortinas se mexem.','Você ouve passos leves no andar de cima... mas a escada caiu faz anos.','A porta lá de trás bate sozinha.','Um cheiro de mofo e de flores velhas.','Parece que alguém sussurrou o seu nome.'];
  OBS.casaab=[{x:60,y:162,f:function(){go('resid',PORTA.x,PORTA.y+10)}},{x:186,y:84,my:-22,r:22,f:function(){diario()}}];
  ACHADOS.forEach(function(a){OBS.casaab.push({x:a[0],y:a[1],my:-20,r:22,f:function(){acha(a)}})});
  function acha(a){
    if(dlg||P.dead)return;
    NT.cab=NT.cab||{};
    if(NT.cab[a[2]])return say('Já vasculhei aqui. Só poeira.',3);
    NT.cab[a[2]]=1;pack[a[2]]=(pack[a[2]]||0)+1;
    lembrar('casaab1','Casa abandonada','A casa abandonada guarda objetos raros e de valor. Talvez alguém pague bem por eles, mas não sei quem ainda.');
    say(a[3],6);
  }
  function diario(){
    if(dlg||P.dead)return;
    lembrar('diario1','Diário de Helena','Um diário velho na casa abandonada. A mulher do Seu Heitor foi embora com a filha quando a bebida ficou grande demais.');
    talk([['Você','Um diário. A letra é de mulher.'],['Diário','"3 de junho. Hoje o Heitor prometeu que ia parar. Eu quero muito acreditar."'],['Diário','"20 de agosto. A Marina ficou acordada esperando ele. Dormiu no sofá com o uniforme da escola."'],['Diário','"Última página. Vou para a casa da minha mãe com a Marina. Não é vingança, é para a gente sobreviver."'],['Diário','"Se um dia você ler isto, Heitor: a porta da nossa casa nunca fechou de verdade."'],['Você','Tem um papel solto dobrado no fim, com outra letra, mais nova. Escrito a lápis.'],['Bilhete','"Eu sou a Marina, filha dela. Estou buscando as joias da minha mãe, as que sumiram desta casa quando tudo desmoronou."'],['Bilhete','"Eu pagaria muito, muito mesmo, por qualquer peça que voltar para a família. Se você achou alguma coisa aqui dentro, por favor, não venda para qualquer um."'],['Você','Uma filha procurando as joias da mãe, e disposta a pagar bem. Fica a pergunta: onde ela está?'],['Você',honra>50?'Eu poderia vender isso no centro, mas meu coração ficaria pesado demais.':'Tem vários outros lugares onde eu poderia vender, mas preciso pensar.']]);
  }
  var proximoRuido=0;
  window.drawCasaabInt=function(){
    var T=typeof t==='number'?t:0;
    if(sc==='casaab'&&!dlg&&!bagOpen&&T>proximoRuido){if(proximoRuido)say(pk(RUIDOS),5);proximoRuido=T+30+Math.random()*40}
    for(var y=0;y<176;y+=8)for(var x=-8;x<248;x+=16){var ox=x+((y/8)%2?8:0);R(((ox/16|0)+(y/8|0))%2?'#2a2018':'#241a12',ox,y,16,8);R('#00000030',ox,y+7,16,1)}
    for(var i=0;i<16;i++)R('#3a3028',(i*47)%220+8,60+(i*29)%90,5,1); // detritos
    R('#262030',0,0,240,52);for(var q=0;q<240;q+=10)R('#2e2838',q,0,5,40); // papel de parede desbotado
    R('#4a3a52',20,6,18,14);R('#4a3a52',150,20,12,18); // manchas de infiltração
    R('#14100e',0,36,240,16);R('#1a1612',0,36,240,2);R('#0c0a08',0,52,240,3);
    // parede divisória com vão
    R('#2a2230',118,52,6,46);R('#2a2230',118,128,6,28);R('#14100e',118,98,6,1);
    // lareira apagada
    R('#2a2a30',20,22,36,32);R('#14141a',26,32,24,22);R('#3a3a42',18,20,40,4);R('#3a3a3a',30,48,16,5);
    // estante caída
    R('#1c140e',70,14,40,38);R('#2a1e16',72,16,36,34);for(var s=0;s<3;s++){R('#1c140e',72,26+s*11,36,2);for(var b=0;b<6;b++)if((b+s)%3)R(['#5a2a2a','#2a3a4a','#4a3a22'][(b+s)%3],73+b*6,18+s*11,4,8)}
    R('#4a2a2a',86,50,10,3);R('#2a3a4a',99,51,9,2); // livros caídos no chão
    // janelas quebradas com luar
    [[24,4],[196,4]].forEach(function(p){R('#0a0a10',p[0],p[1],26,24);R('#1a2240',p[0]+2,p[1]+2,22,20);R('#0a0a10',p[0]+12,p[1]+2,2,20);R('#c8d0e8',p[0]+3,p[1]+3,5,3);
      g.globalAlpha=.1;for(var d=0;d<5;d++)R('#aab8e0',p[0]+2+d*5,p[1]+26+d*6,16,6);g.globalAlpha=1});
    // piano coberto por pano branco
    R('#c8c4b8',12,70,20,34);R('#a8a498',12,96,20,8);R('#d8d4c8',14,72,16,6);
    // mesa de jantar coberta
    R('#bcb8ac',30,118,46,20);R('#9a968a',30,134,46,4);R('#c8c4b8',32,120,42,5);
    // sofá com almofadas rasgadas
    R('#4a2a30',84,96,30,16);R('#6a3a40',86,98,26,8);R('#3a1e24',84,108,30,4);R('#d0c8b0',92,100,6,2);R('#d0c8b0',104,102,4,3);
    // quarto: cômoda, cama coberta, baú, armário, quadro torto
    R('#2a1e16',128,58,30,14);R('#3a2a1e',130,60,26,8);R('#1c140e',128,70,30,2);R('#8a6a3a',140,62,4,2);
    R('#c8c4b8',170,90,36,28);R('#a8a498',170,112,36,6);R('#d8d4c8',172,92,32,8);
    R('#2a1e16',168,124,44,12);R('#3a2a1e',170,126,40,8);R('#8a6a3a',188,128,4,3);
    R('#241a12',208,56,22,22);R('#34261a',210,58,18,18);R('#14100c',218,58,1,18);R('#8a6a3a',216,66,2,2);R('#8a6a3a',221,66,2,2);
    R('#8a7a50',164,30,16,14);R('#2a1e16',166,32,12,10);R('#4a3a4a',167,33,10,8); // quadro (inclinado)
    R('#8a7a50',166,28,8,2);
    // teias de aranha nos cantos
    [[10,52,1],[230,52,-1],[118,52,1]].forEach(function(p){for(var l=0;l<6;l++){R('#8a8a90',p[0]+p[2]*l,52-l,1,1);R('#8a8a90',p[0]+p[2]*(l+1),52-l,1,1)}});
    // saída
    R('#0c0a08',48,160,24,12);R('#3a2a1e',50,162,20,10);R('#8a6a3a',66,166,2,2);
    // luar em feixes e poeira flutuando
    g.globalAlpha=.08;R('#aab8e0',30,30,18,100);R('#aab8e0',202,30,18,100);g.globalAlpha=1;
    for(var d2=0;d2<14;d2++)R('#aab0c0',(d2*37+T*5)%230+5,(d2*23+T*3)%110+50,1,1);
    g.globalAlpha=.22;R('#000008',0,0,240,176);g.globalAlpha=1; // penumbra geral
  };
})();

// ===== RESTAURANTE SETE REIS (área residencial): restaurante de bairro, classe média. Toma o lugar das casas 14 e 15 (fileira do meio, ao lado da rua vertical do meio) =====
// Pratos e bebidas se compram direto no caixa e vão para a mochila. Garçom andando pelo salão e 6 mesas com clientes.
(function(){
var A=RCASAS[14],B=RCASAS[15],M=[A[0],A[1],B[0]+B[2]-A[0],A[3]]; // 436,214, 164 x 72 (cobre as duas casas e o vão)
var PORTA={x:M[0]+82,y:M[1]+M[3]+2};
var sol=SC.resid.sol;
for(var i=sol.length-1;i>=0;i--){var s=sol[i];if((s[0]===A[0]&&s[1]===A[1])||(s[0]===B[0]&&s[1]===B[1]))sol.splice(i,1)}
sol.push([M[0],M[1],M[2],M[3]]);
[RCS_YG,RCS_YO].forEach(function(arr){for(var i=arr.length-1;i>=0;i--){var a=arr[i];if((a[0]===A[0]&&a[1]===A[1])||(a[0]===B[0]&&a[1]===B[1]))arr.splice(i,1)}});
for(var k=CAPC.length-1;k>=0;k--){var c=RCASAS[CAPC[k][0]];if(c===A||c===B)CAPC.splice(k,1)}
for(var j=RTREES.length-1;j>=0;j--){var t0=RTREES[j];if(t0[0]+t0[2]>M[0]-2&&t0[0]-t0[2]<M[0]+M[2]+2&&t0[1]>M[1]-4&&t0[1]<M[1]+M[3]+8)RTREES.splice(j,1)}
RLIVRE.push(M);
var antesCasa=resCasa;
resCasa=function(c,night,sd){
  if(c===B)return;
  if(c===A)return drawSeteFachada(night);
  return antesCasa.apply(this,arguments);
};
ABRE.sete=function(h){return h>=11&&h<23};
FECH.sete='O Restaurante Sete Reis está fechado. Funciona das 11h às 23h.';
OBS.resid.push({x:PORTA.x,y:PORTA.y,my:-26,r:22,f:function(){entrar('sete',128,148)}});

// ---------- fachada ----------
function drawSeteFachada(night){
  var x=M[0],y=M[1],w=M[2],h=M[3],t0=typeof t==='number'?t:0,dl=daylight(),ga=function(a){g.globalAlpha=a};
  ga(.12+.22*dl);R('#060a06',x+w,y+5,4,h-3);R('#060a06',x+4,y+h,w,3);ga(1);
  // parede: massa creme-mostarda, rodapé de tijolinho e friso
  R('#e4cf96',x,y+26,w,h-26);R('#d2bb7e',x,y+26,w,2);R('#f0e0b0',x,y+28,w,1);
  for(var q=0;q<w;q+=11)R('#d8c288',x+q,y+30,1,34);
  R('#a8553a',x,y+h-9,w,9);R('#8a4430',x,y+h-9,w,1);
  for(var r=0;r<3;r++)for(var b=(r%2?-4:0);b<w;b+=8){var bx=Math.max(0,b),bw=Math.min(7,w-bx,b+7-bx);if(bw>0){R(r%2?'#b8644a':'#c0705a',x+bx,y+h-8+r*3,bw,2)}}
  ga(.28);R('#4a3a1a',x+34,y+30,3,22);R('#4a3a1a',x+128,y+32,2,16);R('#5a4a2a',x+2,y+h-14,26,5);ga(1);
  // telhado de telha cerâmica, com cumeeira, chaminé e antena
  R('#6a2c22',x,y,w,26);
  for(var rr=0;rr<6;rr++){for(var i=-3;i<w;i+=6){var tx=i+(rr%2)*3,tw=5;if(tx<0){tw+=tx;tx=0}if(tx+tw>w)tw=w-tx;if(tw<=0)continue;R(rr%2?'#a24e2e':'#8e4226',x+tx,y+1+rr*4,tw,3);R('#b8623a',x+tx,y+1+rr*4,tw,1)}}
  R('#c9784a',x,y,w,1);R('#4a1e16',x,y+25,w,2);
  ga(.35);R('#3a1a12',x+60,y+8,5,3);R('#3a1a12',x+112,y+14,6,3);ga(1);
  R('#7a3a2a',x+136,y-7,10,16);R('#a8553a',x+136,y-7,10,2);R('#4a2418',x+138,y-4,6,2);R('#2a2a2e',x+134,y-9,14,3);R('#3a3a40',x+134,y-9,14,1);
  if(night){ga(.4);R('#8a8a90',x+139,y-14,3,4);ga(.22);R('#8a8a90',x+141,y-19,4,4);ga(1)}else{ga(.25);R('#c8c8c8',x+139,y-13,3,3);ga(1)}
  // placa: tábua escura com coroa dourada e o nome
  R('#1e120a',x+27,y+12,110,23);R('#4a2a18',x+28,y+13,108,21);R('#6a3e26',x+28,y+13,108,1);R('#c9a24a',x+29,y+14,106,1);R('#c9a24a',x+29,y+32,106,1);
  R('#c9a24a',x+29,y+14,1,19);R('#c9a24a',x+134,y+14,1,19);
  [x+33,x+121].forEach(function(cx){R('#e8c14a',cx,y+24,10,5);R('#c9a24a',cx,y+28,10,1);for(var p=0;p<7;p++){var px=cx+Math.round(p*9/6);R('#e8c14a',px,y+21+(p%2?1:0),1,3+(p%2?0:1));R('#fff0a8',px,y+20+(p%2?2:0),1,1)}R('#a8323e',cx+4,y+25,2,2)});
  g.font='9px Pixelify Sans,monospace';g.fillStyle='#f0d070';g.textAlign='center';g.fillText('SETE REIS',x+82,y+24);
  g.font='7px Pixelify Sans,monospace';g.fillStyle='#e8d9b8';g.fillText('RESTAURANTE',x+82,y+31);g.textAlign='left';
  if(night){ga(.2+.06*Math.sin(t0*3));R('#ffd070',x+25,y+10,114,27);ga(1)}
  // janelas grandes dos dois lados, com cortina de café xadrez e floreira
  [x+7,x+109].forEach(function(wx,n){
    var wy=y+42;
    R('#2a1810',wx-2,wy-2,52,24);R('#6a3a22',wx-1,wy-1,50,22);
    R(night?'#ffd890':(dl>.3?'#a8c8d8':'#3a4a66'),wx+1,wy+1,46,18);R(night?'#fff0c0':'#c8e0ec',wx+1,wy+1,46,2);
    for(var cx=0;cx<46;cx+=2)for(var cy=0;cy<6;cy+=2)R(((cx+cy)/2)%2?'#a8323e':'#f2efe6',wx+1+cx,wy+1+cy,2,2);
    R('#7a1f2c',wx+1,wy+7,46,1);
    R('#2a1810',wx+23,wy+1,1,18);R('#2a1810',wx+1,wy+10,46,1);
    if(night||dl<.7){ga(.45);R('#3a2414',wx+8,wy+13,8,3);R('#3a2414',wx+30,wy+13,8,3);R('#2a1810',wx+10,wy+9,4,4);R('#2a1810',wx+32,wy+9,4,4);ga(1)}
    else{ga(.2);R('#5a3a22',wx+6,wy+13,10,3);R('#5a3a22',wx+30,wy+13,10,3);ga(1)}
    ga(.3);R('#ffffff',wx+4,wy+3,2,14);R('#ffffff',wx+7,wy+3,1,14);ga(1);
    R('#5a3018',wx-2,wy+22,52,4);R('#7a4428',wx-2,wy+22,52,1);
    for(var f=0;f<10;f++){R('#2f6a38',wx+f*5,wy+20,3,3);R(f%3?'#e8c14a':'#d9372f',wx+1+f*5,wy+19,2,2)}
  });
  // porta de madeira escura, vitral, maçaneta de latão e capacho
  R('#2a1810',x+71,y+40,22,h-40);R('#4a2418',x+72,y+41,20,h-41);R('#5a2e20',x+73,y+42,8,14);R('#5a2e20',x+83,y+42,8,14);
  R(night?'#ffd890':'#9ac0d4',x+74,y+43,6,11);R(night?'#ffd890':'#9ac0d4',x+84,y+43,6,11);R('#fff4d0',x+74,y+43,6,1);R('#fff4d0',x+84,y+43,6,1);
  R('#5a2e20',x+73,y+58,8,8);R('#5a2e20',x+83,y+58,8,8);R('#e8c870',x+81,y+55,1,6);R('#e8c870',x+83,y+55,1,6);
  R('#6a2a2a',x+68,y+h-3,28,3);R('#9a3a3a',x+69,y+h-3,26,1);
  R('#c9a24a',x+95,y+42,8,8);R('#1e120a',x+96,y+43,6,6);g.font='7px Pixelify Sans,monospace';g.fillStyle='#f0d070';g.fillText('7',x+97,y+49);
  // toldo listrado vinho e creme, com babado
  for(var s=0;s<w;s+=6){var sw=Math.min(6,w-s),c=(s/6)%2?'#f2efe6':'#8a2a30';R(c,x+s,y+37,sw,6);R(c,x+s,y+43,sw,2);R(shd(c,.8),x+s,y+45,sw,1)}
  R('#00000045',x,y+46,w,2);
  [x+62,x+102].forEach(function(lx){R('#2a1810',lx,y+47,2,5);R(night?'#fff2b0':'#e8c870',lx-1,y+52,4,4);if(night){ga(.28);R('#ffe8a0',lx-5,y+49,12,12);ga(1)}});
  if(night){ga(.14);R('#ffd28a',x,y+46,w,h-46);ga(1)}
  [[x+2,y+h-14],[x+w-12,y+h-14]].forEach(function(p){R('#7a3a22',p[0],p[1]+6,10,8);R('#9a5030',p[0],p[1]+6,10,2);R('#2f6a38',p[0]+2,p[1]-2,2,8);R('#3a8e48',p[0]+4,p[1]-5,2,11);R('#2f6a38',p[0]+6,p[1]-1,3,7);R('#46a85a',p[0]+3,p[1]-4,1,3)});
  R('#2a1810',x+108,y+h-20,14,16);R('#1e2a26',x+109,y+h-19,12,13);R('#e8e0d0',x+111,y+h-17,8,1);R('#e8e0d0',x+111,y+h-14,6,1);R('#e8c14a',x+111,y+h-11,7,1);R('#2a1810',x+110,y+h-4,2,4);R('#2a1810',x+118,y+h-4,2,4);
}
window.drawSeteFachada=drawSeteFachada;

// ---------- cena de dentro ----------
// mesas: [x,y] do centro. Cada mesa tem duas cadeiras (esquerda e direita).
var MESAS=[[44,98],[94,98],[144,98],[194,98],[44,136],[94,136],[164,136],[208,136]];
SC.sete={w:240,x0:10,x1:230,y0:56,y1:156,sol:[
  [150,56,78,17],  // balcão do caixa
  [10,142,10,8] // vaso de planta
].concat(MESAS.map(function(m){return [m[0]-17,m[1]-8,34,16]}))};
OBS.sete=[
  {x:188,y:70,my:-30,r:30,f:function(){caixa()}},
  {x:128,y:160,f:function(){go('resid',PORTA.x,PORTA.y+10)}}
];

// garçom: anda em loop pelos corredores, pega os pratos na janela da cozinha e serve as mesas (para se o jogador está na frente dele)
var CAM=[ // [x,y,pausa(s),leva bandeja depois?]
  [30,60,1.6,1],[19,64,0,1],[19,117,0,1],[69,117,0,1],[69,100,1.5,0],[69,117,0,0],[119,117,0,0],[119,100,1.5,0],[119,117,0,0],
  [169,117,0,0],[169,100,1.4,0],[169,117,0,0],[186,117,0,0],[186,137,1.4,0],[186,117,0,0],[69,117,0,0],[69,137,1.4,0],[69,117,0,0],[19,117,0,0],[19,64,0,0]
];
var GAR={i:0,x:30,y:60,pausa:1.6,bandeja:1,ult:null,anda:0,fx:1};
function garcomStep(){
  var tt=typeof t==='number'?t:0;
  if(GAR.ult===null||tt<GAR.ult||tt-GAR.ult>.5){GAR.ult=tt;return}
  var dt=tt-GAR.ult;GAR.ult=tt;if(dt>.2)dt=.2;
  if(GAR.pausa>0){GAR.pausa-=dt;GAR.anda=0;return}
  var n=CAM[(GAR.i+1)%CAM.length],dx=n[0]-GAR.x,dy=n[1]-GAR.y,d=Math.hypot(dx,dy);
  // espera se o jogador está logo à frente
  var px=P.x-GAR.x,py=P.y-GAR.y;if(Math.hypot(px,py)<12&&(px*dx+py*dy)>0){GAR.anda=0;return}
  var v=24*dt;
  if(d<=v){GAR.x=n[0];GAR.y=n[1];GAR.i=(GAR.i+1)%CAM.length;GAR.pausa=n[2];GAR.bandeja=CAM[GAR.i][3]===undefined?GAR.bandeja:CAM[GAR.i][3];GAR.anda=0}
  else{GAR.x+=dx/d*v;GAR.y+=dy/d*v;GAR.anda=1;if(dx)GAR.fx=dx>0?1:-1}
}
OBS.sete.push({get x(){return GAR.x},get y(){return GAR.y},my:-26,r:22,f:function(){
  if(dlg||P.dead)return;
  abrirLoja('sete_gar');
}});
// cozinheiro: atrás da janela da cozinha
OBS.sete.push({x:48,y:58,my:-30,r:26,f:function(){
  if(dlg||P.dead)return;
  abrirLoja('sete_coz');
}});

// clientes: cada um é uma pessoa sentada numa cadeira
var CLI=[
  {k:'lucia',nome:'Dona Lúcia',m:0,l:1,pal:{h:'#d9cfc0',s:'#d9b08a',b:'#8a2a4a',l:'#3a2c20'}},
  {k:'armando',nome:'Seu Armando',m:0,l:0,pal:{h:'#8a8478',s:'#c9a07a',b:'#4a5a8a',l:'#2a2335'}},
  {k:'valdemar',nome:'Seu Valdemar',m:1,l:0,pal:{h:'#6a6458',s:'#c9a07a',b:'#6a7a5a',l:'#3a3a40'},jornal:1},
  {k:'rita',nome:'Rita',m:3,l:0,pal:{h:'#2a1a14',s:'#c9a07a',b:'#e8e0d0',l:'#2a2f3a'}},
  {k:'marcos',nome:'Marcos',m:3,l:1,pal:{h:'#1a1410',s:'#8a5a3a',b:'#6a8ab8',l:'#2a2f3a'}},
  {k:'jussara',nome:'Jussara',m:4,l:1,pal:{h:'#c8742a',s:'#d9b08a',b:'#2f7a6a',l:'#2a2335'},lap:1},
  {k:'tonico',nome:'Tonico',m:5,l:0,pal:{h:'#3a2a1a',s:'#d9b08a',b:'#c8a040',l:'#2a2335'}},
  {k:'bete',nome:'Bete',m:5,l:1,pal:{h:'#4a2a1a',s:'#c9a07a',b:'#a8323e',l:'#2a2335'}},
  {k:'nelson',nome:'Seu Nelson',m:7,l:1,pal:{h:'#1a1410',s:'#8a5a3a',b:'#d9d0b8',l:'#3a3a40'}}
];
CLI.forEach(function(c){var m=MESAS[c.m];c.x=m[0]+(c.l?14:-14);c.y=m[1]+4});
var FALA={
  lucia:['O PF daqui é o melhor da região, e o preço não é um absurdo.','Meu marido só pede o bife. Quarenta anos de casados e ele nunca variou.','O pudim eu divido, senão ele pede o dele também.'],
  armando:['Fui ao centro semana passada. Aquilo é uma confusão só: ruído, lixo e carro buzinando.','Pedi o bife acebolado de novo. Não adianta, mulher, eu sei o que eu gosto.','A caipirinha da casa é boa, mas só uma. Já passei da idade de abusar.'],
  valdemar:['Shhh... só terminei a página de esportes.','Almoço sozinho e lendo jornal. Ninguém me interrompe, é o melhor momento do dia.','Dizem que o prefeito vai asfaltar a rua de trás. Eu já li isso três vezes.'],
  rita:['Meia hora de almoço e o chefe quer relatório. Esse é o meu momento de paz.','Marcos, para de mexer no celular e come antes que esfrie.','Vim a pé do escritório, aqui é o único lugar decente num raio de dez quadras.'],
  marcos:['Rita sempre pede o frango. Eu arrisco a feijoada e passo a tarde sonolento.','Aqui eu consigo almoçar sem pressa e sem pagar uma fortuna.','Já provei o suco de laranja? Provei. Pede o suco.'],
  jussara:['Estou trabalhando de casa, mas em casa eu só olho a geladeira. Aqui eu rendo.','Esse café acabou comigo, mas eu continuo pedindo.','Sete Reis... ninguém sabe por que o nome. Dizem que eram sete irmãos.'],
  tonico:['A Bete escolhe o restaurante, eu só pago.','A feijoada aqui tem a medida certa de pimenta. Nada demais, nada de menos.','Moro a duas ruas daqui e venho toda semana. O dono já sabe meu nome.'],
  bete:['Não adianta olhar o cardápio, ele pede sempre o mesmo.','Hoje é o aniversário de casamento. Dezoito anos e ele ainda esquece a data.','Meu pudim é inegociável, não adianta pedir para provar.'],
  nelson:['Estou na segunda porção, e não me julgue.','Sou do tempo em que feijoada era só no sábado. Hoje tem todo dia. Não reclamo.','Esse restaurante é a única coisa que não mudou no bairro nos últimos dez anos.']
};
CLI.forEach(function(c){OBS.sete.push({x:c.x,y:c.y,my:-12,r:20,f:function(){
  if(dlg||P.dead)return;var F=FALA[c.k],n=NT['sr_'+c.k]=(NT['sr_'+c.k]||0);NT['sr_'+c.k]++;
  talk([['Você','Boa tarde.'],[c.nome,F[n%F.length]]]);
}})});

function mesa(m,estado){ // estado: 0 vazia arrumada, 1 com pratos, 2 com laptop
  var mx=m[0],my=m[1],cor=(mx+my)%3===0?'#8a2a30':'#2a5a7a';
  R('#00000030',mx-17,my+7,34,4);
  // cadeiras de madeira com encosto
  [mx-17,mx+12].forEach(function(cx){R('#4a2a18',cx,my-5,5,12);R('#6a3e26',cx+1,my-4,3,5);R('#8a5a36',cx+1,my+1,3,5);R('#3a1e10',cx,my+7,5,1)});
  R('#00000040',mx-9,my+7,18,3);R('#3a2414',mx-6,my+7,12,2);R('#5a3a22',mx-2,my+3,4,5);
  R(cor,mx-10,my+1,20,5);R('#00000040',mx-10,my+5,20,1);
  R('#f2efe6',mx-11,my-7,22,9);R('#f2efe6',mx-10,my-8,20,11);
  for(var cy=0;cy<3;cy++)for(var cx=0;cx<7;cx++)if((cx+cy)%2===0)R(cor,mx-10+cx*3,my-7+cy*3,3,3);
  R('#ffffff40',mx-10,my-8,20,1);R('#00000020',mx-10,my+2,20,1);
  if(estado===0){R('#e8e0d0',mx-8,my-5,5,3);R('#e8e0d0',mx+3,my-5,5,3);R('#c8d8e0',mx-1,my-6,3,3);R('#d9372f',mx,my-8,1,2);R('#f0d070',mx-1,my-9,3,1)}
  else if(estado===1){R('#e8e0d0',mx-9,my-5,6,3);R('#b0562e',mx-8,my-4,3,1);R('#e8e0d0',mx+3,my-5,6,3);R('#4a9a4a',mx+4,my-4,2,1);R('#c8d8e0',mx-1,my-7,3,4);R('#e8b030',mx,my-6,1,2);R('#f2efe6',mx-1,my-3,3,2)}
  else{R('#3a3a40',mx-8,my-6,9,5);R('#7ac0a0',mx-7,my-5,7,3);R('#c8ccd0',mx-9,my-1,11,1);R('#e8e0d0',mx+4,my-5,5,3);R('#6a3a22',mx+5,my-6,3,2)}
}
function drawSeteInt(){
  var t0=typeof t==='number'?t:0,dl=daylight();
  garcomStep();
  // piso de cerâmica quadriculada creme
  for(var y=0;y<176;y+=16)for(var x=0;x<240;x+=16){R(((x+y)/16)%2?'#e2d2ac':'#d6c49c',x,y,16,16);R('#bfae88',x,y+15,16,1);R('#bfae88',x+15,y,1,16);if(((x*7+y*3)%5)===0)R('#c8b68e',x+4,y+6,5,2)}
  // faixa de tapete vinho no corredor central até o caixa
  ga(.4);R('#8a2a30',108,36,24,124);ga(1);
  // parede: mostarda com lambri de madeira escura
  R('#d8b86a',0,0,240,36);R('#c9a458',0,0,240,2);R('#e4c880',0,2,240,1);
  for(var wx=0;wx<240;wx+=20)R('#cfae60',wx+6,3,2,19);
  R('#4a2418',0,22,240,14);R('#6a3a2a',0,22,240,2);R('#3a1a10',0,34,240,2);for(var lx=0;lx<240;lx+=16){R('#5a2e20',lx+2,25,12,9);R('#7a4430',lx+2,25,12,1)}
  // janela da cozinha com o cozinheiro, bancada de passagem, panelas e vapor
  R('#2a1810',6,4,84,32);R('#3a2a22',8,6,80,22);R('#5a5048',8,6,80,3);
  for(var kx=0;kx<80;kx+=8)for(var ky=0;ky<22;ky+=8)R(((kx+ky)/8)%2?'#8a8478':'#9a948a',8+kx,9+ky,8,8);
  R('#6a6a72',14,10,6,4);R('#8a8a92',14,10,6,1);R('#6a6a72',26,12,4,3);R('#2a2a30',60,8,1,6);R('#a0a0a8',58,13,5,3);R('#2a2a30',70,8,1,5);R('#c0c0c8',68,12,5,3); // panelas penduradas
  var cx=48;person(cx,30,{h:'#f2efe6',s:'#d9b08a',b:'#f2efe6',l:'#3a3a40'},Math.floor(t0*2)%2);R('#f2efe6',cx-4,14,8,4);R('#fff',cx-3,12,6,3);R('#e8e0d0',cx-4,17,8,1); // chef com chapéu de cozinheiro
  R('#8a5a36',8,26,80,3);R('#c9a06a',8,26,80,1);R('#4a2a18',8,29,80,3);
  R('#e8e0d0',18,23,8,3);R('#b0562e',20,22,4,2);R('#e8e0d0',34,23,8,3);R('#4a9a4a',36,22,3,2);R('#e8e0d0',60,23,8,3);R('#c28a3a',62,22,4,2); // pratos prontos
  R('#c9a24a',74,22,4,4);R('#e8c870',75,21,2,2); // sino da cozinha
  for(var v=0;v<3;v++){ga(.28);R('#ffffff',18+v*6+((Math.floor(t0*3)+v)%3),16-((Math.floor(t0*4)+v*2)%9),2,3);ga(1)} // vapor
  R('#6a3a2a',6,34,84,4);R('#8a5a36',6,34,84,1);
  // TV de futebol pendurada
  R('#2a2a30',96,6,30,18);R('#1e2a1e',98,8,26,14);R('#2f7a3a',98,8,26,14);R('#3f9a4a',98,12,26,2);R('#3f9a4a',98,18,26,2);R('#f2efe6',110,8,1,14);R('#f2efe6',108,13,5,4);
  R('#e8c14a',102,14,2,2);R('#d9372f',118,16,2,2);if(Math.floor(t0*2)%2)R('#ffffff',112,15,1,1);R('#2a2a30',108,24,6,3);
  // lousa do cardápio
  R('#2a1810',130,4,50,28);R('#1e2a26',131,5,48,26);R('#6a3a22',130,4,50,1);
  g.font='7px Pixelify Sans,monospace';g.fillStyle='#f0d070';g.fillText('CARDÁPIO',140,12);
  g.font='6px Pixelify Sans,monospace';g.fillStyle='#e8e0d0';g.fillText('PRATO FEITO',134,18);g.fillText('BIFE',134,23);g.fillText('FEIJOADA',134,28);
  R('#c9a24a',172,15,6,1);R('#c9a24a',172,20,6,1);R('#c9a24a',172,25,6,1);
  // prateleira de garrafas atrás do caixa
  R('#2a1810',184,6,50,26);R('#4a2a18',185,7,48,24);for(var s=0;s<2;s++){R('#8a5a36',186,s?27:17,46,2);for(var q=0;q<8;q++){var gc=['#2f5a44','#7a1f2c','#d8c070','#c8d8d0','#8a5a22','#3a3a60'][(q+s)%6];R(gc,188+q*5,(s?27:17)-8,3,8);R('#e8e0d0',188+q*5,(s?27:17)-8,3,1)}}
  // mesas e clientes (os clientes são desenhados por cima das mesas)
  MESAS.forEach(function(m,i){mesa(m,i===2||i===6?0:(i===4?2:1))});
  CLI.forEach(function(c){
    var sit=Math.floor(t0*1.1+c.x)%9===0?1:0;
    R('#00000030',c.x-5,c.y+1,10,2);
    person(c.x,c.y,Object.assign({k:c.x+','+c.y},c.pal),sit,false);
    if(c.jornal){R('#e8e0d0',c.x+3,c.y-6,12,8);R('#c8c0b0',c.x+3,c.y-6,12,1);R('#8a8478',c.x+5,c.y-4,8,1);R('#8a8478',c.x+5,c.y-2,8,1);R('#6a6458',c.x+8,c.y-6,1,8)}
  });
  // caixa: balcão com vitrine de sobremesas, caixa registradora, maquininha e pote de balas
  R('#00000040',150,73,78,3);
  R('#2a1810',150,56,78,17);R('#7a2a2a',151,59,76,13);R('#9a3a38',151,59,76,1);R('#c9a24a',151,62,76,1);for(var p=0;p<76;p+=13)R('#5a1e1e',153+p,64,11,7);
  R('#c9a06a',150,56,78,4);R('#e0be86',150,56,78,1);
  R('#a8c8d0',152,47,28,10);R('#c8e0e8',152,47,28,1);R('#2a1810',152,46,28,1);R('#2a1810',152,56,28,1); // vitrine de doces
  R('#f2efe6',155,51,6,5);R('#e8c14a',156,50,4,2);R('#7a4a22',164,51,6,5);R('#d8a0a0',165,50,4,2);R('#e8e0d0',173,52,5,4);R('#a8323e',174,51,3,1);
  R('#2a3a4a',198,47,15,9);R('#3a4a5a',199,48,13,7);R('#7ac0a0',200,49,10,3);R('#c9ccd0',198,56,15,2);
  R('#2a2a30',182,53,6,4);R('#3a8f5a',183,54,4,1);R('#c9a86a',216,52,5,4);R('#e8d08a',217,51,3,2);R('#c8e0e8',221,52,4,4);R('#d9372f',222,54,1,1);
  person(188,55,{h:'#3a1a14',s:'#d9b08a',b:'#8a2a30',l:'#2a2f3a'},Math.floor(t0*1.2)%7===0?1:0);R('#f2efe6',184,47,8,3);R('#f2efe6',185,49,6,5);
  // garçom (colete preto, camisa branca) com bandeja
  var gx=Math.round(GAR.x),gy=Math.round(GAR.y),bob=GAR.anda?(Math.floor(t0*7)%2):0;
  R('#00000040',gx-5,gy+1,10,2);
  person(gx,gy,{h:'#2a1a14',s:'#d9b08a',b:'#f2efe6',l:'#1a1a22'},bob,false);
  R('#1a1a22',gx-4,gy-8,3,5);R('#1a1a22',gx+1,gy-8,3,5);R('#a8323e',gx-1,gy-8,2,3); // colete e gravata-borboleta
  if(GAR.bandeja){var ty=gy-12+(bob?1:0);R('#c8ccd0',gx+4,ty,10,2);R('#8a8e96',gx+4,ty+1,10,1);R('#e8e0d0',gx+5,ty-2,4,2);R('#b0562e',gx+6,ty-3,2,1);R('#c8d8e0',gx+11,ty-3,2,3)}
  // planta, relógio e capacho; porta de saída
  R('#7a3a22',10,142,10,8);R('#9a5030',10,142,10,2);R('#2f6a38',12,134,2,8);R('#3a8e48',14,130,2,12);R('#2f6a38',16,136,3,6);R('#46a85a',13,131,1,3);
  R('#3a2414',0,160,240,16);R('#2a1810',0,160,240,2);R('#5a3a22',0,162,240,1);
  R('#2a1810',110,157,36,19);R('#5a3a22',112,159,32,17);R('#7a5230',112,159,32,1);R('#9ac8d8',116,162,10,11);R('#9ac8d8',130,162,10,11);R('#e8f4ff',116,162,10,1);R('#e8f4ff',130,162,10,1);R('#2a1810',127,159,2,17);R('#e8c14a',140,169,2,3);
  R('#8a2a30',106,148,44,9);R('#e8d9b8',108,150,40,1);R('#e8d9b8',108,154,40,1);R('#c9a24a',110,152,36,1);
  if(dl<.5){ga(.12);R('#ffd28a',0,36,240,124);ga(1)}
}
function ga(a){g.globalAlpha=a}
window.drawSeteInt=drawSeteInt;

// ---------- caixa: pratos e bebidas vão direto para a mochila ----------
var CARD=[
  {n:'Prato feito (arroz, feijão, bife e salada)',i:'sete_pf',p:2200},
  {n:'Bife acebolado com fritas',i:'sete_bife',p:3200},
  {n:'Frango grelhado com salada',i:'sete_frango',p:2800},
  {n:'Feijoada do Rei (porção)',i:'sete_feij',p:3800},
  {n:'Pudim de leite',i:'sete_pudim',p:900},
  {n:'Suco de laranja',i:'sete_suco',p:700},
  {n:'Refrigerante',i:'sete_refri',p:600},
  {n:'Cerveja long neck',i:'sete_cerv',p:1000},
  {n:'Caipirinha',i:'sete_caip',p:1500},
  {n:'Taça de vinho da casa',i:'sete_vinho',p:1400}
];
ITEMS.sete_pf={n:'Prato feito',use:function(){P.F=Math.min(100,P.F+60);curar(5);say('Arroz, feijão, bife e salada. O prato feito segura o dia inteiro.')}};
ITEMS.sete_bife={n:'Bife acebolado com fritas',use:function(){P.F=Math.min(100,P.F+72);curar(6);say('O bife acebolado ainda chia no prato. A fome vai embora de vez.')}};
ITEMS.sete_frango={n:'Frango grelhado com salada',use:function(){P.F=Math.min(100,P.F+66);curar(7);say('Frango bem passado e salada fresca. Leve, mas me deixa de pé.')}};
ITEMS.sete_feij={n:'Feijoada do Rei',use:function(){P.F=Math.min(100,P.F+90);curar(8);say('Feijoada pesada, com laranja e couve. Vai me deixar sonolento, mas a barriga agradece.')}};
ITEMS.sete_pudim={n:'Pudim de leite',use:function(){P.F=Math.min(100,P.F+12);curar(2);say('Pudim cremoso, com calda de caramelo. Doce na medida.')}};
ITEMS.sete_suco={n:'Suco de laranja',use:function(){P.F=Math.min(100,P.F+4);curar(1);say('Suco de laranja natural, gelado. Limpa o gosto da boca.')}};
ITEMS.sete_refri={n:'Refrigerante',use:function(){P.F=Math.min(100,P.F+3);say('Refrigerante gelado. As bolhas sobem pelo nariz.')}};
ITEMS.sete_cerv={n:'Cerveja long neck',use:function(){P.L=Math.min(100,P.L+beber('sete_cerv',32));P.V-=1;say('Long neck bem gelada. O mundo se afasta um pouco.'+tolNote)}};
ITEMS.sete_caip={n:'Caipirinha',use:function(){P.L=Math.min(100,P.L+beber('sete_caip',46));P.V-=2;say('Caipirinha forte, com muito limão. A cabeça esquenta rápido.'+tolNote)}};
ITEMS.sete_vinho={n:'Taça de vinho da casa',use:function(){P.L=Math.min(100,P.L+beber('sete_vinho',40));P.V-=1;say('Vinho da casa, simples e redondo. Desce fácil demais.'+tolNote)}};
ICON.sete_pf={p:{s:'#a8a296',w:'#f2efe6',y:'#f4f0d0',b:'#5a3018',r:'#b0562e',g:'#4a9a4a'},m:['...ssss...','..swwwws..','.swyybbws.','swyyybbrrs','swyyybbrrs','swyyybbrrs','swwggwrrws','.swggwwws.','..swwwws..','...ssss...']};
ICON.sete_bife={p:{s:'#a8a296',w:'#f2efe6',r:'#8a3a22',d:'#5a2012',y:'#e8c14a',o:'#c28a3a'},m:['...ssss...','..swwwws..','.swrrrrws.','swrrddrrws','swrrrrrrws','swwyywyyws','swwoyywows','.swwwwwws.','..swwwws..','...ssss...']};
ICON.sete_frango={p:{s:'#a8a296',w:'#f2efe6',o:'#c28a3a',d:'#8a5a22',g:'#4a9a4a',r:'#d9372f'},m:['...ssss...','..swwwws..','.swooodws.','swooooodws','swoooodgws','swwwwggrws','swwwggwwws','.swwwwwws.','..swwwws..','...ssss...']};
ICON.sete_feij={p:{s:'#a8a296',w:'#f2efe6',b:'#3a2418',d:'#5a3a22',r:'#a8323e',y:'#f0d070',g:'#4a9a4a'},m:['...ssss...','..swwwws..','.sbbbbbbs.','sbbdbbrbbs','sbbbbbbbbs','sbrbbdbbbs','sbbbbbyybs','.sbbgbbbs.','..ssssss..','...ssss...']};
ICON.sete_pudim={p:{s:'#a8a296',w:'#f2efe6',y:'#e8b840',c:'#8a4a1a',d:'#6a3010'},m:['..........','...cccc...','..cyyyyc..','.cyyyyyyc.','.cyyyyyyc.','.cyyyyyyc.','.dyyyyyyd.','swwwwwwwws','.ssssssss.','..........']};
ICON.sete_suco={p:{g:'#c8d8e0',o:'#f08a1a',y:'#f8b84a',w:'#f2efe6',r:'#e0e0e0'},m:['...gggg...','..gwwwwg..','..goooog..','..gooyog..','..goooog..','..goooog..','..goyoog..','..goooog..','..gggggg..','..........']};
ICON.sete_refri={p:{g:'#c8d8e0',k:'#3a2418',d:'#5a3a22',w:'#f2efe6',r:'#d9372f'},m:['...gggg...','..gwwwwg..','..gkkkkg..','..gkdkkg..','..gkkkkg..','..grrrrg..','..gkkkkg..','..gkkdkg..','..gggggg..','..........']};
ICON.sete_cerv={p:ICON.cerveja.p,m:ICON.cerveja.m};
ICON.sete_caip={p:{g:'#e8e0d0',l:'#8ad048',y:'#e8f0b8',w:'#f2f4f0',r:'#6a9a30',s:'#c8c0b0'},m:['..........','.gggggggg.','.gyyyllyg.','.gyyllyyg.','..gyyyyg..','...gwwg...','....gg....','....gg....','...gggg...','..........']};
ICON.sete_vinho=ICON.itvinho;
var msg='';
var renderLojaRorig=renderLojaR,lojaCompraOrig=lojaCompra;
function caixa(){
  if(dlg||P.dead)return;
  msg='';abrirLoja('sete_cx');
}
renderLojaR=function(){
  if(lojaAtual==='sete_gar'||lojaAtual==='sete_coz'){
    var quem=lojaAtual==='sete_gar'?'Garçom':'Cozinheiro';
    $('bag').innerHTML='<div class="it"><b>'+quem+' · Sete Reis</b><span>'+(quem==='Garçom'?'Pois não? Pede no caixa, que eu só levo.':'Tô com a chapa cheia, mas pode falar.')+'</span></div><div class="it"><button class="b" data-j="lr" data-k="1">Conversar</button><button class="b" data-j="lr" data-k="2">Perguntar sobre trabalho</button><button class="b" data-x="1">Sair</button></div>';return}
  if(lojaAtual==='sete_mus'){
    $('bag').innerHTML='<div class="it"><b>Caixa · música ao vivo</b><span>Show de hoje: cachê de '+fm(window.musicaPaga())+' mais gorjetas.</span></div><div class="it"><button class="b" data-j="lr" data-k="1">Começar o show</button><button class="b" data-j="lr" data-k="0">Agora não</button></div>';return}
  if(lojaAtual!=='sete_cx')return renderLojaRorig.apply(this,arguments);
  var h='<div class="it"><b>Caixa · Restaurante Sete Reis</b><span>'+(msg||'Boa tarde! O que vai ser? Pago aqui e já vai para a mochila.')+'</span><span>'+fm(money)+'</span></div>';
  CARD.forEach(function(it,i){h+='<div class="it"><span>'+it.n+' · '+fm(it.p)+(pack[it.i]?' (na mochila: '+pack[it.i]+')':'')+'</span><button class="b" data-j="lr" data-k="'+i+'"'+(money<it.p?' disabled':'')+'>Comprar</button></div>'});
  $('bag').innerHTML=h+'<div class="it"><button class="b" data-j="lr" data-k="900">Pedir trabalho</button><button class="b" data-x="1">Sair</button></div>';
};
var SETE_L=[['Garçom','Cuidado com o chão, acabei de passar pano.'],['Garçom','O PF de hoje saiu rápido. O bife acebolado ainda tem.'],['Garçom','Se for beber, pede uma água também. Aqui a gente cuida de quem frequenta.']];
var COZ_L=[['Cozinheiro','O segredo do feijão é a paciência. E o torresmo.'],['Cozinheiro','Se o prato demorar, a culpa é do garçom. Se estiver bom, a culpa é minha.'],['Cozinheiro','Aqui é comida de casa, sem frescura. Cliente nosso volta.']];
function seteInfo(quem){
  var d=!!docs.diplomaMus;
  if(quem==='Garçom'){
    lembrar('sete_m1','Garçom do Sete Reis','O Sete Reis tem música ao vivo à noite (18h às 22h). O trabalho se pede no caixa, mas só aceitam quem tem diploma de música do SEINAO.');
    return talk([['Você','Você sabe se aqui tem algum trabalho?'],['Garçom','No salão e na cozinha, não. A equipe já está fechada.'],['Garçom','Mas toda noite, das 18h às 22h, tem música ao vivo, e a casa enche.'],['Você','E dá para pegar esse trabalho?'],['Garçom','Fala lá no caixa. Só que eles só aceitam com diploma de música, o do SEINAO.'],d?['Garçom','Você tem o diploma, não tem? Então é só pedir lá.']:['Garçom','Sem diploma, nem adianta insistir.']]);
  }
  lembrar('sete_m2','Cozinheiro do Sete Reis','O show de música ao vivo dura uns 75 segundos. Acertar as notas enche a plateia; errar esvazia, e se zerar a casa vaia. Quem toca bem vários dias seguidos ganha mais. Dá para tocar bêbado, mas as notas tremem e acertar fica bem mais difícil.');
  talk([['Você','Tem algum trabalho por aqui, chefe?'],['Cozinheiro','Aqui na cozinha, não. Mas tem o palco: toda noite o dono quer música ao vivo.'],['Você','E como é esse trabalho?'],['Cozinheiro','A plateia reage ao som. Acertou no tempo, ela vibra e dá gorjeta.'],['Cozinheiro','Errou demais, a casa vaia e você sai sem nada.'],['Cozinheiro','Toca bem uns dias seguidos que o dono aumenta o cachê.'],['Você','E se eu estiver bêbado?'],['Cozinheiro','Pode subir no palco, ninguém te barra. Mas aí as notas tremem e acertar fica bem mais difícil.'],['Cozinheiro','O pedido do trabalho é no caixa. E sem diploma de música, nem tente.']]);
}
function seteTrabalho(){
  toggleBag();
  var P1=['Você','Oi. Será que vocês têm algum trabalho por aqui?'];
  var vaga=[['Caixa','Trabalho? Na cozinha e no salão a equipe está completa.'],['Caixa','Mas toda noite a gente tem música ao vivo, das 18h às 22h, e o cantor está sempre faltando.']];
  if(!docs.diplomaMus)return talk([P1].concat(vaga,[['Você','Música ao vivo? E o que eu preciso para tocar?'],['Caixa','Diploma de música. Casa de família não coloca qualquer um no palco.'],['Caixa','Procure o SEINAO, no centro. Eles têm curso de música. Volte com o diploma.']]));
  if(window.musicaFeitaHoje&&window.musicaFeitaHoje())return talk([['Você','Dá para tocar mais um pouquinho hoje?'],['Caixa','Hoje o show já foi. Volte amanhã.']]);
  var h=hora();
  if(h<18||h>=22)return talk([P1].concat(vaga,[['Caixa',h<18?'A música começa às 18h. Volte mais tarde.':'Já passou do horário do show. Volte amanhã, a partir das 18h.']]));
  lembrar('sete_m3','Caixa do Sete Reis','Consegui o trabalho de música ao vivo no Sete Reis. Um show por dia, das 18h às 22h.');
  talk([P1].concat(vaga,[['Você','Eu tenho diploma de música, do SEINAO.'],['Caixa','Deixa eu ver... Tem mesmo. Então o palco é seu.'],['Caixa','São uns 75 segundos de show, uma vez por dia. Pago '+fm(window.musicaPaga())+' mais as gorjetas do público.'],['Caixa','Quer começar agora?']]),function(){abrirLoja('sete_mus')});
}
lojaCompra=function(i){
  if(lojaAtual==='sete_gar'||lojaAtual==='sete_coz'){var q=lojaAtual==='sete_gar'?'Garçom':'Cozinheiro';toggleBag();if(i===2)return seteInfo(q);var L=q==='Garçom'?SETE_L:COZ_L,n=NT['sete'+q]=(NT['sete'+q]||0);NT['sete'+q]++;return talk([L[n%L.length]])}
  if(lojaAtual==='sete_mus'){toggleBag();if(i===1)window.musicaIniciar();return}
  if(lojaAtual==='sete_cx'&&i===900)return seteTrabalho();
  if(lojaAtual!=='sete_cx')return lojaCompraOrig.apply(this,arguments);
  var it=CARD[i];if(!it)return;
  if(money<it.p){msg='Falta dinheiro. '+it.n+' custa '+fm(it.p)+'.';return renderLojaR()}
  money-=it.p;pack[it.i]=(pack[it.i]||0)+1;msg='Pago: '+it.n+'. Está na mochila.';
  renderLojaR();
};
var goOrig2=go;
go=function(s,x,y){
  var r=goOrig2.apply(this,arguments);
  if(s==='sete'){GAR.ult=null;if(prim('sete'))say('Restaurante Sete Reis: cheiro de alho refogado, talheres batendo e o futebol baixinho na TV. Casa cheia.',6)}
  return r;
};
})();
