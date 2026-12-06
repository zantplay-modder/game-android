// AURUM por dentro: visual mais detalhado (veludo, ouro, mármore, bar de fundo iluminado, lustres de cristal, espelhos, plantas e mesas postas).
// SÓ VISUAL: as colisões (SC.aurum), as interações, as falas e as posições do maître e dos clientes continuam as de centro.js.
// Se este arquivo for removido ou der erro, o jogo usa o desenho antigo do centro.js.
(function(){
'use strict';
if(typeof SC==='undefined'||!SC.aurum||typeof window.drawAurumInt!=='function'||typeof person!=='function')return;
var antigo=window.drawAurumInt;
// mesmos clientes (posição e roupa) de centro.js
var PAT=[
  {x:26,y:92,pal:{h:'#d9cfc0',s:'#e0c0a0',b:'#5a1428',l:'#1a1a22'}},
  {x:26,y:126,pal:{h:'#1a1218',s:'#c9a07a',b:'#1a2a4a',l:'#14141a'}},
  {x:190,y:122,back:1,pal:{h:'#6a5a4a',s:'#d9b08a',b:'#2f5a44',l:'#1a1a22'}},
  {x:190,y:154,back:1,pal:{h:'#2a2018',s:'#d9b08a',b:'#8a6a2a',l:'#1a1a22'}},
  {x:50,y:154,back:1,pal:{h:'#3a1a10',s:'#a8805a',b:'#6a2a4a',l:'#14141a'}},
  {x:214,y:92,pal:{h:'#8a8a92',s:'#d9b08a',b:'#1a1a1a',l:'#14141a'}},
  {x:214,y:126,pal:{h:'#6a2a1a',s:'#e0c0a0',b:'#a8a090',l:'#1a1a22'}}
];
var OURO='#c9a050',OURO2='#8a6a2a',OURO3='#f0d070';
function ga(a){g.globalAlpha=a}
function sh(x,y,w,h){ga(.35);R('#050308',x,y,w,h);ga(1)}
function brilho(cx,cy,r,a){ // halo macio em forma de losango (sem caixa retangular visível)
  var k;for(k=r;k>0;k-=3){ga(a);R('#ffe0a0',cx-k,cy-Math.ceil(k/3),k*2,Math.ceil(k/3)*2+1);R('#ffe0a0',cx-Math.ceil(k/3),cy-k,Math.ceil(k/3)*2+1,k*2)}ga(1)}

// ---- garrafas da estante (yb = linha de baixo) ----
var VID=[['#2a5a3a','#1a3a24'],['#7a1f2c','#4a1018'],['#b87a2a','#7a4a14'],['#d8d4c8','#a8a498'],['#3a4a7a','#222e52'],['#1a1a1a','#0a0a0a']];
function garrafa(x,yb,k,c){
  var cor=VID[c][0],esc=VID[c][1];
  if(k===0){ // vinho: gargalo fino, rótulo creme
    R(esc,x,yb-5,3,5);R(cor,x,yb-5,2,5);R(esc,x+1,yb-8,1,3);R(OURO,x+1,yb-9,1,1);R('#e8e0d0',x,yb-3,3,2);R('#ffffff40',x,yb-5,1,3)}
  else if(k===1){ // decanter largo com rolha
    R(esc,x,yb-4,5,4);R(cor,x,yb-4,4,4);R(esc,x+1,yb-6,3,2);R(cor,x+2,yb-7,1,1);R('#f0e8d8',x+2,yb-8,1,1);R('#ffffff50',x,yb-4,1,3)}
  else if(k===2){ // uísque baixinho, tampa preta e rótulo dourado
    R(esc,x,yb-5,4,5);R(cor,x,yb-5,3,5);R('#14141a',x+1,yb-7,2,2);R(OURO,x,yb-3,4,1);R('#ffffff40',x,yb-5,1,3)}
  else if(k===3){ // champanhe com gargalo dourado
    R(esc,x,yb-6,3,6);R(cor,x,yb-6,2,6);R(OURO,x,yb-9,3,3);R(OURO3,x,yb-9,3,1);R('#ffffff50',x,yb-5,1,3)}
  else { // licor alto e estreito
    R(esc,x,yb-8,3,8);R(cor,x,yb-8,2,8);R('#14141a',x+1,yb-10,1,2);R('#f0e8d8',x,yb-5,3,1);R('#ffffff40',x,yb-7,1,4)}
}
// ---- cálice/taça ----
function taca(x,y,c){R('#c8d8e0',x,y,3,1);R('#c8d8e040',x,y+1,3,1);R(c||'#e8c870',x+1,y+1,1,1);R('#c8d8e0',x+1,y+2,1,2);R('#c8d8e0',x,y+4,3,1)}
function vela(x,y,T,dx){
  R(OURO2,x-1,y+3,4,1);R(OURO,x,y+2,2,2);R('#f0e8d8',x,y-1,2,3);
  var f=Math.sin(T*9+dx)>-.3?2:1;R('#ffd070',x,y-1-f,2,f);R('#fff2b0',x,y-1-f,1,1);
  brilho(x+1,y-1,7,.05);
}
// ---- planta de canto ----
function planta(px){
  sh(px,67,14,3);
  R('#3a2014',px+1,61,12,7);R('#6a3a28',px+1,61,12,6);R('#8a5a3a',px,59,14,3);R('#a8784a',px,59,14,1);R(OURO,px+1,64,12,1);R('#4a2418',px+9,61,3,6);
  R('#2a1a10',px+2,59,10,1);
  R('#3a5a22',px+6,40,2,19);R('#4a7a2c',px+6,40,1,19);
  var fr=[[-9,44,9],[-11,49,11],[-8,54,8],[2,43,9],[3,48,11],[2,53,9],[-5,40,6],[1,39,6]];
  fr.forEach(function(f,i){var x0=px+7+f[0],w=f[2];R(i%2?'#2f7a3c':'#256830',x0,f[1],w,2);R('#3f9a4c',x0+(f[0]<0?0:1),f[1],w-2,1);R('#1a4a22',x0,f[1]+2,w,1)});
  R('#3f9a4c',px+4,38,2,2);R('#3f9a4c',px+8,37,2,2);
}
// ---- espelho dourado ----
function espelho(x,y,T,sd){
  R('#3a2a10',x-1,y-1,28,26);R(OURO2,x,y,26,24);R(OURO,x+1,y+1,24,22);R(OURO2,x+2,y+2,22,20);R('#1a1218',x+3,y+3,20,18);
  R('#2a3a44',x+3,y+3,20,18);R('#34464e',x+3,y+12,20,9);R('#1e2c34',x+3,y+3,20,3);
  R('#ffffff14',x+5,y+4,5,16);
  var sx=x+4+((T*5+sd)%14);R('#ffffff1c',sx,y+4,2,16);
  R('#ffd890',x+8,y+7,1,1);R('#ffd890',x+15,y+6,1,1);R('#ffd890',x+12,y+9,1,1); // reflexo das velas
  R(OURO3,x,y,3,1);R(OURO3,x,y,1,3);R(OURO3,x+23,y,3,1);R(OURO3,x+25,y,1,3);R(OURO3,x,y+23,3,1);R(OURO3,x,y+21,1,3);R(OURO3,x+23,y+23,3,1);R(OURO3,x+25,y+21,1,3);
  R(OURO,x+9,y-3,8,3);R(OURO3,x+12,y-4,2,1);R(OURO2,x+10,y-2,6,1);
}
// ---- arandela de parede ----
function arandela(x,y,T){
  R(OURO2,x+1,y+4,4,3);R(OURO,x+2,y+3,2,4);R('#14110e',x,y+7,6,1);
  R('#f0e0b0',x+1,y,4,4);R('#fff8d8',x+2,y+1,2,2);
  brilho(x+3,y+3,9,.05);
}
// ---- lustre de cristal ----
function lustre(lx,T,sd){
  R(OURO,lx,0,1,6);
  R(OURO2,lx-7,6,15,1);R(OURO,lx-7,7,15,1);R(OURO3,lx-3,5,7,1);
  R(OURO,lx-8,8,3,2);R(OURO,lx+6,8,3,2);R(OURO,lx-1,8,3,3);
  [lx-7,lx,lx+7].forEach(function(cx,i){
    R('#f0e8d8',cx,3+(i===1?4:2),1,3);
    var f=Math.sin(T*8+sd+i*2)>-.2;R(f?'#ffd070':'#c89030',cx,2+(i===1?4:2),1,1);
  });
  for(var d=-6;d<=6;d+=3){var c=(d+sd)%2?'#d8f0ff':'#b8d8f0';R(c,lx+d,10+(Math.abs(d)>3?0:1),1,2+(Math.abs(d)<2?2:0));if(Math.sin(T*3+d+sd)>.93)R('#ffffff',lx+d,10,1,1)}
  R('#d8f0ff',lx-1,12,3,1);R('#b8d8f0',lx,13,1,2);
  brilho(lx,16,18,.045);
}
function banqueta(bx){
  sh(bx-1,103,10,2);
  R('#5a1020',bx,92,8,4);R('#8a1c2c',bx,92,8,3);R('#b02838',bx,92,8,1);R('#c9a050',bx,95,8,1);
  R(OURO2,bx+3,96,2,7);R(OURO,bx+3,96,1,7);R(OURO,bx+1,102,6,1);R(OURO2,bx+1,103,6,1);R(OURO,bx+2,99,4,1);
}
function mesa(x,y,w,T,big,sd){
  sh(x-1,y+10,w+2,3);
  R('#050308',x-1,y-1,w+2,13);
  R('#e8e4da',x,y,w,5);R('#fffaf0',x,y,w,1);R('#d8d2c4',x+1,y+5,w-2,6);R('#b8b2a4',x+1,y+5,1,6);R('#b8b2a4',x+w-2,y+5,1,6);
  for(var i=x+2;i<x+w-3;i+=4)R(OURO,i,y+10,3,1);
  R(OURO2,x+1,y+5,w-2,1);
  if(big){
    // balde de gelo com champanhe, taças, velas nas pontas e cesta de pães
    R('#a8acb4',x+10,y-1,8,5);R('#d8dce4',x+10,y-1,8,1);R('#6a6e76',x+10,y+3,8,1);R(OURO3,x+13,y-6,2,5);R(OURO,x+13,y-7,2,2);R('#e8f4ff',x+11,y-2,2,1);R('#ffffff',x+16,y-1,1,1);
    taca(x+22,y-2,'#f0e0a0');taca(x+27,y-2,'#f0e0a0');taca(x+32,y-2,'#f0e0a0');
    vela(x+4,y-2,T,sd);vela(x+w-6,y-2,T,sd+3);
    R('#a8784a',x+36,y,8,3);R('#c8985a',x+37,y-1,6,2);R('#e8c890',x+38,y-1,2,1);
  }else{
    vela(x+w/2-1,y-1,T,sd);
    taca(x+4,y-2,'#a8323e');taca(x+w-8,y-2,'#e8c870');
    R('#f0ece4',x+w/2-6,y+1,3,2);R('#f0ece4',x+w/2+4,y+1,3,2);
    R('#a8323e',x+w/2+9,y-1,1,1);
  }
}

function desenha(){
  var T=typeof t==='number'?t:0,x,y,i,q;
  // ---------- piso de mármore preto e grafite, polido, com veios e brilho ----------
  for(y=0;y<176;y+=16)for(x=0;x<240;x+=16){
    var w=(x+y)/16%2,r=rhs(x+7,y+3);
    R(w?'#16161c':'#2a2a32',x,y,16,16);R('#ffffff08',x,y,16,1);R('#00000040',x,y+15,16,1);R('#00000030',x+15,y,1,16);
    if(r>.78){R(w?'#222230':'#363642',x+3,y+4,7,1);R(w?'#222230':'#363642',x+8,y+5,5,1);R(w?'#222230':'#363642',x+5,y+10,6,1)}
    else if(r<.1){R('#00000030',x+2,y+8,5,2)}
  }
  // reflexo dos lustres no piso polido
  // ---------- tapete vinho até o balcão ----------
  R('#2a0810',107,80,26,72);R(OURO2,108,80,24,72);R('#4a0e1c',109,80,22,72);R(OURO,111,80,1,72);R(OURO,128,80,1,72);R(OURO,109,80,22,1);
  for(y=88;y<148;y+=12){R(OURO,118,y,4,4);R('#4a0e1c',119,y+1,2,2);R(OURO2,115,y+2,1,1);R(OURO2,124,y+2,1,1)}
  for(y=80;y<152;y+=4){R(OURO2,106,y,1,2);R(OURO2,133,y,1,2)}
  // ---------- parede de veludo, moldura dourada e almofadados ----------
  R('#3a0e1a',0,0,240,52);
  for(x=0;x<240;x+=8){R('#4a1424',x,0,4,52);R('#2e0a14',x+5,0,1,52)}
  for(y=2;y<34;y+=10)for(x=2;x<240;x+=16){R('#561a2c',x+(y%20?8:0),y+2,3,3);R('#561a2c',x+1+(y%20?8:0),y+1,1,5)}
  R(OURO,0,34,240,1);R(OURO2,0,35,240,1);R('#1a0a0e',0,36,240,1);
  // almofadados da parte de baixo da parede (boiserie)
  R('#240810',0,37,240,15);
  for(x=2;x<240;x+=36){R(OURO2,x,38,34,13);R('#340c16',x+1,39,32,11);R('#4a1424',x+1,39,32,1);R(OURO3,x+1,39,2,1);R(OURO3,x+31,39,2,1)}
  R(OURO,0,50,240,2);R('#1a0a0e',0,52,240,3);R('#c9a05060',0,52,240,1);
  // ---------- estante do bar de fundo, iluminada, com três prateleiras ----------
  R('#050308',43,7,154,29);R('#1a1218',44,8,152,27);R(OURO2,43,7,154,1);R(OURO,43,7,154,1);
  for(i=44;i<196;i+=10){R('#ffffff06',i,8,2,26)}
  var YB=[16,25,34];
  for(var s=0;s<3;s++){
    var yb=YB[s];
    ga(.07);R('#ffd890',45,yb-8,150,8);ga(1);
    for(i=0;i<25;i++){var rr=rhs(i*3+s,s*5+2);garrafa(47+i*6,yb,Math.floor(rr*5),Math.floor(rhs(i,s+9)*6))}
    R(OURO,44,yb,152,1);R('#3a2a10',44,yb+1,152,1);
    if(s<2){ga(.35);R('#000008',44,yb+2,152,1);ga(1)}
  }
  R(OURO,43,35,154,1);R('#050308',43,36,154,1);
  // taças penduradas de cabeça para baixo debaixo do balcão de fundo
  for(i=0;i<22;i++){var tx=54+i*6;R('#8a6a2a',tx,36,1,1);R('#c8d8e0',tx-1,37,3,1);R('#c8d8e060',tx,38,1,3);R('#c8d8e0',tx,41,1,1)}
  // ---------- espelhos, arandelas e lustres ----------
  espelho(8,8,T,0);espelho(206,8,T,7);
  arandela(37,19,T);arandela(197,19,T);
  lustre(70,T,0);lustre(120,T,3);lustre(170,T,6);
  // ---------- balcão preto laqueado, com frisos de ouro ----------
  sh(34,77,172,4);
  R('#050308',35,61,170,16);
  R('#16161c',36,62,168,4);R('#2a2a36',36,62,168,1);ga(.12);R('#ffffff',44,63,60,1);R('#ffffff',150,63,30,1);ga(1);
  R(OURO,36,66,168,1);R(OURO3,36,66,168,0+1);R('#8a6a2a60',36,66,168,1);R(OURO,36,66,168,1);
  R('#0e0e12',36,67,168,9);
  for(x=40;x<200;x+=8){R(OURO2,x,68,1,7);R('#1c1c24',x+1,68,3,7);R('#ffffff0c',x+1,68,1,7)}
  R(OURO2,36,75,168,1);R(OURO,36,76,168,0+1);R('#050308',36,76,168,1);
  R(OURO,38,78,164,1);R(OURO2,38,79,164,1);for(x=40;x<202;x+=40){R(OURO,x,77,1,3)}
  // objetos em cima do balcão (longe do caderno do Otávio, à esquerda)
  // balde de gelo com champanhe
  R('#a8acb4',80,56,10,6);R('#d8dce4',80,56,10,1);R('#6a6e76',80,61,10,1);R('#6a6e76',80,56,1,6);
  R('#1a3a24',84,50,3,6);R(OURO,84,48,3,3);R(OURO3,84,48,3,1);R('#e8f4ff',82,57,2,1);
  // fileira de taças prontas
  [94,99,104].forEach(function(gx,n){taca(gx,57,n===1?'#e8c870':'#f0e0a0')});
  // vela e arranjo de rosas
  vela(142,56,T,1);
  R('#c8e0e8',152,56,6,6);R('#e8f4ff',152,56,6,1);R('#2a5a2a',154,52,1,4);R('#2a5a2a',156,53,1,3);R('#a8323e',153,50,3,3);R('#c8323e',154,50,1,1);R('#a8323e',156,51,3,3);R('#d84a52',157,51,1,1);
  // tigela de azeitonas, caixa de charutos, sininho e coqueteleira
  R('#e8e4da',164,59,8,3);R('#14161a',165,58,2,1);R('#2a3a1a',167,58,2,1);R('#14161a',169,58,2,1);
  R('#3a2014',176,57,12,5);R('#5a3a24',176,57,12,1);R(OURO,181,58,2,3);
  R(OURO,192,59,5,3);R(OURO3,192,59,5,1);R(OURO2,194,58,1,1);
  R('#c8ccd4',198,52,3,10);R('#e8ecf0',198,52,1,10);R('#8a8e96',198,50,3,2);R('#a8acb4',198,61,3,1);
  // ---------- banquetas de veludo ----------
  [70,92,148,170].forEach(function(bx){banqueta(bx)});
  // ---------- plantas nos cantos (a colisão é o vaso) ----------
  planta(12);planta(214);
  // ---------- mesas postas ----------
  mesa(14,134,48,T,true,2);mesa(178,100,48,T,true,5);mesa(178,134,48,T,true,7);
  // ---------- maître e clientes ----------
  R('#00000040',114,53,12,2);
  person(120,54,{h:'#1a1218',s:'#d9b08a',b:'#f0ece4',l:'#14141a'},Math.floor(T*1.1)%9===0?1:0,false);
  R('#14141a',116,47,8,7);R('#f0ece4',119,46,2,3);R('#8a1c2c',118,46,4,1);R(OURO,122,50,1,1);R(OURO,117,52,6,0+1);
  PAT.forEach(function(p,ip){if(ip===0)return;R('#00000040',p.x-6,p.y+1,12,2);person(p.x,p.y,Object.assign({k:p.x+','+p.y},p.pal),Math.floor(T*.9+p.x)%11===0?1:0,!!p.back)});
  // ---------- porta dupla de saída, cortinas de veludo e tapete ----------
  R('#0e0a0c',0,160,240,16);R(OURO,0,160,240,1);R(OURO2,0,161,240,1);
  R('#2a1e14',98,155,44,21);R(OURO2,98,155,44,1);R(OURO,98,155,1,21);R(OURO,141,155,1,21);
  R('#3a2418',100,157,19,19);R('#3a2418',121,157,19,19);R('#4a3020',101,158,17,17);R('#4a3020',122,158,17,17);
  R('#1a2a3a',103,160,11,8);R('#1a2a3a',125,160,11,8);R('#8aa8c8',104,161,9,1);R('#8aa8c8',126,161,9,1);R('#ffffff20',105,162,2,5);R('#ffffff20',127,162,2,5);
  R(OURO,114,160,1,8);R(OURO,125,160,1,8);
  R(OURO3,118,166,1,5);R(OURO3,121,166,1,5);R('#14110e',119,160,2,16);
  R('#5a1428',92,155,6,21);R('#7a1c34',93,155,2,21);R('#3a0a18',96,155,1,21);R('#5a1428',142,155,6,21);R('#7a1c34',143,155,2,21);R('#3a0a18',146,155,1,21);R(OURO,92,155,56,1);
  R('#5a1428',100,150,40,6);R(OURO,100,150,40,1);R(OURO,100,155,40,1);R(OURO2,102,152,36,1);
  brilho(120,148,14,.04);
  // ---------- poeira de luz, reflexo dourado no chão e sombras de canto ----------
  for(i=0;i<9;i++){var mx=(30+i*24+T*2+rhs(i,3)*10)%232,my=58+((i*19+T*3)%86);ga(.14);R('#fff4d8',mx,my,1,1);ga(1)}
  if(Math.sin(T*2.6)>.88)R('#fff2b0',171,141,1,1);R('#c9a05050',171,142,2,1);
  ga(.22);R('#000008',0,164,240,12);R('#000008',0,56,6,108);R('#000008',234,56,6,108);ga(1);
}
window.drawAurumInt=function(){
  try{desenha()}catch(e){antigo()}
};
})();
