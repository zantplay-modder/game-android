// ===== CASAS PARA ALUGAR DA FAVELA =====
// Duas casas de um cômodo só, do tamanho do interior da casa do guarda, com a estética de tijolo nu da Casa de Tijolo (barraco.js).
//  · Barraco da Viela (lote oeste): R$ 80,00 a cada 2 semanas. Só cama, mesa do notebook e mesa com pinga barata.
//  · Casa do Beco (lote leste):     R$ 100,00 a cada 2 semanas. Igual, mais uma geladeira.
// Aluga-se pela porta (06h às 22h). Sem depósito e sem garagem. Depende de favela.js (favPorta), barraco.js (tijoloNu), aluguel.js, notebook.js e geladeira.js.
(function(){
'use strict';
if(typeof UNIDADES==='undefined'||!window.FAVDBG||!window.alcAluguel||!window.tijoloNu)return;
var CASAS={
  favA:{k:'A',nome:'Barraco da Viela',valor:8000,fridge:false,seed:41,goles:3,dose:22,
    oferta:'É um quarto só, de tijolo nu: cama, uma mesinha pro seu computador e uma mesa com uma pinga baratinha em cima.'},
  favB:{k:'B',nome:'Casa do Beco',valor:10000,fridge:true,seed:93,goles:4,dose:22,
    oferta:'Quarto só, de tijolo nu: cama, mesinha pro computador, uma mesa com pinga e, olha só, uma geladeira que funciona.'}
};
var IDS=['favA','favB'];
var OX=140,OY=32; // a cama é a do quarto padrão deslocada para o canto direito
function unid(id){return window.alcAluguel?alcAluguel.unidade(id):null}
function porta(id){var p=FAVDBG.portas()['aluga'+CASAS[id].k];return{x:p[0],y:p[1]}}
window.favAlugada=function(id){return !!unid(id)};
var ga=function(a){g.globalAlpha=a};
window.SUBDRAW=window.SUBDRAW||{};

IDS.forEach(function(id){
  var C=CASAS[id],d=porta(id);
  var GC='garagemF'+C.k;
  UNIDADES[id]={id:id,nome:C.nome,valor:C.valor,ciclo:14,deposito:false,cena:id,cenas:[id,GC],entrada:[120,140],saida:['favela',d.x,d.y+4],fora:['favela',d.x,d.y+4],cama:[172,94],
    garrafa:{k:'pinga',nome:'pinga barata',goles:C.goles,dose:C.dose}};
  SC[id]={w:240,x0:52,x1:188,y0:80,y1:146,sol:[[156,70,33,42],[100,56,26,20],[58,108,34,18]].concat(C.fridge?[[60,60,26,22]]:[])};
  ABRE[id]=function(){return true};FECH[id]='';
  OBS[id]=[
    {x:172,y:92,my:-12,r:10,z:[152,68,40,48],f:function(){cama()}},
    {x:113,y:82,my:-20,r:22,f:function(){if(window.alcNote)alcNote.abrir()}},
    {x:75,y:132,my:-14,r:22,f:function(){beberG(id)}},
    {x:120,y:148,my:-12,r:14,f:function(){var q=porta(id);go('favela',q.x,q.y+4)}}
  ].concat(C.fridge?[{x:73,y:84,my:-18,r:20,f:function(){if(dlg||P.dead)return;if(window.alcGel)alcGel.abrir()}}]:[]);
  window.SUBDRAW[id]=function(){desenha(id)};
  // ---------- garagem (sem desenho na fachada): como a da Casa de Tijolo. O carro para na rua em frente; a porta da casa tem a opção "Garagem" ----------
  var sy=C.k==='A'?402:662; // pista de cima da rua em frente (A: rua do meio; B: rua de baixo)
  GARS[id]={nome:C.nome,de:'d'+(C.k==='A'?'o ':'a ')+C.nome,cena:GC,reg:'favela',porta:[d.x,sy+4],sai:[d.x,sy+4],o:'h',tp:[d.x,d.y]};
  SC[GC]=SC.garagem;ABRE[GC]=function(){return true};
  OBS[GC]=[{x:120,y:100,my:-34,r:38,f:function(){carroAgir()}},{x:128,y:160,f:function(){go('favela',d.x,d.y+4)}}];
  window.SUBDRAW[GC]=drawGaragem;
});

// ---------- cama: pulo e animação de deitar usam a posição da cama padrão; aqui a cama fica no canto direito ----------
var camaOrig=cama;
function nasCasas(){return IDS.indexOf(sc)>=0}
cama=function(){
  if(!nasCasas())return camaOrig.apply(this,arguments);
  camaDe={x:P.x,y:P.y};var X=CAMA_POS[0]+OX,Y=CAMA_POS[1]+OY;
  if(P.L<SONO.min&&!(pack.mela>0))return pular(X,Y,.55,function(){talk([['Você','Me jogo na cama. O teto gira, mas o corpo não desliga.'],['Você','Não consigo dormir. Preciso de mais uma dose.']],sairCama)});
  pular(X,Y,.55,abrirCama)};
window.camaLie=function(){return nasCasas()?[OX,OY]:null};

// ---------- garrafa de pinga da mesa ----------
function beberG(id){
  var u=unid(id);if(!u||dlg||P.dead)return;var G=UNIDADES[id].garrafa;
  if(u.goles==null||u.goles>G.goles)u.goles=G.goles;
  if(u.goles<=0){
    if(pack.pinga>0){pack.pinga--;u.goles=G.goles;return say('Abri uma pinga nova e pus na mesa. '+G.goles+' goles de novo.')}
    return say('A garrafa de pinga acabou. Preciso comprar mais pinga.')}
  u.goles--;P.L+=beber(G.k,G.dose);P.V-=2;
  say('Um gole de '+G.nome+'. Desce rasgando. Restam '+u.goles+' goles.'+tolNote)}

// ---------- porta da fachada ----------
var painel='favA';
window.favPorta=function(id){
  if(dlg||P.dead||mg.on||bagOpen)return;
  var C=CASAS[id];painel=id;
  if(unid(id))return abre();
  var hh=hora();
  if(hh<6||hh>=22)return talk([['Você','(Uma placa torta: "ALUGA-SE. Tratar na porta, das 06h às 22h".)'],['Você','(toc, toc)'],['','Ninguém atende. Só um cachorro latindo no beco.']]);
  talk([['Você','(Uma placa torta: "ALUGA-SE. Tratar na porta, das 06h às 22h".)'],['Você','(toc, toc)'],['Voz atrás da porta','Tá aberto! É pra alugar? '+C.oferta],['Voz atrás da porta',fm(C.valor)+' a cada duas semanas, pago adiantado. Fecha negócio?']],abre)};
function abre(){bagMode='fvr';bagOpen=true;$('bag').hidden=false;$('mm').hidden=true;ui=true;render()}
function render(){
  var id=painel,C=CASAS[id],u=unid(id),h;
  if(!u){
    h='<div class="it"><b>'+C.nome+' · Aluga-se</b><span>'+C.oferta+' '+fm(C.valor)+' a cada 2 semanas, adiantado.</span><span>'+fm(money)+'</span></div>'+
      '<div class="it"><button class="b" data-j="fvr_al"'+(money>=C.valor?'':' disabled')+'>Alugar por '+fm(C.valor)+'</button><button class="b" data-x="1">Agora não</button></div>'+(money>=C.valor?'':'<div class="it"><span>Falta dinheiro.</span></div>')}
  else h='<div class="it"><b>'+C.nome+'</b>'+(u.despejado?'<span>Aluguel atrasado: a fechadura foi trocada.</span>':'')+'</div>'+
      '<div class="it"><button class="b" data-j="fvr_en">Entrar</button><button class="b" data-j="fvr_ga">Garagem</button><button class="b" data-x="1">Sair</button></div>';
  $('bag').innerHTML=h}
EXTR.fvr=render;
EXTH.fvr=function(j){
  var a=j.slice(4),id=painel,C=CASAS[id];
  if(a==='al'){
    if(unid(id)||!alcAluguel.alugar(id))return render();
    toggleBag();say('Aluguel pago: '+fm(C.valor)+'. A casa é minha por duas semanas. Próximo vencimento: dia '+unid(id).due+'.',7);
    lembrar('fav_'+id,C.nome,'Aluguei o '+C.nome+', na favela, por '+fm(C.valor)+' a cada 2 semanas. '+(C.fridge?'Cama, mesa para o notebook, mesa com pinga e geladeira.':'Só cama, mesa para o notebook e uma mesa com pinga barata.'))}
  else if(a==='en'){toggleBag();entrar(id,120,140)}
  else if(a==='ga'){toggleBag();entrar('garagemF'+C.k,128,146)}};
var goAnt=go;
go=function(s,x,y){var r=goAnt.apply(this,arguments);if(IDS.indexOf(s)>=0&&sc===s&&prim(s))say(s==='favA'?'Tijolo nu até no teto e cimento rachado. Só o essencial, mas é meu por duas semanas.':'Tijolo nu, mas com geladeira. Já é quase luxo aqui no Beco.',6);return r};

// ---------- desenho: sala 152 x 120 (44..196 x 36..156), a mesma da casa do guarda ----------
function desenha(id){
  var C=CASAS[id],S=C.seed,T=typeof t==='number'?t:0,dl=daylight(),ac=1-dl;
  R('#08070a',0,0,240,176);
  // piso de cimento queimado
  R('#58565a',44,76,152,80);
  for(var y=76,r=0;y<148;y+=12,r++){
    for(var x=48;x<192;x+=44+((r*13)%14)){var v=rhs(x+r*7+S,y);R(v<.33?'#5e5c5f':v<.66?'#545256':'#605e60',x,y,Math.min(43+((r*13)%14),192-x),12);R('#3e3c40',x,y,1,12);R('#6c6a6c',x+1,y,Math.min(42,191-x),1)}
    R('#3e3c40',48,y+11,144,1)}
  for(var f=0;f<26;f++)R(rhs(f+S,5)>.5?'#4a484c':'#666468',50+(f*53)%138,78+(f*29)%66,2+(f%4),1);
  pkLine('#35333a',100,84,112,98);pkLine('#35333a',112,98,108,112);pkLine('#35333a',150,120,166,128);
  R('#6a6a62',128,124,18,9);R('#78786e',128,124,18,1);R('#5c5c54',131,129,8,1);
  if(id==='favA'){ga(.4);R('#2a2c30',100,128,26,10);ga(.7);R('#3a5a78',104,131,8,2);ga(1);var ph=(T*1.1)%1;if(ph<.8)R('#8ab4d4',111,76+ph*54,1,2)}
  // paredes de tijolo nu
  tijoloNu(44,36,152,32,S);R('#14100e',44,66,152,2);R('#4a4642',48,68,144,4);R('#5a5652',48,68,144,1);R('#2a2826',48,71,144,1);
  tijoloNu(44,68,6,88,S+11);R('#2a2220',48,68,2,88);tijoloNu(190,68,6,88,S+17);R('#2a2220',190,68,2,88);
  tijoloNu(44,148,66,8,S+23);tijoloNu(130,148,66,8,S+29);R('#2a2220',44,148,66,1);R('#2a2220',130,148,66,1);
  ga(.3);R('#0d0a10',50,72,3,76);R('#0d0a10',187,72,3,76);R('#0d0a10',50,144,140,4);ga(1);
  if(id==='favB'){ // parede branca encardida: reboco sujo, rachaduras e infiltração (nada de quadradinhos)
    var nz=function(x,k){return Math.sin(x*.13+S+k)*.5+Math.sin(x*.31+k*2.1)*.3+Math.sin(x*.07+k*3.7)*.2}; // ruído suave, de -1 a 1
    // reboco: degradê de branco sujo, mais escuro perto do chão
    for(var wy=36;wy<68;wy++){var kk=(wy-36)/31;R(kk<.3?'#d8d4c8':kk<.6?'#cdc8ba':kk<.85?'#c0bbac':'#b4afa0',44,wy,152,1)}
    for(var wx=44;wx<196;wx+=1){var vv=rhs(wx,S+2);if(vv>.9)R('#e4e0d4',wx,36+((rhs(wx,5)*28)|0),1,2);else if(vv<.08)R('#a8a496',wx,38+((rhs(wx,9)*26)|0),1,3)} // grão do reboco
    // manchas escorridas de sujeira, de cima pra baixo (de janela, de cano)
    for(var k=0;k<9;k++){var sx=46+((rhs(k,S)*146)|0),sh=6+((rhs(k,S+5)*18)|0);ga(.28);R('#8a8470',sx,36,1,sh);ga(.14);R('#8a8470',sx-1,36,3,Math.max(2,sh-2));ga(1)}
    // infiltração subindo do rodapé: borda irregular com a linha da "maré" e salitre branco
    for(var ix=44;ix<196;ix++){var hh=Math.max(0,Math.round(7+nz(ix,1)*6+(ix>96&&ix<128?5:0)+(ix<64?3:0)));if(hh<1)continue;
      ga(.36);R('#6a7258',ix,66-hh,1,hh);ga(.28);R('#5a6450',ix,66-Math.round(hh*.55),1,Math.round(hh*.55));ga(1);
      R('#a29e84',ix,66-hh,1,1);if(rhs(ix,S+1)>.72)R('#ece8da',ix,65-hh,1,1)}
    // mancha grande de goteira no canto esquerdo superior (cresce pra baixo, em camadas)
    for(var gy=36;gy<56;gy++){var gw=Math.round(20-(gy-36)*.75+nz(gy*6,4)*3);if(gw<2)continue;var gx0=44+Math.round(nz(gy*3,6)*2);
      ga(.3);R('#7a7a62',gx0,gy,gw,1);ga(.26);R('#5e6652',gx0+2,gy,Math.max(1,gw-5),1);ga(1)}
    R('#4e5844',58,46,1,3);R('#4e5844',64,50,1,4);ga(.5);R('#4e5844',56,52,5,1);ga(1);
    // mofo: pontinhos escuros e esverdeados onde está úmido
    for(var m=0;m<46;m++){var mx=44+((rhs(m,S+7)*152)|0),my=(m%2)?60+((rhs(m,S+8)*6)|0):37+((rhs(m,S+9)*14)|0);if(mx>128&&mx<158&&my<58)continue;R(rhs(m,3)>.5?'#4a5a42':'#3e4a38',mx,my,1+(m%3===0?1:0),1)}
    // reboco caído: dois buracos mostrando o tijolo, com a borda esbranquiçada
    [[84,52,9,8],[166,56,8,7]].forEach(function(p,i){var px0=p[0],py0=p[1];for(var ry=0;ry<p[3];ry++){var rw=Math.round(p[2]*Math.sin((ry+.8)/(p[3]+.6)*Math.PI));var o=Math.round(nz(ry*5,i)*1.5);
        if(rw>0){R('#e4e0d0',px0+o-1,py0+ry,rw+2,1);R((ry%3===1)?'#6a3e30':'#8a5240',px0+o,py0+ry,rw,1);if(ry%3===1&&rw>2)R('#3a2a22',px0+o+((ry*3)%rw),py0+ry,1,1)}}});
    // rachaduras: uma longa saindo do canto da janela, uma diagonal e fissuras finas
    pkLine('#4a463e',158,37,156,42);pkLine('#4a463e',156,42,159,47);pkLine('#4a463e',159,47,157,53);pkLine('#4a463e',157,53,160,58);pkLine('#4a463e',160,58,158,65);
    pkLine('#4a463e',159,47,164,50);pkLine('#4a463e',164,50,166,55);pkLine('#7a766a',158,42,155,40);
    pkLine('#4a463e',112,37,110,43);pkLine('#4a463e',110,43,113,49);pkLine('#4a463e',113,49,111,56);pkLine('#8a867a',111,56,112,62);
    pkLine('#8a867a',72,60,76,57);pkLine('#8a867a',76,57,79,59);pkLine('#8a867a',182,40,186,44);pkLine('#8a867a',186,44,185,49);
    // paredes laterais: reboco encardido com infiltração e uma fissura
    for(var sy=68;sy<148;sy++){var tone=sy<100?'#c8c3b5':sy<130?'#bdb8a9':'#b2ad9e';R(tone,44,sy,6,1);R(tone,190,sy,6,1)}
    for(var sy2=96;sy2<148;sy2++){var wd=Math.max(0,Math.round(3+nz(sy2,3)*2));ga(.25);R('#5e6652',44,sy2,wd+1,1);R('#5e6652',196-wd-1,sy2,wd+1,1);ga(1)}
    pkLine('#4a463e',47,76,45,86);pkLine('#4a463e',45,86,48,98);pkLine('#4a463e',193,84,191,96);pkLine('#4a463e',191,96,194,110);
    R('#2a2826',48,68,144,1);R('#a29e8e',44,66,152,1); // linha do rodapé
  }
  R('#0a0808',160,42,7,5);R('#1a1412',160,42,7,1);pkLine('#1a1412',136,40,141,60);pkLine('#1a1412',52,40,57,60);
  if(id==='favB'){R('#6a5a4a',100,40,9,5);R('#6a5a4a',102,45,5,3)}else{R('#7a3a3a',172,46,1,5);R('#7a3a3a',172,46,5,1);R('#7a3a3a',176,47,1,4)}
  // porta (chapa azul, igual à de fora)
  R('#1a120e',108,146,24,10);R('#2a4a78',110,148,20,8);R('#1e3a62',110,148,20,2);R('#3a6a9a',110,148,1,8);R('#1e3a62',119,148,2,8);
  R('#8a4a2a',112,152,3,4);R('#5a5a5a',124,151,3,3);R('#a8a8a8',125,151,1,1);
  // janelinha gradeada
  var WX=132,WY=40,WW=22,WH=16;
  R('#2a2220',WX-2,WY-2,WW+4,WH+4);R('#8a8478',WX-2,WY+WH+1,WW+4,2);R('#aaa498',WX-2,WY+WH+1,WW+4,1);
  for(var sy=0;sy<WH;sy++){var kk=sy/(WH-1);var c1=dl>.45?'#8cc0e0':dl>.2?'#e0a070':'#101830',c2=dl>.45?'#cfe6f2':dl>.2?'#f0c090':'#1c2848';R(kk<.5?c1:c2,WX,WY+sy,WW,1)}
  if(dl<.5){R('#cfd8f0',WX+4,WY+4,1,1);R('#cfd8f0',WX+13,WY+7,1,1);R('#fff6d0',WX+16,WY+3,2,2)}
  for(var bx=3;bx<WW;bx+=5){R('#3a3a3e',WX+bx,WY,2,WH);R('#6a6a70',WX+bx,WY,1,WH)}R('#3a3a3e',WX,WY+7,WW,2);
  if(dl>.1){ga(.09*dl);for(var i=0;i<10;i++)R('#fff0c0',WX+2+i,WY+WH+4+i*5,20,5);ga(1)}
  // cabo da lâmpada pelada
  pkLine('#101010',104,36,104,48);R('#2a2a2a',103,46,3,3);
  // ---- notebook e mesa (o padrão do jogo), no fundo, ao centro ----
  g.save();g.translate(100-84,56-31);if(window.alcNote)alcNote.draw();g.restore();
  // ---- cama (a do quarto padrão, deslocada) ----
  var B=function(c,x,y,w,h){R(c,x+OX,y+OY,w,h)};
  ga(.35);B('#000',18,82,32,5);B('#000',46,40,4,44);ga(1);
  B('#2a1e12',16,72,32,12);for(var pl=0;pl<4;pl++){B('#6a5232',16,72+pl*3,32,2);B('#8a6c42',16,72+pl*3,32,1)}B('#3a2a1a',20,73,1,10);B('#3a2a1a',42,73,1,10);
  B('#4a4036',16,36,32,38);B('#8a8470',17,37,30,36);B('#9c967f',17,37,30,2);
  for(var cx=17;cx<47;cx+=6)B('#7a745f',cx,39,3,34);B('#6a644f',17,72,30,1);
  B('#cfc7b2',23,40,18,6);B('#e0d8c4',24,40,8,2);B('#b4ac98',23,45,18,1);
  B('#5a4a6a',18,50,28,22);B('#6a5a7a',18,50,28,2);B('#8a3a3a',20,54,9,8);B('#3a5a7a',30,56,10,8);B('#5a7a4a',22,64,10,6);B('#c8a840',34,66,9,5);
  B('#4a3a5a',18,70,28,2);B('#e8e0d0',20,61,3,1);B('#e8e0d0',36,55,3,1);
  B('#2a1e12',16,82,4,2);B('#2a1e12',44,82,4,2);
  // ---- mesa de plástico com a pinga (esquerda) ----
  var TX=58,TY=108,u=unid(id),gl=u&&u.goles!=null?u.goles:C.goles;
  ga(.4);R('#000',TX+2,TY+19,32,3);ga(1);
  R('#b8b4a8',TX+2,TY+14,3,7);R('#b8b4a8',TX+29,TY+14,3,7);R('#8a867a',TX+2,TY+19,3,2);R('#8a867a',TX+29,TY+19,3,2);
  R('#ddd9cc',TX,TY,34,15);R('#eeeade',TX,TY,34,2);R('#bcb8aa',TX,TY+13,34,2);R('#a8a496',TX+3,TY+6,8,1);R('#8a7a5a',TX+22,TY+4,4,1);
  if(gl>0){var lv=Math.max(1,Math.round(gl/C.goles*7));R('#cfd6d8',TX+6,TY-12,5,13);R('#e8f0f2',TX+6,TY-12,1,13);R('#e8d890',TX+7,TY+1-lv,3,lv);R('#a8323e',TX+7,TY-14,3,2);R('#d9cfc0',TX+6,TY-6,5,4);R('#2a5a3a',TX+7,TY-5,3,1)}
  else{R('#cfd6d8',TX+6,TY-2,5,3);R('#e8f0f2',TX+6,TY-2,1,3)}
  R('#c8d8e0',TX+20,TY+3,3,5);R('#e8f0f2',TX+20,TY+3,1,5);if(gl>0)R('#e8d890',TX+21,TY+6,1,2);
  R('#b0a898',TX+26,TY+5,6,4);R('#8a8478',TX+26,TY+5,6,1);R('#d9cfc0',TX+27,TY+6,2,1);
  // ---- geladeira velha (só na Casa do Beco), no canto do fundo à esquerda ----
  if(C.fridge){var fx=-138,fy=24,F=function(c,x,y,w,h){R(c,x+fx,y+fy,w,h)};
    ga(.4);F('#000',194,58,32,4);ga(1);
    F('#3a342a',198,12,26,46);F('#c8c0a0',199,13,24,44);F('#d8d0b0',199,13,18,2);F('#a8a088',219,13,3,44);F('#8a8268',199,30,24,2);
    F('#8a4a2a',203,22,2,12);F('#8a4a2a',212,40,3,10);F('#5a5a5a',220,16,1,10);F('#5a5a5a',220,36,1,12);F('#a8323e',217,28,3,2);
    F('#d9cfc0',202,36,8,9);F('#8a8478',203,38,5,1);F('#8a8478',203,40,6,1);F('#e8c14a',203,17,4,4);F('#3a5a8a',210,18,3,3);F('#3a3a3a',200,54,20,3)}
  // bitucas e uma barata
  [[90,100],[140,92],[72,136],[170,86],[104,138]].forEach(function(p){R('#d9cfc0',p[0],p[1],2,1);R('#c8a070',p[0]+2,p[1],1,1)});
  var bx2=52+(T*9+S)%130;R('#1a1008',bx2,77,3,1);R('#2a1810',bx2+1,76,1,1);
  // noite, lâmpada e luzes
  if(ac>.05){ga(.38*ac);R('#05060f',0,0,240,176);ga(1)}
  var flick=.9+.1*Math.sin(T*37)*(Math.sin(T*3)>.92?1:0);
  R('#fff0b0',103,49,3,3);R('#ffe070',104,49,1,2);
  luzJ(104,56,76,(.2+.2*ac)*flick,.8,'255,226,150');luzJ(104,54,26,(.18+.18*ac)*flick,1,'255,240,190');
  if(dl<.5)luzJ(113,60,28,.18*(1-dl),1,'120,190,255');
  for(var vi=0;vi<7;vi++){ga(.05);R('#05030a',48,68,6+vi*5,80);R('#05030a',192-6-vi*5,68,6+vi*5,80);R('#05030a',48,148-3-vi*3,144,3+vi*3)}ga(1)
}
})();
