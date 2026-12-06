// ================= FAVELA (4ª região; acessível por ônibus e pela estrada, de carro) =================
// Só o exterior: ruas, quarteirões de casas coladas, vielas, lotes dos estabelecimentos (sem interiores), rio com ponte,
// luz, colisões e o ponto de ônibus. Tudo o que é prédio é cenário com colisão; as portas só avisam que ainda estão fechadas.
// Planta: ruas largas e retas (só nelas há trânsito) e, entre elas, vielas de pedestre. Mesmas medidas do resto do jogo:
// porta 9x14, asfalto 40 px, calçada 12 px, mundo 1260 x 800. Na leitura de cima, as casas viram a frente (porta) para o sul.
(function(){
'use strict';
const W=1260,H=800,SW=12;
window.FAVW=W;window.FAVH=H;
const hs=(a,b)=>rhs(a|0,b|0);
const dentro=(r,x,y)=>x>=r[0]&&x<r[0]+r[2]&&y>=r[1]&&y<r[1]+r[3];
const ABRE_TERRA=9; // meia-largura mínima (px) de uma mancha de terra para ela continuar terra
const inf=(r,d)=>[r[0]-d,r[1]-d,r[2]+2*d,r[3]+2*d];
const vis=(x,y,w,h)=>!(x>VX1||x+w<VX0||y>VY1||y+h<VY0);
const FSOL=[],FLAMP=[],FOBS=[];
const sol=(x,y,w,h)=>FSOL.push([x,y,w,h]);

// ---------------- malha de ruas (só estas têm trânsito) ----------------
const UH=[[116,128,1028,40],[0,392,W,40],[0,652,W,40]];   // a do meio e a de baixo atravessam o mapa: ponte a oeste, saída a leste
// ligações no meio do bairro, fora do alinhamento: nenhuma cruza a rua do meio em linha reta (a de baixo reaparece em outro lugar)
const UV=[[364,128,40,304],[108,392,40,300],[912,128,40,304],[1040,392,40,300]];
const UASF=[...UH,...UV],USIDE=UASF.map(r=>inf(r,SW));
window.FAVHR=UH.map(r=>{const cy=r[1]+20;return{y:[cy+10,cy-10],a:r[0],b:r[0]+r[2]}});
window.FAVVR=UV.map(r=>{const cx=r[0]+20;return{x:[cx-10,cx+10],y0:r[1],y1:r[1]+r[3]}});
window.FAVPEDL=[];for(const r of UH)FAVPEDL.push(['h',r[1]-6,r[0],r[0]+r[2]],['h',r[1]+r[3]+6,r[0],r[0]+r[2]]);for(const r of UV)FAVPEDL.push(['v',r[0]-6,r[1],r[1]+r[3]],['v',r[0]+r[2]+6,r[1],r[1]+r[3]]);
window.FAVCARMOD=['velho','velho','fusca','fusca','pickup','velho'];
window.FAVCARCOL=['#8a3a2a','#b8b0a0','#6a7a5a','#8a8e96','#c8a870','#3a5a7a','#a8a090','#7a6a3a','#9a4a32','#d8d0b8'];
const UPAD=[168,704,150,62];                                    // ponto de ônibus (mesmo tamanho dos outros)
const UPADB=[UPAD[0],UPAD[1],86,UPAD[3]],UPADC=[UPAD[0]+86,UPAD[1],UPAD[2]-86,UPAD[3]];
const UFLOR=[[0,0,W,40],[56,776,W-56,24],[1216,0,44,392],[1216,432,44,208],[1216,704,44,96]];
const inAsf=(x,y)=>UASF.some(r=>dentro(r,x,y))||dentro(UPADB,x,y);
const inSide=(x,y)=>USIDE.some(r=>dentro(r,x,y))||dentro(UPADC,x,y);

// ---------------- rio (oeste), ponte da rua do meio e túnel ----------------
const rioX=y=>24+Math.sin(y/64)*7+Math.sin(y/19)*2.5;
const rioL=y=>15+Math.sin(y/41)*3;
const naAgua=(x,y)=>Math.abs(x-rioX(y))<=rioL(y);
const PONTE=[0,380,70,64],PONTE2=[0,640,70,64];                 // convés das duas pontes (rua do meio e rua de baixo, com calçadas)
const naPonte=(y)=>(y>370&&y<460)||(y>630&&y<720);                                       // convés da ponte (rua do meio + calçadas)

// ---------------- lotes especiais [x,y,w,h]; a porta fica no centro da base ----------------
const LOTS={
  fab:[172,40,298,74],  alugaA:[180,322,44,58], borr:[228,310,122,70], merc:[420,310,108,70], hamb:[814,44,108,70],
  bote:[1090,570,108,70], boca:[840,322,56,58],   posto:[966,300,172,80],
  campo:[492,196,196,100], praca:[492,452,320,100],
  lava:[200,584,84,56], apoio:[424,584,64,56], desm:[746,584,150,56], alugaB:[960,584,44,56]
};
// vielas verticais e passagens (cimento); as horizontais entre as faixas de casas são geradas abaixo
const VG=[[558,322,12,58],[1132,322,12,58],[470,190,14,132],[712,190,14,132],[306,584,12,56],[690,584,12,56],[930,584,12,56],[476,452,12,106],[812,452,12,106]];
// faixas de casas [y,h] e as vielas entre elas
const FAIXAS=[[50,64],[190,46],[250,46],[322,58],[452,46],[512,46],[584,56],[706,56]];
const VIELAS=[[236,14],[296,26],[498,14],[558,26],[762,12]];
const COLS=[[58,1212]];                                         // do rio até a mata leste; as ruas e os lotes abrem os vãos
const HOUSES=[];
(function gera(){
  const bl=Object.values(LOTS).concat(VG,[[160,700,172,72]],UV.map(r=>inf(r,SW))); // ponto de ônibus e ruas que cortam o bairro
  const cobre=(x0,x1,y,h)=>bl.filter(r=>r[0]<x1&&r[0]+r[2]>x0&&y<r[1]+r[3]&&y+h>r[1]);
  for(const [y,h] of FAIXAS)for(const [c0,c1] of COLS){
    let x=c0,i=0;
    while(x<c1-22){
      const b=bl.find(r=>x+22>r[0]&&x<r[0]+r[2]&&y<r[1]+r[3]&&y+h>r[1]);
      if(b){x=b[0]+b[2];continue}
      let w=26+Math.floor(hs(x*3+11,y+i*7)*20);if(x+w>c1)w=c1-x;
      const nb=cobre(x,x+w,y,h).filter(r=>r[0]>x).sort((a,b2)=>a[0]-b2[0])[0];if(nb)w=nb[0]-x;
      if(w<22){if(nb){x=nb[0]+nb[2];continue}break}
      const hv=Math.min(h-40,[0,0,4,8,12][Math.floor(hs(x*7+3,y+i)*5)]); // telhados em alturas diferentes: a linha dos fundos fica irregular
      HOUSES.push({x,y:y+hv,w,h:h-hv,s:Math.floor(hs(x+5,y+3)*1000)});
      x+=w+Math.floor(hs(x,y+9)*3);i++;
    }
  }
})();
// objetos soltos nas vielas (tambor, saco de lixo, vaso, balde); só enfeite, sem colisão
const DECOR=[];
for(const [c0,c1] of COLS)for(const [y,h] of VIELAS)for(let x=c0+8;x<c1-8;x+=26){
  const q=hs(x*3+y,y+7);if(q>.38)continue;
  const px=x+Math.floor(hs(x,y)*14),py=y+h-9+Math.floor(hs(y,x)*3);
  if(Object.values(LOTS).some(r=>px>r[0]-6&&px<r[0]+r[2]+6&&py>r[1]-8&&py<r[1]+r[3]))continue;
  if(UV.some(r=>px>r[0]-SW-8&&px<r[0]+r[2]+SW+8))continue;
  DECOR.push([px,py,Math.floor(q*40)%4]);
}
// as duas casas para alugar ficam longe uma da outra (oeste do primeiro quarteirão e leste do segundo)
const ALUGA=[Object.assign({k:'a'},{r:LOTS.alugaA,s:211}),{k:'b',r:LOTS.alugaB,s:377}];

// ---------------- chão pré-calculado ----------------
let CH=null;
function montaChao(){
  const T=new Uint8Array(W*H),D=new Uint32Array(W*H);window.FAVT=T;
  const u32=h=>{const n=parseInt(h.slice(1),16);return (255<<24|(n&255)<<16|(n>>8&255)<<8|n>>16)>>>0};
  const CC={},cor=h=>CC[h]||(CC[h]=u32(h));
  const marca=(r,v)=>{const x0=Math.max(0,r[0]|0),x1=Math.min(W,(r[0]+r[2])|0),y0=Math.max(0,r[1]|0),y1=Math.min(H,(r[1]+r[3])|0);for(let y=y0;y<y1;y++)T.fill(v,y*W+x0,y*W+x1)};
  const ty=(x,y)=>x<0||y<0||x>=W||y>=H?0:T[y*W+x];
  const px=(c,x,y,m)=>{if(x<0||y<0||x>=W||y>=H)return;const i=y*W+x;if(m===undefined||(m&(1<<T[i])))D[i]=cor(c)};
  const rt=(c,x,y,w,h,m)=>{for(let yy=y;yy<y+h;yy++)for(let xx=x;xx<x+w;xx++)px(c,xx,yy,m)};
  // tipos: 0 terra vermelha | 1 calçada | 2 asfalto | 4 marcação | 5 água | 6 mata | 7 cimento | 9 margem do rio
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const d=Math.abs(x-rioX(y));if(d<=rioL(y))T[y*W+x]=5;else if(d<=rioL(y)+10)T[y*W+x]=9}
  for(const f of UFLOR)marca(f,6);
  // cimento: vielas entre as faixas de casas, passagens, praça, campo e pátios
  for(const [c0,c1] of COLS)for(const [y,h] of VIELAS)marca([c0-4,y,c1-c0+8,h],7);
  // o vão entre telhados de alturas diferentes, logo abaixo da viela, também é cimento (a ruela toda é de concreto)
  for(const [c0,c1] of COLS)for(const [y,h] of VIELAS.slice(0,4))marca([c0-4,y+h,c1-c0+8,13],7);
  for(const [x,y,w,h] of VG)marca([x-4,y,w+8,h],7);
  marca([LOTS.praca[0]-4,LOTS.praca[1],LOTS.praca[2]+8,LOTS.praca[3]+6],7);
  {const P=LOTS.praca;for(let y=P[1];y<P[1]+P[3]+6;y++)for(let x=P[0]-4;x<P[0]+P[2]+4;x++)if(x%10===0||y%10===0)px('#625d52',x,y,128)}marca(LOTS.campo,7);marca(LOTS.posto,7);marca(LOTS.desm,8);
  for(const r of USIDE)marca(r,1);marca(UPADC,1);
  for(const r of UASF)marca(r,2);marca(UPADB,2);
  marca(PONTE,1);marca([0,392,70,40],2);marca(PONTE2,1);marca([0,652,70,40],2);
  // concreto debaixo de todas as casas e estabelecimentos (só o exterior) e nas frestas estreitas de terra entre eles (alamedas):
  // a terra só fica onde aparece em área aberta; assim o degradê terra/cimento não vira fiapo debaixo das casas
  {const B=new Uint8Array(W*H),cob=r=>{const x0=Math.max(0,r[0]|0),x1=Math.min(W,(r[0]+r[2])|0),y0=Math.max(0,r[1]|0),y1=Math.min(H,(r[1]+r[3])|0);for(let y=y0;y<y1;y++)B.fill(1,y*W+x0,y*W+x1)};
   for(const c of HOUSES)cob([c.x-2,c.y-2,c.w+4,c.h+5]);
   for(const k of ['fab','alugaA','alugaB','borr','merc','hamb','bote','boca','lava','apoio'])cob(inf(LOTS[k],2));
   for(let i=0;i<T.length;i++)if(B[i]&&T[i]===0)T[i]=7;
   // abertura morfológica: terra com menos de ~2*RA px de largura vira concreto (distância 3-4, em unidades de 1/3 px)
   const RA=ABRE_TERRA*3,INF=60000,d=new Uint16Array(W*H);
   const bloq=i=>{const t=T[i];return t===1||t===2||t===7||t===8};
   const passa=(alvo)=>{
     for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(alvo(i)){d[i]=0;continue}let m=INF;
       if(x>0)m=Math.min(m,d[i-1]+3);if(y>0){m=Math.min(m,d[i-W]+3);if(x>0)m=Math.min(m,d[i-W-1]+4);if(x<W-1)m=Math.min(m,d[i-W+1]+4)}d[i]=m}
     for(let y=H-1;y>=0;y--)for(let x=W-1;x>=0;x--){const i=y*W+x;let m=d[i];
       if(x<W-1)m=Math.min(m,d[i+1]+3);if(y<H-1){m=Math.min(m,d[i+W]+3);if(x<W-1)m=Math.min(m,d[i+W+1]+4);if(x>0)m=Math.min(m,d[i+W-1]+4)}d[i]=m}};
   passa(bloq);const semente=new Uint8Array(W*H);for(let i=0;i<d.length;i++)if(T[i]===0&&d[i]>=RA)semente[i]=1;
   passa(i=>semente[i]===1);
   for(let i=0;i<T.length;i++)if(T[i]===0&&d[i]>RA)T[i]=7;
  }
  // terra vermelha: manchas grandes, tijolo quebrado e entulho
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const t=T[y*W+x];
    if(t===0){ // terra vermelha: relevo suave em baixa frequência, tons próximos e quase sem grão
      const v=.5*rcsNoise(x,y,150,61)+.35*rcsNoise(x,y,52,62)+.15*rcsNoise(x,y,18,67),bay=(((x&3)*4+(y&3)*5)%16)/16-.5,k=Math.max(0,Math.min(5,Math.floor((v-.28)*12+bay*.35+.5))),q=hs(x*11+5,y*7+2);
      let c=['#573a2a','#5a3d2c','#5e4030','#624434','#664837','#6a4c3a'][k];
      if(q<.012)c='#533627';else if(q>.99)c='#6e503e';
      D[y*W+x]=cor(c)}
    else if(t===6){const v=rcsNoise(x,y,50,63);D[y*W+x]=cor(RCS_PALO[Math.max(0,Math.min(RCS_PALO.length-1,Math.floor(v*RCS_PALO.length)))])}
    else if(t===9){const v=rcsNoise(x,y,12,64),q=hs(x*5,y*3);D[y*W+x]=cor(q<.04?'#6a5a46':q>.97?'#2e261c':v>.55?'#4c3f30':'#43372a')}
    else if(t===5){const v=rcsNoise(x,y,24,65),q=hs(x*3+1,y*7);D[y*W+x]=cor(q<.015?'#6aa0c4':v>.62?'#3a7aa4':v<.35?'#27587c':'#2f6a92')}
    else if(t===7){const q=hs(x*7+3,y*13+1),v=rcsNoise(x,y,36,66);D[y*W+x]=cor(q<.03?'#8c867a':q>.975?'#5e584e':v>.58?'#7c776b':'#716c61')}
    else if(t===2){const q=hs(x*7+3,y*13+1);D[y*W+x]=q<.028?cor(RCH_C.asfL):q>.978?cor(RCH_C.asfD):cor(RCH_C.asf[rcsNoise(x,y,96,21)>.55?1:0])}
  }
  // detalhes da terra: só trilhas pisadas bem leves e algumas pedrinhas
  {const T0=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&T[y*W+x]===0,pp=(c,x,y)=>{if(T0(x,y))D[y*W+x]=cor(c)};
   for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(T[y*W+x]!==0)continue;
     const tr=rcsNoise(x*.6+y*.4,y*.6-x*.4,80,69);
     if(tr>.6&&tr<.7&&hs(x*3,y*5)<.35)pp('#6e503e',x,y);
   }
   for(let i=0;i<260;i++){const x=Math.floor(hs(i,71)*W),y=Math.floor(hs(i,73)*H);if(!T0(x,y)||!T0(x+2,y+1))continue;
     pp('#3e291d',x+1,y+1);pp(i%2?'#7a746a':'#8a8478',x,y);pp(i%2?'#8e887e':'#9c968a',x,y-1)}
  }
  // lixo e restos nas margens do rio e na terra
  for(let gy=2;gy<H-4;gy+=6)for(let gx=2;gx<W-4;gx+=6){const q=hs(gx*3+17,gy*5+4),x=gx+Math.floor(hs(gy,gx+3)*5),y=gy+Math.floor(hs(gx+4,gy)*5),t=ty(x,y);
    if(t===9&&q<.14){px(['#c8c0a8','#8a3a3a','#3a5a8a','#d8d8d0','#4a7a48'][Math.floor(q*35)%5],x,y);px('#2a2218',x+1,y)}
    else if(t===0&&q<.045){px(['#8a8070','#6a6a64','#9a5a40','#a84a36'][Math.floor(q*90)%4],x,y);px('#2a1c14',x+1,y+1)}}
  estrada();
  transicao();
  // tampas de bueiro
  for(const [cx,cy] of [[300,150],[760,150],[260,412],[700,412],[1000,412],[300,670],[800,670],[384,260],[1060,560]]){for(let dy=-3;dy<=3;dy++)for(let dx=-3;dx<=3;dx++){const d=dx*dx+dy*dy;if(d<=10)px(d>5?RCH_C.bue[0]:RCH_C.bue[1],cx+dx,cy+dy,4)}rt(RCH_C.bue[2],cx-2,cy-1,5,1,4);rt(RCH_C.bue[2],cx-2,cy+1,5,1,4)}

  // ---- ruas e calçadas das ruas principais: gastas, sujas, sem nenhuma marcação de trânsito ----
  function estrada(){
    const N=W*H,cap=12;
    const dist=(fonte,alvo)=>{const d=new Uint8Array(N).fill(255);for(let i=0;i<N;i++)if(fonte(T[i]))d[i]=0;
      for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(d[i]===0)continue;let m=d[i];if(x>0&&d[i-1]+1<m)m=d[i-1]+1;if(y>0&&d[i-W]+1<m)m=d[i-W]+1;d[i]=m}
      for(let y=H-1;y>=0;y--)for(let x=W-1;x>=0;x--){const i=y*W+x;let m=d[i];if(x<W-1&&d[i+1]+1<m)m=d[i+1]+1;if(y<H-1&&d[i+W]+1<m)m=d[i+W]+1;d[i]=Math.min(m,cap)}
      return d};
    const DS=dist(t=>t!==2),DA=dist(t=>t===2);              // DS: dentro do asfalto, distância até a borda; DA: na calçada, distância até o asfalto
    const ASF=['#3b3b3d','#38383a','#3e3e40','#363638'],ASFL=['#444446','#47474a'],TERRA=['#5a4332','#4e3828','#664c38','#6e5340'],
          LAJE=['#827b6f','#7b7468','#887f73','#726c61'],JUNTA='#4a463f',GUIA='#a39c8e';
    const sw=(x,y,c)=>{if(x<0||y<0||x>=W||y>=H)return;const i=y*W+x;if(T[i]===2)D[i]=cor(c)};
    const sc=(x,y,c)=>{if(x<0||y<0||x>=W||y>=H)return;const i=y*W+x;if(T[i]===1)D[i]=cor(c)};
    const ponteXY=(x,y)=>x<74&&naPonte(y);
    // 1) asfalto: remendado, desbotado, com terra que veio da rua de terra e entrou pela borda
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(T[i]!==2)continue;
      const q=hs(x*7+3,y*13+1),n=rcsNoise(x,y,70,71),n2=rcsNoise(x,y,22,72),e=DS[i];
      let c=ASF[(n2>.55?1:0)+(n>.5?2:0)];
      if(n>.6)c=ASFL[q>.5?1:0];                       // trecho desbotado pelo sol
      if(q<.012)c='#4c4c4f';else if(q>.972)c='#262628';
      if(!ponteXY(x,y)){
        const dz=rcsNoise(x,y,34,83),mud=rcsNoise(x,y,95,84)>.72?2:0,dep=1+Math.floor(dz*5)+mud;
        if(e<=dep&&!(e===dep&&hs(x,y)<.5))c=TERRA[Math.floor(hs(x*3,y*5)*3.2)];
        else if(e<=dep+2&&hs(x*5,y)<.1)c=TERRA[1];       // respingos de terra
      }
      D[i]=cor(c)}
    // 2) marcas de pneu nas duas faixas de cada rua (só desgaste, nada pintado)
    for(const h of UH){const cy=h[1]+20;for(const off of [-10,10])for(const d of [-4,4])for(let x=h[0]+2;x<h[0]+h[2]-2;x++){if(rcsNoise(x,cy+off,60,73)>.46&&hs(x,off+d)<.8)sw(x,cy+off+d,'#323234')}}
    for(const v of UV){const cx=v[0]+20;for(const off of [-10,10])for(const d of [-4,4])for(let y=v[1]+2;y<v[1]+v[3]-2;y++){if(rcsNoise(cx+off,y,60,74)>.46&&hs(y,off+d)<.8)sw(cx+off+d,y,'#323234')}}
    // 3) remendos de asfalto novo (mais escuros) com borda irregular, buracos com poça, manchas de óleo, rachaduras
    const ra=i=>UASF[i%UASF.length];
    for(let i=0;i<150;i++){const r=ra(i),x=r[0]+6+Math.floor(hs(i,3)*(r[2]-30)),y=r[1]+4+Math.floor(hs(i,7)*(r[3]-14)),w=8+Math.floor(hs(i,9)*26),h=4+Math.floor(hs(i,11)*9);
      if(ponteXY(x,y))continue;
      for(let yy=0;yy<h;yy++)for(let xx=0;xx<w;xx++){const e=(xx===0||yy===0||xx===w-1||yy===h-1);if(e&&hs(x+xx,y+yy)<.3)continue;
        const X=x+xx,Y=y+yy;if(X<0||Y<0||X>=W||Y>=H||T[Y*W+X]!==2||DS[Y*W+X]<3)continue;D[Y*W+X]=cor(e?'#464648':(hs(X*3,Y*5)<.1?'#343436':'#303032'))}}
    for(let i=0;i<46;i++){const r=ra(i*5+2),cx=r[0]+8+Math.floor(hs(i,31)*(r[2]-16)),cy=r[1]+8+Math.floor(hs(i,33)*(r[3]-16)),rx=3+Math.floor(hs(i,35)*4),ry=2+Math.floor(hs(i,37)*3);
      if(ponteXY(cx,cy))continue;
      for(let dy=-ry-1;dy<=ry+1;dy++)for(let dx=-rx-1;dx<=rx+1;dx++){const d=(dx*dx)/(rx*rx)+(dy*dy)/(ry*ry),X=cx+dx,Y=cy+dy;if(X<0||Y<0||X>=W||Y>=H||T[Y*W+X]!==2||DS[Y*W+X]<4)continue;
        if(d<=1)D[Y*W+X]=cor(d>.55||dy>=0&&i%3?'#1c1b1a':i%3===1?'#2b3c4c':'#1c1b1a');else if(d<=1.7&&dy<=0)D[Y*W+X]=cor('#59554f')}}
    for(let i=0;i<40;i++){const r=ra(i*3+1),cx=r[0]+10+Math.floor(hs(i,41)*(r[2]-20)),cy=r[1]+10+Math.floor(hs(i,43)*(r[3]-20)),rr=4+Math.floor(hs(i,45)*6);
      if(ponteXY(cx,cy))continue;
      for(let dy=-rr;dy<=rr;dy++)for(let dx=-rr*1.6;dx<=rr*1.6;dx++){const d=(dx*dx)/(2.56*rr*rr)+(dy*dy)/(rr*rr);if(d<1&&hs(cx+dx,cy+dy)<.55*(1-d))sw(Math.round(cx+dx),cy+dy,'#2c2c30')}}
    for(let i=0;i<95;i++){const r=ra(i*2),b=hs(i,51)*6.283;let x=r[0]+4+hs(i,53)*(r[2]-8),y=r[1]+4+hs(i,55)*(r[3]-8);const n=14+Math.floor(hs(i,57)*40);
      if(ponteXY(x,y))continue;
      for(let k=0;k<n;k++){const a=b+Math.sin(k*.7+i)*.9;x+=Math.cos(a);y+=Math.sin(a);const X=Math.round(x),Y=Math.round(y);if(X>=0&&Y>=0&&X<W&&Y<H&&T[Y*W+X]===2&&DS[Y*W+X]>2)D[Y*W+X]=cor('#252527')}}
    // 4) lixo solto na rua: papel, tampinha, saco, garrafa
    for(let i=0;i<150;i++){const r=ra(i*7),x=r[0]+3+Math.floor(hs(i,61)*(r[2]-6)),y=r[1]+3+Math.floor(hs(i,63)*(r[3]-6));
      if(ponteXY(x,y))continue;
      sw(x,y,['#c8c0a8','#8a3a3a','#3a5a8a','#d8d8d0','#7a7a80','#b8a030'][i%6]);if(i%2)sw(x+1,y,'#26221c')}
    // 5) calçada: lajes tortas, rachadas, algumas faltando, mato nas juntas, e trechos em que a rua entra na calçada ou a calçada se desfaz
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(T[i]!==1)continue;
      const sx=Math.floor(x/12),sy=Math.floor(y/12),lx=x%12,ly=y%12,da=DA[i],q=hs(x*7+3,y*13+1),dm=hs(sx+5,sy*3+9);
      let c=LAJE[Math.floor(hs(sx*7,sy*3)*4)];
      if(q<.04)c='#a59e90';else if(q>.96)c='#6a645a';
      if(rcsNoise(x,y,18,85)>.72)c='#716b60';                                  // mancha de sujeira
      if(hs(sx,sy+2)>.1&&(lx===0||ly===0))c=JUNTA;                              // juntas (algumas lajes ficam emendadas)
      if(dm<.17&&((lx-ly+Math.floor(dm*70)+24)%12===0))c='#45413a';              // rachadura diagonal
      if(dm>.93&&lx>1&&lx<10&&ly>1&&ly<10)c=hs(x,y)<.5?TERRA[0]:TERRA[1];       // laje quebrada: sobra a terra
      if(dm>.985){c=TERRA[Math.floor(hs(x*3,y*5)*3)];if(lx===0||ly===0)c='#5a5348'}  // laje que faltou
      if((lx===0||ly===0)&&hs(x*3,y*11)>.93)c='#4c6a3a';                        // mato na junta
      if(da===1&&hs(sx*5,y)>.12)c=GUIA;              // guia clara, quebrada nos trechos ruins
      D[i]=cor(c)}
    // sombra na sarjeta
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(T[i]===2&&DS[i]===1&&D[i]!==cor(TERRA[0])&&hs(x*3,y*5)<.5)D[i]=cor('#2a2927')}
  }

  // ---- transição suave (degradê, sem grão) entre a terra e o cimento e entre a terra e o asfalto do ponto de ônibus; só onde a terra aparece ----
  function transicao(){
    const N=W*H,cap=12,B=new Uint8Array(N);
    const cob=r=>{const x0=Math.max(0,r[0]|0),x1=Math.min(W,(r[0]+r[2])|0),y0=Math.max(0,r[1]|0),y1=Math.min(H,(r[1]+r[3])|0);for(let y=y0;y<y1;y++)B.fill(1,y*W+x0,y*W+x1)};   // o que está coberto por prédio não conta
    for(const c of HOUSES)cob([c.x-1,c.y-1,c.w+2,c.h+3]);
    for(const k of ['alugaA','alugaB','borr','merc','hamb','bote','boca','lava','apoio','fab'])cob(inf(LOTS[k],1));
    const dist=f=>{const d=new Uint8Array(N).fill(255);for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(f(x,y,T[y*W+x],B[y*W+x]))d[y*W+x]=0;
      for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(d[i]===0)continue;let m=d[i];if(x>0&&d[i-1]+1<m)m=d[i-1]+1;if(y>0&&d[i-W]+1<m)m=d[i-W]+1;d[i]=m}
      for(let y=H-1;y>=0;y--)for(let x=W-1;x>=0;x--){const i=y*W+x;let m=d[i];if(x<W-1&&d[i+1]+1<m)m=d[i+1]+1;if(y<H-1&&d[i+W]+1<m)m=d[i+W]+1;d[i]=Math.min(m,cap)}
      return d};
    const pad=(x,y)=>dentro(UPADB,x,y);
    const dTerra=dist((x,y,t,b)=>t===0&&!b),dDura=dist((x,y,t,b)=>(t===7||(t===2&&pad(x,y)))&&!b);
    // suaviza as distâncias (média de vizinhos) para a borda não ter escadinha
    const suave=d=>{const o=new Float32Array(N);for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x;o[i]=(d[i]*4+d[i-1]+d[i+1]+d[i-W]+d[i+W])/8}return o};
    const sT=suave(dTerra),sD=suave(dDura);
    const PT=[[0x57,0x3a,0x2a],[0x5a,0x3d,0x2c],[0x5e,0x40,0x30],[0x62,0x44,0x34],[0x66,0x48,0x37],[0x6a,0x4c,0x3a]];
    const terra=(x,y)=>{const v=.5*rcsNoise(x,y,150,61)+.35*rcsNoise(x,y,52,62)+.15*rcsNoise(x,y,18,67),bay=(((x&3)*4+(y&3)*5)%16)/16-.5;return PT[Math.max(0,Math.min(5,Math.floor((v-.28)*12+bay*.35+.5)))]};
    const mix=(i,c,a)=>{const v=D[i],r=v&255,g=(v>>8)&255,b=(v>>16)&255;D[i]=(255<<24|Math.round(b+(c[2]-b)*a)<<16|Math.round(g+(c[1]-g)*a)<<8|Math.round(r+(c[0]-r)*a))>>>0};
    const out=[];
    for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x;if(B[i])continue;const t=T[i],nz=rcsNoise(x,y,60,86);
      if(t===7||(t===2&&pad(x,y))){const d=sT[i],dep=(t===2?9:7)+nz*5;if(d<dep&&d>0){const u=1-d/dep;out.push(i,terra(x,y),u*u*(3-2*u)*.95)}}}
    for(let k=0;k<out.length;k+=3)mix(out[k],out[k+1],out[k+2]);
  }
  const cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d'),im=c.createImageData(W,H);new Uint32Array(im.data.buffer).set(D);c.putImageData(im,0,0);CH=cv;
}

// ---------------- árvores e postes ----------------
const UARV=[],UPOST=[],UPOSTM=[];let WC=null,WIRE=null;
function montaArvores(){
  const ocup=(x,y,m)=>inAsf(x,y)||inSide(x,y)||dentro(inf(PONTE,m),x,y)||dentro(inf(PONTE2,m),x,y)||naAgua(x,y)||x<70&&Math.abs(x-rioX(y))<rioL(y)+14;
  for(const f of UFLOR)for(let gy=f[1]+10;gy<f[1]+f[3]+12;gy+=11)for(let gx=f[0]+4;gx<f[0]+f[2]+8;gx+=16){
    const x=gx+Math.floor((hs(gx,gy)-.5)*8)+((gy/11|0)%2)*8,y=gy+Math.floor((hs(gy,gx)-.5)*6),r=8+Math.floor(hs(x,y)*4);
    if(x<f[0]-2||x>f[0]+f[2]+2||y<f[1]+2||y>f[1]+f[3]+r+6)continue;if(ocup(x,y,2))continue;UARV.push([x,y,r,1])}
  UARV.push([652,508,12,0],[570,540,8,0],[760,538,8,0],[520,470,8,0],[700,466,7,0]); // praça
  UARV.sort((a,b)=>a[1]-b[1]);
  for(const [x,y,r,f] of UARV)if(!f)sol(x-2,y-4,4,4);
  const ok=(x,b)=>!inAsf(x,b)&&inSide(x,b)&&!UH.some(h=>UV.some(v=>dentro(inf(v,20),x,b)&&dentro(inf(h,20),x,b)))&&!dentro(inf(PONTE,14),x,b)&&!dentro(inf(PONTE2,14),x,b);
  for(const h of UH)for(let x=h[0]+90,i=0;x<h[0]+h[2]-10;x+=150,i++){const b=i%2?h[1]+h[3]+7:h[1]-6;if(ok(x,b))UPOST.push([x,b])}
  for(const v of UV)for(let y=v[1]+80,i=0;y<v[1]+v[3]-10;y+=150,i++){const x=i%2?v[0]+v[2]+6:v[0]-6;if(ok(x,y))UPOST.push([x,y])}
  for(const [x,b] of UPOST){sol(x-1,b-3,3,3);ovr('favela',x-4,b-26,10,27,b,()=>poste(x,b))}
  {const tx=LOTS.praca[0]+300,tb=LOTS.praca[1]+54;ovr('favela',tx-15,tb-67,30,70,tb+2,()=>torreAgua(tx,tb))}
  {const [qx,qy]=LOTS.praca;ovr('favela',qx+194,qy+50,122,46,qy+77,()=>feiraDesenha(qx,qy,t));ovr('favela',qx+104,qy+44,34,36,qy+60,()=>carrinhoDesenha(qx,qy,t));
   for(const [a,b] of PRPOSTES)ovr('favela',qx+a-8,qy+b-36,16,38,qy+b,()=>prPoste(qx+a,qy+b,1-daylight()));
   const [dx0,dy0,dw0]=LOTS.desm;ovr('favela',dx0-4,dy0-14,dw0+12,16,dy0+1,()=>desmTopo(dx0,dy0,dw0))}
  {const ccx=LOTS.praca[0]+66,ccy=LOTS.praca[1]+58;ovr('favela',ccx-28,ccy-33,56,42,ccy+8,()=>coretoTelhado(ccx,ccy))}
  window.FAVLAMPG=UPOST.map(([x,b])=>[x+1,b-20]);
  // postes de fiação: de madeira, finos, colados na parede, na emenda entre duas casas (dentro da área da casa, nada no chão de cimento); fios só na horizontal
  {const ca=Object.values(LOTS);
   const rows={};for(const c of HOUSES)(rows[c.y+c.h]=rows[c.y+c.h]||[]).push(c);
   for(const bot in rows){const row=rows[bot].sort((a,b)=>a.x-b.x),B=+bot;
     const poe=(x,tr)=>{if(!UPOSTM.some(p=>p[3]===bot&&Math.abs(p[0]-x)<34))UPOSTM.push([x,B-1,tr||hs(x,B)<.15?1:0,bot])};
     // pontas de cada trecho de casas coladas (de onde o fio atravessa rua, viela ou lote) e emendas ao longo do trecho
     for(let i=0;i<row.length;i++){const a=row[i],ant=row[i-1],prox=row[i+1];
       if((!ant||a.x-(ant.x+ant.w)>3)&&a.w>=24)poe(a.x+2);
       if((!prox||prox.x-(a.x+a.w)>3)&&a.w>=24)poe(a.x+a.w-3)}
     let alvo=96+Math.floor(hs(B,7)*50);
     while(alvo<W-70){let m=null,md=99;for(let i=0;i<row.length-1;i++){const a=row[i],b=row[i+1];if(b.x-(a.x+a.w)<=3){const d=Math.abs(a.x+a.w-alvo);if(d<md){md=d;m=a.x+a.w-1}}}
       if(m!==null&&md<45)poe(m);
       alvo+=100+Math.floor(hs(alvo,B)*50)}}
   UPOSTM.sort((a,b)=>a[3]-b[3]||a[0]-b[0]);
   const ar=[];for(let i=0;i<UPOSTM.length-1;i++){const a=UPOSTM[i],b=UPOSTM[i+1];if(a[3]!==b[3])continue;const d=b[0]-a[0];if(d>260)continue;
     const y=a[1]-23;if(ca.some(r=>y>=r[1]&&y<r[1]+r[3]&&r[0]<b[0]&&r[0]+r[2]>a[0]))continue;ar.push([i,i+1])}                   // não passa por cima de placa de estabelecimento
   WIRE={ar}}
}
function posteM(x,b,tr){R('#4e3622',x,b-24,2,25);R('#7a5a38',x,b-24,1,25);R('#3a281a',x+1,b-24,1,25);
  R('#4a3420',x-3,b-21,8,2);R('#6a4a2c',x-3,b-21,8,1);
  for(const k of [-3,0,4]){R('#c9ccd0',x+k,b-23,1,2)}
  if(tr){R('#6a6e74',x+2,b-16,6,8);R('#8a8e94',x+2,b-16,6,1);R('#4a4e54',x+2,b-10,6,1)}}
function poste(x,b){R('#00000040',x-1,b-1,4,2);R('#1e1e22',x,b-22,2,22);R('#2a2a30',x-2,b-24,6,2);R('#ffe9a0',x-1,b-23,4,2)}

// ---------------- casas ----------------
const PAREDE=['#c8785a','#d8b24a','#5a86a8','#7aa070','#c07890','#d8d0b8','#8a8a90','#b86a4a'];
const PORTAS=['#3a2a20','#2a4a6a','#6a2a2a','#2a5a3a','#8a6a2a','#4a4a52'];
function tijolo(x,y,w,h,s){
  R('#6a5a50',x,y,w,h);
  for(let yy=0,r=0;yy<h;yy+=4,r++)for(let xx=-(r%2)*4;xx<w;xx+=8){const c=['#a8523a','#9a4a34','#b05c40','#8a4230'][(hs(xx+s,yy)*4)|0],x0=Math.max(0,xx),x1=Math.min(w,xx+7);if(x1>x0)R(c,x+x0,y+yy,x1-x0,3)}
  if(hs(s,5)<.5){const px=(hs(s,2)*(w-12))|0,py=(hs(s,8)*Math.max(1,h-12))|0;R('#8a8a84',x+px,y+py,8,6);R('#a8a8a0',x+px,y+py,8,1)} // remendo de cimento
}
function janela(x,y,night,s){
  R('#2a2018',x-1,y-1,10,9);
  if(night&&hs(s,x)<.55){R('#e8c870',x,y,8,7);R('#fff0b0',x+1,y+1,3,2);R('#a87a30',x+4,y,1,7)}
  else{R('#3e5a72',x,y,8,7);R('#7a9ab0',x,y,8,2);R('#2a2018',x+4,y,1,7)}
  R('#5a5a62',x-1,y+7,10,1);R('#00000040',x,y+8,8,1);
}
function casa(c,night){
  const x=c.x,y=c.y,w=c.w,h=c.h,s=c.s;
  if(!vis(x-2,y-2,w+4,h+4))return;
  const rf=Math.round(h*.44),fy=y+rf,fh=h-rf,tipo=s%7,tel=s%3;
  R('#00000038',x+1,y+h,w,2);
  // parede (frente)
  const par=c.aluga?'#d8cdb0':PAREDE[(s>>3)%PAREDE.length];
  if(tipo<3&&!c.aluga)tijolo(x,fy,w,fh,s);
  else if(tipo===3&&!c.aluga){R('#6a4a2e',x,fy,w,fh);for(let k=0;k<w;k+=3)R(k%2?'#7a5a3a':'#5a3e26',x+k,fy,2,fh)}
  else{R(par,x,fy,w,fh);R(shd(par,.82),x,y+h-4,w,4);R(shd(par,1.12),x,fy,w,1);
    if(hs(s,9)<.5){R(shd(par,.7),x+2+(s%5),fy+3,5,3);R(shd(par,.7),x+w-9,fy+fh-9,4,3)}} // reboco caído
  R('#00000040',x+w-1,fy,1,fh);R('#00000026',x,fy,1,fh);
  // telhado: laje com caixa d'água, zinco ou telha
  if(tel===0){R('#8e8a80',x,y,w,rf);R('#a8a498',x,y,w,2);R('#6a665c',x,y+rf-2,w,2);R('#7a766c',x+2,y+3,w-4,1);
    if(s%2){const tx=x+3+(s%(Math.max(1,w-16))),ty2=y+4;R('#1f4a8a',tx,ty2,10,rf-6);R('#2f6ac0',tx,ty2,10,2);R('#5a9ae0',tx+1,ty2+1,3,1);R('#1a1a1e',tx+4,ty2+rf-6,2,1)}
    else{for(let k=3;k<w-3;k+=6)R('#4a3a30',x+k,y-0,1,2)}}
  else if(tel===1){R('#8a9096',x,y,w,rf);for(let k=0;k<w;k+=3)R(k%6?'#9aa0a6':'#7a8086',x+k,y,2,rf);R('#6a7076',x,y+rf-2,w,2);R('#5a5e64',x,y,w,1);
    for(let k=0;k<2;k++){const px=x+4+((hs(s,k+3)*(w-12))|0);R('#2a2a2e',px,y+3+k*3,5,3);R('#4a4a52',px,y+3+k*3,5,1)}} // pneus/pedras sobre o zinco
  else{R('#a8583a',x,y,w,rf);for(let k=0;k<rf;k+=3)R(k%6?'#b8683e':'#8a4630',x,y+k,w,1);R('#6a2e22',x,y+rf-2,w,2);R('#c87a4a',x,y,w,1)}
  if(s%5===1&&h>=46&&w>=30){ // puxadinho: um cômodo a mais por cima, de outra cor, com vergalhão à mostra
    const bw=Math.round(w*.5),bx=x+3+(s%Math.max(1,w-bw-6)),pc=PAREDE[(s>>5)%PAREDE.length];
    R('#00000040',bx+1,y+rf-3,bw,2);R(pc,bx,y+3,bw,rf-6);R(shd(pc,.8),bx,y+rf-6,bw,3);R('#8e8a80',bx-1,y+1,bw+2,3);R('#a8a498',bx-1,y+1,bw+2,1);
    R('#3e5a72',bx+3,y+6,5,4);R('#2a2018',bx+3,y+6,5,1);for(let k=0;k<3;k++)R('#5a3a2a',bx+bw-3-k*3,y-1,1,3);
  }
  if(hs(s,13)<.22){R('#c8c8c8',x+w-8,y+2,5,3);R('#8a8a90',x+w-7,y+3,3,1)} // antena parabólica
  // janelas
  const dx=x+3+((hs(s,2)*(w-14))|0);
  if(fh>=20){
    if(w>=36){const jx=dx<x+w/2?x+w-13:x+4;janela(jx,fy+4,night,s)}
    // porta 9x14
    R('#14110e',dx-1,y+h-15,11,15);R(PORTAS[(s>>2)%PORTAS.length],dx,y+h-14,9,14);R('#00000030',dx,y+h-14,9,2);R('#d8c070',dx+7,y+h-6,1,1);R('#6a665c',dx-2,y+h-1,13,1);
    if(night&&hs(s,21)<.5){g.globalAlpha=.3;R('#ffe9a0',dx-3,y+h,15,5);g.globalAlpha=1}
  }
  // varal na frente e pichação
  if(hs(s,17)<.35&&w>=32){const vy=fy+2;R('#4a4a4e',x+2,vy,w-4,1);for(let k=0;k<3;k++)R(['#c8322a','#e8e0d0','#2a62a8','#e8c14a'][(s+k)%4],x+5+k*8,vy+1,4,5)}
  if(hs(s,23)<.3){const gx=x+2+((hs(s,4)*(w-12))|0),gc=['#c82a8a','#2ac8c8','#e8c14a','#7a2ac8'][s%4],k2=s%3;
    if(k2===0){R(gc,gx,y+h-9,7,2);R(gc,gx+2,y+h-7,3,3)}else if(k2===1){R(gc,gx,y+h-8,2,5);R(gc,gx+2,y+h-6,3,1);R(gc,gx+5,y+h-8,2,5)}else{R(gc,gx,y+h-7,6,1);R(gc,gx+1,y+h-9,1,4);R(gc,gx+4,y+h-9,1,4)}}
  detalhes(c,night,x,y,w,h,s,rf,fy,fh,par,tipo,tel,dx);
  if(c.aluga&&!(window.favAlugada&&favAlugada(c.fid))){ // placa ALUGA-SE pendurada na frente (some quando o jogador aluga)
    R('#e8e0d0',x+w/2-14,fy+3,28,9);R('#c8322a',x+w/2-13,fy+4,26,7);g.font='6px Pixelify Sans,monospace';g.fillStyle='#fff';g.fillText('ALUGA-SE',x+w/2-12,fy+10,24)}
}


// detalhes de casa pobre (mesmas cores, só textura e objetos); tudo dentro do retângulo da casa
function detalhes(c,night,x,y,w,h,s,rf,fy,fh,par,tipo,tel,dx){
  const A=k=>hs(s,k),by=y+h;
  // --- parede: umidade escorrendo do telhado, bloco sem reboco, remendo de reboco, rodapé encardido
  for(let k=0;k<2+(A(51)*3|0);k++){const px=x+2+((A(52+k)*(w-6))|0),ln=4+((A(55+k)*Math.max(2,fh*.45))|0);for(let j=0;j<ln;j++)R('#00000020',px+(j%3===2?1:0),fy+j,2,1);R('#00000012',px-1,fy,4,2)}
  if(tipo>=3&&!c.aluga&&A(61)<.34&&w>=30){const bx=x+(A(62)<.5?0:w-9),bw=9,bh=Math.min(fh-6,12+((A(63)*8)|0)),btop=fy+(fh-bh)-2;
    R('#8c8c86',bx,btop,bw,bh);for(let r=0;r<bh;r+=4){R('#6c6c66',bx,btop+r,bw,1);R('#6c6c66',bx+((r/4|0)%2?3:6),btop+r,1,4)}R('#a8a8a0',bx,btop,bw,1)}   // bloco cinza aparecendo
  if(tipo>=3&&A(64)<.3&&w>=30){const px=x+2+((A(65)*(w-14))|0);R(shd(par,1.16),px,fy+2,10,4);R(shd(par,1.16),px+2,fy+6,6,2);R(shd(par,.8),px,fy+6,3,1)}   // remendo de reboco claro
  for(let k=1;k<w-1;k++)if(hs(k+s,3)<.45)R('#00000024',x+k,by-5-(hs(k,s)<.3?1:0),1,1+(hs(k*3,s)<.5?1:0));   // sujeira de chão subindo na parede
  // --- cano de descida e fios saindo do poste
  if(A(66)<.3){const cx=A(67)<.5?x+1:x+w-3;R('#6a6e74',cx,fy,2,fh-2);R('#8a8e94',cx,fy,1,fh-2);for(let j=6;j<fh-2;j+=12)R('#4a4e54',cx-1,fy+j,4,1)}
  // --- janela com grade ou cortina (mesma posição da janela de antes)
  if(fh>=20&&w>=36){const jx=dx<x+w/2?x+w-13:x+4,jy=fy+4,m=A(71);
    if(m<.5){for(let k=1;k<8;k+=2)R('#16161a',jx+k,jy,1,7);R('#16161a',jx,jy+3,8,1)}                      // grade de ferro
    else if(m<.8){const cc=['#c8322a','#e8e0d0','#2a62a8','#e8c14a','#c07890'][(A(72)*5)|0];R(cc,jx+1,jy,3,5);R(shd(cc,.8),jx+1,jy+4,3,1);R(cc,jx+5,jy,2,4)}  // cortina
    else{for(let k=0;k<7;k+=2)R('#6a4a2e',jx,jy+k,8,1)}                                                      // tábuas
    if(A(73)<.4){R('#8a4a2e',jx+1,jy+7,3,2);R('#3a7a3a',jx+1,jy+6,3,1);R('#d8c070',jx+2,jy+5,1,1)}          // vaso na janela
  }
  // --- porta: moldura, soleira e cadeado
  R(shd(PORTAS[(s>>2)%PORTAS.length],1.3),dx,by-14,9,1);R('#8a867a',dx-1,by-2,11,1);if(A(74)<.35){R('#2a2a30',dx+6,by-8,2,2);R('#c8a050',dx+7,by-7,1,1)}
  // --- medidor de luz com fios, ou ar-condicionado
  const mx=dx+12+5<=x+w-1?dx+12:dx-7;
  if(mx>=x+1&&mx+5<=x+w-1&&A(75)<.4){R('#4a4e54',mx,by-20,6,7);R('#c8d0d8',mx+1,by-19,4,4);R('#1a1a1e',mx+2,by-18,2,2);R('#d84a30',mx+4,by-16,1,1);R('#1a1a1e',mx+2,by-13,1,0);
    R('#14141a',mx+3,y+rf,1,by-20-(y+rf));R('#14141a',mx+3,by-21,1,1)}
  else if(w>=40&&A(76)<.35){const ax=dx<x+w/2?x+w-13:x+4;R('#e8eaec',ax,by-24,10,5);R('#b8bcc0',ax,by-20,10,1);R('#8a8e94',ax+1,by-23,8,1);R('#00000025',ax+3,by-18,1,3)}
  // --- coisas na frente: botijão, balde, caixote
  if(w>=28){const q=A(81);
    if(q<.25){const bx=x+w-9;R('#00000030',bx,by-1,6,1);R('#2f6ac0',bx,by-9,5,8);R('#5a9ae0',bx,by-9,5,2);R('#1a3a70',bx+1,by-10,3,1)}      // botijão de gás
    else if(q<.45){const bx=x+2;R('#2a62a8',bx,by-5,5,4);R('#5a9ae0',bx,by-5,5,1);R('#1a3a70',bx,by-2,5,1)}                                  // balde
    else if(q<.6){const bx=x+w-10;R('#8a6a3e',bx,by-7,8,6);R('#a8844e',bx,by-7,8,1);R('#5a3e22',bx,by-4,8,1)}                              // caixote
  }
  // --- telhado: mais desgaste (mesma cor de base)
  if(tel===0){ // laje: mancha de chuva, vergalhão e antena
    for(let k=0;k<3;k++){const px=x+2+((A(91+k)*(w-6))|0);R('#6a665c',px,y+2,1,rf-4);R('#7a766c',px+1,y+3,1,rf-6)}
    if(A(94)<.5){const ax=x+w-9;R('#3a3a40',ax+2,y+1,1,rf-3);R('#3a3a40',ax,y+2,5,1);R('#3a3a40',ax+1,y+4,3,1)}}
  else if(tel===1){ // zinco: ferrugem e chapa trocada
    for(let k=0;k<3;k++){const px=x+3+((A(95+k)*(w-10))|0),py=y+2+((A(98+k)*Math.max(1,rf-6))|0);R('#8a5a3a',px,py,3,2);R('#a8704a',px,py,2,1)}
    if(A(101)<.5){const px=x+4+((A(102)*(w-18))|0);R('#b8bec4',px,y+2,10,Math.max(3,rf-6));R('#6a7076',px,y+2,10,1);R('#6a7076',px,y+rf-5,10,1)}}
  else{ // telha: falhas e telha nova
    for(let k=0;k<2;k++){const px=x+3+((A(103+k)*(w-10))|0),py=y+2+((A(105+k)*Math.max(1,rf-6))|0);R('#2a1a14',px,py,4,2);R('#6a2e22',px,py+2,4,1)}
    if(A(107)<.5){const px=x+4+((A(108)*(w-16))|0);R('#c8683a',px,y+3,8,3);R('#e08a50',px,y+3,8,1)}}
  // --- à noite, luz quente do medidor e da porta fica por conta do restante
}
// ---------------- placas e lotes ----------------
function texto(txt,x,y,w,cor,px){g.font=(px||6)+'px Pixelify Sans,monospace';g.fillStyle=cor;g.fillText(txt,x,y,w)}
function toldo(x,y,w,c1,c2){for(let k=0;k<w;k+=6){R(c1,x+k,y,3,5);R(c2,x+k+3,y,3,5)}R('#00000040',x,y+5,w,2)}
function garagem(x,y,w,h,paredes){R(paredes,x,y,w,h);R('#00000040',x,y+h-3,w,3)}
function caixaFeira(x,y,c1,c2,c3){ // caixote de feira com frutas (mesmo desenho do mercadinho da roça)
  R('#00000030',x,y+8,16,2);R('#6a4a2c',x,y+3,16,6);R('#8a6a42',x,y+3,16,1);R('#4a3220',x,y+6,16,1);
  for(let i=0;i<4;i++){R(i%2?c2:c1,x+1+i*4,y,4,4);R(c3,x+2+i*4,y,1,1)}
}
function lotMercado(r,night){const [x,y,w,h]=r,bot=y+h,kn=typeof luzNoite==='function'?luzNoite():0,t0=typeof t==='number'?t:0; // Esquina da Carne (açougue de esquina)
  R('#00000038',x+w,y+8,3,h-6);R('#00000038',x+3,bot,w,3);
  // telhado de zinco remendado, caixa d'água, pneu e pedras
  R('#2a1a10',x,y,w,17);
  for(let k=0;k<w;k+=3)R(k%6?'#9aa0a6':'#8a9096',x+k,y+1,2,14);
  R('#b8bec4',x,y+1,w,1);R('#6a7076',x,y+13,w,2);R('#3a3e44',x,y+15,w,2);
  for(const [px,py] of [[x+12,y+4],[x+30,y+8],[x+54,y+3],[x+66,y+9]]){R('#8a5a3a',px,py,5,3);R('#a8704a',px,py,3,1)}
  R('#b8bec4',x+38,y+3,12,8);R('#6a7076',x+38,y+3,12,1);R('#6a7076',x+38,y+10,12,1);
  R('#14141a',x+5,y+6,7,6);R('#3a3a44',x+7,y+8,3,2);R('#7a766c',x+60,y+5,5,3);R('#8a867a',x+60,y+5,5,1);
  R('#1f4a8a',x+80,y+2,15,12);R('#2f6ac0',x+80,y+2,15,2);R('#5a9ae0',x+82,y+4,4,1);R('#14305a',x+80,y+12,15,2);R('#1a1a1e',x+86,y+14,2,2);
  // parede: tijolo à mostra, com um trecho rebocado e pintado de azul desbotado
  tijolo(x,y+17,w,h-17,41);R('#3a2a22',x,y+17,w,1);
  R('#5a86a8',x,y+34,12,h-34-8);R('#6a96b8',x,y+34,12,1);R('#4a7690',x,y+44,12,1);R('#3a6280',x+3,y+52,5,2);R('#7aa6c4',x+2,y+38,3,1);       // reboco azul desbotado
  R('#8a867a',x+w-12,y+24,12,9);R('#6a665c',x+w-12,y+24,12,1);                                                                          // remendo de cimento
  R('#00000030',x+2,y+19,1,8);R('#00000030',x+50,y+19,1,6);
  // letreiro pintado à mão, vermelho gasto
  R('#2a1a10',x+5,y+19,w-10,14);R('#8a2a22',x+6,y+20,w-12,12);R('#a8382c',x+6,y+20,w-12,1);R('#5a1812',x+6,y+31,w-12,1);
  g.font='7px Pixelify Sans,monospace';g.fillStyle='#ece0c8';g.textAlign='center';g.fillText('ESQUINA DA CARNE',x+w/2,y+29,w-20);g.textAlign='left';
  for(const px of [x+14,x+42,x+63,x+88]){R('#8a2a22',px,y+31,1,3);R('#a8382c',px,y+31,1,1)}                                               // tinta escorrida
  // lona azul esticada com corda e remendo, no lugar de toldo
  const ay=y+34;R('#00000038',x+14,ay+11,w-18,3);
  R('#2a4a78',x+14,ay,w-18,9);R('#3a5a8a',x+14,ay,w-18,2);R('#223a60',x+14,ay+7,w-18,2);
  for(let k=16;k<w-6;k+=11){R('#223a60',x+k,ay+2,1,6)}
  R('#1a1a1e',x+52,ay+2,10,5);R('#2a2a30',x+52,ay+2,10,1);R('#8a6a50',x+30,ay+3,6,3);
  for(let k=16;k<w-6;k+=11)R('#c8b890',x+k,ay+8,1,2);                                                                                  // cordinhas
  R('#4a3420',x+13,ay+9,2,bot-ay-9-8);R('#4a3420',x+w-6,ay+9,2,bot-ay-9-8);
  // balcão aberto: ganchos com carne pendurada, bancada de azulejo e balança
  R('#2a1a10',x+14,y+46,62,17);R('#1a1210',x+15,y+47,60,15);R('#8a8e94',x+15,y+48,60,1);
  for(let k=0;k<60;k+=7){R('#8a8e94',x+19+k,y+48,1,3);const big=(k/7|0)%3;R('#a82a2a',x+17+k,y+51,5,big===1?5:9);R('#c8423a',x+17+k,y+51,2,big===1?5:9);R('#e8c8b0',x+21+k,y+51,1,big===1?5:9);if(big===1){R('#8a8e94',x+19+k,y+56,1,3);R('#7a3a2e',x+17+k,y+59,5,3)}}
  R('#e8e4dc',x+15,y+62,60,3);R('#c8c4bc',x+15,y+64,60,1);R('#6a4a2c',x+13,y+63,64,2);R('#8a6a3e',x+13,y+63,64,1);
  for(let k=0;k<5;k++){R('#c8423a',x+18+k*10,y+59,7,3);R('#e8a090',x+18+k*10,y+59,7,1)}                                                  // cortes na bancada
  R('#8a8e94',x+64,y+57,8,6);R('#2a2a30',x+66,y+58,4,2);R('#c8c8d0',x+65,y+62,6,1);                                                    // balança
  // à direita do balcão: caixa de isopor com gelo, botijão e quadro de preços
  R('#00000030',x+78,bot-2,14,2);R('#e8e8e2',x+78,bot-12,14,10);R('#c8c8c0',x+78,bot-12,14,2);R('#2a62a8',x+80,bot-8,5,1);R('#9ac8f0',x+86,bot-9,3,2);
  R('#2a2a2e',x+w-8,y+36,7,10);R('#f0f0e8',x+w-7,y+38,5,1);R('#f0f0e8',x+w-7,y+41,4,1);R('#e87a6a',x+w-7,y+44,5,1);
  // porta de ferro verde-escuro (mesma posição de antes)
  const dx=x+w-22;R('#14110e',dx-1,bot-16,13,16);R('#3a4a42',dx,bot-15,11,15);R('#4a5a52',dx,bot-15,11,1);R('#2a3830',dx+5,bot-15,1,15);
  R('#14110e',dx+2,bot-12,7,4);R('#6a7a82',dx+3,bot-11,5,2);R('#c8a050',dx+8,bot-6,1,2);R('#8a8478',dx-2,bot-2,15,2);R('#a8a296',dx-2,bot-2,15,1);
  R('#2a2a30',dx+13,y+44,1,3);R('#2a2a30',dx+11,y+47,5,5);R(night?'#ffe08a':'#c8b070',dx+12,y+48,3,3);
  // lá fora: churrasqueira de tambor com brasa, cadeira de plástico e engradado
  R('#00000030',x+16,bot-3,16,2);R('#3a3e44',x+17,bot-14,14,12);R('#5a5e64',x+17,bot-14,14,2);R('#14141a',x+19,bot-12,10,2);R(night?'#ff7a2a':'#c84a22',x+20,bot-12,8,1);R('#2a2a30',x+18,bot-3,2,3);R('#2a2a30',x+28,bot-3,2,3);
  R('#00000030',x+38,bot-2,10,2);R('#e8e0d0',x+39,bot-14,8,2);R('#e8e0d0',x+39,bot-12,2,8);R('#d8d0c0',x+41,bot-8,6,2);R('#e8e0d0',x+45,bot-8,2,6);
  R('#c8a030',x+52,bot-8,7,6);R('#e8c040',x+52,bot-8,7,1);R('#2a4a2a',x+53,bot-11,1,3);R('#2a4a2a',x+56,bot-11,1,3);
  R('#6a665c',x,bot-1,w,1);
  // pichação rosa no tijolo
  R('#c82a8a',x+3,y+62,5,1);R('#c82a8a',x+4,y+60,1,5);R('#c82a8a',x+6,y+62,2,1);
  if(night){g.globalAlpha=.28;R('#ffd8a0',x+14,bot-2,64,8);g.globalAlpha=.4;R('#ff7a2a',x+14,bot-17,20,10);g.globalAlpha=.3;R('#ffe9a0',x+w/2-4,ay,9,6);g.globalAlpha=1}
  if(!night||kn<.15){g.globalAlpha=.25;for(let i=0;i<3;i++)R('#c8c8c8',x+22+Math.round(Math.sin(t0*2+i*2)*2),bot-18-i*4-Math.floor((t0*6+i*3)%4),2,2);g.globalAlpha=1} // fumaça da brasa
}
function lotBoteco(r,night){const [x,y,w,h]=r,bot=y+h,t0=typeof t==='number'?t:0; // Boteco do Zé: entrada larga e aberta (sem porta), balcão e garrafas à vista lá dentro
  R('#00000038',x+w,y+8,3,h-6);R('#00000038',x+3,bot,w,3);
  // laje com platibanda, caixa d'água cinza e antena
  R('#5a564e',x,y+7,w,5);R('#8a867a',x,y+4,w,4);R('#a8a496',x,y+4,w,1);R('#3a362e',x,y+11,w,1);
  for(const px of [x+2,x+104]){R('#7a4a2a',px,y,1,5);R('#9a5a32',px,y,1,1)}
  R('#7a8088',x+10,y-2,15,9);R('#9aa0a8',x+10,y-2,15,2);R('#5a6068',x+10,y+5,15,2);R('#4a5058',x+16,y+7,3,3);R('#b8bec6',x+12,y,3,1);
  R('#3a3e44',x+76,y-8,1,13);R('#3a3e44',x+72,y-6,9,1);R('#3a3e44',x+73,y-3,7,1);R('#3a3e44',x+74,y,5,1);
  R('#2a2a30',x+50,y+1,10,3);R('#4a4a52',x+50,y+1,10,1);
  // parede: reboco azul-petróleo desbotado
  R('#5f8f8a',x,y+12,w,h-12);R('#78a8a0',x,y+12,w,3);R('#4a766f',x,y+15,w,1);R('#3f5f5a',x,bot-7,w,7);R('#2a4642',x,bot-7,w,1);
  for(const [px,py,pw,ph] of [[x+3,y+58,10,6],[x+90,y+52,12,8],[x+94,y+17,8,9]]){R('#cfc5a4',px,py,pw,ph);R('#b8ae8e',px,py+ph-1,pw,1)}
  tijolo(x+4,y+60,6,4,21);tijolo(x+92,y+54,6,5,5);
  R('#00000026',x+8,y+34,1,8);R('#00000026',x+100,y+34,1,7);
  // nome pintado à mão na parede, com caneca de chope
  {const bx=x+8,by=y+15;R('#2a1a10',bx,by,13,13);R('#f0c838',bx+1,by+2,9,10);R('#f8dc60',bx+1,by+2,2,10);R('#c89a18',bx+8,by+2,2,10);R('#f4f4ec',bx+1,by,9,3);R('#f4f4ec',bx+3,by-1,5,1);R('#2a1a10',bx+10,by+4,3,6);R('#f0c838',bx+11,by+5,1,4)}
  g.textAlign='center';g.font='10px Pixelify Sans,monospace';g.fillStyle='#1a2a28';g.fillText('BOTECO DO ZÉ',x+66,y+26,78);g.fillStyle='#f4d848';g.fillText('BOTECO DO ZÉ',x+65,y+25,78);g.textAlign='left';
  for(const px of [x+34,x+58,x+84]){R('#f4d848',px,y+27,1,3);R('#d8b830',px,y+29,1,1)}
  // cardápio pintado na parede da esquerda
  R('#e8e0c8',x+4,y+38,16,20);R('#c8bea0',x+4,y+38,16,1);R('#b8321f',x+6,y+40,12,2);
  for(let k=0;k<4;k++){R('#3a3020',x+6,y+44+k*3,8,1);R('#3a3020',x+16,y+44+k*3,2,1)}
  // lampião e janelinha de grade na parede da direita
  R('#1a1a1e',x+90,y+36,12,10);R(night?'#ffb050':'#2a3a40',x+91,y+37,10,8);for(let k=0;k<10;k+=3)R('#1a1a1e',x+91+k,y+37,1,8);R('#8a867a',x+89,y+46,14,1);
  R('#2a2a30',x+w-5,y+50,1,3);R('#2a2a30',x+w-7,y+53,5,5);R(night?'#ffe08a':'#c8b070',x+w-6,y+54,3,3);
  // entrada larga e aberta: rolo da porta de enrolar recolhido no alto
  const ex=x+24,ew=62,ey=y+32;
  R('#14100c',ex-2,ey-2,ew+4,bot-ey);R('#2a1a14',ex,ey+4,ew,bot-ey-6);
  R('#8a8e94',ex-1,ey-1,ew+2,5);R('#b8bcc2',ex-1,ey-1,ew+2,1);R('#5a5e64',ex-1,ey+3,ew+2,1);for(let k=0;k<ew;k+=6)R('#6a6e74',ex+k,ey,1,3);
  // lá dentro: parede do fundo, prateleira de garrafas, balcão, geladeira e lâmpada
  R('#4a3022',ex,ey+4,ew,16);R('#5a3a28',ex,ey+4,ew,1);
  R('#8a6a42',ex+14,ey+11,38,1);R('#8a6a42',ex+14,ey+18,38,1);
  for(let q=0;q<9;q++){const c=['#7a4a1a','#3a8a3a','#e8e0c0','#c8423a','#3a8fc0','#d8a840'][q%6];R(c,ex+15+q*4,ey+6,3,5);R('#ffffff50',ex+15+q*4,ey+6,1,3);R(c,ex+15+q*4,ey+13,3,5);R('#ffffff50',ex+15+q*4,ey+13,1,3)}
  R('#9ab8c8',ex+3,ey+7,9,17);R('#c8dce6',ex+3,ey+7,9,2);R('#3a6a8a',ex+4,ey+11,7,11);for(let q=0;q<3;q++){R('#d8c850',ex+5,ey+12+q*3,5,1)}
  R('#c8423a',ex+54,ey+14,6,5);R('#e8b82a',ex+54,ey+19,6,5);R('#c8423a',ex+54,ey+24,6,4);                                       // engradados
  R('#5a3a20',ex+12,ey+22,44,8);R('#8a5a30',ex+12,ey+20,44,3);R('#a87a42',ex+12,ey+20,44,1);R('#3a2414',ex+12,ey+29,44,1);
  R('#f0f0e8',ex+22,ey+17,3,3);R('#d8a840',ex+30,ey+17,3,3);R('#e8e0c0',ex+42,ey+16,2,4);                                         // copos e garrafa no balcão
  R('#1a1a1e',ex+30,ey+4,1,5);R('#ffe9a0',ex+29,ey+8,3,3);
  R(night?'#8a6a48':'#6a4a32',ex,bot-12,ew,8);R('#3a2a1e',ex,bot-12,ew,1);                                                       // piso do bar
  // sombra de dentro (mais forte de dia, para a luz de dentro aparecer)
  g.globalAlpha=night?.12:.34;R('#0a0604',ex,ey+4,ew,bot-ey-6);g.globalAlpha=1;
  g.globalAlpha=night?.5:.2;R('#ffe9a0',ex+24,ey+6,16,12);g.globalAlpha=1;
  R('#3a2414',ex-2,ey-2,2,bot-ey);R('#3a2414',ex+ew,ey-2,2,bot-ey);
  // soleira de cimento claro, continuando para a calçada
  R('#a8a296',ex-4,bot-5,ew+8,5);R('#c4beb0',ex-4,bot-5,ew+8,1);R('#7a766c',ex-4,bot-1,ew+8,1);R('#8a867a',ex-4,bot-5,1,5);R('#8a867a',ex+ew+3,bot-5,1,5);
  R('#6a665c',x,bot-1,w,1);
  if(night){g.globalAlpha=.34;R('#ffd8a0',ex-4,bot,ew+8,8);g.globalAlpha=.2;R('#ffd8a0',ex-8,bot+8,ew+16,6);g.globalAlpha=.3;R('#ffe9a0',x+w-16,bot,14,6);g.globalAlpha=1}
}
function lotHamb(r,night){const [x,y,w,h]=r,bot=y+h; // Hamburgueria da Tia Vera
  R('#00000038',x+w,y+8,3,h-6);R('#00000038',x+3,bot,w,3);
  // telhado de zinco com ferrugem, caixa d'água azul e antena parabólica
  R('#2a1a10',x,y,w,17);
  for(let k=0;k<w;k+=3)R(k%6?'#9aa0a6':'#8a9096',x+k,y+1,2,14);
  R('#b8bec4',x,y+1,w,1);R('#6a7076',x,y+13,w,2);R('#3a3e44',x,y+15,w,2);
  for(const [px,py] of [[x+44,y+4],[x+60,y+9],[x+24,y+10],[x+86,y+3]]){R('#8a5a3a',px,py,5,3);R('#a8704a',px,py,3,1)}
  R('#1f4a8a',x+6,y+2,16,12);R('#2f6ac0',x+6,y+2,16,2);R('#5a9ae0',x+8,y+4,4,1);R('#14305a',x+6,y+12,16,2);R('#1a1a1e',x+13,y+14,2,2);
  R('#3a3e44',x+82,y+9,2,5);R('#d8dce0',x+78,y+3,10,8);R('#f4f6f8',x+79,y+4,7,5);R('#8a8e94',x+80,y+5,4,3);R('#3a3e44',x+83,y+3,1,1);
  R('#14141a',x+40,y+6,8,5);R('#3a3a44',x+42,y+8,4,1);
  // parede de tijolo
  tijolo(x,y+17,w,h-17,53);R('#3a2a22',x,y+17,w,1);
  R('#00000030',x+2,y+19,1,8);R('#00000030',x+100,y+19,1,6);
  // letreiro: hambúrguer + nome
  R('#2a1a10',x+4,y+19,w-8,16);R('#7a2018',x+5,y+20,w-10,14);R('#e8a82a',x+5,y+20,w-10,1);R('#e8a82a',x+5,y+33,w-10,1);R('#5a1410',x+5,y+32,w-10,1);
  {const bx=x+9,by=y+22;R('#b8681e',bx+1,by,10,1);R('#d8883a',bx,by+1,12,3);R('#f0a850',bx+1,by+1,5,1);R('#f8e8b0',bx+3,by+2,1,1);R('#f8e8b0',bx+6,by+1,1,1);R('#f8e8b0',bx+8,by+3,1,1);
   R('#4a9a3a',bx,by+4,12,1);R('#e8c14a',bx+1,by+5,10,1);R('#5a2c14',bx,by+6,12,2);R('#3a1c0c',bx,by+7,12,1);R('#c8782a',bx,by+8,12,2);R('#a8601a',bx,by+9,12,1)}
  g.textAlign='center';texto('HAMBURGUERIA DA',x+63,y+26,w-30,'#fff',6);texto('TIA VERA',x+63,y+32,w-30,'#ffe080',6);g.textAlign='left';
  // toldo listrado vermelho e amarelo
  const ay=y+36;R('#00000038',x+3,ay+10,w-6,3);
  for(let i=0;i<w-4;i+=6){R('#c8301f',x+2+i,ay,3,8);R('#e8b82a',x+5+i,ay,3,8);R('#8a2014',x+2+i,ay+7,3,2);R('#b88a1a',x+5+i,ay+7,3,2)}
  R('#7a1a10',x+2,ay,w-4,1);R('#e85a3a',x+2,ay+1,w-4,1);
  R('#4a3420',x+3,ay+9,2,bot-ay-9-8);R('#4a3420',x+w-6,ay+9,2,bot-ay-9-8);
  // janela de atendimento: chapa de hambúrguer, estufa e geladeira de bebida
  R('#2a1a10',x+6,y+46,58,17);R('#1a1210',x+7,y+47,56,15);
  R(night?'#ffd070':'#c8a458',x+8,y+47,54,1);
  R('#8a8e94',x+34,y+51,20,10);R('#c8cdd2',x+34,y+51,20,1);R('#e8a030',x+36,y+54,4,3);R('#d88a28',x+42,y+54,4,3);R('#e8a030',x+48,y+54,4,3);R('#6a3a18',x+36,y+53,4,1);R('#6a3a18',x+42,y+53,4,1);R('#6a3a18',x+48,y+53,4,1);R('#4a4e54',x+34,y+59,20,2);
  R('#2a5a8a',x+56,y+49,6,12);R('#8ac4e8',x+57,y+50,4,9);R('#4a9a3a',x+57,y+52,1,3);R('#d8c850',x+59,y+52,1,3);R('#d85a4a',x+60,y+55,1,3);
  R('#c8301f',x+10,y+54,3,6);R('#e8a82a',x+14,y+54,3,6);R('#8a2014',x+10,y+54,3,1);R('#a87a1a',x+14,y+54,3,1); // ketchup e mostarda
  R('#3a3e44',x+20,y+52,9,8);R('#6a3a1a',x+22,y+54,5,3);R('#8a8e94',x+20,y+52,9,1);                      // chapa
  R('#8a8e94',x+4,y+62,62,2);R('#c8cdd2',x+4,y+62,62,1);R('#4a4e54',x+4,y+64,62,1);
  // quadro-negro do cardápio
  R('#2a1a10',x+68,y+46,12,15);R('#22282a',x+69,y+47,10,13);R('#d8d8d0',x+71,y+49,6,1);R('#d8d8d0',x+71,y+52,7,1);R('#d8d8d0',x+71,y+55,5,1);R('#d8d8d0',x+71,y+58,6,1);
  // caixas de cerveja ao lado da porta
  R('#00000030',x+73,bot-2,12,2);R('#b83a2a',x+73,bot-10,11,4);R('#d85a42',x+73,bot-10,11,1);R('#8a2a1e',x+75,bot-8,7,1);R('#b83a2a',x+73,bot-6,11,4);R('#d85a42',x+73,bot-6,11,1);R('#8a2a1e',x+75,bot-4,7,1);
  // porta preta de ferro com grade
  const dx=x+w-22;R('#14110e',dx-1,bot-16,13,16);R('#2a2a30',dx,bot-15,11,15);R('#3a3a42',dx,bot-15,11,1);
  for(let k=1;k<11;k+=2)R('#1a1a1e',dx+k,bot-14,1,9);R('#c8a050',dx+8,bot-6,1,2);R('#8a8478',dx-2,bot-2,15,2);R('#a8a296',dx-2,bot-2,15,1);
  // lampiões ao lado da porta e na ponta do toldo
  R('#2a2a30',dx+13,y+44,1,3);R('#2a2a30',dx+11,y+47,5,5);R(night?'#ffe08a':'#c8b070',dx+12,y+48,3,3);
  R('#2a2a30',x+3,ay+9,1,3);R('#2a2a30',x+1,ay+12,5,5);R(night?'#ffe08a':'#c8b070',x+2,ay+13,3,3);
  // mesas e cadeiras amarelas de plástico, com molhos
  for(const mx of [x+10,x+38]){
    R('#00000030',mx,bot-2,22,2);
    R('#e8c030',mx+6,bot-9,10,2);R('#f8d848',mx+6,bot-9,10,1);R('#b8901a',mx+8,bot-7,1,5);R('#b8901a',mx+13,bot-7,1,5);
    R('#c8301f',mx+8,bot-13,2,4);R('#e8b82a',mx+12,bot-13,2,4);R('#f0f0e8',mx+8,bot-14,2,1);R('#f0f0e8',mx+12,bot-14,2,1);
    for(const cx of [mx,mx+17]){R('#e8c030',cx+1,bot-10,3,5);R('#f8d848',cx+1,bot-10,3,1);R('#e8c030',cx,bot-6,5,2);R('#b8901a',cx+1,bot-4,1,3);R('#b8901a',cx+3,bot-4,1,3)}}
  R('#6a665c',x,bot-1,w,1);
  if(night){g.globalAlpha=.3;R('#ffd8a0',x+6,bot-2,60,8);g.globalAlpha=.4;R('#ffe9a0',x+10,y+47,50,14);g.globalAlpha=.3;R('#ffe9a0',x+w-16,bot,16,6);g.globalAlpha=1}
}
function lotBorracharia(r,night){const [x,y,w,h]=r;
  R('#00000038',x+1,y+h,w,2);R('#8a8a90',x,y+8,w,h-8);tijolo(x,y+8,12,h-8,7);R('#5a5a62',x,y,w,10);R('#7a7a84',x,y,w,2);
  R('#e8c14a',x+8,y+2,w-16,7);texto('BORRACHARIA',x+10,y+8,w-20,'#14110e',6);
  R('#1a1410',x+14,y+22,w-26,h-22);R('#2a2420',x+14,y+22,w-26,3); // portão de enrolar aberto
  for(const [tx,ty] of [[x+16,y+h-6],[x+16,y+h-12],[x+w-18,y+h-6],[x+22,y+h-6],[x+w-18,y+h-12]]){R('#14141a',tx,ty,8,6);R('#3a3a44',tx+2,ty+2,4,2)}
  R('#6a665c',x,y+h-1,w,1)}
function lotBailao(r,night){if(window.bailaoFachada)return window.bailaoFachada(r,night);lotBorracharia(r,night)} // Bailão (bailao.js) no lugar da borracharia
function lotLava(r,night){const [x,y,w,h]=r,bot=y+h,t0=typeof t==='number'?t:0; // Lava-jato: pintura azul desbotada, infiltração e desgaste
  const al=(c,a,rx,ry,rw,rh)=>{g.globalAlpha=a;R(c,rx,ry,rw,rh);g.globalAlpha=1};
  R('#00000038',x+w,y+8,3,h-6);R('#00000038',x+3,bot,w,3);
  // telhado de zinco com ferrugem, caixa d'água e calha
  R('#2a1a10',x,y,w,13);
  for(let k=0;k<w;k+=3)R(k%6?'#8f99a3':'#7f8993',x+k,y+1,2,10);
  R('#b0bac4',x,y+1,w,1);R('#5a646e',x+0,y+10,w,2);R('#2e343a',x,y+12,w,1);
  for(const [px,py,pw] of [[x+30,y+3,6],[x+48,y+6,5],[x+12,y+5,4]]){R('#8a5a3a',px,py,pw,3);R('#a8704a',px,py,pw-2,1)}
  R('#1f4a8a',x+w-20,y+1,14,9);R('#2f6ac0',x+w-20,y+1,14,2);R('#14305a',x+w-20,y+9,14,2);R('#5a9ae0',x+w-18,y+3,3,1);R('#8a5a38',x+w-12,y+11,2,3);
  // parede: azul desbotado em faixas (sol em cima, umidade embaixo)
  R('#7a98ba',x,y+13,w,9);R('#6088b4',x,y+22,w,16);R('#4f739e',x,y+38,w,h-38);
  R('#2c4468',x,y+13,w,1);R('#92aecb',x,y+14,w,1);
  // reboco caído: o tijolo aparece nos buracos da tinta
  for(const [dx,dy,ww,hh] of [[2,24,13,10],[w-17,17,12,9],[w-14,40,10,8]]){
    R('#2c4468',x+dx-1,y+dy-1,ww+2,hh+2);tijolo(x+dx,y+dy,ww,hh,dx*7+dy);R('#d4cdb8',x+dx,y+dy,ww,2);R('#bdb59e',x+dx+ww-3,y+dy,3,hh)}
  // letreiro pintado à mão num painel escuro, com gotas e carro
  R('#14233a',x+8,y+15,w-16,12);R('#2f5a92',x+9,y+16,w-18,10);R('#5a86bc',x+9,y+16,w-18,1);R('#1c3a62',x+9,y+25,w-18,1);
  g.textAlign='center';texto('LAVA-JATO',x+w/2,y+24,w-30,'#f4f8ff',7);g.textAlign='left';
  R('#9ac8f0',x+12,y+18,2,3);R('#9ac8f0',x+11,y+20,4,3);R('#e8c14a',x+w-15,y+19,5,2);R('#e8c14a',x+w-16,y+21,7,3);R('#14233a',x+w-15,y+23,2,2);R('#14233a',x+w-11,y+23,2,2);
  R('#2c4468',x+8,y+27,w-16,1);
  // infiltração: mancha escura sob a calha e riscos descendo
  al('#1f3a5c',.30,x+1,y+14,w-2,2);
  for(const [dx,len,wd] of [[4,16,3],[16,8,2],[30,22,3],[w-26,12,3],[w-9,26,3],[w-4,10,2]]){al('#1f3a5c',.20,x+dx-1,y+14,wd+2,len);al('#1f3a5c',.34,x+dx,y+14,wd,len)}
  al('#1f3a5c',.20,x+20,y+30,16,8);al('#1f3a5c',.16,x+w-26,y+32,14,6);
  // umidade subindo do chão em degraus, com borda de sal
  al('#223c60',.38,x,bot-9,w,9);
  for(const [dx,ww,hh] of [[0,9,8],[13,6,5],[w-24,10,7],[w-12,12,10]]){al('#223c60',.30,x+dx,bot-9-hh,ww,hh);al('#d4e0ea',.30,x+dx,bot-9-hh,ww,1)}
  // janela com grade e cortina desbotada
  R('#14233a',x+4,y+30,14,13);R('#1a1210',x+5,y+31,12,11);R('#5a86bc',x+5,y+31,6,11);R('#3a5a82',x+11,y+31,6,11);
  for(let k=0;k<4;k++)R('#2a2a30',x+6+k*3,y+31,1,11);R('#2a2a30',x+5,y+36,12,1);R('#8a8e94',x+3,y+43,16,2);R('#aab0b6',x+3,y+43,16,1);
  // vão do box: portão de enrolar levantado, escuro por dentro, com a traseira de um carro na espuma
  const bx=x+24,bw=w-48,by=y+29;
  R('#14110e',bx-2,by-2,bw+4,bot-by+2);R('#0c1016',bx,by,bw,bot-by);
  for(let k=0;k<bw;k+=3)R(k%6?'#8f99a3':'#7f8993',bx+k,by,2,4);R('#5a646e',bx,by+4,bw,1);
  R('#7a4a2e',bx-2,by-2,2,bot-by+2);R('#7a4a2e',bx+bw,by-2,2,bot-by+2);al('#c88a50',.5,bx-2,by+4,2,5);
  R('#4a5a3a',bx+3,by+10,bw-6,8);R('#5a6e48',bx+3,by+10,bw-6,2);R('#1c2a30',bx+5,by+12,bw-10,4);R('#c8301f',bx+4,by+13,3,3);R('#c8301f',bx+bw-7,by+13,3,3);R('#16161a',bx+5,by+18,6,2);R('#16161a',bx+bw-11,by+18,6,2);
  al('#f4f8ff',.9,bx+8,by+9,6,3);al('#f4f8ff',.9,bx+17,by+8,8,3);al('#c8dcf0',.8,bx+11,by+11,10,2); // espuma
  R('#9ac8f0',bx+2,by+5,1,5);if(Math.floor(t0*2)%2)R('#9ac8f0',bx+2,by+10,1,2); // mangueira pingando
  // pneus empilhados, balde com esponja e cavalete de preços
  R('#00000030',x+1,bot-1,22,2);R('#14141a',x+2,bot-9,9,4);R('#14141a',x+3,bot-5,9,4);R('#3a3a44',x+4,bot-8,5,1);R('#3a3a44',x+5,bot-4,5,1);
  R('#c8301f',x+w-20,bot-8,7,7);R('#e85a44',x+w-20,bot-8,7,2);R('#f4f8ff',x+w-19,bot-10,4,2);
  R('#e8c14a',x+w-10,bot-13,8,11);R('#14233a',x+w-9,bot-12,6,9);R('#f4f8ff',x+w-8,bot-10,4,1);R('#f4f8ff',x+w-8,bot-7,3,1);R('#8a6a3a',x+w-9,bot-2,1,2);R('#8a6a3a',x+w-4,bot-2,1,2);
  // poça com reflexo na entrada
  al('#6a8aaa',.45,bx,bot-3,bw,3);al('#a8c8e0',.40,bx+4,bot-3,10,1);
  // lampião ao lado do vão
  R('#2a2a30',bx+bw+4,y+27,1,3);R('#2a2a30',bx+bw+2,y+30,5,5);R(night?'#ffe08a':'#b8c8d4',bx+bw+3,y+31,3,3);
  R('#6a665c',x,bot-1,w,1);
  if(night){g.globalAlpha=.3;R('#a8d8ff',bx,bot-4,bw,10);g.globalAlpha=.35;R('#ffe9a0',bx+bw,y+30,12,10);g.globalAlpha=1}
}
function lotApoio(r,night){const [x,y,w,h]=r;
  R('#00000038',x+1,y+h,w,2);R('#d8d0b8',x,y+8,w,h-8);R('#a89a82',x,y+h-4,w,4);R('#3a6aa8',x,y,w,10);R('#5a8ac8',x,y,w,2);
  texto('GRUPO DE APOIO',x+4,y+8,w-8,'#fff',5);
  for(const k of [0,1,2]){const px=x+10+k*13;R('#f0d8b0',px,y+15,4,4);R(['#2a62a8','#c8322a','#e8c14a'][k],px-1,y+19,6,5)} // três pessoas juntas
  R('#7a9ab0',x+6,y+27,w-12,10);R('#00000030',x+6,y+27,w-12,2);R('#14110e',x+w/2-6,y+h-15,11,15);R('#e8e0d0',x+w/2-5,y+h-14,9,14);R('#6a665c',x,y+h-1,w,1);
  if(night){g.globalAlpha=.3;R('#ffe9a0',x+6,y+h,w-12,5);g.globalAlpha=1}}
function lotBoca(r,night){const [x,y,w,h]=r; // sem nome: só vira boca mais tarde
  R('#00000038',x+1,y+h,w,2);R('#6a665c',x,y+8,w,h-8);R('#4a4a50',x,y+8,w,2);R('#3a3a40',x,y,w,10);R('#2a2a30',x,y,w,2);
  R('#1a1a1e',x+6,y+14,w-12,10);R('#3a3a44',x+6,y+14,w-12,1); // janelas tampadas por chapa
  R('#14110e',x+w/2-8,y+h-21,17,21);R('#2a2a30',x+w/2-7,y+h-20,15,20);for(let k=0;k<15;k+=3)R('#3a3a44',x+w/2-7+k,y+h-20,1,20);R('#8a8a90',x+w/2-1,y+h-9,3,2); // portão de ferro e cadeado
  R('#6a665c',x,y+h-1,w,1)}
// ---- posto: usa as mesmas peças (bombas, totem, marquise, lojinha) do posto do centro e da área residencial (pst* em mecanicas.js) ----
// as peças estão em coordenadas do posto do centro; cada grupo é deslocado (dx,dy) para o lote da favela
function postoGeo(){const [x,y,w,h]=LOTS.posto;return{x,y,w,h,bot:y+h,
  dS:[x+4-208,y+8-324],   // lojinha
  dC:[x-192,y-340],       // marquise e bombas
  dT:[x-140,y-316],       // totem de preços
  bombas:[264+x-192,294+x-192],ilhaY:368+y-340,ilhaH:34,faixaY:352+y-340,
  pil:[[250+x-192,358+y-340],[310+x-192,358+y-340],[250+x-192,400+y-340],[310+x-192,400+y-340]]}}
function lotPosto(r,night){const o=[VX0,VX1,VY0,VY1],sh=(dx,dy)=>{VX0=o[0]-dx;VX1=o[1]-dx;VY0=o[2]-dy;VY1=o[3]-dy};try{lotPosto2(r,night,sh)}finally{[VX0,VX1,VY0,VY1]=o}}
function lotPosto2(r,night,sh){const G=postoGeo(),[x,y,w,h]=r,k=1-daylight(),[sx,sy]=G.dS,[cx,cy]=G.dC,[tx,ty]=G.dT;
  pstChao(x,y+4,w,h-4);
  R('#3a3a42',x,y+4,w,1);R('#3a3a42',x,y+h-1,w,1);
  // lojinha de conveniência (igual à do posto do centro)
  g.save();g.translate(sx,sy);sh(sx,sy);
  R('#00000030',208,356,46,4);
  pstFaixa(208,324,44,14,k);pstLetreiro(215,334,34,k);
  R('#a8a090',208,338,44,20);R('#d9cfc0',209,338,42,19);R('#e8e0d0',209,338,42,1);R('#b8b0a0',248,338,3,19);
  g.globalAlpha=.25;R('#6a6a5a',209,350,42,7);R('#6a6a5a',230,344,3,6);g.globalAlpha=1;
  R('#a89e86',246,340,1,4);R('#a89e86',247,344,1,3);
  for(let i=0;i<6;i++)R(i%2?'#e8e0d0':'#a8323e',210+i*3,338,3,3);R('#00000030',210,341,18,1);
  pstVitrine(212,342,16,10,k);pstPorta(234,342,10,16,k);
  R('#2a2d33',245,341,6,10);R('#e8c14a',246,342,4,2);pkDisc('#1b1b20',248,347,2,2);R('#8a8e96',248,347,1,1);
  R('#4a4a52',230,356,16,2);R('#3a3a40',232,356,12,1);
  pstCachorro(212,361);
  g.restore();sh(0,0);
  // marcas do chão, marquise com as bombas e extintor/lixeira/placa das ilhas
  {const Q=(c,a,b,cw,ch)=>R(c,a+cx,b+cy,cw,ch);
   Q('#45464d',232,392,14,8);Q('#3c3d44',234,394,9,4);Q('#5a4a3a',237,395,2,1);
   for(let i=0;i<8;i++)Q('#4c4d54',236+i*4,411+(i%3),4,1);
   Q('#2c2d32',294,411,12,5);for(let i=1;i<12;i+=2)Q('#6a6b72',294+i,411,1,5);Q('#7a7b82',294,411,12,1)}
  pstCobertura(cx,cy,x,k);
  // totem de preços
  pstTotem(tx,ty,k);
  // sobras à direita: pneus, galões, calibrador e cones
  pstPneus(x+132,y+48);pstGaloes(x+148,y+54);pstCalibrador(x+160,y+46);
  for(const [px,py] of [[x+2,y+h-12],[x+126,y+h-12]]){R('#00000030',px-1,py+5,7,1);R('#e8872b',px+2,py,2,1);R('#e8872b',px+1,py+1,4,2);R('#e8e0d0',px+1,py+3,4,1);R('#e8872b',px,py+4,6,1);R('#2a2a30',px-1,py+5,8,1)}}
// a faixa da marquise e as pilastras são redesenhadas por cima do jogador, dos carros e do povo
function postoFaixa(dx,dy,k){const lit=k>.3,Q=(c,a,b,w,h)=>R(c,a+dx,b+dy,w,h);
  Q('#2a2d36',248,352,66,2);Q('#5a5e66',248,352,66,1);Q('#a8323e',248,354,66,2);Q('#c84a52',248,354,66,1);Q('#2f4a82',248,356,66,1);Q(lit?'#fff8d8':'#e8e0d0',248,357,66,1);
  for(const lx2 of [254,270,286,302])Q(lit?'#fff8d8':'#8a8e96',lx2,358,6,1)}
function postoPilar(dx,dy,x,y){R('#00000030',x+1+dx,y+5+dy,4,2);R('#3a3d46',x+dx,y+dy,3,6);R('#6a6e76',x+dx,y+dy,1,6);R('#a8323e',x+dx,y+5+dy,3,1);R('#c84a52',x+dx,y+5+dy,1,1)}
function postoFrente(){const G=postoGeo(),[cx,cy]=G.dC,ax=P.x,ay=P.y,m=dirigindo?18:8,k=1-daylight();
  if(ax<248+cx-m||ax>314+cx+m||ay<G.faixaY-10||ay>G.pil[3][1]+14)return;
  postoFaixa(cx,cy,k);
  for(const [px,py] of G.pil)if(ay<py+7&&Math.abs(ax-(px+1))<m+4)postoPilar(cx,cy,px-cx,py-cy)}
function lotFabrica(r,night){const [x,y,w,h]=r;
  R('#00000038',x+1,y+h,w,2);tijolo(x,y+16,w,h-16,19);R('#3a3a40',x,y+14,w,6);
  for(let k=0;k<w;k+=34){R('#5a5e64',x+k,y+4,28,14);R('#7a7e84',x+k,y+4,28,2);for(let j=0;j<28;j+=4)R('#3a3e44',x+k+j,y+6,1,12)} // telhado serrilhado
  R('#6a3a2e',x+w-40,y-0,16,24);R('#8a4a38',x+w-40,y,16,2);R('#2a1a14',x+w-40,y+22,16,2); // chaminé
  for(let k=0;k<5;k++){R('#14110e',x+14+k*18,y+30,10,12);R(hs(k,3)<.5?'#3a4a58':'#14110e',x+15+k*18,y+31,8,10);if(hs(k,5)<.4){R('#14110e',x+16+k*18,y+33,2,3)}}
  R('#14110e',x+w/2-16,y+h-28,32,28);R('#4a4a52',x+w/2-15,y+h-27,30,27);for(let k=0;k<30;k+=3)R('#34343a',x+w/2-15+k,y+h-27,1,27);R('#8a8a90',x+w/2-1,y+h-14,2,3);R('#c8a050',x+w/2-12,y+h-16,24,2); // portão fechado com corrente
  for(let k=0;k<w;k+=9){R(hs(k,3)<.5?'#6a2e22':'#7a3a2a',x+k,y+18,1,0)}
  for(let k=0;k<4;k++){const gx=x+40+k*50;R('#c82a8a',gx,y+h-22,10,2);R('#2ac8c8',gx+3,y+h-19,3,4)} // pichações
  R('#9a9a8a',x+4,y+h-6,w-8,1);for(let k=4;k<w-4;k+=5)R('#6a6a60',x+k,y+h-8,1,3); // alambrado e arame farpado na frente
  R('#4a6a3a',x+6,y+h-10,5,9);R('#4a6a3a',x+w-14,y+h-8,6,7); // mato
  R('#6a665c',x,y+h-1,w,1)}
function lotCampo(r,night){const [x,y,w,h]=r;
  R('#3a4a40',x,y,w,h);R('#44564a',x+3,y+3,w-6,h-6);
  const c='#d8d8cc';R(c,x+5,y+5,w-10,1);R(c,x+5,y+h-6,w-10,1);R(c,x+5,y+5,1,h-10);R(c,x+w-6,y+5,1,h-10);R(c,x+w/2,y+5,1,h-10);
  for(let a=0;a<24;a++){const an=a/24*6.283;R(c,Math.round(x+w/2+Math.cos(an)*14),Math.round(y+h/2+Math.sin(an)*14),1,1)}
  R(c,x+5,y+h/2-14,14,1);R(c,x+5,y+h/2+14,14,1);R(c,x+18,y+h/2-14,1,28);R(c,x+w-19,y+h/2-14,14,1);R(c,x+w-19,y+h/2+14,14,1);R(c,x+w-19,y+h/2-14,1,28);
  for(const gx of [x+2,x+w-4]){R('#e8e8e8',gx,y+h/2-8,2,16)}
  // alambrado em volta (portão aberto ao sul)
  const al='#5a6068';for(let k=0;k<w;k+=4){R(al,x+k,y,2,1);if(k<w/2-14||k>w/2+14)R(al,x+k,y+h-1,2,1)}for(let k=0;k<h;k+=4){R(al,x,y+k,1,2);R(al,x+w-1,y+k,1,2)}
  for(let k=0;k<w;k+=24)R('#3a3a42',x+k,y-4,2,6);R('#3a3a42',x,y+h-4,2,6);R('#3a3a42',x+w-2,y+h-4,2,6);
  if(window.quadraFora)window.quadraFora(r,night)}
function capelinha(x,y){ // nicho com santa e vela, no fundo da praça
  R('#00000038',x,y+17,16,2);R('#d8d0b8',x,y+4,16,14);R('#a89a82',x,y+14,16,4);R('#c8a050',x+1,y+3,14,2);R('#8a2a1a',x-1,y+1,18,3);R('#a8321f',x+1,y-1,14,3);
  R('#1a1410',x+4,y+6,8,9);R('#e8c14a',x+7,y+8,2,3);R('#3a6aa8',x+6,y+11,4,4);R('#f0d8b0',x+7,y+7,2,2);R('#ffe9a0',x+3,y+16,2,2);
}
function torreAgua(x,by){ // caixa d'água de metal sobre torre de ferro: cilindro com anéis, rebites, escada, cano com registro e vazamento
  const hx=(a,b2)=>((a*73856093)^(b2*19349663))>>>0;
  R('#00000038',x-14,by-2,30,3);
  // pés de concreto e pernas com contraventamento
  for(const k of [-10,-4,4,10]){R('#7a766c',x+k-2,by-3,5,3);R('#9a968a',x+k-2,by-3,5,1);R('#3a3a42',x+k,by-37,2,34);R('#5a5e66',x+k,by-37,1,34)}
  for(const [y1,y2] of [[-35,-24],[-24,-12],[-12,-4]]){for(let j=0;j<=10;j++){const f=j/10;R('#3a3a42',Math.round(x-9+f*18),by+Math.round(y1+(y2-y1)*f),1,1);R('#3a3a42',Math.round(x+9-f*18),by+Math.round(y1+(y2-y1)*f),1,1)}}
  for(const yy of [-24,-12]){R('#2e2e36',x-10,by+yy,22,2);R('#5a5e66',x-10,by+yy,22,1)}
  // plataforma e guarda-corpo
  R('#2a2a32',x-14,by-39,28,3);R('#5a5e66',x-14,by-39,28,1);R('#00000040',x-12,by-36,24,1);
  // tanque cilíndrico
  const bands=['#4a4e56','#6a6e76','#8a8e96','#a8aeb6','#b8bec6','#9aa0a8','#7a7e86','#5a5e66'];
  for(let k=0;k<26;k++)R(bands[Math.min(7,Math.floor(k*8/26))],x-13+k,by-60,1,22);
  R('#c8ced6',x-13,by-60,26,1);R('#3a3d44',x-13,by-39,26,1);
  // tampa abaulada, escotilha e ventilação
  R('#8a8e96',x-11,by-62,22,2);R('#b8bec6',x-9,by-62,14,1);R('#5a5e66',x-4,by-64,8,2);R('#2a2d33',x-3,by-65,6,1);R('#8a8e96',x+7,by-65,2,3);R('#2a2d33',x+6,by-66,4,1);
  // anéis soldados com rebites
  for(const yy of [-54,-47,-42]){R('#4a4e56',x-13,by+yy,26,1);for(let k=-12;k<13;k+=3)R('#9aa0a8',x+k,by+yy+1,1,1)}
  // remendos, ferrugem escorrendo e pichação
  R('#6a6e76',x+3,by-57,7,5);R('#8a8e96',x+3,by-57,7,1);R('#4a4e56',x+3,by-52,7,1);for(const [rx,ry] of [[3,-57],[9,-57],[3,-53],[9,-53]])R('#c8ced6',x+rx,by+ry,1,1);
  for(const [rx,rl] of [[-11,9],[-6,5],[8,11],[11,6],[1,7]]){R('#8a5a3a',x+rx,by-60+hx(rx,1)%3,1,rl);R('#a06a42',x+rx,by-60+hx(rx,1)%3,1,2)}
  R('#e84a8a',x-10,by-50,6,1);R('#e84a8a',x-8,by-50,1,5);R('#3ac8c8',x-6,by-46,5,1);R('#e8c14a',x-11,by-44,2,2);
  // visor do nível da água
  R('#1a1a20',x-5,by-53,12,10);R('#1f4a8a',x-4,by-52,10,8);R('#2f6ac0',x-4,by-52,10,2);R('#4a8ae0',x-3,by-52,3,1);R('#14141a',x-4,by-47,10,1);
  // escada marinheiro com gaiola, à direita
  R('#3a3a42',x+10,by-39,1,38);R('#3a3a42',x+13,by-39,1,38);for(let j=0;j<12;j++)R('#5a5e66',x+10,by-37+j*3,4,1);
  // cano de abastecimento com registro e emendas
  R('#2a4a6a',x-2,by-37,3,34);R('#4a6a8a',x-2,by-37,1,34);for(const yy of [-30,-20,-10]){R('#1a3a5a',x-3,by+yy,5,1);R('#8a8e96',x-3,by+yy+1,5,1)}
  R('#a8323e',x-6,by-14,5,1);R('#a8323e',x-4,by-16,1,5);R('#6a1a22',x-4,by-14,1,1);R('#2a4a6a',x-5,by-8,8,2);R('#4a6a8a',x-5,by-8,8,1);
  // vazamento no pé: poça e lodo
  R('#3a4a58',x-7,by-1,15,2);R('#4a5a68',x-5,by-1,8,1);R('#9ab0c0',x-3,by-1,2,1);R('#4a6a3a',x-9,by-1,3,2);R('#4a6a3a',x+8,by,3,1);
  g.globalAlpha=.7;R('#7ab0d8',x-1,by-6+((t*10|0)%4),1,2);g.globalAlpha=1;
  R('#cfcfcf',x+8,by-64,3,2);R('#8a8a90',x+10,by-65,1,1);
}
// ---- coreto: base de pedra com balaústres, colunas, palco com instrumentos, telhado de telha cerâmica (o telhado é redesenhado por cima do jogador quando ele passa atrás) ----
function coretoBase(cx,cy,tt){const hx=(a,b2)=>((a*73856093)^(b2*19349663))>>>0;
  R('#00000040',cx-27,cy+22,56,5);
  // palco interno: sombra, piso de tábua, caixa de som, bateria, microfone e cadeiras
  R('#2a1a12',cx-24,cy+6,48,10);R('#4a3220',cx-24,cy+14,48,3);for(let k=-24;k<24;k+=5)R('#3a2616',cx+k,cy+14,1,3);
  R('#1a1410',cx-21,cy+8,7,8);R('#4a4a52',cx-19,cy+9,3,3);R('#4a4a52',cx-19,cy+13,3,2);R('#8a8e96',cx-18,cy+10,1,1);
  R('#a8323e',cx+8,cy+12,6,3);R('#c8322a',cx+8,cy+12,6,1);R('#e8c14a',cx+15,cy+9,5,1);R('#e8c14a',cx+17,cy+9,1,5);R('#8a8e96',cx+4,cy+9,1,6);R('#14141a',cx+3,cy+8,3,1);
  R('#e8e0d0',cx-8,cy+12,4,3);R('#e8e0d0',cx-8,cy+10,1,3);R('#d8d0c0',cx-1,cy+12,4,3);R('#d8d0c0',cx-1,cy+10,1,3);
  // balaústres de concreto (alguns quebrados) e corrimão
  R('#c8c0a8',cx-24,cy+13,48,2);R('#e0d8c0',cx-24,cy+13,48,1);
  for(let k=-23;k<24;k+=3){if(k>-9&&k<9)continue;const q=hx(k+99,7)%7;if(q===0){R('#d8d0b8',cx+k,cy+16,2,2);continue}R('#d8d0b8',cx+k,cy+15,2,4);R('#f0e8d0',cx+k,cy+15,1,4);R('#a89a82',cx+k+1,cy+16,1,2)}
  R('#b8ac90',cx-24,cy+19,48,1);
  // base de pedra: blocos, juntas, mancha de umidade e pichação
  R('#8a867a',cx-26,cy+19,52,5);R('#a8a498',cx-26,cy+19,52,1);R('#5a564c',cx-26,cy+23,52,1);
  for(let k=-26;k<26;k+=8){R('#6a665c',cx+k+(k%16?0:4),cy+20,1,3);}R('#6a665c',cx-26,cy+21,52,1);
  R('#6a7a5a',cx-22,cy+22,9,1);R('#5a6a4a',cx+14,cy+22,6,1);R('#e84a8a',cx+12,cy+20,6,1);R('#3ac8c8',cx+15,cy+21,1,2);R('#e84a8a',cx+16,cy+22,3,1);
  // degraus de entrada
  R('#7a766c',cx-9,cy+24,18,2);R('#9a968a',cx-9,cy+24,18,1);R('#8a867a',cx-11,cy+26,22,2);R('#aaa69a',cx-11,cy+26,22,1);R('#4a463e',cx-11,cy+28,22,1);
  // colunas com capitel e base
  for(const k of [-25,-13,-2,10,22]){R('#4a2e1e',cx+k,cy+4,3,16);R('#7a5232',cx+k,cy+4,1,16);R('#e8e0c8',cx+k-1,cy+6,5,1);R('#d8d0b8',cx+k-1,cy+18,5,2);
    for(const [py2,pw2] of [[8,2],[12,1],[15,2]])R('#c8a878',cx+k+1,cy+py2,pw2,1)}
  // tinta descascando nas colunas e mato nos cantos
  for(const [a,b2] of [[-24,9],[-12,13],[11,10],[23,15]]){R('#b89a78',cx+a,cy+b2,1,2)}
  for(const k of [-27,25]){R('#4a6a3a',cx+k,cy+19,1,4);R('#5a8a44',cx+k+1,cy+20,1,3);R('#6a9a50',cx+k-1,cy+21,1,2)}
  // luzinhas de festa penduradas no beiral
  for(let k=-23;k<=23;k+=6){R('#2a2a30',cx+k,cy+7,1,1);const c=['#c8322a','#e8c14a','#3a8a4a','#2a62a8'][((k+24)/6)%4|0];R(c,cx+k,cy+8,2,2)}
}
function coretoTelhado(cx,cy){
  R('#00000050',cx-26,cy+7,52,2);
  for(let k=0;k<26;k++){const hw=26-k,yy=cy+6-k;
    R(k%2?'#9a2a1a':'#a8321f',cx-hw,yy,hw+1,1);R(k%2?'#c8422a':'#d4503a',cx+1,yy,hw,1);R('#7a2214',cx+hw-1,yy,1,1)}
  // fileiras de telha e quebras
  for(let k=1;k<26;k+=1){const hw=26-k,yy=cy+6-k;for(let q=-hw+2+(k%2)*2;q<hw-1;q+=4){if(Math.abs(q)<2)continue;R('#00000028',cx+q,yy,1,1)}}
  R('#00000040',cx,cy-19,1,25);R('#00000030',cx-1,cy-19,1,25);
  R('#d4503a',cx-26,cy+6,52,1);R('#5a1a10',cx-26,cy+7,52,1);
  // telhas faltando, manchas de musgo e calha
  for(const [a,b2] of [[-14,-6,3],[8,-10,2],[-3,-13,2],[15,-2,3],[-20,0,2]].map(q=>[q[0],q[1],q[2]]))R('#4a1c12',cx+a,cy+b2,3,2);
  for(const [a,b2] of [[-8,4],[10,3],[-18,4],[2,-3]]){R('#4a6a3a',cx+a,cy+b2,4,1);R('#5a8a44',cx+a+1,cy+b2,2,1)}
  // topo: cumeeira, bola dourada, cata-vento e pombo
  R('#7a2214',cx-2,cy-21,5,3);R('#e8c14a',cx-1,cy-24,3,3);R('#fff0a0',cx-1,cy-24,1,1);R('#4a4a52',cx,cy-31,1,7);R('#4a4a52',cx-3,cy-29,7,1);R('#a8323e',cx+1,cy-31,3,2);R('#c8ced6',cx-4,cy-29,1,1);
  R('#cfcfcf',cx+10,cy-3,3,2);R('#8a8a90',cx+12,cy-4,1,1);R('#4a4a52',cx+10,cy-1,3,1);
}
// relativos ao lote da praça [dx,dy,w,h]: tudo que bloqueia além das árvores
const PRSOL=[[130,8,16,19],[292,48,16,8],[40,54,52,28],[52,42,28,14],[198,76,30,12],[238,76,30,12],[278,76,30,12],[140,84,18,4],[170,84,18,4],[58,90,18,4],[236,46,18,4],
  [9,60,20,10],[2,68,8,4],[30,68,8,4],[108,58,26,10],[196,32,28,16],[152,14,28,16],[100,30,2,2],[186,62,2,2],[30,96,2,2],[300,98,2,2]];
const PRPOSTES=[[100,32],[186,64],[30,98],[300,100]];
function prBanco(bx,by){R('#00000030',bx,by+5,18,2);R('#6a4a2e',bx,by,18,2);R('#8a6a46',bx,by,18,1);R('#4a3220',bx+1,by+2,2,4);R('#4a3220',bx+15,by+2,2,4);R('#5a3e26',bx,by-4,18,2);R('#7a5a3a',bx,by-4,18,1)}
function prPoste(x,by,k){R('#00000030',x-3,by,8,2);R('#5a4430',x,by-30,2,30);R('#7a6244',x,by-30,1,30);R('#4a3a2a',x-3,by-31,8,2);R('#3a3d44',x-4,by-30,4,3);R(k>.3?'#fff4c0':'#c8c0a0',x-4,by-27,4,1);R('#2a2a30',x-6,by-18,1,1)}
// feira e carrinho em funções próprias: são redesenhados por cima do jogador quando ele passa atrás
function feiraDesenha(x,y,tt){const hx=(a,b2)=>((a*73856093)^(b2*19349663))>>>0,dia=daylight(),kn=1-dia,cheia=dia>.4;
  // ---- feira: bandeirinhas, vendedores, bancas com lona de noite, caixotes ----
  const fecha=kn>.5;
  for(let q=0;q<114;q+=2){const bx=x+196+q,sag=Math.round(Math.sin(q/114*Math.PI)*3);R('#3a2e24',bx,y+58+sag,2,1);if(q%6===0){const c=['#c8322a','#e8c14a','#2a62a8','#4a8a3a','#e87a2a'][(q/6)%5];R(c,bx,y+59+sag,3,2);R(c,bx+1,y+61+sag,1,1)}}
  R('#4a3a2a',x+196,y+54,1,12);R('#4a3a2a',x+309,y+54,1,12);
  if(!fecha)for(const [bx,vc] of [[x+196,{h:'#14110e',s:'#b88a60',b:'#e8e0d0',l:'#3a3a42'}],[x+236,{h:'#3a2418',s:'#8a5a3a',b:'#4a8a3a',l:'#2a3a5a'}],[x+276,{h:'#9a9a9a',s:'#c89870',b:'#c8322a',l:'#3a3a42'}]])person(bx+17,y+85,vc,Math.floor(tt*3+bx)%2,0);
  for(const [bx,c1] of [[x+196,'#c8322a'],[x+236,'#e8c14a'],[x+276,'#2a62a8']]){const by=y+66;R('#00000030',bx,by+20,34,3);R('#8a5a3a',bx+2,by+10,30,12);R('#5a3a24',bx+2,by+10,30,2);toldo(bx,by,34,c1,'#f0e8d8');
    R('#3a2a22',bx+8+(bx%5),by+1,3,3);R('#3a2a22',bx+24,by+2,2,2);
    for(let q=0;q<5;q++)R(['#c8322a','#e8c14a','#4a8a3a','#e87a2a','#8a2a5a'][(q+bx)%5],bx+5+q*5,by+12,3,4);
    R('#8a8e96',bx+27,by+9,4,1);R('#5a5e66',bx+28,by+8,2,1);
    if(fecha){R('#5a5e5a',bx+2,by+8,30,14);R('#6a6e6a',bx+2,by+8,30,2);for(let q=0;q<30;q+=6)R('#4a4e4a',bx+4+q,by+10,1,12);R('#3a2e24',bx+1,by+8,1,14);R('#3a2e24',bx+32,by+8,1,14)}
    R('#00000030',bx+1,by+30,10,1);R('#8a6a46',bx+1,by+24,10,6);R('#a8845a',bx+1,by+24,10,1);R('#6a4a2e',bx+1,by+27,10,1);R('#c8322a',bx+3,by+23,3,2);R('#e8c14a',bx+7,by+23,3,2);R('#8a6a46',bx+4,by+19,8,5);R('#a8845a',bx+4,by+19,8,1);R('#4a8a3a',bx+6,by+18,3,2)}
}
function carrinhoDesenha(x,y,tt){const hx=(a,b2)=>((a*73856093)^(b2*19349663))>>>0,dia=daylight(),kn=1-dia,cheia=dia>.4;
  // ---- carrinho de espetinho/pastel (vende de verdade) ----
  {const kx=x+108,ky=y+52;R('#00000038',kx,ky+16,26,3);R('#d8d0b8',kx+2,ky+8,22,9);R('#a89a82',kx+2,ky+14,22,3);R('#c8322a',kx+2,ky+8,22,2);R('#8a8e96',kx+4,ky+10,10,4);R('#5a5e66',kx+4,ky+10,10,1);R('#e87a2a',kx+6,ky+11,6,1);R('#3a2418',kx+16,ky+10,6,4);R('#e8c14a',kx+17,ky+11,4,1);
   R('#14141a',kx+4,ky+16,5,4);R('#14141a',kx+18,ky+16,5,4);R('#5a5e66',kx+5,ky+17,3,2);R('#5a5e66',kx+19,ky+17,3,2);R('#4a3a2a',kx+13,ky-4,1,12);
   for(let q=0;q<26;q+=4){R(q%8?'#e8e0d0':'#c8322a',kx+q,ky-4,4,2)}R('#00000030',kx,ky-2,26,1);R('#c8322a',kx+3,ky-6,20,2);R('#e8e0d0',kx+7,ky-6,6,1)
   if(cheia)person(kx+13,ky+12,{h:'#3a2418',s:'#a8764a',b:'#e8e0d0',l:'#3a3a42'},0,0);
   g.globalAlpha=.25;for(let q=0;q<3;q++)R('#d0d0d0',kx+8+q*2+Math.round(Math.sin(tt*2+q)*1),ky-10-q*3,2,2);g.globalAlpha=1}
}
function lotPraca(r,night,tt){const [x,y,w,h]=r,dia=daylight(),kn=1-dia,hx=(a,b)=>((a*73856093)^(b*19349663))>>>0,cheia=dia>.4;
  // ---- chão: caminho de pedra, juntas, rachaduras, poças, mato e lixo ----
  const pav=(a,b,pw,ph)=>{for(let yy=0;yy<ph;yy+=4)for(let xx=-(yy/4%2)*4;xx<pw;xx+=8){const cx=a+Math.max(0,xx),cw=Math.min(8,pw-Math.max(0,xx),xx+8);if(cw<=0)continue;R((hx(cx,b+yy)%3)?'#7c786e':'#726e64',cx,b+yy,cw-1,3);R('#8a867a',cx,b+yy,cw-1,1)}};
  R('#625d52',x+132,y+24,12,70);pav(x+133,y+25,10,68);R('#625d52',x+16,y+92,284,8);pav(x+17,y+93,282,6);
  for(const [a,b,l] of [[x+60,y+34,14],[x+150,y+48,10],[x+250,y+60,12],[x+14,y+56,9],[x+210,y+14,11],[x+290,y+30,9]]){R('#4a463e',a,b,l,1);R('#4a463e',a+l-3,b+1,3,1);R('#4a463e',a+4,b-1,1,1)}
  for(const [a,b,pw] of [[x+112,y+44,13],[x+168,y+20,11],[x+268,y+90,15],[x+40,y+36,9],[x+80,y+10,10]]){R('#3a4a58',a,b,pw,3);R('#3a4a58',a+2,b+3,pw-4,1);R('#4a5a68',a+2,b,pw-5,1);R('#9ab0c0',a+3,b,2,1)}
  for(let q=0;q<28;q++){const a=x+hx(q,3)%w,b=y+hx(q,5)%(h-4);if(((a-x>=132&&a-x<=144))||b>y+92)continue;R(q%2?'#6a7a3a':'#8a8a4a',a,b,1,2);R('#5a6a30',a+1,b+1,1,1)}
  // ---- canteiros com planta seca e flor murcha ----
  const cant=(a,b,cw,ch)=>{R('#00000030',a,b+ch,cw,1);R('#8a7a66',a-1,b-1,cw+2,ch+2);R('#6a5a48',a-1,b-1,cw+2,1);R('#5a4636',a,b,cw,ch);
    for(let q=0;q<cw;q+=3){const gh=2+hx(a+q,b)%3;R(q%2?'#7a8a3a':'#9a9a50',a+q,b+ch-gh,1,gh);R('#6a7a30',a+q+1,b+ch-gh+1,1,gh-1)}
    for(let q=2;q<cw-2;q+=7){const f=hx(a+q,b+1)%4;R(f<2?'#c8506a':f===2?'#e8c14a':'#7a5a4a',a+q,b+2,2,2);if(f<3)R('#6a7a30',a+q,b+4,1,2)}};
  cant(x+4,y+42,28,9);cant(x+98,y+72,24,8);cant(x+240,y+26,36,9);cant(x+8,y+78,26,8);
  // ---- horta comunitária no lugar da antiga quadrinha (já existe uma quadra no mapa) ----
  {const hx2=x+46,hy=y+6,hw2=58,hh=18;R('#00000030',hx2,hy+hh,hw2,1);R('#8a7a66',hx2-1,hy-1,hw2+2,hh+2);R('#6a5a48',hx2-1,hy-1,hw2+2,1);R('#4a3a2c',hx2,hy,hw2,hh);
   for(let q=0;q<4;q++){const ry=hy+2+q*4;R('#3a2c20',hx2+1,ry+2,hw2-2,1);for(let k=0;k<hw2-4;k+=5){const kind=(q+Math.floor(k/5))%3;
     if(kind===0){R('#4a8a3a',hx2+2+k,ry,4,3);R('#6aaa4a',hx2+3+k,ry,2,1);R('#3a6a2a',hx2+2+k,ry+2,4,1)}
     else if(kind===1){R('#2a6a2a',hx2+2+k,ry,3,3);R('#4a8a3a',hx2+3+k,ry-1,2,2)}
     else{R('#6a8a3a',hx2+2+k,ry+1,2,2);R('#c8322a',hx2+4+k,ry+1,2,2)}}}
   for(const k of [4,24,44]){R('#8a6a46',hx2+k,hy+hh-6,1,6);R('#e8e0d0',hx2+k,hy+hh-6,3,2);R('#c8322a',hx2+k+1,hy+hh-6,1,1)}
   R('#3a6aa8',hx2+50,hy+hh+2,5,6);R('#2a4a78',hx2+50,hy+hh+2,5,1);R('#8a8e96',hx2+52,hy+hh,1,2)}
  // ---- mesa de dominó com os velhos ----
  for(const [px2,c] of [[x+6,{h:'#d0d0d0',s:'#c89870',b:'#a8a090',l:'#3a3a42'}],[x+34,{h:'#e0e0e0',s:'#a8764a',b:'#3a5a7a',l:'#2a2a32'}]]){R('#00000030',px2-5,y+72,10,2);person(px2,y+71,c,0,0)}
  R('#00000040',x+9,y+70,22,3);R('#4a3220',x+11,y+66,2,5);R('#4a3220',x+27,y+66,2,5);R('#6a4a2e',x+9,y+60,20,9);R('#8a6a46',x+9,y+60,20,1);R('#5a3e26',x+9,y+68,20,1);
  for(let q=0;q<4;q++){R('#e8e0d0',x+12+q*4,y+62,3,2);R('#14141a',x+13+q*4,y+62,1,1)}R('#3a6a3a',x+22,y+60,2,4);R('#c8a050',x+18,y+60,2,3);R('#e8e0d0',x+25,y+66,3,2);
  // ---- capelinha, mural no muro e torre d'água ----
  capelinha(x+130,y+8);torreAgua(x+300,y+54);
  R('#e84a8a',x+131,y+14,5,1);R('#3ac8c8',x+138,y+16,1,3);R('#e8c14a',x+133,y+17,3,1);
  {const mx=x+152,my=y+14;R('#00000030',mx,my+17,28,2);R('#d8d0b8',mx,my,28,17);R('#a89a82',mx,my+12,28,5);R('#8a7a66',mx-1,my-1,30,2);
   R('#e8c14a',mx+14,my+6,8,8);R('#f0d870',mx+15,my+7,6,2);for(const [rx,ry] of [[12,4],[17,3],[23,5],[24,10],[12,11]])R('#e8c14a',mx+rx+3,my+ry+1,2,1);
   R('#c8322a',mx+2,my+8,9,5);R('#2a62a8',mx+4,my+5,6,3);R('#e84a8a',mx+2,my+13,6,2);R('#3a8a4a',mx+22,my+10,5,5);R('#14141a',mx+4,my+2,8,1);R('#14141a',mx+5,my+3,1,2);R('#14141a',mx+10,my+3,1,2);R('#8a2a8a',mx+18,my+2,8,1);
   for(let q=0;q<5;q++)R('#a89a82',mx+2+hx(q,1)%24,my+1+hx(q,4)%10,2,1)}
  // ---- fonte seca com lixo e pichação ----
  {const fx=x+196,fy=y+30;R('#00000038',fx,fy+18,28,3);R('#7a766c',fx,fy+4,28,14);R('#9a968a',fx,fy+4,28,2);R('#5a564c',fx,fy+16,28,2);R('#4a463e',fx+3,fy+7,22,8);R('#5a564c',fx+3,fy+7,22,1);
   R('#8a867a',fx+12,fy,4,8);R('#6a665c',fx+12,fy+6,4,2);R('#a8a498',fx+11,fy,6,2);R('#4a463e',fx+13,fy+1,1,2);
   for(const [a,b,c] of [[5,10,'#6a5a30'],[9,12,'#7a6a38'],[17,9,'#5a4a28'],[20,12,'#6a5a30']])R(c,fx+a,fy+b,2,1);R('#3a6a3a',fx+7,fy+9,1,3);R('#c8c4b4',fx+19,fy+10,2,2);R('#e84a8a',fx+4,fy+13,5,1);R('#3ac8c8',fx+6,fy+12,1,3);R('#4a463e',fx+22,fy+5,1,10)}
  // ---- coreto (degraus, alto-falantes, tinta descascando), à esquerda ----
  const cx=x+66,cy=y+58;coretoBase(cx,cy,tt);coretoTelhado(cx,cy);

  feiraDesenha(x,y,tt);
  // ---- bancos (um com sentado, outro com bêbado deitado) ----
  for(const [bx,by] of [[x+140,y+84],[x+170,y+84],[x+58,y+90],[x+236,y+46]])prBanco(bx,by);
  person(x+149,y+86,{h:'#14110e',s:'#8a5a3a',b:'#6a6a3a',l:'#3a3a42'},0,0);R('#5a3e26',x+140,y+84,18,1);
  R('#6a5a3a',x+173,y+79,12,4);R('#8a7a4a',x+173,y+79,12,1);R('#3a3a42',x+184,y+80,4,3);R('#c89870',x+170,y+78,4,4);R('#14110e',x+170,y+78,4,1);R('#3a6a3a',x+172,y+92,2,5);R('#2a4a2a',x+172,y+92,2,1);R('#c8c4b4',x+181,y+93,3,2);
  carrinhoDesenha(x,y,tt);
  // ---- lixo: sacos, garrafas, latas e papelão ----
  for(const [a,b,t2] of [[118,36,0],[262,52,0],[22,34,1],[214,22,2],[94,88,0],[286,92,1],[150,62,2],[190,56,1],[56,22,2],[10,92,0],[250,18,1],[120,94,2],[232,60,2]]){const lx=x+a,ly=y+b;
    if(t2===0){R('#00000030',lx,ly+4,6,1);R('#14141a',lx,ly,6,5);R('#2a2a32',lx+1,ly+1,2,1);R('#14141a',lx+2,ly-1,2,1)}
    else if(t2===1){R('#3a6a3a',lx,ly,1,3);R('#5a8a4a',lx,ly,1,1);R('#8a5a2a',lx+3,ly+2,1,3);R('#c8c4b4',lx+6,ly+3,2,2)}
    else{R('#9a7a52',lx,ly,6,3);R('#b8925e',lx,ly,6,1);R('#e8e0d0',lx+7,ly+2,3,2)}}
  // ---- postes de luz ----
  for(const [a,b] of PRPOSTES)prPoste(x+a,y+b,kn);
}
// carros do desmanche: mesmos modelos e cores dos carros das ruas (carSpr); [dx,dy,modelo,cor,sentido(+1 leste/-1 oeste),estado]
const DESMC=[[24,19,'velho','#8a3a2a',1,'blocos'],[58,19,'pickup','#c8a870',-1,'capo'],[94,19,'fusca','#6a7a5a',1,'portas'],[124,19,'velho','#3a5a7a',-1,'motor'],[22,43,'fusca','#8a8e96',-1,'blocos'],[126,43,'pickup','#9a4a32',1,'capo']];
function chapaCerca(a,b,cw,chh,v){R('#7a7e84',a,b,cw,chh);for(let k=0;k<cw;k+=3)R('#66696f',a+k,b,1,chh);R('#9a9ea4',a,b,cw,1);R('#4a4d52',a,b+chh-1,cw,1);if(v)for(let k=0;k<cw;k+=11){R('#8a5a3a',a+k+1,b+1,2,chh-3);R('#a06a42',a+k+1,b+1,1,3)}}
function desmTopo(x,y,w){chapaCerca(x-2,y-9,w+4,9,1);
  for(let k=0;k<w+4;k+=6)R('#4a4d52',x-2+k,y-12,1,3);R('#5a5e66',x-2,y-12,w+4,1);R('#3a3d42',x-2,y-11,w+4,1);
  // letreiro pintado à mão na cerca
  R('#d8d0b8',x+34,y-8,66,6);R('#b8b098',x+34,y-3,66,1);R('#00000030',x+34,y-2,66,1);R('#6a6e76',x+36,y-9,1,2);R('#6a6e76',x+97,y-9,1,2);
  g.textAlign='center';texto('DESMANCHE DO CHICO',x+67,y-3,62,'#8a1f2a',6);g.textAlign='left';
  R('#a8323e',x+4,y-8,22,6);R('#e8e0d0',x+5,y-7,20,4);g.textAlign='center';texto('COMPRA',x+15,y-3,19,'#2a2d33',5);g.textAlign='left';
  // lâmpada no poste do canto
  R('#3a3d42',x+w+2,y-10,2,12);R('#e8c14a',x+w,y-11,5,2);
}
function lotDesmanche(r,night){const [x,y,w,h]=r,hx=(a,b)=>((a*73856093)^(b*19349663))>>>0;
  // terra batida com manchas, trilhas de pneu e poças de óleo
  R('#5a4636',x,y,w,h);
  for(let k=0;k<46;k++){const a=hx(k,7)%(w-8),b=hx(k,11)%(h-6),c=k%3;R(c===0?'#645040':c===1?'#4e3d30':'#6a5646',x+a,y+b,3+(k%4),1+(k%2))}
  for(const c of ['#4a392c','#4a392c']){}
  R('#4a392c',x+66,y+h-30,2,30);R('#4a392c',x+82,y+h-30,2,30);R('#4a392c',x+70,y+h-30,1,30);R('#6a5646',x+75,y+h-26,1,26);
  for(const [ox,oy,ow] of [[10,30,16],[52,31,12],[104,31,14],[90,12,10]]){R('#2e241c',x+ox,y+oy,ow,3);R('#2e241c',x+ox+2,y+oy+3,ow-4,1);R('#4a3a2c',x+ox+3,y+oy,ow-6,1)}
  R('#3a4a58',x+70,y+h-14,12,3);R('#3a4a58',x+72,y+h-11,8,1);R('#7a98a8',x+72,y+h-14,4,1);
  for(const [gx,gy] of [[x+4,y+h-8],[x+142,y+8],[x+40,y+5]]){R('#4a6a3a',gx,gy,1,3);R('#5a7a44',gx+1,gy+1,1,2);R('#4a6a3a',gx+2,gy,1,3)}
  // carcaças (mesmos carros das ruas, depenados)
  for(const [dx,dy,mod,col,dir,st] of DESMC){const cx=x+dx,cy=y+dy,k=dir>0?0:4,spr=typeof carSpr==='function'?carSpr(mod,col,k):null;
    R('#00000040',cx-12,cy+6,25,3);
    if(spr)g.drawImage(spr,cx-22,cy-22);else R(col,cx-12,cy-5,25,11);
    const wx=mod==='pickup'?9:mod==='fusca'?7:8,hd=cx+dir*(mod==='pickup'?10:8);
    if(st==='blocos'||st==='motor'||st==='portas')for(const mx of [-wx,wx])for(const my of [-6,7]){R('#7a7a74',cx+mx-3,cy+my-2,6,4);R('#a0a098',cx+mx-3,cy+my-2,6,1);R('#5a5a54',cx+mx-3,cy+my+1,6,1)}
    if(st==='capo'||st==='motor'){R('#22222a',hd-4,cy-4,8,8);R('#4a4a52',hd-3,cy-3,5,4);R('#7a7a82',hd-2,cy-3,2,2);if(st==='capo'){R(shd(col,1.1),hd+dir*4-1,cy-5,2,10);R('#00000030',hd+dir*3,cy-4,1,8)}}
    if(st==='portas'){R('#22222a',cx-3,cy-5,6,2);R('#22222a',cx-3,cy+4,6,2);R('#6a3a1c',cx-6,cy-1,3,2)}
    R('#7a3a1c',cx-2,cy-3+(dx%3),2,1);R('#8a4a24',cx+4,cy+1,2,1)}
  // pilha de pneus, sucata e motor em cima de um palete
  for(const [tx,ty] of [[x+44,y+40],[x+49,y+42]]){R('#00000040',tx-1,ty+6,9,2);R('#14141a',tx,ty,8,7);R('#2a2a32',tx+1,ty+1,6,1);R('#3a3a44',tx+2,ty+2,4,3);R('#14141a',tx+3,ty+3,2,1)}
  R('#14141a',x+45,y+36,7,6);R('#3a3a44',x+47,y+38,3,2);R('#14141a',x+47,y+37,3,1);
  for(const [tx,ty] of [[x+4,y+6],[x+10,y+8],[x+138,y+8],[x+142,y+14]]){R('#14141a',tx,ty,6,6);R('#3a3a44',tx+2,ty+2,2,2)}
  {const px=x+100,py=y+36;R('#00000040',px,py+10,22,2);R('#6a5236',px,py+6,20,3);R('#8a6a46',px,py+6,20,1);R('#5a4228',px+3,py+6,2,3);R('#5a4228',px+15,py+6,2,3);
   R('#5a5e66',px+3,py,13,6);R('#7a7e86',px+3,py,13,2);R('#3a3d44',px+5,py+2,3,3);R('#3a3d44',px+10,py+2,3,3);R('#a8323e',px+14,py+1,3,2)}
  for(const [sx,sy,sc] of [[x+112,y+46,'#8a8e96'],[x+118,y+48,'#a8a090'],[x+8,y+44,'#7a7e86'],[x+14,y+46,'#8a3a2a']]){R('#00000030',sx,sy+4,10,1);R(sc,sx,sy,10,4);R(shd(sc,1.25),sx,sy,10,1);R(shd(sc,.7),sx+2,sy+2,3,1)}
  R('#c8ccd2',x+34,y+46,9,2);R('#8a8e96',x+34,y+47,9,1);R('#14141a',x+36,y+44,2,2);
  {const nx=x+84,ny=y+34;R('#00000040',nx-5,ny,10,2);person(nx,ny,{h:'#5a5a5a',s:'#a8764a',b:'#c8a030',l:'#2a3a5a'},0,0)}
  // cerca de chapas: fundo, laterais e frente com o portão ao sul
  desmTopo(x,y,w);
  R('#00000040',x-2,y,w+4,2);
  chapaCerca(x-2,y,3,h,0);chapaCerca(x+w-1,y,3,h,0);
  chapaCerca(x-2,y+h-6,w/2-12+2,6,1);chapaCerca(x+w/2+12,y+h-6,w/2-12+2,6,1);
  for(const gx of [x+w/2-12,x+w/2+11]){R('#3a3d42',gx-1,y+h-8,3,8);R('#6a6e76',gx-1,y+h-8,1,8)}
  R('#8a8e96',x+w/2-10,y+h-3,2,2);R('#a8323e',x+w/2-10,y+h-1,2,1);R('#5a5e66',x+w/2-8,y+h-2,3,1);R('#8a8e96',x+w/2+9,y+h-3,2,2);
  if(night){const k2=Math.min(1,Math.max(0,1-daylight()));g.globalAlpha=.18*k2;R('#fff4c0',x+w-6,y-9,16,14);g.globalAlpha=1}}
const LOTDRAW={fab:lotFabrica,borr:lotBailao,merc:lotMercado,hamb:lotHamb,bote:lotBoteco,boca:lotBoca,posto:lotPosto,campo:lotCampo,praca:lotPraca,lava:lotLava,apoio:lotApoio,desm:lotDesmanche};

// ---------------- rio: ponte, túnel e detalhes ----------------
function ponte(){
  if(VX0>80)return;
  for(const oy of [380,640]){
    if(oy+80<VY0||oy-10>VY1)continue;
    const x1=Math.round(rioX(oy+32)+rioL(oy+32))+16;
    R('#4a4a50',0,oy,x1,2);R('#3a3a40',0,oy+64,x1,2);
    for(let k=2;k<x1;k+=10){R('#2a2a30',k,oy-10,3,12);R('#5a5a64',k,oy-10,3,1);R('#2a2a30',k,oy+64,3,12);R('#5a5a64',k,oy+64,3,1)}
    R('#6a6a72',0,oy-8,x1,2);R('#3a3a42',0,oy-6,x1,1);R('#6a6a72',0,oy+72,x1,2);R('#3a3a42',0,oy+74,x1,1);
    R('#00000040',0,oy+76,x1,3);
  }
}
function tunel(){
  if(!vis(0,740,70,60))return;
  R('#5a564e',0,744,60,56);R('#7a766c',0,744,60,3);for(let k=0;k<60;k+=10)R('#4a463e',k,748,1,52);for(let k=748;k<800;k+=9)R('#4a463e',0,k,60,1);
  R('#0a0a0e',8,762,40,38);R('#14141a',10,764,36,36);for(let k=0;k<36;k+=4)R('#3a3a44',10+k,764,1,36);R('#3a3a44',10,780,36,1);R('#2f6a92',12,790,32,10);
  R('#8a8678',6,760,44,3);
}
function decor(){
  for(const [x,y,k] of DECOR){if(!vis(x-2,y-2,10,12))continue;
    R('#00000038',x,y+7,7,1);
    if(k===0){R('#1f4a8a',x,y,6,8);R('#2f6ac0',x,y,6,1);R('#14305a',x,y+4,6,1)}
    else if(k===1){R('#14141a',x,y+2,6,6);R('#2a2a32',x+1,y+3,2,2);R('#14141a',x+2,y+1,2,2)}
    else if(k===2){R('#8a4a2e',x+1,y+4,5,4);R('#a8603a',x+1,y+4,5,1);R('#3a7a3a',x,y,3,4);R('#4a9a4a',x+3,y+1,3,3)}
    else{R('#c8a050',x,y+2,6,6);R('#8a6a2a',x,y+2,6,1);R('#e8e0d0',x+1,y,4,2)}}
}
function montaFios(){ // fios horizontais entre postes vizinhos da mesma fileira, desenhados uma vez numa camada
  WC=document.createElement('canvas');WC.width=W;WC.height=H;const c=WC.getContext('2d');
  c.fillStyle='#1a1a20';
  for(const [i,j] of WIRE.ar){const a=UPOSTM[i],b=UPOSTM[j],ax=a[0]+1,bx=b[0]+1,y0=a[1]-22,d=bx-ax,sag=Math.min(5,1+d*.025);
    for(let k=0;k<3;k++){c.globalAlpha=.85-k*.12;for(let x=ax;x<=bx;x++){const u=(x-ax)/d;c.fillRect(x,Math.round(y0+k*2+Math.sin(u*Math.PI)*(sag+k*.6)),1,1)}}}
  c.globalAlpha=1;
}
function fios(){
  if(!WC)montaFios();
  const x0=Math.max(0,Math.floor(VX0)),y0=Math.max(0,Math.floor(VY0)),x1=Math.min(W,Math.ceil(VX1)),y1=Math.min(H,Math.ceil(VY1));
  if(x1>x0&&y1>y0){const sv=g.imageSmoothingEnabled;g.imageSmoothingEnabled=false;g.drawImage(WC,x0,y0,x1-x0,y1-y0,x0,y0,x1-x0,y1-y0);g.imageSmoothingEnabled=sv}
}
function aguaBrilho(){
  for(let i=0;i<10;i++){const y=((t*10+i*83)%H),x=Math.round(rioX(y)+(hs(i,Math.floor(t/6))-.5)*rioL(y)*1.2);if(y<VY0||y>VY1||x>VX1+4)continue;if(naPonte(y))continue;g.globalAlpha=.5;R('#9ac8e8',x-1,Math.round(y),3,1);g.globalAlpha=1}
}
function lixoRio(){ // sacolas e garrafas que passam boiando
  for(let i=0;i<3;i++){const y=((t*7+i*271)%H),x=Math.round(rioX(y)+Math.sin(y/9+i)*5);if(y<VY0||y>VY1||x>VX1||naPonte(y))continue;R(['#e8e0d0','#c8322a','#4a8a48'][i],x,Math.round(y),3,2)}
}

// ---------------- colisões ----------------
function montaSol(){
  FSOL.length=0;
  const bus=[UPAD[0]+10,UPAD[1]+8,62,24];sol(...bus);
  for(const c of HOUSES)sol(c.x,c.y,c.w,c.h);
  for(const k of ['alugaA','alugaB','borr','merc','hamb','bote','boca','lava','apoio','fab'])sol(...LOTS[k]);
  // posto: só o corpo das bombas, a cobertura (postes) e a lojinha; o chão é livre
  {const G=postoGeo();for(const bx of G.bombas)sol(bx-5,G.ilhaY,22,G.ilhaH);for(const [px,py] of G.pil)sol(px,py+3,3,3);sol(208+G.dS[0],338+G.dS[1],44,20)}
  // campo: alambrado com portão ao sul
  {const [x,y,w,h]=LOTS.campo;sol(x,y,w,2);sol(x,y,2,h);sol(x+w-2,y,2,h);sol(x,y+h-2,w/2-14,2);sol(x+w/2+14,y+h-2,w/2-14,2)}
  // desmanche: cercado com portão ao sul, carros e pneus dentro
  {const [x,y,w,h]=LOTS.desm;sol(x,y-4,w,6);sol(x,y,2,h);sol(x+w-2,y,2,h);sol(x,y+h-4,w/2-12,4);sol(x+w/2+12,y+h-4,w/2-12,4);for(const [dx,dy] of DESMC)sol(x+dx-13,y+dy-5,26,11);sol(x+44,y+36,13,13);sol(x+100,y+38,21,9);sol(x+80,y+31,8,4)}
  // praça: coreto e barracas
  {const [x,y]=LOTS.praca;for(const [dx,dy,sw,sh2] of PRSOL)sol(x+dx,y+dy,sw,sh2)}
  // rio (a ponte e o convés ficam livres) e túnel
  for(let y=0;y<H;y+=4){if(y+4>PONTE[1]&&y<PONTE[1]+PONTE[3]||y+4>PONTE2[1]&&y<PONTE2[1]+PONTE2[3])continue;sol(0,y,Math.round(rioX(y+2)+rioL(y+2))+1,4)}
  sol(0,744,60,56);
  for(const f of UFLOR)sol(...f);
}

// ---------------- montagem e desenho ----------------
montaChao();montaArvores();montaSol();
SC.favela={w:W,h:H,x0:0,x1:W,y0:0,y1:H,sol:FSOL};
const AVISO={
  merc:'A Esquina da Carne ainda não abriu.',hamb:'A Hamburgueria da Tia Vera está fechada por enquanto.',bote:'O Boteco do Zé está de portas fechadas.',
  borr:'O Bailão está fechado.',lava:'O lava-jato está fechado.',apoio:'A porta está fechada. Tem uma folha colada: "reunião em breve".',
  alugaA:'Placa na porta: ALUGA-SE. Ninguém atende.',alugaB:'Placa na porta: ALUGA-SE. Ninguém atende.',
  fab:'A fábrica está abandonada. O portão está fechado com corrente grossa e um cadeado enferrujado.'
};
const PORTAL={};for(const k in AVISO){const r=LOTS[k];PORTAL[k]=[k==='fab'?r[0]+r[2]/2:k==='bote'?r[0]+r[2]/2-5:k==='borr'?r[0]+r[2]/2:k==='merc'||k==='hamb'?r[0]+r[2]-15:k==='apoio'?r[0]+r[2]/2:k==='lava'?r[0]+r[2]/2:r[0]+r[2]/2,r[1]+r[3]+4]}
for(const a of ALUGA){const k='aluga'+a.k.toUpperCase(),[rx,,rw]=a.r;PORTAL[k][0]=rx+3+((hs(a.s,2)*(rw-14))|0)+4} // porta das casas de aluguel: no centro da porta desenhada
OBS.favela=[{x:UPAD[0]+10+31,y:UPAD[1]+8+12,my:-5,r:24,z:[UPAD[0]+10,UPAD[1]+8,62,24],f(){onibus()}}];
for(const k in AVISO)OBS.favela.push({x:PORTAL[k][0],y:PORTAL[k][1],my:-20,r:20,f(){if(dlg||P.dead)return;if(k==='borr'&&window.bailaoPorta)return window.bailaoPorta();if((k==='alugaA'||k==='alugaB')&&window.favPorta)return favPorta(k==='alugaA'?'favA':'favB');say(AVISO[k],5)}});
// praça: carrinho de comida (vende de verdade) e a mesa de dominó
{const [px,py]=LOTS.praca;
 OBS.favela.push({x:px+121,y:py+72,my:-22,r:22,f(){if(dlg||P.dead)return;
   LOJAR.carrinho=LOJAR.carrinho||{nome:'Carrinho do Beto',fala:'Pastel quentinho, torresmo na hora, cerveja no gelo! Chega mais, freguês.',itens:[{n:'Pastel de carne',p:600,k:'pastel'},{n:'Torresmo',p:400,k:'torresmo'},{n:'Ovo cozido',p:200,k:'ovo'},{n:'Refrigerante',p:600,k:'sete_refri'},{n:'Cerveja gelada (levar)',p:550,k:'cerveja'},{n:'Cigarro avulso',p:120,k:'cigarro'}]};
   talk([['Beto','Pastel quentinho, torresmo na hora! O que vai ser?']],function(){abrirLoja('carrinho')})}},
 {x:px+19,y:py+76,my:-20,r:24,f(){if(dlg||P.dead)return;if(window.dominoAbrir)window.dominoAbrir()}});}
// brilho dos postes e do carrinho da praça à noite
{const dcl2=drawCarLights;drawCarLights=function(dl){dcl2.apply(this,arguments);if(sc!=='favela'||dl>=.6)return;
  const [x,y,w,h]=LOTS.praca;if(!vis(x-30,y-20,w+60,h+40))return;const k=Math.min(1,(.6-dl)/.35),fl=.96+.04*Math.sin(t*7+x);
  for(const [a,b] of PRPOSTES)luzJ(x+a-2,y+b-26,40,.36*k*fl,.85,'255,236,170');luzJ(x+66,y+72,44,.26*k*fl,.7,'255,214,140');luzJ(x+121,y+60,22,.3*k,.8,'255,190,110')}}
{const G=postoGeo(),by=G.ilhaY+G.ilhaH+3;OBS.favela.push({x:G.bombas[0]+6,y:by,my:-34,r:28,f(){abrirBomba()}},{x:G.bombas[1]+6,y:by,my:-34,r:28,f(){abrirBomba()}});window.PUMPSF=[[G.bombas[0]+6,by-4],[G.bombas[1]+6,by-4]]}
function drawFavela(){
  const night=daylight()<.5;
  {const x0=Math.max(0,Math.floor(VX0)),y0=Math.max(0,Math.floor(VY0)),x1=Math.min(W,Math.ceil(VX1)),y1=Math.min(H,Math.ceil(VY1));if(x1>x0&&y1>y0){const sv=g.imageSmoothingEnabled;g.imageSmoothingEnabled=false;g.drawImage(CH,x0,y0,x1-x0,y1-y0,x0,y0,x1-x0,y1-y0);g.imageSmoothingEnabled=sv}}
  aguaBrilho();lixoRio();ponte();tunel();decor();desenhaLatas();
  for(const k in LOTDRAW){const r=LOTS[k];if(vis(r[0]-4,r[1]-8,r[2]+8,r[3]+14))LOTDRAW[k](r,night,t)}
  for(const c of HOUSES)casa(c,night);
  for(const a of ALUGA){const [x,y,w,h]=a.r;casa({x,y,w,h,s:a.s,aluga:true,fid:a.k==='a'?'favA':'favB'},night)}
  for(const [x,y,r] of UARV){if(x<VX0-14||x>VX1+14||y<VY0||y>VY1+r*2+10)continue;rarv(x,y,r)}
  for(const [x,b] of UPOST){if(x<VX0-4||x>VX1+4||b<VY0||b>VY1+30)continue;poste(x,b)}
  for(const [x,b,tr] of UPOSTM){if(x<VX0-6||x>VX1+6||b<VY0||b>VY1+30)continue;posteM(x,b,tr)}
  // luzes das janelas e dos lotes à noite
  if(night){for(const c of HOUSES){if(!vis(c.x,c.y,c.w,c.h))continue;if(hs(c.s,17)<.5)luzS(c.x+c.w/2,c.y+c.h+4,c.w*.7,10,'#ffd890',.14)}}
  {const dx=UPAD[0]+620,dy=UPAD[1]-146;VX0-=dx;VX1-=dx;VY0-=dy;VY1-=dy;g.save();g.translate(dx,dy);drawPonto(true);g.restore();VX0+=dx;VX1+=dx;VY0+=dy;VY1+=dy}
}
window.SUBDRAW=window.SUBDRAW||{};window.SUBDRAW.favela=drawFavela;
// brilho do boteco à noite, por cima da escuridão (a entrada aberta acende e a luz escorre para a calçada)
{const dcl=drawCarLights;drawCarLights=function(dl){dcl.apply(this,arguments);if(sc!=='favela'||dl>=.6)return;
  const [x,y,w,h]=LOTS.bote;if(!vis(x-30,y,w+60,h+30))return;const k=Math.min(1,(.6-dl)/.35),fl=.97+.03*Math.sin(t*6)*Math.sin(t*2.1);
  luzJ(x+55,y+h-22,36,.5*k*fl,.8,'255,214,140');{const G=postoGeo();luzJ(G.bombas[0]+20,G.ilhaY+14,58,.32*k,.7,'255,246,220');luzJ(248+G.dS[0]+22,338+G.dS[1]+10,26,.3*k,.8,'255,230,170')}luzJ(x+55,y+h+2,46,.28*k,.35,'255,214,140');luzJ(x+w-6,y+h-14,12,.35*k,1,'255,226,150')}}
// árvores à frente do jogador (base mais abaixo que ele e copa cobrindo o corpo): redesenhadas por cima
window.arvoresFrenteFavela=function(){fios();postoFrente(); // os fios passam por cima do jogador, dos carros e do povo
  const ax=P.x,ay=P.y,m=dirigindo?16:6;for(const [x,y,r] of arvFrenteSel(UARV,ax,ay,m))rarv(x,y,r,1)};

// ---------- latinhas da favela (mesmas regras das do centro: E pega, cabem 5/15/25, voltam todo dia) + Fumaça, comprador do desmanche (preço fixo) ----------
const LATAF=[];let latasGeradas=false;
function geraLatas(){
  if(latasGeradas||!window.FAVT)return;latasGeradas=true;
  const T=window.FAVT;let s=20261204;const rnd=()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296};
  const ok=(x,y)=>{const t=T[y*W+x];return (t===1||t===7||t===0)&&!hitF(x,y)};
  let tent=0;
  while(LATAF.length<34&&tent++<6000){
    const x=Math.floor(30+rnd()*(W-60)),y=Math.floor(30+rnd()*(H-60));
    if(!ok(x,y)||!ok(x+3,y+4)||!ok(x-2,y)||!ok(x,y+8))continue;
    if(LATAF.some(c=>Math.abs(c.x-x)<46&&Math.abs(c.y-y)<46))continue;
    const q={x,y,g:false};LATAF.push(q);
    OBS.favela.push({x:q.x,y:q.y,r:14,my:-8,hide:()=>q.g,f(){
      if(dlg||P.dead)return;
      if(pack.lata>=cap())return say(sack?'O saco está cheio. Venda no ferro-velho.':'Só cabem 5 latinhas. Venda no ferro-velho ou ache um saco.');
      q.g=true;pack.lata++}});
  }
}
function hitF(x,y){const S=SC.favela.sol;for(const r of S)if(x>=r[0]&&x<r[0]+r[2]&&y>=r[1]&&y<r[1]+r[3])return true;return false}
function desenhaLatas(){
  geraLatas();
  for(const c of LATAF){if(c.g||c.x<VX0-6||c.x>VX1+6||c.y<VY0-6||c.y>VY1+6)continue;
    const v=((c.x*7+c.y*3)%5+5)%5,lb=['#c8402f','#3a6ab0','#3a8a4a','#d8a830','#c8402f'][v],x=c.x,y=c.y;
    g.globalAlpha=.3;R('#0a0a10',x-1,y+4,6,2);g.globalAlpha=1;
    if(v===1||v===4){R('#8a8d92',x-1,y+2,5,3);R('#c9ccd0',x-1,y+1,5,3);R('#e8eaee',x-1,y+1,5,1);R(lb,x+1,y+1,2,3);R('#6a6d72',x+3,y+2,1,2);R('#a8abb0',x-1,y+2,1,2)}
    else if(v===3){R('#8a8d92',x,y+3,4,2);R('#c9ccd0',x,y+2,4,2);R('#e8eaee',x+1,y+2,2,1);R(lb,x+1,y+3,1,1);R('#a8abb0',x-1,y+4,2,1)}
    else{R('#8a8d92',x,y+4,3,1);R('#c9ccd0',x,y,3,4);R('#e8eaee',x,y,3,1);R(lb,x,y+2,3,1+(v===0?1:0));R('#6a6d72',x+2,y+1,1,3)}
    if(Math.sin(t*3+x*.7+y*.3)>.93)R('#ffffff',x+1,y+((v===1||v===4)?1:0),1,1)}
}
setInterval(function(){if(!LATAF.length)return;if(NT.canDiaF!==day()){NT.canDiaF=day();LATAF.forEach(function(q){q.g=false})}},1500);
// Fumaça: compra latinha por R$ 0,60 fixo (acima dos R$ 0,40 iniciais do Zeca, e nunca sobe)
const FUMACA_P=60;
{const [dx,dy]=LOTS.desm;
 OBS.favela.push({x:dx+84,y:dy+36,my:-22,r:20,f(){if(dlg||P.dead)return;
   const n=pack.lata||0;
   const vende=()=>{const v=n*FUMACA_P;money+=v;pack.lata=0;say('Fumaça conferiu o peso: '+n+' latinhas por '+fm(v)+'.',5);lembrar('fumaca1','Fumaça','O Fumaça do desmanche paga '+fm(FUMACA_P)+' fixo por latinha. Não negocia, mas paga na hora.')};
   if(!n)return talk([['Fumaça','Latinha eu pago '+fm(FUMACA_P)+' cada, preço fechado. Traz que eu compro tudo.'],['Fumaça','Mas sem latinha eu não tenho o que pesar, rapaz.']]);
   talk([['Fumaça','Opa, latinha! Pago '+fm(FUMACA_P)+' cada, preço fechado, não mexo nisso.']],vende)}})}
// utilidades para os testes
window.FAVDBG={sol:()=>SC.favela.sol,casas:()=>HOUSES,lotes:()=>LOTS,portas:()=>PORTAL,chegada:()=>[UPAD[0]+84,UPAD[1]+48],pad:()=>UPAD,
  alvos:()=>{const o=[];for(const k in PORTAL)o.push([k,PORTAL[k][0],PORTAL[k][1]+4]);for(const [x,y] of PUMPSF)o.push(['bomba',x,y+8]);return o}};
})();
