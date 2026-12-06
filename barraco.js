// ===== CASA DE TIJOLO (área rural, vila): o primeiro barraco de tijolo aparente, aluguel barato =====
// Mesmo tamanho e mesma bagunça do quarto inicial (mesmos móveis nos mesmos lugares; paredes de tijolo sem reboco).
// R$ 170,00 a cada 2 semanas. Aluga-se pela porta (06h às 22h) ou pelo site, a qualquer hora. Sem depósito.
// A garagem não tem desenho na fachada: ao parar o carro em frente à casa, o menu do volante já oferece "Guardar na garagem";
// para tirar o carro, a porta da casa tem a opção "Garagem".
(function(){
  var ID='barraco',VALOR=17000,PX=141,PY=531;           // porta: x 141, base da fachada em y 524
  var FRENTE=[141,540];                                  // onde o jogador aparece ao sair (calçada de terra em frente)
  UNIDADES[ID]={id:ID,nome:'Casa de Tijolo',valor:VALOR,ciclo:14,deposito:false,cena:ID,cenas:[ID,'garagemT'],entrada:[128,146],saida:['rural',FRENTE[0],FRENTE[1]],fora:['rural',FRENTE[0],FRENTE[1]],cama:[58,96]};
  SC[ID]={w:240,x0:10,x1:230,y0:38,y1:156,sol:[[16,36,32,48],[84,31,26,20],[160,60,40,22],[196,12,28,46],[204,104,24,24]]};
  ABRE[ID]=function(){return true};FECH[ID]='';
  OBS[ID]=OBJ.filter(function(o){return !(o.x===128&&o.y===156)}).concat([{x:128,y:156,f:function(){go('rural',FRENTE[0],FRENTE[1]+4)}}]);

  // ---------- garagem (sem desenho na rua) ----------
  GARS[ID]={nome:'Casa de Tijolo',de:'da Casa de Tijolo',cena:'garagemT',reg:'rural',porta:[135,545],sai:[FRENTE[0],FRENTE[1]+8],o:'h',tp:[FRENTE[0],FRENTE[1]]};
  SC.garagemT=SC.garagem;ABRE.garagemT=function(){return true};
  OBS.garagemT=[{x:120,y:100,my:-34,r:38,f:function(){carroAgir()}},{x:128,y:160,f:function(){go('rural',FRENTE[0],FRENTE[1]+4)}}];
  window.SUBDRAW=window.SUBDRAW||{};window.SUBDRAW.garagemT=drawGaragem;

  // ---------- porta ----------
  var unid=function(){return window.alcAluguel?alcAluguel.unidade(ID):null};
  window.barracoAlugada=function(){return !!unid()};
  OBS.rural.push({x:PX,y:PY,my:-26,r:20,f:function(){porta()}});
  function porta(){
    if(dlg||P.dead||mg.on||bagOpen)return;
    if(unid())return abre();
    var hh=hora();
    if(hh<6||hh>=22)return talk([['Você','(Um pano pendurado: "ALUGA-SE". Embaixo, um bilhete: "Tratar na porta, das 06h às 22h".)'],['Você','(toc, toc)'],['','Ninguém atende. Só o vento nas telhas de zinco ao lado.']]);
    talk([['Você','(Um pano pendurado: "ALUGA-SE". Embaixo, um bilhete: "Tratar na porta, das 06h às 22h".)'],['Você','(toc, toc)'],['Voz atrás da porta','Tá aberto! É pra alugar? É um quarto só, de tijolo puro, sem reboco. Mas é baratinho.'],['Voz atrás da porta',fm(VALOR)+' a cada duas semanas, pago adiantado. Fecha negócio?']],abre);
  }
  function abre(){bagMode='barr';bagOpen=true;$('bag').hidden=false;$('mm').hidden=true;ui=true;render()}
  function render(){
    var u=unid(),h;
    if(!u){
      h='<div class="it"><b>Casa de Tijolo · Aluga-se</b><span>Quarto único, tijolo à vista. '+fm(VALOR)+' a cada 2 semanas, adiantado.</span><span>'+fm(money)+'</span></div>'+
        '<div class="it"><button class="b" data-j="barr_al"'+(money>=VALOR?'':' disabled')+'>Alugar por '+fm(VALOR)+'</button><button class="b" data-x="1">Agora não</button></div>'+(money>=VALOR?'':'<div class="it"><span>Falta dinheiro.</span></div>');
    }else{
      h='<div class="it"><b>Casa de Tijolo</b>'+(u.despejado?'<span>Aluguel atrasado: a fechadura foi trocada.</span>':'')+'</div>'+
        '<div class="it"><button class="b" data-j="barr_en">Entrar</button><button class="b" data-j="barr_ga">Garagem</button><button class="b" data-x="1">Sair</button></div>';
    }
    $('bag').innerHTML=h;
  }
  EXTR.barr=render;
  EXTH.barr=function(j){
    var a=j.slice(5);
    if(a==='al'){
      if(unid()||!alcAluguel.alugar(ID))return render();
      toggleBag();say('Aluguel pago: '+fm(VALOR)+'. A casa é minha por duas semanas. Próximo vencimento: dia '+unid().due+'.',7);
    }else if(a==='en'){toggleBag();entrar(ID,128,146)}
    else if(a==='ga'){toggleBag();entrar('garagemT',128,146)}
  };
  var goAnt=go;
  go=function(s,x,y){var r=goAnt.apply(this,arguments);if(s===ID&&sc===ID&&prim(ID))say('Tijolo nu até no teto, cheiro de mofo e o mesmo caos do quarto do centro. Só que aqui o aluguel não dói tanto.',6);return r};

  // ---------- desenho: pano "ALUGA-SE" na fachada (some quando o jogador aluga) e paredes de tijolo do interior ----------
  window.barracoPano=function(x,y,w,h,night){
    if(unid())return;
    var X=x+4,W=w-8,T=y+15,t0=typeof t==='number'?t:0,sw=Math.round(Math.sin(t0*.8)*.4+.4);
    // pano preso por dois pregos em cima; pende no meio e o lado direito escorrega mais para baixo, com a barra irregular
    for(var c=0;c<W;c++){
      var k=c/(W-1),top=T+Math.round(k*2)+Math.round(Math.sin(k*Math.PI)*1.5),
          bot=top+10+Math.round(Math.sin(k*Math.PI)*2)+Math.max(0,Math.round((k-.55)*9))+((c*7)%5===0?1:0);
      R(c%7===3?'#c4bca6':'#d8d0ba',X+c,top,1,bot-top);R('#a89f88',X+c,bot-1,1,1);R('#e8e2cc',X+c,top,1,1);
    }
    R('#a89f88',X,T,1,11);R('#a89f88',X+W-1,T+2,1,15);
    R('#3a3a3a',X-1,T-1,2,2);R('#6a6a6a',X-1,T-1,1,1);R('#3a3a3a',X+W-2,T+1,2,2);R('#6a6a6a',X+W-2,T+1,1,1);
    // dobras, remendo e franjas desfiadas na ponta que cai
    R('#bfb7a0',X+9,T+3,1,8);R('#bfb7a0',X+W-11,T+4,1,9);R('#b4ab94',X+4,T+9,5,1);
    R('#d8d0ba',X+W-4,T+15,1,2);R('#d8d0ba',X+W-2,T+16,1,2);R('#c4bca6',X+W-6,T+14,1,2);
    // letras pintadas à mão, descendo aos poucos (o pano está caído)
    g.font='7px Pixelify Sans,monospace';g.fillStyle='#a8323e';
    var L='ALUGA-SE';for(var i=0;i<L.length;i++)g.fillText(L[i],X+3+i*3.5+sw,T+10+Math.round(i*.38));
    R('#a8323e',X+8,T+13,1,2);R('#a8323e',X+17,T+14,1,1);R('#a8323e',X+W-7,T+15,1,3); // tinta escorrida
    if(night){g.globalAlpha=.3;R('#0a0a14',X,T,W,17);g.globalAlpha=1}
  };
  window.tijoloNu=function(x,y,w,h,seed){
    R('#241c1a',x,y,w,h);
    for(var yy=0,r=0;yy<h;yy+=4,r++)for(var xx=-(r%2)*4;xx<w;xx+=8){
      var v=rhs((xx+seed)|0,yy|0),c=['#5a3328','#4e2c24','#643a2e','#46261f','#553024'][(v*5)|0],x0=Math.max(0,xx),x1=Math.min(w,xx+7);
      if(x1>x0){R(c,x+x0,y+yy,x1-x0,3);if(v>.82)R('#2c1c18',x+x0+1,y+yy+1,Math.min(3,x1-x0-1),1)}
    }
    for(var k=0;k<3;k++){var px=(rhs(seed,k+3)*(w-10))|0,py=(rhs(seed,k+9)*(h-6))|0;R('#4a4642',x+px,y+py,8,3);R('#5a5652',x+px,y+py,8,1)} // remendos de cimento
    g.globalAlpha=.35;R('#1f2a22',x+((rhs(seed,21)*(w-12))|0),y,12,Math.min(h,7));g.globalAlpha=1;                                        // mofo
  };

  // ---------- interior: barraco de favela (cômodo único, 240 x 176, mesma pegada do quarto da cidade) ----------
  // Cama no mesmo lugar (a animação de dormir é fixa), notebook no mesmo ponto; o resto é outro desenho: cimento queimado, tijolo nu,
  // lâmpada pelada, gambiarra de fios, caixote de feira, mesa de plástico, geladeira velha, botijão e muita bagunça.
  var ga=function(a){g.globalAlpha=a};
  window.SUBDRAW=window.SUBDRAW||{};
  window.SUBDRAW[ID]=function(){
    var T=typeof t==='number'?t:0,dl=daylight(),ac=1-dl,pul=.5+.5*Math.sin(T*2.2);
    // ---- piso: cimento queimado rachado, remendos e mancha de umidade ----
    R('#58565a',0,0,240,176);
    for(var y=32,r=0;y<164;y+=12,r++){
      for(var x=10;x<230;x+=44+((r*13)%14)){var v=rhs(x+r*7,y);R(v<.33?'#5e5c5f':v<.66?'#545256':'#605e60',x,y,43+((r*13)%14),12);R('#3e3c40',x,y,1,12);R('#6c6a6c',x+1,y,42,1)}
      R('#3e3c40',10,y+11,220,1);
    }
    for(var f=0;f<40;f++)R(rhs(f,5)>.5?'#4a484c':'#666468',12+(f*53)%214,34+(f*29)%126,2+(f%4),1);
    pkLine('#35333a',40,60,58,72);pkLine('#35333a',58,72,56,90);pkLine('#35333a',150,124,170,132);pkLine('#35333a',170,132,166,150);pkLine('#35333a',120,40,130,54);
    R('#6a6a62',88,98,22,12);R('#78786e',88,98,22,1);R('#5c5c54',92,104,10,1);R('#6a6a62',184,130,16,9);R('#78786e',184,130,16,1);   // remendos de cimento fresco
    ga(.4);R('#2a2c30',108,112,34,16);R('#2a2c30',114,126,22,6);ga(.7);R('#3a5a78',112,116,10,3);R('#5a8aa8',113,116,5,1);ga(1);  // poça sob a goteira
    var ph=(T*1.1)%1;if(ph<.8){R('#8ab4d4',127,34+ph*92,1,2)}else{R('#8ab4d4',124,126,6,1);R('#8ab4d4',122,127,10,1)}               // pingo de água caindo do teto
    R('#3a2218',126,30,3,5);R('#4a2e20',126,30,3,1);                                                                                        // mancha de infiltração
    R('#1a1a1e',194,138,14,8);R('#2a2a30',195,139,12,6);for(var gr=0;gr<4;gr++)R('#1a1a1e',197+gr*3,140,1,4);                              // ralo
    ga(.35);R('#161412',30,132,14,6);R('#161412',200,148,12,5);ga(1);
    // ---- paredes de tijolo nu ----
    tijoloNu(0,0,240,28,3);R('#14100e',0,26,240,2);R('#4a4642',0,28,240,4);R('#5a5652',0,28,240,1);R('#2a2826',0,31,240,1);               // fundo + rodapé de cimento
    tijoloNu(0,32,10,144,11);R('#2a2220',8,32,2,144);tijoloNu(230,32,10,144,17);R('#2a2220',230,32,2,144);
    tijoloNu(0,164,112,12,23);tijoloNu(144,164,96,12,29);R('#2a2220',0,164,112,2);R('#2a2220',144,164,96,2);
    ga(.3);R('#0d0a10',10,32,4,132);R('#0d0a10',226,32,4,132);R('#0d0a10',10,160,220,4);ga(1);
    // buraco de tijolo faltando mostrando o escuro, rachadura e pichação desbotada
    R('#0a0808',186,8,8,6);R('#1a1412',186,8,8,1);pkLine('#1a1412',150,14,156,26);pkLine('#1a1412',20,6,26,22);
    R('#6a5a4a',44,8,9,5);R('#6a5a4a',46,13,5,3);                                                                                          // reboco que sobrou
    R('#7a3a3a',196,18,1,5);R('#7a3a3a',196,18,5,1);R('#7a3a3a',200,19,1,4);ga(.6);R('#d0c8b0',203,19,1,4);R('#d0c8b0',203,19,3,1);ga(1);  // pichação
    // ---- porta (chapa azul, igual à de fora) ----
    R('#1a120e',112,160,32,16);R('#2a4a78',114,162,28,14);R('#1e3a62',114,162,28,2);R('#3a6a9a',114,162,1,14);R('#1e3a62',127,162,2,14);
    R('#8a4a2a',116,168,3,6);R('#8a4a2a',134,164,4,3);R('#5a5a5a',136,170,4,3);R('#a8a8a8',137,170,2,1);R('#3a3a3a',137,173,2,2);              // ferrugem, tranca e cadeado
    // ---- cabo da lâmpada pelada e gambiarra elétrica ----
    pkLine('#101010',150,0,150,12);R('#2a2a2a',149,10,3,3);
    pkLine('#101010',150,3,96,5);pkLine('#101010',96,5,76,12);pkLine('#101010',150,3,196,7);pkLine('#101010',196,7,208,12);
    R('#2a2a2a',97,22,10,3);R('#e8c14a',98,22,2,1);R('#c04a4a',101,22,2,1);                                                                  // benjamin / filtro de linha
    // ---- janelinha gradeada ----
    var WX=112,WY=5,WW=24,WH=17;
    R('#2a2220',WX-2,WY-2,WW+4,WH+4);R('#8a8478',WX-2,WY+WH+1,WW+4,2);R('#aaa498',WX-2,WY+WH+1,WW+4,1);
    for(var sy=0;sy<WH;sy++){var kk=sy/(WH-1),dus=Math.max(0,1-Math.abs(dl-.25)*4);var c1=dl>.45?'#8cc0e0':dl>.2?'#e0a070':'#101830',c2=dl>.45?'#cfe6f2':dl>.2?'#f0c090':'#1c2848';R(kk<.5?c1:c2,WX,WY+sy,WW,1)}
    if(dl<.5){R('#cfd8f0',WX+5,WY+4,1,1);R('#cfd8f0',WX+14,WY+7,1,1);R('#fff6d0',WX+18,WY+3,2,2)}
    for(var bx=3;bx<WW;bx+=5){R('#3a3a3e',WX+bx,WY,2,WH);R('#6a6a70',WX+bx,WY,1,WH)}R('#3a3a3e',WX,WY+8,WW,2);
    R('#c04a4a',WX+WW-9,WY-1,9,5);R('#a83a3a',WX+WW-9,WY+3,9,1);R('#d8d0ba',WX,WY+1,5,7);R('#bfb7a0',WX,WY+7,5,1);                                  // pano de cortina e sacola presa na grade
    if(dl>.1){ga(.1*dl);for(var i=0;i<14;i++)R('#fff0c0',WX+2+i,34+i*5,22,5);ga(1)}
    // ---- prateleira de tábua em dois tijolos (remédios e latas) ----
    R('#5a4a38',64,18,30,2);R('#7a6248',64,18,30,1);R('#2a2220',64,20,30,1);R('#6a3a2a',67,21,5,4);R('#6a3a2a',86,21,5,4);
    R('#d9cfc0',68,11,5,7);R('#a8323e',68,10,5,2);R('#b8b0a4',72,12,1,6);
    R('#5f8f9a',77,13,5,5);R('#7fb0bc',77,13,1,5);R('#d8b040',84,12,5,6);R('#a88a30',84,12,5,1);R('#e8e0d0',85,14,3,2);
    ga(.3);R('#000',64,20,30,3);ga(1);
    // ---- cama no mesmo lugar: colchão de espuma suja sobre dois paletes ----
    ga(.35);R('#000',18,82,32,5);R('#000',46,40,4,44);ga(1);
    R('#2a1e12',16,72,32,12);for(var pl=0;pl<4;pl++){R('#6a5232',16,72+pl*3,32,2);R('#8a6c42',16,72+pl*3,32,1)}R('#3a2a1a',20,73,1,10);R('#3a2a1a',42,73,1,10);
    R('#4a4036',16,36,32,38);R('#8a8470',17,37,30,36);R('#9c967f',17,37,30,2);                                                              // colchão
    for(var cx=17;cx<47;cx+=6)R('#7a745f',cx,39,3,34);R('#6a644f',17,72,30,1);
    R('#6a5a3a',22,60,10,7);R('#5a4a2a',23,61,8,5);R('#6a5a3a',34,48,7,5);                                                                 // manchas
    R('#cfc7b2',23,40,18,6);R('#e0d8c4',24,40,8,2);R('#b4ac98',23,45,18,1);                                                                  // travesseiro chato
    R('#5a4a6a',18,50,28,22);R('#6a5a7a',18,50,28,2);R('#8a3a3a',20,54,9,8);R('#3a5a7a',30,56,10,8);R('#5a7a4a',22,64,10,6);R('#c8a840',34,66,9,5);   // colcha de retalhos
    R('#4a3a5a',18,70,28,2);R('#e8e0d0',20,61,3,1);R('#e8e0d0',36,55,3,1);
    R('#2a1e12',16,82,4,2);R('#2a1e12',44,82,4,2);
    R('#2c4a2a',50,80,9,3);R('#3f6b3a',51,80,6,1);R('#5a5048',52,86,5,2);                                                                    // garrafa caída e chinelo
    // ---- notebook e mesa: o padrão do jogo (notebook.js), no mesmo ponto das outras casas ----
    var nx=84,ny=31;
    if(window.alcNote)alcNote.draw();
    // ---- geladeira velha amarelada (mesmo lugar) ----
    ga(.4);R('#000',194,58,32,5);ga(1);
    R('#3a342a',198,12,26,46);R('#c8c0a0',199,13,24,44);R('#d8d0b0',199,13,18,2);R('#a8a088',219,13,3,44);R('#8a8268',199,30,24,2);
    R('#8a4a2a',203,22,2,12);R('#8a4a2a',212,40,3,10);R('#7a3a1a',208,50,4,5);                                                              // ferrugem escorrida
    R('#5a5a5a',220,16,1,10);R('#5a5a5a',220,36,1,12);R('#a8323e',217,28,3,2);R('#3a3a3a',216,29,5,1);                                      // puxadores e elástico segurando a porta
    R('#d9cfc0',202,36,8,9);R('#8a8478',203,38,5,1);R('#8a8478',203,40,6,1);R('#e8c14a',203,17,4,4);R('#3a5a8a',210,18,3,3);R('#a8323e',204,48,3,3);
    R('#3a3a3a',200,54,20,3);
    R('#2a2a2a',200,6,22,6);R('#4a4a4a',201,7,20,4);R('#c04a4a',204,8,3,2);R('#2a2a2a',218,1,1,6);R('#8a8a8a',218,1,1,2);                      // radinho velho em cima, com antena
    // ---- mesa de plástico e cadeira vermelha ----
    ga(.4);R('#000',161,82,42,6);ga(1);
    R('#b8b4a8',162,80,4,9);R('#b8b4a8',194,80,4,9);R('#8a867a',162,86,4,3);R('#8a867a',194,86,4,3);
    R('#ddd9cc',160,60,40,20);R('#eeeade',160,60,40,2);R('#bcb8aa',160,78,40,2);R('#a8a496',162,66,10,1);R('#a8a496',184,70,10,1);
    R('#8a7a5a',177,62,5,1);R('#8a7a5a',176,63,1,3);R('#8a7a5a',182,63,1,3);R('#8a7a5a',177,66,5,1);                                         // marca de copo
    R('#c8c0b0',176,70,10,6);R('#d9cfc0',177,69,9,6);R('#a8323e',178,70,4,2);                                                              // conta atrasada
    if(items.bottle){var lv=Math.min(3,items.bottle);R('#1e341c',168,54,6,14);R('#2c4a2a',169,54,4,14);R('#3a2a12',169,68-lv*4,4,lv*4);R('#5f9a58',169,55,1,11);R('#d9cfc0',168,59,6,4);R('#a8323e',169,60,4,1);R('#2c4a2a',170,50,2,5);R('#b89a52',170,49,2,1)}
    R('#b0a898',186,64,12,6);R('#8a8478',186,64,12,1);R('#4a4640',187,65,10,4);R('#d9cfc0',188,65,2,1);R('#c8a070',191,66,2,1);R('#d9cfc0',194,65,2,1);   // lata de milho de cinzeiro
    if(items.cig){R('#e8e0d0',189,62,5,2);R('#c06a20',188,62,1,2);R('#e8872b',194,62,1,2);ga(.35);for(var sm=0;sm<4;sm++){var ph2=((T*.6+sm*.25)%1);R('#b8b4ae',195+Math.round(Math.sin(T*2+sm)*2),61-ph2*10,1,2)}ga(1)}
    ga(.4);R('#000',168,102,22,4);ga(1);R('#8a2a2a',166,88,22,5);R('#a83a3a',168,86,18,4);R('#8a2a2a',168,92,3,10);R('#8a2a2a',183,92,3,10);R('#c85a5a',168,86,18,1);   // cadeira de plástico
    // ---- botijão de gás e fogareiro de uma boca em cima de caixote ----
    ga(.4);R('#000',204,126,26,4);ga(1);
    R('#2a1e12',206,114,22,14);R('#7a5a38',207,115,20,4);R('#7a5a38',207,121,20,4);R('#9a7848',207,115,20,1);
    R('#4a4a4a',211,106,12,8);R('#8a8a8a',213,106,8,2);R('#2a2a2a',214,108,6,2);ga(.5);R('#e8a030',216,107,2,1);ga(1);R('#8a4a2a',212,109,10,1);   // fogareiro com panela
    R('#1a3a8a',208,98,10,16);R('#2a5acb',209,98,8,14);R('#3a6adb',209,98,2,14);R('#5a5a5a',211,95,4,3);R('#cfc8b8',210,104,6,4);R('#a8323e',211,106,4,1); // botijão
    // ---- bagunça no chão: roupas, latas, garrafas, caixa, bitucas, balde ----
    R('#4a5a78',58,106,16,6);R('#3a4660',58,110,16,2);R('#8a3a3a',62,100,12,7);R('#6a2a2a',62,106,12,1);R('#d8c070',70,112,6,5);
    R('#2c4a2a',94,76,9,3);R('#3f6b3a',95,76,6,1);R('#2c4a2a',140,148,3,9);R('#3f6b3a',140,149,1,6);
    R('#a8323e',203,148,4,6);R('#c8c8c8',204,148,2,1);R('#b8b0a4',30,114,4,3);R('#9a9286',86,146,4,3);R('#a8323e',87,147,2,1);
    R('#7a5a2a',148,122,18,14);R('#9a7a3a',149,123,16,12);R('#c8a050',151,125,12,8);R('#a8323e',153,128,3,2);                                         // caixa de papelão
    R('#2a5a8a',92,122,12,12);R('#3a7aaa',93,122,10,2);R('#1a3a5a',93,132,10,2);R('#cfc8b8',96,119,4,3);                                       // balde azul na goteira
    R('#d8d0ba',44,148,16,10);R('#bfb7a0',44,148,16,1);R('#a89f88',46,152,10,1);                                                           // papelão achatado de tapete
    R('#c04a4a',172,126,6,3);R('#c04a4a',178,127,5,2);R('#3a3a3a',171,128,14,1);                                                           // chinelo
    for(var bt=0;bt<7;bt++){var p=[[112,92],[150,112],[46,140],[180,104],[98,152],[34,100],[130,140]][bt];R('#d9cfc0',p[0],p[1],2,1);R('#c8a070',p[0]+2,p[1],1,1)}
    var bx2=14+(T*9)%212;R('#1a1008',bx2,33,3,1);R('#2a1810',bx2+1,32,1,1);R('#1a1008',bx2+3,33,1,1);                                    // barata
    // ---- noite e a lâmpada pelada ----
    if(ac>.05){ga(.38*ac);R('#05060f',0,0,240,176);ga(1)}
    var flick=.9+.1*Math.sin(T*37)*(Math.sin(T*3)>.92?1:0);
    R('#fff0b0',149,13,3,3);R('#ffe070',150,13,1,2);
    luzJ(150,20,86,(.2+.2*ac)*flick,.8,'255,226,150');luzJ(150,18,28,(.18+.18*ac)*flick,1,'255,240,190');
    if(dl<.5)luzJ(nx+13,ny+3,28,.18*(1-dl),1,'120,190,255');
    for(var vi=0;vi<8;vi++){ga(.05);R('#05030a',10,32,8+vi*6,132);R('#05030a',222-vi*6,32,8+vi*6,132);R('#05030a',10,160-vi*3,220,4+vi*3)}ga(1);
  };
})();
