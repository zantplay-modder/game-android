// luz suave (gradiente radial em elipse, mistura aditiva): substitui os retângulos de brilho. Usada na fachada à noite e no interior do bar.
const LUZC={};
function luzS(x,y,rx,ry,cor,a){
  if(a<=.004||x+rx<VX0||x-rx>VX1||y+ry<VY0||y-ry>VY1)return;
  let s=LUZC[cor];
  if(!s){s=document.createElement('canvas');s.width=s.height=64;const c=s.getContext('2d'),r=parseInt(cor.slice(1,3),16),gg=parseInt(cor.slice(3,5),16),b=parseInt(cor.slice(5,7),16),gr=c.createRadialGradient(32,32,0,32,32,32);
    for(const [p,al] of [[0,1],[.18,.7],[.4,.36],[.65,.13],[.85,.035],[1,0]])gr.addColorStop(p,'rgba('+r+','+gg+','+b+','+al+')');
    c.fillStyle=gr;c.fillRect(0,0,64,64);LUZC[cor]=s}
  const a0=g.globalAlpha,c0=g.globalCompositeOperation,m0=g.imageSmoothingEnabled;
  g.globalAlpha=Math.min(1,a);g.globalCompositeOperation='lighter';g.imageSmoothingEnabled=true;
  g.drawImage(s,Math.round(x-rx),Math.round(y-ry),Math.round(rx*2),Math.round(ry*2));
  g.globalAlpha=a0;g.globalCompositeOperation=c0;g.imageSmoothingEnabled=m0;
}
// ================= ÁREA RURAL (acessível só pelo ônibus) =================
// Só o exterior: ruas, lotes, colisões, dia/noite, postes e o ponto de ônibus.
// Os prédios são cenário com colisão (sem portas que abrem, sem NPCs). Placas sem letras: em branco ou com símbolo.
// Proporções iguais às da área residencial: porta 9x14 (moldura 11x15), asfalto 40 px, calçada 12 px,
// estrada de terra com a largura de uma calçada (12 px). Mundo 1260 x 800.
(function(){
'use strict';
const W=1260,H=800,SW=12;
window.RURW=W;window.RURH=H;
const inf=(r,d)=>[r[0]-d,r[1]-d,r[2]+2*d,r[3]+2*d];
const dentro=(r,x,y)=>x>=r[0]&&x<r[0]+r[2]&&y>=r[1]&&y<r[1]+r[3];
const hs=(a,b)=>rhs(a|0,b|0);

// ---------------- malha ----------------
const UH=[[0,150,W,40],[0,400,W,40]];                                   // estradas asfaltadas horizontais
const UV=[[60,150,40,H-150],[1160,150,40,410],[400,440,40,96]];          // verticais: oeste (até a borda), leste, ramal da vila
const UASF=[...UH,...UV],USIDE=UASF.map(r=>inf(r,SW));
// trânsito e pedestres da área rural (mesmo sistema do centro e da área residencial; bem menos movimento)
window.RUHR=UH.map(r=>{const cy=r[1]+20;return{y:[cy+10,cy-10],a:r[0],b:r[0]+r[2]}});
window.RUVR=UV.map(r=>{const cx=r[0]+20;return{x:[cx-10,cx+10],y0:r[1],y1:r[1]+r[3]}});
window.RUPEDL=[];for(const r of UH)RUPEDL.push(['h',r[1]-6,r[0],r[0]+r[2]],['h',r[1]+r[3]+6,r[0],r[0]+r[2]]);for(const r of UV)RUPEDL.push(['v',r[0]-6,r[1],r[1]+r[3]],['v',r[0]+r[2]+6,r[1],r[1]+r[3]]);
// frota da roça: caminhonetes (de feno, enferrujadas), carros velhos e fuscas, em cores desbotadas
window.RUCARMOD=['pickup','pickup','pickupV','pickupV','pickupF','pickupF','velho','velho','fusca'];
window.RUCARCOL=['#8a3a2a','#b8b0a0','#6a7a5a','#8a8e96','#c8a870','#3a5a7a','#a8a090','#7a6a3a','#9a4a32','#d8d0b8'];
const UPAD=[112,688,150,62];                                             // ponto de ônibus (mesmo tamanho do da área residencial)
const UPADB=[UPAD[0],UPAD[1],86,UPAD[3]],UPADC=[UPAD[0]+86,UPAD[1],UPAD[2]-86,UPAD[3]];
const UTERRA=[[393,202,12,186],[870,202,12,186],[112,548,1036,12],[740,452,12,310],[112,750,640,12]]; // estradas de terra (12 px, ligadas às calçadas)
const UTRILHA=[[190,336,10,52],[647,366,10,22],[981,330,10,58],[1037,526,10,22],[837,524,10,24],[359,662,10,88],[1105,118,12,20],[305,130,14,8]]; // caminhos dentro dos lotes
const UFLOR=[[0,0,W,40],[0,40,48,98],[0,202,48,186],[0,452,48,H-452],[1212,40,48,98],[1212,202,48,186],[1212,452,48,H-452],[48,768,W-48,32]]; // floresta da borda
const UMATO=[772,580,432,174];                                           // terreno abandonado (mato alto)
const UQUINTAL=[[456,522,280,26],[282,300,96,60],[56,124,40,10],[270,688,28,54],[384,694,56,42],[458,662,76,34]];        // terra batida: pátio do bar, galinheiro, curral
const USOL=[],UJAN=[],ULAMP=[],UAGUA=[],UOBJ=[];
const sol=(x,y,w,h)=>USOL.push([x,y,w,h]);
const inAsf=(x,y)=>UASF.some(r=>dentro(r,x,y))||dentro(UPADB,x,y);
const inSide=(x,y)=>USIDE.some(r=>dentro(r,x,y))||dentro(UPADC,x,y);

// ---------------- água (lago do pesqueiro, açude da fazenda, riacho) ----------------
const LAGOS=[{cx:1112,cy:86,rx:82,ry:31,doca:[1104,60,14,76],f:[[2,.10,.7],[3,.08,2.1],[5,.05,4.0],[7,.025,1.3]],deck:[[1090,58,42,12]]},{cx:630,cy:690,rx:68,ry:31,doca:[622,652,14,34],f:[[2,.12,.5],[3,.10,2.3],[4,.07,.8],[5,.05,3.4],[7,.03,1.9]]}];
const lagoR=(l,x,y)=>{const dx=(x-l.cx)/l.rx,dy=(y-l.cy)/l.ry;let r=1;if(l.f){const a=Math.atan2(dy,dx);for(const [k,A,p] of l.f)r+=A*Math.sin(k*a+p)}return Math.sqrt(dx*dx+dy*dy)/r}; // <=1: dentro da água (o lago do pesqueiro tem contorno irregular)
const RIACHO=[[1118,206],[1110,236],[1122,270],[1114,306],[1122,342],[1126,386]];
const PONTE=[1098,342,46,16];
const riachoX=y=>{for(let i=0;i<RIACHO.length-1;i++){const [x0,y0]=RIACHO[i],[x1,y1]=RIACHO[i+1];if(y>=y0&&y<=y1)return x0+(x1-x0)*(y-y0)/(y1-y0)}return -99};
const naAgua=(x,y)=>LAGOS.some(l=>lagoR(l,x,y)<=1)||(y>=208&&y<384&&Math.abs(x-riachoX(y))<=5);

// ---------------- lotes e prédios ----------------
// casas no padrão da área residencial: [x,y,w,h,telhado,parede]
const UCASAS=[
 [276,64,72,66,'#7a2e2a','#a89a82'],      // (antiga casinha vermelha do topo: hoje é o mercadinho; o índice fica para os outros prédios manterem o visual)
 [152,266,86,70,'#8a2a34','#c8b890'],     // fazenda oeste
 [944,260,84,70,'#6a4434','#a89880'],     // fazenda leste
 [300,592,128,70,'#3a3e4a','#c8b890'],    // casa grande (fazenda do açude)

];
const CERCAS=[ // [o, x, y, comprimento, portões [[a,b]], tipo] — portões com 16 px de vão
 ['h',118,208,270,[],'m'],['v',118,208,176,[],'m'],['v',388,208,176,[],'m'],['h',118,384,270,[[187,203]],'m'],               // fazenda oeste
 ['h',412,208,452,[],'m'],['v',412,208,176,[],'m'],['v',864,208,176,[],'m'],['h',412,384,452,[[644,660]],'m'],               // fazenda do celeiro
 ['h',894,208,250,[],'m'],['v',894,208,176,[],'m'],['v',1144,208,176,[[342,358]],'m'],['h',894,384,250,[[978,994]],'m'],     // fazenda do riacho (portão da ponte)
 ['h',958,458,184,[],'m'],['v',958,458,86,[],'m'],['v',1142,458,86,[],'m'],['h',958,544,184,[[1034,1050]],'m'],              // igreja
 ['h',118,566,616,[],'m'],['v',734,566,178,[[640,656]],'m'],['h',268,744,466,[[356,372]],'m'],['v',268,682,62,[],'m'],['h',118,682,150,[],'m'],['v',118,566,116,[],'m'], // fazenda do açude
 ['h',772,578,432,[],'a'],['v',772,578,176,[[650,668]],'a'],['v',1204,578,176,[],'a'],['h',772,754,432,[],'p'],                // terreno abandonado (arame e muro)
 ['h',372,132,276,[[502,518]],'m',2],['v',372,44,88,[],'m'],['v',648,44,88,[],'m'],['h',372,44,276,[],'a']                  // propriedade da Ônix (o portão nunca deixa passar: de dia, um guarda; de noite, cadeado)
];

// ---------------- chão pré-calculado (uma vez) ----------------
let CH=null;
function montaChao(){
  const T=new Uint8Array(W*H),D=new Uint32Array(W*H);window.RURT=T; // mapa de tipos de piso (usado pelo som dos passos)
  const u32=h=>{const n=parseInt(h.slice(1),16);return (255<<24|(n&255)<<16|(n>>8&255)<<8|n>>16)>>>0};
  const CC={},cor=h=>CC[h]||(CC[h]=u32(h));
  const marca=(r,v)=>{const x0=Math.max(0,r[0]|0),x1=Math.min(W,(r[0]+r[2])|0),y0=Math.max(0,r[1]|0),y1=Math.min(H,(r[1]+r[3])|0);for(let y=y0;y<y1;y++)T.fill(v,y*W+x0,y*W+x1)};
  const ty=(x,y)=>x<0||y<0||x>=W||y>=H?0:T[y*W+x];
  const px=(c,x,y,m)=>{if(x<0||y<0||x>=W||y>=H)return;const i=y*W+x;if(m===undefined||(m&(1<<T[i])))D[i]=cor(c)};
  const rt=(c,x,y,w,h,m)=>{for(let yy=y;yy<y+h;yy++)for(let xx=x;xx<x+w;xx++)px(c,xx,yy,m)};
  // tipos: 0 grama | 1 calçada | 2 asfalto | 4 terra | 5 água | 6 chão de floresta | 7 plantação | 8 terra batida | 9 mato alto
  for(const f of UFLOR)marca(f,6);
  marca(UMATO,9);
  marca([374,46,272,86],9);marca([476,96,68,36],8);marca([498,108,24,24],8); // propriedade da Ônix: mato alto e chão batido em volta do mausoléu
  for(const q of UQUINTAL)marca(q,8);
  for(const q of [...UTERRA,...UTRILHA])marca(q,4);
  for(const r of USIDE)marca(r,1);marca(UPADC,1);
  for(const r of UASF)marca(r,2);marca(UPADB,2);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(naAgua(x,y))T[y*W+x]=5;
  const ROCA=[[124,214,128,42],[424,216,150,64],[588,216,264,64],[424,294,150,80],[126,574,166,104],[462,576,152,66],[302,214,42,40],[902,214,150,36],[1046,264,50,66]];
  for(const r of ROCA)marca(r,7);
  // grama e floresta em blocos de 4 px, com manchas grandes e suaves (mesma paleta da área residencial)
  for(let by=0;by<H;by+=4)for(let bx=0;bx<W;bx+=4){
    let v=.6*rcsNoise(bx,by,150,11)+.4*rcsNoise(bx,by,56,12)+(hs(bx+311,by+77)-.5)*.07;
    for(let y=by;y<by+4&&y<H;y++)for(let x=bx;x<bx+4&&x<W;x++){const t=T[y*W+x];
      if(t===0){const seco=rcsNoise(bx,by,110,13)>.66,P=seco?RCS_DRY:RCS_PAL;D[y*W+x]=cor(P[Math.max(0,Math.min(P.length-1,Math.floor((v-.18)/.62*P.length)))])}
      else if(t===6){const P=RCS_PALO;D[y*W+x]=cor(P[Math.max(0,Math.min(P.length-1,Math.floor((v-.2)/.6*P.length)))])}
      else if(t===9)D[y*W+x]=cor(['#2e3a1e','#34401f','#3a4422','#2a3419'][Math.floor(v*3.99)])}
  }
  // tufos, folhas e flores raras na grama; capim alto no terreno abandonado
  for(let gy=2;gy<H-4;gy+=5)for(let gx=2;gx<W-4;gx+=5){
    const q=hs(gx*3+11,gy*5+3),x=gx+Math.floor(hs(gy,gx+9)*4),y=gy+Math.floor(hs(gx+4,gy)*4),t=ty(x,y);
    if(t===0&&ty(x+3,y)===0){if(q<.09){px('#24331f',x,y);px('#3c4e34',x+1,y-1);px('#3c4e34',x+1,y);px('#24331f',x+2,y)}else if(q<.11)px(['#55462a','#4a4028'][gx%2],x,y),px('#55462a',x+1,y);else if(q<.112)px(['#c8c2a8','#c8bc8a'][gx%2],x,y)}
    else if(t===9){if(q<.55){const c=q<.2?'#5a6a2a':q<.4?'#6a6a2c':'#4a5a24';px(c,x,y);px(c,x,y-1);px(c,x,y-2);px(c,x+1,y-1);if(q<.06)px('#8a8a3a',x,y-3)}}
    else if(t===6&&q<.18)px('#0c1610',x,y),px('#0c1610',x+1,y);
  }
  // asfalto: dois tons em manchas grandes, granulação fina e sarjeta
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(T[i]!==2)continue;const q=hs(x*7+3,y*13+1);
    D[i]=q<.028?cor(RCH_C.asfL):q>.978?cor(RCH_C.asfD):cor(RCH_C.asf[rcsNoise(x,y,96,21)>.55?1:0])}
  // calçadas: lajes alinhadas às juntas de 12 px, detalhes raros
  const CAL=2;
  const laje=(x0,y0,w,h,k)=>{const q=hs(x0*5+k,y0*3+11),c=q<.08?RCH_C.lajeL:RCH_C.laje[Math.floor(hs(x0+k,y0)*3)];rt(c,x0,y0,w,h,CAL);
    const s=hs(x0+17,y0+k*7);if(s<.06)rt(RCH_C.mancha,x0+2+Math.floor(hs(x0,y0+1)*6),y0+3+Math.floor(hs(x0+1,y0)*5),3,2,CAL);else if(s<.075)px(RCH_C.folha[0],x0+4,y0+5,CAL);else if(s<.09){px(RCH_C.broto[0],x0+w-1,y0+5,CAL);px(RCH_C.broto[1],x0+w-1,y0+4,CAL)}};
  for(let y=0;y<H;y+=12)for(let x=0;x<W;x+=12){laje(x,y,12,12,4);rt(RCH_C.junta,x,y,1,12,CAL);rt(RCH_C.junta,x,y,12,1,CAL)} // base (pontas sem saída)
  for(const h of UH){const f=inf(h,SW);for(const by of [f[1],f[1]+f[3]-SW])for(let x=f[0];x<f[0]+f[2];x+=12){laje(x,by,Math.min(12,f[0]+f[2]-x),SW,1);rt(RCH_C.junta,x,by,1,SW,CAL)}}
  for(const v of UV){const f=inf(v,SW);for(const bx of [f[0],f[0]+f[2]-SW])for(let y=f[1];y<f[1]+f[3];y+=12){laje(bx,y,SW,Math.min(12,f[1]+f[3]-y),2);rt(RCH_C.junta,bx,y,SW,1,CAL)}}
  {const P=UPADC;for(let y=P[1];y<P[1]+P[3];y+=12)for(let x=P[0];x<P[0]+P[2];x+=12){laje(x,y,Math.min(12,P[0]+P[2]-x),Math.min(12,P[1]+P[3]-y),3);rt(RCH_C.junta,x,y,1,12,CAL);rt(RCH_C.junta,x,y,12,1,CAL)}}
  // guia clara e sombra na sarjeta
  const gu=[],sa=[];
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const t=T[y*W+x];
    if(t===1){if(ty(x-1,y)===2||ty(x+1,y)===2||ty(x,y-1)===2||ty(x,y+1)===2)gu.push(x,y)}
    else if(t===2){if(ty(x-1,y)===1||ty(x+1,y)===1||ty(x,y-1)===1||ty(x,y+1)===1)sa.push(x,y,0);else if(ty(x-2,y)===1||ty(x+2,y)===1||ty(x,y-2)===1||ty(x,y+2)===1)sa.push(x,y,1)}}
  for(let k=0;k<gu.length;k+=2)D[gu[k+1]*W+gu[k]]=cor(RCH_C.guia);
  for(let k=0;k<sa.length;k+=3)D[sa[k+1]*W+sa[k]]=cor(sa[k+2]?RCH_C.sarj2:RCH_C.sarj);
  // tracejado amarelo (sem tracejado nos cruzamentos), faixas de pedestre e rampas com piso tátil
  const cruz=(x,y)=>UH.some(h=>dentro(h,x,y))&&UV.some(v=>dentro(v,x,y));
  const ZEB=[];
  for(const h of UH)for(const v of UV){
    if(!(v[0]<h[0]+h[2]&&v[0]+v[2]>h[0]&&v[1]<h[1]+h[3]&&v[1]+v[3]>h[1]))continue;
    if(v[1]<h[1]-6)for(let x=v[0]+3;x<v[0]+v[2]-3;x+=6)ZEB.push([x,h[1]-10,3,7,0,v[0]+20]);
    if(v[1]+v[3]>h[1]+h[3]+6)for(let x=v[0]+3;x<v[0]+v[2]-3;x+=6)ZEB.push([x,h[1]+h[3]+3,3,7,0,v[0]+20]);
    if(h[0]<v[0]-6)for(let y=h[1]+3;y<h[1]+h[3]-3;y+=6)ZEB.push([v[0]-10,y,7,3,1,h[1]+20]);
    if(h[0]+h[2]>v[0]+v[2]+6)for(let y=h[1]+3;y<h[1]+h[3]-3;y+=6)ZEB.push([v[0]+v[2]+3,y,7,3,1,h[1]+20]);
  }
  for(const h of UH){const cy=h[1]+20;for(let x=h[0]+4;x<h[0]+h[2]-6;x+=14){if(cruz(x+3,cy)||ZEB.some(z=>x<z[0]+z[2]+3&&x+7>z[0]-3&&cy<z[1]+z[3]+3&&cy+2>z[1]-3))continue;rt(rcsNoise(x,cy,140,33)>.6?RCH_C.trD:RCH_C.tr,x,cy-1,7,2,4)}}
  for(const v of UV){const cx=v[0]+20;for(let y=v[1]+4;y<v[1]+v[3]-6;y+=14){if(cruz(cx,y+3)||ZEB.some(z=>cx<z[0]+z[2]+3&&cx+2>z[0]-3&&y<z[1]+z[3]+3&&y+7>z[1]-3))continue;rt(rcsNoise(cx,y,140,33)>.6?RCH_C.trD:RCH_C.tr,cx-1,y,2,7,4)}}
  for(const z of ZEB)for(let y=z[1];y<z[1]+z[3];y++)for(let x=z[0];x<z[0]+z[2];x++){const o=Math.abs((z[4]?y:x)-z[5]),pn=Math.abs(o-6)<=1||Math.abs(o-14)<=1,q=hs(x*3+1,y*5+2);px(pn&&q<.1?RCH_C.faixaG2:pn&&q<.45?RCH_C.faixaG:RCH_C.faixa,x,y,4)}
  const tatil=(x,y,w,h)=>{rt(RCH_C.rampa,x-1,y-1,w+2,h+2,CAL);rt(RCH_C.tatil,x,y,w,h,CAL);for(let yy=y;yy<y+h;yy+=2)for(let xx=x+((yy-y)>>1)%2;xx<x+w;xx+=2)px(RCH_C.tatilP,xx,yy,CAL)};
  for(const h of UH)for(const v of UV){
    if(!(v[0]<h[0]+h[2]&&v[0]+v[2]>h[0]&&v[1]<h[1]+h[3]&&v[1]+v[3]>h[1]))continue;
    if(v[1]<h[1]-6){tatil(v[0]-5,h[1]-10,4,7);tatil(v[0]+v[2]+1,h[1]-10,4,7)}
    if(v[1]+v[3]>h[1]+h[3]+6){tatil(v[0]-5,h[1]+h[3]+3,4,7);tatil(v[0]+v[2]+1,h[1]+h[3]+3,4,7)}
    if(h[0]<v[0]-6){tatil(v[0]-10,h[1]-5,7,4);tatil(v[0]-10,h[1]+h[3]+1,7,4)}
    if(h[0]+h[2]>v[0]+v[2]+6){tatil(v[0]+v[2]+3,h[1]-5,7,4);tatil(v[0]+v[2]+3,h[1]+h[3]+1,7,4)}
  }
  // tampas de bueiro espaçadas
  for(const [cx,cy] of [[300,180],[700,160],[1040,430],[520,410],[80,300],[80,620],[1180,260]]){for(let dy=-3;dy<=3;dy++)for(let dx=-3;dx<=3;dx++){const d=dx*dx+dy*dy;if(d<=10)px(d>5?RCH_C.bue[0]:RCH_C.bue[1],cx+dx,cy+dy,4)}rt(RCH_C.bue[2],cx-2,cy-1,5,1,4);rt(RCH_C.bue[2],cx-2,cy+1,5,1,4)}
  // ponto de ônibus: baia de asfalto com contorno branco e a marcação amarela na calçada
  {const B=UPADB;rt(RCH_C.vaga,B[0]+5,B[1]+5,B[2]-6,1,4);rt(RCH_C.vaga,B[0]+5,B[1]+B[3]-12,B[2]-6,1,4);rt(RCH_C.vaga,B[0]+5,B[1]+5,1,B[3]-16,4);
    const x0=UPAD[0]+100,y0=UPAD[1]+50;rt(RCH_C.amar,x0,y0,44,2,2);rt(RCH_C.amar,x0,y0,2,8,2);rt(RCH_C.amar,x0+42,y0,2,8,2)}
  // estradas e caminhos de terra: três tons, sulcos de roda, pedrinhas e borda que se mistura com a grama
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(T[i]!==4)continue;const v=rcsNoise(x,y,40,41),q=hs(x*5+2,y*3+9);
    D[i]=cor(q<.04?'#7a6244':q>.97?'#3e3020':v>.62?'#6a5438':v<.38?'#54412c':'#5e4a32')}
  for(const r of UTERRA){const hz=r[2]>r[3];for(let k=0;k<(hz?r[2]:r[3]);k++){const x=hz?r[0]+k:r[0]+3,y=hz?r[1]+3:r[1]+k;if(hs(k,r[0]+r[1])<.7){px('#4a3a26',x,y,16);px('#4a3a26',hz?x:x+5,hz?y+5:y,16)}}}
  for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const t=T[y*W+x];
    if(t===0&&(ty(x-1,y)===4||ty(x+1,y)===4||ty(x,y-1)===4||ty(x,y+1)===4)){const q=hs(x*11,y*7);if(q<.35)D[y*W+x]=cor('#4e4030');else if(q<.5)D[y*W+x]=cor('#3a4a2c')}
    else if(t===4&&(ty(x-1,y)===0||ty(x+1,y)===0||ty(x,y-1)===0||ty(x,y+1)===0)&&hs(x*3,y*5)<.3)D[y*W+x]=cor('#3e5032')}
  // terra batida dos quintais
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(T[i]!==8)continue;const q=hs(x*9,y*4);D[i]=cor(q<.05?'#4a3a28':q>.95?'#6a5438':'#5a4630')}
  // plantações

  // trigo de cerca a cerca: fileiras densas de colmos com espigas, ondas de tom, flores do campo e espantalho
  const trigoF=(r)=>{const [x0,y0,w,h]=r;
    rt('#2a1f14',x0-1,y0-1,w+2,h+2);rt('#4a3620',x0,y0,w,h);
    for(let cy=y0+3;cy<y0+h;cy+=4)rt('#3a2a18',x0,cy,w,1);
    for(let cy=y0+9,fi=0;cy<=y0+h-1;cy+=4,fi++){
      for(let cx=x0+1+(fi%2);cx<x0+w-1;cx+=2){
        const q=hs(cx*7+1,cy*3+5),n=rcsNoise(cx,cy,26,51),alt=5+Math.floor(q*3),top=Math.max(y0,cy-alt),x=cx;
        const ear=n>.62?'#ecc650':n<.36?'#c89a30':'#dcb23e',hi=n>.62?'#f8e08a':'#f0cc58',dk='#a87a22';
        rt('#b8922c',x,top+3,1,cy-top-2);                 // colmo
        px('#7a8a30',x-1,cy-1);px('#8a9a3a',x+1,cy-2);      // folhas de baixo
        rt(ear,x,top,2,4);px(hi,x,top);px(dk,x+1,top+3);    // espiga
        if(top>y0)px('#f6e8a0',x,top-1);                    // arista
        if(q<.004){px('#c8322a',x,top+1);px('#e8584a',x,top)}else if(q>.997){px('#4a6ac8',x,top+1);px('#7a9ae0',x,top)}
      }}
    // espantalho no meio
    const sx=x0+84,sb=y0+62;
    rt('#241a10',sx-6,sb,13,2);
    rt('#5a4028',sx,sb-26,2,27);rt('#7a5836',sx,sb-26,1,27);
    rt('#5a4028',sx-11,sb-19,24,2);rt('#7a5836',sx-11,sb-19,24,1);
    rt('#4a6aa0',sx-5,sb-20,12,10);rt('#5a7ab8',sx-5,sb-20,12,2);rt('#3a5280',sx-5,sb-12,12,2);rt('#a84a3a',sx-3,sb-17,4,4);rt('#d8c8a0',sx-2,sb-16,2,1);
    rt('#4a6aa0',sx-10,sb-20,6,3);rt('#4a6aa0',sx+6,sb-20,6,3);
    for(const [ax,ay] of [[-12,-17],[-11,-15],[-13,-19],[12,-17],[13,-19],[11,-15],[-4,-9],[0,-8],[4,-9]])px('#e8c850',sx+ax,sb+ay);
    rt('#c8a468',sx-3,sb-28,7,7);rt('#dcb87c',sx-3,sb-28,7,2);rt('#8a6a3a',sx+4,sb-27,1,5);
    px('#2a1a0a',sx-2,sb-26);px('#2a1a0a',sx+1,sb-26);rt('#2a1a0a',sx-2,sb-23,4,1);px('#7a5a2a',sx-1,sb-24);
    rt('#8a6a2a',sx-7,sb-30,15,2);rt('#c89a3a',sx-4,sb-34,9,5);rt('#e0b850',sx-4,sb-34,9,1);rt('#8a5a24',sx-4,sb-30,9,1);
    // corvo pousado no braço e outro no chão
    rt('#14141a',sx+8,sb-23,5,4);px('#14141a',sx+13,sb-23);px('#c8a030',sx+14,sb-23);px('#14141a',sx+8,sb-19);px('#14141a',sx+11,sb-19);
    rt('#14141a',sx-40,sb-2,5,3);px('#c8a030',sx-35,sb-2);px('#14141a',sx-33,sb-1);
  };
  // repolho: canteiros levantados, cabeças com folhas largas e nervuras, sulcos escuros
  const repolhoF=(r)=>{const [x0,y0,w,h]=r;
    rt('#2a1f14',x0-1,y0-1,w+2,h+2);rt('#3b2c1c',x0,y0,w,h);
    for(let cy=y0+2;cy+10<=y0+h;cy+=13){rt('#4a3622',x0+1,cy,w-2,10);rt('#5a4430',x0+1,cy,w-2,1);rt('#2c1f14',x0+1,cy+10,w-2,2);
      for(let k=0;k<14;k++)px(hs(k*3+cy,x0)<.5?'#3a2a18':'#5a4430',x0+2+Math.floor(hs(k,cy)*(w-5)),cy+1+Math.floor(hs(cy,k)*8))}
    for(let ri=0,cy=y0+2;cy+10<=y0+h;cy+=13,ri++){
      for(let cx=x0+8+(ri%2)*3;cx<x0+w-5;cx+=14){
        const q=hs(cx*5+ri,cy*3+1),jx=cx+Math.floor(hs(cx,cy)*3)-1,s=q<.1?2:q<.45?3:4,yc=cy+5;
        rt('#241a10',jx-s-1,yc+s,2*s+3,2);
        for(let dy=-s-1;dy<=s+1;dy++){const hw=Math.round((s+2)*Math.sqrt(Math.max(0,1-(dy/(s+1.8))**2)));rt('#2f6a34',jx-hw,yc+dy,hw*2+1,1);if(dy%2===0){px('#3f8a3a',jx-hw,yc+dy);px('#3f8a3a',jx+hw,yc+dy)}}
        for(let dy=-s;dy<=s;dy++){const hw=Math.round((s+.6)*Math.sqrt(Math.max(0,1-(dy/(s+.8))**2)));rt('#4a9a46',jx-hw,yc+dy,hw*2+1,1)}
        const hs2=s-1;
        for(let dy=-hs2;dy<=hs2;dy++){const hw=Math.round((hs2+.5)*Math.sqrt(Math.max(0,1-(dy/(hs2+.7))**2)));rt('#8cc070',jx-hw,yc+dy-1,hw*2+1,1)}
        px('#bce096',jx-1,yc-hs2-1);px('#bce096',jx,yc-hs2-1);px('#6aa850',jx,yc-1);px('#6aa850',jx,yc);px('#6aa850',jx-1,yc+1);px('#6aa850',jx+1,yc+1);
        px('#3f8a3a',jx-s-1,yc);px('#3f8a3a',jx+s+1,yc-1);
        if(q>.94)px('#e8e8d8',jx+s,yc-s); // gota de orvalho / lesma clara
      }}
  };
  const roca=(r,k)=>{const [x0,y0,w,h]=r;
    rt('#2a1f14',x0-1,y0-1,w+2,h+2);rt('#3b2c1c',x0,y0,w,h);
    if(k==='milho'){for(let cx=x0+2;cx<x0+w-2;cx+=5)for(let cy=y0+3;cy<y0+h-2;cy+=8){rt('#2a5a2a',cx,cy,2,7);px('#3f8a3a',cx-1,cy+3);px('#3f8a3a',cx+2,cy+4);px('#4f9a44',cx-1,cy+2);rt('#d8a830',cx,cy,2,3);px('#f0c848',cx,cy)}}
    else if(k==='solo'){for(let cy=y0+4;cy<y0+h;cy+=8){rt('#2c1f14',x0,cy+3,w,2);rt('#4a3622',x0,cy+1,w,1)}for(let i=0;i<24;i++)px(hs(i,w)>.5?'#5a4630':'#241810',x0+2+Math.floor(hs(i,3)*(w-4)),y0+2+Math.floor(hs(i,5)*(h-4)))}
    else if(k==='trigo'){rt('#a8741e',x0,y0,w,h);for(let cx=x0;cx<x0+w;cx+=3)rt(hs(cx,7)>.5?'#c4902c':'#b07f24',cx,y0,2,h);for(let cy=y0+3;cy<y0+h;cy+=5)rt('#8a5e18',x0,cy,w,1);for(let cx=x0+1;cx<x0+w;cx+=4)for(let cy=y0+1;cy<y0+h;cy+=5)px('#e0b040',cx,cy),px('#e0b040',cx,cy+1)}
    else if(k==='horta'){for(let cy=y0+3;cy<y0+h;cy+=8)rt('#2c1f14',x0,cy+4,w,1);for(let cx=x0+4;cx<x0+w-3;cx+=8)for(let cy=y0+4;cy<y0+h-3;cy+=8){for(let dy=-2;dy<=2;dy++){const hw=dy===-2||dy===2?1:3;rt('#2f7a34',cx-hw,cy+dy,hw*2+1,1)}rt('#4a9a46',cx-1,cy-1,3,2);px('#7ac060',cx-1,cy-1)}}
    else{for(let cx=x0+2;cx<x0+w-2;cx+=5){rt('#2a5a2c',cx,y0+2,2,h-4);rt('#3c7a3c',cx,y0+2,1,h-4);for(let cy=y0+3;cy<y0+h-4;cy+=4)px('#4a9a48',cx+1,cy),px('#4a9a48',cx+1,cy+1)}}
  };
  roca(ROCA[0],'solo');roca(ROCA[6],'solo');roca(ROCA[7],'solo');roca(ROCA[8],'solo');roca(ROCA[1],'solo');roca(ROCA[2],'trigo');roca(ROCA[3],'solo');trigoF(ROCA[4]);repolhoF(ROCA[5]);
  // água: margem de barro, raso e fundo, juncos e vitórias-régias
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(T[i]!==5)continue;
    let sR=1,lk=null;for(const l of LAGOS){const d=lagoR(l,x,y);if(d<=1){sR=d;lk=l}}
    const rz=hs(x*3+1,y*7+2),ond=rcsNoise(x,y,22,41);
    if(lk===LAGOS[1]){ // açude da fazenda: fundo irregular (manchas de raso e de fundo), verde-barrento perto da margem
      const w=Math.max(0,Math.min(1,sR+(rcsNoise(x,y,13,29)-.5)*.5+(ond-.5)*.2));
      D[i]=cor(w<.4?(rz<.03?'#245a6c':ond>.6?'#142e44':'#173a50'):w<.62?(rz<.03?'#2f6a7a':ond>.58?'#1d4560':'#1f4a60'):w<.82?(rz<.04?'#4a8a86':ond>.55?'#2c5f6c':'#2f6a70'):(rz<.06?'#6a9a8a':ond>.5?'#456f58':'#4a7a68'));
      if(ty(x-1,y)!==5||ty(x+1,y)!==5||ty(x,y-1)!==5||ty(x,y+1)!==5)D[i]=cor('#4a5a3a');continue}
    D[i]=cor(sR<.5?(rz<.03?'#2a5a7c':ond>.6?'#1a3a56':'#173650'):sR<.75?(rz<.03?'#2f6486':ond>.58?'#214a68':'#1d3f5c'):sR<.92?(rz<.03?'#4a84a6':ond>.55?'#2f6080':'#2a5272'):(rz<.05?'#6a9ab4':'#3a6a88'));
    if(ty(x-1,y)!==5||ty(x+1,y)!==5||ty(x,y-1)!==5||ty(x,y+1)!==5)D[i]=cor('#4a5a3a')}
  for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){if(T[y*W+x]===5||!(ty(x-1,y)===5||ty(x+1,y)===5||ty(x,y-1)===5||ty(x,y+1)===5))continue;const q=hs(x*13,y*17);D[y*W+x]=cor(q<.5?'#4a4430':'#3a3a28');if(q<.08){px('#2a4a22',x,y-1);px('#6a8a3a',x,y-2)}}
  {const l=LAGOS[0],x0=l.cx-120,x1=l.cx+120,y0=l.cy-60,y1=l.cy+60;
   for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){if(x<0||y<0||x>=W||y>=H||T[y*W+x]===5||T[y*W+x]===1||T[y*W+x]===2)continue;const d=lagoR(l,x,y);if(d>1.13)continue;const q=hs(x*5+3,y*11+1);
     D[y*W+x]=cor(d<1.045?(q<.5?'#5a5036':'#4a4430'):d<1.08?(q<.5?'#3c3a26':'#464026'):(q<.3?'#34402a':'#3a4a30'));
     if(d<1.06&&q>.93)px('#8a867a',x,y)}
   // pedras e juncos/taboas na beirada (menos junto ao píer)
   for(let i=0;i<46;i++){const a=hs(i,31)*6.28;let r=1;for(const [k,A,p] of l.f)r+=A*Math.sin(k*a+p);const rr=r*(1.03+.05*hs(i,32)),x=Math.round(l.cx+Math.cos(a)*l.rx*rr),y=Math.round(l.cy+Math.sin(a)*l.ry*rr);
     if(ty(x,y)===5||ty(x,y)===1||ty(x,y)===2||(Math.abs(x-1111)<14&&y>l.cy)||(x<1010&&y>92))continue;
     if(i%3===0){rt('#5a564c',x-2,y,5,3);rt('#7a766a',x-1,y,3,1);px('#3a3830',x+2,y+2)}
     else{const h=7+Math.floor(hs(i,33)*6);for(let k=-1;k<=1;k++){const hh=h-Math.abs(k)*2;rt(k===0?'#6a9a3c':'#4a7a30',x+k*2,y-hh,1,hh);px('#3a6a28',x+k*2,y-hh-1)}if(i%2){rt('#6a4026',x,y-h-3,2,4);px('#8a5a38',x,y-h-3)}}}}
  {const l=LAGOS[1],x0=l.cx-110,x1=l.cx+110,y0=l.cy-60,y1=l.cy+60;
   for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){if(x<0||y<0||x>=W||y>=H||T[y*W+x]===5)continue;const d=lagoR(l,x,y);if(d>1.2)continue;const q=hs(x*5+3,y*11+1),n=rcsNoise(x,y,8,12),dd=d+(n-.5)*.12;
     if(T[y*W+x]===1||T[y*W+x]===2)continue;
     D[y*W+x]=cor(dd<1.04?(q<.5?'#4a4430':'#3e3a2a'):dd<1.09?(q<.5?'#3a3826':'#44402a'):dd<1.15?(q<.3?'#32402a':'#384a2e'):(q<.5?'#34452c':'#3a4c30'));
     if(dd<1.07&&q>.94)px('#8a867a',x,y)}
   // juncos, taboas, pedras e touceiras na beirada (menos junto à doca)
   for(let i=0;i<60;i++){const a=hs(i,57)*6.28;let r=1;for(const [k,A,p] of l.f)r+=A*Math.sin(k*a+p);const rr=r*(1.02+.07*hs(i,58)),x=Math.round(l.cx+Math.cos(a)*l.rx*rr),y=Math.round(l.cy+Math.sin(a)*l.ry*rr);
     if(ty(x,y)===5||ty(x,y)===1||ty(x,y)===2||(x>612&&x<646&&y<l.cy+8))continue;
     if(i%4===0){rt('#5a564c',x-2,y,5,3);rt('#7a766a',x-1,y,3,1);px('#3a3830',x+2,y+2)}
     else if(i%4===1){for(let k=0;k<4;k++){const hh=3+Math.floor(hs(i,k+60)*4),gx=x-3+k*2;px('#3f6a2c',gx,y-hh);rt('#4a7a30',gx,y-hh+1,1,hh)}} // touceira de capim
     else{const h=6+Math.floor(hs(i,59)*6);for(let k=-1;k<=1;k++){const hh=h-Math.abs(k)*2;rt(k===0?'#6a9a3c':'#4a7a30',x+k*2,y-hh,1,hh);px('#3a6a28',x+k*2,y-hh-1)}if(i%2){rt('#6a4026',x,y-h-3,2,4);px('#8a5a38',x,y-h-3)}}}
   // tronco caído na margem de baixo e um monte de barro seco
   {const lx=l.cx+34,ly=l.cy+l.ry*.98;if(ty(lx,ly)!==5){rt('#4a3420',lx,ly,12,3);rt('#6a4a2c',lx,ly,12,1);px('#a88050',lx+12,ly+1);rt('#3a2a1a',lx+3,ly+2,1,1)}}
   // vitórias-régias em grupos
   for(let k=0;k<16;k++){const g=k%4,a=hs(g,71)*6.28,rr=.45+hs(g,72)*.35,cx0=l.cx+Math.cos(a)*l.rx*rr,cy0=l.cy+Math.sin(a)*l.ry*rr,cx=Math.round(cx0+(hs(k,73)-.5)*14),cy=Math.round(cy0+(hs(k,74)-.5)*7);
     if(ty(cx,cy)!==5||(cx>612&&cx<646&&cy<l.cy+10))continue;rt('#2f6a34',cx-2,cy-1,5,3);rt('#3f8a3a',cx-1,cy-1,3,1);px('#1f4a28',cx+2,cy+1);if(k%5===0){px('#e8e0b0',cx,cy-1);px('#f0b8c8',cx+1,cy-1)}}}
  for(const l of LAGOS.slice(0,1))for(let k=0;k<6;k++){const a=hs(k,l.cx)*6.28,rr=.35+hs(l.cy,k)*.4,cx=Math.round(l.cx+Math.cos(a)*l.rx*rr),cy=Math.round(l.cy+Math.sin(a)*l.ry*rr);if(ty(cx,cy)!==5)continue;rt('#2f6a34',cx-2,cy-1,5,3);rt('#3f8a3a',cx-1,cy-1,3,1);if(k%2)px('#e8e0b0',cx,cy)}
  // sombra suave das copas nas calçadas e na terra
  const cv=document.createElement('canvas');cv.width=W;cv.height=H;
  const X=cv.getContext('2d'),img=X.createImageData(W,H);new Uint32Array(img.data.buffer).set(D);X.putImageData(img,0,0);
  CH=cv;
}

// ---------------- peças de desenho (por quadro, com recorte da tela) ----------------
const vis=(x,y,w,h)=>!(x>VX1||x+w<VX0||y>VY1||y+h<VY0);
let SEMSH=false; // true durante o redesenho por cima do jogador (sombra do chão não cobre ninguém)
const sh=(x,y,w,h,a)=>{if(SEMSH)return;g.globalAlpha=a||.32;R('#060a06',x,y,w,h);g.globalAlpha=1};
function porta(cx,base,c,mold){ // porta padrão do jogo: 9x14, moldura 11x15
  R(mold||'#2a2420',cx-5,base-15,11,15);R(c,cx-4,base-14,9,14);R(shd(c,1.25),cx-4,base-14,9,1);
  R(shd(c,.75),cx-3,base-12,3,4);R(shd(c,.75),cx+1,base-12,3,4);R(shd(c,.75),cx-3,base-6,3,4);R(shd(c,.75),cx+1,base-6,3,4);R('#c8a85a',cx+2,base-7,1,2);
}
function janela(wx,wy,wall,night,sd,k){ // janela 8x9 com moldura, peitoril e cortina
  R(shd(wall,.5),wx-2,wy-2,12,13);R(shd(wall,1.35),wx-1,wy-1,10,11);R(shd(wall,1.45),wx-2,wy+9,12,1);
  const lit=night&&mod(sd+k*3+wx,5)<3,cur=mod(sd+k,4);
  if(lit){R('#e0c070',wx,wy,8,9);R('#f0d890',wx,wy,8,3);if(cur===1){R('#b8905a',wx,wy,2,9);R('#b8905a',wx+6,wy,2,9)}R('#8a6a3a',wx+4,wy,1,9);R('#8a6a3a',wx,wy+4,8,1);
    const kn=luzNoite();if(kn>0){g.globalAlpha=.18*kn;R('#ffd890',wx-2,wy+10,12,4);g.globalAlpha=1}}
  else if(night){R('#1b1d26',wx,wy,8,9);R('#262a36',wx,wy,8,2);R('#3a3a40',wx+4,wy,1,9);R('#3a3a40',wx,wy+4,8,1)}
  else{R('#6e8ca2',wx,wy,8,9);R('#94b2c6',wx,wy,8,3);R('#b8d0de',wx+1,wy+1,1,1);R('#5a7486',wx,wy+7,8,2);if(cur===1){R('#8a5a4a',wx,wy,2,9);R('#8a5a4a',wx+6,wy,2,9)}R(shd(wall,1.35),wx+4,wy,1,9);R(shd(wall,1.35),wx,wy+4,8,1)}
}
function telha(x,y,w,rh,roof,metal){ // telhado de duas águas visto de cima, como o das casas
  const r45=Math.round(rh*.42),rl=shd(roof,1.18);
  R(roof,x,y,w,rh);R(rl,x,y,w,r45);
  if(metal){for(let xx=x+1;xx<x+w;xx+=3)R(shd(roof,.86),xx,y,1,rh)}
  else for(let yy=y+1,r=0;yy<y+rh-3;yy+=3,r++){const b=yy<y+r45?rl:roof;R(shd(b,.8),x,yy+2,w,1);for(let xx=x+(r%2)*3;xx<x+w;xx+=6)R(shd(b,.86),xx,yy,1,2)}
  R(shd(roof,1.4),x,y+r45-1,w,1);R(shd(roof,.55),x,y+r45,w,1);R(shd(roof,1.3),x,y,w,1);R(shd(roof,.6),x,y,1,rh);R(shd(roof,.6),x+w-1,y,1,rh);R(shd(roof,.5),x,y+rh-2,w,2);
}
function parede(x,y,w,h,wall,tab){
  R(wall,x,y,w,h);if(tab)for(let xx=x+2;xx<x+w;xx+=4)R(shd(wall,.9),xx,y,1,h);else for(let yy=y+3;yy<y+h-3;yy+=3)R(shd(wall,.94),x,yy,w,1);
  R(shd(wall,.55),x,y,w,2);R(shd(wall,1.15),x,y,1,h);R(shd(wall,.7),x+w-1,y,1,h);R(shd(wall,.62),x,y+h-3,w,3);
}
function placa(x,y,w,h,fundo,borda){R(borda,x-1,y-1,w+2,h+2);R(fundo,x,y,w,h);R(shd(fundo,1.2),x,y,w,1);R(shd(fundo,.8),x,y+h-1,w,1)}
function arvore(x,y,r){rarv(x,y,r)}
function poste(x,b){R('#00000040',x-1,b-1,4,2);R('#1e1e22',x,b-22,2,22);R('#2a2a30',x-2,b-24,6,2);R('#ffe9a0',x-1,b-23,4,2)}

// ---------------- construções ----------------
function agro(night){ // agropecuária: loja de telhado verde e curral com gado (a pata na placa não tem letras). O depósito vermelho virou o mercadinho.
  const x=104,y=50,w=124,h=74,rh=30,wy=y+rh;
  sh(x+2,y+h,w,3);
  telha(x,y,w,rh,'#2f6a3c',1);
  // telhado: cumeeira, calhas, ventiladores girando, musgo e catavento de galo
  R('#4a8a5a',x,y,w,2);R('#1e4a2a',x,y+rh-3,w,3);R('#6a6e76',x-1,wy-1,w+2,2);R('#8a8e96',x-1,wy-1,w+2,1);R('#6a6e76',x-1,wy,2,12);R('#6a6e76',x+w-1,wy,2,12);
  for(const [mx,my,mw] of [[x+6,y+6,12],[x+96,y+14,14],[x+52,y+20,8]]){R('#3f7a34',mx,my,mw,2);R('#58a04a',mx+1,my,mw-4,1)}
  for(const vx of [x+26,x+92]){R('#5a5e66',vx,y+8,9,9);R('#8a8e96',vx+1,y+9,7,7);const a=t*3+vx;for(let k=0;k<4;k++){const kk=a+k*Math.PI/2;R('#c8ccd4',vx+4+Math.round(Math.cos(kk)*3),y+12+Math.round(Math.sin(kk)*3),1,1)}R('#e8ecf0',vx+4,y+12,1,1)}
  {const gx=x+62,gy=y-3,s=Math.round(Math.sin(t*.8)*2);R('#3a3a40',gx,gy-10,1,12);R('#c89a30',gx-3+s,gy-14,7,3);R('#e8c14a',gx-3+s,gy-14,7,1);R('#c89a30',gx+3+s,gy-17,2,3);R('#c02a2a',gx+5+s,gy-16,1,1);R('#3a3a40',gx-4,gy-8,9,1)}
  parede(x,wy,w,h-rh,'#b8a27a',1);
  R('#8a7658',x,y+h-5,w,5);R('#a8927a',x,y+h-5,w,1);for(let k=0;k<w;k+=10)R('#7a6648',x+k,y+h-5,1,5); // rodapé de pedra
  // faixa verde da placa com a pata, lampiões e suportes
  placa(x+16,wy+4,92,13,'#2a5a32','#173a20');R('#4a8a5a',x+18,wy+6,88,1);R('#4a8a5a',x+18,wy+14,88,1);
  {const cx=x+62,cy=wy+10;R('#e8c14a',cx-3,cy-1,7,4);R('#e8c14a',cx-2,cy+3,5,1);for(const [dx,dy] of [[-5,-4],[-2,-6],[2,-6],[5,-4]])R('#e8c14a',cx+dx-1,cy+dy,2,2)}
  for(const lx of [x+8,x+114]){R('#2a2a30',lx,wy+4,1,3);R('#2a2a30',lx-2,wy+7,5,5);R(night?'#ffe08a':'#c8b070',lx-1,wy+8,3,3);if(night){g.globalAlpha=.16;R('#ffd890',lx-9,wy+1,21,20);g.globalAlpha=1}}
  // janelas com venezianas e jardineiras de gerânio
  for(const [wx,k] of [[x+12,0],[x+100,1]]){janela(wx,wy+22,'#b8a27a',night,3,k);
    R('#2f6a3c',wx-5,wy+20,3,13);R('#2f6a3c',wx+10,wy+20,3,13);R('#3f8a4c',wx-5,wy+20,1,13);R('#3f8a4c',wx+10,wy+20,1,13);
    R('#5a3a24',wx-2,wy+33,14,4);R('#7a5a38',wx-2,wy+33,14,1);for(let i=0;i<5;i++){R('#2f7a34',wx-1+i*3,wy+31,2,2);R(i%2?'#d83a4a':'#f06a7a',wx-1+i*3,wy+30,2,2)}}
  // toldo listrado sobre a porta
  {const ax=x+46,ay=y+h-28;R('#00000030',ax+1,ay+8,34,3);for(let i=0;i<34;i+=4){R('#2f6a3c',ax+i,ay,2,8);R('#e8dcc0',ax+i+2,ay,2,8)}R('#1e4a2a',ax,ay,34,1);R('#4a8a5a',ax,ay+1,34,1);for(let i=0;i<34;i+=4){R('#2f6a3c',ax+i,ay+8,2,2);R('#e8dcc0',ax+i+2,ay+8,2,2)}}
  porta(x+62,y+h,'#5a3a24');R('#8a7a5a',x+55,y+h,15,3);R('#a8987a',x+55,y+h,15,1);R('#c8c8d0',x+60,y+h-12,2,2);R('#8a8e96',x+60,y+h-11,2,1); // ferradura e batente
  // quadro de avisos com anúncios e um cartaz de vaca
  R('#4a3420',x+32,wy+24,16,14);R('#a8845a',x+33,wy+25,14,12);for(const [px_,py_,c] of [[34,26,'#e8e0d0'],[40,27,'#f0e8a0'],[36,32,'#d8c8b0']])R(c,x+px_,wy+py_-1+1,5,5);R('#c02a2a',x+37,wy+27,1,1);R('#f2efe8',x+41,wy+28,3,2);R('#1a1a1a',x+42,wy+29,1,1);
  // ferramentas penduradas: pá, enxada e ancinho
  for(const [fx,c] of [[x+74,'#8a8e96'],[x+80,'#8a8e96'],[x+86,'#6a6e76']]){R('#8a6a3a',fx,wy+20,1,18);R(c,fx-1,wy+36,3,3)}R('#8a8e96',x+79,wy+21,3,1);R('#6a6e76',x+85,wy+21,3,1);R('#6a6e76',x+85,wy+22,1,2);R('#6a6e76',x+87,wy+22,1,2);
  // sacos de ração empilhados
  for(const [bx,by,c] of [[x+30,y+h-8,'#c8a060'],[x+38,y+h-8,'#b89050'],[x+34,y+h-13,'#d8b070'],[x+80,y+h-8,'#c8a060'],[x+88,y+h-8,'#9ab070']]){R(c,bx,by,8,7);R('#a07a3c',bx,by,8,1);R('#8a6a3a',bx+3,by+3,2,1);R('#e8e0d0',bx+2,by+2,4,1)}
  // ----- frente da loja: carrinho de mão com mudas, quadro-negro, caixotes com a colheita e latões de leite -----
  {const bx=x+8,by=y+h+2;sh(bx,by+8,18,2);R('#4a4a52',bx+1,by+6,3,3);R('#6a3a24',bx+2,by+1,15,6);R('#8a5a38',bx+2,by+1,15,1);R('#2a2a30',bx+16,by+2,5,1);
    for(let i=0;i<4;i++){R('#3f8a44',bx+3+i*4,by-3+(i%2),3,4);R('#58b058',bx+3+i*4,by-3+(i%2),1,2);R('#5a3a24',bx+3+i*4,by+1,3,2)}}
  {const cx=x+72,cy=y+h+2;sh(cx,cy+8,11,2);R('#4a3420',cx,cy-1,11,9);R('#2a3a30',cx+1,cy,9,7);R('#e8e0d0',cx+3,cy+2,4,2);R('#e8e0d0',cx+2,cy+2,1,1);R('#e8e0d0',cx+7,cy+1,1,3);R('#e8e0d0',cx+4,cy+5,3,1);R('#6a4a2c',cx+1,cy+8,2,2);R('#6a4a2c',cx+8,cy+8,2,2)}
  {const kx=x+98,ky=y+h+1;sh(kx,ky+9,24,2);R('#7a5836',kx,ky+3,24,7);R('#9a7446',kx,ky+3,24,1);R('#4a3420',kx,ky+6,24,1);
    for(let i=0;i<3;i++){R('#3f8a44',kx+2+i*5,ky,4,4);R('#58b058',kx+3+i*5,ky,2,1)}R('#e08a2c',kx+15,ky+1,4,3);R('#f0a848',kx+15,ky+1,2,1);R('#e08a2c',kx+20,ky+1,3,3);R('#d8c070',kx+21,ky-1,1,2)}
  {const mx=x+34,my=y+h+3;for(const ox of [0,6]){R('#00000030',mx+ox,my+7,5,1);R('#c8ccd4',mx+ox,my,5,8);R('#e8ecf0',mx+ox,my,1,8);R('#8a8e96',mx+ox+4,my,1,8);R('#6a6e76',mx+ox,my+3,5,1);R('#8a8e96',mx+ox+1,my-2,3,2)}}
  // ----- curral: celeiro de madeira aberto na frente, gado comendo, calha de feno, lampião e gato no telhado -----
  const cx=56,cy=70,cw=44,chh=54;sh(cx+2,cy+chh,cw,3);
  R('#3a281a',cx,cy+14,cw,chh-14);R('#2a1c10',cx+2,cy+16,cw-4,chh-20);telha(cx-2,cy,cw+4,16,'#8a5a36',1);R('#a87a4a',cx-2,cy,cw+4,2);
  R('#1a0e08',cx+14,cy+3,14,9);R('#c8a060',cx+16,cy+6,10,5);R('#e0c080',cx+16,cy+6,10,2);R('#4a3420',cx+13,cy+2,16,1);R('#4a3420',cx+13,cy+12,16,1); // janela do palheiro com fardo
  for(let i=0;i<cw;i+=6)R('#5a4028',cx+i,cy+16,2,chh-16);R('#6a4a2c',cx,cy+chh-8,cw,2);R('#8a6642',cx,cy+chh-8,cw,1);
  for(let i=0;i<10;i++)R(hs(i,3)>.5?'#c8a060':'#a88040',cx+3+Math.floor(hs(i,5)*(cw-8)),cy+20+Math.floor(hs(i,9)*(chh-30)),3,1); // palha no chão
  const rabo=Math.round(Math.sin(t*2)*1),come=Math.floor(t*.6)%4===0,orelha=Math.floor(t*3)%7===0?1:0;
  function vaca(vx,vy,pel,man,cab,dir){const d=dir||1;
    R('#00000028',vx-1,vy+8,13,1);R(pel,vx,vy,12,7);R(man,vx+2,vy+1,4,3);R(man,vx+8,vy+3,3,3);
    R(pel,vx-4,vy+1+cab,4,5);R(man,vx-4,vy+1+cab,2,2);R('#d8a0a0',vx-4,vy+4+cab,3,2);R('#1a1410',vx-3,vy+2+cab,1,1);R('#e8e0d0',vx-3,vy-1+cab,1,2);R(pel,vx-2,vy-1+cab+orelha,2,1);
    R('#d8a0a0',vx+5,vy+6,3,2);R('#5a4a3a',vx+1,vy+7,1,2);R('#5a4a3a',vx+10,vy+7,1,2);R('#5a4a3a',vx+4,vy+7,1,1);R('#3a3a3a',vx+12,vy+2+rabo,1,4);R('#1a1a1a',vx+12,vy+6+rabo,1,1)}
  vaca(cx+6,cy+28,'#f2efe8','#1a1a1a',come?2:0);vaca(cx+24,cy+38,'#8a5a36','#5a3a22',come?0:1);
  {const bz=Math.round(Math.sin(t*1.7)); // bezerro
   R('#00000028',cx+4,cy+49,9,1);R('#c8a060',cx+4,cy+43,8,5);R('#a07a3c',cx+5,cy+44,3,2);R('#c8a060',cx+1,cy+44,3,3);R('#1a1410',cx+2,cy+45,1,1);R('#4a3a2a',cx+4,cy+48,1,2);R('#4a3a2a',cx+10,cy+48,1,2);R('#3a3a3a',cx+12,cy+44+bz,1,3)}
  R('#6a4a2c',cx+4,cy+46,36,4);R('#8a6642',cx+4,cy+46,36,1);R('#c8a060',cx+6,cy+45,32,2);R('#2a1c10',cx+4,cy+49,36,1); // calha com feno
  R('#c8a060',cx+30,cy+20,10,8);R('#e0c080',cx+30,cy+20,10,2);R('#a07a3c',cx+30,cy+24,10,1); // fardo
  R('#2a2a30',cx+5,cy+18,1,4);R('#2a2a30',cx+3,cy+22,5,5);R(night?'#ffe08a':'#c8b070',cx+4,cy+23,3,3);if(night){g.globalAlpha=.2;R('#ffd890',cx-4,cy+17,21,20);g.globalAlpha=1}
  R('#8a6a3a',cx+40,cy+28,1,18);R('#8a8e96',cx+39,cy+28,3,1);R('#8a8e96',cx+39,cy+28,1,3);R('#8a8e96',cx+41,cy+28,1,3); // forcado
  R('#6a6e76',cx+34,cy+50,6,5);R('#8a8e96',cx+34,cy+50,6,1);R('#3a5a7a',cx+35,cy+51,4,2); // balde
  {const gx=cx+32,gy=cy-6,ct=Math.floor(t*.5)%5===0;sh(gx-1,gy+6,9,1);R('#3a3a42',gx,gy,7,6);R('#4a4a52',gx+1,gy-3,2,3);R('#4a4a52',gx+5,gy-3,2,3);R('#3a3a42',gx+6,gy+1+(ct?1:0),4,1);R('#c8c040',gx+1,gy+2,1,1);R('#c8c040',gx+4,gy+2,1,1)} // gato no telhado
}
// ---------------- propriedade da Corporação Ônix: terreno abandonado há anos, com um mausoléu no centro ----------------
// De dia há um guarda no portão (que continua barrado); de noite o portão fica trancado com corrente e cadeado.
const PROP={x:372,y:44,w:276,h:88,cx:510,gate:[502,518]};
window.PROP=PROP;
const noiteProp=()=>luzNoite()>.3;
// depois do encaixe do selo no mausoléu (NT.maus.selo): o lote vira uma pirâmide de ônix que só o jogador vê, e o guarda nunca mais aparece
const piramide=()=>!!(typeof NT!=='undefined'&&NT.maus&&NT.maus.selo);
window.guardaSumiu=piramide;
function pLetra(ch,x,y,c){ // letras 3x5 para a placa do mausoléu
  const G={O:['111','101','101','101','111'],N:['101','111','111','111','101'],I:['111','010','010','010','111'],X:['101','101','010','101','101']}[ch];
  if(!G)return;for(let r=0;r<5;r++)for(let k=0;k<3;k++)if(G[r][k]==='1')R(c,x+k,y+r,1,1);
}
function cipreste(x,y,hh,sd){ // cipreste alto e estreito, meio seco no topo
  sh(x-5,y-1,11,3,.4);R('#2a1c12',x-1,y-3,2,4);
  for(let k=0;k<hh;k++){
    const q=k/hh,hw=Math.max(1,Math.round(1+Math.sin(Math.min(1,q*1.08)*Math.PI*.5+.35)*4.2*(1-q*.35)));
    const yy=y-3-k,l=x-hw+Math.round(Math.sin(k*.7+sd)*.8);
    R(k%5<2?'#1c3a22':'#16301c',l,yy,hw*2,1);R('#2a5230',l,yy,1,1);R('#0e2014',l+hw*2-1,yy,1,1);
    if(k>hh-8&&k%3===0)R('#5a5a2a',l+hw,yy,1,1);
  }
}
function arbustoP(x,y,w,sd){ // sebe maltratada: bolas de folhas com falhas secas
  sh(x,y+4,w,2,.35);
  for(let k=0;k<w;k+=3){const hh=4+Math.floor(hs(sd,k)*3);R('#243e22',x+k,y+4-hh,4,hh);R('#2f5a2a',x+k,y+4-hh,4,1);R('#3a6a30',x+k,y+4-hh,1,2);if(hs(sd+k,3)<.25)R('#6a5a2a',x+k+1,y+3-hh,2,2)}
}
function estatuaAnjo(x,y){ // pedestal com os pés e um anjo de pedra que caiu e quebrou
  sh(x-6,y+1,28,3,.35);
  R('#5a574f',x,y-10,10,11);R('#8a867a',x,y-10,10,2);R('#6a665c',x+1,y-8,8,8);R('#4a473f',x,y-1,10,2);R('#a09c90',x-1,y-11,12,1);
  R('#8a867a',x+2,y-14,2,4);R('#8a867a',x+6,y-14,2,4);R('#a09c90',x+2,y-14,2,1);                // os pés que sobraram
  R('#8a867a',x+14,y-2,9,4);R('#a09c90',x+14,y-2,9,1);R('#6a665c',x+14,y+1,9,1);R('#8a867a',x+20,y-4,4,3);R('#a09c90',x+21,y-4,2,1);R('#4a6a2a',x+16,y-2,4,2); // o tronco caído com musgo
  R('#7a766c',x+24,y,5,3);R('#a09c90',x+24,y,5,1);R('#4a473f',x+26,y+1,1,1);                       // a cabeça rolou
  R('#9a968a',x+11,y-6,6,2);R('#7a766c',x+13,y-5,4,3);                                              // asa quebrada
}
function barrilP(x,y,c){sh(x-1,y+8,12,2,.35);R('#00000028',x,y+9,10,1);R(c,x,y,10,9);R(shd(c,1.3),x,y,10,2);R(shd(c,.7),x+7,y+2,3,7);R('#2a2a30',x,y+2,10,1);R('#2a2a30',x,y+6,10,1);R('#14110e',x+1,y,8,1);if(c!=='#3a4a6a')R('#7a3a1c',x+2,y+3,3,2)}
function paletesP(x,y){sh(x,y+9,24,3,.35);for(let k=0;k<3;k++){R('#5a4020',x,y+k*3,22,2);R('#7a5a30',x,y+k*3,22,1)}R('#3a281a',x+1,y,2,9);R('#3a281a',x+10,y,2,9);R('#3a281a',x+19,y,2,9);R('#3a5a2a',x+4,y-1,7,2);R('#4a6a2a',x+14,y+1,5,2);R('#4a3a22',x+3,y-3,15,3);R('#5a4a2a',x+3,y-3,15,1)}
function cone(x,y,cai){if(cai){R('#00000030',x,y+4,9,1);R('#c8541c',x,y,8,3);R('#e8e0d0',x+2,y,2,3);R('#a8441c',x+6,y,3,3);R('#2a2a30',x+8,y+1,2,1)}else{R('#00000030',x-1,y+7,9,1);R('#c8541c',x+1,y,5,7);R('#e8e0d0',x+1,y+2,5,1);R('#e8e0d0',x+2,y+4,3,1);R('#2a2a30',x,y+7,7,1)}}
function cameraP(x,y){ // câmera de segurança num poste, quase coberta por hera, com o led apagado
  R('#00000030',x-1,y,3,1);R('#4a4a52',x,y-26,2,26);R('#6a6a72',x,y-26,1,26);R('#3a3a42',x-3,y-27,8,2);
  R('#2a2a30',x-6,y-32,11,6);R('#5a5a62',x-6,y-32,11,1);R('#14161c',x-7,y-31,3,4);R('#1a2a36',x-6,y-30,1,2);R('#3a0e0e',x+3,y-29,1,1);
  for(let k=0;k<14;k++)R(k%3?'#2f5a2a':'#3f7a34',x-1+Math.round(Math.sin(k*.9)*1.6),y-26+k,1,1);
}
function postePP(x,y,cai,piscaA){ // poste antigo de ferro com a luminária rachada
  sh(x-3,y,8,2,.35);R('#2a2a30',x,y-24,2,24);R('#4a4a52',x,y-24,1,24);R('#2a2a30',x-2,y-4,6,4);R('#3a3a42',x-2,y-4,6,1);
  const lx=cai?x-5:x-2;R('#2a2a30',lx,y-30,9,2);R('#3a3a42',lx,y-30,9,1);R('#3a3d46',lx+1,y-28,7,4);R('#14161c',lx+2,y-27,5,2);
  if(cai)R('#2a2a30',x-3,y-26,2,3);
  if(piscaA)R('#ffe08a',lx+3,y-27,3,2);
  R('#7a3a1c',x,y-12,1,2);R('#7a3a1c',x+1,y-17,1,3);
}
function guardaPP(x,y){
  R('#00000040',x-6,y+1,12,2);
  person(x,y,{h:'#1a1a22',s:'#c9a07a',b:'#2a3348',l:'#1e222c'},Math.floor(t*1.1)%2);
  R('#14182a',x-5,y-17,10,4);R('#232b44',x-5,y-17,10,1);R('#14182a',x-6,y-13,12,1);R('#d8b04a',x-1,y-16,2,2);   // boné e emblema
  R('#d8b04a',x+1,y-9,2,2);R('#8a6a1e',x+1,y-8,2,1);                                                          // distintivo
  R('#14110e',x-5,y-4,10,1);R('#6a6a72',x-5,y-3,2,3);                                                        // cinto e lanterna
}
function guarita(x,y){ // cabine de vigia: telhado de chapa enferrujado e janela aberta
  sh(x+2,y+30,42,4,.4);
  R('#a89a82',x+2,y+14,38,18);R('#c0b498',x+2,y+14,38,2);R('#8a7e68',x+2,y+30,38,2);R('#8a7e68',x+36,y+16,4,16);
  for(let k=0;k<7;k++)R(hs(k,5)>.5?'#988c74':'#b0a488',x+4+Math.floor(hs(k,2)*30),y+18+Math.floor(hs(k,7)*10),4,3); // reboco manchado
  R('#4a473f',x-2,y+8,46,7);R('#6a6e76',x-2,y+8,46,2);R('#8a8e96',x-2,y+8,46,1);for(let k=0;k<46;k+=5)R('#4a4e56',x-2+k,y+9,1,6);
  R('#8a4a2a',x+4,y+10,8,3);R('#7a3a1c',x+28,y+11,10,3);R('#4a6a2a',x+14,y+8,9,2);                          // ferrugem e musgo no telhado
  R('#3a281a',x+7,y+19,18,11);R('#14161c',x+8,y+20,16,9);R('#4a6a7a',x+8,y+20,16,5);R('#6a8a9a',x+9,y+21,5,2);R('#2a3a4a',x+8,y+25,16,4);
  R('#5a4028',x+6,y+29,20,2);R('#7a5a38',x+6,y+29,20,1);                                                      // balcão da janela
  R('#3a281a',x+29,y+19,8,13);R('#4a3420',x+30,y+20,6,11);R('#c8b070',x+34,y+26,1,1);                          // porta
  R('#d8d0be',x+14,y+15,10,3);R('#2a2a30',x+16,y+16,6,1);                                                    // plaquinha VIGIA
  R('#4a6a2a',x+2,y+28,5,4);R('#3a5a24',x+3,y+26,3,3);
}
function mausoleu(night,cx){
  const fl=.6+.4*Math.sin(t*3.3)*Math.sin(t*1.7);
  sh(cx-38,98,78,8,.42);
  // degraus de entrada (rachados, com musgo)
  for(const [dw,dy,c1,c2] of [[72,106,'#6a665c','#8a867a'],[66,103,'#706c62','#908c80'],[60,100,'#767268','#9a968a']]){R('#4a473f',cx-dw/2,dy,dw,3);R(c1,cx-dw/2,dy,dw,3);R(c2,cx-dw/2,dy,dw,1);R('#3e3b35',cx-dw/2,dy+2,dw,1)}
  R('#4a6a2a',cx-34,107,9,2);R('#5a7a32',cx-33,106,5,1);R('#4a6a2a',cx+22,104,8,2);R('#2a2a28',cx+4,106,1,3);R('#2a2a28',cx+5,107,2,1);R('#2a2a28',cx-14,103,1,3);
  // corpo
  R('#4a473f',cx-29,64,58,37);R('#74706a',cx-28,64,56,36);
  for(let r=0;r<6;r++){R('#5a574f',cx-28,70+r*6,56,1);for(let k=(r%2)*6;k<56;k+=12)R('#5a574f',cx-28+k,64+r*6,1,6)}
  R('#8a867a',cx-28,64,2,36);R('#5a574f',cx+26,64,2,36);
  // pilastras com capitel e base
  for(const px of [cx-28,cx+21]){R('#8e8a7e',px,64,7,36);R('#a09c90',px,64,2,36);R('#6a665c',px+5,64,2,36);for(let k=0;k<4;k++)R('#7a766c',px+1+k*2,68,1,28);R('#a8a498',px-1,64,9,3);R('#6a665c',px-1,66,9,1);R('#a8a498',px-1,97,9,3);R('#5a574f',px-1,99,9,1)}
  // frontão e cornija
  R('#4a473f',cx-33,60,66,5);R('#a09c90',cx-33,60,66,2);R('#6a665c',cx-33,62,66,2);R('#3e3b35',cx-33,64,66,1);
  for(let dy=0;dy<16;dy++){const hw=4+Math.round(dy*1.8);R('#6a665c',cx-hw,44+dy,hw,1);R('#8a867a',cx,44+dy,hw,1);R(dy<2?'#c0bcb0':'#a09c90',cx-hw,44+dy,2,1);R('#4a473f',cx+hw-2,44+dy,2,1)}
  for(let dy=4;dy<15;dy++){const hw=Math.round(dy*1.45)-3;if(hw>0)R('#2e2c28',cx-hw,44+dy,hw*2,1)}
  // emblema Ônix no tímpano: losango preto com aro dourado, rachado
  R('#8a6a1e',cx-1,49,3,1);R('#8a6a1e',cx-3,50,7,1);R('#8a6a1e',cx-5,51,11,3);R('#8a6a1e',cx-3,54,7,1);R('#8a6a1e',cx-1,55,3,1);
  R('#0c0c10',cx-1,50,3,1);R('#0c0c10',cx-3,51,7,3);R('#0c0c10',cx-1,54,3,1);R('#c8a43a',cx-4,52,1,1);R('#e8c860',cx,50,1,1);R('#3a3a42',cx,51,1,3);
  // placa com o nome, gasta
  R('#2a2824',cx-11,65,22,6);R('#3a3830',cx-10,66,20,4);
  g.globalAlpha=.8;[['O',cx-8],['N',cx-4],['I',cx],['X',cx+4]].forEach(function(q){pLetra(q[0],q[1],66,'#b8963e')});g.globalAlpha=1;
  R('#a09c90',cx-14,72,28,3);R('#c0bcb0',cx-14,72,28,1);R('#5a574f',cx-14,74,28,1);
  // porta aberta: vão arqueado, escuro, com escada que desce
  R('#08080c',cx-9,77,18,23);R('#08080c',cx-8,75,16,2);R('#08080c',cx-6,74,12,1);
  R('#5a574f',cx-11,75,2,25);R('#5a574f',cx+9,75,2,25);R('#8a867a',cx-11,75,1,25);
  for(let k=0;k<8;k++){ // degraus: cada um mais fundo, mais estreito e mais escuro
    const y=98-k*3,hw=8-(k>3?(k-3):0)*.7,sh1=Math.max(0,.55-k*.07);
    g.globalAlpha=1;R('#0a0a0e',cx-hw,y,hw*2,3);
    g.globalAlpha=sh1;R('#6a7080',cx-hw+1,y,hw*2-2,1);R('#3a3e4a',cx-hw+1,y+1,hw*2-2,1);g.globalAlpha=1;
  }
  g.globalAlpha=.5+.3*fl;R(night?'#2ac8b0':'#1a6a70',cx-4,77,8,3);g.globalAlpha=1;                                // luz fria no fundo, lá embaixo
  // folha da porta aberta (esquerda) e a outra caída no degrau
  R('#2a3a32',cx-14,76,3,24);R('#3f5a4a',cx-14,76,1,24);R('#6a8a74',cx-14,80,1,2);R('#7a4a2a',cx-13,86,1,5);R('#2a3a32',cx-15,78,1,5);
  R('#14161c',cx-15,88,2,2);R('#14161c',cx-15,95,2,2);
  pkLine('#3f5a4a',cx+16,100,cx+24,103);pkLine('#2a3a32',cx+16,101,cx+24,104);R('#3f5a4a',cx+14,98,4,3);R('#2a3a32',cx+22,103,5,2);R('#4a6a2a',cx+18,101,3,1);
  // desgaste: musgo, rachaduras, blocos que faltam, hera
  for(const [mx,my,mw] of [[cx-26,86,9],[cx+16,70,10],[cx-22,92,12],[cx+20,92,7],[cx-18,60,10],[cx+4,44,8]]){R('#3f5a28',mx,my,mw,2);R('#5a7a32',mx+1,my,mw-4,1);R('#3a4a20',mx+2,my+2,mw-5,1)}
  pkLine('#2e2c28',cx-22,67,cx-20,72);pkLine('#2e2c28',cx-20,72,cx-23,79);pkLine('#2e2c28',cx+17,88,cx+20,95);pkLine('#2e2c28',cx+20,95,cx+18,99);pkLine('#2e2c28',cx-4,45,cx-1,50);
  R('#1e1c18',cx+14,78,4,3);R('#1e1c18',cx-24,76,3,2);R('#5a574f',cx+15,81,2,1);
  for(const [hx,hl] of [[cx-30,24],[cx-26,16],[cx+25,28],[cx+29,18],[cx-9,6],[cx+8,8]])for(let k=0;k<hl;k++){const w=Math.round(Math.sin(k*.5+hx)*1.4);R(k%3?'#2f5a2a':'#3f7a34',hx+w,(hx<cx-12||hx>cx+12?62:75)+k,2,1);if(k%5===2)R('#4a8a3c',hx+w+1,(hx<cx-12||hx>cx+12?62:75)+k,2,2)}
  // oferendas secas e velas derretidas junto aos degraus
  R('#3a281a',cx-24,98,4,3);R('#6a5a2a',cx-26,95,2,3);R('#8a6a3a',cx-23,94,2,4);R('#5a2c24',cx-21,96,2,2);
  R('#d8d0b8',cx+19,97,2,3);R('#8a8470',cx+19,100,4,1);R('#d8d0b8',cx+22,98,2,2);
  if(night){g.globalAlpha=.5+.3*fl;R('#ffd070',cx+19,96,2,1);g.globalAlpha=1}
  // luz saindo da escada
  luzS(cx,92,24,18,night?'#2ac8b0':'#1a6a70',night?.2+.06*fl:.05);
  if(night)luzS(cx,108,22,7,'#2ac8b0',.08+.03*fl);
}
function bancoP(){
  sh(560,88,20,3,.35);R('#6a665c',560,82,18,4);R('#8a867a',560,82,18,1);R('#4a473f',561,86,3,5);R('#4a473f',575,86,3,5);R('#5a574f',569,83,2,4);R('#4a6a2a',563,81,6,1);        // banco de pedra rachado
}
function placaP(night){
  const sx=546,sy=100,sw=62,sh2=22;
  sh(sx+2,sy+sh2+8,sw,3,.35);R('#3a281a',sx+6,sy+sh2-2,3,12);R('#5a3c24',sx+6,sy+sh2-2,1,12);R('#3a281a',sx+sw-10,sy+sh2-2,3,12);R('#5a3c24',sx+sw-10,sy+sh2-2,1,12);
  R('#2a2018',sx-2,sy-2,sw+4,sh2+4);R('#d8d0be',sx,sy,sw,sh2);R('#e8e0d0',sx,sy,sw,1);R('#b8b09a',sx,sy+sh2-2,sw,2);R('#9a9280',sx+sw-2,sy,2,sh2);
  for(const [px,py,pw,ph] of [[sx+2,sy+14,9,5],[sx+40,sy+1,12,6],[sx+54,sy+12,6,6]]){R('#b4ab94',px,py,pw,ph);R('#8a826e',px+1,py+ph-1,pw-2,1)}   // tinta descascando
  for(const [px,py] of [[sx+14,sy],[sx+36,sy],[sx+20,sy+sh2-2]])R('#8a4a2a',px,py+2,1,5);                                    // escorrido de ferrugem
  R('#6a6a72',sx+2,sy+2,2,2);R('#6a6a72',sx+sw-4,sy+2,2,2);R('#6a6a72',sx+2,sy+sh2-4,2,2);R('#6a6a72',sx+sw-4,sy+sh2-4,2,2);
  R('#7a1e1e',sx+6,sy+9,sw-12,1);
  g.font='7px Pixelify Sans,monospace';g.textAlign='center';g.fillStyle='#8a1e1e';g.fillText('ÁREA PRIVADA',sx+sw/2,sy+8,sw-8);
  g.font='6px Pixelify Sans,monospace';g.fillStyle='#2a2a30';g.fillText('CORPORAÇÃO',sx+sw/2,sy+15,sw-8);g.fillText('ÔNIX',sx+sw/2,sy+21,sw-8);g.textAlign='left';
  if(night){g.globalAlpha=.38;R('#0a0f1a',sx-2,sy-2,sw+4,sh2+4);g.globalAlpha=1}
  R('#3f7a34',sx+sw-4,sy+sh2+2,1,6);R('#2f5a2a',sx+sw-3,sy+sh2,1,5);
}
function portaoP(night){
  const cx=PROP.cx;
  const [ga,gb]=PROP.gate,gy=132;
  for(const px of [ga-4,gb]){sh(px,gy,5,2,.35);R('#4a473f',px,gy-17,5,18);R('#7a766c',px,gy-17,4,18);R('#a09c90',px,gy-17,2,18);R('#5a574f',px+3,gy-17,1,18);R('#a09c90',px-1,gy-18,7,2);R('#5a574f',px-1,gy-17,7,1);R('#8a867a',px+1,gy-21,3,3);R('#a09c90',px+1,gy-21,1,2);R('#3f5a28',px,gy-10,3,2)}
  if(NT.portaoAb&&noiteProp()){ // aberto só de noite, depois de usar as chaves do guarda; de dia ele volta a fechar
    R('#1a1a1e',ga,gy-14,2,14);R('#3a3a42',ga,gy-14,1,14);R('#1a1a1e',gb-2,gy-14,2,14);R('#3a3a42',gb-2,gy-14,1,14);R('#7a3a1c',ga,gy-8,2,2);R('#7a3a1c',gb-2,gy-5,2,2);
    R('#6a6a72',ga+2,gy-6,1,1);R('#6a6a72',ga+3,gy-5,1,1);R('#6a6a72',ga+3,gy-3,1,1);
  }else{
    R('#1a1a1e',ga,gy-14,gb-ga,2);R('#1a1a1e',ga,gy-8,gb-ga,2);R('#1a1a1e',ga,gy-3,gb-ga,2);
    for(let k=ga;k<gb;k+=3){R('#1a1a1e',k,gy-14,1,14);R('#3a3a42',k,gy-14,1,2)}
    R('#1a1a1e',cx-1,gy-14,2,14);R('#6a3a1c',ga+2,gy-9,2,1);R('#6a3a1c',gb-5,gy-4,2,1);
    for(let k=ga;k<gb;k++)R(k%2?'#6a6a72':'#4a4a52',k,gy-6+((k%4)>>1),1,1);                          // corrente
    R('#2a2a2e',cx-2,gy-6,5,5);R('#d8b04a',cx-2,gy-7,5,2);R('#8a6a1e',cx-1,gy-5,3,3);R('#14110e',cx,gy-4,1,1);  // cadeado
  }
}
const PMATO=[];
{const cx=PROP.cx;for(let i=0;i<16;i++){const mx=378+Math.floor(hs(i,21)*266),my=52+Math.floor(hs(i,23)*78);
    if((mx>cx-60&&mx<cx+60&&my>60)||(mx>538&&mx<616&&my>96)||(mx>430&&mx<490&&my>96)||(my>108&&mx>cx-14&&mx<cx+14))continue;PMATO.push([mx,my,hs(i,3)>.6])}}
function piramideCorpo(night){
  // pirâmide de ônix em degraus, projeção oblíqua: face da frente, face lateral direita (na sombra) e topo de cada degrau (iluminado)
  const cx=PROP.cx,pu=.5+.5*Math.sin(t*1.6),N=7;
  g.globalAlpha=.35;R('#000',cx-66,116,132,3);R('#000',cx-60,119,124,1);g.globalAlpha=1;   // só uma sombra no chão, rente à base
  let Cy=108;
  for(let i=0;i<N;i++){
    const w=116-14*i,h=i?10:16,vx=Math.round(w*.14),vy=Math.round(w*.13);
    const X=Math.round(cx-w/2-vx/2),Yb=Math.round(Cy+vy/2),Yt=Yb-h;
    // topo do degrau (aparece como uma faixa à esquerda e à frente do degrau de cima)
    for(let j=0;j<vy;j++)R(j%2?'#3a3a54':'#40405c',X+Math.round(j*vx/vy),Yt-j,w,1);
    // face lateral direita, em sombra
    for(let k=0;k<vx;k++){const yy=Yt-Math.round(k*vy/vx);R('#0d0d15',X+w+k,yy,1,h);R('#181826',X+w+k,yy,1,1)}
    // face da frente
    R('#1b1b29',X,Yt,w,h);R('#232335',X,Yt,w,2);R('#0f0f18',X,Yb-2,w,2);R('#2e2e45',X,Yt,w,1);
    // junta dos blocos
    for(let bx=X+9+(i%2)*5;bx<X+w-2;bx+=12)R('#10101a',bx,Yt+2,1,h-4);
    if(i===0)R('#10101a',X,Yt+8,w,1);
    // marcas de luz roxa na lateral e na frente
    const col=night?'#8a6aff':'#5a46b4';g.globalAlpha=.45+.4*pu;
    R(col,X+w+Math.max(1,Math.round(vx/2)),Yt-Math.round(vy/2)+Math.floor(h/2),1,2);
    if(i)R(col,X+5,Yt+4,1,2),R(col,X+w-6,Yt+4,1,2);
    g.globalAlpha=1;
    // escadaria central: sobe pela frente e pelo topo de cada degrau
    const sx=cx-6;
    for(let s=0;s<h;s+=2){R((s/2)%2?'#2c2c40':'#3c3c58',sx,Yt+s,12,2)}
    for(let j=0;j<vy-1;j++)R(j%2?'#2c2c40':'#3a3a54',sx+Math.round(j*vx/vy),Yt-j,12,1);
    Cy-=h;
  }
  // porta de pedra na base da escadaria
  R('#030306',cx-6,Math.round(108+Math.round(116*.13)/2)-15,12,13);
  const py=Math.round(108+Math.round(116*.13)/2);
  R('#050508',cx-6,py-13,12,13);R('#2e2e45',cx-7,py-14,14,1);R('#2e2e45',cx-7,py-13,1,13);R('#2e2e45',cx+6,py-13,1,13);
  g.globalAlpha=.5+.4*pu;R(night?'#8a6aff':'#4a3a94',cx-1,py-11,2,9);g.globalAlpha=1;
  // pirâmide-capitel e olho no topo
  const w=116-14*(N-1),vx=Math.round(w*.14),vy=Math.round(w*.13),tx=cx+Math.round(vx/2)-0,ty=Math.round(Cy+vy/2)-vy/2-2;
  R('#0b0b12',tx-6,ty-3,12,5);R('#2e2e45',tx-6,ty-3,12,1);R('#0b0b12',tx-4,ty-6,8,3);R('#2e2e45',tx-4,ty-6,8,1);R('#0b0b12',tx-2,ty-9,4,3);
  g.globalAlpha=.7+.3*pu;R(night?'#b49aff':'#7a64d4',tx-2,ty-3,4,2);R('#06060a',tx-1,ty-3,2,1);R('#e8e0ff',tx,ty-2,1,1);g.globalAlpha=1;
  window.__pirTopo=[tx,ty-1];
}
function piramideDesenho(night){
  const cx=PROP.cx,pu=.5+.5*Math.sin(t*1.6);
  piramideCorpo(night);
  if(night){
    luzS(cx,50,50,40,'#7a5aff',.3+.1*pu);luzS(cx,108,26,12,'#7a5aff',.22+.08*pu);
    for(let i=0;i<5;i++){g.globalAlpha=.05+.02*Math.sin(t*.3+i);R('#8a7ac0',380+((t*5+i*70)%250),96+i*7+Math.round(Math.sin(t*.4+i)*3),60+i*8,5);g.globalAlpha=1}
  }else{luzS(cx,50,32,26,'#5a46b4',.12+.05*pu)}
}
function propriedade(night){
  const cx=PROP.cx,fl=.6+.4*Math.sin(t*3.3)*Math.sin(t*1.7);
  // floresta fechada ao redor e árvores secas
  for(const [tx,ty,r] of [[390,64,10],[418,56,10],[450,50,9],[572,50,10],[604,58,10],[634,66,10],[392,100,9],[420,116,8],[626,98,9],[632,122,8],[452,70,8],[574,66,8]])arvore(tx,ty,r);
  arvMorta(402,88,36,1);arvMorta(612,84,38,3);arvMorta(440,100,26,2);
  if(piramide()){piramideDesenho(night);return}
  // piso gasto: caminho de lajes rachadas do portão até os degraus, com mato nas juntas
  for(let y=109;y<132;y+=5)for(let xi=0;xi<2;xi++){const w=xi?8:8,x0=cx-8+xi*8,k=y*3+xi;if(hs(k,2)<.12)continue;
    const c=hs(k,5)<.3?'#6a665c':hs(k,3)<.6?'#7a766c':'#868276';R('#3a3830',x0,y,w,5);R(c,x0,y,w-1,4);R('#a09c90',x0,y,w-1,1);if(hs(k,9)<.22)pkLine('#3a3830',x0+1,y+1,x0+w-2,y+3)}
  for(let y=110;y<132;y+=5){R('#3f7a34',cx-9,y+3,1,2);R('#4a8a3c',cx+7,y+1,1,3);R('#5a6a2a',cx-1,y+4,1,1)}
  R('#4a473f',cx-10,109,3,23);R('#4a473f',cx+7,109,3,23);                                           // meio-fio de pedra
  for(let k=0;k<30;k++){R(k%2?'#5a4a2a':'#6a5a30',cx-34+Math.floor(hs(k,12)*68),106+Math.floor(hs(k,13)*18),2,1)} // folhas secas e cascalho
  // mausoléu
  mausoleu(night,cx);
  // cipreste ao lado do mausoléu, anjo caído, banco quebrado
  cipreste(cx-52,102,38,1);cipreste(cx+52,102,40,2);
  estatuaAnjo(418,112);
  bancoP();
  // postes antigos, um tombado
  postePP(cx-36,116,false,night&&Math.sin(t*5)+Math.sin(t*11.3)>-.4);postePP(cx+38,116,true,false);
  // sebes maltratadas ao longo do caminho
  arbustoP(cx-26,118,14,5);arbustoP(cx+12,118,14,7);arbustoP(cx-26,106,10,9);
  // entulho de uma obra que nunca terminou
  barrilP(384,108,'#6a4a2a');barrilP(396,114,'#3a4a6a');barrilP(388,122,'#6a4a2a');
  paletesP(612,110);cone(594,124,true);cone(606,122,false);cone(640,114,true);
  // mato espinhoso espalhado
  for(const [mx,my,mk] of PMATO)mato(mx,my,mk);
  // guarita à esquerda do portão
  guarita(446,100);
  // placa grande da corporação
  placaP(night);
  // câmera de segurança no pilar do portão
  cameraP(526,126);
  // portão: pilares de pedra com bolas e folhas de ferro (abertas de dia, trancadas de noite)
  portaoP(night);
  if(!noiteProp())guardaPP(493,128); // o guarda fica de pé ao lado do portão durante o dia
  // clima: neblina e vaga-lumes à noite, corvos de dia
  if(night){
    for(let i=0;i<5;i++){g.globalAlpha=.05+.02*Math.sin(t*.3+i);R('#a8c0c0',380+((t*5+i*70)%250),96+i*7+Math.round(Math.sin(t*.4+i)*3),60+i*8,5);g.globalAlpha=1}
    for(let i=0;i<9;i++){const a=Math.sin(t*2+i*1.3);if(a<.2)continue;g.globalAlpha=a;R('#e8f080',380+Math.round(hs(i,3)*260+Math.sin(t*.5+i)*6),50+Math.round(hs(i,5)*76+Math.cos(t*.4+i)*5),1,1);g.globalAlpha=1}
  }else{
    for(const [bx,by] of [[cx-30,43],[cx+26,57]]){const b=Math.floor(t*.7+bx)%6===0;R('#14141a',bx,by,5,3);R('#1e1e28',bx+1,by-1,3,1);R('#14141a',bx+(bx<cx?5:-2),by,2,1);R(b?'#8a8a90':'#c89a30',bx+(bx<cx?7:-3),by+1,1,1)}
  }
}
// guarda do portão (de dia) e o portão trancado (de noite)
function falaGuarda(){
  const n=NT.guardaN||0;NT.guardaN=n+1;
  if(NT.chaveOnix){
    const C=[
     [['Guarda','Boa tarde. Hoje o dia não começou bem.'],['Guarda','Perdi mais uma cópia das chaves do portão. Já é a segunda, e o desconto sai do meu salário.'],['Você','Já procurou em casa?'],['Guarda','Procurei até no forro. Se encontrar, me avisa.']],
     [['Guarda','Ainda sem as chaves. Passei a noite dormindo e não ouvi nada.'],['Guarda','Se alguém andou perto da minha casa, o azar é dele quando eu descobrir.']]
    ];
    return talk(C[n%2],liberaMaus);
  }
  const L=[
   [['Guarda','Boa tarde. Propriedade privada da Corporação Ônix. Não é permitido entrar.'],['Você','Esse mausoléu é da empresa?'],['Guarda','O terreno inteiro. A ordem vem de cima e nunca mudou: ninguém passa deste portão.'],['Você','Tem alguém lá dentro?'],['Guarda','Faz anos que ninguém aparece. Eu abro de manhã, fico de pé o dia todo e fecho no fim da tarde.']],
   [['Você','Posso dar só uma olhadinha?'],['Guarda','Não. Nem rápida, nem de graça. Ordem é ordem.']],
   [['Você','Quem paga o seu salário?'],['Guarda','Cai na conta todo mês, sem nome de ninguém. Eu não pergunto, e o dinheiro não atrasa.']],
   [['Você','Não é estranho vigiar um mausoléu abandonado?'],['Guarda','É. Mas estranho é o que não falta nesta cidade, rapaz.'],['Guarda','Só tem uma coisa: de noite eu não fico. Essa também é ordem.']],
   [['Você','Já ouviu algum barulho lá dentro?'],['Guarda','...Vento. Corrente de ar que sobe da escada. Só isso.'],['Guarda','Circula, por favor.']]
  ];
  talk(n===0?L[0]:L[1+((n-1)%4)],liberaMaus);
}
function silo1(sx,sy,k,night){
  const sw=30,shh=70,bt=sy+shh,sd=k*17+3;
  sh(sx+3,bt-2,sw+3,4,.34);
  // corpo de chapa ondulada vertical, com anéis de reforço e rebites
  R('#4e525a',sx-1,sy+9,sw+2,shh-9);
  for(let xx=0;xx<sw;xx++){const c=xx<4?'#b4b8c0':xx<8?(xx%2?'#a2a6ae':'#9a9ea6'):xx>sw-7?(xx%2?'#686c76':'#60646e'):(xx%2?'#8e929a':'#868a92');R(c,sx+xx,sy+9,1,shh-9)}
  for(let yy=14;yy<shh-6;yy+=11){R('#5a5e66',sx,sy+yy,sw,2);R('#a8acb4',sx,sy+yy,sw,1);for(let xx=2;xx<sw;xx+=5)R('#3a3e46',sx+xx,sy+yy+1,1,1)}
  for(let i=0;i<5;i++){const px=2+((hs(sd,i)*(sw-6))|0),py=16+((hs(sd,i+9)*34)|0);R(i%2?'#8a6a52':'#7a5a44',sx+px,sy+py,1,5+((hs(sd,i+3)*9)|0));R('#a8845a',sx+px,sy+py,1,1)} // escorrimento de ferrugem
  R('#6a665c',sx-2,bt-8,sw+4,8);R('#8a867a',sx-2,bt-8,sw+4,2);R('#4a473f',sx-2,bt-2,sw+4,2);for(let xx=0;xx<sw+3;xx+=6)R('#4a473f',sx-2+xx,bt-8,1,8); // base de concreto
  R('#2a2a30',sx+6,bt-18,9,10);R('#4a4e56',sx+7,bt-17,7,8);R('#8a8e96',sx+10,bt-14,1,2); // escotilha de saída do grão
  R('#c4902c',sx+3,bt-1,14,2);R('#e8c456',sx+5,bt-2,9,1);R('#a8741e',sx+9,bt-1,5,1); // grão derramado
  // telhado cônico com respiro no topo
  for(let dy=0;dy<9;dy++){const hw=Math.floor(3+dy*1.55);R(dy<2?'#d0d4da':'#b4b8c0',sx+15-hw,sy+dy,hw*2,1);R('#8a8e96',sx+15+(hw>>1),sy+dy,hw>>1,1);R('#d8dce2',sx+15-hw,sy+dy,2,1)}
  R('#4e525a',sx,sy+9,sw,1);R('#6a6e78',sx+12,sy-4,6,5);R('#8a8e96',sx+13,sy-4,4,2);R('#4a4e56',sx+11,sy-5,8,1);
  // escada marinheiro com gaiola
  const lx=sx+sw-6;R('#2a2e36',lx,sy+11,1,shh-20);R('#2a2e36',lx+4,sy+11,1,shh-20);for(let yy=12;yy<shh-10;yy+=4)R('#8a8e96',lx,sy+yy,5,1);for(let yy=18;yy<shh-12;yy+=12)R('#5a5e66',lx-1,sy+yy,7,1);
  if(k)R('#6a6e76',sx+2,sy+9+((hs(sd,50)*3)|0),0,0);
  // luz de aviso vermelha no topo
  const on=Math.floor(t*1.4+k)%2===0;R('#3a0e0e',sx+14,sy-6,3,2);if(on||!night)R(on?'#e8383a':'#5a1a1c',sx+14,sy-6,3,2);if(night&&on){g.globalAlpha=.3*luzNoite();R('#ff5a5a',sx+9,sy-10,13,10);g.globalAlpha=1}
}
function silos(night){
  silo1(662,40,0,night);silo1(696,42,1,night);
  // esteira/tubo inclinado do silo até o telhado do armazém, com suportes
  R('#4a4e56',726,45,22,4);R('#8a8e96',726,45,22,2);R('#aeb2ba',726,45,22,1);R('#6a6e76',746,46,4,14);R('#8a8e96',747,46,1,14);R('#4a4e56',745,58,6,2);
  for(let x=730;x<746;x+=6)R('#3a3e46',x,49,1,5);
  for(let i=0;i<4;i++)R('#e8c14a',728+i*5,46,2,1); // faixa de aviso do tubo
  // quadro elétrico e conduíte no pé do segundo silo
  {const qx=729,qy=98;R('#2a2e36',qx,qy,7,9);R('#5a5e66',qx+1,qy+1,5,7);R('#c04a4a',qx+3,qy+2,1,1);R('#3a3e46',qx+3,qy-8,1,8)}
}
function listra(x,y,w,h){for(let i=0;i<w;i+=2){R(((i/2)|0)%2?'#1a1a1e':'#e8c14a',x+i,y,2,h)}}
function armazem(night){
  const x=734,y=52,w=154,h=72,rh=30,wy=y+rh;
  sh(x+2,y+h,w,3);
  // telhado de chapa metálica: calhas, claraboias, ferrugem e exaustores girando
  telha(x,y,w,rh,'#8a9098',1);
  R('#c4c8d0',x,y+12,w,1);R('#5a5e66',x,y+13,w,1);
  for(let k=0;k<5;k++){const px=x+10+((hs(k,61)*(w-30))|0),py=y+4+((hs(k,62)*18)|0);R('#8a5a3a',px,py,5+((hs(k,63)*7)|0),2);R('#a8703c',px,py,3,1)}
  for(const cx of [x+22,x+66,x+112]){R('#d8e6ee',cx,y+17,16,7);R('#a8c4d4',cx,y+17,16,3);R('#6a8a9c',cx,y+23,16,1);for(let k=0;k<16;k+=4)R('#6a6e76',cx+k,y+17,1,7)} // claraboias
  for(const ex of [x+44,x+96,x+130]){R('#5a5e66',ex,y+3,9,9);R('#8a8e96',ex+1,y+4,7,7);const a=t*3+ex;for(let k=0;k<4;k++){const kk=a+k*Math.PI/2;R('#c8ccd4',ex+4+Math.round(Math.cos(kk)*3),y+7+Math.round(Math.sin(kk)*3),1,1)}R('#e8ecf0',ex+4,y+7,1,1)} // exaustores
  R('#5a5e66',x-1,y+rh-3,w+2,3);R('#8a8e96',x-1,y+rh-3,w+2,1); // calha
  parede(x,wy,w,h-rh,'#aeb2b8',1);
  R('#7a7a76',x,y+h-5,w,5);R('#9a9a94',x,y+h-5,w,1);for(let k=0;k<w;k+=14)R('#5a5a56',x+k,y+h-5,1,5); // soco de concreto
  for(const dx of [x+1,x+w-3]){R('#6a6e76',dx,wy,2,h-rh);R('#8a8e96',dx,wy,1,h-rh)} // tubos de descida das calhas
  // janelas altas e a placa com a espiga
  for(const wx of [x+22,x+39,x+106,x+123]){R('#4a4e56',wx-1,wy+2,15,6);const lit=night&&hs(wx,7)>.35;R(lit?'#e8c070':night?'#1b1d26':'#7a96aa',wx,wy+3,13,4);if(!night)R('#a8c0d0',wx,wy+3,13,1);R('#4a4e56',wx+6,wy+3,1,4);if(lit){g.globalAlpha=.16*luzNoite();R('#ffd890',wx-2,wy+8,17,6);g.globalAlpha=1}}
  placa(x+57,wy+4,40,12,'#e8c14a','#8a6a22');
  {const cx=x+77,cy=wy+6;R('#a8741e',cx,cy,2,8);for(let k=0;k<3;k++){R('#c4902c',cx-2,cy+k*2+1,2,2);R('#c4902c',cx+2,cy+k*2,2,2)}}
  // portão esquerdo aberto: interior escuro com estante, paletes de sacas e uma empilhadeira
  {const gx=x+12,gy=y+h-24;R('#2a2e36',gx-3,gy-3,36,27);listra(gx-3,gy-3,3,27);listra(gx+30,gy-3,3,27);
   R('#12141a',gx,gy,30,24);R('#1e2026',gx,gy,30,3);R('#2a2d35',gx+2,gy+8,12,1);R('#2a2d35',gx+2,gy+15,12,1);R('#3a3e48',gx+2,gy+4,1,20);R('#3a3e48',gx+13,gy+4,1,20);
   for(let k=0;k<3;k++){R('#a89458',gx+3+k*4,gy+5,3,3);R('#c8b078',gx+3+k*4,gy+5,3,1);R('#a89458',gx+3+k*4,gy+12,3,3)}
   R('#6a4a2c',gx+2,gy+21,12,3);R('#8a6642',gx+2,gy+21,12,1);R('#c8b078',gx+3,gy+17,5,4);R('#c8b078',gx+9,gy+17,4,4);
   // empilhadeira
   R('#00000040',gx+16,gy+23,13,1);R('#e8a82a',gx+17,gy+14,10,8);R('#f4c24a',gx+17,gy+14,10,2);R('#3a3a40',gx+19,gy+11,6,3);R('#2a2a2e',gx+16,gy+8,2,15);R('#5a5e66',gx+16,gy+8,1,15);R('#8a8e96',gx+14,gy+21,4,1);R('#14141a',gx+18,gy+21,3,3);R('#14141a',gx+24,gy+21,3,3);
   R('#2a2a30',gx-1,gy-1,32,2);for(let k=0;k<32;k+=3)R('#5a5e66',gx-1+k,gy-1,2,1); // porta de enrolar recolhida
   if(night){g.globalAlpha=.22*luzNoite();R('#ffd890',gx-2,gy+22,34,12);g.globalAlpha=1}}
  // portão direito fechado, com listras de segurança
  {const gx=x+112,gy=y+h-24;R('#2a2e36',gx-3,gy-3,36,27);listra(gx-3,gy-3,3,27);listra(gx+30,gy-3,3,27);
   R('#3a3e48',gx,gy,30,24);for(let k=0;k<24;k+=3){R('#4a4e58',gx,gy+k,30,2);R('#2a2d35',gx,gy+k+2,30,1)}R('#8a8e96',gx+13,gy+19,4,2);R('#2a2a30',gx,gy,30,1);listra(gx,gy+22,30,2)}
  // porta de serviço com toldo e degrau
  {const dx=x+77,dy=y+h;R('#5a2a20',dx-10,dy-24,20,4);R('#8a3a2c',dx-10,dy-24,20,1);R('#3a1a14',dx-10,dy-20,20,1);porta(dx,dy,'#3a5a6a','#4a4e56');R('#8a867a',dx-8,dy,16,2);R('#aaa69a',dx-8,dy,16,1)}
  // lanternas com abajur
  for(const lx of [x+48,x+104]){R('#2a2a30',lx-1,wy+17,7,2);R('#2a2a30',lx,wy+19,5,3);R(night?'#ffe9a0':'#8a8478',lx+1,wy+21,3,2);if(night){g.globalAlpha=.25*luzNoite();R('#ffe9a0',lx-5,wy+22,15,11);g.globalAlpha=1}}
  // sacas empilhadas, caixas e tambores azuis
  for(const [bx,by] of [[x+46,y+h-4],[x+54,y+h-4],[x+50,y+h-9]]){R('#00000030',bx,by+7,9,1);R('#d8c8a0',bx,by,9,7);R('#f0e4c0',bx,by,9,2);R('#a89458',bx+3,by+2,3,1);R('#8a7a48',bx,by+6,9,1)}
  {const bx=x+96,by=y+h-4;R('#c8a060',bx,by,8,7);R('#a07a3c',bx,by,8,1);R('#e0c080',bx,by,8,1)}
  for(const [bx,by] of [[x+146,y+h-10],[x+138,y+h-10]]){R('#00000040',bx,by+10,8,1);R('#2a4a6a',bx,by,7,10);R('#3a6a8a',bx,by,7,2);R('#1a3a5a',bx,by+5,7,1);R('#5a8aaa',bx+1,by+1,1,8);R('#1a3a5a',bx,by+9,7,1)}
  if(window.gerenteDesenha)gerenteDesenha(night);
}
// ---------------- PESQUEIRO: loja de pesca, píer com barco, redes e decoração ----------------
const lnP=(x0,y0,x1,y1,c)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0))||1;for(let i=0;i<=n;i++)R(c,Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n),1,1)};
const PQ={x:906,y:58,w:96,h:68,cx:954};
function pier(night){ // píer de madeira com cabeço em T, estacas, boias, lampiões e barco a remo (chão: o jogador anda por cima)
  const l=LAGOS[0],[x,y,w,h]=l.doca,dk=l.deck[0];
  if(!vis(x-60,y-12,150,h+20))return;
  sh(x+1,y+3,w,h-4,.3);sh(dk[0]+1,dk[1]+3,dk[2],dk[3],.3);
  // barco a remo preso ao píer (balança de leve)
  {const bx=1068,by=80+Math.round(Math.sin(t*1.3)*1);sh(bx+2,by+3,32,12,.25);
   R('#3a2614',bx,by+2,32,10);R('#3a2614',bx+3,by,26,14);R('#3a2614',bx+1,by+1,30,12);
   R('#6a4a2c',bx+1,by+3,30,8);R('#6a4a2c',bx+4,by+1,24,12);R('#8a6642',bx+2,by+4,28,6);R('#a8845a',bx+3,by+5,26,4);
   for(const sx of [bx+9,bx+18])R('#6a4a2c',sx,by+3,2,8);
   R('#2a5a8a',bx+4,by+2,24,1);R('#e8e0d0',bx+27,by+5,3,3);
   lnP(bx+12,by+6,bx+24,by+0,'#d0bc88');R('#8a6642',bx+23,by-1,3,2); // remo
   lnP(bx+32,by+7,x,by+8,'#d8c890')} // corda até o píer
  // tábuas do píer principal
  for(let i=0;i<h;i+=3){R(i%6?'#7a5836':'#8a6642',x,y+i,w,2);R('#4a3420',x,y+i+2,w,1);if(i%9===0)R('#a8845a',x+2+((i*7)%7),y+i,3,1)}
  R('#3a281a',x,y,1,h);R('#3a281a',x+w-1,y,1,h);R('#a8845a',x+1,y,1,h);
  // cabeço em T
  const [dx,dy,dw,dh]=dk;
  for(let i=0;i<dw;i+=3){R(i%6?'#7a5836':'#8a6642',dx+i,dy,2,dh);R('#4a3420',dx+i+2,dy,1,dh)}
  R('#3a281a',dx,dy,dw,1);R('#3a281a',dx,dy+dh-1,dw,1);R('#a8845a',dx,dy+1,dw,1);
  // estacas, boias e cabeços de amarração
  for(let py=y+6;py<y+h-4;py+=14)for(const px of [x-2,x+w-1]){R('#2a1c10',px,py,3,5);R('#5a4028',px,py,1,5);R('#8a6642',px,py-1,3,1)}
  for(let py=y+12;py<y+h-8;py+=28){R('#e8602a',x-6,py,4,4);R('#f2eee2',x-6,py+1,4,1);R('#c04a1a',x-6,py+3,4,1)}
  for(const px of [dx-1,dx+dw-2]){R('#2a1c10',px,dy-6,3,9);R('#5a4028',px,dy-6,1,9);R('#8a6642',px-1,dy-7,5,1)}
  // lampiões nas pontas do cabeço
  for(const px of [dx-1,dx+dw-1]){const on=night;R('#1a1a22',px-1,dy-10,5,5);R(on?'#ffd890':'#9a8a60',px,dy-9,3,3);if(on){const kn=luzNoite();g.globalAlpha=.25*kn;R('#ffd890',px-8,dy-16,19,17);g.globalAlpha=.12*kn;R('#ffd890',px-14,dy-22,31,29);g.globalAlpha=1}}
  // balde de isca e caixa térmica no cabeço (decoração)
  R('#00000030',dx+3,dy+8,8,2);R('#2a6aa8',dx+3,dy+3,7,6);R('#4a8ac8',dx+3,dy+3,7,1);R('#c8c8c8',dx+3,dy+2,7,1);
  R('#00000030',dx+dw-14,dy+8,11,2);R('#e8e0d0',dx+dw-13,dy+3,10,6);R('#c04a2a',dx+dw-13,dy+3,10,2);R('#a8a498',dx+dw-13,dy+8,10,1);
}
function pesqueiro(night){
  const x=PQ.x,y=PQ.y,w=PQ.w,h=PQ.h,rh=22,wy=y+rh,wh=h-rh,cx=PQ.cx;
  if(!vis(x-30,y-14,w+60,h+30)&&!vis(1000,90,120,50))return;
  // passarela de tábuas da porta até o píer
  for(let px=944;px<1106;px+=3){R(px%6?'#7a5836':'#8a6642',px,128,2,8);R('#4a3420',px+2,128,1,8)}R('#4a3420',944,128,162,1);R('#00000030',944,136,162,1);
  // barris e caixas de peixe à esquerda do prédio
  for(const [bx,by] of [[889,108],[892,118]]){sh(bx-1,by+9,13,3);R('#3a281a',bx,by,11,10);R('#6a4a2c',bx+1,by,9,9);R('#8a6642',bx+1,by,2,9);R('#2a1c10',bx,by+2,11,1);R('#2a1c10',bx,by+7,11,1);R('#8a8e96',bx+1,by+3,9,1)}
  R('#a8d0e0',894,106,5,1);R('#d8dce8',895,105,3,1);
  // ---- prédio de madeira ----
  sh(x+2,y+h,w,3);
  telha(x-3,y,w+6,rh,'#2f5a6e',1);
  for(let i=0;i<16;i++)R(hs(i,5)>.5?'#6a4a38':'#244a5a',x+Math.floor(hs(i,6)*(w-8)),y+2+Math.floor(hs(i,7)*(rh-8)),3+Math.floor(hs(i,8)*8),2); // zinco com ferrugem
  R('#16303c',x-3,y+rh-2,w+6,2);R('#8a8e96',x-3,y+rh-3,w+6,1);
  // cata-vento em forma de peixe
  R('#3a3a40',cx,y-8,1,9);R('#c8ccd4',cx-5,y-8,9,3);R('#c8ccd4',cx+4,y-9,2,5);R('#2a2a30',cx-4,y-7,1,1);
  parede(x,wy,w,wh,'#5f9aa0',1);
  R('#f2eee2',x,wy,w,2);R('#d8d2c0',x,wy+2,w,1);R('#f2eee2',x,wy,3,wh);R('#f2eee2',x+w-3,wy,3,wh);R('#b8b29e',x+2,wy,1,wh);R('#b8b29e',x+w-4,wy,1,wh);
  for(let i=0;i<12;i++)R(hs(i,31)>.5?'#4f8288':'#85b8b8',x+4+Math.floor(hs(i,32)*(w-9)),wy+4+Math.floor(hs(i,33)*(wh-12)),1,2+Math.floor(hs(i,34)*3));
  R('#3a5a58',x+3,y+h-4,w-6,4);R('#2a4240',x+3,y+h-1,w-6,1); // rodapé de cimento
  // letreiro: tábua azul-marinho com o nome e um peixe
  R('#0a1a28',cx-30,wy+4,60,15);R('#16324a',cx-29,wy+5,58,13);R('#f2eee2',cx-29,wy+5,58,1);R('#0a1a28',cx-29,wy+17,58,1);
  g.font='bold 9px Pixelify Sans,monospace';g.fillStyle='#06121c';g.fillText('PESQUEIRO',cx-19,wy+15,40);g.fillStyle='#f2eee2';g.fillText('PESQUEIRO',cx-20,wy+14,40);
  R('#e8c14a',cx-28,wy+9,6,3);R('#e8c14a',cx-23,wy+8,2,5);R('#16324a',cx-27,wy+10,1,1);
  // janelas com toldo listrado
  for(const [wx,k] of [[x+13,1],[x+w-21,2]]){
    janela(wx,wy+22,'#5f9aa0',night,5,k);
    for(let i=0;i<14;i+=2)R(i%4?'#f2eee2':'#c8402e',wx-3+i,wy+17,2,5);R('#8a2a1e',wx-3,wy+22,14,1);R('#00000030',wx-3,wy+23,14,2);
  }
  // porta de duas folhas e degrau
  porta(cx,y+h,'#274a5e','#f2eee2');R('#e8c14a',cx-3,y+h-14,1,13);R('#a8845a',cx-9,y+h,19,3);R('#6a4a2c',cx-9,y+h+2,19,1);
  // varas encostadas na parede, ao lado da porta
  for(let i=0;i<5;i++){const bx=930+i*3;lnP(bx,y+h-1,bx+6-i,wy+24+i*2,['#d8c890','#a8845a','#2a2a30','#c8402e','#d8c890'][i]);R('#2a2a30',bx+6-i,wy+24+i*2,1,1)}
  R('#6a4a2c',927,y+h-5,20,2);R('#00000030',927,y+h-3,20,1);
  // boia salva-vidas e rede na parede, à direita da porta
  {const bx=972,by=wy+27;for(let a=0;a<16;a++){const an=a/16*6.283,xx=Math.round(bx+Math.cos(an)*6),yy=Math.round(by+Math.sin(an)*6);R(a%4<2?'#e8e0d0':'#c8402e',xx-1,yy-1,3,3)}R('#5f9aa0',bx-2,by-2,5,5);R('#3a5a58',bx-3,by-3,7,1);}
  // caixa d'água azul / barril de chuva no canto direito
  sh(x+w-12,y+h-1,14,3);R('#1a4a7a',x+w-12,y+h-16,12,16);R('#2a6aa8',x+w-11,y+h-16,10,15);R('#4a8ac8',x+w-11,y+h-16,2,15);R('#1a4a7a',x+w-12,y+h-11,12,1);R('#1a4a7a',x+w-12,y+h-5,12,1);R('#8a8e96',x+w-10,y+h-18,8,2);
  // noite: luz amarela nas janelas é feita por janela(); lâmpada acima da porta
  if(night){const kn=luzNoite();R('#ffe8a0',cx-1,wy+20,3,2);g.globalAlpha=.22*kn;R('#ffe8a0',cx-14,wy+22,29,22);g.globalAlpha=1}
  // ---- varal de redes de pesca (à direita do prédio) ----
  {const rx=1008,ry=96;for(const px of [rx,rx+36]){sh(px-1,ry+27,6,2);R('#3a281a',px,ry,3,28);R('#6a4a2c',px,ry,1,28);R('#8a6642',px-1,ry-1,5,2)}
   R('#4a3420',rx,ry+2,39,2);R('#6a4a2c',rx,ry+2,39,1);
   for(let i=0;i<36;i+=3){const sag=Math.round(Math.sin(i/36*Math.PI)*3);for(let j=0;j<16+sag;j+=3){R(((i/3+j/3)|0)%2?'#c8b078':'#a89458',rx+2+i,ry+4+j+((i/3)%2)*1,2,1)}R('#a89458',rx+2+i,ry+4,1,15+sag)}
   for(const [bx,by] of [[rx+5,ry+19],[rx+15,ry+22],[rx+26,ry+20]]){R('#e8602a',bx,by,3,3);R('#f2eee2',bx,by+1,3,1)}}
  // ---- mesa de limpar peixe ----
  {const tx=1054,ty=106;sh(tx+1,ty+13,30,3);R('#4a3420',tx,ty+4,30,10);R('#7a5836',tx,ty+4,30,6);R('#a8845a',tx,ty+4,30,1);R('#3a281a',tx+1,ty+13,3,3);R('#3a281a',tx+26,ty+13,3,3);R('#5a4028',tx,ty+10,30,1);
   R('#c8d4dc',tx+4,ty+5,9,3);R('#a8b4bc',tx+4,ty+7,9,1);R('#2a2a30',tx+4,ty+6,1,1);R('#a8c0cc',tx+13,ty+4,3,5);R('#e8c14a',tx+16,ty+5,6,3);R('#a8803a',tx+16,ty+7,6,1);R('#d8d8e0',tx+23,ty+6,5,1);R('#6a4a2c',tx+27,ty+6,2,1);}
  // balde cheio de peixes
  {const bx=1088,by=114;sh(bx,by+7,9,2);R('#8a8e96',bx,by+1,8,7);R('#b8bcc4',bx,by+1,8,1);R('#4a4e56',bx,by+7,8,1);R('#c8d4dc',bx+1,by,3,2);R('#e8c14a',bx+4,by,3,2)}
  // cão dormindo ao lado da porta
  {const dz=Math.floor(t*1.2)%2;R('#00000030',973,133,14,2);R('#8a5a30',973,128+dz,12,5);R('#a8723e',974,128+dz,10,2);R('#6a4020',984,129,5,4);R('#2a1a10',988,130,1,1);R('#6a4020',984,127,3,3);if(Math.floor(t)%7===0)R('#a8723e',971,130,3,1);R('#d8d0c0',979,129+dz,3,2)}
  // luzinhas de festa ao longo do beiral
  for(let i=0;i<w-4;i+=8){const on=night&&Math.floor(t*2+i)%5!==0;R(on?'#ffd890':'#6a5a40',x+2+i,y+rh+1,2,2);if(on){g.globalAlpha=.2*luzNoite();R('#ffd890',x+i,y+rh,6,6);g.globalAlpha=1}}
}
function doca(d){ // [x,y,w,h] vertical
  const [x,y,w,h]=d;sh(x+1,y+2,w,h,.3);
  for(let i=0;i<h;i+=3){R(i%2?'#7a5836':'#8a6642',x,y+i,w,2);R('#4a3420',x,y+i+2,w,1)}R('#4a3420',x,y,1,h);R('#4a3420',x+w-1,y,1,h);
  for(const py of [y+2,y+h-4])R('#3a281a',x-1,py,2,4),R('#3a281a',x+w-1,py,2,4);
}
function ponte(){const [x,y,w,h]=PONTE;sh(x+1,y+h,w,2);for(let i=0;i<w;i+=3){R(i%2?'#7a5836':'#8a6642',x+i,y,2,h);R('#4a3420',x+i+2,y,1,h)}R('#5a4028',x,y-1,w,2);R('#5a4028',x,y+h-1,w,2);R('#3a281a',x,y-2,2,3);R('#3a281a',x+w-2,y-2,2,3)}
function galinheiro(){
  const x=300,y=262;sh(x+2,y+30,36,3);telha(x-2,y,40,12,'#8a4a30');parede(x,y+12,36,18,'#6a4a34',1);R('#241810',x+14,y+20,8,10);R('#5a4028',x+16,y+30,4,6); // portinhola e rampa
  for(let i=0;i<5;i++){ // galinhas ciscando (andam devagar, sem colisão)
    const ph=t*.6+i*1.7,gx=290+Math.round(30+Math.sin(ph)*30+i*8)%86,gy=310+Math.round(14+Math.cos(ph*.7+i)*12)+(i*7)%20,bica=Math.floor(t*3+i)%4===0?1:0,cor=i%3?'#f2efe8':'#a8642a';
    R('#00000030',gx,gy+4,5,1);R(cor,gx,gy,5,4);R(cor,gx+4,gy-1+bica,2,2);R('#c02a2a',gx+5,gy-2+bica,1,1);R('#e8a030',gx+6,gy+bica,1,1);R('#e8a030',gx+1,gy+4,1,1);R('#e8a030',gx+3,gy+4,1,1)}
}
function galpao(x,y,w,h,roof,wall){sh(x+2,y+h,w,3);telha(x-2,y,w+4,14,roof,1);parede(x,y+14,w,h-14,wall,1);porta(x+Math.floor(w/2),y+h,'#4a3220')}
function celeiro(night){
  const x=600,y=292,w=104,h=74,rh=32;sh(x+2,y+h,w,4);
  telha(x-2,y,w+4,rh,'#5a6272',1);parede(x,y+rh,w,h-rh,'#8a2e28',1);
  R('#d8d0c0',x,y+rh,w,1);R('#d8d0c0',x,y+rh,1,h-rh);R('#d8d0c0',x+w-1,y+rh,1,h-rh);
  const dx=x+38,dw=28,dh=26,dy=y+h-dh; // portão de correr com X
  R('#d8d0c0',dx-2,dy-2,dw+4,dh+2);R('#3a1210',dx,dy,dw,dh);R('#6a1e1a',dx,dy,dw/2,dh);
  for(let k=0;k<dw;k++){R('#d8d0c0',dx+k,dy+Math.round(k*(dh-1)/(dw-1)),1,1);R('#d8d0c0',dx+dw-1-k,dy+Math.round(k*(dh-1)/(dw-1)),1,1)}
  R('#d8d0c0',dx+dw/2,dy,1,dh);
  porta(x+86,y+h,'#5a2a20','#d8d0c0');
  janela(x+12,y+rh+10,'#8a2e28',night,5,0);
  R('#d8d0c0',x+46,y+rh-12,12,10);R('#1a1210',x+47,y+rh-11,10,8); // janela do feno
  for(const [bx,by] of [[x+w+4,y+h-12],[x+w+4,y+h-24],[x+w+16,y+h-12]]){R('#c8a060',bx,by,12,10);R('#e0c080',bx,by,12,2);R('#a07a3c',bx,by+5,12,1)}
  for(const [bx,by] of [[x-20,y+h-10],[x-11,y+h-10]]){R('#5a3a24',bx,by,8,10);R('#7a5a3a',bx,by,8,2);R('#3a281a',bx,by+5,8,1)}
}
function caixaDagua(){
  const x=744,y=296;sh(x,y+64,30,3);
  for(const lx of [x+2,x+13,x+24])R('#4a3322',lx,y+24,2,40);R('#3a281a',x+2,y+44,24,1);R('#3a281a',x+2,y+54,24,1);
  R('#1f4a70',x-1,y+4,30,22);R('#2f6a9a',x,y+4,28,20);R('#4a8ac0',x+2,y+5,8,18);R('#1f4a70',x,y+16,28,1);
  for(let dy=-4;dy<=4;dy++){const hw=Math.floor(14*Math.sqrt(1-(dy*dy)/16));R(dy<0?'#6aaae0':'#4a8ac0',x+14-hw,y+4+dy,hw*2,1)}
  R('#5a5e66',x+13,y-4,3,6);
}
// ---------------- Favela (a "vila"): barracos de tijolo aparente, madeira e zinco, colados uns nos outros ----------------
const FAVB=[[114,466,42,58],[158,486,34,38],[194,470,44,54],[240,490,30,34],[272,474,42,50],[316,486,36,38],[354,468,40,56]];
const FAVD=[['laje','tijolo'],['zinco','madeira','#7a7f86'],['laje','reboco','#4a7a9a'],['lona','madeira'],['zinco','reboco','#b87a8a'],['zinco','tijolo','#8a8078'],['laje','reboco','#c8b050']];
const FAVPOSTE=[236,528];
function fvTijolo(x,y,w,h,s){
  R('#6a5a50',x,y,w,h);
  for(let yy=0,r=0;yy<h;yy+=4,r++)for(let xx=-(r%2)*4;xx<w;xx+=8){const c=['#a8523a','#9a4a34','#b05c40','#8a4230'][(hs(xx+s,yy)*4)|0],x0=Math.max(0,xx),x1=Math.min(w,xx+7);if(x1>x0)R(c,x+x0,y+yy,x1-x0,3)}
  for(let k=0;k<3;k++){const px=(hs(s,k+3)*(w-12))|0,py=(hs(s,k+9)*(h-14))|0;R('#8a8a84',x+px,y+py,8+((hs(s,k)*6)|0),6);R('#a8a8a0',x+px,y+py,8,1)} // remendos de cimento
  R(shd('#9a4a34',.55),x,y,w,2);R(shd('#9a4a34',.6),x,y+h-3,w,3);R('#00000040',x+w-1,y,1,h);
}
function fvMadeira(x,y,w,h,s){
  R('#2a2018',x,y,w,h);
  for(let xx=0,k=0;xx<w;xx+=4,k++){const c=['#7a5a40','#6a4c36','#8a6a4a','#5a4430','#9a7a58','#6a5a4a'][(hs(k,s)*6)|0];R(c,x+xx,y,3,h);R(shd(c,1.2),x+xx,y,1,h)}
  R('#3a2c20',x,y+((h*.35)|0),w,2);R('#3a2c20',x,y+((h*.75)|0),w,2); // travessas
  for(let k=0;k<4;k++)R('#9a9a96',x+((hs(s,k+20)*(w-2))|0)+1,y+((hs(s,k+30)*(h-4))|0)+2,1,1); // pregos
  R('#00000050',x,y,w,2);R('#00000040',x,y+h-3,w,3);
}
function fvReboco(x,y,w,h,c,s){
  R(c,x,y,w,h);R(shd(c,1.12),x,y,w,3);
  for(let k=0;k<4;k++){const px=(hs(s,k+40)*(w-8))|0,py=(hs(s,k+50)*(h-12))|0,pw=4+((hs(s,k+60)*7)|0),ph=3+((hs(s,k+70)*6)|0);R('#9a4a34',x+px,y+py,pw,ph);R('#b05c40',x+px,y+py,pw,1)} // reboco caindo, tijolo aparecendo
  for(let k=0;k<3;k++){const px=(hs(s,k+80)*(w-2))|0;R(shd(c,.72),x+px,y,1,6+((hs(s,k+90)*14)|0))} // mancha de infiltração
  R(shd(c,.6),x,y+h-5,w,5);R(shd(c,.8),x,y+h-8,w,3);R(shd(c,.6),x,y,w,1);R('#00000040',x+w-1,y,1,h);
}
function fvJan(x,y,night,s,grade){
  R('#2a2420',x-1,y-1,9,8);
  if(night&&hs(s,3)>.4){R('#e8c070',x,y,7,6);R('#f6dc98',x,y,7,2);if(hs(s,4)>.6){g.globalAlpha=.8;R('#6a9ad8',x+1,y+1,5,4);g.globalAlpha=1}const kn=luzNoite();if(kn>0){g.globalAlpha=.2*kn;R('#ffd890',x-3,y+6,13,6);g.globalAlpha=1}}
  else{R(night?'#14161c':'#4a5a68',x,y,7,6);if(!night)R('#7a96aa',x,y,7,2)}
  if(grade)for(let k=1;k<7;k+=2)R('#2a2a30',x+k,y,1,6);else R('#8a8a82',x-1,y+6,9,1);
  if(hs(s,5)>.55){R(['#c04a4a','#e8c14a','#4a7ac0'][(hs(s,6)*3)|0],x,y,2,6)} // pano de cortina
}
function fvPorta(cx,base,k,s){
  if(k===0){R('#14110e',cx-5,base-14,10,14);R('#3a5a8a',cx-4,base-13,8,13);R('#5a7aaa',cx-4,base-13,8,1);R('#c8a85a',cx+2,base-7,1,2)}
  else if(k===1){R('#14110e',cx-5,base-14,10,14);R('#6a4a30',cx-4,base-13,8,13);R('#4a3220',cx-4,base-9,8,1);R('#c8a85a',cx+2,base-7,1,2)}
  else{R('#14110e',cx-5,base-14,10,14);R('#3a3a3e',cx-4,base-13,8,13);R('#5a5a62',cx-4,base-13,8,1);for(let i=-3;i<4;i+=2)R('#2a2a2e',cx+i,base-12,1,11);R('#a8a8b0',cx+2,base-7,1,2)} // portão de ferro
  R('#8a8478',cx-6,base,12,1);R('#6a665c',cx-6,base+1,12,1);
}
function fvPano(cx,y,c){R('#2a2018',cx-5,y,10,1);R(c,cx-4,y+1,8,10);R(shd(c,.8),cx-1,y+1,1,10);R(shd(c,1.2),cx-4,y+1,8,1);R(shd(c,.7),cx-4,y+10,8,1)} // cortina de pano no lugar da porta
function fvZinco(x,y,w,rh,c,s){
  telha(x-1,y,w+2,rh,c,1);
  for(let k=0;k<3;k++){const px=(hs(s,k+100)*(w-8))|0,py=(hs(s,k+110)*(rh-4))|0;R('#8a5a3a',x+px,y+py,4+((hs(s,k)*5)|0),2);R('#a8703c',x+px,y+py,3,1)} // ferrugem
  for(let k=0;k<2;k++){const px=3+((hs(s,k+120)*(w-12))|0),py=1+((hs(s,k+130)*(rh-6))|0);if(k)R('#8a8a84',x+px,y+py,5,3),R('#a8a8a0',x+px,y+py,5,1);else{R('#14141a',x+px,y+py,6,4);R('#2a2a30',x+px+1,y+py+1,4,2);R('#4a4a52',x+px+1,y+py,4,1)}} // tijolo e pneu em cima
}
function fvLona(x,y,w,rh,s){
  R('#1f4a8a',x-1,y,w+2,rh);R('#2f6ab0',x-1,y,w+2,4);R('#3a7ac4',x,y,w,1);
  for(let k=0;k<5;k++){const px=(hs(s,k)*(w-4))|0;R('#1a3e74',x+px,y+2,1,rh-3);R('#4a8ad0',x+px+1,y+2,1,3)}
  R('#14305c',x-1,y+rh-2,w+2,2);R('#c8b070',x-1,y+rh-3,1,3);R('#c8b070',x+w,y+rh-3,1,3);
  for(const px of [3,w-9])R('#8a8a84',x+px,y+4,5,3),R('#a8a8a0',x+px,y+4,5,1);
}
function fvLaje(x,y,w,rh,s,caixa,parab,t0){
  R('#6a6a66',x-1,y+2,w+2,rh-2);R('#a2a29c',x-1,y,w+2,rh-2);R('#bcbcb6',x-1,y,w+2,1);R('#4a4a46',x-1,y+rh-2,w+2,2);
  for(let k=0;k<w;k+=5)R('#8a8a84',x+k,y+2,1,rh-5); // frestas da laje
  for(const px of [x,x+w-2,x+((w/2)|0)]){const hh=3+((hs(px,s)*3)|0);R('#5a3a2a',px,y-hh,1,hh+2);R('#7a5a3a',px,y-hh,1,1)} // vergalhão esperando o próximo andar
  if(caixa){const cx=x+w-13,cb=y+rh-2;R('#00000038',cx-1,cb,12,2);R('#1f4a90',cx,cb-10,11,10);R('#2f6ac0',cx+1,cb-9,3,9);R('#4a8ae0',cx+1,cb-9,1,9);R('#14305c',cx,cb-4,11,1);R('#e8e8ec',cx+3,cb-12,5,2);R('#1f4a90',cx+3,cb-13,5,1);R('#8a8a84',cx+5,cb,1,3)}
  if(parab){const px=x+4,py=y-4;R('#5a5e66',px+3,py+4,1,6);R('#e8ecf0',px,py,8,6);R('#c8ccd4',px+1,py+1,6,4);R('#9aa0a8',px+1,py+4,6,1);R('#2a2a30',px+4,py+2,1,1);R('#d03a3a',px+6,py-1,1,3)}
}
function fav(night){
  // chão de terra batida, poças e entulho entre os barracos
  R('#4a3a2a',112,520,286,28);R('#5a4632',112,520,286,3);
  for(let k=0;k<60;k++){const px=114+((hs(k,1)*282)|0),py=522+((hs(k,2)*24)|0);R(hs(k,3)>.5?'#6a5440':'#3a2c20',px,py,2+((hs(k,4)*3)|0),1)}
  for(const [px,py,pw] of [[150,534,14],[300,538,18],[372,531,10]]){R('#2a3238',px,py,pw,3);R('#4a5a66',px+1,py,pw-3,1)}
  FAVB.forEach((b,i)=>favBarraco(i,night));
  // fios: poste torto com a gambiarra de fios para os telhados (e a luz que vem do poste)
  const [px,pb]=FAVPOSTE;
  R('#00000040',px-2,pb-1,8,2);R('#4a3420',px,pb-30,3,30);R('#6a4a2c',px,pb-30,1,30);R('#3a281a',px-6,pb-27,15,2);R('#3a281a',px-4,pb-22,11,2);R('#8a8e96',px-6,pb-29,2,2);R('#8a8e96',px+7,pb-29,2,2);
  const fio=(x0,y0,x1,y1,sag,c)=>{const n=Math.max(2,Math.abs(x1-x0));for(let i=0;i<=n;i++){const u=i/n;R(c,Math.round(x0+(x1-x0)*u),Math.round(y0+(y1-y0)*u+Math.sin(u*Math.PI)*sag),1,1)}};
  for(const [tx,ty,sg,c] of [[135,470,5,'#101014'],[176,490,4,'#101014'],[216,474,3,'#1c1c20'],[255,494,4,'#101014'],[293,478,3,'#1c1c20'],[333,490,4,'#101014'],[374,472,6,'#101014'],[160,488,6,'#2a2a30'],[352,486,5,'#2a2a30']])fio(px+1,pb-28,tx,ty,sg,c);
  fio(135,470,176,490,3,'#101014');fio(216,474,255,494,3,'#101014');fio(293,478,333,490,3,'#1c1c20');fio(333,490,374,472,4,'#101014'); // fios entre os telhados
  R('#c8ccd0',150,498,5,4);// roupa no varal e lixo na frente
  // varais com roupa
  for(const [x0,x1,yy] of [[241,269,502],[317,351,498],[159,191,512]]){fio(x0,yy,x1,yy,2,'#2a2a2e');for(let xx=x0+3,k=0;xx<x1-3;xx+=7,k++){const c=['#d8d0c0','#c04a4a','#4a7ac0','#e8c14a','#5aa04a','#d8789a'][(k+x0)%6],sw=Math.round(Math.sin(t*2+xx)*.6);R(c,xx+sw,yy+2,4,5+(k%2));R(shd(c,.8),xx+sw,yy+6+(k%2),4,1)}}
  // lixo, tambor, pallet e saco de entulho
  for(const [lx,ly] of [[196,528],[262,527],[304,528],[358,530],[132,528]]){R('#00000040',lx-1,ly+3,9,2);R(hs(lx,1)>.5?'#1a1a1e':'#d8d8dc',lx,ly,6,4);R('#2a2a30',lx+1,ly-1,3,1);R('#e8c14a',lx+3,ly+1,1,1);R('#3a8a5a',lx-2,ly+3,2,1)}
  {const dx=168,dy=526;R('#00000040',dx,dy+8,10,2);R('#2f6a9a',dx,dy,9,9);R('#4a8ac0',dx+1,dy,2,9);R('#1f4a70',dx,dy+3,9,1);R('#1f4a70',dx,dy+7,9,1);R('#14305c',dx,dy,9,1)}
  {const dx=282,dy=526;R('#00000040',dx,dy+4,16,2);R('#7a5a38',dx,dy,16,3);R('#5a4028',dx,dy+3,16,1);for(let k=0;k<16;k+=5)R('#3a281a',dx+k,dy,2,4)}
  // cachorro de rua dormindo
  {const dz=Math.floor(t*1.1)%2;R('#00000030',320,533,12,2);R('#a8723e',320,528+dz,11,5);R('#c8944e',321,528+dz,9,2);R('#6a4020',329,529,4,4);R('#2a1a10',332,530,1,1);R('#d8d0c0',324,529+dz,3,2)}
}
function favBarraco(i,night){
  const [x,y,w,h]=FAVB[i],[rt,wt,col]=FAVD[i],s=i*13+5;
  sh(x+2,y+h,w,3);
  const rh=rt==='laje'?10:rt==='lona'?14:Math.round(h*.34),wy=y+rh,wh=h-rh,duas=rt==='laje'&&wh>=40;
  if(wt==='tijolo')fvTijolo(x,wy,w,wh,s);else if(wt==='madeira')fvMadeira(x,wy,w,wh,s);else fvReboco(x,wy,w,wh,col,s);
  if(rt==='laje')fvLaje(x,y,w,rh,s,i===0||i===2||i===6,i===2||i===4,s);
  else if(rt==='lona')fvLona(x,y,w,rh,s);
  else fvZinco(x,y,w,rh,col||'#7a7f86',s);
  if(i===4)fvLaje(x+w-14,y+rh-4,16,6,s,0,0,s); // laje remendada em cima do zinco
  const dpx=x+((hs(s,1)>.5?.28:.62)*w|0),base=y+h;
  if(duas){
    const dv=wy+22;R('#4a4a46',x-1,dv+3,w+2,1);R('#8a8a84',x-1,dv,w+2,3);R('#b0b0aa',x-1,dv,w+2,1);
    fvJan(x+((w-7)/2|0),wy+7,night,s+1,1);
    if(hs(s,7)>.4)fvPano(x+w-9,dv+3,['#c04a4a','#4a7ac0','#e8c14a'][i%3]);
    fvPorta(dpx,base,i%3,s);
    const jx=dpx<x+w/2?x+w-12:x+4;fvJan(jx,base-14,night,s+2,0);
  }else{
    if(i%2){fvPano(dpx,base-14,['#c04a4a','#e8c14a','#4a7ac0','#5aa04a'][i%4])}else fvPorta(dpx,base,(i+1)%3,s);
    if(w>=34){const jx=dpx<x+w/2?x+w-12:x+4;fvJan(jx,base-18,night,s+2,1)}
  }
  // pichação e etiqueta
  if(i===2){R('#d8789a',x+4,base-10,1,5);R('#d8789a',x+4,base-10,4,1);R('#d8789a',x+7,base-10,1,5);R('#e8e0d0',x+10,base-9,1,4);R('#e8e0d0',x+10,base-9,3,1)}
  if(i===0&&window.barracoPano)barracoPano(x,y,w,h,night); // pano "ALUGA-SE" (some quando alugada)
  // lampada ao lado da porta
  if(night){const kn=luzNoite();if(kn>0){const lx=dpx+(dpx<x+w/2?7:-7);R('#ffe8a0',lx,base-16,2,2);g.globalAlpha=.2*kn;R('#ffd890',lx-6,base-19,14,14);g.globalAlpha=1}}
}
function vila(night){fav(night)}
const SALG=[708,518]; // salgueiro ao lado do bar
function salgueiro(x,y,soCopa){ // tronco retorcido com casca, galhos em leque e folhas compridas caindo (balançam devagar)
  const hh=(a,b)=>rhs(a|0,b|0),tt=typeof t==='number'?t:0;
  if(!soCopa){
    g.globalAlpha=.34;R('#060a06',x-19,y-3,38,6);R('#060a06',x-13,y-5,26,2);R('#060a06',x-12,y+3,24,2);g.globalAlpha=1;
    // raízes e base aberta
    R('#2a2018',x-8,y-2,3,2);R('#2a2018',x+5,y-2,3,2);R('#3a2c20',x-7,y-4,14,4);R('#4a3a2a',x-6,y-6,12,3);R('#2a2018',x-9,y-1,2,1);R('#2a2018',x+7,y-1,2,1);
    // tronco que se entorta para cima
    for(let k=0;k<16;k++){const ty=y-6-k,sw=Math.round(Math.sin(k*.5)*1.6),w=k<5?9:k<11?8:7;
      R('#3a2c20',x-Math.floor(w/2)+sw,ty,w,1);R('#4a3a2a',x-Math.floor(w/2)+sw+1,ty,w-3,1);R('#6a5642',x-Math.floor(w/2)+sw+1,ty,1,1);R('#2a2018',x-Math.floor(w/2)+sw+w-1,ty,1,1);
      if(hh(k,3)>.55)R('#2a2018',x-2+sw+Math.floor(hh(k,9)*4),ty,1,2);if(hh(k,7)>.8)R('#5a4838',x-1+sw,ty,2,1)}
    R('#1a140e',x-1,y-12,3,3);R('#2a2018',x-1,y-12,3,1); // nó escuro na casca
    // galhos em leque saindo da forquilha
    for(const [dx,dy,w] of [[-4,-3,3],[-8,-6,3],[-11,-9,2],[4,-3,3],[8,-7,3],[12,-10,2],[0,-5,3],[-2,-9,2],[3,-9,2]]){
      const bx=x+dx*0+0,by=y-22,ex=x+dx,ey=y-22+dy-8;const n=10;for(let i=0;i<=n;i++){const px0=Math.round(bx+(ex-bx)*i/n),py0=Math.round(by+(ey-by)*i/n);R(i%3===0?'#2a2018':'#4a3a2a',px0,py0,w-(i>6?1:0),2)}}
  }
  // massa da copa: três camadas de folhagem verde-amarelada
  const cy=y-37;
  const dome=(rx,ry,dy,c)=>{for(let j=-ry;j<=ry;j++){const hw=Math.floor(rx*Math.sqrt(1-(j*j)/(ry*ry+.5)));R(c,x-hw,cy+dy+j,hw*2+1,1)}};
  dome(21,12,2,'#27421f');dome(19,11,0,'#33562a');dome(15,8,-3,'#4a7a34');dome(9,5,-6,'#6a9a40');
  for(let i=0;i<34;i++){const a=hh(i,41)*6.28,r=hh(i,42)*14;const px0=Math.round(x+Math.cos(a)*r),py0=Math.round(cy-3+Math.sin(a)*r*.55);R(hh(i,43)>.5?'#8ab04a':'#a8c458',px0,py0,2,1)}
  // folhas compridas caindo, uma por coluna, com balanço suave
  for(let dx=-22;dx<=22;dx+=soCopa?3:1){ // por cima do jogador, só uma folha a cada três: dá para vê-lo entre elas
    const q=hh(dx+40,7),edge=Math.sqrt(Math.max(0,1-(dx/21)**2))*11,y0=Math.round(cy+3+edge*.5);
    let L=Math.round(12+(1-Math.abs(dx)/22)*12+q*12);
    const yEnd=y-1-Math.floor(hh(dx,9)*11);
    L=Math.min(L,yEnd-y0);if(Math.abs(dx)<8)L=Math.min(L,y-22-y0); // as do meio ficam acima do tronco
    for(let k=0;k<L;k++){const sw=Math.round(Math.sin(tt*.9+dx*.45+k*.12)*1.4*(k/L)),px0=x+dx+sw,py0=y0+k;
      const c=k>L-3?'#c0d468':hh(dx*3,k)>.72?'#a4c654':q>.6?'#6fa23e':q>.3?'#5f9138':'#4f7f34';
      R(c,px0,py0,1,1);if(k%4===1)R(hh(dx,k)>.5?'#7aac44':'#3a6228',px0+(q>.5?1:-1),py0,1,1);if(k%6===3)R('#b4d060',px0+1,py0,1,1)}}
}
const barAberto=()=>typeof hora==='function'&&typeof ABRE!=='undefined'&&ABRE.barmaluco&&ABRE.barmaluco(hora());
// fregueses do bar (de verdade: dá para conversar). Sentados nas cadeiras das mesas de fora.
const BARNPCE=[
 {x:489,y:538,n:'Zeca',c:{h:'#2a1e14',s:'#c08a5a',b:'#3a6a5a',l:'#3a3a40'},f:['O Maluco aceita fiado. O problema é que a conta cresce sozinha, e a gente não vê.','Vim tomar uma só. Esse "só" já tem três garrafas aqui na mesa.']},
 {x:595,y:542,n:'Dona Neuza',c:{h:'#b8b4a8',s:'#d0a078',b:'#8a4a6a',l:'#4a3a2a'},f:['Cerveja na roça é remédio, diz o povo. Mas remédio demais vira doença.','Marido bebia aqui todo dia. Hoje eu só vim buscar o fiado dele para pagar.']},
 {x:513,y:550,n:'Tiãozinho',c:{h:'#1a1410',s:'#a8764a',b:'#c8a040',l:'#2a2f3a'},f:['Trabalho de sol a sol. De noite, aqui é o único lugar onde ninguém me manda fazer nada.','Já quis parar de beber. Aí dá sexta-feira e o bar chama.']}
];
window.BARNPCE=BARNPCE;window.barAberto=barAberto;
const BARMESAS=[[470,530,'r'],[516,542,'w'],[598,534,'r'],[646,542,'w']]; window.BARMESAS=BARMESAS; // a mesa de 694,530 saiu: a entrada de carros do posto fica livre
function mesaP(tx,ty,k){ // mesa e cadeiras de plástico, com garrafas e copos
  const c=k==='r'?'#c42a24':'#ecece6',cl=k==='r'?'#e0443c':'#fafaf4',cd=k==='r'?'#8a1a16':'#b0b0aa';
  sh(tx-6,ty+9,28,3);
  R('#d8d8d4',tx+1,ty+7,1,5);R('#d8d8d4',tx+14,ty+7,1,5);
  R(cd,tx+1,ty+7,14,1);R(c,tx+1,ty,14,1);R(c,tx,ty+1,16,5);R(c,tx+1,ty+6,14,1);R(cl,tx+1,ty,14,1);R(cl,tx+1,ty+1,2,1);
  const cs=['#c42a24','#ecece6','#2a5aa8'];
  [[tx-5,tx-7],[tx+16,tx+21]].forEach(([sx,bx],i)=>{const cc=cs[Math.floor(hs(tx+i,ty)*3)],cdk=cc==='#ecece6'?'#b0b0aa':shd(cc,.7);
    R(cdk,sx,ty+6,5,1);R(cc,sx,ty+2,5,4);R(cc,bx,ty,2,8);R(cdk,bx+(i?1:0),ty+1,1,7);R('#d8d8d4',sx+1,ty+7,1,4);R('#d8d8d4',sx+3,ty+7,1,4)});
  // garrafas, copos, cinzeiro e guardanapos
  const n=1+Math.floor(hs(tx,ty)*3);
  for(let i=0;i<n;i++){const bx=tx+2+i*4,gc=hs(bx,ty)>.5?'#5a3a1a':'#2a6a3a';R(gc,bx,ty-3,2,5);R(gc,bx,ty-5,1,2);R('#e8d8a0',bx,ty-1,2,1)}
  R('#e8e0b0',tx+10,ty+1,2,3);R('#ffffff',tx+10,ty+1,2,1);R('#8a8a8a',tx+12,ty+3,3,2);R('#f0f0e8',tx+8,ty+4,2,1);
}
function janelaGrade(wx,wy,wall,night,k){janela(wx,wy,wall,night,7,k);for(let i=0;i<9;i+=2)R('#2e2e32',wx+i,wy,1,9);R('#2e2e32',wx,wy+4,8,1)}
function bar(night){ // Bar do Maluco: pé sujo de concreto mal pintado, balcão aberto, mesas de plástico na frente
  const x=500,y=462,w=140,h=60,rh=22,wy=y+rh,wh=h-rh;
  sh(x+2,y+h,w,3);
  // telhado de fibrocimento velho, manchado, com mofo
  telha(x,y,w,rh,'#8e8e8a',1);
  for(let i=0;i<16;i++)R(hs(i,5)>.5?'#6a6a66':'#74746e',x+3+Math.floor(hs(i,3)*(w-16)),y+2+Math.floor(hs(i,8)*(rh-9)),6+Math.floor(hs(i,2)*6),3);
  for(let i=0;i<8;i++)R('#5a7a46',x+4+Math.floor(hs(i,11)*(w-10)),y+3+Math.floor(hs(i,13)*(rh-9)),2,1);
  R('#00000030',x+111,y+14,19,2);R('#1a4a78',x+112,y+4,18,10);R('#2a6aa8',x+113,y+5,16,8);R('#4a8ac8',x+114,y+5,7,2);R('#1a4a78',x+119,y+9,4,3); // caixa d'água
  R('#a8a8a0',x-1,y+rh-3,w+2,3);R('#6a6a64',x-1,y+rh-1,w+2,1); // beiral de concreto
  // parede de concreto, tinta barata descascando
  const wc='#6f9a92';R(wc,x,wy,w,wh);
  for(let xx=x;xx<x+w;xx++){const d=Math.floor(hs(xx,7)*3);R('#7a3a30',xx,wy+wh-8+d,1,8-d)} // rodapé vinho irregular
  for(let i=0;i<26;i++){const px0=x+2+Math.floor(hs(i,21)*(w-12)),py0=wy+2+Math.floor(hs(i,22)*(wh-8)),cw=3+Math.floor(hs(i,23)*7),ch=2+Math.floor(hs(i,24)*4);R('#8d8d86',px0,py0,cw,ch);R('#6a6a64',px0,py0+ch,cw,1);R('#9ab8b0',px0+cw,py0,1,1)} // concreto aparecendo
  for(let i=0;i<10;i++){const sx=x+3+Math.floor(hs(i,31)*(w-8)),sl=4+Math.floor(hs(i,32)*12);R('#55736c',sx,wy,1+(i%2),sl)} // escorridos da chuva
  for(let i=0;i<40;i++)R(hs(i,41)>.5?'#5a8078':'#85b0a8',x+1+Math.floor(hs(i,42)*(w-2)),wy+1+Math.floor(hs(i,43)*(wh-2)),1,1);
  for(let i=0;i<14;i++)R('#34483a',x+2+Math.floor(hs(i,51)*(w-4)),wy+wh-3-Math.floor(hs(i,52)*3),2,1); // mofo no pé da parede
  R('#5a8078',x,wy,1,wh);R('#4a6a62',x+w-1,wy,1,wh);
  // letreiro pintado à mão
  R('#cfcab4',x+6,wy+1,108,13);R('#e8e4d4',x+7,wy+2,106,10);R('#b8b4a0',x+7,wy+12,106,1);R('#d8d4c0',x+30,wy+2,5,1);R('#a8a490',x+80,wy+9,6,2);
  g.font='bold 10px Pixelify Sans,monospace';{const tw=Math.min(100,g.measureText('BAR DO MALUCO').width),tx0=x+7+Math.floor((106-tw)/2);
    g.fillStyle='#5a1410';g.fillText('BAR DO MALUCO',tx0+1,wy+11,100);g.fillStyle='#c02a24';g.fillText('BAR DO MALUCO',tx0,wy+10,100)}
  // balcão aberto com portão de enrolar levantado (abaixo do letreiro, sem cobrir as letras)
  const ox=x+8,ow=46,oy=wy+20;
  R('#9a9a92',ox-2,oy-2,ow+4,20);R('#1e1812',ox,oy,ow,18);
  R('#5a4028',ox+2,oy+5,ow-4,1);
  for(let i=0;i<ow-6;i+=3){const cs=['#6a3a1a','#2a5a2a','#c8a030','#7a2a2a','#4a6a8a','#d8d0b0'];R(cs[Math.floor(hs(i,4)*6)],ox+3+i,oy+1,2,4)}
  {const tv=Math.floor(t*3)%4;R('#14181c',ox+34,oy+7,9,5);R(['#3a6a3a','#4a8a4a','#3a5a8a','#5a8a5a'][tv],ox+35,oy+8,7,3)}
  R(night?'#f0f8ff':'#b8bcc0',ox+6,oy,20,1);
  R('#8a3a30',ox,oy+13,ow,5);R('#c8c0a8',ox-1,oy+11,ow+2,3);R('#6a2a22',ox,oy+17,ow,1);
  for(const bx of [ox+4,ox+13,ox+30]){R('#5a3a1a',bx,oy+8,2,3);R('#e8d8a0',bx,oy+9,2,1)}R('#d8c890',ox+20,oy+8,5,3);R('#8a7a50',ox+20,oy+8,5,1);R('#e0443c',ox+36,oy+9,5,2);
  R('#7a7a7e',ox-3,oy-5,ow+6,4);for(let i=0;i<ow+6;i+=3)R('#5a5a5e',ox-3+i,oy-5,1,4);R('#a8a8ac',ox-3,oy-5,ow+6,1); // rolo do portão
  // porta, lousa de preços, janelas com grade, relógio de luz
  porta(x+70,y+h,'#7a2e28');
  R('#00000030',x+80,y+h-1,13,2);R('#8a6a3a',x+80,y+h-17,12,17);R('#2a3a2a',x+81,y+h-16,10,15);
  for(let i=0;i<4;i++)R('#e8e8d8',x+82,y+h-14+i*3,3+((i*5)%5),1),R('#e8e8d8',x+88,y+h-14+i*3,2,1);
  janelaGrade(x+98,wy+16,wc,night,1);janelaGrade(x+116,wy+16,wc,night,2);
  R('#c8c8c0',x+131,wy+6,7,9);R('#8a8a84',x+131,wy+6,7,1);R('#2a2a2a',x+133,wy+8,3,3);R('#1a1a1a',x+134,wy,1,6);R('#1a1a1a',x+134,wy,6,1);R('#1a1a1a',x+139,wy-2,1,3);
  // lâmpada pelada ao lado da porta
  R('#3a3a3a',x+78,wy+17,4,1);R('#ffe9a0',x+79,wy+18,2,3);
  // moto parada à esquerda
  {const mx=466,my=500;sh(mx,my+9,22,2);R('#1a1a1a',mx,my+3,5,5);R('#6a6a6e',mx+1,my+4,3,3);R('#1a1a1a',mx+17,my+3,5,5);R('#6a6a6e',mx+18,my+4,3,3);R('#a8322e',mx+7,my+1,8,4);R('#c8483e',mx+7,my+1,8,1);R('#222',mx+3,my+2,5,2);R('#8a8a8e',mx+14,my,4,1);R('#ffe9a0',mx+20,my+2,2,2);R('#5a5a5e',mx+5,my+5,10,2)}
  // lixeira transbordando
  sh(488,515,9,2);R('#5a6a5a',488,509,8,8);R('#7a8a7a',487,508,10,2);R('#2a2a2a',489,505,6,4);R('#e8e0d0',491,506,2,1);R('#6a3a1a',494,507,2,2);
  // mesas
  for(const [tx,ty,k] of BARMESAS)mesaP(tx,ty,k);
  if(barAberto())for(const q of BARNPCE){sh(q.x-5,q.y,10,2,.3);person(q.x,q.y,Object.assign({k:q.x+','+q.y},q.c),Math.floor(t*1.2+q.x)%2)}
  // cachorro dormindo, poça, bitucas e tampinhas
  R('#2a4a62',533,546,13,3);R('#3a6a8a',535,546,5,1);R('#2a4a62',536,545,6,1);
  for(let i=0;i<40;i++){const px0=462+Math.floor(hs(i,61)*270),py0=524+Math.floor(hs(i,62)*22);R(i%3?'#e8e0d0':i%2?'#c8a030':'#8a8a8e',px0,py0,1,1)}
  barExtra(night);
}
// luzes do Bar do Maluco por cima do escurecimento da noite (o jogo chama drawCarLights com a mistura "lighter" ligada)
{const dclOrig=drawCarLights;drawCarLights=function(dl){dclOrig.apply(this,arguments);if(sc!=='rural'||dl>=.6)return;
  const x=500,wy=484,k=Math.min(1,(.6-dl)/.35),t0=t;if(x+140<VX0-30||x>VX1+30||wy-20>VY1||wy+80<VY0)return;
  const fal=Math.floor(t0*5)%17===0||Math.sin(t0*11)>.96,pul=.8+.2*Math.sin(t0*4);
  if(!fal){g.globalAlpha=.7*k*pul;R('#ff3a5a',x+4,wy-1,112,2);R('#ff3a5a',x+4,wy+14,66,2);R('#ff3a5a',x+100,wy+14,16,2);R('#ff3a5a',x+4,wy-1,2,17);R('#ff3a5a',x+114,wy-1,2,17);g.globalAlpha=.25*k*pul;R('#ff6a8a',x+18,wy+3,84,8);g.globalAlpha=1;
    luzS(x+60,wy+7,96,34,'#ff2a52',.5*k*pul);luzS(x+60,wy+7,62,16,'#ff7a96',.28*k*pul);luzS(x+60,wy+44,78,22,'#ff2a52',.13*k*pul)} // neon: halo e reflexo no chão
  const fl=.85+.15*Math.sin(t0*9)*Math.sin(t0*4.3),bal=Math.round(Math.sin(t0*1.4));
  g.globalAlpha=.7*k*fl;R('#ffb850',x+56+bal,wy+19,3,4);g.globalAlpha=1;
  luzS(x+57+bal,wy+21,30,28,'#ffb850',.5*k*fl);luzS(x+57+bal,wy+21,10,10,'#fff0c0',.5*k*fl);luzS(x+57,wy+52,36,14,'#ffb850',.16*k*fl); // lampião
  luzS(x+80,wy+19,22,20,'#ffd890',.4*k);luzS(x+80,wy+19,7,7,'#fff4d0',.4*k); // lâmpada pelada
  luzS(x+70,522+8,24,22,'#ffc870',.34*k);luzS(x+70,522+20,34,14,'#ffc870',.16*k); // luz da porta caindo no chão
  luzS(x+31,522+6,38,13,'#a8d0ff',.2*k);luzS(x+31,wy+30,34,12,'#c8e0ff',.14*k); // balcão (fluorescente)
  for(const wx of [x+102,x+120])luzS(wx,wy+20,13,13,'#ffd890',.3*k); // janelas acesas
  g.globalAlpha=1}}
function barExtra(night){ // Bar do Maluco: camadas extras da fachada e do terreno (só visual)
  const x=500,y=462,w=140,h=60,rh=22,wy=y+rh,kn=luzNoite(),t0=t;
  // ---- telhado: chapas de zinco remendadas, lona com tijolos, calha, exaustor com fumaça, antena e corvos
  for(const [px,py,pw,ph,c] of [[x+8,y+3,22,9,'#8a5a3a'],[x+44,y+8,18,8,'#9a6a40'],[x+70,y+2,16,7,'#7a7e86']]){R(shd(c,.7),px-1,py-1,pw+2,ph+2);R(c,px,py,pw,ph);for(let k=1;k<pw;k+=3)R(shd(c,.82),px+k,py,1,ph);R(shd(c,1.2),px,py,pw,1);R('#3a2a20',px+1,py+1,1,1);R('#3a2a20',px+pw-2,py+ph-2,1,1)}
  R('#2a3a6a',x+90,y+9,16,9);R('#3a5a9a',x+90,y+9,16,2);R('#1e2a4a',x+90,y+17,16,1);R('#8a3a28',x+91,y+10,4,3);R('#8a3a28',x+101,y+13,4,3); // lona azul presa por tijolos
  R('#5a5e66',x+2,y+rh-1,w-4,2);R('#7a7e86',x+2,y+rh-1,w-4,1);R('#5a5e66',x+w-3,wy,2,h-rh);R('#7a7e86',x+w-3,wy,1,h-rh);R('#5a5e66',x+w-5,y+h-2,5,2); // calha e cano
  R('#3a3a3e',x+34,y-2,7,10);R('#5a5a60',x+34,y-2,7,2);R('#1a1a1e',x+35,y-1,5,1);R('#4a4a50',x+33,y-3,9,1); // exaustor
  for(let i=0;i<4;i++){const ph=(t0*.35+i*.25)%1;g.globalAlpha=(1-ph)*.35;R('#b8b4ac',x+36+Math.round(Math.sin(t0*1.3+i)*2+ph*6),y-4-Math.round(ph*16),3+Math.round(ph*3),2);g.globalAlpha=1}
  R('#1e1e22',x+126,y-12,1,16);R('#1e1e22',x+122,y-10,9,1);R('#1e1e22',x+123,y-7,7,1);R('#1e1e22',x+124,y-4,5,1); // antena torta
  for(const [cx,ph] of [[x+52,0],[x+60,2.1]]){const pul=Math.sin(t0*1.7+ph)>.85?1:0,bic=Math.floor(t0*2+ph)%6===0?1:0;R('#141418',cx,y+1-pul,5,3);R('#141418',cx+4,y-bic-pul,2,2);R('#c8a030',cx+6,y-bic-pul,1,1);R('#141418',cx-1,y+2-pul,1,2);R('#2a2a30',cx+1,y+4,1,1);R('#2a2a30',cx+3,y+4,1,1)} // corvos
  // ---- parede: cartazes colados, placa de cerveja, aviso improvisado
  R('#d8c890',x+124,wy+20,10,13);R('#c42a24',x+125,wy+21,8,5);R('#e8c030',x+127,wy+22,4,3);R('#3a2a1a',x+125,wy+28,8,1);R('#3a2a1a',x+125,wy+30,6,1);R(shd('#d8c890',.8),x+132,wy+31,2,2); // cartaz de festa rasgado
  {const cx=x+60,cy=wy+24;R('#7a1a14',cx-5,cy-5,11,11);R('#c42a24',cx-4,cy-4,9,9);R('#e8c030',cx-3,cy-3,7,7);R('#c42a24',cx-2,cy-2,5,5);R('#5a3a1a',cx-1,cy-2,2,5);R('#5a3a1a',cx-1,cy-3,1,1);R('#e8e0d0',cx-1,cy,2,1)} // placa de cerveja redonda
  R('#a8845a',x+96,wy+30,14,6);R('#8a6a40',x+96,wy+35,14,1);R('#2a2a2a',x+97,wy+31,6,1);R('#2a2a2a',x+97,wy+33,9,1);R('#c02a24',x+107,wy+31,2,3); // aviso de papelão
  // ---- letreiro: tubo de neon em volta, com um trecho falhando e brilho à noite
  const fal=Math.floor(t0*5)%17===0||Math.sin(t0*11)>.96,pul=.8+.2*Math.sin(t0*4);
  const nc=night?(fal?'#5a1e2a':'#ff4a6a'):'#8a3a48',nl=night?'#ffd0dc':'#a85a68';
  R(nc,x+5,wy,110,1);R(nc,x+5,wy+14,110,1);R(nc,x+5,wy,1,15);R(nc,x+114,wy,1,15);R(fal&&night?'#3a1a20':nc,x+70,wy+14,30,1);
  R(nl,x+20,wy,8,1);R(nl,x+5,wy+4,1,4);
  // ---- lampião ao lado do balcão, balançando de leve
  const bal=Math.round(Math.sin(t0*1.4));
  R('#2a2a2e',x+57,wy+14,1,4);R('#2a2a2e',x+55+bal,wy+18,5,1);R(night?'#ffcf70':'#a89060',x+56+bal,wy+19,3,4);R('#2a2a2e',x+55+bal,wy+23,5,1);
  // ---- luz saindo pela porta e pelo balcão (noite)
  // ---- chão: marcas de pneu da moto, pegadas, garrafas, tampinhas e bitucas, poça com reflexo
  for(let i=0;i<22;i++){R('#4a3a28',468+i*2,512+Math.round(Math.sin(i*.4)*2),2,1);R('#4a3a28',468+i*2,516+Math.round(Math.sin(i*.4)*2),2,1)}
  for(let i=0;i<8;i++){R('#4a3a28',566+(i%2)*4,526+i*3,2,1)}
  for(const [bx,by,k] of [[540,528,0],[628,528,1],[686,546,0],[478,540,1],[612,548,2]]){if(k===2){R('#2a6a3a',bx,by,2,5);R('#2a6a3a',bx,by-1,1,1);continue}R(k?'#5a3a1a':'#2a6a3a',bx,by,5,2);R(k?'#5a3a1a':'#2a6a3a',bx+5,by,2,1);R('#e8d8a0',bx+1,by,2,1)} // garrafas tombadas
  R('#3a5a7a',534,546,3,1);if(night&&kn>0){g.globalAlpha=.4*kn;R('#ff5a7a',537,546,4,1);g.globalAlpha=1} // reflexo do neon na poça
  // ---- caixa de cerveja
  R('#c88418',486,522,12,6);R('#e0a020',486,522,12,1);for(let i=0;i<4;i++)R('#3a2010',487+i*3,523,2,2); // caixa de cerveja no chão
  // ---- vira-lata dormindo (respira e mexe o rabo)
  {const dx=550,dy=535,re=Math.sin(t0*1.8)>0?0:1,rb=Math.floor(t0*3)%4===0?1:0;
    R('#00000030',dx-1,dy+5,13,2);R('#b8844a',dx,dy+re,10,5-re);R('#8a5a2a',dx,dy+re,10,1);R('#d8a86a',dx+2,dy+2,5,1);
    R('#a8743a',dx-3,dy+1,4,4);R('#8a5a2a',dx-3,dy,2,2);R('#3a2a1a',dx-4,dy+3,1,1);R('#b8844a',dx+10,dy+2-rb,3,1);R('#b8844a',dx+12,dy+1-rb,1,1)}
  // ---- galinha ciscando no pátio
  {const ph=t0*.25,gx=Math.round(615+Math.sin(ph)*20),gy=548+Math.round(Math.cos(ph*.7)*2),bi=Math.floor(t0*3)%5===0?1:0,d=Math.cos(ph)>0?1:-1;
    R('#00000030',gx,gy+4,5,1);R('#f2efe8',gx,gy,5,4);R('#d8d4cc',gx,gy+3,5,1);R('#f2efe8',d>0?gx+4:gx-1,gy-1+bi,2,2);R('#c02a2a',d>0?gx+5:gx-1,gy-2+bi,1,1);R('#e8a030',d>0?gx+6:gx-2,gy+bi,1,1);R('#e8a030',gx+1,gy+4,1,1);R('#e8a030',gx+3,gy+4,1,1)}
}
function saude(night){ // posto de saúde bem precário: reboco sem pintura, tijolo à mostra, zinco enferrujado com lona azul
  const hh=(a,b)=>rhs(a|0,b|0);
  const x=784,y=474,w=116,h=50,rh=18,wy=y+rh,wh=h-rh;sh(x+2,y+h,w,3);
  // telhado de zinco enferrujado, com remendos e uma lona azul presa por tijolos
  telha(x,y,w,rh,'#8a7a6a',1);
  for(let i=0;i<22;i++)R(hh(i,3)>.5?'#a8603a':'#7a4a30',x+2+Math.floor(hh(i,5)*(w-10)),y+1+Math.floor(hh(i,9)*(rh-6)),3+Math.floor(hh(i,2)*7),2+Math.floor(hh(i,8)*3));
  R('#2a5a98',x+78,y+2,32,11);R('#3a72b0',x+78,y+2,32,2);R('#1e4478',x+78,y+12,32,1);for(const bx of [x+82,x+94,x+104])R('#8a3a28',bx,y+4,6,3);
  R('#a8a8a0',x-1,y+rh-2,w+2,2);R('#5a5a54',x-1,y+rh,w+2,1);
  // parede: reboco cinza desbotado, metade da pintura descascada e tijolo à vista
  R('#c8c4b4',x,wy,w,wh);
  for(let i=0;i<22;i++){const px0=x+2+Math.floor(hh(i,21)*(w-12)),py0=wy+2+Math.floor(hh(i,22)*(wh-8)),cw=3+Math.floor(hh(i,23)*7),ch=2+Math.floor(hh(i,24)*4);R('#9a9a90',px0,py0,cw,ch);R('#7a7a70',px0,py0+ch,cw,1)}
  for(const [bx,by,bw,bh] of [[x+2,wy+wh-12,16,10],[x+84,wy+wh-9,18,8],[x+40,wy+wh-6,10,5]]){R('#a8503a',bx,by,bw,bh);for(let r=0;r<bh;r+=3){R('#6a3224',bx,by+r,bw,1);for(let k=(r/3%2)*3;k<bw;k+=6)R('#6a3224',bx+k,by+r,1,3)}}
  for(let xx=x;xx<x+w;xx++){const d=Math.floor(hh(xx,7)*3);R('#8a8a7e',xx,wy+wh-4+d,1,4-d)} // rodapé de cimento cru
  for(let i=0;i<9;i++)R('#7a8a70',x+3+Math.floor(hh(i,31)*(w-8)),wy,1+(i%2),4+Math.floor(hh(i,32)*10)); // escorridos
  for(let i=0;i<10;i++)R('#4a5a3a',x+2+Math.floor(hh(i,51)*(w-4)),wy+wh-3-Math.floor(hh(i,52)*3),2,1);
  R('#a8a498',x,wy,1,wh);R('#6a6a60',x+w-1,wy,1,wh);
  // letreiro pintado à mão e cruz vermelha com tinta escorrida
  R('#d8d4c4',x+6,wy+2,74,11);R('#ece8d8',x+7,wy+3,72,9);R('#a8a490',x+7,wy+12,72,1);
  g.font='bold 8px Pixelify Sans,monospace';g.fillStyle='#1e3a78';{const tw=Math.min(68,g.measureText('POSTO DE SAÚDE').width);g.fillText('POSTO DE SAÚDE',x+7+Math.floor((72-tw)/2),wy+10,68)}
  R('#c02a2a',x+92,wy+4,4,12);R('#c02a2a',x+88,wy+8,12,4);R('#8a1a1a',x+93,wy+16,1,4);R('#8a1a1a',x+89,wy+12,1,3);R('#8a1a1a',x+99,wy+12,1,2);
  // porta azul velha com grade, rampa de cimento com corrimão de cano
  porta(x+58,y+h,'#3a6ab0','#4a4e56');for(let k=0;k<9;k+=2)R('#2a2a30',x+54+k,y+h-14,1,8);
  R('#b0ac9c',x+48,y+h,20,3);R('#8a867a',x+48,y+h+2,20,1);
  R('#9a968a',x+20,y+h-1,26,3);R('#7a766a',x+20,y+h+2,26,1);R('#8a8a90',x+20,y+h-6,1,6);R('#8a8a90',x+20,y+h-6,26,1);R('#8a8a90',x+45,y+h-6,1,6);
  R('#2a2a30',x+50,wy+16,4,3);R(night?'#ffe9a0':'#8a8478',x+51,wy+18,2,1);
  // janelas: uma com grade e outra tapada com compensado
  janela(x+14,wy+14,'#c8c4b4',night,11,0);for(let k=0;k<9;k+=2)R('#2e2e32',x+14+k,wy+14,1,9);
  R('#8a6a3a',x+82,wy+14,10,10);R('#a8844e',x+83,wy+15,8,8);R('#6a4a2a',x+82,wy+19,10,1);R('#6a4a2a',x+86,wy+14,1,10);R('#4a3420',x+84,wy+17,1,1);R('#4a3420',x+89,wy+21,1,1);
  // cartaz desbotado de vacinação
  R('#e8dca0',x+68,wy+22,7,9);R('#c8b868',x+68,wy+22,7,1);R('#7aa0c8',x+70,wy+25,3,3);
  // cadeiras de plástico na espera, canteiro de ervas e a ambulância velha
  for(let k=0;k<4;k++){const cx=x+24+k*8,cc=k%2?'#ecece6':'#c8c8c0';R('#00000030',cx-1,y+h+8,7,1);R(cc,cx,y+h+4,6,4);R(cc,cx,y+h,6,1);R('#a8a8a0',cx+1,y+h+8,1,2);R('#a8a8a0',cx+4,y+h+8,1,2)}
  R('#3a2a1a',788,528,26,10);R('#8a867a',787,527,28,1);R('#8a867a',787,538,28,1);
  for(let k=0;k<7;k++){const fx=790+k*4;R('#2f6a34',fx,530,3,6);R('#4a9a46',fx,529,2,3);if(k%3===1)R('#d85a7a',fx,528,2,2);else if(k%3===2)R('#e8c14a',fx+1,529,2,1)}
  // ambulância velha estacionada (lataria enferrujada, cruz vermelha, um pneu murcho)
  {const ax=862,ay=530;sh(ax,ay+15,38,3);R('#d8d8d0',ax,ay+3,34,11);R('#e8e8e0',ax,ay+3,34,2);R('#b8b8b0',ax,ay+12,34,2);R('#d8d8d0',ax+26,ay,10,14);R('#7aa0c0',ax+28,ay+2,6,5);R('#9ac0d8',ax+28,ay+2,6,1);
    R('#7aa0c0',ax+4,ay+5,5,4);R('#7aa0c0',ax+11,ay+5,5,4);R('#c02a2a',ax+20,ay+5,2,6);R('#c02a2a',ax+18,ay+7,6,2);R('#c8402a',ax,ay+10,34,1);
    for(const [rx,ry,rw] of [[ax+2,ay+10,5],[ax+14,ay+11,4],[ax+31,ay+8,3],[ax+23,ay+3,4]])R('#a8603a',rx,ry,rw,2);
    R('#1a1a1a',ax+4,ay+11,7,7);R('#6a6a6e',ax+6,ay+13,3,3);R('#1a1a1a',ax+25,ay+11,7,7);R('#6a6a6e',ax+27,ay+13,3,3);R('#ffe9a0',ax+35,ay+8,2,2);R('#c02a2a',ax+18,ay-1,6,2);R('#e8e8e0',ax+19,ay-1,4,1)}
  // poste de energia com fio de gambiarra e tambor de lixo queimado
  R('#3a2a1c',910,500,3,24);R('#3a2a1c',906,500,11,2);R('#1a1a1a',913,504,18,1);R('#1a1a1a',930,504,1,8);
  R('#4a4a50',918,516,8,10);R('#2a2a30',918,516,8,2);R('#3a2a22',919,518,6,2);R('#e08a2c',920,514,2,2);
}
// ---------------- capelinha da roça: cemitério simples à esquerda, gruta e jardim à direita ----------------
const IGR_X=1014,IGR_Y=490,IGR_W=56,IGR_H=36,IGR_CX=1042;
const COVAS=[[970,514],[986,514],[1002,514],[970,531],[986,531],[1002,531]];
function cova(x,y,k,flor){ // cova de terra com cruz de madeira pintada
  sh(x-6,y+6,13,3,.28);
  R('#4a3624',x-6,y,13,7);R('#5e4630',x-5,y,11,2);R('#6e5438',x-3,y+1,6,1);R('#3a281a',x-6,y+6,13,1);
  for(const [dx,dy] of [[-6,1],[-6,4],[5,1],[5,4],[-2,6],[2,6]])R('#8a867a',x+dx,y+dy,2,2); // pedras de borda
  if(k%3===0){ // cruz de madeira branca
    R('#3a281a',x-1,y-12,3,13);R('#e8e4d4',x,y-12,1,12);R('#3a281a',x-5,y-9,11,3);R('#e8e4d4',x-4,y-9,9,1);R('#b8b4a4',x-4,y-8,9,1);
  }else if(k%3===1){ // cruz de madeira crua, torta
    R('#4a3420',x-1,y-11,3,12);R('#7a5a38',x,y-11,1,11);R('#4a3420',x-4,y-8,9,3);R('#7a5a38',x-3,y-8,7,1);R('#2a1c10',x-4,y-6,9,1);
  }else{ // lápide pequena de cimento
    R('#6a665c',x-4,y-9,9,10);R('#8a867a',x-4,y-9,9,2);R('#a8a498',x-3,y-8,7,1);R('#5a564c',x-4,y,9,1);R('#4a463c',x-1,y-6,3,1);R('#4a463c',x,y-7,1,4);
  }
  if(flor){R('#3a6a34',x+3,y+2,3,3);R(flor,x+3,y+1,2,2);R('#f0f0e8',x+5,y+2,1,1)}
}
function igreja(night){
  const x=IGR_X,y=IGR_Y,w=IGR_W,h=IGR_H,rh=14,cx=IGR_CX,wy=y+rh,wh=h-rh;
  // ---- cemitério simples (esquerda): chão de terra batida, cruz grande de pedra e seis covas ----
  for(let i=0;i<30;i++)R(hs(i,41)>.5?'#5a4a34':'#6a5a40',966+Math.floor(hs(i,42)*42),484+Math.floor(hs(i,43)*56),3+(i%4),1);
  {const bx=986,by=494;sh(bx-8,by+3,18,3);R('#6a665c',bx-6,by-1,14,5);R('#8a867a',bx-5,by-2,12,3);R('#a8a498',bx-4,by-2,10,1);
   R('#8a867a',bx-1,by-26,4,26);R('#a8a498',bx,by-26,2,26);R('#6a665c',bx+2,by-26,1,26);R('#8a867a',bx-8,by-19,18,4);R('#a8a498',bx-7,by-19,16,1);R('#6a665c',bx-7,by-16,16,1)}
  COVAS.forEach(([cx_,cy],i)=>cova(cx_,cy,i,[0,'#e8484a',0,'#f0d048',0,'#d85a7a'][i]));
  // ---- capela: sombra, espadana (parede do sino), telhado, paredes caiadas ----
  sh(x+2,y+h,w,3);
  // espadana com frontão e arco do sino
  for(let i=0;i<7;i++){const ww=2+i*3;R('#d8d2c0',cx-Math.floor(ww/2)-1,y-24+i,ww+2,1);R('#f2eee2',cx-Math.floor(ww/2),y-24+i,ww,1)}
  R('#d8d2c0',cx-10,y-17,20,18);R('#f2eee2',cx-9,y-17,18,18);R('#c8c2b0',cx+6,y-17,3,18);R('#b8b29e',cx-10,y-17,20,1);R('#d8d2c0',cx-9,y-18,18,1);
  R('#2a2a32',cx-4,y-14,9,10);R('#2a2a32',cx-3,y-15,7,1);R('#d8b04a',cx-2,y-11,5,5);R('#a8803a',cx-2,y-7,5,1);R('#1a1a22',cx,y-12,1,2); // sino
  R('#8a867a',cx-5,y-4,11,1);
  R('#8a6a44',cx,y-30,2,8);R('#8a6a44',cx-3,y-28,8,2);R('#5a3a20',cx+1,y-30,1,8); // cruz de madeira no alto
  // telhado de telha colonial, simples
  telha(x-2,y,w+4,rh,'#b25a34');R('#6a3a20',x-2,y+rh,w+4,1);
  // paredes
  parede(x,wy,w,wh,'#f2eee2');R('#d8d2c0',x,wy+wh-8,w,8);R('#3a6aa8',x,wy+wh-6,w,4);R('#2a4a78',x,wy+wh-2,w,2);R('#5a8ac8',x,wy+wh-6,w,1);
  R('#3a6aa8',x,wy,2,wh);R('#3a6aa8',x+w-2,wy,2,wh);R('#5a8ac8',x,wy,1,wh); // cantos azuis
  // óculo redondo sobre a porta
  R('#2a4a78',cx-3,wy+1,7,7);R('#2a4a78',cx-2,wy,5,9);R(night?'#ffe8a0':'#8ab4d8',cx-2,wy+2,5,5);R(night?'#ffe8a0':'#8ab4d8',cx-1,wy+1,3,7);R('#2a4a78',cx,wy+2,1,5);R('#2a4a78',cx-2,wy+4,5,1);
  // janelas de arco com moldura azul
  for(const wx of [x+7,x+w-15]){
    R('#2a4a78',wx-1,wy+4,10,14);R('#2a4a78',wx,wy+3,8,1);
    R(night?'#ffe8a0':'#7aa8d0',wx,wy+5,8,11);R(night?'#ffe8a0':'#7aa8d0',wx+1,wy+4,6,1);
    R(night?'#e8b860':'#a8c8e0',wx,wy+5,8,2);R('#2a4a78',wx+3,wy+4,1,12);R('#2a4a78',wx,wy+10,8,1);R('#e8e4d4',wx-2,wy+17,12,2);R('#b8b29e',wx-2,wy+18,12,1);
    if(night){const kn=luzNoite();g.globalAlpha=.22*kn;R('#ffe8a0',wx-3,wy+19,14,6);g.globalAlpha=1}
  }
  // porta dupla de madeira com degrau de pedra
  porta(cx,y+h,'#5a3a22','#2a4a78');R('#3a281a',cx,y+h-14,1,14);R('#a8a498',cx-8,y+h,17,2);R('#8a867a',cx-8,y+h+2,17,1);
  // vasos de planta na porta
  for(const vx of [cx-12,cx+10]){R('#8a4a38',vx,y+h-5,4,5);R('#3f8a3a',vx-1,y+h-9,6,4);R('#d85a7a',vx+1,y+h-8,1,1);R('#f0d048',vx+3,y+h-9,1,1)}
  // ---- lado direito: gruta de Nossa Senhora, banco, quadro de avisos, canteiros e torneira ----
  // gruta de pedra com velas
  {const gx=1110,gy=514;sh(gx-14,gy-1,30,3);
   R('#4a463c',gx-14,gy-26,30,28);R('#6a665c',gx-13,gy-27,28,27);R('#8a867a',gx-11,gy-28,24,8);R('#a8a498',gx-9,gy-28,20,2);
   for(let i=0;i<14;i++)R(hs(i,61)>.5?'#7a766a':'#5a564c',gx-13+Math.floor(hs(i,62)*26),gy-26+Math.floor(hs(i,63)*24),2+(i%3),2);
   R('#1e1e24',gx-6,gy-19,13,19);R('#1e1e24',gx-5,gy-20,11,1);R('#2e3a4a',gx-5,gy-18,11,18); // nicho
   R('#2f4a72',gx-3,gy-14,7,12);R('#3a5a8a',gx-2,gy-14,5,12);R('#f2eee2',gx-1,gy-17,3,4);R('#c9a07a',gx,gy-16,1,2);R('#e8c14a',gx-2,gy-18,5,1); // santa
   g.globalAlpha=.2;R('#ffe9a0',gx-5,gy-19,11,19);g.globalAlpha=1;
   R('#a8a498',gx-9,gy-3,19,3);R('#8a867a',gx-9,gy,19,2); // degrau
   for(const vx of [gx-8,gx-3,gx+3,gx+8]){const f=(Math.floor(t*5)+vx)%3;R('#c8302e',vx,gy-6,2,4);R('#e8e0cc',vx,gy-6,2,1);R(f?'#ffb84a':'#ffd070',vx,gy-8,1,2)}
   if(night){const kn=luzNoite();g.globalAlpha=.25*kn;R('#ffc860',gx-14,gy-12,30,16);g.globalAlpha=1}}
  // canteiro de roseiras em frente à gruta
  for(const [rx,ry,rw] of [[1094,520,36]]){R('#3a2a1a',rx,ry,rw,5);R('#8a867a',rx,ry+4,rw,1);for(let i=1;i<rw-1;i+=3){const q=hs(rx+i,ry);R('#3f8a3a',rx+i,ry-1,1,4);R(['#e8484a','#f06a8a','#f0f0e8','#f0d048'][Math.floor(q*4)],rx+i-1,ry-2,3,2)}}
  // quadro de avisos de madeira com papéis
  {const qx=1086,qy=488;sh(qx-1,qy+2,16,2);R('#4a3420',qx,qy-12,2,14);R('#4a3420',qx+11,qy-12,2,14);R('#5a3a20',qx-2,qy-14,17,12);R('#7a5a38',qx-1,qy-13,15,10);R('#a8886a',qx,qy-12,13,8);
   R('#f2eee2',qx+1,qy-11,4,5);R('#e8e0a8',qx+6,qy-11,3,4);R('#d8a8a8',qx+10,qy-10,2,5);R('#f2eee2',qx+2,qy-6,4,2);R('#c02a2a',qx+2,qy-11,1,1);R('#5a3a20',qx-2,qy-14,17,1)}
  // banco de madeira
  {const bx=1086,by=528;sh(bx,by+8,24,2);R('#5a3a20',bx,by-6,24,2);R('#7a5a38',bx,by-6,24,1);R('#8a6a44',bx,by,24,4);R('#a8845a',bx,by,24,1);R('#3a281a',bx,by+4,24,1);R('#3a281a',bx+2,by+4,3,5);R('#3a281a',bx+19,by+4,3,5);R('#4a3420',bx+1,by-5,2,6);R('#4a3420',bx+21,by-5,2,6)}
  // tanque e torneira com balde (para regar as flores do cemitério)
  {const tx=1124,ty=530;sh(tx-2,ty+7,13,2);R('#6a665c',tx,ty-2,10,9);R('#8a867a',tx,ty-2,10,2);R('#4a7a9a',tx+1,ty,8,3);R('#3a6a8a',tx+1,ty+2,8,1);R('#4a463c',tx,ty+6,10,1);
   R('#6a6a72',tx+8,ty-10,2,9);R('#8a8a92',tx+6,ty-10,5,1);R('#8a8a92',tx+5,ty-9,1,3);R('#9a9aa2',tx-8,ty+3,6,5);R('#7a7a82',tx-8,ty+3,6,1);R('#2a2a30',tx-7,ty+4,4,1)}
  // vasos e flores no canto de cima
  for(const [fx,fy,c] of [[1128,476,'#e8484a'],[1134,480,'#f0d048'],[1124,482,'#f08aa8']]){R('#8a4a38',fx,fy+2,5,4);R('#3f8a3a',fx-1,fy-1,7,4);R(c,fx+1,fy-1,2,2);R('#f0f0e8',fx+4,fy,1,1)}
  // flores no pé da cerca
  for(const fx of [966,1086,1100,1136]){R('#2f6a34',fx,537,8,4);R('#e8e0d0',fx+2,537,1,1);R('#d85a7a',fx+5,538,1,1)}
}
function pocoTopo(x,y){ // a parte alta do poço (postes, telhado, roldana e corda): redesenhada por cima de quem passa atrás dele
  // postes, travessa e telhado
  for(const px_ of [x-10,x+7]){R('#5a4028',px_,y-20,3,21);R('#7a5836',px_,y-20,1,21)}
  R('#4a3420',x-10,y-15,20,2);R('#7a5836',x-10,y-15,20,1);
  telha(x-14,y-26,28,9,'#a8322e');R('#00000040',x-12,y-17,24,2);
  // roldana com corda enrolada, manivela e balde
  R('#8a6642',x-7,y-11,15,3);R('#5a4028',x-7,y-9,15,1);for(let k=0;k<5;k++)R('#d0bc88',x-6+k*3,y-11,1,3);
  R('#3a281a',x+8,y-10,5,1);R('#3a281a',x+12,y-10,1,4);R('#9a9aa2',x+12,y-6,2,1);
  R('#d0bc88',x,y-8,1,7);R('#6a4a2a',x-2,y-1,5,4);R('#2a1a0a',x-2,y,5,1);R('#9a9aa2',x-1,y-2,3,1);
}
function poco(x,y){ // poço de pedra com telhadinho, roldana, corda e balde
  // lajotas ao redor e sombra
  for(const [dx,dy,w,h,c] of [[-15,10,5,3,'#6a665c'],[-9,13,6,3,'#7a766a'],[-1,14,5,3,'#6a665c'],[6,12,6,3,'#7a766a'],[12,8,4,3,'#6a665c'],[-16,3,3,5,'#7a766a'],[14,2,3,4,'#6a665c']])R(c,x+dx,y+dy,w,h);
  sh(x-11,y+9,24,4);
  // anel de pedra com blocos e argamassa
  R('#3e3c38',x-11,y,22,11);R('#8a867a',x-11,y,22,2);
  for(let r=0;r<3;r++)for(let k=0;k<5;k++){const bx=x-10+k*4+(r%2)*2,c=['#6a665c','#76726a','#5e5a50','#6e6a60'][(k+r*2)%4];R(c,bx,y+2+r*3,Math.min(3,x+10-bx),2)}
  R('#4a6a3a',x-10,y+8,2,2);R('#4a6a3a',x+6,y+9,3,1);R('#3a5a2a',x-3,y+9,1,2);
  R('#1a2a38',x-8,y+2,16,4);R('#2c4e6a',x-6,y+3,6,1);R('#4a7a9a',x+1,y+4,3,1);
  pocoTopo(x,y);
  // balde de madeira no chão, ao lado
  R('#00000030',x+14,y+12,8,2);R('#7a5836',x+14,y+6,7,6);R('#9a7446',x+14,y+6,7,1);R('#2a1a0a',x+14,y+8,7,1);R('#2a1a0a',x+14,y+11,7,1);R('#4a7a9a',x+15,y+6,5,1);R('#9a9aa2',x+13,y+5,1,3);R('#9a9aa2',x+21,y+5,1,3);
}
// ---------------- detalhes do lote do ponto de ônibus ----------------
function canteiro(x,y,w){ // canteiro de flores rente à parede
  R('#3a2a1a',x,y,w,5);R('#8a867a',x,y+4,w,1);
  for(let i=1;i<w-1;i+=3){const q=hs(x+i,y),c=['#e8484a','#f0d048','#f0f0e8','#a868d8','#f08aa8'][Math.floor(q*5)];px_(x+i,y+3,'#3f8a3a');px_(x+i,y+2,'#3f8a3a');R(c,x+i-1,y,3,2);R('#f0c030',x+i,y+1,1,1)}
}
const px_=(x,y,c)=>R(c,x,y,1,1);
function lenha(x,y){ // pilha de lenha com cobertura de tábuas
  sh(x+1,y+12,22,3);R('#4a3420',x,y+2,21,12);
  for(let r=0;r<3;r++)for(let k=0;k<5;k++){const lx=x+1+k*4+(r%2)*2,ly=y+3+r*3;if(lx+4>x+21)continue;R('#5a3a20',lx,ly,4,4);R('#c89a60',lx+1,ly+1,2,2);px_(lx+1,ly+1,'#e0b878');px_(lx+2,ly+2,'#a87a40')}
  R('#6a4a2a',x-1,y,23,3);R('#8a6642',x-1,y,23,1);R('#3a281a',x-1,y+2,23,1);
}
function toco(x,y){ // toco com machado fincado
  sh(x,y+6,10,2);R('#6a4426',x,y+2,9,5);R('#c8a068',x,y,9,3);R('#8a6038',x+1,y+1,7,1);R('#8a6038',x+3,y,3,2);
  R('#7a5836',x+7,y-9,2,10);R('#b0b4bc',x+4,y-9,4,4);R('#d8dce4',x+4,y-9,4,1);
}
function tonel(x,y){ // tonel de água da chuva
  sh(x,y+10,9,2);R('#6a4a2a',x,y+2,9,9);R('#8a6642',x,y+2,2,9);R('#2a2018',x,y+4,9,1);R('#2a2018',x,y+9,9,1);R('#3a5a7a',x,y,9,3);R('#4a7a9a',x+1,y+1,7,1);R('#2a2018',x,y+2,9,1);
}
function casinhaCao(x,y){
  sh(x+1,y+14,19,2);telha(x,y,19,8,'#7a2e2a');R('#9a7a4a',x+1,y+8,17,7);for(let k=x+3;k<x+18;k+=3)R('#7a5e34',k,y+8,1,7);R('#1a1208',x+6,y+9,7,6);R('#1a1208',x+7,y+8,5,1);
  R('#c8c8d0',x+21,y+12,4,2);R('#7a4a2a',x+22,y+12,2,1);R('#8a8a90',x+15,y+14,5,1);
}
function fardo(x,y,w,h){
  R('#b08a28',x,y+h-2,w,2);R('#d4aa3c',x,y,w,h-2);R('#e8c456',x,y,w,2);
  for(const k of [Math.floor(w*.25),Math.floor(w*.7)])R('#6a5a20',x+k,y,1,h);
  for(let i=0;i<w;i+=3)px_(x+i,y+1+(i%2),'#f0d878');px_(x-1,y+2,'#e8c456');px_(x+w,y+h-4,'#e8c456');px_(x+w,y+3,'#d4aa3c');
}
function carrinho(x,y){
  sh(x,y+8,18,2);R('#5a4028',x-4,y+1,6,1);R('#5a4028',x+13,y+4,1,5);R('#7a2e2a',x+1,y,15,6);R('#9a3e36',x+1,y,15,1);R('#5a1e1a',x+1,y+5,15,1);
  for(let k=0;k<4;k++)R('#4a9a46',x+3+k*3,y-2+(k%2),3,3);
  R('#2a2a2a',x+3,y+5,5,5);R('#6a6a6e',x+4,y+6,3,3);R('#2a2a2a',x+5,y+7,1,1);
}
function carroca(x,y){
  sh(x+2,y+15,36,3);R('#6a4a2a',x-10,y+7,12,2);R('#8a6642',x-10,y+7,12,1);
  R('#8a5a34',x,y+3,36,11);R('#a87444',x,y+3,36,2);for(let k=x+6;k<x+36;k+=6)R('#6a4424',k,y+5,1,9);R('#5a3a1e',x,y+13,36,1);
  R('#6a4424',x,y,2,15);R('#6a4424',x+34,y,2,15);
  for(let i=0;i<34;i+=2)R(hs(i,y)<.5?'#d4aa3c':'#e8c456',x+2+i,y-3+(i%4===0?0:1),2,6);
  for(const wx of [x+4,x+26]){R('#2a2018',wx,y+9,8,8);R('#5a4028',wx+1,y+10,6,6);R('#2a2018',wx+3,y+10,2,6);R('#2a2018',wx+1,y+12,6,2);R('#8a6642',wx+3,y+12,2,2)}
}
function bebedouro(x,y){
  sh(x,y+8,31,2);R('#4a3420',x+2,y+6,3,4);R('#4a3420',x+25,y+6,3,4);R('#6a4a2a',x,y,30,8);R('#8a6642',x,y,30,1);R('#2a1a0a',x+1,y+1,28,5);R('#3a6a8a',x+2,y+2,26,3);R('#6a9aba',x+4,y+2,6,1);R('#6a9aba',x+16,y+3,5,1);
}
function regador(x,y){R('#00000030',x,y+5,7,1);R('#6a8a9a',x,y,6,5);R('#8aaaba',x,y,6,1);R('#6a8a9a',x+6,y-2,3,1);R('#6a8a9a',x+8,y-3,1,2);R('#4a6a7a',x+1,y-2,4,1);R('#4a6a7a',x+1,y-2,1,2);R('#4a6a7a',x+4,y-2,1,2)}
function colmeias(x,y){
  for(let i=0;i<3;i++){const bx=x+i*16;sh(bx,y+11,12,2);R('#5a4028',bx+1,y+8,2,4);R('#5a4028',bx+9,y+8,2,4);R('#e8e0d0',bx,y+2,12,7);R('#b8b0a0',bx,y+8,12,1);R('#f0c030',bx,y+5,12,1);R('#b8b0a0',bx,y+4,12,1);R('#d8d0c0',bx-1,y,14,3);R('#a8322e',bx-1,y,14,1);R('#1a1208',bx+4,y+7,4,1)}
  for(let k=0;k<4;k++)px_(x+6+k*11,y-5-(k%2)*3,'#2a2a2a');
}
function abobora(x,y,r){
  R('#00000030',x-r,y+r,r*2+2,1);R('#e08a2c',x-r,y-r+1,r*2+1,r*2-1);R('#f0a848',x-r+1,y-r+1,2,2);R('#c06a1c',x,y-r+1,1,r*2-1);R('#c06a1c',x-r+3,y-r+2,1,r*2-3);R('#4a8a3a',x,y-r-1,2,2);R('#3f6a2c',x+1,y-r-2,1,2);
}
function caixaCorreio(x,y){R('#5a4028',x,y-8,2,9);R('#c8c8d0',x-3,y-13,9,5);R('#e8e8f0',x-3,y-13,9,1);R('#8a8a90',x-3,y-9,9,1);R('#c02a2a',x+6,y-14,1,4);R('#c02a2a',x+6,y-14,3,1)}
function caixotes(x,y){ // caixotes empilhados e sacos de ração
  sh(x,y+12,24,2);
  R('#7a5836',x,y+4,10,9);R('#9a7446',x,y+4,10,1);R('#4a3420',x,y+8,10,1);R('#4a3420',x+4,y+4,1,9);
  R('#8a6642',x+1,y-3,8,8);R('#aa8452',x+1,y-3,8,1);R('#4a3420',x+1,y,8,1);R('#4a3420',x+5,y-3,1,8);
  R('#d8c8a0',x+13,y+3,9,10);R('#f0e4c0',x+13,y+3,9,2);R('#b8a878',x+13,y+11,9,2);R('#7a8a4a',x+15,y+6,5,3);R('#d8c8a0',x+14,y+1,7,3);R('#b8a878',x+14,y+2,7,1);
}

// ---------------- fazenda oeste: milharal de cerca a cerca, espantalho, trator velho e detalhes ----------------
const MILHO1=[124,214,128,42],MILHO2=[302,214,42,40],ESPANT=[188,240];
function milharal(r,pula){ // pés de milho altos, de cima para baixo (os de baixo cobrem os de cima); balançam de leve
  const [x0,y0,w,h]=r;
  for(let row=0,y=y0+11;y<y0+h-1;y+=8,row++){
    for(let x=x0+4+(row%2)*3;x<x0+w-3;x+=6){
      if(pula&&Math.abs(x-pula[0])<10&&Math.abs(y-pula[1])<9)continue;
      const q=hs(x*3+row,y*5+1),sw=Math.round(Math.sin(t*1.3+x*.37+y*.21)),alt=q<.3?1:0;
      R('#00000030',x-2,y,6,1);
      R('#3a6a2a',x,y-11-alt,2,11+alt);R('#58943f',x,y-11-alt,1,11+alt);
      // folhas compridas que caem para os lados
      R('#2f7a34',x-3,y-7,3,1);R('#2f7a34',x-5,y-6,2,1);R('#3f9a44',x-4,y-8,2,1);R('#2a6a2c',x-6,y-5,1,2);
      R('#3f9a44',x+2,y-8,3,1);R('#3f9a44',x+5,y-7,2,1);R('#4faa4c',x+3,y-9,2,1);R('#2f7a34',x+7,y-6,1,2);
      // espiga: palha verde, cabelo dourado
      if(q>.15){R('#6aa040',x+2,y-5,3,4);R('#8abc58',x+2,y-5,1,4);R(q>.55?'#e8c040':'#c89a40',x+3,y-6,1,2)}
      if(q<.5)R('#6aa040',x-2,y-4,2,3);
      // pendão no topo
      R('#d8c070',x-1+sw,y-14-alt,4,1);R('#c8b060',x+sw,y-13-alt,2,2);R('#e8d890',x-2+sw,y-13-alt,1,1);R('#e8d890',x+3+sw,y-13-alt,1,1);
    }
  }
}
function espantalho(x,y){ // espantalho com camisa xadrez, chapéu de palha e um corvo no braço
  sh(x-5,y-1,11,2);
  R('#4a3420',x,y-28,2,28);R('#6a4a2c',x,y-28,1,28);
  R('#5a4028',x-9,y-21,20,2);R('#7a5836',x-9,y-21,20,1);
  R('#a8323e',x-4,y-23,10,11);R('#c8484e',x-4,y-23,10,2);for(let i=0;i<5;i++)R('#5a1e24',x-3+i*2,y-21,1,8);R('#5a1e24',x-4,y-18,10,1);R('#5a1e24',x-4,y-14,10,1);
  R('#d8c070',x-11,y-21,3,3);R('#d8c070',x+10,y-21,3,3);R('#e8d890',x-10,y-18,1,3);R('#e8d890',x+11,y-18,1,3);
  R('#d8c898',x-2,y-31,6,7);R('#b8a878',x+2,y-31,2,7);R('#2a1a10',x-1,y-29,1,1);R('#2a1a10',x+2,y-29,1,1);R('#2a1a10',x,y-26,3,1);
  R('#c8a860',x-5,y-34,12,2);R('#e0c078',x-2,y-37,6,3);R('#8a6a30',x-2,y-35,6,1);
  R('#3a2a1a',x-7,y-10,3,10);R('#2a2f3a',x+1,y-12,2,1);
  // corvo pousado no braço
  const bico=Math.floor(t*.8)%5===0;R('#14141a',x+7,y-26,5,4);R('#1e1e28',x+8,y-27,3,2);R('#14141a',x+12,y-25,2,1);R(bico?'#8a8a90':'#c89a30',x+13,y-25,2,1);R('#14141a',x+4,y-24,4,2);
}
function trator(x,y){ // trator velho de chassi baixo, pintura vermelha desbotada e ferrugem
  sh(x+2,y+19,38,3);
  R('#1a1a1e',x,y+10,9,11);R('#2a2a30',x+1,y+11,7,9);for(let k=0;k<5;k++)R('#14141a',x,y+11+k*2,9,1);R('#8a6a20',x+3,y+14,3,3);
  R('#1a1a1e',x+25,y+3,13,18);R('#2a2a30',x+26,y+4,11,16);for(let k=0;k<7;k++)R('#14141a',x+25,y+5+k*2,13,1);R('#c8a020',x+29,y+10,5,5);R('#8a6a14',x+31,y+12,1,1);
  R('#8a2a24',x+4,y+7,24,9);R('#a8382e',x+4,y+7,24,2);R('#6a1e18',x+4,y+15,24,1);R('#3a3a40',x+4,y+10,3,5);for(let k=0;k<3;k++)R('#1a1a1e',x+5,y+11+k*1,1,1);
  R('#8a2a24',x+20,y+1,10,10);R('#a8382e',x+20,y+1,10,2);R('#3a3a40',x+19,y-3,13,3);R('#4a4a52',x+19,y-3,13,1);R('#2a2a30',x+22,y+4,5,4);
  for(const [rx,ry] of [[x+8,y+9],[x+16,y+12],[x+22,y+3]])R('#7a4a20',rx,ry,3,2);
  R('#5a5a60',x+8,y-5,2,12);R('#3a3a40',x+7,y-6,4,1);
  if(Math.floor(t*.7)%3===0){const a=(t*3)%1;g.globalAlpha=.3*(1-a);R('#8a8a90',x+8-a*3,y-9-a*6,4,3);g.globalAlpha=1}
}
function fazendaO(night){
  milharal(MILHO1,ESPANT);milharal(MILHO2);
  espantalho(ESPANT[0],ESPANT[1]);
  lenha(128,274);tonel(138,298);toco(132,322);
  canteiro(156,339,26);canteiro(208,339,26);
  trator(248,296);
  carroca(350,222);fardo(350,244,13,9);fardo(364,244,13,9);fardo(357,253,13,9);
  carrinho(140,350);regador(166,356);abobora(238,350,4);abobora(249,354,3);caixaCorreio(181,380);bebedouro(318,368);
  if(window.fazendeiroDesenha)fazendeiroDesenha(night);
}

// ---------------- fazenda leste (riacho): girassóis, abóboras, abelhas e detalhes ----------------
const GIRA=[902,214,150,36],ABOB=[1046,264,50,66];
function girassol(x,y,q){ // caule alto, folhas largas e flor grande virada para o sol (balança bem de leve)
  const sw=Math.round(Math.sin(t*.9+x*.31+y*.17)*.8),a=q>.6?1:0;
  R('#00000030',x-2,y,7,1);
  R('#3a7a2c',x+1,y-11-a,2,11+a);R('#58a040',x+1,y-11-a,1,11+a);
  R('#2f7a34',x-4,y-6,5,2);R('#4aa046',x-4,y-7,4,1);R('#2f7a34',x+3,y-4,5,2);R('#4aa046',x+4,y-5,4,1);
  const fx=x+sw-2,fy=y-18-a;
  R('#c8901a',fx,fy+1,9,7);R('#c8901a',fx+1,fy,7,9);                       // pétalas de trás
  R('#f0c020',fx+1,fy+1,7,7);R('#f8d840',fx+2,fy,5,1);R('#f8d840',fx,fy+3,1,3);R('#f0c020',fx+8,fy+3,1,3);R('#f0c020',fx+3,fy+8,3,1);
  R('#5a3a1a',fx+2,fy+2,5,5);R('#7a5226',fx+3,fy+3,3,3);R('#3a2410',fx+4,fy+4,1,1);R('#8a6a30',fx+2,fy+2,1,1);
}
function girassois(r){
  const [x0,y0,w,h]=r;
  for(let row=0,y=y0+16;y<y0+h+8;y+=9,row++)
    for(let x=x0+4+(row%2)*5;x<x0+w-8;x+=10)girassol(x,y,hs(x*7+row,y*3+2));
}
function abobreira(r){ // canteiro de abóboras com ramas e folhas largas
  const [x0,y0,w,h]=r;
  for(let row=0,y=y0+10;y<y0+h-2;y+=13,row++)
    for(let x=x0+8+(row%2)*8;x<x0+w-6;x+=16){
      const q=hs(x*5+row,y+9);
      R('#3f7a34',x-6,y-2,5,3);R('#4faa4a',x-6,y-3,4,1);R('#3f7a34',x+3,y-1,6,3);R('#4faa4a',x+4,y-2,4,1);R('#2f6a2c',x-3,y,8,1);
      abobora(x,y+1,q>.5?4:3);
    }
}
function fazendaL(night){
  girassois(GIRA);abobreira(ABOB);
  // abelhas em volta dos girassóis e das colmeias
  for(let i=0;i<4;i++){const a=t*(2+i*.4)+i*2,bx=Math.round(930+i*34+Math.cos(a)*7),by=Math.round(224+Math.sin(a*1.3)*5);R('#2a2418',bx,by,2,1);R('#f0c030',bx+1,by,1,1)}
  colmeias(896,274);
  for(let i=0;i<2;i++){const a=t*2.3+i*3,bx=Math.round(912+i*20+Math.cos(a)*6),by=Math.round(268+Math.sin(a*1.6)*3);R('#2a2418',bx,by,2,1);R('#f0c030',bx+1,by,1,1)}
  poco(914,332);lenha(900,354);caixotes(944,348);
  carroca(1058,222);abobora(1068,219,4);abobora(1078,220,3);abobora(1086,218,4);
  carrinho(1052,368);regador(1082,372);caixaCorreio(972,382);
  // espantalho-poste: mastro com fitas coloridas que balançam, contra os pássaros
  const mx=1042,my=262;R('#4a3420',mx,my-18,2,18);for(let k=0;k<3;k++){const s=Math.round(Math.sin(t*2+k)*1.5);R(['#c8484e','#e8c040','#4a8ac8'][k],mx+2+s,my-17+k*4,5,1);R(['#c8484e','#e8c040','#4a8ac8'][k],mx+6+s,my-16+k*4,2,1)}
}

// ---------------- fazenda do celeiro: parreiral, trigal ao vento, horta de tomate e repolho, moinho ----------------
const PARRA=[424,216,150,64],TRIGAL=[588,216,264,64],HORTA=[424,294,150,80],RESTEVA=[790,236,62,44];
function parreiral(r){ // fileiras de videiras em espaldeira, com cachos de uva
  const [x0,y0,w]=r;
  for(let ry=y0+17;ry<y0+64;ry+=16){
    R('#00000028',x0+3,ry+1,w-6,2);
    R('#9a9aa0',x0+3,ry-8,w-6,1);R('#9a9aa0',x0+3,ry-3,w-6,1);
    for(let x=x0+6;x<x0+w-2;x+=15){
      R('#4a3420',x,ry-10,2,11);R('#7a5a38',x,ry-10,1,11);
      for(let k=0;k<12;k+=2){const q=hs(x+k,ry),yy=ry-10+Math.floor(q*3)+((k/2)|0)%2*2;
        R(q>.5?'#2f7a34':'#3f9a44',x+k-2,yy,4,4);R('#2a6a2c',x+k-2,yy+3,4,1);R('#58b050',x+k-1,yy,2,1)}
      const g=hs(x,ry*3)>.5?['#5a2a6a','#8a4a9a']:['#3a2a5a','#6a4a8a'];
      for(let c=0;c<2;c++){const cx=x+3+c*6,cy=ry-4+(hs(x,c)>.5?1:0);R(g[0],cx,cy,3,3);R(g[0],cx+1,cy+3,2,1);R(g[1],cx,cy,1,1);R(g[1],cx+2,cy+1,1,1)}
    }
  }
}
function trigal(r,pula){ // trigo maduro: ondas de vento passando pelas espigas
  const [x0,y0,w,h]=r;
  for(let y=y0+8;y<y0+h;y+=6){
    for(let x=x0+1;x<x0+w-1;x+=4){
      if(pula&&x>pula[0]&&x<pula[0]+pula[2]&&y>pula[1]&&y<pula[1]+pula[3])continue;
      const wv=Math.sin(t*1.6-x*.07+y*.04),sw=wv>.5?1:wv<-.5?-1:0;
      R('#a8741e',x,y-5,1,6);
      R(wv>.3?'#f0cc58':'#e0b040',x+sw,y-8,2,4);R('#f8e080',x+sw,y-8,1,1);R('#8a5e18',x+sw+1,y-9,1,1);
    }
  }
}
function resteva(r){ // trecho já colhido: restolho cortado e rolos de feno
  const [x0,y0,w,h]=r;
  R('#8a6a2a',x0,y0,w,h);for(let cy=y0+2;cy<y0+h;cy+=4)R('#6a4e1c',x0,cy,w,1);
  for(let i=0;i<40;i++)R(hs(i,w)>.5?'#c8a040':'#a88430',x0+1+Math.floor(hs(i,5)*(w-3)),y0+1+Math.floor(hs(i,9)*(h-3)),2,1);
  for(const [bx,by] of [[x0+6,y0+18],[x0+34,y0+6],[x0+30,y0+28]]){ // rolo de feno
    sh(bx,by+12,16,2);R('#c89a40',bx+1,by,14,12);R('#c89a40',bx,by+2,16,8);R('#e0c068',bx+2,by+1,12,2);
    R('#a07a30',bx+4,by+3,8,6);R('#c89a40',bx+6,by+5,4,2);R('#a07a30',bx+1,by+9,14,1);R('#7a5a24',bx+1,by+6,1,2);R('#7a5a24',bx+14,by+6,1,2)}
}
function hortaD(r){ // fileiras alternadas de repolho grande e tomateiro amarrado em estaca
  const [x0,y0,w,h]=r;
  for(let row=0,y=y0+12;y<y0+h;y+=15,row++){
    if(row%2===0){
      for(let x=x0+8;x<x0+w-6;x+=13){
        R('#00000030',x-4,y+1,10,2);R('#2f6a34',x-5,y-4,11,6);R('#3f8a44',x-4,y-6,9,8);R('#58b058',x-3,y-6,6,4);R('#7ac868',x-1,y-5,3,2);R('#2a5a2c',x-5,y+1,11,1);
        R('#a8d890',x,y-3,1,3);
      }
    }else{
      for(let x=x0+7;x<x0+w-5;x+=11){
        const q=hs(x*3,y);
        R('#00000030',x-3,y+1,8,2);R('#7a5a38',x+1,y-12,1,13);R('#d8c898',x-2,y-5,6,1);R('#d8c898',x-2,y-9,6,1);
        R('#2f7a34',x-3,y-9,4,6);R('#3f9a44',x+1,y-10,4,7);R('#58b050',x-1,y-8,2,2);
        R('#d83a2a',x-3,y-4,2,2);R('#d83a2a',x+3,y-7,2,2);if(q>.4)R('#e85a38',x+1,y-3,2,2);R(q>.7?'#e8c040':'#c82a20',x-2,y-8,1,1);
      }
    }
  }
}
function moinho(x,y){ // cata-vento de fazenda: torre de ferro e hélice que gira
  sh(x-6,y,16,3);
  for(let yy=0;yy<=32;yy+=1){const d=2+Math.round((yy/32)*5);R('#4a4a52',x-d,y-yy,1,1);R('#4a4a52',x+d,y-yy,1,1)}
  for(let yy=6;yy<=32;yy+=9){const d=2+Math.round((yy/32)*5);R('#6a6a72',x-d,y-yy,d*2+1,1)}
  R('#5a5a62',x-1,y-34,3,34);R('#3a3a42',x,y-34,1,34);
  const cy=y-38;R('#2a2a30',x-2,cy-1,5,4);
  const v=Math.round(Math.sin(t*.25)*2);R('#8a2a24',x+3,cy,10+v,1);R('#a8382e',x+11+v,cy-3,3,7); // leme
  for(let k=0;k<6;k++){const a=t*2.2+k*Math.PI/3;for(let r=2;r<=10;r++)R(r>6?'#d8d8e0':'#a8a8b0',x-1+Math.round(Math.cos(a)*r),cy+Math.round(Math.sin(a)*r),1,1)}
  R('#e8e8f0',x-1,cy,3,3);
}
function fazendaC(night){
  parreiral(PARRA);trigal(TRIGAL,RESTEVA);resteva(RESTEVA);hortaD(HORTA);
  espantalho(700,252);
  // pássaros pousados/voando no trigal
  for(let i=0;i<3;i++){const a=t*.5+i*2.1,bx=Math.round(640+i*70+Math.cos(a)*30),by=Math.round(228+Math.sin(a*1.4)*8-i*2),f=Math.floor(t*6+i)%2;R('#2a2a30',bx,by,2,1);R('#2a2a30',bx-2,by+(f?-1:1),2,1);R('#2a2a30',bx+2,by+(f?-1:1),2,1)}
  carroca(782,296);fardo(786,317,13,9);fardo(800,317,13,9);
  trator(792,338);
  moinho(846,334);
  tonel(584,332);caixaCorreio(634,382);regador(618,370);bebedouro(676,372);
}
function lote(){caixotes(446,712);
  canteiro(308,662,44);canteiro(378,662,44);
  lenha(437,604);toco(442,626);tonel(431,648);casinhaCao(308,670);
  fardo(270,704,13,9);fardo(284,704,13,9);fardo(277,695,14,9);carrinho(274,724);
  carroca(398,706);caixaCorreio(376,726);
  regador(497,684);
  colmeias(640,598);
  abobora(682,634,4);abobora(693,638,3);abobora(702,632,4);
  poco(480,678);
}
// ---------------- terreno abandonado: a casa à venda, árvores mortas, troncos e entulho ----------------
function arvMorta(x,y,H,sd){ // árvore seca de galhos tortos, com nó oco e raízes aparentes
  sh(x-7,y-1,15,3);
  R('#3a2c22',x-3,y-3,2,3);R('#3a2c22',x+3,y-3,2,3);R('#5a4636',x-1,y-H,3,H);R('#3a2c22',x+1,y-H,1,H);R('#7a6044',x-1,y-H,1,H-4);
  R('#14100c',x,y-((H*.4)|0),2,3);
  for(let i=0;i<6;i++){
    const hy=y-Math.floor(H*(.3+i*.12)),d=(i+sd)%2?1:-1,L=5+Math.floor(hs(sd*7+i,3)*6),up=3+Math.floor(hs(i,sd)*5);
    pkLine('#5a4636',x+(d>0?1:0),hy,x+d*L,hy-up);
    if(i%2)pkLine('#4a3a2c',x+d*L,hy-up,x+d*(L+3),hy-up-2+((sd+i)%3));
  }
  pkLine('#5a4636',x,y-H,x-3,y-H-5);pkLine('#5a4636',x+1,y-H,x+4,y-H-4);
}
function tronco(x,y,l){ // tronco caído coberto de musgo, com toco quebrado e cogumelos
  sh(x,y+6,l,2);
  R('#4a3424',x+2,y+1,l-2,6);R('#6a4a34',x+2,y,l-2,2);R('#2e2016',x+2,y+6,l-2,1);
  for(let k=5;k<l-2;k+=5)R('#3a281c',x+k,y+2,1,4);
  R('#a88860',x,y+1,4,6);R('#8a6a48',x+1,y+2,2,4);R('#6a4a34',x+2,y+3,1,2);
  R('#3a281c',x+l-2,y+1,2,2);R('#4a3424',x+l,y+3,1,2);
  R('#4a6a2a',x+8,y,7,2);R('#5a7a32',x+9,y,4,1);R('#4a6a2a',x+l-12,y+1,5,2);
  R('#4a3424',x+((l*.45)|0),y-3,2,3);
  R('#c8583a',x+l-8,y-1,3,2);R('#e8e0d0',x+l-7,y+1,1,2);R('#d8c898',x+l-14,y,2,2);
}
function entulho(x,y){ // pilha de tijolos e telhas caídas
  sh(x,y+7,16,2);R('#7a3a2a',x+1,y+3,6,4);R('#8a4a3a',x+1,y+3,6,1);R('#6a665c',x+7,y+4,6,3);R('#8a867a',x+8,y+4,3,1);R('#8a4a3a',x+4,y,5,3);R('#5a2c24',x+9,y+1,4,3);R('#6a665c',x+13,y+5,3,2);
}
function sofaVelho(x,y){
  sh(x,y+11,24,2);R('#3a4a34',x,y+2,24,10);R('#4a5a3a',x+1,y,22,5);R('#2a3a24',x+1,y+8,22,3);R('#5a6a44',x+3,y+3,8,3);R('#1a1a14',x+13,y+4,6,3);R('#6a5a3a',x+2,y+11,2,2);R('#6a5a3a',x+20,y+11,2,2);
  R('#4a5a2a',x+4,y+5,4,2);
}
function geladeira(x,y){
  sh(x,y+16,12,2);R('#b8bcc0',x,y,11,16);R('#d8dce0',x,y,11,2);R('#8a8e92',x+10,y,1,16);R('#6a6e72',x,y+6,11,1);R('#8a5a30',x+2,y+9,3,4);R('#8a5a30',x+6,y+3,3,2);R('#4a6a2a',x,y+14,6,2);
}
function bicicleta(x,y){
  R('#00000028',x,y+7,18,1);
  for(const wx of [x,x+11]){R('#1a1a1e',wx,y+1,7,1);R('#1a1a1e',wx,y+6,7,1);R('#1a1a1e',wx,y+2,1,4);R('#1a1a1e',wx+6,y+2,1,4);R('#6a3a2a',wx+3,y+3,1,1)}
  R('#8a3a2a',x+3,y+2,9,1);R('#8a3a2a',x+7,y,1,5);R('#6a6e76',x+7,y-1,4,1);R('#6a6e76',x+1,y,3,1);
}
function varal(x,y){ // varal torto com panos esfarrapados balançando
  R('#4a3420',x,y-18,2,20);R('#4a3420',x+46,y-18,2,20);
  R('#9a9a90',x+2,y-16,44,1);
  for(const [rx,c,L] of [[x+6,'#8a8a90',9],[x+16,'#a8323e',7],[x+27,'#c8c2a8',10],[x+37,'#4a6a8a',6]]){const sw=Math.round(Math.sin(t*1.4+rx*.3));R(c,rx+sw,y-15,6,L);R('#00000020',rx+sw,y-15+L-2,6,2);R('#3a3a30',rx+sw+1,y-15+L,2,1)}
}
function galpaoCaido(x,y){ // galpão que ruiu: telhado de zinco afundado e tábuas soltas
  sh(x,y+26,44,3);
  R('#3a2c22',x,y+10,44,16);R('#4a3828',x+1,y+11,42,14);for(let k=2;k<42;k+=5)R('#2a2018',x+k,y+11,1,14);
  R('#1a1410',x+14,y+14,14,12);
  R('#8a8e96',x-2,y+3,28,10);R('#6a6e76',x-2,y+12,28,2);for(let k=0;k<28;k+=4)R('#a8acb4',x-2+k,y+3,1,10);
  R('#7a7e86',x+22,y+9,24,8);for(let k=0;k<24;k+=4)R('#5a5e66',x+22+k,y+9,1,8);R('#9a5a30',x+28,y+10,5,3);
  R('#5a4028',x+40,y+19,10,2);R('#5a4028',x+44,y+23,12,2);R('#4a3420',x-6,y+22,9,2);
}
function sanitario(x,y){ // casinha de fundo torta
  sh(x,y+19,13,3);R('#4a3828',x,y+4,12,16);R('#5a4636',x+1,y+5,10,14);for(let k=2;k<11;k+=3)R('#3a2c20',x+k,y+5,1,14);
  R('#6a6e76',x-1,y+1,14,4);R('#8a8e96',x-1,y+1,14,1);R('#1a1410',x+3,y+9,5,10);R('#3a281c',x+8,y+10,1,4);R('#5a3a24',x+9,y+11,3,1);
}
function mato(x,y,s){ // moita de espinhos secos que balança
  const sw=Math.round(Math.sin(t*1.1+x*.2));
  sh(x-4,y,10,2);R('#3a4a1e',x-4,y-3,10,4);R('#4a5a24',x-3,y-5,8,4);R('#5a6a2a',x-1,y-6,4,2);
  R('#7a6a3a',x-5+sw,y-7,1,4);R('#7a6a3a',x+5+sw,y-8,1,5);R('#7a6a3a',x+sw,y-9,1,4);
  if(s)R('#a8a050',x-2,y-4,1,1),R('#c8b060',x+3,y-5,1,1);
}
function poca(x,y,w){R('#1e2a32',x,y,w,4);R('#2e3e4a',x+1,y+1,w-2,2);R('#6a7e8a',x+2,y+1,3,1)}
function placaVenda(x,y){ // placa de "vende-se" inclinada na entrada
  const vd=window.CASAP&&CASAP.lote,c1=vd?'#2a7a3a':'#c02a2a',c2=vd?'#1a5a2a':'#8a2020';
  R('#00000028',x+2,y+9,10,2);R('#4a3420',x+7,y-4,2,14);R('#6a4a30',x+7,y-4,1,14);
  R('#4a3420',x+2,y-5,13,1);R('#d8d0c0',x,y-12,16,9);R('#b8b0a0',x,y-4,16,1);R(c1,x,y-12,16,2);
  R(c2,x+2,y-8,12,1);R(c2,x+4,y-6,8,1);R('#e8e0d0',x+1,y-12,3,1);
}
function corvos(){ // corvos em círculo sobre a casa e dois pousados nas árvores
  for(let i=0;i<3;i++){const a=t*.45+i*2.1,bx=Math.round(985+Math.cos(a)*70),by=Math.round(585+Math.sin(a*1.3)*14),f=Math.floor(t*5+i*2)%2;R('#14141a',bx,by,2,2);R('#14141a',bx-3,by+(f?-1:1),3,1);R('#14141a',bx+2,by+(f?-1:1),3,1)}
  for(const [cx,cy] of [[818,573],[1188,568]]){const b=Math.floor(t*.7+cx)%6===0;R('#14141a',cx,cy,5,3);R('#1e1e28',cx+1,cy-1,3,1);R('#14141a',cx+(cx<1000?5:-2),cy,2,1);R(b?'#8a8a90':'#c89a30',cx+(cx<1000?7:-3),cy+1,1,1)}
}
function loteMato(){ // moitas de espinho do terreno da Casa da Roça (posições fixas); depois de comprar o lote, dá para cortar com o facão
  if(!loteMato.c){loteMato.c=[];for(let i=0;i<26;i++){const mx=784+Math.floor(hs(i,11)*410),my=588+Math.floor(hs(i,13)*156);
    if((mx>770&&mx<1000&&my>640&&my<700)||(mx>930&&mx<1045&&my>600&&my<690))continue;loteMato.c.push({i:i,x:mx,y:my,s:hs(i,3)>.6})}}
  return loteMato.c}
window.loteMato=loteMato;
// ---- entulho do terreno: árvores mortas, troncos e lixo que o facão derruba (cada um aguenta mais golpes conforme o tamanho) ----
var lixoAplic=-1;
window.MADEIRA_P=400;const MADEIRA_P=window.MADEIRA_P; // preço de cada madeira na agropecuária (centavos)
if(!ITEMS.madeira){ITEMS.madeira={n:'Madeira',tip:'Lenha e tábua de árvore morta. Vende na agropecuária.'};
  ICON.madeira={p:{o:'#2a1c10',a:'#a88860',b:'#6a4a34',c:'#8a6a48',d:'#c8a878'},m:['..........','..........','.ooooooo..','oabbcccdoo','odabcccdoo','oabbcccdoo','.ooooooo..','.ooooooo..','oabbcccdoo','.oooooooo.']}}
const LX=[
 {id:'a0',mad:6,n:'a árvore morta',hp:6,hb:[875,688,10,14],bx:[[878,694,6,6]]},
 {id:'a1',mad:7,n:'a árvore morta',hp:7,hb:[811,598,10,14],bx:[[813,606,6,4]]},
 {id:'a2',mad:7,n:'a árvore morta',hp:7,hb:[1181,594,10,14],bx:[[1183,602,6,4]]},
 {id:'a3',mad:5,n:'a árvore morta',hp:5,hb:[1047,726,10,14],bx:[[1049,734,6,4]]},
 {id:'a4',mad:5,n:'a árvore morta',hp:5,hb:[841,732,10,14],bx:[[843,740,6,4]]},
 {id:'a5',mad:6,n:'a árvore morta',hp:6,hb:[1119,642,10,14],bx:[[1121,650,6,4]]},
 {id:'t0',mad:3,n:'o tronco',hp:4,hb:[786,590,34,8],bx:[[790,590,30,7]]},
 {id:'t1',mad:3,n:'o tronco',hp:4,hb:[968,732,36,8],bx:[[968,732,30,7]]},
 {id:'t2',mad:3,n:'o tronco',hp:4,hb:[1150,588,38,8],bx:[[1150,588,34,7]]},
 {id:'t3',mad:2,n:'o tronco',hp:3,hb:[828,700,28,8],bx:[[828,700,24,7]]},
 {id:'t4',mad:2,n:'o tronco',hp:3,hb:[1020,740,22,8],bx:[[1020,740,18,7]]},
 {id:'var',n:'o varal',hp:3,lata:2,hb:[848,606,48,20],bx:[[848,606,3,18],[894,606,3,18]]},
 {id:'gal',n:'o galpão caído',hp:6,lata:8,hb:[1062,600,40,26],bx:[[1062,600,40,26]]},
 {id:'san',n:'a casinha de fundo',hp:5,lata:4,hb:[1176,672,13,18],bx:[[1176,672,13,18]]},
 {id:'bar',n:'os barris',hp:3,lata:3,hb:[1046,638,19,20],bx:[[1046,638,19,20]]},
 {id:'gel',n:'a geladeira velha',hp:3,lata:5,hb:[868,630,11,16],bx:[[868,630,11,16]]},
 {id:'bic',n:'a bicicleta',hp:2,lata:3,hb:[860,722,18,10],bx:[[860,726,18,6]]},
 {id:'sof',n:'o sofá velho',hp:4,lata:3,hb:[1000,712,24,12],bx:[[1000,714,24,10]]},
 {id:'car',n:'o carro velho',hp:10,lata:10,hb:[1090,690,46,22],bx:[[1090,692,46,20]]},
 {id:'ban',n:'a banheira',hp:3,lata:4,hb:[820,640,22,10],bx:[[820,640,22,10]]},
 {id:'cxA',n:'os caixotes',hp:2,lata:2,hb:[1150,620,30,18],bx:[[1150,620,30,18]]},
 {id:'cxB',n:'o caixote',hp:2,lata:1,hb:[800,720,14,12],bx:[[800,720,14,12]]},
 {id:'pn',n:'os pneus',hp:2,lata:2,hb:[1140,696,26,18],bx:[[1140,696,26,18]]},
 {id:'en1',n:'o entulho',hp:2,lata:1,hb:[1038,668,16,9],bx:[]},
 {id:'en2',n:'o entulho',hp:2,lata:1,hb:[926,670,16,9],bx:[]},
 {id:'pc0',n:'a poça',hp:2,fim:'Aterrei a poça com a terra do chão.',hb:[900,664,12,5],bx:[]},
 {id:'pc1',n:'a poça',hp:2,fim:'Aterrei a poça com a terra do chão.',hb:[938,694,10,5],bx:[]},
 {id:'pc2',n:'a poça',hp:2,fim:'Aterrei a poça com a terra do chão.',hb:[1072,722,14,5],bx:[]},
 {id:'pc3',n:'a poça',hp:2,fim:'Aterrei a poça com a terra do chão.',hb:[786,670,9,5],bx:[]},
 {id:'plc',n:'a placa de venda',hp:3,mad:1,fim:'Arranquei a placa do terreno. Rendeu 1 madeira.',hb:[789,624,16,22],bx:[]}
];
function vv(id){return !(window.CASAP&&CASAP.rem&&CASAP.rem[id])}
function lixoSync(){ // tira da colisão o que já foi derrubado (também depois de carregar o jogo)
  const R_=window.CASAP&&CASAP.rem||{},n=Object.keys(R_).length;
  if(lixoAplic===n)return;lixoAplic=n;
  for(const o of LX)if(R_[o.id])for(const b of o.bx){const k=USOL.findIndex(r=>r[0]===b[0]&&r[1]===b[1]&&r[2]===b[2]&&r[3]===b[3]);if(k>=0)USOL.splice(k,1)}
}
window.loteLixo=function(){return LX.filter(o=>!(window.CASAP&&CASAP.rem&&CASAP.rem[o.id]))};
window.golpeLixo=function(cx,cy){ // chamado a cada golpe de facão dentro do lote; (cx,cy) = ponto do golpe
  if(!window.CASAP||!CASAP.lote)return;
  const D=CASAP.dano||(CASAP.dano={}),Rm=CASAP.rem||(CASAP.rem={});
  for(const o of LX){
    if(Rm[o.id])continue;
    const h=o.hb,dx=Math.max(h[0]-cx,0,cx-(h[0]+h[2])),dy=Math.max(h[1]-cy,0,cy-(h[1]+h[3]));
    if(Math.hypot(dx,dy)>9)continue;
    D[o.id]=(D[o.id]||0)+1;
    const mx=h[0]+h[2]/2,my=h[1]+h[3]/2;
    if(window.combateFx)combateFx(mx,my,D[o.id]>=o.hp?14:5,o.lata?'#9a9ea6':'#6a4a34');
    try{tocar('golpe')}catch(e){}
    if(D[o.id]<o.hp){say('Aguenta mais um pouco ('+D[o.id]+'/'+o.hp+').',2);continue}
    Rm[o.id]=1;lixoSync();
    let ex='';
    if(o.lata){pack.lata=(pack.lata||0)+o.lata;ex=' Sobrou sucata: +'+o.lata+' latinha'+(o.lata>1?'s':'')+' para vender no ferro-velho.'}
    else if(o.mad){pack.madeira=(pack.madeira||0)+o.mad;ex=' Rendeu '+o.mad+' madeira'+(o.mad>1?'s':'')+' para vender na agropecuária.'}
    const tot=LX.length-Object.keys(Rm).length;
    say(o.fim?(o.fim.replace(/ Rendeu 1 madeira\./,'')+ex+(tot?'':' Terreno sem entulho!')):o.n.charAt(0).toUpperCase()+o.n.slice(1)+' foi abaixo.'+ex+(tot?'':' Terreno sem entulho!'),5);
  }
};
// garagem da Casa da Roça: portão de aço no lado direito da fachada (mesmo estilo das garagens da área residencial), com rampa de concreto
function garagemRoca(x,y,w,h,night){
  const gx=x+w-30,gy=y+h-22;
  R('#8e8e88',gx+1,y+h,22,12);R('#a4a49e',gx+1,y+h,22,1);R('#7a7a74',gx,y+h,1,12);R('#7a7a74',gx+23,y+h,1,12);
  for(let yy=y+h+4;yy<y+h+12;yy+=4)R('#7e7e78',gx+1,yy,22,1);
  R('#2a2e34',gx-1,gy-1,26,24);R('#8a8f96',gx,gy,24,22);
  for(let s=0;s<11;s++)R(s%2?'#7a8088':'#9ba1a9',gx,gy+s*2,24,2);
  R('#c9a82e',gx,gy+20,24,2);for(let k=0;k<24;k+=6)R('#1a1a1a',gx+k,gy+20,3,2);
  R('#3a8ac8',gx+9,gy-8,6,6);g.fillStyle='#fff';g.font='6px Pixelify Sans,monospace';g.fillText('P',gx+10.5,gy-3);
}
function abandonado(night){lixoSync();
  // casa arruinada
  const x=940,y=612,w=96,h=64,rh=30;sh(x+2,y+h,w,4);
  const gr=!!(window.CASAP&&CASAP.it&&CASAP.it.garagem); // garagem construída: a janela da direita some
  const rf=!!(window.CASAP&&CASAP.it&&CASAP.it.fachada); // fachada reformada (compra feita do lado de fora da casa)
  telha(x,y,w,rh,rf?'#a65a44':'#8a4a3a');
  if(rf){
    parede(x,y+rh,w,h-rh,'#d8ccb0');
    for(const [wx,k] of [[x+14,0],[x+74,1]].filter(a=>!gr||a[1]===0)){janela(wx,y+rh+8,'#d8ccb0',night,7,k);R('#6a4a2c',wx-2,y+rh+19,12,3);R('#3f8a44',wx-1,y+rh+18,10,1);R('#d83a4a',wx,y+rh+17,2,2);R('#f0c030',wx+4,y+rh+17,2,2);R('#e8e0d0',wx+7,y+rh+17,2,2)} // janelas novas com jardineira
    porta(x+48,y+h,'#4a6a8a','#2a3a4a');R('#8a8478',x+40,y+h,18,3);R('#6a645a',x+40,y+h+2,18,1); // porta pintada e degrau inteiro
    R('#8a8e96',x+w-12,y+rh-1,12,2);R('#8a8e96',x+w-3,y+rh+1,2,10); // calha no lugar
  }else{
  R('#0d0a0a',x+26,y+4,24,14);R('#0d0a0a',x+22,y+8,6,8);R('#0d0a0a',x+44,y+2,8,10);R('#2a1a14',x+26,y+4,24,1);for(let k=0;k<6;k++)R('#5a2c24',x+24+k*5,y+16+(k%2)*2,3,2); // buraco no telhado
  for(const [mx,my,mw] of [[x+62,y+6,12],[x+6,y+10,9],[x+70,y+20,10],[x+14,y+22,7]]){R('#4a6a2a',mx,my,mw,3);R('#5a7a32',mx+1,my,mw-4,1)} // musgo no telhado
  for(const [mx,my] of [[x+56,y+14],[x+12,y+4],[x+84,y+10]])R('#2a1a14',mx,my,5,3); // telhas que faltam
  parede(x,y+rh,w,h-rh,'#7a7468');for(let k=0;k<10;k++)R(hs(k,2)>.5?'#6a6458':'#8a8478',x+3+Math.floor(hs(k,4)*(w-8)),y+rh+3+Math.floor(hs(k,6)*(h-rh-8)),5,3);
  for(let k=0;k<5;k++)R('#9a4a3a',x+34+k*4,y+rh+20+(k%2)*3,3,2); // reboco caído mostrando tijolo
  for(const wx of [x+14,x+74].filter((a,i)=>!gr||i===0)){R('#4a463e',wx-2,y+rh+6,12,13);R('#0d0d12',wx,y+rh+8,8,9);R('#5a4028',wx-1,y+rh+10,10,1);R('#5a4028',wx,y+rh+8,1,9)} // janelas sem vidro, tábua pregada
  if(night&&Math.sin(t*3.1)+Math.sin(t*7.3)>-.6){g.globalAlpha=.55+.25*Math.sin(t*9);R('#c89a40',x+76,y+rh+10,4,5);g.globalAlpha=1} // luz fraca tremendo na janela
  R('#c8c8c0',x+70,y+rh+8,1,1);R('#c8c8c0',x+71,y+rh+9,1,1);R('#c8c8c0',x+72,y+rh+10,1,1);R('#c8c8c0',x+77,y+rh+7,1,1); // teia
  R('#5a4028',x+4,y+rh+8,4,14);R('#4a3420',x+4,y+rh+8,1,14);R('#5a4028',x-4,y+h-2,4,10); // veneziana pendurada e a que caiu
  porta(x+48,y+h,'#2a1c14','#3a3630');R('#0d0a0a',x+44,y+h-14,4,14); // porta entreaberta
  R('#5a4a38',x+40,y+h,18,3);R('#4a3a28',x+40,y+h+2,18,1);R('#0d0a0a',x+48,y+h,3,3); // degrau de entrada com tábua faltando
  for(let k=0;k<9;k++)R('#3a3630',x+62+(k%3),y+rh+4+k*2,1,2); // rachadura
  for(let k=0;k<26;k++){R(k%3?'#2f5a2a':'#3f7a34',x+2+Math.round(Math.sin(k*.6)*2),y+rh+2+k,2,1);if(k%4===1)R('#4a8a3c',x+4+Math.round(Math.sin(k*.6)*2),y+rh+2+k,2,2)} // hera
  for(let k=0;k<12;k++)R('#2f5a2a',x+84+Math.round(Math.sin(k*.9)*1.5),y+rh+10+k*2,2,1); // hera direita
  R('#6a6e76',x+w-12,y+rh-1,12,2);R('#6a6e76',x+w-3,y+rh+1,2,10); // calha solta
  }
  if(gr)garagemRoca(x,y,w,h,night);
  if(vv('en1'))entulho(x+w+2,y+h-8);if(vv('en2'))entulho(x-14,y+h-6);
  // árvores mortas, troncos, entulho e bicho
  if(vv('a0'))arvMorta(880,700,36,6);if(vv('a1'))arvMorta(816,610,38,1);if(vv('a2'))arvMorta(1186,606,40,2);if(vv('a3'))arvMorta(1052,738,30,3);if(vv('a4'))arvMorta(846,744,26,4);
  if(vv('a5')){arvMorta(1124,654,36,5);
  { const sw=Math.round(Math.sin(t*.9)*2);R('#8a7a5a',1128+sw/2,642,1,10);R('#141418',1125+sw,652,8,5);R('#2a2a30',1127+sw,653,4,3) } // balanço de pneu
  }
  if(vv('t0'))tronco(786,590,34);if(vv('t1'))tronco(968,732,36);if(vv('t2'))tronco(1150,588,38);if(vv('t3'))tronco(828,700,28);if(vv('t4'))tronco(1020,740,22);
  if(vv('var'))varal(848,624);if(vv('gal'))galpaoCaido(1062,590);if(vv('san'))sanitario(1176,668);
  if(vv('bar'))for(const [bx,by] of [[1046,646],[1056,652],[1052,638]]){R('#00000030',bx,by+10,10,2);R('#6a3a24',bx,by,9,11);R('#8a5a3a',bx,by,9,2);R('#4a2a1a',bx,by+5,9,1);R('#9a4a20',bx+2,by+7,3,2);R('#2a1a10',bx+1,by+2,7,1)}
  poco(1098,658);if(vv('gel'))geladeira(868,630);if(vv('bic'))bicicleta(860,722);if(vv('sof'))sofaVelho(1000,712);if(vv('plc'))placaVenda(790,636);
  // carro velho enferrujado
  if(vv('car')){const cx=1090,cy=690;sh(cx,cy+18,46,3);R('#4a2a20',cx,cy+4,46,14);R('#6a4030',cx+1,cy+5,44,12);R('#8a5a40',cx+3,cy+5,40,2);R('#2a2a32',cx+14,cy,18,7);R('#3a3a44',cx+15,cy+1,16,5);
  for(let k=0;k<7;k++)R('#9a5a30',cx+2+Math.floor(hs(k,1)*40),cy+7+Math.floor(hs(k,2)*8),4,2);R('#1a1a1a',cx+4,cy+16,8,4);R('#1a1a1a',cx+34,cy+16,8,4);R('#3a5a2a',cx+20,cy+16,6,3);
  R('#3a5a2a',cx+2,cy+4,8,2);R('#4a6a2a',cx+36,cy+3,6,2);R('#2a2a2a',cx+40,cy+8,2,5); // musgo e farol quebrado
  }
  // pneus, caixotes, banheira e entulho
  if(vv('pn'))for(const [px,py] of [[1150,700],[1160,708],[1144,712]]){R('#141418',px-4,py-3,9,6);R('#2a2a30',px-2,py-1,5,2)}
  for(const [px,py,cid] of [[1150,620,'cxA'],[1166,626,'cxA'],[800,720,'cxB']]){if(!vv(cid))continue;R('#5a4020',px,py,14,12);R('#8a6a3a',px,py,14,2);R('#6a4a28',px+2,py+5,10,1)}
  if(vv('ban')){R('#9a9ea6',820,640,22,10);R('#c8ccd0',821,641,20,3);R('#6a6e76',820,649,22,1);R('#3a5a2a',824,643,8,2)}
  for(const [px,py] of [[860,620],[1000,730],[1180,660]]){R('#4a3a22',px,py,8,4);R('#6a5a32',px+2,py-2,3,2)}
  // poças e mato espinhoso
  if(vv('pc0'))poca(900,664,12);if(vv('pc1'))poca(938,694,9);if(vv('pc2'))poca(1072,722,14);if(vv('pc3'))poca(786,670,8);
  for(const m of loteMato()){if(window.CASAP&&CASAP.cort&&CASAP.cort[m.i])continue;mato(m.x,m.y,m.s)}
  corvos();
  // vaga-lumes à noite
  if(night)for(let i=0;i<10;i++){const a=Math.sin(t*2+i*1.3);if(a<.2)continue;g.globalAlpha=a;R('#e8f080',800+Math.round(hs(i,3)*380+Math.sin(t*.5+i)*6),600+Math.round(hs(i,5)*140+Math.cos(t*.4+i)*5),1,1);g.globalAlpha=1}
}
function pedregulhos(){for(const [x,y] of [[50,140],[268,560],[905,560],[1000,395],[740,140],[1150,580]]){R('#6a665c',x,y,3,2);R('#8a867a',x,y,2,1)}}

// ---------------- cercas (madeira, arame, muro) ----------------
function cercaDraw(c){
  const [o,x,y,L,gaps,tipo,fechado]=c;
  if(o==='h'?!vis(x-2,y-8,L+4,12):!vis(x-3,y-8,6,L+10))return;
  const seg=[];let s=0;const gs=gaps.map(([a,b])=>[a-(o==='h'?x:y),b-(o==='h'?x:y)]).sort((p,q)=>p[0]-q[0]);
  for(const [a,b] of gs){if(a>s)seg.push([s,a]);s=b}if(L>s)seg.push([s,L]);
  const mad=tipo==='m',ar=tipo==='a',pd=tipo==='p';
  for(const [a,b] of seg){
    if(o==='h'){
      if(pd){R('#4a473f',x+a,y-7,b-a,8);R('#6a665c',x+a,y-7,b-a,7);R('#8a867a',x+a,y-7,b-a,2);for(let k=a;k<b;k+=5)R('#4a473f',x+k,y-5,1,6);continue}
      R('#00000030',x+a,y+1,b-a,1);
      if(mad){R('#8a6a44',x+a,y-5,b-a,1);R('#6a4e30',x+a,y-2,b-a,1)}else{R('#8a8e96',x+a,y-5,b-a,1);R('#6a6e76',x+a,y-2,b-a,1)}
      for(let k=a;k<=b-2;k+=8){if(ar&&hs(x+k,y)<.15)continue;R(mad?'#4a3420':'#5a4a3a',x+k,y-7,2,8);R(mad?'#7a5a38':'#7a6a58',x+k,y-7,2,1)}
    }else{
      R(mad?'#8a6a44':'#8a8e96',x,y+a,1,b-a);R(mad?'#6a4e30':'#6a6e76',x+1,y+a,1,b-a);
      for(let k=a;k<=b-2;k+=8){if(ar&&hs(x,y+k)<.15)continue;R(mad?'#4a3420':'#5a4a3a',x-1,y+k-3,3,5);R(mad?'#7a5a38':'#7a6a58',x-1,y+k-3,3,1)}
    }
  }
  for(const [a,b] of gs){ // portões: pilares e folha aberta (ou fechada)
    if(fechado===2)continue; // o portão da propriedade é desenhado em propriedade()
    if(o==='h'){
      for(const px of [x+a-2,x+b])R('#3a281a',px,y-9,2,10);
      if(fechado){R('#2a2018',x+a,y-8,b-a,2);R('#2a2018',x+a,y-3,b-a,2);for(let k=a;k<b;k+=3)R('#3a2c20',x+k,y-8,1,8)}
      else if(ar){R('#5a4a3a',x+a,y-5,2,12);R('#8a8e96',x+a+1,y-4,1,10)}
      else{R('#6a4a2c',x+a,y-3,2,12);R('#8a6a44',x+a,y-3,1,12);R('#6a4a2c',x+b-2,y-3,2,12);R('#8a6a44',x+b-2,y-3,1,12)}
    }else{
      for(const py of [y+a-3,y+b-1])R('#3a281a',x-2,py,4,4);
      if(ar){R('#5a4a3a',x-8,y+a,8,2)}else{R('#6a4a2c',x+1,y+a,10,2);R('#6a4a2c',x+1,y+b-2,10,2)}
    }
  }
}
function cercaSol(c){
  const [o,x,y,L,gaps]=c;let s=0;const gs=gaps.map(([a,b])=>[a-(o==='h'?x:y),b-(o==='h'?x:y)]).sort((p,q)=>p[0]-q[0]);
  const add=(a,b)=>{if(b<=a)return;if(o==='h')sol(x+a,y-4,b-a,5);else sol(x-2,y+a,4,b-a)};
  for(const [a,b] of gs){add(s,a);s=b}add(s,L);
  if(c[6])for(const [a,b] of gs)add(a,b); // portão fechado também bloqueia
}

// ---------------- árvores e postes ----------------
const UARV=[],UPOST=[];
function montaArvores(){
  const ocup=(x,y,m)=>inAsf(x,y)||inSide(x,y)||[...UTERRA,...UTRILHA].some(r=>dentro(inf(r,m),x,y))||naAgua(x,y)||naAgua(x,y-6);
  // floresta da borda: malha cerrada com sorteio fixo
  for(const f of UFLOR)for(let gy=f[1]+10;gy<f[1]+f[3]+12;gy+=11)for(let gx=f[0]+4;gx<f[0]+f[2]+8;gx+=16){
    const x=gx+Math.floor((hs(gx,gy)-.5)*8)+((gy/11|0)%2)*8,y=gy+Math.floor((hs(gy,gx)-.5)*6),r=8+Math.floor(hs(x,y)*4);
    if(x<f[0]-2||x>f[0]+f[2]+2||y<f[1]+2||y>f[1]+f[3]+r+6)continue;if(ocup(x,y,2))continue;UARV.push([x,y,r,1])}
  // árvores soltas nos lotes (longe das portas, caminhos e cercas)
  for(const [x,y,r] of [[134,372,6],[244,372,7],[364,374,6],[800,372,7],[438,384,0],[912,372,6],
    [462,452,0],[734,470,0],[560,740,7],[520,716,7],[700,600,8],[720,736,6],[788,600,8],[1188,600,7],[1190,740,6],[800,740,6],[150,452,0],[1180,452,0],
    [252,108,0],[650,130,0],[904,128,0],[1214,130,0],[1100,744,7],[1020,738,6],[870,600,7]])if(r)UARV.push([x,y,r,0]);
  UARV.sort((a,b)=>a[1]-b[1]);
  for(const [x,y,r,f] of UARV)if(!f)sol(x-2,y-4,4,4);
  // postes: mesmas regras de espaçamento da área residencial
  const ok=(x,b)=>!inAsf(x,b)&&inSide(x,b)&&!UH.some(h=>UV.some(v=>dentro(inf(v,20),x,b)&&dentro(inf(h,20),x,b)))&&!LAGOS.some(l=>Math.abs(x-l.doca[0]-6)<14)&&![...UTERRA,...UTRILHA].some(r=>dentro(inf(r,8),x,b));
  for(const h of UH)for(let x=h[0]+90,i=0;x<h[0]+h[2]-10;x+=170,i++){const b=i%2?h[1]+h[3]+7:h[1]-6;if(ok(x,b))UPOST.push([x,b])}
  for(const v of UV)for(let y=v[1]+80,i=0;y<v[1]+v[3]-10;y+=170,i++){const x=i%2?v[0]+v[2]+6:v[0]-6;if(ok(x,y))UPOST.push([x,y])}
  for(const [x,b] of UPOST)sol(x-1,b-3,3,3);
  for(const [x,b] of UPOST)ovr('rural',x-4,b-26,10,27,b,()=>poste(x,b));
  window.RURLAMPG=UPOST.map(([x,b])=>[x+1,b-20]);
}

// ---------------- colisões ----------------
function montaSol(){
  USOL.length=0;lixoAplic=-1;
  const UBUS=[UPAD[0]+10,UPAD[1]+8,62,24];sol(...UBUS);
  for(const c of UCASAS.slice(1))sol(c[0],c[1],c[2],c[3]);sol(250,50,100,80); // mercadinho (no lugar da casinha e do depósito vermelho)
  for(const c of FAVB)sol(c[0],c[1],c[2],c[3]);sol(FAVPOSTE[0]-1,FAVPOSTE[1]-4,5,4);
  // prédios e objetos grandes
  for(const r of [[104,50,124,74],[56,70,44,54],[112,126,22,9],[176,126,12,9],[202,126,24,10],[138,127,11,9],[60,128,16,5],[288,0,0,0],[662,48,30,62],[696,50,30,62],[734,52,154,72],[PQ.x,PQ.y,PQ.w,PQ.h],[1008,118,4,5],[1044,118,4,5],[1054,110,28,10],[1088,114,8,7],[889,106,12,10],[892,118,10,8],
    [258,212,36,36],[300,262,36,30],[600,292,104,74],[704,342,26,24],[580,356,18,10],[744,320,28,40],
    [500,462,140,60],[784,474,116,50],[IGR_X,IGR_Y,IGR_W,IGR_H],[IGR_CX-9,IGR_Y-24,18,24],[980,492,12,8],[1086,486,14,4],[1086,528,24,5],[1097,500,26,14],[1124,527,10,7],
    [940,612,96,64],[1090,692,46,20],[878,694,6,6],[820,640,22,10],[1150,620,30,18],[800,720,14,12],[1140,696,26,18],
    [813,606,6,4],[1183,602,6,4],[1049,734,6,4],[843,740,6,4],[1121,650,6,4],[790,590,30,7],[968,732,30,7],[1150,588,34,7],[828,700,24,7],[1020,740,18,7],[848,606,3,18],[894,606,3,18],[1062,600,40,26],[1176,672,13,18],[1046,638,19,20],[1087,652,22,16],[868,630,11,16],[860,726,18,6],[1000,714,24,10],[796,632,4,3],[1076,708,0,0],
    [862,530,36,14],[918,516,8,10],[910,520,3,4],[486,382,0,0]])if(r[2]&&r[3])sol(...r);
  for(const r of [[128,274,21,14],[138,298,9,11],[132,322,9,7],[248,300,38,19],[350,222,36,16],[350,244,13,9],[364,244,13,9],[357,253,13,9],[139,350,20,11],[318,368,30,9]])sol(...r); // fazenda oeste
  for(const r of [[896,276,44,12],[903,326,22,16],[900,354,21,14],[944,350,24,14],[1058,222,38,16],[1052,368,20,11],[1041,244,3,18],[970,376,4,7]])sol(...r); // fazenda leste
  for(const r of [[782,296,38,16],[786,317,13,9],[800,317,13,9],[792,340,38,19],[838,332,16,5],[584,332,9,11],[632,376,4,7]])sol(...r); // fazenda do celeiro
  for(const [cx_,cy] of COVAS)sol(cx_-6,cy,13,7); // covas do cemitério
  for(const [tx,ty] of BARMESAS)sol(tx-6,ty,28,11); // mesas de plástico do Bar do Maluco
  for(const r of [[466,500,22,10],[488,508,9,9]])sol(...r); // moto e lixeira do bar
  sol(872,114,15,10); // tambores do armazém
  sol(124,214,128,42);sol(302,214,42,40);sol(902,214,150,36);sol(1046,264,50,66);sol(424,216,150,64);sol(588,216,264,64);sol(424,294,150,80);sol(126,574,166,104);sol(446,576,168,66); // plantações
  for(const r of [[469,672,22,16],[437,604,21,14],[442,626,9,7],[431,648,9,11],[308,670,19,14],[270,692,28,22],[273,724,20,11],[398,706,38,16],[640,598,12,10],[656,598,12,10],[672,598,12,10],[375,722,4,4],[446,708,24,14]])sol(...r); // poço, lenha, tonel, casinha de cachorro, feno, carrinho, carroça, bebedouro, colmeias, caixa de correio
  // lago, açude e riacho (a doca e a ponte ficam livres)
  for(const l of LAGOS){const dks=[l.doca].concat(l.deck||[]);
    for(let y0=Math.floor(l.cy-l.ry*1.4);y0<=l.cy+l.ry*1.4;y0+=4){
      const runs=[];let a0=null;
      for(let x=Math.floor(l.cx-l.rx*1.4);x<=l.cx+l.rx*1.4+2;x+=2){const w=lagoR(l,x,y0+2)<=1;if(w&&a0===null)a0=x;if(!w&&a0!==null){runs.push([a0,x]);a0=null}}
      for(let [r0,r1] of runs){
        let segs=[[r0,r1]];
        for(const d of dks){if(!(y0+4>d[1]&&y0<d[1]+d[3]))continue;const nx=[];for(const [s0,s1] of segs){if(d[0]-1>s0)nx.push([s0,Math.min(s1,d[0]-1)]);if(d[0]+d[2]+1<s1)nx.push([Math.max(s0,d[0]+d[2]+1),s1])}segs=nx.filter(q=>q[1]>q[0])}
        for(const [s0,s1] of segs)sol(s0,y0,s1-s0,4)}}}
  for(let y=208;y<384;y+=4){if(y+4>PONTE[1]&&y<PONTE[1]+PONTE[3])continue;const x=Math.round(riachoX(y+2));sol(x-6,y,12,4)}
  // floresta da borda (bloco inteiro)
  for(const f of UFLOR)sol(...f);
  for(const c of CERCAS)cercaSol(c);
}

// ---------------- montagem e desenho ----------------
montaChao();montaArvores();montaSol();
SC.rural={w:W,h:H,x0:0,x1:W,y0:0,y1:H,sol:USOL};
OBS.rural=[{x:UPAD[0]+10+31,y:UPAD[1]+8+12,my:-5,r:24,z:[UPAD[0]+10,UPAD[1]+8,62,24],f(){onibus()}}];
OBS.rural.push({x:493,y:132,my:-24,r:24,hide:()=>noiteProp()||piramide(),f(){falaGuarda()}});
OBS.rural.push({x:510,y:138,my:-20,r:22,hide:()=>!noiteProp()||piramide(),f(){
  if(NT.chaveOnix){
    if(NT.portaoAb)return say('O portão está aberto. Dá para entrar no terreno da Ônix.',4);
    return talk([['Você','O cadeado cede com a chave do guarda. A corrente desce sem fazer barulho.']],()=>{
      NT.portaoAb=1;lembrar('gc3','Casa do guarda','Abri o portão da Corporação Ônix com as chaves do guarda, de noite. De dia ele volta a ficar fechado, com o guarda ao lado.');
      say('O portão está aberto.',4)});
  }
  say('O portão está trancado com corrente e cadeado grosso. A placa diz: ÁREA PRIVADA, CORPORAÇÃO ÔNIX.',7);liberaMaus()}});
// de dia, com as chaves do guarda: usar no portão na frente dele dá cadeia
OBS.rural.push({x:510,y:138,my:-20,r:16,hide:()=>noiteProp()||!NT.chaveOnix||piramide(),f(){
  if(dlg||P.dead)return;
  talk([['Você','O cadeado abre com a chave...'],['Guarda','Ei! Essas são as minhas chaves! Mão na parede, ladrão!']],()=>{
    NT.chaveOnix=0;pack.chaveOnix=0;NT.portaoAb=0;
    setTimeout(()=>{if(!P.dead&&typeof prisao==='function')prisao(2,false)},250)})}});
OBS.rural.push({x:576,y:138,my:-30,r:20,hide:()=>piramide(),f(){say('Placa: ÁREA PRIVADA, CORPORAÇÃO ÔNIX. A tinta descascou e o ferro enferrujou. Ninguém cuida disso há anos.',7)}});
function drawRural(){
  const night=daylight()<.5;
  {const x0=Math.max(0,Math.floor(VX0)),y0=Math.max(0,Math.floor(VY0)),x1=Math.min(W,Math.ceil(VX1)),y1=Math.min(H,Math.ceil(VY1));if(x1>x0&&y1>y0){const sv=g.imageSmoothingEnabled;g.imageSmoothingEnabled=false;g.drawImage(CH,x0,y0,x1-x0,y1-y0,x0,y0,x1-x0,y1-y0);g.imageSmoothingEnabled=sv}}
  // brilho da água
  for(const l of LAGOS){if(!vis(l.cx-l.rx,l.cy-l.ry,l.rx*2,l.ry*2))continue;for(let i=0;i<6;i++){const a=Math.sin(((t*.6+i*1.7)%4)/4*Math.PI);if(a<.2)continue;{const gx=l.cx+Math.round((hs(i,l.cx)-.5)*l.rx*1.5),gy=l.cy+Math.round((hs(i+9,l.cy)-.5)*l.ry*1.4);if(lagoR(l,gx,gy)<.9){g.globalAlpha=a*.55;R('#9ac8e8',gx,gy,3+(i%3),1);g.globalAlpha=1}}}}
  if(vis(1100,206,30,180))for(let i=0;i<5;i++){const y=208+((t*14+i*36)%176),x=Math.round(riachoX(y));if(y>PONTE[1]-2&&y<PONTE[1]+PONTE[3]+2)continue;g.globalAlpha=.5;R('#9ac8e8',x-1,Math.round(y),2,1);g.globalAlpha=1}
  // patos no açude
  if(vis(560,656,140,70))for(let i=0;i<2;i++){const a=t*.15+i*3,dx=Math.round(630+Math.cos(a)*40),dy=Math.round(692+Math.sin(a)*14),d=Math.sin(a)>0?-1:1;R('#e8e0d0',dx,dy,5,3);R('#2a6a3a',dx+(d>0?4:-1),dy-2,2,2);R('#e8a030',dx+(d>0?6:-2),dy-1,1,1)}
  pier(daylight()<.5);doca(LAGOS[1].doca);ponte();
  if(vis(560,656,140,70)){ // anéis de onda (peixe subindo) e balde com vara no fim da doca
    for(let j=0;j<2;j++){const ph=(t*.35+j*3.1)%4,sd=Math.floor((t*.35+j*3.1)/4);if(ph<1.3){const cx=Math.round(630+(hs(sd,j+91)-.5)*80),cy=Math.round(692+(hs(sd,j+93)-.5)*30);if(naAgua(cx,cy)){g.globalAlpha=.55*(1-ph/1.3);for(let q=0;q<14;q++){const a=q/14*6.283;R('#a8d4e4',Math.round(cx+Math.cos(a)*ph*6),Math.round(cy+Math.sin(a)*ph*3),1,1)}g.globalAlpha=1}}}
    R('#5a3a22',631,676,4,4);R('#7a5836',631,676,4,1);R('#3a2a1a',632,674,2,2);R('#6a4a2c',623,676,1,8);R('#d8d0c0',623,676,1,1);R('#c8b890',624,676,5,1)}
  pedregulhos();
  // tudo o que tem altura, de cima para baixo
  if(vis(40,30,240,110))agro(night);
  if(vis(370,26,290,120))propriedade(night);
  if(vis(650,30,250,100)){silos(night);armazem(night)}
  if(vis(870,30,160,110)||vis(1000,90,120,50))pesqueiro(night);
  if(vis(250,200,100,60))galpao(258,212,36,36,'#6a4a34','#7a5a3a');
  if(vis(280,250,100,120))galinheiro();
  if(vis(560,280,230,90)){celeiro(night)}
  if(vis(740,270,40,100))caixaDagua();
  if(vis(110,440,300,120))vila(night);
  UCASAS.forEach((c,i)=>{if(i===0||!vis(c[0]-4,c[1]-12,c[2]+10,c[3]+20))return;resCasa(c,night,i*7+3)});
  if(window.mercRuralDraw)mercRuralDraw(night);
  if(vis(440,450,310,100))bar(night);
  if(window.postoRuralDraw)postoRuralDraw(night);
  if(vis(770,460,140,80))saude(night);
  if(vis(950,400,200,150))igreja(night);
  if(vis(118,205,285,185))fazendaO(night);
  if(vis(412,205,455,185))fazendaC(night);
  if(vis(890,205,260,185))fazendaL(night);
  if(vis(260,560,480,190))lote();
  if(vis(770,580,440,180))abandonado(night);
  for(const c of CERCAS)cercaDraw(c);
  for(const [x,y,r] of UARV){if(x<VX0-14||x>VX1+14||y<VY0||y>VY1+r*2+10)continue;rarv(x,y,r)}
  for(const [x,b] of UPOST){if(x<VX0-4||x>VX1+4||b<VY0||b>VY1+30)continue;poste(x,b)}
  {const dx=UPAD[0]+620,dy=UPAD[1]-146;VX0-=dx;VX1-=dx;VY0-=dy;VY1-=dy;g.save();g.translate(dx,dy);drawPonto(true);g.restore();VX0+=dx;VX1+=dx;VY0+=dy;VY1+=dy}
}
window.SUBDRAW=window.SUBDRAW||{};window.SUBDRAW.rural=drawRural;
// porta da pirâmide (a 3ª dungeon será aqui; por enquanto só a entrada)
OBS.rural.push({x:PROP.cx,y:121,my:-20,r:22,hide:()=>!piramide(),f(){
  if(dlg||P.dead)return;
  talk([['Você','Uma porta de pedra negra, sem maçaneta, no pé da pirâmide. Uma luz roxa pulsa nas frestas.'],['Você','Encosto a mão. A pedra cede, como se esperasse.']],function(){lembrar('pi_ent','Pirâmide Ônix','A pirâmide negra que surgiu no lote da Ônix abriu para mim. Por dentro há uma recepção, igual às das torres.');go('pi1',120,140)})}});
// quem anda ao norte do poço (atrás dele) fica atrás dos postes e do telhado
const POCOS=[[914,332],[480,678],[1098,658]];
window.pocoTopoRural=function(){for(const [x,y] of POCOS)if(x+20>VX0&&x-20<VX1&&y+4>VY0&&y-30<VY1)pocoTopo(x,y)}; // o canteiro desenha depois do poço: refaz o telhado por cima das plantas
window.FRENTE=window.FRENTE||{};
window.FRENTE.rural=function(){for(const [x,y] of POCOS)if(P.y<y&&Math.abs(P.x-x)<30&&P.y>y-40)pocoTopo(x,y)};
// árvores à frente do jogador (base mais abaixo que ele e copa cobrindo o corpo): redesenhadas por cima, como na área residencial
window.arvoresFrenteRural=function(){const ax=P.x,ay=P.y,m=dirigindo?16:6;for(const [x,y,r] of arvFrenteSel(UARV,ax,ay,m))rarv(x,y,r,1)};
// ---- lote da Ônix: colisão e profundidade (o que está na frente do jogador é redesenhado por cima dele) ----
const PITENS=[];
function pItem(base,bb,draw,boxes,clip){PITENS.push({base,bb,draw,clip,boxes:boxes||[]});for(const b of (boxes||[]))USOL.push(b)}
{
  const cx=PROP.cx,dia=()=>daylight()>=.5;
  for(const [tx,ty,r] of [[390,64,10],[418,56,10],[450,50,9],[572,50,10],[604,58,10],[634,66,10],[392,100,9],[420,116,8],[626,98,9],[632,122,8],[452,70,8],[574,66,8]])
    pItem(ty,[tx-r-1,ty-2*r-4,2*r+3,2*r+5],()=>rarv(tx,ty,r,1),[[tx-3,ty-3,6,4]]);
  for(const [x,y,H,sd] of [[402,88,36,1],[612,84,38,3],[440,100,26,2]])pItem(y,[x-14,y-H-6,28,H+8],()=>arvMorta(x,y,H,sd),[[x-4,y-3,8,4]]);
  const iOld0=PITENS.length;
  pItem(101,[cx-38,40,76,68],()=>mausoleu(!dia(),cx),[[cx-34,44,68,57]]);
  pItem(102,[cx-58,60,12,46],()=>cipreste(cx-52,102,38,1),[[cx-55,98,6,5]]);
  pItem(102,[cx+46,58,12,48],()=>cipreste(cx+52,102,40,2),[[cx+49,98,6,5]]);
  pItem(115,[414,96,46,22],()=>estatuaAnjo(418,112),[[417,102,12,12],[431,108,23,8]]);
  pItem(91,[558,76,22,17],()=>bancoP(),[[560,82,18,9]]);
  pItem(116,[cx-44,82,18,36],()=>postePP(cx-36,116,false,false),[[cx-38,112,6,5]]);
  pItem(116,[cx+28,82,22,36],()=>postePP(cx+38,116,true,false),[[cx+36,112,6,5]]);
  for(const [x,y,w,sd] of [[cx-26,118,14,5],[cx+12,118,14,7],[cx-26,106,10,9]])pItem(y+4,[x-1,y-3,w+2,10],()=>arbustoP(x,y,w,sd),[[x,y+1,w,4]]);
  for(const [x,y,c] of [[384,108,'#6a4a2a'],[396,114,'#3a4a6a'],[388,122,'#6a4a2a']])pItem(y+9,[x-1,y-1,12,13],()=>barrilP(x,y,c),[[x,y+1,10,8]]);
  pItem(119,[611,108,24,14],()=>paletesP(612,110),[[612,111,22,8]]);
  pItem(129,[605,121,10,10],()=>cone(606,122,false),[[607,124,5,5]]);
  for(const [mx,my,mk] of PMATO)pItem(my+2,[mx-6,my-10,13,13],()=>mato(mx,my,mk),[[mx-4,my-2,9,4]]);
  pItem(132,[442,106,52,28],()=>guarita(446,100),[[444,108,46,24]]);
  pItem(132,[544,98,66,36],()=>placaP(daylight()<.5),[[546,100,62,32]]);
  pItem(127,[519,92,14,36],()=>cameraP(526,126),[[524,122,4,5]]);
  pItem(133,[494,100,34,36],()=>portaoP(daylight()<.5),[[498,114,5,19],[518,114,5,19]]);
  pItem(129,[486,110,14,22],()=>{if(!noiteProp())guardaPP(493,128)},[]);
  const iOld1=PITENS.length;
  // pirâmide: troca todos os objetos antigos do lote (menos as árvores e a cerca) assim que o selo é encaixado
  let pirOn=0;
  window.piramideSync=function(){
    if(!piramide()||pirOn)return;pirOn=1;
    for(let i=iOld0;i<iOld1;i++){const o=PITENS[i];o.off=1;for(const b of o.boxes){const k=USOL.indexOf(b);if(k>=0)USOL.splice(k,1)}}
    pItem(116,[cx-78,22,168,108],()=>piramideCorpo(!dia()),[[cx-62,98,140,19],[cx-42,52,96,46]]);
  };
  setInterval(()=>{try{piramideSync();if(sc==='rural'&&piramide()&&!P.dead&&NT.maus&&!NT.maus.pir0&&Math.abs(P.x-cx)<120&&P.y<200&&!dlg){NT.maus.pir0=1;lembrar('maus4','Mausoléu da Ônix','Onde ficava o mausoléu agora existe uma pirâmide de pedra negra. Mais ninguém parece vê-la. O guarda sumiu e a casa dele está vazia.');say('Onde ficava o mausoléu agora há uma pirâmide de pedra negra. Ninguém ao redor parece vê-la.',9)}}catch(e){}},400);
  // cercas do lote: a de baixo (altura de 8) e os postes das laterais
  const cf=(o,x,y)=>CERCAS.find(c=>c[0]===o&&c[1]===x&&c[2]===y);
  const cb=cf('h',372,132);if(cb)pItem(133,[370,124,280,10],()=>cercaDraw(cb));
  for(const [x,y] of [[372,44],[648,44]]){const cv=cf('v',x,y);if(cv)for(let k=0;k<=88;k+=8)pItem(y+k+2,[x-2,y+k-4,4,8],()=>cercaDraw(cv))}
}
function propFrente(){
  if(sc!=='rural'||P.dead)return;
  const px=P.x-7,py=P.y-18,pw=14,ph=22;
  if(px>PROP.x+PROP.w+12||px+pw<PROP.x-12||py>PROP.y+PROP.h+14||py+ph<PROP.y-14)return;
  const L=[];
  for(const o of PITENS){
    if(o.off||!(o.base>P.y+.5))continue;
    const b=o.clip||o.bb,x0=Math.max(px,b[0]),y0=Math.max(py,b[1]),x1=Math.min(px+pw,b[0]+b[2]),y1=Math.min(py+ph,b[1]+b[3]);
    if(x1>x0&&y1>y0)L.push([o,x0,y0,x1-x0,y1-y0])
  }
  L.sort((a,b)=>a[0].base-b[0].base);
  for(const [o,x,y,w,h] of L){
    g.save();g.beginPath();g.rect(x,y,w,h);g.clip();SEMSH=true;
    try{o.draw()}finally{SEMSH=false;g.restore()}
  }
}
{const af0=window.arvoresFrenteRural;window.arvoresFrenteRural=function(){af0.apply(this,arguments);propFrente()}}
window.PITENS=PITENS;window.propFrente=propFrente;
window.RURALDBG={chao:()=>CH,sol:()=>SC.rural.sol,lugares:()=>RURAL_ALVOS,chegada:()=>[UPAD[0]+84,UPAD[1]+48]};
// pontos de frente de cada lugar aberto (usados no teste de alcance a pé)
const RURAL_ALVOS=[
 ['agropecuária',166,132],['curral',78,130],['mercadinho',300,134],['armazém',811,132],['pesqueiro',964,132],['doca do lago',1110,100],
 ['fazenda oeste',195,344],['galinheiro',318,300],['celeiro',652,372],['fazenda do riacho',986,338],['ponte do riacho',1120,350],
 ['vila',227,528],['bar',570,530],['posto de saúde',842,532],['igreja',1040,540],
 ['casa grande',364,670],['doca do açude',629,656],['terreno abandonado',988,684]
];
})();
// ================= BAR DO MALUCO · interior =================
// Pé sujo por dentro: balcão de concreto, geladeira velha, TV de jogo, sinuca e mesas de plástico. O Maluco vende direto para a mochila.
SC.barmaluco={w:240,x0:10,x1:230,y0:56,y1:156,sol:[[56,64,128,16],[12,50,30,26],[150,104,74,34],[24,100,46,16],[24,130,46,16],[210,58,16,12],[211,137,18,19]]}; // + jukebox no canto
ABRE.barmaluco=h=>h>=9||h<3;
FECH.barmaluco='O Bar do Maluco está fechado. Abre às 9h e vai até as 3h da manhã.';
OBS.barmaluco=[{x:120,y:74,my:-30,r:34,f(){abrirLoja('maluco')}},{x:128,y:160,f(){go('rural',570,534)}}];
OBS.rural.push({x:570,y:522,my:-24,r:22,f(){entrar('barmaluco',128,148)}});
LOJAR.maluco={nome:'Bar do Maluco',fala:'Fala, freguês! Aqui é bebida gelada e conversa fiada. Fiado só amanhã.',itens:[
  {n:'Cerveja gelada',p:500,k:'cerveja'},
  {n:'Dose de pinga',p:300,k:'pinga'},
  {n:'Vodca barata',p:700,k:'vodca'},
  {n:'Cigarro avulso',p:120,k:'cigarro'}]};
{const goOrig=go;go=function(s,x,y){const r=goOrig.apply(this,arguments);if(s==='barmaluco'&&prim('barmaluco'))say('Bar do Maluco: azulejo encardido, cheiro de cigarro e de ontem. A TV passa o jogo para ninguém.',5);return r}}
function drawBarMalucoInt(){
  // Pé sujo por dentro (só visual): tábuas gastas, papel de parede descascando, espelho trincado, prateleira de garrafas com reflexo,
  // chope e caixa registradora, sinuca com lâmpada verde, dardos, jukebox, TV de tubo, banheiro, porta dos fundos, goteira e fumaça.
  const hs=(a,b)=>rhs(a|0,b|0),t0=typeof t==='number'?t:0,ga=a=>{g.globalAlpha=a},sh=(x,y,w,h,a)=>{ga(a||.3);R('#0a0806',x,y,w,h);ga(1)};
  // ---------- piso de tábuas gastas ----------
  for(let y=50,r=0;y<160;y+=7,r++){const off=(r*23)%34;
    for(let x=-off;x<240;x+=34){const q=hs(x+off*3,y);R(q<.3?'#5a4028':q<.65?'#634630':'#6a4a32',x,y,34,7);R('#3a2818',x,y+6,34,1);R('#3a2818',x,y,1,6);R('#74543a',x+1,y,32,1);
      if(q>.85)R('#4a3420',x+10+Math.floor(q*10),y+3,2,2);else if(q<.1)R('#7a5a3e',x+6,y+3,10,1)}}
  for(const [x,y,w,h] of [[44,92,18,6],[124,116,14,5],[96,140,20,5],[176,78,12,4],[200,148,10,3]]){ga(.45);R('#2a1c10',x,y,w,h);R('#2a1c10',x+2,y-1,w-4,1);ga(1)} // manchas de bebida
  for(let i=0;i<10;i++)R('#4a3420',118+(i%2)*6,96+i*6,3,2); // pegadas até o balcão
  // ---------- parede: papel de parede listrado descascando, lambri, rodapé ----------
  R('#6a5a3a',0,0,240,30);for(let x=0;x<240;x+=8){R('#5e4e32',x,0,3,30);R('#7a6a48',x+5,0,1,30)}
  for(const [px,py,pw,ph] of [[44,4,10,8],[150,14,8,10],[232,2,8,14],[96,22,12,6]]){R('#a8a090',px,py,pw,ph);R('#8a8274',px,py+ph,pw,1);R('#7a6a48',px+pw,py,1,ph);R('#5e4e32',px+1,py+1,2,1)} // reboco aparecendo
  ga(.35);R('#3a4a2a',0,0,20,16);R('#3a4a2a',214,20,26,10);R('#2a2418',120,0,6,12);ga(1); // mofo e escorrido
  R('#4a3420',0,30,240,18);for(let x=0;x<240;x+=12){R('#3a2818',x,30,1,18);R('#5a4028',x+1,30,1,18)}R('#6a4a2e',0,30,240,1);R('#2a1c10',0,46,240,2);R('#1e140c',0,48,240,2);
  // teias de aranha nos cantos
  for(const [cx,d] of [[0,1],[239,-1]]){ga(.5);for(let k=0;k<7;k++)R('#d8d4c8',cx+d*k,0,1,1),R('#d8d4c8',cx,k,1,1),R('#d8d4c8',cx+d*k,7-k,1,1);R('#d8d4c8',cx+d*3,2,1,1);ga(1)}
  // ---------- prateleira com garrafas iluminadas, espelho trincado atrás ----------
  R('#2a1c10',57,3,126,28);R('#3a4a52',58,4,124,26);R('#4a5e68',58,4,124,2); // espelho
  pkLine('#a8c0c8',96,5,104,16);pkLine('#a8c0c8',104,16,100,28);pkLine('#a8c0c8',104,16,114,22);ga(.25);R('#ffffff',62,6,3,20);R('#ffffff',150,6,2,20);ga(1);
  luzS(120,20,78,18,'#ffd890',.24); // luz quente atrás das garrafas
  for(const sy of [14,28]){R('#5a4028',58,sy,124,2);R('#7a5a3a',58,sy,124,1);R('#2a1c10',58,sy+2,124,1)}
  for(let i=0;i<20;i++){const cs=['#6a3a1a','#2a5a2a','#c8a030','#8a2a2a','#4a6a8a','#d8d0b0','#2a2a3a','#7a4a8a'],c=cs[Math.floor(hs(i,91)*8)],hh=5+Math.floor(hs(i,92)*4);
    const bx=60+i*6;R(c,bx,14-hh,4,hh);R(shd(c,1.5),bx,14-hh,1,hh);R(c,bx+1,14-hh-2,2,2);R('#e8e0d0',bx,14-hh+2,4,2);
    const c2=cs[Math.floor(hs(i,93)*8)],h2=4+Math.floor(hs(i,94)*5);if(hs(i,95)>.2){R(c2,bx,28-h2,4,h2);R(shd(c2,1.5),bx,28-h2,1,h2);R(c2,bx+1,28-h2-2,2,2)}}
  // TV de tubo no suporte (jogo passando), quadros tortos, cartazes, relógio e dardos
  R('#1a1a1e',20,6,30,20);R('#3a3a40',21,7,28,18);R('#2a2a30',44,8,4,15);{const f=Math.floor(t0*2)%4;R(['#3a6a3a','#4a8a4a','#3a5a8a','#4a7a4a'][f],23,9,19,13);R('#e8e8e0',32,9,1,13);R('#e8e8e0',27,14,10,1);R(f%2?'#e8c030':'#c03030',25+f*4,15+(f%2)*2,2,2);ga(.15);for(let y=9;y<22;y+=2)R('#000',23,y,19,1);ga(1)}R('#5a5a60',33,26,4,4);R('#2a2a30',31,2,1,5);R('#2a2a30',38,2,1,5);
  R('#5a3a1e',6,12,10,12);R('#c8b890',7,13,8,10);R('#4a6a8a',8,14,6,4);R('#5a8a4a',8,18,6,3);ga(.9);pkLine('#3a2818',6,12,16,12);ga(1); // quadro torto
  R('#e8e4d0',188,4,14,20);R('#c03030',188,4,14,4);for(let k=0;k<4;k++)R('#8a8a80',190,11+k*3,10-(k%2)*3,1); // calendário de oficina
  R('#f0e8c0',206,6,30,13);R('#b8a868',206,18,30,1);R('#c8302a',220,5,2,2);g.font='6px Pixelify Sans,monospace';g.fillStyle='#6a1a1a';g.textAlign='center';g.fillText('FIADO SÓ',221,12,28);g.fillText('AMANHÃ',221,17,28);g.textAlign='left';
  R('#1a1a1e',166,2,12,12);R('#e8e0c0',167,3,10,10);R('#1a1a1e',172,4,1,5);R('#1a1a1e',172,8,3,1); // relógio parado
  {const dx=224,dy=26;R('#2a1c10',dx-1,dy-1,13,13);R('#1a1a1a',dx,dy,11,11);R('#c03030',dx+2,dy+2,7,7);R('#e8e0c0',dx+3,dy+3,5,5);R('#c03030',dx+5,dy+5,1,1);R('#e8c030',dx+7,dy+3,1,2);R('#3a6aa8',dx+3,dy+7,1,2)} // alvo de dardos
  // banheiro (porta na parede do fundo) e porta dos fundos (parede da direita)
  R('#2a1c10',194,24,18,26);R('#6a5a4a',195,25,16,25);R('#7a6a5a',195,25,16,1);R('#5a4a3a',196,27,6,9);R('#5a4a3a',204,27,6,9);R('#c8a85a',208,38,1,2);R('#e8e0d0',199,30,8,4);R('#3a5a8a',200,31,2,2);R('#c03050',204,31,2,2); // plaquinha de banheiro (símbolos)
  R('#2a1c10',230,64,10,30);R('#3a2a1a',231,65,9,28);R('#5a4028',231,65,9,1);R('#8a8e96',232,78,2,3);R('#1a1410',234,66,1,26);ga(.25);R('#c8e0ff',231,92,9,2);ga(1); // porta dos fundos entreaberta
  // ---------- geladeira velha de bebidas (mesmo lugar) ----------
  sh(12,76,30,3);R('#2a2a2a',11,39,32,38);R('#d8d8d2',12,40,30,36);R('#e8e8e2',12,40,30,2);R('#a8a8a2',12,74,30,2);R('#7ab0c0',16,46,22,26);R('#a8d0dc',16,46,22,2);
  for(let r=0;r<3;r++){R('#6a6a64',16,53+r*8,22,1);for(let i=0;i<5;i++){const cs=['#6a3a1a','#2a5a2a','#c8a030','#8a2a2a'];R(cs[(i+r)%4],18+i*4,47+r*8,2,6);R('#e8e0d0',18+i*4,49+r*8,2,1)}}
  R('#8a8a84',39,50,1,12);R('#c42a24',14,41,10,3);R('#e8c030',16,42,6,1);ga(.2);R('#c8f0ff',16,46,22,26);ga(1);R('#3a3a3a',30,44,2,1); // adesivo de cerveja
  // ---------- balcão de madeira com profundidade e tampo gasto (mesmo lugar) ----------
  sh(56,80,130,4,.4);
  R('#2a1c10',55,63,130,18);R('#5a3a22',56,68,128,12);for(let i=0;i<128;i+=8){R('#4a2e1a',56+i,68,1,12);R('#6a4628',57+i,68,1,12)}R('#3a2414',56,78,128,2);
  R('#8a6440',54,62,132,6);R('#a07a50',54,62,132,1);R('#6a4a2c',54,67,132,1);
  for(const [rx,ry] of [[70,64],[100,63],[150,65],[176,63]]){R('#6e5034',rx,ry,4,1);R('#6e5034',rx-1,ry+1,1,1);R('#6e5034',rx+4,ry+1,1,1);R('#6e5034',rx,ry+2,4,1)} // marcas de copo
  R('#7a5a38',120,64,12,1);R('#6a4a2c',160,66,6,1); // riscos de faca
  // torneira de chope, caixa registradora, potes, cinzeiro, radinho
  R('#5a5a60',80,54,3,9);R('#c8c8cc',78,52,7,3);R('#e8e8ec',78,52,7,1);R('#2a2a30',81,58,1,3);R('#c8a030',79,55,5,2);ga(.6);R('#e8c030',84,60,2,2);ga(1);
  R('#3a3a40',140,54,16,9);R('#5a5a60',141,55,14,3);R('#3a6a3a',142,55,8,2);R('#7aaa7a',143,55,2,1);R('#2a2a30',141,59,14,3);for(let k=0;k<4;k++)R('#8a8a8e',142+k*3,60,2,1); // caixa registradora
  R('#d8d4b8',62,56,8,6);R('#8a7a50',62,56,8,1);R('#e0d8a8',63,57,6,4);R('#c8a030',64,58,4,2); // pote de ovo cozido
  R('#c8c8c0',166,58,6,4);R('#7a7a70',166,58,6,1);R('#e8e0d0',167,57,1,1);R('#e8e0d0',170,57,1,2); // cinzeiro cheio
  R('#2a2a2e',176,56,10,6);R('#5a5a60',178,57,6,2);R('#8a8a8e',184,52,1,4); // radinho
  for(const [cx,cy] of [[96,57],[104,58],[160,57]]){R('#c8e0e8',cx,cy,3,4);R('#e8c030',cx,cy+1,3,3);R('#ffffff',cx,cy,3,1)} // copos de pinga e cerveja
  // o Maluco, de regata, atrás do balcão (mesmo lugar)
  sh(114,63,12,2,.4);person(120,62,{h:'#1a1410',s:'#c8966a',b:'#d8d4c8',l:'#3a3a40'});R('#2a1a10',116,52,8,1);R('#3a2a1a',117,50,1,1);R('#3a2a1a',122,50,1,1);R('#e8e0d0',121,60,2,3);R('#6a6a60',120,61,1,3);
  {const lp=Math.sin(t0*.8)>.6;R('#e8e0d0',lp?124:113,55,4,2);R('#c8c0b0',lp?124:113,56,4,1)} // pano de prato no ombro / passando no balcão
  // ---------- banquetas vazias ----------
  for(const sx of [72,98,142,168]){sh(sx-5,96,10,2);R('#c42a24',sx-4,88,8,4);R('#e0443c',sx-4,88,8,1);R('#7a1a14',sx-4,91,8,1);R('#8a8a8e',sx-1,92,2,5);R('#6a6a6e',sx-4,97,8,1)}
  // ---------- sinuca com lâmpada verde (mesmo lugar) ----------
  sh(150,138,76,4,.4);
  R('#2a1408',149,103,76,36);R('#4a2a18',150,104,74,34);R('#6a3a22',150,104,74,2);R('#2a5a3a',156,110,62,22);R('#3a7a4a',156,110,62,2);R('#1a3a24',156,130,62,2);
  ga(.35);R('#1a3a24',178,118,8,5);ga(1);R('#e8e8e0',200,128,1,1); // mancha de cerveja no feltro e um rasgo
  for(const [px0,py0] of [[154,108],[184,108],[216,108],[154,130],[184,130],[216,130]])R('#0a0a0a',px0,py0,4,4);
  R('#e8e8e0',172,120,3,3);R('#c8302a',196,118,3,3);R('#e8c030',200,122,3,3);R('#2a2a2a',204,117,3,3);R('#2a4a9a',192,124,3,3);R('#6a2a8a',208,126,3,3);
  R('#6a4a2a',150,104,3,34);R('#6a4a2a',221,104,3,34);R('#8a6a3a',152,106,70,1);
  R('#c8a050',160,121,20,1);R('#3a2a1a',159,121,2,1); // taco em cima da mesa
  R('#7a5230',226,86,2,26);R('#7a5230',229,88,2,24);R('#e8e0c0',226,86,2,1); // tacos encostados
  // jukebox no canto de baixo à direita
  sh(212,155,18,2);R('#2a1408',211,137,18,19);R('#6a2a1a',212,138,16,17);
  {const c=['#ff6a4a','#ffc040','#6aff8a','#4ac8ff'][Math.floor(t0*3)%4];R(c,213,139,14,2);R('#e8c030',214,142,12,5);R('#3a2a1a',215,143,10,3);for(let k=0;k<5;k++)R(k%2?'#c8a030':'#8a6a20',215+k*2,148,1,5);luzS(220,147,28,28,c,.38)}
  // ---------- mesas de plástico (mesmo lugar) ----------
  for(const [mx,my,k] of [[46,108,'r'],[46,138,'w']]){
    const c=k==='r'?'#c42a24':'#ecece6',cl=k==='r'?'#e0443c':'#fafaf4';
    sh(mx-20,my+10,40,3);
    R('#d8d8d4',mx-12,my+7,1,6);R('#d8d8d4',mx+11,my+7,1,6);
    R(c,mx-14,my-2,28,10);R(cl,mx-14,my-2,28,1);R('#00000030',mx-14,my+7,28,1);
  }
  // mesa de cima: baralho largado
  R('#e8e0d0',40,104,4,5);R('#c03030',41,105,1,1);R('#e8e0d0',48,105,4,5);R('#2a2a2a',49,106,1,1);R('#e8e0d0',44,108,3,2); // cartas
  R('#5a3a1a',34,101,2,6);R('#2a6a3a',56,101,2,6);R('#e8e0b0',54,106,3,3);R('#8a8a8a',39,109,3,1);
  R('#5a3a1a',52,131,6,2);R('#5a3a1a',58,131,1,1);ga(.5);R('#4a3420',54,133,8,2);ga(1); // garrafa tombada e derramada
  R('#c42a24',68,146,9,5);R('#7a1a14',68,150,9,1);R('#d8d8d4',70,143,1,3);R('#d8d8d4',75,143,1,3);R('#c42a24',73,141,5,3); // cadeira tombada
  // ---------- balde da goteira e esfregão (mesmo lugar) ----------
  sh(210,70,16,3);R('#c8a020',212,62,10,8);R('#e8c030',212,62,10,1);R('#4a4a50',213,63,8,2);R('#5a7a9a',214,63,6,1);R('#8a6a3a',222,50,1,16);R('#c8c8c0',218,48,9,3);
  {const ph=(t0*.9)%1;if(ph<.8)R('#9ac0d8',216,Math.round(ph*72)-6,1,2);else{R('#c8e0f0',214,62,6,1)}}
  ga(.3);R('#2a2418',214,0,6,4);ga(1);
  // ---------- porta de saída (parede de baixo) ----------
  R('#3a2818',0,160,240,16);R('#2a1c10',0,160,240,2);R('#4a3420',0,162,240,1);
  R('#2a1c10',110,157,36,19);R('#5a4a3a',112,159,32,17);R('#7a6a52',112,159,32,1);R('#9ac8d8',116,162,10,11);R('#9ac8d8',130,162,10,11);R('#e8f4ff',116,162,10,1);R('#e8f4ff',130,162,10,1);R('#2a1c10',127,159,2,17);R('#c8a85a',140,169,2,3);
  R('#6a2a22',106,148,44,9);R('#8a4a3a',108,150,40,1);R('#8a4a3a',108,154,40,1);
  // sujeira: bitucas, tampinhas e cacos
  for(let i=0;i<46;i++)R(i%3?'#e8e0d0':i%2?'#c8a030':'#6a6a6e',8+Math.floor(hs(i,61)*224),52+Math.floor(hs(i,62)*104),1,1);
  barNpcInt();
  // ---------- iluminação em camadas ----------
  const on=Math.floor(t0*7)%23!==0;
  R('#2a2a2a',120,0,1,4);R('#3a3a3a',117,4,7,2);R(on?'#ffe9a0':'#8a7a50',119,6,3,2); // lâmpada sobre o balcão
  R('#1a1a1a',187,0,1,94);R('#2a5a3a',178,94,20,4);R('#3a7a4a',178,94,20,1);R('#e8ffe0',184,98,8,1); // pendente verde da sinuca
  R('#2a2a2a',46,0,1,90);R('#8a2a24',42,90,9,3);R('#ff8a6a',45,93,3,1); // lâmpada vermelha sobre as mesas
  luzS(120,44,96,64,'#ffd890',on?.36:.2);luzS(120,10,22,18,'#fff4d0',on?.55:.2); // lâmpada do balcão
  luzS(187,122,66,40,'#8affa8',.3);luzS(187,97,18,10,'#e8ffe0',.45); // pendente verde sobre a sinuca
  luzS(46,104,50,42,'#ff6a4a',.26);luzS(46,91,11,8,'#ffb090',.4); // lâmpada vermelha sobre as mesas
  luzS(35,32,32,22,'#7aff9a',.14); // brilho da TV
  // fumaça de cigarro subindo das mesas e do balcão
  for(let i=0;i<6;i++){const ph=(t0*.12+i*.17)%1,sx=[30,68,98,168,40,120][i];ga((1-ph)*.18);R('#c8c4bc',sx+Math.round(Math.sin(t0*.8+i)*4+ph*10),100-Math.round(ph*60)-(i>3?20:0),6+Math.round(ph*8),2);ga(1)}
  ga(.08);for(let i=0;i<5;i++)R('#c8c4bc',Math.round((t0*4+i*61)%280)-30,40+i*14,40,4);ga(1); // névoa no teto
  {const vg=g.createRadialGradient(120,106,60,120,106,150);vg.addColorStop(0,'rgba(8,4,2,0)');vg.addColorStop(1,'rgba(8,4,2,.5)');g.fillStyle=vg;g.fillRect(0,0,240,176)} // cantos mais escuros
}
window.SUBDRAW.barmaluco=drawBarMalucoInt;
// fregueses do interior (de verdade): baralho, mesa e sinuca
const BARNPCI=[
 {x:26,y:112,n:'Tonho',c:{h:'#3a2a1a',s:'#c9a07a',b:'#8a3a30',l:'#2a2a30'},f:['Truco é jogo de blefe. Bebida também, só que o blefe é contra você mesmo.','Quer sentar? Só com dinheiro no bolso e cabeça no lugar.']},
 {x:66,y:112,n:'Alcides',c:{h:'#8a8a84',s:'#b8946a',b:'#3a4a6a',l:'#2a2a30'},f:['Jogo aqui há trinta anos. O Maluco anota tudo no caderno, até o que eu não lembro de ter bebido.','Meu pai morreu na cadeira em que eu sento. Mesmo copo, mesmo bar.']},
 {x:26,y:145,n:'Bino',c:{h:'#4a3a2a',s:'#c9a07a',b:'#4a3a5a',l:'#2a2a30'},f:['Só mais uma e eu vou embora... É o que eu falei ontem também.','Cedo eu cheguei. Cedo de ontem.']},
 {x:176,y:101,n:'Careca',sinuca:true,c:{h:'#1a1410',s:'#b8946a',b:'#5a3a2a',l:'#2a2a30'},f:['Aposto uma rodada: se eu errar essa, eu pago.','Sinuca é igual a vida: você mira numa coisa e acerta outra.']},
 {x:186,y:148,n:'Rosa',sinuca:true,c:{h:'#5a2a1a',s:'#d0a078',b:'#2a6a6a',l:'#2a2a30'},f:['Perdi três rodadas para o Careca. Hoje ele não escapa.','Se for jogar, joga sóbrio. Mão trêmula não acerta bola.']}
];
function barNpcInt(){
  const hs=(a,b)=>rhs(a|0,b|0),t0=typeof t==='number'?t:0;
  for(const q of BARNPCI){
    R('#0a0806',q.x-6,q.y,12,2);
    person(q.x,q.y,Object.assign({k:q.x+','+q.y},q.c),Math.floor(t0*1.2+q.x)%2);
  }
  // taco do Careca (mira a bola branca) e da Rosa
  for(let k=0;k<12;k++){R('#c8a050',178+k,103+Math.floor(k*.9),1,1)}R('#3a2a1a',177,102,2,1);
  for(let k=0;k<10;k++){R('#c8a050',190+k,146-Math.floor(k*.8),1,1)}R('#3a2a1a',189,147,2,1);
  // copos nas mesas dos jogadores
  R('#e8c030',42,111,2,3);R('#ffffff',42,111,2,1);R('#e8c030',49,113,2,3);R('#ffffff',49,113,2,1);
  R('#2a6a3a',214,100,2,5);R('#e8d8a0',214,102,2,1);
}
for(const q of BARNPCI)SC.barmaluco.sol.push([q.x-5,q.y-3,10,5]);
for(const q of BARNPCI)OBS.barmaluco.push({x:q.x,y:q.y,my:-24,r:18,f(){falaFreg(q)}});
for(const q of BARNPCE)OBS.rural.push({x:q.x,y:q.y,my:-24,r:18,hide:()=>!barAberto(),f(){falaFreg(q)}});
window.falaFreg=falaFreg;
function falaFreg(q,direto){
  if(dlg||P.dead)return;
  if(q.sinuca&&!direto&&window.sinucaAbrir)return window.sinucaAbrir(q);
  const beb=typeof notaBebado==='function'&&notaBebado();
  const L=beb&&Math.random()<.5?['Olha o seu estado. Eu já passei por isso, e o fundo do copo não ajuda ninguém.','Amigo, bebe uma água. Eu pago. Cuida de você.']:q.f;
  talk([[q.n,L[Math.floor(Math.random()*L.length)]]]);
}

// ================= POSTO DE SAÚDE (rural) · interior =================
// Posto precário: uma enfermeira, curativo de graça uma vez por dia e conversa sem julgamento.
SC.saudeR={w:240,x0:10,x1:230,y0:56,y1:156,sol:[[60,64,120,14],[12,50,28,26],[14,98,16,50],[186,96,44,38],[142,112,14,14],[200,58,28,12],[212,136,14,14]]};
ABRE.saudeR=h=>h>=7&&h<17;
FECH.saudeR='O posto de saúde está fechado. Atende das 7h às 17h.';
OBS.saudeR=[{x:120,y:74,my:-30,r:34,f(){enfermeira()}},{x:128,y:160,f(){go('rural',842,534)}}];
OBS.rural.push({x:842,y:524,my:-24,r:22,f(){entrar('saudeR',128,148)}});
{const goOrig2=go;go=function(s,x,y){const r=goOrig2.apply(this,arguments);if(s==='saudeR'&&prim('saudeR'))say('Posto de saúde da roça: cheiro de álcool e de mofo, ventilador rangendo e três cadeiras de plástico na espera.',5);return r}}
LOJAR.saudeR={nome:'Farmácia do Posto',fala:'É remédio do posto, preço de governo: mais barato que na farmácia da cidade.',itens:[
  {n:'Curabem (+20 de vida)',p:350,k:'curativo'},
  {n:'Sanavit Forte (vida toda)',p:1800,k:'cura'},
  {n:'Dormix (melatonina)',p:900,k:'mela'},
  {n:'Etanol Chama Viva (limpeza)',p:450,k:'alcool'}]};
function enfermeira(){
  if(dlg||P.dead)return;
  const d=day(),N='Enfermeira Dalva',primeira=!NT.enfVis;
  NT.enfN=(NT.enfN||0);
  if(!primeira&&NT.enfDia===d)return talk([[N,'Hoje já cuidei de você, meu bem. Volta amanhã, e se piorar volta antes.'],[N,'Se precisar de remédio, tenho um pouco aqui no armário.']],()=>abrirLoja('saudeR'));
  const L=[];
  if(primeira){
    NT.enfVis=1;
    lembrar('enf1',N,'Posto de saúde da área rural: a enfermeira Dalva faz curativo de graça, uma vez por dia. O doutor só aparece às quartas.');
    L.push([N,'Bom dia! Aqui é o posto. Sou a Dalva, atendo tudo que dá: pressão, curativo, febre.'],[N,'Doutor mesmo só vem às quartas, e quando o carro dele não quebra.'],['Você','Eu só... queria ver se tinha alguém.'],[N,'Tem sim. A porta aqui não fecha pra ninguém.']);
  }
  const machucado=P.V<100;
  NT.enfDia=d;NT.enfN++;
  const beb=(typeof notaBebado==='function')&&notaBebado();
  if(beb)L.push([N,'Você tá cheirando a bebida, hein. Não vou te passar sermão: senta que eu olho esse corpo.']);
  else if(!primeira)L.push([N,NT.enfN%2?'Chegou na hora. O que tá doendo?':'Olha quem voltou. Vamos ver como você tá.']);
  if(machucado){L.push([N,'Isso aqui merece um curativo. Fica quieto que não dói... muito.']);L.push([N,'Pronto. De graça, é o governo que paga.'])}
  else L.push([N,'Pressão boa, cor boa. Dessa vez não tem o que remendar.']);
  const dicas=['Cachaça no estômago vazio derruba mais rápido. Come alguma coisa antes, nem que seja pão.','Quando a mão começa a tremer de manhã, o corpo já tá pedindo ajuda. Não é frescura.','Se quiser conversar sobre isso, aqui eu escuto. Sem pressa e sem conta.','O fígado aguenta muito, mas não aguenta pra sempre. Eu já vi gente nova demais passar mal por isso.'];
  L.push([N,dicas[(NT.enfN-1)%dicas.length]]);
  L.push([N,'E se precisar de remédio, tenho no armário, preço de posto.']);
  talk(L,()=>{if(machucado){curar(FARM.cura);say('A Dalva faz o curativo. A dor diminui.',4)}abrirLoja('saudeR')});
}
function drawSaudeRInt(){
  const t0=typeof t==='number'?t:0,hs=(a,b)=>rhs(a|0,b|0);
  // piso de linóleo verde e branco, velho e riscado
  for(let y=0;y<176;y+=12)for(let x=0;x<240;x+=12){R(((x+y)/12)%2?'#a8b8a0':'#c8d0c0',x,y,12,12);R('#8a9a82',x,y+11,12,1);R('#8a9a82',x+11,y,1,12)}
  for(let i=0;i<26;i++)R(hs(i,71)>.5?'#8a9482':'#d4d8cc',(i*47)%228+4,50+(i*29)%118,3+(i%4),1);
  for(const [x,y,w,h] of [[98,104,18,5],[170,142,22,4],[54,150,14,4]]){R('#8a8a76',x,y,w,h)}
  R('#6a7a66',112,148,5,3);
  // parede verde-água descascando, azulejo branco encardido embaixo
  R('#a8c0b0',0,0,240,28);R('#98b0a0',0,0,240,2);for(let i=0;i<20;i++)R(hs(i,81)>.5?'#b8cdbe':'#88a090',(i*37)%230,2+(i*11)%24,5+(i%5),2);
  R('#dcdcd2',0,28,240,20);for(let x=0;x<240;x+=10)R('#b0b0a4',x,28,1,20);for(let y=28;y<48;y+=10)R('#b0b0a4',0,y,240,1);
  for(let i=0;i<12;i++)R('#a0a090',(i*53)%230,30+(i*7)%16,2,3+(i%3));R('#5a6a4a',0,44,24,3);R('#5a6a4a',212,44,28,2);
  R('#7a7a70',0,48,240,2);R('#5a5a50',0,50,240,1);
  // janela à esquerda com cortina de pano, relógio, cruz vermelha pintada e cartazes
  R('#6a6a62',14,6,34,22);R('#bcd8e8',15,7,32,20);R('#6a6a62',30,7,2,20);R('#6a6a62',15,16,32,1);R('#e8e4d0',15,7,8,20);R('#d8d0b0',15,7,3,20);
  R('#6a6a62',96,10,14,14);R('#f2efe6',97,11,12,12);R('#2a2a2a',103,12,1,5);R('#2a2a2a',103,16,4,1);
  R('#c02a2a',118,6,4,14);R('#c02a2a',113,11,14,4);R('#8a1a1a',119,20,1,3);R('#8a1a1a',114,15,1,3);
  R('#e8dca0',132,6,16,20);R('#c8b868',132,6,16,2);R('#7aa0c8',136,12,8,3);R('#c02a2a',139,14,2,8);R('#6a6a50',134,24,12,1);
  R('#e8e4d0',154,8,14,14);R('#7aa0c8',156,10,10,5);R('#c8c8b8',156,17,10,1);R('#c8c8b8',156,19,7,1);
  // armário de remédios com porta de vidro à direita
  R('#00000030',190,32,38,2);R('#d8d8d0',190,4,38,28);R('#a8a8a0',190,4,38,2);R('#7aa0b0',193,8,32,20);
  for(let r=0;r<3;r++){R('#8a8a84',193,15+r*7,32,1);for(let i=0;i<7;i++){R(['#e8e0c0','#c8d8e0','#d8a8a8','#e8c8a0'][(i+r)%4],195+i*4,9+r*7,3,5)}}
  R('#6a6a64',208,8,1,20);
  // geladeira de vacinas velha, com fita de isolante no puxador
  R('#00000030',12,76,30,3);R('#e8e8e2',12,40,28,36);R('#f4f4ee',12,40,28,2);R('#b8b8b0',12,74,28,2);R('#8a8a84',37,48,1,14);R('#2a2a2a',37,56,1,3);R('#c8b020',36,52,3,1);R('#a8a8a0',14,60,24,1);R('#c02a2a',16,44,6,5);
  // balcão de atendimento (laminado azul-acinzentado, remendado) com a enfermeira atrás
  R('#00000040',60,80,120,3);R('#6a7a8a',60,66,120,14);R('#7a8a9a',60,66,120,2);R('#4a5a6a',60,78,120,2);
  for(let i=0;i<120;i+=15)R('#5a6a7a',62+i,70,1,8);R('#8a7a5a',100,74,12,4);R('#a89a7a',140,72,6,6);
  R('#e8e4d0',58,62,124,4);R('#fcfaf0',58,62,124,1);R('#a8a498',58,66,124,1);
  R('#2a2a30',68,52,12,10);R('#4a4a54',69,53,10,6);R('#1a3a2a',70,54,8,4);R('#6a6a70',72,62,4,1); // monitor de tubo
  R('#e8e0d0',150,58,10,4);R('#c8c0b0',150,58,10,1);R('#3a5aa8',166,56,8,6);R('#5a7ac8',166,56,8,1); // fichas e carimbo
  R('#00000040',114,63,12,2);person(120,62,{h:'#3a2a1a',s:'#d9a87a',b:'#f2f2ee',l:'#e8e8e4'});R('#c02a2a',121,53,3,1);R('#c02a2a',122,52,1,3);R('#f2f2ee',116,49,8,3);R('#e8e4d0',117,49,6,1);
  // cadeiras de plástico da espera (esquerda)
  for(const cy of [100,118,136]){R('#00000030',14,cy+9,16,2);R('#ecece6',16,cy,14,8);R('#ffffff',16,cy,14,1);R('#c8c8c0',16,cy+7,14,1);R('#ecece6',12,cy-3,4,12);R('#c8c8c0',12,cy+7,4,1)}
  // maca com lençol, cortina de trilho e balança
  R('#6a7a8a',186,82,48,2);for(let i=0;i<48;i+=4){R(i%8?'#b8c8d8':'#a8b8c8',186+i,84,4,14);R('#8a9aa8',186+i,96,4,2)} // cortina
  R('#00000040',188,134,40,3);R('#8a8a8e',188,102,40,30);R('#a8a8ac',188,102,40,2);R('#f2efe6',190,106,36,22);R('#ffffff',190,106,36,3);R('#d8d4c4',190,126,36,2);R('#c8c4b4',194,112,8,6);R('#d8a8a8',212,114,10,2);
  R('#5a5a5e',190,132,3,4);R('#5a5a5e',223,132,3,4);
  R('#00000030',142,126,18,3);R('#5a5a5e',142,112,14,3);R('#8a8a8e',142,115,14,10);R('#f2efe6',144,117,10,4);R('#2a2a2a',148,118,2,1);R('#c02a2a',150,118,1,1);R('#5a5a5e',142,125,14,2);R('#aaaaae',148,98,2,14);R('#aaaaae',144,98,10,2);
  // ventilador de parede girando devagar, samambaia, lixeira
  {const a=t0*8,bx=170,by=22;R('#6a6a6e',bx-1,by+4,3,6);R('#4a4a4e',bx-3,by+2,7,3);for(let k=0;k<4;k++){const an=a+k*Math.PI/2;R('#a8a8b0',bx+Math.round(Math.cos(an)*5),by+Math.round(Math.sin(an)*5),2,2);R('#8a8a90',bx+Math.round(Math.cos(an)*3),by+Math.round(Math.sin(an)*3),2,2)}}
  R('#00000030',212,148,16,3);R('#8a4a38',214,142,12,8);R('#3a8a4a',212,132,4,10);R('#5aaa5a',216,130,4,12);R('#3a8a4a',221,133,3,9);R('#5aaa5a',224,136,3,6);
  R('#6a6a70',201,60,8,9);R('#4a4a50',201,60,8,2);R('#e8e4d0',203,61,4,1);
  // porta de saída (parede de baixo) e tapete
  R('#6a6a60',0,160,240,16);R('#3a3a34',0,160,240,2);
  R('#3a3a34',110,157,36,19);R('#4a6a98',112,159,32,17);R('#6a8ab8',112,159,32,1);R('#9ac8d8',116,162,10,11);R('#9ac8d8',130,162,10,11);R('#e8f4ff',116,162,10,1);R('#e8f4ff',130,162,10,1);R('#3a3a34',127,159,2,17);R('#c8a85a',140,169,2,3);
  R('#5a6a5a',106,148,44,9);R('#7a8a7a',108,150,40,1);R('#7a8a7a',108,154,40,1);
  for(let i=0;i<30;i++)R(i%3?'#e8e0d0':'#b8b8b0',8+Math.floor(hs(i,61)*224),52+Math.floor(hs(i,62)*104),1,1);
}
window.SUBDRAW.saudeR=drawSaudeRInt;

// ================= IGREJINHA DA ROÇA (rural) · interior e o padre do interior =================
// Capela simples. O padre tem as mesmas conversas do padre do centro (honra, reputação, bênção, semanas diferentes), mas fala como gente da roça e não dá o terço.
SC.igrejaR={w:240,x0:10,x1:230,y0:56,y1:156,sol:[[28,86,70,8],[142,86,70,8],[28,108,70,8],[142,108,70,8],[28,130,70,8],[142,130,70,8],[110,68,20,10],[22,52,26,16],[204,100,6,8],[12,140,18,12]]};
ABRE.igrejaR=h=>h>=6&&h<20;
FECH.igrejaR='A igrejinha está fechada. Abre todos os dias, das 6h às 20h.';
OBS.igrejaR=[{x:120,y:74,my:-30,r:30,f(){padreRural()}},{x:128,y:160,f(){go('rural',1042,540)}}];
OBS.rural.push({x:1042,y:528,my:-24,r:22,f(){if(window.missaPerguntaR&&aberto('igrejaR')&&missaPerguntaR())return;entrar('igrejaR',128,148)}});
{const goOrig3=go;go=function(s,x,y){const r=goOrig3.apply(this,arguments);if(s==='igrejaR'&&prim('igrejaR'))say('Capelinha de roça: cheiro de cera e de madeira velha, bandeirinhas no teto e uma corda que dá no sino.',5);return r}}
var PADRU=false;
const missaRural=()=>{const d=diaSemana(),h=hora();return (d===0&&h>=8&&h<9.5)||(d===6&&h>=17&&h<18.5)};
function padreRural(){
  if(dlg||P.dead)return;PADRU=true;
  if(missaRural())return talk([['Padre Tomé','Shh... é hora da missa, meu filho. Pode sentar no fundo.'],['Padre Tomé','Depois a gente prosa.']]);
  bagMode='padre';bagOpen=true;$('bag').hidden=false;ui=true;renderPadre();
}
{const rp0=padre;padre=function(){PADRU=false;return rp0.apply(this,arguments)}}
{const rr0=renderPadre;renderPadre=function(){return PADRU?renderPadreRu():rr0.apply(this,arguments)}}
function renderPadreRu(){
  const tb=(j,txt,k)=>{const ok=padLivre('r_'+k);return '<button class="b" data-j="'+j+'"'+(ok?'':' disabled style="opacity:.45"')+'>'+txt+(ok?'':' (já prosamos)')+'</button>'};
  $('bag').innerHTML='<div class="it"><b>Padre Tomé</b><span>Entra, meu filho, que a porta é só encostada. O que pesa hoje?</span></div>'+
   '<div class="it">'+tb('pdbeb','Estou bebendo demais','beb')+tb('pdvic','Não consigo parar','vic')+tb('pdfam','Saudade de casa','fam')+'</div>'+
   '<div class="it">'+tb('pdcon','Quero tirar um peso','con')+tb('pdfe','Preciso de esperança','fe')+tb('pdgra','Prosear de coisa boa','grat')+tb('pdmed','As noites estão difíceis','med')+'</div>'+
   '<div class="it"><button class="b" data-j="pdben">Quero uma bênção</button><button class="b" data-j="pdmis">Horário da missa</button><button class="b" data-j="pdemp">Procuro serviço</button></div>'+
   (atropelou&&padLivre('atrop')?'<div class="it"><button class="b" data-j="pdatr">Tenho um peso: o atropelamento</button></div>':'')+
   '<div class="it"><button class="b" data-j="pdrum">O que andam falando?</button><button class="b" data-x="1">Já vou indo</button></div>';
}
// conversas: 4 versões por assunto (uma por semana). [fala do padre, [[rótulo, fala do jogador, resposta], ...]]
const PADR_D={
 beb:[
  [['Pode falar, meu filho. Na roça a cachaça tem mais amigo que gente.','O que a garrafa tem te dado, ultimamente?'],[['Companhia','Companhia. Em casa não tem ninguém.',['Companhia emprestada, meu filho. Cobra juro alto.','Venha prosear aqui. O banco é de graça e o café é do bom.']],['Sossego','Sossego. Ela cala a cabeça.',['Cala a cabeça e abre a cova, devagarzinho.','Sossego de verdade não vem com ressaca no dia seguinte.']],['Nada, é costume','Nada. É só costume.',['Costume é capim que cobre a trilha. A gente só vê quando tenta voltar.']]]],
  [['Voltou! Bom sinal. Como foi a semana com a garrafa?'],[['Pesada','Pesada. Bebi além da conta.',['Quem reconhece o peso já achou a porteira.']],['Bebi menos','Consegui beber menos.',['Menos já é muito. Planta-se devagar, colhe-se firme.']],['Do mesmo jeito','Do mesmo jeito.',['Do mesmo jeito cansa. Um dia a gente enjoa de si mesmo, e é aí que muda.']]]],
  [['Bebida é cerca mal feita: parece que protege e deixa o mato entrar.','Que mato entrou na sua vida?'],[['Dívida','Dívida.',['Dívida de bar se paga com dinheiro. Dívida de saúde se paga com tempo. Comece pela segunda.']],['Solidão','Solidão.',['A solidão da roça é grande, filho. Mas a capela é pequena e cabe você.']],['Briga','Briga com gente que eu gosto.',['Briga de bêbado a gente conserta sóbrio. Vai lá, de manhã, com a cara limpa.']]]],
  [['Conheci um homem que trocou a plantação por um copo. Diz que foi a troca mais cara da vida.','Já parou pra contar o que você trocou?'],[['Muita coisa','Muita coisa, padre.',['Contar dói, mas o que se conta já não manda sozinho.']],['Quase nada','Acho que quase nada.',['Então ainda dá tempo de não trocar. A porteira está aberta.']],['Prefiro não contar','Prefiro não contar.',['Respeito. Quando quiser, a conta eu não cobro.']]]]],
 vic:[
  [['Dizer que é vício já é arrancar a primeira estaca.','Qual é a corda que mais aperta em você?'],[['A vontade de manhã','A vontade que me acorda de manhã.',['Manhã é a hora mais honesta do vício. Se ela te acorda, ainda manda em você.','Mas é também a melhor hora de dizer: hoje não.']],['A tremedeira','A tremedeira das mãos.',['O corpo reclama porque se acostumou. Segura uma caneca de café morno que ajuda.']],['Não sei parar','Eu não sei como parar.',['Ninguém sabe de primeira, filho. Aprende-se andando, e acompanhado.']]]],
  [['Vício é erva daninha. Quanto mais se rega, mais cresce.','Você está regando hoje, ou deixando secar?'],[['Regando','Estou regando, padre.',['Sinceridade! Já vale uma semente nova. Amanhã seque um pouquinho.']],['Tentando secar','Estou tentando secar.',['Aguente a seca. A erva morre sem água, mas dá trabalho.']],['Nem sei','Nem sei mais.',['Quando não se sabe, olhe a mão ao acordar. Ela fala antes da boca.']]]],
  [['Sabe o que não é vício? Chegar aqui pedindo ajuda.','O que te trouxe até a capela hoje?'],[['Cansaço','Cansaço de mim.',['Cansaço é oração sem palavra. Descanse aqui, que ninguém cobra.']],['Medo','Medo do que posso virar.',['Medo é lanterna: mostra o buraco antes da queda. Use.']],['Curiosidade','Pura curiosidade.',['Curiosidade também é porta. Já está entreaberta.']]]],
  [['Uma vez um velho me disse: vício é fome que a comida não mata.','Qual fome você tem?'],[['De sentir paz','De sentir paz.',['Paz vem em dose pequena: um pôr do sol, um prato quente, uma prosa.']],['De sumir','De sumir por um tempo.',['Quem quer sumir quase sempre quer ser achado. Eu estou aqui.']],['De comer mesmo','De comer. Só isso.',['Então come antes de beber, filho. Só isso já ajuda.']]]]],
 fam:[
  [['Família na roça é como pé de árvore: de longe parece só, mas a raiz se abraça.','Quem é a sua raiz?'],[['Meus pais','Meus pais.',['Pais guardam a gente na lembrança, mesmo quando a gente não visita.','Um dia a porta deles volta a ser o seu caminho.']],['Alguém que perdi','Alguém que eu perdi.',['O luto não tem prazo. Quem se foi vai ficando nas coisas pequenas.','Chorar também é rezar, meu filho.']],['Ninguém','Ninguém.',['Ninguém é muito. Mas todo mundo já foi alguém pra alguém. Começa por quem dá bom-dia.']]]],
  [['A gente carrega a família até quando ela nos esquece.','Tem alguém que você gostaria de procurar?'],[['Um irmão','Um irmão.',['Irmão é cerca de mesma estaca: pode envergar, mas não solta.']],['Um filho','Um filho.',['Filho perdoa mais rápido do que a gente imagina. Só precisa da primeira palavra.']],['Ninguém','Ninguém mais.',['Ninguém mais... ainda tem a mim e ao pessoal da capela. É um começo.']]]],
  [['Casa vazia faz barulho de panela, de vento, de saudade.','Como está a sua casa?'],[['Quieta demais','Quieta demais.',['Ligue um radinho baixo. O silêncio não pode ter a última palavra.']],['Cheia de lembrança','Cheia de lembrança.',['Lembrança boa é lenha pro inverno. Guarde com carinho.']],['Prefiro assim','Prefiro assim. Ninguém me cobra.',['Entendo. Mas cuidado: quem ninguém cobra, ninguém procura.']]]],
  [['Já escreveu uma carta pra quem não vê há tempo?','Pra quem seria a sua?'],[['Minha mãe','Minha mãe.',['Mãe lê o que a gente não escreve. A sua já sabe.']],['Meu pai','Meu pai.',['Pai é mais frágil do que finge. Escreve sem raiva, depois decide se manda.']],['Mim mesmo','Eu mesmo, de antes.',['Que carta bonita! Diga a ele que o caminho de volta existe.']]]]],
 con:[
  [['Diga, meu filho. Aqui só tem Deus e este pecador velho escutando.'],[['Bebi demais','Bebi mais do que devia. De novo.',['Reconhecer já é um passo. Bebe água e come alguma coisa.']],['Peguei o que não era meu','Peguei o que não era meu.',['Deus perdoa. O que der pra devolver, devolva.']],['Fui injusto','Fui injusto com quem não merecia.',['Reconhecer é metade. A outra metade é ir lá e dizer, sem fugir.']]]],
  [['Sou todo ouvidos, meu filho. Sem pressa, sem juízo.'],[['Menti','Menti pra quem confia em mim.',['Mentira é poço que vai ficando fundo. Parar de cavar já é redenção.']],['Briguei','Briguei feio com alguém.',['Quem pede desculpa primeiro não perde: ganha paz.']],['Fugi','Fugi de uma responsabilidade.',['Todo mundo foge uma vez. Voltar é o que importa.']]]],
  [['A confissão é como limpar a roça: tira o que atrapalha pra deixar crescer. O que quer tirar?'],[['Inveja','Inveja de quem tem vida normal.',['Inveja é desejo de uma vida que ainda se pode construir. Use como mapa.']],['Raiva','Muita raiva guardada.',['Raiva é dor vestida de armadura. Tire a armadura aos poucos aqui.']],['Desânimo','Desânimo com tudo.',['Desânimo também se confessa. Eu recebo.']]]],
  [['Tem coisa que a gente carrega nas costas e podia largar na porteira.','O que quer largar hoje?'],[['O passado','O passado.',['O passado pesa porque a gente o carrega nas costas e não nas mãos. Dê um passo à frente.']],['O orgulho','O orgulho.',['Largue-o primeiro. Pesa mais do que parece e rende menos do que promete.']],['A culpa','A culpa.',['Culpa que ensina é boa professora. A que só pesa, deixe aqui.']]]]],
 fe:[
  [['Fé não é certeza, meu filho. É dar o próximo passo com a luz que se tem.'],[['Não sei se acredito','Não sei se eu acredito.',['Dúvida é fé que ainda faz pergunta. Pode fazer as suas aqui.']],['Perdi a esperança','Perdi a esperança.',['A esperança é teimosa: mesmo enterrada, brota. Só não a arranque.']],['Rezar adianta?','Rezar adianta alguma coisa?',['Rezar nem sempre muda o mundo. Muda quem reza. Já é bastante.']]]],
  [['Fé é planta que gosta de manhã. Que manhãs você teve?'],[['Poucas','Poucas manhãs boas.',['Então vamos regar essas poucas. Elas aguentam mais do que você pensa.']],['Nenhuma','Nenhuma.',['Mesmo noite longa termina. Chegue acordado na manhã.']],['Algumas','Algumas, sim.',['Ótimo. Guarde-as como lanterna.']]]],
  [['Tem dia que Deus parece longe. Em outros a gente só está de costas.','Como está hoje?'],[['Longe','Longe, padre.',['Distância não é abandono. É só estrada. Ele espera no meio e no fim.']],['De costas','Acho que estou de costas.',['Virar custa um passo. Um só. Tente quando estiver pronto.']],['Perto','Perto. Hoje eu senti.',['Então agradeça. Dia assim a gente guarda no bolso.']]]],
  [['A esperança gosta de gente teimosa. Você é teimoso?'],[['Sou','Sou muito teimoso.',['Excelente! Aponte essa teimosia pro que presta.']],['Já fui','Já fui. Cansei.',['Cansaço é descanso pedindo licença. Descanse e retome.']],['Não sei','Não sei se tenho essa força.',['Todo mundo tem um tanto escondido. Só aparece quando precisa.']]]]],
 grat:[
  [['Vamos prosear de coisa boa? Faz bem pra alma.','Qual foi a última coisa boa que te aconteceu?'],[['Um café quente','Um café quente de manhã.',['Café quente é oração que cabe na caneca. Guarde esse momento.']],['Um dia de sol','Um dia de sol.',['Sol na cara é presente que ninguém cobra. Quem repara já está agradecendo.']],['Nada me vem','Nada me vem à cabeça.',['Então procure uma coisa pequena amanhã. Só uma. Depois volte e me conte.']]]],
  [['Gratidão é o remédio mais barato que existe. Pelo que você agradece?'],[['Estar vivo','Por estar vivo.',['Bom começo. Muita gente esquece que isso já é muito.']],['Uma refeição','Por uma refeição quente.',['A mesa é o primeiro altar. Agradeça sempre.']],['Por nada','Por nada hoje.',['Hoje pode ser nada. Amanhã é outro dia.']]]],
  [['Quando foi a última vez que você riu de verdade?'],[['Faz tempo','Faz muito tempo.',['Então fica a tarefa: ri de alguma bobagem esta semana. Pode ser de você mesmo.']],['Foi ontem','Foi ontem.',['Que beleza! Riso é oração sem palavra.']],['Não lembro','Não lembro.',['Ele volta. Quando menos esperar, vai rir de um jeito que parecia esquecido.']]]],
  [['A roça tem coisa simples que ninguém cobra: sombra, vento, voz amiga.','Qual delas você viu essa semana?'],[['Uma sombra','Uma sombra boa, num dia quente.',['Sombra é abraço de árvore. Guarde.']],['Um vento','Um vento fresco, à noite.',['Vento é jeito de Deus soprar o cansaço de quem passa.']],['Uma voz amiga','Uma voz amiga.',['Raro e valioso. Agradeça a essa pessoa.']]]]],
 med:[
  [['A noite na roça é comprida e cheia de bicho. Me conta o que te assombra.'],[['Não durmo','Eu não consigo dormir.',['Sono foge de quem carrega muito. Ponha o dia no chão antes de deitar.']],['Vejo coisas','Vejo coisas quando fico sem beber.',['O corpo cobra quando a bebida falta. É mais comum do que parece.','Não enfrente isso sozinho. Procure o posto, a Dalva entende do corpo.']],['Medo de mim','Tenho medo de mim mesmo.',['Quem tem medo de si ainda tem consciência. É bom começo.','Fique perto de quem te faz bem. E de Deus, se puder.']]]],
  [['A noite faz ecoar o que o dia soube calar. O que está ecoando em você?'],[['Um erro','Um erro antigo.',['Erro antigo vira barulho quando a gente cala. Fale aqui e diminui.']],['Uma ausência','Uma ausência.',['Ausência dói mais no escuro. Acenda uma vela e converse com quem se foi.']],['O futuro','O futuro.',['Ele assusta porque é novo. É só um dia de cada vez.']]]],
  [['Muita gente tem medo do escuro, mas ele só guarda o que o dia escondeu.','O que teme encontrar nele?'],[['Meus pensamentos','Os meus pensamentos.',['Pesam, mas passam. Respire e conte devagar.']],['Vozes','Vozes que não sei de onde vêm.',['Quando o corpo reclama sem a bebida, ele fala por vozes. Procure o posto, não enfrente sozinho.']],['Nada','Nada, na verdade.',['Então aproveite essa calma e agradeça.']]]],
  [['Coragem não é não ter medo. É deitar mesmo assim.','Consegue deitar hoje?'],[['Tento','Eu tento, mas não durmo.',['Descansar o corpo já é metade do sono. Feche os olhos e agradeça o dia.']],['Não consigo','Não consigo nem deitar.',['Então sente e respire. O corpo cansa e vai sozinho.']],['Consigo','Hoje consegui.',['Ótimo! Mantenha o hábito. Hábito bom é remédio.']]]]]
};
for(const k in PADR_D)PADR_D[k].forEach((v,w)=>{const rk='R_'+k+w;PAD[rk]={n:v[0],o:v[1].map((o,i)=>[o[0],o[1],rk+'_'+i])};v[1].forEach((o,i)=>{PAD[rk+'_'+i]={n:o[2],o:[]}})});
function padIniR(fala,k){
  const kk='r_'+k;
  if(!padLivre(kk))return talk([['Padre Tomé','Já prosamos sobre isso, meu filho. Volte daqui uns dias, que a terra precisa descansar.']]);
  const v=(padCnt[kk]||0)%4;padEx[kk]=day();padCnt[kk]=(padCnt[kk]||0)+1;honraAdd(1);
  talk([['Você',fala],['','(Honra +1)']],()=>padNo('R_'+k+v));
}
{const pa0=padreAcao;padreAcao=function(j,k){
  if(!PADRU||j==='pdo')return pa0.apply(this,arguments);
  toggleBag();
  const M={pdbeb:['Padre, tenho bebido além da conta.','beb'],pdvic:['Padre, eu não consigo parar.','vic'],pdfam:['Padre, ando com saudade de casa.','fam'],pdcon:['Padre, preciso tirar um peso do peito.','con'],pdfe:['Padre, preciso de um pouco de esperança.','fe'],pdgra:['Padre, me conta uma coisa boa pra variar.','grat'],pdmed:['Padre, as noites têm sido muito difíceis.','med']};
  if(j==='pdatr'){if(!atropelou||!padLivre('atrop'))return;padEx.atrop=day();atropelou=false;honraAdd(5);return talk([['Você','Padre... eu atropelei alguém. E fui embora.'],['Padre Tomé','Carregar isso sozinho pesa, meu filho. Confessar já é devolver um pouco do que foi tirado.'],['Padre Tomé','Reze por essa pessoa e repare o que puder. Vai em paz.'],['','(Honra +5)']])}
  if(M[j])return padIniR(M[j][0],M[j][1]);
  if(j==='pdemp')return talk([['Você','Padre, tô procurando serviço. Sabe de algum?'],['Padre Tomé','Quem precisa de braço é a roça, meu filho. Pergunta nos lotes, no armazém e no bar. E vai de cara limpa.']]);
  if(j==='pdben'){
    const BEN=['Que Deus te guarde, meu filho. Vai em paz.','Que a chuva venha na hora e o cansaço vá embora.','Que a paz encontre a sua casa, seja ela qual for.','Que o caminho se abra e a poeira não grude nos seus pés.'],bn=BEN[(padCnt.r_ben||0)%4];
    if(P.V>=100){const hp=padLivre('r_ben');if(hp){padEx.r_ben=day();padCnt.r_ben=(padCnt.r_ben||0)+1;honraAdd(1)}return talk([['Você','Padre, me dá sua bênção?'],['Padre Tomé',bn+' Você já está inteiro, e isso também é uma bênção.']].concat(hp?[['','(Honra +1)']]:[]))}
    if(NT.benRDia===day())return talk([['Você','Padre, me dá sua bênção?'],['Padre Tomé','Já te abençoei hoje, meu filho. Bênção demais vira cobrança.']]);
    NT.benRDia=day();P.V=Math.min(100,P.V+10);
    const hp=padLivre('r_ben');if(hp){padEx.r_ben=day();padCnt.r_ben=(padCnt.r_ben||0)+1;honraAdd(1)}
    return talk([['Você','Padre, me dá sua bênção?'],['Padre Tomé',bn],['Você','*você se sente um pouco melhor* (+10 de vida)']].concat(hp?[['','(Honra +1)']]:[]));
  }
  if(j==='pdmis'){
    lembrar('padR_mis','Padre Tomé','Missa na igrejinha da roça: sábado às 17h e domingo às 8h. Ela abre todos os dias, das 6h às 20h.');
    return talk([['Você','Padre, que horas é a missa?'],['Padre Tomé','Sábado às cinco da tarde e domingo às oito da manhã, meu filho.'],['Padre Tomé','A capela fica aberta todo dia, das seis às oito da noite. Pode entrar, a porta é só encostada.'],['Padre Tomé','Aqui ninguém cobra presença. Vem quando o coração pedir.']]);
  }
  if(j==='pdrum')return rumor('padreR','Padre Tomé');
}}
RUMORES.padreR=[
 [['Você','O que andam falando por aí?'],['Padre Tomé','Dizem que o Maluco do bar fiado já tem mais caderno do que cliente. Ele nunca cobra, o coração é mole.']],
 [['Você','O que andam falando por aí?'],['Padre Tomé','A Dalva, do posto, anda de olho em muita gente que bebe sozinho. Vai lá, que ela não julga.']],
 [['Você','O que andam falando por aí?'],['Padre Tomé','Fala-se que tem uma casa abandonada pra lá do pesqueiro. Cuidado, que casa vazia atrai gente de intenção torta.']]];
function drawIgrejaRInt(){
  const t0=typeof t==='number'?t:0,hs=(a,b)=>rhs(a|0,b|0),fl=Math.floor(t0*6)%3;
  // piso de tábua corrida, gasto
  for(let y=36;y<176;y+=7){R(y%14?'#9a7a52':'#8e6e48',0,y,240,7);R('#6a4e30',0,y+6,240,1)}
  for(let i=0;i<60;i++){const x=Math.floor(hs(i,71)*232),y=38+Math.floor(hs(i,72)*136);R(hs(i,73)>.5?'#7a5e3c':'#a88a62',x,y,6+(i%5)*2,1);if(i%9===0)R('#5a3e24',x,y+2,1,3)}
  for(let y=36;y<176;y+=7)for(let x=((y/7)%3)*40;x<240;x+=96)R('#6a4e30',x,y,1,7);
  // parede caiada com friso azul e rodapé de madeira
  R('#ece6d4',0,0,240,36);R('#e0dac6',0,0,240,2);
  for(let i=0;i<18;i++)R(hs(i,81)>.5?'#d8d2be':'#f4f0e4',(i*43)%232,3+(i*13)%26,5+(i%6),2);
  R('#3a6aa8',0,26,240,8);R('#5a8ac8',0,26,240,1);R('#2a4a78',0,33,240,1);R('#4a3420',0,34,240,3);R('#7a5a38',0,34,240,1);
  // vigas de madeira no teto
  for(const bx of [0,60,120,180]){R('#4a3420',bx,0,6,5);R('#7a5a38',bx,0,1,5)}
  // bandeirinhas de festa junina atravessando a parede
  R('#c8b890',0,9,240,1);for(let x=4;x<240;x+=10){const sag=Math.round(Math.sin(x/240*Math.PI)*3);R(['#c02a2a','#e8c14a','#3a6aa8','#3f8a3a','#d85a7a'][((x/10)|0)%5],x,10+sag,7,5);R('#00000025',x+3,13+sag,1,2)}
  // janelas de arco com moldura azul e feixe de luz
  const dl=daylight();
  for(const wx of [52,176]){
    R('#2a4a78',wx-2,6,18,22);R('#2a4a78',wx,4,14,4);
    R('#7aa8d0',wx,8,14,18);R('#7aa8d0',wx+2,5,10,3);R('#a8c8e0',wx,8,14,4);R('#2a4a78',wx+6,5,2,21);R('#2a4a78',wx,15,14,1);R('#ffffff40',wx+1,9,3,8);
    R('#e8e4d4',wx-3,28,20,2);
    if(dl>.15){g.globalAlpha=.08*dl;for(let i=0;i<8;i++)R('#e8f4ff',wx+i*2,36+i*8,12,7);g.globalAlpha=1}
  }
  // crucifixo de madeira na parede, com toalhinha de renda e vasos
  R('#4a2e1a',118,5,4,28);R('#4a2e1a',109,12,22,4);R('#6a4428',118,5,1,28);R('#6a4428',109,12,22,1);
  R('#d8b898',117,8,6,5);R('#c9a07a',118,13,4,10);R('#f2eee2',117,22,6,4);R('#8a2a2a',119,10,1,1); // cristo
  // altar de madeira com toalha branca, velas e flores do campo
  R('#00000030',90,56,60,3);R('#6a4a2c',92,40,56,16);R('#8a6a44',92,40,56,2);R('#4a3420',92,54,56,2);R('#f2eee2',94,42,52,10);R('#ffffff',94,42,52,1);R('#d8d2c0',94,51,52,1);
  for(let x=96;x<144;x+=4)R('#e8e4d4',x,49,2,2);
  R('#c8a050',116,40,8,4);R('#e8c14a',119,36,2,5);R('#e8c14a',117,38,6,1); // cálice
  for(const cx of [100,138]){R('#8a6a44',cx-1,41,5,1);R('#e8e0cc',cx,33,3,9);R('#f6f0e2',cx,33,1,9);R(fl?'#ffb84a':'#ffd070',cx,30,3,3);R('#fff6d0',cx+1,31,1,1);g.globalAlpha=.25;R('#ffd070',cx-3,27,9,8);g.globalAlpha=1}
  R('#8a4a38',126,36,6,6);R('#3f8a3a',124,32,10,5);for(const [fx,fy,c] of [[125,31,'#e8484a'],[129,29,'#f0d048'],[132,32,'#f0f0e8'],[127,33,'#f08aa8']])R(c,fx,fy,2,2);
  // Nossa Senhora Aparecida em pedestal de madeira (esquerda)
  R('#00000030',20,66,28,3);R('#5a3a20',22,56,24,10);R('#7a5a38',22,56,24,2);R('#3a281a',22,64,24,2);
  R('#2f4a72',28,36,12,20);R('#3a5a8a',29,36,10,20);R('#2f4a72',29,47,10,9);R('#c9a07a',32,31,5,5);R('#d8a02a',31,29,7,2);R('#f0c050',33,28,3,1);R('#4a6a9a',30,38,2,14);
  for(const [sx,sy] of [[32,41],[35,46],[31,50]])R('#e8c14a',sx,sy,1,1);
  for(const fx of [24,41]){R('#8a4a38',fx,52,4,4);R('#e8484a',fx,50,2,2);R('#f0f0e8',fx+2,51,2,1)}
  // quadro do Sagrado Coração (direita) e quadro de horários
  R('#4a3420',204,14,22,28);R('#e8dca0',206,16,18,24);R('#a82a2a',212,24,6,8);R('#e8c14a',212,22,6,1);R('#d8b898',213,18,4,5);R('#6a4a2c',206,34,18,2);
  R('#c8b890',208,6,14,1);
  // pia de água benta e caixa de esmolas (perto da porta)
  R('#00000030',12,148,14,2);R('#8a867a',16,138,6,10);R('#a8a498',16,138,2,10);R('#b8b29e',12,134,14,5);R('#cfc6ae',13,133,12,2);R('#6a8aa0',14,134,10,2);
  R('#6a4a2c',212,142,14,14);R('#8a6a44',212,142,14,2);R('#2a1c10',216,146,6,1);R('#c9a24a',216,150,6,2);R('#3a281a',212,155,14,1);
  // bancos de madeira rústicos (3 fileiras de cada lado)
  for(const y of [86,108,130])for(const bx of [28,142]){
    R('#00000030',bx,y+9,70,2);R('#4a3420',bx,y,70,7);R('#7a5a38',bx,y,70,2);R('#8a6a44',bx+1,y,68,1);R('#4a3420',bx,y-6,70,4);R('#6a4e30',bx,y-6,70,1);R('#3a281a',bx,y-7,70,1);
    R('#3a281a',bx,y-7,3,15);R('#3a281a',bx+67,y-7,3,15);R('#6a4e30',bx,y-7,1,3);for(let x=bx+10;x<bx+62;x+=12)R('#3a281a',x,y+3,1,3);
  }
  // corredor de palha/tapete gasto
  R('#7a2a2a',108,60,24,96);R('#8a3a34',109,60,22,96);R('#c8a85a',109,60,1,96);R('#c8a85a',130,60,1,96);R('#6a2020',112,62,16,92);
  for(let y=64;y<150;y+=10){R('#c8a85a',119,y,2,1);R('#c8a85a',118,y+1,4,1)}
  // corda do sino pendurada, com nó
  R('#c8b890',206,0,1,98);R('#a89a70',207,0,1,98);R('#d8c890',204,96,5,6);R('#a89a70',204,100,5,2);
  // lâmpada pendurada
  R('#2a2a30',119,0,1,6);R('#ffd070',117,6,5,5);R('#fff6d0',118,7,2,2);g.globalAlpha=.16;R('#ffd070',104,4,32,22);g.globalAlpha=1;
  // padre do interior (tamanho normal)
  R('#00000040',113,77,14,2);
  person(120,76,{h:'#c8c4b8',s:'#d9a87a',b:'#1b1b20',l:'#1b1b20'});R('#f2eee2',118,64,5,1);
  // porta de saída
  R('#6a5a44',0,160,240,16);R('#3a2a1a',0,160,240,2);R('#2a1c10',110,157,36,19);R('#5a3a22',112,159,32,17);R('#7a5a38',112,159,32,1);R('#3a281a',127,159,2,17);R('#c8a85a',124,169,2,3);R('#c8a85a',130,169,2,3);
  R('#7a2a2a',106,148,44,9);R('#8a3a34',108,150,40,1);R('#8a3a34',108,154,40,1);
}
window.SUBDRAW.igrejaR=drawIgrejaRInt;

// o padre da roça tem nome próprio nas falas e na tela de opções
{const pn0=padNo;padNo=function(k){if(!PADRU)return pn0.apply(this,arguments);const nd=PAD[k];if(nd.fx)nd.fx();talk(nd.n.map(x=>['Padre Tomé',x]),nd.o.length?()=>padOpc(k):null)}}
{const pr0=renderPadreR;renderPadreR=function(){pr0.apply(this,arguments);if(PADRU)$('bag').innerHTML=$('bag').innerHTML.replace('<b>Padre</b>','<b>Padre Tomé</b>')}}

// ================= PESQUEIRO · interior e loja do Dito =================
// Vende varas (quanto mais cara, mais eficiente) e compra os peixes pescados no lago. O minigame fica em minigames.js (MINI.jogos.pesca).
SC.pesqueiro={w:240,x0:10,x1:230,y0:56,y1:156,sol:[[58,64,124,14],[188,58,44,32],[10,96,38,26],[206,126,20,20],[188,138,16,12],[12,134,24,16],[10,58,20,10]]};
ABRE.pesqueiro=h=>h>=6&&h<19;
FECH.pesqueiro='O Pesqueiro está fechado. Abre das 6h às 19h. O píer fica liberado a qualquer hora.';
OBS.pesqueiro=[{x:120,y:74,my:-30,r:34,f(){donoPesca()}},{x:128,y:160,f(){go('rural',954,132)}}];
OBS.rural.push({x:954,y:126,my:-24,r:22,f(){entrar('pesqueiro',128,148)}});
OBS.rural.push({x:1111,y:66,my:-26,r:26,f(){if(window.pescaIniciar)window.pescaIniciar()}});
OBS.rural.push({x:629,y:678,my:-20,r:22,f(){if(window.pescaIniciar)window.pescaIniciar()}}); // doca do açude da fazenda: também dá para pescar
{const goOrig4=go;go=function(s,x,y){const r=goOrig4.apply(this,arguments);if(s==='pesqueiro'&&prim('pesqueiro'))say('Pesqueiro: cheiro de isca, de maresia de lago e de café requentado. Varas na parede, preço na etiqueta.',5);return r}}
var pqMsg='',pqAba='loja';
function donoPesca(){
  if(dlg||P.dead)return;
  const N='Seu Dito';
  if(!NT.pqVis){
    NT.pqVis=1;
    lembrar('pq1',N,'O Pesqueiro vende varas (quanto mais cara, melhor) e compra os peixes pescados no píer. O lago é de graça.');
    return talk([[N,'Bom dia! Aqui é o Pesqueiro. O lago é de graça, a vara é que custa.'],[N,'Vara boa pega peixe grande e não deixa ele fugir. Peixe pescado, eu compro aqui no balcão.'],[N,'O píer é logo ali fora. Aperte E lá e boa pescaria!']],abrePesq);
  }
  abrePesq();
}
function abrePesq(){pqMsg='';pqAba='loja';bagMode='pesq';bagOpen=true;$('bag').hidden=false;$('mm').hidden=true;ui=true;renderPesq()}
function iscaNivel(e){return e<.2?'ajuda pouco':e<.5?'ajuda':e<.9?'ajuda bem':'ajuda muito'}
function renderPesq(){
  const V=window.PESCA.varas,F=window.PESCA.peixes,best=window.pescaVara();
  let h='<div class="it"><b>Pesqueiro do Seu Dito</b><span>'+(pqMsg||(pqAba==='iscas'?'Isca boa chama peixe caro, mas só vara boa sabe aproveitar.':'Olha as varas, ou me vende o peixe.'))+'</span><span>'+fm(money)+'</span></div>';
  h+='<div class="it"><button class="b" data-j="pdq_aba" data-k="loja">'+(pqAba==='loja'?'▶ ':'')+'Varas e peixes</button><button class="b" data-j="pdq_aba" data-k="iscas">'+(pqAba==='iscas'?'▶ ':'')+'Iscas</button></div>';
  if(pqAba==='iscas'){
    const I=window.PESCA.iscas,at=window.pescaIsca();
    h+='<div class="it"><span>'+(best<0?'<b>Você ainda não tem vara.</b> Sem vara a isca não serve de nada.':'Sua vara: <b>'+V[best].n+'</b>. O efeito da isca depende dela.')+'<br>'+(at?'Isca no balde: <b>'+at.n+'</b> · '+(NT.isca.ate==null?'dura '+at.h+'h, começa no primeiro lance.':'restam '+Math.max(0,Math.round((NT.isca.ate-clock)/(PERIOD/12)*60))+' min.'):'Nenhuma isca no balde.')+'</span></div>';
    I.forEach((q,i)=>{
      const e=best<0?0:window.PESCA.efeito(q,best);
      h+='<div class="it"><span><b>'+q.n+'</b> · '+fm(q.p)+' · dura '+q.h+'h<br>'+q.dica+(best<0?'':' Com a sua vara: '+iscaNivel(e)+'.')+'</span><button class="b" data-j="pdq_isca" data-k="'+i+'">Comprar</button></div>'});
    h+='<div class="it"><button class="b" data-j="pdq_dica">Pedir uma dica</button><button class="b" data-x="1">Sair</button></div>';
    $('bag').innerHTML=h;return;
  }
  V.forEach((v,i)=>{
    const tem=pack[v.k]>0,ok=!tem&&i>best,sup=!tem&&i<best;
    h+='<div class="it"><span><b>'+v.n+'</b> · '+fm(v.p)+(tem&&i===best?' · em uso':'')+'<br>'+v.dica+'</span>'+
      (tem?'<span class="d">Já tenho</span>':sup?'<span class="d">Superada</span>':'<button class="b" data-j="pdq_buy" data-k="'+i+'">Comprar</button>')+'</div>';
  });
  let tot=0,n=0;
  const pl=F.filter(f=>pack[f.k]>0);
  pl.forEach(f=>{tot+=pack[f.k]*f.p;n+=pack[f.k]});
  h+='<div class="it"><b>Comprar peixe</b><span>'+(n?'Você tem '+n+' peixe'+(n>1?'s':'')+': '+fm(tot)+' no total.':'Você não tem peixe para vender.')+'</span></div>';
  pl.forEach(f=>{h+='<div class="it"><span>'+f.n+' ×'+pack[f.k]+' · '+fm(f.p)+' cada</span><button class="b" data-j="pdq_sell" data-k="'+f.k+'">Vender</button></div>'});
  if(n)h+='<div class="it"><button class="b" data-j="pdq_all">Vender tudo ('+fm(tot)+')</button></div>';
  h+='<div class="it"><button class="b" data-j="pdq_dica">Pedir uma dica</button><button class="b" data-x="1">Sair</button></div>';
  $('bag').innerHTML=h;
}
function pescaAcao(j,k){
  const V=window.PESCA.varas,F=window.PESCA.peixes;
  if(j==='pdq_aba'){pqAba=k==='iscas'?'iscas':'loja';pqMsg='';return renderPesq()}
  if(j==='pdq_isca'){
    const I=window.PESCA.iscas[+k];if(!I)return;
    if(window.pescaVara()<0){pqMsg='Sem vara a isca não serve. Compre uma vara na outra aba.';return renderPesq()}
    if(money<I.p){pqMsg='Falta dinheiro. '+I.n+' custa '+fm(I.p)+'.';return renderPesq()}
    const troca=!!window.pescaIsca();
    money-=I.p;NT.isca={k:I.k,ate:null};
    lembrar('pq2','Pesqueiro','As iscas do Seu Dito duram algumas horas e aumentam a chance de peixe caro. Quanto melhor a vara, mais ela aproveita a isca. A contagem começa no primeiro lance.');
    pqMsg=(troca?'Troquei a isca: ':'')+I.n+' no balde. Dura '+I.h+'h a partir do primeiro lance.';return renderPesq();
  }
  if(j==='pdq_buy'){
    const v=V[+k];if(!v||pack[v.k]>0)return;
    if(money<v.p){pqMsg='Falta dinheiro. A '+v.n.toLowerCase()+' custa '+fm(v.p)+'.';return renderPesq()}
    money-=v.p;pack[v.k]=1;pqMsg=v.n+' é sua! Já está na mochila e em uso.';
    return renderPesq();
  }
  if(j==='pdq_sell'){
    const f=F.find(q=>q.k===k);if(!f||!(pack[f.k]>0))return;
    money+=f.p*pack[f.k];pqMsg='Vendeu '+pack[f.k]+' '+f.n.toLowerCase()+' por '+fm(f.p*pack[f.k])+'.';pack[f.k]=0;return renderPesq();
  }
  if(j==='pdq_all'){
    let tot=0,n=0;F.forEach(f=>{if(pack[f.k]>0){tot+=pack[f.k]*f.p;n+=pack[f.k];pack[f.k]=0}});
    if(!n)return;money+=tot;pqMsg='Vendeu '+n+' peixe'+(n>1?'s':'')+' por '+fm(tot)+'.';return renderPesq();
  }
  if(j==='pdq_dica'){
    toggleBag();
    const D=['No raso só vem lambari. Vara boa chama peixe que mora no fundo.','Se o boia só tremer, espera. Puxou cedo, o peixe desconfia e vai embora.','Bebida na mão, mão que treme. Peixe sente isso na linha.','De noite o dourado e o tucunaré chegam mais perto. Mas escuro cansa a vista.','Peixe forte corre pra todo lado. Mantenha a zona verde em cima dele.','Isca boa ajuda, mas só vara boa sabe aproveitar. Com vara fraca, isca cara é dinheiro jogado fora.','Às vezes o anzol volta com coisa que não é peixe. Tem gente que acha muito objeto bom no fundo do lago.'];
    NT.pqDica=((NT.pqDica||0)+1)%D.length;
    return talk([['Você','Seu Dito, tem alguma dica?'],['Seu Dito',D[NT.pqDica]]],abrePesq);
  }
}
{const rb0=renderBag;renderBag=function(){return bagMode==='pesq'?renderPesq():rb0.apply(this,arguments)}}
{const pa1=padreAcao;padreAcao=function(j,k){if(j&&j.indexOf('pdq')===0)return pescaAcao(j,k);return pa1.apply(this,arguments)}}
function drawPesqueiroInt(){
  const t0=typeof t==='number'?t:0,hs=(a,b)=>rhs(a|0,b|0),V=window.PESCA.varas;
  // piso de tábua corrida escura
  for(let y=36;y<176;y+=8){R(y%16?'#8a6a44':'#7e6040',0,y,240,8);R('#5a4028',0,y+7,240,1)}
  for(let i=0;i<50;i++){const x=Math.floor(hs(i,71)*232),y=38+Math.floor(hs(i,72)*134);R(hs(i,73)>.5?'#6e5232':'#a08258',x,y,5+(i%5)*2,1)}
  for(const [x,y,w] of [[40,116,20],[150,142,26],[74,150,14]]){R('#4a463c',x,y,w,3);R('#5a564c',x+1,y,w-2,1)} // poças de lama dos pés
  // parede de tábua azul-esverdeada, friso de madeira e rodapé
  R('#5f9aa0',0,0,240,34);for(let x=0;x<240;x+=6)R('#4f8288',x,0,1,34);for(let i=0;i<16;i++)R(hs(i,81)>.5?'#85b8b8':'#4a7a80',(i*43)%232,3+(i*13)%26,4+(i%5),2);
  R('#f2eee2',0,0,240,2);R('#6a4a2c',0,34,240,12);R('#8a6642',0,34,240,2);R('#a8845a',0,34,240,1);R('#4a3420',0,45,240,1);for(let x=0;x<240;x+=16)R('#4a3420',x,35,1,10);
  for(const bx of [0,60,120,180]){R('#4a3420',bx,0,5,3);R('#7a5a38',bx,0,1,3)}
  // painel das varas: seis varas em suporte de madeira, com etiqueta de cor
  R('#4a3420',8,5,112,34);R('#8a6642',9,6,110,32);R('#a8845a',9,6,110,1);R('#6a4a2c',9,37,110,1);
  V.forEach((v,i)=>{const bx=20+i*17;R('#3a281a',bx-1,34,3,3);for(let k=0;k<24;k++)R(v.cor,bx+Math.floor(k*.35),33-k,1,1);R('#2a2a30',bx+8,10,1,1);R(i>=3?'#c8ccd4':'#3a281a',bx-1,29,3,3);
    R('#f2eee2',bx-4,38,10,5);R(v.cor,bx-4,38,10,1);R('#6a6a60',bx-2,40,6,1);R('#6a6a60',bx-2,42,4,1)});
  // troféu: dourado empalhado numa placa
  R('#4a3420',138,6,66,32);R('#8a6642',139,7,64,30);R('#a8845a',139,7,64,1);
  {const ic=ICON.f_dour;ic.m.forEach((row,j)=>{for(let i=0;i<row.length;i++){const ch=row[i];if(ch!=='.')R(ic.p[ch],148+i*4,10+j*3,4,3)}})}
  R('#e8c14a',160,32,24,3);R('#6a4a2c',161,33,22,1);
  // rede de pesca e boias na parede da direita
  R('#4a3420',210,5,26,2);for(let i=0;i<24;i+=3)for(let j=0;j<26;j+=3)R(((i+j)/3|0)%2?'#c8b078':'#a89458',212+i,8+j,2,1);for(let i=0;i<24;i+=3)R('#a89458',212+i,8,1,26);
  for(const [bx,by] of [[214,30],[224,34],[232,28]]){R('#e8602a',bx,by,4,4);R('#f2eee2',bx,by+1,4,1)}
  // balcão de madeira com tampo azul, balança e caixa registradora
  R('#00000040',58,80,124,3);R('#6a4a2c',58,66,124,14);R('#8a6642',58,66,124,2);R('#4a3420',58,78,124,2);for(let i=0;i<124;i+=17)R('#5a3a20',60+i,70,1,8);
  R('#2f5a6e',56,62,128,5);R('#4a8aa0',56,62,128,1);R('#1c3846',56,66,128,1);
  R('#c8ccd4',78,56,14,6);R('#8a8e96',78,61,14,1);R('#e8e0d0',82,52,6,5);R('#2a2a30',84,54,2,1);R('#6a6e76',84,57,2,2); // balança
  R('#6a6e76',148,54,14,8);R('#8a8e96',149,55,12,5);R('#2a3a2a',150,56,6,2);R('#c8c8c0',156,58,4,2); // caixa registradora
  R('#8a8e96',108,59,8,6);R('#c8d4dc',108,58,8,1);R('#5a3a20',110,56,4,3); // lata de minhocas
  // aquário com peixes animados
  R('#00000040',188,92,44,3);R('#3a5a70',188,58,44,34);R('#6aa0b8',189,59,42,28);R('#2a6a90',190,62,40,24);
  for(let k=0;k<3;k++){const fx=192+Math.floor(((t0*(7+k*3)+k*13)%34)),fy=66+k*6+Math.round(Math.sin(t0*2+k)*2),d=(Math.floor((t0*(7+k*3)+k*13)/34)%2)?1:0;R(['#e8a020','#d8603a','#c8d4dc'][k],fx,fy,5,3);R(['#c87810','#a8402a','#8a98a4'][k],fx+(d?-2:5),fy,2,3);R('#1a1a22',fx+(d?3:1),fy,1,1)}
  R('#d8c898',190,82,40,4);R('#3f8a3a',194,72,2,10);R('#4f9a44',196,68,2,14);R('#3f8a3a',222,70,2,12);
  for(let b=0;b<4;b++){const by=82-Math.floor((t0*9+b*7)%22);R('#cfe8f4',198+b*6+((b%2)*2),by,1,1)}
  R('#8a6642',188,56,44,3);R('#a8845a',188,56,44,1);
  // freezer de peixes
  R('#00000040',10,122,38,3);R('#e8e8e2',10,96,38,26);R('#f4f4ee',10,96,38,2);R('#b8b8b0',10,120,38,2);R('#a8c0d0',12,100,34,18);R('#c8dce8',12,100,34,2);R('#6a6e76',10,106,3,6);R('#2f5a6e',16,102,8,4);R('#2a4a58',34,104,8,6);
  // caixa de peixe, barril de varas e caixas de apetrechos
  R('#00000030',12,148,26,3);R('#6a4a2c',12,134,24,14);R('#8a6642',12,134,24,2);R('#a8c8d4',14,138,20,6);R('#d8dce8',17,139,6,2);R('#e8c14a',25,140,6,2);
  R('#00000030',204,146,20,3);R('#2a6aa8',206,126,18,20);R('#4a8ac8',206,126,3,20);R('#1a4a7a',206,134,18,1);R('#1a4a7a',206,140,18,1);R('#8a8e96',207,124,16,3);
  for(let i=0;i<3;i++)R(V[i+1].cor,209+i*4,112+i*2,2,14);
  R('#c8402e',188,138,16,12);R('#a02a1a',188,138,16,2);R('#d8d0b0',190,141,12,1);R('#6a6a60',194,146,4,2);
  // tapete trançado azul na frente do balcão e luminária
  R('#2f5a6e',92,98,56,34);R('#4a8aa0',93,99,54,32);R('#e8e0d0',95,101,50,1);R('#e8e0d0',95,129,50,1);for(let y=104;y<128;y+=6)R('#2f5a6e',95,y,50,2);
  R('#2a2a30',119,0,1,6);R('#ffd070',117,6,5,5);R('#fff6d0',118,7,2,2);g.globalAlpha=.14;R('#ffd070',102,4,36,26);g.globalAlpha=1;
  // Dito: colete amarelo e chapéu de palha
  R('#00000040',113,63,14,2);
  person(120,62,{h:'#3a2a1a',s:'#d9a87a',b:'#c8a040',l:'#2a2f3a'});R('#e0c078',115,45,10,2);R('#c8a860',112,47,16,2);R('#8a6a30',115,47,10,1);
  // porta de saída e capacho
  R('#6a5a44',0,160,240,16);R('#3a2a1a',0,160,240,2);R('#2a1c10',110,157,36,19);R('#274a5e',112,159,32,17);R('#3a6a84',112,159,32,1);R('#9ac8d8',116,162,10,11);R('#9ac8d8',130,162,10,11);R('#e8f4ff',116,162,10,1);R('#e8f4ff',130,162,10,1);R('#3a281a',127,159,2,17);R('#c8a85a',140,169,2,3);
  R('#5a6a5a',106,148,44,9);R('#7a8a7a',108,150,40,1);R('#7a8a7a',108,154,40,1);
}
window.SUBDRAW.pesqueiro=drawPesqueiroInt;

// ---------------- Casa da Roça: compra do terreno (R$ 1.000, taxa única) e interior vazio para mobiliar ----------------
(function(){
'use strict';
const hs=(a,b)=>rhs(a|0,b|0),LOTE={n:'Terreno com casa',p:100000,d:'Taxa única. O terreno e a casa passam a ser seus para sempre, sem aluguel. A casa está vazia e precisa de reforma: limpeza, janela e móveis, tudo por sua conta.'};
const ITN={
 fachada:{n:'Reforma da fachada',p:60000,d:'Pedreiro e tinta por fora: tampa o buraco do telhado, troca as telhas, tira o musgo, a hera e as rachaduras, e dá uma demão na parede. A casa deixa de parecer abandonada.'},
 garagem:{n:'Construir garagem',p:80000,d:'Pedreiro e portão de aço no lado direito da casa: a janela dá lugar a uma garagem como as da área residencial. O carro passa a ter vaga própria aqui na Casa da Roça.'},
 limpa:{n:'Limpeza geral',p:8000,d:'Tirar entulho, varrer, esfregar o chão e dar uma demão de tinta nas paredes. Tem que vir antes de tudo.'},
 janela:{n:'Consertar a janela',p:12000,d:'Vidro novo e caixilho. Entra luz de verdade.'},
 cama:{n:'Cama de solteiro',p:25000,d:'Colchão, travesseiro e coberta. Dá para dormir e passar o dia.'},
 mesa:{n:'Mesa com cadeiras',p:15000,d:'Mesa de madeira com duas cadeiras. Ali você usa o notebook e paga as contas.'},
 fogao:{n:'Fogão',p:30000,d:'Fogão de quatro bocas. Dá para fazer um prato simples e matar a fome.'},
 guarda:{n:'Guarda-roupa',p:28000,d:'Guarda-roupa de madeira, de duas portas. Cabe muita coisa que você não quer carregar. Opcional: a geladeira já guarda itens.'},
 gela:{n:'Geladeira',p:45000,d:'Geladeira de uma porta. Guarda os itens que você não quer carregar.'},
 sofa:{n:'Sofá',p:35000,d:'Sofá de dois lugares, azul, meio usado mas firme.'},
 tapete:{n:'Tapete',p:8000,d:'Tapete trançado. Esquenta o piso e disfarça as tábuas.'},
 quadro:{n:'Quadro',p:6000,d:'Paisagem de campo para a parede.'},
 luz:{n:'Abajur de pé',p:9000,d:'Luz quente para a noite. Sem ele a casa fica escura.'},
 mesinha:{n:'Mesa de apoio',p:9000,d:'Mesinha de madeira ao lado do fogão. Vem com uma garrafa de vinho tinto (5 goles), sem custo adicional.'}
};
const novo=()=>({lote:0,it:{},dep:{},dep2:{},cort:{},rem:{},dano:{},hort:{}});
window.CASAP=novo();
{const rs=reset;reset=function(){rs.apply(this,arguments);CASAP=novo()}}
if(window.alcMenu&&alcMenu.TAB)alcMenu.TAB.push(['casaP',()=>CASAP,v=>{CASAP=v&&v.it?v:novo();if(!CASAP.dep)CASAP.dep={};if(!CASAP.dep2)CASAP.dep2={};if(!CASAP.cort)CASAP.cort={};if(!CASAP.rem)CASAP.rem={};if(!CASAP.dano)CASAP.dano={};if(!CASAP.hort)CASAP.hort={}}]);

SC.casaP={w:240,x0:10,x1:230,y0:56,y1:156,sol:[]};
ABRE.casaP=()=>true;FECH.casaP='';
function refazSol(){const S=SC.casaP.sol,L=CASAP.it;S.length=0;
  if(L.mesa)S.push([104,82,48,20]);if(L.fogao)S.push([150,40,22,22]);if(L.gela)S.push([194,30,22,32]);
  if(L.mesinha)S.push([174,52,16,8]);if(L.guarda)S.push([50,30,22,32]);if(L.sofa)S.push([170,114,46,20]);if(L.luz)S.push([221,98,8,6])}
function soltaJogador(){ // se o jogador ficou dentro do móvel recém-comprado, empurra para o ponto livre mais próximo
  if(sc!=='casaP'||!hit(P.x,P.y))return;
  for(let r=2;r<=80;r+=2)for(let a=0;a<24;a++){const x=P.x+Math.round(Math.cos(a*Math.PI/12)*r),y=P.y+Math.round(Math.sin(a*Math.PI/12)*r);if(!hit(x,y)){P.x=x;P.y=y;return}}
}
{const g0=go;go=function(s,x,y){if(s==='casaP')refazSol();const r=g0.apply(this,arguments);
  if(s==='casaP'&&prim('casaP'))say('Cheiro de mofo e de casa fechada. Tem vassoura e balde no canto: dá para começar por ali.',6);return r}}

// ---- painel de compra (terreno e móveis) e depósito da geladeira ----
let alvo=null;
function abrir(k){if(dlg||P.dead||anim)return;alvo=k;bagMode='cmp';bagOpen=true;$('bag').hidden=false;$('mm').hidden=true;ui=true;renderCmp()}
function fecha(){bagOpen=false;$('bag').hidden=true;$('mm').hidden=true;ui=false}
function renderCmp(){
  const it=alvo==='lote'?LOTE:ITN[alvo],ok=money>=it.p;
  $('bag').innerHTML='<div class="it"><b>'+it.n+'</b><span>'+it.d+'</span><span>Preço: '+fm(it.p)+' · Você tem '+fm(money)+'</span></div><div class="it"><button class="b" data-j="cmp_buy"'+(ok?'':' disabled')+'>Comprar</button><button class="b" data-x="1">Agora não</button></div>';
}
EXTR.cmp=renderCmp;
EXTH.cmp=function(j){
  if(j!=='cmp_buy'||!alvo)return;
  const it=alvo==='lote'?LOTE:ITN[alvo];if(money<it.p)return;
  money-=it.p;const k=alvo;alvo=null;fecha();
  if(k==='lote'){CASAP.lote=1;lembrar('casaP','Casa da Roça','Comprei o terreno com a casa velha por '+fm(LOTE.p)+'. Está vazia: preciso limpar, consertar a janela e comprar os móveis.');say('Comprei o terreno! A placa agora diz VENDIDO. A casa é minha, mas está um lixo por dentro.',7);return}
  CASAP.it[k]=1;if(k==='mesinha')CASAP.goles=GARR.goles;refazSol();soltaJogador();
  say({limpa:'Limpei tudo: o chão aparece e as paredes ficaram claras. Agora dá para mobiliar.',janela:'Vidro novo. A luz entra de um jeito que eu nem lembrava.',cama:'Cama montada. Já posso dormir aqui.',mesa:'A mesa está no lugar. O notebook cabe ali.',fogao:'Fogão instalado. Falta o gás render uma janta.',gela:'A geladeira ronca baixinho. Boa para guardar coisas.',garagem:'Garagem pronta! A janela da direita virou um portão de aço. O carro agora tem vaga na Casa da Roça.',fachada:'Pedreiro e pintor trabalharam o dia todo. O telhado está inteiro e a fachada está limpa: parece outra casa.',guarda:'Guarda-roupa montado. Cabe um mundo de coisas aqui dentro.',sofa:'Sofá no lugar. Já parece uma casa.',tapete:'O tapete deu outra cara ao chão.',quadro:'Quadro na parede. Pelo menos algo bonito para olhar.',luz:'Abajur ligado. A luz quente muda tudo.',mesinha:'Mesa de apoio ao lado do fogão, já com uma garrafa de vinho tinto em cima. Cinco goles, cortesia da casa.'}[k],6);
};
let depQ='dep';
function dep(){return CASAP[depQ]||(CASAP[depQ]={})}
// compra pelo site alugafacil.com (internet.js): mesmo efeito de comprar o terreno na placa
window.casaRocaSite={preco:LOTE.p,comprada:function(){return !!CASAP.lote},comprar:function(){if(CASAP.lote||money<LOTE.p)return false;money-=LOTE.p;CASAP.lote=1;lembrar('casaP','Casa da Roça','Comprei o terreno com a casa velha por '+fm(LOTE.p)+' pelo site alugafacil.com. Está vazia: preciso limpar, consertar a janela e comprar os móveis.');return true}};
function abrirDep(q){if(dlg||P.dead)return;depQ=q==='dep2'?'dep2':'dep';bagMode='dpg';bagOpen=true;$('bag').hidden=false;$('mm').hidden=true;ui=true;renderDep()}
function renderDep(){
  const d=dep();let h='<div class="it"><b>'+(depQ==='dep2'?'Guarda-roupa':'Geladeira')+' · Casa da Roça</b><span>Guarde o que não quer carregar.</span></div>',n=0,m=0;
  Object.keys(pack).forEach(k=>{if(!(pack[k]>0)||!ITEMS[k])return;if(++n===1)h+='<div class="it"><b>Na mochila</b></div>';
    h+='<div class="it">'+ico(k,24)+'<span>'+ITEMS[k].n+' ×'+pack[k]+'</span><button class="b" data-j="dpg_g1_'+k+'">Guardar 1</button>'+(pack[k]>1?'<button class="b" data-j="dpg_gt_'+k+'">Todos</button>':'')+'</div>'});
  if(!n)h+='<div class="it"><span>Nada na mochila para guardar.</span></div>';
  Object.keys(d).forEach(k=>{if(!(d[k]>0)||!ITEMS[k])return;if(++m===1)h+='<div class="it"><b>'+(depQ==='dep2'?'No guarda-roupa':'Na geladeira')+'</b></div>';
    h+='<div class="it">'+ico(k,24)+'<span>'+ITEMS[k].n+' ×'+d[k]+'</span><button class="b" data-j="dpg_p1_'+k+'">Pegar 1</button>'+(d[k]>1?'<button class="b" data-j="dpg_pt_'+k+'">Todos</button>':'')+'</div>'});
  h+='<div class="it"><button class="b" data-x="1">Fechar</button></div>';
  $('bag').innerHTML=h;
}
EXTR.dpg=renderDep;
EXTH.dpg=function(j){
  const a=j.split('_'),op=a[1],k=a.slice(2).join('_'),d=dep();if(!ITEMS[k])return;
  if(op==='g1'||op==='gt'){const q=op==='gt'?pack[k]:1;if(!(pack[k]>=q&&q>0))return;pack[k]-=q;d[k]=(d[k]||0)+q}
  else if(op==='p1'||op==='pt'){const r=op==='pt'?d[k]:1;if(!(d[k]>=r&&r>0))return;d[k]-=r;pack[k]=(pack[k]||0)+r;if(d[k]<=0)delete d[k]}
  renderDep();
};

// ---- objetos do interior ----
function spot(k,f){return()=>{if(dlg||P.dead)return;if(CASAP.it[k])return f();
  if(k!=='limpa'&&!CASAP.it.limpa)return say('Está imundo demais para pôr móvel aqui. Primeiro a limpeza: vassoura e balde no canto.',5);abrir(k)}}
// garrafa da mesa de apoio: vinho tinto, 5 goles de 20 (igual ao apartamento). Acabou? Com uma garrafa de vinho na mochila, repõe.
const GARR={k:'vinho',nome:'vinho tinto',goles:5,dose:20};
function beberGarrafa(){
  if(dlg||P.dead)return;
  if(CASAP.goles==null||CASAP.goles>GARR.goles)CASAP.goles=GARR.goles;
  if(CASAP.goles<=0){
    if(pack.vinho>0){pack.vinho--;CASAP.goles=GARR.goles;return say('Abri uma garrafa nova de vinho e pus na mesa de apoio. '+GARR.goles+' goles de novo.')}
    return say('A garrafa de vinho acabou. Preciso comprar mais vinho.');
  }
  CASAP.goles--;P.L+=beber(GARR.k,GARR.dose);P.V-=1;
  say('Um gole de '+GARR.nome+', encorpado. Sobe devagar. Restam '+CASAP.goles+' goles.'+tolNote);
}
// ---- fogão: arroz com ovo (compras de R$ 6,00) e os peixes pescados viram pratos (comem-se, não vendem mais) ----
const PRATO={f_lamb:['Lambari frito',14,'Lambari frito, crocante, comido com a mão.'],f_tila:['Tilápia assada',22,'Tilápia assada na brasa do fogão, com limão.'],f_trai:['Traíra ensopada',28,'Traíra ensopada, forte e temperada.'],
  f_carp:['Carpa grelhada',32,'Carpa grelhada, pele dourada.'],f_pint:['Pintado na brasa',38,'Pintado na brasa, a carne sai em lascas.'],f_tucu:['Tucunaré assado',44,'Tucunaré assado inteiro, daqueles de domingo.'],f_dour:['Dourado grelhado',55,'Dourado grelhado: um banquete.']};
function defPratos(){
  const FM=['............','..oooooo..o.','.oddddddooao','okdddddddaao','.ollllllooao','..oooooo..o.','............'];
  Object.keys(PRATO).forEach(f=>{const k='co_'+f,P_=PRATO[f];if(ITEMS[k])return;
    ICON[k]={p:{o:'#1a1008',d:'#8a5a2a',l:'#d8a860',a:'#c8782a',k:'#0a0a10'},m:FM};
    ITEMS[k]={n:P_[0],tip:'peixe já cozido: dá para comer, não vende mais',use(){P.F=Math.min(100,P.F+P_[1]);curar(VIDA.pao);say(P_[2]+' A fome recua.')}}});
}
defPratos();
function peixes(){return (window.PESCA?PESCA.peixes:[]).filter(f=>PRATO[f.k]&&(pack[f.k]|0)>0)}
let fogMsg='';
function cozinhar(){if(dlg||P.dead)return;fogMsg='';bagMode='fog';bagOpen=true;$('bag').hidden=false;$('mm').hidden=true;ui=true;renderFog()}
function renderFog(){
  defPratos();
  let h='<div class="it"><b>Fogão · Casa da Roça</b><span>'+(fogMsg||'O que vou preparar?')+'</span></div>';
  h+='<div class="it">'+ico('pao',24)+'<span>Arroz com ovo · R$ 6,00</span><button class="b" data-j="fog_arroz"'+(money<600||P.F>=92?' disabled':'')+'>Fazer</button></div>';
  const L=peixes();
  if(!L.length)h+='<div class="it"><span>Nenhum peixe na mochila. Pesque no lago do Pesqueiro e traga para cozinhar aqui.</span></div>';
  L.forEach(f=>{const q=pack[f.k]|0;h+='<div class="it">'+ico('co_'+f.k,24)+'<span>'+f.n+' ×'+q+' → '+PRATO[f.k][0]+'</span><button class="b" data-j="fog_1_'+f.k+'">Cozinhar 1</button>'+(q>1?'<button class="b" data-j="fog_t_'+f.k+'">Todos</button>':'')+'</div>'});
  if(L.length)h+='<div class="it"><span>Peixe cozido não vende mais: só dá para comer.</span></div>';
  h+='<div class="it"><button class="b" data-x="1">Fechar</button></div>';
  $('bag').innerHTML=h;
}
EXTR.fog=renderFog;
EXTH.fog=function(j){
  const a=j.split('_'),op=a[1],k=a.slice(2).join('_');
  if(op==='arroz'){
    if(P.F>=92)fogMsg='Não estou com fome agora.';
    else if(money<600)fogMsg='Falta dinheiro até para o arroz e o ovo (R$ 6,00).';
    else{money-=600;P.F=Math.min(100,P.F+40);curar(VIDA.pao);fogMsg='Fiz arroz com ovo frito. Simples, quente e bom. Gastei R$ 6,00 de compras.'}
  }else if((op==='1'||op==='t')&&PRATO[k]){
    const q=op==='t'?(pack[k]|0):1;if(!(pack[k]>=q&&q>0))return;
    pack[k]-=q;pack['co_'+k]=(pack['co_'+k]|0)+q;
    fogMsg='Cozinhei '+(q>1?q+' ':'')+PRATO[k][0].toLowerCase()+(q>1?' (x'+q+')':'')+'. Está na mochila, pronto para comer.';
    if(!NT.fogPeixe){NT.fogPeixe=1;lembrar('fogao1','Casa da Roça','Cozinhei um peixe que eu mesmo pesquei. Peixe cozido só serve para comer: não dá mais para vender no Pesqueiro.')}
  }
  renderFog();
};
OBS.casaP=[
  {x:128,y:160,f(){go('rural',988,692);livrePerto()}},
  {x:30,y:146,r:20,f:spot('limpa',()=>say('Vassoura e balde no canto. A casa já está limpa.'))},
  {x:96,y:60,r:18,f:spot('janela',()=>say(hora()>=6&&hora()<18?'Pela janela vejo o terreno inteiro, e o mato lá fora precisa de atenção.':'Lá fora está escuro. Só dá para ouvir o vento e os grilos.'))},
  {x:32,y:60,r:14,f:spot('cama',()=>cama())},
  {x:127,y:108,r:20,f:spot('mesa',()=>alcNote.abrir())},
  {x:161,y:72,r:14,f:spot('fogao',cozinhar)},
  {x:183,y:72,r:11,f:spot('mesinha',beberGarrafa)},
  {x:205,y:72,r:14,f:spot('gela',()=>window.alcGel?alcGel.abrir():abrirDep('dep'))},
  {x:61,y:68,r:14,f:spot('guarda',()=>abrirDep('dep2'))},
  {x:193,y:142,r:18,f:spot('sofa',()=>say('Afundei no sofá. Dava para ficar aqui até o dia amanhecer.'))},
  {x:78,y:130,r:16,f:spot('tapete',()=>say('O tapete é macio. Pelo menos o chão não é mais frio.'))},
  {x:138,y:60,r:12,f:spot('quadro',()=>say('Um campo verde, sem nenhuma garrafa. Gosto dele.'))},
  {x:222,y:122,r:14,f:spot('luz',()=>say('A luz amarela do abajur deixa a casa quase aconchegante.'))}
];

// ---- limpar o terreno: cortar as moitas de espinho com o facão (precisa estar equipado) ----
function cortaMato(m,forca){
  if(dlg||P.dead||anim)return;
  const C=CASAP.cort||(CASAP.cort={});if(C[m.i])return;
  const arma=window.combateArma&&combateArma();
  if(!forca&&arma!=='facao'&&arma!=='facaca')return say(window.combateTem&&(combateTem('facao')||combateTem('facaca'))?'Espinho demais para a mão. Preciso do facão equipado (Mochila > Equipamentos).':'Moita de espinho seca e dura. Sem um facão eu só me arranho.',5);
  C[m.i]=1;P.F=Math.max(0,P.F-1.5);
  if(window.combateFx)combateFx(m.x,m.y-4,10,'#5a6a2a');try{tocar('golpe')}catch(e){}
  const tot=loteMato().length,n=Object.keys(C).filter(k=>C[k]).length;
  let ex='';if(Math.random()<.22){const v=100*(1+Math.floor(Math.random()*3));money+=v;ex=' No meio do mato, achei '+fm(v)+'.'}
  if(n>=tot){lembrar('casaP2','Casa da Roça','Cortei todo o mato espinhoso do terreno. Ficou limpo, pronto para o que eu quiser fazer com ele.');return say('Cortei a última moita. O terreno está limpo, dá para ver o chão até a cerca.'+ex,7)}
  say('Moita cortada ('+n+'/'+tot+').'+ex,3.5)}
window.cortaMatoLote=cortaMato;
loteMato().forEach(m=>OBS.rural.push({x:m.x,y:m.y+3,my:-12,r:13,hide:()=>!(window.CASAP&&CASAP.lote)||!!(CASAP.cort&&CASAP.cort[m.i]),f(){cortaMato(m)}}));

// ---- porta e placa do terreno, no lado de fora ----
OBS.rural.push({x:988,y:686,my:-24,r:20,f(){if(dlg||P.dead)return;
  if(!CASAP.lote)return say('A porta está presa com corrente e cadeado enferrujado. A placa no portão diz que o terreno está à venda.',6);
  entrar('casaP',128,148)}});
OBS.rural.push({x:950,y:686,my:-24,r:13,hide:()=>!CASAP.lote||!!CASAP.it.fachada,f(){if(dlg||P.dead)return;abrir('fachada')}}); // reformar a casa por fora
// garagem: lado direito da casa. Sem garagem, é onde se compra; construída, é o portão de entrada a pé
GARS.roca={nome:'Casa da Roça',de:'da Casa da Roça',cena:'garagemR',reg:'rural',porta:[1019,694],sai:[1019,708],o:'v',tp:[1019,702]};
SC.garagemR=SC.garagem;ABRE.garagemR=()=>true;
window.livrePerto=function(){ // se o ponto de saída estiver preso (ex.: trator estacionado na frente da porta), acha o ponto livre mais próximo
  if(!hit(P.x,P.y))return;for(var r=4;r<=90;r+=2)for(var k=0;k<24;k++){var x=P.x+Math.round(Math.cos(k*Math.PI/12)*r),y=P.y+Math.round(Math.sin(k*Math.PI/12)*r);if(!hit(x,y)){P.x=x;P.y=y;return}}};
OBS.garagemR=[{x:120,y:100,my:-34,r:38,f(){carroAgir()}},{x:128,y:160,f(){go('rural',1019,698);livrePerto()}}];
window.SUBDRAW.garagemR=drawGaragem;
OBS.rural.push({x:1022,y:690,my:-24,r:12,hide:()=>!CASAP.lote,f(){if(dlg||P.dead)return;if(!CASAP.it.garagem)return abrir('garagem');entrar('garagemR',128,146)}});
OBS.rural.push({x:798,y:650,my:-24,r:16,hide:()=>!!(CASAP.rem&&CASAP.rem.plc),f(){if(dlg||P.dead)return;
  if(CASAP.lote)return say('A placa agora diz VENDIDO. Falta eu tirar essa placa daqui um dia.',5);
  abrir('lote')}});

// ---- desenho ----
function dash(x,y,w,h,a){g.globalAlpha=a;for(let i=0;i<w;i+=4){R('#fff4d0',x+i,y,2,1);R('#fff4d0',x+i,y+h-1,2,1)}for(let j=0;j<h;j+=4){R('#fff4d0',x,y+j,1,2);R('#fff4d0',x+w-1,y+j,1,2)}R('#fff4d0',x+(w>>1)-2,y+(h>>1),5,1);R('#fff4d0',x+(w>>1),y+(h>>1)-2,1,5);g.globalAlpha=1}
function drawCasaPInt(){
  const L=CASAP.it,limpa=L.limpa,t0=typeof t==='number'?t:0,dl=daylight(),pulse=.2+.12*Math.sin(t0*3);
  // ---- piso ----
  for(let y=36;y<176;y+=8){const o=(((y-36)/8)%2)*15;for(let x=-15;x<240;x+=30){const v=hs(x+o+7,y);
    R(limpa?(v<.4?'#a8865a':v<.7?'#9c7c52':'#a4825a'):(v<.4?'#5e4a34':v<.7?'#54402c':'#665238'),x+o,y,30,8);R(limpa?'#6a4c30':'#3a2c1e',x+o,y+7,30,1);R(limpa?'#6a4c30':'#3a2c1e',x+o,y,1,8);
    if(limpa)R('#b8966a',x+o+3,y+2,10+(v*8|0),1);else if(v>.8)R('#40301f',x+o+4,y+3,9,2)}}
  if(!limpa){for(let i=0;i<46;i++){const x=Math.floor(hs(i,31)*232),y=40+Math.floor(hs(i,32)*132);R(i%3?'#3a2e20':'#7a6a48',x,y,3+i%5,2)}
    for(let i=0;i<22;i++){const x=Math.floor(hs(i,41)*228),y=46+Math.floor(hs(i,42)*122);R(i%2?'#6a5a2a':'#4a4020',x,y,2,2);R('#8a7a3a',x+1,y,1,1)}} // folhas secas e poeira
  // ---- parede e rodapé ----
  R(limpa?'#d6ccb0':'#7a6e5a',0,0,240,34);
  for(let x=0;x<240;x+=8){R(limpa?'#cec3a6':'#6a5e4a',x,0,1,34);if(limpa)R('#e4dcc4',x+4,0,1,34)}
  if(!limpa){for(const [x,y,w,h] of [[10,6,16,10],[150,14,22,12],[200,4,14,9],[60,20,12,8]]){R('#4a5a3a',x,y,w,h);R('#5a6a44',x+2,y+1,w-5,h-4)}
    for(const x of [30,92,140,206])R('#5a4e3a',x,0,2,26+(x%7))}
  R(limpa?'#f0ead8':'#5a4028',0,34,240,12);R(limpa?'#fff8e8':'#7a5a38',0,34,240,2);R(limpa?'#b8ae94':'#3a281a',0,45,240,1);
  for(let x=0;x<240;x+=16)R(limpa?'#d8ceb2':'#3a281a',x,36,1,8);
  R('#4a3420',0,0,240,3);R('#6a4a2c',0,0,240,1);for(const bx of [0,80,160,220])R('#3a281a',bx,0,6,6);
  // ---- janela ----
  R('#4a3420',78,2,36,28);R('#6a4a2c',78,2,36,2);
  if(L.janela){
    const sk=dl>.55?['#8ac4e8','#b8dcf0']:dl>.25?['#e89a6a','#f2c890']:['#101830','#1c2a4a'];
    R(sk[0],80,4,32,24);R(sk[1],80,16,32,12);if(dl>.25)R('#fff8e0',86+(t0*2%16|0),8,8,3);
    if(dl<=.3)for(let i=0;i<6;i++)R('#e8e8f0',82+i*5,6+(i*7)%12,1,1);
    R('#4a8a3a',80,24,32,4);R('#5aa04a',80,24,32,1);
    R('#f0e8d6',95,4,2,24);R('#f0e8d6',80,15,32,2);
    if(dl>.4)for(let k=0;k<44;k++){g.globalAlpha=.09;R('#fff4c8',82+(k*.55|0),48+k,26,1);g.globalAlpha=1}
  }else{
    R('#0e1014',80,4,32,24);R('#2a2e38',84,6,12,6);R('#7a8aa0',100,8,2,5);
    R('#6a4a2c',78,8,36,5);R('#5a3e24',76,18,40,5);R('#8a6a44',78,8,36,1);R('#8a6a44',76,18,40,1);R('#2a1a10',90,13,3,1);
    R('#9ab0c0',102,26,6,2);R('#b8ccd8',104,27,3,1);R('#9ab0c0',84,28,4,1);
  }
  R('#8a6a44',76,29,40,3);R('#6a4a2c',76,31,40,1);
  // ---- quadro ----
  if(L.quadro){R('#4a3220',130,6,16,18);R('#c9a86a',131,7,14,16);R('#8ab8d8',132,8,12,8);R('#6aa05a',132,15,12,7);R('#4a8a3a',133,17,6,4);R('#f0d070',139,10,3,3)}
  else if(limpa)dash(130,6,16,18,pulse);
  // ---- luz do teto: lâmpada nua ----
  R('#2a2a30',120,0,1,10);R('#8a8a80',118,10,5,4);if(L.luz){R('#ffe8a0',119,11,3,2)}
  // ---- tapete ----
  if(L.tapete){R('#6a2a2a',56,96,44,28);R('#8a3a3a',57,97,42,26);R('#c8a060',60,100,36,20);R('#e8cc80',61,101,34,18);for(let i=0;i<6;i++){R('#8a3a3a',66+i*5,104+(i%2)*6,3,3);R('#6a2a2a',67+i*5,105+(i%2)*6,1,1)}for(let i=0;i<44;i+=3){R('#e8dcc0',56+i,95,1,1);R('#e8dcc0',56+i,124,1,1)}}
  else if(limpa)dash(56,96,44,28,pulse);
  // ---- cama ----
  if(L.cama){R('#5a3e26',21,37,24,32);R('#6a4a2c',22,38,22,30);R('#7a5a38',22,38,22,2);R('#d8d0c0',24,40,18,26);R('#ece8dc',26,41,12,5);R('#b8b4a8',26,45,12,1);R('#4a5262',24,52,18,14);R('#5a6274',24,52,18,2);R('#3a4252',24,60,18,1)}
  else if(limpa)dash(21,37,24,32,pulse);
  // ---- fogão ----
  if(L.fogao){sh(150,60,22,3);R('#c8c8c0',150,38,22,22);R('#e0e0d8',150,38,22,2);R('#2a2a30',150,36,22,10);for(const [bx,by] of [[153,37],[162,37],[153,42],[162,42]])R('#4a4a52',bx,by,6,4);R('#8a8a90',153,52,3,3);R('#8a8a90',159,52,3,3);R('#8a8a90',165,52,3,3);R('#3a3a40',153,47,16,10);R('#5a5a62',154,48,14,1);
    R('#6a6e76',155,31,8,6);R('#8a8e96',155,31,8,1);if(Math.floor(t0*1.5)%2){R('#e8e8f0',157,28,1,2);R('#e8e8f0',160,26,1,3)}}
  else if(limpa)dash(150,36,22,26,pulse);
  // ---- mesa de apoio ao lado do fogão, com a garrafa de vinho tinto ----
  if(L.mesinha){sh(174,61,16,3);R('#6a4a2c',174,48,16,3);R('#8a6642',174,48,16,1);R('#a88a52',175,49,14,1);R('#4a3420',175,51,2,9);R('#4a3420',187,51,2,9);R('#5a3e26',177,52,10,2);
    const gl=CASAP.goles==null?GARR.goles:CASAP.goles;
    if(gl>0){const fh=Math.max(1,Math.round(gl/GARR.goles*7));
      R('#1e3a2c',178,37,4,11);R('#2c5a44',179,37,2,11);R('#3a6a50',179,39,1,7);R('#7a1f34',178,47-fh,4,fh);R('#a8324a',179,47-fh,1,fh);
      R('#1e3a2c',179,33,2,5);R('#b89a52',179,32,2,2);R('#e8dcc0',178,41,4,3);R('#a8323e',179,42,2,1)}
    else{R('#c8e0e8',179,44,3,4);R('#a8b8c0',179,47,3,1)} // garrafa vazia: só o fundo
    R('#c8e0e8',184,44,3,4);R('#e8f4ff',184,44,3,1);R('#7a1f34',184,46,3,1)} // taça
  else if(limpa)dash(174,46,16,16,pulse);
  // ---- guarda-roupa ----
  if(L.guarda){sh(50,62,22,3);R('#4a3220',50,28,22,34);R('#6a4a2c',51,29,20,32);R('#7a5a38',51,29,20,2);R('#5a3e26',60,31,1,29);R('#8a6a44',52,32,7,26);R('#8a6a44',62,32,8,26);R('#7a5a38',52,32,7,1);R('#7a5a38',62,32,8,1);R('#c8a860',57,44,1,4);R('#c8a860',63,44,1,4);R('#3a281a',50,62,22,1);R('#3a281a',52,61,3,2);R('#3a281a',67,61,3,2)}
  else if(limpa)dash(50,28,22,34,pulse);
  // ---- geladeira ----
  if(L.gela){sh(194,62,22,3);R('#b0b8c0',194,26,22,36);R('#e0e4e8',195,27,20,34);R('#f0f4f8',195,27,20,2);R('#a0a8b0',195,43,20,1);R('#8a9098',198,30,1,10);R('#8a9098',198,47,1,10);R('#d83a2a',205,32,3,3);R('#f0c030',208,36,3,2);R('#e8e0d0',200,50,5,6)}
  else if(limpa)dash(194,26,22,36,pulse);
  // ---- mesa e cadeiras com o notebook ----
  if(L.mesa){for(const cx of [105,141]){R('#6a4a2c',cx,88,7,9);R('#8a6642',cx,88,7,2);R('#4a3420',cx+1,96,1,4);R('#4a3420',cx+5,96,1,4)}
    if(window.alcNote){g.save();g.translate(114-84,82-31);alcNote.draw();g.restore()}} // mesa com o mesmo notebook das outras casas
  else if(limpa)dash(104,82,48,20,pulse);
  // ---- sofá ----
  if(L.sofa){sh(170,132,46,3);R('#2a4a6a',170,112,46,22);R('#3a5a7a',170,112,46,6);R('#4a6a8a',172,119,20,12);R('#4a6a8a',194,119,20,12);R('#2a4a6a',170,116,5,18);R('#2a4a6a',211,116,5,18);R('#5a7a9a',172,119,20,1);R('#5a7a9a',194,119,20,1);R('#c8a060',176,121,4,4)}
  else if(limpa)dash(170,112,46,22,pulse);
  // ---- abajur ----
  if(L.luz){R('#6a6e76',224,86,2,16);R('#3a3a40',221,100,8,3);R('#e8d090',219,76,12,9);R('#f8e8a8',220,77,10,2);R('#c8a860',219,84,12,1)}
  else if(limpa)dash(219,76,12,28,pulse);
  // ---- vassoura e balde (limpeza) ----
  R('#8a6a3a',30,126,1,20);R('#c8a860',28,144,5,4);R('#a88840',29,147,4,1);
  R('#6a6e76',19,142,10,10);R('#8a8e96',19,142,10,2);R('#3a5a7a',20,144,8,3);
  if(!limpa){
    // entulho, sacos, tábuas e uma garrafa quebrada
    for(const [x,y] of [[62,64],[196,92]]){R('#16161a',x,y,11,10);R('#2a2a30',x+1,y,9,2);R('#0a0a0e',x+3,y+4,5,1)}
    R('#6a4a2c',120,70,22,3);R('#4a3420',124,74,20,3);R('#8a6a44',130,66,3,8);
    R('#4a463e',150,100,8,6);R('#5a564c',152,100,5,3);R('#6a8a5a',74,100,2,5);R('#4a6a3a',74,104,3,2);R('#a8c8a0',76,98,1,1);
    R('#8a7a5a',186,78,14,10);R('#6a5a3a',186,78,14,2);
    for(const [x,y] of [[8,38],[228,38],[6,170],[232,170]]){for(let i=0;i<10;i++){R('#d0d0c8',x+(x<100?i:-i),y+(i>>1)*(y<100?1:-1),1,1);R('#d0d0c8',x+(x<100?(i>>1):-(i>>1)),y+i*(y<100?1:-1),1,1)}}
    for(let i=0;i<6;i++)R('#3a2a1a',116+i%2*8,150+i*3,4,2); // pegadas de lama até a porta
  }
  // ---- saída: batente e capacho ----
  R('#4a3420',108,162,40,2);R('#6a4a2c',112,164,32,10);R('#8a6a3a',112,164,32,1);R(limpa?'#8a3a3a':'#4a3a28',116,166,24,5);
  // ---- penumbra à noite (sem abajur, a casa fica no escuro) ----
  const esc=Math.max(0,.55-dl)*(L.luz?.35:1)*(L.janela?1:.55);if(esc>0){g.globalAlpha=Math.min(.5,esc*.8);R('#080a1e',0,0,240,176);g.globalAlpha=1}
  if(L.luz&&dl<.55){for(const [r,a] of [[70,.05],[48,.06],[26,.08]]){g.globalAlpha=a;R('#ffe0a0',224-r,90-r*.6,r*2,r*1.2);g.globalAlpha=1}}
}
const sh=(x,y,w,h)=>{g.globalAlpha=.3;R('#060608',x,y,w,h);g.globalAlpha=1};
window.SUBDRAW.casaP=drawCasaPInt;
})();

// ================= AGROPECUÁRIA · interior =================
// Valdomiro: compra e vende gado (preço muda todo dia), vende sementes e compra a colheita. O gado fica no curral dele enquanto o jogador não tem pasto.
(function(){
'use strict';
const hs=(a,b)=>rhs(a|0,b|0),N='Seu Valdomiro',MAXG=4,IDADE_BOI=12;
// culturas: dias para a colheita crescer, preço da semente e da colheita (centavos). A futura plantação usa esta tabela (window.AGRO_CULT).
const CULT=[
 {k:'milho',n:'Milho',sem:300,col:800,dias:6,cor:'#e8c040',esc:'#8a6a18'},
 {k:'trigo',n:'Trigo',sem:250,col:650,dias:5,cor:'#d8a838',esc:'#8a5e18'},
 {k:'girassol',n:'Girassol',sem:400,col:1100,dias:7,cor:'#f0c020',esc:'#7a5226'},
 {k:'abobora',n:'Abóbora',sem:500,col:1400,dias:8,cor:'#e08a2c',esc:'#8a4a14'},
 {k:'repolho',n:'Repolho',sem:200,col:550,dias:4,cor:'#58b058',esc:'#2f6a34'},
 {k:'tomate',n:'Tomate',sem:350,col:900,dias:5,cor:'#d83a2a',esc:'#7a1e18'},
 {k:'uva',n:'Uva',sem:800,col:2200,dias:10,cor:'#8a4a9a',esc:'#4a2a5a'}
];
window.CULT=CULT;
window.AGRO_CULT=CULT;
const BASE={bezerro:40000,boi:80000,vaca:90000},NOMEG={bezerro:'Bezerro',boi:'Boi',vaca:'Vaca leiteira'};
const novo=()=>({gado:[],vis:0});
window.AGROP=novo();
{const rs=reset;reset=function(){rs.apply(this,arguments);AGROP=novo()}}
if(window.alcMenu&&alcMenu.TAB)alcMenu.TAB.push(['agroP',()=>AGROP,v=>{AGROP=v&&v.gado?v:novo()}]);

// ---- ícones: pacote de semente (cor da cultura) e a colheita de cada uma ----
function grade(f){const m=[];for(let y=0;y<12;y++)m.push(Array(12).fill('.'));const set=(x,y,c)=>{if(x>=0&&x<12&&y>=0&&y<12)m[y][x]=c};
  const ell=(cx,cy,rx,ry,c)=>{for(let y=0;y<12;y++)for(let x=0;x<12;x++){const dx=(x-cx)/rx,dy=(y-cy)/ry;if(dx*dx+dy*dy<=1)set(x,y,c)}};
  const rect=(x,y,w,h,c)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)set(x+i,y+j,c)};
  f(set,ell,rect);return m.map(r=>r.join(''))}
CULT.forEach(c=>{
  const pal={o:'#14110e',a:c.cor,b:c.esc,w:'#f2eee2',p:c.esc,g:'#3f8a44',s:'#6a4a2c',l:'#ffffff40'};
  ICON['sem_'+c.k]={p:pal,m:grade((set,ell,rect)=>{rect(2,1,8,10,'o');rect(3,2,6,8,'p');rect(3,3,6,5,'w');ell(5.5,5,1.6,1.6,'a');rect(5,6,1,2,'g');rect(3,9,6,1,'a');rect(2,1,8,1,'o')})};
  ITEMS['sem_'+c.k]={n:'Semente de '+c.n.toLowerCase(),tip:'cresce em '+c.dias+' dias · a colheita vende na Agropecuária'};
  const m=grade((set,ell,rect)=>{
    if(c.k==='milho'){ell(5.5,6,2.4,5,'o');ell(5.5,6,1.8,4.4,'a');for(let y=2;y<10;y+=2)for(let x=4;x<8;x+=2)set(x,y,'b');rect(3,6,2,5,'g');rect(7,6,2,5,'g');set(5,10,'s')}
    else if(c.k==='trigo'){for(const x of [3,5,7]){rect(x,4,1,7,'s');ell(x,2.5,1,2.2,'a');set(x,1,'b')}rect(2,10,7,1,'g')}
    else if(c.k==='girassol'){ell(5.5,5.5,5,5,'o');ell(5.5,5.5,4.4,4.4,'a');ell(5.5,5.5,2.4,2.4,'b');set(5,5,'o')}
    else if(c.k==='abobora'){ell(5.5,7,5,3.8,'o');ell(5.5,7,4.4,3.2,'a');rect(5,6,1,4,'b');rect(5,2,2,2,'g');set(7,3,'g')}
    else if(c.k==='repolho'){ell(5.5,6,5,4.6,'o');ell(5.5,6,4.4,4,'a');rect(5,3,1,6,'b');rect(3,6,5,1,'b');set(7,5,'w')}
    else if(c.k==='tomate'){ell(5.5,6.5,4.6,4.2,'o');ell(5.5,6.5,4,3.6,'a');rect(4,2,3,2,'g');set(5,1,'g');set(4,5,'w')}
    else{for(const [x,y] of [[3,4],[5,4],[7,4],[4,6],[6,6],[5,8]])ell(x+.5,y+.5,1.4,1.4,'a');set(5,9,'b');rect(5,1,2,2,'g');rect(6,3,1,1,'s')}});
  ICON['col_'+c.k]={p:{o:'#14110e',a:c.cor,b:c.esc,w:'#f2eee2',g:'#3f8a44',s:'#6a4a2c'},m:m};
  ITEMS['col_'+c.k]={n:c.n+' (colheita)',tip:'venda na Agropecuária. O preço muda todo dia.'};
});

// ---- mercado: o preço muda todo dia (±8%) ----
const mer=d=>.92+.16*hs(d*13+5,77);
const R100=v=>Math.round(v/100)*100;
const tipo=a=>a.k==='bezerro'&&day()-a.dia>=IDADE_BOI?'boi':a.k;
function valorGado(a){const k=tipo(a);let b=BASE[k];if(k==='bezerro')b=BASE.bezerro+(BASE.boi-BASE.bezerro)*Math.min(1,(day()-a.dia)/IDADE_BOI);return R100(b*mer(day())*.85)}
const compraGado=k=>R100(BASE[k]*mer(day()));
// ---- leite: cada vaca dá 4 litros por dia (a partir do dia seguinte à compra) e guarda até 8 (2 dias); coleta no estábulo; o Valdomiro compra a R$ 7,00 o litro (±10% por dia); dá para beber ----
const LEITE_P=700,LT_DIA=4,LT_MAX=8;
ICON.leite={p:{o:'#14110e',w:'#f4f1ea',b:'#b8c8d8',c:'#c8402c',g:'#d8d4c8'},m:grade((set,ell,rect)=>{rect(3,0,6,2,'o');rect(4,0,4,1,'c');rect(2,2,8,10,'o');rect(3,2,6,9,'w');rect(3,5,6,3,'b');rect(3,8,6,1,'g');rect(4,5,4,1,'w');rect(3,10,6,1,'g')})};
ITEMS.leite={n:'Leite',tip:'dá para beber (devolve um pouco de fome) ou vender na Agropecuária',use:function(){P.F=Math.min(100,P.F+12);say('Um copo de leite fresco, ainda frio. A fome recua um pouco.')}};
const precoLeite=()=>Math.round(LEITE_P*(.9+.2*hs(day()*5+9,31))/10)*10;
const leiteAcum=a=>tipo(a)==='vaca'?Math.min(LT_MAX,LT_DIA*Math.max(0,day()-(a.ld!=null?a.ld:a.dia))):0;
window.gadoLeite=()=>AGROP.gado.reduce((n,a)=>n+leiteAcum(a),0);
window.gadoOrdenha=()=>{let n=0;AGROP.gado.forEach(a=>{if(tipo(a)==='vaca'){n+=leiteAcum(a);a.ld=day()}});if(n)pack.leite=(pack.leite|0)+n;return n};
const precoCol=(c,i)=>Math.round(c.col*(.9+.2*hs(day()*5+i,31))/10)*10;
const humor=()=>{const m=mer(day());return m>1.04?'Mercado aquecido hoje: o gado está valendo mais.':m<.96?'Mercado fraco hoje: o gado está valendo menos.':'Mercado normal hoje.'};

// ---- cena ----
SC.agro={w:240,x0:10,x1:230,y0:56,y1:156,sol:[[96,60,134,16],[10,56,54,46],[14,112,22,22],[198,98,28,18],[160,124,24,10]]};
ABRE.agro=h=>h>=7&&h<18;
FECH.agro='A agropecuária está fechada. Abre das 7h às 18h.';
OBS.agro=[{x:150,y:92,my:-30,r:34,f(){balcao()}},{x:128,y:160,f(){go('rural',166,134)}}];
OBS.rural.push({x:166,y:134,my:-24,r:22,f(){entrar('agro',128,148)}});
{const g0=go;go=function(s,x,y){const r=g0.apply(this,arguments);if(s==='agro'&&prim('agro'))say('Cheiro de ração, couro e terra molhada. Sacos de semente até o teto e um quadro-negro com o preço do gado.',6);return r}}

// ---- balcão e painel da loja ----
let aba='sem',msg='';
const gadoOn=()=>(window.gadoLiberado&&gadoLiberado())||AGROP.gado.length>0; // comprar gado só com o curral no terreno (curral.js); quem já tem rebanho continua podendo vender
window.gadoNoCurral=()=>AGROP.gado.map(a=>tipo(a));window.gadoMax=()=>MAXG;
const FOICE_P=15000,CEIFA_P=75000,ENXADA_P=4500,REGADOR_P=3500,REGADORG_P=12000,REGADORX_P=60000,TRATOR_P=500000,CURRAL_P=100000;
function balcao(){
  if(dlg||P.dead)return;
  if(!AGROP.vis){AGROP.vis=1;lembrar('agro1',N,'A Agropecuária compra e vende gado (o preço muda todo dia), vende sementes e compra a colheita. O gado fica no meu estábulo, no terreno da Casa da Roça: no máximo '+MAXG+' cabeças. O curral eu compro lá também.');
    return talk([[N,'Bom dia! Aqui é a Agropecuária. Eu compro e vendo gado, vendo semente e compro o que o senhor colher.'],[N,'Gado o senhor cria no estábulo do seu terreno, até quatro cabeças. O estábulo eu vendo aqui nas ferramentas. Bezerro vira boi em doze dias e vale o dobro, mas o mercado muda todo dia.'],[N,'Dá uma olhada no quadro-negro. Qualquer coisa é só falar.']],()=>abre('gado'))}
  abre(aba)
}
function abre(a){aba=a||aba;msg='';bagMode='agr';bagOpen=true;$('bag').hidden=false;$('mm').hidden=true;ui=true;render()}
function dias(a){const d=day()-a.dia;return d<=0?'chegou hoje':d===1?'1 dia':d+' dias'}
function render(){
  let h='<div class="it"><b>Agropecuária · '+N+'</b><span>'+(msg||humor())+'</span><span>'+fm(money)+'</span></div>';
  if(aba==='gado'&&!gadoOn())aba='sem';
  h+='<div class="it" style="position:sticky;top:0;z-index:2;background:#10122a;padding:.2em 0">'+[...(gadoOn()?[['gado','Gado']]:[]),['sem','Sementes'],['fer','Ferramentas'],['col','Colheita'],['pre','Preços']].map(t=>'<button class="b" data-j="agr_t_'+t[0]+'"'+(t[0]===aba?' style="outline:2px solid #ffd21a"':'')+'>'+t[1]+'</button>').join('')+'<button class="b" data-x="1">Sair</button></div>';
  if(aba==='gado'){
    h+='<div class="it"><b>Comprar</b></div>';
    if(!(window.gadoLiberado&&gadoLiberado()))h+='<div class="it"><span>Para criar animais você precisa de um estábulo no seu terreno. Ele é vendido na aba de ferramentas.</span></div>';
    else ['bezerro','boi','vaca'].forEach(k=>{const p=compraGado(k),cheio=AGROP.gado.length>=MAXG;
      h+='<div class="it"><span>'+NOMEG[k]+' · '+fm(p)+'</span><span>'+(k==='bezerro'?'vira boi em '+IDADE_BOI+' dias':k==='boi'?'pronto para vender':LT_DIA+' litros de leite por dia')+'</span><button class="b" data-j="agr_cg_'+k+'"'+(money<p||cheio?' disabled':'')+'>Comprar</button></div>'});
    h+='<div class="it"><b>Seu rebanho ('+AGROP.gado.length+'/'+MAXG+')</b></div>';
    if(!AGROP.gado.length)h+='<div class="it"><span>Nenhum animal no estábulo.</span></div>';
    AGROP.gado.forEach((a,i)=>{h+='<div class="it"><span>'+NOMEG[tipo(a)]+' · '+dias(a)+'</span><span>vale hoje '+fm(valorGado(a))+(tipo(a)==='vaca'?' · leite pronto: '+leiteAcum(a)+' L':'')+'</span><button class="b" data-j="agr_vg_'+i+'">Vender</button></div>'});
  }else if(aba==='fer'){
    const tem=window.combateTem&&combateTem('enxada');
    h+='<div class="it">'+ico('enxada',24)+'<span>Enxada · '+fm(ENXADA_P)+'</span><span>'+(tem?'Você já tem uma enxada. Equipe em Mochila > Equipamentos.':'Equipada no terreno da Casa da Roça, cava os canteiros. Depois é só plantar as sementes.')+'</span>'+(tem?'':'<button class="b" data-j="agr_fe"'+(money<ENXADA_P?' disabled':'')+'>Comprar</button>')+'</div>';
    const temF=window.combateTem&&combateTem('foice'),temC=window.combateTem&&combateTem('ceifadeira');
    h+='<div class="it">'+ico('foice',24)+'<span>Foice · '+fm(FOICE_P)+'</span><span>'+(temF?'Você já tem uma foice. Equipe em Mochila > Equipamentos.':'Equipada no terreno da Casa da Roça, colhe 4 quadrados (2x2) de uma vez.')+'</span>'+(temF?'':'<button class="b" data-j="agr_ff"'+(money<FOICE_P?' disabled':'')+'>Comprar</button>')+'</div>';
    h+='<div class="it">'+ico('ceifadeira',24)+'<span>Ceifadeira · '+fm(CEIFA_P)+'</span><span>'+(temC?'Você já tem uma ceifadeira. Equipe em Mochila > Equipamentos.':'Equipada no terreno da Casa da Roça, colhe 9 quadrados (3x3) de uma vez.')+'</span>'+(temC?'':'<button class="b" data-j="agr_fc"'+(money<CEIFA_P?' disabled':'')+'>Comprar</button>')+'</div>';
    const temR=(pack.regador|0)>0;
    h+='<div class="it">'+ico('regador',24)+'<span>Regador · '+fm(REGADOR_P)+'</span><span>'+(temR?'Você já tem um regador. Equipe em Mochila > Equipamentos.':'Encha no poço do terreno e regue a horta todo dia.')+'</span>'+(temR?'':'<button class="b" data-j="agr_fr"'+(money<REGADOR_P?' disabled':'')+'>Comprar</button>')+'</div>';
    const temG=(pack.regadorG|0)>0;
    h+='<div class="it">'+ico('regadorG',24)+'<span>Regador grande · '+fm(REGADORG_P)+'</span><span>'+(temG?'Você já tem um regador grande.':'Leva 30 de água e rega 4 quadrados de uma vez.')+'</span>'+(temG?'':'<button class="b" data-j="agr_fg"'+(money<REGADORG_P?' disabled':'')+'>Comprar</button>')+'</div>';
    const temX=(pack.regadorX|0)>0;
    h+='<div class="it">'+ico('regadorX',24)+'<span>Regador gigante · '+fm(REGADORX_P)+'</span><span>'+(temX?'Você já tem um regador gigante.':'Leva 90 de água e rega 9 quadrados de uma vez (3x3).')+'</span>'+(temX?'':'<button class="b" data-j="agr_fx"'+(money<REGADORX_P?' disabled':'')+'>Comprar</button>')+'</div>';
    const temT=!!(window.tratorTem&&tratorTem()),semLote=!(window.CASAP&&CASAP.lote);
    const temCur=!!(window.CASAP&&CASAP.curral);
    h+='<div class="it">'+ico('madeira',24)+'<span>Estábulo · '+fm(CURRAL_P)+'</span><span>'+(temCur?'Você já tem um estábulo no terreno.':semLote?'Precisa do terreno da Casa da Roça.':'Ocupa 4x3 quadrados no canto da horta (cima, à direita). Cabem '+MAXG+' animais.')+'</span>'+(temCur||semLote?'':'<button class="b" data-j="agr_cur"'+(money<CURRAL_P?' disabled':'')+'>Comprar</button>')+'</div>';
    h+='<div class="it">'+ico('trator',24)+'<span>Trator · '+fm(TRATOR_P)+'</span><span>'+(temT?'Você já tem um trator, estacionado no terreno.':semLote?'Precisa do terreno da Casa da Roça. Ele nunca sai de lá.':'Fica no terreno. Ara, planta e rega faixas de 2 quadrados.')+'</span>'+(temT||semLote?'':'<button class="b" data-j="agr_ft"'+(money<TRATOR_P?' disabled':'')+'>Comprar</button>')+'</div>';
  }else if(aba==='pre'){
    CULT.forEach((c,i)=>{h+='<div class="it">'+ico('col_'+c.k,24)+'<span>'+c.n+'</span><span>'+fm(precoCol(c,i))+' cada</span></div>'});
    h+='<div class="it">'+ico('madeira',24)+'<span>Madeira</span><span>'+fm(window.MADEIRA_P)+' cada</span></div>';
    h+='<div class="it">'+ico('leite',24)+'<span>Leite</span><span>'+fm(precoLeite())+' o litro</span></div>';
  }else if(aba==='sem'){
    CULT.forEach((c,i)=>{h+='<div class="it">'+ico('sem_'+c.k,24)+'<span>'+c.n+' · '+fm(c.sem)+'</span><span>'+c.dias+' dias · ~'+fm(c.col)+'</span><button class="b" data-j="agr_cs1_'+i+'"'+(money<c.sem?' disabled':'')+'>+1</button><button class="b" data-j="agr_cs5_'+i+'"'+(money<c.sem*5?' disabled':'')+'>+5</button></div>'});
  }else{
    let n=0;
    CULT.forEach((c,i)=>{const q=pack['col_'+c.k]|0;if(q>0){n++;const p=precoCol(c,i);
      h+='<div class="it">'+ico('col_'+c.k,24)+'<span>'+c.n+' ×'+q+' · '+fm(p)+' cada</span><button class="b" data-j="agr_v1_'+i+'">Vender 1</button>'+(q>1?'<button class="b" data-j="agr_vt_'+i+'">Todos</button>':'')+'</div>'}});
    if((pack.madeira|0)>0){n++;const q=pack.madeira|0;h+='<div class="it">'+ico('madeira',24)+'<span>Madeira ×'+q+' · '+fm(window.MADEIRA_P)+' cada</span><button class="b" data-j="agr_vm1">Vender 1</button>'+(q>1?'<button class="b" data-j="agr_vmt">Todas</button>':'')+'</div>'}
    if((pack.leite|0)>0){n++;const q=pack.leite|0;h+='<div class="it">'+ico('leite',24)+'<span>Leite ×'+q+' · '+fm(precoLeite())+' o litro</span><button class="b" data-j="agr_vl1">Vender 1</button>'+(q>1?'<button class="b" data-j="agr_vlt">Todos</button>':'')+'</div>'}
    if(n)h+='<div class="it"><button class="b" data-j="agr_vall">Vender tudo</button></div>';
    else h+='<div class="it"><span>Você não tem colheita nem madeira para vender. Compre sementes, plante, ou derrube as árvores mortas do terreno.</span></div>';
  }
  $('bag').innerHTML=h;
}
EXTR.agr=render;
EXTH.agr=function(j){
  const a=j.split('_'),op=a[1],k=a.slice(2).join('_');
  if(op==='t'){aba=k;msg='';return render()}
  if(op==='cg'){const p=compraGado(k);if(!(window.gadoLiberado&&gadoLiberado())||!BASE[k]||money<p||AGROP.gado.length>=MAXG)return;money-=p;AGROP.gado.push({k:k,dia:day()});msg='Comprei '+NOMEG[k].toLowerCase()+' por '+fm(p)+'. Já está no curral.'}
  else if(op==='fe'){if(!window.combateDarArma||combateTem('enxada')||money<ENXADA_P)return;money-=ENXADA_P;combateDarArma('enxada');msg='Comprei a enxada por '+fm(ENXADA_P)+'. Ela foi para o quadrado F, pronta para cavar no terreno.'}
  else if(op==='ff'){if(!window.combateDarArma||combateTem('foice')||money<FOICE_P)return;money-=FOICE_P;combateDarArma('foice');msg='Comprei a foice por '+fm(FOICE_P)+'. Equipe no F ou R e golpeie de frente para as plantas maduras.'}
  else if(op==='fc'){if(!window.combateDarArma||combateTem('ceifadeira')||money<CEIFA_P)return;money-=CEIFA_P;combateDarArma('ceifadeira');msg='Comprei a ceifadeira por '+fm(CEIFA_P)+'. Equipe no F ou R e golpeie de frente para as plantas maduras.'}
  else if(op==='fr'){if((pack.regador|0)>0||money<REGADOR_P)return;money-=REGADOR_P;pack.regador=1;NT.regAgua=0;
    if(window.combateRapido){combateRapido('F');const rp=NT.rapido;if(rp){const s={t:'item',id:'regador'};if(!rp.R)rp.R=s;else if(!rp.F)rp.F=s}}
    lembrar('horta3','Casa da Roça','Comprei um regador. Encho no poço do terreno, equipo no F ou R e uso de frente para a terra arada. A planta precisa de água todo dia: três dias secos e ela morre.');
    msg='Comprei o regador por '+fm(REGADOR_P)+'. Vazio: encha no poço do terreno.'}
  else if(op==='fg'){if((pack.regadorG|0)>0||money<REGADORG_P)return;money-=REGADORG_P;pack.regadorG=1;NT.regAguaG=0;
    if(window.combateRapido){combateRapido('F');const rp=NT.rapido;if(rp){const s={t:'item',id:'regadorG'};if(!rp.R)rp.R=s;else if(!rp.F)rp.F=s}}
    msg='Comprei o regador grande por '+fm(REGADORG_P)+'. Vazio: encha no poço do terreno.'}
  else if(op==='ft'){if(!window.tratorComprar||(window.tratorTem&&tratorTem())||money<TRATOR_P||!(window.CASAP&&CASAP.lote))return;money-=TRATOR_P;tratorComprar();
    lembrar('trator1','Casa da Roça','Comprei um trator. Ele está estacionado no meu terreno, perto da casa, e nunca sai de lá. Subo nele com a tecla de ação; F troca o implemento (arado, plantadeira, regador), R troca a semente e E desce.');
    msg='Comprei o trator por '+fm(TRATOR_P)+'. Ele está estacionado no terreno da Casa da Roça.'}
  else if(op==='cur'){if(!(window.CASAP&&CASAP.lote)||CASAP.curral||money<CURRAL_P)return;
    const hh=(window.hortaApi&&hortaApi.H())||{};if(Object.keys(hh).some(q=>{const a=q.split(',');return curralCel(+a[0],+a[1])}))return say('Tem canteiro ou planta no canto onde fica o estábulo (cima, à direita). Preciso colher e liberar aquele pedaço antes.',6);
    money-=CURRAL_P;CASAP.curral=1;lembrar('curral1','Casa da Roça','Comprei um estábulo. Fica no canto de cima, à direita da horta, e ocupa 4x3 quadrados. Cabem '+MAXG+' animais. Bezerro, boi e vaca eu compro na Agropecuária.');
    msg='Comprei o estábulo por '+fm(CURRAL_P)+'. Já está montado no terreno, no canto da horta.'}
  else if(op==='fx'){if((pack.regadorX|0)>0||money<REGADORX_P)return;money-=REGADORX_P;pack.regadorX=1;NT.regAguaX=0;
    if(window.combateRapido){combateRapido('F');const rp=NT.rapido;if(rp){const s={t:'item',id:'regadorX'};if(!rp.R)rp.R=s;else if(!rp.F)rp.F=s}}
    msg='Comprei o regador gigante por '+fm(REGADORX_P)+'. Vazio: encha no poço do terreno.'}
  else if(op==='vg'){const g=AGROP.gado[+k];if(!g)return;const v=valorGado(g);money+=v;AGROP.gado.splice(+k,1);msg='Vendi '+NOMEG[tipo(g)].toLowerCase()+' por '+fm(v)+'.'}
  else if(op==='cs1'||op==='cs5'){const c=CULT[+k],q=op==='cs5'?5:1;if(!c||money<c.sem*q)return;money-=c.sem*q;pack['sem_'+c.k]=(pack['sem_'+c.k]||0)+q;msg='Comprei '+q+' semente'+(q>1?'s':'')+' de '+c.n.toLowerCase()+'. Cresce em '+c.dias+' dias.'}
  else if(op==='v1'||op==='vt'){const c=CULT[+k];if(!c)return;const q=pack['col_'+c.k]|0,n=op==='vt'?q:1;if(q<n||n<1)return;const p=precoCol(c,+k)*n;pack['col_'+c.k]-=n;money+=p;msg='Vendi '+n+' de '+c.n.toLowerCase()+' por '+fm(p)+'.'}
  else if(op==='vm1'||op==='vmt'){const q=pack.madeira|0,n=op==='vmt'?q:1;if(q<n||n<1)return;const p=window.MADEIRA_P*n;pack.madeira-=n;money+=p;msg='Vendi '+n+' madeira'+(n>1?'s':'')+' por '+fm(p)+'.'}
  else if(op==='vl1'||op==='vlt'){const q=pack.leite|0,n=op==='vlt'?q:1;if(q<n||n<1)return;const p=precoLeite()*n;pack.leite-=n;money+=p;msg='Vendi '+n+(n>1?' litros':' litro')+' de leite por '+fm(p)+'.'}
  else if(op==='vall'){let tot=(pack.madeira|0)*window.MADEIRA_P+(pack.leite|0)*precoLeite();pack.madeira=0;pack.leite=0;CULT.forEach((c,i)=>{const q=pack['col_'+c.k]|0;if(q>0){tot+=precoCol(c,i)*q;pack['col_'+c.k]=0}});if(tot){money+=tot;msg='Vendi toda a colheita por '+fm(tot)+'.'}}
  render();
};

// ---- desenho do interior ----
function drawAgroInt(){
  const t0=typeof t==='number'?t:0,dl=daylight();
  // piso de tábua gasta
  for(let y=36;y<176;y+=8){const o=(((y-36)/8)%2)*17;for(let x=-17;x<240;x+=34){const v=hs(x+o+3,y);R(v<.4?'#8a7452':v<.7?'#7e6a4a':'#86704e',x+o,y,34,8);R('#5a4a32',x+o,y+7,34,1);R('#5a4a32',x+o,y,1,8);if(v>.82)R('#6a5a3c',x+o+6,y+3,10,1)}}
  for(let i=0;i<30;i++)R(i%2?'#a89466':'#6a5a3c',Math.floor(hs(i,41)*232),40+Math.floor(hs(i,42)*130),2+i%4,1); // palha e terra
  // parede de tábuas, friso e rodapé
  R('#b09468',0,0,240,34);for(let x=0;x<240;x+=8){R('#9a7e56',x,0,1,34);R('#c4a87a',x+4,0,1,34)}
  R('#6a4a2c',0,34,240,12);R('#8a6642',0,34,240,2);R('#4a3420',0,45,240,1);for(let x=0;x<240;x+=16)R('#4a3420',x,36,1,8);
  R('#4a3420',0,0,240,3);R('#6a4a2c',0,0,240,1);
  // prateleiras com pacotes de semente de todas as culturas
  R('#4a3420',6,2,104,34);R('#8a6642',7,3,102,32);
  for(let r=0;r<3;r++){const sy=5+r*10;for(let i=0;i<12;i++){const c=CULT[(i+r*2)%CULT.length],px=9+i*8;R('#2a1c10',px,sy,7,9);R(c.esc,px+1,sy+1,5,8);R('#f2eee2',px+1,sy+2,5,4);R(c.cor,px+2,sy+3,3,2)}R('#6a4a2c',7,sy+9,102,2);R('#a8845a',7,sy+9,102,1)}
  // quadro-negro com a vaca e os preços
  R('#4a3420',118,4,64,30);R('#2a3a30',120,6,60,26);R('#8a6642',118,4,64,1);
  {const e='#e8e8e0';R(e,130,16,14,8);R(e,128,14,5,5);R(e,127,15,1,2);R(e,132,24,2,4);R(e,141,24,2,4);R(e,144,16,1,5);R('#2a3a30',131,16,3,3);R('#2a3a30',139,19,3,3);
   for(let i=0;i<4;i++){R('#c8c8c0',152,10+i*6,14,1);R(e,170+((i*3)%6),10+i*6,5,1)}R('#e8c14a',152,28,6,2)}
  // janela com cortina
  R('#4a3420',188,4,38,30);R('#f0e8d6',190,6,34,26);
  {const sk=dl>.55?['#8ac4e8','#b8dcf0']:dl>.25?['#e89a6a','#f2c890']:['#101830','#1c2a4a'];R(sk[0],192,8,30,22);R(sk[1],192,20,30,10);R('#4a8a3a',192,26,30,4);R('#f0e8d6',206,8,2,22);R('#f0e8d6',192,18,30,2)}
  R('#2f6a3c',188,4,7,30);R('#3f8a4c',188,4,1,30);R('#2f6a3c',219,4,7,30);R('#3f8a4c',225,4,1,30);
  // arreios e cordas na parede
  R('#4a3420',186,36,2,3);R('#8a5a30',187,38,1,6);R('#6a3a1c',184,42,6,3);R('#6a3a1c',180,36,1,0);
  // pilhas de sacos e fardo (esquerda)
  for(const [sx,sy,c] of [[12,60,'#c8a060'],[28,60,'#9ab070'],[44,60,'#d8b070'],[20,70,'#b89050'],[36,70,'#c8a060'],[12,80,'#9ab070'],[28,80,'#c8a060'],[44,80,'#b89050']]){R('#00000030',sx,sy+11,14,2);R(c,sx,sy,14,11);R('#a07a3c',sx,sy,14,1);R('#a07a3c',sx,sy+10,14,1);R('#e8e0d0',sx+3,sy+3,8,3);R('#8a6a3a',sx+5,sy+4,4,1)}
  R('#c8a060',14,96,22,10);R('#e0c080',14,96,22,2);R('#a07a3c',14,100,22,1);for(let i=0;i<22;i+=5)R('#6a4a2c',14+i,96,1,10);
  // balcão com caixa registradora, balança e pote de balas
  R('#4a3420',96,60,134,16);R('#7a5a38',96,60,134,6);R('#9a7a52',96,60,134,1);R('#5a4028',98,68,130,8);for(let x=98;x<226;x+=14){R('#6a4a2c',x,69,12,6);R('#4a3420',x,69,12,1)}
  R('#3a3a42',102,52,16,9);R('#5a5a64',103,53,14,4);R('#7ab0d0',105,54,6,2);R('#2a2a30',103,58,14,2);
  R('#6a6e76',134,56,14,4);R('#8a8e96',136,52,10,4);R('#c8ccd4',137,52,8,1);R('#2a2a30',140,48,1,5);
  R('#e8e0d0',176,54,7,7);R('#d83a4a',177,50,5,4);R('#f0e8d6',177,55,5,1);
  R('#8a8e96',200,56,18,4);R('#c8a060',202,53,5,3);R('#e8c040',209,52,3,5);R('#e08a2c',213,54,4,3); // amostras de milho e abóbora
  person(132,64,{h:'#9a9a9a',s:'#d9a87a',b:'#3a6a3a',l:'#4a3a2a'});R('#c8a860',126,48,13,2);R('#e0c078',129,45,8,3);R('#8a6a30',129,47,8,1);R('#9a9a9a',129,58,6,1);
  // barril de grãos e caixotes de verdura (direita)
  R('#00000030',14,134,22,2);R('#6a4a2c',14,114,22,20);R('#8a6642',14,114,22,3);R('#e8c040',16,116,18,5);R('#4a3420',14,124,22,1);R('#4a3420',14,131,22,1);R('#8a8e96',24,112,2,5);R('#8a8e96',22,112,6,1);
  R('#00000030',198,114,28,2);R('#7a5836',198,100,28,15);R('#9a7446',198,100,28,2);R('#4a3420',198,108,28,1);for(let i=0;i<4;i++){R('#3f8a44',200+i*6,96,5,5);R('#58b058',201+i*6,96,3,1)}R('#e08a2c',221,98,4,3);
  // banco de madeira e cachorro dormindo
  R('#6a4a2c',160,124,24,3);R('#8a6642',160,124,24,1);R('#4a3420',162,127,2,7);R('#4a3420',180,127,2,7);
  {const br=Math.floor(t0*1.3)%2;R('#00000028',100,146,20,2);R('#c8a060',100,138,18,8-br);R('#e0c080',102,138,12,2);R('#a07a3c',112,140,5,4);R('#8a5a30',100,140,4,6);R('#1a1410',101,141,2,1);if(Math.floor(t0*.5)%2){R('#e8e0d0',121,134,2,1);R('#e8e0d0',123,132,3,1)}}
  // saída e capacho
  R('#6a5a44',0,160,240,16);R('#3a2a1a',0,160,240,2);R('#2a1c10',110,157,36,19);R('#4a3420',112,159,32,17);R('#8aa86a',114,162,12,11);R('#8aa86a',130,162,12,11);R('#e8f4ff',116,164,3,6);R('#e8f4ff',132,164,3,6);
  R('#8a7a50',106,148,44,9);R('#a89a6a',108,150,40,1);R('#a89a6a',108,154,40,1);
}
window.SUBDRAW.agro=drawAgroInt;
})();

// ---- conversa com os moradores que passam pela estrada ----
(function(){
const NOMES=['Zé','Dona Lurdes','Tião','Cida','Nenê','Dona Preta','Chico','Maria do Carmo','Zeca','Dona Neuza','Osmar','Rosinha'];
const L=[
 'Bom dia. Se o senhor procura peixe, o pesqueiro está com tilápia boa essa semana.',
 'O Valdomiro, da agropecuária, anda pagando bem no gado. Pelo menos é o que dizem.',
 'Esse sol de roça não perdoa. Só falta uma sombra e uma água gelada.',
 'Quem precisa de serviço aqui acha. Fazenda sempre quer braço.',
 'Quando chove a estrada de terra vira lama. Anda com cuidado.',
 'O padre Tomé reza missa na igrejinha. Eu não perco uma.',
 'Tem uma casa velha no meio do mato, à venda por mil reais. Dizem que o terreno é bom.',
 'Ônibus aqui passa pouco. Quem não tem caminhonete caminha mesmo.',
 'Cuidado com o Bar do Maluco. O nome não é à toa.',
 'Milho dá bonito nessa terra. Terra boa é a de beira de riacho.',
 'Minha vaca fugiu de novo. Se o senhor vir uma malhada solta, me avisa.',
 'Vai chover. Meu joelho nunca erra.',
 'Isso aqui era tudo mato quando eu era menino. Hoje já tem até asfalto.',
 'O posto de saúde atende de manhã. Se não estiver bem, vá lá.'
];
const B=[
 'Amigo, o senhor está bem? Aqui na roça a gente cuida um do outro. Senta, bebe uma água.',
 'O senhor cheira a pinga desde cedo. Vai com calma, a estrada é comprida.',
 'Já vi esse caminho levar muita gente embora. Beba água e vá para casa.'
];
window.pedFalaRural=function(o){
  if(dlg||P.dead)return;
  if(!o.nome)o.nome=NOMES[Math.floor(Math.random()*NOMES.length)];
  const pk=a=>a[Math.floor(Math.random()*a.length)];
  talk([[o.nome,notaBebado()&&Math.random()<.6?pk(B):pk(L)]]);
};
})();

// ================= SINUCA DO BAR DO MALUCO (minigame: você contra um freguês, valendo dinheiro) =================
// Regras (sinuca simplificada, "bola 8"): você joga as vermelhas (3), o rival as azuis (3). Encaçapou uma das suas, joga de novo.
// Depois de limpar as suas, a preta (8) decide. Encaçapar a preta antes da hora, ou junto com a branca, perde o jogo.
// Aposta de R$ 5 a R$ 20 (o rival cobre o mesmo valor): ganhou, leva o bolo inteiro; perdeu, perde o que apostou.
(function(){
'use strict';
const TX0=22,TX1=218,TY0=46,TY1=134,BR=3,PR=5.6; // feltro e bola
const PKT=[[TX0,TY0],[120,TY0-1],[TX1,TY0],[TX0,TY1],[120,TY1+1],[TX1,TY1]];
const CORB={r:'#d8382c',a:'#2a5ac8','8':'#1a1a1e',c:'#f4f0e4'};
const MASK=[[2,3],[1,5],[0,7],[0,7],[0,7],[1,5],[2,3]]; // [início,largura] de cada linha da bola (7x7)
const APOSTAS=[500,1000,1500,2000];
// quanto maior a aposta, melhor joga o rival: erro de mira (rad), erro de força, chance de escolher mal a tacada
const DIF=[{n:'Fácil',ang:.058,pw:.09,ruim:.3},{n:'Médio',ang:.04,pw:.06,ruim:.14},{n:'Difícil',ang:.022,pw:.035,ruim:.05},{n:'Mestre',ang:.008,pw:.015,ruim:0}];
const difDe=ap=>DIF[Math.max(0,APOSTAS.indexOf(ap))];
const rnd=(a,b)=>a+Math.random()*(b-a);
const gauss=()=>{let u=0;for(let i=0;i<4;i++)u+=Math.random();return (u-2)/.58};
let aposta=1000,rival=null,trocaCor=false; // trocaCor: este jogo você joga com as azuis (a lógica continua 'r' = suas, 'a' = do rival; só a cor desenhada muda)
window.SINUCA={get aposta(){return aposta}};

function monta(){
  const B=[{k:'c',x:66,y:90,vx:0,vy:0,v:true}];
  const ord=['r','a','a','r','8','r','a']; // 7 bolas: 3 suas, 3 do rival e a preta no meio da 3ª fileira
  const lin=[[1],[2],[3],[1]];let n=0;
  const emb=['r','r','r','a','a','a'];for(let i=emb.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[emb[i],emb[j]]=[emb[j],emb[i]]} // sorteia onde ficam as 6 bolas coloridas
  emb.splice(2,0,'8'); // a preta fica sempre no miolo do triângulo
  void ord;
  lin.forEach((L,ci)=>{for(let j=0;j<L;j++){const x=150+ci*5.5,y=90+(j-(L-1)/2)*6.3;B.push({k:emb[n++],x:x,y:y,vx:0,vy:0,v:true})}});
  return B;
}
function resto(c,k){return c.B.filter(b=>b.v&&b.k===k).length}
function alvoDe(c,quem){const g=quem==='p'?'r':'a';return resto(c,g)>0?g:'8'}

window.sinucaIniciar=function(nome,apostaC){
  if(P.dead||mg.on)return;
  if(money<apostaC)return say('Não tenho dinheiro para essa aposta.',3);
  money-=apostaC;window.__sinPos={sc:sc,x:P.x,y:P.y}; // onde o jogador estava, para voltar ao mesmo lugar
  mt=0;$('msg').textContent='';keys.ArrowLeft=keys.ArrowRight=keys.ArrowUp=keys.ArrowDown=false;
  mg={on:true,ext:true,tipo:'sinuca',st:'task',t:0,pv:{}};
  trocaCor=Math.random()<.5;const eu=Math.random()<.5; // sorteios: de que cor você joga e quem abre
  mg.c={n:nome,ap:apostaC,B:monta(),vez:eu?'p':'n',fase:eu?'mira':'pensa',ang:Math.PI*.0,pot:0,hold:0,pw:0,pdir:1,msg:eu?'Sua vez. Mire e solte a tacada.':nome+' abre o jogo.',mt:2.5,pensa:0,fim:null,desiste:0,tacadas:0,piscaC:0};
  // mira inicial: da branca para o meio do triângulo
  const c=mg.c,b=c.B[0];c.ang=Math.atan2(90-b.y,150-b.x);
};

function paraTudo(c){return c.B.every(b=>!b.v||(Math.abs(b.vx)<.01&&Math.abs(b.vy)<.01))}
function tacada(c,ang,pot){
  const b=c.B[0];c.tac={quem:c.vez,ant:resto(c,c.vez==='p'?'r':'a'),potados:[],cue:false,p8:false};
  const sp=70+pot*270;b.vx=Math.cos(ang)*sp;b.vy=Math.sin(ang)*sp;c.fase='rola';c.tacadas++;c.msg='';
}
function fisica(c,dt){
  const n=Math.ceil(dt*120),h=dt/n;
  for(let s=0;s<n;s++){
    for(const b of c.B){
      if(!b.v)continue;
      const sp=Math.hypot(b.vx,b.vy);
      if(sp>0){const ns=Math.max(0,sp-(7+.85*sp)*h);if(ns<4){b.vx=b.vy=0}else{b.vx*=ns/sp;b.vy*=ns/sp}}
      b.x+=b.vx*h;b.y+=b.vy*h;
      // caçapas
      let caiu=false;for(const [px,py] of PKT){if(Math.hypot(b.x-px,b.y-py)<PR+(px===120?1:.4)){caiu=true;break}}
      if(caiu){b.v=false;b.vx=b.vy=0;b.cai=.6;if(c.tac){if(b.k==='c')c.tac.cue=true;else if(b.k==='8')c.tac.p8=true;else c.tac.potados.push(b.k)}continue}
      const e=.82;
      if(b.x<TX0+BR){b.x=TX0+BR;b.vx=Math.abs(b.vx)*e}else if(b.x>TX1-BR){b.x=TX1-BR;b.vx=-Math.abs(b.vx)*e}
      if(b.y<TY0+BR){b.y=TY0+BR;b.vy=Math.abs(b.vy)*e}else if(b.y>TY1-BR){b.y=TY1-BR;b.vy=-Math.abs(b.vy)*e}
    }
    for(let i=0;i<c.B.length;i++){const a=c.B[i];if(!a.v)continue;
      for(let j=i+1;j<c.B.length;j++){const d=c.B[j];if(!d.v)continue;
        const dx=d.x-a.x,dy=d.y-a.y,q=Math.hypot(dx,dy),m=2*BR;
        if(q<m&&q>0){
          const nx=dx/q,ny=dy/q,ov=(m-q)/2;a.x-=nx*ov;a.y-=ny*ov;d.x+=nx*ov;d.y+=ny*ov;
          const rv=(a.vx-d.vx)*nx+(a.vy-d.vy)*ny;
          if(rv>0){const im=rv*.96;a.vx-=im*nx;a.vy-=im*ny;d.vx+=im*nx;d.vy+=im*ny}
        }
      }
    }
  }
}
function fimTacada(c){
  const T=c.tac,quem=T.quem,outro=quem==='p'?'n':'p',meu=quem==='p'?'r':'a',nome=quem==='p'?'Você':c.n;
  c.tac=null;
  if(T.p8){
    const limpa=T.ant===0&&!T.cue;
    c.fim=limpa?quem:outro;c.fase='fim';c.t=0;
    c.msg=limpa?(quem==='p'?'A preta caiu! Você ganhou o bolo.':c.n+' encaçapou a preta e levou o bolo.'):(quem==='p'?'A preta caiu antes da hora. Você perdeu.':c.n+' derrubou a preta antes da hora. Você ganhou o bolo!');
    if(!limpa)c.fim=quem==='p'?'n':'p';
    return;
  }
  if(T.cue){
    const b=c.B[0];b.v=true;b.x=66;b.y=90;b.vx=b.vy=0;
    for(let k=0;k<40&&c.B.some(o=>o!==b&&o.v&&Math.hypot(o.x-b.x,o.y-b.y)<2*BR+1);k++)b.x-=3;
    c.vez=outro;c.msg=nome+' encaçapou a branca. Vez de '+(outro==='p'?'você':c.n)+'.';
  }else if(T.potados.some(k=>k===meu)){
    c.msg=nome+' encaçapou uma bola'+(quem==='p'?'. Joga de novo.':' e joga de novo.');
  }else{
    c.vez=outro;c.msg=T.potados.length?nome+' encaçapou bola do outro lado. Vez de '+(outro==='p'?'você':c.n)+'.':'Vez de '+(outro==='p'?'você':c.n)+'.';
  }
  c.mt=2.4;c.fase=c.vez==='p'?'mira':'pensa';c.pensa=0;c.hold=0;
  if(c.vez==='p'){const b=c.B[0],alvo=alvoDe(c,'p'),o=c.B.find(q=>q.v&&q.k===alvo);if(o)c.ang=Math.atan2(o.y-b.y,o.x-b.x)}
}
// caminho livre entre dois pontos (ignora as bolas em ex)
function livre(c,x0,y0,x1,y1,ex,fol){
  const dx=x1-x0,dy=y1-y0,L2=dx*dx+dy*dy||1;
  for(const o of c.B){if(!o.v||ex.indexOf(o)>=0)continue;
    let t=((o.x-x0)*dx+(o.y-y0)*dy)/L2;t=Math.max(0,Math.min(1,t));
    if(Math.hypot(x0+dx*t-o.x,y0+dy*t-o.y)<2*BR*fol)return false}
  return true;
}
function planoNPC(c){
  const b=c.B[0],alvo=alvoDe(c,'n'),alvos=c.B.filter(o=>o.v&&o.k===alvo);let best=null;const ruim=Math.random()<difDe(c.ap).ruim; // nos níveis baixos, às vezes escolhe a tacada errada
  for(const o of alvos)for(const [px,py] of PKT){
    const ux=px-o.x,uy=py-o.y,dd=Math.hypot(ux,uy)||1,vx=ux/dd,vy=uy/dd;
    const gx=o.x-vx*2*BR,gy=o.y-vy*2*BR,cx=gx-b.x,cy=gy-b.y,dc=Math.hypot(cx,cy)||1,dot=(cx*vx+cy*vy)/dc;
    if(dot<.3)continue;
    if(!livre(c,b.x,b.y,gx,gy,[b,o],1)||!livre(c,o.x,o.y,px,py,[o],.95))continue;
    const sc=ruim?Math.random()*400:dc+dd*1.2+(1-dot)*160;
    if(!best||sc<best.sc)best={sc,ang:Math.atan2(cy,cx),tot:dc+dd,o};
  }
  if(!best){const o=alvos[0]||c.B.find(q=>q.v&&q.k!=='c'),dc=Math.hypot(o.x-b.x,o.y-b.y);best={ang:Math.atan2(o.y-b.y,o.x-b.x),tot:dc+40,o,fraco:true}}
  return best;
}
function ajuda(c,ang,ate){ // fim da linha de mira: primeira bola ou tabela
  const b=c.B[0];let x=b.x,y=b.y,hit=null;const dx=Math.cos(ang),dy=Math.sin(ang);
  for(let s=0;s<ate;s+=1){
    x+=dx;y+=dy;
    if(x<TX0+BR||x>TX1-BR||y<TY0+BR||y>TY1-BR)break;
    for(const o of c.B){if(o===b||!o.v)continue;if(Math.hypot(o.x-x,o.y-y)<=2*BR){hit=o;break}}
    if(hit)break;
  }
  return {x,y,hit};
}

function sAct(){
  const c=mg.c;if(!c)return;
  if(c.fase==='fim'){if(c.t>.6)sSai();return}
  if(c.vez!=='p')return;
  if(c.fase==='mira'){c.fase='forca';c.pw=0;c.pdir=1;c.msg='';return}
  if(c.fase==='forca'){
    const tr=mgTremor(),ang=c.ang+gauss()*.012*tr*(.4+c.pw);
    tacada(c,ang,Math.max(.08,c.pw));return;
  }
}
function sSai(){
  const c=mg.c,f=c.fim,BARN=sc==='botC'?'Boteco do Zé':'Bar do Maluco';
  if(f==='p'){money+=c.ap*2;NT.sinV=(NT.sinV||0)+1;NT.sinGan=(NT.sinGan||0)+c.ap;lembrar('sinuca1',BARN,'Joguei sinuca valendo dinheiro no '+BARN+'. Ganhei o bolo. Cada rodada tem um preço, e o bar sempre sabe quanto.')}
  else{NT.sinD=(NT.sinD||0)+1;NT.sinPer=(NT.sinPer||0)+c.ap;lembrar('sinuca1',BARN,'Joguei sinuca valendo dinheiro no '+BARN+'. Perdi a aposta. Cada rodada tem um preço, e o bar sempre sabe quanto.')}
  mg={on:false};mgLimpa();
  // volta para o chão livre mais próximo da mesa (a mesa e os jogadores são sólidos)
  {let bx=P.x,by=P.y,ok=false;const sp=window.__sinPos&&window.__sinPos.sc===sc?window.__sinPos:null,x0=sp?sp.x:200,y0=sp?sp.y:146;
   for(let r=0;r<=70&&!ok;r+=2)for(let a=0;a<360&&!ok;a+=15){const x=x0+Math.cos(a*Math.PI/180)*r,y=y0+Math.sin(a*Math.PI/180)*r;if(!hit(x,y)){bx=x;by=y;ok=true}}
   P.x=bx;P.y=by}
  say(f==='p'?'Ganhei '+fm(c.ap*2)+' (apostei '+fm(c.ap)+').':'Perdi '+fm(c.ap)+' na sinuca.',5);
}
function sStep(dt){
  const c=mg.c;if(!c)return;mg.t+=dt;c.t+=dt;if(c.mt>0)c.mt-=dt;
  for(const b of c.B)if(b.cai>0)b.cai-=dt;
  const K=keys,esq=K.ArrowLeft||K.a,dir=K.ArrowRight||K.d,fino=K.ArrowUp||K.w,baixo=K.ArrowDown||K.s;
  if(c.fase==='mira'||c.fase==='forca'){
    // desistir: segurar ↓ por 2s
    // controle: analógico inclinado só um pouco gira devagar e proporcional (inclinação total = igual ao teclado); gatilhos LT/RT = mira fina
    const pv=window.padVec,an=!!(pv&&pv.m>0&&pv.m<.999&&Math.abs(pv.x)>.05),gat=!!(K.Shift&&window.padLigado&&padLigado()),fn=an?gat:(fino||gat);
    const d=an?0:(dir?1:0)-(esq?1:0);
    // desistir: segurar ↓ por 2s, mas só parado (girando a mira com o analógico meio para baixo não desiste sem querer)
    if(baixo&&c.fase==='mira'&&!d&&!an){c.desiste+=dt;if(c.desiste>=2){c.fim='n';c.fase='fim';c.t=0;c.msg='Você desistiu e perdeu a aposta.';c.desiste=0}}else c.desiste=0;
    if(c.fase==='mira'){
      if(an){const x=pv.x;c.hold=0;c.ang+=x*Math.abs(x)*(fn?.35:2.2)*dt}
      else if(d){c.hold=Math.min(2.2,c.hold+dt);c.ang+=d*(fn?.22:.5+c.hold*.7)*dt}else c.hold=0;
    }else{ // barra de força vai e volta; o bêbado tem a barra mais nervosa
      const v=1.15+mgTremor()*.9;c.pw+=c.pdir*v*dt;if(c.pw>=1){c.pw=1;c.pdir=-1}if(c.pw<=0){c.pw=0;c.pdir=1}
    }
  }
  if(c.fase==='pensa'){
    c.pensa+=dt;
    if(c.pensa===dt){c.plano=planoNPC(c);const df=difDe(c.ap);c.angA=c.plano.ang+gauss()*df.ang;const v0=Math.max(95,Math.min(330,.9*c.plano.tot*1.35+(c.plano.fraco?20:45)));c.pwA=Math.max(.1,Math.min(1,(v0-70)/270+gauss()*df.pw));c.msg=c.n+' está pensando...';}
    // gira a mira até o ângulo escolhido
    if(c.pensa<1.4){const k=Math.min(1,c.pensa/1.1);if(c.angA!==undefined){const b=c.B[0],o=c.plano.o;const a0=Math.atan2(o.y-b.y,o.x-b.x);c.ang=a0+(c.angA-a0)*k}}
    else if(c.pensa<2){c.ang=c.angA;c.pw=c.pwA*Math.min(1,(c.pensa-1.4)/.5)}
    else{c.msg='';tacada(c,c.angA,c.pwA)}
  }
  if(c.fase==='rola'){fisica(c,dt);if(paraTudo(c))fimTacada(c)}
}
function bola(x,y,k,cai){
  const cx=Math.round(x)-3,cy=Math.round(y)-3,c=CORB[trocaCor&&(k==='r'||k==='a')?(k==='r'?'a':'r'):k];
  g.globalAlpha=.35;R('#000',cx+1,cy+2,7,6);g.globalAlpha=1;
  for(let j=0;j<7;j++)R(c,cx+MASK[j][0],cy+j,MASK[j][1],1);
  R('rgba(0,0,0,.28)',cx+1,cy+6,5,1);R('rgba(0,0,0,.2)',cx+5,cy+3,1,3);
  R(k==='8'?'#6a6a72':'#ffffffcc',cx+2,cy+1,2,1);R(k==='8'?'#6a6a72':'#ffffff',cx+2,cy+2,1,1);
  if(k==='8')R('#e8e8e0',cx+3,cy+3,1,1);
}
function lin(x0,y0,x1,y1,col,passo){
  const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0))||1;
  for(let i=0;i<=n;i+=passo||1)R(col,Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n),1,1);
}
function sDraw(){
  const c=mg.c;g.setTransform(1,0,0,1,0,0);VX0=-4;VX1=246;VY0=-4;VY1=180;
  // fundo do bar, escuro e quente
  R('#140c08',-4,-4,248,184);
  for(let i=0;i<24;i++)R(i%2?'#1c120c':'#180f0a',-4+i*11,-4,6,184);
  luzS(120,92,170,90,'#ffd890',.16);
  // moldura de madeira
  R('#1e0e06',TX0-12,TY0-12,196+24,88+24);R('#5a3218',TX0-10,TY0-10,196+20,88+20);R('#7a4a26',TX0-10,TY0-10,196+20,2);R('#3a1e0e',TX0-10,TY1+8,196+20,2);
  R('#2a1608',TX0-6,TY0-6,196+12,88+12);
  // feltro com luz no centro e giz
  R('#1f5a38',TX0,TY0,196,88);R('#2a6e46',TX0+4,TY0+3,188,82);R('#32805a',TX0+30,TY0+14,136,60);
  for(let i=0;i<30;i++)R(i%3?'#2a6e46':'#245e3c',TX0+((i*37)%190),TY0+((i*23)%84),3,1);
  R('#8ac0a0',TX0+44,TY0+1,1,86);R('#2f7852',TX0+44,TY0+1,1,86); // linha da cabeceira
  // diamantes nas tabelas
  for(let i=1;i<8;i++){R('#e8d8a0',TX0+i*24,TY0-6,2,2);R('#e8d8a0',TX0+i*24,TY1+5,2,2)}for(let i=1;i<4;i++){R('#e8d8a0',TX0-6,TY0+i*22,2,2);R('#e8d8a0',TX1+5,TY0+i*22,2,2)}
  // caçapas
  for(const [px,py] of PKT){R('#050505',px-6,py-4,12,8);R('#050505',px-4,py-6,8,12);R('#2a1608',px-6,py-6,2,2);R('#2a1608',px+4,py-6,2,2);R('#2a1608',px-6,py+4,2,2);R('#2a1608',px+4,py+4,2,2)}
  // bolas
  for(const b of c.B){if(b.v)bola(b.x,b.y,b.k)}
  const bb=c.B[0];
  // linha de mira e taco
  if(c.vez==='p'&&(c.fase==='mira'||c.fase==='forca')||c.fase==='pensa'){
    const ang=c.ang,jog=c.vez==='p',tr=mgTremor(),len=jog?150-90*tr:0;
    if(jog){const a=ajuda(c,ang,len);g.globalAlpha=.75;lin(bb.x,bb.y,a.x,a.y,'#f4f0e4',3);
      R('#ffffff',Math.round(a.x)-1,Math.round(a.y)-1,3,3);R('#0a1a10',Math.round(a.x),Math.round(a.y),1,1);
      if(a.hit){const dx=a.hit.x-a.x,dy=a.hit.y-a.y,d=Math.hypot(dx,dy)||1;lin(a.hit.x,a.hit.y,a.hit.x+dx/d*14,a.hit.y+dy/d*14,'#ffd890',2)}g.globalAlpha=1}
    const pull=6+(c.fase==='forca'?c.pw*18:c.fase==='pensa'?(c.pw||0)*18:0),ux=Math.cos(ang),uy=Math.sin(ang);
    const x0=bb.x-ux*pull,y0=bb.y-uy*pull,x1=bb.x-ux*(pull+74),y1=bb.y-uy*(pull+74);
    lin(x0,y0,x1,y1,'#c8a060',1);lin(x0-uy*.5,y0+ux*.5,x1-uy*.5,y1+ux*.5,'#8a6232',1);
    lin(x0,y0,x0-ux*2,y0-uy*2,'#4a90c8',1);lin(x0-ux*3,y0-uy*3,x0-ux*5,y0-uy*5,'#e8e8e0',1);
  }
  // textos
  const pad=!!(window.padLigado&&padLigado()),nome=c.n;mgTx('SINUCA · aposta '+fm(c.ap)+' · bolo '+fm(c.ap*2),120,17,'#ffd890','center',8);
  mgTx('Você',TX0,32,c.vez==='p'&&c.fase!=='fim'?'#ffe080':'#e8e0d0','left',8);
  mgTx(nome,TX1,32,c.vez==='n'&&c.fase!=='fim'?'#ffe080':'#e8e0d0','right',8);
  // bolas que faltam de cada lado
  let nx=TX0+34;for(const b of c.B)if(b.v&&b.k==='r'){bola(nx,26,'r');nx+=8}if(!resto(c,'r'))R('#1a1a1e',nx-3,23,7,7);
  nx=TX1-34;for(const b of c.B)if(b.v&&b.k==='a'){bola(nx,26,'a');nx-=8}if(!resto(c,'a'))R('#1a1a1e',nx-3,23,7,7);
  if(c.msg&&(c.mt>0||c.fase==='fim'||c.fase==='pensa'))mgTx(c.msg,120,158,c.fase==='fim'?(c.fim==='p'?'#8aff9a':'#ff8a8a'):'#ffffff','center',8);
  else if(c.fase==='mira'&&c.vez==='p')mgTx(pad?'Analógico mira (LT devagar) · A carrega a força':'◀ ▶ mira (↑ devagar) · E para carregar a força',120,158,'#c8c0b0','center',7);
  else if(c.fase==='forca')mgTx(pad?'A de novo para soltar a tacada':'E de novo para soltar a tacada',120,158,'#c8c0b0','center',7);
  if(c.fase==='mira'&&c.desiste>0)mgTx('Desistindo... perde a aposta',120,170,'#ff8a8a','center',7);
  else if(c.fase==='mira'&&c.vez==='p')mgTx(pad?'Segure ↓ no direcional por 2s para desistir':'Segure ↓ por 2s para desistir',120,170,'#7a7060','center',6);
  if(c.fase==='fim')mgTx(pad?'A para sair':'E para sair',120,170,'#c8c0b0','center',7);
  // barra de força
  if(c.fase==='forca'||c.fase==='mira'&&c.vez==='p'){
    R('#0a0604',TX1+7,TY0,5,88);R('#3a2a1a',TX1+8,TY0+1,3,86);
    const h=Math.round(84*(c.fase==='forca'?c.pw:0));R(c.pw>.8?'#e84a3a':c.pw>.5?'#e8c030':'#6ac84a',TX1+8,TY1-2-h,3,h);
  }
}
window.MINI.jogos.sinuca={act:sAct,step:sStep,draw:sDraw};
window.SINUCA_T={monta,fisica,tacada,fimTacada,planoNPC,sStep,sAct};

// ---- painel de aposta (conversa com quem está na mesa) ----
let pnome='',pfala='',pl=null;
function abre(q){
  pl=q;pnome=q.n;aposta=Math.min(aposta,Math.max(500,Math.floor(money/500)*500))||500;
  bagMode='snk';bagOpen=true;$('bag').hidden=false;$('mm').hidden=true;ui=true;render();
}
function render(){
  let h='<div class="it"><b>Sinuca · '+pnome+'</b><span>'+(money<500?'Você precisa de pelo menos R$5,00 para apostar.':'"Vamos valer dinheiro? Quem ganha leva o bolo inteiro. Eu cubro o que você apostar."')+'</span><span>'+fm(money)+'</span></div>';
  h+='<div class="it"><span>Aposta (você e '+pnome+' põem o mesmo valor)</span></div><div class="it">';
  APOSTAS.forEach(a=>{h+='<button class="b" data-j="snk_a_'+a+'"'+(aposta===a?' style="outline:2px solid #e8c14a"':'')+(money<a?' disabled':'')+'>'+fm(a)+'</button>'});
  h+='</div><div class="it"><span>Rival: <b>'+difDe(aposta).n+'</b> (quanto maior a aposta, melhor ele joga). Se ganhar, leva '+fm(aposta*2)+'. Se perder, perde '+fm(aposta)+'.</span></div>';
  h+='<div class="it"><button class="b" data-j="snk_go"'+(money<aposta?' disabled':'')+'>Jogar</button><button class="b" data-j="snk_fala">Só conversar</button><button class="b" data-x="1">Sair</button></div>';
  $('bag').innerHTML=h;
}
EXTR.snk=render;
EXTH.snk=function(j){
  const a=j.split('_'),op=a[1];
  if(op==='a'){const v=+a[2];if(APOSTAS.indexOf(v)>=0&&money>=v)aposta=v;return render()}
  if(op==='go'){if(money<aposta)return;bagOpen=false;$('bag').hidden=true;$('mm').hidden=true;ui=false;window.sinucaIniciar(pnome,aposta);return}
  if(op==='fala'){bagOpen=false;$('bag').hidden=true;$('mm').hidden=true;ui=false;if(window.falaFreg)window.falaFreg(pl,true)}
};
window.sinucaAbrir=abre;
})();

// ================= CAÇADA DE CACHORROS-DO-MATO =================
// O fazendeiro da fazenda oeste (6h às 18h) dá a missão de caça 1 vez por semana, só para quem já tem arma (facão da 2ª dungeon).
// A mata é gerada de novo a cada caçada. Combate: o mesmo da 2ª dungeon (F ataca com a arma equipada).
(function(){
'use strict';
const NOME='Seu Anselmo',NCAES=5,PAGA=4000,PCHEFE=0;                     // 5 cachorros a R$ 40,00 = R$ 200,00 no total (o alfa faz parte do serviço, sem extra)
const PONTOS=[[300,350,'milho',1],[180,360,'regar',1],[322,322,'enxada',-1]]; // onde ele trabalha: [x,y,tarefa,lado]
const FZ=window.FAZENDEIRO={x:300,y:350,pose:'',anda:false,face:1,tm:0,ve:false};
const semana=()=>Math.max(0,Math.floor((day()-1)/7));
const CAC=()=>{if(!NT.cacada)NT.cacada={feita:-1,paga:-1,viu:0};return NT.cacada};
const aberta=()=>{const h=hora();return h>=6&&h<18};
const rnd=(a,b)=>a+Math.random()*(b-a);

// ---- rotina do fazendeiro: planta, alimenta as galinhas, rega as flores; para enquanto você conversa ----
function pos(tm){
  const n=PONTOS.length,seg=[];let tot=0;
  for(let i=0;i<n;i++){const a=PONTOS[i],b=PONTOS[(i+1)%n],w=Math.hypot(b[0]-a[0],b[1]-a[1])/20;seg.push([tot,a,b,w]);tot+=11+w}
  tm%=tot;
  for(const [t0,a,b,w] of seg){
    if(tm<t0+11)return{x:a[0],y:a[1],pose:a[2],anda:false,face:a[3]};
    if(tm<t0+11+w){const k=(tm-t0-11)/w;return{x:a[0]+(b[0]-a[0])*k,y:a[1]+(b[1]-a[1])*k,pose:'',anda:true,face:b[0]>=a[0]?1:-1}}
  }
  return{x:300,y:350,pose:'milho',anda:false,face:1};
}
const upF=update;
update=function(dt){
  upF.apply(this,arguments);
  const ab=aberta();FZ.ve=ab;
  if(ab){if(sc==='rural'&&!dlg&&!ui)FZ.tm+=dt;Object.assign(FZ,pos(FZ.tm))}
  FZ.obs.x=FZ.x;FZ.obs.y=FZ.y;
};
window.fazendeiroDesenha=function(night){
  if(!FZ.ve)return;
  const x=Math.round(FZ.x),y=Math.round(FZ.y),f=FZ.face,bob=FZ.anda?Math.floor(t*6)%2:0;
  R('#00000040',x-6,y,12,2);
  person(x,y-bob*0,{h:'#b8b4a8',s:'#b8845a',b:'#5a7ab0',l:'#4a5a7a'},bob);
  R('#e8e4d8',x-4,y-14,8,1);R('#e8e4d8',x-4,y-12,1,2);R('#e8e4d8',x+3,y-12,1,2); // barba e cabelo grisalho
  R('#a07a3a',x-8,y-15,16,2);R('#d8b868',x-8,y-16,16,1);R('#e8c878',x-5,y-19,10,4);R('#a07a3a',x-5,y-16,10,1); // chapéu de palha
  R('#3a5a8a',x-4,y-7,2,6);R('#3a5a8a',x+2,y-7,2,6);R('#e8c040',x-3,y-6,1,1);R('#e8c040',x+3,y-6,1,1); // macacão
  if(FZ.pose==='milho'){
    R('#8a8a90',x-f*8,y-6,5,4);R('#6a6a72',x-f*8,y-6,5,1);                     // balde de milho
    R('#b8845a',x+f*5,y-8,2,2);
    for(let k=0;k<4;k++){const p=(t*1.3+k/4)%1;R('#f0d060',Math.round(x+f*(7+p*18)),Math.round(y-9-Math.sin(p*Math.PI)*7+p*10),1,1)} // semente espalhada
  }else if(FZ.pose==='regar'){
    const tilt=(Math.sin(t*1.2)+1)/2;
    R('#6a8aa0',x+f*5,y-8,6,4);R('#8aaac0',x+f*5,y-8,6,1);pkLine('#6a8aa0',x+f*10,y-7,x+f*14,y-9);R('#b8845a',x+f*4,y-7,2,2);
    for(let k=0;k<3;k++){const p=(t*2+k/3)%1;R('#8ac8f0',Math.round(x+f*(14+p*2)),Math.round(y-9+p*10),1,2)}
  }else if(FZ.pose==='enxada'){
    const sw=(Math.sin(t*3.2)+1)/2,hx=x+f*5,hy=y-7,tx=hx+f*(4+7*sw),ty=hy-9+17*sw;
    pkLine('#7a5a30',hx,hy,tx,ty);R('#b8845a',hx-1,hy-1,2,2);R('#9aa0ac',Math.round(tx)-1,Math.round(ty),3,2);
    if(sw>.92){R('#8a6a48',x+f*10,y-1,2,1);R('#8a6a48',x+f*13,y-2,1,1)}
  }else{R('#b8845a',x-5,y-3,1,1);R('#b8845a',x+4,y-3,1,1)}
};
FZ.obs={x:300,y:350,my:-28,r:20,hide:()=>!FZ.ve,f(){fala()}};
OBS.rural.push(FZ.obs);

// ---- conversa e painel da missão ----
function fala(){
  if(dlg||P.dead)return;
  const c=CAC(),w=semana(),arma=window.combateTemArma&&combateTemArma();
  if(c.feita===w&&c.paga!==w){
    c.paga=w;money+=NCAES*PAGA+PCHEFE;honraAdd(5);
    lembrar('cac_paga','Fazenda do '+NOME,'Matei os cachorros-do-mato que rondavam a fazenda. O '+NOME+' me pagou '+fm(NCAES*PAGA+PCHEFE)+'. Ele disse que eles voltam toda semana.');
    return talk([[NOME,'Ouvi os latidos pararem. E aquele uivo também, de uma vez. Matou até o branco? Então o senhor é de confiança. Toma o combinado.'],['',  '(Recebi '+fm(NCAES*PAGA+PCHEFE)+'.)'],[NOME,'Eles sempre voltam, mas só de semana em semana. Aparece na semana que vem.']],()=>say('Serviço honesto prestado. O povo da roça vai falar bem de mim.',5));
  }
  if(c.paga===w)return talk([[NOME,'Os cachorros já sumiram dessa vez. Volta na semana que vem, que eles sempre aparecem de novo.'],[NOME,'Enquanto isso, tem milho para colher e galinha para olhar.']]);
  const vez=c.viu||0;c.viu=vez+1;
  if(vez)escolha('ini','Pois não?');
  else talk([[NOME,'Bom dia, forasteiro. Cuido dessa fazenda desde menino.']],()=>escolha('ini','Precisando de algo?'));
}
const CONV=[
 'Terra boa, gente boa, pouca pressa. Assim que eu gosto.',
 'O milho este ano veio bonito. Se a chuva ajudar, colho até o fim do mês.',
 'Galinha é bicho esperto. Mais do que muito político que eu conheço.',
 'Meu pai dizia que quem acorda cedo vê o sol arrumar o mundo. Eu acordo cedo, mas o mundo continua bagunçado.',
 'Se o senhor passar na agropecuária, diga que o Anselmo mandou lembrar da ração.'
];
let convI=0,modo='ini';
// só aparece quando há uma ESCOLHA a fazer; o resto é diálogo normal
let ptxt='';
function escolha(m,t){modo=m;ptxt=t||'';bagMode='cac';bagOpen=true;$('bag').hidden=false;$('mm').hidden=true;ui=true;render()}
function fecha(){bagOpen=false;$('bag').hidden=true;$('mm').hidden=true;ui=false}
function render(){
  let h='<div class="it"><b>'+NOME+'</b><span>"'+ptxt+'"</span></div>';
  if(modo==='ini')h+='<div class="it"><button class="b" data-j="cac_conv">Conversar</button><button class="b" data-j="cac_job">Pedir trabalho</button><button class="b" data-x="1">Sair</button></div>';
  else h+='<div class="it"><button class="b" data-j="cac_go">Ir para a mata</button><button class="b" data-x="1">Agora não</button></div>';
  $('bag').innerHTML=h;
}
EXTR.cac=render;
EXTH.cac=function(j){
  if(j==='cac_conv'){fecha();escolha('ini',CONV[convI++%CONV.length]);return}
  if(j==='cac_job'){
    fecha();
    const w=semana(),c=CAC(),tem=window.combateTemArma&&combateTemArma();
    if(c.paga===w)return escolha('ini','Os cachorros já sumiram dessa vez. Volta na semana que vem, que eles sempre aparecem de novo.');
    if(!tem)return talk([[NOME,'Trabalho eu tenho, mas é perigoso e o senhor está de mãos vazias.']],()=>escolha('ini','Não vou mandar ninguém para a morte. Volta quando tiver uma arma.'));
    const L=[[NOME,'Tem um bando de cachorros-do-mato matando as minhas galinhas, uma por noite.'],
      [NOME,'Entra na mata e acaba com '+NCAES+' deles. Pago '+fm(PAGA)+' por cabeça, '+fm(NCAES*PAGA)+' no total.'],
      [NOME,'E tem o líder deles, um bicho branco e enorme que dizem morar numa caverna lá dentro. Só dou o serviço por terminado quando o senhor acabar com ele também.'],
      [NOME,'Eles rodeiam, saltam e mordem forte. A mata muda toda vez que o senhor entra, e o líder só aparece depois que a matilha cair.']];
    if(!(window.combateArma&&combateArma()))L.push([NOME,'E equipa a arma antes de ir, senão só faz cócegas neles. É na Mochila, aba Equipamentos.']);
    const ult=L.pop()[1];return talk(L,()=>escolha('go',ult));
  }
  if(j!=='cac_go')return;
  if(!(window.combateArma&&combateArma())){fecha();say('Preciso equipar uma arma antes (Mochila > Equipamentos).',4);return}
  fecha();
  entraMata();
};

// ---- a mata (gerada de novo a cada caçada): clareiras ligadas por corredores de árvores, tudo numa cena só ----
const COLS=4,ROWS=4,CW=192,CH=144,OY=40,CS=8;
const FW=COLS*CW,FH=OY+ROWS*CH+34,GW=FW/CS,GH=Math.ceil(FH/CS);
SC.cacada={w:FW,h:FH,x0:10,x1:FW-10,y0:24,y1:FH-6,sol:[]};
let M=null;
const rEnt=[FW/2,FH-16];
function segDist(x,y,a,b){const dx=b[0]-a[0],dy=b[1]-a[1],L2=dx*dx+dy*dy||1;let k=((x-a[0])*dx+(y-a[1])*dy)/L2;k=Math.max(0,Math.min(1,k));return Math.hypot(x-a[0]-dx*k,y-a[1]-dy*k)}
function polyDist(x,y,P){let d=1e9;for(let i=0;i<P.length-1;i++)d=Math.min(d,segDist(x,y,P[i],P[i+1]));return d}
const TIPOS_SALA=['ruina','acampa','tronco','flores','pedras','lago'];
function geraMata(){
  for(let n=0;n<16;n++){geraMata1();if(alcancaveis())return}
}
// confere a pé (passos de 6px, caixa do jogador) se a entrada chega em todas as clareiras e em todos os cachorros
function alcancaveis(){
  const ST=6,NX=Math.ceil(FW/ST)+1,NY=Math.ceil(FH/ST)+1,vis=new Uint8Array(NX*NY),sx=Math.round(rEnt[0]/ST),sy=Math.round((FH-22)/ST),fila=[sx+sy*NX];vis[fila[0]]=1;
  for(let h=0;h<fila.length;h++){const i=fila[h],x=i%NX,y=(i/NX)|0;
    for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy;if(nx<2||ny<4||nx>=NX-2||ny>=NY-1)continue;const j=nx+ny*NX;if(vis[j])continue;if(hitMata(nx*ST,ny*ST))continue;vis[j]=1;fila.push(j)}}
  const ok=(px,py)=>{const cx=Math.round(px/ST),cy=Math.round(py/ST);for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++)if(vis[(cx+dx)+(cy+dy)*NX])return true;return false};
  return !!M.cav&&ok(M.cav.x,M.cav.y)&&M.cs.every(c=>ok(c[0],c[1]))&&M.sala.every(r=>ok(r.cx,r.cy))&&(M.baus||[]).every(b=>ok(b.x,b.y+12));
}
function geraMata1(){
  // 1) salas: cresce uma árvore de clareiras a partir da entrada (embaixo) e fecha 1-2 voltas
  const NR=7,ec=Math.floor(rnd(0,COLS)),cel=[[ec,ROWS-1]],has=new Set([ec+','+(ROWS-1)]),ed=[];
  for(let n=0;cel.length<NR&&n<400;n++){
    const a=cel[Math.floor(Math.random()*cel.length)],d=[[1,0],[-1,0],[0,-1],[0,1]][Math.floor(Math.random()*4)],c=a[0]+d[0],r=a[1]+d[1];
    if(c<0||c>=COLS||r<0||r>=ROWS||has.has(c+','+r))continue;
    has.add(c+','+r);cel.push([c,r]);ed.push([cel.indexOf(a),cel.length-1])}
  let extra=0;
  for(let i=0;i<cel.length;i++)for(let j=i+1;j<cel.length;j++){
    if(Math.abs(cel[i][0]-cel[j][0])+Math.abs(cel[i][1]-cel[j][1])!==1||ed.some(e=>(e[0]===i&&e[1]===j)||(e[0]===j&&e[1]===i)))continue;
    if(extra<2&&Math.random()<.5){ed.push([i,j]);extra++}}
  const tipos=['toca'].concat(TIPOS_SALA.slice().sort(()=>Math.random()-.5));
  const prof=cel.map(()=>99);prof[0]=0;for(let it=0;it<12;it++)ed.forEach(e=>{prof[e[1]]=Math.min(prof[e[1]],prof[e[0]]+1);prof[e[0]]=Math.min(prof[e[0]],prof[e[1]]+1)});
  const ordem=cel.map((c,i)=>i).slice(1).sort((a,b)=>prof[b]-prof[a]),tipoDe={};ordem.forEach((i,n)=>{tipoDe[i]=n===0?'caverna':tipos[n-1]});
  const sala=cel.map((c,i)=>({cx:c[0]*CW+CW/2+rnd(-12,12),cy:OY+c[1]*CH+CH/2+rnd(-8,8),rx:rnd(58,72),ry:rnd(40,50),p1:rnd(0,6),p2:rnd(0,6),tipo:i?tipoDe[i]:'entrada'}));
  const cor=ed.map(e=>{const a=sala[e[0]],b=sala[e[1]],mx=(a.cx+b.cx)/2,my=(a.cy+b.cy)/2,L=Math.hypot(b.cx-a.cx,b.cy-a.cy)||1,px=-(b.cy-a.cy)/L,py=(b.cx-a.cx)/L,k=rnd(-18,18);
    return {p:[[a.cx,a.cy],[mx+px*k,my+py*k],[b.cx,b.cy]],hw:rnd(11,13)}});
  const s0=sala[0];rEnt[0]=s0.cx+rnd(-8,8);
  cor.push({p:[[rEnt[0],FH+16],[rEnt[0]+rnd(-8,8),FH-40],[s0.cx,s0.cy]],hw:12});
  // 2) mapa de chão andável (células de 8px) e distância até o chão andável
  const walk=new Uint8Array(GW*GH);
  for(let gy=0;gy<GH;gy++)for(let gx=0;gx<GW;gx++){
    const x=gx*CS+CS/2,y=gy*CS+CS/2;let w=0;
    for(const R of sala){const dx=(x-R.cx)/R.rx,dy=(y-R.cy)/R.ry,d=Math.hypot(dx,dy);if(d<1.2){const th=Math.atan2(dy,dx);if(d<1+.1*Math.sin(2*th+R.p1)+.07*Math.sin(3*th+R.p2)){w=1;break}}}
    if(!w)for(const c of cor)if(polyDist(x,y,c.p)<c.hw){w=1;break}
    walk[gy*GW+gx]=w}
  const dist=new Uint8Array(GW*GH).fill(99),q=[];
  for(let i=0;i<walk.length;i++)if(walk[i]){dist[i]=0;q.push(i)}
  for(let h=0;h<q.length;h++){const i=q[h],x=i%GW,y=(i/GW)|0;
    for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=GW||ny>=GH)continue;const j=ny*GW+nx;if(dist[j]>dist[i]+1){dist[j]=dist[i]+1;q.push(j)}}}
  const sol=[];
  for(let gy=0;gy<GH;gy++){let g0=-1;
    for(let gx=0;gx<=GW;gx++){const parede=gx<GW&&!walk[gy*GW+gx]&&dist[gy*GW+gx]<=2;
      if(parede&&g0<0)g0=gx;else if(!parede&&g0>=0){sol.push([g0*CS,gy*CS,(gx-g0)*CS,CS]);g0=-1}}}
  // 3) objetos de cada clareira
  const arv=[],det=[],chao=[],usados=[];
  const caminho=(x,y)=>{let d=1e9;for(const c of cor)d=Math.min(d,polyDist(x,y,c.p)-c.hw);return d};
  const dentro=(px,py)=>{const gx=Math.floor(px/CS),gy=Math.floor(py/CS);return gx>=0&&gy>=0&&gx<GW&&gy<GH&&walk[gy*GW+gx]};
  const ponto=(R,raio)=>{for(let n=0;n<80;n++){const a=rnd(0,6.283),k=Math.sqrt(Math.random())*.86,x=R.cx+Math.cos(a)*R.rx*k,y=R.cy+Math.sin(a)*R.ry*k;
    if(caminho(x,y)>raio+10&&dentro(x,y)&&dentro(x-raio*.6,y)&&dentro(x+raio*.6,y)&&dentro(x,y-raio*.3)&&dentro(x,y+raio*.3)&&usados.every(u=>Math.hypot(u.x-x,u.y-y)>u.r+raio+4)){usados.push({x:x,y:y,r:raio});return [x,y]}}
    return [-9999,-9999]}; // não coube sem atrapalhar os corredores: a clareira fica sem o objeto
  const cs=[];let cavP=null;
  sala.forEach(R=>{
    const ft=(x,y,f)=>arv.push({k:'feat',x:x,y:y,f:f});
    if(R.tipo==='entrada'){const [x,y]=ponto(R,14);arv.push({k:'pedra',x:x,y:y,v:Math.random()});sol.push([x-6,y-4,12,6]);const [x2,y2]=ponto(R,14);ft(x2,y2,()=>placa(x2,y2));sol.push([x2-2,y2-3,4,3])}
    else if(R.tipo==='lago'){const rx=Math.round(rnd(24,30)),ry=Math.round(rnd(14,17)),[x,y]=ponto(R,rx+4);
      for(let dy=-ry;dy<ry;dy+=6){const w=Math.round(2*rx*Math.sqrt(Math.max(0,1-Math.pow((dy+3)/ry,2))));sol.push([x-w/2,y+dy,w,6])}
      chao.push({x:x,y:y,r:rx+8,f:()=>lago(x,y,rx,ry)});
      for(let i=0;i<7;i++){const a=rnd(0,6.283);ft(x+Math.cos(a)*(rx+3),y+Math.sin(a)*(ry+2)+3,()=>junco(x+Math.cos(a)*(rx+3),y+Math.sin(a)*(ry+2)+3))}}
    else if(R.tipo==='ruina'){const [x,y]=ponto(R,34);
      ft(x-16,y,()=>blocoPedra(x-26,y,18,14));sol.push([x-26,y-5,18,5]);
      ft(x+16,y+2,()=>blocoPedra(x+8,y+2,18,8));sol.push([x+8,y-3,18,5]);
      ft(x+34,y,()=>blocoPedra(x+30,y,7,22));sol.push([x+30,y-4,7,4]);
      for(let i=0;i<3;i++){const a=rnd(-30,30),b=rnd(6,14);arv.push({k:'pedra',x:x+a,y:y+b,v:Math.random()});}}
    else if(R.tipo==='acampa'){const [x,y]=ponto(R,34);
      chao.push({x:x,y:y,r:30,f:()=>fogueira(x,y)});sol.push([x-6,y-3,12,5]);
      ft(x-18,y+4,()=>tora(x-18,y+4));sol.push([x-24,y+1,12,4]);
      ft(x+14,y+8,()=>tora(x+14,y+8));sol.push([x+8,y+5,12,4]);
      ft(x+32,y-2,()=>barraca(x+32,y-2));sol.push([x+21,y-7,22,6])}
    else if(R.tipo==='caverna'){
      for(let n=0;n<400&&!cavP;n++){const x=R.cx+rnd(-.6,.6)*R.rx,y=R.cy+R.ry*rnd(-.7,.35),folga=n<250?28:n<350?18:8;
        if(caminho(x,y)>folga&&dentro(x,y)&&dentro(x-22,y)&&dentro(x+22,y)&&dentro(x,y+14))cavP=[x,y]}
      if(cavP){const [x,y]=cavP;usados.push({x:x,y:y,r:30});ft(x,y,()=>bocaCaverna(x,y));sol.push([x-27,y-8,54,10])}}
    else if(R.tipo==='toca'){const [x,y]=ponto(R,26);
      ft(x,y,()=>toca(x,y));sol.push([x-18,y-6,36,6]);
      cs.push([x-26,y+12],[x+26,y+10])}
    else if(R.tipo==='tronco'){for(let i=0;i<2;i++){const [x,y]=ponto(R,16);arv.push({k:'tronco',x:x,y:y,v:Math.random()});sol.push([x-13,y-3,26,6])}
      const [x,y]=ponto(R,8);arv.push({k:'pedra',x:x,y:y,v:Math.random()});sol.push([x-6,y-4,12,6])}
    else if(R.tipo==='pedras'){const [x,y]=ponto(R,24);for(let i=0;i<4;i++){const px=x+rnd(-18,18),py=y+rnd(-10,10);arv.push({k:'pedra',x:px,y:py,v:Math.random()});sol.push([px-6,py-4,12,6])}}
    else if(R.tipo==='flores'){chao.push({x:R.cx,y:R.cy,r:90,f:()=>borboletas(R)});
      for(let i=0;i<46;i++){const a=rnd(0,6.283),k=Math.sqrt(Math.random())*.8;det.push({k:'flor',x:R.cx+Math.cos(a)*R.rx*k,y:R.cy+Math.sin(a)*R.ry*k,v:Math.random()})}}
  });
  // baús: de 1 a 3 por mata, em clareiras comuns (não na entrada, na toca nem na caverna); cada um guarda de 1 a 3 tesouros simples
  const baus=[];{
    const cand=sala.filter(R=>R.tipo!=='entrada'&&R.tipo!=='toca'&&R.tipo!=='caverna').sort(()=>Math.random()-.5),nb=1+Math.floor(Math.random()*3);
    for(let i=0;i<cand.length&&baus.length<nb;i++){
      const [x,y]=ponto(cand[i],14);if(x<-9000)continue;
      const b={x:x,y:y,aberto:false,itens:(window.TESOUROS?TESOUROS.sorteia(1+Math.floor(Math.random()*3)):[]).concat((()=>{const l=['curativo'];if(Math.random()<.5)l.push('curativo');if(Math.random()<.25)l.push('cura');return l})())}; // 1 ou 2 Curabem e, às vezes, um Sanavit Forte
      baus.push(b);arv.push({k:'feat',x:x,y:y,f:()=>bau(b)});sol.push([x-7,y-2,14,5])}}
  // cachorros: 2 na toca, os outros em clareiras diferentes
  const outras=sala.filter(R=>R.tipo!=='entrada'&&R.tipo!=='toca').sort(()=>Math.random()-.5);
  M={sol:sol};SC.cacada.sol=sol;
  const livreP=(x,y)=>!hitMata(x,y)&&!hitMata(x-6,y)&&!hitMata(x+6,y);
  const cs2=cs.filter(c=>c[0]>0&&livreP(c[0],c[1]));
  for(let i=0;cs2.length<NCAES&&i<80;i++){const R=outras[i%Math.max(1,outras.length)]||sala[sala.length-1],a=rnd(0,6.283),k=rnd(.2,.65),x=R.cx+Math.cos(a)*R.rx*k,y=R.cy+Math.sin(a)*R.ry*k;
    if(livreP(x,y)&&cs2.every(c=>Math.hypot(c[0]-x,c[1]-y)>40))cs2.push([x,y])}
  while(cs2.length<NCAES){const R=sala[sala.length-1];cs2.push([R.cx+cs2.length*8,R.cy])}
  // 4) árvores: paredes de mata nas células não andáveis (mais ralas longe do caminho)
  for(let x=4;x<FW;x+=13)for(let y=30;y<FH+8;y+=11){
    const px=x+rnd(-4,4),py=y+rnd(-4,4),gx=Math.floor(px/CS),gy=Math.floor(py/CS);
    if(gx<0||gy<0||gx>=GW||gy>=GH||walk[gy*GW+gx])continue;
    if(dist[gy*GW+gx]>5&&Math.random()>.35)continue;
    // copa alta não pode cobrir a clareira: perto da borda sul do chão andável só arbustos e troncos finos
    let cobre=false;for(let k=1;k<=4&&!cobre;k++){const yy=gy-k;if(yy>=0&&(walk[yy*GW+gx]||(gx>0&&walk[yy*GW+gx-1])||(gx<GW-1&&walk[yy*GW+gx+1])))cobre=true}
    const qq=Math.random(),kind=cobre?(qq<.75?'arbusto':'morta'):qq<.45?'carvalho':qq<.8?'pinheiro':qq<.9?'arbusto':'morta';
    arv.push({k:kind,x:px,y:py,v:Math.random(),borda:1})}
  // 5) detalhes do chão
  for(let n=0;n<700;n++){const x=rnd(12,FW-12),y=rnd(30,FH-6),gx=Math.floor(x/CS),gy=Math.floor(y/CS);if(!walk[gy*GW+gx])continue;
    const qq=Math.random();det.push({k:qq<.55?'capim':qq<.7?'folha':qq<.8?'samambaia':qq<.9?'cogumelo':qq<.95?'flor':'graveto',x:x,y:y,v:Math.random()})}
  arv.sort((a,b)=>a.y-b.y);
  // trilha de terra pelos corredores
  const trilha=[];
  for(const c of cor)for(let i=0;i<c.p.length-1;i++){const a=c.p[i],b=c.p[i+1],n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/3);for(let k=0;k<=n;k++)trilha.push([a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n,k])}
  M={baus:baus,cav:cavP?{x:cavP[0],y:cavP[1]+12}:null,chefe:0,arv:arv,det:det,chao:chao,trilha:trilha,walk:walk,cs:cs2,sol:sol,sala:sala,mortos:0,rai:[...Array(14)].map(()=>[rnd(20,FW-20),rnd(.7,1.3)])};
  // copas redesenhadas por cima de quem passa atrás
  limpaOvr();
  // tudo que está mais ao sul que o jogador (y maior) é desenhado DEPOIS dele, numa passada só (ver frenteMata)
  OVR.push({s:'cacada',x:-1e6,y:-1e6,w:2e6,h:2e6,by:1e9,f:frenteMata});
}
function limpaOvr(){for(let i=OVR.length-1;i>=0;i--)if(OVR[i].s==='cacada')OVR.splice(i,1)}
function hitMata(x,y){const a=[x-5,y-4,10,8];return SC.cacada.sol.some(s=>a[0]<s[0]+s[2]&&a[0]+10>s[0]&&a[1]<s[1]+s[3]&&a[1]+8>s[1])}
function entraMata(){
  geraMata();montaFundo();aquece();combateLimpa('cacada');
  M.cs.forEach(c=>combateInimigo('cao',c[0],c[1],'cacada',mortoCao));
  OBS.cacada.length=1;OBS.cacada[0].x=rEnt[0];
  OBS.cacada.push({x:M.cav.x,y:M.cav.y,my:-22,r:24,f(){entraCaverna()}});
  M.baus.forEach(b=>OBS.cacada.push({x:b.x,y:b.y+4,my:-8,r:18,hide:()=>b.aberto,f(){abreBau(b)}}));
  go('cacada',rEnt[0],rEnt[1]-6);
  say('A mata fechada. Clareiras ligadas por trilhas entre as árvores. Cheiro de terra molhada e, longe, rosnados. F ataca.',6);
}
function mortoCao(){
  if(!M)return;M.mortos++;const resta=NCAES-M.mortos;
  if(resta>0)say(resta===1?'Falta só um.':'Restam '+resta+'.',3);
  else{M.matilha=1;lembrar('cac_matilha','A mata','Matei os cinco cachorros-do-mato. O líder branco da matilha ainda vive numa caverna aqui dentro.');say('Os cinco caíram. A mata ficou quieta demais... Falta o líder da matilha. Os rastros levam a uma caverna.',7)}
}
OBS.cacada=[{x:rEnt[0],y:FH-8,my:-20,r:22,f(){sai()}}];
function sai(){
  if(dlg||P.dead)return;
  combateLimpa('cacada');limpaOvr();
  go('rural',195,366);
  say(M&&M.mortos>=NCAES?'De volta à fazenda. O '+NOME+' deve estar por aí.':'Saí da mata. Os cachorros continuam lá.',4);
}
// ---- a caverna do alfa: sala de chefe fixa (cena separada, sempre igual) ----
SC.cacada2={w:240,h:176,x0:18,x1:222,y0:52,y1:162,sol:[[58,98,14,8],[170,98,14,8]]};
const CPIL=[[65,106],[177,106]];
OBS.cacada2=[{x:120,y:166,my:-20,r:24,f(){saiCaverna()}}];
const CCOG=[[30,72],[210,78],[26,140],[214,136],[84,62],[158,60]];
function pilar(x,y){x=Math.round(x);y=Math.round(y);R('#00000055',x-10,y-1,20,3);
  R('#1c1c28',x-7,y-26,14,27);R('#34344a',x-6,y-26,12,26);R('#44445c',x-5,y-26,4,26);R('#242434',x+3,y-26,3,26);
  R('#34344a',x-5,y-30,10,5);R('#44445c',x-4,y-30,5,4);R('#34344a',x-3,y-34,6,5);R('#44445c',x-2,y-34,2,4);R('#242434',x-4,y-16,8,1);R('#242434',x-3,y-9,6,1);R('#5a5a74',x-5,y-22,1,6)}
function paintCaverna(){
  R('#0a0a12',0,0,240,176);
  for(let y=40;y<176;y+=16)for(let x=0;x<240;x+=16){const q=hsr(x,y);R(q>.66?'#26263a':q>.33?'#20202f':'#1c1c28',x,y,16,16);if(q<.22){R('#30304a',x+3,y+5,7,1);R('#14141e',x+4,y+6,5,1)}if(q>.9){R('#14141e',x+2,y+8,12,1)}}
  // parede do fundo, com estalactites
  R('#14141e',0,0,240,48);
  for(let x=0;x<240;x+=8){const h=30+Math.floor(hsr(x,3)*16);R('#1c1c2a',x,0,8,h);R('#262638',x,h-3,8,3);R('#2e2e44',x+1,h-3,3,1)}
  for(let x=6;x<240;x+=14){const h=Math.floor(hsr(x,9)*10)+6,y0=44+Math.floor(hsr(x,5)*6);for(let k=0;k<h;k++){const w=Math.max(1,Math.round(5*(1-k/h)));R('#2e2e44',x-Math.floor(w/2),y0+k,w,1)}}
  // paredes laterais
  for(const side of [0,1])for(let y=40;y<170;y+=6){const w=14+Math.floor(hsr(side*50+y,2)*8),x=side?240-w:0;R('#14141e',x,y,w,6);R('#1e1e2c',side?x:x+w-3,y,3,6)}
  // saída (de onde vem a luz)
  R('#0a0a12',96,160,48,16);for(let k=0;k<16;k++){R(k<8?'#2a3a2a':'#4a6a42',104-k%3,160+k,32+2*(k%3),1)}
  R('#4a6a42',108,164,24,12);R('#6a8a5a',112,168,16,8);
  // ninho do alfa: pelos brancos e ossos
  pkDisc('#1a1a26',120,72,38,15);pkDisc('#2a2a38',120,71,34,12);pkDisc('#3a3a4c',120,70,26,9);
  for(let i=0;i<28;i++){const a=hsr(i,1)*6.283,rr=hsr(i,2)*.9,x=Math.round(120+Math.cos(a)*34*rr),y=Math.round(70+Math.sin(a)*12*rr);R(i%3?'#e8e8f0':'#b8bccc',x,y,3,1)}
  for(const [bx,by] of [[96,74],[140,68],[112,82],[150,78],[100,64]]){R('#d8d0c0',bx,by,7,1);R('#e8e0d0',bx-1,by-1,2,3);R('#e8e0d0',bx+6,by-1,2,3)}
  R('#e8e0d0',126,66,6,5);R('#14141e',127,67,1,2);R('#14141e',130,67,1,2); // caveira
  // ossos e poças pelo chão
  for(const [bx,by] of [[40,110],[196,120],[48,150],[190,150],[120,128]]){R('#d8d0c0',bx,by,8,1);R('#e8e0d0',bx-1,by-1,2,3);R('#c8c0b0',bx+3,by+2,5,1)}
  for(const [px,py,rx,ry] of [[64,138,14,5],[176,142,12,4]]){pkDisc('#14283a',px,py,rx,ry);pkDisc('#1c3a54',px,py-1,rx-2,ry-1)}
  // cogumelos azuis (brilham no desenho animado)
  for(const [cx,cy] of CCOG){R('#1a2a3a',cx-1,cy,3,5);pkDisc('#2a6a9a',cx,cy-1,5,3);pkDisc('#58c8ff',cx-1,cy-2,2,1);R('#a8e8ff',cx-2,cy-3,2,1)}
  for(const [x,y] of CPIL)pilar(x,y);
  // cantos escuros
  for(let i=0;i<10;i++){g.globalAlpha=.07;R('#04040a',0,0,10+i*7,176);R('#04040a',240-10-i*7,0,10+i*7,176);R('#04040a',0,176-6-i*4,240,6+i*4);R('#04040a',0,0,240,4+i*3)}g.globalAlpha=1;
}
let CAVF=null;
function drawCaverna(){
  if(!CAVF)CAVF=capta(240,176,paintCaverna);
  g.drawImage(CAVF,0,0);
  for(let i=0;i<CCOG.length;i++){const [cx,cy]=CCOG[i];luzS(cx,cy-2,22,16,'#3aa8ff',.2+.08*Math.sin(t*1.7+i*2))}
  luzS(120,170,34,24,'#d8e8a8',.13);
  luzS(P.x,P.y-6,52,38,'#a8c0ff',.1);
  for(let i=0;i<10;i++){const px=(i*47+t*(2+i%3))%240,py=50+((i*29)%110)+Math.sin(t*.8+i)*6;g.globalAlpha=.35;R('#9aa0c0',Math.round(px),Math.round(py),1,1);g.globalAlpha=1}
}
window.SUBDRAW.cacada2=drawCaverna;
for(const [x,y] of CPIL)OVR.push({s:'cacada2',x:x-9,y:y-36,w:18,h:38,by:y-1,f:()=>pilar(x,y)});
function bocaCaverna(x,y){x=Math.round(x);y=Math.round(y);
  R('#00000055',x-32,y-1,64,5);
  pkDisc('#1c1e26',x,y-10,30,17);pkDisc('#2e323c',x,y-12,28,15);pkDisc('#454a58',x-5,y-17,16,7);pkDisc('#585e6e',x-9,y-20,6,3);
  R('#3f6a38',x-22,y-16,6,2);R('#4a7a3a',x-20,y-17,3,1);R('#3f6a38',x+14,y-8,5,2);
  for(let i=0;i<7;i++)R('#1c1e26',x-26+i*8,y-8+((i*7)%5),2,6); // fendas
  pkDisc('#050408',x,y-5,13,11);pkDisc('#0c0a10',x,y-7,10,8);R('#14101a',x-8,y-12,16,2);
  R('#5a5e6a',x-14,y-16,4,10);R('#5a5e6a',x+10,y-16,4,10);
  if(Math.floor(t*.6)%5===0){R('#5ad0ff',x-5,y-8,2,1);R('#5ad0ff',x+3,y-8,2,1)} // olhos na escuridão
  R('#e8e8f0',x-22,y-6,3,1);R('#e8e8f0',x+16,y-12,2,1);R('#d8d0c0',x-24,y+1,7,1);R('#d8d0c0',x+18,y+2,6,1);R('#e8e0d0',x-25,y,2,3)}
function entraCaverna(){
  if(!M||dlg||P.dead)return;
  if(M.chefe===2)return say('Só ossos e silêncio. O alfa já não está aqui.',4);
  if(combateVivos('cacada')>0)return say('A boca de uma caverna, escura e fedendo a bicho. Dá para ouvir algo grande respirando lá dentro. É perigoso entrar sem acabar com o resto da matilha antes.',8);
  M.chefe=1;combateLimpa('cacada2');
  const a=combateInimigo('alfa',120,78,'cacada2',mortoAlfa);if(a){a.st='anda';a.tm=2.4}
  go('cacada2',120,152);
  say('O alfa da matilha. Branco como osso, grande como um bezerro. Ele já me viu.',6);
}
function saiCaverna(){
  if(dlg||P.dead)return;
  const vivo=M&&M.chefe===1;combateLimpa('cacada2');if(vivo)M.chefe=0;
  go('cacada',M&&M.cav?M.cav.x:rEnt[0],M&&M.cav?M.cav.y+4:rEnt[1]);
  say(vivo?'Recuei da caverna. O alfa continua lá dentro, esperando.':'De volta à mata.',4);
}
function mortoAlfa(){
  if(!M)return;M.chefe=2;CAC().feita=semana();
  lembrar('cac_feita','A mata','Matei a matilha inteira e o alfa branco da caverna. Falta voltar à fazenda e falar com o '+NOME+' para receber.');
  say('O alfa caiu. A mata ficou em silêncio. Volte à fazenda e fale com o '+NOME+' para receber.',7);
}
// ---- objetos das clareiras ----
function placa(x,y){x=Math.round(x);y=Math.round(y);R('#00000040',x-6,y,12,2);R('#3a2414',x-1,y-14,3,15);R('#5a3c24',x,y-14,1,14);R('#7a5a34',x-8,y-18,16,7);R('#9a7a48',x-8,y-18,16,1);R('#3a2414',x-8,y-12,16,1);R('#3a2414',x-5,y-15,10,1);R('#3a2414',x-5,y-13,6,1)}
function blocoPedra(x,y,w,h){x=Math.round(x);y=Math.round(y);R('#00000040',x-1,y,w+3,3);R('#3a3e44',x,y-h,w,h);R('#5a5e66',x+1,y-h+3,w-2,h-3);R('#8a8e96',x,y-h,w,3);R('#a8acb4',x+1,y-h,w-2,1);
  for(let r=y-h+6;r<y;r+=5)R('#3a3e44',x+1,r,w-2,1);for(let c=x+4;c<x+w-2;c+=6)R('#4a4e56',c,y-h+3,1,h-3);R('#3f6a38',x+1,y-h+2,4,2);R('#4a7a3a',x+2,y-h+1,2,1);if(w>10)R('#3f6a38',x+w-6,y-3,4,2)}
function lago(x,y,rx,ry){x=Math.round(x);y=Math.round(y);
  pkDisc('#2e4a30',x,y,rx+5,ry+4);pkDisc('#6a5a3a',x,y,rx+3,ry+2);pkDisc('#1a4068',x,y,rx+1,ry+1);pkDisc('#245888',x,y,rx-1,ry-1);pkDisc('#2f6a9a',x-2,y-1,rx-5,ry-4);
  const w=t*1.4;for(let i=0;i<5;i++){const a=i*1.3+w*.3,px=x+Math.round(Math.cos(a)*(rx*.55)),py=y+Math.round(Math.sin(a)*(ry*.5));R('#7ab8e0',px-3,py,6,1);R('#4a88b8',px-2,py+1,4,1)}
  R('#9ad0ee',x-rx*.45,y-ry*.55,5,1);R('#9ad0ee',x+rx*.2,y-ry*.3,3,1);
  for(const [lx,ly] of [[-.5,.3],[.45,-.2],[.1,.55]]){const px=x+Math.round(lx*rx),py=y+Math.round(ly*ry);pkDisc('#2a6a34',px,py,4,2);pkDisc('#3f8a44',px,py-1,3,1);R('#e8d0e8',px,py-2,1,1)}}
function junco(x,y){x=Math.round(x);y=Math.round(y);const sw=Math.round(Math.sin(t*1.5+x)*.6);R('#2a5a2a',x,y-7,1,7);R('#3a7a34',x+2+sw,y-9,1,9);R('#2a5a2a',x-2,y-5,1,5);R('#6a4a28',x+2+sw,y-11,1,3);R('#6a4a28',x,y-9,1,3)}
function fogueira(x,y){x=Math.round(x);y=Math.round(y);window.__fog={x:x,y:y,t:performance.now()};const dl=daylight();
  pkDisc('#1a1410',x,y,10,5);pkDisc('#2a2018',x,y,8,4);
  for(let i=0;i<8;i++){const a=i*.785;R('#6a6e74',x+Math.round(Math.cos(a)*9)-1,y+Math.round(Math.sin(a)*4)-1,3,2);R('#8a8e96',x+Math.round(Math.cos(a)*9)-1,y+Math.round(Math.sin(a)*4)-1,3,1)}
  R('#3a2a1c',x-4,y-1,8,2);R('#5a4430',x-3,y-2,6,1);
  const f=Math.sin(t*9)*.5+.5;R('#5a2a18',x-2,y-3,4,2);if(f>.5)R('#a83a1a',x-1,y-3,2,1);
  luzS(x,y-2,20+Math.round(f*3),14,'#ff9a40',.16+.24*(1-dl)+.04*f);
  for(let i=0;i<4;i++){const p=(t*.35+i/4)%1;g.globalAlpha=.35*(1-p);R('#b8b0a4',x+Math.round(Math.sin(t+i*2)*3)-1,y-5-Math.round(p*22),3,2);g.globalAlpha=1}}
function bau(b){
  const x=Math.round(b.x),y=Math.round(b.y),T=typeof t==='number'?t:0;
  R('#00000040',x-9,y+1,18,3);
  if(!b.aberto){
    R('#2a1608',x-7,y-8,14,10);R('#6a4020',x-6,y-7,12,8);R('#8a5a30',x-6,y-7,12,2);R('#4a2a12',x-6,y-3,12,1);
    R('#b89a40',x-6,y-8,1,10);R('#b89a40',x+5,y-8,1,10);R('#e8c860',x-1,y-5,3,3);R('#3a2a10',x,y-4,1,1);
    if(Math.sin(T*3+x)>.6){R('#fff8d0',x+4,y-10,1,3);R('#fff8d0',x+3,y-9,3,1)} // brilho para chamar a atenção
  }else{
    R('#2a1608',x-7,y-12,14,5);R('#6a4020',x-6,y-11,12,3);R('#b89a40',x-6,y-12,12,1);          // tampa levantada
    R('#2a1608',x-7,y-7,14,9);R('#4a2a12',x-6,y-6,12,2);R('#1a0e06',x-5,y-6,10,2);R('#6a4020',x-6,y-4,12,6);R('#b89a40',x-6,y-7,1,9);R('#b89a40',x+5,y-7,1,9);R('#e8c860',x-1,y-2,3,2)
  }
}
function abreBau(b){
  if(dlg||P.dead||b.aberto)return;
  b.aberto=true;if(window.alcSom)alcSom.tocar('bau');
  const nomes=b.itens.map(k=>{pack[k]=(pack[k]||0)+1;return ITEMS[k].n.toLowerCase()});
  if(!NT.bauMata){NT.bauMata=1;lembrar('mata_bau','A mata','Achei um baú escondido numa clareira da mata, com tesouros pequenos e uns curativos dentro. Os tesouros dá para vender na loja de penhores. A mata muda a cada caçada, e os baús também.')}
  const lista=nomes.length>1?nomes.slice(0,-1).join(', ')+' e '+nomes[nomes.length-1]:nomes[0]||'nada';
  talk([['','Você levanta a tampa do baú. A madeira geme.'],['','Dentro: '+lista+'.']]);
}
function tora(x,y){x=Math.round(x);y=Math.round(y);R('#00000040',x-7,y+1,14,2);R('#2a1c12',x-6,y-4,12,5);R('#5a3c24',x-5,y-4,10,4);R('#7a5232',x-5,y-4,10,1);R('#e0c090',x+5,y-3,2,3);R('#3a2414',x-2,y-1,3,1)}
function barraca(x,y){x=Math.round(x);y=Math.round(y);R('#00000040',x-12,y,26,3);
  for(let r=0;r<16;r++){const w=Math.round(4+r*1.1);R('#5a4228',x-Math.floor(w/2)-1,y-16+r,w+2,1);R(r%4===3?'#7a5a38':'#8a6a42',x-Math.floor(w/2),y-16+r,Math.floor(w/2),1);R(r%4===3?'#6a4a2e':'#a8844e',x,y-16+r,Math.ceil(w/2),1)}
  R('#1a1008',x-3,y-7,6,7);R('#2a1c12',x-2,y-9,4,2);R('#4a3420',x,y-17,1,2);R('#c8c0a8',x+8,y-3,3,3)}
function toca(x,y){x=Math.round(x);y=Math.round(y);R('#00000040',x-20,y-1,40,4);
  pkDisc('#3a2c1c',x,y-5,20,9);pkDisc('#4a3a28',x,y-6,18,8);pkDisc('#5a4632',x-3,y-8,13,5);pkDisc('#6a5440',x-6,y-10,6,2);
  pkDisc('#0a0706',x+3,y-3,8,5);pkDisc('#150e0a',x+3,y-4,6,3);R('#e8c060',x+1,y-4,1,1);R('#e8c060',x+5,y-4,1,1);
  R('#d8d0c0',x-14,y+2,6,1);R('#e8e0d0',x-13,y+1,2,1);R('#d8d0c0',x+14,y+1,1,3);R('#e8e0d0',x+12,y+3,4,1);
  for(const [fx,fy] of [[-20,4],[19,5],[-8,6],[11,7]]){R('#f4f0e8',x+fx,y+fy,3,1);R('#d8d0c0',x+fx+1,y+fy+1,2,1)}}
function borboletas(Rm){const dl=daylight();if(dl<.4)return;
  for(let i=0;i<3;i++){const a=t*(.5+i*.2)+i*2.1,x=Math.round(Rm.cx+Math.cos(a)*Rm.rx*.5),y=Math.round(Rm.cy+Math.sin(a*1.3)*Rm.ry*.4-6),f=Math.floor(t*9+i)%2;
    const c=['#f0a030','#e8e8f0','#d858a8'][i];R(c,x-2,y-f,2,2);R(c,x+1,y-f,2,2);R('#2a2018',x,y,1,2)}}
// ---- desenho da mata ----
const V=['#1b3a22','#27502c','#356a36','#4a8a44'];
function copa(a){
  const x=Math.round(a.x),y=Math.round(a.y),sw=a.fix?0:Math.round(Math.sin(t*.7+a.x*.13)*.6),h=a.v,sd=a.sd||0;
  if(a.k==='carvalho'){
    const cx=x+sw,cy=y-19,vv=h>.5?0:1;
    R('#00000030',x-12,y-2,24,4);
    pkDisc(V[0],cx,cy,15,12);pkDisc(V[1],cx,cy-1,14,11);pkDisc(V[1],cx-8,cy+3,8,6);pkDisc(V[1],cx+8,cy+3,8,6);
    pkDisc(V[2],cx-3,cy-3,10,7);pkDisc(V[2],cx+7,cy-1,6,5);
    pkDisc(V[3],cx-5,cy-5,5,3);R(V[3],cx+3,cy-6,4,1);R(V[3],cx-9,cy-1,3,1);
    for(let i=0;i<7;i++){const lx=cx-11+Math.floor(hsr(a.x+i+sd,a.y)*22),ly=cy-8+Math.floor(hsr(a.y,i+a.x+sd)*17);R(i%2?V[0]:V[3],lx,ly,2,1)}
    if(vv)for(let i=0;i<3;i++)R('#d8584a',cx-8+Math.floor(hsr(i+a.x+sd,a.y+7)*16),cy-4+Math.floor(hsr(a.x+sd,i+a.y)*10),1,1);
  }else{ // pinheiro
    const cx=x+sw;
    R('#00000030',x-9,y-2,18,4);
    for(let i=0;i<4;i++){const w=22-i*5,yy=y-11-i*7;
      for(let r=0;r<8;r++){const ww=Math.round(w*(r+1)/8);R(V[0],cx-Math.floor(ww/2)-1,yy+r-2,ww+2,1);R(i%2?V[1]:'#2f5a30',cx-Math.floor(ww/2),yy+r-2,ww,1)}
      R(V[3],cx-Math.floor(w/4),yy-2,Math.floor(w/3),1);R(V[2],cx-1,yy-2,2,1)}
    R(V[3],cx,y-41,1,2);
  }
}
const hsr=(a,b)=>{const s=Math.sin(a*12.9898+b*78.233)*43758.5453;return s-Math.floor(s)};
function tronco(a){
  const x=Math.round(a.x),y=Math.round(a.y);
  if(a.k==='carvalho'){R('#00000030',x-6,y-1,12,3);R('#2a1c12',x-4,y-12,8,13);R('#5a3c24',x-3,y-12,6,12);R('#7a5232',x-2,y-12,2,12);R('#3a2414',x+1,y-9,2,1);R('#3a2414',x-2,y-5,2,1);R('#2a1c12',x-6,y-2,3,2);R('#2a1c12',x+3,y-2,3,2)}
  else if(a.k==='pinheiro'){R('#00000030',x-5,y-1,10,3);R('#2a1c12',x-2,y-10,5,11);R('#4a3020',x-1,y-10,3,10);R('#6a4428',x-1,y-10,1,10)}
  else if(a.k==='arbusto'){R('#00000030',x-7,y-1,14,3);pkDisc(V[0],x,y-4,7,5);pkDisc(V[1],x,y-5,6,4);pkDisc(V[2],x-2,y-6,3,2);R(V[3],x-3,y-7,2,1);if(a.v>.7){R('#c8484e',x+2,y-5,1,1);R('#c8484e',x-3,y-3,1,1)}}
  else if(a.k==='morta'){
    R('#00000030',x-5,y-1,10,3);R('#2a2018',x-2,y-26,5,27);R('#4a3a2c',x-1,y-26,3,26);R('#6a5440',x-1,y-24,1,22);
    pkLine('#3a2c20',x,y-18,x-8,y-26);pkLine('#4a3a2c',x+1,y-14,x+9,y-24);pkLine('#3a2c20',x-8,y-26,x-10,y-30);pkLine('#3a2c20',x+9,y-24,x+8,y-30);pkLine('#4a3a2c',x,y-22,x+3,y-30);
    if(a.v>.5){R('#1a1410',x-1,y-12,3,4)}
  }
  else if(a.k==='pedra'){R('#00000040',x-8,y-1,16,3);pkDisc('#3a3e44',x,y-3,7,5);pkDisc('#5a5e66',x-1,y-4,6,4);pkDisc('#7a7e86',x-2,y-5,3,2);R('#3a5a30',x+1,y-6,4,2);R('#4a7a3a',x+2,y-6,2,1)}
  else if(a.k==='tronco'){R('#00000040',x-15,y,30,3);R('#2a1c12',x-14,y-5,28,8);R('#5a3c24',x-13,y-5,26,6);R('#7a5232',x-12,y-5,24,2);R('#3a2414',x-9,y-1,3,1);R('#3a2414',x+2,y-3,4,1);R('#e0c090',x+13,y-4,2,5);R('#b89a68',x+13,y-2,2,1);R('#4a7a3a',x-8,y-6,7,2);R('#3a6a30',x-4,y-7,3,1);R('#d8c8b0',x+4,y-6,2,2);R('#e8e0d0',x+4,y-7,2,1)}
}
// ---- cache: cada tipo de árvore e o chão são desenhados UMA vez e depois só colados (muito menos chamadas por quadro) ----
function capta(w,h,fn){
  const salvo=g.getImageData(0,0,w,h),c=document.createElement('canvas');c.width=w;c.height=h;
  g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.clearRect(0,0,w,h);
  const v0=VX0,v1=VX1,v2=VY0,v3=VY1;VX0=VY0=-1e9;VX1=VY1=1e9;
  try{fn()}finally{VX0=v0;VX1=v1;VY0=v2;VY1=v3}
  c.getContext('2d').drawImage(cv,0,0,w,h,0,0,w,h);g.putImageData(salvo,0,0);g.restore();return c}
const SPR={};
const NVAR=5;
function sprCopa(a){
  const vi=Math.min(NVAR-1,Math.floor(a.v*NVAR)),k=a.k+vi;
  if(!SPR[k])SPR[k]=capta(40,52,()=>copa({k:a.k,x:20,y:48,v:(vi+.5)/NVAR,sd:vi*37.1,fix:1}));
  return [SPR[k],20,48]}
function sprTronco(a){
  const vi=a.v>.7?2:a.v>.5?1:0,k='t'+a.k+vi;
  if(!SPR[k])SPR[k]=capta(30,40,()=>tronco({k:a.k,x:15,y:38,v:[.3,.6,.9][vi]}));
  return [SPR[k],15,38]}
function aquece(){for(const k of ['carvalho','pinheiro'])for(let i=0;i<NVAR;i++)sprCopa({k:k,v:(i+.5)/NVAR});for(const k of ['carvalho','pinheiro','arbusto','morta'])for(const v of [.3,.6,.9])sprTronco({k:k,v:v})}
function copaS(a){const [c,ox,oy]=sprCopa(a);g.drawImage(c,Math.round(a.x)-ox,Math.round(a.y)-oy)}
function troncoS(a){const [c,ox,oy]=sprTronco(a);g.drawImage(c,Math.round(a.x)-ox,Math.round(a.y)-oy)}
function paintFundo(cx,cy){ // chão + trilha + detalhes de um pedaço de 240x176 (coordenadas do mundo)
  const gx0=Math.max(0,Math.floor((cx-8)/CS)),gx1=Math.min(GW-1,Math.floor((cx+250)/CS)),gy0=Math.max(0,Math.floor((cy-8)/CS)),gy1=Math.min(GH-1,Math.floor((cy+190)/CS));
  R('#122216',cx-4,cy-4,250,190);
  for(let gy=gy0;gy<=gy1;gy++)for(let gx=gx0;gx<=gx1;gx++){const w=M.walk[gy*GW+gx],q=hsr(gx,gy),x=gx*CS,y=gy*CS;
    if(w){R(q>.5?'#2a4a2c':'#27452a',x,y,CS,CS);if(q<.12)R('#223f25',x,y,CS,CS)}
    else R(q>.5?'#16291a':'#142617',x,y,CS,CS)}
  // trilha de terra
  for(const p of M.trilha){if(p[0]<cx-14||p[0]>cx+254||p[1]<cy-10||p[1]>cy+186)continue;pkDisc('#4a3a28',Math.round(p[0]),Math.round(p[1]),10,6)}
  for(const p of M.trilha){if(p[0]<cx-14||p[0]>cx+254||p[1]<cy-10||p[1]>cy+186)continue;pkDisc('#6a5238',Math.round(p[0]),Math.round(p[1]),7,4);if(p[2]%3===0)R('#7a6242',Math.round(p[0])-4+(p[2]%5),Math.round(p[1])-1,2,1)}
  // detalhes: capim, folhas, samambaia, cogumelo, flor, graveto
  for(const d of M.det){
    if(d.x<cx-8||d.x>cx+250||d.y<cy-8||d.y>cy+186)continue;
    const x=Math.round(d.x),y=Math.round(d.y);
    if(d.k==='capim'){R('#3f7a3a',x,y-3,1,3);R('#4faa4a',x+2,y-4,1,4);R('#3f7a3a',x+4,y-2,1,2)}
    else if(d.k==='folha'){R(d.v>.5?'#8a5a2a':'#a8742e',x,y,2,1);R('#6a4420',x+1,y+1,1,1)}
    else if(d.k==='samambaia'){R('#2f7a34',x-3,y-1,7,1);R('#3f9a44',x-2,y-2,5,1);R('#2f7a34',x-1,y-3,3,1);R('#4faa4a',x,y-4,1,1)}
    else if(d.k==='cogumelo'){R('#e8e0d0',x,y-2,1,2);R(d.v>.5?'#c8484e':'#d8a040',x-1,y-3,3,2);R('#f4f0e8',x,y-3,1,1)}
    else if(d.k==='flor'){R('#3f7a3a',x,y-2,1,2);R(d.v>.7?'#d858a8':d.v>.4?'#e8d848':'#e8e8f0',x-1,y-3,3,1);R('#f0a030',x,y-3,1,1)}
    else{R('#4a3420',x,y,5,1);R('#3a2814',x+1,y+1,3,1)}
  }
}
function montaFundo(){
  const salvo=g.getImageData(0,0,240,176);
  const W=FW,H=FH,big=document.createElement('canvas');big.width=W;big.height=H;const bg=big.getContext('2d');
  for(let ty=0;ty<H;ty+=176)for(let tx=0;tx<W;tx+=240){
    g.save();g.setTransform(1,0,0,1,-tx,-ty);g.globalAlpha=1;
    const v0=VX0,v1=VX1,v2=VY0,v3=VY1;VX0=tx-4;VX1=tx+244;VY0=ty-4;VY1=ty+180;
    try{paintFundo(tx,ty)}finally{VX0=v0;VX1=v1;VY0=v2;VY1=v3}
    bg.drawImage(cv,0,0,240,176,tx,ty,240,176);g.restore()}
  g.save();g.setTransform(1,0,0,1,0,0);g.putImageData(salvo,0,0);g.restore();
  M.fundo=big}
function drawMata(){
  if(!M)geraMata();if(!M.fundo)montaFundo();
  const dl=daylight(),cx=cam,cy=camY;
  {const sx=Math.max(0,Math.floor(cx)-2),sy=Math.max(0,Math.floor(cy)-2),sw=Math.min(FW-sx,246),sh=Math.min(FH-sy,184);if(sw>0&&sh>0)g.drawImage(M.fundo,sx,sy,sw,sh,sx,sy,sw,sh)}
  // piso das clareiras (lago, fogueira, borboletas)
  for(const c of M.chao){if(c.x<cx-c.r-20||c.x>cx+260+c.r||c.y<cy-c.r-20||c.y>cy+200+c.r)continue;c.f()}
  pintaArv(false);
}
// objetos e árvores em ordem de profundidade (norte -> sul): atrás = y até o pé do jogador; frente = o resto (desenhado por cima dele)
function pintaArv(frente){
  const cx=cam,cy=camY,py=P.y,A=M.arv;
  for(const a of A){
    if((a.y>py)!==frente)continue;
    if(a.y<cy-60||a.y>cy+225||a.x<cx-45||a.x>cx+285)continue;
    if(a.k==='feat')a.f();else if(a.borda){troncoS(a);if(a.k==='carvalho'||a.k==='pinheiro')copaS(a)}else tronco(a)}
}
function frenteMata(){
  if(sc!=='cacada'||!M)return;
  const dl=daylight(),cx=cam,cy=camY;
  pintaArv(true);
  // raios de sol entre as copas (dia) ou escuridão azulada com vagalumes (noite)
  if(dl>.3){for(const [rx,w] of M.rai){if(rx<cx-10||rx>cx+250)continue;g.globalAlpha=.06*dl;R('#fff4c0',Math.round(rx),cy-4,Math.round(7*w),190);R('#fff4c0',Math.round(rx+2),cy-4,Math.round(3*w),190);g.globalAlpha=1}}
  g.globalAlpha=.16+.42*(1-dl);R('#0a1428',cx-4,cy-4,250,190);g.globalAlpha=1;
  if(dl<.6)for(let i=0;i<14;i++){const px=cx+((i*53+t*(3+i%3))%240),py=cy+20+((i*37)%140)+Math.sin(t*1.3+i)*5;const a=.3+.4*Math.sin(t*3+i*2);luzS(px,py,5,5,'#d8f080',Math.max(0,a)*(1-dl));R('#f0ffa0',Math.round(px),Math.round(py),1,1)}
  // marcador de cachorros: uma patinha por cachorro, acesa até ser abatido
  for(let i=0;i<NCAES;i++){const x=cx+240-5-(NCAES-i)*10,y=cy+6,vivo=i>=M.mortos; // à direita, para não ficar atrás dos quadrados F e RR('#000000aa',x-1,y-1,9,9);
    const c=vivo?'#e8c060':'#4a4030';R(c,x+3,y+4,3,3);R(c,x+1,y+2,2,2);R(c,x+6,y+2,2,2);R(c,x+2,y,2,2);R(c,x+5,y,2,2);if(!vivo){R('#a8323e',x,y+7,8,1)}}
}
window.SUBDRAW.cacada=drawMata;
window.cheatFacao=function(){combateDarArma('facao');say('Facão adicionado (teste).',3)};
window.CACADA={semana:semana,get M(){return M},geraMata:geraMata,entraMata:entraMata,fala:fala,FZ:FZ,NCAES:NCAES,PAGA:PAGA};
})();

// ================= Armazém: Orlando (gerente, 7h às 17h) e o turno de empilhadeira (minigame em minigames.js) =================
(function(){
'use strict';
const NOME='Orlando',GX=834,GY=128;
const aberto=()=>{const h=hora();return h>=7&&h<17};
const CONV=[
 'O silo da esquerda está cheio até a boca. Se a chuva atrasar, o senhor vê esse armazém lotado até o teto.',
 'Trabalho aqui há vinte anos. O cheiro de grão já virou perfume.',
 'Todo dia chega mais saca do que cabe. A gente dá um jeito, sempre dá.',
 'O conferente é um bom rapaz, mas anda como se a empilhadeira fosse invisível. Cuide.',
 'À noite o galpão faz uns barulhos. É o ferro esfriando, dizem. Eu não fico para conferir.'
];
let convI=0,modo='ini',ptxt='';
window.gerenteDesenha=function(night){
  if(!aberto())return;
  const x=GX,y=GY,bob=Math.floor(t*1.2)%2;
  R('#00000040',x-6,y,12,2);
  person(x,y,{h:'#3a2a1a',s:'#c08a5a',b:'#9ab4d4',l:'#3a3a40'},0);
  R('#e8c14a',x-4,y-19,8,3);R('#e8c14a',x-5,y-16,10,1);R('#f4d870',x-3,y-19,6,1); // capacete amarelo
  R('#2a2a30',x-4,y-8,8,1);R('#c8ccd0',x+4,y-9+bob,3,5);R('#8a6a3a',x+4,y-9+bob,3,1); // prancheta
};
const obs={x:GX,y:GY,my:-26,r:20,hide:()=>!aberto(),f(){fala()}};
OBS.rural.push(obs);
function escolha(m,t){modo=m;ptxt=t||'';bagMode='emp';bagOpen=true;$('bag').hidden=false;$('mm').hidden=true;ui=true;render()}
function fecha(){bagOpen=false;$('bag').hidden=true;$('mm').hidden=true;ui=false}
function render(){
  let h='<div class="it"><b>'+NOME+'</b><span>"'+ptxt+'"</span></div>';
  if(modo==='ini')h+='<div class="it"><button class="b" data-j="emp_conv">Conversar</button><button class="b" data-j="emp_job">Pedir trabalho</button><button class="b" data-x="1">Sair</button></div>';
  else h+='<div class="it"><button class="b" data-j="emp_go">Começar o turno</button><button class="b" data-x="1">Agora não</button></div>';
  $('bag').innerHTML=h;
}
EXTR.emp=render;
function fala(){
  if(NT.empViu){escolha('ini','Pois não?');return}
  NT.empViu=1;
  talk([[NOME,'Bom dia. Toco esse armazém e os silos aqui do lado.']],()=>escolha('ini','Precisando de algo?'));
}
EXTH.emp=function(j){
  if(j==='emp_conv'){fecha();escolha('ini',CONV[convI++%CONV.length]);return}
  if(j==='emp_job'){
    fecha();
    if(!docs.diploma){
      lembrar('emp0','Orlando','Para o turno de empilhadeira no armazém exigem o diploma de Ofícios da Construção do SEINAO, a escola do centro da cidade. Paga a inscrição, faz as 3 aulas (uma por dia, 13h às 15h, de cara limpa) e volta com o diploma.');
      return talk([['Você','Tem algum serviço por aqui?'],[NOME,'Tem o turno da empilhadeira, mas não ponho ninguém no volante sem diploma. É regra do seguro.'],['Você','E onde eu consigo esse diploma?'],[NOME,'Na cidade, no centro, tem uma escola: o SEINAO. Pede o curso de Ofícios da Construção.'],[NOME,'Paga a inscrição e vai nas aulas, uma por dia, à tarde, das 13h às 15h. Vai sóbrio, que lá não deixam bêbado entrar.'],[NOME,'São três aulas. Com o diploma na mão, volta aqui que o serviço é seu.']],()=>escolha('ini','Volte com o diploma.'));
    }
    if(window.empFeitoHoje&&empFeitoHoje())return escolha('ini','Hoje o turno já foi. Amanhã a gente vê.');
    if(hora()>=15)return escolha('ini','Já é tarde para começar. Fechamos às 17h; volta amanhã cedo.');
    lembrar('emp1','Orlando','No armazém da roça tem turno de empilhadeira: levar cada palete ao corredor da letra certa, sem bater e sem atropelar o conferente. Um turno por dia.');
    const L=[['Você','Tem algum serviço por aqui?'],
      [NOME,'Tem. O empilhadeirista faltou de novo e o recebimento está empilhado até a porta.'],
      [NOME,'São 6 paletes. Cada um tem uma letra: leva no corredor certo, com os garfos alinhados, sem bater em nada.'],
      [NOME,'O conferente anda pelo meio do galpão e não para por ninguém. Atropelou, está na rua. Três batidas também.'],
      [NOME,'Pago '+fm(window.empPaga())+' pelo turno, umas duas horas. Se o senhor aguentar, o valor sobe.']];
    if(P.L>=80)L.push([NOME,'E esse cheiro de pinga... o volante vai fugir do senhor. Eu avisei.']);
    return talk(L,()=>escolha('go','Topa?'));
  }
  if(j!=='emp_go')return;
  fecha();
  if(!docs.diploma)return say('Sem o diploma do SEINAO não dá para pegar o turno.',3);
  if(window.empFeitoHoje&&empFeitoHoje())return say('Hoje o turno já foi.',3);
  if(hora()>=15)return say('Já é tarde para começar o turno.',3);
  empIniciar();
};
})();

// ================= PERGUNTAR SOBRE O MAUSOLÉU =================
// Depois de falar com o guarda (ou ver o portão trancado), os moradores da área rural passam a ter a pergunta.
function liberaMaus(){
  if(NT.mausol)return;
  NT.mausol=1;
  lembrar('maus0','Você','O mausoléu da Corporação Ônix tem guarda de dia e portão trancado. Agora dá para perguntar sobre ele aos moradores da área rural. Um bêbado do Bar do Maluco pode saber mais.');
  setTimeout(()=>{if(!dlg)say('Você ficou com a pulga atrás da orelha. Talvez alguém da área rural saiba algo sobre o mausoléu.',6)},400);
}
const MAUS_H={
 padre:['Padre Tomé','Dizem que ali enterraram gente importante de uma firma, muito antes de eu chegar. Nunca me chamaram para uma única missa.','Rezo pelo lugar de longe, meu filho. Mais que isso eu não sei.'],
 pesq:['Seu Dito','Meu avô pescava de noite perto da cerca e jurava que via uma luz de lanterna descendo, descendo, e sumindo no chão.','Eu cuido de peixe e de vara. Do resto não sei mais nada.'],
 agr:['Seu Valdomiro','Já me ofereceram bom dinheiro para vender o terreno vizinho àquele. Disseram que a firma comprava tudo em volta, mas nunca vi ninguém de lá.','Fora isso, não sei mais nada, e não quero saber.'],
 cac:['Seu Anselmo','Cachorro meu nunca passa daquela cerca. Param, rosnam e voltam de rabo baixo. Animal sente coisa.','Mais do que isso eu não sei. Pergunte a quem bebe, que bêbado fala.'],
 emp:['Orlando','Na obra dizem que o concreto daquele mausoléu é de um tipo que ninguém mais usa. Dura mais que a cidade.','Dali em diante, não sei mais nada. Serviço, só o que está no quadro.'],
 maluco:['Maluco','Guarda de dia, cadeado de noite. Ele nunca bebeu aqui, e olha que passa na porta todo santo dia.','Se quer ouvir história de mausoléu, tem um freguês meio avoado aí dentro. Eu mesmo não sei mais nada.'],
 enf:['Enfermeira Dalva','Já vieram me pedir curativo de um rapaz que caiu na escada de um mausoléu. Foi um susto, ele não quis contar qual.','Fora isso, não sei mais nada, meu bem.'],
 Zeca:['Zeca','Dizem que lá embaixo tem uma sala maior que a casa. Mas dizem tanta coisa depois de três garrafas.','Não sei mais nada.'],
 'Dona Neuza':['Dona Neuza','Meu marido jurava que ouvia música de lá, de madrugada. Eu falei que era a cachaça.','Mais que isso, não sei.'],
 'Tiãozinho':['Tiãozinho','Dizem que quem entra lá não volta o mesmo. Eu nem chego perto do portão.','É só o que eu sei.'],
 Tonho:['Tonho','Aposto que o guarda tem a chave e joga truco melhor do que eu. Mas isso é só chute.','Não sei mais nada.'],
 Alcides:['Alcides','Meu pai trabalhou perto dali e disse que a gente nunca deve perguntar o que tem embaixo.','Eu obedeci. Não sei mais nada.'],
 Bino:['Bino','Só mais uma e eu conto... não, não sei de nada, esquece.','Juro que não sei mais nada.'],
 Careca:['Careca','Aquele terreno é abandonado há anos, mas a grama em volta do portão é sempre aparada. Estranho, né?','Fora isso não sei mais nada.'],
 Rosa:['Rosa','Já ouvi dizer que a firma pagou a cidade inteira para ninguém tocar naquilo.','Não sei mais nada, só ouvi.']
};
function mausPerg(key){
  const h=MAUS_H[key];if(!h)return;
  toggleBag();
  const v=NT['mq_'+key];NT['mq_'+key]=1;
  talk(v?[['Você','Lembra mais alguma coisa sobre o mausoléu?'],[h[0],h[2]]]:[['Você','O que o senhor sabe sobre o mausoléu da Corporação Ônix?'],[h[0],h[1]],[h[0],h[2]]]);
}
// botão nos painéis dos moradores rurais
function mausChave(){
  if(!NT.mausol||!bagOpen)return null;
  if(bagMode==='padre'&&PADRU)return 'padre';
  if(bagMode==='pesq')return 'pesq';
  if(bagMode==='agr')return 'agr';
  if(bagMode==='cac')return 'cac';
  if(bagMode==='emp')return 'emp';
  if(bagMode==='lojaR'&&lojaAtual==='maluco')return 'maluco';
  return null;
}
{
  const bag=$('bag');
  const obs=new MutationObserver(()=>{
    const k=mausChave();
    if(!k||bag.querySelector('[data-mq]'))return;
    bag.insertAdjacentHTML('beforeend','<div class="it"><button class="b" data-mq="'+k+'">Perguntar sobre o mausoléu</button></div>');
  });
  obs.observe(bag,{childList:true});
  bag.addEventListener('click',e=>{
    const b=e.target.closest&&e.target.closest('[data-mq]');
    if(!b)return;
    e.stopPropagation();e.preventDefault();mausPerg(b.dataset.mq);
  },true);
  window.mausChave=mausChave;
}
// NPCs só de conversa: painel com a pergunta, depois que a pista foi liberada
function painelMaus(key,nome,normal){
  if(!NT.mausol)return normal();
  bagMode='mausn';bagOpen=true;$('bag').hidden=false;$('mm').hidden=true;ui=true;
  $('bag').innerHTML='<div class="it"><b>'+nome+'</b><span>Pois não?</span></div><div class="it"><button class="b" data-mqn="c">Conversar</button><button class="b" data-mq="'+key+'">Perguntar sobre o mausoléu</button><button class="b" data-x="1">Já vou indo</button></div>';
  window.__mausNormal=normal;
}
$('bag').addEventListener('click',e=>{
  const b=e.target.closest&&e.target.closest('[data-mqn]');
  if(!b)return;
  e.stopPropagation();e.preventDefault();
  toggleBag();const f=window.__mausNormal;window.__mausNormal=null;if(f)f();
},true);
{
  const fo=falaFreg;
  falaFreg=function(q,direto){
    if(dlg||P.dead)return;
    if(q.sinuca&&!direto&&window.sinucaAbrir)return fo(q,direto);
    if(!NT.mausol||!MAUS_H[q.n])return fo(q,direto);
    return painelMaus(q.n,q.n,()=>fo(q,true));
  };
  window.falaFreg=falaFreg;
  const en=enfermeira;
  enfermeira=function(){if(dlg||P.dead)return;return painelMaus('enf','Enfermeira Dalva',()=>en())};
}
// sinuca: Careca e Rosa também respondem
// bêbado de touca laranja, dentro do Bar do Maluco, só depois da pista
const BEBMAUS={x:22,y:90};
function bebadoMausDesenha(){
  if(!NT.mausol)return;
  const x=BEBMAUS.x,y=BEBMAUS.y,t0=typeof t==='number'?t:0,bal=Math.round(Math.sin(t0*1.3));
  if(!BEBMAUS.sol){BEBMAUS.sol=1;SC.barmaluco.sol.push([x-5,y-3,10,5])}
  R('#0a0806',x-6,y,12,2);
  person(x+bal,y,{s:'#c9a07a',b:'#5a4a3a',h:'#3a3a40',l:'#3a3a48',fixo:1},Math.floor(t0*1.2)%2);
  R('#e8791c',x-4+bal,y-15,8,4);R('#ff9a3c',x-4+bal,y-15,8,1);R('#b85a10',x-4+bal,y-12,8,1);
  R('#a8a198',x-3+bal,y-9,6,2);R('#d8d0c0',x-2+bal,y-9,4,1);
  R('#2a6a3a',x+5+bal,y-6,2,5);R('#e8d8a0',x+5+bal,y-4,2,1); // garrafa na mão
}
{const bi=barNpcInt;barNpcInt=function(){bi.apply(this,arguments);bebadoMausDesenha()}}
OBS.barmaluco.push({x:BEBMAUS.x,y:BEBMAUS.y,my:-24,r:18,hide:()=>!NT.mausol,f(){bebadoMaus()}});
function bebadoMaus(){
  if(dlg||P.dead)return;
  const N='Sujeito Estranho';
  if(!NT.bebPista){
    NT.bebPista=1;
    lembrar('maus1',N,'O guarda do mausoléu mora na área residencial, numa casinha muito pequena no norte da região. Invadir e roubar a chave dele seria muito louco.');
    return talk([['Você','Ei, você parece saber de coisa. O que sabe do mausoléu?'],[N,'Hic... mausoléu? Ah, aquele do portão. Todo mundo aqui finge que não existe.'],[N,'O guarda não fica lá de noite. Vai pra casa dele, na área residencial. Uma casinha muito pequena, lá no norte da região.'],[N,'A chave do portão é ele quem tem. Dorme com ela, aposto.'],['Você','Então bastaria pedir a chave.'],[N,'Pedir? Ele nunca daria. Agora, invadir a casa e roubar a chave... seria muito louco.'],[N,'Hic! Mas eu não disse nada. Você não ouviu de mim.']]);
  }
  talk([[N,'A casinha do guarda é pequena, no norte da área residencial. Roubar a chave seria muito louco. Hic... não repete isso.']]);
}

// ================= CASA DO GUARDA (área residencial, RCASAS[0]) =================
// Depois de falar com o Sujeito Estranho, dá para forçar a janela com o facão (honra -25).
// De dia o guarda está no portão: casa vazia, tesouros simples. De noite ele dorme com as chaves: minigame de silêncio.
ITEMS.chaveOnix={n:'Chaves do guarda',tip:'Um molho pesado de chaves de ferro, com uma etiqueta onde alguém riscou um olho. Abre o portão da Corporação Ônix.'};
ICON.chaveOnix={p:{o:'#2a1e08',g:'#d8b040',h:'#f4dc78',s:'#8a8e98',k:'#c8ccd4'},m:['..........','..oooo....','.ogggho...','.og..go...','.ogggho...','..oooosso.','.....oksso','......oksk','.......oks','..........']};
const gcNoite=()=>luzNoite()>.3;
const GCX={x0:52,x1:188,y0:80,y1:146};
const GC_TAB=[[60,126,14,5],[96,138,18,5],[100,100,16,5],[128,112,14,5],[138,126,14,5],[118,86,18,5],[64,92,14,5],[138,98,14,5]]; // tábuas soltas
const gcN=()=>window.__gc||(window.__gc={noise:0,acordou:false,keys:false,cool:0,avisou:0,px:0,py:0});
SC.guardaC={w:240,x0:GCX.x0,x1:GCX.x1,y0:GCX.y0,y1:GCX.y1,sol:[[156,72,32,36],[58,106,24,12],[86,110,8,8],[52,130,20,14]]};
ABRE.guardaC=function(){return true};FECH.guardaC='';
// janelas da fachada (x=114 e x=150, y=120): ponto de interação logo abaixo
for(const wx of [118,154])OBS.resid.push({x:wx,y:136,my:-14,r:16,hide:()=>!NT.bebPista,f(){gcJanela()}});
function gcJanela(){
  if(dlg||P.dead)return;
  if(window.guardaSumiu&&guardaSumiu())return talk([['Você','A janela está escancarada e o vidro tem poeira de meses. Ninguém mora aqui.'],['Você','Nem a poeira lembra o guarda.']]);
  if(!(window.combateTem&&combateTem('facao')))return talk([['Você','Uma janela velha, de trinco frouxo e madeira empenada.']].concat(window.combateTem&&combateTem('facaca')?[['Você','O facão de caça é leve demais. Quebraria no trinco antes de a janela ceder.'],['Você','Eu precisaria de algo mais grosso e pesado.']]:window.combateTem&&combateTem('facamil')?[['Você','A faca militar é fina demais. Quebraria no trinco antes de a janela ceder.'],['Você','Eu precisaria de algo mais grosso e pesado.']]:[['Você','Dá para ver que cederia, mas eu precisaria de alguma coisa que não tenho agora.']]));
  const noite=gcNoite();
  bagMode='gjan';bagOpen=true;$('bag').hidden=false;$('mm').hidden=true;ui=true;
  $('bag').innerHTML='<div class="it"><b>Casa do guarda</b><span>'+(noite?'Tudo apagado. O guarda deve estar dormindo lá dentro com as chaves.':'O guarda está no portão da Ônix. A casa deve estar vazia.')+' Forçar a janela com o facão é crime.</span></div><div class="it"><button class="b" data-gj="in">Forçar a janela</button><button class="b" data-x="1">Desistir</button></div>';
}
$('bag').addEventListener('click',e=>{
  const b=e.target.closest&&e.target.closest('[data-gj]');if(!b)return;
  e.stopPropagation();e.preventDefault();
  toggleBag();gcEntra();
},true);
function gcEntra(){
  honraAdd(-25);
  const G=window.__gc={noise:0,acordou:false,keys:false,cool:0,avisou:0,px:120,py:140};
  go('guardaC',120,140);
  if(window.alcSom&&alcSom.tocar)alcSom.tocar('estaloG');
  if(gcNoite()){
    lembrar('gc1','Casa do guarda','Forcei a janela do guarda com o facão. De noite ele dorme com as chaves do mausoléu na mão. As tábuas rangem, o sono dele é leve e as chaves tilintam. Se ele me pegar, vou preso.');
    say('Você força a janela e entra. O guarda dorme com as chaves na mão. Cada passo faz barulho, e se ele acordar, você vai preso.',9);
  }else{
    lembrar('gc0','Casa do guarda','Forcei a janela da casa do guarda de dia. Ele está no portão, então a casa estava vazia.');
    say('Você força a janela e entra. O guarda está no portão: a casa está vazia.',7);
  }
}
OBS.guardaC=[{x:120,y:148,my:-12,r:14,f(){gcSai()}}];
function gcSai(){
  if(dlg||P.dead)return;
  const G=gcN();
  go('resid',136,142);
  if(gcNoite()&&G.keys&&!G.acordou)say('Você sai sem acordar ninguém. As chaves do mausoléu estão com você.',7);
}
// ----- tesouros de dia -----
const GC_SP=[
 ['gav',84,84,'Na gaveta da pia, entre talheres tortos: '],
 ['arm',112,84,'No fundo do guarda-roupa, dentro de uma bota: '],
 ['cx',74,136,'Dentro da caixa de madeira ao pé da parede: '],
 ['tap',110,128,'Debaixo do tapete, numa tábua solta: ']
];
for(const sp of GC_SP)OBS.guardaC.push({x:sp[1],y:sp[2],my:-18,r:16,f(){gcAchado(sp)}});
function gcAchado(sp){
  if(dlg||P.dead)return;
  if(gcNoite())return say('Melhor não mexer em nada. O guarda dorme a poucos passos.',3);
  NT.gcT=NT.gcT||{};
  const d=day();
  if(NT.gcT[sp[0]]!=null&&d-NT.gcT[sp[0]]<3)return say('Já revistei aqui. Só poeira e coisa velha.',3);
  NT.gcT[sp[0]]=d;
  const k=window.TESOUROS?TESOUROS.sorteia(1)[0]:null;
  if(!k)return say('Nada de valor aqui.',3);
  pack[k]=(pack[k]||0)+1;
  say(sp[3]+ITEMS[k].n+'.',6);
}
// ----- referências ao olho -----
OBS.guardaC.push(
 {x:145,y:82,my:-30,r:16,f(){
   lembrar('gc_q','Casa do guarda','Na parede da casa do guarda, emoldurado, o mesmo olho de círculos da Corporação Ônix.');
   talk([['Você','Um quadro simples, de moldura barata. Dentro, o olho de círculos dentro de círculos.'],['Você','Quem mora aqui não só vigia o terreno. Pendurou o símbolo onde acorda.']])}},
 {x:130,y:82,my:-24,r:14,f(){
   talk([['Você','Um uniforme da Ônix, passado e dobrado com cuidado no cabide.'],['Você','No peito, bordado em fio dourado: o olho. Está meio gasto, de tanto ser tocado.']])}},
 {x:98,y:134,my:-10,r:16,f(){
   talk([['Você','O tapete tem o olho tecido no meio, os anéis um dentro do outro.'],['Você','Desbotou só no centro, onde alguém pisa todo dia. Ou onde alguém se ajoelha.']])}},
 {x:72,y:106,my:-18,r:16,f(){
   lembrar('gc_c','Casa do guarda','No caderno do guarda: contagem de dias, e o mesmo olho rabiscado nas margens.');
   talk([['Você','Um caderno aberto na mesa. Colunas de datas e um traço por dia: anos de traços.'],['Você','Nas margens, o olho rabiscado de novo e de novo. Na última linha: "Eles ainda não saíram."']])}}
);
// cama com o guarda (de noite) e as chaves
OBS.guardaC.push({x:151,y:100,my:-18,r:16,f(){gcCama()}});
function gcCama(){
  if(dlg||P.dead)return;
  const G=gcN();
  if(!gcNoite())return talk([['Você','A cama está arrumada, de colcha vermelha. O travesseiro ainda guarda o formato da cabeça dele.']]);
  if(G.acordou)return;
  if(NT.chaveOnix)return say('O guarda dorme tranquilo. Não há mais o que levar dele.',4);
  talk([['Você','O guarda dorme de lado, e o molho de chaves está preso entre os dedos dele. Vou puxar bem devagar...']],()=>{
    NT.chaveOnix=1;pack.chaveOnix=1;G.keys=true;
    lembrar('gc2','Casa do guarda','Peguei as chaves do guarda enquanto ele dormia. Preciso sair sem acordá-lo. Elas devem abrir o portão da Corporação Ônix.');
    say('Você puxa as chaves do guarda, devagar. Agora saia sem fazer barulho.',7);
  });
}
function gcAcorda(motivo){
  const G=gcN();if(G.acordou)return;
  G.acordou=true;
  talk([['',motivo],['Guarda','Quem está aí?! Ladrão!'],['Guarda','Fica aí mesmo! Vou chamar a polícia!']],()=>{
    if(G.keys){NT.chaveOnix=0;pack.chaveOnix=0;G.keys=false}
    go('resid',136,142);
    const ok=typeof prisao==='function';
    if(ok)setTimeout(()=>{if(!P.dead)prisao(2,false)},250);
  });
}
// ruído (só de noite, dentro da casa)
{const upG=update;update=function(dt){const r=upG.apply(this,arguments);try{gcTick(dt)}catch(e){window.__gcErro=e}return r}}
// sono do guarda: fundo (dá para andar com cuidado) ou leve (qualquer movimento faz barulho)
function gcTick(dt){
  if(sc!=='guardaC'||P.dead)return;
  const G=gcN(),mv=Math.hypot(P.x-G.px,P.y-G.py);G.px=P.x;G.py=P.y;
  if(!gcNoite()||dlg||bagOpen||G.acordou)return;
  G.cool=Math.max(0,G.cool-dt);
  G.sono=(G.sono==null?3+Math.random()*3:G.sono)-dt;
  if(G.sono<=0){G.leve=!G.leve;G.sono=G.leve?1.6+Math.random()*1.6:2.8+Math.random()*3.2;if(G.leve&&window.alcSom&&alcSom.tocar)alcSom.tocar('estaloG')}
  const k=(G.leve?2.4:1)*(G.keys?1.35:1);
  if(mv>.05)G.noise+=40*k*dt;else G.noise=Math.max(0,G.noise-(G.leve?6:10)*dt);
  // tábua: range só na hora em que pisa (parado em cima dela não faz mais barulho)
  let ti=-1;
  GC_TAB.forEach((b,i)=>{if(P.x>=b[0]-3&&P.x<=b[0]+b[2]+3&&P.y>=b[1]-2&&P.y<=b[1]+b[3]+5)ti=i});
  if(ti>=0&&ti!==G.tabAnt){G.noise+=55;if(window.alcSom&&alcSom.tocar)alcSom.tocar('ranger')}
  G.tabAnt=ti;
  if(G.noise>45&&!G.avisou){G.avisou=1;say('O guarda se mexe na cama. Pare e espere o ruído baixar.',3)}
  if(G.noise<22)G.avisou=0;
  if(G.noise>=100)gcAcorda(G.keys?'O molho de chaves tilinta alto. O guarda acorda.':'Uma tábua range alto demais. O guarda acorda.');
}
window.gcTick=gcTick;window.gcAcorda=gcAcorda;window.gcEntra=gcEntra;
// ----- desenho -----
function drawGuardaInt(){
  const T=typeof t==='number'?t:0,noite=gcNoite(),G=gcN();
  R('#08070a',0,0,240,176);
  R('#2e241c',44,36,152,120);
  // parede do fundo (tábuas), lambri e rodapé
  R('#8a7a64',48,40,144,36);for(let x=48;x<192;x+=6)R('#7e6e5a',x,40,1,36);
  R('#6a5a48',48,62,144,14);R('#8a7662',48,62,144,1);R('#4a3a2c',48,74,144,2);
  // piso de tábuas
  for(let y=76;y<148;y+=6){R(((y/6)|0)%2?'#6a4a30':'#634429',48,y,144,6);R('#4a3220',48,y+5,144,1);for(let x=48+((y*7)%23);x<192;x+=26)R('#4a3220',x,y,1,5)}
  R('#00000030',48,76,3,72);R('#00000030',189,76,3,72);
  // tábuas soltas (pregos e junta diferente; mesmo desenho de dia e de noite)
  for(const b of GC_TAB){R('#7a5a3a',b[0],b[1],b[2],b[3]);R('#4a3220',b[0],b[1],b[2],1);R('#4a3220',b[0],b[1]+b[3]-1,b[2],1);R('#2a1e14',b[0]+1,b[1]+2,1,1);R('#2a1e14',b[0]+b[2]-2,b[1]+2,1,1)}
  // tapete com o olho
  R('#4a1e1e',96,114,30,22);R('#6a2a2a',97,115,28,20);R('#d8c080',96,114,30,1);R('#d8c080',96,135,30,1);
  olhoSimbolo(111,125,6,'#d8c080','#6a2a2a',1);
  // porta (frente) e parede inferior
  R('#2e241c',44,148,152,8);R('#4a3626',110,146,20,10);R('#6a4a30',112,148,16,8);R('#c8a85a',124,152,2,2);R('#1a1410',110,146,20,1);
  // uniforme no cabide e quadro do olho
  R('#2a2018',129,52,1,3);R('#3a4a6a',126,55,8,13);R('#4a5c80',126,55,8,2);R('#2a3a58',126,66,8,2);olhoSimbolo(130,60,2,'#d8b040','#3a4a6a',1);
  R('#2e1e12',138,46,16,14);R('#d8d0b8',140,48,12,10);olhoSimbolo(146,53,4,'#7a5a2a','#d8d0b8',1);
  // janela com cortina
  R('#2a1e14',54,44,20,18);R(noite?'#141a30':'#9ac0d8',56,46,16,14);R('#2a1e14',63,46,2,14);R('#2a1e14',56,52,16,2);
  if(noite){R('#c8d0e8',58,48,3,2);R('#aab8e0',68,55,1,1)}else R('#c8e0ee',57,47,6,3);
  R('#8a4a4a',54,44,5,18);R('#6a3030',54,44,1,18);R('#8a4a4a',69,44,5,18);R('#6a3030',73,44,1,18);
  // pia/fogão (bancada) e gaveta
  R('#5a4a3a',52,62,44,14);R('#8a7a66',52,62,44,2);R('#3a2e22',52,74,44,2);R('#a8a8b0',56,58,12,5);R('#6a6a72',58,59,8,2);R('#2a2a30',76,60,12,3);R('#c8a85a',80,70,5,1);R('#3a2e22',72,64,1,10);
  // guarda-roupa
  R('#4a3320',100,42,24,34);R('#6a4a30',102,44,20,30);R('#3a2814',111,44,2,30);R('#c8a85a',108,60,1,3);R('#c8a85a',115,60,1,3);R('#3a2814',100,42,24,2);
  // mesa, caderno e lampião; cadeira
  R('#00000040',58,117,26,2);R('#5a3e26',58,106,24,3);R('#7a5a38',58,106,24,1);R('#3a2814',60,109,2,9);R('#3a2814',78,109,2,9);
  R('#e8e0d0',62,103,9,4);R('#2a2a30',66,103,1,4);R('#7a5a2a',68,104,2,1);
  R('#2a2a30',74,100,5,6);R(noite?'#3a3020':'#f0d878',75,101,3,3);R('#4a4a52',74,106,5,1);
  R('#4a3320',86,110,8,3);R('#3a2814',86,113,1,5);R('#3a2814',93,113,1,5);R('#6a4a30',86,104,1,7);
  // caixa de madeira
  R('#00000040',52,143,20,2);R('#5a3e26',52,130,20,14);R('#7a5a38',52,130,20,3);R('#3a2814',52,136,20,1);R('#c8a85a',61,134,2,3);
  // cama (cabeceira, colchão, travesseiro, colcha)
  R('#00000040',156,108,32,3);R('#4a3320',155,70,34,40);R('#6a4a30',155,70,34,3);
  R('#b8a890',157,74,30,34);R('#d8d0c0',160,75,24,8);R('#e8e0d0',160,75,24,1);
  const dormindo=noite&&!G.acordou;
  if(!noite){R('#7a3030',157,84,30,24);R('#9a4040',157,84,30,2);R('#5a2020',157,106,30,2);R('#8a3a3a',160,92,24,1)}
  else if(dormindo){
    // guarda dormindo de lado: cabeça no travesseiro, cobertor até o peito, mão com as chaves para fora
    R('#c9a07a',165,76,10,7);R('#3a3a40',165,75,10,3);R('#1a1410',168,80,1,1);R('#a8a198',166,82,8,2);
    R('#5a2a2a',157,85,30,23);R('#7a3a3a',157,85,30,2);R('#3a1818',157,106,30,2);R('#6a3030',160,94,24,1);
    R('#c9a07a',157,92,4,3);
    if(!NT.chaveOnix){const br=Math.floor(T*2)%2;R('#d8b040',154,92,3,3);R('#8a6a20',155,93,1,1);if(br)R('#fff6c0',154,91,1,1)}
    if(G.leve){g.fillStyle='#e8c030';g.font='bold 9px monospace';g.fillText('?',178,70);R('#c9a07a',165,76,10,1);R('#1a1410',167,79,2,1);R('#1a1410',171,79,2,1)}else{const zt=Math.floor(T*2)%3;g.fillStyle='#d8d4e8';g.font='bold 8px monospace';g.fillText('z',176+zt*3,70-zt*3);g.fillText('Z',182+zt*2,62-zt*3)}
  }else{ // acordado: sentado
    R('#c9a07a',166,72,10,8);R('#3a3a40',166,71,10,3);R('#cc3030',170,76,2,1);R('#7a3030',157,86,30,22);R('#5a3a3a',165,80,12,6);
    g.fillStyle='#ff5050';g.font='bold 10px monospace';g.fillText('!',169,66);
  }
  // luz: de noite, escuro com um facho de lua na janela
  if(noite){
    g.globalAlpha=.45;R('#04061a',44,36,152,120);g.globalAlpha=1;
    g.globalAlpha=.12;R('#aab8e0',58,64,16,6);R('#aab8e0',56,70,24,10);R('#aab8e0',54,80,30,14);g.globalAlpha=1;
    // HUD do ruído
    if(!G.acordou){
      const n=Math.min(100,G.noise),w=Math.round(n*.5);
      g.fillStyle='#d8d4c8';g.font='bold 7px monospace';g.fillText('RUÍDO',42,10);
      R('#14141a',42,13,52,6);R(n<45?'#5ac86a':n<70?'#e8c030':'#e84040',43,14,w,4);
      if(NT.chaveOnix&&G.keys){g.fillStyle='#f4dc78';g.fillText('CHAVES!',42,28)}
    }
  }
}
window.SUBDRAW.guardaC=drawGuardaInt;

// o portão da Ônix: aberto só de noite, depois das chaves (fecha de novo de dia, quando o guarda volta)
function gcPortaoSync(){
  if(!SC.rural||!SC.rural.sol)return;
  if(window.guardaSumiu&&guardaSumiu()){const Lx=SC.rural.sol;for(const k of [[502,128,16,5],[489,123,9,8]]){const j=Lx.findIndex(r=>r[0]===k[0]&&r[1]===k[1]&&r[2]===k[2]&&r[3]===k[3]);if(j>=0)Lx.splice(j,1)}return} // pirâmide: portão e guarda não existem mais
  const L=SC.rural.sol,ab=!!(NT.portaoAb&&luzNoite()>.3),i=L.findIndex(r=>r[0]===502&&r[1]===128&&r[2]===16&&r[3]===5);
  if(ab&&i>=0)L.splice(i,1);else if(!ab&&i<0)L.push([502,128,16,5]);
  const dia=luzNoite()<=.3,gi=L.findIndex(r=>r[0]===489&&r[1]===123&&r[2]===9&&r[3]===8);
  if(dia&&gi<0)L.push([489,123,9,8]);else if(!dia&&gi>=0)L.splice(gi,1);
}
{const upP=update;update=function(dt){gcPortaoSync();return upP.apply(this,arguments)}}
window.gcPortaoSync=gcPortaoSync;

// ================= COMIDA NO BAR DO MALUCO =================
// Petiscos de pé-sujo vendidos no balcão. Vão para a mochila como os outros itens de comida.
ITEMS.torresmo={n:'Torresmo',use(){P.F=Math.min(100,P.F+20);curar(VIDA.pao);say('Comi o torresmo. Crocante, gorduroso e salgado demais.')}};
ITEMS.pastel={n:'Pastel de carne',use(){P.F=Math.min(100,P.F+32);curar(VIDA.pao);say('Comi o pastel. Quente, e a carne é um mistério.')}};
ITEMS.ovo={n:'Ovo cozido do pote',use(){P.F=Math.min(100,P.F+12);curar(VIDA.pao);say('Comi o ovo do pote. Poderia estar pior.')}};
ICON.torresmo={p:{d:'#6a3a14',t:'#b8782a',s:'#e0a850',y:'#f0d08a'},m:['..........','.dd..dd...','dtsdddtsd.','dtyttsytd.','.dtsttytdd','.dtyttstd.','dtsttytd..','.dtdtsdd..','..dd.dd...','..........']};
ICON.pastel={p:{d:'#8a5a22',t:'#d49a3c',s:'#f0c060',r:'#a8323e'},m:['..........','...dddd...','..dtssttd.','.dtsttttsd','dtsttttttd','dtttrrttd.','.dtttttsd.','..dtttsd..','...dddd...','..........']};
ICON.ovo={p:{d:'#b8b0a4',w:'#f4f0e4',y:'#f0c040',s:'#d0c8b8'},m:['..........','...dddd...','..dwwwwd..','.dwwyywwd.','.dwyyyywd.','.dwyyyywd.','.dwwyywsd.','..dwwwsd..','...dddd...','..........']};
LOJAR.maluco.itens.push({n:'Torresmo',p:400,k:'torresmo'},{n:'Pastel de carne',p:600,k:'pastel'},{n:'Ovo cozido do pote',p:200,k:'ovo'});
