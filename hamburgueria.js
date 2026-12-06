// ================= HAMBURGUERIA DA TIA VERA · interior (favela) =================
// Lanchonete simples, de pintura desbotando. Compra direto no balcão (sem cesta), sem roubo.
(function(){
'use strict';
var ID='hambC',N='Tia Vera';
function t0(){return typeof t==='number'?t:0}
SC[ID]={w:240,x0:10,x1:230,y0:56,y1:156,sol:[[56,62,128,18],[12,44,42,16],[186,44,44,16],[26,98,30,16],[96,98,30,16],[166,98,30,16]]};
ABRE[ID]=function(h){return true};
FECH[ID]='A Hamburgueria da Tia Vera está fechada.';
// ---------- cardápio (comida nova + o que o jogo já tem) ----------
Object.assign(PRECO,{xburger:800,xtudo:1300,batata:600,sete_refri:600,sete_suco:700,cerveja:600});
(function(){
  function ic(p,m){return {p:p,m:m}}
  var fr=function(F,txt,n){return {n:n,use:function(){P.F=Math.min(100,P.F+F);curar(3);say(txt)}}};
  if(!ITEMS.xburger){
    ITEMS.xburger=fr(38,'X-Burger gorduroso, daqueles que escorrem pelo cotovelo. Bom demais.','X-Burger');
    ITEMS.xtudo=fr(55,'X-Tudo: ovo, bacon, presunto, milho e uma fé inabalável. Fico sem fôlego.','X-Tudo');
    ITEMS.batata=fr(24,'Batata frita sequinha, com sal demais. Do jeito certo.','Batata frita');
    ICON.xburger=ic({d:'#a8601a',t:'#d8883a',h:'#f0a850',s:'#f8e8b0',g:'#4a9a3a',c:'#e8c14a',k:'#5a2c14'},['..........','..dtttd...','.dthtsttd.','.dtttttd..','..gggggg..','..cccccc..','..kkkkkk..','..kkkkkk..','.dddddddd.','..........']);
    ICON.xtudo=ic({d:'#a8601a',t:'#d8883a',h:'#f0a850',s:'#f8e8b0',g:'#4a9a3a',c:'#e8c14a',k:'#5a2c14',r:'#c8423a',y:'#f4e07a'},['..dtttd...','.dthtsttd.','.dtttttd..','..yyyyyy..','..rrrrrr..','..gggggg..','..cccccc..','..kkkkkk..','.dddddddd.','..........']);
    ICON.batata=ic({r:'#c8301f',y:'#f0c840',h:'#f8e078',d:'#c8a020'},['..y.y.y...','..yhyyh.y.','.yhyyyyyy.','.yyyyhyyd.','..rrrrrr..','..rrrrrr..','..rwrrrr..','..rrrrrr..','...rrrr...','..........']);
  }
})();
var MENU=[['xburger','X-Burger'],['xtudo','X-Tudo'],['batata','Batata frita'],['sete_refri','Refrigerante'],['sete_suco','Suco de laranja'],['cerveja','Cerveja gelada']];
function abrirMenu(){if(dlg||P.dead)return;lojaAtual=ID+'_m';lojaMsg='';bagMode='lojaR';bagOpen=true;$('bag').hidden=false;$('mm').hidden=true;ui=true;renderLojaR()}
{var rlO=renderLojaR;renderLojaR=function(){
  if(lojaAtual!==ID+'_m')return rlO.apply(this,arguments);
  var h='<div class="it"><b>Hamburgueria da Tia Vera</b><span>'+(lojaMsg||'Pagou, levou. Come aqui ou leva na mochila.')+'</span><span>'+fm(money)+'</span></div>';
  MENU.forEach(function(it,i){h+='<div class="it"><span>'+it[1]+' · '+fm(PRECO[it[0]])+'</span><button class="b" data-j="lr" data-k="'+i+'"'+(money<PRECO[it[0]]?' disabled':'')+'>Comprar</button></div>'});
  $('bag').innerHTML=h+'<div class="it"><button class="b" data-x="1">Sair</button></div>'}}
{var lcO=lojaCompra;lojaCompra=function(i){
  if(lojaAtual!==ID+'_m')return lcO.apply(this,arguments);
  var it=MENU[i];if(!it)return;
  if(money<PRECO[it[0]])lojaMsg='Falta dinheiro. '+it[1]+' custa '+fm(PRECO[it[0]])+'.';
  else{money-=PRECO[it[0]];pack[it[0]]=(pack[it[0]]||0)+1;lojaMsg=it[1]+' na mochila. Obrigada, meu bem.'}
  renderLojaR()}}
function falaVera(){
  if(dlg||P.dead)return;
  if(!NT.hambVis){
    NT.hambVis=1;
    lembrar('hamb1',N,'A Hamburgueria da Tia Vera, na favela, vende X-Burger, X-Tudo, batata, refrigerante, suco e cerveja. Compro no balcão com a Tia Vera e levo na mochila.');
    return talk([[N,'Entra, meu bem! A chapa tá quente desde as seis da manhã.'],[N,'O X-Tudo é a casa que paga. Pode pedir sem medo.']],function(){abrirMenu()});
  }
  abrirMenu();
}
OBS[ID]=[{x:120,y:78,my:-30,r:28,f:falaVera},{x:41,y:106,my:-20,r:24,f:function(){if(!dlg)say('A mesa pegajosa tem uma poça de ketchup seco.',3.5)}},{x:111,y:106,my:-20,r:24,f:function(){if(!dlg)say('Guardanapo, palito e um saleiro que nunca sai.',3.5)}},{x:181,y:106,my:-20,r:24,f:function(){if(!dlg)say('A cadeira de plástico range, mas aguenta.',3.5)}},{x:128,y:160,f:function(){var p=FAVDBG.portas().hamb;go('favela',p[0],p[1]+4)}}];
(function(){var p=FAVDBG.portas().hamb;for(var i=0;i<OBS.favela.length;i++){var o=OBS.favela[i];if(o.x===p[0]&&o.y===p[1]){o.f=function(){entrar(ID,128,148)};break}}})();
{var goO=go;go=function(s,x,y){var r=goO.apply(this,arguments);if(s===ID&&prim(ID))say('Hamburgueria da Tia Vera: cheiro de chapa e cebola. A tinta das paredes já desistiu há muito tempo.',5);return r}}
// ---------- desenho ----------
function mancha(x,y,w,h,cor,a){g.globalAlpha=a*.5;R(cor,x,y,w,h);g.globalAlpha=a*.6;R(cor,x+1,y+1,w-2,h-2);g.globalAlpha=a;R(cor,x+2,y+2,Math.max(1,w-4),Math.max(1,h-4));g.globalAlpha=1}
function burgerIcon(bx,by){R('#b8681e',bx+1,by,10,1);R('#d8883a',bx,by+1,12,3);R('#f0a850',bx+1,by+1,5,1);R('#f8e8b0',bx+3,by+2,1,1);R('#f8e8b0',bx+6,by+1,1,1);R('#f8e8b0',bx+8,by+3,1,1);
  R('#4a9a3a',bx,by+4,12,1);R('#e8c14a',bx+1,by+5,10,1);R('#5a2c14',bx,by+6,12,2);R('#3a1c0c',bx,by+7,12,1);R('#c8782a',bx,by+8,12,2);R('#a8601a',bx,by+9,12,1)}
function tijolo(x,y,w,h){R('#8a3a28',x,y,w,h);for(var yy=0;yy<h;yy+=3){R('#5a2218',x,y+yy,w,1);for(var xx=(yy/3%2)*3;xx<w;xx+=6)R('#5a2218',x+xx,y+yy,1,3)}}
function mesa(mx,my){
  R('#00000030',mx+1,my+16,30,3);
  R('#d8b028',mx,my,28,14);R('#f0c838',mx,my,28,2);R('#a88a18',mx,my+13,28,1);R('#e8c030',mx+2,my+2,24,10);
  R('#c8301f',mx+6,my+3,2,5);R('#e8b82a',mx+10,my+3,2,5);R('#f0f0e8',mx+6,my+2,2,1);R('#f0f0e8',mx+10,my+2,2,1);R('#f0f0e8',mx+18,my+4,5,4);R('#c8c8c0',mx+18,my+4,5,1);
  R('#a88a18',mx+2,my+14,2,3);R('#a88a18',mx+24,my+14,2,3);
  for(var cx of [mx-5,mx+29]){R('#e8c030',cx,my+1,4,10);R('#f8d848',cx,my+1,4,1);R('#b8901a',cx,my+11,4,1)}
}
function drawHamb(){
  var T=t0(),hs=function(a,b){return rhs(a|0,b|0)};
  // ---- piso: cimento queimado vermelho desbotado em placas, sem granulado
  for(var y=56;y<176;y+=16)for(var x=0;x<240;x+=16)R(((x+y)/16)%2?'#b0705f':'#a86a5a',x,y,16,16);
  for(var yy=56;yy<176;yy+=16)R('#8c5246',0,yy,240,1);for(var xx=0;xx<240;xx+=16)R('#8c5246',xx,56,1,120);
  mancha(80,120,80,28,'#c88a78',.20);mancha(20,70,30,16,'#7a4438',.10);mancha(190,130,34,18,'#7a4438',.10);mancha(100,146,40,12,'#6a5a48',.14);
  R('#8c5246',60,134,1,8);R('#8c5246',61,141,3,1);R('#8c5246',150,86,5,1);R('#8c5246',154,87,1,6);
  // ---- parede: reboco creme em cima, pintura laranja desbotada embaixo, com falhas
  R('#e4d8b4',0,0,240,30);mancha(8,2,26,20,'#a89868',.16);mancha(200,0,28,14,'#a89868',.14);mancha(112,4,16,10,'#a89868',.10);
  R('#bd6a3e',0,30,240,22);R('#cc7a4c',0,30,240,2);R('#8a3a1e',0,30,240,1);
  var pel=[[14,34,16,12],[48,40,10,10],[92,33,20,8],[132,42,14,9],[170,34,12,14],[206,38,18,10],[70,46,8,5]];
  for(var i=0;i<pel.length;i++){var p=pel[i];R('#dccfa8',p[0],p[1],p[2],p[3]);R('#cdbe94',p[0],p[1]+p[3]-1,p[2],1);R('#a88a68',p[0]+2,p[1]+3,p[2]-4,2)} // tinta caindo
  tijolo(0,44,6,8);tijolo(230,44,10,8);
  R('#4a2a1a',0,52,240,4);R('#7a4a30',0,52,240,1);
  // ---- letreiro pintado na parede
  R('#2a1a10',60,5,120,18);R('#9a2a1c',61,6,118,16);R('#c0402a',61,6,118,1);R('#5a160e',61,21,118,1);R('#e8c050',61,6,1,16);R('#e8c050',178,6,1,16);
  burgerIcon(66,9);burgerIcon(162,9);
  g.textAlign='center';g.font='8px Pixelify Sans,monospace';g.fillStyle='#f4e4c0';g.fillText('HAMBURGUERIA',120,15,80);g.font='7px Pixelify Sans,monospace';g.fillStyle='#f8d870';g.fillText('DA TIA VERA',120,21,80);g.textAlign='left';
  R('#9a2a1c',74,22,1,3);R('#9a2a1c',140,22,1,2);R('#9a2a1c',168,22,1,3); // tinta escorrida
  // ---- chapa e coifa (esquerda)
  R('#00000030',12,58,42,3);R('#8a8e94',14,18,38,10);R('#b8bcc2',14,18,38,2);R('#5a5e64',14,26,38,2);R('#3a3e44',30,10,6,9);
  R('#2a2e32',12,44,42,16);R('#4a4e54',12,44,42,2);R('#16181a',14,46,38,6);R('#6a6e74',14,46,38,1);
  for(var k=0;k<4;k++){R('#6a3418',18+k*9,47,6,3);R('#8a4a22',18+k*9,47,6,1)}
  R('#c8301f',16,53,3,5);R('#e8b82a',21,53,3,5);R('#8a8e94',38,54,12,3);
  // ---- cardápio pintado numa tábua
  R('#2a1a10',150,27,32,25);R('#f0e8d0',151,28,30,23);R('#9a2a1c',151,28,30,5);
  g.textAlign='center';g.font='5px Pixelify Sans,monospace';g.fillStyle='#f4e4c0';g.fillText('CARDÁPIO',166,32,28);g.textAlign='left';
  for(var m=0;m<4;m++){R('#3a3020',155,36+m*4,14,1);R('#3a3020',173,36+m*4,5,1)}
  // ---- geladeira de bebidas (direita)
  R('#00000030',186,58,44,3);R('#2a2a30',186,18,44,42);R('#c8c8c0',188,20,40,38);R('#6a8ea8',191,24,34,28);
  for(var j=0;j<7;j++){R('#d8c850',194+j*4,28,2,8);R('#c8423a',194+j*4,40,2,8)}
  R('#8a2a22',188,20,40,4);R('#b8b8b0',188,53,40,1);R('#8a4a28',190,56,6,2);R('#f0f0e8',191,21,10,2);
  // ---- balcão: laminado xadrez, frente de pintura mostarda descascada
  R('#00000038',58,80,128,4);R('#5a3a22',56,62,128,18);R('#c8c0b0',56,62,128,5);R('#e8e0d0',56,62,128,1);
  for(var c=0;c<128;c+=8){R('#b8302a',56+c,63,4,3)}
  R('#d8a83a',56,67,128,13);R('#e8b94a',56,67,128,1);R('#8a6a2a',56,78,128,2);
  R('#b88a2a',66,70,12,5);R('#b88a2a',112,72,16,4);R('#a8601a',150,69,10,6);R('#6a3a1a',96,73,5,5);
  // em cima do balcão: caixa registradora, sino, potes de molho, porta-guardanapo
  R('#3a3a42',146,54,16,9);R('#6a6e76',146,54,16,2);R('#c8c040',150,57,4,2);R('#1a1a1e',156,56,4,3);
  R('#c8301f',72,56,3,6);R('#e8b82a',77,56,3,6);R('#f0f0e8',72,55,3,1);R('#f0f0e8',77,55,3,1);
  R('#c8ccd4',100,58,8,4);R('#a8acb4',102,56,4,2);R('#d8d4c4',170,56,8,6);R('#a8a498',170,56,8,1);
  // ---- Tia Vera: lenço branco, avental vermelho
  person(120,60,{h:'#e8e8e0',s:'#7a4a2e',b:'#b8322a',l:'#3a3a48',fixo:1},Math.floor(T*1.2)%2,false);
  // ---- mesas com cadeiras amarelas
  mesa(26,98);mesa(96,98);mesa(166,98);
  // ---- banquinhos junto ao balcão
  for(var sx of [78,118,158]){R('#00000030',sx,92,10,2);R('#2a5aa8',sx,86,9,5);R('#4a7ac8',sx,86,9,1)}
  // ---- luzes mornas e escuridão leve de noite
  R('#1a1a1e',34,0,1,6);R('#fff2c0',32,6,5,3);R('#1a1a1e',204,0,1,6);R('#fff2c0',202,6,5,3);
  if(typeof luzJ==='function'){luzJ(34,34,52,.16,.9,'255,226,150');luzJ(204,34,52,.14,.9,'255,226,150');luzJ(120,68,70,.14,.7,'255,226,150');luzJ(111,116,86,.10,.55,'255,226,150')}
  var nk=1-(typeof daylight==='function'?daylight():1);
  g.globalAlpha=.03+.12*nk;R('#080c12',0,0,240,176);g.globalAlpha=1;
  // ---- porta de saída
  R('#3a3228',112,160,32,16);R('#5a4a38',108,164,40,8);R('#8a7a5a',116,166,24,3);
}
window.SUBDRAW=window.SUBDRAW||{};window.SUBDRAW[ID]=drawHamb;
})();
