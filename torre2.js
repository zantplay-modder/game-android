// ================= SEGUNDA TORRE ÔNIX (segunda dungeon, sobe os andares) =================
// Térreo: recepção (mesma recepcionista da Torre do centro). Das 22h até o fim da noite, com etanol no sangue, a recepção some e aparece o elevador.
// 1º andar: três salas com puzzles (crânios, ganchos, veias). 2º andar: sala da mão (central), sala dos caixões (puzzle) e sala do cepo (facão).
// Cenas: t2r recepção, t2a/t2b/t2c (1º andar), t2m sala da mão, t2w sala dos caixões, t2e sala do cepo.
// Estado no save: NT.dun2 (sorteios iniciais, puzzles resolvidos, pistas lidas). Sem inimigos e sem combate (ainda).
(function(){
'use strict';
var G1='#c9a24a',G2='#8a6a2a',G3='#e8c860',SG='#7a1a24',SG2='#a8323e',SG3='#d9372f',OSSO='#d8d2c0';
// ---------- estado ----------
function gerS1(){ // crânios: todos acesos é o objetivo; sorteia 5 toques distintos a partir do resolvido
  var m=[1,1,1,1,1,1,1,1,1],cel=[0,1,2,3,4,5,6,7,8],n=0;
  while(n<5){var i=Math.floor(Math.random()*cel.length),c=cel.splice(i,1)[0];tog(m,c);n++}
  if(m.every(function(v){return v}))tog(m,4);
  return m;
}
function tog(m,c){
  var r=Math.floor(c/3),q=c%3;
  [[0,0],[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var rr=r+d[0],qq=q+d[1];if(rr>=0&&rr<3&&qq>=0&&qq<3)m[rr*3+qq]=m[rr*3+qq]?0:1});
}
// veias: máscaras N=1 L=2 S=4 O=8 (já na posição resolvida) e quantas voltas cada peça começa girada
var VEIAS=[ // 5 colunas x 5 linhas, exatamente como começam na tela (a mesma disposição que o jogador viu na foto)
  [5,6,12,7,12],
  [14,9,5,10,12],
  [9,11,5,11,6],
  [6,11,3,14,5],
  [10,6,11,6,9]
];
// a fonte (coração) entra pela esquerda da linha 3 e o cálice fica à direita da linha 3; há vários caminhos possíveis (conferido por busca)
var FONTE=2,CALICE=2;
function rot(m,k){for(var i=0;i<k;i++)m=((m<<1)&15)|((m>>3)&1);return m}
function maskV(d,i){return rot(VEIAS[Math.floor(i/5)][i%5],d.pi[i]%4)}
function veiaFluxo(d){ // devolve {liga:[bool x25], ok}
  var liga=[],i,pilha=[],ok=false;for(i=0;i<25;i++)liga.push(false);
  var s=FONTE*5;if(maskV(d,s)&8){liga[s]=true;pilha.push(s)}
  while(pilha.length){
    var c=pilha.pop(),r=Math.floor(c/5),q=c%5,m=maskV(d,c);
    [[1,-1,0,4],[2,0,1,8],[4,1,0,1],[8,0,-1,2]].forEach(function(p){ // bit da direção, dr, dq, bit oposto exigido no vizinho
      if(!(m&p[0]))return;var rr=r+p[1],qq=q+p[2];if(rr<0||rr>4||qq<0||qq>4)return;
      var n=rr*5+qq;if(liga[n])return;
      if(maskV(d,n)&p[3]){liga[n]=true;pilha.push(n)}
    });
  }
  var cl=CALICE*5+4;ok=liga[cl]&&!!(maskV(d,cl)&2);
  return {liga:liga,ok:ok};
}
// começa sempre assim: só o 1º cano (linha 3, coluna 1) está ligado ao coração; nenhum outro cano acende (conferido). Mesmas peças da foto, giradas.
function gerS3(){return [3,3,2,0,2,2,1,0,0,2,0,3,1,1,3,2,2,3,0,0,1,1,1,0,2]}
function D2(){
  if(!NT.dun2)NT.dun2={};
  var d=NT.dun2;
  if(!d.ini)d.ini={s1:gerS1(),s3:gerS3()};
  if(d.pago2===1){d.pago2=2;money+=29700;say('Acerto: a Torre pagou R$ 300 de verdade (antes tinha contado só R$ 3).',7)} // o pagamento antigo somava centavos
  if(d.sel===2&&!d.selomaoDado){d.selomaoDado=1;pack.selomao=1;say('Achei no bolso o Selo da Mão, que veio do olho da Torre II.',7)}
  if(!d.lo)d.lo=d.ini.s1.slice();
  if(!d.pi)d.pi=d.ini.s3.slice();
  if(!d.hk)d.hk=[3,1,2,4]; // já pendurados, embaralhados: nenhum no lugar certo e a 3 trocas da solução
  if(!d.hkIni){d.hkIni=1;if(!d.s2&&d.hk.every(function(v){return v===0}))d.hk=[3,1,2,4]}
  if(!d.n)d.n=[0,0,0,0];
  if(d.vv!==4){d.vv=4;if(!d.s3){d.ini.s3=gerS3();d.pi=d.ini.s3.slice()}}
  return d;
}
// ---------- ganchos: pistas e solução (1 gancho = 1 posição, da esquerda para a direita) ----------
var ITENS=['Nada','Coração','Fígado','Língua','Olho'];
var CERTO=[2,3,4,1]; // Fígado, Língua, Olho, Coração
var PISTAS=[
  'A língua nunca fica nas pontas.',
  'O olho vigia o coração: fica imediatamente à esquerda dele.',
  'O fígado pende antes da língua, mais perto da porta.',
  'O fígado e o coração nunca se tocam.'
];
function ganchosOk(d){return d.hk.every(function(v,i){return v===CERTO[i]})}
// ---------- peças de desenho ----------
function tx(s,x,y,cor,al){g.font='7px Pixelify Sans,monospace';g.fillStyle=cor;g.textAlign=al||'left';g.fillText(s,x,y);g.textAlign='left'}
function tParede(h){
  R('#08090c',0,0,240,176);
  for(var y=0;y<h;y+=10){var off=((y/10)%2)?10:0;for(var x=-off;x<240;x+=20){
    var v=mod(x*3+y*7,5);R(v<2?'#16171c':v<4?'#1c1e24':'#121318',x,y,19,9);R('#08090c',x+19,y,1,9);R('#08090c',x,y+9,20,1);R('#262830',x,y,19,1);
    if(v===1){R('#c9a24a40',x+3,y+3,7,1);R('#c9a24a28',x+8,y+4,5,1)}}}
  R(G1,0,h,240,2);R(G3,0,h,240,1);R(G2,0,h+2,240,1);R('#1a0a0e',0,h+3,240,4);R('#3a1218',0,h+3,240,1);
}
function tPiso(y0){
  for(var y=y0+7;y<176;y+=16)for(var x=0;x<240;x+=16){
    var k=((x+y)/16|0)%2,v=mod(x*5+y*11,7);
    R(k?'#13141a':'#1a1b22',x,y,16,16);R('#2a2c36',x,y,16,1);R('#0a0b0e',x,y+15,16,1);R('#0a0b0e',x+15,y,1,16);
    if(v===1){R('#c9a24a30',x+3,y+5,6,1);R('#c9a24a20',x+8,y+6,4,1)}
    if(v===4){R('#3a1018',x+9,y+8,2,2);R('#5a1a22',x+10,y+8,1,1)}
  }
}
function tLados(){R('#06070a',0,0,9,176);R('#06070a',231,0,9,176);R('#262830',8,0,1,176);R('#262830',231,0,1,176);R(G2,7,0,1,176);R(G2,232,0,1,176)}
function tVela(x,y,a){ // candelabro de ouro com três velas
  a=a===undefined?1:a;
  R('#0a0a0e',x-5,y+10,10,2);R(G2,x-1,y+3,2,8);R(G1,x-1,y+3,1,8);R(G1,x-4,y+10,8,1);R(G2,x-5,y+3,10,1);R(G1,x-5,y+2,10,1);
  [-4,0,4].forEach(function(dx,i){
    R('#e8dfc8',x+dx-1,y-3-(i===1?2:0),2,5+(i===1?2:0));
    var f=Math.sin(t*9+x*.7+i*2)>.25?1:0,fy=y-6-(i===1?2:0);
    R('#ffb040',x+dx-1,fy-f,2,3+f);R('#fff0a8',x+dx,fy+1-f,1,2);
  });
  luzJ(x,y-4,34,.3*a,.9,'255,196,110');
}
function tCranio(x,y,on,cor){
  R('#04040a',x,y+1,10,8);
  R(OSSO,x+1,y,8,7);R('#f0ead8',x+2,y,4,1);R(OSSO,x,y+2,10,4);R('#a8a290',x+8,y+1,1,6);
  R('#14060a',x+2,y+3,2,3);R('#14060a',x+6,y+3,2,3);R('#14060a',x+4,y+6,2,1);
  if(on){R(cor||SG3,x+2,y+4,2,2);R(cor||SG3,x+6,y+4,2,2);R('#ffe0a0',x+2,y+4,1,1);R('#ffe0a0',x+6,y+4,1,1)}
  R(OSSO,x+2,y+7,6,2);R('#14060a',x+3,y+8,1,1);R('#14060a',x+5,y+8,1,1);R('#14060a',x+7,y+8,1,1);
}
function tOsso(x,y,len,v){ // osso deitado
  R(OSSO,x,y,len,2);R('#a8a290',x,y+1,len,1);R(OSSO,x-1,y-1,2,4);R(OSSO,x+len-1,y-1,2,4);
}
function tSangue(x,y,h,a){ // pinga do teto/parede
  g.globalAlpha=a===undefined?1:a;R(SG,x,y,2,h);R(SG2,x,y,1,h);R(SG3,x,y+h,2,2);R(SG,x-1,y+h,4,1);g.globalAlpha=1;
}
function tMancha(x,y,w){g.globalAlpha=.7;R('#3a0c12',x,y,w,3);R('#5a1018',x+2,y,w-4,2);R('#7a1a24',x+3,y,w-8,1);g.globalAlpha=1}
function tPenumbra(base){
  var px=P.x,py=P.y-8,fl=1+.05*Math.sin(t*9)*Math.sin(t*3.3),b=Math.min(.94,base*fl);
  var gr=g.createRadialGradient(px,py,12,px,py,112);
  gr.addColorStop(0,'rgba(8,2,4,0)');gr.addColorStop(.55,'rgba(8,2,4,'+(b*.5).toFixed(3)+')');gr.addColorStop(1,'rgba(8,2,4,'+b.toFixed(3)+')');
  g.fillStyle=gr;g.fillRect(-4,-4,VW+10,VH+14);
}
function pLado(side,y,estado,cor){ // porta na lateral: 'aberta' ou 'trancada' (grade de ossos e cadeado vermelho)
  var bx=side<0?0:226;
  R('#04040a',bx,y,14,44);R('#0c0a10',bx+(side<0?0:3),y,11,44);
  R('#2a1c0e',side<0?10:bx,y-2,4,48);R(G1,side<0?10:bx,y-2,4,2);
  if(estado==='trancada'){
    for(var i=0;i<4;i++){R(OSSO,bx+(side<0?0:3)+i*3,y+2,2,40);R('#a8a290',bx+(side<0?1:4)+i*3,y+2,1,40)}
    R('#14060a',bx+(side<0?1:3),y+19,10,7);R(SG3,bx+(side<0?4:6),y+21,4,3);
  }else{g.globalAlpha=.22;R(cor||SG3,bx,y+8,14,28);g.globalAlpha=1}
}
function pBaixo(x,estado){R('#04040a',x-14,150,28,26);R('#0c0a10',x-12,152,24,24);R('#2a1c0e',x-15,148,3,28);R('#2a1c0e',x+12,148,3,28);R('#2a1c0e',x-15,148,30,3);R(G1,x-15,148,30,1);g.globalAlpha=.2;R(SG3,x-12,152,24,24);g.globalAlpha=1}
// ---------- fade ----------
function tFade(meio,msg,fim){
  ui=true;
  var d=document.createElement('div'),r=cv.getBoundingClientRect();
  d.style.cssText='position:fixed;left:'+r.left+'px;top:'+r.top+'px;width:'+r.width+'px;height:'+r.height+'px;background:#000;opacity:0;transition:opacity .9s;z-index:99999;pointer-events:none';
  document.body.appendChild(d);
  setTimeout(function(){d.style.opacity='1'},30);
  if(msg)setTimeout(function(){say(msg,3)},400);
  setTimeout(function(){meio()},1100);
  setTimeout(function(){d.style.opacity='0'},2300);
  setTimeout(function(){d.remove();ui=false;if(fim)fim()},3300);
}
// ---------- painéis (HTML sobre o jogo) ----------
var SPT=null;
function abreT(p){SPT=p;bagMode='trq';bagOpen=true;$('bag').hidden=false;$('mm').hidden=true;ui=true;renderT()}
function renderT(){$('bag').innerHTML=SPT?SPT.html():''}
EXTR.trq=renderT;
EXTH.trq=function(j){if(SPT)SPT.click(j.slice(4))};
function fechaT(){if(bagOpen)toggleBag();SPT=null}
// ---------- TÉRREO: recepção ----------
function elevOn(){var h=hora();return luzNoite()>.3&&(h>=22||h<12)&&etanol>0} // das 22h até o fim da noite
function drawT2r(){
  var dl=0,ga=function(a){g.globalAlpha=a},ev=window.__semElev?false:elevOn();
  for(var y=40;y<176;y+=16)for(var x=0;x<240;x+=16){
    var k=((x+y)/16)%2,hv=rhs(x*7+y,3);
    R(k?'#d2cab6':'#c4bba6',x,y,16,16);R('#e0d9c8',x,y,16,1);R('#e0d9c8',x,y,1,16);R('#a89e86',x,y+15,16,1);R('#a89e86',x+15,y,1,16);
    var vx=x+2+Math.floor(hv*8);R('#b4aa92',vx,y+3,5,1);R('#b4aa92',vx+3,y+4,4,1);
    if(hv>.8){R('#6a1a22',x+8,y+10,3,2);R('#8a2430',x+9,y+10,1,1)} // uma mancha escura que o mármore não aceita
  }
  R(G1,0,40,240,1);R(G2,0,41,240,1);ga(.3);R('#000',0,42,240,3);ga(1);
  // parede de ônix sem janelas, com colunas de ouro e retratos de olhos
  R('#14151a',0,0,240,40);
  for(var wx=0;wx<240;wx+=8){R('#1c1e24',wx+1,0,1,40);R('#0e0f13',wx+5,0,1,40)}
  for(var i=0;i<22;i++){var vx2=mod(i*47,236),vy=mod(i*13,34);R('#c9a24a40',vx2,vy,5,1);R('#c9a24a30',vx2+3,vy+1,4,1)}
  R(G1,0,0,240,2);R(G2,0,2,240,1);R('#0a0b0e',0,34,240,6);R(G1,0,38,240,1);
  [20,70,118,166,216].forEach(function(cx){R(G2,cx,2,5,36);R(G1,cx,2,2,36);R(G3,cx,2,1,36);R(G1,cx-1,2,7,3);R(G1,cx-1,34,7,3)});
  [[34,'#2a1418'],[88,'#14202a'],[152,'#2a1418'],[198,'#14202a']].forEach(function(p,qi){
    var px=p[0];R('#5a4418',px,8,22,22);R(G1,px+1,9,20,20);R('#0a0a0e',px+3,11,16,16);R(p[1],px+3,11,16,16);
    var dx=Math.max(-2,Math.min(2,Math.round((P.x-px-11)/40))),dy=Math.max(-1,Math.min(1,Math.round((P.y-19)/50)));
    pkDisc('#e8e0c8',px+11,19,6,3);pkDisc('#7a1a24',px+11+dx,19+dy,2,2);R('#06060a',px+11+dx,19+dy,1,1);
    if(Math.floor(t*.6+qi*1.7)%7===0)R(p[1],px+4,16,14,6);
  });
  // arandelas
  [[44,46],[196,46]].forEach(function(p){R(G2,p[0],p[1],4,6);R(G1,p[0],p[1],4,1);R('#ffe0a0',p[0]+1,p[1]-4,2,4);luzJ(p[0]+2,p[1]-2,24,.3,1,'255,226,150')});
  // tapete bordô com bordas douradas e os anéis dentro de anéis
  ga(.25);R('#06060a',68,142,108,4);ga(1);
  R(G1,66,92,108,50);R('#3a1220',68,94,104,46);R('#5a1e2a',70,96,100,42);R('#7a2a3a',74,100,92,34);
  R(G1,76,102,88,1);R(G1,76,131,88,1);R(G1,76,102,1,30);R(G1,163,102,1,30);
  pkDisc(G1,120,117,12,8);pkDisc('#5a1e2a',120,117,10,6);pkDisc(G1,120,117,6,4);pkDisc('#7a2a3a',120,117,4,2);
  olhoSimbolo(120,117,12,'#7fe0c0','#5a1e2a',.35+.2*Math.sin(t*1.6));
  SC.t2r.sol[0]=ev?[100,44,40,8]:[88,52,64,16];
  if(ev){luxoElevador()}else{
    ga(.3);R('#06060a',112,55,16,3);ga(1);
    person(120,55,{h:'#2a1e14',s:'#c9a07a',b:'#1b1b22',l:'#1b1b22'});
    R('#f0ece4',119,48,2,4);R('#c9a24a',121,50,2,1);R('#c9a24a',117,49,1,1);
    sorrisoCorretora(120,55);
    ga(.35);R('#06060a',86,68,68,4);ga(1);
    R('#101116',88,58,64,12);R('#1a1b20',88,58,64,2);
    for(var bx=90;bx<150;bx+=4){R('#22242b',bx,60,1,9);R('#0a0b0e',bx+2,60,1,9)}
    R(G1,88,58,64,1);R(G2,88,69,64,1);R(G1,88,68,64,1);
    R('#f0ece4',86,50,68,9);R('#fffdf6',86,50,68,1);R('#d4cdbc',86,57,68,2);R('#bdb4a0',86,58,68,1);R(G1,86,59,68,1);
    var GL={O:['.###.','#...#','#...#','#...#','#...#','#...#','.###.'],N:['#...#','##..#','#.#.#','#..##','#...#','#...#','#...#'],I:['###','.#.','.#.','.#.','.#.','.#.','###'],X:['#...#','#...#','.#.#.','..#..','.#.#.','#...#','#...#']};
    var lx=106;R('#f4d878',lx+2,59,1,1);R('#f4d878',lx+1,60,1,1);R('#f4d878',lx+3,60,1,1);
    'ONIX'.split('').forEach(function(ch){var gl=GL[ch];for(var r=0;r<7;r++)for(var c=0;c<gl[r].length;c++)if(gl[r][c]==='#')R(r<2?'#f4d878':'#e8c860',lx+c,61+r,1,1);lx+=gl[0].length+1});
    R('#e8c860',lx+2,61,1,5);R('#e8c860',lx+4,61,1,5); // "II": segunda torre
    if(window.__semElev)R('#e8c860',lx+6,61,1,5); // "III": a pirâmide
    R('#6a1e2a',134,50,10,3);R('#e8e0d0',135,50,8,1);R(G1,136,49,1,1);
    R(G3,128,49,5,3);R(G1,129,48,3,1);
    R('#2a1e14',94,45,10,6);R('#c9a07a',95,46,8,1);
  }
  // vasos de palmeira trocados por dois pedestais com urnas
  [[18,128],[212,128]].forEach(function(p){
    ga(.3);R('#06060a',p[0]-2,p[1]+14,16,3);ga(1);
    R('#1b1b22',p[0],p[1]+4,12,12);R(G1,p[0],p[1]+4,12,1);R(G2,p[0],p[1]+15,12,1);
    R('#2a2a34',p[0]+2,p[1]-4,8,9);R('#3a3a46',p[0]+2,p[1]-4,8,1);R(G1,p[0]+1,p[1]-5,10,1);R('#14060a',p[0]+4,p[1]-2,4,3);
    R('#6a1a22',p[0]+5,p[1]-1,2,1);
  });
  // porta de saída
  R('#5a1e2a',114,152,28,8);R('#7a2a3a',116,153,24,6);R(G1,114,152,28,1);
  R('#2a1e14',110,160,36,16);R(G1,110,160,36,1);R('#3a1220',113,162,14,14);R('#3a1220',129,162,14,14);R('#5a1e2a',114,163,12,2);R('#5a1e2a',130,163,12,2);
  R(G1,113,162,14,1);R(G1,129,162,14,1);R(G3,125,168,2,4);R(G3,129,168,2,4);
  for(var q=0;q<8;q++){var kk=(Math.floor(t*2)+q*3)%8;if(kk<2)R('#fff2c0',30+mod(q*47,180),50+mod(q*31,90),1,1)}
  luzJ(120,100,100,.14,.7,'255,226,150');
  tPenumbra(.38);
}
window.t2DrawRecepcao=function(){window.__semElev=1;try{drawT2r()}finally{window.__semElev=0}}; // usada pela recepção da pirâmide (3ª dungeon)
var recFalas=0;
function recepFala(){
  if(dlg||P.dead)return;
  var d=D2();
  if(!d.met){
    d.met=1;
    lembrar('t2_rec','Torre Ônix II','A recepcionista da segunda Torre é a mesma da do centro, com o mesmo sorriso. Disse que a Torre guarda "o que não terminou de subir" e que, na verdade, Ele me viu primeiro (e não, Ele não é o olho): por isso enxergo melhor agora. Ser visto por Ele é bom, e eu ainda vou descobrir. Mandou voltar quando a cidade fechar os olhos.');
    return talk([
      ['Recepcionista','Boa noite. Ou bom dia.'],
      ['Você','Você é a mesma da Torre do centro.'],
      ['Recepcionista','O senhor entrou por outra porta. Só isso.'],
      ['Você','Que lugar é este?'],
      ['Recepcionista','Um que guarda. O que não terminou de subir.'],
      ['Você','Eu achei que tinha visto o que havia para ver.'],
      ['Recepcionista','O senhor pensa que viu? Na verdade, Ele viu o senhor primeiro.'],
      ['Recepcionista','E nós sabemos. É por isso que o senhor enxerga melhor agora.'],
      ['Recepcionista','Ser visto por Ele é bom, não é?'],
      ['Recepcionista','O senhor ainda vai descobrir.'],
      ['Recepcionista','Volte quando a cidade fechar os olhos. Meio fora, o senhor cabe melhor.']
    ]);
  }
  var L;
  if(d.s4)L=[[['Recepcionista','O facão já escolheu o braço. Falta o braço escolher o facão.']],
    [['Recepcionista','Atrás da mão só tem o que o senhor já trouxe.']]];
  else if(d.s3)L=[[['Recepcionista','O senhor viu o próprio coração na parede. Ele não pareceu surpreso.']],
    [['Recepcionista','Lá em cima, o que abre não é chave.']]];
  else L=[[['Recepcionista','Cada sala pede uma coisa que o senhor já perdeu.']],
    [['Recepcionista','Ele escrevia pequeno. Quem lê grande não acha.']],
    [['Você','Quem era o açougueiro?'],['Recepcionista','Alguém que gostava de tudo no seu lugar.']],
    [['Recepcionista','Subir é de um em um. Descer não existe.']]];
  var n=d.rn=(d.rn||0);d.rn++;
  talk(L[n%L.length]);
}
function elevFala(){
  if(dlg||P.dead)return;
  var d=D2();
  if(!elevOn())return;
  if(!d.subiu){
    d.subiu=1;
    lembrar('t2_elev','Torre Ônix II','De noite e com etanol no sangue, a recepção da segunda Torre some e aparece um elevador com um único botão. Ele sobe.');
    return talk([['Você','A recepção sumiu. Onde ficava o balcão, agora há um elevador de aço, com um único botão.'],['Você','Desta vez o desenho não é o olho. É uma mão aberta.'],['Você','Algo lá em cima me espera.']],function(){
      tFade(function(){go('t2a',44,112)},'As portas se fecham. O elevador sobe devagar, e a subida parece mais longa do que o prédio tem.');
    });
  }
  talk([['Você','O mesmo botão, a mesma mão aberta. As portas já estão abertas, esperando.']],function(){
    tFade(function(){go('t2a',44,112)},'O elevador sobe devagar.');
  });
}
SC.t2r={w:240,x0:10,x1:230,y0:56,y1:156,sol:[[88,52,64,16],[14,64,44,30],[186,52,40,18],[12,128,14,16],[212,128,14,16]]};
SC.t2r.sol.splice(1,2); // sem piano nem bar
OBS.t2r=[
  {x:120,y:70,my:-32,r:28,hide:elevOn,f:recepFala},
  {x:120,y:62,my:-30,r:24,hide:function(){return !elevOn()},f:elevFala},
  {x:128,y:160,f:function(){go('resid',1178,146)}},
  {x:120,y:132,my:-14,r:16,f:function(){lembrar('t2_tap','Torre Ônix II','O tapete da recepção da segunda Torre tem os mesmos círculos, costurados em fio claro.');talk([['Você','Os mesmos círculos do tapete da outra torre. Só que aqui as linhas claras vão do centro até a porta.'],['Você','Como se me mostrassem o caminho. Para dentro.']])}},
  {x:44,y:60,my:-34,r:22,f:function(){talk([['Você','Retratos de olhos, só olhos, em molduras de ouro. Eles seguem a gente.'],['Você','Num deles, a pálpebra acabou de fechar. Eu não vi abrir.']])}},
  {x:176,y:60,my:-34,r:22,f:function(){talk([['Você','Não há janelas nesta torre. Nenhuma. Nem de fora para dentro.'],['Você','A parede é de ônix polido. Quando encosto o dedo, parece morna.']])}}
];
// ---------- 1º ANDAR · A. Sala dos Crânios ----------
function svgCranio(on){
  var e=on?'#d9372f':'#14060a';
  return '<svg viewBox="0 0 16 16" width="100%" height="100%" shape-rendering="crispEdges" style="pointer-events:none"><rect width="16" height="16" fill="#0c0508"/><rect x="3" y="1" width="10" height="9" fill="#d8d2c0"/><rect x="2" y="3" width="12" height="5" fill="#d8d2c0"/><rect x="4" y="10" width="8" height="4" fill="#c0baa8"/><rect x="4" y="5" width="3" height="3" fill="'+e+'"/><rect x="9" y="5" width="3" height="3" fill="'+e+'"/>'+(on?'<rect x="4" y="5" width="1" height="1" fill="#ffe0a0"/><rect x="9" y="5" width="1" height="1" fill="#ffe0a0"/>':'')+'<rect x="7" y="8" width="2" height="1" fill="#14060a"/><rect x="5" y="11" width="1" height="3" fill="#14060a"/><rect x="7" y="11" width="1" height="3" fill="#14060a"/><rect x="9" y="11" width="1" height="3" fill="#14060a"/></svg>';
}
function drawT2a(){
  var d=D2();
  tParede(48);tPiso(48);tLados();
  // elevador de volta (portas de aço com a mão aberta no botão)
  R('#04040a',24,12,46,42);R(G2,26,14,42,40);R('#0e0f14',28,16,38,38);
  R('#6a6e78',30,18,17,36);R('#6a6e78',49,18,17,36);R('#8a8e98',30,18,17,1);R('#8a8e98',49,18,17,1);R('#3a3e48',47,18,2,36);
  for(var y=22;y<52;y+=6){R('#565a64',31,y,15,1);R('#565a64',50,y,15,1)}
  R('#14060a',70,28,5,10);R(SG3,72,31,1,4);R(SG3,71,32,3,1);
  // parede dos crânios: placa dourada com os nove, olhos acesos conforme o estado
  R('#04040a',84,3,72,45);R(G2,85,4,70,43);R('#0e0a0e',87,6,66,39);R(G1,87,6,66,1);R(G1,87,44,66,1);
  for(var i=0;i<9;i++){var r=Math.floor(i/3),c=i%3;tCranio(97+c*20,8+r*12,!!d.lo[i],d.s1?G3:SG3)}
  if(d.s1){g.globalAlpha=.25+.1*Math.sin(t*3);R(G3,87,6,66,39);g.globalAlpha=1}
  // inscrição no chão
  tx('QUEM ACORDA UM,',120,134,'#6a5424','center');tx('ACORDA OS DA CRUZ.',120,142,'#6a5424','center');
  // mancha e ossos
  tMancha(60,150,26);tSangue(182,48,10,.8);tSangue(196,48,6,.8);tOsso(188,146,14);tOsso(196,150,10);tCranio(206,138,false);tCranio(214,142,false);
  // bilhetes pregados nas paredes
  R('#d8cfa8',66,22,10,12);R('#b8ae88',66,33,10,1);R('#7a1a24',68,24,6,1);R('#4a4030',68,26,5,1);R('#4a4030',68,28,6,1);R('#4a4030',68,30,4,1);R('#c9a24a',70,21,2,2);
  R('#d8cfa8',166,22,10,12);R('#b8ae88',166,33,10,1);R('#7a1a24',168,24,6,1);R('#4a4030',168,26,5,1);R('#4a4030',168,28,6,1);R('#4a4030',168,30,4,1);R('#c9a24a',170,21,2,2);
  tVela(36,70);tVela(206,70);
  pLado(1,84,d.s1?'aberta':'trancada',G3);
  tPenumbra(.5);
}
function painelS1(){
  var d=D2();
  abreT({html:function(){
    var h='<div class="it"><b>Parede dos Crânios</b><span>'+(d.s1?'Todos os olhos estão acesos. A porta da direita se abriu.':'Nove crânios. Cada toque acorda ou adormece o crânio e os vizinhos de cruz. Acenda todos.')+'</span></div>';
    h+='<div class="it" style="justify-content:center"><div style="display:grid;grid-template-columns:repeat(3,max(36px,calc(var(--cw)/18)));gap:6px">';
    for(var i=0;i<9;i++)h+='<button class="b" data-j="trq_c_'+i+'" '+(d.s1?'disabled':'')+' style="padding:2px;line-height:0;height:max(36px,calc(var(--cw)/18))">'+svgCranio(!!d.lo[i])+'</button>';
    h+='</div></div><div class="it"><button class="b" data-j="trq_r" '+(d.s1?'disabled':'')+'>Recomeçar</button><button class="b" data-x="1">Sair</button></div>';
    return h;
  },click:function(j){
    if(d.s1)return;
    if(j==='r'){d.lo=d.ini.s1.slice();renderT();return}
    if(j.slice(0,2)==='c_'){
      tog(d.lo,+j.slice(2));renderT();
      if(d.lo.every(function(v){return v})){
        d.s1=1;fechaT();
        lembrar('t2_s1','Sala dos Crânios','Nove crânios na parede: tocar em um acorda ou adormece ele e os vizinhos de cruz. Acendi todos e a porta da direita se abriu.');
        talk([['Você','O último par de olhos acende. Os nove me encaram, vermelhos, e parecem quase satisfeitos.'],['Você','Atrás de mim, a grade de ossos da porta da direita se dobra para dentro da parede, sem barulho.']]);
      }
    }
  }});
}
function bilhete(i,onde){
  var d=D2();
  d.n[i]=1;
  lembrar('t2_b'+i,onde,'Bilhete do açougueiro: "'+PISTAS[i]+'"');
  talk([['Você','Um bilhete pregado na parede, com letra miúda e paciente.'],['Bilhete','"'+PISTAS[i]+'"'],['Você','Sobre os ganchos, talvez. Vou anotar.']]);
}
function porta(dest,x,y,aberta,msgTrancada,fim){
  var d=D2();
  if(!aberta())return talk(msgTrancada);
  go(dest,x,y);if(fim)fim();
}
SC.t2a={w:240,x0:10,x1:230,y0:56,y1:156,sol:[[24,40,46,20]]};
OBS.t2a=[
  {x:47,y:60,my:-24,r:22,f:function(){talk([['Você','As portas de aço do elevador. Um botão com uma mão aberta, apagado.'],['Você','Posso descer até a recepção quando quiser.'] ],function(){tFade(function(){go('t2r',120,84)},'O elevador desce devagar.')})}},
  {x:120,y:64,my:-30,r:26,f:painelS1},
  {x:71,y:58,my:-24,r:16,f:function(){bilhete(0,'Sala dos Crânios')}},
  {x:171,y:58,my:-24,r:16,f:function(){bilhete(1,'Sala dos Crânios')}},
  {x:120,y:138,my:-10,r:20,f:function(){talk([['Você','No chão, em letras de ouro gastas: "Quem acorda um, acorda os da cruz."'],['Você','Cruz... em cima, embaixo, esquerda, direita. Cada crânio puxa os vizinhos junto.']])}},
  {x:200,y:146,my:-8,r:16,f:function(){talk([['Você','Ossos de gente, arrumados com cuidado. Alguém organizou isso por hobby.']])}},
  {x:228,y:106,r:18,f:function(){porta('t2b',16,106,function(){return D2().s1},[['Você','Uma grade de ossos tranca a porta. Dentro do cadeado vermelho, um crânio sorri sem querer.'],['Você','A parede dos crânios deve ter algo a ver.']])}}
];

// ---------- 1º ANDAR · B. Sala dos Ganchos ----------
function gItem(k,x,y){ // desenha o pedaço pendurado no gancho k (0..4), pendurado pela ponta em (x,y)
  if(k===1){pkDisc('#8a1c2c',x,y+9,6,7);pkDisc('#c0303c',x-1,y+7,3,3);R('#5a1018',x-2,y+1,4,4);R('#5a1018',x+2,y+2,3,3)}
  else if(k===2){pkDisc('#4a1020',x,y+8,9,5);pkDisc('#6a1a2c',x-2,y+7,5,3);R('#3a0c18',x-8,y+9,16,1)}
  else if(k===3){pkDisc('#d0707a',x,y+9,3,9);pkDisc('#e89098',x-1,y+6,1,5);R('#a04850',x-1,y+16,3,1)}
  else if(k===4){pkDisc('#e8e0cc',x,y+8,6,5);pkDisc('#2a6a9a',x,y+8,3,3);R('#0a0a10',x,y+7,2,2);R('#b02838',x-5,y+10,10,1);R('#802030',x+4,y+4,1,12)}
}
function drawT2b(){
  var d=D2();
  tParede(48);tPiso(48);tLados();
  R('#0a0a10',0,0,240,5);
  var HX=[64,96,144,176];
  for(var i=0;i<4;i++){
    var x=HX[i],sw=Math.sin(t*1.3+i*1.9)*1.2;
    R(G2,x,5,1,18);for(var y=7;y<22;y+=3)R(G1,x-1,y,3,1);
    R(G1,x-2,22,5,2);R(G1,x+1,24,2,3);R(G1,x-1,26,3,2);
    gItem(d.hk[i],Math.round(x+sw),28);
    tx(String(i+1),x,57,G2,'center');
  }
  // bancada do açougueiro
  R('#04040a',104,66,32,22);R('#5a3a24',106,66,28,10);R('#7a5232',106,66,28,2);R('#3a2214',106,76,28,10);R('#2a160c',108,86,4,6);R('#2a160c',128,86,4,6);
  R(SG,112,68,10,2);R(SG2,114,68,5,1);tMancha(118,72,10);
  R('#bfc4cc',124,68,8,2);R('#7a7e86',124,70,8,1);R(G1,120,68,3,2);
  // estante vazia com silhueta do facão
  R('#04040a',200,12,24,34);R(G2,201,13,22,32);R('#12100e',203,15,18,28);
  R('#1c1a18',208,18,6,18);R('#1c1a18',206,18,10,8);R('#1c1a18',210,36,2,4);R(G1,203,15,18,1);
  // bilhetes
  R('#d8cfa8',30,22,10,12);R('#b8ae88',30,33,10,1);R('#7a1a24',32,24,6,1);R('#4a4030',32,26,5,1);R('#4a4030',32,28,6,1);R('#4a4030',32,30,4,1);R('#c9a24a',34,21,2,2);
  R('#d8cfa8',182,22,10,12);R('#b8ae88',182,33,10,1);R('#7a1a24',184,24,6,1);R('#4a4030',184,26,5,1);R('#4a4030',184,28,6,1);R('#4a4030',184,30,4,1);R('#c9a24a',186,21,2,2);
  tMancha(40,140,32);tMancha(160,148,24);tOsso(96,148,12);tVela(24,70);tVela(206,100);
  pLado(-1,84,'aberta',G3);pLado(1,84,d.s2?'aberta':'trancada',G3);
  tPenumbra(.5);
}
function painelGanchos(){
  var d=D2();
  abreT({html:function(){
    var h='<div class="it"><b>Bancada dos Ganchos</b><span>'+(d.s2?'As correntes estão travadas na ordem certa. A porta da direita se abriu.':'Quatro ganchos, numerados da esquerda para a direita (o 1 é o mais perto da porta). Escolha o que pende em cada um e puxe a corrente.')+'</span></div>';
    for(var i=0;i<4;i++)h+='<div class="it" style="justify-content:center;gap:6px"><span>Gancho '+(i+1)+'</span><button class="b" data-j="trq_h_'+i+'_-" '+(d.s2?'disabled':'')+'>◀</button><span style="min-width:5.5em;text-align:center"><b>'+ITENS[d.hk[i]]+'</b></span><button class="b" data-j="trq_h_'+i+'_+" '+(d.s2?'disabled':'')+'>▶</button></div>';
    h+='<div class="it"><b>Bilhetes lidos</b></div>';
    for(var k=0;k<4;k++)h+='<div class="it"><span>'+(d.n[k]?'· '+PISTAS[k]:'· (bilhete ainda não encontrado)')+'</span></div>';
    h+='<div class="it"><button class="b" data-j="trq_ok" '+(d.s2?'disabled':'')+'>Puxar a corrente</button><button class="b" data-x="1">Sair</button></div>';
    return h;
  },click:function(j){
    if(d.s2)return;
    if(j.slice(0,2)==='h_'){var a=j.split('_'),i=+a[1],s=a[2]==='+'?1:-1;d.hk[i]=mod(d.hk[i]+s,5);renderT();return}
    if(j==='ok'){
      if(ganchosOk(d)){
        d.s2=1;fechaT();
        lembrar('t2_s2','Sala dos Ganchos','Pendurei na ordem dos bilhetes do açougueiro: fígado, língua, olho, coração. As correntes travaram e a porta da direita se abriu.');
        talk([['Você','As quatro correntes rangem e travam ao mesmo tempo. Cada peça balança uma última vez, como se concordasse.'],['Você','Na parede da direita, a grade de ossos recolhe.']]);
      }else{
        var ok=d.hk.filter(function(v,i){return v===CERTO[i]}).length;
        fechaT();
        talk([['Você','As correntes rangem, tremem... e voltam ao lugar. Errado.'],['Você',ok>0?'Parece que alguma coisa estava certa. Mas não tudo.':'Nada ali parecia no lugar certo.']]);
      }
    }
  }});
}
SC.t2b={w:240,x0:10,x1:230,y0:56,y1:156,sol:[[104,66,32,22]]};
OBS.t2b=[
  {x:120,y:92,my:-14,r:22,f:painelGanchos},
  {x:36,y:58,my:-24,r:16,f:function(){bilhete(2,'Sala dos Ganchos')}},
  {x:188,y:58,my:-24,r:16,f:function(){bilhete(3,'Sala dos Ganchos')}},
  {x:212,y:56,my:-24,r:14,f:function(){talk([['Você','Uma prateleira vazia com a silhueta de uma lâmina larga marcada pelo pó. A plaquinha: "Sempre no lugar."'],['Você','Tem a forma de um facão de açougueiro. Quem o tirou daqui não o devolveu.']])}},
  {x:12,y:106,r:18,f:function(){go('t2a',216,106)}},
  {x:228,y:106,r:18,f:function(){porta('t2c',16,106,function(){return D2().s2},[['Você','A grade de ossos não cede. Sobre o cadeado, quatro ganchos marcados em tinta velha.']])}}
];

// ---------- 1º ANDAR · C. Sala das Veias ----------
function svgVeia(m,lig){
  var c=lig?'#e03a44':'#4a1a22',cc=lig?'#ff8a8a':'#6a2a34',s='<svg viewBox="0 0 24 24" width="100%" height="100%" style="pointer-events:none"><rect width="24" height="24" fill="#0c0508"/>';
  if(m&1)s+='<rect x="10" y="0" width="4" height="13" fill="'+c+'"/>';
  if(m&2)s+='<rect x="11" y="10" width="13" height="4" fill="'+c+'"/>';
  if(m&4)s+='<rect x="10" y="11" width="4" height="13" fill="'+c+'"/>';
  if(m&8)s+='<rect x="0" y="10" width="13" height="4" fill="'+c+'"/>';
  s+='<circle cx="12" cy="12" r="3.5" fill="'+cc+'"/></svg>';
  return s;
}
function drawT2c(){
  var d=D2(),f=veiaFluxo(d),on=d.s3;
  tParede(48);tPiso(48);tLados();
  // coração na parede esquerda (fonte) e cálice à direita; veias correndo pela parede
  var bat=1+.08*Math.sin(t*(on?4:2.2));
  pkDisc('#5a1018',40,28,Math.round(17*bat),Math.round(14*bat));pkDisc('#9a2030',38,26,Math.round(12*bat),Math.round(10*bat));pkDisc('#c0303c',34,22,Math.round(5*bat),Math.round(4*bat));
  R('#2a0a10',52,26,1,0);
  var vc=on?SG3:SG;
  for(var x=52;x<190;x++){var y=26+Math.round(3*Math.sin(x*.12+t*(on?3:.8)));g.globalAlpha=on?.9:.55;R(vc,x,y,1,2);g.globalAlpha=1}
  R(G2,190,18,4,22);R(G1,191,22,12,3);R('#2a1008',194,26,14,3);R(G1,192,34,16,3);R(G1,198,28,4,6);R(G3,193,19,3,1);
  pkDisc(on?'#a8202c':'#3a0c14',200,26,8,5);
  // escada de ossos à direita
  for(var i=0;i<5;i++){R('#0e0c10',212+i*2,72+i*5,16-i*2,5);R(OSSO,212+i*2,72+i*5,16-i*2,1)}
  tMancha(30,142,30);tSangue(120,48,6,.8);tOsso(150,146,14);tCranio(168,144,false);tVela(26,76);tVela(206,64);
  // painel central: o mecanismo
  R('#04040a',100,52,40,20);R(G2,101,53,38,18);R('#14080c',103,55,34,14);
  for(var q=0;q<5;q++){var acesa=d.s3||f.liga[FONTE*5+q];R(acesa?SG3:'#3a1018',105+q*6,60,4,2);if(acesa&&d.s3){g.globalAlpha=.35+.2*Math.sin(t*4+q);R('#ff8a8a',105+q*6,60,4,2);g.globalAlpha=1}}
  pLado(-1,84,'aberta',G3);pLado(1,84,on?'aberta':'trancada',G3);
  tPenumbra(.5);
}
function painelVeias(){
  var d=D2();
  abreT({html:function(){
    var f=veiaFluxo(d),h='<div class="it"><b>Painel das Veias</b><span>'+(d.s3?'O sangue circula inteiro. A escada de ossos se abriu.':'O coração (esquerda) bombeia pela 3ª linha. Gire os trechos para levar o sangue até o cálice (direita, também na 3ª linha). Toque para girar.')+'</span></div>';
    var cs='max(34px,calc(var(--cw)/20))',lig0=f.liga[FONTE*5]&&true,fim=f.ok;
    h+='<div class="it" style="justify-content:center"><div style="display:grid;grid-template-columns:auto repeat(5,'+cs+') auto;gap:2px;align-items:center;justify-items:center">';
    for(var r=0;r<5;r++){
      h+='<span style="font-size:1.4em;color:#e03a44">'+(r===FONTE?'♥ ▶':'')+'</span>';
      for(var q=0;q<5;q++){var i=r*5+q;h+='<button class="b" data-j="trq_v_'+i+'" '+(d.s3?'disabled':'')+' style="padding:0;line-height:0;width:100%;height:'+cs+'">'+svgVeia(maskV(d,i),d.s3||f.liga[i])+'</button>'}
      h+='<span style="font-size:1.4em;color:'+(fim?'#e8c860':'#6a5a3a')+'">'+(r===CALICE?'▶ 🏆':'')+'</span>';
    }
    h+='</div></div>';
    h+='<div class="it"><span>O sangue precisa sair pela <b>direita</b> da peça da 3ª linha, entrando no cálice.</span></div>';
    h+='<div class="it"><button class="b" data-x="1">Sair</button></div>';
    return h;
  },click:function(j){
    if(d.s3)return;
    if(j.slice(0,2)==='v_'){
      var i=+j.slice(2);d.pi[i]=(d.pi[i]+1)%4;renderT();
      if(veiaFluxo(d).ok){
        d.s3=1;fechaT();
        lembrar('t2_s3','Sala das Veias','O sangue do coração na parede alcançou o cálice depois de girar os trechos das veias. A escada de ossos à direita sobe para o 2º andar.');
        talk([['Você','O sangue corre, sobe, enche o cálice até a borda. A parede inteira pulsa uma vez.'],['Você','À direita, uma escada de ossos se desenrola até o teto.']]);
      }
    }
  }});
}
SC.t2c={w:240,x0:10,x1:230,y0:56,y1:156,sol:[[100,52,40,20]]};
OBS.t2c=[
  {x:120,y:74,my:-14,r:24,f:painelVeias},
  {x:40,y:60,my:-34,r:20,f:function(){talk([['Você','Um coração do tamanho de um sofá, pendurado na parede. Bate devagar.'],['Você','Dele saem veias grossas que correm pela pedra até a parede da direita.']])}},
  {x:200,y:60,my:-34,r:18,f:function(){talk([['Você','Um cálice de ouro, seco. Ele parece estar esperando o sangue chegar.']])}},
  {x:12,y:106,r:18,f:function(){go('t2b',216,106)}},
  {x:228,y:106,r:18,f:function(){porta('t2m',120,146,function(){return D2().s3},[['Você','A escada de ossos está recolhida contra o teto. O painel das veias ainda não funciona.']],function(){})}}
];

// ---------- 2º ANDAR · M. Sala da Mão ----------
function drawPortaMao(){
  R('#04040a',98,2,44,48);R('#2a1c0e',96,2,3,48);R('#2a1c0e',141,2,3,48);R(G1,96,2,48,2);
  if(MAO.st==='morta'){g.globalAlpha=.22+.06*Math.sin(t*3);R('#a02030',100,26,40,24);R('#e04050',108,40,24,10);g.globalAlpha=1;for(var i=0;i<3;i++)R('#1a0a10',104+i*10,48-i,32-i*10,2)}
}
// px,py = centro da palma. o: {fl:0..1 vermelho, olho:'aberto'|'fechado'|'tonto', costas, morta}
function drawMao(px,py,o){
  o=o||{};var T=t,lid=0,ph=mod(Math.floor(T*10),44);
  if(o.olho==='fechado')lid=2;else if(ph<3)lid=ph===1?2:1;
  var cx=px,cy=py-22,FL='#a04650',FD='#6a2430',FH='#c06068';
  if(o.morta){FL='#6a5a5e';FD='#3e3236';FH='#847478'}
  if(o.fl>0){FL='#e02a2a';FD='#8c1016';FH='#ff6a60'}
  var dx=[-26,-14,-1,12,24],dh=[16,22,24,21,13],i;
  for(i=0;i<5;i++){var x=cx+dx[i]-4,h=dh[i];R(FD,x-1,cy-h-1,10,h+10);R(FL,x,cy-h,8,h+8);R(FH,x+1,cy-h,2,h+6);R(o.morta?'#8a8470':'#d8cfa8',x+2,cy-h-1,4,2)}
  R(FD,cx-42,cy+2,14,9);R(FL,cx-41,cy+3,12,7);
  R(FD,cx-30,cy+6,60,30);R(FL,cx-29,cy+7,58,28);R(FH,cx-27,cy+8,30,3);
  for(i=0;i<8;i++){R(SG,cx-24+i*7,cy+12+((i*5)%9),1,10);R(SG2,cx-24+i*7,cy+14+((i*3)%7),1,6)}
  if(o.costas){ // costas da mão: sem olho, com juntas
    for(i=0;i<4;i++){pkDisc(FD,cx-20+i*13,cy+10,5,3);pkDisc(FH,cx-20+i*13,cy+9,3,2)}
    R(FD,cx-8,cy+20,16,2);R(FD,cx-3,cy+24,8,1);
    return;
  }
  pkDisc('#e8e0cc',cx,cy+22,17,10);pkDisc('#f4eee0',cx-3,cy+19,12,6);
  var ex=Math.max(-8,Math.min(8,(P.x-cx)*.1)),ey=Math.max(-3,Math.min(5,(P.y-(cy+22))*.02));
  if(o.olho==='tonto'){ex=Math.sin(T*5)*6;ey=Math.cos(T*7)*2}
  if(o.morta){ex=0;ey=0}
  pkDisc('#b02838',cx+ex,cy+22+ey,6,6);pkDisc('#e0a020',cx+ex,cy+22+ey,4,4);R('#08060a',cx+ex-1,cy+21+ey,2,3);R('#fff',cx+ex-3,cy+20+ey,1,1);
  for(i=0;i<6;i++)R('#c0303c',cx-15+i*6,cy+12+(i%2),1,7);
  if(lid){pkDisc(FL,cx,cy+(lid===2?22:17),18,lid===2?11:5);R(FD,cx-17,cy+22,34,1)}
  if(!o.morta){R(SG,cx-8,cy+34,2,6+Math.floor(Math.sin(T*2)*2));R(SG,cx+10,cy+34,2,4)}
}
// ---- luta da mão (semi-chefe) ----
var MAO={rod:0,dupla:false,fast:false,ring:null,st:'idle',t:0,pre:0,hits:0,rodH:0,quedas:0,sl:0,fl:0,sx:120,sy:100,cd:0,px:120,py:51,ok:false};
var MAO_SOL=[[70,40,100,30]],MAO_ABERTA=[[70,40,28,30],[142,40,28,30]];
function maoReset(){var d=D2();MAO.nt=NT;MAO.st=d.boss===2?'morta':'idle';MAO.t=0;MAO.pre=0;MAO.hits=0;MAO.rodH=0;MAO.quedas=0;MAO.fl=0;MAO.cd=0;MAO.px=120;MAO.py=51;MAO.sx=120;MAO.sy=61;MAO.rod=0;MAO.dupla=false;MAO.fast=false;MAO.ring=null;combateLimpa('t2m');
  if(d.boss===1)d.boss=0;SC.t2m.sol=(d.boss===2?MAO_ABERTA:MAO_SOL).slice();}
function maoAtiva(){return MAO.st!=='idle'&&MAO.st!=='morta'&&MAO.st!=='tonta'&&MAO.st!=='morrendo'}
var MAO_AV=[.75,.6,.45],MAO_VEL=[36,46,58],MAO_TONTA=[8,5,3];
function maoProxRodada(){ // sai da tonta: sobe, e a partir da 2ª rodada solta crias
  SC.t2m.sol=[];MAO.rod++;MAO.st='subindo';MAO.t=0;MAO.rodH=0;MAO.quedas=0;MAO.dupla=false;MAO.fast=false;MAO.sl=2.4+Math.random()*2.2;
  var n=MAO.rod+1;
  for(var i=0;i<n;i++){
    var x=Math.max(24,Math.min(216,MAO.sx+(i-(n-1)/2)*38+(Math.random()-.5)*14)),y=Math.max(76,Math.min(150,MAO.sy+30+Math.random()*30));
    if(Math.abs(x-MAO.sx)<30&&Math.abs(y-MAO.sy)<20)y=Math.min(150,MAO.sy+36);
    combateInimigo('carne',x,y,'t2m');combateFx(x,y,8,'#7a1a24');
  }
}
function maoNovaRodada(){MAO.st='subindo';MAO.t=0;MAO.quedas=0;MAO.rodH=0;MAO.sl=2.4+Math.random()*2.2}
var maoAviso=0;
function maoHit(dano){
  var d=D2();
  if(dano<=1){ // a faca militar e o facão de caça são fracos demais: não machuca a mão, nem para começar a luta
    if(performance.now()-maoAviso>2500){maoAviso=performance.now();say(window.combateArma&&combateArma()==='facaca'?'O facão de caça é fraco demais. Não faz nem cócegas na mão.':'A lâmina da faca é fina demais. Não faz nem cócegas na mão.',3.5)}
    return;
  }
  if(MAO.st==='idle'){
    MAO.fl=.28;MAO.pre++;combateFx(120,51,8,'#c02030');
    if(MAO.pre>=3){d.boss=1;MAO.hits=0;MAO.sx=120;MAO.sy=61;SC.t2m.sol=[];say('A mão estremece. O olho se fecha, furioso. A sala inteira prende a respiração.',4);maoNovaRodada();MAO.sl=3}
  }else if(MAO.st==='tonta'){
    MAO.fl=.28;MAO.hits++;MAO.rodH++;combateFx(MAO.px,MAO.sy-10,10,'#c02030');
    if(MAO.hits>=9){MAO.st='morrendo';MAO.t=0;d.boss=2;say('O olho se arregala... e apaga.',4)}
    else if(MAO.rodH>=3)maoProxRodada()
  }
}
combateAlvo({sc:'t2m',r:11,x:function(){return MAO.st==='tonta'?MAO.px:120},y:function(){return MAO.st==='tonta'?MAO.sy-10:51},on:function(){return MAO.st==='idle'||MAO.st==='tonta'},hit:maoHit});
function maoPula(){ // empurra o jogador para fora da mão caída
  var side=P.x<MAO.sx?-1:1;P.x=Math.max(SC.t2m.x0,Math.min(SC.t2m.x1,MAO.sx+side*32));
  if(Math.abs(P.x-MAO.sx)<30){P.x=MAO.sx-side*32;P.x=Math.max(SC.t2m.x0,Math.min(SC.t2m.x1,P.x))}
}
function maoSync(){if(MAO.nt!==NT)maoReset()} // save carregado (NT novo) ou recomeço: luta volta ao começo
function maoStep(dt){
  maoSync();var d=D2();
  if(dlg||cut.on||bagOpen||mg.on||P.dead||ui)return;
  if(MAO.fl>0)MAO.fl-=dt;
  if(MAO.st==='morta'||MAO.st==='idle')return;
  MAO.t+=dt;var s=MAO.st;
  if(MAO.ring){var rg=MAO.ring;rg.t+=dt;
    if(rg.t>.45)MAO.ring=null;
    else if(!rg.hit&&hitCd<=0){var rr=26+42*rg.t/.45,rd=Math.hypot(P.x-MAO.sx,(P.y-MAO.sy)*2);
      if(Math.abs(rd-rr)<9){rg.hit=true;P.V-=8;hitCd=.7;flash=.2;morteMsg='A onda da queda me jogou contra a parede. Foi só poeira, no começo.'}}}
  if(s==='subindo'){var a0=MAO.sy-10;var rt=MAO.fast?.3:.6;MAO.px=MAO.sx;MAO.py=a0+(-80-a0)*Math.min(1,MAO.t/rt);if(MAO.t>=rt){MAO.st='cima';MAO.t=0;if(MAO.fast){MAO.sx=P.x;MAO.sy=P.y;MAO.sl=0}}}
  else if(s==='cima'){
    var dx=P.x-MAO.sx,dy=P.y-MAO.sy,dd=Math.hypot(dx,dy)||1,v=MAO_VEL[Math.min(2,MAO.rod)];
    MAO.sx+=dx/dd*Math.min(dd,v*dt);MAO.sy+=dy/dd*Math.min(dd,v*dt);
    if(MAO.t>=MAO.sl){MAO.st='aviso';MAO.t=0}
  }
  else if(s==='aviso'){if(MAO.t>=(MAO.fast?.45:MAO_AV[Math.min(2,MAO.rod)])){MAO.st='queda';MAO.t=0}}
  else if(s==='queda'){
    if(MAO.t>=.16){
      MAO.st='chao';MAO.t=0;MAO.ring={t:0,hit:false};
      if(MAO.rod===2){if(MAO.dupla){MAO.quedas++;MAO.dupla=false}else MAO.dupla=true}else MAO.quedas++;
      combateFx(MAO.sx,MAO.sy,14,'#7a6a60');
      if(Math.abs(P.x-MAO.sx)<27&&Math.abs(P.y-MAO.sy)<16&&hitCd<=0){P.V-=24;hitCd=.9;flash=.3;morteMsg='A mão caiu sobre mim como um teto. Só deu tempo de ver o olho.';maoPula()}
      else if(Math.abs(P.x-MAO.sx)<27&&Math.abs(P.y-MAO.sy)<16)maoPula();
      SC.t2m.sol=[[MAO.sx-27,MAO.sy-20,54,24]];
    }
  }
  else if(s==='chao'){
    if(MAO.t>=(MAO.rod===2&&MAO.dupla?.5:1.1)){
      SC.t2m.sol=[];
      if(MAO.rod===2&&MAO.dupla){MAO.st='subindo';MAO.t=0;MAO.fast=true}
      else if(MAO.quedas>=3){MAO.fast=false;MAO.st='tonta';MAO.t=0;MAO.rodH=0;MAO.px=MAO.sx;SC.t2m.sol.push([MAO.sx-27,MAO.sy-20,54,24]);say('A mão está tonta! O olho está exposto.',3)}
      else{MAO.fast=false;MAO.st='subindo';MAO.t=0;MAO.sl=2.4+Math.random()*2.2}
    }
  }
  else if(s==='tonta'){MAO.px=MAO.sx+Math.sin(MAO.t*2.4)*4;if(MAO.t>=MAO_TONTA[Math.min(2,MAO.rod)])maoProxRodada()}
  else if(s==='morrendo'){if(MAO.t>=1.2){MAO.st='morta';MAO.t=0;SC.t2m.sol=MAO_ABERTA.slice();
    combateLimpa('t2m');var bx=MAO.sx,by=MAO.sy-10;combateFx(bx,by,40,'#a8323e');combateFx(bx,by,30,'#7a1a24');combateFx(bx-20,by,15,'#c02030');combateFx(bx+20,by,15,'#c02030');
    quandoT('t2m',function(){talk([['Você','A mão explodiu em sangue e sumiu. Só ficou o cheiro.'],['Você','A porta do fundo está livre. Do outro lado, uma luz vermelha, fraca, como um olho meio aberto.']])})}}
}
function maoDesenhaSombra(){
  var s=MAO.st;
  if(MAO.ring){var q=MAO.ring.t/.45,rr=26+42*q;g.globalAlpha=.6*(1-q);g.strokeStyle='#b8a898';g.lineWidth=2;g.beginPath();g.ellipse(MAO.sx,MAO.sy+2,rr,rr/2,0,0,6.2832);g.stroke();g.globalAlpha=1}
  if(s!=='cima'&&s!=='aviso'&&s!=='queda')return;
  var av=MAO.fast?.45:MAO_AV[Math.min(2,MAO.rod)],k=s==='cima'?.35:s==='aviso'?.35+MAO.t/av*.4:.8,sc2=s==='aviso'?1+.15*Math.sin(MAO.t*30):1;
  g.globalAlpha=k;pkDisc('#000',MAO.sx,MAO.sy+2,26*sc2,12*sc2);g.globalAlpha=1;
}
function maoDesenha(){
  var s=MAO.st,fl=MAO.fl>0&&Math.floor(MAO.fl*40)%2===0?1:0,d=D2();
  if(s==='idle')drawMao(120,51,{fl:fl,olho:'aberto'});
  else if(s==='tonta')drawMao(MAO.px,MAO.sy-10,{fl:fl,olho:'tonto'});
  else if(s==='morrendo'){drawMao(MAO.sx+Math.sin(MAO.t*40)*2,MAO.sy-10,{fl:1,olho:'tonto'})}
  else if(s==='subindo')drawMao(MAO.px,MAO.py,{costas:true});
  else if(s==='aviso'){var yy=-52+MAO.t/.75*14;drawMao(MAO.sx+Math.sin(MAO.t*40)*1.5,yy,{costas:true})}
  else if(s==='queda'){var q=MAO.t/.16;drawMao(MAO.sx,-38+q*(MAO.sy-10+38),{costas:true})}
  else if(s==='chao')drawMao(MAO.sx,MAO.sy-10,{costas:true});
  if(s==='chao'&&MAO.t<.2){g.globalAlpha=.5*(1-MAO.t/.2);R('#9a8a78',MAO.sx-34,MAO.sy+8,68,3);g.globalAlpha=1}
}
function maoBarra(){
  var s=MAO.st;if(!(D2().boss===1&&s!=='morta'))return;
  var n=9-MAO.hits,x0=62;
  tx('MÃO',120,10,'#e8d0c0','center');
  for(var i=0;i<9;i++){R('#14060a',x0+i*13-1,13,12,6);R(i<n?'#c02030':'#3a1018',x0+i*13,14,10,4)}
}
function drawT2m(){
  maoSync();var d=D2();
  tParede(48);tPiso(48);tLados();
  drawPortaMao();
  // tapete de carne no centro
  R('#3a0c12',96,76,48,60);R('#5a1018',98,78,44,56);R(G1,98,78,44,1);R(G1,98,133,44,1);
  tCranio(120,86,true,SG3);
  // escada de volta
  for(var i=0;i<4;i++){R('#0e0c10',104+i*3,148+i*0,32-i*6,4);}
  R('#04040a',100,150,40,26);R(OSSO,104,152,32,1);R(OSSO,106,156,28,1);R(OSSO,108,160,24,1);
  tMancha(60,146,24);tSangue(70,48,8,.8);tVela(36,70);tVela(206,70);
  pLado(-1,84,'aberta',G3);pLado(1,84,d.s4?'aberta':'trancada',G3);
  tx('NÃO CUMPRIMENTE',120,170,'#6a5424','center');
  maoDesenhaSombra();
  MAO.frente=maoFrente();
  if(!MAO.frente){maoDesenha();tPenumbra(.5);maoBarra()} // jogador na frente da mão (ou mão no alto): como sempre
}
// Profundidade da mão: se os pés do jogador estão acima da base dela (ele está atrás), a mão é redesenhada por cima dele, com a penumbra e a barra de vida depois.
function maoBase(){
  var s=MAO.st;
  if(s==='idle')return 65;
  if(s==='tonta'||s==='morrendo')return MAO.sy+4;
  if(s==='chao')return MAO.sy+4;
  if(s==='subindo')return MAO.py+14;
  if(s==='aviso')return -52+MAO.t/.75*14+14;
  if(s==='queda')return -38+MAO.t/.16*(MAO.sy-10+38)+14;
  return -999; // no alto (cima) ou morta: não há mão na sala
}
function maoFrente(){return P.y<maoBase()}
window.FRENTE=window.FRENTE||{};
window.FRENTE.t2m=function(){if(!MAO.frente)return;maoDesenha();tPenumbra(.5);maoBarra()};
SC.t2m={w:240,x0:10,x1:230,y0:56,y1:156,sol:[[70,40,100,30]]};
OBS.t2m=[
  {x:120,y:60,my:-14,r:16,hide:function(){return MAO.st!=='morta'},f:function(){go('t2f',120,132)}},
  {x:120,y:68,my:-30,r:34,hide:function(){return MAO.st!=='idle'},f:function(){ // só a mão parada tem o que dizer; na luta (e depois) o sinal some
    var d=D2();
    d.mao=(d.mao||0)+1;
    var L=[[['Você','Uma mão do tamanho de uma porta, feita de carne crua, com um olho aberto no meio da palma.'],['Você','Ela bloqueia a porta de cima, e o olho acompanha cada passo meu.']],
      [['Você','Tento empurrar. A mão não se mexe, mas o olho pisca devagar, como quem avisa.'],['Você','Algo mais afiado do que eu sou precisa convencê-la a sair.']],
      [['Você','O olho me encara. Pisca. De novo. Parece contar até um número que eu não sei.'],['Você','Talvez as salas dos lados guardem o que ela quer ver.']]];
    talk(L[(d.mao-1)%L.length]);
  }},
  {x:120,y:156,r:22,f:function(){talk([['Você','A escada de ossos desce para o 1º andar.']],function(){go('t2c',216,106)})}},
  {x:12,y:106,r:18,f:function(){go('t2w',216,106)}},
  {x:228,y:106,r:18,f:function(){porta('t2e',24,106,function(){return D2().s4},[['Você','A grade de ossos desta porta tem um cadeado em forma de caixão.'],['Você','A sala da esquerda deve guardar a chave.']])}}
];

// ---------- 2º ANDAR · W. Sala dos Caixões ----------
function drawT2w(){
  var d=D2();
  tParede(48);tPiso(48);tLados();
  // fileiras de nichos com caixões na parede
  for(var r=0;r<2;r++)for(var c=0;c<6;c++){var x=30+c*26,y=8+r*20;R('#04040a',x,y,22,16);R('#2a1c0e',x+1,y+1,20,14);R('#1a0e08',x+2,y+2,18,12);R(G2,x+2,y+2,18,1);if((r*6+c)%3!==1){R('#4a2a18',x+4,y+4,14,8);R('#6a3c22',x+4,y+4,14,1);R(G1,x+10,y+6,2,4)}}
  // mesa da maquete
  R('#04040a',88,70,64,40);R('#3a2a1e',90,72,60,36);R('#5a4030',90,72,60,3);R('#14100c',94,78,52,26);
  for(var i=0;i<4;i++)R(d.s4?G3:'#7a5232',100+i*10,86,6,10),R('#14080c',101+i*10,87,4,8);
  tx(d.s4?'ORDEM DADA':'ORDENE OS CAIXÕES',120,66,'#6a5424','center');
  tMancha(40,140,30);tOsso(180,146,14);tVela(26,76);tVela(206,76);
  pLado(1,84,'aberta',G3);
  tPenumbra(.5);
}
SC.t2w={w:240,x0:10,x1:230,y0:56,y1:156,sol:[[88,70,64,40]]};
OBS.t2w=[
  {x:120,y:116,my:-10,r:24,f:function(){
    var d=D2();
    if(d.s4)return talk([['Você','A maquete está parada, os quatro caixões nos seus nichos. Já fiz o que ela pedia.']]);
    talk([['Você','Uma maquete de madeira da própria sala: paredes, nichos no chão, quatro caixões e um carregador no meio.'],['Você','Parece que cada caixão tem que ir para um nicho. E só dá para empurrar.']],function(){caixIniciar()});
  }},
  {x:228,y:106,r:18,f:function(){go('t2m',24,106)}}
];

// ---------- 2º ANDAR · E. Sala do Cepo ----------
function drawT2e(){
  tParede(48);tPiso(48);tLados();
  // pano de ganchos vazios no teto
  for(var x=40;x<210;x+=30){R(G2,x,5,1,14);R(G1,x-2,19,5,2);R(G1,x+1,21,2,3)}
  // cepo (tronco) com o facão cravado
  R('#04040a',96,80,48,34);R('#3a2214',98,82,44,24);R('#5a3a24',98,82,44,6);R('#7a5232',100,83,40,2);R('#2a160c',100,106,6,8);R('#2a160c',134,106,6,8);
  R(SG,106,84,16,3);R(SG2,110,85,8,1);tMancha(112,88,14);
  if(!D2().pego){
  // facão de açougueiro cravado de fio no cepo (mesmo desenho do golpe, em tamanho de arma que dá para carregar)
  // mesmo facão que o jogador usa (cabo curto, lâmina fina e comprida), cravado de ponta no cepo e levemente inclinado
  spriteFacao(124,66,Math.PI/2+.16,false,true);
  R('#2a160c',121,84,8,2);R('#14080a',122,84,6,1);R('#5a3a24',119,86,13,1);R('#7a5232',117,85,3,1);R('#7a5232',131,85,3,1);R('#3a2214',118,86,2,1);R('#5a3a24',126,83,2,1); // fenda e lascas ao redor da lâmina
  }else{R('#0a0604',124,81,10,3);R(SG,108,86,10,1)}
  R(G2,20,16,20,30);R('#12100e',22,18,16,26);R(OSSO,24,22,12,1);R(OSSO,24,28,12,1);R(OSSO,24,34,12,1);
  tMancha(40,140,34);tMancha(170,144,26);tOsso(188,146,14);tCranio(200,140,false);tCranio(210,146,false);tVela(206,70);
  pLado(-1,84,'aberta',G3);
  tPenumbra(.48);
}
SC.t2e={w:240,x0:10,x1:230,y0:56,y1:156,sol:[[96,80,48,34]]};
function t2eInimigo(){
  var d=D2();
  if(!d.pego||d.inim!==1||combateVivos('t2e'))return;
  combateLimpa('t2e');
  combateInimigo('carne',196,112,'t2e',function(){
    d.inim=2;
    lembrar('t2_inim','Sala do Cepo','Uma criatura de carne com um olho só caiu do teto quando peguei o facão. Cortei até ela se desfazer.');
    setTimeout(function(){if(sc==='t2e'&&!dlg&&!P.dead)talk([['Você','A carne se desfaz num monte sem forma. O olho, por último, se fecha.'],['Você','O facão responde bem na mão. Ele foi feito para isso.']])},700);
  });
}
OBS.t2e=[
  {x:120,y:118,my:-10,r:26,f:function(){
    var d=D2();
    if(d.pego)return talk([['Você','O cepo, fundo de tantos golpes. Só a marca do facão ficou na madeira.']]);
    if(!d.faca){d.faca=1;lembrar('t2_faca','Sala do Cepo','No segundo andar da segunda Torre, atrás da sala dos caixões, há um cepo de açougueiro com um facão enorme cravado.')}
    talk([['Você','Um cepo de açougueiro, fundo de tantos golpes. No meio, um facão enorme cravado na madeira.'],['Você','A lâmina brilha limpa. O resto da sala não.'],['Você','Fecho a mão no cabo. É frio, e pesa como se quisesse ser carregado.'],['Você','Puxo. A madeira solta o facão com um estalo úmido.']],function(){
      d.pego=1;d.inim=1;
      combateDarArma('facao');
      talk([['','(Peguei o Facão de açougueiro e já o equipei. Aperto F para atacar. Em Mochila > Equipamentos eu troco de arma.)'],['Você','Atrás de mim, algo pesado cai do teto com um barulho molhado.']],function(){t2eInimigo()});
    });
  }},
  {x:12,y:106,r:18,f:function(){go('t2m',216,106)}}
];

// ---------- Sokoban: Maquete dos Caixões ----------
var SKL={W:9,H:7,
  paredes:["111111111","100000001","100000001","100010001","100110001","100000001","111111111"],
  nichos:[[3,5],[2,3],[4,5],[1,3]],caixas:[[2,4],[3,2],[6,4],[1,4]],jog:[5,4]};
function skParede(x,y){return x<0||y<0||x>=SKL.W||y>=SKL.H||SKL.paredes[y].charAt(x)==='1'}
function limpaT(){$('msg').textContent='';keys.ArrowLeft=keys.ArrowRight=keys.ArrowUp=keys.ArrowDown=false}
function caixIniciar(){
  if(P.dead||mg.on)return;
  mg={on:true,ext:true,tipo:'caix',st:'task',t:0,pv:{}};
  mg.c={cx:SKL.caixas.map(function(b){return b.slice()}),p:SKL.jog.slice(),hist:[],mov:0,fim:0,rep:0,dir:null,fx:0};
  limpaT();
}
function skAchou(c,x,y){for(var i=0;i<c.cx.length;i++)if(c.cx[i][0]===x&&c.cx[i][1]===y)return i;return -1}
function skMove(c,dx,dy){
  var nx=c.p[0]+dx,ny=c.p[1]+dy;
  if(skParede(nx,ny))return false;
  var b=skAchou(c,nx,ny);
  if(b>=0){var bx=nx+dx,by=ny+dy;if(skParede(bx,by)||skAchou(c,bx,by)>=0)return false;
    c.hist.push({p:c.p.slice(),b:b,bp:c.cx[b].slice()});c.cx[b]=[bx,by]}
  else c.hist.push({p:c.p.slice(),b:-1});
  c.p=[nx,ny];c.mov++;return true;
}
function skFeito(c){return SKL.nichos.every(function(n){return skAchou(c,n[0],n[1])>=0})}
function caixAct(){ // ação: sair
  if(mg.c.fim)return;
  mg={on:false};mgLimpa();P.x=120;P.y=122;limpaT();
  say('(Deixei a maquete como estava. Ela volta ao começo.)',3);
}
function caixStep(dt){
  mg.t+=dt;var c=mg.c;if(!c)return;
  if(c.fim){c.fim+=dt;if(c.fim>2.2)caixFinal();return}
  var K=keys,Tc=touch,l=!!(K.ArrowLeft||K.a||K.A||Tc.l),r=!!(K.ArrowRight||K.d||K.D||Tc.r),u=!!(K.ArrowUp||K.w||K.W||Tc.u),d=!!(K.ArrowDown||K.s||K.S||Tc.d);
  var dir=l?'l':r?'r':u?'u':d?'d':null;
  if(K.r||K.R){if(!mg.pv.rr){mg.pv.rr=1;mg.c=null;caixRecomeca();return}}else mg.pv.rr=0;
  var f=!!(K.f||K.F);
  if(f&&!mg.pv.ff){mg.pv.ff=1;var h=c.hist.pop();if(h){c.p=h.p;if(h.b>=0)c.cx[h.b]=h.bp;c.mov--}}if(!f)mg.pv.ff=0;
  if(!dir){c.dir=null;c.rep=0;return}
  if(dir!==c.dir){c.dir=dir;c.rep=0;caixPasso(c,dir)}
  else{c.rep+=dt;if(c.rep>.22){c.rep=.15;caixPasso(c,dir)}}
}
function caixPasso(c,dir){
  var dx=dir==='l'?-1:dir==='r'?1:0,dy=dir==='u'?-1:dir==='d'?1:0;
  c.face=dir;
  if(skMove(c,dx,dy)&&skFeito(c)){c.fim=.01}
}
function caixRecomeca(){var h=mg.pv;mg.c={cx:SKL.caixas.map(function(b){return b.slice()}),p:SKL.jog.slice(),hist:[],mov:0,fim:0,rep:0,dir:null,fx:0};mg.pv=h}
function caixFinal(){
  var d=D2();d.s4=1;
  mg={on:false};mgLimpa();P.x=120;P.y=122;limpaT();
  lembrar('t2_s4','Sala dos Caixões','Empurrei os quatro caixões da maquete cada um para seu nicho. Na sala da Mão, o cadeado em forma de caixão da porta da direita se abriu.');
  talk([['Você','O último caixão desliza para dentro do nicho. Um clique fundo ecoa por todo o andar.'],['Você','Na sala da Mão, a porta da direita acabou de abrir.']]);
}
function caixDraw(){
  g.setTransform(1,0,0,1,0,0);VX0=-4;VX1=246;VY0=-4;VY1=180;
  var c=mg.c,T=typeof t==='number'?t:0;if(!c)return;
  R('#06040a',-4,-4,248,184);
  R('#1a0e08',20,16,200,148);R(G2,20,16,200,1);R(G2,20,163,200,1);R(G2,20,16,1,148);R(G2,219,16,1,148);
  var cs=16,ox=48,oy=42;
  mgTx('MAQUETE DOS CAIXÕES',120,30,'#e8c860','center',9);
  for(var y=0;y<SKL.H;y++)for(var x=0;x<SKL.W;x++){
    var px=ox+x*cs,py=oy+y*cs;
    if(skParede(x,y)){R('#14100e',px,py,cs,cs);R('#262830',px,py,cs,1);R('#262830',px,py,1,cs);R(G2,px+6,py+6,4,1);continue}
    R((x+y)%2?'#3a2a1e':'#33241a',px,py,cs,cs);
  }
  SKL.nichos.forEach(function(n){var px=ox+n[0]*cs,py=oy+n[1]*cs;R('#06040a',px+2,py+2,cs-4,cs-4);R(G2,px+2,py+2,cs-4,1);g.globalAlpha=.5;R(SG3,px+6,py+6,4,4);g.globalAlpha=1});
  c.cx.forEach(function(b){var px=ox+b[0]*cs,py=oy+b[1]*cs,on=SKL.nichos.some(function(n){return n[0]===b[0]&&n[1]===b[1]});
    R('#04040a',px+1,py+1,cs-2,cs-2);R(on?'#8a6a2a':'#5a3a24',px+2,py+2,cs-4,cs-4);R(on?G3:'#7a5232',px+2,py+2,cs-4,2);R(on?G1:G2,px+7,py+5,2,6);R(on?G1:G2,px+5,py+7,6,2)});
  var pp=c.p;R('#04040a',ox+pp[0]*cs+2,oy+pp[1]*cs+12,12,3);
  person(ox+pp[0]*cs+8,oy+pp[1]*cs+14,[],0,c.face==='u');
  mgTx('Setas: empurrar · F: desfazer · R: recomeçar · Ação: sair',120,170,'#8a8a8a','center',6);
  mgTx('Movimentos: '+c.mov,220,30,'#b8b8b8','right',7);
  if(c.fim){g.globalAlpha=Math.min(.7,c.fim);R('#000',-4,-4,248,184);g.globalAlpha=1;mgTx('Todos nos nichos.',120,96,'#e8c860','center',11)}
}
MINI.jogos.caix={act:caixAct,step:caixStep,draw:caixDraw};


// ---------- 2º ANDAR · F. Sala do Olho II (fim da dungeon) ----------
function t2Fade(meio,msg,fim){
  ui=true;
  var dv=document.createElement('div'),r=cv.getBoundingClientRect();
  dv.style.cssText='position:fixed;left:'+r.left+'px;top:'+r.top+'px;width:'+r.width+'px;height:'+r.height+'px;background:#000;opacity:0;transition:opacity .9s;z-index:99999;pointer-events:none';
  document.body.appendChild(dv);
  setTimeout(function(){dv.style.opacity='1'},30);
  if(msg)setTimeout(function(){say(msg,3)},400);
  setTimeout(function(){meio()},1100);
  setTimeout(function(){dv.style.opacity='0'},2300);
  setTimeout(function(){dv.remove();ui=false;if(fim)fim()},3300);
}
window.cheatFimDungeon2=function(){ // teste: dá a 2ª dungeon como concluída (libera a Excalibur na loja; a Torre II some)
  if(window.cheatFimDungeon1)cheatFimDungeon1();
  var d=D2();d.sel=2;d.fim2=1;d.pago2=2;d.selomaoDado=1;pack.selomao=Math.max(1,pack.selomao||0);
  say('Segunda dungeon concluída (teste). A Excalibur chegou à loja do Tem Tudo.',4);
};
var selT0=null;
ITEMS.selomao={n:'Selo da Mão',tip:'Um selo azul em forma de mão. Quente ao toque. Não tem preço: ninguém compraria isto.',tesouro:true}; // sem "v": não aparece em nenhum comprador
ICON.selomao={p:{o:'#0c1a4a',b:'#2a6aff',h:'#8ac0ff',w:'#e8f4ff'},m:['...oooo...','..obbbbo..','.obhhbbbo.','.obhwbbbo.','.obbbhbbo.','.obbhhhbo.','.obbbbbbo.','..obbbbo..','...oooo...','..........']};
function selHp(){var d=D2();return d.selhp===undefined?4:d.selhp}
function selAtivo(){var d=D2();return !!d.selo&&d.sel!==2}
function selAcerta(){
  var d=D2();if(!selAtivo())return;
  d.selhp=selHp()-1;combateFx(120,100,10,'#4a90ff');combateFx(120,100,5,'#bfe0ff');
  if(d.selhp>0)return;
  d.sel=2;d.fim2=1;if(!d.selomaoDado){d.selomaoDado=1;pack.selomao=(pack.selomao||0)+1}
  combateFx(120,100,40,'#3a7aff');combateFx(120,100,30,'#bfe0ff');combateFx(100,112,14,'#2a50c8');combateFx(140,112,14,'#2a50c8');
  lembrar('t2_selo','Sala do Olho II','Do centro do olho do chão subia um pedestal com uma bolinha azul. Quebrei o selo com o facão e o que sobrou foi o Selo da Mão, que não dá pra vender. O chão se abriu como uma pálpebra. O mendigo disse que quem fica não sai, mas não disse quem fica.');
  t2Fade(function(){
    var aw=(window.alcAluguel&&alcAluguel.acordar)?alcAluguel.acordar():null;
    if(aw){go(aw.cena,aw.x,aw.y);if(!aw.semCasa&&window.alcCarroParaCasa)d.carM=alcCarroParaCasa()}else go('resid',1178,146);
  },'O selo se parte. O chão se abre como uma pálpebra.',function(){
    if(!d.pago2){d.pago2=2;money+=30000;
      lembrar('t2_pago','Torre Ônix II','Saí da Torre com trezentos reais no bolso, em notas azuis, geladas. Não lembro de ninguém me pagando.');
      talk([['','Na palma da mão, o selo partido virou um selinho azul, em forma de mão. Quente. Não parece algo que alguém compraria.'],['','(Selo da Mão guardado)'],['','No bolso do casaco, três notas de cem, azuis, tão frias que doem.'],['Você','Ninguém me pagou. Ou alguém pagou, e eu não vi quem.'],['','(+R$ 300)']].concat(d.carM?[['',d.carM.trim()]]:[]))}
    else say('Acordei em casa, com o Selo da Mão na palma. O ar tem gosto de coisa viva.'+(d.carM||''),7)
  });
}
combateAlvo({sc:'t2f',r:13,x:function(){return 120},y:function(){return 104},on:selAtivo,hit:selAcerta});
function drawT2f(){
  var d=D2();
  tParede(48);tPiso(48);tLados();
  // olho no chão, enorme, que acompanha o jogador
  for(var q=9;q>=1;q--)pkDisc(q%2?'#1a0a0e':'#2e1218',120,112,q*14,Math.round(q*7));
  var dx=Math.max(-7,Math.min(7,Math.round((P.x-120)/12))),dy=Math.max(-3,Math.min(3,Math.round((P.y-112)/14)));
  pkDisc('#5a1018',120,112,32,16);pkDisc('#e8e0cc',120,112,28,14);pkDisc('#f4eee0',116,109,20,8);
  pkDisc('#b02838',120+dx,112+dy,13,7);pkDisc('#e0a020',120+dx,112+dy,9,5);pkDisc('#08060a',120+dx,112+dy,4,3);
  // selo azul: um pedestal de pedra sobe do centro do olho e uma bolinha azul surge flutuando em cima
  if(d.sel!==2&&d.selo){
    if(selT0===null)selT0=t;
    var k=Math.min(1,(t-selT0)/1.8),h=selHp(),p=.5+.5*Math.sin(t*4),ph=Math.round(9*k),ok=Math.max(0,(k-.5)*2);
    g.globalAlpha=(.25+.2*p)*k;pkDisc('#2a6aff',120,112,24,12);g.globalAlpha=1;
    pkDisc('#0c1a4a',120,112,Math.round(12*k)+1,Math.round(6*k)+1);
    pkDisc('#2a303a',120,112,10,5);pkDisc('#4a5260',120,111,8,4);
    R('#3a4250',116,112-ph,8,ph);R('#5a6474',116,112-ph,2,ph);R('#1e2430',122,112-ph,2,ph);
    R('#8a96a8',114,110-ph,12,1);R('#6a7686',114,111-ph,12,1);
    if(k>=1){R('#4a90ff',119,106,2,3);R('#bfe0ff',119,106,2,1)}
    var oy=Math.round(112-ph-3-ok*6+Math.sin(t*3)*1.6),rr=Math.round(5*ok);
    if(rr>0){
      g.globalAlpha=.2+.2*p;pkDisc('#2a6aff',120,oy,rr+4,rr+4);g.globalAlpha=1;
      pkDisc('#0c1a4a',120,oy,rr+1,rr+1);pkDisc('#2a6aff',120,oy,rr,rr);pkDisc('#6aa8ff',119,oy-1,Math.max(1,rr-2),Math.max(1,rr-2));R('#e8f4ff',118,oy-3,2,2);
      for(var q=0;q<4;q++){var a=t*2+q*1.57;R(q%2?'#bfe0ff':'#4a90ff',Math.round(120+Math.cos(a)*(rr+5)),Math.round(oy+Math.sin(a)*(rr+2)),1,1)}
      for(var c2=0;c2<4-h;c2++){R('#02060a',117+c2*2,oy-3+c2,1,3);R('#02060a',118+c2,oy+c2,3,1)}
    }
  }else if(d.sel===2){for(var i=0;i<7;i++)R(i%2?'#2a50c8':'#8ac0ff',104+i*5,110+(i*7)%7,2,1)}
  // parede do fundo: relevo de olho fechado
  R('#0a0b0e',96,6,48,38);R('#14171c',98,8,44,34);pkDisc('#3a1018',120,24,18,9);pkDisc('#1a0a0e',120,24,15,7);R('#2a303a',102,22,36,2);
  // os dois, lado a lado, de frente
  var by=78,mx=104,ax=138;
  g.globalAlpha=.35;R('#0a0a10',mx-6,by+1,12,3);R('#0a0a10',ax-9,by+1,18,3);g.globalAlpha=1;
  // mendigo (gorro azul, saco)
  R('#5a4a38',mx+6,by-9,6,8);R('#7a6a50',mx+6,by-9,6,1);R('#3e3226',mx+8,by-8,1,5);
  person(mx,by,{s:'#c9a07a',b:'#5a4a3a',h:'#3a3a40',l:'#3a3a48',fixo:1},0,false);
  R('#2a3a5a',mx-4,by-15,8,4);R('#3a4c70',mx-4,by-15,8,1);R('#1e2a44',mx-4,by-12,8,1);
  // açougueiro (grande, do porte do padre): avental sujo, touca, braços grossos
  var x=ax,b=by+2;
  R('#4a3a34',x-6,b-5,5,4);R('#4a3a34',x+1,b-5,5,4);R('#2a1a14',x-7,b-2,6,4);R('#2a1a14',x+1,b-2,6,4);R('#14100c',x-7,b+1,6,1);R('#14100c',x+1,b+1,6,1);
  R('#d8d2c0',x-8,b-14,16,10);R('#a8a290',x-8,b-14,1,10);R('#a8a290',x+7,b-14,1,10);R('#f0ead8',x-6,b-14,12,1);
  R(SG,x-6,b-11,5,4);R(SG2,x-5,b-10,3,2);R(SG3,x+1,b-8,3,2);R(SG,x+3,b-12,2,3);R(SG,x-3,b-5,6,1);
  R('#2a1a14',x-8,b-7,16,1);
  R('#b0805e',x-12,b-13,4,8);R('#b0805e',x+8,b-13,4,8);R('#8a5e44',x-12,b-13,1,8);R('#8a5e44',x+11,b-13,1,8);
  R('#d8d2c0',x-12,b-14,4,3);R('#d8d2c0',x+8,b-14,4,3);R('#c89a78',x-12,b-5,4,3);R('#c89a78',x+8,b-5,4,3);
  R('#c89a78',x-4,b-21,8,8);R('#e0b894',x-3,b-21,3,2);R('#a07a5a',x-4,b-14,8,1);
  R('#14110e',x-3,b-18,2,1);R('#14110e',x+1,b-18,2,1);R('#3a2a20',x-3,b-16,6,2);
  R('#e8e0cc',x-5,b-25,10,4);R('#f4eee0',x-4,b-25,8,1);R('#c0b8a0',x-5,b-22,10,1);
  tVela(36,70);tVela(206,70);tSangue(60,48,6,.8);tSangue(180,48,8,.8);
  // escada de volta
  for(var j=0;j<4;j++)R('#0e0c10',104+j*3,148,32-j*6,4);
  R('#04040a',100,150,40,26);R(OSSO,104,152,32,1);R(OSSO,106,156,28,1);R(OSSO,108,160,24,1);
  tPenumbra(.5);
}
SC.t2f={w:240,x0:10,x1:230,y0:56,y1:156,sol:[[86,46,68,34]]};
var MEND2=[
  [['Mendigo?','Você chegou. Eu sabia que chegava. Só não sabia de qual lado.'],['Você','Você de novo? Como veio parar aqui em cima? Você estava no subsolo da Torre do centro.'],['Mendigo?','Eu nunca saí do lugar. A Torre é uma só. Só mudou de rua para você acreditar que eram duas.'],['Você','Mas aquela era embaixo. Esta é em cima.'],['Mendigo?','Da outra vez você desceu. Desta vez você subiu. Para mim é a mesma sala, vista de lados diferentes.'],['Você','E ele? Quem é o homem do avental?'],['Mendigo?','Ele diz que é o açougueiro. Eu o chamei de outras coisas, em outros dias. Ele não corrigiu nenhuma.'],['Você','Como eu saio daqui?'],['Mendigo?','O olho no chão está trancado por dentro. Daqui a pouco um selo azul vai aparecer no meio dele.'],['Você','Um selo para quê?'],['Mendigo?','Ele liga uma coisa. Ninguém sabe dizer o quê. Quem sabia já foi ligado.']],
  [['Mendigo?','Faça o que quiser com ele. Eu só avisei que ia aparecer.'],['Você','E você? Fica aqui?'],['Mendigo?','Eu nunca saí. Não é questão de ficar.']]
];
var MEND2R=[
  [['Mendigo?','O selo liga uma coisa. Ninguém sabe dizer o quê.']],
  [['Mendigo?','Subir ou descer, a Torre continua no mesmo lugar. Quem muda é você.']],
  [['Você','Você vem comigo?'],['Mendigo?','Eu não saio do lugar. Já disse.']]
];
var ACOU2=[['Açougueiro','Cada coisa no seu lugar. O fígado, a língua, o olho, o coração. E agora o senhor.'],['Você','Eu?'],['Açougueiro','Cresceu bem. Quase não precisei cortar.'],['Você','Cortar o quê?'],['Açougueiro','A mão gostava do senhor. Só que gostava como se gosta de comida.'],['Você','Você sabe o que é este lugar?'],['Açougueiro','Um açougue. Só que a carne aqui é o tempo.'],['Você','Eu nunca estive aqui antes.'],['Açougueiro','Então por que o facão conhece o seu braço?']];
var ACOU2R=[
  [['Açougueiro','Cada coisa no seu lugar.']],
  [['Açougueiro','O olho vê de baixo. É por isso que o corte nunca erra.']],
  [['Você','O que você é?'],['Açougueiro','Depende de quem está contando. Hoje, o açougueiro.']]
];
OBS.t2f=[
  {x:104,y:88,my:-26,r:15,f:function(){
    var d=D2();d.mendV=(d.mendV||0)+1;
    if(d.mendV===1){
      lembrar('t2_mend','Sala do Olho II','No topo da Torre II o mendigo estava de pé, lado a lado com o açougueiro. Disse que a Torre é uma só e que ele nunca saiu do lugar: da outra vez eu desci, desta vez subi. E que um selo azul vai aparecer no olho do chão, ligando uma coisa que ninguém sabe dizer.');
      talk(MEND2[0],function(){
        d.selo=1;if(d.selhp===undefined)d.selhp=4;
        talk([['','No meio do olho do chão, uma luz azul acende em forma de selo. Pulsa devagar, como uma pálpebra tentando abrir.']],function(){talk(MEND2[1])});
      });
    }else talk(MEND2R[(d.mendV-2)%MEND2R.length]);
  }},
  {x:138,y:88,my:-30,r:16,f:function(){
    var d=D2();d.acouV=(d.acouV||0)+1;
    if(d.acouV===1){
      lembrar('t2_acou','Sala do Olho II','O açougueiro estava de frente para mim, ao lado do mendigo. Falou do fígado, da língua, do olho e do coração como se eu fosse a próxima peça. E perguntou por que o facão conhece o meu braço.');
      talk(ACOU2);
    }else talk(ACOU2R[(d.acouV-2)%ACOU2R.length]);
  }},
  {x:120,y:160,my:-20,r:18,f:function(){go('t2m',120,82)}}
];


// ---------- porta de vidro da Torre II: examinar a fechadura ----------
function fechDraw(){
  g.setTransform(1,0,0,1,0,0);VX0=-4;VX1=246;VY0=-4;VY1=180;
  var T=typeof t==='number'?t:0,p=.5+.5*Math.sin(T*2.2);
  R('#06080c',-4,-4,248,184);
  // painel de vidro escuro com reflexos
  R('#0e141c',20,10,200,156);R('#1a2430',20,10,200,1);R('#1a2430',20,10,1,156);R('#050709',20,165,200,1);R('#050709',219,10,1,156);
  g.globalAlpha=.07;for(var i=0;i<5;i++)R('#9ac0e0',34+i*34,10,10,156);g.globalAlpha=1;
  R('#2a3a4a',48,10,1,156);R('#2a3a4a',190,10,1,156);
  // placa de latão
  R('#0a0806',78,22,84,120);R(G2,79,23,82,118);R(G1,80,24,80,116);R(G3,80,24,80,2);R('#a07e30',80,138,80,2);
  R(G2,84,28,2,2);R(G2,154,28,2,2);R(G2,84,134,2,2);R(G2,154,134,2,2);
  R('#3a2a10',82,36,76,1);
  // anel de contas (encaixes do terço)
  var cx=120,cy=70,rx=26,ry=22,n=10,enc=mg&&mg.st==='enc',e=enc?mg.e:0,nB=enc?Math.min(10,Math.floor(e/.2)):0,nM=enc&&e>2.2,nC=enc&&e>2.7;
  R('#5a4310',cx-rx-5,cy-ry-5,rx*2+10,1);
  for(var k=0;k<n;k++){var a=k/n*Math.PI*2-Math.PI/2,bx=Math.round(cx+Math.cos(a)*rx),by=Math.round(cy+Math.sin(a)*ry);
    R('#2a1e08',bx-3,by-3,7,7);
    if(k<nB){R('#f4f0e8',bx-2,by-2,5,5);R('#ffffff',bx-2,by-2,2,2);R('#b8b2a4',bx-2,by+2,5,1)}
    else{R('#120c04',bx-2,by-2,5,5);R('#6a5018',bx-2,by+2,5,1)}
    R('#e8c860',bx-3,by-3,2,1)}
  // sulco ligando as contas
  for(var k2=0;k2<60;k2++){var a2=k2/60*Math.PI*2,gx=Math.round(cx+Math.cos(a2)*rx),gy=Math.round(cy+Math.sin(a2)*ry);R(enc&&k2<nB*6?'#f4f0e8':'#4a3610',gx,gy,1,1)}
  // medalha e cruz do terço: sulco vertical + braços
  R('#2a1e08',cx-3,cy+ry+6,7,7);R(nM?'#f4f0e8':'#120c04',cx-2,cy+ry+7,5,5);
  R('#2a1e08',cx-2,cy+ry+14,5,22);R(nC?'#f4f0e8':'#120c04',cx-1,cy+ry+15,3,20);
  R('#2a1e08',cx-8,cy+ry+20,17,5);R(nC?'#f4f0e8':'#120c04',cx-7,cy+ry+21,15,3);
  // brilho fraco que pulsa dentro do encaixe, como se esperasse
  if(!enc){g.globalAlpha=.12+.12*p;R('#e8c860',cx-1,cy+ry+15,3,20);R('#e8c860',cx-7,cy+ry+21,15,3);g.globalAlpha=1}
  if(enc&&NT.padMorto){ // o terço veio com sangue: manchas aparecem nas contas e escorrem pela placa
    var kk=Math.min(1,e/3.2);
    for(var q=0;q<n;q++){if(q/n>kk)break;var qa=q/n*Math.PI*2-Math.PI/2,qx=Math.round(cx+Math.cos(qa)*rx),qy=Math.round(cy+Math.sin(qa)*ry),ln=Math.round(6+((q*7)%5)*5*kk);
      R('#7a1420',qx-2,qy-1,5,4);R('#a82030',qx-1,qy,2,2);R('#7a1420',qx,qy+3,2,ln);R('#5a0c14',qx,qy+3+ln,2,2)}
    if(nM){R('#7a1420',cx-3,cy+ry+7,7,6);R('#a82030',cx-1,cy+ry+8,3,3)}
    if(nC){R('#7a1420',cx-2,cy+ry+15,5,24);R('#7a1420',cx-8,cy+ry+20,17,5);R('#5a0c14',cx-1,cy+ry+39,3,6)}
  }
  if(nC&&e<3.4){g.globalAlpha=.5*(3.4-e)/.7;R('#fff8e0',80,24,80,116);g.globalAlpha=1}
  // plaquinha
  R('#0a0806',62,150,116,10);R(G1,63,151,114,8);R('#3a2a10',64,152,112,6);
  mgTx(enc?'O SINAL FOI ACEITO':'ENTRADA SOMENTE COM O SINAL',120,156,G3,'center',5);
  mgTx('FECHADURA',120,16,'#9ab0c8','center',8);
  mgTx(enc?'...':(pack.tercoB>0?'Ação: encaixar o terço':'Ação: voltar'),120,172,pack.tercoB>0&&!enc?G3:'#8a8a8a','center',6);
}
function fechAct(){
  if(mg.st==='enc')return;
  if(pack.tercoB>0){mg.st='enc';mg.e=0;if(window.alcSom)alcSom.tocar('encaixe');return} // encaixa o terço branco: as contas preenchem os buracos
  mg={on:false};mgLimpa();limpaT();say('O sinal. Onde foi que eu já ouvi isso?',4);
}
function fechStep(dt){
  mg.t+=dt;
  if(mg.st==='enc'){
    mg.e+=dt;
    if(mg.e>3.4){
      var d=NT.dun||(NT.dun={v:{}});d.t2abre=1;
      lembrar('sub_t2c','Área residencial','Encaixei o terço branco do padre na fechadura da segunda Torre Ônix e a porta cedeu. Agora ela abre para mim.');
      mg={on:false};mgLimpa();limpaT();go('t2r',128,148);
      if(NT.padMorto&&!NT.t2Parab){NT.t2Parab=1;
        lembrar('t2_sangue','Torre Ônix II','O terço branco sangrou na fechadura. A recepcionista me parabenizou pelo sacrifício do padre. Disse que Ele gosta.');
        talk([['','(Manchas de sangue escorreram pela placa de latão quando o terço encaixou.)'],['Recepcionista','Meus parabéns pelo sacrifício, senhor.'],['Recepcionista','Foi um ato de extrema coragem.'],['Recepcionista','Ele gosta.']])}
    }
  }
}
MINI.jogos.fech={act:fechAct,step:fechStep,draw:fechDraw};
function fechIniciar(){
  if(P.dead||mg.on)return;
  mg={on:true,ext:true,tipo:'fech',st:'task',t:0,pv:{}};limpaT();
  if(!NT.portaEx){NT.portaEx=1;lembrar('t2_fech','Torre Ônix II','A fechadura da porta da segunda Torre tem um encaixe em forma de terço: um anel de contas e uma cruz. Talvez o padre saiba falar do sinal.')}
  if(pack.tercoB>0)setTimeout(fechBotoes,30); // com o terço na mochila, a tela da fechadura ganha o botão "Encaixar terço"
}
function fechBotoes(){
  if(!mg.on||mg.tipo!=='fech'||mg.st==='enc')return;
  abreT({html:function(){
    return '<div class="it"><b>Fechadura</b><span>O encaixe tem a forma exata do terço branco. O terço continua seu depois.</span></div>'+
      '<div class="it"><button class="b" data-j="trq_enc">Encaixar terço</button><button class="b" data-j="trq_vol">Voltar</button></div>';
  },click:function(k){
    bagOpen=false;ui=false;SPT=null;$('bag').hidden=true;$('mm').hidden=true; // toggleBag não fecha o painel durante um minigame, então fecha à mão
    if(k==='enc'){if(mg.on&&mg.tipo==='fech')fechAct()}
    else if(k==='vol'){mg={on:false};mgLimpa();limpaT()}
  }});
}
window.t2PortaExame=function(){
  abreT({html:function(){
    return '<div class="it"><b>Porta de vidro</b><span>Trancada. O saguão, lá dentro, está escuro e vazio. Ao lado, uma plaquinha dourada: "ENTRADA SOMENTE COM O SINAL."</span></div>'+
      '<div class="it"><button class="b" data-j="trq_ex">Examinar porta</button><button class="b" data-j="trq_sai">Deixar</button></div>';
  },click:function(k){
    fechaT();
    if(k==='ex')setTimeout(fechIniciar,30);
  }});
};

// ---------- sussurros, entradas, registro ----------
var SUSS2=['(Atrás da parede, algo arrasta uma corrente bem devagar.)','(Um gotejar que não vem de lugar nenhum.)','(A pedra respira. Eu juro que respira.)','(Alguém assobia, longe, uma música de açougue.)','(As velas encolhem todas ao mesmo tempo, depois voltam.)','(Um sussurro: "...no lugar...")'];
var sussT2=30;
var upT2=update;
update=function(dt){
  upT2.apply(this,arguments);
  if(sc==='t2m')maoStep(dt);
  if(typeof sc!=='string'||sc.slice(0,2)!=='t2'||sc==='t2r')return;
  if(dlg||cut.on||bagOpen||mg.on)return;
  sussT2-=dt;
  if(sussT2<=0){sussT2=36+Math.random()*30;say(SUSS2[Math.floor(Math.random()*SUSS2.length)],4)}
};
function quandoT(cena,fn,tries){
  tries=tries===undefined?20:tries;
  setTimeout(function(){
    if(sc!==cena)return;
    if(dlg||bagOpen||cut.on||anim){if(tries>0)quandoT(cena,fn,tries-1);return}
    fn();
  },500);
}
var goT2=go;
go=function(s,x,y){
  var r=goT2.apply(this,arguments);
  if(typeof s==='string'&&s.slice(0,2)==='t2'&&sc===s&&s!=='t2r'){
    sussT2=26+Math.random()*10;
    if(s==='t2e')t2eInimigo();
    if(s==='t2m')maoReset();
    var d=D2();d.vis=d.vis||{};
    if(!d.vis[s]){
      d.vis[s]=1;
      var F={t2a:[['Você','Sem janelas. As paredes são de ônix polido e o ar tem gosto de ferro.'],['Você','Na parede do fundo, nove crânios me encaram. Quatro têm os olhos acesos.']],
        t2b:[['Você','Ganchos de ouro pendem do teto. Alguns têm peças penduradas, outros estão vazios.'],['Você','Uma bancada de açougueiro no meio. Limpa demais.']],
        t2c:[['Você','Um coração gigante pulsa na parede. Veias grossas correm da carne para a pedra.']],
        t2m:[['Você','O 2º andar. A pedra aqui é mais escura e tem pele por cima.'],['Você','No fundo, uma mão gigante com um olho no meio da palma. Ela me viu antes de eu vê-la.']],
        t2w:[['Você','Nichos na parede, de ponta a ponta. Cada um do tamanho certo para um caixão.']],
        t2e:[['Você','Silêncio. Uma sala com uma coisa só, no meio, que brilha.']],
        t2f:[['Você','Mais um olho no chão, enorme. Este é vermelho, e me acompanha onde eu piso.'],['Você','Dois homens, lado a lado, de frente para mim. Não se mexem. Parecem esperar há muito tempo.']]}[s];
      if(F)quandoT(s,function(){talk(F)});
    }
  }
  return r;
};
window.T2DBG={selAcerta:selAcerta,selAtivo:selAtivo,MAO:MAO,maoStep:maoStep,maoReset:maoReset,D2:D2,tog:tog,veiaFluxo:veiaFluxo,ganchosOk:ganchosOk,CERTO:CERTO,SKL:SKL,elevOn:elevOn,painelS1:painelS1,painelGanchos:painelGanchos,painelVeias:painelVeias,caixIniciar:caixIniciar,maskV:maskV,VEIAS:VEIAS,rot:rot};
window.SUBDRAW=window.SUBDRAW||{};
Object.assign(window.SUBDRAW,{t2r:drawT2r,t2a:drawT2a,t2b:drawT2b,t2c:drawT2c,t2m:drawT2m,t2w:drawT2w,t2e:drawT2e,t2f:drawT2f});
// a luta da mão está em andamento (as portas da sala ficam trancadas)
window.bossT2=function(){return sc==='t2m'&&D2().boss===1&&MAO.st!=='morta'&&MAO.st!=='morrendo'};
})();
