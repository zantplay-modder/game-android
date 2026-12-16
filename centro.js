// CENTRO: ruas, interiores e mecânicas ligadas ao centro
function drawCity(){
  FOVR.length=0;
  R('#2a2d38',0,0,CW,352);
  const B=[[0,90,'#4a4f5c'],[90,170,'#5a4f55'],[170,250,'#4d5a58'],[250,330,'#4f4a60'],[330,410,'#5c5648'],[410,490,'#464c58'],[490,580,'#5a3a36'],[580,650,'#4a5060'],[650,720,'#55504a']];
  B.forEach(([a,b,c],i)=>{
    if(b<VX0||a>VX1)return;
    const loja=[0,170,330,490,580,650].includes(a); // blocos com lojas ou entradas na frente: térreo só parede
    bFac(a,0,b-a,56,c,i*5+2,loja?2:1);
    R(shd(c,.66),a,0,b-a,2);R(shd(c,1.22),a,2,b-a,1); // platibanda
  });
  for(let i=0;i<30;i++)R('#00000038',(i*47)%(CW-10),(i*29)%36,3,10+i%12);
  drawLuxoFachada();
  R('#c43d6b',262,36,20,4);R('#3dc4a8',270,41,12,3);R('#e8c14a',286,38,10,5);
  R('#2e2218',336,38,16,18);R('#b89a52',348,48,2,2);
  // garagem: porta dupla de metal
  R('#2a2d33',361,33,44,23);R('#7a7f86',363,35,19,21);R('#868b92',383,35,19,21);R('#2a2d33',382,35,1,21);
  for(let gy=39;gy<56;gy+=4){R('#5f646b',363,gy,19,1);R('#6a6f76',383,gy,19,1)}
  R('#e8c14a',376,44,2,5);R('#e8c14a',387,44,2,5);R('#a8323e',361,30,44,3);
  // Mercado: toldo listrado com babado, vitrines frias e porta de vidro
  R('#a8323e',172,34,76,8);for(let i=0;i<9;i++)R('#e8e0d0',176+i*8,34,4,8);
  for(let i=0;i<19;i++)R(i%2?'#e8e0d0':'#a8323e',172+i*4,42,4,2);
  R('#14110e',172,33,76,1);R('#00000044',172,44,76,3);R('#ffffff22',172,34,76,1);
  for(const [wx,ww] of [[173,24],[219,28]]){
    R('#14110e',wx,43,ww,13);R('#bcd8d0',wx+1,44,ww-2,10);R('#8ab0a8',wx+1,44,ww-2,1);
    R('#5a6a66',wx+1,49,ww-2,1);R('#5a6a66',wx+1,53,ww-2,1);
    for(let i=0;i<(ww-4)/4;i++){R(['#c28a3a','#a8323e','#d9cfc0','#5f8f9a','#3f6b3a','#e8c14a','#c28a3a'][i%7],wx+2+i*4,46,3,3);R(['#d9cfc0','#c28a3a','#5f8f9a','#a8323e','#e8c14a','#3f6b3a','#d9cfc0'][i%7],wx+2+i*4,50,3,3)}
    R('#ffffff30',wx+2,44,3,9);R('#ffffff18',wx+6,44,2,9);R('#6a6f76',wx-1,55,ww+2,1);
  }
  R('#14110e',199,41,18,15);R('#e6dca0',200,42,16,14);R('#fff6c8',201,43,6,12);R('#cdbf80',209,43,6,12);R('#14110e',207,42,2,14);
  R('#b89a52',205,49,1,3);R('#b89a52',210,49,1,3);R('#a8323e',211,44,4,2);R('#e8e0d0',212,45,2,1);
  R('#14110e',185,18,52,15);R('#1b1d26',186,19,50,13);R('#ff8cc4',186,19,50,1);R('#8a4a6a',186,31,50,1);R('#ffffff14',186,20,50,1);R('#14110e',5,15,68,14);R('#1b1d26',6,16,66,12);R('#8a5a2a',6,16,66,1);R('#5a3a1a',6,27,66,1);R('#ffffff10',6,17,66,1);R('#6a6a62',7,17,2,2);R('#6a6a62',70,17,2,2);R('#6a6a62',7,25,2,2);R('#6a6a62',70,25,2,2);R('#4a4a46',12,10,1,5);R('#4a4a46',66,10,1,5);R('#7a4a22',24,18,1,4);R('#7a4a22',50,24,1,3);
  g.globalAlpha=.07;R('#ff8cc4',182,16,58,20);g.globalAlpha=1;
  // Bar dos Amigos
  R('#14110e',493,16,86,16);R('#1b1d26',494,17,84,14);R('#e8872b',494,17,84,1);R('#8a4a1a',494,30,84,1);R('#ffffff14',494,18,84,1);
  R('#7a2a2a',502,34,66,7);for(let i=0;i<8;i++)R('#e8e0d0',506+i*8,34,4,7);
  for(let i=0;i<17;i++)R(i%2?'#e8e0d0':'#7a2a2a',502+i*4,41,i<16?4:2,2);
  R('#14110e',502,33,66,1);R('#00000044',502,43,66,3);R('#ffffff22',502,34,66,1);
  // vitrine escura com neon de caneca e porta de madeira com vidros
  R('#14110e',494,43,29,13);R('#3a2218',495,44,27,11);R('#2a1810',495,44,27,2);
  R('#ff5a8a',498,48,9,1);R('#ff5a8a',498,50,6,1);R('#ffb060',512,46,6,1);R('#e8c14a',513,47,4,6);R('#fff2c0',513,47,4,2);R('#ffb060',518,48,2,3);
  R('#ffffff1c',496,45,3,9);R('#6b4a2e',494,55,29,1);
  g.globalAlpha=.12;R('#ff5a8a',494,44,16,11);R('#ffb060',510,44,12,11);g.globalAlpha=1;
  R('#14110e',525,40,20,16);R('#3a2218',526,41,18,15);R('#6a3a20',528,42,6,13);R('#6a3a20',536,42,6,13);
  R('#e8a050',529,43,4,5);R('#e8a050',537,43,4,5);R('#f0c080',529,43,4,1);R('#f0c080',537,43,4,1);R('#4a2a18',533,42,2,14);R('#b89a52',532,50,1,3);R('#b89a52',536,50,1,3);
  R('#14110e',555,43,10,12);R('#e8c14a',556,44,8,10);R('#fff2c0',558,46,4,4);R('#8a6a1a',556,53,8,1);R('#a8884a',560,44,1,10);
  g.globalAlpha=.12;R('#ffe8a0',550,39,20,20);g.globalAlpha=1;
  g.font='9px Pixelify Sans,monospace';
  g.fillStyle='#ff8cc4';g.fillText('MERCADO',190,29);
  g.fillStyle='#e8c14a';g.fillText('FERRO-VELHO',8,26);
  g.fillStyle='#ffb060';g.fillText('BAR DOS AMIGOS',497,28,78);
  // ferro-velho: galpão de chapa ondulada, paletes, máquina de lavar velha, portão aberto e cerca com pneus
  R('#14110e',7,29,74,27);R('#6a6a62',8,30,72,26);
  for(let x=8;x<80;x+=3){R('#7a7a72',x,30,1,26);R('#55554e',x+1,30,1,26)}
  R('#8a8a80',8,30,72,1);R('#00000044',8,31,72,3);
  R('#8a4a22',14,32,2,8);R('#7a3e1c',15,39,1,6);R('#8a4a22',36,32,1,6);R('#9a5a2a',72,32,2,10);R('#6a3a1a',45,33,1,4);
  R('#7a7a6a',22,35,9,5);R('#5a5a52',22,35,9,1);R('#5a5a52',22,39,9,1);R('#5a5a52',22,35,1,5);R('#5a5a52',30,35,1,5);R('#3a3a36',24,37,1,1);R('#3a3a36',28,37,1,1);
  R('#14110e',13,43,18,13);for(let k=0;k<3;k++){R('#7a5a3a',14,44+k*4,16,3);R('#9a7a52',14,44+k*4,16,1);R('#4a3220',14,47+k*4,16,1)}R('#4a3220',15,44,2,12);R('#4a3220',27,44,2,12);
  R('#14110e',41,39,22,17);R('#d9d4cc',42,40,20,16);R('#f0ece4',42,40,20,1);R('#b8b2a6',42,42,20,1);R('#8a8478',42,54,20,2);R('#3a4a5a',48,44,8,8);R('#14110e',49,45,6,6);R('#6a8aa0',50,46,4,4);R('#9ab4c8',50,46,2,1);R('#a8323e',44,41,3,1);R('#8a4a22',58,50,3,3);
  R('#14110e',59,37,18,19);R('#3a3a36',60,38,16,18);R('#0e0e10',62,40,12,16);R('#5a5a52',60,38,16,2);R('#4a4a46',61,38,1,18);R('#4a4a46',75,38,1,18);
  R('#ffe9a0',66,34,4,2);R('#8a8478',65,33,6,1);g.globalAlpha=.1;R('#ffe9a0',58,32,22,14);g.globalAlpha=1;
  R('#8a8a8a',81,30,8,26);for(let x=81;x<89;x+=2)R('#5a5a5a',x,30,1,26);for(let y=32;y<56;y+=3)R('#6a6a6a',81,y,8,1);R('#14110e',80,29,1,27);
  R('#1a1a1c',81,50,8,6);R('#3a3a3e',82,51,6,4);R('#1a1a1c',84,52,2,2);R('#1a1a1c',82,45,7,5);R('#3a3a3e',83,46,5,3);R('#1a1a1c',85,47,1,1);
  band(0,CW,56); // Rua 1
  drawLuxoTapete();

  drawRua2();drawOeste();drawSul();drawLamps();
  if(day()<2){
    // mendigo deitado de lado, do tamanho de um NPC comum (cerca de 22x9): papelão, gorro, casaco, cobertor, sapatos
    R('#00000038',297,71,25,2);
    R('#8a6f4a',296,69,27,3);R('#a8885a',298,69,8,1);R('#6a5238',296,71,27,1);
    R('#3f6b3a',295,66,2,5);R('#5a8a5a',295,67,1,3);R('#e8e0d0',295,69,2,1);
    R('#c9a07a',299,63,6,6);R('#a8805a',299,68,6,1);R('#6a6a62',300,67,4,2);R('#2a1e14',301,65,1,1);R('#3a3f55',298,62,7,3);R('#4a5070',299,62,5,1);
    const resp=Math.sin(performance.now()/1000*1.6)>.2?0:1;
    R('#4a3f35',305,63+resp,8,7-resp);R('#5a4e42',305,63+resp,8,1);R('#3a3128',305,69,8,1);R('#6a5a3a',308,65+resp,2,2);R('#2a2218',306,66,1,1);
    R('#c9a07a',312,67,2,2);
    R('#6a2e2e',313,63,6,7);R('#8a4040',313,63,6,1);R('#4a1e1e',313,69,6,1);R('#a85a5a',315,65,1,1);
    R('#14110e',319,64,3,2);R('#14110e',319,67,3,2);R('#6a5a4a',320,64,1,1);
  }
  for(const [k,x,y,w,h] of [['junk',60,38,16,18],['shop',200,42,16,14],['office',176,216,16,16],['obraCasa',466,360,14,24],['igreja',253,566,18,22]])if(!aberto(k)&&!(k==='obraCasa'&&obraPronta)){g.globalAlpha=.5;R('#000',x,y,w,h);g.globalAlpha=1;R('#a8323e',x,y+Math.floor(h/2)-3,w,6);R('#e8e0d0',x+2,y+Math.floor(h/2)-1,w-4,2)}
  for(const c of CN)if(!c.g){ // latinhas: em pé, deitadas ou amassadas, com rótulos de cores diferentes e um brilho de vez em quando
    const v=mod(c.x*7+c.y*3,5),lb=['#c8402f','#3a6ab0','#3a8a4a','#d8a830','#c8402f'][v],x=c.x,y=c.y;
    g.globalAlpha=.3;R('#0a0a10',x-1,y+4,6,2);g.globalAlpha=1;
    if(v===1||v===4){ // deitada
      R('#8a8d92',x-1,y+2,5,3);R('#c9ccd0',x-1,y+1,5,3);R('#e8eaee',x-1,y+1,5,1);R(lb,x+1,y+1,2,3);R('#6a6d72',x+3,y+2,1,2);R('#a8abb0',x-1,y+2,1,2);
    }else if(v===3){ // amassada
      R('#8a8d92',x,y+3,4,2);R('#c9ccd0',x,y+2,4,2);R('#e8eaee',x+1,y+2,2,1);R(lb,x+1,y+3,1,1);R('#a8abb0',x-1,y+4,2,1);
    }else{ // em pé
      R('#8a8d92',x,y+4,3,1);R('#c9ccd0',x,y,3,4);R('#e8eaee',x,y,3,1);R(lb,x,y+2,3,1+(v===0?1:0));R('#6a6d72',x+2,y+1,1,3);
    }
    if(Math.sin(clock*3+x*.7+y*.3)>.93)R('#ffffff',x+1,y+((v===1||v===4)?1:0),1,1);
  }
  if(carro.loc==='rua'&&!dirigindo&&carro.reg!=='resid')drawCarro(carro.x,carro.y,carro.a||0,carro.o,carro.f);
  for(const [x,y] of BINS){if(x<VX0-12||x>VX1+12||y<VY0-14||y>VY1+4)continue;g.globalAlpha=.3;R('#14121a',x+1,y+10,10,2);g.globalAlpha=1;binSprite(x,y)}
}
function binSprite(x,y){R('#24462c',x,y,9,11);R('#2f5a3a',x+1,y+1,7,10);R('#3f7a4e',x+1,y+3,1,6);R('#24462c',x+4,y+3,1,7);R('#1f3f28',x,y+9,9,2);R('#1f3f28',x-1,y-1,11,2);R('#3f7a4e',x-1,y-1,11,1);R('#d4cfc4',x+2,y-2,3,1);R('#8a5a2a',x+6,y-2,2,1);R('#e8e0d0',x+3,y+5,3,2);R('#a8323e',x+4,y+5,1,1)}
function drawRua2(){
  const D=176;
  const B=[[0,52,'#3c3f4a'],[52,140,'#44515a'],[140,230,'#4a4660'],[230,300,'#54465a'],[300,390,'#4a5058'],[390,500,'#3c4350'],[500,590,'#4a5e54'],[590,720,'#44485a']];
  R('#3c3f4a',0,146,CW,30);
  B.forEach(([a,b,c],i)=>{
    if(b<VX0||a>VX1)return;
    const loja=[140,230,390,500].includes(a); // psiquiatria, aluga-se, farmácia: térreo só parede (as portas são desenhadas à mão)
    bRoof(a,146,b-a,30,c,i*5+9);
    bFac(a,D,b-a,56,c,i*5+9,loja?2:1);
    R(shd(c,.66),a,D,b-a,2);R(shd(c,1.22),a,D+2,b-a,1); // platibanda
  });
  for(let i=0;i<20;i++)R('#00000038',(i*53+20)%(CW-10),D+(i*23)%36,3,10+i%12);
  R('#e8c14a',240,D+36,22,4);R('#c43d6b',246,D+41,14,3);
  // loja fechada (antigo ponto da farmácia)
  R('#d9cfc0',420,D+24,48,14);R('#3a3a40',434,D+40,16,16);R('#2a2a30',434,D+44,16,2);R('#2a2a30',434,D+50,16,2);
  // farmácia (agora no extremo leste): telhado próprio e fachada inteira desenhados aqui, por cima do prédio genérico
  if(!(590<VX0||500>VX1||146>VY1||232<VY0)){
    const X=500,k=luzNoite(),pul=.85+.15*Math.sin(t*3),ga=a=>{g.globalAlpha=a};
    // ---- telhado visto de cima: laje com telhas de fibrocimento, caixa-d'água, ar-condicionado, antena, folhas e cruz pequena
    R('#3a4440',X,146,90,30);
    for(let y=147,r=0;y<174;y+=4,r++){R(r%2?'#56625c':'#5c6862',X+1,y,88,3);for(let x=X+1+(r%2)*5;x<X+89;x+=10)R('#4a5650',x,y,1,3)}
    R('#6a7670',X+1,147,88,1);R('#2e3632',X,174,90,2);
    R('#4a5650',X+14,154,8,6);R('#4a5650',X+60,166,10,4);R('#4e5a54',X+40,150,6,3); // telhas trocadas, mais escuras
    R('#7a5a2a',X+30,166,2,1);R('#8a6a2a',X+72,152,2,1);R('#6a4a22',X+50,170,1,1);R('#7a5a2a',X+8,169,2,1); // folhas secas
    R('#2a3036',X+64,149,18,13);R('#3a6a9a',X+65,150,16,11);R('#4a7aaa',X+65,150,16,2);R('#2a4a70',X+65,159,16,2);R('#2a3036',X+71,147,4,3); // caixa-d'água
    R('#8a8e96',X+6,150,14,10);R('#a8acb4',X+6,150,14,1);pkDisc('#4a4e56',X+13,155,3,3);R('#6a6e76',X+13,155,1,1);R('#1e2026',X+19,157,6,1); // condensadora
    R('#2a2a30',X+46,156,1,10);R('#2a2a30',X+43,158,7,1);R('#2a2a30',X+44,161,5,1); // antena
    R('#3fbf6a',X+36,165,2,6);R('#3fbf6a',X+34,167,6,2);R('#1e5a34',X+34,169,6,1); // cruz pequena no topo
    if(k>.1){ga(.25*k*pul);R('#6fffa8',X+4,172,82,4);ga(1)} // luz do letreiro vazando pela borda
    // ---- parede: azulejo verde-menta gasto embaixo, reboco claro em cima
    R('#9ab4a6',X,176,90,56);R('#b4cabe',X,176,90,2);R('#7a948a',X,178,90,1);
    for(let y=181;y<192;y+=3)for(let x=X+(y%2)*2;x<X+90;x+=7)R('#a8c0b4',x,y,3,1);
    R('#c8d8d0',X,208,90,24);for(let y=210;y<232;y+=4)R('#a8bcb2',X,y,90,1);for(let y=208,r=0;y<232;y+=4,r++)for(let x=X+(r%2)*4;x<X+90;x+=8)R('#a8bcb2',x,y,1,4);
    ga(.3);R('#4a5a3a',X+8,178,4,10);R('#4a5a3a',X+9,188,2,4);R('#4a5a3a',X+44,178,3,8);R('#4a5a3a',X+82,178,4,12);R('#5a4a3a',X+2,224,30,8);ga(1); // umidade escorrendo e sujeira de rua
    R('#8a5a44',X+86,184,4,5);R('#a86a50',X+86,184,4,1);R('#6a4a3a',X+87,186,3,1);R('#d0dcd4',X+85,183,5,1); // reboco caindo mostrando tijolo
    pkLine('#6a7e74',X+22,180,X+25,186);pkLine('#6a7e74',X+25,186,X+23,191); // rachadura
    R('#c43d6b',X+52,182,4,1);R('#c43d6b',X+55,183,3,2);R('#3a3a40',X+58,182,4,1);R('#3a3a40',X+60,184,3,1); // grafite ilegível
    R('#e8c14a',X+30,183,4,3);R('#e8e0d0',X+35,182,3,4);R('#a8323e',X+35,183,3,1); // adesivos
    // câmera com luz vermelha (canto superior esquerdo)
    R('#3a3d44',X+3,179,2,3);R('#c8ccd0',X+2,182,6,3);R('#2a2a30',X+1,183,2,2);R(Math.floor(t*1.5)%2?'#ff3a3a':'#7a1a1a',X+7,182,1,1);
    // ar-condicionado de parede pingando, com fio solto
    R('#1e2026',X+66,178,16,9);R('#c8ccd0',X+67,179,14,7);R('#e0e4e8',X+67,179,14,1);for(let x=X+69;x<X+80;x+=2)R('#9aa0a8',x,181,1,4);R('#2a2a30',X+81,185,1,6);R('#2a2a30',X+82,190,2,1);
    const pg=(t*1.4)%1;R('#8ac0d8',X+70,187+Math.floor(pg*5),1,1);ga(.4);R('#6a8aa0',X+68,192,5,1);ga(1);
    // letreiro luminoso FARMÁCIA com cruz neon (letra C piscando)
    if(k>.05){ga(.18*k*pul);R('#6fffa8',X+4,190,84,20);ga(1)}
    R('#0e1418',X+5,192,68,15);R('#1b2328',X+6,193,66,13);R('#2a3a36',X+6,193,66,1);
    g.font='9px Pixelify Sans,monospace';g.fillStyle=k>.3?'#a8ffcc':'#6fd08c';g.fillText('FARMÁCIA',X+10,203,58);
    if(Math.floor(t*2.3)%5===0||Math.sin(t*17)>.92){const wa=g.measureText('FARMÁ').width*(58/Math.max(58,g.measureText('FARMÁCIA').width));R('#1b2328',X+10+wa,195,5,9)}
    R('#0e1418',X+74,191,14,15);R('#1b2328',X+75,192,12,13);
    R(k>.3?'#8affb8':'#3fbf6a',X+79,193,4,11);R(k>.3?'#8affb8':'#3fbf6a',X+76,196,10,4);R('#c8ffd8',X+80,194,1,9);
    if(k>.05){ga(.22*k*pul);R('#6fffa8',X+73,189,16,19);ga(1)}
    // grade de segurança enrolada acima da porta
    R('#5a5e66',X+36,206,20,3);R('#8a8e96',X+36,206,20,1);R('#3a3d44',X+36,208,20,1);R('#3a3d44',X+35,206,1,3);R('#3a3d44',X+56,206,1,3);
    // toldo listrado gasto, com ponta rasgada caindo
    for(let i=0;i<10;i++){const c=i%2?'#e8f2ec':(i===3||i===7?'#5a9f72':'#3a8f5a');R(c,X+4+i*8,209,8,6)}
    R('#2a6a44',X+4,214,80,1);for(let i=0;i<10;i++)R(i%2?'#c8d8d0':'#2a7a4a',X+4+i*8,215,8,1);
    R('#3a8f5a',X+84,209,4,3);R('#3a8f5a',X+86,212,2,5);R('#2a6a44',X+87,215,1,3); // ponta rasgada caída
    R('#ffffff30',X+4,209,80,1);ga(.35);R('#1a2a22',X+4,216,80,3);ga(1); // sombra do toldo na parede
    // vitrine com produtos e reflexo
    R('#1e2a26',X+3,217,32,15);R(k>.3?'#d8f0e0':'#a8c8c0',X+4,218,30,13);
    R('#e8e0d0',X+6,226,5,5);R('#3fbf6a',X+6,227,5,1);R('#a8323e',X+12,225,4,6);R('#e8e0d0',X+12,225,4,1);R('#c28a3a',X+17,224,3,7);R('#7a5a2a',X+17,224,3,1);
    R('#e8e0d0',X+22,221,3,9);R('#a8323e',X+23,222,1,6); // termômetro de papelão
    R('#e8c14a',X+26,219,7,6);R('#a8323e',X+27,220,5,1);R('#a8323e',X+27,222,4,1); // cartaz de promoção
    R('#e8e0d0',X+5,219,5,4);R('#3a5a8a',X+6,220,3,1);R('#c8c0b0',X+9,222,1,1); // aviso de cartão amassado
    R('#ffffff40',X+8,218,2,13);R('#ffffff40',X+10,218,1,13);R('#ffffff24',X+26,226,6,1);
    if(k>.3){ga(.2*k);R('#c8ffd8',X+2,230,34,4);ga(1)}
    // porta de vidro, adesivo 24H, placa ABERTO acesa, maçaneta e sensor
    R('#1e2a26',X+37,215,18,17);R(k>.3?'#c8f0d8':'#9ac8c0',X+38,216,16,16);R('#e6f0e6',X+38,216,16,1);R('#2a3a36',X+46,216,1,16);
    R('#ffffff40',X+40,218,2,12);
    R('#e8e0d0',X+39,219,6,4);R('#3fbf6a',X+40,220,4,2); // 24H
    R('#1b2328',X+48,219,5,3);R(Math.floor(t*.7)%7?'#ff6a3a':'#7a3a2a',X+49,220,3,1); // ABERTO
    R('#c8ccd0',X+44,224,1,4);R('#c8ccd0',X+48,224,1,4);
    R('#3a3d44',X+44,213,4,2);R(Math.sin(t*2)>0?'#ff3a3a':'#5a1a1a',X+45,213,1,1); // sensor
    if(k>.3){ga(.25*k);R('#c8ffd8',X+36,232,20,3);ga(1)}
    // placas ENTREGA e PLANTÃO
    R('#e8e0d0',X+59,217,26,7);R('#3a8f5a',X+59,217,26,1);R('#e8e0d0',X+59,225,26,7);R('#a8323e',X+59,225,26,1);
    g.font='7px Pixelify Sans,monospace';g.fillStyle='#2a3a36';g.fillText('ENTREGA',X+61,224,22);g.fillStyle='#7a1f2c';g.fillText('PLANTÃO',X+61,231,22);
    // contorno e cantos
    R('#2e3832',X,176,1,56);R('#2e3832',X+89,176,1,56);R('#d8e4dc',X+1,176,1,56);
  }
  R('#3a2a40',176,D+40,16,16);R('#b89a52',188,D+48,2,2);R('#1b1d26',152,D+19,66,13);
  g.font='9px Pixelify Sans,monospace';
  g.fillStyle='#a8323e';g.fillText('ALUGA-SE',424,D+34);
  g.fillStyle='#b9a3e8';g.fillText('PSIQUIATRIA',154,D+29);
  band(0,CW,D+56); // Rua 2
  R('#3c3f4a',0,D+146,CW,30);
  for(let x=0;x<CW;x+=40){R('#2e303a',x+4,D+152,32,24);R('#454854',x+4,D+158,32,2);R('#454854',x+4,D+166,32,2)}
  for(const a of [6,315,624])vcon(a,146,232,128,250); // ligações entre a Rua 1 e a Rua 2 (calçada 146..232, pista 128..250)
}
// ---------- Farmácia: caixa e prateleiras ----------
const FARM={cura:20,itens:[
 {k:'cura',n:'Sanavit Forte',p:2500,d:'Recupera TODA a sua vida de uma vez. Dose única. Se a vida já estiver cheia, não gasta.'},
 {k:'curativo',n:'Curabem',p:500,d:'Fecha o ferimento e recupera 20 de vida. Pequeno, dá para guardar na mochila para os momentos críticos.'},
 {k:'mela',n:'Dormix',p:1250,d:'Melatonina. Faz você dormir mesmo sem torpor suficiente, sem ficar chapado. Tome deitado na cama; cada comprimido vale uma noite.'},
 {k:'alcool',n:'Etanol Chama Viva',p:600,d:'Usado para limpeza. Deixar longe do alcance de crianças.'}
],prat:[
 {k:'cura',x:26,y:64},{k:'curativo',x:52,y:64},{k:'mela',x:202,y:64},{k:'alcool',x:28,y:122},{k:'abst',x:212,y:122}
],abst:{n:'Abstinil',d:'Remédio para o álcool. Está esgotado no momento. Volte outro dia.'}};
let fcesta={},farmAviso='',pratAtual=0;
OBS.pharm.unshift(...FARM.prat.map((p,i)=>({x:p.x,y:p.y,my:-14,r:22,f(){prateleira(i)}})));
const fcestaN=()=>Object.values(fcesta).reduce((a,b)=>a+b,0);
const fcestaTotal=()=>FARM.itens.reduce((a,it)=>a+(fcesta[it.k]||0)*it.p,0);
function farmacia(){ // caixa (a recepcionista): tudo se compra aqui e vai direto para a mochila
  if(dlg||P.dead)return;relMeet('farmacia');farmAviso='';fcesta={};bagMode='farm';bagOpen=true;$('bag').hidden=false;ui=true;renderFarm();
}
function renderFarm(){
  let h='<div class="it"><b>Caixa · Farmácia</b><span>'+(farmAviso||'O que vai levar?')+'</span><span>'+fm(money)+'</span></div>';
  for(const it of FARM.itens)h+='<div class="it"><span>'+it.n+' · '+fm(it.p)+(pack[it.k]?' (na mochila: '+pack[it.k]+')':'')+'</span><button class="b" data-j="fpeg" data-k="'+it.k+'"'+(money<it.p?' disabled':'')+'>Comprar</button></div>';
  h+='<div class="it"><button class="b" data-x="1">Sair</button></div>';
  $('bag').innerHTML=h;
}
function farmPagar(){
  const c=fcestaTotal();if(!fcestaN())return;
  if(money<c){farmAviso='Falta dinheiro. A cesta custa '+fm(c)+'.';return renderFarm()}
  money-=c;for(const it of FARM.itens)pack[it.k]+=fcesta[it.k]||0;
  fcesta={};farmAviso='Pago: '+fm(c)+'. Está tudo na mochila.';renderFarm();
}
function farmDevolver(){fcesta={};farmAviso='Devolvido.';renderFarm()}
function prateleira(i){
  if(dlg||P.dead)return;pratAtual=i;bagMode='prat';bagOpen=true;$('bag').hidden=false;ui=true;renderPrat();
}
function renderPrat(){
  const pr=FARM.prat[pratAtual],it=pr.k==='abst'?null:FARM.itens.find(x=>x.k===pr.k),info=it||FARM.abst;
  let h='<div class="it"><b>'+info.n+(it?' · '+fm(it.p):'')+'</b><span>'+info.d+'</span><span>'+fm(money)+'</span></div>';
  h+='<div class="it"><span>'+(it?'Só se compra no caixa.':'')+'</span><button class="b" data-x="1">Deixar</button></div>';
  $('bag').innerHTML=h;
}
function farmPegar(k){ // compra no caixa: paga na hora e vai direto para a mochila
  const it=FARM.itens.find(x=>x.k===k);if(!it)return;
  if(money<it.p){farmAviso='Falta dinheiro. '+it.n+' custa '+fm(it.p)+'.';return renderFarm()}
  money-=it.p;pack[k]=(pack[k]||0)+1;
  farmAviso='Comprou '+it.n+' por '+fm(it.p)+'. Está na mochila.';renderFarm();
}
function drawPharm(){
  // Farmácia por dentro: limpa e fria (menta e branco), mas gasta. Só visual: colisões, interações e lógica iguais.
  const T=t,ga=a=>{g.globalAlpha=a},sh=(x,y,w,h)=>{ga(.3);R('#1a2a30',x,y,w,h);ga(1)},pisca=Math.floor(T*9)%23===0||Math.sin(T*13)>.97;
  // ---------- piso xadrez frio, com rachaduras, manchas e marcas de sapato ----------
  for(let y=36;y<176;y+=16)for(let x=0;x<240;x+=16){const q=rhs(x+5,y+9),w=(x+y)/16%2;R(w?'#c4d6cc':'#dfe8e2',x,y,16,16);R('#aebfb6',x,y+15,16,1);R('#aebfb6',x+15,y,1,16);R(w?'#d0e0d6':'#ecf2ee',x,y,15,1);
    if(q>.9){R('#9aaca2',x+4,y+5,1,4);R('#9aaca2',x+5,y+9,3,1)}else if(q<.08)R('#b8c4a8',x+6,y+7,4,3)}
  for(let i=0;i<7;i++){R('#b0c0b8',118+(i%2)*7,92+i*10,3,2);R('#b0c0b8',132+(i%2)*6,96+i*10,3,2)} // pegadas até o balcão
  ga(.35);R('#8aa8a0',44,128,6,3);R('#8a9a88',182,150,8,3);ga(1);
  // ---------- parede de fundo ----------
  R('#3f7f6a',0,0,240,36);R('#4a8a74',0,3,240,18);for(let x=0;x<240;x+=12)R('#3a7462',x,3,1,18);
  R('#e8f2ec',0,21,240,2);R('#2f6a58',0,23,240,13);R('#1e4a3e',0,34,240,2);
  ga(.3);R('#2a4a3a',30,3,6,14);R('#2a4a3a',196,3,4,10);ga(1);
  // cano aparente e goteira
  R('#8a8e96',230,0,4,36);R('#a8acb4',230,0,1,36);R('#6a6e76',229,10,6,2);R('#8a8e96',150,0,80,3);R('#a8acb4',150,0,80,1);R('#6a6e76',152,0,2,4);
  const gp=(T*.9)%1;if(gp<.75)R('#8ac0d8',152,4+Math.floor(gp*120),1,2);
  ga(.45);R('#7aa0b0',146,124,13,4);R('#7aa0b0',148,123,8,1);ga(1);if(gp>.75){R('#c8e8f0',148,125,9,1)}else R('#c8e8f0',150,125,4,1); // poça da goteira
  // lâmpadas fluorescentes (uma treme)
  for(const [lx,f] of [[36,0],[176,1]]){R('#5a6a6a',lx,0,30,2);R(f&&pisca?'#8a9a9a':'#f0fff8',lx+2,1,26,1)}
  ga(.05);R('#e8fff4',20,36,62,120);if(!pisca)R('#e8fff4',160,36,62,120);ga(1);
  // letreiro FARMÁCIA com cruz e halo
  ga(.18);R('#8affb8',58,2,124,22);ga(1);
  R('#1a2a26',60,4,120,17);R('#e8f2ec',61,5,118,15);R('#d0e0d6',61,18,118,2);
  R('#3fbf6a',66,6,4,13);R('#3fbf6a',62,10,12,4);R('#8affb8',67,7,1,11);
  g.font='9px Pixelify Sans,monospace';g.fillStyle='#2f6a58';g.fillText('FARMÁCIA',78,17,60);
  R('#3fbf6a',146,8,30,10);R('#e8f2ec',147,9,28,8);g.font='7px Pixelify Sans,monospace';g.fillStyle='#2f6a58';g.fillText('DROGARIA',149,16,25);
  // cartaz desbotado de campanha, aviso "receita retida", relógio e calendário
  R('#8aa89a',8,4,24,17);R('#c8d8cc',9,5,22,15);R('#d8a0a0',11,7,8,6);R('#e8f2ec',13,9,4,2);R('#9ab0a4',20,7,9,2);R('#9ab0a4',20,11,7,1);R('#9ab0a4',11,15,18,1);R('#9ab0a4',11,17,14,1);
  R('#a8323e',35,4,24,17);R('#f2efe6',36,5,22,15);g.font='7px Pixelify Sans,monospace';g.fillStyle='#7a1f2c';g.fillText('RECEITA',37,12,20);g.fillText('RETIDA',38,19,18);
  R('#1a2a26',190,4,14,14);R('#f2efe6',191,5,12,12);R('#1a2a26',196,7,1,5);R('#1a2a26',196,11,4,1);R('#a8323e',197,11,1,1);
  R('#e8e0d0',208,4,14,16);R('#3fbf6a',208,4,14,4);for(let i=0;i<12;i++)R(i<8?'#a8323e':'#8a8478',210+(i%4)*3,10+(i/4|0)*3,2,1);
  // prateleiras de remédio atrás do balcão
  R('#1e4a3e',68,23,104,12);for(const sy of [27,33]){R('#e8f2ec',68,sy,104,1)}
  for(let i=0;i<24;i++){const c=['#e8e0d0','#7fb0c0','#c28a3a','#a8323e','#3a8f5a','#d8a0c0'][i%6],h=3+(i*7)%3;R(c,70+i*4,27-h,3,h);R(c,71+((i*5)%92),33-2,3,2)}
  // ---------- prateleiras laterais (altas, encostadas na parede) ----------
  for(const sx of [12,176]){
    sh(sx,56,52,3);
    R('#2a3a36',sx-1,22,54,35);R('#e8f2ec',sx,23,52,33);R('#c8d8d0',sx,23,52,1);
    for(const sy of [31,40,48,55])R('#9ab0a6',sx,sy,52,1);
    R('#6a7e74',sx,23,1,33);R('#6a7e74',sx+51,23,1,33);
  }
  // produtos variados nas prateleiras de cima (algumas caixas tombadas), etiquetas de preço
  for(const [sx,sd] of [[12,1],[176,7]])for(let r=0;r<2;r++)for(let i=0;i<10;i++){
    const q=rhs(sx+i*3+r,sd+r*5),c=['#e8e0d0','#7fb0c0','#c28a3a','#a8323e','#3a8f5a','#d8a0c0','#e8c14a','#5a7ab0'][Math.floor(q*8)],hh=4+Math.floor(q*4),x=sx+2+i*5,y=(r?39:30);
    if(q>.9){R(c,x,y-2,4,2)}else{R(c,x,y-hh,4,hh);R(shd(c,1.25),x,y-hh,4,1);R(shd(c,.75),x+3,y-hh,1,hh)}
  }
  for(const sx of [12,176])for(let i=0;i<6;i++)R('#e8c14a',sx+4+i*8,32,3,1);
  // 1. Sanavit Forte (26,64): frascos grandes âmbar com rótulo verde
  for(let i=0;i<3;i++){const x=14+i*8;R('#5a3a14',x,41,6,7);R('#c88a3a',x,42,6,6);R('#e8a850',x,42,1,6);R('#3fbf6a',x,44,6,2);R('#e8f2ec',x+1,40,4,1);R('#5a3a14',x+1,39,4,1)}
  R('#5a3a14',16,49,10,6);R('#c88a3a',16,50,10,5);R('#e8a850',16,50,1,5);R('#3fbf6a',16,51,10,2);R('#e8f2ec',18,48,6,1); // o frasco grande
  R('#e8c14a',27,52,8,3);R('#2a3a36',28,53,6,1);
  // 2. Curabem (52,64): caixinhas de curativo
  for(let r=0;r<2;r++)for(let i=0;i<4;i++){const x=39+i*6,y=r?49:41;R('#e8e0d0',x,y,5,6);R('#d8a0a0',x,y,5,2);R('#a8323e',x+2,y+3,1,2);R('#a8323e',x+1,y+4,3,0+1)}
  R('#e8c14a',52,55,8,1);
  // 3. Dormix (202,64): caixinhas azul-noite com lua
  for(let r=0;r<2;r++)for(let i=0;i<7;i++){const x=178+i*7,y=r?49:41,tomb=r===1&&i===5;
    if(tomb){R('#1e2a5a',x,y+3,6,3);R('#e8e0b0',x+1,y+4,1,1);continue}
    R('#1e2a5a',x,y,6,6);R('#2a3a7a',x,y,6,1);R('#e8e0b0',x+1,y+2,2,2);R('#1e2a5a',x+2,y+2,1,1);R('#8a9ad8',x+4,y+4,1,1)}
  R('#e8c14a',200,55,8,1);
  // ---------- balcão central: laminado, acrílico, caixa, cartão, sino, balinhas, papéis, caneca ----------
  // balconista (cansado, pisca devagar)
  person(112,55,{h:'#3a2a1a',s:'#c9a07a',b:'#e8f2ec',l:'#2a2f3a'});
  R('#d8e0dc',107,47,10,1);R('#3a8f5a',109,48,3,2);R('#e8e0d0',114,49,2,2); // gola do jaleco e crachá
  R('#a8805a',110,46,1,1);R('#a8805a',113,46,1,1); // olheiras
  if(Math.floor(T*.6)%5===0||Math.sin(T*2.1)>.96){R('#c9a07a',110,45,1,1);R('#c9a07a',113,45,1,1)} // pisca devagar
  sh(78,72,88,3);
  R('#2a3a36',75,55,90,18);R('#e8e8e0',76,56,88,5);R('#ffffff',76,56,88,1);R('#c8c8c0',76,60,88,1);
  R('#a8c8c0',76,61,88,9);R('#c8e0d8',76,61,88,1);for(let x=80;x<164;x+=14)R('#8ab0a8',x,62,1,7);R('#ffffff50',82,62,2,6);R('#ffffff50',140,62,2,6);
  R('#5a4a3a',76,70,88,2);R('#c9a86a',76,70,88,1); // rodapé de madeira com filete dourado
  R('#2a3a4a',140,49,15,8);R('#3a4a5a',141,50,13,6);R('#7ac0a0',142,51,10,3);R('#c9ccd0',140,56,15,2); // caixa registradora
  R('#2a2a30',130,53,6,4);R('#3a8f5a',131,54,4,1);R('#c8ccd0',131,56,4,1); // máquina de cartão
  R('#c9a86a',90,53,5,3);R('#e8d08a',91,52,3,2);R('#5a4a3a',92,51,1,1); // sino
  R('#c8e0e8',98,52,5,5);R('#e8f4ff',98,52,5,1);R('#a8323e',99,54,1,1);R('#e8c14a',101,55,1,1);R('#3a8f5a',100,55,1,1); // potinho de balas
  R('#e8e0d0',118,53,8,4);R('#d8d0c0',120,52,8,4);R('#3a3a40',121,54,5,1); // papéis
  R('#e8e0d0',156,53,4,4);R('#c8c0b0',160,54,1,2);R('#4a2a1a',157,54,2,1); // caneca
  g.font='9px Pixelify Sans,monospace';g.fillStyle='#3a3a36';g.fillText('CAIXA',100,70);
  // ---------- 4. Etanol Chama Viva (28,122): expositor baixo no chão, com aviso de perigo ----------
  sh(14,112,28,3);
  R('#2a3a36',13,97,30,16);R('#8a9a94',14,98,28,14);R('#a8b8b0',14,98,28,2);R('#6a7a74',14,110,28,2);
  for(let r=0;r<2;r++)for(let i=0;i<5;i++){const x=16+i*5,y=r?105:100;R('#e8eef0',x,y,4,5);R('#ff8a3a',x,y+2,4,2);R('#3a5a8a',x+1,y-1,2,1)}
  R('#e8c14a',36,93,7,6);R('#e8c14a',37,92,5,1);R('#1a1a1e',39,94,1,3);R('#1a1a1e',39,98,1,0+1); // triângulo de perigo
  g.font='7px Pixelify Sans,monospace';g.fillStyle='#2a3a36';g.fillText('ETANOL',15,96,20);
  // ---------- 5. Abstinil (212,122): prateleira quase vazia, ESGOTADO ----------
  sh(198,112,28,3);
  R('#2a3a36',197,97,30,16);R('#e8f2ec',198,98,28,14);R('#c8d8d0',198,98,28,1);R('#9ab0a6',198,105,28,1);R('#9ab0a6',198,111,28,1);
  for(let i=0;i<5;i++){R('#d8e4dc',200+i*5,100,4,5);R('#c8d8d0',200+i*5,100,4,1)} // marcas de onde ficavam as caixas
  R('#a8b8b0',201,106,2,2);R('#c8c0b0',214,107,3,1); // poeira e um papelzinho
  R('#7a1f2c',196,90,32,9);R('#a8323e',197,91,30,7);g.font='7px Pixelify Sans,monospace';g.fillStyle='#ffe8e0';g.fillText('ESGOTADO',198,97,28);
  R('#e8c14a',209,109,6,1);
  // ---------- geladeira de vacinas, bebedouro, balança, medidor de pressão, espera ----------
  sh(214,92,16,3);R('#2a3a36',213,63,17,30);R('#e8eef0',214,64,15,28);R('#c8e0e8',215,66,13,16);R('#e8f8ff',215,66,13,1); // geladeira (canto direito)
  for(let r=0;r<3;r++)for(let i=0;i<3;i++)R(['#7fb0c0','#e8e0d0','#d8a0c0'][(i+r)%3],216+i*4,68+r*5,3,3);
  R('#9aa0a8',227,72,1,6);R('#3fbf6a',216,85,2,1);
  sh(11,90,10,2);R('#2a3a36',11,68,10,22);R('#e8eef0',12,69,8,20);R('#7ac0e0',12,64,8,6);R('#a8d8f0',12,64,8,1);R('#3a6a9a',15,74,2,2);R('#a8323e',13,74,1,1); // bebedouro (parede esquerda)
  sh(158,152,12,2);R('#2a3a36',158,136,12,16);R('#e8e8e0',159,137,10,14);R('#2a3a4a',160,138,8,4);R('#7ac0a0',161,139,6,2);R('#a8a8a0',159,148,10,3); // balança de farmácia
  sh(206,152,24,3);R('#3a4a5a',220,128,10,24);R('#e8eef0',221,129,8,9);R('#a8323e',222,131,6,4);R('#1b1d26',223,132,4,2);R('#7ac0a0',222,136,6,1); // medidor de pressão
  R('#2a3a36',206,138,13,14);R('#3a8f5a',207,139,11,9);R('#4a9f6a',207,139,11,1);R('#2a3a36',207,148,2,4);R('#2a3a36',216,148,2,4); // cadeira do medidor
  sh(12,152,30,2);for(const cx of [12,27]){R('#2a3a36',cx,138,14,14);R('#7fb0c0',cx+1,139,12,9);R('#9ac8d8',cx+1,139,12,1);R('#2a3a36',cx+1,148,2,4);R('#2a3a36',cx+11,148,2,4)} // cadeiras de espera
  R('#d8c8a0',15,141,6,4);R('#a8323e',16,142,4,1);R('#c8d8e0',30,142,6,4);R('#3a5a8a',31,143,3,1); // revistas velhas
  sh(46,152,10,2);R('#a85a42',46,144,10,8);R('#c86a4e',46,144,10,1);R('#6a7a3a',48,138,2,6);R('#8a8a3a',51,137,2,7);R('#7a6a2a',46,140,3,2);R('#9a8a3a',53,141,3,1); // planta murcha
  // cesto de promoção e lixeira (perto da porta, fora do corredor)
  sh(76,152,18,2);R('#a8323e',76,142,18,10);R('#c84a52',76,142,18,1);for(let x=78;x<94;x+=3)R('#7a1f2c',x,144,1,8);
  R('#e8e0d0',78,140,4,3);R('#7fb0c0',83,139,4,4);R('#e8c14a',88,140,4,3);R('#e8c14a',80,135,12,4);R('#a8323e',81,136,10,2);
  sh(98,154,6,2);R('#5a5e66',98,146,6,8);R('#7a7e86',98,146,6,1);R('#e8e0d0',99,145,2,1);
  // rodapé sujo
  ga(.25);R('#3a4a40',0,36,240,2);ga(1);
  // ---------- porta de saída: tapete, luz da rua, placa SAÍDA ----------
  R('#2a3a36',0,160,240,16);R('#3f7f6a',0,160,240,1);
  R('#1e2a26',110,158,36,18);R('#9ac8c0',112,160,32,16);R('#c8f0e0',112,160,32,1);R('#2a3a36',127,160,2,16);R('#ffffff40',115,162,2,12);R('#c8ccd0',124,167,2,3);R('#c8ccd0',130,167,2,3);
  R('#0e3a1e',116,151,24,8);R('#3fbf6a',117,152,22,6);g.font='7px Pixelify Sans,monospace';g.fillStyle='#e8fff0';g.fillText('SAÍDA',119,158,18);
  R('#3a4a44',112,144,32,6);R('#4a5a54',113,145,30,4);for(let x=115;x<142;x+=3)R('#3a4a44',x,145,1,4); // capacho
  ga(.15);R('#fff4d0',108,128,40,20);ga(1); // luz da rua entrando
}
function drawOffice(){
  // Psiquiatria por dentro: sala de espera calma e discreta (lilás, madeira e luz amarela), mas com cara de lugar que já viu muita gente cansada.
  // Só visual: colisões (mesa, sofá, mesinha, poltrona, planta, cabideiro) e interações em alcoholic-simulator.html.
  const T=t,ga=a=>{g.globalAlpha=a},sh=(x,y,w,h)=>{ga(.3);R('#120c18',x,y,w,h);ga(1)},hs=(a,b)=>{const n=Math.sin(a*12.9898+b*78.233)*43758.5453;return n-Math.floor(n)};
  // ---------- piso de tábuas com carpete lilás no centro ----------
  for(let y=36;y<176;y+=8)for(let x=0;x<264;x+=24){const o=((y>>3)%3)*8,xx=x-o,q=hs(xx,y);R(q>.5?'#7a6450':'#715d4a',xx,y,24,8);R('#5a4838',xx,y+7,24,1);R('#5a4838',xx+23,y,1,8);R('#ffffff0a',xx,y,23,1);if(q>.9)R('#5f4d3c',xx+6,y+3,8,1)}
  ga(.3);R('#4a3a2c',34,142,10,3);R('#4a3a2c',176,98,9,2);R('#4a3a2c',140,128,12,2);ga(1);
  R('#2e2438',66,92,108,56);R('#4a3c5c',68,94,104,52);R('#5a4a6c',68,94,104,2);R('#3a2e48',68,144,104,2);
  for(let x=72;x<170;x+=6){R('#52446a',x,98,1,44)}
  R('#6a5a80',74,100,92,1);R('#6a5a80',74,140,92,1);R('#6a5a80',74,100,1,41);R('#6a5a80',165,100,1,41);
  for(let i=0;i<7;i++){R('#7a6a90',74+i*13,104,5,2);R('#7a6a90',80+i*13,134,5,2)}
  // pegadas até a recepção
  for(let i=0;i<6;i++){R('#6a5644',118+(i%2)*7,100+i*9,3,2);R('#6a5644',130+(i%2)*6,104+i*9,3,2)}
  // ---------- parede de fundo: papel de parede lilás, lambri, rodapé e sanca ----------
  R('#4a4358',0,0,240,36);for(let x=0;x<240;x+=8){R('#433c51',x,3,3,19);R('#524a62',x+5,3,1,19)}
  for(let x=4;x<240;x+=16)for(let y=6;y<20;y+=8){R('#57506a',x,y,2,2);R('#3e374b',x+1,y+1,2,1)}
  R('#8a8294',0,0,240,3);R('#6a6276',0,3,240,1);R('#c8c0d0',0,22,240,1);R('#8a7a9a',0,23,240,1);
  R('#3a3248',0,24,240,10);for(let x=0;x<240;x+=20){R('#463d56',x+2,26,16,6);R('#2c2438',x+2,32,16,1);R('#524866',x+2,26,16,1)}
  R('#2a2234',0,34,240,2);ga(.35);R('#1c1424',0,28,240,6);ga(1);
  ga(.18);R('#fff4d0',0,3,240,8);ga(1);
  // manchas de umidade no canto
  ga(.2);R('#2a2234',226,4,10,9);R('#2a2234',229,12,6,5);ga(1);
  // janela com persiana (esquerda) e a luz batendo no chão
  R('#2a2434',6,4,30,19);R('#8aa8c0',8,6,26,15);R('#b8d4e4',8,6,26,2);
  for(let y=8;y<20;y+=3){R('#d8d0c0',8,y,26,2);R('#a8a090',8,y+2,26,1)}R('#6a6258',16,20,10,1);R('#a8323e',32,14,1,6);R('#8a8294',4,22,34,1);R('#2a2434',4,23,34,1);
  ga(.09);g.fillStyle='#fff0c0';g.beginPath();g.moveTo(8,36);g.lineTo(34,36);g.lineTo(60,92);g.lineTo(26,92);g.closePath();g.fill();ga(1);
  // diplomas e quadros
  for(const [x,y,w,h] of [[42,8,14,11],[60,10,10,8]]){R('#8a6a3a',x-1,y-1,w+2,h+2);R('#e8e0c8',x,y,w,h);R('#5a5a6a',x+2,y+3,w-4,1);R('#5a5a6a',x+2,y+5,w-6,1);R('#a8323e',x+w-5,y+h-4,3,3)}
  R('#2a2234',74,9,8,10);R('#c8b8e8',75,10,6,8);R('#7a5a9a',77,12,2,4);R('#7a5a9a',76,14,4,1); // pôster de cabeça/neurônio
  // placa PSIQUIATRIA (latão escuro) acima da recepção
  R('#14110e',84,7,72,14);R('#b89a52',85,8,70,12);R('#d8ba72',85,8,70,1);R('#8a6a2a',85,19,70,1);R('#3a2a40',87,10,66,8);
  g.font='9px Pixelify Sans,monospace';g.fillStyle='#d8c4f8';g.fillText('PSIQUIATRIA',92,18,56);
  // relógio de parede e aviso de silêncio
  R('#2a2234',160,7,14,14);R('#e8e0d0',161,8,12,12);R('#14110e',167,10,1,5);R('#14110e',167,14,4,1);R('#a8323e',167,14,1,1);
  R('#e8e0d0',178,10,9,9);R('#7a5a9a',179,11,7,1);g.font='5px Pixelify Sans,monospace';g.fillStyle='#4a3a5a';g.fillText('SHH',179,17,7);
  // porta do consultório (direita) com plaquinha e luz por baixo
  R('#14110e',188,5,28,32);R('#4a2f1f',190,7,24,29);R('#5e3e2a',190,7,24,2);R('#3a2418',192,10,9,12);R('#3a2418',203,10,9,12);R('#3a2418',192,24,9,10);R('#3a2418',203,24,9,10);
  R('#b89a52',208,23,2,2);R('#d8ba72',208,23,1,1);ga(.35);R('#ffe8a0',191,35,22,1);ga(1);
  R('#14110e',217,14,17,8);R('#c8b070',218,15,15,6);g.font='5px Pixelify Sans,monospace';g.fillStyle='#3a2a1a';g.fillText('CONSULT.',219,20,13);
  // ---------- móveis junto à parede ----------
  // bebedouro e estante baixa com folhetos
  sh(10,50,14,2);R('#2a2234',10,26,13,24);R('#e8eef0',11,27,11,22);R('#7ac0e0',11,20,11,8);R('#a8d8f0',11,20,11,1);R('#3a6a9a',14,33,2,2);R('#a8323e',18,33,2,2);R('#c8d0d4',12,44,9,3);
  sh(26,50,34,2);R('#2a2234',26,30,34,20);R('#6a4a32',27,31,32,18);R('#7a5a40',27,31,32,2);R('#4a3220',27,40,32,1);
  for(let i=0;i<8;i++){const c=['#a8323e','#3a5a8a','#e8c14a','#3a8f5a','#c8b8e8','#e8e0d0'][i%6];R(c,29+i*4,34,3,6);R(shd(c,.7),31+i*4,34,1,6)}
  R('#e8e0d0',29,43,10,6);R('#7a5a9a',30,44,8,1);R('#e8e0d0',41,43,10,6);R('#3a8f5a',42,44,8,1);R('#c8c0b0',53,45,5,4);
  // arquivo de aço atrás da recepção
  sh(158,50,20,2);R('#2a2f34',158,24,19,26);R('#7a8590',159,25,17,24);R('#98a4ae',159,25,17,1);for(let i=0;i<3;i++){R('#5a646e',160,28+i*7,15,6);R('#c8d0d6',166,31+i*7,4,1);R('#e8e0d0',163,29+i*7,9,2)}
  // ---------- recepção ----------
  sh(88,69,68,3);
  R('#14110e',87,51,66,20);R('#8a6f4a',88,52,64,17);R('#b0946a',88,52,64,3);R('#6a5238',88,67,64,2);R('#7a6040',88,58,64,1);
  R('#5a4228',92,60,56,7);R('#6a5238',92,60,56,1);R('#2a1e14',92,66,56,1);
  R('#f0e8d8',94,59,52,8);R('#d8cdb8',94,66,52,1);R('#a8323e',94,59,2,8);
  g.font='6px Pixelify Sans,monospace';g.fillStyle='#2a1e14';g.fillText('CONSULTA '+fm(PRICE.consulta),98,65,46);
  // sobre o balcão: monitor, teclado, telefone, sino, bandeja, caneca, lenços
  R('#2a2f34',96,43,16,10);R('#98b8c8',97,44,14,7);R('#b8d4e0',97,44,14,1);R('#5a8a9a',99,46,6,1);R('#5a8a9a',99,48,9,1);R('#2a2f34',102,52,4,2);R('#c8c0b0',96,53,16,2);
  R('#2a2a30',130,49,12,4);R('#4a4a52',131,47,10,3);R('#a8323e',132,48,2,1);R('#3a3a40',138,48,2,1);
  R('#b89a52',144,50,5,3);R('#d8ba72',145,49,3,1);R('#d8ba72',146,48,1,1);
  R('#e8e0d0',120,52,8,2);R('#d8d0c0',121,51,8,2);
  R('#c8c0b0',116,50,5,3);R('#4a2a1a',117,50,3,1);
  R('#e8eef0',150,48,5,4);R('#7ac0e0',151,47,3,1);
  // cadeira atrás do balcão + recepcionista
  R('#3a2f48',112,40,16,14);R('#4a3f5a',112,40,16,2);
  person(120,52,{h:'#4a3a2a',s:'#c9a07a',b:'#7a8aa8',l:'#3a3040'});R('#e8e0d0',118,41,4,1);
  // ---------- sala de espera ----------
  // sofá de couro roxo com almofadas e braços
  sh(15,96,54,3);R('#14110e',15,69,54,28);
  R('#4a3a5a',16,70,52,10);R('#5a4a6c',16,70,52,2);R('#3a2e48',16,78,52,1);
  for(const x of [18,30,42,54]){R('#6a5a7a',x,72,11,6);R('#7a6a8a',x,72,11,1)}
  R('#5a4a6a',16,78,52,14);R('#6a5a7a',16,78,52,2);R('#3a2e48',16,91,52,2);R('#4a3a5a',16,76,6,18);R('#4a3a5a',62,76,6,18);R('#6a5a7a',16,76,6,2);R('#6a5a7a',62,76,6,2);
  R('#2a2234',22,78,1,13);R('#2a2234',39,78,1,13);R('#2a2234',56,78,1,13);R('#2a2234',17,94,3,2);R('#2a2234',64,94,3,2);
  R('#c8a050',25,79,9,8);R('#e0be70',25,79,9,1);R('#a8323e',46,80,9,7);R('#c04a52',46,80,9,1);
  // mesinha de centro: revistas, lenços, copinho d'água
  sh(30,116,32,3);R('#14110e',29,104,34,13);R('#6a5238',30,105,32,9);R('#8a6f4a',30,105,32,2);R('#4a3220',30,113,32,1);R('#4a3220',31,114,3,3);R('#4a3220',58,114,3,3);
  R('#e8e0d0',33,106,10,5);R('#a8323e',34,107,8,1);R('#c8d8e0',40,107,9,5);R('#3a5a8a',41,108,7,1);R('#e8c14a',50,106,6,4);R('#7ac0e0',57,107,3,3);R('#d8f0ff',57,106,3,1);
  // poltrona (direita) com manta
  sh(180,110,26,3);R('#14110e',179,83,26,28);R('#3a4a5a',180,84,24,8);R('#4a5a6a',180,84,24,2);R('#3a4a5a',180,90,24,18);R('#2a3a4a',180,106,24,3);R('#2a3a4a',180,92,5,14);R('#2a3a4a',199,92,5,14);R('#5a6a7a',185,92,14,13);R('#6a7a8a',185,92,14,2);
  R('#a8323e',186,98,12,6);R('#c04a52',186,98,12,1);R('#7a1f2c',186,103,12,1);R('#2a2234',182,108,3,3);R('#2a2234',199,108,3,3);
  // luminária de pé (canto direito) com cone de luz
  R('#2a2234',214,66,1,36);R('#14110e',211,100,7,2);R('#e8d8a0',210,58,9,9);R('#fff4c0',211,59,7,3);R('#c8b070',210,66,9,1);
  ga(.1);R('#fff0b0',208,67,12,6);R('#fff0b0',204,73,20,8);R('#fff0b0',200,81,28,10);R('#fff0b0',196,91,36,14);ga(1);
  // planta grande (direita-baixo)
  sh(206,142,20,3);R('#14110e',207,128,18,15);R('#a85a42',208,129,16,13);R('#c86a4e',208,129,16,2);R('#7a3a2a',208,140,16,2);
  for(const [x,y,w,h,c] of [[212,108,4,22,'#2f5a3a'],[205,113,5,16,'#3a7a4a'],[218,111,5,18,'#3a7a4a'],[209,102,4,14,'#4a8a5a'],[216,104,4,12,'#2f5a3a'],[222,118,4,12,'#4a8a5a']]){R(c,x,y,w,h);R(shd(c,1.3),x,y,1,h)}
  R('#6a4a32',210,130,6,2);
  // cabideiro (esquerda-baixo) com casaco e guarda-chuva
  sh(12,152,14,2);R('#4a3322',18,118,2,34);R('#2a2234',12,150,14,2);R('#4a3322',14,118,10,1);R('#6a4a32',13,120,3,2);R('#6a4a32',22,120,3,2);
  R('#4a4a58',14,122,8,16);R('#3a3a48',14,122,2,16);R('#5a5a68',16,122,4,3);R('#a8323e',20,138,3,12);R('#7a1f2c',20,138,3,2);
  // lixeira e porta-guarda-chuva perto da saída
  sh(196,152,10,2);R('#5a5e66',196,142,9,10);R('#7a7e86',196,142,9,1);R('#e8e0d0',198,141,3,1);R('#14110e',199,146,2,4);
  // quadro de avisos (preços da consulta) no chão? não: cartaz pequeno de "Como se sente hoje?"
  R('#2a2234',150,76,20,22);R('#e8e0d0',151,77,18,20);g.font='5px Pixelify Sans,monospace';g.fillStyle='#4a3a5a';g.fillText('COMO',154,83,12);g.fillText('VOCÊ',154,88,12);g.fillText('ESTÁ?',154,93,12);
  // ---------- saída: tapete, porta de madeira com vidro e luz da rua ----------
  R('#2a2234',0,160,240,16);R('#4a3c5c',0,160,240,1);
  R('#14110e',110,157,36,19);R('#4a2f1f',112,159,32,17);R('#5e3e2a',112,159,32,2);R('#9ac0d0',116,162,10,9);R('#9ac0d0',130,162,10,9);R('#c8e4ee',116,162,10,1);R('#c8e4ee',130,162,10,1);R('#4a2f1f',126,162,4,9);R('#b89a52',123,171,2,2);
  R('#4a3a5a',108,148,40,8);R('#5a4a6c',109,149,38,6);for(let x=111;x<145;x+=3)R('#4a3a5a',x,150,1,5); // capacho
  ga(.12);R('#fff4d0',106,128,44,24);ga(1);
  // lâmpada pendente com brilho suave sobre a recepção e vinheta
  ga(.08);R('#fff4d0',84,36,72,32);ga(1);ga(.2);R('#120c18',0,36,6,124);R('#120c18',0,164,240,12);ga(1);
}
function pxBox(x,y,w,h,c){R('#14110e',x-1,y-1,w+2,h+2);R(c,x,y,w,h);R(shd(c,1.3),x,y,w,1);R(shd(c,.65),x,y+h-1,w,1)}
function drawShop(){
  // piso de azulejo com rejunte, desgaste e reflexo das lâmpadas
  for(let y=0;y<176;y+=16)for(let x=0;x<240;x+=16){R((x+y)/16%2?'#8a8474':'#938c7a',x,y,16,16);R('#00000018',x,y+15,16,1);R('#00000012',x+15,y,1,16);R('#ffffff0c',x,y,15,1)}
  for(let i=0;i<16;i++)R('#0000001a',(i*53)%210+10,58+(i*37)%92,3+i%4,2);
  R('#ffffff0b',50,112,80,3);R('#ffffff0b',90,128,70,2);R('#ffffff0b',30,146,60,2);
  // parede fria: azulejo até a metade, faixa de rodapé, lâmpadas fluorescentes
  R('#4d5a58',0,0,240,36);
  for(let x=0;x<240;x+=20)R('#00000014',x,3,1,21);
  for(let x=0;x<240;x+=8){R('#5b6b67',x,24,7,5);R('#52625e',x,29,7,5)}
  R('#7a8a86',0,23,240,1);R('#00000038',0,34,240,2);
  R('#cfe8e0',0,0,240,3);R('#9ab8b0',0,2,240,1);
  for(const lx of [22,98,174]){R('#eef8f2',lx,4,44,2);R('#9ab8b0',lx,6,44,1);g.globalAlpha=.06;R('#cfe8e0',lx-6,6,56,28);g.globalAlpha=1}
  // quadro de avisos, cartazes de oferta e relógio
  R('#14110e',3,7,17,17);R('#5a4128',4,8,15,15);R('#d9cfc0',6,10,5,6);R('#e8c14a',12,10,5,5);R('#9ac0d0',6,17,4,4);R('#a8323e',12,17,5,4);
  R('#a8323e',30,10,16,9);R('#e8e0d0',32,12,12,1);R('#e8e0d0',32,15,8,1);R('#14110e',37,6,1,4);
  R('#e8c14a',172,10,18,9);R('#14110e',176,12,10,1);R('#14110e',176,15,6,1);R('#14110e',180,6,1,4);
  R('#14110e',221,6,15,15);R('#e8e0d0',222,7,13,13);R('#1b1d26',228,9,1,6);R('#1b1d26',228,14,4,1);
  // placa dos pães
  R('#14110e',89,19,70,15);R('#2a2f38',90,20,68,13);R('#e8c14a',90,20,68,1);
  // gôndola de produtos
  R('#14110e',19,37,202,19);R('#2e241a',20,38,200,17);R('#6b4e30',20,38,200,2);
  R('#6b4e30',20,45,200,1);R('#00000050',20,46,200,1);R('#5a4128',20,52,200,2);R('#00000058',20,54,200,2);
  {const cl=['#c28a3a','#a8323e','#d9cfc0','#5f8f9a','#3f6b3a','#e8c14a'];
  for(let i=0;i<20;i++){const x=24+i*10,c1=cl[i%6],c2=cl[(i+3)%6],h1=4+(i*7)%3,h2=4+(i*5)%3;
    R(c1,x,45-h1,7,h1);R(shd(c1,1.3),x,45-h1,7,1);R(shd(c1,.7),x+6,45-h1,1,h1);
    R(c2,x,52-h2,7,h2);R(shd(c2,1.3),x,52-h2,7,1);R(shd(c2,.7),x+6,52-h2,1,h2);
    if(i%3===0)R('#e8e0d0',x+1,45-h1+1,5,1);
    R('#e8e0d0',x+1,53,5,1)}}
  // balcão do cigarro: vitrine de vidro com maços e expositor
  R('#14110e',23,103,42,34);R('#3b2a1c',24,112,40,24);R('#4a3624',24,112,40,2);R('#2a1e14',24,126,40,10);
  R('#9ac0c8',26,114,36,10);R('#7aa0a8',26,114,36,1);R('#5a7a80',26,123,36,1);
  {const pc=['#d9cfc0','#a8323e','#e8c14a','#3a8fc0','#e8872b','#d9cfc0','#3f6b3a'];
  for(let i=0;i<7;i++){R(pc[i],28+i*5,116,4,6);R(shd(pc[i],1.3),28+i*5,116,4,1)}
  R('#2a2d33',28,104,32,8);for(let i=0;i<6;i++){R(pc[(i+2)%7],30+i*5,105,4,6);R(shd(pc[(i+2)%7],1.3),30+i*5,105,4,1)}}
  R('#ffffff30',30,115,8,1);R('#ffffff18',44,115,6,1);R('#e8c14a',30,130,12,3);R('#00000040',24,136,40,2);
  // geladeira de bebidas: três portas de vidro com garrafas e latas
  R('#14110e',149,111,62,32);R('#2c3844',150,112,60,30);R('#1e2832',150,112,60,3);
  for(let d=0;d<3;d++){const x=153+d*19;
    R('#0e141a',x,116,18,22);R('#7fb4c8',x+1,117,16,20);
    R('#4a6a7a',x+1,123,16,1);R('#4a6a7a',x+1,130,16,1);
    for(let r=0;r<3;r++)for(let j=0;j<4;j++){const c=['#3f6b3a','#c28a3a','#a8323e','#e8e0d0','#3a8fc0'][(j+r*2+d)%5];R(c,x+2+j*4,[118,124,131][r],3,[5,5,5][r]);R(shd(c,1.3),x+2+j*4,[118,124,131][r],3,1)}
    R('#ffffff30',x+2,118,2,18);R('#c8ccd2',x+15,121,1,9)}
  R('#14181e',152,139,56,3);for(let i=0;i<14;i++)R('#2a323a',153+i*4,139,2,3);
  g.globalAlpha=.1;R('#9ad8e8',146,108,68,38);g.globalAlpha=1;
  // porta de entrada, tapete e caixas
  R('#2a2a30',108,148,40,8);R('#3a3a44',109,149,38,6);for(let i=0;i<9;i++)R('#2a2a30',111+i*4,150,2,4);
  R('#14110e',111,159,34,17);R('#4a3624',112,160,32,16);R('#6a4a32',114,162,12,14);R('#6a4a32',130,162,12,14);R('#9ac0c8',117,165,6,5);R('#9ac0c8',133,165,6,5);R('#2a1e14',127,160,2,16);R('#b89a52',125,170,2,2);R('#b89a52',131,170,2,2);
  R('#a8844e',0,128,10,12);R('#c9a470',0,128,10,2);R('#d9cfc0',3,132,4,1);R('#8a6a3a',0,140,10,10);R('#a8844e',0,140,10,2);
  g.font='9px Pixelify Sans,monospace';
  g.fillStyle='#00000088';g.fillText('PÃES R$2,00',95,31);g.fillText('BEBIDAS',149,107);g.fillText('CIGARROS R$1,50',15,101);
  g.fillStyle='#e8e0d0';g.fillText('PÃES R$2,00',94,30);
  g.fillStyle='#ff8cc4';g.fillText('BEBIDAS',148,106);
  g.fillStyle='#e8c14a';g.fillText('CIGARROS R$1,50',14,100);
  person(205,78,{h:'#5a2a2a',s:'#d9b08a',b:'#4a6a9a',l:'#2a2f3a'});
  // caixa: balcão, registradora, doces
  R('#14110e',185,81,42,12);R('#5a4128',186,82,40,10);R('#7a5a3a',186,82,40,2);R('#6b4e30',186,84,40,1);R('#3a2a1c',186,89,40,3);
  R('#14110e',191,75,12,8);R('#2a2d33',192,76,10,6);R('#7ac0a0',194,77,6,3);R('#9ad8bc',194,77,6,1);R('#4a4f55',193,80,8,2);
  R('#a8323e',210,80,8,2);R('#e8c14a',212,79,2,1);R('#3dc4a8',216,79,2,1);R('#d9cfc0',220,80,4,2);
  R('#3b2a1c',188,92,3,4);R('#3b2a1c',221,92,3,4);R('#00000040',186,96,40,1);
  g.fillStyle='#e8e0d0';g.fillText('CAIXA',154,91);
  const ok=salaOk();R('#2a1e14',204,160,28,16);R(ok?'#6b4e30':'#4a4f55',206,162,24,14);R(ok?'#3f6b3a':'#a8323e',224,160,3,3);
  g.fillStyle='#e8c14a';g.fillText('FUNCIONÁRIOS',186,154,44);
  person(esq.x,esq.y,{h:'#3a2a1a',s:'#c9a07a',b:'#c28a3a',l:'#2a2f3a'},0);R('#d9cfc0',esq.x-4,esq.y-8,8,2);
  if(esq.carry){R('#a8844e',esq.x-5,esq.y-21,10,7);R('#d9cfc0',esq.x-1,esq.y-21,2,7)}
}
function drawSala(){
  const dl=daylight(),kn=luzNoite(),h=hora();
  // piso de taco gasto
  for(let y=36;y<176;y+=6)for(let x=((y/6)%2)*8-8;x<240;x+=16){const q=mod(x*7+y*13,9);R(q<3?'#6a5640':q<6?'#725c44':'#7a6448',x,y,15,5);R('#4e3e2c',x+15,y,1,5);if(q===4)R('#5e4c38',x+3,y+2,5,1)}
  for(let y=41;y<176;y+=6)R('#4e3e2c',0,y,240,1);
  g.globalAlpha=.18;R('#3a2a1a',80,74,80,40);g.globalAlpha=1;
  // parede verde-hospital desbotada com rodapé e infiltração
  R('#4e5e54',0,0,240,36);R('#5a6a5e',0,3,240,18);R('#46544a',0,21,240,13);R('#6a7a6e',0,21,240,1);R('#6f757c',0,0,240,3);R('#2a2d2a',0,34,240,2);
  g.globalAlpha=.25;R('#3a3a28',200,0,14,16);R('#3a3a28',204,16,6,8);R('#3a3a28',30,20,22,10);g.globalAlpha=1;
  // janela com persiana (a luz entra conforme a hora)
  R('#1e2026',99,5,42,26);R('#d9cfc0',100,6,40,24);R(dl>.3?'#9ac0d0':'#1a2438',103,9,34,18);
  for(let y=10;y<26;y+=3)R('#c8c0b0',103,y,34,2);R('#8a8478',138,9,1,18);R('#d9cfc0',99,30,42,2);
  if(dl>.2){g.globalAlpha=.08*dl;for(let i=0;i<5;i++)R('#fff4d0',96+i*6,40+i*16,40,10);g.globalAlpha=1}
  // relógio de parede (marca a hora do jogo)
  R('#1e2026',61,5,18,18);R('#e8e0d0',62,6,16,16);R('#c8c0b0',62,6,16,1);
  const cx=70,cy=14,ah=(h%12)/12*6.283-1.571,am=(h%1)*6.283-1.571;
  for(let k=1;k<=4;k++)R('#1b1d26',Math.round(cx+Math.cos(ah)*k),Math.round(cy+Math.sin(ah)*k),1,1);
  for(let k=1;k<=6;k++)R('#1b1d26',Math.round(cx+Math.cos(am)*k),Math.round(cy+Math.sin(am)*k),1,1);
  R('#a8323e',cx,cy,1,1);for(const [a,b] of [[70,7],[70,20],[63,14],[76,14]])R('#5a5a62',a,b,1,1);
  // calendário com os dias riscados
  R('#c8c0b0',42,6,16,18);R('#a8323e',42,6,16,4);for(let r=0;r<3;r++)for(let c=0;c<5;c++){const d=r*5+c;R(d<=mod(day()-1,15)?'#6a2a2a':'#8a8478',43+c*3,11+r*4,2,2)}
  // quadro de avisos: escala, bilhetes e um aviso grifado
  R('#3b2a1c',151,5,40,26);R('#8a6a44',152,6,38,24);
  R('#e8e0d0',154,8,14,12);R('#3a3a40',155,10,11,1);R('#3a3a40',155,13,9,1);R('#3a3a40',155,16,11,1);R('#a8323e',160,7,1,1);
  R('#e8c14a',170,9,8,8);R('#3a3a40',171,11,6,1);R('#3a3a40',171,13,5,1);R('#3a8a4a',173,8,1,1);
  R('#d9cfc0',180,8,8,16);R('#a8323e',181,10,6,1);R('#3a3a40',181,13,6,1);R('#3a3a40',181,16,5,1);R('#3a3a40',181,19,6,1);
  R('#c8d8e8',156,22,10,6);R('#3a5a8a',157,24,7,1);
  // TV de segurança mostrando o mercado (os clientes se mexem)
  R('#2a2a30',198,5,30,22);R('#14161c',200,7,26,17);R('#4a6a5a',201,8,24,15);R('#5a7a6a',201,8,24,1);
  for(let y=9;y<23;y+=2)R('#3e5a4c',201,y,24,1);
  R('#2a3a32',203,12,8,2);R('#2a3a32',213,12,10,2);
  for(let i=0;i<3;i++){const mx=202+mod(Math.floor(t*6+i*9),22);R('#c8d8c8',mx,17+i*2,1,2)}
  R(Math.floor(t)%2?'#e04040':'#5a2020',224,9,1,1);R('#2a2a30',210,27,6,2);
  // armário de aço, troféu e caixas
  R('#2a2d33',13,30,26,26);R('#6a7280',14,31,24,24);R('#8a929e',14,31,24,1);R('#4a5260',26,31,1,24);R('#b8bec6',23,40,2,4);R('#b8bec6',28,40,2,4);
  R('#c9a24a',18,24,8,2);R('#e0bf68',20,17,4,7);R('#c9a24a',19,17,6,2);R('#8a6a2a',18,24,8,1); // troféu do time de bairro
  R('#a8844e',196,36,26,12);R('#8f6f3e',198,30,18,8);R('#d9cfc0',205,30,1,8);R('#d9cfc0',208,36,1,12);
  // cofre pequeno (sólido)
  R('#00000040',15,141,18,3);R('#2a2d33',14,124,18,17);R('#3a3d44',15,125,16,15);R('#5a5e66',15,125,16,1);pkDisc('#8a8e96',23,132,3,3);R('#3a3d44',23,132,1,1);R('#b8bec6',28,130,2,4);
  // ventilador de parede girando
  R('#3a3d44',88,8,2,8);pkDisc('#5a5e66',89,17,6,6);pkDisc('#3a3d44',89,17,5,5);
  const fa=t*14;for(let k=0;k<3;k++){const a=fa+k*2.094;for(let r=1;r<5;r++)R('#a8acb4',Math.round(89+Math.cos(a)*r),Math.round(17+Math.sin(a)*r),1,1)}R('#2a2a30',89,17,1,1);
  // mesa bagunçada: papelada, caneca, rádio velho, foto da família
  R('#00000040',62,70,120,4);R('#3b2a1c',59,53,122,18);R('#5a4128',60,54,120,16);R('#7a5a3a',60,54,120,4);R('#8a6a44',60,54,120,1);R('#4a3220',60,62,120,8);
  for(let x=64;x<178;x+=28)R('#3e2c1c',x,63,24,6);
  person(120,52,{h:'#8a8a8a',s:'#c9a07a',b:'#d9cfc0',l:'#2a2f3a'});R('#3f6b3a',116,46,8,7);R('#5a8a5a',116,46,8,1);R('#2a2a30',117,40,6,1); // óculos
  R('#e8e0d0',64,48,14,7);R('#d9cfc0',66,47,12,7);R('#c8c0b0',68,46,11,6);R('#3a3a40',69,48,8,1);R('#3a3a40',69,50,6,1); // papelada
  R('#e8e0d0',80,50,8,5);R('#a8323e',82,51,4,2);
  R('#d9cfc0',150,48,6,6);R('#e8e0d0',150,48,6,1);R('#4a2a1a',151,49,4,2);R('#d9cfc0',156,50,2,2); // caneca de café
  for(let i=0;i<3;i++){const ph=mod(t*.6+i*.33,1);g.globalAlpha=.4*(1-ph);R('#e8e0d0',152+Math.round(Math.sin(t*2+i)*1),46-Math.round(ph*8),1,2);g.globalAlpha=1}
  R('#6c6670',160,46,16,8);R('#4a4650',160,46,16,1);pkDisc('#2a2a30',165,50,2,2);R('#c8b070',170,48,4,1);R('#3a3a40',173,43,1,4); // rádio
  for(let i=0;i<2;i++){const ph=mod(t*.5+i*.5,1);g.globalAlpha=.6*(1-ph);R('#e8c14a',176+Math.round(ph*8),44-Math.round(ph*10)+(i?2:0),2,2);R('#e8c14a',178+Math.round(ph*8),41-Math.round(ph*10)+(i?2:0),1,3);g.globalAlpha=1}
  R('#2a2a30',96,46,10,8);R('#c8b090',97,47,8,6);R('#a07a5a',98,49,2,2);R('#3a2a1a',101,48,2,3);R('#c9a07a',103,49,1,2); // foto da família
  R('#6c6670',134,48,8,5);R('#3a3a40',135,49,6,2); // calculadora
  g.font='9px Pixelify Sans,monospace';g.fillStyle='#e8e0d0';g.fillText('SALA DO SEU ALMIR',74,84,92);
  // luz fria do teto
  R('#5a6a7a',96,36,48,2);R(kn>.3?'#eef6fa':'#c8d0d8',98,36,44,1);if(kn>.3){g.globalAlpha=.06;R('#e0f0ff',70,38,100,138);g.globalAlpha=1}
  // porta
  R('#2a1e14',111,159,34,17);R('#4a3624',112,160,32,16);R('#5a4430',112,160,32,1);R('#b89a52',138,168,2,2);
}
// ---------- Oeste: Rua 5, becos, curva, labirinto, Rua 4 ----------
const X0=-620;
const mod=(a,n)=>((a%n)+n)%n;
let darkK=0;
// A curva é rasterizada pixel a pixel por distância ao eixo da rua: as larguras ficam uniformes em todo o trajeto.
const CVCOL=['','#8a8780','#6f6c66','#55565c','#c9c27a'];
const CV=(function(){
  const gx0=-420,gy0=225,GW=440,GH=235,grid=new Uint8Array(GW*GH);
  const pts=[];
  for(let x=-45;x>=-60;x-=1)pts.push([x,277]);
  for(let i=1;i<=500;i++){const t=i/500;pts.push([-60-150*t,277+123*ss(t)])}
  for(let x=-211;x>=-400;x-=1)pts.push([x,400]);
  const stamp=(cx,cy,r,v)=>{
    const xa=Math.max(0,Math.floor(cx-r-gx0)),xb=Math.min(GW-1,Math.ceil(cx+r-gx0)),ya=Math.max(0,Math.floor(cy-r-gy0)),yb=Math.min(GH-1,Math.ceil(cy+r-gy0)),r2=r*r;
    for(let y=ya;y<=yb;y++)for(let x=xa;x<=xb;x++){const dx=x+gx0+.5-cx,dy=y+gy0+.5-cy;if(dx*dx+dy*dy<=r2)grid[y*GW+x]=v}
  };
  for(const [x,y] of pts)stamp(x,y,45,1);   // calçada
  for(const [x,y] of pts)stamp(x,y,29,2);   // meio-fio
  for(const [x,y] of pts)stamp(x,y,27,3);   // pista
  const set=(x,y,v)=>{const gx=Math.floor(x)-gx0,gy=Math.floor(y)-gy0;if(gx>=0&&gx<GW&&gy>=0&&gy<GH&&grid[gy*GW+gx])grid[gy*GW+gx]=v};
  let acc=0,prev=0;
  for(let i=0;i<pts.length;i++){
    if(i)acc+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);
    const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)];let tx=b[0]-a[0],ty=b[1]-a[1];const L=Math.hypot(tx,ty)||1;tx/=L;ty/=L;
    const nx=-ty,ny=tx,[px,py]=pts[i];
    if(Math.floor(acc/24)!==Math.floor(prev/24)&&acc>10)for(let k=31;k<45;k++)for(const sg of [1,-1])set(px+nx*k*sg,py+ny*k*sg,2); // divisões da calçada
    if(acc%24<12){set(px,py,4);set(px+nx,py+ny,4)}                                                                                      // traço central
    prev=acc;
  }
  const rects=[],walk=[];let open={},wopen={};
  for(let y=0;y<GH;y++){
    const nx={},nw={};let x=0;
    while(x<GW){
      const v=grid[y*GW+x];if(!v){x++;continue}
      let x1=x;while(x1<GW&&grid[y*GW+x1]===v)x1++;
      const k=x+','+(x1-x)+','+v,o=open[k];
      if(o){o[3]++;nx[k]=o}else{const r=[x+gx0,y+gy0,x1-x,1,v];rects.push(r);nx[k]=r}
      x=x1;
    }
    x=0;
    while(x<GW){
      if(!grid[y*GW+x]){x++;continue}
      let x1=x;while(x1<GW&&grid[y*GW+x1])x1++;
      const k=x+','+(x1-x),o=wopen[k];
      if(o){o[3]++;nw[k]=o}else{const r=[x+gx0,y+gy0,x1-x,1];walk.push(r);nw[k]=r}
      x=x1;
    }
    open=nx;wopen=nw;
  }
  return {rects,walk,val:(x,y)=>{const gx=Math.floor(x)-gx0,gy=Math.floor(y)-gy0;return gx>=0&&gx<GW&&gy>=0&&gy<GH?grid[gy*GW+gx]:0}};
})();
function drawCurve(){for(const r of CV.rects)R(CVCOL[r[4]],r[0],r[1],r[2],r[3])}
const LAB=[-380,445,386,160];
const LABSOL=[[-356,445,56,135],[-276,445,186,90],[-276,559,90,30],[-162,559,72,30],[-66,445,72,52],[-66,521,72,68]];
// becos do extremo oeste (embaixo do ponto de ônibus): [x,y,w,h,cor,semente]
const LAB2=[-620,206,150,394];
const LAB2B=[[-620,222,40,78,'#3f3a45',3],[-620,316,40,104,'#4a4350',7],[-620,436,40,84,'#3d4450',11],[-620,536,40,64,'#453c40',2],
 [-564,222,44,48,'#40454a',5],[-564,286,44,94,'#3f3a45',9],[-564,396,44,74,'#404a52',13],[-564,486,44,74,'#4a4350',4],[-564,576,44,24,'#3d4450',8],
 [-504,222,34,108,'#453c40',6],[-504,346,34,94,'#3d4450',10],[-504,480,34,60,'#40454a',14],[-504,556,34,44,'#404a52',1]];
const DARK=[[-238,146,24,86],LAB,LAB2];
const OBRA=[515,322,109,96]; // terreno de obras: x,y,w,h
const OBRA2=[405,322,110,96]; // canteiro com a casinha da obra
const OBRA2SOL=[[440,356,64,28],[408,338,28,16],[408,406,28,10],[408,380,28,22],[482,402,26,14],[446,404,22,12]]; // casa de obras, escavadeira, caçamba, cova, cova, rolo
const OBRASOL=[[527,352,48,28],[589,338,20,9],[601,380,16,13],[521,386,22,10]]; // cova, paletes de tijolo, betoneira, areia
function buildWalk(){
  const W=[
    [X0,54,1334,92],[-620,146,150,60],                 // Rua 1 e pátio do ônibus
    [6,146,90,86],[315,146,90,86],[624,146,90,86],    // travessias
    [-60,232,774,90],                                 // Rua 2 (com a ponta oeste)
    [-470,128,90,567],                                // Rua vertical 5
    [-238,146,24,86],                                 // beco escuro do quarteirão
    [-380,232,320,123],                               // vazio 1
    [-165,322,171,123],                               // vazio 2
    [-380,355,215,90],                                // Rua da Curva (reta)
    [-620,605,626,90],                                // Rua 4
    LAB,LAB2,                                         // labirinto de becos
    [6,322,90,283],                                   // Rua vertical 1 (sul)
    [6,418,708,90],                                   // Rua 3
    [315,322,90,96],[624,322,90,96],[624,508,90,97],  // verticais 2 e 3
    [206,508,418,97],                                 // grande vazio (a oeste fica o SEINAO)
    [206,322,109,96],                                 // posto de gasolina
    OBRA,OBRA2,                                       // terrenos de obra (abertos, como o posto)
    [6,605,708,90]                                    // Rua 4 (leste)
  ];
  for(const r of CV.walk)W.push(r);
  return W;
}
SC.city.walk=buildWalk();
// lixeiras não bloqueiam: o jogador passa por trás (redesenhadas por cima) ou pela frente, sem sair da calçada
BINS.forEach(([x,y])=>ovr('city',x-1,y-2,11,14,y+11,()=>binSprite(x,y)));SC.city.sol.push([96,508,110,97],...LABSOL,...OBRASOL,...OBRA2SOL,[208,324,44,34],[264,372,12,20],[294,372,12,20]);
// canteiro: tapumes (com portões abertos), bancada, sacos de cimento, andaime e o canto dos tijolos; e quem passa atrás dos objetos altos fica escondido
const OBRAXSOL=[[405,328,81,4],[515,328,45,4],[590,328,34,4],[441,384,22,4],[484,384,23,4],[505,378,6,6],[409,358,26,20]];
SC.city.sol.push(...OBRAXSOL);
for(const [x,y,w,h,by,f] of [[403,319,36,38,354,()=>obEscav()],[407,352,32,28,378,()=>obMonte()],[434,320,82,66,384,()=>obCasa()],[503,346,13,40,384,()=>obAndaime()],[439,370,26,19,388,()=>obBancada()],[482,377,26,12,388,()=>obSacos()],
  [403,394,35,23,416,()=>obCacamba()],[443,392,28,25,416,()=>obRolo()],[405,318,111,16,332,()=>obTapumeL()],[515,318,109,16,332,()=>obTapumeR()],[583,316,41,18,332,()=>obPlaca()],[587,330,24,18,347,()=>obPaletes()],[520,296,60,86,380,()=>obEstrutura()],[596,376,23,19,393,()=>obBetoneira()]])ovr('city',x,y,w,h,by,f);
const inWalkCity=(x,y)=>inW(SC.city.walk,x,y);
const gc0=genCans;
const onRoad=(x,y)=>{
  const cx=x+1,cy=y+2;
  if(cy>=72&&cy<130)return true;
  if(cy>=128&&cy<250&&[[22,80],[331,389],[640,698]].some(([a,b])=>cx>=a&&cx<b))return true;
  if(cx>=-454&&cx<-396&&cy>=128)return true;
  if(cy>=248&&cy<306&&cx>=-60)return true;
  if(cy>=371&&cy<429&&cx>=-398&&cx<-165)return true;
  if(cy>=621&&cy<679)return true;
  if(cy>=434&&cy<492&&cx>=80)return true;
  if(cx>=22&&cx<80&&cy>=304&&cy<640)return true;
  if(cx>=331&&cx<389&&cy>=304&&cy<436)return true;
  if(cx>=640&&cx<698&&((cy>=304&&cy<436)||(cy>=490&&cy<640)))return true;
  if(CV.val(cx,cy)>=2)return true;
  return false;
};
// latas só nas calçadas: [x0,x1,y,quantidade,semente] (horizontal) e [x,y0,y1,quantidade,semente] (vertical)
const CANH=[[-440,700,58,7,1],[-340,700,132,6,2],[-40,700,236,4,3],[-40,700,310,4,4],[-370,-260,358,1,13],[-370,-260,432,2,5],[-440,-30,608,3,6],[-440,-30,682,3,7],[30,700,422,1,14],[100,700,496,2,15],[20,700,608,2,16],[20,700,682,1,17]];
const CANV=[[10,330,590,1,18],[-466,150,600,3,8],[-392,450,600,1,9],[10,150,225,1,10],[394,150,225,1,11],[632,150,225,1,12]];
genCans=function(){
  gc0();
  const add=(x,y)=>{if(inWalkCity(x,y)&&inWalkCity(x+3,y+4)&&!onRoad(x,y)&&!SC.city.sol.some(s=>x+3>s[0]&&x<s[0]+s[2]&&y+4>s[1]&&y<s[1]+s[3]))CN.push({x,y,g:false})};
  for(const [a,b,y,n,sd] of CANH)for(let i=0;i<n;i++)add(Math.round(a+(b-a)*(i+.5)/n)+mod(i*29+sd*7,17)-8,y+mod(i*13+sd*5,7));
  for(const [x,a,b,n,sd] of CANV)for(let i=0;i<n;i++)add(x+mod(i*7+sd*3,5),Math.round(a+(b-a)*(i+.5)/n)+mod(i*29+sd*7,17)-8);
};
const LAMPD=[[104,146],[210,146],[300,146],[440,146],[545,146],[120,322],[260,322],[400,322],[540,322],[618,322],[150,508],[270,508],[460,508],[570,508],[200,695],[350,695],[500,695],
 [-340,146],[-180,146],[-60,146],[-392,230],[-392,520],[-330,445],[-240,445],[-30,322],[-330,695],[-150,695]];
function drawLamps(){
  for(const [x,b] of LAMPD){
    if(x<VX0-12||x>VX1+12||b<VY0||b>VY1+30)continue;
    drawLamp(x,b);
  }
}
function drawLamp(x,b){
  const k=1-daylight();
  {
    g.globalAlpha=.28;R('#14121a',x+1,b,12,2);R('#14121a',x+5,b+2,9,1);g.globalAlpha=1; // sombra no chão
    R('#26262c',x-2,b-2,6,3);R('#4a4a52',x-2,b-2,6,1);R('#1a1a1e',x-2,b,6,1); // base
    R('#1e1e22',x,b-22,2,20);R('#3e3e46',x,b-22,1,20);R('#2a2a30',x-1,b-9,4,1); // poste e anel
    R('#1e1e22',x+1,b-23,4,1);R('#1e1e22',x+4,b-23,1,1); // braço
    R('#2a2a30',x-3,b-26,8,2);R('#4a4a52',x-3,b-26,8,1); // luminária
    R('#ffe9a0',x-2,b-24,6,2);R('#fff8d8',x-1,b-24,3,1); // lâmpada
    g.globalAlpha=.08+.2*k;R('#ffe9a0',x-4,b-26,10,6);g.globalAlpha=.04+.1*k;R('#ffe9a0',x-6,b-27,14,9);g.globalAlpha=1; // halo
  }
}
// desenho antigo, mantido só para as fachadas acessíveis que usam bld() por dentro (SEINAO e boate)
function bldOld(x,y,w,h,c,seed){
  const fh=h>=76?56:Math.max(18,h-14),rh=h-fh,fy=y+rh;
  R('#3c3f4a',x,y,w,rh);
  for(let ry=y;ry<y+rh;ry+=30){const hh=Math.min(30,y+rh-ry);for(let bx=x;bx<x+w-8;bx+=40){const bw=Math.min(32,x+w-bx-8);R('#2e303a',bx+4,ry+(hh>=30?6:2),bw,hh>=30?24:hh-2);if(hh>=30){R('#454854',bx+4,ry+12,bw,2);R('#454854',bx+4,ry+20,bw,2)}}}
  R(c,x,fy,w,fh);R('#0000002e',x,fy+fh-6,w,6);
  const rows=fh>=56?[6,20]:[Math.round((fh-9)/2)-2];
  for(let wx=x+8;wx<x+w-12;wx+=14)for(const o of rows)R(mod(wx*5+(fy+o)*7+seed,6)<2?'#d8c98a':'#1b1d26',wx,fy+o,8,9);
}
// ---------- Prédios genéricos (não acessíveis): telhado, fachada, janelas e térreo ----------
const bhs=(s,a,b)=>rhs((s*7919+a*131+97)|0,(b*313+s*17+11)|0); // sorteio determinístico 0..1
const BCLOTH=['#a8323e','#d9cfc0','#3a5a8a','#c28a3a','#4d7a4a','#8a6a9a'];
const BGRAF=['#c43d6b','#3dc4a8','#e8c14a','#6a8ad8','#e8872b'];
// janela 8x9 em (x,y) com moldura, peitoril e variações
function bWin(x,y,c,s,i,j,baixo){
  const r=bhs(s,i,j),r2=bhs(s+5,j,i),fr=shd(c,.5);
  R(fr,x-1,y-1,10,11);
  if(r>=.9){ // tapada com tábuas
    R('#5a4632',x,y,8,9);R('#6e5640',x,y+1,8,2);R('#6e5640',x,y+5,8,2);R('#3a2c1e',x,y+3,8,1);R('#3a2c1e',x,y+7,8,1);R('#9a9286',x+1,y+1,1,1);R('#9a9286',x+6,y+5,1,1);
  }else if(r>=.82){ // vidro quebrado
    R('#262833',x,y,8,9);R('#3a3e4a',x,y,8,3);pkLine('#8a90a0',x+1,y+1,x+5,y+5);pkLine('#8a90a0',x+6,y+1,x+3,y+7);R('#16171d',x+4,y+3,2,2);R(fr,x+4,y,1,9);
  }else if(r<.24){ // luz acesa
    R('#d8c98a',x,y,8,9);R('#efe0a2',x,y,8,2);R('#b8a870',x,y+7,8,2);
    if(r2<.45){R('#8a4a3a',x,y,2,9);R('#8a4a3a',x+6,y,2,9);R('#6a3a2e',x+1,y,1,9)}
    else if(r2<.7){R('#a89a6a',x,y+2,8,1);R('#a89a6a',x,y+5,8,1)}
    else if(r2>.9){R('#4a3e30',x+2,y+3,3,6);R('#4a3e30',x+2,y+2,3,1)} // silhueta
    R(fr,x+4,y,1,9);
  }else{ // apagada
    R('#262833',x,y,8,9);R('#323644',x,y,8,3);R('#4a5060',x+1,y+1,2,1);
    if(r2<.35){for(let k=1;k<9;k+=2)R('#5a5e66',x,y+k,8,1)} // persiana
    else if(r2<.55){R('#4a3a44',x,y,3,9);R('#3a2c36',x+2,y,1,9)} // cortina
    R(fr,x+4,y,1,9);
  }
  R(shd(c,1.28),x-1,y+9,10,1);R(shd(c,.62),x-1,y+10,10,1); // peitoril e sombra
  R(shd(c,.86),x+2,y+11,1,2); // escorrido de sujeira
  const e=bhs(s+11,i*3+1,j*5+2);
  if(e<.1){R('#6a4a2e',x+1,y+7,6,2);R('#3f7a3a',x+1,y+5,2,2);R('#4f8a48',x+4,y+4,2,3);R('#3f7a3a',x+6,y+6,1,1)} // vaso de planta
  else if(e<.2&&baixo){R('#9aa0a8',x+1,y+11,7,4);R('#6a7078',x+1,y+14,7,1);R('#4a4e56',x+2,y+12,3,2);R('#3a6a8a',x+8,y+13,1,2)} // ar-condicionado
  else if(e<.3&&baixo){R('#5a5e66',x-1,y+11,12,1);for(let k=0;k<3;k++)if(bhs(s,i+k,j)<.75)R(BCLOTH[mod(s+i*3+k*2+j,6)],x+k*4,y+12,3,3)} // varal
}
// fachada: estilo pelo seed (0 reboco, 1 tijolo, 2 azulejo, 3 comércio fechado); terreo 0 nenhum, 1 detalhado, 2 só parede
function bFac(x,fy,w,fh,c,s,terreo){
  let st=mod(s,4);if(st===3&&(terreo!==1||fh<30))st=mod(s>>2,3);
  const lt=shd(c,1.14),dk=shd(c,.8),ol=shd(c,.42);
  R(c,x,fy,w,fh);
  if(st===1){ // tijolo aparente
    const mc=shd(c,1.1),bc=shd(c,.88),bl=shd(c,.95);
    for(let yy=fy,r=0;yy<fy+fh;yy+=3,r++){R(mc,x,yy+2,w,1);for(let xx=x+(r%2?3:0);xx<x+w;xx+=6){R(mc,xx,yy,1,2);if(bhs(s,xx,yy)<.18)R(bhs(s,yy,xx)<.5?bc:bl,xx+1,yy,5,2)}}
  }else if(st===2){ // azulejo antigo
    const gc=shd(c,.86),tc=shd(c,1.07);
    for(let yy=fy;yy<fy+fh;yy+=4)for(let xx=x;xx<x+w;xx+=4){const q=bhs(s,xx,yy);if(q<.08)R(shd(c,.7),xx+1,yy+1,3,3);else if(q<.22)R(tc,xx+1,yy+1,3,3)}
    for(let yy=fy;yy<fy+fh;yy+=4)R(gc,x,yy,w,1);for(let xx=x;xx<x+w;xx+=4)R(gc,xx,fy,1,fh);
  }else{ // reboco com textura
    for(let k=0;k<w*fh/34;k++){const q=bhs(s,k,7);R(q<.5?lt:dk,x+mod(k*37+s*11,w-3),fy+mod(k*23+s*7,fh-1),2+mod(k,3),1)}
  }
  // tinta descascada
  for(let k=0;k<1+Math.floor(w*fh/1800);k++){const px=x+3+mod(k*53+s*29,Math.max(1,w-14)),py=fy+3+mod(k*31+s*13,Math.max(1,fh-10));R(shd(c,.62),px,py,8,1);R('#8a8278',px,py+1,8,4);R('#9a9286',px+1,py+1,5,1);R(shd(c,.7),px+8,py+1,1,3);R('#8a8278',px+2,py+5,3,1)}
  // mofo descendo da calha e umidade subindo do chão
  g.globalAlpha=.28;
  for(let k=0;k<Math.ceil(w/26);k++){const px=x+mod(k*41+s*7,Math.max(1,w-10)),wd=5+mod(k+s,6),ht=4+mod(k*7+s,8);R('#2a3428',px,fy,wd,ht);R('#2a3428',px+1,fy+ht,wd-2,3)}
  for(let k=0;k<Math.ceil(w/20);k++){const px=x+mod(k*29+s*5,Math.max(1,w-8)),ht=3+mod(k*5+s,6);R(shd(c,.6),px,fy+fh-ht,6+mod(k,5),ht)}
  g.globalAlpha=1;
  // rachaduras
  if(bhs(s,1,1)<.8){const cx=x+4+mod(s*17,Math.max(1,w-10)),cy=fy+2+mod(s*11,Math.max(1,fh-12));pkLine(ol,cx,cy,cx+3,cy+4);pkLine(ol,cx+3,cy+4,cx+1,cy+8)}
  if(w>60&&bhs(s,2,2)<.6){const cx=x+w-10-mod(s*13,20),cy=fy+fh-14;pkLine(ol,cx,cy,cx-2,cy+5);pkLine(ol,cx-2,cy+5,cx+1,cy+9)}
  // janelas
  const gz=terreo?Math.min(18,fh):0,up=fh-gz;
  const nR=Math.max(0,Math.floor((up-3)/14)),nC=w>=26?Math.floor((w-16)/14)+1:0;
  const fx0=x+Math.floor((w-((nC-1)*14+10))/2)+1;
  for(let j=0;j<nR;j++)for(let i=0;i<nC;i++)bWin(fx0+i*14,fy+4+j*14,c,s,i,j,j===nR-1&&up-(4+j*14+11)>=4);
  // térreo
  const gy=fy+fh-gz;
  if(terreo===1&&gz>=12){
    const h2=gz;
    if(st===3){ // comércio fechado: marquise e portas de enrolar
      const n=Math.max(1,Math.floor((w-6)/30)),sw=Math.min(24,Math.floor((w-6)/n)-4);
      for(let k=0;k<n;k++){
        const sx=x+3+Math.floor(k*(w-6)/n)+Math.floor(((w-6)/n-sw)/2),sy=gy+4;
        R(ol,sx-1,sy-1,sw+2,h2-3);R('#7a7e86',sx,sy,sw,h2-4);for(let yy=sy+1;yy<sy+h2-4;yy+=2)R('#62666e',sx,yy,sw,1);
        R('#4a4e56',sx,sy+h2-6,sw,2);R('#b89a52',sx+Math.floor(sw/2)-1,sy+h2-7,2,2);
        g.globalAlpha=.3;R('#5a3a28',sx+2+mod(k*5+s,6),sy+3,3,h2-8);g.globalAlpha=1;
        if(bhs(s,k,9)<.6){const gc=BGRAF[mod(s+k,5)];pkLine(gc,sx+2,sy+h2-8,sx+6,sy+3);pkLine(gc,sx+6,sy+3,sx+9,sy+h2-9);pkLine(gc,sx+9,sy+h2-9,sx+13,sy+4);R(BGRAF[mod(s+k+2,5)],sx+15,sy+5,4,1)}
        if(bhs(s,k,4)<.5){R('#d9cfc0',sx+sw-8,sy+2,6,4);R('#a8323e',sx+sw-7,sy+3,4,1)} // placa "aluga-se"
      }
      R(shd(c,.5),x+1,gy,w-2,4);R(shd(c,.72),x+1,gy,w-2,1);R('#d9cfc0',x+1,gy+3,w-2,1);g.globalAlpha=.35;R('#0e0c12',x+1,gy+4,w-2,2);g.globalAlpha=1;
    }else{
      const dw=10,dh=Math.min(15,h2-2),pos=mod(s,3),dx=pos===0?x+Math.max(4,Math.floor(w*.22)):pos===1?x+Math.floor(w/2)-5:x+w-dw-Math.max(4,Math.floor(w*.2)),dy=fy+fh-dh-1;
      // janelas gradeadas do térreo
      for(let wx=x+5;wx+8<x+w-3;wx+=16){if(wx+10>dx-3&&wx<dx+dw+5)continue;const wy=gy+3;R(ol,wx-1,wy-1,10,8);R(bhs(s,wx,3)<.2?'#c8b878':'#2a2c36',wx,wy,8,6);for(let k=1;k<8;k+=2)R('#5a5e66',wx+k,wy,1,6);R(shd(c,1.25),wx-1,wy+6,10,1)}
      // porta com grade ou portão
      R(ol,dx-1,dy-1,dw+2,dh+1);const dc=['#4a3624','#3a4a5a','#5a5e66','#4a2a2a'][mod(s>>1,4)];R(dc,dx,dy,dw,dh);R(shd(dc,1.25),dx,dy,dw,1);
      if(mod(s,2)){for(let k=1;k<dw;k+=2)R('#2a2c32',dx+k,dy,1,dh);R('#2a2c32',dx,dy+4,dw,1)}else{R(shd(dc,.75),dx+2,dy+2,6,4);R(shd(dc,.75),dx+2,dy+8,6,Math.max(1,dh-10))}
      R('#b89a52',dx+dw-3,dy+Math.floor(dh/2),1,2);
      R('#8a8478',dx-2,fy+fh-1,dw+4,1);R('#a8a296',dx-2,fy+fh-2,dw+4,1); // soleira
      R('#d9cfc0',dx+dw+2,dy+1,5,4);R('#2a2a30',dx+dw+3,dy+2,1,2);R('#2a2a30',dx+dw+5,dy+2,1,2); // número
      R('#4a4e56',dx-4,dy+4,2,3);R('#9aa0a8',dx-4,dy+4,2,1); // interfone
      if(bhs(s,3,3)<.6){R('#6a3a2a',dx+dw+2,dy+7,4,3);R('#4a2a1e',dx+dw+2,dy+8,4,1)} // caixa de correio
      if(bhs(s,4,4)<.7){const px=dx>x+w/2?x+4:x+w-11;R('#c8c0a8',px,gy+5,6,8);R('#a8323e',px+1,gy+6,4,2);R('#3a3a40',px+1,gy+9,4,1);R('#3a3a40',px+1,gy+11,3,1);R(c,px+5,gy+12,1,1)} // cartaz rasgado
      if(bhs(s,5,5)<.55){const gx=x+3+mod(s*23,Math.max(1,w-20)),gyy=fy+fh-6,gc=BGRAF[mod(s,5)];g.globalAlpha=.8;pkLine(gc,gx,gyy,gx+3,gyy-3);pkLine(gc,gx+3,gyy-3,gx+6,gyy);pkLine(gc,gx+6,gyy,gx+9,gyy-4);R(BGRAF[mod(s+3,5)],gx+11,gyy-3,3,1);g.globalAlpha=1} // grafite
    }
  }else if(terreo===2&&gz>0){R(shd(c,.85),x,gy,w,1)}
  // cano de água descendo pela fachada
  if(bhs(s,6,6)<.65&&fh>=20){const px=bhs(s,7,7)<.5?x+2:x+w-4;R('#5a5e66',px,fy,2,fh);R('#7a7e86',px,fy,1,fh);for(let yy=fy+6;yy<fy+fh;yy+=10)R('#3a3e46',px-1,yy,4,1);R('#6a4a32',px,fy+Math.floor(fh*.6),2,2);R('#5a5e66',px-(px>x+w/2?1:-1),fy+fh-2,3,2)}
  // contorno, cantos e sombra do beiral
  R(ol,x,fy,1,fh);R(ol,x+w-1,fy,1,fh);R(lt,x+1,fy,1,fh);R(dk,x+w-2,fy,1,fh);
  g.globalAlpha=.45;R('#0e0c12',x,fy,w,2);g.globalAlpha=.22;R('#0e0c12',x,fy+2,w,2);g.globalAlpha=.18;R('#0e0c12',x,fy+fh-5,w,5);g.globalAlpha=1;
}
// telhado plano visto de cima: platibanda, cascalho, manchas e equipamentos
function bRoof(x,y,w,rh,c,s){
  const rc=['#4a4c55','#55524c','#4c5250','#504a4e'][mod(s,4)],rl=shd(rc,1.3),rd=shd(rc,.72);
  R(rc,x,y,w,rh);
  for(let k=0;k<w*rh/14;k++){const q=bhs(s,k,3);R(q<.5?shd(rc,1.12):shd(rc,.88),x+mod(k*37+s,w),y+mod(k*23+s*5,rh),1,1)}
  g.globalAlpha=.3;for(let k=0;k<Math.ceil(w*rh/700);k++){const px=x+3+mod(k*47+s*19,Math.max(1,w-14)),py=y+3+mod(k*29+s*11,Math.max(1,rh-8));R('#2a2c30',px,py,8+mod(k,6),4);R('#2a2c30',px+2,py+4,5,2)}g.globalAlpha=1;
  // platibanda
  R(rl,x,y,w,2);R(rl,x,y,2,rh);R(rl,x+w-2,y,2,rh);R(shd(rc,1.05),x+w-1,y,1,rh);R(rd,x+2,y+2,w-4,1);R(rd,x+2,y+2,1,rh-3);R(rd,x+w-3,y+2,1,rh-3);
  // calha na beira da frente
  if(rh>=6){R('#6a6e76',x,y+rh-2,w,1);R('#4a4e56',x,y+rh-1,w,1);}
  if(rh<10)return;
  // equipamentos em células
  const cw=22,ch=16;
  for(let cy=y+4,j=0;cy+12<=y+rh-3;cy+=ch,j++)for(let cx=x+4,i=0;cx+16<=x+w-4;cx+=cw,i++){
    const q=bhs(s,i+40,j+40),ox=cx+mod(i*5+s,4),oy=cy+mod(j*3+s,3);
    if(q<.14){ // caixa d'água de fibra
      R('#00000040',ox+1,oy+3,12,9);pkDisc('#2f5a88',ox+6,oy+5,6,5);pkDisc('#3a6a9a',ox+6,oy+5,5,4);pkDisc('#4a7aaa',ox+5,oy+4,2,1);R('#2a4a70',ox+5,oy+5,3,1);
    }else if(q<.24){ // caixa d'água de concreto
      R('#00000040',ox+2,oy+2,14,9);R('#8a8478',ox,oy,13,9);R('#a8a296',ox,oy,13,2);R('#6a665e',ox+11,oy,2,9);R('#5a5650',ox+3,oy+3,7,4);R('#7a2a20',ox+2,oy+8,3,1);
    }else if(q<.38){ // ar-condicionado
      R('#00000040',ox+1,oy+2,8,7);R('#9aa0a8',ox,oy,8,7);R('#b8bec6',ox,oy,8,1);pkDisc('#4a4e56',ox+4,oy+3,2,2);R('#6a7078',ox+4,oy+3,1,1);R('#4a4e56',ox+8,oy+3,4,1);
    }else if(q<.48){ // antena de TV
      R('#2a2a30',ox+6,oy,1,12);R('#2a2a30',ox+2,oy+2,9,1);R('#2a2a30',ox+3,oy+5,7,1);R('#2a2a30',ox+4,oy+8,5,1);R('#00000040',ox+7,oy+1,1,12);
    }else if(q<.56){ // chaminé
      R('#00000040',ox+1,oy+2,7,6);R('#6a3a2e',ox,oy,6,6);R('#8a4a3a',ox,oy,6,1);R('#2a1e1a',ox+1,oy+1,4,4);g.globalAlpha=.3;R('#9a9aa0',ox+1,oy-3,3,3);g.globalAlpha=1;
    }else if(q<.63){ // claraboia suja
      R('#2a2c32',ox,oy,10,7);R('#6a8aa0',ox+1,oy+1,8,5);R('#9ab4c8',ox+1,oy+1,3,1);R('#4a5a6a',ox+5,oy+1,1,5);
    }else if(q<.7){ // entulho e um balde
      R('#6a665e',ox,oy+4,7,3);R('#8a8478',ox+1,oy+3,4,2);R('#a8323e',ox+9,oy+2,3,4);R('#7a2430',ox+9,oy+2,3,1);
    }
  }
}
function bld(x,y,w,h,c,seed){ // telhado em cima, fachada embaixo
  const acess=(seed===23&&c==='#3e5878')||(seed===27&&c==='#241a30'); // SEINAO e boate: estilo novo, térreo só parede (porta e letreiro são desenhados à mão)
  if(x>VX1||x+w<VX0||y>VY1||y+h<VY0)return;
  const fh=h>=76?56:Math.max(18,h-14),rh=h-fh,fy=y+rh;
  if(rh>0)bRoof(x,y,w,rh,c,seed);
  bFac(x,fy,w,fh,c,seed,acess?2:1);
}
// ---------- Ruas e calçadas (só visual; medidas iguais às de antes) ----------
// Texturas ancoradas no mundo: o mesmo ponto sempre recebe o mesmo desenho, então trechos sobrepostos (cruzamentos) não mostram emenda.
const RUA={asf:'#55565c',cal:'#8a8780',gui:'#6f6c66',jun:'#77746d',are:'#9c988f',sar:'#4b4c52',ama:'#c9c27a',bra:'#b8b4aa'};
let CLX0=0,CLY0=0,CLX1=0,CLY1=0;
const rh2=(a,b)=>rhs((a*7+13)|0,(b*11+5)|0);
function clip(x,y,w,h){CLX0=Math.max(x,Math.floor(VX0));CLY0=Math.max(y,Math.floor(VY0));CLX1=Math.min(x+w,Math.ceil(VX1));CLY1=Math.min(y+h,Math.ceil(VY1));return CLX1>CLX0&&CLY1>CLY0}
function rc(c,x,y,w,h){const a=Math.max(x,CLX0),b=Math.max(y,CLY0),e=Math.min(x+w,CLX1),f=Math.min(y+h,CLY1);if(e>a&&f>b)R(c,a,b,e-a,f-b)}
function asfalto(x,y,w,h){
  if(!clip(x,y,w,h))return;
  rc(RUA.asf,x,y,w,h);
  // granulado e desgaste (grade de 8 px)
  for(let cy=CLY0-mod(CLY0,8);cy<CLY1;cy+=8)for(let cx=CLX0-mod(CLX0,8);cx<CLX1;cx+=8){
    const q=rh2(cx,cy);
    if(q<.3)rc('#606168',cx+mod(cx*3+cy,7),cy+mod(cy*5+cx,7),1,1);
    else if(q<.55)rc('#4a4b51',cx+mod(cx+cy*3,7),cy+mod(cx*7+cy,7),1,1);
    else if(q<.62)rc('#515258',cx+mod(cx,3),cy+mod(cy,4),5,2);
  }
  // remendos, rachaduras, poças, óleo e tampas (grade de 32 px; começa uma célula antes para pegar o que vaza)
  for(let cy=CLY0-mod(CLY0,32)-32;cy<CLY1;cy+=32)for(let cx=CLX0-mod(CLX0,32)-32;cx<CLX1;cx+=32){
    const q=rh2(cx+1000,cy+1000),ox=cx+mod(cx*7+cy*3,14),oy=cy+mod(cx*5+cy*11,14);
    if(q<.13){const pw=12+mod(cx,9),ph=8+mod(cy,5);rc('#4d4e54',ox,oy,pw,ph);rc('#5e5f66',ox,oy,pw,1);rc('#5e5f66',ox,oy,1,ph);rc('#404146',ox,oy+ph-1,pw,1);rc('#404146',ox+pw-1,oy,1,ph);rc('#56575d',ox+3,oy+3,2,1)}
    else if(q<.25){let px=ox,py=oy;for(let k=0;k<14;k++){rc('#3e3f44',px,py,1,1);const d=mod(cx+cy+k*7,5);px+=d<2?1:d<4?0:-1;py+=d===2?0:1;if(k===6)rc('#3e3f44',px+1,py,3,1)}}
    else if(q<.33){rc('#3f4550',ox+2,oy,10,1);rc('#3f4550',ox,oy+1,14,3);rc('#3f4550',ox+2,oy+4,10,1);rc('#4c5462',ox+3,oy+1,4,1);rc('#6a7484',ox+4,oy+2,2,1)}
    else if(q<.41){rc('#3c3a42',ox+1,oy,8,1);rc('#3c3a42',ox,oy+1,10,3);rc('#3c3a42',ox+2,oy+4,6,1);rc('#4a3e5a',ox+3,oy+1,2,1);rc('#3a5a52',ox+6,oy+2,2,1);rc('#5a4a3a',ox+4,oy+3,1,1)}
    else if(q<.46){ // tampa de bueiro
      rc('#3a3b40',ox+1,oy,6,8);rc('#3a3b40',ox,oy+1,8,6);rc('#6a6b72',ox+1,oy+1,6,6);rc('#4e4f55',ox+2,oy+2,4,4);
      for(let k=0;k<3;k++)rc('#7a7b82',ox+2,oy+2+k*2,4,1);rc('#86878e',ox+1,oy+1,2,1);
    }else if(q<.52){for(let k=0;k<4;k++){rc('#46474c',ox+k*3,oy+mod(k*5,4),3,1);rc('#46474c',ox+k*3+1,oy+mod(k*5,4)+1,1,2)}} // fissura em rede
  }
}
function calcada(x,y,w,h){
  if(!clip(x,y,w,h))return;
  rc(RUA.cal,x,y,w,h);
  for(let cy=CLY0-mod(CLY0,8);cy<CLY1;cy+=8){
    const st=mod(cy/8,2)*6;
    for(let cx=CLX0-mod(CLX0-st,12);cx<CLX1;cx+=12){
      const q=rh2(cx,cy),a=mod(cx*3+cy*7,8),b=mod(cx+cy*5,5);
      if(q<.16)rc('#83807a',cx,cy,11,7);
      else if(q<.28)rc('#928f88',cx,cy,11,7);
      else if(q<.34){rc('#7e7b74',cx,cy,11,7);rc('#64615b',cx+2,cy+1,1,1);rc('#64615b',cx+3,cy+2,2,1);rc('#64615b',cx+5,cy+3,1,2);rc('#64615b',cx+6,cy+5,3,1)} // laje quebrada
      else if(q<.39){rc('#9a978f',cx,cy,11,1);rc('#9a978f',cx,cy,1,7);rc('#615e58',cx,cy+6,11,1)} // laje levantada
      else if(q<.45){rc('#4f6a3a',cx+10,cy+b,2,2);rc('#6a8a4a',cx+11,cy+b-1,1,1);rc('#5a7a42',cx+a,cy+6,2,2)} // mato na fresta
      else if(q<.5){rc('#5c5a54',cx+a,cy+b,1,1);rc('#666359',cx+mod(a+5,10),cy+mod(b+3,6),2,1)} // chiclete
      else if(q<.55)rc(['#8a5a2a','#a8742e','#6a4a22'][mod(cx+cy,3)],cx+a,cy+b,2,1); // folha
      else if(q<.58){rc('#d4cfc4',cx+a,cy+b,3,2);rc('#b8b2a6',cx+a,cy+b+1,3,1)} // papel
      else if(q<.63)rc('#7a776f',cx+mod(a,6),cy+mod(b,3),5,3); // mancha
      rc(RUA.jun,cx+11,cy,1,7);
    }
    rc(RUA.jun,CLX0,cy+7,CLX1-CLX0,1);
  }
}
// faixa de pedestres sobre via vertical (barras verticais, pintura falhada)
function faixaV(x,y,w,h){
  if(!clip(x,y,w,h))return;
  for(let bx=x+2;bx+3<=x+w;bx+=6){rc(RUA.bra,bx,y,3,h);for(let k=0;k<3;k++){const q=rh2(bx*3+k,y);if(q<.5)rc(q<.25?'#8c8a86':RUA.asf,bx+mod(bx+k,3),y+mod(bx*7+k*5,Math.max(1,h-2)),1+mod(k,2),2)}}
}
// mobília de calçada: hidrante, placa, cone, grade de ventilação (não sólida, só enfeite)
function mobilia(x0,x1,yb){
  if(!clip(x0,yb-16,x1-x0,18))return;
  for(let gx=CLX0-mod(CLX0,64)-64;gx<CLX1;gx+=64){
    const q=rh2(gx+500,yb),x=gx+8+mod(gx*3+yb,40);
    if(x<x0+4||x>x1-8||q>.4)continue;
    if(LAMPD.some(l=>Math.abs(l[0]-x)<14&&Math.abs(l[1]-yb)<14)||BINS.some(b=>Math.abs(b[0]-x)<16&&Math.abs(b[1]+11-yb)<20))continue;
    if(q<.1){rc('#00000033',x,yb,6,2);rc('#7a1e24',x+1,yb-6,4,6);rc('#a8323e',x+1,yb-6,2,6);rc('#7a1e24',x,yb-4,6,2);rc('#c84a52',x+2,yb-7,2,1);rc('#e8c14a',x+2,yb-3,1,1)} // hidrante
    else if(q<.2){const p=mod(gx,3);rc('#00000033',x,yb,4,1);rc('#4a4e56',x+1,yb-12,1,12);rc(p===0?'#2f5f9a':p===1?'#e8e0d0':'#d8a02a',x-1,yb-16,5,5);rc(p===1?'#a8323e':'#e8e0d0',x,yb-15,3,1);if(p===1)rc('#a8323e',x+1,yb-15,1,3);rc('#00000040',x-1,yb-12,5,1);
      FOVR.push({s:'city',x:x-1,y:yb-16,w:5,h:17,by:yb,f:()=>{R(p===0?'#2f5f9a':p===1?'#e8e0d0':'#d8a02a',x-1,yb-16,5,5);R(p===1?'#a8323e':'#e8e0d0',x,yb-15,3,1);if(p===1)R('#a8323e',x+1,yb-15,1,3);R('#4a4e56',x+1,yb-11,1,11);R('#00000040',x-1,yb-12,5,1)}})} // placa
    else if(q<.27){rc('#00000033',x,yb,6,1);rc('#e8872b',x+2,yb-5,2,1);rc('#e8872b',x+1,yb-4,4,2);rc('#e8e0d0',x+1,yb-2,4,1);rc('#e8872b',x,yb-1,6,1);rc('#2a2a30',x-1,yb,8,1)} // cone
    else{rc('#3a3b40',x,yb-6,10,6);for(let k=1;k<10;k+=2)rc('#6a6b72',x+k,yb-5,1,4);rc('#7a7b82',x,yb-6,10,1)} // grade de ventilação
  }
}
function band(x0,x1,y0){
  const w=x1-x0;
  calcada(x0,y0,w,16);calcada(x0,y0+74,w,16);
  asfalto(x0,y0+16,w,58);
  if(!clip(x0,y0,w,90))return;
  // guias com aresta clara, face e sombra; sarjetas sujas
  rc(RUA.are,x0,y0+15,w,1);rc(RUA.gui,x0,y0+16,w,1);rc('#5c5a56',x0,y0+17,w,1);rc(RUA.sar,x0,y0+18,w,2);
  rc(RUA.sar,x0,y0+70,w,2);rc('#45464b',x0,y0+72,w,1);rc(RUA.gui,x0,y0+73,w,1);rc(RUA.are,x0,y0+74,w,1);
  for(let cx=CLX0-mod(CLX0,8);cx<CLX1;cx+=8){
    const q=rh2(cx,y0*3);
    if(q<.18)rc(['#6a4a22','#d4cfc4','#3a3b40','#8a5a2a'][mod(cx,4)],cx+mod(cx,5),y0+18+mod(cx,2),2,1);
    else if(q>.85)rc(['#6a4a22','#5a5850','#8a5a2a'][mod(cx,3)],cx+mod(cx,6),y0+70+mod(cx,2),2,1);
    // marcas de pneu nas faixas de rolamento
    const t2=rh2(cx,y0+7);if(t2<.32){const L=4+mod(cx,5);rc('#4b4c51',cx,y0+28,L,1);rc('#4b4c51',cx,y0+36,L,1)}
    else if(t2>.7){const L=4+mod(cx,5);rc('#4b4c51',cx,y0+54,L,1);rc('#4b4c51',cx,y0+62,L,1)}
    // faixa dupla amarela desbotada, com falhas
    const a=rh2(cx,y0+44),b=rh2(cx+3,y0+46);
    if(a>.12)rc(a<.4?'#a9a370':RUA.ama,cx,y0+43,8,1);
    if(b>.12)rc(b<.4?'#a9a370':RUA.ama,cx,y0+46,8,1);
  }
  // bocas de lobo junto às guias
  for(let gx=CLX0-mod(CLX0,96);gx<CLX1;gx+=96){
    const x=gx+20+mod(gx,30),q=rh2(gx,y0+99);
    if(q<.5){rc('#2c2d32',x,y0+18,12,3);for(let k=1;k<12;k+=2)rc('#6a6b72',x+k,y0+18,1,3)}
    else{rc('#2c2d32',x,y0+69,12,3);for(let k=1;k<12;k+=2)rc('#6a6b72',x+k,y0+69,1,3)}
  }
  mobilia(x0,x1,y0+14);mobilia(x0,x1,y0+86);
}
function vband(x0,y0,y1){
  const h=y1-y0;
  calcada(x0,y0,16,h);calcada(x0+74,y0,16,h);
  asfalto(x0+16,y0,58,h);
  vguias(x0,y0,y1);
  vmarcas(x0,y0,y1);
}
function vguias(x0,y0,y1){
  const h=y1-y0;if(!clip(x0,y0,90,h))return;
  rc(RUA.are,x0+14,y0,1,h);rc(RUA.gui,x0+15,y0,1,h);rc(RUA.sar,x0+16,y0,2,h);
  rc(RUA.sar,x0+72,y0,2,h);rc(RUA.gui,x0+74,y0,1,h);rc(RUA.are,x0+75,y0,1,h);
  for(let cy=CLY0-mod(CLY0,8);cy<CLY1;cy+=8){const q=rh2(x0*3,cy);if(q<.15)rc(['#6a4a22','#d4cfc4','#8a5a2a'][mod(cy,3)],x0+16+mod(cy,2),cy+mod(cy,5),1,2);else if(q>.88)rc('#5a5850',x0+72+mod(cy,2),cy+mod(cy,5),1,2)}
}
function vmarcas(x0,r0,r1,pula){
  if(!clip(x0+16,r0,58,r1-r0))return;
  for(let cy=CLY0-mod(CLY0,8);cy<CLY1;cy+=8){
    const t2=rh2(x0+7,cy);
    if(t2<.3){const L=4+mod(cy,5);rc('#4b4c51',x0+27,cy,1,L);rc('#4b4c51',x0+35,cy,1,L)}
    else if(t2>.72){const L=4+mod(cy,5);rc('#4b4c51',x0+55,cy,1,L);rc('#4b4c51',x0+63,cy,1,L)}
  }
  // tracejado central gasto
  for(let y=r0-mod(r0,24)+8;y<r1-8;y+=24){
    if(pula&&pula.some(([a,b])=>y+12>a&&y<b))continue;
    rc(rh2(x0,y)<.4?'#a9a370':RUA.ama,x0+44,y,2,12);
    const q=rh2(x0+1,y);if(q<.6)rc(RUA.asf,x0+44+mod(y,2),y+mod(y*3,9),1,2+mod(y,2));if(q<.25)rc(RUA.asf,x0+44,y+10,2,2);
  }
}
function vcon(x0,y0,y1,r0,r1){ // rua vertical: calçadas de y0 a y1, pista de r0 a r1
  calcada(x0,y0,16,y1-y0);calcada(x0+74,y0,16,y1-y0);
  asfalto(x0+16,r0,58,r1-r0);
  vguias(x0,y0,y1);
  const fx=[];
  if(y0-r0>=14)fx.push([r0+4,y0-2,'n']);
  if(r1-y1>=14)fx.push([y1+2,r1-4,'s']);
  vmarcas(x0,r0,r1,fx.map(([a,b])=>[a-4,b+4]));
  for(const [a,b,lado] of fx){
    // rebaixo de guia com piso tátil nas calçadas da esquina
    if(clip(x0+6,a,10,b-a)){rc('#97948c',x0+6,a,10,b-a);for(let yy=a+1;yy<b-1;yy+=3)for(let xx=x0+8;xx<x0+15;xx+=3)rc('#b8a060',xx,yy,1,1)}
    if(clip(x0+74,a,10,b-a)){rc('#97948c',x0+74,a,10,b-a);for(let yy=a+1;yy<b-1;yy+=3)for(let xx=x0+76;xx<x0+83;xx+=3)rc('#b8a060',xx,yy,1,1)}
    faixaV(x0+16,a,58,b-a);
    // linha de parada (só na mão que chega ao cruzamento)
    if(lado==='n'&&clip(x0+45,b+2,29,2))rc(RUA.bra,x0+45,b+2,29,2);
    if(lado==='s'&&clip(x0+16,a-4,29,2))rc(RUA.bra,x0+16,a-4,29,2);
  }
}
function ground(x,y,w,h,c,seed){
  R(c,x,y,w,h);
  for(let i=0;i<w*h/240;i++)R(['#4a4438','#2f3a28','#5a5348','#2c2a30'][i%4],x+mod(i*67+seed,w-3),y+mod(i*41+seed*3,h-3),3,2);
}
// ---------- Igreja e cemitério (os dois dividem o lote ao lado da SEINAO, x 206..411) ----------
// a igreja fica à esquerda (x 206..320) e o cemitério à direita (x 320..411); o lote seguinte é da polícia
const IGR={x:206,y:508,w:114,h:97},CEM={x:320,y:508,w:91,h:97};
const IGRSOL=[[212,512,100,78],[290,590,24,12],[214,593,22,7]];
// sepulturas: [tipo, x, y]
const CEMGR=[['lap',332,532],['cruz',352,524],['cav',374,538],['laje',330,558],['cova',352,562],['cai',386,584],['lap',338,586],['cruz',362,592],['fresca',392,560]];
const CEMSOL=[[332,532,12,14],[354,526,4,12],[375,540,6,12],[330,558,20,9],[352,566,18,10],[338,586,12,14],[362,594,4,10],[404,508,7,94],[389,540,5,6]];
SC.city.sol.push(...IGRSOL,...CEMSOL,[-610,154,62,24],...LAB2B.map(b=>[b[0],b[1],b[2],b[3]]));
OBS.city.push(
 {x:-604,y:312,my:-12,r:20,f(){talk([['Você','Um colchão encardido e um cobertor. Alguém dorme aqui.'],['Você','Faz tempo que ninguém volta pra buscar.']])}},
 {x:-548,y:390,my:-26,r:22,f(){talk([['Você','Uma luz vermelha sobre uma porta de ferro. Sem maçaneta por fora.'],['Você','Vozes lá dentro, abafadas. Alguém ri. Alguém tosse.']])}},
 {x:-488,y:450,my:-26,r:22,f(){talk([['Você','Uma placa velha: "FICHAS · CÂMBIO · FIADO". A porta está trancada.'],['Você','Fiado, ainda por cima. Esse lugar entende de mim.']])}},
 {x:-600,y:530,my:-26,r:22,f(){talk([['Você','Pichação na parede: "O BECO COBRA".'],['Você','Cobra o quê? ...Melhor não saber.']])}},
 {x:-540,y:570,my:-26,r:22,f(){talk([['Você','Outra luz vermelha. Música baixa atrás da porta.'],['Você','Não parece lugar de entrar sem convite. Por enquanto.']])}},
 {x:-579,y:166,my:-5,r:24,z:[-610,154,62,24],hide(){return typeof manOn==='function'&&manOn()},f(){onibus()}},
 {x:262,y:592,my:-34,r:24,f(){if(window.missaPergunta&&aberto('igreja')&&window.missaPergunta())return;entrar('igreja',128,148)}},
 {x:362,y:572,my:-24,r:22,f(){talk([['Você','Uma cova aberta. A pá ficou fincada na terra.'],['Você','Fresca. Alguém esqueceu... ou deixou de propósito.']])}}
);
function drawIgreja(){
  if(VX1<206||VX0>322||VY1<495||VY0>606)return;
  const cx=262,night=daylight()<.4,fl=Math.floor(t*6)%3;
  // adro de pedras irregulares com mato nas frestas
  R('#5e594f',208,586,112,19);
  for(let y=586,r=0;y<605;y+=4,r++)for(let x=208+(r%2)*3;x<318;x+=6){const q=mod(x*7+y*13,9);R(q<3?'#7c7669':q<6?'#736d61':'#857f71',x,y,5,3);if(q===0)R('#918b7c',x,y,3,1);if(q===4)R('#4f6a3a',x+5,y+1,1,2);if(q===7)R('#5a7a42',x-1,y+3,2,1)}
  // telhado colonial: fileiras de telhas, cumeeira, musgo e telhas quebradas
  R('#5a2a20',211,511,102,32);R('#8a3e30',212,512,100,30);
  for(let y=513,r=0;y<540;y+=3,r++){
    R('#a8523e',212,y,100,1);R('#7a342a',212,y+2,100,1);
    for(let x=212+(r%2)*3;x<312;x+=6){R('#6a2e24',x,y,1,3);R('#bc6650',x+1,y,2,1);
      const q=mod(x*5+y*11,23);if(q===0)R('#5a6a3a',x+1,y,4,2);else if(q===1)R('#4a3a2a',x+1,y,3,2);else if(q===2)R('#6a7a46',x+2,y+1,2,1)}
  }
  R('#c0654e',212,512,100,1);R('#5a2a20',212,541,100,1);
  for(let x=214;x<312;x+=17)R('#6a7a46',x+mod(x,5),539,3,2);
  R('#c9a24a',210,540,104,3);R('#e0bf68',210,540,104,1);R('#8a6a2a',210,542,104,1);
  // fachada caiada com manchas e rachaduras
  R('#e8e0cc',216,543,92,45);R('#cfc6ae',216,543,92,3);R('#d8cfb8',216,543,6,45);R('#d8cfb8',302,543,6,45);
  R('#b8b09a',216,543,1,45);R('#b8b09a',307,543,1,45);R('#f2ecdc',222,546,1,40);R('#c4bba4',301,546,1,40);
  g.globalAlpha=.25;R('#6a6a4a',216,578,92,10);R('#6a6a4a',222,574,14,4);R('#6a6a4a',286,575,12,3);R('#7a7a6a',230,546,6,10);g.globalAlpha=1;
  pkLine('#a89e86',300,548,296,556);pkLine('#a89e86',296,556,298,562);pkLine('#a89e86',220,566,224,572);
  R('#b0604a',284,551,5,3);R('#8a4a3a',284,553,5,1);R('#b0604a',237,580,4,3);
  R('#c9a24a',216,572,92,1);R('#0000001a',216,584,92,4);
  // janelas em arco: moldura azul, vidraça, peitoril e escorrido
  for(const wx of [224,288]){
    R('#2a3a5a',wx-3,557,18,22);R('#3a5a8a',wx-2,558,16,20);R('#3a5a8a',wx,555,12,3);R('#2a3a5a',wx-1,554,14,1);
    R(night?'#e8c878':'#9ab0b8',wx,559,12,17);R(night?'#f0d890':'#b8ccd4',wx+1,557,10,2);R(night?'#c8a058':'#7a909a',wx,570,12,6);
    R('#3a5a8a',wx+5,557,2,19);R('#3a5a8a',wx,566,12,1);R('#ffffff40',wx+1,560,2,5);
    R('#d8cfb8',wx-3,578,18,2);R('#a89e86',wx-3,580,18,1);g.globalAlpha=.2;R('#5a5a4a',wx+2,581,3,6);R('#5a5a4a',wx+9,581,2,4);g.globalAlpha=1;
  }
  // lampiões ao lado da torre
  for(const lx of [240,282]){R('#2a2a30',lx,566,2,6);R('#2a2a30',lx-1,564,4,2);R(fl?'#ffd070':'#ffb84a',lx,566,2,3);R('#2a2a30',lx-1,571,4,1);
    g.globalAlpha=night?.35:.12;R('#ffd070',lx-3,563,8,10);g.globalAlpha=1}
  // torre central
  R('#b8b09a',245,520,34,68);R('#ece4d0',246,520,32,68);R('#cfc6ae',272,520,6,68);R('#d8cfb8',246,520,3,68);R('#f6f0e2',249,522,1,64);
  g.globalAlpha=.2;R('#6a6a4a',247,526,4,10);R('#6a6a4a',268,546,3,8);g.globalAlpha=1;
  R('#c9a24a',244,528,36,3);R('#e0bf68',244,528,36,1);R('#8a6a2a',244,530,36,1);R('#c9a24a',244,552,36,2);R('#e0bf68',244,552,36,1);
  // campanário com sino, corda e venezianas
  R('#1e1e24',253,533,18,19);R('#2a2a30',254,534,16,17);R('#2a2a30',256,531,12,3);R('#3a3a42',255,534,1,17);
  R('#4a3a28',257,535,12,1);R('#b8801a',259,538,8,8);R('#d8a02a',261,536,4,2);R('#d8a02a',260,538,3,6);R('#f0c050',260,539,1,3);R('#8a5a10',259,545,8,1);R('#6a4a10',262,546,2,2);
  R('#b8a888',262,548,1,4);R('#5a5a62',254,549,3,1);R('#5a5a62',267,549,3,1);
  // rosácea com raios de chumbo
  pkDisc('#2a3a5a',cx,563,7,7);pkDisc('#3a5a8a',cx,563,6,6);pkDisc(night?'#f0d070':'#e8c14a',cx,563,4,4);pkDisc('#c04a4a',cx,563,1,1);
  R('#3a5a8a',cx-1,558,2,10);R('#3a5a8a',cx-5,562,10,2);R('#3a5a8a',cx-3,560,1,1);R('#3a5a8a',cx+2,560,1,1);R('#3a5a8a',cx-3,566,1,1);R('#3a5a8a',cx+2,566,1,1);
  // pirâmide da torre (telhas) e cruz
  for(let i=0;i<15;i++){R(i%3===2?'#7a342a':'#a8523e',cx-2-i,512+i,4+2*i,1);R('#c0654e',cx-2-i,512+i,2,1);R('#6a2e24',cx+1+i,512+i,1,1)}
  R('#6a7a46',cx-6,522,3,1);R('#6a7a46',cx+4,525,2,1);
  R('#8a6a10',cx-1,499,3,13);R('#d8a02a',cx-1,500,3,12);R('#d8a02a',cx-4,504,9,2);R('#f0c050',cx-1,500,1,11);R('#f0c050',cx-4,504,8,1);
  // portal em arco e porta de madeira com ferragens
  R('#c4bba4',249,559,26,29);R('#d8cfb8',250,560,24,28);R('#d8cfb8',253,557,18,3);R('#e8e0cc',251,561,1,26);R('#b8b09a',273,561,1,26);
  R('#2e1c10',252,565,20,23);R('#4a2e1a',253,566,18,22);R('#4a2e1a',255,563,14,3);R('#4a2e1a',257,561,10,2);
  for(let x=255;x<271;x+=3)R('#3e2616',x,563,1,25);
  R('#3a3a40',253,570,18,1);R('#3a3a40',253,582,18,1);for(let x=254;x<271;x+=4){R('#6a6a72',x,570,1,1);R('#6a6a72',x,582,1,1)}
  R('#3a2414',cx,566,1,22);R('#d8a02a',259,578,2,2);R('#d8a02a',265,578,2,2);R('#8a6a10',259,580,2,1);R('#8a6a10',265,580,2,1);
  // degraus gastos
  R('#b9b3a4',246,588,32,3);R('#a8a296',242,591,40,3);R('#98928a',238,594,48,3);R('#0000002a',238,597,48,2);
  R('#cbc5b6',246,588,32,1);R('#bab4a6',242,591,40,1);R('#aaa49a',238,594,48,1);
  R('#c4beb0',256,589,12,1);R('#b2ac9e',254,592,16,1);R('#a29c92',252,595,20,1);
  R('#7a756a',249,589,1,2);R('#7a756a',279,592,2,1);R('#7a756a',241,595,1,2);R('#4f6a3a',285,596,2,1);R('#4f6a3a',238,596,1,1);
  // barraca de fitinhas do Senhor do Bonfim
  const cores=['#c04a4a','#e8c14a','#3a8a4a','#3a5a8a','#c070a0'];
  R('#5a4128',290,597,24,5);R('#7a5a3a',290,597,24,1);R('#5a4128',291,602,2,3);R('#5a4128',311,602,2,3);
  for(let i=0;i<12;i++)R(i%2?'#e8c14a':'#3a8a4a',290+i*2,589,2,5);R('#ffffff30',290,589,24,1);R('#0000002a',290,594,24,1);
  for(let i=0;i<6;i++){R(cores[i%5],292+i*4,594,1,5);R(cores[(i+2)%5],293+i*4,595,1,4)}
  R('#e8e0cc',304,595,2,3);R('#ffb84a',304,593,2,2);R('#c9a24a',296,598,6,2);R('#e8e0cc',307,598,4,2);
  // banco de madeira e pombos
  R('#0000002a',214,598,22,2);R('#5a4128',214,594,20,2);R('#7a5a3a',214,592,20,2);R('#8a6a44',214,592,20,1);R('#3b2a1c',216,596,2,3);R('#3b2a1c',230,596,2,3);
  for(const [px,py] of [[252,600],[270,601]]){R('#8a8a90',px,py,4,3);R('#8a8a90',px+3,py-1,2,2);R('#6a6a72',px,py+2,4,1);R('#5a7a6a',px+3,py,1,1);R('#e8872b',px+5,py-1,1,1)}
}
// cemitério abandonado: lápides tortas, cova aberta, corvos
function igGrave(tp,x,y,i){
  const G='#7a7a80',D='#56565c',M='#4a5a3a';
  if(tp==='lap'){ // lápide arredondada, rachada e com musgo
    R('#0000003a',x,y+13,14,2);R(G,x,y+3,12,11);R(G,x+2,y+1,8,2);R(G,x+4,y,4,1);R(D,x,y+11,12,3);
    R('#2a2a30',x+6,y+3,1,5);R('#2a2a30',x+5,y+6,2,1);R(M,x,y+9,5,2);R('#2a2a30',x+8,y+7,1,3);R('#e8e0cc',x+4,y+5,4,1);
  }else if(tp==='cruz'){ // cruz de madeira torta
    pkLine('#5a4128',x+3,y+12,x+1,y);pkLine('#6a5238',x+4,y+12,x+2,y);pkLine('#5a4128',x-3,y+4,x+8,y+2);R('#3a3a30',x,y+13,8,2);
    R('#3b2a1c',x+5,y+10,3,2);
  }else if(tp==='cav'){ // cruz com caveira, e um corvo
    R('#4a3a28',x+2,y+2,3,12);R('#4a3a28',x-2,y+5,11,2);R('#3a3a30',x-1,y+13,9,2);
    R('#e8e0cc',x,y-4,6,5);R('#e8e0cc',x+1,y+1,4,2);R('#14110e',x+1,y-3,1,2);R('#14110e',x+4,y-3,1,2);R('#14110e',x+3,y,1,1);
    const f=Math.floor(t*1.5)%6===0;R('#16141a',x+8,y+(f?-1:0),5,3);R('#16141a',x+12,y+(f?-1:0),2,1);R('#e8872b',x+13,y+(f?0:1),2,1);
  }else if(tp==='laje'){ // laje baixa rachada com flores secas
    R('#0000003a',x+1,y+9,20,2);R('#8a8a90',x,y,20,9);R(D,x,y+6,20,3);R('#2a2a30',x+8,y,1,6);R('#2a2a30',x+9,y+3,5,1);R('#2a2a30',x+12,y,1,3);
    R('#5a3a28',x+3,y+1,3,3);R('#6a4a28',x+5,y,2,2);R('#3a3a28',x+4,y+3,1,3);R('#e8e0cc',x+15,y+1,2,3);R((Math.floor(t*6)+i)%3?'#ffb84a':'#ffd070',x+15,y-1,2,2);
  }else if(tp==='cova'){ // cova aberta, monte de terra e pá fincada
    R('#14110e',x,y+4,18,10);R('#241c14',x,y+4,18,2);R('#0a0806',x+2,y+8,14,4);
    R('#5a4a38',x+20,y+6,16,8);R('#6a5a46',x+22,y+4,12,3);R('#4a3a28',x+26,y+3,4,2);
    R('#6a4a2a',x+31,y-6,2,14);R('#8a8a90',x+29,y+7,6,5);R('#6a4a2a',x+30,y-7,4,2);
  }else if(tp==='cai'){ // lápide tombada
    R('#0000003a',x,y+8,16,2);R(G,x,y+2,16,7);R(D,x,y+6,16,3);R('#2a2a30',x+4,y+3,1,3);R('#2a2a30',x+3,y+4,3,1);R('#e8e0cc',x+8,y+4,4,1);
    R('#4a5a3a',x+12,y+6,4,2);R('#3a3a28',x+14,y+9,1,4);R('#3a3a28',x+2,y+9,1,3);
  }else{ // sepultura recente: terra revirada e flores murchas
    R('#0000003a',x-1,y+11,14,2);R('#4a3a28',x,y,12,11);R('#5a4a38',x+1,y+1,10,3);R('#3a2c1e',x+1,y+6,10,4);
    R('#5a3a28',x+2,y+2,3,3);R('#6a4a28',x+7,y+3,3,2);R('#e8e0cc',x+5,y+6,2,4);R((Math.floor(t*6)+i)%3?'#ffb84a':'#ffd070',x+5,y+4,2,2);
    R('#5a4128',x+5,y-6,2,6);R('#5a4128',x+3,y-4,6,2);
  }
}
function drawCemiterio(){
  if(VX1<320||VX0>412||VY1<495||VY0>606)return;
  R('#3a342b',320,508,91,97);
  for(let i=0;i<46;i++)R(['#4a4a2a','#2f3a26','#5a4a38','#26211c'][i%4],323+mod(i*47,84),512+mod(i*29,88),2,1);
  for(let i=0;i<14;i++){const x=324+mod(i*37,80),y=516+mod(i*53,80);R('#5a5230',x,y,1,3);R('#5a5230',x+2,y+1,1,2)}
  // muro velho e caído à direita e cerca de ferro enferrujada na frente
  R('#7a766a',404,508,7,94);R('#5a564c',404,508,2,94);R('#2a2c34',410,508,1,94);
  for(let i=0;i<10;i++)R('#2a2a2e',405+mod(i*5,5),510+i*9,2,1+mod(i,3));
  for(let x=322;x<404;x+=6){if(mod(x*7,5)===0)continue;R('#4a2a1e',x,598,1,6);R('#5a3424',x+1,598,1,6);R('#3a2a22',x-1,597,3,1)}
  R('#3a2a22',322,600,82,1);
  for(let i=0;i<CEMGR.length;i++)igGrave(CEMGR[i][0],CEMGR[i][1],CEMGR[i][2],i);
  PKT.arvore.draw(391,552,2); // árvore seca
  const f=Math.floor(t*1.2)%7===0;R('#16141a',386,520+(f?-1:0),5,3);R('#16141a',390,520+(f?-1:0),2,1);R('#e8872b',391,521,1,1);
}
// ---------- Interior da igreja e o padre ----------
// aberta todos os dias, das 06h às 22h. Missas: quarta e domingo, das 09h às 10h30 e das 18h às 19h30 (a cutscene vem depois)
const DSEM=['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'];
const diaSemana=()=>day()%7; // o dia 1 é uma segunda-feira
const missaAgora=()=>{const d=diaSemana(),h=hora();return !NT.padMorto&&(d===0||d===3)&&((h>=9&&h<10.5)||(h>=18&&h<19.5))};
SC.igreja={w:240,x0:10,x1:230,y0:56,y1:156,sol:[[24,78,76,12],[24,100,76,12],[24,122,76,12],[140,78,76,12],[140,100,76,12],[140,122,76,12],[110,62,20,14],[16,56,26,10],[196,56,32,34],[12,96,18,14]]};
OBS.igreja=[{x:120,y:74,my:-34,r:28,hide:()=>!!NT.padMorto,f(){padre()}},{x:120,y:88,my:-8,r:11,hide:()=>!(NT.padMorto&&!NT.tercoPego),f(){window.padPegaTerco&&padPegaTerco()}},{x:128,y:160,f(){if(window.padSai)padSai();else go('city',262,598)}}];
ABRE.igreja=h=>h>=6&&h<22&&!(NT.padFecha>day());
Object.defineProperty(FECH,'igreja',{configurable:true,enumerable:true,get(){return NT.padFecha>day()?(NT.padMorto?'A igreja está fechada. Ninguém atende, e a porta está suja de algo escuro.':'A igreja está fechada. O padre trancou as portas e só abre amanhã.'):'A igreja está fechada. Abre todos os dias, das 06h às 22h.'}});
var padreDia=-1,padEx={},padCnt={},atropelou=false;
const PADEX_DIAS=7;
const padLivre=k=>padEx[k]===undefined||day()-padEx[k]>=PADEX_DIAS; // cada conversa rende honra uma vez e só volta depois de 7 dias
function padPaga(k,n){if(!padLivre(k))return false;padEx[k]=day();padCnt[k]=(padCnt[k]||0)+1;honraAdd(n);NT.padArma=1;return true} // confessar arma a perda de reputação por faltar à missa (1 vez por confissão)
const padVar=k=>(padCnt[k]||0)%4; // 0 = versão original, 1 a 3 = as outras semanas
function padre(){
  if(dlg||P.dead)return;relMeet('padre');
  if(missaAgora())return talk([['Padre','Shh... estamos em missa, meu jovem. Sente-se, a bênção vale para todos.'],['Padre','Depois da missa conversamos.']]);
  bagMode='padre';bagOpen=true;$('bag').hidden=false;ui=true;renderPadre();
}
function renderPadre(){
  const tb=(j,txt,k)=>{const ok=padLivre(k);return '<button class="b" data-j="'+j+'"'+(ok?'':' disabled style="opacity:.45"')+'>'+txt+(ok?'':' (esgotado)')+'</button>'};
  $('bag').innerHTML='<div class="it"><b>Padre</b><span>Olá, meu jovem. Sobre o que quer conversar?</span></div>'+
   '<div class="it">'+tb('pdbeb','Falar sobre a bebida','beb')+tb('pdvic','Falar sobre o vício','vic')+tb('pdfam','Falar sobre a família','fam')+'</div>'+
   '<div class="it">'+tb('pdcon','Confessar','con')+tb('pdfe','Fé e esperança','fe')+tb('pdgra','Coisas boas da vida','grat')+tb('pdmed','Medos da noite','med')+'</div>'+
   '<div class="it"><button class="b" data-j="pdben">Pedir a bênção</button>'+'<button class="b" data-j="pdmis">Perguntar sobre as missas</button>'+'<button class="b" data-j="pdemp">Pedir emprego</button></div>'+
   (NT.gensV?'<div class="it"><button class="b" data-j="pdgen">Perguntar sobre Gennaro</button></div>':'')+(NT.portaEx?'<div class="it"><button class="b" data-j="pdsin">Perguntar sobre o sinal</button></div>':'')+(NT.sinPerg?'<div class="it"><button class="b" data-j="pdsin2">O que é o sinal?</button><button class="b" data-j="pdtor">Perguntar sobre a Torre Ônix</button></div>':'')+(atropelou&&padLivre('atrop')?'<div class="it"><button class="b" data-j="pdatr">Confessar o atropelamento</button></div>':'')+
   '<div class="it"><button class="b" data-j="pdrum">Rumores da cidade</button><button class="b" data-x="1">Sair</button></div>';
}
// conversa ramificada do padre: cada nó tem as falas dele (n) e as opções do jogador (o): [rótulo, fala do jogador, próximo nó]
const PAD={
 // ----- bebida -----
 beb:{n:['Pode falar. Eu escuto, não julgo.','A bebida costuma ser o remédio errado para uma dor certa. Qual é a sua?'],
  o:[['Perdi o chão','Perdi o chão debaixo dos pés e não sei como levantar.','perdi'],['Solidão','Estou sozinho. A bebida é a única companhia que eu tenho.','solid'],['Não sei explicar','Eu não sei. Só sei que dói e que a bebida cala.','naosei'],['Prefiro não falar','Prefiro não falar disso.','calar']]},
 perdi:{n:['Perder o chão é das dores mais cruéis. Mas o chão volta, devagar.','Você não é o que perdeu. Continua sendo alguém, mesmo sem crachá.'],
  o:[['Não tenho ânimo','Não tenho ânimo nem para me levantar.','animo'],['Tenho vergonha','Tenho vergonha de ter chegado a isso.','vergonha'],['Obrigado','Obrigado, padre.','vai']]},
 animo:{n:['Sem ânimo, a gente anda um passo por dia. Um só.','Hoje o seu passo pode ter sido vir aqui.'],o:[['Tem razão','Tem razão.','vai'],['Isso não enche barriga','Isso não enche barriga.','barriga']]},
 barriga:{n:['Verdade. Fome é fome. Coma algo antes de beber, ao menos.'],o:[]},
 solid:{n:['A solidão é uma das dores mais barulhentas.','Aqui a porta fica aberta e o banco é de graça.'],
  o:[['Obrigado, padre','Obrigado, padre.','vai'],['Ninguém me quer aqui','Na igreja ninguém me quer.','queremos'],['Bebendo tenho companhia','Bebendo eu tenho companhia.','amo']]},
 queremos:{n:['Quem disse isso nunca sentou nesse banco ao seu lado. Eu quero.'],o:[]},
 naosei:{n:['Nem sempre a dor tem nome. Às vezes só tem peso.','Quando quiser dar nome a ela, estou aqui.'],o:[['Obrigado','Obrigado.','vai'],['E se nunca der?','E se eu nunca conseguir?','carrega']]},
 carrega:{n:['Então a gente carrega junto. Ninguém carrega sozinho o que não tem nome.'],o:[]},
 calar:{n:['Respeito. O silêncio também é uma conversa.'],o:[['Obrigado','Obrigado.','vai']]},
 vai:{n:['Vá com Deus, meu jovem.'],o:[]},
 // ----- vício -----
 vic:{n:['Dizer isso em voz alta já é metade do caminho.','O vício é um hóspede que a gente convida e que nunca mais vai embora sozinho. O que você sente?'],
  o:[['Tenho medo da abstinência','Tenho medo do que o corpo faz quando eu paro.','absti'],['E se eu recair?','E se eu voltar a beber?','recair'],['Eu amo beber','Eu amo beber. Não quero parar.','amo'],['Não aguento sozinho','Eu não aguento fazer isso sozinho.','sozinho'],['Deixa pra lá','Deixa pra lá.','pralá']]},
 recair:{n:['Recair não é derrota final. É um tropeço.','O perigo é achar que um tropeço apaga o caminho todo.'],o:[['Entendi','Entendi.','vai'],['Já tropecei muitas vezes','Já tropecei muitas vezes.','levanta']]},
 levanta:{n:['Então já aprendeu a levantar muitas vezes. Isso é força, não fraqueza.'],o:[]},
 absti:{fx(){lembrar('pad4','Padre','Parar de beber de uma vez pode ser perigoso para quem bebe muito. Não enfrentar isso no escuro.')},
  n:['Com razão. Parar de repente pode ser perigoso para quem bebe muito.','Não faça isso no escuro, meu filho. Procure quem entenda do corpo.'],
  o:[['Vou procurar ajuda','Vou procurar ajuda.','vai'],['Eu me viro','Eu me viro sozinho.','orgulho']]},
 orgulho:{n:['Orgulho também é um tipo de embriaguez. Mas a porta continua aberta.'],o:[]},
 sozinho:{n:['Ninguém precisa. Venha aqui quando a vontade apertar. Sente, reze, ou só fique em silêncio.','Às vezes a vontade passa em quinze minutos.'],o:[['Vou tentar isso','Vou tentar isso.','vai']]},
 pralá:{n:['Está bem. A porta continua aberta.'],o:[]},
 amo:{n:['Entendo. Ninguém larga o que ainda lhe dá consolo.','Só peço que não deixe a bebida decidir por você.'],
  o:[['É o único prazer que me resta','É o único prazer que me resta.','prazer'],['Me deixe em paz','Me deixe em paz com isso.','paz'],['O senhor nunca bebeu?','O senhor nunca bebeu?','bebeu'],['Talvez um dia eu pare','Talvez um dia eu pare.','talvez']]},
 prazer:{n:['Prazer que cobra a vida da gente é empréstimo, não prazer.','Mas não vou sermonear. Que outros prazeres você já teve?'],o:[['Música com a minha mãe','Eu gostava de ouvir música com a minha mãe.','musica'],['Nenhum','Nenhum.','nenhum']]},
 musica:{n:['Guarde essa música. É a prova de que já existiu paz, e pode existir de novo.'],o:[]},
 nenhum:{n:['Então vale procurar um. Comece pequeno: um pão quente, uma música.'],o:[]},
 paz:{n:['Deixo. Sem rancor. A porta continua aberta, e o banco também.'],o:[]},
 bebeu:{n:['O vinho da missa conta?','Brincadeira. Já vi muita gente boa se perder nele. Por isso eu escuto, em vez de julgar.'],o:[['Sinto muito','Sinto muito.','vai'],['Então me entende','Então o senhor me entende.','entende']]},
 entende:{n:['Entendo a dor, não o gosto. Cada um com a sua cruz.'],o:[]},
 talvez:{n:['Talvez isso já seja o começo. Quando esse dia vier, venha me contar.'],o:[]},
 // ----- família -----
 fam:{n:['Família é o assunto que mais pesa e mais cura. Quem você tem em mente?'],
  o:[['Meus pais','Os meus pais.','pais'],['Alguém que perdi','Alguém que eu perdi.','luto'],['Ninguém','Ninguém.','ninguem']]},
 pais:{n:['Pais guardam a gente na memória, mesmo quando a gente não vai visitar.','Um dia a porta deles volta a ser o seu caminho.'],o:[['Faz tempo que não falo com eles','Faz tempo que não falo com eles.','tempo'],['Obrigado','Obrigado, padre.','vai']]},
 tempo:{n:['O telefone pesa mais que uma mala. Mas só a primeira palavra é difícil. As outras vêm sozinhas.'],o:[]},
 luto:{n:['O luto não tem prazo. Quem se foi vai ficando nas coisas pequenas.','Chorar também é rezar, meu filho.'],o:[['Obrigado','Obrigado, padre.','vai']]},
 ninguem:{n:['"Ninguém" é muito, mas "ninguém" também já foi "alguém" um dia.','Comece por quem te dá bom-dia sem pedir nada em troca.'],o:[]},
 // ----- confissão -----
 con:{n:['Diga, meu jovem.'],
  o:[['Bebi mais do que devia','Bebi mais do que devia. De novo.','bebi'],['Peguei o que não era meu','Peguei o que não era meu.','peguei'],['Fui injusto com alguém','Fui injusto com alguém que não merecia.','injusto'],['Sinto vergonha','Sinto vergonha do que me tornei.','vergonha'],['Nada a confessar','Não tenho nada a confessar.','nada']]},
 bebi:{n:['Reconhecer já é um passo. Beba água e coma algo.','E quantas vezes foi essa semana?'],o:[['Perdi a conta','Perdi a conta.','conta'],['Só hoje','Só hoje, padre.','hoje']]},
 conta:{n:['Perder a conta é o sinal. Tente anotar: ver no papel ajuda a decidir.'],o:[]},
 hoje:{n:['Então ainda há chão. Aproveite o chão.'],o:[]},
 peguei:{n:['Deus perdoa. E o que der para devolver, devolva.'],o:[]},
 injusto:{n:['Reconhecer a injustiça já é metade da reparação.','A outra metade é ir lá e dizer. Sem pressa, mas sem fugir.'],o:[]},
 vergonha:{n:['A vergonha pesa, mas não é sentença.','Quem sente vergonha ainda tem a consciência viva. É bom sinal.'],o:[]},
 nada:{n:['Então vá em paz.'],o:[]},
 // ----- fé e esperança -----
 fe:{n:['Fé não é certeza, meu jovem. É dar o próximo passo com a luz que se tem.'],
  o:[['Não sei se acredito','Eu não sei se eu acredito em alguma coisa.','duvida'],['Perdi a esperança','Eu perdi a esperança.','esper'],['Rezar adianta?','Rezar adianta alguma coisa?','reza']]},
 duvida:{n:['Dúvida é fé que ainda faz perguntas. Pode fazer as suas aqui.','Ninguém nesta igreja nunca duvidou. Eu, inclusive.'],o:[['Obrigado','Obrigado, padre.','vai']]},
 esper:{n:['A esperança é teimosa. Mesmo depois de enterrada, brota.','Não precisa sentir. Só não a arranque.'],o:[['E se não brotar?','E se ela não brotar?','brotar']]},
 brotar:{n:['Então a gente planta de novo. É o que quem tem fé faz: planta de novo.'],o:[]},
 reza:{n:['Rezar nem sempre muda o mundo. Muda quem reza. E isso já é bastante.'],o:[['Vou tentar','Vou tentar.','vai']]},
 // ----- coisas boas -----
 grat:{n:['Vamos falar de coisa boa? Faz bem para a alma.','Qual foi a última coisa boa que te aconteceu?'],
  o:[['Um café quente','Um café quente, de manhã.','cafe'],['Um dia de sol','Um dia de sol.','sol'],['Nada me vem à cabeça','Nada me vem à cabeça.','nadab']]},
 cafe:{n:['Café quente é oração que cabe numa xícara.','Guarde esse momento, meu filho.'],o:[]},
 sol:{n:['Sol na cara é presente que ninguém cobra.','Quem repara nele já está agradecendo.'],o:[]},
 nadab:{n:['Então vamos procurar juntos. Amanhã repare numa coisa pequena. Só uma.','Depois você volta e me conta.'],o:[]},
 // ----- medos da noite -----
 med:{n:['A noite pesa mais que o dia. Me conta.'],
  o:[['Não consigo dormir','Eu não consigo dormir.','sono'],['Vejo coisas quando fico sem beber','Vejo coisas quando fico sem beber.','coisas'],['Tenho medo de mim','Eu tenho medo de mim mesmo.','medomesmo']]},
 sono:{n:['O sono foge de quem carrega muita coisa. Ponha o dia no chão antes de deitar.','Respire fundo e conte o que deu certo, mesmo que seja pouco.'],o:[]},
 coisas:{fx(){lembrar('pad6','Padre','Ver coisas quando falta a bebida é o corpo cobrando. Não enfrentar isso sozinho.')},
  n:['O corpo cobra quando a bebida falta. É mais comum do que parece.','Não enfrente isso sozinho. Procure quem entenda do corpo.'],o:[]},
 medomesmo:{n:['Quem tem medo de si mesmo ainda tem consciência. É um bom começo.','Fique perto de quem te faz bem. E perto de Deus, se puder.'],o:[]}
};
// variações semanais: cada conversa tem 4 versões, uma por semana (a cada vez que volta, a próxima)
function padMk(k,root,opts){PAD[k]={n:root,o:opts.map((o,i)=>[o[0],o[1],k+'_'+i])};opts.forEach((o,i)=>{PAD[k+'_'+i]={n:o[2],o:[]}})}
padMk("beb2",["A bebida sabe onde a gente dói e vai direto nesse lugar.", "Ela te ajuda a esquecer o quê, hoje?"],[["O que eu perdi", "O que eu perdi e não volta.", ["Há coisas que não voltam. Mas o que ficou em você também merece cuidado."]], ["O que eu fiz", "O que eu fiz e não consigo desfazer.", ["Nem tudo se desfaz. Mas quase tudo se carrega melhor com a verdade dita em voz alta."]], ["Não é nada demais", "Não é nada demais, padre. Eu bebo porque gosto.", ["Pode ser. Mas quem só gosta não costuma buscar um banco de igreja no fim da tarde.", "Sem pressa, meu filho. Eu espero."]]]);
padMk("beb3",["Percebi que você voltou. Isso já diz muita coisa.", "Quer me contar como foi a sua semana com a garrafa?"],[["Foi pesada", "Foi pesada. Bebi mais do que devia.", ["Pesada porque você bebeu, ou você bebeu porque estava pesada?", "Pense nisso. A resposta costuma ser a mesma."]], ["Tentei beber menos", "Tentei beber menos.", ["Tentar é um verbo bonito. Mantenha ele vivo.", "Um dia de cada vez. Hoje basta."]], ["Nem lembro", "Nem lembro direito.", ["Quando a memória some, a bebida está passando a conta sem recibo.", "Mas você lembrou de vir aqui. Isso já é memória boa."]]]);
padMk("beb4",["Toda semana a bebida promete a mesma coisa e entrega a mesma ressaca.", "Você ainda acredita na promessa?"],[["Acredito um pouco", "Acredito um pouco. Ainda.", ["Acreditar um pouco é humano. Só cuide para que esse pouco não vire tudo."]], ["Não mais", "Não mais. Mas não sei parar.", ["Então já deu o passo mais difícil: parou de se enganar. O resto vem devagar."]], ["Prefiro a promessa", "Prefiro a promessa à realidade.", ["A realidade é feia, é verdade. Mas só nela a gente constrói algo que dure."]]]);
padMk("vic2",["Vício não é falta de caráter. É uma corrente que a gente não viu se fechar.", "Em que elo dela você está preso hoje?"],[["A vontade da manhã", "A vontade que me acorda de manhã.", ["A manhã é a hora mais honesta do vício. Se ela te acorda, ainda manda em você.", "Mas a manhã também é a melhor hora de dizer \"hoje não\"."]], ["A tremedeira", "A tremedeira das mãos.", ["O corpo reclama porque se acostumou. Dê tempo para ele desaprender.", "Ele aprendeu a pedir. Pode aprender a esperar."]], ["O gosto", "O gosto, padre. É isso que me prende.", ["O gosto é um tipo de lembrança. Dá para criar lembranças melhores, devagar."]]]);
padMk("vic3",["Já pensou que o vício é uma forma torta de procurar alguém que te escute?", "A garrafa nunca responde, mas também nunca interrompe."],[["Faz sentido", "Faz sentido, padre.", ["Então talvez o remédio comece em procurar quem escute. Começando por aqui."]], ["Não é isso", "Não é isso. É só hábito.", ["O hábito é a casca. Dentro dela quase sempre mora um motivo.", "Um dia você o encontra. Eu estarei aqui."]], ["Medo do vazio", "Tenho medo do vazio que sobra.", ["O vazio dá medo porque a bebida o escondia. Mas vazio também é espaço para coisa nova."]]]);
padMk("vic4",["Se hoje fosse o primeiro dia sem beber, o que você faria com a mão que treme?", "Ela precisa ser ocupada, meu filho."],[["Seguraria uma xícara", "Seguraria uma xícara de café.", ["Boa escolha. Uma xícara quente ensina o corpo a se acalmar sem álcool."]], ["Rezaria", "Rezaria, acho.", ["Mãos juntas não tremem tanto. Experimente."]], ["Não sei", "Não sei. Eu só sei beber.", ["Então aprenda uma coisa por semana. Beber água, caminhar, conversar. Uma de cada vez."]]]);
padMk("fam2",["Família não é só sangue. É quem ficou quando todo mundo foi embora.", "Quem ficou com você?"],[["Um amigo", "Um amigo, de vez em quando.", ["Guarde esse amigo como se guarda uma vela em tempo de vento."]], ["Ninguém ficou", "Ninguém ficou.", ["Isso dói. Mas fique atento: às vezes quem chega ao seu lado tem cara de desconhecido."]], ["Só eu mesmo", "Só eu mesmo.", ["Então comece sendo bom companheiro de si. Quem não se aguenta não aguenta ninguém."]]]);
padMk("fam3",["Muita gente bebe para não ouvir o silêncio da casa vazia.", "A sua casa é silenciosa?"],[["Demais", "Silenciosa demais.", ["Coloque uma música baixa, abra a janela. O silêncio não pode ter a última palavra."]], ["Tem fantasmas", "Tem os fantasmas de quem já foi.", ["Eles não vão embora à força. Mas se acalmam quando são lembrados com amor."]], ["Prefiro assim", "Prefiro assim. Ninguém me cobra nada.", ["Liberdade sem ninguém vira só solidão arrumada. Pense nisso."]]]);
padMk("fam4",["Já escreveu uma carta que nunca enviou? Às vezes ajuda.", "Para quem seria a sua?"],[["Para a minha mãe", "Para a minha mãe.", ["Mães leem o que não está escrito. A sua já sabe."]], ["Para o meu pai", "Para o meu pai.", ["Pais costumam ser mais frágeis do que fingem. Escreva sem raiva. Depois decida se envia."]], ["Para mim mesmo", "Para o meu eu de antes.", ["Que carta bonita seria. Diga a ele que tudo bem ter falhado."]]]);
padMk("con2",["Estou ouvindo, meu jovem. Pode falar sem rodeios."],[["Menti", "Eu menti para quem confia em mim.", ["Mentira é um buraco que vai ficando mais fundo. Parar de cavar já é redenção."]], ["Briguei", "Briguei feio com alguém.", ["Brigas se curam com humildade. Quem pede desculpa primeiro não perde, ganha paz."]], ["Fugi", "Fugi de uma responsabilidade.", ["Todos fugimos alguma vez. Voltar é o que nos faz inteiros de novo."]]]);
padMk("con3",["Deus nos ouve melhor quando a gente é breve. Qual é o peso?"],[["Inveja", "Tenho inveja de quem tem uma vida normal.", ["Inveja é o desejo de uma vida que a gente ainda pode construir. Use-a como mapa."]], ["Raiva", "Estou com muita raiva.", ["A raiva é a dor vestindo armadura. Tire a armadura aos poucos aqui."]], ["Desânimo", "Estou desanimado com tudo.", ["Desânimo também se confessa. Eu o recebo. Sente-se um pouco."]]]);
padMk("con4",["Passamos dias carregando coisas que podíamos largar aqui.", "O que você quer largar hoje?"],[["O passado", "O passado.", ["O passado pesa porque a gente o carrega nas costas, e não nas mãos. Dê um passo à frente."]], ["O orgulho", "O orgulho.", ["Largue-o primeiro. Ele pesa mais do que parece e rende menos do que promete."]], ["A culpa", "A culpa.", ["A culpa que ensina é uma boa professora. A que só pune, deixe aqui."]]]);
padMk("fe2",["Fé é uma planta que gosta de manhã. Que manhãs você teve?"],[["Poucas", "Poucas manhãs boas.", ["Então vamos regar essas poucas. Elas aguentam mais do que você pensa."]], ["Nenhuma", "Nenhuma.", ["Mesmo noites longas terminam. A manhã vem. Chegue acordado a ela."]], ["Algumas", "Algumas, sim.", ["Ótimo. Guarde-as como lanterna."]]]);
padMk("fe3",["Há dias em que Deus parece longe. Em outros, só estamos de costas para Ele.", "Como está hoje?"],[["Longe", "Longe, padre.", ["Distância não é abandono. É só estrada. Ele espera no fim e no meio."]], ["De costas", "Acho que estou de costas.", ["Virar-se custa um passo. Um só. Tente quando estiver pronto."]], ["Perto", "Perto. Hoje eu senti.", ["Então agradeça. Dias assim ficam como um bem-querer guardado para os dias ruins."]]]);
padMk("fe4",["A esperança gosta de gente teimosa. Você é teimoso?"],[["Sou", "Sou muito teimoso.", ["Excelente. Aponte essa teimosia para o que presta. Ela é uma força."]], ["Já fui", "Já fui. Cansei.", ["Cansaço é descanso pedindo licença. Descanse e retome."]], ["Não sei", "Não sei se tenho essa força.", ["Todo mundo tem um tanto escondido. Só aparece quando a gente precisa."]]]);
padMk("grat2",["Gratidão é o remédio mais barato que existe. Pelo que você agradece?"],[["Estar vivo", "Por estar vivo.", ["É um bom começo. Muita gente esquece que isso já é muito."]], ["Uma refeição", "Por uma refeição quente.", ["A mesa é o primeiro altar. Agradeça sempre."]], ["Por nada", "Por nada, hoje.", ["Hoje pode ser nada. Amanhã procure algo pequeno. Amanhã é outro dia."]]]);
padMk("grat3",["Quando foi a última vez que você riu de verdade?"],[["Faz tempo", "Faz muito tempo.", ["Então fica a tarefa: ria de alguma bobagem esta semana. Pode ser de você mesmo."]], ["Foi ontem", "Foi ontem.", ["Que bom! Riso é oração sem palavra."]], ["Não lembro", "Não lembro.", ["Ele volta. Quando você menos esperar, vai rir de um jeito que parecia esquecido."]]]);
padMk("grat4",["O mundo tem coisas simples que ninguém cobra: uma sombra, um vento, uma voz amiga.", "Qual delas você viu essa semana?"],[["Uma sombra boa", "Uma sombra boa, num dia quente.", ["Sombra é abraço de árvore. Guarde isso."]], ["Um vento", "Um vento fresco, à noite.", ["Vento é o jeito de Deus soprar o cansaço de quem passa."]], ["Uma voz amiga", "Uma voz amiga.", ["Raro e valioso. Agradeça a essa pessoa, nem que seja em silêncio."]]]);
padMk("med2",["A noite faz ecoar o que o dia soube calar. O que está ecoando em você?"],[["Um erro", "Um erro antigo.", ["Erros antigos viram barulho quando a gente cala. Fale-os aqui e eles diminuem."]], ["Uma ausência", "Uma ausência.", ["Ausências doem mais no escuro. Acenda uma luz pequena e converse com quem se foi."]], ["O futuro", "O futuro.", ["Ele assusta porque é novo. Mas é só um dia de cada vez. Hoje já basta."]]]);
padMk("med3",["Muita gente tem medo do escuro, mas ele só guarda o que o dia escondeu.", "O que você teme encontrar nele?"],[["Meus pensamentos", "Os meus próprios pensamentos.", ["Eles pesam, mas passam. Respire e conte devagar. O pensamento acompanha o ritmo."]], ["Vozes", "Vozes que não sei de onde vêm.", ["Quando o corpo reclama sem a bebida, ele fala por vozes. Não encare isso sozinho."]], ["Nada", "Nada, só prefiro o dia.", ["O dia também é bom. Mas aprenda a ser amigo da noite. Ela dura metade da vida."]]]);
padMk("med4",["A coragem não é não ter medo. É deitar mesmo assim.", "Você consegue deitar hoje?"],[["Tento", "Eu tento, mas não durmo.", ["Descansar o corpo já é metade do sono. Feche os olhos e agradeça o dia que foi."]], ["Não consigo", "Não consigo nem deitar.", ["Então sente, respire. O corpo cansa e vai sozinho."]], ["Consigo", "Hoje consegui.", ["Ótimo. Mantenha o hábito. Hábito bom é remédio."]]]);
var padNo_='';
function padNo(k){const nd=PAD[k];if(nd.fx)nd.fx();talk(nd.n.map(x=>['Padre',x]),nd.o.length?()=>padOpc(k):null)}
function padOpc(k){padNo_=k;bagMode='padreR';bagOpen=true;$('bag').hidden=false;ui=true;renderBag()}
function renderPadreR(){
  const nd=PAD[padNo_];
  $('bag').innerHTML='<div class="it"><b>Padre</b><span>'+nd.n[nd.n.length-1]+'</span></div><div class="it">'+nd.o.map((o,i)=>'<button class="b" data-j="pdo" data-k="'+i+'">'+o[0]+'</button>').join('')+'<button class="b" data-x="1">Encerrar conversa</button></div>';
}
function padIni(fala,k){
  if(!padLivre(k))return talk([['Padre','Já conversamos sobre isso, meu filho. Volte daqui a alguns dias.']]);
  const v=padVar(k),r=padPaga(k,1),nk=v?k+(v+1):k;
  let rp=false;if(r&&NT.sermDia!==day()){NT.sermDia=day();relAdd('padre',1);rp=true}
  talk([['Você',fala]].concat(r?[['','(Honra +1)']]:[]).concat(rp?[['','(Reputação com o padre +1)']]:[]),()=>padNo(nk));
}
function padreAcao(j,k){
  toggleBag();
  if(j==='pdo'){const o=PAD[padNo_].o[+k];return talk([['Você',o[1]]],()=>padNo(o[2]))}
  if(j==='pdbeb')return padIni('Quero falar sobre a bebida.','beb');
  if(j==='pdvic')return padIni('Quero falar sobre o vício.','vic');
  if(j==='pdfam')return padIni('Quero falar da minha família.','fam');
  if(j==='pdcon')return padIni('Quero me confessar.','con');
  if(j==='pdfe')return padIni('Quero falar sobre fé e esperança.','fe');
  if(j==='pdgra')return padIni('Quero falar de coisas boas.','grat');
  if(j==='pdmed')return padIni('Preciso falar dos meus medos à noite.','med');
  if(j==='pdemp')return talk([['Você','Padre, o senhor sabe de algum emprego?'],['Padre','Seu caminho está com Deus. Fique tranquilo.']]);
  if(j==='pdben'){
    const BEN=['Que Deus te guarde, meu jovem. Vá em paz.','Que a luz te acompanhe nas noites longas, meu filho.','Que a paz de Deus encontre a sua casa hoje.','Que o caminho se abra aos seus pés, e o cansaço se afaste.'],bn=BEN[padVar('ben')];
    if(P.V>=100){const hp=padPaga('ben',1);return talk([['Você','Pode me dar a bênção?'],['Padre',bn+' Você já está inteiro, e isso também é uma bênção.']].concat(hp?[['','(Honra +1)']]:[]))}
    if(padreDia===-2-day())return talk([['Você','Pode me dar a bênção?'],['Padre','Já te abençoei hoje. Bênção demais vira cobrança, meu filho.']]);
    padreDia=-2-day();P.V=Math.min(100,P.V+10);
    return talk([['Você','Pode me dar a bênção?'],['Padre',bn],['Você','*você se sente um pouco melhor* (+10 de vida)']].concat(padPaga('ben',1)?[['','(Honra +1)']]:[]));
  }
  if(j==='pdmis'){
    lembrar('pad3','Padre','Missas às quartas e domingos, das 9h às 10h30 e das 18h às 19h30. A igreja abre todos os dias, das 6h às 22h.');
    return talk([['Você','Quando são as missas?'],['Padre','Quartas e domingos, das nove às dez e meia e das seis às sete e meia da noite.'],['Padre','A igreja fica aberta todos os dias, das seis da manhã às dez da noite.'],['Padre','E ouça bem, meu filho: faltar à Santa Missa é um pecado grave. Decepciona muito Jesus e, portanto, a mim também.'],['Padre','Não falte à Santa Missa.']]);
  }
  if(j==='pdtor'){
    lembrar('pad_tor','Padre','O padre nunca pisou na Torre Ônix. Tem medo: vários amigos dele se perderam lá, na ilusão do dinheiro que aquele lugar dá.');
    return talk([['Você','Padre, o senhor conhece a Torre Ônix?'],['Padre','Conheço de nome, meu filho. Nunca pisei naquele lugar.'],['Você','Por quê?'],['Padre','Tenho medo. Vários amigos meus se perderam lá, na ilusão do dinheiro que aquele lugar dá.'],['Padre','O que se recebe sem merecer costuma cobrar depois. E quase nunca em dinheiro.']]);
  }
  if(j==='pdsin2')return talk([['Você','Padre, o que é o sinal?'],['Padre','O sinal não abre porta alguma, meu filho. Ele ajuda a ver melhor.'],['Padre','Quem o carrega aprende a enxergar o que sempre esteve diante dos olhos. E, vendo melhor, se aproxima de Deus.']]);
  if(j==='pdtor'){
    lembrar('pad_tor','Padre','O padre nunca pisou na Torre Ônix. Tem medo: vários amigos dele se perderam lá, na ilusão do dinheiro que aquele lugar dá.');
    return talk([['Você','Padre, o senhor conhece a Torre Ônix?'],['Padre','Conheço de nome, meu filho. Nunca pisei naquele lugar.'],['Você','Por quê?'],['Padre','Tenho medo. Vários amigos meus se perderam lá, na ilusão do dinheiro que aquele lugar dá.'],['Padre','O que se recebe sem merecer costuma cobrar depois. E quase nunca em dinheiro.']]);
  }
  if(j==='pdsin'){
    const c=REL.padre?REL.padre.conf:0,P0=['Você','Padre, o senhor sabe algo sobre o sinal?'];
    if(!NT.sinPerg){NT.sinPerg=1;lembrar('pad_sin','Padre','O padre disse que posso perguntar a ele mais sobre o sinal e sobre a Torre Ônix.')}
    if(pack.tercoB>0)return talk([P0,['Padre','O senhor já o carrega, meu filho.']]);
    if(c<7)return talk([P0,['Padre','O sinal? Todos podem ter, meu filho. Basta ser devoto e deixar o tempo agir.']]);
    NT.genIndic=1;
    return talk([P0,['Padre','O sinal. Há quem tente enxergar a vida inteira, meu filho.',()=>{window.igSin=performance.now()+420}],['Padre','Sempre é uma honra presentear uma pessoa devota a Deus como você.']],()=>window.darTerco&&window.darTerco('Perguntei ao padre sobre o sinal da porta da segunda Torre. Ele disse que é uma honra presentear uma pessoa devota, e me deu o terço branco. Por uns instantes a igreja pareceu outra.'));
  }
  if(j==='pdgen'){
    const c=REL.padre?REL.padre.conf:0;
    if(c<6)return talk([['Você','Padre, o senhor conhece o Gennaro, do Bar do Italiano?'],['Padre','Conheço. Gennaro é um homem extremamente devoto.'],['Padre','Seja um também, meu filho, e terá o emprego.']]);
    if(NT.garcOk)return talk([['Você','Padre, o senhor conhece o Gennaro, do Bar do Italiano?'],['Padre','O Gennaro já lhe deu trabalho, meu filho. Faça um bom serviço e não falte à Santa Missa.']]);
    if(NT.genIndic&&pack.tercoB>0)return talk([['Você','Padre, o senhor conhece o Gennaro, do Bar do Italiano?'],['Padre','Já lhe entreguei o terço branco, meu filho. Mostre-o ao Gennaro.']]);
    const de=NT.genIndic;NT.genIndic=1;
    return talk([['Você','Padre, o senhor conhece o Gennaro, do Bar do Italiano?'],['Padre','Conheço bem. E considero você um amigo, meu filho.'],['Padre','Será uma honra indicá-lo ao Gennaro.'],['Padre','Leve este terço branco. O Gennaro vai reconhecer o sinal.']],()=>window.darTerco&&window.darTerco());
  }
  if(j==='pdatr'){
    if(!atropelou||!padLivre('atrop'))return;
    padEx.atrop=day();atropelou=false;honraAdd(5);NT.padArma=1;
    return talk([['Você','Padre... eu atropelei alguém. E fui embora.'],['Padre','Carregar isso sozinho deve pesar. Confessar já é devolver um pouco do que foi tirado.'],['Padre','Reze por essa pessoa, e repare o que puder. Vá em paz, meu filho.'],['','(Honra +5)']]);
  }
  if(j==='pdrum')return rumor('padre','Padre');
}
function igrejaSinistra(){
  const r=window.igSin-performance.now(),f=Math.floor(r/70)%2;
  g.globalAlpha=f?.62:.45;R(f?'#0a0004':'#2a0408',0,0,VW,VH);g.globalAlpha=1;
  // vitrais apagam e velas morrem
  for(const vx of [18,58,168,208]){R('#000',vx,6,14,24);if(f)R('#6a0c14',vx+6,4,2,26)}
  for(const cx of [97,141])R('#0a0004',cx-3,26,9,8);
  // olhos abertos nas paredes
  for(const [ex,ey] of [[20,20],[70,10],[108,48],[132,30],[188,16],[222,40],[40,50]]){
    const pr=f?2:-1;pkDisc('#1a0004',ex,ey,9,5);pkDisc('#d8d0b8',ex,ey,8,4);pkDisc('#a01828',ex+pr,ey,3,3);pkDisc('#000',ex+pr,ey,1,2)}
  // o crucifixo vira de cabeça para baixo por um instante
  if(f){R('#000',116,6,8,30);R('#000',108,26,24,4)}
}
function drawIgrejaInt(){
  const mis=missaAgora(),dl=daylight(),fl=Math.floor(t*6)%3;
  // piso de lajotas
  for(let y=36;y<176;y+=12)for(let x=((y/12)%2)*6-6;x<240;x+=12){const q=mod(x*7+y*13,11);R(q<3?'#8a7a64':q<7?'#94846c':'#9c8c74',x,y,11,11);if(q===5)R('#7a6a56',x+2,y+3,4,1);if(q===9)R('#a89a80',x+1,y+1,5,1)}
  for(let y=47;y<176;y+=12)R('#6e6250',0,y,240,1);
  for(let y=36;y<176;y+=12)for(let x=((y/12)%2)*6-6+11;x<240;x+=12)R('#6e6250',x,y,1,11);
  // parede, cornija e rodapé
  R('#e8e0cc',0,0,240,36);R('#d8cfb8',0,22,240,8);R('#c9a24a',0,30,240,3);R('#e0bf68',0,30,240,1);R('#b8a888',0,33,240,3);R('#8a7a5a',0,35,240,1);
  g.globalAlpha=.18;R('#7a7a5a',0,24,30,8);R('#7a7a5a',200,26,40,6);R('#7a7a5a',150,0,6,12);g.globalAlpha=1;
  // pilastras com capitel
  for(const px of [38,77,156,195]){R('#cfc6ae',px,0,8,30);R('#f0e8d6',px+1,0,2,30);R('#b0a690',px+7,0,1,30);R('#c9a24a',px-1,2,10,2);R('#c9a24a',px-1,27,10,3);R('#e0bf68',px-1,27,10,1)}
  // vitrais com chumbo e feixes de luz colorida
  const VIT=[[18,'#3a5a8a','#c04a4a','#e8c14a'],[58,'#c04a4a','#e8c14a','#3a8a4a'],[168,'#e8c14a','#3a8a4a','#3a5a8a'],[208,'#3a5a8a','#8a5a9a','#c04a4a']];
  for(const [vx,c1,c2,c3] of VIT){
    R('#4a3e30',vx-2,2,18,30);R('#6a5a46',vx-1,3,16,28);R('#6a5a46',vx+2,0,10,4);
    R(c1,vx,6,14,24);R(c1,vx+2,3,10,4);
    for(let yy=6;yy<30;yy+=6)for(let xx=0;xx<14;xx+=7)R([c1,c2,c3][mod(xx+yy,3)],vx+xx,yy,7,6);
    R(c2,vx+6,4,2,26);R(c2,vx,16,14,2);R(c3,vx+4,9,6,4);
    for(let yy=6;yy<30;yy+=6)R('#3a3028',vx,yy,14,1);R('#3a3028',vx+7,3,1,27);R('#3a3028',vx+3,3,1,3);R('#3a3028',vx+10,3,1,3);
    R('#ffffff30',vx+1,7,3,10);R('#c9a24a',vx-1,30,16,2);
    if(dl>.15){g.globalAlpha=.07*dl;for(let i=0;i<8;i++){R(c1,vx+i*2,36+i*7,14,7);R(c2,vx+4+i*2,38+i*7,6,5)}g.globalAlpha=1}
  }
  // retábulo dourado com colunas e nichos
  R('#8a6a2a',87,1,66,33);R('#c9a24a',88,2,64,31);R('#e0bf68',90,4,60,27);R('#a8863a',88,2,64,2);
  for(const cx of [92,144]){R('#a8863a',cx,6,4,26);R('#f0d080',cx+1,6,1,26);R('#8a6a2a',cx+3,6,1,26);R('#c9a24a',cx-1,5,6,2)}
  for(const nx of [99,133]){R('#7a4a2a',nx,10,8,14);R('#5a3a20',nx,10,8,2);R('#a87a5a',nx+2,14,4,8);R('#e8e0cc',nx+3,12,2,2)}
  R('#f0d080',90,4,60,1);R('#b8963e',108,4,24,26);R('#d8b050',110,5,20,24);
  pkDisc('#fff2c0',120,10,7,7);
  R('#4a2e1a',118,6,4,24);R('#4a2e1a',110,12,20,4);R('#6a4428',118,6,1,24);R('#6a4428',110,12,20,1);
  pkDisc('#ffe9a0',120,10,6,6);R('#4a2e1a',118,6,4,24);R('#4a2e1a',110,12,20,4);R('#c9a07a',118,10,4,5);R('#8a5a3a',118,14,4,1);
  // altar com toalha e velas
  R('#cfc6ae',91,39,58,14);R('#e8e0cc',92,40,56,12);R('#c9a24a',92,40,56,2);R('#cfc6ae',92,48,56,4);R('#f6f0e2',92,42,56,1);
  for(let x=94;x<148;x+=4)R('#d8cfb8',x,46,2,2);
  R('#6a1e24',111,41,18,10);R('#8a2a32',112,42,16,8);R('#c9a24a',113,43,14,1);R('#c9a24a',113,48,14,1);R('#c9a24a',119,44,2,4);R('#c9a24a',117,45,6,1);
  R('#d8a02a',118,36,4,4);R('#d8a02a',116,40,8,2);R('#f0c050',118,36,1,4);
  for(const cx of [97,141]){R('#c9a24a',cx-1,40,5,1);R('#e8e0cc',cx,32,3,9);R('#f6f0e2',cx,32,1,9);R(fl?'#ffb84a':'#ffd070',cx,29,3,3);R('#fff6d0',cx+1,30,1,1);g.globalAlpha=.25;R('#ffd070',cx-3,26,9,8);g.globalAlpha=1}
  R('#b9b3a4',84,52,72,4);R('#a8a296',80,55,80,3);R('#cbc5b6',84,52,72,1);R('#bab4a6',80,55,80,1);
  // tapete vermelho com bordado
  R('#6a1e24',107,58,26,110);R('#8a2a32',108,58,24,110);R('#c9a24a',108,58,1,110);R('#c9a24a',131,58,1,110);R('#a8383e',112,58,16,110);
  for(let y=62;y<166;y+=8){R('#c9a24a',119,y,2,1);R('#c9a24a',118,y+1,4,1);R('#c9a24a',119,y+2,2,1);R('#8a2a32',110,y+4,1,1);R('#8a2a32',129,y+4,1,1)}
  g.globalAlpha=.25;R('#5a1a20',112,138,16,14);g.globalAlpha=1;
  // bancos entalhados
  for(const y of [84,106,128])for(const bx of [24,140]){
    R('#0000002a',bx,y+8,76,2);R('#5a4128',bx,y,76,6);R('#7a5a3a',bx,y,76,2);R('#8a6a44',bx+2,y,72,1);
    R('#3b2a1c',bx,y-7,76,1);R('#5a4128',bx,y-6,76,4);R('#6e5032',bx,y-6,76,1);for(let x=bx+8;x<bx+70;x+=10)R('#4a3220',x,y-5,1,3);
    R('#3b2a1c',bx-1,y-7,3,13);R('#3b2a1c',bx+74,y-7,3,13);R('#8a6a44',bx,y-6,1,2);R('#8a6a44',bx+75,y-6,1,2);
    R('#3b2a1c',bx+2,y+6,3,4);R('#3b2a1c',bx+71,y+6,3,4);
  }
  // Nossa Senhora Aparecida no pedestal, com flores
  R('#b8b09a',17,59,26,8);R('#cfc6ae',18,60,24,6);R('#e0d8c4',18,60,24,1);R('#a89e86',18,65,24,1);
  R('#2f4a72',23,42,14,18);R('#3a5a8a',24,42,12,18);R('#2f4a72',24,52,12,8);R('#4a6a9a',25,43,2,14);
  for(const [sx,sy] of [[26,47],[32,50],[29,55],[33,44]])R('#e8c14a',sx,sy,1,1);
  R('#c9a07a',27,38,6,5);R('#d8a02a',26,36,8,2);R('#f0c050',27,35,1,1);R('#f0c050',29,34,2,2);R('#f0c050',32,35,1,1);R('#ffffff40',28,40,1,1);
  g.globalAlpha=.18;R('#ffe9a0',22,32,16,10);g.globalAlpha=1;
  for(const fx of [19,38]){R('#c9a24a',fx,56,3,4);R('#c04a4a',fx-1,53,2,2);R('#e8e0cc',fx+1,52,2,2);R('#3a6a3a',fx,55,3,1)}
  // confessionário
  R('#2a1a0e',195,43,34,48);R('#3a2414',196,44,32,46);R('#4a2e1a',198,46,28,42);R('#c9a24a',196,44,32,2);R('#e0bf68',196,44,32,1);
  R('#5a3820',199,47,7,40);R('#6a4428',199,47,1,40);for(let y=52;y<86;y+=8)R('#3a2414',200,y,5,1);
  R('#2a2a30',200,58,5,6);for(let k=0;k<3;k++)R('#8a6a44',201+k*2,59,1,4);
  R('#4a2a4a',208,54,14,32);R('#6a3a6a',208,54,14,32);R('#8a5a8a',209,55,6,30);for(let x=211;x<222;x+=3)R('#5a2e5a',x,55,1,31);R('#c9a24a',207,53,16,1);
  R('#c9a24a',210,47,10,4);R('#f0c050',214,47,2,4);R('#f0c050',212,48,6,1);
  // velas votivas em degraus
  R('#1e1e24',11,97,20,14);R('#2a2a30',12,100,18,10);R('#4a4a52',12,98,18,2);R('#3a3a42',12,104,18,1);
  for(let i=0;i<7;i++){const f=(Math.floor(t*5)+i)%3,yy=i%2?104:101;R('#c8302e',14+i*2,yy+1,1,4);R('#e8e0cc',14+i*2,yy+1,1,1);R(f?'#ffb84a':'#ffd070',14+i*2,yy-1,1,2)}
  g.globalAlpha=.22;R('#ffc860',10,94,22,12);g.globalAlpha=1;
  R('#5a4a3a',22,111,6,2);R('#c9a24a',23,110,4,1); // cofre de esmolas
  // pia de água benta
  R('#0000002a',38,149,12,2);R('#a89e86',41,143,6,7);R('#cfc6ae',42,143,4,7);R('#b8b09a',38,141,12,3);R('#cfc6ae',39,138,10,3);R('#e0d8c4',39,138,10,1);R('#6a8aa0',40,139,8,2);R('#9abacc',41,139,3,1);
  // poça de sangue (cresce a cada facada) e o terço caído
  if(NT.padSg){const sg=Math.min(15,NT.padSg),rx=4+sg*1.3,ry=2+sg*.52;for(let yy=-Math.ceil(ry);yy<=Math.ceil(ry);yy++){const w=Math.round(rx*Math.sqrt(Math.max(0,1-yy*yy/(ry*ry))));if(w>0){R('#4a0c14',120-w,78+yy,w*2,1);if(w>2&&yy>-ry+1)R('#7a1420',120-w+2,78+yy,w*2-4,1)}}R('#a02430',117,77,3,1)}
  if(NT.padCorpo){ // o padre caído na poça, de lado, com as mãos abertas
    R('#0000002a',103,84,34,3);R('#1b1b20',105,76,28,9);R('#2a2a32',105,76,28,1);R('#1b1b20',104,78,2,5);R('#0e0e12',106,84,26,1);
    R('#c9a07a',97,78,8,7);R('#b8b4aa',96,77,3,8);R('#b8b4aa',98,77,6,2);R('#1a1410',100,80,1,1);R('#e8e0cc',106,77,1,8);
    R('#c9a07a',112,73,3,3);R('#c9a07a',126,86,3,2);R('#d8a02a',119,81,6,1);R('#d8a02a',121,79,1,5);
  }
  if(NT.padMorto&&!NT.tercoPego){const f=Math.floor(t*3)%3;R('#e8e0cc',116,86,1,1);R('#e8e0cc',117,85,1,1);R('#f2efe6',118,84,1,1);R('#f2efe6',119,84,2,1);R('#f2efe6',121,84,1,1);R('#e8e0cc',122,85,1,1);R('#e8e0cc',123,86,1,1);R('#e8e0cc',122,87,1,1);R('#f2efe6',121,88,1,1);R('#f2efe6',119,89,2,1);R('#e8e0cc',118,88,1,1);R('#e8e0cc',117,87,1,1);R('#c9a24a',119,90,2,1);R('#c9a24a',120,91,1,2);R('#c9a24a',119,92,3,1);if(f)R('#fff6d0',117,82+f,1,1)}
  // padre (de preto; dourado durante a missa)
  const b=76;
  if(!NT.padMorto){
  R('#0000002a',113,b+1,14,2);
  R('#1b1b20',113,b-13,14,15);R('#1b1b20',112,b+1,16,2);R('#1b1b20',110,b-11,3,10);R('#1b1b20',127,b-11,3,10);
  R('#c9a07a',110,b-1,3,2);R('#c9a07a',127,b-1,3,2);
  R('#c9a07a',116,b-20,8,7);R('#b8b4aa',116,b-22,8,3);R('#b8b4aa',115,b-20,1,3);R('#b8b4aa',124,b-20,1,3);R('#e8e0cc',117,b-13,6,1);
  if(mis)R('#d8a02a',118,b-13,4,15);else R('#d8a02a',119,b-5,2,2);
  if(NT.padSg){for(let i=0;i<NT.padSg;i++)R('#8a1420',114+(i*5)%11,b-9+(i*3)%9,2,2)}
  }
  // fiéis na missa
  if(mis)for(let r=0;r<3;r++)for(const bx of [28,44,60,76,148,164,180,196])if((bx*3+r*7)%5<3)R(['#2a1e14','#6a4a2a','#b8b4aa','#4a3a2a'][(bx+r)%4],bx,[78,100,122][r]-12,8,6);
  if(window.igSin&&performance.now()<window.igSin)igrejaSinistra();
}
// ---------- Pedestres: gente andando nas calçadas (0 a 4 na tela; sem interação; nunca nos becos) ----------
// faixas de calçada: [eixo, coordenada fixa, início, fim]
var PEDL=[['h',66,-610,700],['h',140,-610,700],['h',242,-60,700],['h',316,-60,700],['h',428,84,700],['h',502,84,700],['h',615,-610,700],['h',689,-610,700],
 ['v',13,330,600],['v',89,330,600],['v',322,330,412],['v',398,330,412],['v',631,330,412],['v',707,330,412],['v',631,516,600],['v',707,516,600],['v',-462,150,690],['v',-388,150,690]];
const PEDPAL={skin:['#c9a07a','#a8764e','#e0b890','#7a5238'],hair:['#2a1e14','#6a4a2a','#b8b4aa','#1a1410','#8a5a2a'],shirt:['#a8323e','#3a5a8a','#4d7a4a','#8a6a2a','#6a5a7a','#d8cfb8','#c07a30','#3a7a7a'],pants:['#2a2f3a','#3a3a46','#5a4a38','#2a3a4a']};
(function(){const XS=[-300,-200,-120,110,200,270,430,520,600],X2=[110,200,270,430,520,600];for(const [a,b,xs] of [[66,140,XS],[242,316,X2],[428,502,X2],[615,689,XS]])for(const x of xs)PEDL.push(['v',x,a,b,true])})();
var PED=[],pedTimer=0,pedAlvo=2,pedAlvoT=3,polT=10,vistoT=0,procMot='';
const pedPos=o=>o.livre?[o.x,o.y]:o.l[0]==='h'?[o.p,o.l[1]]:[o.l[1],o.p];
const pedBeco=(x,y)=>sc==='city'&&[LAB,LAB2,[-244,140,36,98]].some(([a,b,w,h])=>x>a-8&&x<a+w+8&&y>b-8&&y<b+h+8);
const pedVisivel=o=>{const [x,y]=pedPos(o);return x>cam-8&&x<cam+VW+8&&y>camY-4&&y<camY+190};
function pedStep(dt){
  const rnd=(a,b)=>a+Math.random()*(b-a);
  pedAlvoT-=dt;
  if(pedAlvoT<=0){pedAlvoT=rnd(8,16);const w=[0,0,1,1,1,2,2,2,3,3,4],cap=daylight()<.25?(sc==='rural'?1:2):(sc==='rural'?2:sc==='resid'||sc==='favela'?3:4);pedAlvo=Math.min(cap+(ehProcurado()?2:0),w[Math.floor(Math.random()*w.length)]+nivelProc())}
  if(window.polSpawn)polSpawn(dt);
  for(const o of PED){
    if(o.caido){if(!pedVisivel(o))o.dead=true;continue}
    if(o.livre){if(window.polBuscaStep)polBuscaStep(o,dt);continue}
    if(o.fixo&&!ehProcurado())o.fixo=false;
    if(o.conv&&!dlg)o.conv=false;
    if(!o.conv){o.p+=o.d*o.v*dt;o.t+=dt}
    const [a,b]=[o.l[2],o.l[3]];
    const [x,y]=pedPos(o);
    const fora=(!o.fixo&&(o.l[0]==='h'?(x<cam-44||x>cam+VW+44):(y<camY-44||y>camY+224)))||Math.abs(x-cam-VW/2)>420+(VW-240)/2||Math.abs(y-camY-88)>360;
    if(o.p<a||o.p>b){
      o.p=Math.max(a,Math.min(b,o.p));
      if(o.l[4]){const hl=PEDL.find(q=>q[0]==='h'&&q[1]===o.p);if(hl){const px=o.l[1];o.l=hl;o.p=px;o.d=Math.random()<.5?1:-1}else o.dead=true}
      else if(pedVisivel(o)||o.fixo)o.d*=-1;else o.dead=true}
    else if(fora&&!o.novo)o.dead=true;
    if(o.novo&&pedVisivel(o))o.novo=false;
    if(pedBeco(x,y))o.dead=true;
  }
  PED=PED.filter(o=>!o.dead);
  pedTimer-=dt;
  const vis=PED.filter(pedVisivel).length;
  if(vis+PED.filter(o=>o.novo).length<pedAlvo&&pedTimer<=0){
    pedTimer=rnd(.4,1.6);
    const ls=PEDL.filter(l=>l[0]==='h'?(l[1]>camY-4&&l[1]<camY+186):(l[1]>cam-4&&l[1]<cam+VW+4));
    const l=ls[Math.floor(Math.random()*ls.length)];
    if(l){
      const d=Math.random()<.5?1:-1;let p;
      if(l[0]==='h')p=d>0?cam-16:cam+VW+16;else if(l[4])p=d>0?l[2]:l[3];else p=d>0?camY-16:camY+192;
      if(p>=l[2]&&p<=l[3]){
        const [x,y]=l[0]==='h'?[p,l[1]]:[l[1],p];
        if(!pedBeco(x,y)&&!PED.some(o=>o.l===l&&Math.abs(o.p-p)<26)&&(!l[4]||(Math.random()<.35&&Math.hypot(x-P.x,y-P.y)>70&&!PED.some(q=>q.l===l)))){
          const pk=a=>a[Math.floor(Math.random()*a.length)];
          const npol=PED.filter(q=>q.pol).length,noiteP=daylight()<.3;
          if(sc!=='rural'&&sc!=='favela'&&!ehProcurado()&&npol<(noiteP?1:2)+(honraSuja()?1:0)&&(!ehProcurado()||Math.hypot(x-P.x,y-P.y)>140)&&Math.random()<(ehProcurado()?.2:honraSuja()?.2:noiteP?.07:.14))PED.push({l,p,d,v:rnd(13,22),t:Math.random()*5,novo:true,pol:true,nome:'Policial',skin:pk(PEDPAL.skin),hair:'#14110e',shirt:'#2a3f6e',pants:'#1c2230',bag:false,hat:true});
          else PED.push({l,p,d,v:rnd(13,26),t:Math.random()*5,novo:true,fixo:ehProcurado()&&PED.filter(q=>q.fixo).length<12,...(window.alcDiv?alcDiv.ped():{skin:pk(PEDPAL.skin),hair:pk(PEDPAL.hair)}),shirt:pk(PEDPAL.shirt),pants:pk(PEDPAL.pants),bag:Math.random()<.3,hat:Math.random()<(sc==='rural'?.65:.18),palha:sc==='rural'});
        }
      }
    }
  }
}
// ---------- Conversa com pedestres: só quando o jogador interage (~430 frases combinadas) ----------
const BK_ANY=['Esse ônibus nunca passa na hora.','Cada dia a farmácia cobra mais caro.','Disseram que vão abrir uma obra nova por aqui.','A igreja tem missa quarta e domingo. Eu devia ir.','A Torre Ônix tem um porteiro que olha torto pra todo mundo.','Quem mora naquela torre nunca desce pra comprar pão.','O preço do pão subiu de novo. De novo!','Meu pé tá me matando.','Esqueci a carteira em casa. De novo.','Meu chefe só manda e-mail depois das seis.','Preciso de um café. Ou três.','O ferro-velho paga até lata amassada, sabia?','O pessoal do bar não fecha nunca.','Eu juro que isso aqui já foi uma praça.','O parque do lado oeste está abandonado há anos.','Eu nunca entro nos becos. Nunca.','Ontem passou ambulância três vezes na minha rua.','Preciso resolver essa dívida antes que ela me resolva.','A psiquiatria é cara. Mas ficar sem ela também.','Aquela obra nunca fica pronta.','Tá todo mundo cansado, só ninguém admite.','Meu vizinho escuta música até de madrugada.','Quem inventou segunda-feira merecia um castigo.','Já tentei parar de roer unha. Já tentei parar de tudo.','Esse centro tem mais gente do que calçada.','Tem lixo em tudo que é canto. A prefeitura fingindo que não vê.','Se eu tivesse um carro, nem estava aqui.','Os carros por aqui parecem atrasados pro próprio enterro.','Cuidado ao atravessar. Ninguém freia por aqui.','Diz que o dono daquele prédio chique fez dinheiro vendendo bebida.','Meu cachorro come mais que eu.','Tá difícil achar emprego, mas tá mais difícil achar vontade.','Eu ouvi dizer que o mercado contrata gente pra descarregar caixa.','Dizem que tem escola aqui que dá diploma rápido. Rápido demais, eu acho.','O mestre de obras só contrata quem tem diploma.','Dizem que o Seu Almir é bravo, mas justo.','Minha mãe disse que eu devia ter estudado.','Mais um dia, mais uma conta.','Eu só queria um dia sem notícia ruim.','Todo mundo reclama do centro, mas ninguém sai.','O posto aqui nunca fecha. Nem o bar. Nem a farmácia. Ainda bem.','A calçada tá toda quebrada. Quase caí.','Hoje o poste da esquina funcionou. Milagre.','Tem uma moça que vende bolo ali perto. Ou vendia.','Dizem que a favela é perigosa, mas a gente é bem tratado lá.','Se não for por mim, vai ser por vocês.','Esse sol me deixa tonto.','Esse frio entra no osso.','Eu deveria ter vendido tudo e ido pro interior.','Será que lá fora a vida é mais fácil?','Eu dei dinheiro pra um cara aí e ele sumiu.','Sempre tem alguém mais cansado do que eu.','Eu respiro fundo e conto até dez. Só chego no três.','Pegar ônibus aqui é um esporte radical.','A fila do banco não anda. Nem a vida.','Eu só quero um lugar quieto.','Meu celular só tem sinal na esquina da farmácia.','Quem aí tem um trocado pro café?','Tem mais gente falando sozinha que eu imaginava.','Eu moro aqui há dez anos e ainda me perco.','Parece que a cidade encolheu. Ou eu cresci.','Nunca vi tanta lata amassada na rua.','Uma hora isso melhora. Eu acho.'];
const BK_DIA=['Que sol é esse?','Bom dia pra quem merece.','Já tomei dois cafés e ainda tô com sono.','Acordei cedo e só dei azar.','A manhã aqui é um barulho só.','Quero almoçar sem pressa, só uma vez.','Vou passar no mercado antes que lote.','Tá lotado o ônibus, como sempre.','A farmácia abre cedo e o preço também.','Preciso entregar isso antes do meio-dia.','Quem passa de manhã vê cada coisa...','Tem cheiro de pão saindo de algum lugar.','O dia mal começou e já tô exausto.','Se eu correr dá tempo de pegar o ônibus.'];
const BK_NOITE=['Essa rua à noite me dá arrepio.','Só ando perto dos postes.','Aquele beco ali eu não atravesso nem a pau.','Tem luz demais e segurança de menos.','Voltar tarde pra casa é uma roleta.','Os carros de farol aceso dão menos medo, mas só menos.','O bar enche a partir das seis.','Hora de ir pra casa, o dia já deu.','Já são tantas horas? Nem vi.','Não gosto de ficar parado aqui de noite.','Tem som vindo do bar. Alguém tá cantando.','De noite o centro parece outro lugar.','Amanhã eu acordo cedo. Eu juro.','Vou dormir. Se der.'];
const BK_BEBADO=['Nossa, você tá bem mal, hein?','Tá firme aí, meu amigo?','Melhor sentar um pouco e beber água.','Cuidado pra não cair, hein.','Você já saiu de casa assim?','Isso aí precisa de água e de cama.','Calma, respira. Você tá cambaleando.','Se precisar de ajuda, tem a igreja ali.'];
const BK_A=['O ônibus','O mercado','O bar','O posto','O trânsito','A farmácia','O ferro-velho','A igreja','O parque','A obra','A Rua 1','A Rua 2','O centro','A Torre Ônix'],BK_B=['tá um caos hoje','tá um absurdo','tá uma bagunça','tá diferente hoje','não é mais o mesmo','só piora','me dá dor de cabeça','nunca muda','tá de lascar','parece outro lugar','tá pior que ontem','tá me cansando','anda esquisito','virou um problema'];
const BK_X=['chegar em casa','um café','sentar um pouco','dormir cedo','um pouco de silêncio','tomar um banho quente','um prato de comida decente','que o dia acabe','um pouco de paz','ficar longe de tudo'];
const BK_Q=['Você viu o preço do pão?','Viu aquela obra?','Soube da novidade?','Escutou o barulho ontem à noite?','Viu o movimento hoje?'],BK_R=['Ninguém merece.','Dizem que vai piorar.','Eu não acredito.','Cada dia uma novidade.','Só me falta isso.'];
const BK_F=['vão fechar o bar mais cedo','o ônibus vai mudar de horário','vão asfaltar a Rua 3','vão consertar os postes da Rua 2','abriu uma vaga na obra','a igreja vai ganhar um sino novo','o preço da passagem vai subir','vão reformar o parque','a Rua 4 vai ficar fechada','o mercado vai ter promoção','vão mexer na Rua 1','o ferro-velho vai pagar mais'];
const BK_V=['pagar essa conta','achar um bico','resolver isso hoje','comprar pão','voltar pra casa','falar com o chefe','passar na farmácia'],BK_W=['fique tarde','a loja feche','o dinheiro acabe','comece a chover','escureça','o ônibus passe','eu mude de ideia','ninguém note'];
const BK_M=['mil','dez mil','cem mil','um milhão','cinco milhões','quinze milhões','mil reais'],BK_Y=['comprava um carro','pagava as dívidas','sumia daqui','comprava um apê na Torre Ônix','abria um negócio','dormia uma semana','ajudava minha família','viajava pra bem longe'];
const BK_P=['Alô, amor','Mãe','Pai','Tio','Chefe','Cláudio','Tia Lúcia','Dona Rita'],BK_S=['já tô chegando.','tô na rua ainda.','depois eu te ligo.','não tô ouvindo nada.','pode mandar por mensagem?','tô sem sinal.','me dá cinco minutos.','eu já falei que vou.'];
const BK_Z=['chove hoje','o ônibus passa','abre a obra amanhã','o mercado tem promoção','dá tempo de pegar o último ônibus','o sinal volta','vai faltar luz de novo','a fila diminuiu'];
var bkRec=[],bkT=4;
function bkLinha(bebado){
  const pk=a=>a[Math.floor(Math.random()*a.length)],dia=daylight()>.35;
  let l='',n=0;
  do{
    const k=Math.floor(Math.random()*9);
    if(bebado&&Math.random()<.6)l=pk(BK_BEBADO);
    else if(k<3)l=pk(dia?BK_ANY.concat(BK_DIA):BK_ANY.concat(BK_NOITE));
    else if(k===3)l=pk(BK_A)+' '+pk(BK_B)+'.';
    else if(k===4)l='Hoje eu só quero '+pk(BK_X)+'.';
    else if(k===5)l=Math.random()<.5?pk(BK_Q)+' '+pk(BK_R):'Disseram que '+pk(BK_F)+'.';
    else if(k===6)l=Math.random()<.5?'Preciso '+pk(BK_V)+' antes que '+pk(BK_W)+'.':'Será que '+pk(BK_Z)+'?';
    else if(k===7)l='Se eu ganhasse '+pk(BK_M)+', '+pk(BK_Y)+'.';
    else l=pk(BK_P)+', '+pk(BK_S);
  }while(bkRec.includes(l)&&++n<12);
  bkRec.push(l);if(bkRec.length>150)bkRec.shift();
  return l;
}
var pedDica=false;
function pedFala(o){
  if(dlg||P.dead)return;
  o.conv=true;
  if(sc==='rural'&&window.pedFalaRural&&!o.pol)return window.pedFalaRural(o);
  if(!pedDica&&!o.pol){pedDica=true;lembrar('ped1',o.nome||'Passante','No bar dá pra descobrir muita coisa sobre a cidade.');return talk([[o.nome||'Passante','Tá perdido por aqui? Vai no bar. Lá você descobre muita coisa sobre a cidade.']])}
  if(o.pol){
    if(ehProcurado())return punir(procMot||'Você é o procurado');
    if(honraSuja())return talk([['Policial','Eu conheço a sua ficha. Some da minha frente.']]);
    const pk=a=>a[Math.floor(Math.random()*a.length)];
    const L=notaBebado()?['Vai pra casa dormir, amigo. Rua não é lugar pra isso.','Água e cama. Nessa ordem.']:honra<40?['Estou de olho em você.','Mais uma e você dorme no xadrez.']:['Tudo tranquilo por aqui.','Circulando. Qualquer coisa, a delegacia fica perto do cemitério.','Boa ronda. Nada de novo.','Se ver algo estranho, avisa.'];
    return talk([['Policial',pk(L)]]);
  }
  talk([[o.nome||'Passante',bkLinha(notaBebado())]]);
}
function drawPeds(frente){ // frente: undefined = todos; false = só quem está atrás do jogador; true = só quem está na frente (redesenhado por cima dele)
  for(const o of PED.slice().sort((a,b)=>pedPos(a)[1]-pedPos(b)[1])){
    const [x0,y0]=pedPos(o);if(!pedVisivel(o))continue;
    if(frente!==undefined&&(y0>P.y)!==frente)continue;
    const x=Math.round(x0),y=Math.round(y0),f=Math.floor(o.t*5)%2,bob=f?1:0;
    if(o.caido){R('#4a0a14',x-11,y-5,24,9);R('#7a1420',x-9,y-6,20,8);R('#a02030',x-5,y-4,10,4);R(o.pants,x+2,y-6,8,3);R(o.shirt,x-5,y-7,8,5);R(o.skin,x-9,y-7,4,4);R(o.hair,x-10,y-7,2,4);continue}
    const hz=o.l[0]==='h',cost=!hz&&o.d<0,ex=hz?o.d:0;
    const sd=shd(o.shirt,.7),sl=shd(o.shirt,1.22),pd=shd(o.pants,.7),hd=shd(o.hair,.7),hl=shd(o.hair,1.35),ks=shd(o.skin,.8);
    R('#0000002a',x-5,y,10,2);
    // pernas (passada) e sapatos
    const la=4-(f?1:0),lb=4-(f?0:1);
    R(o.pants,x-4,y-4,3,la);R(o.pants,x+1,y-4,3,lb);R(pd,x-2,y-4,1,la);R(pd,x+3,y-4,1,lb);
    R('#14110e',x-4,y-5+la,3,1);R('#14110e',x+1,y-5+lb,3,1);
    // tronco com sombra e braços balançando
    R(o.shirt,x-5,y-10-bob,10,6);R(sl,x-3,y-10-bob,6,1);R(sd,x-4,y-5-bob,8,1);
    const ab=f?1:0;
    R(sd,x-5,y-10-bob+ab,1,5-ab);R(sd,x+4,y-10-bob+(1-ab),1,4+ab);
    R(o.skin,x-5,y-5-bob,1,1);R(o.skin,x+4,y-5-bob,1,1);
    if(o.bag){const bx=o.d>0?x+4:x-7;R('#8a6a3a',bx,y-8-bob,3,5);R('#6a4a2a',bx,y-4-bob,3,1);R('#5a3a1c',bx+1,y-10-bob,1,2)}
    // cabeça
    R(o.skin,x-4,y-14-bob,8,5);R(ks,x-3,y-10-bob,6,1);
    if(cost){R(o.hair,x-4,y-14-bob,8,4);R(hd,x-4,y-11-bob,8,1)}
    else{
      R(o.hair,x-4,y-14-bob,1,2);R(o.hair,x+3,y-14-bob,1,2);
      if(ex>0)R(o.hair,x-4,y-14-bob,2,3);else if(ex<0)R(o.hair,x+2,y-14-bob,2,3);
      const e1=ex>0?x:ex<0?x-3:x-2,e2=ex>0?x+2:ex<0?x-1:x+1;
      R('#14110e',e1,y-12-bob,1,1);R('#14110e',e2,y-12-bob,1,1);
    }
    R(o.hair,x-4,y-16-bob,8,3);R(hl,x-2,y-16-bob,3,1);
    if(o.est&&window.alcDiv)alcDiv.estilo(x,y-2-bob,o.skin,o.hair,o.est,cost);
    if(o.pol){R('#1c2230',x-5,y-17-bob,10,2);R('#1c2230',x-3,y-19-bob,6,2);R('#d8c060',x-1,y-18-bob,2,1);R('#d8c060',x+1,y-8-bob,2,2);R('#14141a',x-5,y-5-bob,10,1)}
    else if(o.hat&&o.palha){R('#b89850',x-7,y-17-bob,14,2);R('#e0c078',x-4,y-20-bob,8,3);R('#8a6a30',x-4,y-18-bob,8,1)}
    else if(o.hat){R('#3a3a40',x-5,y-17-bob,10,2);R('#3a3a40',x-3,y-19-bob,6,2)}
  }
}
// ---------- Trânsito: carros nas ruas (0 a 3 por vez; à noite mais raros e de farol aceso) ----------
const CARCOL=['#b0343e','#d8d6cc','#2c2c34','#d4a82c','#3f7a4a','#8a8e96','#c8702a','#3a64a8','#6a3a78','#b8b0a0'];
const CARMOD=['sedan','sedan','sedan','hatch','hatch','hatch','van','pickup','pickup'];
const CARS_SPR={};
// corta a transparência parcial dos sprites desenhados rotacionados (pixel art nítida).
// Alguns navegadores/extensões de privacidade (anti-impressão digital de canvas) devolvem pixels zerados ou embaralhados em getImageData:
// nesse caso o sprite inteiro ficava transparente e o carro sumia (só os faróis apareciam). Por isso confere o pixel do centro (sempre opaco)
// e, se a leitura não for confiável, deixa o sprite como está, só com as bordas suavizadas.
function pixelizaAlfa(a,w,h){
  try{
    const im=a.getImageData(0,0,w,h),d=im.data,c=(((h>>1)*w)+(w>>1))*4+3;
    if(d[c]<250)return;
    for(let i=3;i<d.length;i+=4)d[i]=d[i]>110?255:0;
    a.putImageData(im,0,0);
  }catch(e){}
}
function carSpr(mod,col,k){
  const key=mod+col+k;
  if(CARS_SPR[key]!==undefined)return CARS_SPR[key];
  let out=null;
  try{
    const S=44,C=S/2,th=k*Math.PI/4;
    const sh=(h,f)=>{const n=parseInt(h.slice(1),16),c=i=>Math.max(0,Math.min(255,Math.round(((n>>i)&255)*f)));return 'rgb('+c(16)+','+c(8)+','+c(0)+')'};
    const c={body:col,side:sh(col,.62),hood:sh(col,1.14),trunk:sh(col,.88),roof:sh(col,1.06)};
    const mk=()=>{const e=document.createElement('canvas');e.width=S;e.height=S;return e};
    const A=mk(),a=A.getContext('2d');
    const b=(mx,my,len,wid,cl,sy)=>{a.save();a.translate(C,C+(sy||0));a.rotate(th);a.fillStyle=cl;a.fillRect(mx-len/2,my-wid/2,len,wid);a.restore()};
    const GL='#8fb0c8',GD='#2a3a4a',GK='#1e2c3a';
    let L=25,W=11,wx=8;
    if(mod==='hatch'){L=21;W=11;wx=7}
    else if(mod==='van'){L=28;W=12;wx=9}
    else if(mod==='pickup'||mod==='pickupV'||mod==='pickupF'){L=28;W=11;wx=9}
    else if(mod==='velho'){L=24;W=11;wx=8}
    else if(mod==='fusca'){L=21;W=10;wx=7}
    const OL=sh(col,.35),BL=sh(col,1.3),CH='#c8ccd2';
    for(const mx of [-wx,wx])for(const my of [-(W/2+.5),W/2+.5]){b(mx,my,6,3,'#14141a',1);b(mx,my,2,3,'#5a5e66',1)}
    b(0,0,L+1,W+1,OL,2);b(0,0,L,W,c.side,2);b(0,0,L+1,W+1,OL,0);b(0,0,L,W,c.body,0);
    b(0,-(W/2-1),L-4,1,BL,0);b(0,W/2-1,L-4,1,sh(col,.8),0);
    b(L/2-.5,0,1,W-3,CH,0);b(-L/2+.5,0,1,W-3,'#4a4e56',0);
    if(mod==='viat'){b(-4,0,6,W,'#2a2f3a',0);b(8,0,5,W,'#2a2f3a',0)}
    if(mod==='sedan'||mod==='viat'){
      b(9,0,7,W-2,c.hood,0);b(-10,0,5,W-2,c.trunk,0);
      b(-1,0,12,W-2,GK,-1);b(-1,0,12,W-2,GD,-2);b(-1.5,0,8,W-4,GL,-3.5);
      b(3,0,2,W-4,'#c4dceb',-3.5);b(5.2,-(W/2+.6),1.6,1.6,OL,-1);b(5.2,W/2+.6,1.6,1.6,OL,-1);
      if(mod==='viat'){b(-1,-2.3,3,3.6,'#c02830',-5);b(-1,2.3,3,3.6,'#2a5ac8',-5)}
    }else if(mod==='hatch'){
      b(7.5,0,6,W-2,c.hood,0);
      b(-2.5,0,13,W-2,GK,-1);b(-2.5,0,13,W-2,c.roof,-2.5);b(2.5,0,3,W-4,GL,-2.5);
      b(3.5,0,1,W-5,'#c4dceb',-2.5);b(-7.5,0,2,W-4,GD,-2.5);b(-3,0,6,W-5,sh(col,1.18),-2.5);b(3.8,-(W/2+.6),1.6,1.6,OL,-1);b(3.8,W/2+.6,1.6,1.6,OL,-1);
    }else if(mod==='van'){
      b(11,0,6,W-2,c.hood,0);
      b(-3,0,21,W-1,c.side,-1.5);b(-3,0,21,W-1,c.roof,-4);b(7.5,0,3,W-4,GL,-3.5);
      b(8.5,0,1,W-5,'#c4dceb',-3.5);b(-2,0,1,W-3,c.side,-4);b(-8,0,1,W-3,c.side,-4);b(-5,0,4,W-5,sh(col,1.2),-4);
      b(9,-(W/2+.6),1.6,1.6,OL,-1);b(9,W/2+.6,1.6,1.6,OL,-1);
    }else if(mod==='velho'){
      b(9,0,7,W-2,c.hood,0);b(-10,0,5,W-2,c.trunk,0);
      b(-1,0,12,W-2,GK,-1);b(-1,0,12,W-2,'#3a4a52',-2);b(-1.5,0,8,W-4,'#7a98a8',-3.5);b(3,0,2,W-4,'#a8c0cc',-3.5);
      b(6,-3,3,2,'#8a4a24',.5);b(-8,3,3,2,'#7a3a1c',.5);b(1,4,4,1.5,'#9a5a2c',0);b(11,2,2,2,sh(col,.55),0);b(-3,-4,2,1.5,'#7a3a1c',-.5);
      b(5.2,-(W/2+.6),1.6,1.6,OL,-1);b(5.2,W/2+.6,1.6,1.6,OL,-1);
    }else if(mod==='fusca'){
      b(7,0,6,W-3,c.hood,0);b(8,0,3,W-5,sh(col,1.25),0);
      b(-1,0,10,W-3,GK,-1);b(-1,0,10,W-3,c.roof,-2.5);b(-1,0,6,W-5,'#7a98a8',-3.2);b(2.5,0,1.5,W-6,'#c4dceb',-3.2);
      b(-8.5,0,5,W-3,c.trunk,0);b(-9,0,3,2,'#3a3a42',0);b(6,-(W/2-.5),4,1.6,sh(col,1.3),0);b(6,W/2-.5,4,1.6,sh(col,.8),0);b(0,3,3,1.5,'#8a4a24',0);
    }else{
      b(-9,0,11,W-2,'#1c1c20',-0.5);b(-9,0,11,W-2,'#2a2a30',0);b(-9,0,9,1,'#3a3a42',0);b(-11,-1.5,3,2,'#8a6a3a',0);
      b(10.5,0,5,W-2,c.hood,0);
      b(4,0,9,W-2,c.side,-1.5);b(4,0,9,W-2,c.roof,-3);b(5.5,0,4,W-4,GL,-3.5);b(7,0,1,W-5,'#c4dceb',-3.5);
      b(7,-(W/2+.6),1.6,1.6,OL,-1);b(7,W/2+.6,1.6,1.6,OL,-1);
      if(mod==='pickupV'){b(8,-3,3,2,'#8a4a24',.5);b(-3,3,4,1.5,'#7a3a1c',.5);b(2,-4,2,2,sh(col,.5),0);b(11,3,2,2,'#7a3a1c',.5)}
      if(mod==='pickupF'){b(-9,-2.4,8,4,'#c8a060',-2);b(-9,2.4,8,4,'#d8b070',-2);b(-9,0,8,1,'#a07a3c',-2.5);b(-12,0,1.5,W-3,'#8a6a3a',-2.5);b(-6,0,1,W-3,'#8a6a3a',-2.5)}
    }
    b(L/2-1,-(W/2-1.9),2,2.4,'#f0d060',0);b(L/2-1,W/2-1.9,2,2.4,'#f0d060',0);
    b(-L/2+1,-(W/2-1.9),2,2.4,'#b0343e',0);b(-L/2+1,W/2-1.9,2,2.4,'#b0343e',0);
    pixelizaAlfa(a,S,S);
    const B=mk(),bb=B.getContext('2d');
    bb.save();bb.translate(C,C+3);bb.rotate(th);bb.fillStyle='rgba(0,0,0,.35)';bb.fillRect(-L/2,-W/2,L,W);bb.restore();
    bb.drawImage(A,0,0);
    out=B;
  }catch(e){out=null}
  CARS_SPR[key]=out;return out;
}
var CARS=[],carTimer=0,carAlvo=1,carAlvoT=2,carHitCd=0;
// ruas horizontais: y=[pista leste, pista oeste]; verticais: x=[pista sul, pista oeste→norte]
var HR=[{y:[114,88],a:-800,b:780},{y:[290,264],a:36,b:780},{y:[476,450],a:36,b:780},{y:[663,637],a:-800,b:780}];
var VR=[{x:[37,65],y0:72,y1:679},{x:[346,374],y0:72,y1:492},{x:[655,683],y0:72,y1:679},{x:[-439,-411],y0:72,y1:679}];
var PEDL_C=PEDL,HR_C=HR,VR_C=VR;
const carFx=(o,rd,d)=>o==='h'?(d>0?rd.y[0]:rd.y[1]):(d>0?rd.x[0]:rd.x[1]);
const carLim=o=>o.ax==='h'?[o.rd.a,o.rd.b]:[o.rd.y0,o.rd.y1];
const carPos=o=>o.ax==='h'?[o.p,o.f]:[o.f,o.p];
const carVis=o=>{const [x,y]=carPos(o);return x>cam-32&&x<cam+VW+32&&y>camY-30&&y<camY+206};
const carBoxN=o=>o.ax==='h'?[14,6.5]:[6.5,14];
function carVira(o,p0){
  const hz=o.ax==='h',rd=o.rd;
  if(hz){
    for(const q of VR){
      if(!(q.x[0]>=rd.a&&q.x[1]<=rd.b&&o.f>=q.y0&&o.f<=q.y1))continue;
      for(const X of q.x){
        if(!((p0-X)*(o.p-X)<=0&&p0!==o.p)||o.skp===X)continue;
        const nd=X===q.x[0]?1:-1,ok=nd>0?q.y1-o.f>20:o.f-q.y0>20,forced=(o.d>0?rd.b-X:X-rd.a)<20;
        if(ok&&(forced||Math.random()<.3)){const y=o.f;o.ax='v';o.rd=q;o.d=nd;o.p=y;o.f=X;o.skp=y;return}
      }
    }
  }else{
    for(const q of HR){
      if(!(o.f>=q.a&&o.f<=q.b&&q.y[1]>=rd.y0&&q.y[0]<=rd.y1))continue;
      for(const Y of q.y){
        if(!((p0-Y)*(o.p-Y)<=0&&p0!==o.p)||o.skp===Y)continue;
        const nd=Y===q.y[0]?1:-1,ok=nd>0?q.b-o.f>20:o.f-q.a>20,forced=(o.d>0?rd.y1-Y:Y-rd.y0)<20;
        if(ok&&(forced||Math.random()<.3)){const x=o.f;o.ax='h';o.rd=q;o.d=nd;o.p=x;o.f=Y;o.skp=x;return}
      }
    }
  }
}
function carStep(dt){
  const rnd=(a,b)=>a+Math.random()*(b-a);
  const noite=daylight()<.3;
  carHitCd=Math.max(0,carHitCd-dt);
  carAlvoT-=dt;
  if(carAlvoT<=0){
    carAlvoT=rnd(7,15);
    const w=sc==='rural'||sc==='favela'?(noite?[0,0,0,0,0,0,0,1]:[0,0,0,0,1,1,1,2]):noite?[0,0,0,0,0,1,1,2]:[0,0,1,1,1,2,2,3];
    carAlvo=w[Math.floor(Math.random()*w.length)];if(sc==='resid')carAlvo=Math.min(carAlvo,2);if(ehProcurado()&&sc!=='rural')carAlvo+=1;
  }
  const obs=[];
  for(const q of PED)if(q.l[4]&&!q.caido){const [qx,qy]=pedPos(q);obs.push([qx-7,qy-16,qx+7,qy+3])}
  if(sc==='city'||sc==='resid'||sc==='rural'||sc==='favela'){ // o carro do jogador (parado ou dirigindo) é obstáculo para o trânsito; na diagonal o desenho é maior que a caixa
    if(dirigindo){const [hw,hh]=carBox(carro.o),m=carro.o==='d'?4:1;obs.push([P.x-hw-m,P.y-hh-m,P.x+hw+m,P.y+hh+m,true])}
    else if(carro.loc==='rua'&&carro.reg===sc){const [hw,hh]=carBox(carro.o),m=carro.o==='d'?4:1;obs.push([carro.x-hw-m,carro.y-hh-m,carro.x+hw+m,carro.y+hh+m])}
  }
  if(sc==='rural'&&window.tratorBox){const tb=tratorBox();if(tb)obs.push(tb)} // o trator (parado ou dirigido) também é obstáculo para o trânsito
  for(const o of CARS){
    if(o.busca&&window.polCarStep)polCarStep(o,dt);
    const [x,y]=carPos(o);
    const hz=o.ax==='h';
    let tgt=o.vm;
    const gl=12+o.vm*.45;
    const sx0=hz?(o.d>0?x+12:x-12-gl):x-8, sx1=hz?(o.d>0?x+12+gl:x-12):x+8;
    const sy0=hz?y-8:(o.d>0?y+12:y-12-gl), sy1=hz?y+8:(o.d>0?y+12+gl:y-12);
    for(const [a,b,c,d,pj] of obs)if(!(pj&&o.busca&&o.estado==='persegue')&&a<sx1&&c>sx0&&b<sy1&&d>sy0)tgt=0;
    if(o.espera>3)o.livre=3; // travado por outro carro há mais de 3 s: ignora os carros por 3 s para sair do impasse (antes o aviso zerava no mesmo quadro e eles só se arrastavam)
    if(o.livre>0)o.livre-=dt;
    else for(const c of CARS){
      if(c===o)continue;
      const [cx,cy]=carPos(c),[hw,hh]=carBoxN(c);
      if(cx-hw<sx1&&cx+hw>sx0&&cy-hh<sy1&&cy+hh>sy0)tgt=Math.min(tgt,Math.abs(cx-x)+Math.abs(cy-y)<26?0:c.v);
    }
    if(o.stop>0){o.stop-=dt;tgt=0}
    o.espera=(tgt===0&&o.v<1&&!(o.stop>0))?(o.espera||0)+dt:0;
    o.v+=(tgt-o.v)*Math.min(1,dt*(tgt<o.v?6:1.6));
    if(o.v<.5&&tgt===0)o.v=0;
    const p0=o.p;
    o.p+=o.d*o.v*dt;
    carVira(o,p0);
    const ft=carFx(o.ax,o.rd,o.d);
    o.f+=Math.max(-30*dt,Math.min(30*dt,ft-o.f));
    o.t+=dt;
    const [lo,hi]=carLim(o);
    if(o.p<lo||o.p>hi){o.p=Math.max(lo,Math.min(hi,o.p));if(carVis(o)||o.fixo)o.d*=-1;else o.dead=true}
    const [nx,ny]=carPos(o);
    if(Math.abs(nx-cam-VW/2)>420+(VW-240)/2||Math.abs(ny-camY-88)>360)o.dead=true;
    else if(!o.novo&&!carVis(o)&&!o.fixo)o.dead=true;
    if(o.novo&&carVis(o))o.novo=false;
    if(!ui&&!dirigindo&&!P.dead&&(sc==='city'||sc==='resid'||sc==='rural'||sc==='favela')&&carHitCd<=0&&o.v>6&&!o.pol){
      const [hw,hh]=carBoxN(o);
      if(Math.abs(P.x-nx)<hw+2&&P.y>ny-hh-1&&P.y<ny+hh+5){
        carHitCd=1.6;o.stop=1.4;flash=.6;
        if(P.V-45<=0)morteMsg='Um carro passou por cima de você.';
        P.V-=45;
        say('Atropelado!',2.5);
      }
    }
  }
  CARS=CARS.filter(o=>!o.dead);
  polT-=dt;
  if(polT<=0&&sc!=='rural'&&!ehProcurado()&&!CARS.some(c=>c.pol)){
    const cand=[];
    for(const ax of ['h','v'])for(const rd of ax==='h'?HR:VR)for(const d of [1,-1]){
      const hz=ax==='h',fx=carFx(ax,rd,d);
      if(!(hz?(fx>camY-6&&fx<camY+182):(fx>cam-6&&fx<cam+VW+6)))continue;
      const p=hz?(d>0?cam-34:cam+VW+34):(d>0?camY-34:camY+210);
      const lo=hz?rd.a:rd.y0,hi=hz?rd.b:rd.y1;
      if(p>=lo&&p<=hi&&!CARS.some(c=>c.rd===rd&&c.ax===ax&&c.d===d&&Math.abs(c.p-p)<60))cand.push([ax,rd,d,fx,p]);
    }
    if(cand.length){
      const [ax,rd,d,fx,p]=cand[Math.floor(Math.random()*cand.length)],vm=rnd(30,42);
      CARS.push({ax,rd,p,d,f:fx,v:vm*.8,vm,t:0,novo:true,stop:0,mod:'viat',col:'#e4e6ea',pol:true});
      polT=ehProcurado()?rnd(20,35):honraSuja()?rnd(25,45):noite?rnd(80,130):rnd(35,70);
    }
  }
  carTimer-=dt;
  const vis=CARS.filter(o=>o.novo||carVis(o)).length;
  if(vis<carAlvo&&carTimer<=0){
    carTimer=noite?rnd(3,8):rnd(1,3.5);
    const cand=[];
    for(const ax of ['h','v'])for(const rd of ax==='h'?HR:VR)for(const d of [1,-1]){
      const hz=ax==='h',fx=carFx(ax,rd,d);
      if(!(hz?(fx>camY-6&&fx<camY+182):(fx>cam-6&&fx<cam+VW+6)))continue;
      const p=hz?(d>0?cam-34:cam+VW+34):(d>0?camY-34:camY+210);
      const lo=hz?rd.a:rd.y0,hi=hz?rd.b:rd.y1;
      if(p>=lo&&p<=hi&&!CARS.some(c=>c.rd===rd&&c.ax===ax&&c.d===d&&Math.abs(c.p-p)<60))cand.push([ax,rd,d,fx,p]);
    }
    if(cand.length){
      const [ax,rd,d,fx,p]=cand[Math.floor(Math.random()*cand.length)];
      const ru=sc==='rural'||sc==='favela',fv=sc==='favela',pk=a=>a[Math.floor(Math.random()*a.length)],vm=ru?rnd(26,44):rnd(38,62);
      CARS.push({ax,rd,p,d,f:fx,v:vm*.8,vm,t:0,novo:true,stop:0,mod:pk(fv?window.FAVCARMOD:ru?window.RUCARMOD:CARMOD),col:pk(fv?window.FAVCARCOL:ru?window.RUCARCOL:CARCOL),fixo:ehProcurado()&&!ru&&CARS.filter(q=>q.fixo).length<5});
    }
  }
}
function drawCars(frente){
  for(const o of CARS.slice().sort((a,b)=>carPos(a)[1]-carPos(b)[1])){
    if(!carVis(o))continue;
    if(frente!==undefined&&(carPos(o)[1]>P.y)!==frente)continue;
    const [x,y]=carPos(o),hz=o.ax==='h';
    const k=hz?(o.d>0?0:4):(o.d>0?2:6),spr=carSpr(o.mod,o.col,k);
    if(spr)g.drawImage(spr,Math.round(x)-22,Math.round(y)-22);
    else{const [hw,hh]=carBoxN(o);R(o.col,x-hw,y-hh,hw*2,hh*2)}
    if(o.pol&&ehProcurado()){R(Math.floor(performance.now()/180)%2?'#ff3030':'#3a78ff',Math.round(x)-1,Math.round(y)-8,3,2)}
  }
}
function drawCarLights(dl){
  const n=1-dl;
  for(const o of CARS){
    if(!carVis(o))continue;
    const [x,y]=carPos(o),hz=o.ax==='h';
    const hx=hz?o.d:0,hy=hz?0:o.d,px=-hy,py=hx;
    const fx=x+hx*14,fy=y+hy*14;
    // cone de luz dos faróis
    for(const s of [-1,1]){
      const bx=fx+px*s*3.6,by=fy+py*s*3.6;
      const gl=g.createRadialGradient(bx+hx*14,by+hy*14,2,bx+hx*14,by+hy*14,40);
      gl.addColorStop(0,'rgba(255,238,170,'+(.24*n).toFixed(2)+')');gl.addColorStop(1,'rgba(255,238,170,0)');
      g.fillStyle=gl;g.fillRect(bx+hx*14-40,by+hy*14-40,80,80);
    }
    g.fillStyle='rgba(255,236,160,'+(.055*n).toFixed(2)+')';
    g.beginPath();g.moveTo(fx+px*3,fy+py*3);g.lineTo(fx-px*3,fy-py*3);
    g.lineTo(fx+hx*52-px*20,fy+hy*52-py*20);g.lineTo(fx+hx*52+px*20,fy+hy*52+py*20);g.closePath();g.fill();
    // lanternas
    const rx=x-hx*13,ry=y-hy*13;
    const rg=g.createRadialGradient(rx,ry,1,rx,ry,9);
    rg.addColorStop(0,'rgba(220,40,50,'+(.5*n).toFixed(2)+')');rg.addColorStop(1,'rgba(220,40,50,0)');
    g.fillStyle=rg;g.fillRect(rx-9,ry-9,18,18);
  }
}
function drawSul(){
  // grande vazio entre a Rua 3 e a Rua 4
  ground(206,508,418,97,'#403a31',17);
  drawSeinaoFachada();
  drawIgreja();drawCemiterio();drawPolicia();
  // quarteirões ao sul da Rua 2
  bld(96,322,110,96,'#4d5a58',3);drawPosto();
  if(obraPronta)drawPredios();else{drawObra2();drawObra()}
  // muro entre a Rua vertical 1 e o vazio da curva
  R('#2a2c34',2,322,4,123);R('#3f4250',2,322,1,123);
  // Rua vertical 1 (até a Rua 4) e Rua 3 (nasce nela)
  vcon(6,322,605,304,623);
  band(80,714,418);
  vcon(315,322,418,304,436);
  vcon(624,322,418,304,436);
  vcon(624,508,605,490,623);
}
// ---------- Parque abandonado (lote a oeste, o "vazio 1") ----------
const PK={x:-380,y:232,w:320,h:123};
const pkLine=(c,x0,y0,x1,y1)=>{x0=Math.round(x0);y0=Math.round(y0);x1=Math.round(x1);y1=Math.round(y1);const dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1;let e=dx+dy;for(let n=0;n<400;n++){R(c,x0,y0,1,1);if(x0===x1&&y0===y1)break;const e2=2*e;if(e2>=dy){e+=dy;x0+=sx}if(e2<=dx){e+=dx;y0+=sy}}};
const pkDisc=(c,cx,cy,rx,ry)=>{for(let dy=-ry;dy<=ry;dy++){const hw=Math.floor(rx*Math.sqrt(1-(dy*dy)/(ry*ry)));R(c,cx-hw,cy+dy,hw*2+1,1)}};
const pkLivre=(x,y,w,h,L)=>{L=L||PK;return [[x,y],[x+w,y],[x,y+h],[x+w,y+h],[x+w/2,y+h/2]].every(([a,b])=>CV.val(a,b)===0&&a>=L.x+2&&a<=L.x+L.w&&b>=L.y+2&&b<=L.y+L.h-4)};
const GL={P:['111','101','111','100','100'],A:['010','101','111','101','101'],R:['110','101','110','101','101'],Q:['010','101','101','111','011'],U:['101','101','101','101','111'],E:['111','100','110','100','111']};
function pkLetra(ch,x,y,c){const m=GL[ch];m.forEach((row,j)=>{for(let i=0;i<3;i++)if(row[i]==='1')R(c,x+i,y+j,1,1)})}
// cada peça: desenho + pegada (para os testes de espaço livre) + sólidos
const PKT={
 arvore:{fp:[-6,-4,12,5],sol:[[-3,-4,6,4]],draw(x,y,v){
  const T1='#5a4d42',T2='#3a302b',T3='#241f1d';
  R(T3,x-6,y,12,1);
  R(T2,x-3,y-18,6,18);R(T1,x-3,y-18,2,16);R(T3,x+2,y-18,1,18);
  R(T2,x-5,y-1,3,1);R(T2,x+2,y-1,4,1);R(T1,x-4,y-2,1,1);
  const br=(x0,y0,x1,y1)=>{pkLine(T2,x0,y0,x1,y1);pkLine(T1,x0-1,y0,x1-1,y1)};
  br(x-2,y-18,x-9,y-27);br(x-9,y-27,x-13,y-26);br(x-7,y-23,x-5,y-31);br(x-9,y-27,x-10,y-32);
  br(x+2,y-18,x+9,y-26);br(x+9,y-26,x+13,y-32);br(x+6,y-22,x+13,y-21);br(x+9,y-26,x+14,y-27);
  pkLine(T3,x,y-18,x+1,y-30);pkLine(T2,x-1,y-18,x-1,y-28);
  R(T2,x+12,y-33,2,1);R(T2,x-14,y-27,2,1);
  if(v===1){pkLine('#5a5a52',x-9,y-26,x-9,y-14);R('#1e1e20',x-12,y-14,7,1);R('#1e1e20',x-12,y-8,7,1);R('#1e1e20',x-12,y-13,1,5);R('#1e1e20',x-6,y-13,1,5);R('#2e2e30',x-11,y-13,5,1)}
  if(v===2){R(T2,x+7,y-24,4,3);pkLine(T3,x+12,y-21,x+12,y-17)}
  R('#6a5a46',x-8,y+1,1,1);R('#6a5a46',x+6,y+2,1,1);R('#5a4a38',x+2,y+1,1,1);R('#6a5a46',x-3,y+3,1,1);R('#5a4a38',x-6,y+3,1,1)
 }},
 balanco:{fp:[-2,-26,46,29],sol:[[-2,-3,7,4],[36,-3,7,4]],draw(x,y){
  R('#2a2a28',x-2,y+1,48,1);
  R('#6a4430',x,y-26,44,2);R('#4a3022',x,y-24,44,1);
  pkLine('#6a4430',x+1,y-25,x-2,y);pkLine('#6a4430',x+3,y-25,x+7,y);
  pkLine('#6a4430',x+41,y-25,x+38,y);pkLine('#6a4430',x+43,y-25,x+47,y);
  R('#6a4430',x-1,y-1,3,1);R('#6a4430',x+36,y-1,3,1);
  const s=Math.round(Math.sin(t*1.1)*1.5);
  pkLine('#5a4a3a',x+14,y-24,x+14+s,y-9);pkLine('#5a4a3a',x+22,y-24,x+22+s,y-9);
  R('#4a3828',x+13+s,y-9,11,2);R('#2e241a',x+13+s,y-7,11,1);
  pkLine('#5a4a3a',x+31,y-24,x+31,y-10);
  pkLine('#4a3828',x+31,y-10,x+39,y-2);pkLine('#4a3828',x+31,y-9,x+39,y-1); // assento solto, caído de um lado
  R('#1a1a1c',x+3,y-30,5,3);R('#1a1a1c',x+7,y-31,2,1);R('#1a1a1c',x+2,y-29,1,1);R('#8a7a30',x+8,y-30,1,1) // corvo na barra
 }},
 carrossel:{fp:[-13,-9,26,18],sol:[[-11,-3,22,10]],draw(x,y){
  pkDisc('#2a2a28',x,y+3,13,8);
  pkDisc('#5a5550',x,y,12,7);pkDisc('#6a4430',x,y,10,5);pkDisc('#4a4a46',x,y,9,4);
  for(const [a,b] of [[-9,0],[9,0],[0,-5],[0,5],[-6,-4],[6,4]])pkLine('#6a4430',x,y,x+a,y+b);
  R('#2a2a28',x+3,y-6,8,5);R('#2a2a28',x+5,y-5,6,5); // fatia que falta
  pkDisc('#3a3a38',x,y,2,1);R('#8a7a60',x+9,y+2,1,1)
 }},
 gangorra:{fp:[-16,-9,32,12],sol:[[-4,-5,8,6]],draw(x,y){
  R('#2a2a28',x-15,y+1,31,1);
  R('#5a5550',x-3,y-5,6,6);R('#4a4a46',x-2,y-5,4,1);
  pkLine('#6a4430',x-15,y,x,y-6);pkLine('#6a4430',x-15,y-1,x,y-7);
  pkLine('#6a4430',x,y-6,x+4,y-8);R('#8a7a60',x+4,y-9,2,1);R('#3a3a38',x+4,y-8,1,1);
  R('#6a4430',x+9,y-2,7,2);R('#4a3022',x+9,y,7,1);R('#4a3022',x+12,y-3,1,1)
 }},
 escorregador:{fp:[-2,-23,30,26],sol:[[-1,-5,6,6],[15,-3,12,5]],draw(x,y){
  R('#2a2a28',x,y+1,28,1);
  pkLine('#5a5550',x,y,x+3,y-22);pkLine('#5a5550',x+5,y,x+7,y-22);
  for(let j=3;j<22;j+=5)R('#5a5550',x+Math.round(j*.14),y-j,6,1);
  pkLine('#6a6a68',x+8,y-22,x+26,y);pkLine('#6a6a68',x+9,y-22,x+27,y);pkLine('#7a7a76',x+10,y-22,x+28,y);
  pkLine('#4a4a46',x+7,y-23,x+25,y-1);
  R('#2a2a28',x+17,y-10,4,4);R('#2a2a28',x+19,y-8,3,3); // buraco no escorregador
  R('#6a4430',x+23,y-1,3,1)
 }},
 banco:{fp:[-1,-12,26,13],sol:[[0,-5,24,5]],draw(x,y,v){
  if(v===1){ // virado no chão
   R('#2a2a28',x,y+1,25,1);R('#4a4038',x,y-3,24,2);R('#4a4038',x+2,y-7,2,5);R('#4a4038',x+20,y-7,2,5);
   R('#3a3a3a',x+2,y-12,2,6);R('#3a3a3a',x+20,y-12,2,6);R('#4a4038',x+4,y-1,8,1);return}
  R('#2a2a28',x,y+1,25,1);
  R('#3a3a3a',x+2,y-5,2,6);R('#3a3a3a',x+20,y-5,2,6);
  R('#4a4038',x,y-7,24,2);R('#4a4038',x+1,y-6,5,1);R('#4a4038',x+9,y-6,7,1);   // ripas faltando
  R('#4a4038',x,y-13,24,2);R('#2a2a28',x+9,y-13,6,2);R('#4a4038',x,y-10,10,2);R('#3a3a3a',x+1,y-13,2,8);R('#3a3a3a',x+21,y-13,2,8)
 }},
 caixaAreia:{fp:[0,0,34,22],sol:[[0,0,34,22]],draw(x,y){
  R('#2e2a26',x,y,34,22);R('#7c7a70',x+2,y+2,30,18);R('#66645a',x+2,y+2,30,2);
  R('#4a5a3c',x+6,y+9,1,2);R('#4a5a3c',x+7,y+8,1,3);R('#4a5a3c',x+24,y+13,1,2);R('#4a5a3c',x+27,y+12,1,3);
  R('#7a2e2e',x+13,y+8,5,4);R('#4a1c1c',x+13,y+8,5,1);R('#7a2e2e',x+19,y+11,2,2); // balde quebrado
  R('#8a8a80',x+8,y+15,3,2);R('#4a4640',x+10,y+14,1,1)
 }},
 fonte:{fp:[-19,-10,38,22],sol:[[-17,-6,34,14]],draw(x,y){
  pkDisc('#1e1e20',x,y+3,19,10);
  pkDisc('#6c6c68',x,y,18,9);pkDisc('#4a4a46',x,y,16,7);pkDisc('#2e3230',x,y,14,6);
  pkDisc('#263230',x-2,y+1,8,3);R('#34464a',x-6,y,5,1);
  R('#5a5a56',x-3,y-12,6,14);R('#4a4a46',x+1,y-12,2,14);R('#5a5a56',x-3,y-12,2,2);R('#5a5a56',x+1,y-14,2,2);R('#2e3230',x-1,y-12,2,1);
  pkLine('#2a2a28',x+9,y-6,x+5,y-2);pkLine('#2a2a28',x-12,y-4,x-8,y);
  R('#3c4a3a',x+10,y-5,3,1);R('#3c4a3a',x-14,y-2,2,1);R('#3c4a3a',x+2,y+7,3,1)
 }},
 poste:{fp:[-2,-4,6,5],sol:[[-1,-3,3,3]],draw(x,y){
  R('#1e1e22',x,y-30,3,30);pkLine('#1e1e22',x+1,y-30,x+8,y-26);pkLine('#1e1e22',x+2,y-30,x+9,y-26);
  R('#3a3a3a',x+7,y-26,4,3);R('#26262a',x+8,y-23,2,2);pkLine('#2a2a2a',x+10,y-23,x+11,y-18);R('#2a2a28',x-1,y,5,1)
 }},
 lixeira:{fp:[-2,-12,13,14],sol:[[0,-4,9,4]],draw(x,y){
  R('#2a2a28',x-1,y+1,11,1);
  R('#3a3d3a',x,y-9,9,9);R('#2c2f2c',x,y-9,1,9);R('#4a4d4a',x+1,y-8,1,7);
  R('#2a2d2a',x-1,y-11,11,2);R('#6a6a60',x+1,y-13,3,2);R('#8a7a5a',x+4,y-13,3,2);R('#4a5a44',x+6,y-12,2,1);R('#6a6a60',x+8,y-11,1,1);
  R('#6a6a60',x+11,y,2,1);R('#8a7a5a',x-3,y+1,2,1);R('#4a5a44',x+12,y+2,1,1)
 }},
 tronco:{fp:[0,-7,30,8],sol:[[0,-5,30,5]],draw(x,y){
  R('#241f1d',x,y+1,30,1);
  R('#3b3430',x+1,y-6,28,6);R('#2b2523',x+1,y-1,28,1);R('#4a4038',x+2,y-6,26,1);
  R('#4a4038',x,y-5,1,4);R('#6a5a48',x+1,y-4,1,2);R('#2b2523',x+9,y-3,5,1);R('#3c4a3a',x+16,y-6,4,1);
  pkLine('#3b3430',x+22,y-6,x+27,y-11);pkLine('#3b3430',x+25,y-6,x+30,y-8)
 }},
 placa:{fp:[-2,-14,36,16],sol:[[-1,-3,3,3],[28,-3,3,3]],draw(x,y){
  R('#2a2a28',x-1,y+1,34,1);
  R('#3a3430',x,y-14,2,14);R('#3a3430',x+29,y-11,2,11); // um poste meio torto
  R('#4a4a46',x-1,y-14,33,10);R('#3a3a38',x-1,y-14,33,1);R('#3a3a38',x-1,y-5,33,1);
  const c='#a8a8a0';pkLetra('P',x+2,y-12,c);pkLetra('A',x+6,y-12,c);pkLetra('R',x+10,y-12,c);pkLetra('E',x+22,y-12,c);
  R('#6a4430',x+14,y-12,3,1);R('#6a4430',x+25,y-8,2,2);R('#2a2a28',x+16,y-12,6,5)
 }}
};
const PKI=[
 ['placa',-372,284],['arvore',-322,262,1],['arvore',-286,252,0],['arvore',-148,264,2],['arvore',-262,346,2],
 ['caixaAreia',-372,240],['banco',-304,278,0],['banco',-226,280,1],['fonte',-256,310],
 ['escorregador',-214,264],['balanco',-370,338],['carrossel',-298,334],['gangorra',-222,336],
 ['tronco',-232,346],['poste',-188,292],['lixeira',-176,254],['lixeira',-338,288]
].filter(([k,x,y])=>{const f=PKT[k].fp;return pkLivre(x+f[0]-3,y+f[1]-3,f[2]+6,f[3]+6)});
for(const [k,x,y] of PKI)for(const r of PKT[k].sol)SC.city.sol.push([x+r[0],y+r[1],r[2],r[3]]);
for(const [k,x,y] of PKI)if(k==='placa')ovr('city',x-2,y-14,36,16,y,()=>PKT.placa.draw(x,y));
// retângulo limitado ao lote e recortado pela curva da rua (borda diagonal sem degraus)
function pkR(c,x,y,w,h,L){
  L=L||PK;const x0=Math.max(x,L.x),y0=Math.max(y,L.y),x1=Math.min(x+w,L.x+L.w),y1=Math.min(y+h,L.y+L.h);
  if(x1<=x0||y1<=y0)return;
  if(!CV.val(x0,y0)&&!CV.val(x1-1,y0)&&!CV.val(x0,y1-1)&&!CV.val(x1-1,y1-1)){R(c,x0,y0,x1-x0,y1-y0);return}
  for(let yy=y0;yy<y1;yy++){let xs=null;for(let xx=x0;xx<=x1;xx++){const lv=xx<x1&&!CV.val(xx,yy);if(lv&&xs===null)xs=xx;else if(!lv&&xs!==null){R(c,xs,yy,xx-xs,1);xs=null}}}
}
const PKC=6;
function pkChao(){
  // grade fixa ancorada no canto do lote: as manchas nunca mudam com a câmera
  const a0=Math.floor((Math.max(VX0,PK.x)-PK.x)/PKC),a1=Math.ceil((Math.min(VX1,PK.x+PK.w)-PK.x)/PKC);
  const b0=Math.floor((Math.max(VY0,PK.y)-PK.y)/PKC),b1=Math.ceil((Math.min(VY1,PK.y+PK.h)-PK.y)/PKC);
  for(let b=b0;b<b1;b++)for(let a=a0;a<a1;a++){
    const x=PK.x+a*PKC,y=PK.y+b*PKC,h=mod(a*73+b*151,23);
    g.globalAlpha=.38;pkR('#64645f',x,y,PKC,PKC);
    g.globalAlpha=.6;
    if(h<6)pkR('#5c5c56',x,y,PKC,PKC);else if(h<11)pkR('#4a4a44',x+1,y+1,5,4);else if(h===11)pkR('#6a6a64',x,y+2,PKC,3);
    g.globalAlpha=1;
    if(h===12)pkR('#2a3030',x+1,y+2,4,2);
    if(h===13){pkR('#4a4a3c',x+1,y+3,1,3);pkR('#4a4a3c',x+3,y+2,1,4);pkR('#4a4a3c',x+4,y+4,1,2)}
    if(h===14)pkR('#5a4a38',x+2,y+2,2,1);
    if(h===15)pkR('#8a8a80',x+3,y+3,2,1);
  }
  // caminhos de concreto rachado (ladrilhos fixos de 12, recortados pela curva)
  const cam=[[PK.x,290,320,12],[-262,PK.y,12,PK.h]];
  for(const [cx,cy,cw,chh] of cam)for(let y=cy;y<cy+chh;y+=12)for(let x=cx;x<cx+cw;x+=12){
    if(x+12<VX0||x>VX1||y+12<VY0||y>VY1)continue;
    pkR('#5c5c58',x,y,12,12);pkR('#4a4a46',x,y+11,12,1);pkR('#4a4a46',x+11,y,1,12);
    if(mod(x*31+y*17,5)<2)pkR('#35352f',x+2,y+1,1,8);
    if(mod(x*13+y*7,7)<2)pkR('#3c4a3a',x+8,y+3,3,1);
  }
}
function drawParque(){
  pkChao();
  const l=PKI.slice().sort((a,b)=>a[2]-b[2]);
  for(const [k,x,y,v] of l)if(x+60>=VX0&&x-60<=VX1&&y+8>=VY0&&y-40<=VY1)PKT[k].draw(x,y,v||0);
  if(mpOn()){
    const mv=mp.mov,ph=mv?Math.floor(clock*6)%2:0,x=Math.round(mp.x),y=Math.round(mp.y)-(mv?ph:0),fx=(mp.wp&&mp.wp[0]<mp.x)?-1:1;
    g.globalAlpha=.35;R('#0a0a10',x-6,y+1,12,3);g.globalAlpha=1;
    const bx=fx>0?x-8:x+4;R('#5a4a38',bx,y-12,4,7);R('#7a6a50',bx,y-12,4,1);R('#3e3226',bx+(fx>0?0:3),y-11,1,5); // saco nas costas
    person(x,y,{s:'#c9a07a',b:'#5a4a3a',h:'#3a3a40',l:'#3a3a48',fixo:1},ph);
    R('#2a3a5a',x-4,y-15,8,4);R('#3a4c70',x-4,y-15,8,1);R('#1e2a44',x-4,y-12,8,1); // gorro
    R('#a8a198',x-3,y-9,6,2);R('#d8d0c0',x-2,y-9,4,1); // barba grisalha
  }
}
// mendigo do parque: 24h por dia, a partir do segundo dia, até o fim da primeira dungeon; tem medo da casa
var mp={x:-300,y:290,wp:null,t:1,mov:false},mpFala=false;
const mpOn=()=>day()>=2&&!(NT.dun&&NT.dun.fim); // 24h na praça a partir do dia 2; some para sempre quando a primeira dungeon termina
function moveMp(dt){
  mp.mov=false;
  if(!mpOn())return;
  if(mp.t>0){mp.t-=dt;return}
  if(!mp.wp){
    for(let i=0;i<12;i++){const x=-370+Math.random()*195,y=240+Math.random()*105;if(!hit(x,y)&&CV.val(x,y)===0){mp.wp=[x,y];break}}
    if(!mp.wp){mp.t=1;return}
  }
  const dx=mp.wp[0]-mp.x,dy=mp.wp[1]-mp.y,d=Math.hypot(dx,dy);
  if(d<1.5){mp.wp=null;mp.t=1.5+Math.random()*3;return}
  const v=Math.min(d,14*dt),nx=mp.x+dx/d*v,ny=mp.y+dy/d*v;
  if(hit(nx,ny)||CV.val(nx,ny)!==0||nx>-170){mp.wp=null;mp.t=.6;return}
  mp.x=nx;mp.y=ny;mp.mov=true;
}
function mendParque(){
  if(dlg||P.dead)return;relMeet('mendigo');if(NT.zamigo===1)NT.zvisita=1;bagMode='pmend';bagOpen=true;$('bag').hidden=false;ui=true;renderMend();
}
function renderMend(){
  $('bag').innerHTML='<div class="it"><b>Mendigo</b><span>Olá! Te reconheço!</span></div>'+
   '<div class="it"><button class="b" data-j="mjob">Perguntar sobre emprego</button><button class="b" data-j="mrum">Rumores da cidade</button><button class="b" data-j="mcid">Como a cidade funciona?</button>'+(NT.olho?'<button class="b" data-j="mcasa">Sobre a casa estranha</button>':'')+'<button class="b" data-j="mbem">Você está bem?</button><button class="b" data-x="1">Fechar</button></div>';
}
function mendJob(){toggleBag();talk([['Você','Você sabe de algum emprego por aí?'],['Mendigo','Emprego? Eu... não sei, não. Faz tempo que não procuro.']])}
function mendBem(){toggleBag();talk([['Você','Você está bem?'],['Mendigo','Estou, estou sim. Hoje estou.'],['Mendigo','Mas logo, logo eu vou beber de novo. Sempre vou.']])}
function mendCid(){toggleBag();talk([['Você','Como as coisas funcionam por aqui?'],['Mendigo','No bar você descobre tudo. É só chegar e escutar.'],['Mendigo','Mas quem conhece essa cidade de verdade é o Zeca, do ferro-velho. Procura ele sempre, rapaz.']],function(){lembrar('mend5','Mendigo','O mendigo disse que o Zeca, do ferro-velho, é quem mais conhece a cidade, e que devo procurá-lo sempre.')})}
function mendRum(){
  toggleBag();
  const ja=mpFala;mpFala=true;
  if(!ja)lembrar('mend3','Mendigo','A casa do outro lado da curva fica estranha depois do anoitecer. Ele bebeu um álcool que não é pra beber, desses que nenhum bar vende, entrou lá, se perdeu no tempo, viu algo diferente, dormiu e acordou na minha casa.');
  talk([['Você','Alguma novidade pela cidade?'],['Mendigo','Aquela casa do outro lado... fica estranha depois que anoitece. Eu nem passo perto.'],['Mendigo','Um dia bebi um álcool que não é pra beber. Desses que nenhum bar vende e nenhum dono de bar serve.'],['Mendigo','Queima a garganta, o chão some e o mundo inteiro gira. Com aquilo no corpo, a coragem veio e eu entrei lá.'],['Mendigo','Me perdi no tempo. Não sei onde fui parar, só vi algo diferente... e dormi.'],['Mendigo','Quando acordei, tava na sua casa. Por isso te reconheci.'],['Mendigo','Se quer saber mais da cidade, procura o Zeca, do ferro-velho. Ninguém conhece ela como ele. Procura ele sempre.']],function(){lembrar('mend5','Mendigo','O mendigo disse que o Zeca, do ferro-velho, é quem mais conhece a cidade, e que devo procurá-lo sempre.')});
}
// conversas novas com o mendigo depois que o jogador viu os círculos
function mendCasa(){
  toggleBag();
  if(!NT.mcasa){
    NT.mcasa=1;NT.mcasaD=day();
    lembrar('mendc1','Mendigo','Nós dois entramos na casa estranha com um álcool que não é pra beber no corpo, vimos os mesmos círculos e acordamos em casa, sem a noite. Ele acha que o álcool só abriu a porta.');
    return talk([['Você','Eu entrei na casa. Vi os círculos no chão, dentro uns dos outros. Acordei na cama, já no outro dia.'],['Mendigo','Os círculos... você também viu. Pensei que fosse coisa da minha cabeça.'],['Mendigo','Eu acordei no mesmo lugar que você acordou. Ninguém me carregou. Ninguém me viu.'],['Você','Você bebeu aquele álcool que não se vende em bar antes de entrar.'],['Mendigo','Bebi. E você também, tenho certeza. Mas aquilo não é a bebida.'],['Mendigo','O álcool só abriu a porta. A porta já estava lá.'],['Mendigo','Deixa eu pensar. Esse desenho eu já vi em algum lugar. Volta aqui outro dia.']]);
  }
  if(NT.mcasa===1&&day()<=NT.mcasaD)return talk([['Mendigo','Ainda estou lembrando. Quando a cabeça está limpa, as coisas voltam. Volta amanhã.']]);
  if(NT.mcasa===1){
    NT.mcasa=2;
    lembrar('mendc2','Mendigo','O mendigo lembrou: o desenho dos círculos está no tapete de um prédio branco e dourado, onde ele pedia esmola antes de ser expulso. A Torre Ônix. Quem fez a casa estranha parece ter ligação com a torre.');
    return talk([['Mendigo','Lembrei! Aquele olho eu vi num tapete. Num prédio branco, cheio de ouro, onde me expulsavam toda vez.'],['Você','A Torre Ônix.'],['Mendigo','Esse. Dentro tem uma moça que sorri demais. Eu nunca consegui olhar nos olhos dela.'],['Mendigo','Quem fez aquela casa e quem fez aquela torre sabem uma coisa que a gente não sabe.'],['Mendigo','Eu não entro mais em lugar nenhum. Mas você parece alguém que vai.']]);
  }
  talk([['Mendigo','Eu não paro de pensar naqueles círculos. Se for atrás, vai com a cabeça limpa. Eu fui sem estar.']]);
}
// ---------- Beco escuro entre os dois prédios (liga a Rua 1 ao parque) ----------
function drawBeco(){
  const X=-238,Y=146,W=24,H=86;
  // piso: asfalto velho com remendos e rachaduras
  R('#34353d',X,Y,W,H);
  for(let y=Y;y<Y+H;y+=6)for(let x=X+3;x<X+W-3;x+=6){const h=mod(x*29+y*47,11);if(h<3)R('#3d3e47',x,y,6,6);else if(h<5)R('#2c2d34',x+1,y+1,4,4)}
  R('#46474f',X+10,Y,4,H);R('#3d3e47',X+11,Y,2,H);                         // trilha gasta no meio
  for(let y=Y+10;y<Y+H-4;y+=17){R('#26272e',X+4+mod(y*5,10),y,5,1);R('#26272e',X+7+mod(y*3,8),y+1,1,3)}   // rachaduras
  // rampa de meio-fio na entrada (Rua 1) e transição para o parque
  R('#6f6c66',X,Y,W,3);R('#55534f',X,Y+3,W,2);R('#45444a',X,Y+5,W,1);
  R('#4a4a44',X,Y+H-5,W,5);R('#3f3f3b',X,Y+H-3,W,3);
  // paredes: tijolo escuro, canos e sujeira
  for(const wx of [X,X+W-3]){
    R('#1a1b22',wx,Y,3,H);R(wx===X?'#252630':'#14151b',wx===X?wx+2:wx,Y,1,H);
    for(let y=Y+4;y<Y+H;y+=5)R('#10111a',wx,y,3,1);
  }
  R('#3a3d42',X+1,Y+6,2,H-12);R('#4a4d52',X+1,Y+6,1,H-12);R('#2a2c31',X+1,Y+30,2,2);R('#2a2c31',X+1,Y+58,2,2);   // cano na parede esquerda
  R('#2e3330',X+W-3,Y+20,3,26);R('#3a403c',X+W-3,Y+20,1,26);R('#4a2e2a',X+W-2,Y+24,1,3);                          // cano e ferrugem na direita
  // lixo e coisas encostadas na parede
  R('#2a3a2e',X+3,Y+44,7,6);R('#3a4c3c',X+3,Y+44,7,2);R('#24302a',X+5,Y+49,5,2);                                    // sacos
  R('#4a3a2c',X+W-9,Y+66,6,5);R('#5a4a38',X+W-9,Y+66,6,1);R('#3a2c20',X+W-9,Y+70,6,1);                              // caixote
  R('#7a7a74',X+7,Y+36,3,1);R('#6a5a3a',X+14,Y+52,2,1);R('#8a8a84',X+10,Y+74,2,1);
  // poça e pichação apagada
  pkDisc('#22282c',X+14,Y+60,4,2);R('#32403e',X+12,Y+60,3,1);
  g.globalAlpha=.5;R('#6a2a3a',X+W-3,Y+10,3,1);R('#6a2a3a',X+W-3,Y+12,3,1);R('#2a4a5a',X+W-3,Y+14,3,1);g.globalAlpha=1;
  // luminária velha na parede (quase apagada)
  R('#2a2a30',X+W-5,Y+36,2,5);R('#7a6a30',X+W-6,Y+38,2,2);
  g.globalAlpha=.1;R('#ffe9a0',X+W-14,Y+30,12,16);g.globalAlpha=1;
}
// ---------- Cabana velha e jardim cinzento (lote a leste da curva, o "vazio 2") ----------
const CB={x:-165,y:322,w:167,h:123};
const CAB={x:-66,y:332};
const luzNoite=()=>{const d=daylight();return Math.max(0,Math.min(1,(.42-d)/.25))};
const CBT={
 casa:{fp:[-3,8,66,44],sol:[[-3,CAB.y+8-CAB.y,66,38]],draw(X,Y){
  const k=luzNoite(),flick=(Math.sin(t*7)+Math.sin(t*13.3))>1.5?.8:1;
  // sombra no chão
  g.globalAlpha=.35;R('#000',X-2,Y+46,64,6);g.globalAlpha=1;
  // paredes de tora
  for(let j=0;j<6;j++){const yy=Y+24+j*4;R(j%2?'#4a3220':'#5a3e28',X+2,yy,56,4);R('#241810',X+2,yy+3,56,1);
    R('#6e4e34',X+(j%2?1:0),yy,3,4);R('#6e4e34',X+57-(j%2?0:1),yy,3,4);R('#3a281a',X+(j%2?2:1),yy+1,1,2);R('#3a281a',X+58-(j%2?1:2),yy+1,1,2)}
  R('#2a1c12',X+2,Y+24,56,1);
  // tábuas soltas e rachaduras
  pkLine('#1a120b',X+11,Y+47,X+14,Y+42);R('#241810',X+48,Y+35,1,5);R('#6a5a44',X+2,Y+38,6,2);
  // janelas (uma tapada com tábuas, outra com luz)
  const jan=(wx,wy,lit,tapada)=>{
    R('#1a120b',wx-1,wy-1,14,12);
    if(lit&&k>0){R(flick<1?'#c88a3c':'#e8a850',wx,wy,12,10);g.globalAlpha=.25*k;R('#ffb060',wx-5,wy-4,22,18);g.globalAlpha=1}else R('#0c0b10',wx,wy,12,10);
    if(lit&&k>0){R('#7a4a1c',wx+5,wy,1,10);R('#7a4a1c',wx,wy+4,12,1)}else{R('#241f2a',wx+5,wy,1,10);R('#241f2a',wx,wy+4,12,1)}
    if(tapada){pkLine('#6a5a44',wx-2,wy+9,wx+13,wy+1);pkLine('#5a4a36',wx-2,wy+10,wx+13,wy+2);pkLine('#6a5a44',wx-2,wy+2,wx+13,wy+8);R('#9a9a90',wx+3,wy+3,1,1);R('#9a9a90',wx+9,wy+6,1,1)}
  };
  jan(X+8,Y+29,false,true);
  jan(X+40,Y+29,true,false);
  // cortina rasgada + vulto na janela iluminada
  R('#5a2a2a',X+40,Y+29,3,8);R('#4a2222',X+41,Y+36,1,3);R('#5a2a2a',X+49,Y+29,3,5);
  if(k>.5&&mod(t*.31,1)<.1){R('#07050a',X+43,Y+31,5,9);R('#07050a',X+44,Y+30,3,2);R('#f0ece0',X+44,Y+32,1,1);R('#f0ece0',X+46,Y+32,1,1)}
  // porta entreaberta
  R('#1a120b',X+24,Y+29,13,17);R('#3a2616',X+25,Y+30,11,16);R('#2a1c10',X+30,Y+30,1,16);R('#2a1c10',X+25,Y+37,11,1);
  R('#8a7a46',X+34,Y+38,1,2);R('#3a3a3a',X+25,Y+32,3,1);R('#3a3a3a',X+25,Y+42,3,1);
  if(k>0){g.globalAlpha=k*flick;R('#ff9a3a',X+25,Y+30,2,16);g.globalAlpha=.2*k;R('#ff9a3a',X+22,Y+44,18,6);g.globalAlpha=1}
  // varanda
  R('#2e2218',X+12,Y+46,36,6);R('#4a3822',X+12,Y+46,36,2);R('#241810',X+12,Y+51,36,1);
  for(let i=0;i<5;i++)R('#241810',X+17+i*7,Y+46,1,5);
  R('#4a3220',X+13,Y+28,3,20);R('#4a3220',X+44,Y+28,3,20);R('#2e2014',X+15,Y+28,1,20);R('#2e2014',X+46,Y+28,1,20);
  R('#2f2820',X+10,Y+26,40,3);R('#241f1a',X+10,Y+28,40,1);
  R('#3a281a',X+14,Y+40,10,1);R('#3a281a',X+36,Y+40,8,1);R('#3a281a',X+14,Y+44,3,1);                        // guarda-corpo quebrado
  R('#4a3a28',X+22,Y+52,16,2);R('#3a2c1f',X+24,Y+54,12,2);                                                  // degraus
  // cadeira de balanço balançando
  const sw=Math.round(Math.sin(t*1.4)*1.4);
  R('#3a2a1c',X+17+sw,Y+37,1,9);R('#3a2a1c',X+22,Y+40,1,6);R('#3a2a1c',X+17+sw,Y+40,6,1);R('#241810',X+16+sw,Y+46,8,1);R('#3a2a1c',X+17,Y+35+Math.abs(sw),1,3);
  // lampião pendurado, balançando e piscando
  const lw=Math.round(Math.sin(t*1.9+1)*1);
  R('#2a2a28',X+41,Y+28,1,6);R('#3a3a38',X+39+lw,Y+34,5,1);R('#3a3a38',X+39+lw,Y+39,5,1);
  if(k>0){R(flick<1?'#c8923c':'#ffcf70',X+40+lw,Y+35,3,4);g.globalAlpha=.3*k*flick;R('#ffb060',X+33+lw,Y+30,18,18);g.globalAlpha=1}else R('#2a2418',X+40+lw,Y+35,3,4);
  // telhado: telhas escuras, musgo, buracos e viga exposta
  for(let ry=0;ry<24;ry+=3){R(ry%6?'#464c44':'#3a403a',X-3,Y+ry,66,3);R('#1a1e1a',X-3,Y+ry+2,66,1);
    for(let sx=X-3+(ry%6?4:0);sx<X+63;sx+=8){R('#2a2e2a',sx,Y+ry,1,2);R('#525a4e',sx+2,Y+ry,3,1)}}
  R('#5e685a',X-3,Y,66,2);R('#242824',X-3,Y+2,66,1);
  R('#3c4a2a',X+4,Y+6,10,3);R('#4a5a34',X+6,Y+6,4,1);R('#3c4a2a',X+30,Y+14,12,3);R('#2c3a20',X+50,Y+3,8,2);R('#3c4a2a',X+14,Y+18,6,2);
  R('#0e0b08',X+16,Y+9,9,5);R('#5a3e28',X+17,Y+9,1,5);R('#5a3e28',X+22,Y+9,1,5);R('#0e0b08',X+52,Y+15,6,4);R('#5a3e28',X+54,Y+15,1,4);
  R('#2a2e2a',X-4,Y+22,68,2);R('#00000066',X-3,Y+24,66,3);R('#0000003a',X-3,Y+27,66,2);
  // chaminé torta + fumaça à noite
  R('#4a4540',X+44,Y-12,9,16);R('#5a554e',X+44,Y-12,3,16);R('#3a3632',X+51,Y-12,2,16);R('#2a2622',X+43,Y-14,11,3);R('#4a4540',X+46,Y-16,5,2);
  R('#2a2622',X+46,Y-8,2,2);R('#2a2622',X+49,Y-4,3,2);
  if(k>0)for(let i=0;i<4;i++){const ph=mod(t*.45+i*.25,1);g.globalAlpha=(1-ph)*.4*k;const sz=3+Math.round(ph*4);R('#8c8c94',X+47+Math.round(Math.sin(t*1.2+i*1.7)*3+ph*6),Y-18-Math.round(ph*26),sz,sz);g.globalAlpha=1}
  // corvo na cumeeira e luz fraca no sótão
  R('#1a1a1c',X+6,Y-3,5,3);R('#1a1a1c',X+10,Y-4,2,2);R('#8a7a30',X+12,Y-4,1,1);R('#1a1a1c',X+4,Y-2,2,1);
  if(k>0){R('#b8d080',X+28,Y+10,4,4);g.globalAlpha=.25*k;R('#b8d080',X+25,Y+7,10,10);g.globalAlpha=1}else R('#0c0b10',X+28,Y+10,4,4);
  R('#2a1c12',X+27,Y+9,6,1);R('#2a1c12',X+27,Y+14,6,1)
 }},
 espantalho:{fp:[-4,-4,9,5],sol:[],draw(x,y){
  R('#241f1d',x-4,y,9,1);
  R('#4a3a28',x,y-22,2,22);R('#4a3a28',x-9,y-17,20,2);R('#3a2c1e',x-9,y-16,20,1);
  R('#6a5a44',x-4,y-16,10,9);R('#5a4a36',x-4,y-9,10,3);R('#4a3c2c',x-2,y-13,1,3);          // camisa esfarrapada
  R('#5a4a36',x-9,y-15,3,5);R('#5a4a36',x+7,y-15,3,6);R('#6a5a44',x-9,y-11,1,2);
  R('#7a6e58',x-3,y-24,8,8);R('#5a5040',x-3,y-24,8,2);R('#1a1410',x-1,y-21,2,2);R('#1a1410',x+3,y-21,2,2);R('#1a1410',x,y-18,5,1);   // rosto de saco
  R('#3a2c1e',x-5,y-26,12,2);R('#3a2c1e',x-2,y-30,6,4);                                                                                   // chapéu
  R('#1a1a1c',x+8,y-20,4,3);R('#1a1a1c',x+11,y-21,2,2);R('#1a1a1c',x+7,y-19,1,1)                                                          // corvo no braço
 }},
 canteiro:{fp:[0,0,30,14],sol:[],draw(x,y){
  R('#3a2e24',x,y,30,13);R('#2c241c',x+1,y+1,28,11);R('#4a3c2e',x,y,30,1);R('#4a3c2e',x,y+12,30,1);
  for(let i=0;i<9;i++){const sx=x+3+i*3,h=3+mod(i*7+x,5);R('#5a5a48',sx,y+10-h,1,h);if(i%3===0){R('#6a6a58',sx-1,y+10-h,3,1);R('#5a4a3a',sx,y+9-h,1,1)}if(i%4===1)R('#4a4a3a',sx+1,y+8-h,1,2)}
  R('#3c4a2a',x+4,y+10,3,1);R('#3c4a2a',x+20,y+9,2,1)
 }},
 poco:{fp:[-9,-8,18,10],sol:[[-6,-4,12,4]],draw(x,y){
  R('#1e1e20',x-9,y+1,18,2);
  R('#5a5650',x-8,y-6,16,8);R('#6a665e',x-8,y-6,16,2);R('#4a4640',x-8,y,16,2);R('#2a2824',x-6,y-5,12,3);R('#0a0a0c',x-5,y-4,10,2);
  R('#3a3a38',x-6,y-6,1,2);R('#4a4640',x+2,y-3,1,3);R('#3c4a3a',x+5,y-1,3,1);
  R('#4a3a28',x-8,y-16,2,10);R('#4a3a28',x+6,y-16,2,10);R('#3a2c1e',x-9,y-17,18,2);pkLine('#3a2c1e',x-9,y-17,x-3,y-20);   // armação do telhadinho caído
  R('#6a5a44',x-2,y-15,1,8);R('#3a3a38',x-3,y-8,3,2)
 }},
 toco:{fp:[-8,-6,16,8],sol:[[-4,-3,8,3]],draw(x,y){
  R('#1e1a18',x-6,y+1,13,1);
  R('#4a3a2c',x-5,y-6,10,7);R('#6a5a46',x-5,y-8,10,3);R('#5a4a38',x-3,y-7,6,1);R('#3a2c20',x-5,y-2,10,1);
  pkLine('#6a6a68',x+2,y-14,x+3,y-5);R('#6a6a68',x-1,y-15,6,3);R('#4a4a48',x-1,y-12,6,1);R('#3a2616',x+2,y-12,1,6)   // machado cravado
 }},
 lenha:{fp:[0,-8,12,9],sol:[],draw(x,y){
  R('#1e1a18',x,y+1,12,1);
  for(let j=0;j<3;j++)for(let i=0;i<3;i++){R('#4a3220',x+i*4,y-3-j*3,4,3);R('#6a4a30',x+i*4+1,y-3-j*3,2,2)}
  R('#4a3220',x+2,y-12,4,3);R('#2a1c12',x,y-1,12,1)
 }},
 caixaCorreio:{fp:[-2,-12,7,13],sol:[],draw(x,y){
  R('#3a2c1e',x,y-10,2,10);R('#6a3a2a',x-3,y-14,8,5);R('#4a2a20',x-3,y-10,8,1);R('#8a8a84',x+3,y-13,1,3);R('#6a3a2a',x+4,y-9,1,3);R('#2a2a28',x-1,y,5,1)
 }},
 cerca40:{fp:[0,-8,40,9],sol:[],draw(x,y){
  R('#1e1a18',x,y+1,40,1);R('#4a4640',x,y-6,40,1);R('#4a4640',x,y-3,40,1);
  for(let i=0;i<10;i++){const px=x+i*4,hh=mod(i*5+x,3)===0?3:8,ty=y-hh;if(mod(i*7+x,9)===4)continue;R('#7a7a74',px,ty,3,hh);R('#5a5a54',px+2,ty,1,hh);R('#8a8a84',px,ty,3,1);if(hh<8)R('#4a4640',px,ty-1,2,1)}
 }},
 cerca20:{fp:[0,-8,20,9],sol:[],draw(x,y){
  R('#1e1a18',x,y+1,20,1);R('#4a4640',x,y-6,20,1);R('#4a4640',x,y-3,20,1);
  for(let i=0;i<5;i++){const px=x+i*4,hh=i===2?4:8,ty=y-hh;R('#7a7a74',px,ty,3,hh);R('#5a5a54',px+2,ty,1,hh);R('#8a8a84',px,ty,3,1)}
 }},
 portao:{fp:[-1,-12,14,13],sol:[],draw(x,y){
  R('#1e1a18',x-1,y+1,14,1);
  R('#5a5650',x,y-12,2,12);R('#5a5650',x+10,y-12,2,12);R('#6a665e',x,y-13,2,1);R('#6a665e',x+10,y-13,2,1);
  pkLine('#7a7a74',x+2,y-10,x+8,y-2);pkLine('#6a6a64',x+2,y-9,x+8,y-1);pkLine('#7a7a74',x+2,y-3,x+8,y-9);R('#4a4640',x+2,y-6,6,1);R('#8a7a46',x+9,y-6,1,2)
 }},
 girassol:{fp:[-3,-16,7,17],sol:[],draw(x,y){
  R('#1e1a18',x-2,y+1,5,1);R('#4a4a3a',x,y-14,1,14);R('#3a3a2c',x+1,y-14,1,14);R('#4a4a3a',x-2,y-8,2,1);R('#3a3a2c',x+1,y-5,2,1);
  R('#2a2418',x-2,y-17,5,4);R('#4a3c20',x-3,y-16,7,2);R('#5a5a48',x-3,y-19,2,2);R('#5a5a48',x+3,y-18,2,2);R('#3a3a2c',x-1,y-18,3,1)
 }}
};
const CBI=[
 ['casa',CAB.x,CAB.y],
 ['espantalho',-96,432],['canteiro',-112,408],['canteiro',-72,414],['poco',-18,434],['toco',-122,424],['lenha',-76,386],['caixaCorreio',-134,432],
 ['cerca40',-118,400],['cerca40',-78,400],['portao',-38,402],['cerca20',-24,400],
 ['girassol',-9,418],['girassol',-15,428],['girassol',-7,437],['girassol',-66,440],
 ['arvore',-142,438,2],['arvore',-52,438,0],['arvore',-90,372,0]
].filter(([k,x,y])=>{const f=CBT[k]?CBT[k].fp:PKT[k].fp;return k==='casa'||pkLivre(x+f[0]-2,y+f[1]-2,f[2]+4,f[3]+4,CB)});
for(const [k,x,y] of CBI){const T0=CBT[k]||PKT[k];for(const r of T0.sol)SC.city.sol.push([x+r[0],y+r[1],r[2],r[3]])}
function cbChao(){
  const L=CB,a0=Math.floor((Math.max(VX0,L.x)-L.x)/PKC),a1=Math.ceil((Math.min(VX1,L.x+L.w)-L.x)/PKC);
  const b0=Math.floor((Math.max(VY0,L.y)-L.y)/PKC),b1=Math.ceil((Math.min(VY1,L.y+L.h)-L.y)/PKC);
  for(let b=b0;b<b1;b++)for(let a=a0;a<a1;a++){
    const x=L.x+a*PKC,y=L.y+b*PKC,h=mod(a*71+b*157,23);
    g.globalAlpha=.4;pkR('#5e5e5a',x,y,PKC,PKC,L);
    g.globalAlpha=.55;
    if(h<5)pkR('#55554f',x,y,PKC,PKC,L);else if(h<10)pkR('#42423d',x+1,y+1,5,4,L);else if(h===10)pkR('#33382f',x,y+1,PKC,4,L);
    g.globalAlpha=1;
    if(h===11)pkR('#2a3030',x+1,y+2,4,2,L);
    if(h===12){pkR('#4a4a3c',x+1,y+3,1,3,L);pkR('#4a4a3c',x+3,y+2,1,4,L)}
    if(h===13)pkR('#5a4a38',x+2,y+2,2,1,L);
    if(h===14)pkR('#8a8a80',x+3,y+3,2,1,L);
  }
  // trilha de pedras soltas até a varanda
  const pts=[[-36,392],[-34,402],[-38,412],[-35,422],[-39,432],[-36,441],[-46,441],[-58,440]];
  for(const [px,py] of pts){if(px+8<VX0||px>VX1||py+6<VY0||py>VY1)continue;pkR('#6a6a66',px,py,8,5,L);pkR('#4a4a46',px,py+4,8,1,L);pkR('#7a7a76',px+1,py,5,1,L)}
}
function drawCabana(){
  cbChao();
  const l=CBI.slice().sort((a,b)=>a[2]-b[2]);
  for(const [k,x,y,v] of l)if(x+80>=VX0&&x-80<=VX1&&y+64>=VY0&&y-20<=VY1)(CBT[k]||PKT[k]).draw(x,y,v||0);
}
// ---------- SEINAO: escola de ofícios. Diploma = inscrição + 3 aulas (uma por dia, 13h-15h) ----------
const SEI={preco:3000,aulas:3,ini:13,fim:15,torporMax:80};
const seiBebado=()=>P.L>SEI.torporMax; // (igreja e outros ainda usam; o SEINAO não barra mais ninguém por bebida)
var sei={pago:false,aulas:0,ultimoDia:0};
var sei2={pago:false,aulas:0,ultimoDia:0}; // segundo curso: Iniciação Musical
// os dois cursos têm as mesmas regras (inscrição adiantada, uma aula por dia, 13h-15h) e dão diplomas diferentes
const CURSOS={
  1:{nome:'Ofícios da Construção',curto:'Ofícios',preco:3000,aulas:3,flag:'diploma',st:()=>sei},
  2:{nome:'Iniciação Musical',curto:'Música',preco:4000,aulas:4,flag:'diplomaMus',st:()=>(sei2=sei2&&typeof sei2==='object'?sei2:{pago:false,aulas:0,ultimoDia:0})}
};
const seiTem=n=>!!docs[CURSOS[n].flag];
function seinaoFala(){
  if(dlg||P.dead)return;relMeet('seinao');bagMode='sei';bagOpen=true;$('bag').hidden=false;ui=true;renderSei();
}
function renderSei(){
  let b='';const pend=n=>!seiTem(n)&&!CURSOS[n].st().pago;
  [1,2].forEach(n=>{if(pend(n))b+='<button class="b" data-j="'+(n===1?'sinsc':'sinsm')+'">Inscrição '+CURSOS[n].curto+' ('+fm(CURSOS[n].preco)+')</button>'});
  b+='<button class="b" data-j="sinfo">Perguntar sobre os diplomas</button>';
  let t;
  if(pend(1)&&pend(2))t='Bem-vindo ao SEINAO. Temos dois cursos: '+CURSOS[1].nome+' ('+fm(CURSOS[1].preco)+') e '+CURSOS[2].nome+' ('+fm(CURSOS[2].preco)+'). Pagamento adiantado.';
  else if(seiTem(1)&&seiTem(2))t='Seus dois diplomas já estão registrados. Precisa de mais alguma coisa?';
  else if(pend(1)||pend(2))t='Sua inscrição está paga. A porta das salas está liberada. Quer se inscrever no curso de '+CURSOS[pend(1)?1:2].nome+' também?';
  else t='Sua inscrição está paga. A porta das salas está liberada.';
  $('bag').innerHTML='<div class="it"><b>Recepcionista</b><span>'+t+'</span><span>'+fm(money)+'</span></div><div class="it">'+b+'<button class="b" data-x="1">Sair</button></div>';
}
function seiInfo(){
  toggleBag();
  if(seiTem(1)&&seiTem(2))return talk([['Você','Sobre os meus diplomas...'],['Recepcionista','Os dois estão registrados no seu nome. Pode mostrar onde pedirem.']]);
  lembrar('sei1','Recepcionista do SEINAO','O SEINAO tem dois cursos: Ofícios da Construção (R$ 30,00, 3 aulas) e Iniciação Musical (R$ 40,00, 4 aulas). Uma aula por dia, entre 13h e 15h, em qualquer dia depois de pagar. Cada curso dá um diploma diferente.');
  talk([['Você','Como faço para conseguir um diploma?'],['Recepcionista','O SEINAO tem dois cursos, e cada um dá um diploma diferente.'],['Recepcionista',CURSOS[1].nome+': inscrição de '+fm(CURSOS[1].preco)+' e '+CURSOS[1].aulas+' aulas.'],['Recepcionista',CURSOS[2].nome+': inscrição de '+fm(CURSOS[2].preco)+' e '+CURSOS[2].aulas+' aulas.'],['Recepcionista','Pagou, a sala de estudos é liberada. As aulas são uma por dia, entre '+SEI.ini+'h e '+SEI.fim+'h, nos dias que quiser, sem prazo.'],['Recepcionista','Compareceu a todas, o diploma sai na hora. Quer se inscrever?']]);
}
function seiInscrever(n){
  n=n||1;const C=CURSOS[n],st=C.st();toggleBag();
  if(seiTem(n)||st.pago)return;
  if(money<C.preco)return talk([['Você','Quero me inscrever em '+C.nome+'.'],['Recepcionista','A inscrição custa '+fm(C.preco)+', pagamento adiantado.'],['Você','Não tenho isso agora.']]);
  money-=C.preco;st.pago=true;
  lembrar('sei2'+(n===2?'m':''),'Recepcionista do SEINAO','Já estou inscrito em '+C.nome+'. A porta das salas está liberada: preciso assistir a '+C.aulas+' aulas, uma por dia, entre 13h e 15h, nos dias que eu quiser.');
  talk([['Você','Quero me inscrever em '+C.nome+'.'],['Recepcionista','Inscrição confirmada. A porta das salas está liberada: venha às aulas entre '+SEI.ini+'h e '+SEI.fim+'h, uma por dia, nos dias que quiser.']]);
}
function seiPorta(){
  const ativos=[1,2].filter(n=>!seiTem(n)&&CURSOS[n].st().pago);
  if(!ativos.length){
    if(seiTem(1)||seiTem(2))return say('Não tenho nenhuma aula pendente. Para outro diploma, preciso me inscrever na recepção.',4);
    return say('A porta das salas está trancada. Só abre depois da inscrição, na recepção.',4);
  }
  if(ativos.length===1)return seiAula(ativos[0]);
  bagMode='sei';bagOpen=true;$('bag').hidden=false;ui=true;
  $('bag').innerHTML='<div class="it"><b>Salas</b><span>Qual aula assistir hoje?</span></div><div class="it">'+ativos.map(n=>'<button class="b" data-j="saula" data-k="'+n+'">'+CURSOS[n].nome+' ('+CURSOS[n].st().aulas+'/'+CURSOS[n].aulas+')</button>').join('')+'<button class="b" data-x="1">Sair</button></div>';
}
function seiAula(n){
  n=n||1;const C=CURSOS[n],st=C.st();
  if(bagOpen)toggleBag();
  const h=hora();
  if(sei.ultimoDia===day()||CURSOS[2].st().ultimoDia===day())return say('Já assisti à aula de hoje. Volto amanhã, entre '+SEI.ini+'h e '+SEI.fim+'h.',4);
  if(!(h>=SEI.ini&&h<SEI.fim))return say(h<SEI.ini?'A aula de hoje só começa às '+SEI.ini+'h.':'A aula de hoje já acabou. Volto amanhã, entre '+SEI.ini+'h e '+SEI.fim+'h.',4);
  aulaCena(()=>{
    // a aula dura até o fim do horário: o tempo passa e as barras gastam normalmente
    const seg=Math.round((SEI.fim-hora())*PERIOD/12);
    for(let i=0;i<seg;i++){P.L=Math.max(0,P.L-PACE.L*suave());P.F=Math.max(0,P.F-(P.L<=0?PACE.F0:P.L>35?PACE.Fn:PACE.Fh));clock+=1}
    st.aulas++;st.ultimoDia=day();
    go('seinao',34,114);
    if(st.aulas>=C.aulas){
      docs[C.flag]=true;lembrar('sei3'+(n===2?'m':''),'Recepcionista do SEINAO','Tenho o diploma de '+C.nome+' do SEINAO.'+(n===1?' Alguns lugares da cidade podem aceitar.':''));
      return talk([['Recepcionista','Aula '+st.aulas+' de '+C.aulas+' concluída.'],['Recepcionista','Parabéns! Você completou o curso de '+C.nome+'. Aqui está o seu diploma.'],['Você',n===2?'Um diploma de música... com meu nome.':'Um diploma de verdade... com meu nome.']]);
    }
    say('Aula '+st.aulas+' de '+C.aulas+' ('+C.nome+') concluída. Posso voltar em qualquer dia, entre '+SEI.ini+'h e '+SEI.fim+'h.',6);
  });
}
function drawSeinaoFachada(){
  const x=96,y=508,w=110,h=97;
  bld(x,y,w,h,'#3e5878',23);
  // porta e placa
  R('#2a2d33',141,585,20,20);R('#7a8a9a',143,587,16,18);R('#9ac0d0',145,589,5,8);R('#9ac0d0',152,589,5,8);R('#2a2d33',151,587,1,18);R('#b89a52',149,597,2,2);
  R('#e8e0d0',138,603,26,2);R('#6f6c66',138,605,26,1);
  R('#1b1d26',120,571,62,11);R('#e8c14a',121,572,60,9);R('#1b1d26',122,573,58,7);
  g.font='8px Pixelify Sans,monospace';g.fillStyle='#e8c14a';g.fillText('SEINAO',134,580,38);
  R('#a8323e',120,567,62,3);
}
function drawSeinao(){
  // piso de linóleo com desgaste e trilha até o balcão
  for(let y=32;y<176;y+=16)for(let x=0;x<240;x+=16){const q=mod(x*7+y*11,9);R((x+y)/16%2?'#8a9096':'#969ca2',x,y,16,16);R('#7e848a',x,y+15,16,1);R('#7e848a',x+15,y,1,16);if(q===0)R('#7a8086',x+4,y+6,5,1);if(q===3)R('#a4aab0',x+2,y+2,6,1);if(q===6)R('#6e747a',x+9,y+10,2,2)}
  g.globalAlpha=.18;R('#c4cad0',112,80,32,96);R('#c4cad0',100,76,56,10);g.globalAlpha=1;
  // parede: tinta institucional, meia-parede e rodapé
  R('#3e5878',0,0,240,36);R('#4a6684',0,3,240,20);R('#34506e',0,23,240,11);R('#5a7896',0,23,240,1);R('#8aa0b8',0,0,240,3);R('#26364a',0,34,240,2);
  g.globalAlpha=.2;R('#2a3a2e',58,24,16,10);R('#2a3a2e',228,0,12,14);g.globalAlpha=1;
  // luminárias fluorescentes (uma piscando)
  const pisca=mod(Math.floor(t*7),23)<2;
  for(const lx of [30,104,178]){R('#5a6a7a',lx,0,32,3);R(lx===178&&pisca?'#8a9aa8':'#eef6fa',lx+2,1,28,1)}
  g.globalAlpha=.06;for(const lx of [30,104,178])if(!(lx===178&&pisca))R('#e0f0ff',lx-10,36,52,140);g.globalAlpha=1;
  // letreiro
  R('#0e1018',83,7,74,18);R('#1b1d26',84,8,72,16);R('#e8c14a',85,9,70,14);R('#1b1d26',86,10,68,12);g.font='9px Pixelify Sans,monospace';g.fillStyle='#e8c14a';g.fillText('SEINAO',104,20,36);
  // mural de cortiça com avisos
  R('#3a2a1a',15,7,42,24);R('#5a4128',16,8,40,22);R('#8a6a44',17,9,38,20);
  for(let i=0;i<14;i++)R('#7a5a3a',18+mod(i*11,34),10+mod(i*7,17),1,1);
  R('#d9cfc0',20,12,12,8);R('#3a3a40',21,14,9,1);R('#3a3a40',21,16,7,1);R('#e8c14a',34,12,10,8);R('#a8323e',35,14,8,2);R('#9ac0d0',20,22,8,6);R('#d9cfc0',46,12,6,14);R('#3a3a40',47,15,4,1);R('#3a3a40',47,18,3,1);R('#e8e0d0',36,22,8,6);
  R('#c04a4a',25,11,1,1);R('#3a8a4a',38,11,1,1);R('#c04a4a',48,11,1,1);R('#3a5a8a',23,21,1,1);
  // cartaz de matrículas
  R('#2a3a52',171,7,52,24);R('#d9cfc0',172,8,50,22);R('#3a5a8a',172,8,50,4);R('#e8e0d0',174,9,20,1);
  R('#3a5a8a',176,14,42,1);R('#3a5a8a',176,18,34,1);R('#3a5a8a',176,22,40,1);R('#a8323e',176,26,16,2);R('#e8c14a',206,24,12,4);
  R('#c8c0b0',218,8,4,4);R('#a8a296',218,11,4,1);
  // armário de arquivo e lixeira atrás do balcão; bebedouro na parede
  R('#4a5260',66,38,16,18);R('#6a7280',66,38,16,1);for(const y of [42,48])R('#3a4250',67,y,14,1);R('#b8bec6',72,44,4,1);R('#b8bec6',72,50,4,1);
  R('#2a2d33',160,46,8,10);R('#4a4e56',160,46,8,2);R('#d9cfc0',161,44,3,2);
  R('#0000002a',212,54,14,2);R('#b8bec6',213,40,12,15);R('#d8dee4',213,40,12,2);R('#8a9096',223,40,2,15);R('#6a8aa0',215,43,8,4);R('#3a6a9a',218,44,2,2);R('#5a5e66',216,49,6,4);R('#9ac0d0',216,36,6,4);R('#c4dceb',217,36,2,4);
  // balcão da recepção: tampo, painéis, computador e papéis
  R('#0000002a',62,76,116,3);R('#3a2a1a',61,57,118,20);R('#5a4128',62,58,116,18);R('#7a5a3a',62,58,116,4);R('#8a6a44',62,58,116,1);R('#4a3220',62,66,116,10);
  for(let x=66;x<176;x+=22){R('#3e2c1a',x,67,18,8);R('#5a4128',x,67,18,1)}
  R('#e8e0d0',86,51,16,7);R('#d9cfc0',88,52,14,6);R('#c8c0b0',89,53,12,1);R('#3a3a40',90,55,8,1);R('#3a5a8a',99,52,1,5);R('#a8323e',103,55,4,3);
  R('#d8d0c0',138,51,14,8);R('#6c6670',140,52,10,6);R('#3a5a6a',141,53,8,4);R('#7ac0a0',142,54,4,1);R('#c8c0b0',143,58,4,1);R('#d8d0c0',128,56,10,2);R('#c8b070',156,55,3,3);
  person(120,56,{h:'#2a1e14',s:'#c9a07a',b:'#3a5a8a',l:'#2a2f3a'});R('#e8e0d0',122,50,3,2);
  // porta das salas: batente, porta com visor e luz de liberação
  R('#2a2d33',13,61,38,30);R('#4a4f55',14,62,36,28);R('#6f757c',14,62,36,3);R('#2a2d33',20,66,24,24);R('#9aa0a6',22,68,20,22);R('#b0b6bc',22,68,20,1);R('#7a8086',41,68,1,22);
  R('#4a6a7a',26,70,10,6);R('#6a8aa0',27,71,4,2);R('#7a8086',24,80,16,1);R('#b89a52',38,78,2,2);
  g.fillStyle='#e8e0d0';g.fillText('SALAS',18,98,32);
  if(sei.pago||(sei2&&sei2.pago)){R('#3fbf6a',40,68,6,6);R('#1b1d26',41,76,4,1);g.globalAlpha=.2;R('#3fbf6a',37,65,12,12);g.globalAlpha=1}else{R('#a8323e',40,68,6,6);R('#e8e0d0',41,70,4,2)}
  // banco de espera e planta
  R('#0000002a',192,92,32,2);R('#6a4a32',192,80,32,6);R('#8a6a44',192,80,32,1);R('#3a5a8a',193,79,30,3);R('#4a6a9a',193,79,30,1);R('#4a3220',194,86,3,6);R('#4a3220',219,86,3,6);
  R('#d9cfc0',200,80,6,2);
  R('#2f5a3a',200,62,10,16);R('#3f7a4a',198,64,4,8);R('#3f7a4a',208,62,4,10);R('#4f8a58',202,60,3,6);R('#4f8a58',205,66,3,8);R('#2a4a30',204,70,2,8);
  R('#5a3a22',198,76,14,8);R('#6a4a32',198,76,14,2);R('#4a2e18',198,82,14,2);
  // capacho da saída
  R('#2e2418',111,159,34,17);R('#4a3624',112,160,32,16);for(let x=114;x<142;x+=3)R('#3e2c1c',x,161,1,14);R('#5a4430',112,160,32,1);
}

// ---------- Obra concluída: depois de 4 turnos os terrenos viram edifícios ----------
var obraPronta=false;
function obraAplica(){SC.city.walk=buildWalk().filter(r=>!(obraPronta&&(r===OBRA||r===OBRA2)))}
function drawPredios(){
  const dl=daylight(),noite=dl<.35;
  predAurora(noite);predHorizonte(noite);
}
// ===== Edifício Aurora: residencial de tijolinho terracota, terraço verde e padaria no térreo =====
function predAurora(noite){
  const x=405,y=322,w=110,F=y+40;
  // ---------- cobertura ----------
  R('#3e4148',x,y,w,40);R('#6a6e77',x+2,y+2,w-4,35);
  for(let i=0;i<36;i++){const px=x+3+Math.floor(rhs(i,91)*(w-8)),py=y+3+Math.floor(rhs(91,i)*32);R(i%3?'#62666f':'#767a84',px,py,3,1)}
  R('#9aa0aa',x,y,w,2);R('#bcc2cc',x,y,w,1);R('#9aa0aa',x,y,2,38);R('#9aa0aa',x+w-2,y,2,38);R('#454850',x+2,y+2,w-4,1);R('#454850',x+2,y+2,1,35);
  obA(.4);R('#3e4a3a',x+3,y+31,9,5);R('#4a4e56',x+104,y+4,4,12);obA(1); // manchas de chuva
  // terraço: deck de madeira, grama, árvore, banco, canteiro e varal de luz
  R('#4a3420',x+5,y+5,37,26);R('#8a6440',x+6,y+6,35,24);for(let k=0;k<35;k+=3)R('#7a5634',x+6+k,y+6,1,24);R('#a87a52',x+6,y+6,35,1);
  R('#2f5a34',x+9,y+9,20,15);R('#4f8654',x+10,y+10,18,13);for(let i=0;i<14;i++)R(i%2?'#62a060':'#3f7044',x+10+Math.floor(rhs(i,5)*17),y+10+Math.floor(rhs(5,i)*12),2,1);
  R('#5a3e24',x+31,y+8,9,20);R('#3a2a1a',x+32,y+9,7,18);
  for(let i=0;i<6;i++){R('#3f7a44',x+33+(i%2)*3,y+10+i*3,3,2);R(['#c43d6b','#e8c14a','#e8e0d0'][i%3],x+34+(i%2)*3,y+10+i*3,1,1)}
  obA(.35);R('#0c0a08',x+15,y+19,12,4);obA(1);pkDisc('#2a5030',x+18,y+15,7,5);pkDisc('#3f7a44',x+17,y+14,6,4);pkDisc('#5a9a5a',x+15,y+12,3,2);R('#7ab872',x+14,y+11,2,1);
  R('#2a1c10',x+12,y+25,14,4);R('#a8784a',x+12,y+25,14,2);R('#c8986a',x+12,y+25,14,1);
  for(let k=0;k<9;k++)R(noite?'#ffe08a':'#c8c0a0',x+7+k*4,y+6+(k%2),1,1);
  // painéis solares
  for(let i=0;i<3;i++){const px=x+46+i*15,py=y+6;
    obA(.35);R('#0c0a08',px,py+10,13,2);obA(1);
    R('#14182a',px-1,py-1,14,12);R('#1f3560',px,py,12,10);R('#2e4a80',px+4,py,1,10);R('#2e4a80',px+8,py,1,10);R('#2e4a80',px,py+5,12,1);
    if(!noite){pkLine('#7a9ad8',px+1,py+8,px+6,py+1);R('#a8c0f0',px+2,py+1,1,1)}}
  // caixa d'água
  obA(.35);R('#0c0a08',x+90,y+15,17,3);obA(1);
  R('#8a867a',x+90,y+4,15,12);R('#b8b4a8',x+90,y+4,11,12);R('#d0ccc0',x+91,y+4,3,12);R('#9a968a',x+90,y+9,15,1);
  pkDisc('#cfc9ba',x+97,y+4,7,2);pkDisc('#e4dfd2',x+96,y+4,4,1);
  R('#5a5e66',x+93,y+7,1,9);for(let k=0;k<4;k++)R('#5a5e66',x+92,y+8+k*2,3,1);
  // condensadoras de ar
  for(let j=0;j<2;j++){const ax=x+47+j*16,ay=y+21;obA(.35);R('#0c0a08',ax,ay+8,13,2);obA(1);
    R('#5a6068',ax,ay,12,8);R('#8a9098',ax,ay,12,7);R('#b8bec6',ax,ay,12,1);pkDisc('#3a3e46',ax+4,ay+4,3,2);R('#6a7078',ax+4,ay+4,1,1);
    for(let k=0;k<3;k++)R('#6a7078',ax+9,ay+2+k*2,2,1);R('#c8c8c8',ax+12,ay+5,3,1)}
  // casinha da escada com porta e antena parabólica
  obA(.35);R('#0c0a08',x+81,y+30,22,3);obA(1);
  R('#7a7e88',x+82,y+19,20,11);R('#9aa0aa',x+82,y+19,20,2);R('#5a5e66',x+82,y+29,20,1);R('#3a3d44',x+85,y+22,6,8);R('#4a4e56',x+86,y+23,4,7);R('#b89a52',x+89,y+26,1,1);
  for(let k=0;k<3;k++)R('#5a5e66',x+94,y+22+k*2,6,1);
  R('#5a5e66',x+80,y+11,1,4);pkDisc('#c8ccd4',x+80,y+10,3,2);R('#e8ecf0',x+78,y+9,2,1);
  // letreiro ED. AURORA
  R('#14110e',x+34,y+30,50,9);R('#2a1e1a',x+35,y+31,48,7);R(noite?'#ffe9a0':'#c8a03a',x+35,y+31,48,1);
  g.font='7px Pixelify Sans,monospace';g.fillStyle=noite?'#ffe9a0':'#e8c14a';g.fillText('ED. AURORA',x+40,y+37,40);
  R('#555a63',x,y+38,w,2);R('#3a3d44',x,y+39,w,1);
  // ---------- fachada ----------
  R('#a8683f',x,F,w,56);R('#c9835a',x+2,F,w-4,54);
  for(let r=0;r<18;r++){R('#bd7850',x+2,F+2+r*3,w-4,1);for(let k=0;k<3;k++){const jx=x+4+Math.floor(rhs(r,k+7)*(w-10));R('#b06c46',jx,F+r*3,1,2)}}
  R('#d89a70',x+2,F,3,54);R('#d89a70',x+w-5,F,3,54);R('#a8683f',x+5,F,1,54);R('#a8683f',x+w-6,F,1,54); // cunhais
  R('#e8dcc8',x,F,w,2);R('#b8ac98',x,F+2,w,1);R('#e8dcc8',x,F+19,w,2);R('#b8ac98',x,F+21,w,1);R('#e8dcc8',x,F+37,w,2);R('#b8ac98',x,F+39,w,1);
  const AW=['#2e8a7a','#c43d6b','#e8c14a'];
  for(let f=0;f<2;f++){const fy=F+5+f*18;
    for(let i=0;i<6;i++){const wx=x+9+i*16,lit=noite&&rhs(i,f+3)<.55,q=rhs(f,i+11);
      R('#7a4a2e',wx-1,fy-1,12,13);R('#f0e6d4',wx-1,fy-1,12,1);R('#f0e6d4',wx-1,fy-1,1,13);R('#f0e6d4',wx+10,fy-1,1,13);
      if(noite){R(lit?'#f2d488':'#1b1d2a',wx,fy,10,11);if(lit){R('#ffe9b0',wx+1,fy+1,3,3);R(q<.5?'#c8903a':'#a87030',wx+6,fy,4,11)}}
      else{R('#7aa0b8',wx,fy,10,11);R('#a8c8dc',wx,fy,10,4);R('#d8ecf4',wx+1,fy+1,2,1);R('#d8ecf4',wx+1,fy+2,1,1);if(q>.55)R(AW[i%3],wx+7,fy,3,11)}
      R('#f0e6d4',wx+4,fy,1,11);R('#f0e6d4',wx,fy+5,10,1);
      R('#e8e0d0',wx-3,fy+11,16,2);R('#a89a88',wx-3,fy+13,16,1);
      R(AW[(i+f)%3],wx-2,fy-4,14,3);for(let k=0;k<14;k+=4)R('#f0e8d8',wx-2+k,fy-4,2,3);R(shd(AW[(i+f)%3],.7),wx-2,fy-2,14,1);
      if((i+f)%3===1){R('#8a4a2a',wx-1,fy+8,3,3);R('#3f7a44',wx-2,fy+5,5,3);R('#e8c14a',wx-1,fy+5,1,1)} // vaso na janela
      if((i+f)%4===2){R('#00000030',wx+11,fy+9,1,7);R('#a8acb0',wx+10,fy+5,5,5);R('#d8dce0',wx+10,fy+5,5,4);R('#6a6e76',wx+11,fy+6,3,1)} // ar-condicionado pingando
    }}
  // varal numa janela
  R('#e8e0d0',x+59,F+29,12,1);R('#c43d6b',x+60,F+30,3,4);R('#3a64a8',x+64,F+30,3,5);R('#e8e0d0',x+68,F+30,2,3);
  // ---------- térreo: padaria e portaria ----------
  const T=F+41;
  R('#6a3a26',x+5,T-1,72,2);
  for(let i=0;i<9;i++)R(i%2?'#e8e0d0':'#a8323e',x+5+i*8,T,8,4);R('#7a1f2c',x+5,T+4,72,1);for(let i=0;i<18;i++)R(i%2?'#e8e0d0':'#a8323e',x+5+i*4,T+5,4,1);
  g.font='5px Pixelify Sans,monospace';g.fillStyle='#1b1d26';
  R('#14110e',x+7,T+6,68,10);R(noite?'#f0d890':'#9ac0d0',x+8,T+7,66,9);
  if(!noite){R('#c9e4ee',x+10,T+7,10,3);R('#c9e4ee',x+42,T+7,6,2)}
  R('#6a4a2a',x+8,T+12,66,1);R('#4a3220',x+8,T+15,66,1);
  for(let i=0;i<11;i++){const bx=x+10+i*6;R(i%3?'#c88a40':'#e0b060',bx,T+10,4,2);R('#f0c878',bx,T+10,2,1);if(i%2)R('#d8a050',bx+1,T+13,3,2)} // pães na vitrine
  R('#14110e',x+40,T+6,1,10);
  // portaria
  R('#d89a70',x+79,T-1,26,17);R('#4a3220',x+83,T,13,16);R('#7a5a3a',x+84,T+1,11,15);R(noite?'#f0d890':'#9ac0d0',x+86,T+2,7,6);R('#5a3e24',x+89,T+2,1,6);R('#b89a52',x+93,T+10,1,2);
  R('#e8e0d0',x+80,T+1,2,2);R(noite?'#fff0b0':'#c8c0a0',x+97,T+1,2,2); // arandelas
  R('#c0c4cc',x+98,T+6,3,4);R('#3a3d44',x+99,T+7,1,1);R('#e8e0d0',x+85,T-1,9,1); // interfone e número
  R('#b8b0a0',x+81,T+15,18,1);
  R('#5a3e24',x+100,T+11,5,5);R('#3f7a44',x+99,T+8,7,4);R('#5a9a5a',x+100,T+8,3,2);R('#c43d6b',x+103,T+9,1,1);
  R('#00000030',x,F+54,w,2);
}
// ===== Edifício Horizonte: torre de escritórios de vidro azul com heliponto =====
function predHorizonte(noite){
  const x=515,y=322,w=109,F=y+40,bl=Math.floor(t*2)%2;
  // ---------- cobertura ----------
  R('#232a36',x,y,w,40);R('#465062',x+2,y+2,w-4,35);
  for(let i=0;i<40;i++){const px=x+3+Math.floor(rhs(i,57)*(w-8)),py=y+3+Math.floor(rhs(57,i)*32);R(i%2?'#525d70':'#3e4858',px,py,2,1)}
  R('#8a97ad',x,y,w,2);R('#a8b4c8',x,y,w,1);R('#8a97ad',x,y,2,38);R('#8a97ad',x+w-2,y,2,38);R('#2a303c',x+2,y+2,w-4,1);R('#2a303c',x+2,y+2,1,35);
  // heliponto
  obA(.35);R('#0c0a08',x+7,y+34,34,2);obA(1);
  R('#14181f',x+6,y+4,35,31);R('#2a2f3a',x+7,y+5,33,29);R('#323846',x+7,y+5,33,1);
  pkDisc('#e8c14a',x+23,y+19,13,12);pkDisc('#2a2f3a',x+23,y+19,12,11);
  R('#e8e0d0',x+18,y+12,2,14);R('#e8e0d0',x+27,y+12,2,14);R('#e8e0d0',x+18,y+18,11,2);
  for(const [lx,ly] of [[x+8,y+6],[x+38,y+6],[x+8,y+32],[x+38,y+32]])R(noite&&bl?'#9affa8':'#3a7a48',lx,ly,2,2);
  // biruta
  R('#c0c4cc',x+43,y+5,1,12);const wv=Math.round(Math.sin(t*3));R('#e8872b',x+44,y+5+wv,3,2);R('#e8e0d0',x+47,y+5+wv,2,2);R('#e8872b',x+49,y+6+wv,2,1);
  // casa de máquinas com venezianas e exaustores
  for(const mx of [x+52,x+73]){obA(.35);R('#0c0a08',mx,y+18,18,3);obA(1);
    R('#5a6678',mx,y+6,17,13);R('#8a97ad',mx,y+6,17,2);R('#3e4858',mx,y+18,17,1);for(let k=0;k<4;k++)R('#3e4858',mx+2,y+9+k*2,7,1);
    pkDisc('#2a303c',mx+13,y+12,3,3);pkDisc('#6a7890',mx+13,y+12,1,1);R('#6a7890',mx+11,y+12,5,1)}
  // tubulação e antena com luz vermelha
  R('#8a97ad',x+52,y+23,40,2);R('#a8b4c8',x+52,y+23,40,1);R('#8a97ad',x+90,y+20,2,5);
  R('#2a2d33',x+97,y+6,2,26);R('#2a2d33',x+94,y+12,8,1);R('#2a2d33',x+95,y+18,6,1);R('#4a4e56',x+97,y+6,1,26);
  R(Math.floor(clock*2)%2?'#e8483a':'#7a2a24',x+96,y+4,4,3);
  // letreiro ED. HORIZONTE
  R('#0f1822',x+42,y+27,58,10);R('#1b2a3a',x+43,y+28,56,8);R(noite?'#9fd4ff':'#6aa8d8',x+43,y+28,56,1);
  g.font='7px Pixelify Sans,monospace';g.fillStyle=noite?'#cfeaff':'#9fc6e8';g.fillText('ED. HORIZONTE',x+46,y+35,51);
  R('#333b4a',x,y+38,w,2);R('#1e242e',x,y+39,w,1);
  // ---------- fachada de vidro ----------
  R('#16202c',x,F,w,56);R('#2a3e54',x,F,w,2);R('#4a6078',x,F,w,1);
  for(let r=0;r<4;r++)for(let c=0;c<8;c++){
    const wx=x+3+c*13,wy=F+3+r*9,pw=c===7?11:12,q=rhs(c,r+41);
    if(noite){
      const lit=q<.45;R(lit?(q<.12?'#8ac0e8':'#e6d48a'):'#12223a',wx,wy,pw,8);
      if(lit){R(q<.12?'#c8e4ff':'#fff0b8',wx+1,wy+1,3,1);R('#3a2e1a',wx+2,wy+5,6,1);if(q>.2)R('#2a2420',wx+7,wy+3,2,2)} // mesa e alguém trabalhando tarde
    }else{
      const sk=(c*13-r*9+120)%56<14; // faixa de reflexo do céu na diagonal
      R(sk?'#6aa8d8':'#3d78b4',wx,wy,pw,8);R(sk?'#9fc6e8':'#4f8ac4',wx,wy,pw,2);
      if(q>.75)for(let k=0;k<4;k++)R('#a8c4dc',wx,wy+1+k*2,pw,1); // persianas
      else if(q<.15){R('#e8f0f8',wx+2,wy+2,4,1);R('#e8f0f8',wx+3,wy+3,5,1)} // nuvem refletida
    }
    R('#d8e4f0',wx-1,wy,1,8);
  }
  for(let r=0;r<=4;r++)R(r<4?'#c8d8e8':'#2a3e54',x+2,F+2+r*9,w-4,1);
  R('#d8e4f0',x+w-3,F+2,1,36);
  obA(.18);R('#ffffff',x+4,F+4,2,32);R('#ffffff',x+70,F+4,1,32);obA(1);
  // ---------- portaria (lobby) ----------
  const T=F+39;
  R('#1b2a3a',x,T,w,17);R(noite?'#c8dcec':'#2a3e54',x+4,T+3,w-8,12);
  if(noite){R('#e8f0f8',x+6,T+4,30,3);R('#e8f0f8',x+w-36,T+4,30,3)}else{R('#9fc6e8',x+6,T+4,22,4);R('#9fc6e8',x+w-28,T+4,22,4);R('#c8e0f0',x+7,T+4,8,1)}
  R('#8a6a1f',x+14,T+9,16,5);R('#d9a02a',x+14,T+9,16,1);R('#1a2430',x+20,T+6,4,3);R('#c9a07a',x+21,T+5,2,2); // balcão e o porteiro
  R('#d9a02a',x+30,T-2,50,4);R('#f0c050',x+30,T-2,50,1);R('#8a6a1f',x+30,T+1,50,1); // marquise
  if(noite)for(let k=0;k<4;k++)R('#fff0c0',x+34+k*12,T+2,3,1);
  R('#0f1822',x+43,T+2,24,15);R(noite?'#e8f4ff':'#6aa8d8',x+44,T+3,10,13);R(noite?'#e8f4ff':'#6aa8d8',x+56,T+3,10,13);R('#e8e0d0',x+54,T+3,2,13);
  if(!noite){R('#9fc6e8',x+45,T+4,3,6);R('#9fc6e8',x+57,T+4,3,6)}
  R('#c0c4cc',x+52,T+9,1,3);R('#c0c4cc',x+57,T+9,1,3);R('#3a3d44',x+44,T+15,22,1);
  for(const px of [x+36,x+70]){R('#3a3d44',px,T+10,6,6);R('#5a5e66',px,T+10,6,1);pkDisc('#2f6a3a',px+3,T+7,4,3);pkDisc('#4f9a5a',px+2,T+6,2,2)} // vasos com plantas
  R('#e8e0d0',x+90,T+5,10,3);R('#1b2a3a',x+91,T+6,8,1); // número
  R('#00000030',x,F+54,w,2);
}
// ===================== CANTEIRO DE OBRAS (lotes OBRA2 e OBRA): só visual =====================
// Cada objeto alto tem a própria função, para ser redesenhado por cima de quem passa atrás (ovr, no fim do arquivo).
const obA=a=>{g.globalAlpha=a};
let obR=R;const OBC={}; // chão do canteiro (estático) desenhado uma vez numa tela à parte
function obCache(k,x,y,w,h,fn){let c=OBC[k];if(!c){c=document.createElement('canvas');c.width=w;c.height=h;const cx=c.getContext('2d');obR=(col,a,b,ww,hh)=>{cx.fillStyle=col;cx.fillRect(Math.round(a-x),Math.round(b-y),ww,hh)};try{fn()}finally{obR=R}OBC[k]=c}if(x<=VX1&&x+w>=VX0&&y<=VY1&&y+h>=VY0)g.drawImage(c,x,y)}
function obSomb(x,y,w,h,a){obA(a||.3);R('#0c0a08',x+1,y,w-2,h);R('#0c0a08',x,y+1,w,Math.max(1,h-2));obA(1)}
function obChao(x,y,w,h,s){ // terra batida com pedrisco, torrões e manchas
  obR('#4b4135',x,y,w,h);
  const C=['#544838','#433a2e','#3d342a','#57493a','#6a6050','#7a7468'],n=Math.floor(w*h/85);
  for(let i=0;i<n;i++){const k=Math.floor(rhs(i,s)*6),px=x+Math.floor(rhs(s,i)*(w-5)),py=y+Math.floor(rhs(i+s,7)*(h-3));
    if(k<4)obR(C[k],px,py,3+(i%3),k<2?2:1);else{obR(C[k],px,py,2,1);obR('#2a241c',px,py+1,2,1)}}
}
function obLama(x,y,w,h){obR('#3a3026',x+2,y,w-4,h);obR('#3a3026',x,y+1,w,h-2);obR('#2f271f',x+3,y+h-2,w-6,1);obR('#55483a',x+3,y,w-8,1)}
function obPoca(x,y,w,h,dl){obLama(x-2,y-1,w+4,h+2);const c=dl>.45?'#46565e':'#1e2632';R(c,x+1,y,w-2,h);R(c,x,y+1,w,h-2);R(dl>.45?'#8aa4b0':'#34445a',x+2,y+1,Math.max(2,w/3|0),1);R(dl>.45?'#6a8490':'#2a3848',x+w-4,y+h-2,2,1)}
function obPneu(x0,y0,len,vert){ // marca dupla de pneu: faixa amassada com sulcos
  for(const o of [0,8]){if(vert){obR('#41372c',x0+o,y0,4,len);for(let i=0;i<len;i+=3)obR('#352c23',x0+o+(i%2),y0+i,3,1)}else{obR('#41372c',x0,y0+o,len,4);for(let i=0;i<len;i+=3)obR('#352c23',x0+i,y0+o+(i%2),1,3)}}
}
function obPegadas(pts){for(const [x,y] of pts){obR('#352c22',x,y,2,3);obR('#2a231c',x,y+2,2,1)}}
function obEntulho(x,y,s){for(let i=0;i<5;i++){const k=Math.floor(rhs(i,s)*4),px=x+Math.floor(rhs(s,i)*10),py=y+Math.floor(rhs(i,s+3)*5);obR(['#a8503a','#8a8478','#6a5a44','#b8b0a0'][k],px,py,k===2?4:2,k===2?1:2);if(k<2)obR('#2a231c',px,py+2,2,1)}}
function obCone(x,y){R('#0c0a0855',x-1,y+5,8,2);R('#2a2d33',x-1,y+5,7,1);R('#e8872b',x+1,y,3,5);R('#e8872b',x,y+3,5,2);R('#f4a850',x+1,y,1,4);R('#e8e0d0',x+1,y+2,3,1);R('#b85a1a',x+3,y+1,1,4)}
function obTapume(x0,x1,yb){ // tapume de compensado, 10 px de altura, base em yb
  obSomb(x0,yb,x1-x0,2,.35);
  for(let x=x0;x<x1;x+=8){const w=Math.min(8,x1-x),q=rhs(x,yb);
    R(q<.5?'#8a7654':'#7e6b4c',x,yb-10,w,10);R('#9c8862',x,yb-10,w,1);R('#5e4e36',x+w-1,yb-10,1,10);
    if(q>.72)R('#6e5e42',x+2,yb-6,3,2);
    R('#4a3c2a',x,yb-2,w,2);if(q>.4)R('#3e3226',x+1,yb-4,w-3,2); // lama respingada embaixo
  }
  R('#2e6a8a',x0,yb-8,x1-x0,2);R('#4a8eb4',x0,yb-8,x1-x0,1); // faixa azul pintada
  R('#4a3a24',x0,yb-11,x1-x0,1);
  for(let x=x0;x<=x1-2;x+=16){R('#3a2c1c',x,yb-11,2,11);R('#5a4630',x,yb-11,1,11)} // pontaletes
}
function obFolha(x,yb,len){ // folha do portão aberta para dentro (vista de lado)
  obSomb(x-1,yb+len,5,2,.3);R('#5e4e36',x,yb-10,3,len+10);R('#8a7654',x,yb-10+1,2,len+8);R('#9c8862',x,yb-10,3,1);R('#2e6a8a',x,yb-8,2,len);R('#3a3d44',x+1,yb-6,1,2);R('#3a3d44',x+1,yb+len-6,1,2)
}
function obPisca(x,y,i){ // sinalizador vermelho no topo do pontalete (pisca de noite)
  const on=daylight()<.4&&Math.floor(t*2+i)%2===0;R('#2a2d33',x,y+2,3,1);R(on?'#ff5a4a':'#7a2a24',x,y,3,2);if(on)R('#ffd0c8',x+1,y,1,1)
}
// ---------- lote da esquerda ----------
function obCova(cx,cy,cw,ch,s){ // cova com ferragem, fôrma de tábua e fita zebrada em estacas
  obR('#6a5e4c',cx-3,cy-3,cw+6,ch+6);obR('#7e7262',cx-3,cy-3,cw+6,1);obR('#4a4034',cx-3,cy+ch+2,cw+6,1);
  obR('#8a6a3a',cx-1,cy-1,cw+2,2);obR('#a8884e',cx-1,cy-1,cw+2,1);obR('#6a4f2a',cx-1,cy+ch-1,cw+2,2);obR('#8a6a3a',cx-1,cy,2,ch);obR('#8a6a3a',cx+cw-1,cy,2,ch); // fôrma
  obR('#2a231c',cx+1,cy+1,cw-2,ch-2);obR('#1a1510',cx+1,cy+1,cw-2,5);obR('#14100c',cx+1,cy+1,cw-2,2); // fundo e parede funda
  obR('#2a3640',cx+3,cy+ch-6,cw-10,3);obR('#4a5e6a',cx+4,cy+ch-6,4,1); // água parada
  for(let k=4;k<cw-3;k+=5){obR('#7a3e22',cx+k,cy+3,1,ch-5);obR('#a85a32',cx+k,cy+3,1,1)}
  for(let k=7;k<ch-3;k+=5){obR('#6a3a20',cx+2,cy+k,cw-4,1);for(let j=4;j<cw-3;j+=5)obR('#b0683a',cx+j,cy+k,1,1)}
  for(let k=4;k<cw-3;k+=10){obR('#7a3e22',cx+k,cy-3,1,4);obR('#a85a32',cx+k,cy-3,1,1)} // arranques saindo da cova
  // fita zebrada nas estacas (atrás, na frente e nos lados)
  for(const [ex,ey] of [[cx-3,cy-4],[cx+cw+1,cy-4],[cx-3,cy+ch],[cx+cw+1,cy+ch]]){obR('#6a4f2a',ex,ey-4,2,6);obR('#8a6a3a',ex,ey-4,1,6)}
  for(let i=0;i<cw+4;i+=3){const sg=Math.abs(i-(cw+4)/2)<(cw/3)?1:0;obR((i/3)%2?'#1b1d26':'#e8c14a',cx-2+i,cy-7+sg,3,1);obR((i/3)%2?'#1b1d26':'#e8c14a',cx-2+i,cy+ch-3+sg,3,1)}
  for(let i=0;i<ch+2;i+=3){obR((i/3)%2?'#1b1d26':'#e8c14a',cx-3,cy-6+i,1,2);obR((i/3)%2?'#1b1d26':'#e8c14a',cx+cw+1,cy-6+i,1,2)}
}
function obEscav(){ // escavadeira estacionada: esteira, cabine com vidro, braço hidráulico e caçamba no chão
  if(obraPronta)return;
  obSomb(404,353,34,3,.42);
  R('#14141a',408,346,28,9);R('#24242a',409,347,26,7);
  for(let i=0;i<9;i++){R(i%2?'#3a3a42':'#2a2a30',409+i*3,347,2,1);R('#101014',409+i*3,353,2,1)}
  for(const wx of [411,421,431]){R('#4a4a52',wx-2,349,4,3);R('#6a6a72',wx-1,349,2,1)} // roletes
  R('#3a3a40',411,345,22,2); // giro
  R('#a87818',412,339,22,7);R('#d9a02a',412,337,22,7);R('#f0c050',412,337,22,1);R('#8a6418',412,344,22,2);
  R('#b8841f',430,336,6,10);R('#d9a02a',430,336,6,1);R('#6a4a14',430,345,6,1); // contrapeso
  for(let k=0;k<3;k++)R('#4a3a18',424,339+k*2,5,1); // grade do motor
  R('#8a5a2a',416,343,3,2);R('#9a6a3a',433,341,2,3);R('#c8bca0',426,337,3,1);R('#c8bca0',418,338,2,1); // ferrugem e tinta gasta
  R('#2a2a30',428,330,2,7);R('#3a3a40',427,329,4,1);R('#1a1a1e',428,329,2,1); // escapamento
  R('#2a2a30',412,328,11,11);R('#3a3a40',412,327,11,2);R('#5e9ab4',413,330,9,8);R('#3e7a94',413,335,9,3);pkLine('#c8e4f0',414,331,417,334);R('#c8e4f0',419,331,1,1);R('#2a2a30',417,330,1,8); // cabine e vidro
  R('#f4e8b0',412,327,2,1);R('#f4e8b0',421,327,2,1);R('#8a8470',412,328,2,1);R('#8a8470',421,328,2,1); // faróis
  // braço (lança + braço + caçamba apoiada)
  for(let o=0;o<3;o++)pkLine(o===0?'#f0c050':o===1?'#d9a02a':'#a87818',413+o,336,407+o,322);
  pkLine('#c0c4cc',416,334,410,324); // cilindro hidráulico
  R('#3a3a40',406,321,4,3);
  for(let o=0;o<2;o++)pkLine(o?'#a87818':'#d9a02a',407+o,323,407+o,341);
  pkLine('#c0c4cc',409,325,409,338);
  R('#3a3a40',405,341,8,7);R('#4a4a52',406,341,6,2);R('#2a2a30',405,346,8,2);for(let k=0;k<4;k++)R('#8a8a90',405+k*2,348,1,1); // caçamba com dentes
  R('#5a4a38',404,348,10,2);
}
function obCacamba(){ // caçamba de entulho (com vaso sanitário velho e cano)
  if(obraPronta)return;
  obSomb(406,415,32,3,.4);
  R('#14110e',407,403,30,13);R('#b8562a',408,404,28,11);R('#d06a34',408,404,28,1);R('#8a3e1c',408,412,28,3);
  for(let x=412;x<436;x+=6)R('#9a4820',x,407,1,7);
  R('#2a1e14',409,404,26,3); // boca
  R('#a8503a',410,402,4,3);R('#8a8478',415,401,6,3);R('#6a5a44',422,403,8,1);R('#b8b0a0',428,401,4,3);R('#e8e8e0',430,400,4,3);R('#c8c8c0',430,402,4,1); // entulho e vaso
  R('#d8702a',418,397,1,6);R('#f09048',418,397,1,1); // cano espetado
  R('#e8e0d0',413,409,10,2);R('#2a2d33',414,409,1,1);R('#2a2d33',416,409,2,1);R('#2a2d33',420,409,1,1); // "DISK ENTULHO" apagado
  R('#5a5e66',408,413,3,2);R('#5a5e66',433,413,3,2);R('#6a3a1c',430,409,3,3); // ganchos e ferrugem
}
function obRolo(){ // rolo compactador: cilindro na frente, arco de proteção e banco
  if(obraPronta)return;
  obSomb(444,415,26,3,.42);
  R('#14110e',446,404,10,12);R('#5a5e66',447,405,8,10);R('#8a8e96',447,406,8,2);R('#3e4248',447,412,8,2);R('#4a3c2c',448,413,6,1); // cilindro com barro
  R('#d9a02a',446,403,10,2);R('#a87818',446,405,1,8);R('#a87818',455,405,1,8); // garfo
  R('#a87818',456,405,12,8);R('#d9a02a',456,404,12,7);R('#f0c050',456,404,12,1);R('#8a6418',456,410,12,1);R('#c8bca0',462,405,2,1);
  R('#14141a',457,411,4,5);R('#14141a',464,411,4,5);R('#3a3a40',458,412,2,2);R('#3a3a40',465,412,2,2);
  R('#2a2a30',459,404,5,3);R('#3a3a40',459,404,5,1);R('#14110e',458,402,3,1); // banco e volante
  R('#2a2a30',457,395,1,10);R('#2a2a30',467,395,1,10);R('#2a2a30',456,394,13,2);R('#4a4a52',456,394,13,1); // arco (ROPS)
  R('#f4e8b0',456,406,1,1);R('#e8483a',467,408,1,1);
}
function obTijolos(x,yb,w,nr){ // palete com tijolos, base em yb
  obSomb(x-1,yb,w+2,2,.35);
  R('#6a4f2a',x,yb-3,w,3);R('#8a6a3a',x,yb-3,w,1);for(let i=1;i<w-1;i+=5)R('#2a1c10',x+i,yb-2,2,2);
  for(let r=0;r<nr;r++){const y=yb-6-r*3;R('#a8503a',x,y,w,3);R('#6a2f22',x,y+2,w,1);
    for(let i=(r%2?2:0);i<w;i+=5){R('#7a3a2a',x+i,y,1,2);if(rhs(i,r+yb)>.55)R('#b85e44',x+i+1,y,3,2)}}
  const yt=yb-6-(nr-1)*3;R('#c8745a',x,yt-2,w,2);for(let i=2;i<w;i+=5)R('#9a4a34',x+i,yt-2,1,2);R('#d88a6a',x,yt-2,w,1);
}
function obCarriola(x,y){ // carriola de lado: roda na frente, caçamba com areia, cabos e pé atrás
  obSomb(x,y+9,25,2,.35);
  pkLine('#6a4a2a',x+16,y+2,x+24,y+5);pkLine('#3a2814',x+23,y+5,x+25,y+5);pkLine('#2a2d33',x+16,y+5,x+17,y+9);
  pkDisc('#c4ae7c',x+11,y,6,2);R('#d6c08e',x+8,y-2,5,1);
  for(let k=0;k<6;k++)R(k?'#4e6a52':'#6a8a6c',x+4+k,y+k,15-k-Math.floor(k/2),1);
  R('#14110e',x+4,y,15,1);R('#2e4434',x+9,y+5,6,1);R('#8a8478',x+6,y+1,2,1);
  pkDisc('#14141a',x+4,y+6,3,3);pkDisc('#3a3a42',x+4,y+6,2,2);R('#8a8a90',x+4,y+6,1,1);
}
function obCasa(){ // casa de obras: tábuas, telhado de fibrocimento com pneus, calha, placa, lâmpada e janelas empoeiradas
  if(obraPronta)return;
  const dl=daylight(),noite=dl<.35;
  obSomb(437,384,70,3,.42);
  for(let x=440;x<504;x+=4){const q=rhs(x,7);R(q<.5?'#6a4a32':'#62442e',x,357,4,27);R('#3e2a1a',x+3,357,1,27);R('#7a5a3e',x,357,1,27);if(q>.6)R('#2e2014',x+1,361+Math.floor(q*16),1,1)}
  R('#2a1c10',440,357,64,3);R('#4a3a2a',440,379,64,5);for(let x=441;x<502;x+=5)R('#3a2e22',x+Math.floor(rhs(x,3)*3),376,2,3);
  R('#2e2014',440,357,1,27);R('#2e2014',503,357,1,27);R('#5a3c26',440,383,64,1);
  // porta (mesmo lugar de sempre)
  R('#2a1c10',466,360,14,24);R('#5a3c26',468,362,10,22);R('#6a4a30',468,362,10,1);for(let y=367;y<384;y+=5)R('#4a3020',468,y,10,1);R('#3e2a1a',473,362,1,22);
  R('#b89a52',476,372,2,2);R('#e8e0d0',469,364,3,3);R('#a8323e',470,365,1,1);R('#3a2a1a',469,380,8,2);R('#2a1c10',471,382,4,1);
  if(noite){obA(.35);R('#ffd890',468,382,10,2);obA(1)} // luz por baixo da porta
  // janelas empoeiradas (a da direita acesa à noite: alguém dorme no beliche)
  for(const [wx,ww,ac] of [[446,14,0],[486,12,1]]){
    R('#2a2d33',wx-1,361,ww+2,12);
    if(ac&&noite){R('#7a5a2a',wx,362,ww,10);R('#d8a850',wx+1,363,ww-3,7);R('#f0d080',wx+2,364,3,2);R('#5a3a1c',wx+ww-4,362,3,10)}
    else{R('#6a7e86',wx,362,ww,10);R('#86a0a6',wx,362,ww,2);R('#98a49e',wx,368,ww,4);R('#b4bab0',wx+1,370,ww-2,2);R('#c8dce0',wx+2,363,1,3);R('#c8dce0',wx+3,362,1,2);if(!ac)R('#4e6068',wx+ww-6,364,4,4)}
    R('#2a2d33',wx,367,ww,1);R('#2a2d33',wx+(ww>>1),362,1,10);
    R('#6a4430',wx-2,372,ww+4,2);R('#8a6044',wx-2,372,ww+4,1);R('#3a2414',wx-2,374,ww+4,1);
  }
  pkLine('#d8c890',487,363,491,366);pkLine('#d8c890',487,366,491,363); // fita em X no vidro trincado
  // lâmpada externa ao lado da porta
  R('#2a2d33',461,361,5,1);R('#3a3a40',462,362,4,4);R(noite?'#fff4c0':'#c8c0a0',463,363,2,2);R(noite?'#ffd870':'#a8a090',463,365,2,1);
  // telhado de fibrocimento
  R('#6a655c',436,333,72,24);
  for(let x=436;x<508;x+=3){R('#8f8a80',x,333,2,21);R('#a8a296',x,333,1,21)}
  R('#bcb6aa',436,333,72,1);R('#57534b',436,354,72,3);R('#3e3a34',436,356,72,1);
  obA(.5);R('#5e6a3e',438,348,14,5);R('#5e6a3e',441,346,8,2);R('#7a5a32',496,336,8,6);R('#7a5a32',500,342,4,6);obA(1); // limo e ferrugem
  R('#9aa4ac',466,336,13,9);for(let x=466;x<479;x+=2)R('#b8c2ca',x,336,1,9);R('#6a747c',466,344,13,1); // remendo de zinco
  for(const [px,py] of [[447,337],[484,343]]){obA(.4);R('#0c0a08',px+1,py+5,11,2);obA(1);pkDisc('#14141a',px+5,py+3,5,3);pkDisc('#2e2e36',px+5,py+3,4,2);pkDisc('#77726a',px+5,py+3,2,1);R('#4a4a54',px+2,py,6,1);R('#4a4a54',px+1,py+1,1,1)} // pneus segurando o telhado
  R('#a8503a',499,350,5,3);R('#c26a4a',499,350,5,1); // tijolo em cima
  // chaminé do fogareiro com fumaça
  R('#3a3a40',493,326,5,2);R('#5a554c',494,327,3,12);R('#7a756c',494,327,1,12);R('#3a3530',494,338,3,1);
  obA(.32);for(let i=0;i<3;i++){const ph=(t*.35+i/3)%1;R('#c8c4bc',494+Math.round(Math.sin(t*1.3+i*2)*2+ph*4),324-Math.floor(ph*12),2+Math.floor(ph*2),2)}obA(1);
  // calha e cano de descida
  R('#7a7e84',436,357,72,2);R('#b0b4ba',436,357,72,1);R('#4a4e54',436,359,72,1);
  R('#7a7e84',502,359,2,23);R('#b0b4ba',502,359,1,23);R('#7a7e84',502,381,4,2);R('#4a4e54',504,382,2,1);
  // placa CASA DE OBRAS com listras de aviso
  R('#2a2d33',452,343,1,3);R('#2a2d33',494,343,1,3);
  R('#14110e',447,345,52,11);for(let x=0;x<50;x+=4){R((x/4)%2?'#e8c14a':'#2a2d33',448+x,346,4,1);R((x/4)%2?'#2a2d33':'#e8c14a',448+x,354,4,1)}
  R('#2a2d33',448,347,50,7);R('#3a3d44',448,347,50,1);
  g.font='6px Pixelify Sans,monospace';g.fillStyle='#e8c14a';g.fillText('CASA DE OBRAS',450,353,46);
  if(typeof aberto==='function'&&!aberto('obraCasa')){obA(.5);R('#000',466,360,14,24);obA(1);R('#a8323e',466,369,14,6);R('#e8e0d0',468,371,10,2)}
}
function obBancada(){ // bancada encostada na parede com ferramentas, café e marmita
  if(obraPronta)return;
  obSomb(440,387,24,2,.38);
  R('#3a2814',442,381,2,7);R('#3a2814',460,381,2,7);R('#2a1c0e',443,385,18,1);
  R('#14110e',440,375,24,7);R('#7a5a3a',441,376,22,4);R('#9a7a52',441,376,22,1);R('#5a4128',441,380,22,2);R('#6a4a2a',446,377,6,1);
  R('#4a4f58',442,373,4,3);R('#6a6e76',442,373,4,1); // morsa
  R('#6a4a2a',447,378,6,1);R('#5a5e66',452,377,2,3); // martelo
  R('#c0c4cc',455,377,6,2);R('#e8e8e8',455,377,6,1);R('#a8323e',461,377,2,2); // serrote
  R('#e8c14a',444,379,8,1); // nível
  R('#a8323e',458,371,3,6);R('#e8e0d0',458,373,3,1);R('#d8d0c0',451,374,4,3);R('#6a4a2a',451,374,4,1); // garrafa térmica e copo de café
  R('#c0c4cc',446,382,6,3);R('#e8e0d0',446,382,6,1); // marmita embaixo
  R('#e8872b',454,383,5,5);R('#f4a850',454,383,5,1);R('#9a9890',455,384,3,1); // balde de massa
  for(const [bx,by] of [[438,389],[447,390],[462,388]]){R('#d9cfc0',bx,by,2,1);R('#c8a070',bx+2,by,1,1)} // bitucas
}
function obSacos(){ // sacos de cimento empilhados (um rasgado) e balde
  if(obraPronta)return;
  obSomb(483,387,24,2,.38);
  for(const [x,y,c] of [[484,383,'#c8c0a8'],[493,383,'#d0c8b0'],[488,379,'#d0c8b0']]){R('#14110e',x-1,y-1,10,6);R(c,x,y,8,4);R('#e8e0c8',x,y,8,1);R('#9a9280',x,y+3,8,1);R('#3a5a8a',x+2,y+1,4,2);R('#e8e0c8',x+3,y+1,2,1)}
  obA(.6);R('#d8d0c0',494,388,8,2);R('#d8d0c0',497,390,5,1);obA(1);R('#e8e0c8',499,383,2,2); // vazando
  R('#14110e',501,381,6,7);R('#3a3a40',502,382,4,5);R('#9a9890',502,382,4,1);R('#6a6a70',502,384,1,3); // balde preto com crosta de massa
}
function obAndaime(){ // andaime pequeno encostado no lado da casa
  if(obraPronta)return;
  obSomb(505,383,11,2,.35);
  R('#6a6e76',506,350,1,34);R('#6a6e76',513,350,1,34);R('#9aa0a8',506,350,1,1);R('#9aa0a8',513,350,1,1);
  pkLine('#5a5e66',506,382,513,368);pkLine('#5a5e66',506,366,513,353);
  for(const y of [366,352]){R('#14110e',505,y,10,3);R('#8a6a3a',505,y,10,2);R('#a8884e',505,y,10,1)}
  R('#3a3a40',508,348,4,4);R('#9a9890',508,348,4,1); // balde em cima
  R('#4a4e56',505,383,3,1);R('#4a4e56',512,383,3,1);
}
function obTapumeL(){ // tapume da frente com portão aberto à direita, placas e pichação
  if(obraPronta)return;
  obTapume(405,486,332);
  R('#14110e',418,322,26,8);R('#e8c14a',419,323,24,6);R('#1b1d26',420,324,22,4);g.font='5px Pixelify Sans,monospace';g.fillStyle='#e8c14a';g.fillText('CANTEIRO',421,328,20);
  R('#e8e0d0',464,323,10,7);R('#2e6a8a',464,323,10,2);R('#2e6a8a',466,326,2,3);R('#2e6a8a',470,326,2,3);R('#14110e',464,330,10,1); // placa "use EPI"
  R('#a8323e',450,325,4,1);R('#a8323e',451,326,2,2);R('#3a3a40',455,324,7,1);R('#3a3a40',456,326,5,1);R('#3a3a40',457,328,3,1); // pichação
  obPisca(484,320,0);obPisca(512,320,1);obFolha(486,332,10);obFolha(512,332,8);
}
function obMonte(){if(obraPronta)return;obTijolos(418,366,14,2);obCarriola(409,370)}
function drawObra2(){
  const [x,y,w,h]=OBRA2,dl=daylight();
  obCache('L',x,y,w,h,()=>{
    obChao(x,y,w,h,33);
    obLama(440,386,30,10);obLama(406,402,8,14);obLama(470,402,14,16);obLama(488,334,22,10);
    obPneu(470,398,48,false);obPneu(471,404,14,true);
    obPegadas([[497,342],[500,348],[506,354],[508,362],[507,370],[506,388],[488,392],[483,396],[477,390],[474,398]]);
    obEntulho(437,388,5);obEntulho(486,408,9);obEntulho(406,384,2);
    obCova(408,380,28,22,1);obCova(482,402,26,14,2);
  });
  obPoca(450,396,12,4,dl);obPoca(506,392,8,3,dl);obPoca(492,337,8,3,dl);
  obTapumeL();
  obEscav();obMonte();obCasa();obAndaime();obBancada();obSacos();
  obCone(436,390);obCone(503,394);obCone(507,336);
  obCacamba();obRolo();
}
// ---------- lote da direita: a estrutura do prédio sobe conforme os dias trabalhados (BL.n) ----------
function obPilar(x,yb,h,mod){ // mod: 0 concreto, 1 fôrma de madeira, 2 só ferragem
  if(h<=0)return;
  if(mod===2){for(const k of [0,2,4])R('#7a3e22',x+k,yb-h,1,h);for(let y=yb-h+2;y<yb;y+=3)R('#a85a32',x,y,5,1);return}
  if(mod===1){R('#14110e',x-1,yb-h,7,h);R('#8a6a3a',x,yb-h,5,h);R('#a8884e',x,yb-h,1,h);R('#6a4f2a',x+4,yb-h,1,h);for(let y=yb-h+3;y<yb;y+=4)R('#5a3e20',x,y,5,1);R('#7a3e22',x+1,yb-h-3,1,3);R('#7a3e22',x+3,yb-h-3,1,3);return}
  R('#6e6c66',x,yb-h,5,h);R('#9a9890',x,yb-h,4,h);R('#b8b6ae',x,yb-h,1,h);R('#c8c6be',x,yb-h,5,1);R('#5a5852',x,yb-1,5,1);
  R('#8a8882',x+1,yb-Math.floor(h*.6),2,1);R('#7a7870',x+2,yb-Math.floor(h*.3),1,2); // marcas da fôrma
}
function obArranque(x,yb){R('#7a3e22',x+1,yb-5,1,5);R('#7a3e22',x+3,yb-5,1,5);R('#a85a32',x+1,yb-5,1,1);R('#a85a32',x+3,yb-5,1,1);R('#a85a32',x,yb-2,5,1)}
function obEscora(x0,y0,x1,y1){pkLine('#7a5a32',x0,y0,x1,y1);R('#5a3e20',x1-1,y1,3,1)}
function obEstrutura(){
  if(obraPronta)return;
  const n=Math.max(0,Math.min(4,BL.n|0)),X=527,Y=352,W=48,H=28,PX=[X+3,X+21,X+40],FB=Y+H-3,BB=Y+6,H1=16;
  obSomb(X-3,Y+H+1,W+6,3,.38);
  if(n===0){ // cova da fundação com sapatas em fôrma e ferragem esperando concreto
    obCova(X,Y,W,H,7);
    for(const px of PX)for(const yb of [BB,FB]){R('#14110e',px-1,yb-5,7,6);R('#8a6a3a',px,yb-5,5,5);R('#a8884e',px,yb-5,5,1);R('#3a2c1c',px+1,yb-4,3,3);obArranque(px,yb-4)}
    return;
  }
  // fundação concretada (baldrame) e arranques
  R('#6a5e4c',X-3,Y-3,W+6,H+6);R('#7e7262',X-3,Y-3,W+6,1);
  R('#7a7872',X,Y,W,H);R('#8e8c86',X,Y,W,H-3);R('#a8a69e',X,Y,W,1);R('#5e5c56',X,Y+H-3,W,3);
  obA(.5);R('#6a6a64',X+6,Y+8,10,4);R('#6a6a64',X+30,Y+14,8,6);obA(1);R('#5a6a70',X+18,Y+13,8,3);R('#8aa0aa',X+19,Y+13,3,1); // manchas e água de cura
  if(n===1){
    for(let i=0;i<3;i++){obArranque(PX[i],BB);obArranque(PX[i],FB)}
    obPilar(PX[0],FB,8,1);obPilar(PX[2],FB,8,1);obEscora(PX[0]-1,FB-6,PX[0]-6,FB+2);obEscora(PX[2]+6,FB-6,PX[2]+11,FB+2);
    R('#8a6a3a',X+8,Y+12,22,2);R('#a8884e',X+8,Y+12,22,1);R('#8a6a3a',X+12,Y+15,18,2); // tábuas soltas
    return;
  }
  if(n===2){
    for(let i=0;i<3;i++)obPilar(PX[i],BB,H1,i===1?1:0);
    R('#14110e',X+2,BB-H1-2,W-4,4);R('#8a6a3a',X+3,BB-H1-1,W-6,3);R('#a8884e',X+3,BB-H1-1,W-6,1); // fôrma da viga de trás
    obPilar(PX[0],FB,H1,0);obPilar(PX[1],FB,H1,1);obPilar(PX[2],FB,H1,2);
    obEscora(PX[1]-1,FB-12,PX[1]-7,FB+2);obEscora(PX[1]+6,FB-12,PX[1]+12,FB+2);
    obAndaimeP(X+1,Y+H,1);
    return;
  }
  // n >= 3: laje do 1º andar
  const LY=Y-H1,laje=(x0,w,conc)=>{
    if(conc){R('#9a9890',x0,LY,w,H);R('#b0aea6',x0,LY,w,H-3);R('#c4c2ba',x0,LY,w,1);R('#7a7870',x0,LY+H-3,w,3)}
    else{R('#a8884e',x0,LY,w,H-3);for(let k=0;k<H-3;k+=6)R('#8a6a3a',x0,LY+k,w,1);for(let k=1;k<w;k+=3)R('#5a3020',x0+k,LY+1,1,H-5);for(let k=2;k<H-4;k+=3)R('#6a3a22',x0,LY+k,w,1);R('#c8c6be',x0,LY,1,H-3);R('#5a3e20',x0,LY+H-3,w,3)}
  };
  for(let i=0;i<3;i++)obPilar(PX[i],FB,H1,0);
  for(const ex of [X+9,X+14,X+29,X+34]){R('#7a5a32',ex,FB-H1+3,1,H1-3);R('#5a3e20',ex-1,FB-1,3,1)} // escoras
  if(n===3){laje(X,30,1);laje(X+30,W-30,0)}else laje(X,W,1);
  R('#14110e',X,FB-H1-1,W,1);
  if(n===3){for(let i=0;i<3;i++){obArranque(PX[i],LY+6);obArranque(PX[i],FB-H1-1)}}
  else{
    // 2º andar subindo e alvenaria no térreo
    for(let i=0;i<3;i++)obPilar(PX[i],LY+6,14,i===2?1:0);
    R('#14110e',X+2,LY+6-16,W-4,3);R('#8a6a3a',X+3,LY+6-15,W-6,2);
    for(let i=0;i<3;i++)obPilar(PX[i],FB-H1,14,i===1?1:i===2?2:0);
    obEscora(PX[1]-1,FB-H1-10,PX[1]-6,FB-H1);
    for(const [bx,bw,bh] of [[X+8,13,12],[X+26,14,6]]){for(let r=0;r<bh;r+=3){R('#a8503a',bx,FB-r-3,bw,3);R('#6a2f22',bx,FB-r-1,bw,1);for(let k=(r/3)%2?2:0;k<bw;k+=5)R('#7a3a2a',bx+k,FB-r-3,1,2)}}
  }
  obAndaimeP(X+1,Y+H,n>=4?3:2);
}
function obAndaimeP(x,yb,lv){ // andaime de tubos com tábuas na frente da estrutura
  const top=yb-8-lv*12;
  for(const k of [0,10]){R('#6a6e76',x+k,top,1,yb-top);R('#9aa0a8',x+k,top,1,1)}
  for(let l=1;l<=lv;l++){const y=yb-l*12;R('#14110e',x-1,y,13,3);R('#8a6a3a',x-1,y,13,2);R('#a8884e',x-1,y,13,1);if(l<lv)pkLine('#5a5e66',x,y,x+10,y-11)}
  pkLine('#5a5e66',x,yb-1,x+10,yb-12);R('#4a4e56',x-1,yb-1,3,1);R('#4a4e56',x+9,yb-1,3,1);
}
function obPaletes(){if(obraPronta)return;obTijolos(589,347,9,3);obTijolos(600,347,9,2);obA(.25);R('#e8f0f4',589,334,9,12);obA(1);R('#e8f0f4',590,335,1,9)}
function obBetoneira(){ // betoneira laranja; o tambor gira enquanto os peões trabalham
  if(obraPronta)return;
  const on=obraOn(),ph=on?Math.floor(t*6)%4:0;
  obSomb(599,392,21,3,.42);
  R('#14141a',602,388,5,5);R('#14141a',611,388,5,5);R('#4a4a52',603,389,2,2);R('#4a4a52',612,389,2,2);
  R('#3a3d44',603,385,13,3);R('#5a5e66',603,385,13,1);
  pkDisc('#14110e',607,383,6,5);pkDisc('#c8582a',607,383,5,4);pkDisc('#e07a3a',606,382,3,2);
  for(let k=0;k<3;k++){const sx=602+((k*4+ph)%10);R('#8a3a1a',sx,380,1,7)}
  pkDisc('#9a9890',604,380,2,2);R('#2a2420',603,380,2,1); // boca com massa
  R('#5a5e66',612,381,5,6);R('#7a7e86',612,381,5,1);R('#2a2d33',616,379,2,5);R('#3a3a40',613,383,3,1); // motor e volante
  R('#9a9890',604,386,2,1);R('#9a9890',609,384,1,2);R('#9a9890',597,392,5,2);R('#b0aea6',598,392,2,1); // respingos de concreto
}
function obPlaca(){ // placa da obra presa no tapume, com o nome dos prédios
  if(obraPronta)return;
  R('#14110e',584,317,40,17);R('#e8e0d0',585,318,38,15);R('#2e6a8a',585,318,38,3);R('#e8c14a',585,321,38,1);R('#c8c0b0',585,332,38,1);
  g.font='5px Pixelify Sans,monospace';g.fillStyle='#1b1d26';g.fillText('ED. AURORA',587,327,35);g.fillText('ED. HORIZONTE',587,332,35);
}
function obTapumeR(){if(obraPronta)return;obTapume(515,560,332);obTapume(590,624,332);R('#e8e0d0',524,323,10,7);R('#a8323e',524,323,10,2);R('#a8323e',527,326,4,3);R('#14110e',524,330,10,1);obPisca(557,320,0);obFolha(560,332,9);obFolha(587,332,9);obPlaca()}
function drawObra(){
  const [x,y,w,h]=OBRA,dl=daylight(),n=Math.min(4,BL.n|0);
  obCache('R',x,y,w,h,()=>{
    obChao(x,y,w,h,21);
    obLama(560,384,30,12);obLama(588,396,20,10);obPneu(586,342,76,true);obPneu(515,398,40,false);
    obPegadas([[530,384],[536,388],[541,384],[581,350],[584,356],[580,362],[594,374]]);
    obEntulho(560,410,4);obEntulho(612,344,8);obEntulho(519,372,6);
  });
  obPoca(578,407,14,4,dl);obPoca(516,346,8,3,dl);
  obA(.5);R('#8a8882',522,382,10,3);R('#8a8882',575,371,6,8);obA(1); // poeira de cimento
  pkLine('#2a2d33',598,388,588,396);pkLine('#2a2d33',588,396,560,400); // cabo da betoneira
  obTapumeR();
  // tubos, manilha e tábuas
  R('#0c0a0840',556,404,28,2);for(let i=0;i<3;i++){R('#c8602a',557+i,398+i*2,22,2);R('#e8884a',557+i,398+i*2,22,1)}R('#8a6a3a',561,404,22,2);R('#a8884e',561,404,22,1);
  pkDisc('#14110e',590,401,5,4);pkDisc('#9a9890',590,401,4,3);pkDisc('#4a4844',590,401,2,2);
  // areia e brita
  obSomb(519,395,26,2,.3);pkDisc('#9a8458',527,392,7,4);pkDisc('#b09a6a',527,391,6,3);pkDisc('#c4ae7c',526,390,4,2);R('#d6c08e',525,389,3,1);
  pkDisc('#5a5a58',539,393,5,3);pkDisc('#7a7a78',539,392,4,2);for(let i=0;i<6;i++)R(i%2?'#9a9a96':'#4a4a48',536+(i*3)%8,391+(i%3),1,1);
  R('#7a5a3a',531,382,1,9);R('#8a8e96',530,389,3,3);
  // objetos de pé, do fundo para a frente; peões entram na mesma ordem
  const L=[[347,obPaletes],[355,()=>obCone(578,349)],[380,obEstrutura],[393,obBetoneira],[405,()=>obCone(616,399)]];
  if(obraOn())for(const o of PEOES)L.push([o.y,()=>peaoSprite(o)]);
  L.sort((a,b)=>a[0]-b[0]).forEach(a=>a[1]());
  if(obraOn())for(const o of PEOES){const px=Math.round(o.x),py=Math.round(o.y);FOVR.push({s:'city',x:px-10,y:py-21,w:20,h:24,by:py+1,f:()=>peaoSprite(o)})}
}
// peões: mesmo boneco dos outros NPCs (person), com capacete, colete, luvas, botas e ferramenta
const PEAOVIS=[
 {h:'#4a3020',s:'#d8b08a',l:'#3a4a6a',v:'#e8872b',lu:'#c8a060',bo:'#5a3a1e',lama:'#6a5a44'},
 {h:'#14110e',s:'#8a5a3a',l:'#5a5a5e',v:'#b8d43a',lu:'#3a3a40',bo:'#3a2a1c',lama:'#7a6a50',barba:'#1e1610'}
];
function peaoSprite(o){
  const V=PEAOVIS[o.i]||PEAOVIS[0],mv=o.mov,f=mv?Math.floor(clock*6+o.i)%2:0,x=Math.round(o.x),y=Math.round(o.y),yb=y-f;
  R('#0c0a0855',x-5,y+1,10,2);R('#0c0a0830',x-6,y+1,12,1);
  person(x,yb,{h:V.h,s:V.s,b:o.cam,l:V.l});
  // botas (passada quando anda) e calça suja
  const la=mv&&f?-1:0,lb=mv&&!f?-1:0;
  R(V.bo,x-4,y+la,3,2);R(V.bo,x+1,y+lb,3,2);R(shd(V.bo,1.4),x-4,y+la,3,1);R(shd(V.bo,1.4),x+1,y+lb,3,1);
  R(V.lama,x-3,yb-1,1,1);R(V.lama,x+2,yb,2,1);if(o.i)R(shd(V.l,1.3),x+1,yb-2,2,1);
  // colete refletivo
  R(V.v,x-5,yb-8,3,5);R(V.v,x+2,yb-8,3,5);R(shd(V.v,.75),x-5,yb-4,3,1);R(shd(V.v,.75),x+2,yb-4,3,1);R('#eef0e8',x-5,yb-6,3,1);R('#eef0e8',x+2,yb-6,3,1);
  // luvas
  R(V.lu,x-6,yb-4,2,2);R(V.lu,x+4,yb-4,2,2);R(shd(V.lu,1.3),x-6,yb-4,2,1);R(shd(V.lu,1.3),x+4,yb-4,2,1);
  if(V.barba){R(V.barba,x-4,yb-10,1,2);R(V.barba,x+3,yb-10,1,2);R(V.barba,x-3,yb-9,6,1)}
  // capacete
  R(shd(o.capa,.7),x-5,yb-14,10,1);R(o.capa,x-4,yb-16,8,2);R(o.capa,x-3,yb-17,6,1);R(shd(o.capa,1.3),x-2,yb-17,3,1);R(shd(o.capa,1.3),x-3,yb-16,1,1);R(shd(o.capa,.8),x-1,yb-17,1,3);R(o.capa,x-5,yb-15,10,1);
  // ferramenta: pá (o 1º) ou balde de massa (o 2º)
  if(!o.i){
    if(mv){pkLine('#7a5a3a',x+5,yb-5,x+8,yb-17);R('#8a8e96',x+7,yb-20,3,4);R('#b0b4ba',x+7,yb-20,1,4)}
    else{R('#7a5a3a',x+7,yb-13,1,13);R('#5a3a1c',x+6,yb-14,3,1);R('#14110e',x+6,y-1,3,1);R('#8a8e96',x+6,y-2,3,3);R('#b0b4ba',x+6,y-2,1,3)}
  }else{
    const sw=mv&&f?1:0;R('#2a2d33',x-9,yb-7+sw,3,1);R('#14110e',x-10,yb-5+sw,5,5);R('#3a3a40',x-9,yb-5+sw,3,4);R('#9a9890',x-9,yb-5+sw,3,1);R('#b0aea6',x-9,yb-5+sw,1,1);
  }
}
// luzes do canteiro à noite (lâmpada da porta, janela do vigia e sinalizadores), por cima da escuridão
// brilho das lanternas, do saguão e do letreiro da Torre Ônix à noite (por cima da escuridão)
{const dclLuxo=drawCarLights;drawCarLights=function(dl){dclLuxo.apply(this,arguments);if(sc!=='city'||dl>=.6||cam>724||cam+VW+4<584)return;
  const n=1-dl;luzJ(631,42,16,.55*n,1,'255,226,150');luzJ(675,42,16,.55*n,1,'255,226,150');luzJ(652,50,24,.35*n,.8,'255,226,160');luzJ(652,10,30,.28*n,.45,'255,220,130');luzJ(611,45,20,.22*n,.7,'255,220,150')}}
{const dclObra=drawCarLights;drawCarLights=function(dl){dclObra.apply(this,arguments);if(sc!=='city'||dl>=.6)return;
  const n=1-dl,gl=(x,y,r,c,a)=>{if(x<cam-r||x>cam+VW+r||y<camY-r||y>camY+176+r)return;const q=g.createRadialGradient(x,y,1,x,y,r);q.addColorStop(0,'rgba('+c+','+(a*n).toFixed(2)+')');q.addColorStop(1,'rgba('+c+',0)');g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)};
  if(obraPronta){ // prédios prontos: vitrine da padaria, portarias, letreiros e luz da antena
    gl(445,412,30,'255,214,130',.5);gl(497,404,12,'255,226,150',.45);gl(570,412,34,'200,228,255',.45);
    gl(465,357,22,'255,220,120',.35);gl(586,354,24,'120,190,255',.35);
    if(Math.floor(clock*2)%2)gl(613,327,9,'255,70,50',.55);return}
  gl(464,364,28,'255,214,130',.6);gl(492,367,11,'255,196,110',.4);gl(473,386,12,'255,214,130',.25);
  const b=Math.floor(t*2);for(const [x,y,i] of [[484,320,0],[512,320,1],[557,320,0]])if((b+i)%2===0)gl(x+1,y+1,9,'255,70,50',.55);
}}
function drawObraCasa(){
  // Casa da obra por dentro: cabana de madeira de canteiro, poeira de cimento, café frio e equipamento espalhado.
  // Só visual: colisões (mesa, beliche, armários, sacos de cimento, carriola) e interações em alcoholic-simulator.html.
  const ga=a=>{g.globalAlpha=a},sh=(x,y,w,h)=>{ga(.32);R('#120c08',x,y,w,h);ga(1)},hs=(a,b)=>{const n=Math.sin(a*12.9898+b*78.233)*43758.5453;return n-Math.floor(n)};
  // ---------- piso de compensado com parafusos, poeira de cimento, lama e tinta ----------
  for(let y=40;y<176;y+=16)for(let x=0;x<240;x+=16){const q=hs(x,y);R((x+y)/16%2?'#6a5238':'#725a3e',x,y,16,16);R('#4a3a28',x,y+15,16,1);R('#4a3a28',x+15,y,1,16);R('#ffffff0a',x,y,15,1);
    R('#3a2c1c',x+2,y+2,1,1);R('#3a2c1c',x+13,y+2,1,1);R('#3a2c1c',x+2,y+13,1,1);R('#3a2c1c',x+13,y+13,1,1);if(q>.85)R('#5a4630',x+4,y+6,8,1)}
  ga(.3);R('#b8b0a0',150,120,60,26);R('#b8b0a0',180,108,40,20);ga(1);ga(.2);R('#d8d0c0',176,132,50,10);ga(1); // poeira de cimento perto dos sacos
  for(let i=0;i<9;i++){const x=104+(i%2)*8,y=146-i*9;ga(.5);R('#3a2c1c',x,y,5,3);R('#3a2c1c',x+2,y+2,4,2);ga(1)} // pegadas de lama da porta até a mesa
  ga(.8);R('#e8c14a',44,142,4,2);R('#e8872b',47,144,3,2);R('#3a8fd0',90,128,3,2);ga(1); // respingos de tinta
  ga(.35);R('#2a1c0e',60,102,12,3);R('#2a1c0e',140,84,10,2);ga(1);
  // ---------- parede de tábuas com frestas, vigas e rodapé ----------
  R('#4a3a28',0,0,240,40);for(let x=0;x<240;x+=8){R('#3a2c1c',x,3,1,37);R('#5a4632',x+3,3,1,37)}
  for(let x=0;x<240;x+=16){R('#2a1c0e',x+2,10,1,1);R('#2a1c0e',x+6,28,1,1)}
  R('#6a5238',0,0,240,3);R('#2a1c0e',0,3,240,1);R('#7a6244',0,38,240,2);R('#2a1c0e',0,40,240,1);ga(.35);R('#1c1208',0,32,240,6);ga(1);
  // lâmpada fluorescente pendurada (brilho sobre a mesa)
  R('#2a2d33',106,3,1,3);R('#2a2d33',132,3,1,3);R('#c8ccd4',100,6,38,3);R('#f4f8f0',101,7,36,1);ga(.1);R('#fff4d0',84,9,72,34);ga(1);
  // janela empoeirada (esquerda) e feixe de luz no chão
  R('#14110e',8,6,34,26);R('#2a2d33',10,8,30,22);R('#9ac0d0',12,10,12,18);R('#9ac0d0',26,10,12,18);R('#c8e0ea',12,10,12,2);R('#c8e0ea',26,10,12,2);ga(.35);R('#e8e0c8',12,16,12,3);R('#e8e0c8',26,22,12,2);ga(1);R('#6a5238',6,32,38,2);R('#3a2c1c',6,34,38,1);
  R('#a8323e',34,12,3,6); // fita vermelha na janela
  ga(.1);g.fillStyle='#fff0c0';g.beginPath();g.moveTo(12,40);g.lineTo(38,40);g.lineTo(62,100);g.lineTo(30,100);g.closePath();g.fill();ga(1);
  // capacetes e colete em ganchos
  for(const [x,c] of [[48,'#e8c14a'],[58,'#e8872b'],[68,'#e8e0d0']]){R('#2a2d33',x+3,7,2,4);R('#2a2d33',x+2,7,4,1);R(c,x,11,9,5);R(shd(c,1.25),x+1,11,6,1);R(shd(c,.7),x,15,9,1);R('#00000030',x,17,9,1)}
  R('#e8872b',48,22,9,10);R('#f4a850',48,22,9,1);R('#e8e0d0',50,25,5,1);R('#e8e0d0',50,28,5,1);R('#2a2d33',50,20,2,3); // colete refletivo
  // placa CASA DE OBRAS (listras de aviso)
  R('#14110e',84,5,72,15);for(let x=0;x<72;x+=6){R((x/6)%2?'#e8c14a':'#2a2d33',84+x,5,6,2);R((x/6)%2?'#2a2d33':'#e8c14a',84+x,18,6,2)}
  R('#e8c14a',85,7,70,11);R('#f4d870',85,7,70,1);R('#2a2d33',87,9,66,7);g.font='9px Pixelify Sans,monospace';g.fillStyle='#e8c14a';g.fillText('CASA DE OBRAS',89,16,62);
  // planta da obra (com alfinetes, régua e cantos dobrados) e calendário
  R('#14110e',160,7,38,28);R('#e8e0c8',161,8,36,26);R('#d9cfb8',161,8,36,1);R('#3a5a8a',164,12,30,1);R('#3a5a8a',164,18,22,1);R('#3a5a8a',164,24,28,1);R('#3a5a8a',172,12,1,18);R('#3a5a8a',184,12,1,18);
  R('#a8323e',176,15,4,3);R('#e8c14a',186,22,3,3);R('#a8323e',162,9,2,2);R('#8a8470',194,31,3,3);
  R('#14110e',202,8,13,18);R('#e8e0d0',203,9,11,16);R('#a8323e',203,9,11,4);g.font='5px Pixelify Sans,monospace';g.fillStyle='#2a1e14';g.fillText('OBRA',205,22,9);R('#2a1e14',205,16,7,1);R('#2a1e14',205,18,5,1);
  // quadro de luz e extintor
  R('#14110e',220,8,16,22);R('#c8c0a8',221,9,14,20);R('#e8c14a',221,9,14,3);R('#2a2d33',224,15,8,10);R('#3fbf6a',225,16,2,2);R('#a8323e',228,16,2,2);R('#e8c14a',228,25,3,2);R('#14110e',226,30,2,5);
  sh(218,50,12,2);R('#7a1f2c',224,34,6,17);R('#a8323e',225,35,4,15);R('#e8e0d0',225,40,4,4);R('#2a2d33',224,32,6,3);R('#2a2d33',230,35,3,1);
  // ---------- mesa de trabalho com cadeira, papéis, rádio, café e capacete ----------
  sh(70,72,100,3);
  R('#14110e',69,53,102,20);R('#5a4128',70,54,100,18);R('#7a5a3a',70,54,100,4);R('#9a7a52',70,54,100,1);R('#4a3220',70,62,100,10);R('#2a1c0e',70,71,100,1);
  for(const x of [72,122]){R('#3a2814',x,64,46,7);R('#5a4128',x,64,46,1);R('#b89a52',x+20,66,6,2)}R('#2a1c0e',119,62,2,10); // gavetas
  R('#a8a090',100,59,18,1); // fita
  R('#d9cfc0',88,48,16,6);R('#3a5a8a',90,50,12,1);R('#3a5a8a',90,52,8,1);R('#e8e0c8',96,47,12,4);R('#a8a090',97,48,10,1);
  R('#6c6670',130,48,12,6);R('#8a8490',131,48,10,1);R('#14110e',132,50,3,2);R('#3a8f5a',136,50,2,1);R('#e8e0d0',139,50,1,1); // calculadora/rádio
  R('#c8b8a0',144,44,2,10);R('#c8b8a0',148,44,2,10);R('#d9cfc0',142,43,10,2); // tubo de plantas
  R('#c0c4cc',156,56,6,10);R('#a8323e',156,56,6,2);R('#e8e0d0',157,60,4,1);R('#6c6670',166,60,8,6);R('#4a2a1a',167,59,6,1);R('#e8e0d0',172,58,3,1); // garrafa térmica, caneca, cinzeiro
  R('#e8c14a',100,50,8,3);R('#f4d870',100,50,8,1);R('#14110e',100,53,8,1); // capacete sobre a mesa
  // cadeira e o mestre de obras
  R('#3a2f28',114,40,14,13);R('#4a3f38',114,40,14,2);R('#2a1f18',113,43,1,10);
  person(120,52,{h:'#e8c14a',s:'#c9a07a',b:'#e8872b',l:'#3a4252'});R('#e8c14a',115,38,10,2);R('#f4d870',116,38,8,1);
  // ---------- beliche de ferro com escada, cobertor xadrez e botas ----------
  sh(14,90,42,3);R('#14110e',13,59,42,32);R('#4a4f55',14,60,40,30);R('#6f757c',14,60,40,2);R('#2a2d33',14,60,2,30);R('#2a2d33',52,60,2,30);
  R('#8a6a3a',16,66,36,8);R('#a88a52',16,66,36,1);R('#3a5a8a',16,70,36,4);for(let x=16;x<52;x+=4)R('#2a4a7a',x,70,2,4);R('#e8e0d0',17,63,12,4);R('#f4efe0',17,63,12,1);
  R('#8a6a3a',16,78,36,8);R('#a88a52',16,78,36,1);R('#a8323e',16,82,36,4);for(let x=16;x<52;x+=4)R('#7a1f2c',x,82,2,4);R('#e8e0d0',17,76,10,3);R('#6f757c',14,74,40,2);
  R('#6f757c',46,62,1,26);R('#6f757c',50,62,1,26);for(let y=64;y<88;y+=5)R('#6f757c',46,y,5,1); // escada
  R('#2a2d33',18,88,5,3);R('#2a2d33',26,88,5,3);R('#4a3a28',18,86,5,2);R('#4a3a28',26,86,5,2); // botas embaixo
  R('#d9cfc0',36,87,8,3); // toalha
  // ---------- armários de aço (3 portas), um entreaberto com colete e marmita ----------
  sh(190,90,38,3);R('#14110e',189,59,38,32);R('#6a7a72',190,60,36,30);R('#8a9a92',190,60,36,2);R('#4a5a52',190,88,36,2);
  for(const x of [191,203,215]){R('#7a8a82',x,63,10,25);R('#98a8a0',x,63,10,1);R('#4a5a52',x+9,63,1,25);for(let i=0;i<4;i++)R('#3a4a42',x+2,65+i*2,6,1);R('#e8e0d0',x+7,74,1,3)}
  R('#2a2d33',203,63,10,25);R('#e8872b',204,64,6,12);R('#f4a850',204,64,6,1);R('#e8e0d0',205,68,4,1);R('#3a4252',204,76,6,10);R('#c0c4cc',205,82,3,3); // armário aberto
  R('#5a6a62',212,63,3,25);R('#a8323e',193,76,3,2);R('#c8b070',217,76,3,2); // cadeado/etiquetas
  // ---------- carriola (esquerda-baixo) e pá encostada ----------
  sh(12,152,30,3);R('#14110e',11,126,30,26);R('#3a3d44',13,134,22,14);R('#4a4f58',13,134,22,2);R('#e8c14a',14,132,20,4);R('#2a2d33',14,136,18,1);R('#b8b0a0',16,130,14,3);
  R('#14110e',34,142,8,8);R('#2a2d33',35,143,6,6);R('#5a5e66',37,145,2,2);R('#6a4a32',8,146,10,1);R('#6a4a32',8,148,12,1);R('#6a4a32',16,128,1,2);R('#8a8a90',11,122,3,6);R('#6a4a32',12,112,1,12);
  // ---------- sacos de cimento (direita-baixo), um rasgado vazando ----------
  sh(196,150,34,3);
  for(const [x,y,c] of [[197,138,'#c8c0a8'],[212,138,'#d0c8b0'],[198,130,'#d0c8b0'],[213,130,'#c8c0a8'],[205,122,'#c8c0a8']]){R('#14110e',x-1,y-1,16,10);R(c,x,y,14,8);R('#e8e0c8',x,y,14,1);R('#9a9280',x,y+7,14,1);R('#3a5a8a',x+2,y+2,10,3);R('#e8e0c8',x+4,y+3,6,1)}
  ga(.55);R('#d8d0c0',200,146,22,2);R('#d8d0c0',204,148,16,1);ga(1);R('#e8e0c8',209,129,2,2);
  // baldes e latas de tinta ao lado
  R('#14110e',180,140,11,11);R('#e8872b',181,141,9,9);R('#f4a850',181,141,9,2);R('#2a2d33',181,144,9,1);R('#14110e',172,146,8,6);R('#3a8fd0',173,147,6,4);R('#6fb0e8',173,147,6,1);
  // ---------- saída: porta de tábuas, fita de segurança, capacho de borracha ----------
  R('#2a1c0e',0,160,240,16);R('#4a3a28',0,160,240,1);
  R('#14110e',110,157,36,19);R('#4a3624',112,159,32,17);for(let x=113;x<143;x+=5){R('#3a2814',x,160,1,16);R('#5a4630',x+1,160,1,16)}R('#3a2814',112,166,32,1);R('#b89a52',140,168,2,2);ga(.15);R('#fff4d0',116,140,24,18);ga(1);
  R('#3a3a40',108,148,40,8);R('#2a2a30',109,149,38,6);for(let x=111;x<145;x+=4)R('#4a4a52',x,150,2,4);
  for(let i=0;i<8;i++){R(i%2?'#e8c14a':'#2a2d33',70+i*4,157,4,3)} for(let i=0;i<8;i++){R(i%2?'#e8c14a':'#2a2d33',152+i*4,157,4,3)} // fita zebrada
  ga(.22);R('#120c08',0,40,6,120);R('#120c08',234,40,6,120);R('#120c08',0,164,240,12);ga(1);
}
// peões do terreno de obras (serventes): vagam das 06:00 às 18:00
const obraOn=()=>{const h=hora();return !obraPronta&&h>=6&&h<18};
const PEOES=[
 {i:0,x:588,y:358,wp:null,t:1,mov:false,capa:'#e8c14a',cam:'#4a6a8a',oi:'E aí, chefe!',
  emp:['Você','Opa, tem serviço aí pra mim?'],empR:'Aqui quem contrata é o mestre de obras, e ele só aceita quem tem diploma. Fale com ele.',
  rum:['Você','Sabe de alguma novidade pela cidade?'],rumR:'Novidade? Só sei que a obra não pode atrasar. Depois a gente conversa.'},
 {i:1,x:555,y:402,wp:null,t:1,mov:false,capa:'#e8872b',cam:'#6a5a44',oi:'E aí, parceiro!',
  emp:['Você','Irmão, precisa de gente na obra?'],empR:'Precisar, até precisa. Mas só entra quem tem o diploma do SEINAO. Vá falar com o mestre.',
  rum:['Você','Ouviu algum boato por aí?'],rumR:'Boato eu não sei, não. Estou com a massa quase secando aqui. Desculpe, tenho que voltar ao serviço.'}
];
let peaoAtual=0;
function movePeoes(dt){
  for(const o of PEOES){
    o.mov=false;
    if(!obraOn())continue;
    if(o.t>0){o.t-=dt;continue}
    if(!o.wp){
      for(let k=0;k<12;k++){const x=520+Math.random()*98,y=328+Math.random()*84;if(!hit(x,y)){o.wp=[x,y];break}}
      if(!o.wp){o.t=1;continue}
    }
    const dx=o.wp[0]-o.x,dy=o.wp[1]-o.y,d=Math.hypot(dx,dy);
    if(d<1.5){o.wp=null;o.t=1+Math.random()*3;continue}
    const v=Math.min(d,16*dt),nx=o.x+dx/d*v,ny=o.y+dy/d*v;
    if(hit(nx,ny)){o.wp=null;o.t=.5;continue}
    o.x=nx;o.y=ny;o.mov=true;
  }
}
// ---------- Mestre de obras ----------
function mestre(){
  if(dlg||P.dead)return;
  if(!docs.diploma)return talk([['Mestre de obras','Pois não? Se veio atrás de serviço, já aviso: só contrato quem tem diploma.'],['Mestre de obras','É por causa do seguro da obra. Sem o diploma do SEINAO, eu não posso pôr ninguém para trabalhar.']],mestreMenu);
  if(BL.dia===day())return talk([['Mestre de obras','Por hoje o seu expediente acabou. Volte amanhã.']]);
  const V=[
   [['Mestre de obras','Diploma do SEINAO? Então pode começar.'],['Mestre de obras','O serviço de hoje é carriola, nível e massa. Pago até '+fm(BL.pago)+', conforme o capricho.']],
   [['Mestre de obras','Voltou. Gostei de ver, a gente precisa de gente que aparece.'],['Mestre de obras','O serviço é o mesmo: carriola, nível e massa. As paredes já começaram a subir.']],
   [['Mestre de obras','Metade da obra já foi. Já está começando a parecer um prédio.'],['Mestre de obras','Capriche no nível, porque o reboco esconde pouca coisa.']],
   [['Mestre de obras','Falta só mais um dia. Depois é pintura e entrega.'],['Mestre de obras','Faça direito esse último, porque o dono vem conferir.']]
  ];
  talk(V[Math.min(BL.n,3)],mestreMenu);
}
function mestreMenu(){bagMode='mestre';bagOpen=true;$('bag').hidden=false;ui=true;renderMestre()}
function renderMestre(){
  if(docs.diploma)return $('bag').innerHTML='<div class="it"><b>Mestre de obras</b><span>'+(BL.n>0?'Vamos ao serviço de hoje?':'Quer pegar o serviço?')+'</span></div><div class="it"><button class="b" data-j="mtrab">Pegar o serviço</button><button class="b" data-x="1">Sair</button></div>';
  $('bag').innerHTML='<div class="it"><b>Mestre de obras</b><span>Precisa de mais alguma coisa?</span></div>'+
   '<div class="it"><button class="b" data-j="mdip">Como ter um diploma?</button><button class="b" data-j="mxin">Entendi, já vou indo</button></div>';
}
function mestreDiploma(){
  toggleBag();lembrar('mes1','Mestre de obras','A obra só contrata quem tem diploma. Dizem que se tira no SEINAO.');
  talk([['Você','Como ter um diploma?'],['Mestre de obras','Procure o SEINAO, a escola aqui perto. Pague a inscrição e frequente as aulas.'],['Mestre de obras','Com o diploma em mãos, volte aqui que a gente conversa.']]);
}
function mestreXinga(){
  toggleBag();talk([['Você','Entendi. Vou providenciar isso.'],['Mestre de obras','Boa sorte. Cuidado com o portão na saída.']],()=>go('city',473,394));
}
// ---------- Ônibus: ponto na ponta oeste da Rua 1 (viagem rápida entre as regiões) ----------
const BUSD=[
 {n:'Centro',p:0,min:0,sc:'city',x:-536,y:194,ok:true},
 {n:'Área residencial',p:1200,min:25,sc:'resid',x:914,y:786,ok:true},
 {n:'Área rural',p:3000,min:70,sc:'rural',x:196,y:736,ok:true},
 {n:'Favela',p:5000,min:40,sc:'favela',x:252,y:752,ok:true},
 {n:'Área nobre',p:7500,min:55,ok:false}];
var busAqui=0,viagem=null,busMet=false,camMinS=-470;
const camXmin=()=>-620;
function onibus(){
  if(dlg||P.dead||viagem)return;
  busAqui=sc==='resid'?1:sc==='rural'?2:sc==='favela'?3:0; // o ponto onde você está vale mais que a última viagem (ir de carro não passava por aqui)
  if(!busMet){
    busMet=true;lembrar('bus1','Motorista','O ônibus sai do ponto no fim da Rua 1 e leva às outras regiões da cidade. Quanto mais longe, mais caro.');
    return talk([['Motorista','Bom dia. Esse aqui vai pra todas as regiões da cidade.'],['Motorista','Quanto mais longe, mais caro. Decidiu pra onde, é só falar.']],abrirOnibus);
  }
  abrirOnibus();
}
function abrirOnibus(){if(P.dead)return;bagMode='bus';bagOpen=true;$('bag').hidden=false;ui=true;renderBus()}
function renderBus(){
  let h='<div class="it"><b>Motorista · Linhas</b><span>Pra onde vai?</span><span>'+fm(money)+'</span></div>';
  BUSD.forEach((d,i)=>{
    if(i===busAqui)h+='<div class="it"><span>'+d.n+' · <small>você está aqui</small></span></div>';
    else if(!d.ok)h+='<div class="it"><span>'+d.n+' · '+fm(d.p)+' <small>(linha em implantação)</small></span></div>';
    else h+='<div class="it"><span>'+d.n+' · '+fm(d.p)+'</span><button class="b" data-j="bus" data-k="'+i+'">Ir</button></div>';
  });
  h+='<div class="it"><button class="b" data-x="1">Fechar</button></div>';
  $('bag').innerHTML=h;
}
function busEscolhe(i){
  const d=BUSD[i];if(!d||i===busAqui)return;
  if(!d.ok){toggleBag();return talk([['Motorista','Essa linha ainda não abriu. Estão terminando o ponto lá.']])}
  buy(d.p,()=>{ // a viagem de ônibus usa a mesma cena de estrada da viagem de carro, com o ônibus no lugar do carro
    toggleBag();keys.ArrowLeft=keys.ArrowRight=keys.ArrowUp=keys.ArrowDown=false;
    if(d.sc==='rural')window.ruralVolta=sc==='resid'?'resid':'city';
    est={t:0,dir:d.sc==='city'?(sc==='rural'?1:-1):d.sc==='rural'?-1:1,dest:d.sc,orig:sc,veh:'bus',i,dur:6,esp:(d.sc==='rural'&&sc==='city')||(d.sc==='city'&&sc==='rural')};
    say(d.sc==='resid'?'O ônibus pega a estrada para a área residencial...':d.sc==='favela'?'O ônibus pega a estrada para a favela...':d.sc==='rural'?'O ônibus pega a estrada para a área rural...':'O ônibus pega a estrada de volta para o centro...',5);
  });
}
// chegada do ônibus: horário, guincho do carro largado na rua e desembarque no ponto
function chegouOnibus(){
  const v=est;est=null;const d=BUSD[v.i];clock+=d.min*25/60;busAqui=v.i;
  const tow=carroSolto(); // mesma regra da rua: carro largado na rua vai para o guincho ao trocar de região
  if(tow){rebocar();honraAdd(-5)}
  go(d.sc,d.x,d.y);if(d.sc==='city')camMinS=d.y<250?-620:-470;
  say('Você desce no ponto: '+d.n+'.'+(tow?' O carro que ficou na rua foi guinchado: está no pátio atrás da delegacia. Honra -5.':''),tow?8:4);
  if(d.sc==='rural')maeAviso('onibus');
}
function stepViagem(dt){
  const v=viagem;v.t+=dt;
  if(!v.feito&&v.t>=1.1){
    v.feito=true;const d=BUSD[v.i];clock+=d.min*25/60;busAqui=v.i;
    const tow=carroSolto(); // mesma regra da rua: carro largado na rua vai para o guincho ao trocar de região
    if(tow){rebocar();honraAdd(-5)}
    go(d.sc,d.x,d.y);if(d.sc==='city')camMinS=d.y<250?-620:-470;
    say('Você desce no ponto: '+d.n+'.'+(tow?' O carro que ficou na rua foi guinchado: está no pátio atrás da delegacia. Honra -5.':''),tow?8:4);
    if(d.sc==='rural')maeAviso('onibus');
  }
  if(v.t>=2.3)viagem=null;
}
function drawViagem(){
  const v=viagem;if(!v)return;
  const a=Math.max(0,Math.min(1,v.t<1.1?v.t/1.1:1-(v.t-1.1)/1.2));
  g.fillStyle='rgba(0,0,0,'+a.toFixed(2)+')';g.fillRect(-4,-4,VW+10,VH+14);
  if(a>.55){g.fillStyle='#e8e0d0';g.font='9px Pixelify Sans,monospace';g.textAlign='center';g.fillText('Viajando: '+BUSD[v.i].n+'...',120,90);g.textAlign='left'}
}
// pátio do ponto (x -620..-470, y 146..206): ônibus parado e abrigo
function drawLab2(){
  const L=LAB2;
  R('#35363e',L[0],L[1],L[2],L[3]);
  for(let y=L[1]+6;y<L[1]+L[3];y+=20)R('#2f3038',L[0],y,L[2],1);
  for(const [x,y,w,h,c,sd] of LAB2B)bld(x,y,w,h,c,sd);
  // portas, luzes e lixo
  const porta=(x,y,lc)=>{R('#1a1a1e',x-1,y-17,12,17);R('#3a3a42',x,y-16,10,16);R('#2a2a30',x+4,y-16,1,16);R('#5a5a62',x+7,y-8,2,2);R(lc,x+3,y-21,4,3);g.globalAlpha=.25;R(lc,x-4,y-6,18,10);g.globalAlpha=1};
  porta(-553,380,'#a8323e');porta(-493,440,'#e8c14a');porta(-605,520,'#5f8f9a');porta(-545,560,'#a8323e');
  R('#6a4a32',-612,304,12,8);R('#8a8780',-611,305,10,3);R('#3a3a40',-600,306,4,5); // colchão e cobertor
  for(const [x,y] of [[-576,300],[-516,390],[-576,430],[-516,512],[-600,430],[-540,282],[-576,552]]){R('#1f3f28',x,y,8,6);R('#2c5a38',x+1,y,3,2)}
  for(const [x,y] of [[-572,340],[-512,420],[-572,500],[-516,300],[-600,560]]){R('#2a3038',x,y,10,3);R('#323a44',x+1,y,6,1)}
  R('#7a2a2a',-612,425,2,6);R('#7a2a2a',-608,426,6,2);R('#b8b0a0',-571,262,3,3);
  g.font='7px Pixelify Sans,monospace';g.fillStyle='#8a2a2a';g.fillText('O BECO COBRA',-618,512,38);
  homemTerno();
}
// ---------- Ônibus: um desenho só (efeito 3D igual ao dos carros), usado no ponto das duas áreas e na viagem ----------
// Visto de cima, de frente para leste: carroceria, lateral mais escura (com as janelas), teto elevado, para-brisa, faróis, rodas e sombra.
const ONI={w:84,h:50,cx:42,cy:22,L:62,W:20};
var ONI_SPR;
function onibusSpr(){
  if(ONI_SPR!==undefined)return ONI_SPR;
  let out=null;
  try{
    const S={w:ONI.w,h:ONI.h},C=ONI.cx,CY=ONI.cy,L=ONI.L,W=ONI.W;
    const sh=(h,f)=>{const n=parseInt(h.slice(1),16),c=i=>Math.max(0,Math.min(255,Math.round(((n>>i)&255)*f)));return 'rgb('+c(16)+','+c(8)+','+c(0)+')'};
    const mk=()=>{const e=document.createElement('canvas');e.width=S.w;e.height=S.h;return e};
    const A=mk(),a=A.getContext('2d');
    const col='#a8323e',OL=sh(col,.32),SIDE=sh(col,.6),BL=sh(col,1.28),ROOF=sh(col,1.12),ROOFD=sh(col,.7);
    const GL='#8fb0c8',GD='#2a3a4a',GK='#1e2c3a',CH='#c8ccd2',CR='#d9cfc0';
    const b=(mx,my,len,wid,cl,sy)=>{a.fillStyle=cl;a.fillRect(Math.round(C+mx-len/2),Math.round(CY+(sy||0)+my-wid/2),Math.round(len),Math.round(wid))};
    const EX=4; // altura da lateral visível
    // rodas (as de baixo aparecem por fora da lateral)
    for(const mx of [-21,17]){b(mx,-(W/2),11,3,'#14141a',EX);b(mx,W/2+1,11,5,'#14141a',EX);b(mx,W/2+1.5,5,3,'#5a5e66',EX)}
    // lateral (extrusão) e contorno
    b(0,0,L+1,W+1,OL,EX);b(0,0,L,W,SIDE,EX);
    // janelas na lateral que aparece embaixo
    for(let i=0;i<6;i++){const mx=-24+i*9;b(mx,W/2+EX/2+.5,6,2,GD,0);b(mx,W/2+EX/2-.5,6,1,GL,0)}
    b(L/2-12,W/2+EX/2,5,EX-1,'#14141a',0); // porta
    b(0,W/2+EX-.5,L-2,1,CR,0);               // friso claro na barra da lateral
    // carroceria (topo)
    b(0,0,L+1,W+1,OL,0);b(0,0,L,W,col,0);
    b(0,-(W/2-1),L-4,1,BL,0);b(0,W/2-1,L-4,1,sh(col,.82),0);
    b(0,W/2-3.5,L-6,1.5,CR,0);                 // faixa clara
    b(L/2-.5,0,1,W-3,CH,0);b(-L/2+.5,0,1,W-3,'#4a4e56',0); // para-choques
    // teto elevado
    b(-3,0,L-16,W-4,ROOFD,-1.5);b(-3,0,L-16,W-4,ROOF,-3);
    b(-3,-(W/2-3),L-18,1,sh(col,1.4),-3);
    b(-15,0,10,W-10,CH,-4.5);b(-14,0,8,W-12,'#a2a6ae',-4.5);b(3,0,9,W-10,CH,-4.5);b(3,0,7,W-12,'#a2a6ae',-4.5);
    // frente: para-brisa, letreiro e faróis; trás: vidro escuro e lanternas
    b(L/2-4.5,0,6,W-3,GK,-1);b(L/2-4.5,0,6,W-3,GL,-2.5);b(L/2-3,0,2,W-5,'#c4dceb',-2.5);
    b(L/2-8,0,2,8,'#e8872b',-3.5);
    b(-L/2+3,0,4,W-4,GK,-1);b(-L/2+3,0,4,W-4,GD,-2);
    b(L/2-1,-(W/2-2.2),2,3,'#f0d060',0);b(L/2-1,W/2-2.2,2,3,'#f0d060',0);
    b(-L/2+1,-(W/2-2.2),2,3,'#b0343e',0);b(-L/2+1,W/2-2.2,2,3,'#b0343e',0);
    pixelizaAlfa(a,S.w,S.h);
    const B=mk(),bb=B.getContext('2d');
    bb.fillStyle='rgba(0,0,0,.35)';bb.fillRect(Math.round(C-L/2+2),Math.round(CY-W/2+EX+2),L,W);
    bb.drawImage(A,0,0);
    out=B;
  }catch(e){out=null}
  ONI_SPR=out;return out;
}
// desenha o ônibus com o centro em (x,y); dir<0 espelha para ele ir para oeste (usado na viagem)
function desenhaOnibus(x,y,dir){
  const sp=onibusSpr();if(!sp){R('#a8323e',Math.round(x-32),Math.round(y-10),64,20);return}
  if(dir<0){g.save();g.translate(Math.round(x),Math.round(y-ONI.cy));g.scale(-1,1);g.drawImage(sp,-ONI.cx,0);g.restore()}
  else g.drawImage(sp,Math.round(x-ONI.cx),Math.round(y-ONI.cy));
}
function drawPonto(semChao){
  if(!semChao){
  R('#6a6a66',-620,146,150,60);R('#5a5a56',-620,146,150,2);R('#4a4a46',-620,204,150,2);
  for(let y=150;y<204;y+=6)for(let x=-620+((y/6|0)%2)*5;x<-470;x+=10)R('#74746f',x,y,9,5);
  R('#c9c27a',-520,196,44,2);R('#c9c27a',-520,196,2,8);R('#c9c27a',-478,196,2,8);
  }
  // ônibus (de frente para leste): o mesmo desenho vale nas duas áreas, porque o ponto da área residencial reaproveita esta função
  {const sp=onibusSpr();if(sp)g.drawImage(sp,-580-sp.width/2,164-ONI.cy);else{R('#a8323e',-612,154,64,22)}}
  // abrigo
  R('#3a3a3f',-526,166,3,16);R('#3a3a3f',-492,166,3,16);
  R('#4a5560',-528,163,40,4);R('#5f6b78',-528,163,40,1);
  R('#7a9ab0',-524,170,32,10);R('#00000030',-524,170,32,2);
  R('#6b4a2e',-522,182,28,4);R('#8a6240',-522,182,28,1);
  // placa
  R('#2a2a30',-522,153,2,10);R('#2f5f9a',-539,141,34,12);R('#e8e0d0',-538,142,32,10);
  g.font='7px Pixelify Sans,monospace';g.fillStyle='#1b2a4a';g.fillText('ÔNIBUS',-536,150);
}
function drawTerminal(){
  if(VX1<-625||VX0>-465)return;
  drawPonto();
  drawLab2();
}
// ---------- família Ônix (usado pelas duas torres): preto polido, dourado e mármore branco ----------
// ruim=true: a versão errada da torre do bairro (dourado manchado, vidro escuro, luzes doentes)
function onixPedra(x,y,w,h,s,ruim){ // ônix preto polido com veios
  R(ruim?'#0c0d10':'#121218',x,y,w,h);
  for(let k=x+11;k<x+w;k+=22)R(ruim?'#16181c':'#1c1c25',k,y,1,h); // juntas das placas
  for(let i=0;i<Math.floor(w*h/(ruim?90:150));i++){const vx=x+Math.floor(rhs(i,s)*(w-6)),vy=y+Math.floor(rhs(s,i)*(h-4)),k=Math.floor(rhs(i+s,3)*3);
    R(ruim?'#1e2024':'#2a2a36',vx,vy,3,1);R(ruim?'#1e2024':'#2a2a36',vx+2,vy+1,2,1);if(k===0)R(ruim?'#3a4a44':'#5a5a68',vx+1,vy,1,1)}
}
function onixJan(x,y,w,h,night,s,ruim){
  const q=rhs(s,x*7+y);
  R(ruim?'#4a4028':'#8a6a2a',x-1,y-1,w+2,h+2);R(ruim?'#7a6a40':'#e8c860',x-1,y-1,w+2,1);
  if(night){
    const lit=ruim?q<.25:q<.62;
    if(lit){R(ruim?'#4e7a6a':'#f0d890',x,y,w,h);R(ruim?'#8ad0b0':'#fff2c8',x+1,y+1,Math.max(1,w/3|0),2);
      if(!ruim&&q>.3)R('#c08a40',x+w-3,y,3,h);
      if(ruim&&q<.1){R('#0a0c0c',x+(w>>1)-2,y+2,3,2);R('#0a0c0c',x+(w>>1)-2,y+4,4,h-4)}} // alguém parado olhando
    else{R(ruim?'#07080a':'#141826',x,y,w,h);R(ruim?'#101418':'#20283a',x,y,w,2)}
  }else{
    R(ruim?'#22343c':'#3e6e8c',x,y,w,h);R(ruim?'#34505a':'#7fb0c8',x,y,w,Math.max(2,h/3|0));
    for(let k=0;k<4&&k<h-1;k++)R(ruim?'#5a7680':'#d8eef8',x+w-2-k,y+1+k,1,1); // reflexo
    if(q>.72)R(ruim?'#2a2a2a':'#ece4d4',x,y,w,Math.max(2,h/3|0)); // persiana meio baixada
  }
  R(ruim?'#6a5a34':'#c9a24a',x+(w>>1),y,1,h);
  R(ruim?'#2a261e':'#f0ece4',x-2,y+h+1,w+4,1);R(ruim?'#14120e':'#9a968e',x-2,y+h+2,w+4,1);
}
function onixColuna(x,y,h,ruim){ // coluna de mármore canelada com capitel e base dourados
  const m=ruim?'#a8a49a':'#f0ece4',m2=ruim?'#7a776e':'#c8c2b6',o=ruim?'#7a6a40':'#c9a24a',o2=ruim?'#a8925a':'#e8c860';
  R(m,x,y,5,h);R(m2,x+4,y,1,h);R(m2,x+2,y+2,1,h-4);R(ruim?'#c8c4b8':'#ffffff',x,y,1,h);
  R(o,x-1,y,7,3);R(o2,x-1,y,7,1);R(o,x-1,y+h-3,7,3);R(o2,x-1,y+h-3,7,1);
  g.globalAlpha=.35;R('#000',x+5,y+3,2,h-3);g.globalAlpha=1; // sombra na parede
}
// ---------- Torre Ônix: apartamento de luxo (fachada na ponta leste da Rua 1) ----------
const LUXO={preco:1500000000}; // R$ 15.000.000,00 (em centavos)
var luxoMet=false;
function drawLuxoFachada(){
  if(VX1<586||VX0>720)return;
  const night=daylight()<.4,G='#c9a24a',G2='#e8c860',GE='#8a6a2a';
  onixPedra(588,0,132,56,17,false);
  // cornija dourada com dentículos e faixas dos andares
  R(GE,588,0,132,3);R(G2,588,0,132,1);for(let x=589;x<720;x+=3)R('#121218',x,2,1,1);
  for(const fy of [17,35]){R(GE,588,fy,132,2);R(G2,588,fy,132,1);R('#06060a',588,fy+2,132,1)}
  // cunhais de mármore nas pontas
  for(const px of [588,715]){R('#f0ece4',px,0,5,56);R('#c8c2b6',px+4,0,1,56);for(let y=4;y<56;y+=8)R('#c8c2b6',px,y,5,1)}
  // janelas dos andares
  for(const wx of [596,609,686,699])for(const [wy,wh,sd] of [[5,10,1],[21,12,2]])onixJan(wx,wy,10,wh,night,sd,false);
  // letreiro TORRE ÔNIX
  R('#06060a',620,3,64,14);R(GE,621,4,62,12);R(G2,621,4,62,1);R('#0c0b08',623,6,58,8);R(GE,624,7,56,1);
  for(const dx of [626,677]){R(G,dx,9,1,3);R(G,dx-1,10,3,1);R(G2,dx,9,1,1)} // losangos
  g.font='8px Pixelify Sans,monospace';g.fillStyle=night?'#ffe9a0':G2;g.fillText('TORRE ÔNIX',630,14,44);
  // medalhão acima do pórtico (o olho, discreto, gravado no dourado)
  R(GE,640,19,24,1);R(GE,640,24,24,1);pkDisc(GE,652,21,6,3);pkDisc(G,652,21,5,2);R(G2,649,19,6,1);
  if(typeof olhoSimbolo==='function')olhoSimbolo(652,21,4,'#5a4418','#c9a24a',.75);
  // térreo, à esquerda: vitrine do saguão com lustre, e jardineira com topiarias
  R(GE,593,38,37,13);R(G2,593,38,37,1);
  R(night?'#e8c88a':'#2a3640',594,39,35,11);
  if(night){R('#fff0c8',596,40,10,2);R('#c89a5a',594,47,35,3)}else{R('#4a6070',594,39,35,3);for(let k=0;k<5;k++)R('#a8c8d8',626-k,40+k,1,1)}
  R(G,606,39,1,3);R(G2,604,42,5,1);R('#fff2c0',605,43,1,1);R('#fff2c0',607,43,1,1); // lustre
  R('#2f5a34',620,44,4,6);R('#4f8654',621,43,3,3);R('#5a3a24',621,48,3,2); // planta lá dentro
  R(G,611,39,1,11);
  g.globalAlpha=.4;R('#000',590,51,42,2);g.globalAlpha=1;
  R('#0a0a0e',591,50,40,6);R(GE,591,50,40,1);R(G2,591,50,40,1);R('#1e1e26',592,52,38,1);
  for(const bx of [598,611,624]){pkDisc('#1f4a28',bx,47,5,4);pkDisc('#2f6a3a',bx-1,46,4,3);R('#5a9a5a',bx-3,44,2,1);R('#7ab872',bx-2,43,1,1)}
  for(let i=0;i<6;i++)R('#f0ece4',594+i*6,49,1,1);
  // pórtico: colunas, toldo vinho com franja dourada, porta de vidro e lanternas
  onixColuna(633,23,33,false);onixColuna(666,23,33,false);
  R('#06060a',635,26,34,1);
  R('#3e1018',636,27,32,8);R('#5a1e2a',636,27,32,6);R('#7a2a3a',636,27,32,2);for(let x=639;x<668;x+=6)R('#4a1620',x,29,1,4);
  for(let i=0;i<8;i++){R(G,637+i*4,35,3,1);R(G,638+i*4,36,1,1)}
  g.globalAlpha=.45;R('#000',638,37,28,3);g.globalAlpha=1; // sombra do toldo
  R('#06060a',639,37,26,19);R(GE,640,37,24,19);R(G2,640,37,24,1);
  R(night?'#f4dca0':'#28404e',641,39,10,17);R(night?'#f4dca0':'#28404e',653,39,10,17);
  if(!night){R('#5a8aa0',641,39,10,4);R('#5a8aa0',653,39,10,4);for(let k=0;k<6;k++){R('#c8e4f0',649-k,41+k,1,1);R('#c8e4f0',661-k,41+k,1,1)}}
  R('#2a2620',644,44,3,2);R('#3a2c1e',643,46,5,7);R(G,645,48,1,1); // porteiro atrás do vidro
  R(G,651,39,2,17);R(G2,649,47,1,5);R(G2,654,47,1,5);
  for(const lx of [629,673]){R('#06060a',lx,38,5,8);R(night?'#fff0b0':'#d8c890',lx+1,40,3,4);R(G,lx,37,5,1);R(G,lx+1,46,3,1)}
  // térreo, à direita: garagem com portão preto e faixa dourada, cipreste na jardineira
  R('#0a0a0e',674,48,10,8);R(G2,674,48,10,1);pkDisc('#1f4a28',679,41,3,8);pkDisc('#2f6a3a',678,40,2,6);R('#5a9a5a',677,36,1,3);
  R('#06060a',686,37,28,19);R(GE,687,37,26,2);R(G2,687,37,26,1);
  for(let y=40;y<56;y+=3){R('#1a1a22',688,y,24,2);R('#2a2a34',688,y,24,1)}
  R(G,688,46,24,1);R('#e8e0d0',697,40,6,3);R('#1b1d26',699,41,2,1); // faixa e plaquinha
  R(night?'#fff0b0':'#c8c0a0',699,35,2,1);
  g.globalAlpha=.3;R('#000',686,54,28,2);g.globalAlpha=1;
}
function drawLuxoTapete(){
  if(VX1<586||VX0>720)return;
  R('#5a1e2a',640,56,24,16);R('#c9a24a',640,56,1,16);R('#c9a24a',663,56,1,16);
  for(let y=58;y<72;y+=4)R('#7a2a3a',643,y,18,1);
}
function luxoFalaMenu(){
  if(dlg||P.dead)return;
  if(!luxoMet){
    luxoMet=true;
    return talk([['Corretora','Boa tarde. Bem-vindo à Torre Ônix. Veio ver a cobertura?'],['Você','...Vim ver.'],['Corretora','Perfeito. Ela é a única unidade à venda no prédio, e não vai ficar por muito tempo.']],abrirLuxo);
  }
  abrirLuxo();
}
function abrirLuxo(){if(P.dead)return;bagMode='lx';bagOpen=true;$('bag').hidden=false;ui=true;renderLuxo()}
function renderLuxo(){
  $('bag').innerHTML='<div class="it"><b>Corretora · Torre Ônix</b><span>'+(docs.apto?'A cobertura é sua. Precisa de algo?':'Em que posso ajudar?')+'</span><span>'+fm(money)+'</span></div>'+
   '<div class="it"><button class="b" data-j="lx" data-k="tour">Conhecer a cobertura</button><button class="b" data-j="lx" data-k="preco">Perguntar o preço</button>'+
   (docs.apto?'':'<button class="b" data-j="lx" data-k="comprar">Comprar</button>')+'<button class="b" data-x="1">Fechar</button></div>';
}
function luxoAcao(k){
  toggleBag();
  if(k==='tour')return talk([
    ['Corretora','Trezentos metros quadrados, três suítes, adega climatizada e elevador privativo que abre direto na sala.'],
    ['Corretora','O antigo dono fez fortuna vendendo bebida. Muita bebida, para muita gente que não devia.'],
    ['Você','...E onde ele mora agora?'],
    ['Corretora','Numa casa de praia. Disse que o barulho da cidade lhe dava dor de cabeça.']]);
  if(k==='preco')return talk([
    ['Você','Quanto é?'],['Corretora','Quinze milhões, à vista. Aceitamos transferência e cheque administrativo.'],
    ['Você','E se eu pagar em latinhas?'],
    ['Corretora','Cada latinha vale quarenta centavos. O senhor precisaria de trinta e sete milhões e quinhentas mil.'],
    ['Corretora','Eu esperaria sentada, mas o chão do ferro-velho é bem mais baixo que esse sofá.']]);
  if(k==='comprar'){
    if(money<LUXO.preco)return talk([
      ['Você','Quero comprar.'],['Corretora','Ótimo. O senhor tem '+fm(LUXO.preco)+' disponíveis?'],
      ['Você','Tenho '+fm(money)+'.'],['Corretora','Então volte quando tiver. A cobertura espera. Elas sempre esperam.']]);
    money-=LUXO.preco;docs.apto=true;
    lembrar('luxo1','Corretora','Comprei a cobertura da Torre Ônix. A portaria abre para mim a qualquer hora.');
    return talk([
      ['Corretora','Parabéns! Aqui estão as chaves. A cobertura é sua.'],
      ['Você','É... minha.'],
      ['Corretora','O elevador privativo já está liberado. Pode subir quando quiser.'],
      ['Você','...Eu tenho um quarto com uma garrafa seca e um colchão. E agora isso.']]);
  }
}
// recepcionista da Torre Ônix: mesmo molde dos NPCs (person), terno preto, camisa branca, crachá dourado e um sorriso largo demais
function sorrisoCorretora(x,y){
  const tw=Math.sin(t*.9)>.9;                       // de vez em quando o sorriso estica e os cantos sobem mais
  R('#c9a07a',x-4,y-12,8,4);                         // refaz o rosto padrão (olhos e boca são redesenhados)
  R('#14110e',x-4,y-12,1,2);R('#14110e',x+3,y-12,1,2);
  // olhos arregalados que não piscam: branco dos dois lados da pupila
  const pc=(typeof NT!=='undefined'&&NT.olho&&mod(t*.23,1)<.1)?'#7fe0c0':'#14110e';
  R('#f4efe6',x-3,y-11,1,1);R(pc,x-2,y-11,1,1);R(pc,x+1,y-11,1,1);R('#f4efe6',x+2,y-11,1,1);
  // sorriso largo demais: cantos subindo até as bochechas e uma fileira de dentes
  R('#14110e',x-4,y-10,1,1);R('#14110e',x+3,y-10,1,1);
  R('#14110e',x-4,y-9,8,1);
  R('#f4efe6',x-3,y-9,6,1);R('#6a6458',x-1,y-9,1,1);R('#6a6458',x+1,y-9,1,1);
  if(tw){R('#14110e',x-4,y-11,1,1);R('#14110e',x+3,y-11,1,1)}
}
function drawLuxo(){
  const dl=daylight(),ac=1-dl,ga=a=>{g.globalAlpha=a},sh=(x,y,w,h,a)=>{ga(a||.3);R('#06060a',x,y,w,h);ga(1)};
  // ---- piso de mármore creme com veios, rejunte e reflexo da janela ----
  for(let y=40;y<176;y+=16)for(let x=0;x<240;x+=16){
    const k=((x+y)/16)%2,hv=rhs(x*7+y,3);
    R(k?'#ebe5d8':'#ddd6c6',x,y,16,16);
    R('#f5f0e6',x,y,16,1);R('#f5f0e6',x,y,1,16);R('#bdb4a0',x,y+15,16,1);R('#bdb4a0',x+15,y,1,16);
    const vx=x+2+Math.floor(hv*8);R('#cfc6b2',vx,y+3,5,1);R('#cfc6b2',vx+3,y+4,4,1);R('#cfc6b2',vx+6,y+5,3,1);
    if(hv>.55){R('#c4b99f',x+9,y+9,3,1);R('#c4b99f',x+11,y+10,3,1)}
    if(hv<.25)R('#f9f5ec',x+4,y+11,4,1)}
  // filetes dourados rente à parede
  R('#c9a24a',0,40,240,1);R('#8a6a2a',0,41,240,1);ga(.25);R('#000',0,42,240,3);ga(1);
  // luz da janela no chão (de dia)
  if(dl>.15){ga(.14*dl);for(let i=0;i<4;i++)R('#fff6d8',34+i*48,44,22,100+i*6);ga(1)}
  // ---- parede de ônix preto com veios dourados, pilastras e janela panorâmica ----
  R('#17181d',0,0,240,40);
  for(let x=0;x<240;x+=8){R('#1f2128',x+1,0,1,40);R('#101116',x+5,0,1,40)}
  for(let i=0;i<22;i++){const vx=mod(i*47,236),vy=mod(i*13,34);R('#c9a24a40',vx,vy,5,1);R('#c9a24a30',vx+3,vy+1,4,1)}
  R('#c9a24a',0,0,240,2);R('#8a6a2a',0,2,240,1);
  const sk=skyColor(dl);
  R('#8a6a2a',20,2,200,34);R('#0e0f12',22,4,196,30);R(sk,22,4,196,30);R(mix(sk,'#ffffff',.2),22,20,196,14);
  if(dl<.35)for(let i=0;i<18;i++)R('#e8e0d0',24+mod(i*37,190),5+mod(i*11,12),1,1);
  // skyline em duas camadas
  for(let i=0;i<24;i++){const bx=22+i*8,bh=6+mod(i*5+2,12);R(mix(dl<.35?'#161c28':'#9aaabc','#7a8a9e',dl),bx,34-bh,8,bh)}
  for(let i=0;i<16;i++){const bx=22+i*12+3,bh=8+mod(i*7+3,18);R(dl<.35?'#0d1018':'#4a5568',bx,34-bh,10,bh);R(dl<.35?'#1a2030':'#5e6a80',bx,34-bh,1,bh);
    if(dl<.55)for(let k=0;k<4;k++)if(mod(i*5+k*3,3)<2)R('#f0d890',bx+2+(k%2)*4,34-bh+2+k*3,2,2)}
  if(dl<.5&&Math.floor(t*1.2)%2)R('#e8423a',116,12,1,1);
  // reflexo diagonal no vidro e caixilhos dourados
  ga(.07);R('#ffffff',40,4,10,30);R('#ffffff',56,4,4,30);R('#ffffff',150,4,12,30);ga(1);
  R('#c9a24a',22,4,196,2);R('#c9a24a',22,32,196,2);R('#8a6a2a',22,33,196,1);
  for(const mx2 of [20,70,118,166,216])R('#c9a24a',mx2,2,3,34);
  for(const mx2 of [20,70,118,166,216])R('#e8c860',mx2,2,1,34);
  // balcão-rodapé de ônix sob a janela
  R('#101116',0,34,240,6);R('#c9a24a',0,38,240,1);R('#1f2128',0,34,240,1);
  // cortinas de veludo com pregas e franja
  for(const cx of [4,214]){R('#4a1624',cx,0,22,44);for(let f=0;f<5;f++){R('#6a2234',cx+1+f*4,0,2,44);R('#3a101c',cx+3+f*4,0,1,44)}
    R('#c9a24a',cx,0,22,3);R('#e8c860',cx,0,22,1);for(let f=0;f<11;f++)R('#c9a24a',cx+f*2,44,1,2);R('#8a6a2a',cx+10,18,3,8);R('#c9a24a',cx+10,18,3,2)}
  // arandelas na parede lateral
  for(const lx of [30,198]){R('#c9a24a',lx,40,4,6);R('#fff2c0',lx+1,36,2,4);if(dl<.6){luzJ(lx+2,38,22,.35*(1-dl),1,'255,226,150')}}
  // ---- tapete bordô com bordas douradas e medalhão central ----
  sh(68,142,108,4,.25);
  R('#c9a24a',66,92,108,50);R('#3a1220',68,94,104,46);R('#5a1e2a',70,96,100,42);R('#7a2a3a',74,100,92,34);
  R('#c9a24a',76,102,88,1);R('#c9a24a',76,131,88,1);R('#c9a24a',76,102,1,30);R('#c9a24a',163,102,1,30);
  for(let i=0;i<8;i++){R('#8a3a4a',80+i*10,106,3,2);R('#8a3a4a',80+i*10,126,3,2)}
  pkDisc('#c9a24a',120,117,12,8);pkDisc('#5a1e2a',120,117,10,6);pkDisc('#c9a24a',120,117,6,4);pkDisc('#7a2a3a',120,117,4,2);R('#e8c860',119,116,2,2);
  for(let f=0;f<26;f++){R('#c9a24a',67+f*4,142,1,2);R('#c9a24a',67+f*4,90,1,2)}
  luxoPistas();
  const noite=luxoNoite();SC.luxo.sol[0]=noite?[100,44,40,8]:[88,52,64,16];
  if(noite){luxoElevador()}else{
  // ---- recepcionista (atrás do balcão: o balcão cobre as pernas) ----
  sh(112,55,16,3,.3);
  person(120,55,{h:'#2a1e14',s:'#c9a07a',b:'#1b1b22',l:'#1b1b22'});
  R('#f0ece4',119,48,2,4);R('#c9a24a',121,50,2,1);R('#c9a24a',117,49,1,1);   // camisa e crachá/broche
  sorrisoCorretora(120,55);
  // ---- balcão da recepção: tampo de mármore, frente de ônix canelada com letreiro dourado ----
  sh(86,68,68,4,.35);
  R('#101116',88,58,64,12);R('#1a1b20',88,58,64,2);
  for(let x=90;x<150;x+=4){R('#22242b',x,60,1,9);R('#0a0b0e',x+2,60,1,9)}
  R('#c9a24a',88,58,64,1);R('#8a6a2a',88,69,64,1);R('#c9a24a',88,68,64,1);
  R('#f0ece4',86,50,68,9);R('#fffdf6',86,50,68,1);R('#d4cdbc',86,57,68,2);R('#bdb4a0',86,58,68,1);R('#c9a24a',86,59,68,1);
  for(let i=0;i<5;i++)R('#d9d2c2',92+i*12,52+(i%2),6,1);
  { // letreiro dourado "ÔNIX" em pixels (a fonte não desenha o acento direito nesse tamanho)
    const G={O:['.###.','#...#','#...#','#...#','#...#','#...#','.###.'],N:['#...#','##..#','#.#.#','#..##','#...#','#...#','#...#'],I:['###','.#.','.#.','.#.','.#.','.#.','###'],X:['#...#','#...#','.#.#.','..#..','.#.#.','#...#','#...#']};
    let lx=110;R('#f4d878',lx+2,59,1,1);R('#f4d878',lx+1,60,1,1);R('#f4d878',lx+3,60,1,1);
    for(const ch of 'ONIX'){const gl=G[ch];for(let r=0;r<7;r++)for(let c=0;c<gl[r].length;c++)if(gl[r][c]==='#')R(r<2?'#f4d878':'#e8c860',lx+c,61+r,1,1);lx+=gl[0].length+1}
  }
  // itens no tampo: monitor, caderno de visitas, sino, orquídea
  R('#2a2d33',92,43,12,8);R('#3a6a8a',93,44,10,5);R('#6aa0c0',93,44,10,1);R('#1a1c20',97,51,2,2);R('#1a1c20',94,52,8,1);
  R('#6a1e2a',134,50,10,3);R('#e8e0d0',135,50,8,1);R('#c9a24a',136,49,1,1);
  R('#e8c860',128,49,5,3);R('#c9a24a',129,48,3,1);
  R('#8a6a2a',143,47,4,4);R('#c9a24a',143,47,4,1);R('#e8d0e8',144,43,1,4);R('#f4e0f4',145,42,2,2);R('#e8d0e8',142,44,2,2);
  }
  // ---- piano de cauda: corpo curvo, tampa aberta, teclado e banco ----
  sh(14,92,46,5,.35);
  R('#0a0a0e',14,66,44,28);R('#15151a',15,67,42,24);R('#26262e',16,68,40,3);
  for(let i=0;i<14;i++)R('#1d1d25',22+i*2.5,72+Math.sin(i*.7)*2,2,12);
  R('#15151a',46,74,12,18);R('#2a2a34',44,76,12,12);R('#3a3a46',46,77,8,1);
  R('#2a2a34',18,66,34,3);R('#3a3a46',20,66,30,1);R('#c9a24a',34,69,2,2);
  R('#e8e0d0',16,92,30,3);for(let x=18;x<46;x+=4){R('#15151a',x,92,2,2)}R('#bdb4a0',16,94,30,1);
  R('#2a1e14',24,98,14,6);R('#4a3424',25,98,12,2);R('#7a2a3a',25,99,12,3);R('#c9a24a',24,104,14,1);R('#c9a24a',25,104,1,2);R('#c9a24a',36,104,1,2);
  // ---- bar de mogno com decantadores ----
  sh(185,68,42,3,.3);
  R('#2a140e',186,52,40,16);R('#4a2418',186,52,40,2);R('#5a2e1e',187,52,38,1);
  for(let i=0;i<5;i++){R('#3a1c14',189+i*8,56,6,10);R('#5a2e1e',189+i*8,56,6,1)}
  R('#c9a24a',186,52,40,1);R('#c9a24a',186,66,40,1);R('#e8c860',186,67,40,1);
  for(const [x,c,h] of [[190,'#c8782a',9],[198,'#8a3a1a',12],[206,'#d8c060',8],[214,'#a8323e',10],[221,'#7a9a5a',9]]){
    R(c,x,52-h,5,h);R('#ffffff40',x+1,52-h+1,1,h-2);R('#e8e0d0',x+1,52-h-2,3,2);R('#c9a24a',x+2,52-h-3,1,1)}
  R('#e8e0d0',216,48,3,4);R('#ffffff60',216,48,1,4);
  // ---- sofá de couro branco com botões e mesa de centro de vidro ----
  sh(168,138,62,4,.3);
  R('#8a8274',170,108,58,32);R('#f0ece4',170,108,58,12);R('#fffdf6',171,108,56,1);R('#d8d0c0',171,119,56,1);
  for(let k=0;k<4;k++)for(let r=0;r<2;r++)R('#cfc7b6',178+k*14,111+r*5,1,1);
  R('#e8e2d4',172,121,26,14);R('#e8e2d4',200,121,26,14);R('#fffdf6',172,121,26,2);R('#fffdf6',200,121,26,2);R('#b8b09c',198,121,2,14);R('#b8b09c',172,134,54,1);R('#b8b09c',172,120,54,1);for(let q=0;q<3;q++){R('#cfc7b6',176+q*8,125,1,1);R('#cfc7b6',204+q*8,125,1,1)}
  R('#cfc7b6',170,112,5,26);R('#cfc7b6',223,112,5,26);R('#e8e2d4',171,112,3,24);R('#e8e2d4',224,112,3,24);
  R('#c9a24a',172,138,3,3);R('#c9a24a',224,138,3,3);R('#8a6a2a',172,140,3,1);R('#8a6a2a',224,140,3,1);
  R('#7a2a3a',174,114,8,7);R('#9a3a4a',174,114,8,2);
  sh(181,150,38,3,.3);
  ga(.5);R('#9ac0d0',182,141,36,10);R('#cfe4ee',183,142,12,2);ga(1);R('#c9a24a',182,141,36,1);R('#c9a24a',182,150,36,1);R('#c9a24a',182,141,1,10);R('#c9a24a',217,141,1,10);
  R('#e8c860',196,143,6,3);R('#d8ecf4',208,141,3,5);R('#a8323e',208,139,1,2);R('#a8323e',210,139,1,3);
  // ---- palmeiras em vasos dourados ----
  for(const [x,y] of [[12,130],[216,86]]){
    sh(x-1,y+17,14,3,.3);
    R('#8a6a2a',x,y+8,12,10);R('#c9a24a',x,y+8,12,2);R('#e8c860',x+1,y+8,10,1);R('#a8822e',x+2,y+11,8,1);R('#6a4a1a',x,y+16,12,2);
    R('#3a2418',x+1,y+6,10,3);
    R('#1f5a2e',x-2,y-4,16,13);R('#2f7a3e',x,y-6,12,9);R('#3f9a4e',x+2,y-8,8,7);R('#6ac06a',x+4,y-8,3,2);
    for(let q=0;q<5;q++){R('#1a4a26',x-2+q*3,y+1+(q%2)*2,3,1);R('#52b25a',x+q*2,y-4+(q%3),2,1)}
    R('#1a4a26',x+5,y-4,2,12)}
  // ---- porta de saída: tapete de entrada, batente e folhas com maçanetas douradas ----
  R('#5a1e2a',114,152,28,8);R('#7a2a3a',116,153,24,6);R('#c9a24a',114,152,28,1);
  R('#2a1e14',110,160,36,16);R('#c9a24a',110,160,36,1);R('#4a1624',113,162,14,14);R('#4a1624',129,162,14,14);R('#6a2234',114,163,12,2);R('#6a2234',130,163,12,2);
  R('#c9a24a',113,162,14,1);R('#c9a24a',129,162,14,1);R('#e8c860',125,168,2,4);R('#e8c860',129,168,2,4);
  // ---- cintilar dourado e luz geral ----
  for(let i=0;i<8;i++){const k=(Math.floor(t*2)+i*3)%8;if(k<2)R('#fff2c0',30+mod(i*47,180),50+mod(i*31,90),1,1)}
  if(dl<.55){luzJ(120,100,100,.16*(1-dl),.7,'255,226,150');luzJ(120,60,36,.18*(1-dl),.8,'255,236,190')}
  if(noite){const fl=.94+.06*Math.sin(t*9)*Math.sin(t*3.1);ga(.52*fl);R('#02030a',0,0,VW,VH);ga(1);luzJ(120,52,46,.22,.9,'127,224,192')}
}
// ---------- Boate ECLIPSE (nos becos; abre 20h–05h) ----------
const CLUBE=[{n:'Long neck',p:1500,l:32,v:1},{n:'Caipirinha',p:2000,l:42,v:2},{n:'Vodka com energético',p:2800,l:60,v:3},{n:'Dose de conhaque',p:3200,l:70,v:4}];
const DJTALK=[
 [['DJ Quaresma','Se o grave bater no peito, tá certo.'],['Você','E se bater no estômago?'],['DJ Quaresma','Aí você bebeu antes de comer.']],
 [['DJ Quaresma','Toco aqui desde a abertura. Meus ouvidos já pediram demissão.'],['DJ Quaresma','Mas o salário é bom. E o público, animado.']],
 [['DJ Quaresma','Tem noite que ninguém quer ir embora. Já vi gente dançar até o sol nascer na porta.'],['Você','E o dono?'],['DJ Quaresma','O dono prefere que ninguém saiba quem é o dono.']]];
const KAUETALK=[
 [['Kauê','Aqui a bebida é cara. A música é de graça.'],['Você','Dá pra perceber.']],
 [['Kauê','Precisa de bico? Às vezes falta gente pra carregar caixa de cerveja de madrugada. Quem sabe um dia.']],
 [['Kauê','Quem pede água aqui geralmente tá bebendo demais. Quem não pede... também.']]];
const BIATALK=[[['Bia','Dança comigo! Ninguém aqui te conhece, essa é a melhor parte.']],[['Bia','Eu vim pra esquecer a semana. Essa foi longa.']],[['Bia','Se o som estiver alto, ninguém ouve o que você pensa.']]];
const RAFATALK=[[['Rafa','Todo sábado é igual: eu juro que é o último e volto no outro.'],['Você','Eu entendo.']],[['Rafa','Aqui dentro não tem relógio. Só uma música que nunca termina.']]];
const TAVTALK=[[['Tavares','Esse lugar é mais caro que meu aluguel. Mas o aluguel não tem luz de laser.']],[['Tavares','Tem gente que vem aqui pra dançar. Eu venho pra não ficar em casa.']]];
const SEGTALK=[[['Segurança','Boa noite. A casa abre às oito e fecha às cinco.'],['Segurança','Dentro, o preço é por sua conta e risco.']],[['Segurança','Fila tem que ser em ordem. Ninguém fura a minha corda.']]];
const BOATE_DANC=[[84,98],[100,112],[132,100],[148,114],[116,128],[90,130],[160,102],[140,132],[106,90],[128,116],[72,112],[170,124]];
const BOATE_ENT=1000; // entrada: R$ 10,00 (vale até a boate fechar)
var boatePasse=-1;
function boatePorta(){
  if(dlg||P.dead)return;
  if(!aberto('boate'))return say(FECH.boate,4);
  if(clock<boatePasse)return go('boate',128,148);
  if((GC.tot||0)>=3){say('O segurança abre a corda sem dizer nada.',3);return go('boate',128,148)} // depois de 3 noites de trabalho, a casa não cobra mais entrada
  abrirPorta('Eclipse · Entrada '+fm(BOATE_ENT),()=>{
    if(money<BOATE_ENT)return talk([['Segurança','A entrada é '+fm(BOATE_ENT)+'. Sem isso, a corda não abre.']]);
    money-=BOATE_ENT;
    const h=hora(),resta=h>=20?29-h:5-h;boatePasse=clock+resta*PERIOD/12;
    say('Você paga a entrada: '+fm(BOATE_ENT)+'. Ela vale até a casa fechar.',4);
    go('boate',128,148);
  });
}
function abrirClube(){if(dlg||P.dead)return;relMeet('kaue');bagMode='clube';bagOpen=true;$('bag').hidden=false;ui=true;renderClube()}
function renderClube(){
  let h='<div class="it"><b>Kauê · Bar da Eclipse</b><span>O que vai ser?</span><span>'+fm(money)+'</span></div>';
  CLUBE.forEach((d,i)=>{h+='<div class="it"><span>'+d.n+' · '+fm(d.p)+'</span><button class="b" data-j="cb" data-k="'+i+'">Pedir</button></div>'});
  h+='<div class="it"><button class="b" data-j="cbt">Pedir trabalho</button><button class="b" data-j="cbc">Conversar</button><button class="b" data-x="1">Fechar</button></div>';
  $('bag').innerHTML=h;
}
function clubeBeber(i){
  const d=CLUBE[i];if(!d)return;
  let demitido=false;
  buy(d.p,()=>{P.L=Math.min(100,P.L+beber('clube'+i,d.l));P.V-=d.v;say('Kauê serve '+d.n.toLowerCase()+'. O grave faz o copo tremer.'+tolNote);
    if(GC.pediu){GC.cop=GC.cop||{};const nk=noiteKey();GC.cop[nk]=(GC.cop[nk]||0)+1;
      if(GC.cop[nk]>3){demitido=true;GC.pediu=false;GC.seq=0;GC.fora=nk+3;GC.cop={}}}});
  if(demitido){toggleBag();return talk([['Kauê','Quatro copos? Você bebe mais do que serve. Tá demitido da pista.'],['Kauê','Volta daqui a umas noites, quando eu esquecer isso.']])}
  renderClube();
}
// (o desenho da boate Eclipse agora fica em eclipse.js)
// ---------- Delegacia e pátio do guincho (lote ao lado do cemitério; o pátio fica atrás, junto da Rua 3) ----------
const PAT={x0:414,y0:511,x1:620,y1:556,vaga:[596,540],taxa:8000};
const PATGATE=[545,508,30,4];
var patioAberto=false;
const PATCARS=[[436,521],[470,521],[504,521],[436,541],[470,541],[504,541]];
SC.city.sol.push(PATGATE,[412,508,133,4],[575,508,47,4],[412,508,3,50],[619,508,3,50],[414,556,206,49],...PATCARS.map(([x,y])=>[x-14,y-6.5,28,13]),[578,513,40,16]);
OBS.city.push({x:517,y:608,my:-24,r:18,f(){entrar('delegacia',128,148)}});
SC.delegacia={w:240,x0:10,x1:230,y0:56,y1:156,sol:[[70,78,100,14],[12,60,44,50]]};
OBS.delegacia=[{x:120,y:84,my:-34,r:26,f(){policial()}},{x:30,y:98,my:-26,r:36,f(){presoFala()}},{x:128,y:160,f(){go('city',517,609)}}];
function patioDentro(){const [x,y]=dirigindo?[P.x,P.y]:[carro.x,carro.y];return carro.loc==='rua'&&x>PAT.x0&&x<PAT.x1&&y>PAT.y0&&y<PAT.y1}
function patioTick(){ // o portão volta a fechar quando o carro e o jogador já saíram do pátio
  if(!patioAberto)return;
  const dentro=(x,y)=>x>PAT.x0-36&&x<PAT.x1+36&&y>PAT.y0-36&&y<PAT.y1+36; // folga grande: o portão só fecha quando o carro inteiro já saiu
  if(!patioDentro()&&!dentro(P.x,P.y)&&!(carro.loc==='rua'&&dentro(carro.x,carro.y))){patioAberto=false;PATGATE[2]=30}
}

function policial(){if(dlg||P.dead)return;bagMode='pol';bagOpen=true;$('bag').hidden=false;ui=true;renderPol()}
function renderPol(){
  let h='<div class="it"><b>Policial</b><span>'+(patioDentro()?'Algum carro seu aqui?':'Pois não?')+'</span></div><div class="it"><button class="b" data-j="pcomo">O que é o pátio ali atrás?</button>';
  if(!docs.rg)h+='<button class="b" data-j="pdoc">Perguntar sobre documentos</button>';
  if(patioDentro()&&!patioAberto)h+='<button class="b" data-j="plib">Liberar meu carro ('+fm(PAT.taxa)+')</button>';
  $('bag').innerHTML=h+'<button class="b" data-x="1">Sair</button></div>';
}
function polDoc(){
  toggleBag();lembrar('pol2','Policial','Perdi o RG e a polícia não vai me ajudar com isso: todo mundo na delegacia já me viu bêbado pela rua. Devo ter perdido num porre. Melhor pedir ajuda a algum familiar. E o pátio só libera o carro porque eu pago a taxa.');
  talk([['Você','Perdi meu RG. Vocês podem me ajudar com os documentos?'],['Policial','Ha! Todo mundo aqui já te viu bêbado pela rua, rapaz.'],['Policial','Isso não é problema nosso. Você provavelmente perdeu num porre qualquer.'],['Policial','Procura ajuda de algum familiar. Aqui não vai resolver.'],['Policial','E só deixamos você tirar o carro do pátio porque você paga a taxa. Não confunde as coisas.']]);
}
function polComo(){
  toggleBag();lembrar('pol1','Policial','Carro guinchado vai para o pátio atrás da delegacia, junto da Rua 3. Para retirar, paga a taxa de '+fm(PAT.taxa)+' ao policial e ele abre o portão.');
  talk([['Você','O que é o pátio ali atrás?'],['Policial','Pátio do guincho. Carro apreendido ou largado onde não pode vai pra lá.'],['Policial','Pra retirar, paga a taxa de '+fm(PAT.taxa)+' aqui comigo e eu abro o portão.'],['Policial','Alcoolizado ao volante? Aí eu não libero. Simples assim.']]);
}
function polLiberar(){
  if(notaBebado()){toggleBag();return talk([['Policial','Você está com bafo de cachaça. Carro não sai com você nesse estado.'],['Policial','Volta quando estiver firme.']])}
  buy(PAT.taxa,()=>{patioAberto=true;PATGATE[2]=0;toggleBag();talk([['Policial','Pago. Portão aberto, pode retirar o carro.'],['Policial','E dirige direito, hein.']])});
}
const PRESO=['Eu só dormi na calçada. Dormir é crime agora?','Tá com cigarro aí? Não? Então some.','Me prenderam por cantar alto. Alto, mas afinado.','Amanhã de manhã eu saio. Sempre saio.','Esse banco é mais duro que a calçada, juro.'];
function presoFala(){if(dlg||P.dead)return;talk([['Preso',PRESO[Math.floor(Math.random()*PRESO.length)]]])}
function drawDelegacia(){
  // piso vinílico institucional com faixa-guia
  for(let y=40;y<176;y+=16)for(let x=0;x<240;x+=16){const q=mod(x*5+y*9,11);R((x+y)/16%2?'#5a606a':'#626872',x,y,16,16);R('#4e545e',x,y+15,16,1);R('#4e545e',x+15,y,1,16);if(q===2)R('#4a5058',x+5,y+7,6,1);if(q===7)R('#6e7480',x+2,y+2,5,1)}
  R('#2f4a82',112,96,32,80);R('#3a5a92',114,96,28,80);R('#2f4a82',126,96,4,80);
  g.globalAlpha=.15;R('#a8b0bc',116,96,24,80);g.globalAlpha=1;
  // parede em dois tons, faixa azul e rodapé
  R('#3a4558',0,0,240,40);R('#aab0ba',0,3,240,20);R('#9ca2ac',0,21,240,2);R('#2f4a82',0,23,240,4);R('#e8e0d0',0,23,240,1);R('#3a4558',0,27,240,11);
  for(let x=0;x<240;x+=8)R('#2f3a4a',x,27,1,11);R('#55688a',0,0,240,3);R('#1e2836',0,38,240,2);
  g.globalAlpha=.2;R('#5a5a4a',80,4,14,10);R('#5a5a4a',202,10,12,8);g.globalAlpha=1;
  // luminárias frias
  for(const lx of [60,138]){R('#5a6a7a',lx,0,30,3);R('#eef6fa',lx+2,1,26,1)}
  g.globalAlpha=.05;R('#e0f0ff',50,40,50,136);R('#e0f0ff',128,40,50,136);g.globalAlpha=1;
  // quadro de procurados
  R('#14161c',149,5,46,30);R('#2a2d33',150,6,44,28);R('#8a6a44',151,7,42,26);
  for(const [px,w] of [[153,12],[168,12],[183,8]]){R('#d9cfc0',px,9,w,14);R('#a8323e',px,9,w,2);R('#3a3a40',px+1,20,w-2,1)}
  R('#8a4a4a',156,12,6,6);R('#8a4a4a',171,12,6,6);R('#2a1e14',156,12,6,2);R('#2a1e14',171,12,6,2);R('#c9a07a',157,14,4,3);R('#c9a07a',172,14,4,3);R('#6a6a72',185,13,4,5);
  R('#e8e0d0',156,25,14,6);R('#3a3a40',157,27,10,1);R('#e8c14a',176,26,10,5);R('#3a3a40',177,28,7,1);
  // relógio de parede
  R('#14161c',23,7,22,22);R('#e8e0d0',24,8,20,20);R('#1b1d26',26,10,16,16);R('#e8e0d0',27,11,14,14);R('#1b1d26',33,12,1,7);R('#1b1d26',33,18,5,1);R('#a8323e',33,18,1,1);
  for(const [a,b] of [[33,11],[33,24],[27,17],[40,17]])R('#1b1d26',a,b,1,1);
  // bandeiras no mastro
  R('#8a8e96',62,4,1,32);R('#c9a24a',61,3,3,2);R('#3a8a4a',63,6,12,9);R('#e8c14a',65,8,8,5);R('#2f5a9a',68,9,3,3);
  R('#8a8e96',82,4,1,32);R('#c9a24a',81,3,3,2);R('#e8e0d0',83,6,12,9);R('#a8323e',83,6,12,3);R('#2f4a82',88,10,3,3);
  // brasão
  R('#c9a24a',100,6,14,16);R('#2f4a82',102,8,10,10);R('#e8e0d0',106,9,2,8);R('#e8e0d0',103,12,8,2);R('#c9a24a',102,18,10,2);R('#e0bf68',100,6,14,1);
  // armário de arquivo e extintor
  R('#0000002a',200,54,22,2);R('#4a5260',200,38,22,17);R('#6a7280',200,38,22,1);for(const y of [42,47,51])R('#3a4250',201,y,20,1);R('#b8bec6',209,40,4,1);R('#b8bec6',209,45,4,1);R('#b8bec6',209,49,4,1);R('#d9cfc0',214,36,6,2);
  R('#a8323e',226,42,5,12);R('#c84a52',226,42,2,12);R('#2a2a30',227,40,3,2);R('#2a2a30',230,41,3,1);R('#e8e0d0',227,47,3,2);R('#a8323e',225,38,7,2);
  // balcão com divisória de acrílico, computador e papéis
  R('#0000002a',70,92,100,3);R('#2a2014',69,77,102,16);R('#4a3a28',70,78,100,14);R('#6a5238',70,78,100,3);R('#7a6248',70,78,100,1);R('#3a2c1c',70,88,100,4);
  for(let x=74;x<168;x+=24)R('#3e3020',x,82,20,5);
  g.globalAlpha=.35;R('#c8dce8',70,62,14,16);R('#c8dce8',156,62,14,16);g.globalAlpha=1;R('#8a9aa8',70,62,1,16);R('#8a9aa8',83,62,1,16);R('#8a9aa8',156,62,1,16);R('#8a9aa8',169,62,1,16);R('#e8f4fa',71,63,1,6);R('#e8f4fa',157,63,1,6);
  R('#d8d0c0',88,71,18,8);R('#6c6670',90,72,14,6);R('#2a3a4a',91,73,12,4);R('#5ab0d0',92,74,6,1);R('#3a8a5a',92,75,4,1);R('#c8c0b0',94,78,6,1);
  R('#e8e0d0',129,71,10,7);R('#d9cfc0',130,72,8,6);R('#3a3a40',131,74,5,1);R('#3a3a40',131,76,4,1);R('#2f4a82',140,73,4,3);R('#14161c',144,74,6,2);
  person(120,77,{h:'#14161c',s:'#c9a07a',b:'#2f4a82',l:'#14161c'});R('#14161c',115,59,10,2);R('#2f4a82',117,57,6,3);R('#d8c060',119,58,2,1);R('#d8c060',123,70,2,2);
  g.font='9px Pixelify Sans,monospace';g.fillStyle='#e8e0d0';g.fillText('DELEGACIA',92,100,56);
  // cela: chão, paredes riscadas, cama, vaso e grade com fechadura
  R('#14161c',11,59,50,54);R('#1b1d26',12,60,48,52);R('#4a4f58',14,62,44,48);R('#2a2d33',14,62,44,3);
  for(let y=66;y<110;y+=8)R('#42474f',14,y,44,1);
  for(let k=0;k<5;k++)R('#7a7e86',17+k*2,67,1,5);R('#7a7e86',16,69,10,1);R('#7a7e86',30,67,1,5);R('#7a7e86',32,67,1,5);
  R('#8a8e96',44,66,10,8);R('#aab0b8',45,67,8,4);R('#6a8aa0',47,68,4,2);R('#6a6e76',46,74,6,3);
  R('#3a3a40',16,100,34,2);R('#6a5a44',16,92,34,8);R('#7a6a54',16,92,34,1);R('#d9cfc0',16,92,10,3);R('#5a4a38',30,95,12,2);
  person(32,88,{h:'#2a1e14',s:'#c9a07a',b:'#7a6a5a',l:'#3a3a46'});
  for(let x=16;x<58;x+=6){R('#5a5e66',x,64,2,44);R('#aab0b8',x,64,1,44)}
  R('#5a5e66',14,64,44,2);R('#aab0b8',14,64,44,1);R('#5a5e66',14,86,44,2);R('#aab0b8',14,86,44,1);R('#c9a24a',52,82,4,4);R('#1b1d26',53,83,2,2);
  // banco de espera metálico
  R('#0000002a',176,130,44,3);R('#3a3e46',176,116,44,3);R('#5a5e66',176,118,44,6);R('#7a7e86',176,118,44,1);for(let x=178;x<220;x+=4)R('#4a4e56',x,119,1,4);
  R('#2a1e14',180,124,3,8);R('#2a1e14',212,124,3,8);R('#3a3e46',180,124,1,8);R('#3a3e46',212,124,1,8);R('#d9cfc0',200,116,5,2);
  // capacho
  R('#2e2418',111,159,34,17);R('#4a3624',112,160,32,16);for(let x=114;x<142;x+=3)R('#3e2c1c',x,161,1,14);
}
function drawPolicia(){
  if(VX1<408||VX0>628||VY1<496||VY0>612)return;
  const night=daylight()<.5,cs=['#a8323e','#2f5f9a','#d8d4c8','#3a3d46','#c9a24a','#3a7a5a'];
  // pátio do guincho: asfalto velho, vagas pintadas, óleo e remendos
  R('#3a3631',414,511,206,45);
  for(let i=0;i<40;i++)R(['#2f2b26','#48423a','#4a443c'][i%3],418+mod(i*47,196),514+mod(i*29,38),2,1);
  R('#2b2824',440,544,36,1);R('#2b2824',520,516,24,1);R('#1f1c19',552,528,8,5);R('#1f1c19',528,547,6,4);
  R('#322e2a',466,550,18,5);R('#44403a',466,550,18,1);R('#2a2632',486,529,7,3);R('#3a4a44',488,529,2,1);
  for(const x of [419,453,487,521])R('#7a766c',x,513,1,17);for(const x of [419,453,487,521])R('#6a665e',x,533,1,17);
  for(let y=512;y<556;y+=6)R('#5a544a',559,y,2,3);
  PATCARS.forEach(([x,y],i)=>{const k=(i%2)?4:0,spr=carSpr(CARMOD[i%CARMOD.length],CARCOL[(i*3+1)%CARCOL.length],k);if(spr)g.drawImage(spr,x-22,y-22);else R(cs[i%6],x-14,y-6,28,13)});
  // cones perto do portão
  for(const [cx2,cy2] of [[538,513],[524,551]]){R('#0000002a',cx2-1,cy2+5,7,1);R('#e8872b',cx2+2,cy2,2,1);R('#e8872b',cx2+1,cy2+1,4,2);R('#e8e0d0',cx2+1,cy2+3,4,1);R('#e8872b',cx2,cy2+4,6,1);R('#2a2a30',cx2-1,cy2+5,8,1)}
  // guincho (caminhão plataforma)
  R('#00000040',578,528,40,3);R('#8a6a1a',577,514,14,14);R('#d9a02a',578,515,12,12);R('#e8b840',578,515,12,1);R('#b8841f',578,524,12,3);R('#9ac0d0',580,517,3,8);R('#c4dceb',580,517,1,4);
  R('#3a3a40',590,516,29,11);R('#4a4a50',591,517,27,9);R('#6a6a72',591,517,27,2);for(let k=0;k<5;k++)R('#3a3a40',594+k*5,519,1,6);R('#e8c14a',591,525,27,1);
  R('#2a2a30',600,512,2,6);R('#2a2a30',600,512,12,2);R(Math.floor(clock*4)%2?'#e8872b':'#7a4a1a',581,513,4,2);
  R('#14141a',582,527,6,3);R('#14141a',604,527,6,3);R('#14141a',612,527,6,3);
  // cerca de tela com arame farpado
  R('#8a8e96',412,505,210,1);R('#4a4e56',412,507,210,4);
  for(let x=412;x<620;x+=2)R(mod(x,4)?'#6a6e76':'#5a5e66',x,507+mod(x,4)/2,1,1);
  for(let x=412;x<622;x+=3)R('#9aa0a8',x,503,1,1);R('#6a6e76',412,504,210,1);
  for(let x=412;x<=620;x+=8){R('#6a6e76',x,504,2,8);R('#8a8e96',x,504,1,8)}
  R('#6a6e76',412,508,2,50);R('#6a6e76',619,508,2,50);R('#8a8e96',412,508,1,50);R('#8a8e96',619,508,1,50);
  for(let y=510;y<556;y+=3){R('#4a4e56',413,y,1,1);R('#4a4e56',620,y+1,1,1)}
  if(patioAberto){R('#4a4e56',542,505,3,7);R('#4a4e56',575,505,3,7);R('#8a8e96',538,505,5,1);R('#e8c14a',542,504,3,1);R('#e8c14a',575,504,3,1)}
  else{R('#4a4e56',544,504,32,9);R('#9aa0a8',545,505,30,7);R('#4a4e56',546,507,28,3);for(let x=547;x<575;x+=4)R('#7a7e86',x,505,1,7);R('#2a2d33',558,505,4,7);R('#c9a24a',559,508,2,2);R('#a8323e',548,505,8,2);R('#e8e0d0',566,505,8,2)}
  // câmera de vigilância no poste do portão
  R('#2a2d33',577,500,2,6);R('#d8d4c8',575,498,6,3);R('#3a3d46',574,499,2,2);R(Math.floor(clock*2)%2?'#e04040':'#5a2020',580,498,1,1);
  // prédio da delegacia: laje com platibanda, máquinas e giroflex
  R('#00000040',416,605,206,3);
  R('#2a3648',414,556,206,13);R('#3a4a62',415,557,204,11);R('#4e617d',414,556,206,2);R('#2a3648',414,567,206,2);
  for(let i=0;i<20;i++)R('#33415a',418+mod(i*37,196),559+mod(i*7,7),2,1);
  R('#5a5e66',438,558,20,9);R('#8a8e96',440,559,16,7);R('#a8acb4',440,559,16,1);R('#5a5e66',442,561,12,3);pkDisc('#4a4e56',448,562,2,2);
  R('#5a5e66',568,558,20,9);R('#8a8e96',570,559,16,7);R('#a8acb4',570,559,16,1);R('#5a5e66',572,561,12,3);pkDisc('#4a4e56',578,562,2,2);
  const f=Math.floor(clock*4)%2;R('#1e2230',504,557,26,6);R(f?'#e04040':'#2a2f3a',505,558,12,4);R(f?'#2a2f3a':'#4a7ae0',517,558,12,4);
  if(night){g.globalAlpha=.25;R(f?'#e04040':'#4a7ae0',f?499:513,553,22,12);g.globalAlpha=1}
  R('#2a2d33',598,545,2,13);R('#2a2d33',594,548,10,1);R('#2a2d33',596,551,6,1);R('#a8323e',598,544,2,1);
  // fachada azul e branca: reboco, faixa, janelas gradeadas, brasão, bandeira e porta de vidro
  R('#c9ccd4',414,569,206,36);R('#aeb2ba',414,569,206,2);R('#d8dbe2',414,571,206,1);R('#00000030',414,598,206,7);
  R('#9a9ea6',414,569,1,36);R('#9a9ea6',619,569,1,36);
  g.globalAlpha=.18;R('#5a5a4a',414,598,206,7);R('#6a6a5a',470,586,8,10);R('#6a6a5a',600,572,6,12);g.globalAlpha=1;
  R('#2f4a82',414,579,206,6);R('#e8e0d0',414,579,206,1);R('#1e3462',414,584,206,1);
  for(const x of [430,458,556,584]){
    R('#1e2230',x-1,587,18,13);R('#2a2f3a',x,588,16,11);R(night?'#e6d48a':'#7fa0b8',x+1,589,14,9);R(night?'#f0e0a0':'#a8c4d4',x+1,589,14,2);
    R('#2a2f3a',x+5,589,1,9);R('#2a2f3a',x+10,589,1,9);
    for(let k=2;k<15;k+=3)R('#4a4e56',x+k,588,1,11);R('#4a4e56',x,593,16,1);
    R('#e0e2e8',x-1,599,18,1);R('#8a8e96',x-1,600,18,1);
  }
  R('#c9a24a',472,571,10,12);R('#2f4a82',473,572,8,8);R('#e8e0d0',476,573,2,6);R('#e8e0d0',474,575,6,2);R('#c9a24a',473,580,8,2);R('#e0bf68',472,571,10,1);
  R('#6a6e76',552,571,1,12);R('#8a8e96',552,571,1,1);R('#3a8a4a',553,572,9,6);R('#e8c14a',555,573,5,4);R('#2f5a9a',556,574,3,2);
  R('#14161c',502,580,30,25);R('#1b1d26',503,581,28,24);R('#3a5a8a',505,583,11,22);R('#3a5a8a',518,583,11,22);R('#e8e0d0',516,583,2,22);
  R(night?'#c8b878':'#6a8aaa',506,584,9,12);R(night?'#c8b878':'#6a8aaa',519,584,9,12);R('#ffffff40',506,584,2,10);R('#ffffff40',519,584,2,10);R('#b8bec6',514,592,1,3);R('#b8bec6',520,592,1,3);
  R('#8a8478',500,604,34,1);R('#a8a296',500,603,34,1);
  R('#0e1a3a',485,570,64,9);R('#e8e0d0',485,570,64,1);g.font='7px Pixelify Sans,monospace';g.fillStyle='#e8e0d0';g.fillText('POLÍCIA',497,577,40);
  // câmera no canto do prédio e lâmpada sobre a porta
  R('#d8d4c8',417,571,6,3);R('#3a3d46',416,572,2,2);R('#2a2d33',420,569,1,2);
  R('#2a2d33',514,579,6,1);R(night?'#fff2c0':'#d8d4c8',515,580,4,1);if(night){g.globalAlpha=.25;R('#fff2c0',508,580,18,10);g.globalAlpha=1}
}
function drawOeste(){
  const E=6;
  R('#2a2d38',X0,0,E-X0,352);R('#20222a',X0,352,E-X0,368);
  R('#20222a',E,352,714,368);for(let y=362;y<700;y+=40)R('#262832',E,y,708,2);
  // fachadas ao norte da Rua 1
  [[-620,-545,'#4a4f5c'],[-545,-470,'#3c4450'],[-470,-380,'#464c58'],[-380,-300,'#4a4f5c'],[-300,-215,'#5a4f55'],[-215,-130,'#4d5a58'],[-130,-50,'#4f4a60'],[-50,0,'#5c5648']].forEach(([a,b,c],i)=>{
    if(b<VX0||a>VX1)return;
    bFac(a,0,b-a,56,c,i*5+4,1);
    R(shd(c,.66),a,0,b-a,2);R(shd(c,1.22),a,2,b-a,1); // platibanda
  });
  // terrenos vazios
  ground(-380,232,320,123,'#403a31',5);ground(-165,322,171,123,'#403a31',9);
  band(X0,E,56);drawTerminal();
  drawCurve();drawParque();drawCabana();
  band(-60,E,232);
  vband(-470,128,696);
  asfalto(-398,371,20,58);if(clip(-398,371,20,58)){rc(RUA.gui,-398,371,20,1);rc('#5c5a56',-398,372,20,1);rc(RUA.sar,-398,373,20,2);rc(RUA.sar,-398,425,20,2);rc('#45464b',-398,427,20,1);rc(RUA.gui,-398,428,20,1)}
  // quarteirão ao norte do vazio
  bld(-380,146,142,86,'#4d5a58',3);bld(-214,146,220,86,'#5a4f55',5);
  drawBeco();
  // labirinto de becos
  R('#35363e',LAB[0],LAB[1],LAB[2],LAB[3]);
  for(let y=LAB[1]+6;y<LAB[1]+LAB[3];y+=20)R('#2f3038',LAB[0],y,LAB[2],1);
  bld(-356,445,56,135,'#3f3a45',7);drawBoateFachada();bld(-190,445,100,90,'#4a4350',11);bld(-276,559,90,30,'#3d4450',2);bld(-162,559,72,30,'#453c40',9);
  bld(-66,445,72,52,'#40454a',13);bld(-66,521,72,68,'#404a52',17);
  for(const [x,y] of [[-296,520],[-178,548],[-84,470],[-370,592],[-62,596]]){R('#1f3f28',x,y,8,6);R('#2c5a38',x+1,y,3,2)}
  R('#6a4a32',-270,540,10,8);R('#7a5a3a',-270,540,10,2);R('#33363f',-210,545,16,5);R('#33363f',-130,575,14,4);
  // Rua 4 e tapume a leste
  band(X0,714,605);
  asfalto(-454,602,58,34);R('#6f6c66',-454,621,2,2);R('#6f6c66',-398,621,2,2);
  // áreas escuras (becos)
  g.globalAlpha=.4;for(const r of DARK)R('#05030c',r[0],r[1],r[2],r[3]);g.globalAlpha=1;
  drawBoateNeon();
}
LAMPD.push([-600,146],[-516,146]);
for(const l of LAMPD)if([146,322,508,695].includes(l[1]))l[1]-=6; // poste no centro da calçada, como na área residencial
for(const [x,b] of LAMPD)ovr('city',x-6,b-28,14,30,b,()=>drawLamp(x,b)); // poste por cima de quem passa atrás
const LAMPS=LAMPD.map(([x,b])=>[x+1,b-20]);LAMPS.push([282,362],[230,342]);

// ---------- Ferro-velho (interior) ----------
const CAN_PRICE=40; // preço base da latinha (centavos)
const canPrice=()=>{const r=(REL.zeca&&REL.zeca.conf)||0;return r>=10?100:r>=7?80:r>=4?70:CAN_PRICE}; // reputação com o Zeca: 0-3 paga 0,40; 4-6 paga 0,70; 7-9 paga 0,80; 10 paga 1,00
let jmet=false,jobTip=false;
const JINTRO=[
 ['Zeca','Fala, rapaz. Latinha, cobre, ferro velho... compro tudo que pesa.'],
 ['Zeca','Latinha eu pago '+fm(CAN_PRICE)+' cada. Não é muito, mas é dinheiro na mão.'],
 ['Você','Já é alguma coisa. Obrigado.'],
 ['Zeca','Quando tiver latinha, é só chegar. Pode perguntar o que quiser também.']
];
const JJOB=[
 [['Você','Você sabe de algum emprego por aqui?'],['Zeca','Emprego de verdade tá difícil, rapaz. Mas o mercado aqui da rua anda precisando de gente pra descarregar caixa.'],['Zeca','Fala com o dono. Chega cedo, que o caminhão não espera ninguém.'],['Você','Descarregar caixa... Qualquer coisa é melhor que nada.']],
 [['Zeca','O pessoal do mercado paga no fim do turno. Pouco, mas paga.'],['Zeca','Procura lá. Chega cedo.']]
];
function zecaPaga(fim){
  NT.zamigo=2;money+=1500;relAdd('zeca',1);
  lembrar('zeca3','Zeca','Contei ao Zeca que o amigo dele está bem. Ele agradeceu e me deu R$ 15,00.');
  talk([['Você','Falei com seu amigo no parque. Ele passa bem.'],['Zeca','Que alívio, rapaz. Obrigado por ajudar um velho amigo.'],['Zeca','Toma aqui '+fm(1500)+' pelo trabalho. Não é muito, mas vem de coração.']],()=>{say('Zeca me deu '+fm(1500)+' por ajudar o amigo.',4);if(fim)fim()});
}
function zeca(){
  if(dlg||P.dead)return;
  jmet=true;relMeet('zeca');
  if(REL.zeca.conf>=10&&!NT.sacoRef)return zecaPresente(openJunk);
  if(NT.zamigo===1&&NT.zvisita)return zecaPaga(openJunk);
  openJunk();
}
function openJunk(){if(dlg||P.dead)return;bagMode='junk';bagOpen=true;$('bag').hidden=false;ui=true;renderJunk()}
function renderJunk(){
  const n=pack.lata;
  let h='<div class="it"><b>Zeca · Ferro-velho</b><span>'+fm(money)+'</span></div>';
  h+='<div class="it"><span>Fala, rapaz! Compro latinha, cobre, ferro... tudo que pesa. Latinha eu pago '+fm(canPrice())+' cada.</span></div>';
  h+='<div class="it"><span>Latinhas: '+n+' × '+fm(canPrice())+' = '+fm(n*canPrice())+'</span><button class="b" data-j="sell">Vender</button></div>';
  h+='<div class="it"><button class="b" data-j="job">Perguntar sobre emprego</button><button class="b" data-j="zrum">Rumores da cidade</button>'+zMendBtn()+''+((NT.genRej||NT.genPerg)?'<button class="b" data-j="gper" data-k="z">Perguntar sobre Gennaro</button>':'')+(NT.padMorto?'<button class="b" data-j="zadm">Admitir o que fez</button>':NT.portaEx?'<button class="b" data-j="zsin">Perguntar sobre o sinal</button>':'')+'<button class="b" data-x="1">Fechar</button></div>';
  $('bag').innerHTML=h;
}
function zecaPresente(fim,pre){ // reputação 10: o Zeca dá um saco reforçado (25 latinhas) que substitui o saco atual
  NT.sacoRef=1;sack=true;
  lembrar('zeca4','Zeca','Cheguei a 10 de reputação com o Zeca. Ele me deu um saco reforçado: agora cabem 25 latinhas.');
  const L=[];if(pre)L.push(['Zeca',pre]);
  L.push(['Zeca','Rapaz, você já é de casa. Agora pago '+fm(canPrice())+' cada latinha, o melhor preço do ferro-velho!'],['Zeca','E toma isto aqui: um saco reforçado, de lona grossa. Cabem 25 latinhas e não rasga.'],['Zeca','Esse substitui o seu. Aproveita, que você merece.']);
  talk(L,()=>{say('Ganhei um saco reforçado do Zeca. Agora cabem 25 latinhas.',6);if(fim)fim()});
}
function sellCans(){
  if(!pack.lata){say('Sem latinhas para vender.');return}
  const n=pack.lata,p0=canPrice(),v=n*p0;money+=v;pack.lata=0;relAdd('zeca',1);
  const p1=canPrice();
  if(REL.zeca.conf>=10&&!NT.sacoRef){if(bagOpen)toggleBag();return zecaPresente(openJunk,'Zeca pesa as latinhas: '+n+' por '+fm(v)+'.')}
  say('Zeca pesa as latinhas: '+n+' por '+fm(v)+'.'+(p1>p0?' Você é de confiança: agora pago '+fm(p1)+' cada.':''),p1>p0?6:undefined);renderJunk();
}
// depois da primeira dungeon: "Contar sobre o Mendigo" (pede confirmação), depois "Sobre o mendigo" quando já contou e já perguntou da torre
function zMendBtn(){
  if(!(NT.dun&&NT.dun.fim))return '<button class="b" data-j="zmend">Perguntar sobre o mendigo</button>';
  if(NT.zcont&&NT.ztor)return '<button class="b" data-j="zsob">Sobre o mendigo</button>';
  return '<button class="b" data-j="zcont">Contar sobre o Mendigo</button>';
}
function zecaPainel(h){bagMode='junk';bagOpen=true;$('bag').hidden=false;ui=true;$('bag').innerHTML=h}
function zecaX(j){
  if(j==='zcont'){
    if(NT.zcont)return zecaOpcoes(),true;
    $('bag').innerHTML='<div class="it"><b>Zeca · Ferro-velho</b><span>Você deseja realmente contar a ele?</span></div><div class="it"><button class="b" data-j="zcsim">Sim</button><button class="b" data-j="zcnao">Não</button></div>';
    return true;
  }
  if(j==='zcnao'){toggleBag();return true}
  if(j==='zcsim'){
    toggleBag();NT.zcont=1;
    lembrar('zeca6','Zeca','Contei ao Zeca o que vi na Torre Ônix. Ele disse que nessa cidade as coisas ficam estranhas quando se dorme.');
    talk([['Você','Zeca, o seu amigo... eu fui na torre. Debaixo dela. Vi coisas que não sei explicar.'],['Zeca','Nessa cidade as coisas ficam estranhas quando a gente dorme, rapaz. Sempre foi assim.']],zecaOpcoes);
    return true;
  }
  if(j==='ztor'){
    toggleBag();NT.ztor=1;
    lembrar('zeca7','Zeca','O Zeca disse que no centro não tem mais nada para saber sobre a torre. Para saber mais, tentar pegar um ônibus.');
    talk([['Você','E a torre? Tem mais alguma coisa que eu deva saber?'],['Zeca','No centro não existe mais nada pra saber, rapaz. Se quer ir mais fundo, tenta pegar um ônibus.']]);
    return true;
  }
  if(j==='zsob'){toggleBag();talk([['Você','Sobre o mendigo...'],['Zeca','Já te contei o que eu sei, rapaz.']]);return true}
  if(j==='zadm'){
    toggleBag();
    lembrar('zeca9','Zeca','Contei ao Zeca que matei o padre. Ele disse que a cidade consome muito mais do que horas dormidas, e que às vezes vidas pagam.');
    talk([['Você','Zeca... eu matei o padre. Com a faca. Dentro da igreja.'],['Você','Eu queria o terço branco, e ele não reagiu. Ele só ficou lá, de braços abertos.'],['Zeca','...'],['Zeca','Essa cidade consome muito mais do que horas dormidas, rapaz. Às vezes, vidas pagam.']]);
    return true;
  }
  if(j==='zsin'){
    toggleBag();
    lembrar('zeca8','Zeca','O Zeca disse para falar com o padre sobre o sinal da porta. Se precisar, dá para dar um susto nele com umas coisas que vendem no Tem Tudo Store.');
    talk([['Você','Zeca, vi um sinal numa porta. Você sabe de alguma coisa?'],['Zeca','Sinal de porta é assunto de padre, rapaz. Vai ver com ele.'],['Zeca','E se ele fizer corpo mole... dá pra dar um sustinho nele. Umas coisas que vendem no Tem Tudo Store ajudam.']]);
    return true;
  }
  return false;
}
function zecaOpcoes(){
  zecaPainel('<div class="it"><b>Zeca · Ferro-velho</b><span>...</span></div><div class="it">'+(NT.ztor?'':'<button class="b" data-j="ztor">Perguntar sobre a torre</button>')+'<button class="b" data-x="1">Sair</button></div>');
}
function zecaRum(){ // rumores: o Zeca só indica o bar; a conversa que aciona a quest do mendigo é "Perguntar sobre o mendigo"
  toggleBag();
  lembrar('zeca5','Zeca','O Zeca disse que todo dia tem coisa nova para ouvir no bar. É só chegar e escutar.');
  talk([['Você','Alguma novidade pela cidade?'],['Zeca','Novidade, rapaz? Quem me conta é o bar. Todo dia tem coisa nova pra ouvir lá.'],['Zeca','É só chegar, pedir alguma coisa e escutar. Quem fala muito, solta muita coisa.']]);
}
function zecaMend(){
  toggleBag();
  const a=NT.zamigo||0;
  if(a===0){
    NT.zamigo=1;
    lembrar('zeca2','Zeca','O mendigo do parque abandonado, perto do ferro-velho, já foi amigo do Zeca. Ele pediu para passar lá e ver como o amigo está. Disse que o amigo sabe das coisas da cidade: se eu o pegar sóbrio, devo perguntar a ele sobre rumores.');
    return talk([['Você','Me fala do mendigo da rua.'],['Zeca','Você viu o mendigo caído na rua, rapaz?'],['Zeca','A gente já foi muito amigo, sabia? Antes da bebida levar ele.'],['Zeca','Ele mora no parque abandonado aqui perto.'],['Zeca','Quando ele se recuperar, passa lá e vê como ele está. Eu ficaria grato.'],['Zeca','E olha: ele sabe das coisas. Se pegar ele sóbrio, pergunta sobre rumores pra ele.']]);
  }
  if(a===1){
    if(!NT.zvisita)return talk([['Você','Sobre o mendigo...'],['Zeca','Nada novo. Só aquele meu amigo, no parque abandonado... Passa lá quando puder, vê se ele tá bem. E lembra: sóbrio, ele sabe das coisas.']]);
    return zecaPaga();
  }
  talk([['Você','Sobre o mendigo...'],['Zeca','Por enquanto, nada que valha a pena contar. Mas obrigado de novo pelo meu amigo.']]);
}
function junkJob(){
  jobTip=true;toggleBag();lembrar('zeca1','Zeca','O mercado da rua precisa de gente pra descarregar caixa. Falar com o dono e chegar cedo.');
  const i=NT.zeca=(NT.zeca||0);NT.zeca++;
  const l=JJOB[i%JJOB.length].slice();
  if(torporAcima(60))l.push(['Zeca','Mas olha... com esse cheiro de cachaça, vão te dar um pé na bunda.'],['Zeca','Vai sóbrio, hein? Caixa pesada e mão tremendo não combinam.']);
  talk(l);
}
function drawJunk(){
  // Ferro-velho por dentro: galpão apinhado de sucata. Só visual (colisão, diálogos e lógica intocados).
  const T=t,ga=a=>{g.globalAlpha=a},sh=(x,y,w,h)=>{ga(.35);R('#0a0a10',x,y,w,h);ga(1)};
  // ---------- piso de concreto sujo: placas, juntas, rachaduras, óleo, ferrugem, pegadas ----------
  R('#5c5a54',0,36,240,140);
  for(let y=36,j=0;y<176;y+=28,j++)for(let x=(j%2)*16-16,i=0;x<240;x+=32,i++){
    const q=rhs(x+77,y+31);R(q<.33?'#57554f':q<.66?'#5f5d57':'#625f58',x+1,y+1,31,27);R('#4a4843',x,y,32,1);R('#4a4843',x,y,1,28);
    if(q>.82){R('#46443f',x+6,y+9,1,4);R('#46443f',x+7,y+13,3,1);R('#46443f',x+10,y+14,1,4)}
    if(q<.12)R('#6a5a44',x+12,y+6,6,3);
  }
  ga(.55);R('#2a2826',150,148,14,5);R('#2a2826',152,146,8,2);R('#2a2826',36,116,12,4);R('#2a2826',96,124,8,3);R('#2a2826',190,64,10,3);ga(1); // manchas de óleo
  R('#3a3e48',172,146,7,1);R('#4a5060',174,145,3,1); // brilho numa poça
  R('#7a5a3a',72,140,5,2);R('#6a4a2a',140,90,4,2);R('#6a4a2a',58,102,3,2); // ferrugem no chão
  for(let i=0;i<6;i++){R('#4e4c47',120+(i%2)*6,74+i*14,3,2);R('#4e4c47',130+(i%2)*6,80+i*14,3,2)} // pegadas no corredor
  for(let x=60;x<100;x+=4){R('#4f4d48',x,128,2,1);R('#4f4d48',x+1,133,2,1)} // marcas do carrinho
  // ---------- parede de fundo: chapa ondulada, ferrugem e escorridos ----------
  R('#4a4f55',0,0,240,36);R('#6f757c',0,0,240,3);for(let x=0;x<240;x+=8){R('#3d4247',x,3,1,33);R('#565b62',x+4,3,1,33)}
  R('#5a4a3a',0,30,240,6);R('#3a3a36',0,34,240,2);
  ga(.5);R('#7a4a2a',30,3,6,20);R('#7a4a2a',150,6,4,26);R('#7a4a2a',226,3,5,14);R('#3a2a1a',60,20,10,14);ga(1);
  // quadro de ferramentas (esquerda)
  R('#3a3a36',6,6,36,24);R('#6a5a44',7,7,34,22);for(let i=0;i<34;i+=4)for(let j=0;j<22;j+=4)R('#5a4a36',7+i,7+j,1,1);
  R('#8a8a8a',10,9,2,10);R('#a8532f',9,8,4,3);R('#8a8a8a',16,9,8,2);R('#8a8a8a',22,11,2,7);R('#c9ccd0',28,9,2,12);R('#2a2f3a',27,20,4,2);R('#a8532f',34,9,3,9);R('#8a8a8a',33,18,5,2);R('#c9ccd0',12,22,10,2);R('#8a8a8a',26,24,12,2);
  // calendário velho e cartaz "compra-se latinha"
  R('#d9cfc0',46,6,12,16);R('#a8323e',46,6,12,4);for(let i=0;i<9;i++)R('#6a6460',48+(i%3)*3,12+(i/3|0)*3,2,1);R('#c8a878',46,20,12,2);
  R('#e8e0c8',178,8,22,14);R('#a8323e',180,10,18,3);R('#3a3a40',180,15,16,1);R('#3a3a40',180,18,12,1);R('#c9ccd0',192,17,4,4);R('#8a8a8a',193,18,2,2);
  // relógio
  R('#2a2a30',60,8,8,8);R('#d9cfc0',61,9,6,6);R('#2a2a30',64,10,1,3);R('#2a2a30',64,12,2,1);
  // portão de enrolar (direita), meio aberto, escuro embaixo
  R('#2a2d33',204,2,34,34);R('#7a7f86',206,4,30,18);for(let y=6;y<22;y+=3)R('#5f646b',206,y,30,1);R('#8a8f96',206,4,30,1);
  R('#0e0e12',206,22,30,12);R('#3a3d44',206,22,30,1);R('#e8c14a',205,26,1,8);R('#2a2a30',205,28,1,2);
  // bandeira de time e pichação
  R('#6a6e76',158,4,1,14);R('#2a2a30',159,5,10,7);R('#e8e0d0',161,6,6,1);R('#e8e0d0',161,9,6,1);
  ga(.8);R('#c43d6b',176,26,2,6);R('#c43d6b',178,30,4,2);R('#c43d6b',182,26,2,6);R('#3dc4a8',186,27,6,1);R('#3dc4a8',188,28,2,4);ga(1);
  // extintor e correntes penduradas
  R('#a8323e',72,24,4,9);R('#c84a52',72,24,1,9);R('#2a2a30',73,22,2,2);
  for(let y=4;y<30;y+=3){R('#6a6e76',44,y,1,2);R('#6a6e76',236,y+(y%6?0:1),1,2)}R('#5a5e66',43,30,3,3);
  // placa luminosa
  R('#2a1e14',70,8,100,20);R('#e8c14a',72,10,96,16);R('#2a1e14',74,12,92,12);
  g.font='9px Pixelify Sans,monospace';g.fillStyle='#e8c14a';g.fillText('LATINHA '+fm(canPrice()),88,21,70);
  // ---------- canto superior esquerdo: prateleira de aço com peças ----------
  sh(12,52,46,4);
  R('#3a3d44',12,34,2,20);R('#3a3d44',54,34,2,20);
  for(const sy of [36,44]){R('#6a6e76',12,sy+6,44,2);R('#8a8e96',12,sy+6,44,1)}
  R('#7a5a3a',15,38,8,4);R('#a8532f',24,37,6,5);R('#8a8a8a',31,39,10,3);R('#2a2f3a',43,38,4,4);R('#c9ccd0',48,39,5,3);
  R('#3a3a36',15,46,10,4);R('#8a8a8a',26,47,4,3);R('#6a4a2a',31,45,8,5);R('#a8532f',40,46,3,4);R('#c9ccd0',44,47,9,2);
  R('#3a3a36',14,51,40,3);R('#5a5a52',14,51,40,1); // caixas no chão da prateleira
  // ---------- canto superior direito: carcaça de carro sem rodas, em cima de blocos ----------
  sh(186,58,42,4);
  R('#6a6a62',188,54,6,5);R('#6a6a62',218,54,6,5);R('#7a7a72',188,54,6,1);R('#7a7a72',218,54,6,1); // blocos
  R('#3a2a20',184,38,44,18);R('#7a4a30',185,39,42,16);R('#8a5a3a',185,39,42,2);R('#5a3a26',185,52,42,3);
  R('#2a2a30',194,41,20,8);R('#4a5a66',195,42,8,6);R('#4a5a66',205,42,8,6);R('#6a7a86',195,42,3,1); // vidros quebrados
  R('#a8532f',187,43,5,4);R('#a8532f',220,47,5,3);R('#5a3020',214,41,6,4);R('#c9ccd0',224,44,3,3);R('#1a1a1e',188,49,4,4);R('#1a1a1e',220,49,4,4); // ferrugem, farol, caixas de roda
  // ---------- bancada com torno e esmeril (esquerda, junto do balcão) ----------
  sh(12,74,32,3);
  R('#3a2a1a',12,62,32,12);R('#6a4a2a',12,62,32,3);R('#4a3220',14,65,28,1);R('#3a2a1a',13,73,3,3);R('#3a2a1a',40,73,3,3);
  R('#4a4e56',16,58,8,5);R('#6a6e76',16,58,8,1);R('#2a2a30',19,56,2,3); // torno
  R('#3a5a4a',30,57,10,6);R('#4a6a5a',30,57,10,1);R('#8a8a8a',29,58,2,4);R('#8a8a8a',39,58,2,4); // esmeril
  const fa=Math.floor(T*12)%4;if(Math.sin(T*1.3)>-.2){for(let i=0;i<4;i++)R(i%2?'#ffd070':'#ffb040',41+((fa+i)%4)*2,56+((fa*3+i*5)%6),1,1)} // faíscas
  R('#d9cfc0',24,64,4,2);R('#3a6a2a',36,63,2,3); // estopa e garrafinha
  // ---------- compressor (direita, abaixo do carro) ----------
  sh(198,74,22,3);R('#7a2a2a',198,62,22,12);R('#a8323e',199,63,20,4);R('#5a1a1a',198,72,22,2);pkDisc('#2a2a30',204,68,3,3);R('#c9ccd0',212,64,4,4);R('#2a2a30',213,65,2,2);R('#1a1a1e',218,70,2,4);
  for(let i=0;i<5;i++)R('#1a1a1e',196-i*2,74+i,2,1); // mangueira no chão
  // ---------- pilha de sucata esquerda [16,80,40,30]: chapas, canos, latas, radiador ----------
  sh(16,108,42,4);
  R('#3a3a36',16,88,40,22);R('#4a4a44',18,86,36,4);R('#5a5048',20,84,30,3);
  R('#7a5a3a',18,82,16,14);R('#8a6a4a',18,82,16,2);R('#a8532f',20,92,14,4);
  R('#8a8a8a',30,80,24,8);R('#a8a8a8',30,80,24,2);for(let x=32;x<52;x+=4)R('#6a6a6a',x,82,1,6); // radiador
  R('#6a6e76',14,96,30,2);R('#8a8e96',14,96,30,1);R('#6a6e76',36,90,22,2); // canos
  R('#a8532f',22,98,14,10);R('#c9ccd0',40,96,10,8);R('#e8e0d0',42,97,6,1);R('#2a2f3a',46,100,6,6);
  for(let i=0;i<6;i++){const cx=20+i*6,cy=103+(i%2)*2;R(['#c9ccd0','#a8323e','#3a6a9a','#c9ccd0','#e8c14a','#8a8a8a'][i],cx,cy,3,3)} // latinhas amassadas
  R('#3a3a36',44,106,10,4);R('#1a1a1e',50,84,3,3); // fio enrolado
  // ---------- pilha direita [186,80,40,30]: geladeira e fogão velhos, bicicleta, grade ----------
  sh(184,108,44,4);
  R('#3a3a36',186,90,40,20);
  R('#b8b2a4',188,80,14,26);R('#d8d2c4',188,80,14,2);R('#8a8478',188,92,14,1);R('#6a6460',199,84,1,6);R('#7a5a3a',190,98,5,4); // geladeira
  R('#8a8a84',204,86,14,14);R('#a8a8a0',204,86,14,2);pkDisc('#2a2a30',208,90,2,1);pkDisc('#2a2a30',214,90,2,1);R('#2a2a30',206,95,10,4);R('#a8532f',210,98,4,2); // fogão
  R('#5a5e66',218,82,8,26);for(let y=84;y<106;y+=3)R('#3a3d44',218,y,8,1); // grade encostada
  pkDisc('#1a1a1e',192,108,3,3);pkDisc('#5a5e66',192,108,2,2);pkDisc('#1a1a1e',202,108,3,3);pkDisc('#5a5e66',202,108,2,2);R('#3a6a9a',192,105,10,1);R('#3a6a9a',196,103,1,4);R('#2a2a30',195,102,3,1); // bicicleta
  // ---------- motor pendurado na talha (centro-esquerda) ----------
  sh(64,116,34,3);
  R('#3a3d44',66,92,2,26);R('#3a3d44',94,92,2,26);R('#4a4e56',66,90,30,3);R('#6a6e76',66,90,30,1);R('#3a3d44',64,116,6,2);R('#3a3d44',92,116,6,2); // pórtico
  const bal=Math.round(Math.sin(T*1.1)*1);
  R('#8a8a8a',80+bal,93,1,7);for(let i=0;i<3;i++)R('#6a6e76',79+bal,94+i*2,3,1); // corrente
  R('#2a2f3a',73+bal,100,16,11);R('#4a4e56',74+bal,101,14,9);R('#6a6e76',74+bal,101,14,1);R('#3a3d44',76+bal,104,10,2);R('#a8532f',85+bal,106,3,3);R('#1a1a1e',72+bal,105,2,4);R('#8a8a8a',88+bal,102,2,5);
  ga(.4);R('#2a2826',78,112,8,2);ga(1); // pingando óleo
  if(Math.floor(T*1.5)%3===0)R('#1a1a1e',81+bal,111,1,1);
  // ---------- balança industrial de plataforma (centro-direita) ----------
  sh(152,112,24,3);R('#3a3d44',152,100,24,12);R('#6a6e76',153,101,22,10);for(let x=155;x<174;x+=3)R('#5a5e66',x,102,1,8);R('#8a8e96',153,101,22,1);
  R('#3a3d44',172,92,2,9);R('#2a2a30',168,88,10,6);R('#9ac0a0',169,89,8,3);R('#1a1a1e',170,90,4,1);
  R('#a8532f',156,104,8,5);R('#c9ccd0',165,105,6,4); // sucata em cima, sendo pesada
  // ---------- canto inferior esquerdo: barris de óleo (um tombado) ----------
  sh(12,146,34,4);
  for(const [bx,by,c] of [[14,128,'#2f3a3a'],[26,126,'#3a4a3a'],[20,136,'#5a3020']]){R(c,bx,by,10,14);R(shd(c,1.3),bx,by,10,3);R(shd(c,.75),bx,by+6,10,1);R(shd(c,.75),bx,by+11,10,1);pkDisc(shd(c,.6),bx+5,by+1,2,1)}
  R('#3a4a3a',34,142,14,8);R('#4a5a4a',34,142,3,8);R('#2a3a2a',40,142,1,8);R('#2a3a2a',44,142,1,8);pkDisc('#1a1a1e',47,146,2,2); // barril tombado
  ga(.6);R('#1e1c1a',48,144,10,6);R('#1e1c1a',50,150,6,2);ga(1);R('#3a3e48',51,146,2,1); // vazamento
  R('#a8323e',40,130,6,9);R('#c84a52',40,130,1,9);R('#1b1d26',41,128,3,2); // galão
  // ---------- cadeira de plástico, rádio, cachaça e cinzeiro (perto da porta, lado esquerdo) ----------
  sh(64,150,14,2);R('#e8e0d0',64,140,12,9);R('#c8c0b0',64,147,12,2);R('#c8c0b0',65,149,2,3);R('#c8c0b0',73,149,2,3);R('#d8d0c0',64,138,12,3);
  R('#2a2a30',84,146,9,6);R('#5a5e66',85,147,4,4);R('#8a8a8a',90,147,2,2);R('#6a6e76',89,143,1,4);
  if(Math.floor(T*3)%2)R('#e8c14a',91,150,1,1);
  R('#3a6a2a',96,148,3,6);R('#4a8a3a',97,147,1,2);R('#e8e0d0',96,151,3,1);R('#6a6e76',100,152,5,2);R('#d9cfc0',101,151,2,1);
  // ---------- carrinho de mão ----------
  sh(88,130,20,2);R('#3a5a3a',90,122,16,8);R('#4a6a4a',90,122,16,2);R('#2a2a30',106,124,6,1);R('#2a2a30',106,128,6,1);pkDisc('#1a1a1e',90,130,2,2);R('#a8532f',93,124,8,3);
  // ---------- caixotes de madeira com gato dormindo (direita do corredor, embaixo) ----------
  sh(158,148,22,3);
  R('#5a4128',158,134,20,14);R('#7a5a3a',158,134,20,2);for(let x=158;x<178;x+=5)R('#4a3220',x,134,1,14);R('#4a3220',158,140,20,1);
  R('#6a4a2e',162,124,14,10);R('#8a6a44',162,124,14,2);R('#4a3220',162,129,14,1);R('#e8e0d0',166,127,6,2);
  const rs=Math.sin(T*1.5)>0?0:1;R('#3a3a40',164,120-rs,9,4+rs);R('#4a4a52',165,120-rs,6,1);R('#3a3a40',172,119,3,3);R('#3a3a40',172,118,1,1);R('#3a3a40',174,118,1,1);R('#3a3a40',162,123,3,1); // gato
  // ---------- canto inferior direito: pilhas de pneus ----------
  sh(196,152,32,3);
  for(const [px,py,n] of [[205,130,3],[220,138,2],[206,146,1]]){R('#141418',px-7,py-1,14,n*2+2);for(let i=n-1;i>=0;i--){const y=py-i*2;pkDisc('#141418',px,y,7,5);pkDisc('#2e2e34',px,y,6,4);pkDisc('#1e1e22',px,y,3,2);R('#46464e',px-4,y-4,6,1)}} // pilhas de pneus vistas de cima
  // ---------- porta de saída ----------
  R('#2a1e14',110,158,36,18);R('#4a3624',112,160,32,16);R('#5a4430',112,160,32,1);R('#3a2a1a',127,160,2,16);R('#b89a52',124,168,2,2);R('#b89a52',130,168,2,2);
  // ---------- Zeca, balcão e balança (mesmo lugar) ----------
  person(120,50,{h:'#9a9a94',s:'#b8946a',b:'#a8532f',l:'#2a2f3a'});R('#1a1410',114,35,12,3);
  sh(62,70,120,3);
  R('#3a2a1a',59,53,122,18);R('#5a4128',60,54,120,16);R('#7a5a3a',60,54,120,4);R('#8a6a4a',60,54,120,1);R('#4a3220',60,62,120,8);for(let x=64;x<178;x+=12)R('#3e2a1a',x,62,1,8);
  R('#6a4a2a',150,56,10,2);R('#3a2a1a',164,55,6,3); // manchas e um caderno de notas
  R('#8a8a8a',96,47,22,7);R('#c9ccd0',99,44,16,3);R('#d9cfc0',150,48,5,6);R('#c9ccd0',70,50,3,4);R('#c9ccd0',76,49,3,5);R('#5a3a22',170,48,6,6);R('#3a6a2a',172,46,2,3); // balança, papel, latas, caixinha
  g.fillStyle='#e8c14a';g.fillText('FERRO-VELHO',84,67,72);
  // ---------- lâmpadas pendentes balançando, com luz fraca amarelada ----------
  for(const [lx,ly,ph] of [[40,40,0],[200,40,1.7]]){
    const sw=Math.round(Math.sin(T*.9+ph)*2),ac=Math.floor(T*7+ph*3)%37!==0;
    R('#1a1a1e',lx,0,1,ly-4);R('#2a2a30',lx-3+sw,ly-4,7,3);R(ac?'#fff2c0':'#8a7a50',lx-1+sw,ly-1,3,2);
    if(ac)luzJ(lx+sw,ly+16,40,.26,1,'255,232,160');
  }
  luzJ(120,46,66,.16,.5,'255,224,138'); // brilho da placa no balcão
}
// halo de luz suave: degradê radial (r = raio, k = achatamento vertical)
function luzJ(x,y,r,a,k,rgb){g.save();g.translate(x,y);g.scale(1,k);const gr=g.createRadialGradient(0,0,0,0,0,r);gr.addColorStop(0,'rgba('+rgb+','+a+')');gr.addColorStop(.45,'rgba('+rgb+','+(a*.45)+')');gr.addColorStop(1,'rgba('+rgb+',0)');g.fillStyle=gr;g.fillRect(-r,-r,r*2,r*2);g.restore()}

// ---------- Mercado: caixa, estoquista e porta dos fundos ----------
const PRECO={pao:200,pinga:400,cigarro:150,cerveja:600,vodca:800,uisque:1800,vinho:3000};
const CNOME={pao:'pão',pinga:'pinga',cigarro:'cigarro',cerveja:'cerveja',vodca:'vodca',uisque:'uísque',vinho:'garrafa de vinho'};
const CESTA_MAX=8; // o que cabe numa cesta de mercado/farmácia por vez
let cesta={},estFala=false;
const cestaN=()=>Object.values(cesta).reduce((a,b)=>a+b,0);
const cestaTotal=()=>Object.keys(cesta).reduce((a,k)=>a+cesta[k]*PRECO[k],0);
function pegar(k,nome){if(cestaN()>=CESTA_MAX)return say('A cesta está cheia ('+CESTA_MAX+' itens). Pague ou devolva algo antes de pegar mais.',4);cesta[k]=(cesta[k]||0)+1;say('Coloquei '+nome+' na cesta. Total: '+fm(cestaTotal())+'. Pague no caixa.',3.5)}
const MERC_BEB=[['pinga','Dose de pinga'],['cerveja','Cerveja gelada'],['vodca','Vodca barata'],['uisque','Uísque'],['vinho','Garrafa de vinho tinto']];
function mercBebAdd(i){
  const b=MERC_BEB[i];if(!b)return;
  if(cestaN()>=CESTA_MAX)lojaMsg='A cesta está cheia ('+CESTA_MAX+' itens). Pague ou devolva algo antes.';
  else{cesta[b[0]]=(cesta[b[0]]||0)+1;lojaMsg=b[1]+' na cesta. Total: '+fm(cestaTotal())+'. Pague no caixa.'}
  renderLojaR();
}
function renderMercBeb(){
  let h='<div class="it"><b>Mercado · Bebidas</b><span>'+(lojaMsg||'Da mais barata à mais cara.')+'</span><span>'+fm(money)+'</span></div>';
  MERC_BEB.forEach((b,i)=>{h+='<div class="it"><span>'+b[1]+' · '+fm(PRECO[b[0]])+'</span><button class="b" data-j="lr" data-k="'+i+'">Pôr na cesta</button></div>'});
  if(cestaN())h+='<div class="it"><span>Na cesta: '+cestaN()+' item(ns) · '+fm(cestaTotal())+'. Pague no caixa.</span></div>';
  $('bag').innerHTML=h+'<div class="it"><button class="b" data-x="1">Sair</button></div>';
}
function openCaixa(){if(dlg||P.dead)return;relMeet('caixa');bagMode='caixa';bagOpen=true;$('bag').hidden=false;ui=true;renderCaixa()}
function renderCaixa(){
  const n=cestaN();
  let h='<div class="it"><b>Caixa · Mercado</b><span>'+fm(money)+'</span></div>';
  h+='<div class="it"><span>'+(n?'Cesta: '+Object.keys(cesta).filter(k=>cesta[k]).map(k=>cesta[k]+' '+CNOME[k]).join(', ')+' = '+fm(cestaTotal()):'Cesta vazia.')+'</span>'+(n?'<button class="b" data-j="pay">Pagar</button>':'')+'</div>';
  h+='<div class="it"><button class="b" data-j="cjob">Perguntar sobre emprego</button><button class="b" data-x="1">Fechar</button></div>';
  $('bag').innerHTML=h;
}
function pagar(){
  const c=cestaTotal();
  if(!cestaN())return;
  if(money<c){say('Falta dinheiro. A cesta custa '+fm(c)+'.');return}
  money-=c;for(const k in cesta)pack[k]=(pack[k]||0)+cesta[k];
  cesta={};say('Paguei '+fm(c)+'. As compras estão na mochila.');renderCaixa();
}
if(!ICON.vinho){ICON.vinho={p:Object.assign({},ICON.pinga.p,{g:'#6a1428',h:'#b0405a',k:'#2a1a14'}),m:ICON.pinga.m};ITEMS.vinho={n:'Garrafa de vinho tinto',use(){P.L=Math.min(100,P.L+beber('vinho',45));P.V-=2;say('Vinho no gargalo, sem taça. Sobe devagar, e a garrafa do apartamento continua vazia.'+tolNote)}}}
if(!ICON.vodca){ICON.vodca={p:Object.assign({},ICON.pinga.p,{g:'#9ac8e0',h:'#d8f0fa',k:'#3a8fc0'}),m:ICON.pinga.m};ICON.uisque={p:Object.assign({},ICON.pinga.p,{g:'#c8741a',h:'#e8a850',k:'#1a1410'}),m:ICON.pinga.m}}
const CJOB=[
 [['Você','O senhor sabe de algum emprego por aqui?'],['Caixa','Emprego? Não sei de nada, moço. Eu só passo as compras.']],
 [['Você','Nenhuma vaga, nada?'],['Caixa','Já falei, não sei. Pergunta pra outra pessoa.']]
];
function caixaJob(){toggleBag();chat('caixa',CJOB)}
// estoquista: passeia pela loja
const esq={x:60,y:92,wp:0,t:1,carry:true};
const EWP=[[60,92],[100,72],[150,76],[150,102],[100,104],[60,100]];
function moveEsq(dt){
  if(esq.t>0){esq.t-=dt;return}
  const w=EWP[esq.wp],dx=w[0]-esq.x,dy=w[1]-esq.y,d=Math.hypot(dx,dy);
  if(d<1.5){esq.wp=(esq.wp+1)%EWP.length;esq.t=1.5+Math.random()*2;esq.carry=!esq.carry;return}
  const v=Math.min(d,20*dt);esq.x+=dx/d*v;esq.y+=dy/d*v;
}
// rumores da cidade: cada NPC pode ter os seus (vazio por enquanto)
const RUMORES={estoquista:[[['Você','Alguma novidade pela cidade?'],['Estoquista','Tem uma escola por aqui que garante uns diplomas legais.'],['Estoquista','Estou juntando dinheiro para pagar. Não aguento mais esse emprego.']]]};
function rumor(id,nome){
  const l=RUMORES[id];
  if(!l||!l.length)return talk([['Você','Alguma novidade pela cidade?'],[nome,'Hum... por enquanto, nada que valha a pena contar.']]);
  const i=NT['r'+id]=(NT['r'+id]||0);NT['r'+id]++;const dl=l[i%l.length];talk(dl);if(id!=='estoquista')lembrar('rv_'+id+'_'+(i%l.length),nome,dl[dl.length-1][1]);if(id==='estoquista')lembrar('est3','Estoquista','Ele disse que tem uma escola por aqui que garante uns diplomas legais. Está juntando dinheiro para pagar.');
}
function estoquista(){
  if(dlg||P.dead)return;relMeet('estoquista');bagMode='esq';bagOpen=true;$('bag').hidden=false;ui=true;renderEsq();
}
function renderEsq(){
  $('bag').innerHTML='<div class="it"><b>Estoquista</b><span>Olá, precisa de alguma coisa?</span></div>'+
   '<div class="it"><button class="b" data-j="ejob">Perguntar sobre emprego</button><button class="b" data-j="erum">Rumores da cidade</button><button class="b" data-x="1">Fechar</button></div>';
}
function estoqJob(){
  toggleBag();
  if(notaBebado())return talk([['Você','Com licença, você sabe de algum emprego por aqui?'],['Estoquista','Ih... que fedor é esse? Sai pra lá, não tem nada aqui pra você.']]);
  if(!estFala){
    estFala=true;lembrar('est1','Estoquista','O Seu Almir fica na sala dos fundos do mercado. Pode dizer que o estoquista mandou.');lembrar('est2','Estoquista','Ir sóbrio no dia, e chegar cedo.');
    return talk([['Você','Com licença, você sabe de algum emprego por aqui?'],['Estoquista','Emprego? ...Você tá limpo, dá pra conversar. O Seu Almir vive precisando de gente pra descarregar caixa.'],['Estoquista','Ele fica na sala dos fundos, naquela porta ali embaixo. Pode dizer que eu mandei.'],['Estoquista','Vai sóbrio no dia, e chega cedo.']]);
  }
  talk([['Estoquista','Já falei: a porta dos fundos tá liberada pra você. Fala com o Seu Almir.']]);
}
const salaOk=()=>tod()<TURNO.janela||estFala||jobTip||rumMerc;
function portaFundos(){
  if(!salaOk())return say('Trancada. Na placa: "Só funcionários."',3.5);
  go('sala',128,140);
}
// ---------- Turno no mercado ----------
const NUMEXT=['zero','uma','duas','três','quatro','cinco','seis','sete','oito','nove','dez','onze','doze'];
const TURNO={caixas:6,pago:2000,pagoVet:2500,extraCaixa:60,maxQuedas:3,confVet:3,janela:PERIOD/4,bebado:80,meio:60,
 combo:25,comboMax:200,urgente:100,quebra:100,comboJan:14,ev:20};
// tipos de caixa: velocidade, chance de escorregar, cor e tamanho
const TRN_TIPO={L:{n:'leve',v:.92,ch:.6,c:'#c8a870',w:8,h:6},M:{n:'média',v:.75,ch:1,c:'#a8844e',w:10,h:7},P:{n:'pesada',v:.55,ch:1.5,c:'#7a5e34',w:12,h:8},F:{n:'frágil',v:.75,ch:1,c:'#b8a888',w:10,h:7}};
const TRN_CAT=[{n:'LATICÍNIOS',c:'#6a9ad8'},{n:'BEBIDAS',c:'#d8782a'},{n:'LIMPEZA',c:'#3fbf6a'}];
const TRN_RACK=[[170,40,56,22],[170,84,56,18],[170,124,56,18]]; // prateleiras: laticínios em cima, bebidas no meio, limpeza embaixo
const TRN_POCA=[100,104,18,8],TRN_PILHA=[12,128,22,24],TRN_QUEDA=[36,134,14,14],TRN_LANE={y:116,x0:84,x1:146};
let turno={on:false,done:0,total:TURNO.caixas,drops:0,carry:false},turnoDia=0,armExit=0;
const workK=()=>turno.on?(turno.carry?(TRN_TIPO[turno.cur.tipo].v):1)*(P.L>TURNO.meio?.85:1)*(turno.stun>0?.5:1):1;
// torpor acima de 90: visão turva e o corpo cambaleia (a pé e de carro)
const tontoK=()=>(P.L>90&&!P.dead)?(.4+.6*Math.min(1,(P.L-90)/10))*(window.alcAlivio||1):0;
function tontoMove(dt,dx,dy){
  let k=tontoK();if(!k)return;
  if(!dx&&!dy){if(dirigindo)return;k*=.2} // parado: cambaleio bem leve
  const sx=Math.sin(t*2.1)*26*k*dt,sy=Math.cos(t*1.7+1)*26*k*dt;
  if(dirigindo){
    if(carro.gas<=0)return;
    if(!hitCar(P.x+sx,P.y,carro.o))P.x+=sx;
    if(!hitCar(P.x,P.y+sy,carro.o))P.y+=sy;
    carro.x=P.x;carro.y=P.y;
  }else{
    if(!hit(P.x+sx,P.y))P.x+=sx;
    if(!hit(P.x,P.y+sy))P.y+=sy;
  }
}
function trnFx(txt,x,y,c){turno.fx.push({txt,x,y,l:1.2,c:c||'#e8e0d0'})}
function trnPo(x,y,n,c){for(let i=0;i<n;i++)turno.fx.push({x,y,vx:(Math.random()-.5)*40,vy:-10-Math.random()*20,l:.5+Math.random()*.3,c:c||'#b8b0a0'})}
// Toda a lógica do turno roda aqui (chamada a cada quadro pela atualização do jogo)
function stumble(dt){
  if(!turno.on)return;
  const T=turno;T.t+=dt;T.bumpCd-=dt;T.stun-=dt;
  for(const c of T.chao)c.l-=dt;T.chao=T.chao.filter(c=>c.l>0);
  for(const f of T.fx){f.l-=dt;if(f.txt)f.y-=14*dt;else{f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=60*dt}}T.fx=T.fx.filter(f=>f.l>0);
  const kx=(keys.ArrowRight||keys.d||touch.r?1:0)-(keys.ArrowLeft||keys.a||touch.l?1:0),ky=(keys.ArrowDown||keys.s||touch.d?1:0)-(keys.ArrowUp||keys.w||touch.u?1:0);
  const mv=Math.hypot(P.x-T.px,P.y-T.py),moving=mv>.05;T.px=P.x;T.py=P.y;
  const ev=T.ev&&T.ev.t>0?T.ev.k:'';
  // combo: o ritmo cai se demorar demais entre entregas
  if(T.combo>0){T.comboT-=dt;if(T.comboT<=0){T.combo=0;trnFx('ritmo perdido',P.x,P.y-30,'#a8a296')}}
  // evento surpresa (um por turno, 20 s)
  if(T.ev){if(T.ev.t>0){T.ev.t-=dt;if(T.ev.t<=0){say(T.ev.k==='luz'?'A luz voltou.':T.ev.k==='pallet'?'Seu Almir: "Pronto, pode voltar pro pallet."':'Seu Almir: "Passou a correria."',3)}}}
  // frágil: cada esbarrão racha a caixa; no terceiro, quebra
  if(T.carry&&T.cur.tipo==='F'&&(kx||ky)&&!moving&&T.bumpCd<=0){T.bumpCd=.7;T.cur.hp--;trnPo(P.x,P.y-20,4,'#d9cfc0');
    if(T.cur.hp<=0)return dropBox('quebra','A caixa frágil bateu demais e quebrou.');say('Cuidado: a caixa frágil bateu ('+T.cur.hp+' de 3).',2)}
  // bêbado (torpor acima de 60): o corpo puxa para o lado enquanto carrega
  if(T.carry&&P.L>TURNO.meio){const s=Math.sin(T.t*1.3)*16*dt;if(!hit(P.x+s,P.y))P.x+=s}
  // paleteira do colega: vai e volta na faixa amarela, com pausa nas pontas (para quando falta luz)
  const pl=T.pal;
  if(ev!=='luz'){if(pl.p>0)pl.p-=dt;else{pl.x+=pl.d*22*dt;if(pl.x>TRN_LANE.x1){pl.x=TRN_LANE.x1;pl.d=-1;pl.p=2}if(pl.x<TRN_LANE.x0){pl.x=TRN_LANE.x0;pl.d=1;pl.p=2}}}
  if(Math.abs(P.x-(pl.x+8))<16&&Math.abs(P.y-TRN_LANE.y)<7&&T.bumpCd<=0){
    T.bumpCd=1.2;const py=P.y<TRN_LANE.y?-9:9;if(!hit(P.x,P.y+py))P.y+=py;
    if(T.carry){if(T.cur.tipo==='F'){T.cur.hp-=2;if(T.cur.hp<=0)return dropBox('quebra','Trombou na paleteira: a caixa frágil quebrou.')}else return dropBox('queda','Trombou na paleteira do colega e a caixa caiu.')}
    else say('Colega: "Olha a paleteira, rapaz!"',2)}
  // poça de água: escorrega na direção em que você andava
  const naPoca=P.x>TRN_POCA[0]-2&&P.x<TRN_POCA[0]+TRN_POCA[2]+2&&P.y>TRN_POCA[1]-2&&P.y<TRN_POCA[1]+TRN_POCA[3]+4;
  if(naPoca&&!T.poca&&moving){T.poca=true;const sx=kx*10,sy=ky*10;if(!hit(P.x+sx,P.y+sy)){P.x+=sx;P.y+=sy}trnPo(P.x,P.y,5,'#8ab0c8');
    if(T.carry){const tp=T.cur.tipo;if(tp==='P')return dropBox('queda','Escorreguei na poça: caixa pesada não perdoa.');if(tp==='F'){T.cur.hp--;if(T.cur.hp<=0)return dropBox('quebra','Escorreguei na poça e a caixa frágil quebrou.');say('Escorreguei na poça: a frágil bateu.',2)}else if(tp==='M'&&!T.wob)trnBalanca('Escorreguei na poça!');else say('Escorreguei, mas a caixa é leve.',2)}
    else say('Chão molhado: escorreguei.',1.8)}
  if(!naPoca)T.poca=false;
  // pilha que desaba: balança 2 s antes; a caixa cai no quadrado marcado
  const pi=T.pil;if(ev!=='luz')pi.t-=dt;
  if(pi.t<=0&&pi.st===0){pi.st=1;pi.t=2}
  else if(pi.t<=0&&pi.st===1){pi.st=2;pi.t=4;trnPo(TRN_QUEDA[0]+7,TRN_QUEDA[1]+7,8,'#a89a7a');
    if(P.x>TRN_QUEDA[0]-4&&P.x<TRN_QUEDA[0]+TRN_QUEDA[2]+4&&P.y>TRN_QUEDA[1]&&P.y<TRN_QUEDA[1]+TRN_QUEDA[3]+6){T.stun=1;if(T.carry)return dropBox(T.cur.tipo==='F'?'quebra':'queda','Uma caixa caiu da pilha em cima de mim!');say('Ai! Caiu uma caixa da pilha na minha cabeça.',2.5)}}
  else if(pi.t<=0&&pi.st===2){pi.st=0;pi.t=20}
  // balanço da caixa (bebida, abstinência ou peso): pare de andar para firmar, senão ela cai
  if(T.wob){T.wob.t-=dt;if(!moving)T.wob.s+=dt;
    if(T.wob.s>=.45){T.wob=null;trnFx('firmou!',P.x,P.y-30,'#9ac0a0')}
    else if(T.wob.t<=0){T.wob=null;return dropBox(T.cur.tipo==='F'?'quebra':'queda',T.cur.tipo==='F'?'A caixa frágil escapou e quebrou.':'A caixa escapou das mãos.')}}
  else if(T.carry){
    const base=P.L>TURNO.meio?.07:(P.st>=1?.12:(P.L<10?.05:0));
    const ch=base*TRN_TIPO[T.cur.tipo].ch*(moving?1:.3);
    if(ch&&Math.random()<ch*dt)trnBalanca(P.L>TURNO.meio?'A bebida puxa pro lado: a caixa balança!':P.L<10||P.st>=1?'As mãos tremem (abstinência): a caixa balança!':'A caixa balança!');
  }
}
function trnBalanca(msg){turno.wob={t:1.1,s:0};say(msg+' Pare um instante para firmar.',2.2)}
function dropBox(tipo,msg){
  const T=turno;if(!T.carry)return;
  T.carry=false;T.wob=null;T.drops++;T.combo=0;
  const q=tipo==='quebra';if(q)T.quebras++;
  T.chao.push({x:P.x-6,y:P.y-2,c:TRN_CAT[T.cur.cat].c,q,l:6});
  trnPo(P.x,P.y-4,q?10:6,q?'#d9cfc0':'#a89a7a');trnFx(q?'quebrou!':'caiu!',P.x,P.y-28,'#d46a6a');
  say((msg||'Escorreguei e derrubei a caixa.')+(q?' Vai descontar.':'')+' Pego outra no pallet.',3.5);
}
const AINTRO=()=>{
  const l=[['Seu Almir','Pois não? Aqui nos fundos é só pra quem vem trabalhar.']];
  if(jobTip)l.push(['Você','O Zeca, do ferro-velho, disse que o senhor precisa de gente pra descarregar caixa.'],['Seu Almir','O Zeca fala demais. ...Mas é verdade.']);
  else if(rumMerc)l.push(['Você','Ouvi no bar que o senhor precisa de gente pra descarregar caixa.'],['Seu Almir','No bar, é? ...Pelo menos alguém escuta o que eu falo. É verdade.']);
  else l.push(['Você','O senhor está precisando de ajuda com alguma coisa?'],['Seu Almir','Pra descarregar caixa, sempre. Falta gente.']);
  l.push(['Seu Almir','O caminhão chega entre seis e nove da manhã. Quem não está aqui perde o dia.'],
   ['Seu Almir','São '+NUMEXT[TURNO.caixas]+' caixas. '+fm(TURNO.pago)+' no fim do turno. Se não derrubar mais de três, ganha um extra.'],
   ['Seu Almir','E vai em pé. Cheirando a cachaça eu não deixo entrar.'],['Você','Entendi.']);
  return l;
};
function almir(){
  if(!REL.almir.visto){relMeet('almir');lembrar('alm1','Seu Almir','O caminhão chega entre seis e nove da manhã. Quem não está lá perde o dia.');lembrar('alm2','Seu Almir','Cheirando a cachaça ele não deixa entrar.');return talk(AINTRO(),almirCheck)}
  almirCheck();
}
function almirCheck(){
  const dia=day();
  if(turnoDia===dia)return talk([['Seu Almir','Hoje já deu, rapaz. O caminhão só volta amanhã cedo.']]);
  if(tod()>=PERIOD)return talk([['Seu Almir','Agora é noite. O caminhão chega entre seis e nove da manhã.']]);
  if(tod()>=TURNO.janela)return talk([['Seu Almir','Você perdeu o caminhão de hoje. Amanhã, entre seis e nove.']]);
  if(notaBebado(TURNO.bebado)){
    turnoDia=dia;relAdd('almir',-1);
    return talk([['Seu Almir','Olha o seu estado... Cheiro de pinga a essa hora?'],['Seu Almir','Hoje não tem trabalho pra você. Pode ir.']],()=>go('city',208,64));
  }
  const l=[];
  if(torporAcima(TURNO.meio))l.push(['Seu Almir','Você está meio mexido, hein. Vai com calma, que caixa não perdoa.']);
  else l.push(['Seu Almir','O caminhão está lá atrás. '+NUMEXT[TURNO.caixas][0].toUpperCase()+NUMEXT[TURNO.caixas].slice(1)+' caixas. Bora.']);
  if(REL.almir.conf>=TURNO.confVet)l.splice(0,0,['Seu Almir','Já é de casa. Hoje o pagamento é de '+fm(TURNO.pagoVet)+'.']);
  if(!REL.almir.turnos)lembrar('alm3','Seu Almir','Turno: cada caixa tem etiqueta (laticínios em cima, bebidas no meio, limpeza embaixo). Frágil não pode bater. Entregas seguidas sem derrubar dão bônus.');
  l.push(['Seu Almir','Olha a etiqueta: LATICÍNIOS em cima, BEBIDAS no meio, LIMPEZA embaixo.'],['Seu Almir','Caixa pesada anda devagar. Frágil não pode bater em nada. Se a caixa balançar, para e firma.'],['Seu Almir','E cuidado com a poça, com a paleteira do Tonho e com aquela pilha torta.']);
  talk(l,startTurno);
}
function startTurno(){
  const emb=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  const tp=emb(['L','L','L','M','M','M','P','P','F','F']),ct=emb([0,0,0,1,1,1,1,2,2,2]);
  const fila=tp.map((x,i)=>({tipo:x,cat:ct[i]}));for(let i=0;i<30;i++)fila.push({tipo:'LLMMMPF'[Math.floor(Math.random()*7)],cat:Math.floor(Math.random()*3)});
  turno={on:true,done:0,total:TURNO.caixas,drops:0,carry:false,fila,pk:0,cur:null,combo:0,maxCombo:0,comboT:0,bonus:0,urg:0,quebras:0,erros:0,wob:null,
    ev:null,evAt:3+Math.floor(Math.random()*4),evK:['luz','pallet','urgente'][Math.floor(Math.random()*3)],
    pal:{x:TRN_LANE.x0,d:1,p:1},pil:{st:0,t:12},poca:false,chao:[],fx:[],t:0,px:128,py:148,bumpCd:0,stun:0,cnt:[0,0,0]};
  turnoDia=day();armExit=0;
  go('estoque',128,148);
  mg={on:true,tur:true,st:'intro',t:0,pv:{},avt:0};mt=0;$('msg').textContent='';keys.ArrowLeft=keys.ArrowRight=keys.ArrowUp=keys.ArrowDown=false;
}
function pickBox(doCaminhao){
  if(!turno.on)return say('Só funcionário mexe nas caixas.');
  const T=turno,ev=T.ev&&T.ev.t>0?T.ev.k:'';
  if(T.carry)return say('Já estou com uma caixa ('+TRN_CAT[T.cur.cat].n+'). Preciso levá-la até a prateleira.');
  if(T.done>=T.total)return say('Acabaram as caixas do pallet.');
  if(ev==='pallet'&&!doCaminhao)return say('Seu Almir mandou pegar direto do caminhão, na rampa.',2.5);
  if(doCaminhao&&ev!=='pallet')return say('Do caminhão não: as caixas de hoje estão no pallet.',2.5);
  const b=Object.assign({},T.fila[T.pk%T.fila.length]);T.pk++;
  if(ev==='urgente')b.cat=1;
  b.hp=3;T.cur=b;T.carry=true;
  const tp=TRN_TIPO[b.tipo];
  say('Peguei: '+TRN_CAT[b.cat].n+' ('+tp.n+').'+(b.tipo==='P'?' Pesa, vou devagar.':b.tipo==='F'?' Frágil: não posso bater em nada.':''),2.5);
}
function putBox(k){
  if(!turno.on)return say('A prateleira está cheia.');
  const T=turno;
  if(!T.carry)return say('Preciso pegar uma caixa no pallet primeiro.',2.5);
  if(T.wob)return say('Firma a caixa antes de guardar!',1.5);
  if(k!==T.cur.cat){T.erros++;T.combo=0;trnFx('lugar errado',P.x,P.y-30,'#d46a6a');
    return say('Seu Almir (lá da sala): "Isso é '+TRN_CAT[T.cur.cat].n+', rapaz! Lê a etiqueta: '+['prateleira de cima','prateleira do meio','prateleira de baixo'][T.cur.cat]+'."',3.5)}
  T.carry=false;T.done++;T.cnt[k]++;T.combo++;T.maxCombo=Math.max(T.maxCombo,T.combo);T.comboT=TURNO.comboJan;
  let ganho='';
  if(T.combo>=3&&T.bonus<TURNO.comboMax){T.bonus=Math.min(TURNO.comboMax,T.bonus+TURNO.combo);ganho=' +'+fm(TURNO.combo)}
  if(T.ev&&T.ev.t>0&&T.ev.k==='urgente'&&k===1&&!T.urg){T.urg=TURNO.urgente;trnFx('+'+fm(TURNO.urgente)+' urgente!',P.x,P.y-40,'#e8c14a')}
  const r=TRN_RACK[k];trnPo(r[0]+28,r[1]+r[3],7,'#c8c0a8');
  trnFx(T.combo>=2?'combo x'+T.combo+ganho:'+1',P.x,P.y-28,T.combo>=3?'#e8c14a':'#e8e0d0');
  if(T.done===T.evAt&&!T.ev){T.ev={k:T.evK,t:TURNO.ev};
    say(T.evK==='luz'?'Caiu a luz do estoque! Vai no escuro por uns 20 segundos.':T.evK==='pallet'?'Seu Almir: "O pallet veio errado! Pega direto do caminhão, na rampa, por uns 20 segundos!"':'Seu Almir: "Cliente gritando lá na loja! Corre com BEBIDAS que eu te dou um extra!"',4.5)}
  if(T.done>=T.total)return fimTurno();
  say('Caixa '+T.done+'/'+T.total+'.'+(T.combo>=3?' Combo x'+T.combo+'!':''),2);
}
function fimTurno(){
  const T=turno,vet=REL.almir.conf>=TURNO.confVet,base=vet?TURNO.pagoVet:TURNO.pago,extra=T.drops<=TURNO.maxQuedas?T.total*TURNO.extraCaixa:0;
  const desc=Math.min(extra+T.bonus+T.urg,T.quebras*TURNO.quebra),total=base+extra+T.bonus+T.urg-desc;
  money+=total;honraAdd(5);REL.almir.turnos++;relAdd('almir',1);
  turno.on=false;turno.carry=false;
  const l=[['Seu Almir',NUMEXT[TURNO.caixas][0].toUpperCase()+NUMEXT[TURNO.caixas].slice(1)+' caixas. Aqui está: '+fm(base)+'.']];
  if(extra)l.push(['Seu Almir','E mais '+fm(extra)+' por ter cuidado das caixas.']);
  else l.push(['Seu Almir','Derrubou caixa demais. Sem extra hoje.']);
  if(T.bonus)l.push(['Seu Almir','Pegou o ritmo, hein? Combo de '+T.maxCombo+' seguidas: mais '+fm(T.bonus)+'.']);
  if(T.urg)l.push(['Seu Almir','E salvou a correria lá da loja: '+fm(T.urg)+'.']);
  if(desc)l.push(['Seu Almir','Mas quebrou '+T.quebras+' frágil'+(T.quebras>1?'s':'')+'. Descontei '+fm(desc)+'.']);
  if(T.erros)l.push(['Seu Almir','E lê a etiqueta, rapaz. Errou de prateleira '+T.erros+' vez'+(T.erros>1?'es':'')+'.']);
  l.push(['Seu Almir','Amanhã tem mais. Chega cedo.']);
  go('sala',128,140);talk(l);
}
function leaveTurno(){
  if(!turno.on)return go('sala',128,140);
  if(armExit>0){turno.on=false;turno.carry=false;relAdd('almir',-1);go('sala',128,140);return say('Larguei o turno no meio. O Seu Almir não vai gostar disso.',5)}
  armExit=3;say('Se sair agora, perde o turno e a confiança do Seu Almir. Aperte E de novo para sair.',3.5);
}
// caixa nas mãos do jogador (chamada no desenho do jogador)
function trnCaixaMao(px,py){
  const T=turno,b=T.cur;if(!b)return;
  const tp=TRN_TIPO[b.tipo],w=tp.w,h=tp.h;
  let jx=0,jy=0;
  if(T.wob){jx=Math.round(Math.sin(t*40)*2);jy=Math.round(Math.cos(t*33))}
  else if(P.st>=1||P.L<10)jx=Math.round(Math.sin(t*30)*.8);
  const x=px-Math.floor(w/2)+jx,y=py-14-h+jy;
  R(shd(tp.c,.6),x,y,w,h);R(tp.c,x,y,w,h-1);R(shd(tp.c,1.2),x,y,w,1);R('#d9cfc0',x+Math.floor(w/2)-1,y,2,h-1);
  R(TRN_CAT[b.cat].c,x+1,y+h-4,4,2);
  if(b.tipo==='F'){R('#a8323e',x+w-4,y+1,3,2);if(b.hp<3)R('#3a2a1a',x+2,y+1,1,3);if(b.hp<2){R('#3a2a1a',x+5,y+2,2,1);R('#3a2a1a',x+3,y+3,1,2)}}
  if(b.tipo==='P'){R(shd(tp.c,.75),x,y+3,w,1)}
}
// ---------- Desenho: estoque ----------
const TRN_MANCHA=(function(){const a=[];for(let i=0;i<34;i++){const x=12+Math.floor(rhs(i,3)*214),y=58+Math.floor(rhs(i,9)*96);a.push([x,y,4+Math.floor(rhs(i,5)*10),2+Math.floor(rhs(i,7)*4),rhs(i,1)<.5?'#5e5c56':'#666460'])}return a})();
function trnRack(k){
  const [x,y,w,h]=TRN_RACK[k],c=TRN_CAT[k].c,T=turno,n=T.on?T.cnt[k]:0;
  R('#00000040',x+2,y+h,w,3);
  R('#1e2836',x,y,w,h);R('#2a3442',x+2,y+2,w-4,h-4);
  R('#2f4a82',x,y,3,h);R('#2f4a82',x+w-3,y,3,h);R('#4a6aa2',x,y,1,h);R('#4a6aa2',x+w-3,y,1,h);
  const mid=y+Math.floor(h/2);R('#d8782a',x,mid-1,w,2);R('#d8782a',x,y+h-2,w,2);R('#f09848',x,mid-1,w,1);
  // mercadorias da categoria
  for(let i=0;i<8;i++){const gx=x+4+i*6;
    if(k===0){R('#e8e0d0',gx,mid-6,4,5);R('#6a9ad8',gx,mid-4,4,1);R('#e8e0d0',gx+1,mid-7,2,1)}
    else if(k===1){R(i%2?'#7a5a2a':'#3a6a3a',gx+1,mid-7,2,6);R(i%2?'#a8782a':'#5a8a4a',gx+1,mid-7,1,5);R('#d9cfc0',gx+1,mid-8,2,1)}
    else{R(['#3fbf6a','#3a8fc0','#e8e0d0'][i%3],gx,mid-6,4,5);R('#2a2a30',gx+1,mid-7,2,1)}}
  // caixas guardadas neste turno
  for(let i=0;i<Math.min(n,8);i++){const bx=x+4+i*6;R('#7a5e34',bx,y+h-8,5,6);R('#a8844e',bx,y+h-8,5,5);R(c,bx+1,y+h-5,2,1)}
  // placa da categoria
  R('#14161c',x+4,y+h-1,w-8,8);R(c,x+5,y+h,w-10,6);R(shd(c,1.25),x+5,y+h,w-10,1);
  g.font='7px Pixelify Sans,monospace';g.fillStyle='#14161c';g.fillText(TRN_CAT[k].n,x+8,y+h+5);
}
function drawEstoque(){
  const T=turno,on=T.on,ev=on&&T.ev&&T.ev.t>0?T.ev.k:'',dl=daylight(),kn=luzNoite();
  // piso de concreto manchado
  R('#6a6862',0,36,240,140);
  for(let y=36;y<176;y+=24)R('#5e5c56',0,y,240,1);for(let x=0;x<240;x+=32)R('#5e5c56',x,36,1,140);
  for(const [x,y,w,h,c] of TRN_MANCHA)R(c,x,y,w,h);
  // parede de chapa ondulada e portão de enrolar aberto com o caminhão de ré
  R('#4a4f55',0,0,240,38);for(let x=0;x<240;x+=4)R('#3d4247',x,0,1,38);R('#6f757c',0,0,240,2);R('#2a2d33',0,36,240,2);
  R('#2a2d33',14,0,92,38);R('#7a7f86',16,0,88,6);for(let y=1;y<6;y+=2)R('#5f646b',16,y,88,1);R('#e8c14a',14,34,92,2);for(let x=14;x<106;x+=8)R('#1e2026',x,34,4,2);
  R('#14161c',18,6,84,28);R('#c9ccd0',20,7,80,2);R('#3a3d44',20,9,80,25);
  const luzCam=kn>.3;R(luzCam?'#8a7a5a':'#4a4a50',22,10,76,22);
  for(const [bx,by,bw,bh,c] of [[24,20,14,12,'#a8844e'],[40,24,12,8,'#8f6f3e'],[54,18,14,14,'#a8844e'],[70,22,12,10,'#c8a870'],[84,19,12,13,'#7a5e34']]){R(shd(c,.6),bx,by,bw,bh);R(c,bx,by,bw,bh-1);R('#d9cfc0',bx+Math.floor(bw/2),by,1,bh-1)}
  R('#a8323e',18,28,3,4);R('#a8323e',99,28,3,4);if(kn>.3){g.globalAlpha=.25;R('#ff4040',15,25,9,10);R('#ff4040',96,25,9,10);R('#ffe8a0',22,10,76,22);g.globalAlpha=1}
  // rampa de chapa xadrez
  R('#6a6e76',40,36,30,20);R('#8a8e96',40,36,30,1);for(let y=38;y<56;y+=3)for(let x=42+(y%2)*2;x<68;x+=4)R('#8a8e96',x,y,2,1);R('#4a4e56',40,55,30,1);
  // quadro de horários, bancada com fitas e etiquetas, extintor
  R('#14161c',119,7,34,24);R('#d9cfc0',120,8,32,22);R('#2f4a82',120,8,32,3);for(let i=0;i<5;i++){R('#3a3a40',122,13+i*3,14,1);R(i===1?'#a8323e':'#3a3a40',140,13+i*3,9,1)}
  g.font='9px Pixelify Sans,monospace';g.fillStyle='#e8c14a';g.fillText('ESTOQUE',112,46);
  R('#3b2a1c',156,38,10,2);R('#a8323e',158,40,5,12);R('#c84a52',158,40,2,12);R('#2a2a30',159,38,3,2);R('#e8e0d0',159,45,3,2);
  R('#5a4128',118,48,34,6);R('#7a5a3a',118,48,34,1);pkDisc('#c8b070',125,50,2,2);R('#8a6a3a',125,50,1,1);pkDisc('#c8b070',131,50,2,2);R('#d9cfc0',137,49,6,3);R('#e8c14a',145,49,4,2);
  // faixa amarela de segurança (pista da paleteira e área das prateleiras)
  for(let x=TRN_LANE.x0-4;x<TRN_LANE.x1+28;x+=8){R('#c8a838',x,TRN_LANE.y-8,5,1);R('#c8a838',x,TRN_LANE.y+6,5,1)}
  R('#c8a838',164,40,2,104);
  // poça de água
  R('#4a5a68',TRN_POCA[0]+2,TRN_POCA[1],TRN_POCA[2]-4,TRN_POCA[3]);R('#4a5a68',TRN_POCA[0],TRN_POCA[1]+2,TRN_POCA[2],TRN_POCA[3]-4);R('#6a8aa0',TRN_POCA[0]+3,TRN_POCA[1]+1,6,1);R('#8ab0c8',TRN_POCA[0]+4,TRN_POCA[1]+2,2,1);
  R('#c8a838',TRN_POCA[0]+TRN_POCA[2]+2,TRN_POCA[1]-8,5,8);R('#2a2a30',TRN_POCA[0]+TRN_POCA[2]+3,TRN_POCA[1]-6,3,3); // plaquinha "piso molhado"
  // quadrado de risco da pilha torta
  const pi=on?T.pil:{st:0,t:9};
  for(let i=0;i<TRN_QUEDA[2];i+=3){R('#b8963a',TRN_QUEDA[0]+i,TRN_QUEDA[1],2,1);R('#b8963a',TRN_QUEDA[0]+i,TRN_QUEDA[1]+TRN_QUEDA[3]-1,2,1)}
  if(pi.st===1&&Math.floor(t*6)%2){g.globalAlpha=.3;R('#d46a6a',TRN_QUEDA[0],TRN_QUEDA[1],TRN_QUEDA[2],TRN_QUEDA[3]);g.globalAlpha=1}
  if(pi.st===2){R('#7a5e34',TRN_QUEDA[0]+2,TRN_QUEDA[1]+4,10,7);R('#a8844e',TRN_QUEDA[0]+2,TRN_QUEDA[1]+4,10,5);R('#3a2a1a',TRN_QUEDA[0]+5,TRN_QUEDA[1]+5,3,1)}
  // pilha torta (sólida)
  const sh=pi.st===1?Math.round(Math.sin(t*30)*1.5):0;
  R('#00000040',TRN_PILHA[0]+2,TRN_PILHA[1]+TRN_PILHA[3],TRN_PILHA[2],3);
  for(const [ox,oy,w,h,c] of [[0,14,22,10,'#8f6f3e'],[1,6,18,9,'#a8844e'],[3,-1,14,8,'#c8a870'],[5,-7,11,7,'#a8844e']]){const xx=TRN_PILHA[0]+ox+(oy<6?sh:0),yy=TRN_PILHA[1]+oy;R(shd(c,.6),xx,yy,w,h);R(c,xx,yy,w,h-1);R('#d9cfc0',xx+Math.floor(w/2),yy,1,h-1)}
  // pallet com as próximas caixas (etiqueta de categoria visível)
  R('#00000040',32,106,44,3);R('#6a4a32',30,92,44,10);R('#4a3220',30,102,44,4);for(let x=32;x<74;x+=8)R('#3a2616',x,102,3,4);
  if(on){const rest=Math.max(0,T.total-T.done-(T.carry?1:0)),n=Math.min(rest,8);
    for(let i=0;i<n;i++){const b=T.fila[(T.pk+i)%T.fila.length],tp=TRN_TIPO[b.tipo],bx=32+(i%4)*10,by=84-Math.floor(i/4)*9;R(shd(tp.c,.6),bx,by,9,8);R(tp.c,bx,by,9,7);R('#d9cfc0',bx+4,by,1,7);R(TRN_CAT[ev==='urgente'?1:b.cat].c,bx+1,by+4,3,2);if(b.tipo==='F')R('#a8323e',bx+6,by+1,2,2)}
    if(ev==='pallet'){R('#a8323e',30,88,44,2);R('#a8323e',50,80,4,20)}}
  else for(let i=0;i<8;i++){const bx=32+(i%4)*10,by=84-Math.floor(i/4)*9;R('#7a5e34',bx,by,9,8);R('#a8844e',bx,by,9,7);R('#d9cfc0',bx+4,by,1,7)}
  // prateleiras por categoria
  for(let k=0;k<3;k++)trnRack(k);
  // caixas derrubadas no chão (somem depois de alguns segundos)
  if(on)for(const c of T.chao){R('#7a5e34',c.x,c.y,12,5);R('#a8844e',c.x,c.y,12,3);if(c.q){R('#d9cfc0',c.x+3,c.y+5,2,1);R('#e8e0d0',c.x+8,c.y+4,1,2);R('#c8d4dc',c.x-2,c.y+3,2,1)}R(c.c,c.x+1,c.y+1,3,1)}
  // paleteira do colega com giroflex
  {const px=on?Math.round(T.pal.x):TRN_LANE.x0,py=TRN_LANE.y,d=on?T.pal.d:1,anda=on&&T.pal.p<=0;
   R('#00000040',px-2,py+3,24,3);R('#3a3d44',px,py-2,18,5);R('#d8782a',px,py-2,18,2);R('#8f6f3e',px+2,py-9,8,7);R('#a8844e',px+2,py-9,8,6);R('#a8844e',px+10,py-7,6,5);
   const hx=d>0?px-4:px+20;R('#2a2a30',hx,py-6,2,8);person(d>0?px-8:px+26,py+3,{h:'#3a2a1a',s:'#a8805a',b:'#c28a3a',l:'#2a2f3a'});
   R(anda&&Math.floor(t*4)%2?'#ffb030':'#7a5a20',px+8,py-11,3,2);if(anda&&Math.floor(t*4)%2){g.globalAlpha=.25;R('#ffb030',px+3,py-15,13,8);g.globalAlpha=1}}
  // portinha de saída
  R('#2a1e14',111,159,34,17);R('#4a3624',112,160,32,16);R('#5a4430',112,160,32,1);R('#b89a52',138,168,2,2);
  // lâmpadas fluorescentes (uma pisca)
  const pisca=mod(Math.floor(t*7),17)<2;
  for(const [lx,i] of [[30,0],[110,1],[180,2]]){const acesa=ev!=='luz'&&!(i===1&&pisca);R('#5a6a7a',lx,38,36,2);R(acesa?'#eef6fa':'#6a7a88',lx+2,38,32,1);if(acesa){g.globalAlpha=.05;R('#e0f0ff',lx-8,40,52,136);g.globalAlpha=1}}
  // partículas e números flutuantes
  if(on){g.font='7px Pixelify Sans,monospace';for(const f of T.fx){if(f.txt){g.globalAlpha=Math.min(1,f.l*1.5);g.fillStyle='#14161c';g.fillText(f.txt,Math.round(f.x-f.txt.length*1.7)+1,Math.round(f.y)+1);g.fillStyle=f.c;g.fillText(f.txt,Math.round(f.x-f.txt.length*1.7),Math.round(f.y));g.globalAlpha=1}else R(f.c,f.x,f.y,1,1)}}
  // falta de luz: tudo escuro menos um círculo em volta do jogador, e a luz de emergência
  if(ev==='luz'){
    const cx=Math.round(P.x),cy=Math.round(P.y-8),r=30;g.globalAlpha=.82;
    R('#06050a',0,0,240,Math.max(0,cy-r));R('#06050a',0,cy+r,240,176);
    for(let dy=-r;dy<r;dy++){const hw=Math.floor(Math.sqrt(r*r-dy*dy));R('#06050a',0,cy+dy,Math.max(0,cx-hw),1);R('#06050a',cx+hw,cy+dy,240,1)}
    g.globalAlpha=1;if(Math.floor(t*2)%2){R('#e04040',114,2,6,3);g.globalAlpha=.2;R('#e04040',104,0,26,16);g.globalAlpha=1}
  }
  // painel do turno (canto superior direito, fora do caminho e da caixa de mensagens)
  if(on){
    g.font='7px Pixelify Sans,monospace';
    R('#0e1014',156,3,82,32);R('#1b1e26',157,4,80,30);R('#2f4a82',157,4,80,1);
    g.fillStyle='#e8e0d0';g.fillText('Caixas '+T.done+'/'+T.total,160,11,44);
    g.fillStyle=T.combo>=3?'#e8c14a':'#a8a296';g.fillText('combo x'+T.combo,206,11,28);
    R('#2a2d33',160,13,74,2);R(T.combo>=3?'#e8c14a':'#9ac0a0',160,13,Math.round(74*Math.max(0,T.comboT)/TURNO.comboJan),2);
    if(T.carry){const b=T.cur;R('#14161c',159,17,7,7);R(TRN_CAT[b.cat].c,160,18,5,5);g.fillStyle='#e8e0d0';g.fillText(TRN_CAT[b.cat].n,168,23,36);g.fillStyle=b.tipo==='F'?'#d46a6a':'#a8a296';g.fillText(TRN_TIPO[b.tipo].n+(b.tipo==='F'?' '+b.hp+'/3':''),207,23,28)}
    else{g.fillStyle='#a8a296';g.fillText('mãos livres',160,23,74)}
    let st='';
    if(ev)st=(ev==='luz'?'sem luz ':ev==='pallet'?'pegar no caminhão ':'BEBIDAS urgente ')+Math.ceil(T.ev.t)+'s';
    else if(P.L>TURNO.meio)st='bêbado: puxa pro lado';else if(P.st>=1||P.L<10)st='abstinência: mãos tremem';
    if(T.wob)st='a caixa balança: PARE!';
    if(st){g.fillStyle=T.wob||ev?'#e8c14a':'#d46a6a';g.fillText(st,160,31,74)}
  }
}

// ---------- Bar dos Amigos ----------
const DRINKS=[
 {n:'Cerveja gelada',p:600,l:32,v:1},
 {n:'Pinga da casa',p:700,l:40,v:2},
 {n:'Cachaça envelhecida',p:900,l:52,v:3},
 {n:'Conhaque',p:1200,l:70,v:4}
];
const PETISCOS=[
 {n:'Coxinha',p:400,f:25},
 {n:'Pastel de carne',p:500,f:32},
 {n:'Porção de torresmo',p:800,f:50}
];
const VDESC=100; // desconto por bebida com a confiança no máximo
const vDesc=()=>REL.valdir.conf>=10?VDESC:0;
const drinkP=d=>Math.max(0,d.p-vDesc());
const BARSOL=[[40,54,160,14],[24,104,32,16],[104,104,32,16]];
const VINTRO=[
 ['Valdir','Bem-vindo ao Bar dos Amigos. Aqui a casa serve de tudo.'],
 ['Valdir','Preço de bar é preço de bar: um pouco mais que no mercado, mas a dose é caprichada.'],
 ['Você','Eu mal tenho dinheiro pra respirar.'],
 ['Valdir','Água é de graça. O resto, a gente conversa. Chega aí quando quiser pedir.']
];
const VCHAT=[
 [['Valdir','Doze anos nesse balcão. Já vi muita gente entrar inteira e sair pela metade.']],
 [['Valdir','Tem gente que vem de dia por causa do frio e de noite por causa do vazio.'],['Você','E você, vem por quê?'],['Valdir','Eu só trabalho aqui. Ainda.']],
 [['Valdir','Você está bebendo rápido. Água é de graça, viu?'],['Valdir','E come alguma coisa. Barriga vazia piora tudo.']]
];
const C={
 joel:{h:'#1a1410',s:'#a8805a',b:'#3f5a7a',l:'#2a2f3a'},
 marta:{h:'#c9c2b8',s:'#c9a07a',b:'#8a4a5a',l:'#3a2a30'},
 careca:{h:'#c9a07a',s:'#c9a07a',b:'#5c5648',l:'#2a2f3a'},
 toninho:{h:'#4a3a2a',s:'#b8946a',b:'#6a6a50',l:'#2a2f3a'},
 marcao:{h:'#2a1e14',s:'#b8946a',b:'#a8532f',l:'#2a2f3a'},
 lucia:{h:'#1a1218',s:'#c9a07a',b:'#4f4a7a',l:'#2a2335'},
 nene:{h:'#d9d4cc',s:'#b8946a',b:'#5a6a55',l:'#2a2f3a'},
 jaja:{h:'#e8c14a',s:'#c9a07a',b:'#3dc4a8',l:'#2a3050'}
};
const DAYPOOL=[
 {k:'joel',x:176,y:80,c:C.joel,talks:[
  [['Joel','Intervalo. Quatro horas na direção e a cabeça já está fritando.'],['Você','Dia difícil?'],['Joel','Todo dia é. Mas pelo menos tenho pra onde voltar. E você?'],['Você','...Tenho um quarto. Por enquanto.']],
  [['Joel','De dia o centro é um barulho. De noite é outro.'],['Joel','Se for sair depois que escurece, fica perto dos postes. A luz ajuda a enxergar e a ser enxergado.']]]},
 {k:'marta',x:176,y:80,c:C.marta,talks:[
  [['Dona Marta','Só uma pra abrir o apetite, meu filho. Todo dia é só uma.'],['Você','Todo dia?'],['Dona Marta','Todo dia. ...Tá, são quatro. Mas quem está contando?'],['Valdir','Eu estou, Dona Marta.']],
  [['Dona Marta','Meu marido dizia que parava quando quisesse. Parou mesmo. Quando o fígado parou.'],['Dona Marta','Não me olha assim. Eu só vim pelo barulho de gente.']]]},
 {k:'careca',x:176,y:80,c:C.careca,talks:[
  [['Careca','Ei, você não é o cara da fábrica? Soube que mandaram metade embora.'],['Você','Eu fui uma das metades.'],['Careca','O patrão nem olhou na cara de ninguém. Tá difícil pra todo mundo.']],
  [['Careca','Sabe o que me irrita? Gente que reclama do preço da bebida e pede mais uma rodada.'],['Você','Tá falando de mim?'],['Careca','Tô falando do espelho do banheiro.']]]},
 {k:'toninho',x:176,y:80,c:C.toninho,talks:[
  [['Toninho','...zzz... não fecha a conta... zzz...'],['Valdir','Deixa ele. Dorme aí desde a hora do almoço.']],
  [['Toninho','Hã? Quem...? Só mais uma, Valdir...'],['Valdir','Não tem mais uma, Toninho. Dorme.']]]}
];
const NIGHTPOOL=[
 {k:'marcao',x:64,y:80,c:C.marcao,talks:[
  [['Marcão','Vinte anos de solda. Mandaram embora numa terça, por e-mail.'],['Você','Sei como é.'],['Marcão','Aí a gente bebe pra esquecer e esquece de procurar emprego. Ciclo bonito, né?']],
  [['Marcão','Quer um conselho? Não bebe de estômago vazio. Aprendi do jeito difícil.'],['Marcão','A fome some enquanto você bebe. Mas ela volta cobrando com juros.']]]},
 {k:'lucia',x:176,y:80,c:C.lucia,talks:[
  [['Lúcia','Eu venho aqui desde que parei de conseguir dormir.'],['Lúcia','Quando eu não bebo, minhas mãos tremem. Quando eu bebo, elas param. É isso que me assusta.'],['Você','As minhas também.']],
  [['Lúcia','Tem noite que eu vejo coisa no canto do quarto. O médico disse que é abstinência.'],['Lúcia','Disse também que parar de uma vez pode ser perigoso. Tem que ter acompanhamento.']]]},
 {k:'nene',x:40,y:132,c:C.nene,talks:[
  [['Seu Nenê','Trinta anos nessa cadeira. A primeira dose alivia. A última cobra.'],['Seu Nenê','O problema é que ninguém sabe qual vai ser a última.']],
  [['Seu Nenê','Já fui casado, já tive casa. Hoje eu tenho um fiado e o Valdir.'],['Valdir','E eu nem cobro juros, Seu Nenê.']]]},
 {k:'jaja',x:120,y:132,c:C.jaja,talks:[
  [['Jaja','AMIGO! Hoje é por minha conta! Valdir, anota aí!'],['Valdir','Anoto, mas é a quarta rodada que eu anoto.'],['Jaja','Amigo é quem anota!']],
  [['Jaja','Sabe o que é bom aqui? Ninguém pergunta nada.'],['Você','Isso é bom?'],['Jaja','...Ontem eu achava que sim.']]]}
];
// mais papo sobre o centro (conversas extras, tom leve)
const BARMAIS={
 joel:[
  [['Joel','Quem dirige por aqui aprende: a Rua 1 é a mais movimentada. Carro vem dos dois lados e ninguém buzina, só xinga baixinho.'],['Você','E pedestre?'],['Joel','Pedestre é o que atravessa sem olhar. Não seja esse.']],
  [['Joel','Tem um posto ali no centro. O frentista é gente boa, conhece todo mundo que passa de madrugada.'],['Joel','Café de posto às três da manhã é um dos poucos prazeres honestos que sobraram.']],
  [['Joel','Já reparou que a cidade muda de cara quando escurece? As lojas fecham e aí só sobram o bar, os postes e os cachorros.'],['Você','E os cachorros são simpáticos?'],['Joel','Mais que muita gente.']]],
 marta:[
  [['Dona Marta','A igreja abre todo dia, das seis às dez da noite. O padre é um doce, nunca me expulsou nem quando eu cheguei... animada.'],['Dona Marta','E tem missa quarta e domingo. Eu vou. Às vezes só pelo bolo do salão, mas vou.']],
  [['Dona Marta','Na farmácia o rapaz é educado, mas cobra caro por tudo. Remédio, curativo, até sorriso.'],['Você','Sorriso também?'],['Dona Marta','Esse é de graça. Mas ele nunca dá.']],
  [['Dona Marta','Antigamente o centro tinha feira, tinha banda na praça, tinha gente rindo alto. Hoje tem obra e tapume.'],['Dona Marta','Mas olha: obra é emprego. Vai lá falar com o mestre, meu filho.']]],
 careca:[
  [['Careca','Tem uma obra rolando no centro. O mestre de obras só contrata quem tem diploma, daqueles de curso rápido.'],['Você','E onde se tira isso?'],['Careca','Numa escola aí, a SEINAO. Vai de cara limpa, que eles não gostam de bêbado.']],
  [['Careca','O ferro-velho paga por lata amassada. Sério. Tem gente que vive disso e ainda se acha empresário.'],['Careca','Eu chamo de "reciclagem criativa". O Zeca chama de "pelo amor de Deus, preciso comer".']],
  [['Careca','Dica de graça: pão, só no mercado. É o preço que é, e acabou.'],['Careca','Pelo menos o mercado não pergunta se você quer ou não. Só cobra.']]],
 toninho:[
  [['Toninho','...zzz... a Rua 4... fica lá embaixo... zzz... tem um beco que...'],['Valdir','Tá sonhando de novo. Deixa.']],
  [['Toninho','Hã? Que horas são? ...Ah, não importa. Aqui dentro nunca é cedo nem tarde.'],['Valdir','Toninho, a gente fecha.'],['Toninho','Fecha o quê? ...zzz...']]],
 marcao:[
  [['Marcão','Sabe qual é o melhor lugar do centro de noite? Debaixo de um poste. Sério. Luz, calçada e ninguém pedindo nada.'],['Você','Parece um bom escritório.'],['Marcão','Com vista pro asfalto.']],
  [['Marcão','Cuidado se for cruzar a rua depois do pôr do sol. Os carros agora andam de farol, mas dirigem como se estivessem atrasados pro próprio enterro.'],['Marcão','Atropelado, a gente nem chega a pagar a conta.']],
  [['Marcão','Tem obra ali perto. Já trabalhei em obra. Peso, poeira, sol na cabeça. Mas no fim do dia tem dinheiro na mão.'],['Marcão','Só não vai de ressaca. Tijolo não perdoa.']]],
 lucia:[
  [['Lúcia','Tem uma psiquiatria aqui no centro. Passo na porta quase toda semana. Ainda não entrei.'],['Você','Por quê?'],['Lúcia','Porque da porta eu ainda posso fingir que é só uma loja.']],
  [['Lúcia','A igreja fica de portas abertas até tarde. Não é pelo sermão, é que lá ninguém pergunta nada e tem banco pra sentar.'],['Lúcia','Às vezes é tudo que a gente precisa.']]],
 nene:[
  [['Seu Nenê','Esse centro já teve cinema, sabia? Hoje tem ferro-velho. Eu prefiro o cinema, mas o ferro-velho me paga a dose.'],['Você','Você vende lata?'],['Seu Nenê','Eu vendo tudo que ninguém quer. Inclusive meus conselhos.']],
  [['Seu Nenê','Vou te contar o que aprendi: padre, farmacêutico e dono de bar sabem tudo da cidade. Só que cada um guarda o segredo de um jeito.'],['Valdir','O meu jeito é cobrar fiado.'],['Seu Nenê','Eficiente.']]],
 jaja:[
  [['Jaja','AMIGO! Sabia que tem posto de gasolina aqui? Só que é "drive-in"! Chega de carro, abastece sem sair! Genial!'],['Você','Você tem carro?'],['Jaja','...Eu tenho um amigo que tem. Quase.']],
  [['Jaja','O centro é lindo, amigo! Luz demais, lixo demais, gente demais. Que lugar maravilhoso pra se perder!'],['Valdir','Ele já se perdeu duas vezes só hoje.'],['Jaja','E achei o caminho de volta pro bar! Prioridades!']],
  [['Jaja','Tem uma escola lá, a SEINAO, que dá diploma rapidinho! Eu fui. Aprendi muito. Não lembro o quê, mas aprendi!'],['Valdir','Ele só lembra da merenda.']]]
};
for(const n of DAYPOOL.concat(NIGHTPOOL))n.talks=n.talks.concat(BARMAIS[n.k]||[]);
function chat(k,list){const i=NT[k]=(NT[k]||0);NT[k]++;talk(list[i%list.length])}
// ---------- Rumores do bar: cada frequentador tem um rumor sorteado, que se mantém por 7 dias ----------
var BRUM={},rumMerc=false,bnpc=null;
const BNOME={joel:'Joel',marta:'Dona Marta',careca:'Careca',toninho:'Toninho',marcao:'Marcão',lucia:'Lúcia',nene:'Seu Nenê',jaja:'Jaja'};
const BRUM_DIAS=7;
const BRUMS=[
 {id:'ferro',lem:'Lata amassada na calçada vale dinheiro para alguém lá pelo lado oeste da Rua 1.',l:['Já reparou na quantidade de lata jogada pela calçada? Tem gente que enxerga dinheiro nisso.','Lá pro lado oeste da Rua 1 tem um lugar que pensa igual.']},
 {id:'obras',lem:'Tem obra grande no centro, e obra grande sempre precisa de braço. Mas o mestre não abre a porta para qualquer um.',l:['Ouvi martelo e betoneira num terreno aqui perto. Obra grande sempre precisa de braço.','Mas o mestre é exigente. Dizem que não abre a porta pra qualquer um.']},
 {id:'escola',lem:'Uma escola do centro dá um papel que abre portas onde ninguém imagina.',l:['Tem uma escola aqui no centro que muita gente comenta baixinho.','Dizem que o papel que ela entrega abre porta onde a gente nem imagina.']},
 {id:'balada',lem:'Existe uma balada no centro que só acorda de noite. Lá dentro sempre falta braço.',l:['Tem uma balada aqui no centro que só acorda quando o sol vai embora.','Quem já entrou diz que lá dentro sempre falta braço. Vai saber pra quê.']},
 {id:'mercado',lem:'O mercado vive de caixa empilhada. Quem chega cedo pelos fundos pode sair com dinheiro. A porta dos funcionários não parece tão trancada.',fx(){rumMerc=true},l:['O pessoal do mercado vive afogado em caixa empilhada. Quem chega cedo e vai direto pelos fundos sai com dinheiro no bolso.','A porta dos funcionários nem fica tão trancada pra quem sabe bater. Procura o Seu Almir.']},
 {id:'etanol',lem:'Já viram gente beber o que vendem nos postos. O corpo cobra caro, e quem repete muito em poucos dias não se dá bem.',l:['Já vi gente beber aquilo que vendem nos postos. Enche a cabeça, mas o corpo cobra caro.','Repetir em poucos dias... eu não apostava em ninguém.']},
 {id:'policia',lem:'A polícia deixa em paz quem se comporta. Tem coisa que ela não perdoa, e a ficha suja deixa a multa mais salgada.',l:['Polícia não persegue quem se comporta. Mas tem coisa que ela não perdoa, e sempre acha o culpado.','Se sumir da vista deles por umas horas, esquecem. Só não esquecem a sua ficha: quanto mais suja, mais salgada a multa.']},
 {id:'igreja',lem:'Existe um lugar de portas abertas até tarde onde ninguém cobra nada de ninguém. O padre às vezes responde o que a gente nem perguntou.',l:['Quando o mundo pesa, tem um lugar de portas abertas até tarde onde ninguém cobra nada de ninguém.','O padre escuta. E, às vezes, responde o que a gente nem perguntou.']},
 {id:'frentista',lem:'O frentista do posto conhece essa cidade de madrugada. Quem puxa papo com ele sai sabendo mais do que foi buscar.',l:['O frentista do posto conhece essa cidade de madrugada melhor que o prefeito.','Quem puxa papo com ele costuma voltar sabendo mais do que foi buscar.']},
 {id:'batida',lem:'Carro bate, e se machuca. O dono também. Dizem que na área residencial tem alguém que entende de lataria.',l:['Carro bate, e carro se machuca. O dono, também. E sempre aparece polícia do nada.','Dizem que lá pra área residencial tem alguém que entende de lataria.']},
 {id:'preso',lem:'Ninguém leva bebida para a cela. Quem não tem como pagar a multa paga com o tempo.',l:['Ninguém leva bebida pra cela. Pergunta pra quem já passou uma noite lá: a cabeça não perdoa.','E a multa... quem não tem como pagar, paga com o tempo.']},
 {id:'mendigo',lem:'Não dar ouvidos ao mendigo da praça: ele fala muito e nem tudo é verdade.',l:['Um conselho: não dá ouvido pro mendigo da praça. Ele fala demais.','Metade do que ele conta é invenção, e a outra metade ele já esqueceu.']}
];
const BSAUD=['E aí, tudo bem?','Senta aí, fica à vontade.','Que bom te ver por aqui!','Chega mais, a casa é sua.','Opa! Bom te encontrar.','Tá com tempo pra um papo?','Fala comigo, sem pressa.','Olha quem apareceu!','Tava mesmo precisando de companhia.','Pode falar, tô todo ouvidos.'];
const BSAUD_TON=['...zzz... hã? Ah, é você...','Tava só descansando os olhos...','Oi... que horas são mesmo?'];
var bsaud='';
function abrirBnpc(n){
  if(dlg||P.dead)return;
  bnpc=n;{const L=n.k==='toninho'?BSAUD_TON:BSAUD;bsaud=L[Math.floor(Math.random()*L.length)]}bagMode='bnpc';bagOpen=true;$('bag').hidden=false;$('mm').hidden=true;ui=true;renderBnpc();
}
function renderBnpc(){
  const nm=BNOME[bnpc.k]||'';
  $('bag').innerHTML='<div class="it"><b>'+nm+'</b><span>'+bsaud+'</span></div><div class="it"><button class="b" data-j="bchat">Conversar</button><button class="b" data-j="brum">Perguntar um rumor</button><button class="b" data-x="1">Sair</button></div>';
}
function rumorBar(n){
  const d=day(),nm=BNOME[n.k]||'';
  let st=BRUM[n.k];
  if(!st||d-st.dia>=BRUM_DIAS){
    const usados=Object.keys(BRUM).filter(k=>k!==n.k&&BRUM[k]&&d-BRUM[k].dia<BRUM_DIAS).map(k=>BRUM[k].id);
    const livres=BRUMS.filter(r=>!usados.includes(r.id)),pool=livres.length?livres:BRUMS;
    st=BRUM[n.k]={id:pool[Math.floor(Math.random()*pool.length)].id,dia:d};
  }
  const r=BRUMS.find(x=>x.id===st.id),pre=n.k==='toninho'?'...Hã? Rumor? ...Ah, tá. ':'';
  const L=[['Você','Ouviu alguma novidade pela cidade?']];
  r.l.forEach((t,i)=>L.push([nm,(i===0?pre:'')+t]));
  if(r.fx)r.fx();
  lembrar('rum_'+r.id,nm,r.lem);
  talk(L);
}
function setupBar(){
  barNight=tod()>=PERIOD; // a partir das 18h o bar enche
  BARNPC=barNight?NIGHTPOOL.slice():[DAYPOOL[Math.floor(Math.random()*DAYPOOL.length)]];
  SC.bar.sol=BARSOL.concat(BARNPC.map(n=>[n.x-5,n.y-8,10,12]));
  OBS.bar=[{x:120,y:62,my:-32,r:26,f(){valdir()}}]
   .concat(BARNPC.map(n=>({x:n.x,y:n.y,r:28,f(){abrirBnpc(n)}})))
   .concat([{x:128,y:160,f(){go('city',535,64)}}]);
}
function valdir(){if(!vmet){vmet=true;relMeet('valdir');return talk(VINTRO)}openMenu()}
function openMenu(){if(dlg||P.dead)return;bagMode='menu';bagOpen=true;$('bag').hidden=false;ui=true;renderMenu()}
function renderMenu(){
  let h='<div class="it"><b>Valdir · Cardápio</b><span>'+(vDesc()?'Cliente da casa: '+fm(VDESC)+' de desconto em cada bebida.':'Pedindo, a gente se conhece melhor.')+'</span><span>'+fm(money)+'</span></div>';
  DRINKS.forEach((d,i)=>{h+='<div class="it"><span>'+d.n+' · '+fm(drinkP(d))+(vDesc()?' <small>(era '+fm(d.p)+')</small>':'')+'</span><button class="b" data-b="'+i+'">Pedir</button></div>'});
  PETISCOS.forEach((d,i)=>{h+='<div class="it"><span>'+d.n+' · '+fm(d.p)+'</span><button class="b" data-s="'+i+'">Pedir</button></div>'});
  h+='<div class="it"><button class="b" data-c="1">Conversar</button>'+((NT.genRej||NT.genPerg)?'<button class="b" data-j="gper" data-k="v">Perguntar sobre Gennaro</button>':'')+'<button class="b" data-x="1">Fechar</button></div>';
  $('bag').innerHTML=h;
}
function orderDrink(i){
  const d=DRINKS[i];if(!d)return;
  buy(drinkP(d),()=>{P.L=Math.min(100,P.L+beber('bar'+i,d.l));P.V-=d.v;relAdd('valdir',1);say('Valdir serve '+d.n.toLowerCase()+'. O mundo se afasta de novo.'+tolNote)});
  renderMenu();
}
function orderSnack(i){
  const d=PETISCOS[i];if(!d)return;
  buy(d.p,()=>{P.F=Math.min(100,P.F+d.f);curar(VIDA.pao);relAdd('valdir',1);say('Valdir traz '+d.n.toLowerCase()+'. A fome recua.')});
  renderMenu();
}
function closeMenuTalk(){toggleBag();chat('valdir',VCHAT)}
// tom mais claro/escuro de uma cor hex (só visual; com cache)
const SHD=new Map();
function shd(h,f){
  const k=h+f;let v=SHD.get(k);if(v)return v;
  if(typeof h!=='string'||h.length!==7||h[0]!=='#'){SHD.set(k,h);return h}
  const n=parseInt(h.slice(1),16),c=i=>Math.max(0,Math.min(255,Math.round(((n>>i)&255)*f))).toString(16).padStart(2,'0');
  v='#'+c(16)+c(8)+c(0);SHD.set(k,v);return v;
}
// NPC parado de frente. Mesmo contorno de antes: cabeça 8x8, tronco 10x6, pernas 3x4.
function person(x,y,c,bob,back){
  const sk=shd(c.s,.8),bd=shd(c.b,.7),bl=shd(c.b,1.2),hd=shd(c.h,.7),hl=shd(c.h,1.35),ld=shd(c.l,.7);
  // cabelo
  R(c.h,x-4,y-14,8,3);R(hl,x-2,y-14,3,1);
  // rosto
  R(c.s,x-4,y-12,8,5);R(c.h,x-4,y-12,1,2);R(c.h,x+3,y-12,1,2);R(hd,x-4,y-11,1,1);R(hd,x+3,y-11,1,1);
  if(back){R(c.h,x-4,y-12,8,4);R(hd,x-4,y-9,8,1);R(c.s,x-4,y-8,8,1)}
  else{R('#14110e',x-2,y-10,1,1);R('#14110e',x+1,y-10,1,1);R(sk,x-3,y-9,6,1)}
  // tronco: gola, sombra lateral, braços e mãos
  R(c.b,x-5,y-8,10,6);R(bl,x-3,y-8,6,1);if(!back)R(c.s,x-1,y-8,2,1);
  R(bd,x-5,y-8,1,6);R(bd,x+4,y-8,1,6);R(bd,x-4,y-3,8,1);
  R(c.s,x-5,y-3,1,1);R(c.s,x+4,y-3,1,1);
  // pernas e sapatos
  R(c.l,x-4,y-2,3,4);R(c.l,x+1,y-2,3,4);R(ld,x-2,y-2,1,3);R(ld,x+3,y-2,1,3);
  R('#14110e',x-4,y+1,3,1);R('#14110e',x+1,y+1,3,1);
}
function drawBar(){
  // piso de tábuas com veios, manchas e desgaste
  for(let y=0;y<176;y+=16)for(let x=0;x<240;x+=16){R((x+y)/16%2?'#4a3322':'#523a27',x,y,16,16);R('#00000022',x,y+15,16,1);R('#ffffff08',x,y,16,1)}
  for(let i=0;i<20;i++)R('#00000018',(i*61)%200+14,40+(i*43)%118,6+i%5,1);
  R('#00000022',62,150,22,3);R('#0000001c',150,128,16,3);R('#0000001c',96,98,10,2);
  // parede de tijolo, régua de madeira e lambri
  R('#3a2020',0,0,240,36);
  for(let y=1;y<24;y+=4)for(let x=((y>>2)%2?-6:0);x<240;x+=12){R('#583232',x,y,11,3);R('#6a4040',x,y,11,1)}
  R('#8a6240',0,24,240,2);R('#2a1810',0,26,240,1);R('#3a2418',0,27,240,7);
  for(let x=0;x<240;x+=24){R('#4a3020',x+2,28,20,5);R('#2a1810',x+2,33,20,1)}
  R('#2e1a1a',0,33,240,3);
  // estante com espelho atrás do balcão, garrafas com gargalo e rótulo
  R('#14110e',21,3,198,28);R('#2c3a44',22,4,196,26);R('#4a5a66',22,4,196,1);
  for(let k=0;k<5;k++){R('#ffffff12',32+k*42,4,6,26);R('#ffffff0a',40+k*42,4,3,26)}
  R('#6b4a2e',24,14,192,3);R('#8a6240',24,14,192,1);R('#2a1810',24,17,192,1);
  R('#6b4a2e',24,26,192,3);R('#8a6240',24,26,192,1);R('#2a1810',24,29,192,1);R('#2a1810',22,30,196,4);
  for(let x=24;x<216;x+=24)R('#3a2418',x+2,31,20,2);
  const bc=['#3f6b3a','#c28a3a','#a8323e','#5f8f9a','#d9cfc0'];
  for(let i=0;i<16;i++){
    {const c=bc[i%5],t=6+(i%3),h=8-(i%3),x=28+i*12;R(c,x,t+2,4,h-2);R(c,x+1,t,2,2);R('#e8e0d0',x+1,t-1,2,1);R(shd(c,1.4),x,t+2,1,h-2);if(i%2)R('#e8e0d0',x+1,t+5,3,2);R('#00000040',x+3,t+2,1,h-2)}
    {const c=bc[(i+2)%5],t=18+(i%2),h=8-(i%2),x=28+i*12;R(c,x,t+2,4,h-2);R(c,x+1,t,2,2);R('#e8e0d0',x+1,t-1,2,1);R(shd(c,1.4),x,t+2,1,h-2);if(!(i%2))R('#e8e0d0',x+1,t+5,3,2);R('#00000040',x+3,t+2,1,h-2)}
  }
  // quadro e neon de caneca nas laterais
  R('#14110e',3,5,16,18);R('#6b4a2e',4,6,14,16);R('#2a3a44',6,8,10,12);R('#e8c14a',8,10,6,4);R('#3f6b3a',7,15,8,4);R('#8a6a3a',6,19,10,1);
  R('#14110e',222,5,16,18);R('#1a1218',223,6,14,16);R('#ffb060',226,9,7,1);R('#e8c14a',227,11,5,7);R('#fff2c0',227,9,5,2);R('#ffb060',233,12,2,5);R('#ffb060',226,19,7,1);
  g.globalAlpha=.12;R('#ffb060',219,3,22,22);g.globalAlpha=1;
  // paredes laterais e de baixo com acabamento
  R('#4a2a2a',0,36,10,140);R('#4a2a2a',230,36,10,140);R('#4a2a2a',0,164,112,12);R('#4a2a2a',144,164,96,12);
  R('#3a2020',2,38,6,136);R('#3a2020',232,38,6,136);R('#00000030',10,36,2,128);R('#00000030',228,36,2,128);R('#00000030',10,162,102,2);R('#00000030',144,162,86,2);
  R('#14110e',111,159,34,17);R('#4a3624',112,160,32,16);R('#2a1e14',114,162,28,14);R('#6a4a32',114,162,13,14);R('#6a4a32',129,162,13,14);R('#9a7a52',116,165,9,4);R('#9a7a52',131,165,9,4);R('#b89a52',136,170,3,3);R('#b89a52',124,170,2,3);
  // barman
  person(120,52,{h:'#2a1e14',s:'#c9a07a',b:'#d9cfc0',l:'#2a2f3a'});R('#8a8780',116,46,8,5);
  // balcão: tampo brilhante, friso de latão, painéis e apoio de pé
  R('#14110e',39,53,162,17);R('#6b4a2e',40,54,160,14);R('#a07850',40,54,160,2);R('#8a6240',40,56,160,2);
  R('#ffffff26',60,54,40,1);R('#ffffff1c',140,54,30,1);
  for(let x=40;x<200;x+=20)R('#00000030',x,58,1,10);
  R('#4a3220',40,62,160,6);R('#2a1810',40,67,160,1);R('#b89a52',40,58,160,1);
  R('#b89a52',44,69,152,1);R('#7a6430',44,70,152,1);
  g.font='9px Pixelify Sans,monospace';g.fillStyle='#00000099';g.fillText('BAR DOS AMIGOS',79,67,84);g.fillStyle='#ffb060';g.fillText('BAR DOS AMIGOS',78,66,84);
  // torneiras de chope, copos, petiscos e pote de gorjeta
  R('#8a8e96',146,50,22,2);R('#c8ccd2',146,50,22,1);
  for(let k=0;k<3;k++){const x=149+k*7;R('#c8ccd2',x,44,3,6);R('#8a8e96',x,44,1,6);R(['#a8323e','#e8c14a','#3f6b3a'][k],x,41,3,3);R('#8a8e96',x+1,52,1,2)}
  R('#e8e0d0',56,49,4,5);R('#c8c2b6',56,53,4,1);R('#e8c14a',60,49,4,5);R('#fff2c0',60,49,4,2);R('#c8c2b6',60,53,4,1);
  R('#a8323e',180,48,3,6);R('#a8323e',181,46,1,2);R('#e8e0d0',180,50,3,2);
  R('#6a4a2e',84,51,8,3);R('#c28a3a',85,50,6,2);R('#e8e0d0',100,50,5,4);R('#c8c2b6',100,53,5,1);
  R('#9ac0c8',192,48,5,6);R('#3fbf6a',193,50,3,2);R('#6a8a98',192,47,5,1);
  // mesas com copos, porta-guardanapo e cinzeiro
  for(const [tx,ty] of [[24,104],[104,104]]){
    R('#00000030',tx+2,ty+19,30,3);R('#3b2a1c',tx+3,ty+16,3,5);R('#3b2a1c',tx+26,ty+16,3,5);
    R('#4a3220',tx,ty+10,32,6);R('#2a1810',tx,ty+15,32,1);
    R('#14110e',tx-1,ty-1,34,12);R('#6b4a2e',tx,ty,32,10);R('#8a6240',tx,ty,32,2);R('#ffffff18',tx+4,ty,10,1);R('#00000022',tx,ty+8,32,2);
    R('#e8e0d0',tx+6,ty+2,3,5);R('#e8c14a',tx+6,ty+3,3,3);R('#e8e0d0',tx+22,ty+2,3,5);R('#e8c14a',tx+22,ty+3,3,3);
    R('#c8ccd2',tx+14,ty+3,4,4);R('#e8e0d0',tx+15,ty+2,2,2);R('#2a2d33',tx+19,ty+6,3,2);
  }
  // bancos e clientes
  const seats=BARNPC.filter(n=>n.y<100).concat(BARNPC.filter(n=>n.y>=100));
  for(const n of BARNPC){R('#14110e',n.x-6,n.y-1,12,5);R('#7a2a2a',n.x-5,n.y,10,3);R('#a04040',n.x-5,n.y,10,1);R('#2a2d33',n.x-1,n.y+3,2,5);R('#2a2d33',n.x-3,n.y+7,6,1)}
  for(const n of BARNPC){person(n.x,n.y,Object.assign({k:n.x+','+n.y},n.c),0,true)}
  g.globalAlpha=.1;R('#ffd890',30,70,70,40);R('#ffd890',140,70,70,40);g.globalAlpha=1;
  if(barNight){g.globalAlpha=.07;R('#d8d0c0',0,0,VW,VH);g.globalAlpha=1}
}


// ===== RUA 1 OESTE: loja de penhores e bar chique (Aurum) =====
// Fachadas desenhadas por cima das duas fachadas genéricas da Rua 1 (lado oeste, antes vazio). Interiores simples, arte pode ser refeita depois.
var EXTH={},EXTR={};   // ganchos de botões (data-j) e de painéis (bagMode) para módulos que não vivem no arquivo principal
window.extClick=function(j){var f=EXTH[j.split(/[_\d]/)[0]];if(f)f(j)};
// as latinhas do chão voltam todo dia (as lixeiras já se renovam sozinhas a cada dia)
setInterval(function(){if(typeof CN==='undefined'||!CN.length)return;if(NT.canDia!==day()){NT.canDia=day();CN.forEach(function(q){q.g=false})}},1500);

// ---------- Mendigo caído do primeiro dia (cena de abertura): ajudar ou deixar pra lá; se ajudar e conversar, ele ensina as latinhas ----------
// NT.mendEst: 0 não falou com ele, 1 deixou pra lá (perde a conversa), 2 acordou ele e ficou de perguntar como o jogador está, 3 o jogador contou e aprendeu as latinhas. NT.mendIgn: já perdeu honra por ignorar.
function mendInicio(){
  if(dlg||P.dead)return;
  var e=NT.mendEst||0;
  if(e===1)return talk([['Você','Isso não é problema meu. Daqui a pouco eu mesmo estou numa situação pior.']]);
  if(e>=3)return talk([['Mendigo',sack?'Achou um saco, hein? Agora rende mais.':'Latinha é na tecla E. Cabem 5. Com saco, 15. Tenta as lixeiras.']]);
  if(e===2)return talk([['Mendigo','Então? Você está com cara de quem também não dorme direito.']],function(){mendPainel('fala')});
  talk([['Você','(Um mendigo, aparentemente em coma alcoólico, caído na calçada.)']],function(){mendPainel('inicio')});
}
var mndPasso='inicio';
function mendPainel(p){mndPasso=p;bagMode='mnd';bagOpen=true;$('bag').hidden=false;$('mm').hidden=true;ui=true;renderMnd()}
function renderMnd(){
  var h=mndPasso==='inicio'
    ?'<div class="it"><b>Mendigo</b><span>Caído de lado, imóvel. O cheiro de álcool chega até aqui.</span></div><div class="it"><button class="b" data-j="mnd_aj">Tentar ajudar</button><button class="b" data-j="mnd_ig">Deixar pra lá</button></div>'
    :'<div class="it"><b>Mendigo</b><span>"Como você está, rapaz?"</span></div><div class="it"><button class="b" data-j="mnd_fs">Falar sobre o meu estado</button><button class="b" data-j="mnd_ir">Só ir embora</button></div>';
  $('bag').innerHTML=h;
}
EXTR.mnd=renderMnd;
EXTH.mnd=function(j){
  toggleBag();
  if(j==='mnd_ig'){
    NT.mendEst=1; // decisão final: não há segunda chance com ele nesta cena (o mendigo da praça continua existindo)
    if(!NT.mendIgn){NT.mendIgn=1;honraAdd(-5)}
    return talk([['Você','Isso não é problema meu. Daqui a pouco eu mesmo estou numa situação pior.']]);
  }
  if(j==='mnd_aj'){
    NT.mendEst=2;relMeet('mendigo');
    return talk([['Você','Ei... ei. Você está bem?'],['Mendigo','...tempo... ...ônix... ...o fim...'],['Você','(Ele murmura palavras soltas, de olhos fechados. Deve ser o porre.)'],['Mendigo','Hm? ...Ah. Tomei um porre, só isso.'],['Mendigo','Mas dessa vez foi diferente. Não sei explicar.'],['Mendigo','Espera. Que cheiro de cachaça é esse? ...É você? Como você está, rapaz?']],function(){mendPainel('fala')});
  }
  if(j==='mnd_ir')return talk([['Você','Estou bem. Só passando. Melhoras.'],['Mendigo','Hm. Sei. Se mudar de ideia, estou por aqui.']]);
  if(j==='mnd_fs'){
    NT.mendEst=3;
    lembrar('mend1','Mendigo','Junta latinha e vende no ferro-velho, lá na ponta esquerda da rua.');
    lembrar('mend2','Mendigo','Só cabem 5 latinhas. Com um saco, 15. Revira as lixeiras, às vezes aparece um.');
    lembrar('mend5','Mendigo','O mendigo disse que o Zeca, do ferro-velho, é quem mais conhece a cidade, e que devo procurá-lo sempre.');
    lembrar('mend4','Mendigo','A cidade dorme: de noite a maioria das portas fecha. Só o bar, a farmácia e o posto ficam sempre abertos.');
    talk([
      ['Você','Perdi o emprego. Por causa da cachaça, justo ela.'],
      ['Mendigo','Eu conheço essa história. Só mudam os nomes.'],
      ['Você','Agora eu entendo você. Estou com o bolso vazio e, em dez dias, perco a casa.'],
      ['Mendigo','Dez dias... Que sufoco.'],
      ['Mendigo','O que não falta por aqui é trabalho ruim que paga pouco. Mas se é urgente, eu te ensino a juntar latinha.'],
      ['Mendigo','É só chegar perto e apertar E pra pegar. Nada cai do céu.'],
      ['Mendigo','Tudo que você pega vai pra mochila. Abre com a tecla I e clica num item pra usar.'],
      ['Mendigo','Só cabem 5 latinhas. Se arranjar um saco, cabem 15. Revira as lixeiras, às vezes aparece um.'],
      ['Mendigo','Repara numa coisa: essa cidade dorme. De noite as portas fecham e a rua esvazia.'],
      ['Mendigo','Mas em alguns lugares as luzes nunca apagam: o bar, a farmácia, o posto. Quem fica acordado sabe onde achar.'],
      ['Mendigo','Depois vende no ferro-velho, lá na ponta esquerda da rua. O dono é o Zeca.'],
      ['Mendigo','Ninguém conhece essa cidade como ele. Procura o Zeca sempre, rapaz. Boa sorte.']
    ]);
  }
};
(function(){
  var PEN={x0:-380,w:80,porta:-319},AUR={x0:-215,w:85,porta:-172};
  var PAGA=.40; // a loja de penhores paga 40% do valor (o Otávio, do Aurum, paga 55% e o Dedé, do contrabando, 70%)
  var pk=function(a){return a[Math.floor(Math.random()*a.length)]};
  // ---------- fachadas ----------
  var drawOesteAntes=drawOeste;
  drawOeste=function(){
    drawOesteAntes();
    if(!(PEN.x0+PEN.w<VX0||PEN.x0>VX1))drawPenhoresFachada();
    if(!(AUR.x0+AUR.w<VX0||AUR.x0>VX1))drawAurumFachada();
  };
  function drawPenhoresFachada(){
    var x=PEN.x0,T=typeof t==='number'?t:0;
    // prédio de tijolo com andares de apartamentos, igual ao resto da Rua 1; o térreo é a loja
    bFac(x,0,PEN.w,56,'#5a3e3e',5,2);
    R('#14090c',x,0,PEN.w,1);R(shd('#5a3e3e',1.22),x,1,PEN.w,1);
    // letreiro sobre o térreo
    R('#14110e',x+8,32,64,10);R('#2a2010',x+9,33,62,8);R('#a8801a',x+9,33,62,1);R('#a8801a',x+9,40,62,1);
    g.font='8px Pixelify Sans,monospace';g.fillStyle='#f0c040';g.fillText('PENHORES',x+18,40,46);
    g.globalAlpha=.1+.04*Math.sin(T*4);R('#f0c040',x+8,32,64,10);g.globalAlpha=1;
    // três bolas douradas penduradas no canto
    [[x+2,20],[x+8,20],[x+5,26]].forEach(function(p){R('#8a6a1a',p[0],p[1],5,5);R('#e8c040',p[0]+1,p[1]+1,3,3);R('#fff2a0',p[0]+1,p[1]+1,1,1)});
    R('#6a5a2a',x+1,19,12,1);
    // térreo: vitrine gradeada e porta
    R('#1a1214',x+3,43,74,13);
    R('#14110e',x+6,44,40,11);R('#2a3238',x+7,45,38,9);R('#3a444a',x+7,45,38,1);
    R('#8a4a22',x+10,48,6,6);R('#a85a2a',x+11,49,3,4);R('#6a3a1a',x+14,45,1,4); // violão
    R('#222',x+20,47,9,6);R('#3a5a6a',x+21,48,7,4);R('#6a8aa0',x+22,48,2,1); // TV
    R('#e8c040',x+32,52,2,1);R('#c8ccd4',x+36,52,2,1);R('#e8c040',x+40,52,2,1);R('#4a3220',x+31,53,12,1); // joias
    R('#d8b040',x+31,47,4,1);R('#d8b040',x+34,46,1,4);
    for(var b=0;b<38;b+=4)R('#7a7a84',x+7+b,45,1,9);R('#7a7a84',x+7,49,38,1);
    R('#ffffff14',x+8,46,2,7);
    R('#14110e',x+52,43,18,13);R('#3a2a22',x+53,44,16,12);R('#2a2018',x+55,45,12,6);R('#4a3a30',x+56,46,10,4);
    for(var k=0;k<16;k+=3)R('#6a6a72',x+53+k,44,1,12);R('#b89a52',x+65,51,2,2);
    R('#c8283a',x+54,53,12,2);R('#ff7a7a',x+55,53,10,1);
    R('#8a8478',x+3,55,74,1);
  }
  function drawAurumFachada(){
    var x=AUR.x0,T=typeof t==='number'?t:0;
    R('#0e0e14',x,0,AUR.w,56);R('#16161e',x+1,2,AUR.w-2,54);
    for(var i=0;i<AUR.w;i+=8)R('#1c1c26',x+i,2,1,54);
    R('#c9a050',x,0,AUR.w,1);R('#8a6a2a',x,1,AUR.w,1);R('#c9a050',x,55,AUR.w,1);
    // letreiro dourado
    R('#0a0a0e',x+22,5,41,13);R('#c9a050',x+22,5,41,1);R('#c9a050',x+22,17,41,1);R('#c9a050',x+22,5,1,13);R('#c9a050',x+62,5,1,13);
    g.font='italic 9px Pixelify Sans,monospace';g.fillStyle='#f0d070';g.fillText('A U R U M',x+27,15,32);
    g.globalAlpha=.1;R('#f0d070',x+22,5,41,13);g.globalAlpha=1;
    // toldo vinho com borda dourada
    R('#5a1428',x+4,24,AUR.w-8,7);for(var j=0;j<AUR.w-8;j+=6){R(j%12?'#6a1a30':'#4a0e20',x+4+j,24,6,7)}
    for(var k=0;k<AUR.w-8;k+=4)R('#c9a050',x+4+k,31,3,1);
    R('#0a0a0e',x+4,23,AUR.w-8,1);
    // janelas laterais com luz quente e lustres
    [x+7,x+64].forEach(function(wx){R('#c9a050',wx-1,33,16,22);R('#14110e',wx,34,14,20);R('#5a3a1a',wx+1,35,12,18);
      g.globalAlpha=.5;R('#ffc870',wx+1,35,12,18);g.globalAlpha=1;
      R('#c9a050',wx+6,36,2,3);R('#f0d070',wx+4,39,6,2);R('#14110e',wx+6,42,2,12);R('#ffffff18',wx+2,36,3,16)});
    // porta dupla em arco, com puxadores dourados
    R('#c9a050',x+33,30,19,26);R('#0a0a0e',x+34,31,17,25);
    R('#1a1a22',x+35,33,7,23);R('#1a1a22',x+43,33,7,23);R('#2a3a44',x+36,34,5,10);R('#2a3a44',x+44,34,5,10);R('#ffffff20',x+37,35,2,8);
    R('#f0d070',x+40,44,1,5);R('#f0d070',x+44,44,1,5);R('#c9a050',x+36,31,13,1);
    R('#8a8478',x+32,56,21,0);
    // lampiões, cordões de veludo e vasos
    [x+29,x+54].forEach(function(lx){R('#c9a050',lx,31,3,5);R('#fff2b0',lx,32,3,3);g.globalAlpha=.25;R('#ffe8a0',lx-3,29,9,9);g.globalAlpha=1});
    R('#c9a050',x+27,49,2,7);R('#c9a050',x+56,49,2,7);R('#a8281e',x+29,51,5,1);R('#a8281e',x+51,51,5,1);
    [x+2,x+AUR.w-9].forEach(function(px){R('#2a1e14',px+1,50,6,6);R('#1f5a2c',px,43,8,8);R('#2f7a3c',px+1,43,4,3)});
  }
  // ---------- portas ----------
  OBS.city.push({x:PEN.porta,y:62,my:-24,r:20,f:function(){entrar('penhor',128,148)}});
  OBS.city.push({x:AUR.porta,y:62,my:-24,r:20,f:function(){entrar('aurum',128,148)}});
  ABRE.penhor=function(h){return h>=9&&h<19};FECH.penhor='A loja de penhores está fechada. Abre das 09h às 19h.';
  ABRE.aurum=function(h){return h>=17||h<3};FECH.aurum='O Aurum está fechado. Funciona das 17h às 03h.';
  // ---------- Penhores (interior) ----------
  SC.penhor={w:240,x0:10,x1:230,y0:56,y1:156,sol:[[36,62,168,16],[12,56,14,12],[214,56,14,12]]};
  OBS.penhor=[{x:120,y:92,my:-32,r:28,f:function(){dono()}},{x:128,y:162,f:function(){go('city',PEN.porta,70)}}];
  var DONO='Seu Nelson';
  function dono(){
    if(dlg||P.dead||bagOpen)return;
    var raros=Object.keys(ITEMS).filter(function(k){return ITEMS[k].v&&pack[k]>0});
    if(!NT.penhV){NT.penhV=1;lembrar('penhor1','Seu Nelson','A loja de penhores da Rua 1 compra objetos raros. O Seu Nelson jura que paga um preço justo, mas insiste demais nisso. Será que essas peças valem mais do que ele paga?');
      return talk([[DONO,'Entra, entra! Fecha a porta que a corrente de ar leva os meus clientes.'],[DONO,'Compro ouro, relógio, joia, tudo que valer. Pago na hora, e pago JUSTO.'],[DONO,'Justo! Justíssimo! Pode perguntar pra qualquer um na Rua 1. Eu preciso revender, tenho conta, tenho aluguel, tenho a luz pra pagar.'],[DONO,'Ninguém paga mais do que eu. NINGUÉM. Se alguém disser o contrário, está mentindo!'],['Você','Eu nem perguntei nada...'],[DONO,'Mas eu respondi mesmo assim, por garantia!']],abre)}
    abre();
  }
  function abre(){bagMode='penhor';bagOpen=true;$('bag').hidden=false;$('mm').hidden=true;ui=true;renderPen()}
  var preco=function(k){return Math.round(ITEMS[k].v*PAGA)};
  function renderPen(){
    var ks=Object.keys(ITEMS).filter(function(k){return ITEMS[k].v&&pack[k]>0});
    var h='<div class="it"><b>'+DONO+' · Penhores</b><span>'+(ks.length?'Mostra o que você tem. O preço é justo, eu garanto!':'Você não tem nada que me interesse. Volta quando tiver!')+'</span><span>'+fm(money)+'</span></div>';
    ks.forEach(function(k){h+='<div class="it"><span>'+ITEMS[k].n+' ×'+pack[k]+' · '+fm(preco(k))+'</span><button class="b" data-j="pnv_'+k+'">Vender</button></div>'});
    h+='<div class="it">'+(ks.length>1?'<button class="b" data-j="pnall">Vender tudo</button>':'')+'<button class="b" data-j="pnchat">Conversar</button><button class="b" data-x="1">Sair</button></div>';
    $('bag').innerHTML=h;
  }
  EXTR.penhor=renderPen;
  EXTH.pnv=function(j){var k=j.slice(4);if(!ITEMS[k]||!ITEMS[k].v||!(pack[k]>0))return;pack[k]--;var p=preco(k);money+=p;say(DONO+' conta as notas: '+fm(p)+' por '+ITEMS[k].n.toLowerCase()+'. '+pk(['"Justo, né? Justíssimo!"','"Preço de amigo! Ninguém paga mais!"','"Justo, justo, justo!"','"Eu até perco dinheiro nessa, mas pra você eu faço."']),6);renderPen()};
  EXTH.pnall=function(){var tot=0;Object.keys(ITEMS).forEach(function(k){if(ITEMS[k].v&&pack[k]>0){tot+=preco(k)*pack[k];pack[k]=0}});if(tot){money+=tot;say(DONO+' paga '+fm(tot)+' pelo lote. "Justíssimo! Pode contar de novo, eu não me importo!"',6)}renderPen()};
  EXTH.pnchat=function(){toggleBag();talk(pk([
    [[DONO,'Cada preço que eu faço é justo. JUSTO. Pode perguntar a quem quiser.'],[DONO,'Se eu pagasse menos, não ia ser justo. Se eu pagasse mais, eu quebrava! Então é exatamente o justo!']],
    [[DONO,'Tem gente que diz que paga mais por essas peças. Colecionador, comprador especial...'],[DONO,'Conversa! Isso não existe! Ninguém paga mais do que eu. Ninguém! Esquece essa história.']],
    [[DONO,'Cada preço que eu faço é calculado. Com régua! Com calculadora! Justo, justo, justo.'],[DONO,'Pode conferir na calculadora, se quiser. Eu espero. Vai dar o mesmo valor. Justo!']]
  ]))};
  window.drawPenhorInt=function(){
    var T=typeof t==='number'?t:0;
    for(var y=0;y<176;y+=12)for(var x=0;x<240;x+=12){R((x+y)/12%2?'#3a3630':'#403a34',x,y,12,12);R('#00000020',x,y+11,12,1)}
    R('#4a4a30',0,0,240,52);for(var q=0;q<240;q+=8)R('#42422a',q,0,3,52);R('#2a2a18',0,48,240,4);
    R('#5a5a3a',20,8,10,10);R('#00000030',150,14,24,30); // marcas de infiltração
    // prateleiras abarrotadas
    [[10,10,70],[96,10,70],[176,10,56]].forEach(function(p,n){R('#2a1e14',p[0],p[1],p[2],34);R('#3a2a1c',p[0]+1,p[1]+1,p[2]-2,32);R('#1a120c',p[0]+1,p[1]+16,p[2]-2,2);
      var cs=['#8a5a2a','#4a6a8a','#a8323e','#5a7a4a','#c9a050','#6a4a7a'],c2=['#c9a050','#8a8a90','#a8323e','#3a3a46'];
      for(var i=0,k=0;i<p[2]-8;i+=9,k++){R(cs[(k+n)%6],p[0]+3+i,p[1]+6,7,9);R('#ffffff22',p[0]+3+i,p[1]+6,7,1);R(c2[(k+n)%4],p[0]+4+i,p[1]+22,7,8)}});
    // violões, relógio de parede e lâmpada nua
    R('#8a4a22',86,6,8,12);R('#6a3a1a',89,0,2,7);R('#1a1a1a',89,12,2,2);R('#e8e0d0',168,6,10,10);R('#14110e',172,8,1,4);R('#14110e',172,11,3,1);
    R('#14110e',120,0,1,10);R('#fff2b0',118,10,5,4);g.globalAlpha=.12;R('#fff2b0',100,0,42,44);g.globalAlpha=1;
    // balcão de vidro com grade de ferro
    R('#2a1e14',36,62,168,16);R('#3a2a1c',37,63,166,10);R('#14110e',37,73,166,5);
    R('#6a8a98',40,64,160,8);R('#9ab4c0',40,64,160,1);R('#ffffff22',44,65,30,3);
    [[60,'#e8c040'],[86,'#c8ccd4'],[112,'#a8323e'],[138,'#e8c040'],[164,'#6a8aa0']].forEach(function(p){R(p[1],p[0],67,6,3);R('#00000030',p[0],70,6,1)});
    for(var b=36;b<204;b+=6)R('#4a4a52',b,48,1,14);R('#4a4a52',36,48,168,1);
    // caixa registradora e dono
    R('#3a3a42',172,56,16,10);R('#6a6a72',174,58,12,4);R('#a8323e',176,60,3,1);
    R('#00000040',114,58,12,2);
    person(120,58,{h:'#2a2018',s:'#c9a07a',b:'#5a4a2a',l:'#2a2335'},Math.floor(T*1.2)%8===0?1:0,false);
    // saída
    R('#2a1e14',108,160,24,12);R('#4a3a28',110,162,20,10);R('#b89a52',126,166,2,2);
  };
  // ---------- Aurum (interior) ----------
  var BEBIDAS=[
    {k:'bd1',n:'Old Fashioned de carvalho defumado',p:12000,l:58,i:'rocks',f:'Madeira defumada, laranja caramelizada. Desce macio e bate firme.'},
    {k:'bd2',n:'Negroni envelhecido em barril',p:16000,l:66,i:'rocks',f:'Amargo, doce, profundo. Seis meses em carvalho.'},
    {k:'bd3',n:'Martíni seco com azeitona negra',p:14000,l:62,i:'martini',f:'Gelado, seco, cortante. O mundo fica afiado e depois borrado.'},
    {k:'bd4',n:'Single malt 18 anos',p:38000,l:88,i:'bottle',f:'Dezoito anos num gole. Fumaça, mel e uma vertigem elegante.'},
    {k:'bd5',n:'Champanhe Cuvée Dourada',p:65000,l:100,i:'flute',f:'As bolhas sobem, o chão desce. Você se sente rico por um minuto.'},
    {k:'bd6',n:'Coquetel Aurum (folha de ouro)',p:120000,l:120,i:'coupe',f:'Ouro boiando na taça. Dá pra beber, mas dá pra ficar olhando também.'}
  ];
  var GL={
    rocks:{p:{g:'#c8d8e0',a:'#c8782a',w:'#e8f0f4',o:'#f0b050'},m:['..........','..........','.gggggggg.','.gwwwwwwg.','.gaaaaaag.','.gaaooaag.','.gaaaaaag.','.gaaaaaag.','.gggggggg.','..........']},
    martini:{p:{g:'#c8d8e0',a:'#e8f0d8',o:'#2a3a1a'},m:['..........','gggggggggg','.gaaaaaag.','..gaaoag..','...gaag...','....gg....','....g.....','....g.....','..gggggg..','..........']},
    bottle:{p:{g:'#1a1814',a:'#b87a2a',w:'#e8e0d0',y:'#d8b040'},m:['....gg....','....gg....','....yy....','...gaag...','...gaag...','...gwwg...','...gwwg...','...gaag...','...gaag...','...gggg...']},
    flute:{p:{g:'#c8d8e0',a:'#f0e0a0',w:'#ffffff'},m:['...gggg...','...gaag...','...gawg...','...gaag...','...gwag...','...gaag...','....gg....','....gg....','...gggg...','..........']},
    coupe:{p:{g:'#c8d8e0',a:'#e8c870',y:'#fff2a0'},m:['..........','.gggggggg.','.gayaaayg.','..gaaaayg.','...gaaag..','....gg....','....g.....','....g.....','..gggggg..','..........']}
  };
  BEBIDAS.forEach(function(d,n){
    ITEMS[d.k]={n:d.n,use:function(){P.L=Math.min(100,P.L+beber(d.k,d.l));P.V-=1;say(d.f+tolNote,7)}};
    ICON[d.k]=GL[d.i];
  });
  SC.aurum={w:240,x0:10,x1:230,y0:56,y1:156,sol:[[36,62,168,14],[14,100,48,12],[14,134,48,12],[178,100,48,12],[178,134,48,12],[12,56,14,12],[214,56,14,12]]};
  var aurFormal=window.aurFormal=function(){return !!(window.APAR&&APAR.ternoCompleto&&APAR.ternoCompleto())}; // terno completo: blusa de terno + calça preta
  var aurParcial=window.aurParcial=function(){return !!(window.APAR&&APAR.ternoParcial&&APAR.ternoParcial())}; // só uma das duas peças do terno
  var PAT=[
    {x:26,y:92,pal:{h:'#d9cfc0',s:'#e0c0a0',b:'#5a1428',l:'#1a1a22'},fala:['Que cheiro estranho. Alguém abriu a porta para a rua?','Querido, isso é um bar, não um abrigo.','Ele fala conosco? Que coragem.','Pergunte ao maître se ele permite isso.'],formal:['Boa noite, senhor. Belo corte, esse terno.','O senhor me perdoe a distração. A música aqui hipnotiza.','Uma casa de bom gosto, não acha? Fico à vontade aqui.','Se precisar de uma recomendação, o Negroni é imbatível.'],meio:['Esse paletó... até que não é mau. A calça, porém...', 'Quase, querido. Quase.']},
    {x:26,y:126,pal:{h:'#1a1218',s:'#c9a07a',b:'#1a2a4a',l:'#14141a'},fala:['Já viu um terno desses? Parece que dormiu nele.','Não toque nas minhas coisas, por favor.','Aqui o silêncio custa caro. Respeite-o.','Você deve ter se perdido. A rodoviária é para lá.'],formal:['Boa noite. Raro ver alguém que sabe se vestir por aqui.','Aqui o silêncio vale ouro, e o senhor parece saber disso.','Negócios, senhor? Ou só um bom drinque?','Os melhores acordos desta cidade nascem nesta sala.'],meio:['Metade de um terno ainda é meio sujeito.', 'Veja bem: o conjunto importa, não só a peça.']},
    {x:190,y:122,back:1,pal:{h:'#6a5a4a',s:'#d9b08a',b:'#2f5a44',l:'#1a1a22'},fala:['Desculpe, mas eu não converso com quem não conhece vinho.','Meu cachorro tem melhor gosto do que isso que você veste.','Será que a segurança está dormindo?','Sorria menos, querido. Atrapalha o ambiente.'],formal:['Boa noite, senhor. Aceita uma taça? A casa recomenda o tinto da prateleira de cima.','Que prazer ver um cavalheiro por aqui.','O senhor tem bom gosto. A gravata é discreta.','Prazer em conhecê-lo, senhor. Sinta-se em casa.'],meio:['Um começo. Só um começo.', 'Aqui o conjunto completo faz diferença.']},
    {x:190,y:154,back:1,pal:{h:'#2a2018',s:'#d9b08a',b:'#8a6a2a',l:'#1a1a22'},fala:['Prefiro não olhar. Faz mal à digestão.','Quanto você pagou por esse casaco? Ah, esqueça, não quero saber.','Ele consegue pagar o que pediu? Duvido.','Que ousadia entrar assim.'],formal:['Boa noite, senhor. Um terno impecável.','Se me permite, o senhor tem cara de quem fecha bons negócios.','Aqui ninguém levanta a voz. É o que há de melhor.','Uma boa noite ao senhor.'],meio:['Quase apresentável. Quase.', 'Falta pouco, mas esse pouco aparece.']},
{x:50,y:154,back:1,pal:{h:'#3a1a10',s:'#a8805a',b:'#6a2a4a',l:'#14141a'},fala:['Esse perfume aí... é de lata?','Eu tinha uma tia que se vestia assim. Para limpar o quintal.','Será que cobram entrada de quem trabalha aqui por bico?','Chega para lá, que o cheiro pega.'],meio:['Ah, quase um cavalheiro. Quase.','O conjunto, querido, o conjunto.'],formal:['Boa noite. O senhor tem postura.','Um terno bem escolhido diz tudo sem falar nada.','O senhor aceita um conselho? Peça o champanhe.','Bem-vindo, senhor. Sinta-se em casa.']},
{x:214,y:92,pal:{h:'#8a8a92',s:'#d9b08a',b:'#1a1a1a',l:'#14141a'},fala:['Ah, o funcionário da limpeza chegou cedo.','Garçom, tem um intruso na sala.','Aqui não é lugar para curiosos.','Compra ou sai, é simples.'],meio:['Hum. O senhor está quase no ponto.','Metade do figurino. Já é alguma coisa.'],formal:['Boa noite, senhor. Aprecio bom corte.','O senhor tem o ar de quem entende de valor.','Negócios, senhor? Aqui eles acontecem em voz baixa.','Uma excelente noite ao senhor.']},
{x:214,y:126,pal:{h:'#6a2a1a',s:'#e0c0a0',b:'#a8a090',l:'#1a1a22'},fala:['Meu Deus, o cheiro de rua entrou.','Pergunte se ele errou de endereço.','Que ousadia, vir assim ao Aurum.','Se o senhor se perdeu, a saída é por ali.'],meio:['O paletó ajuda, mas só ele não basta.','Falta pouco, querido. Falta pouco.'],formal:['Boa noite, senhor. Impecável.','Que prazer ver alguém à altura da casa.','O senhor me lembra os bons tempos do Aurum.','Permita-me dizer: o senhor está muito elegante.']}
  ];
  OBS.aurum=[{x:120,y:84,my:-32,r:28,f:function(){maitre()}},{x:128,y:162,f:function(){go('city',AUR.porta,70)}}];
  PAT.forEach(function(p){OBS.aurum.push({x:p.x,y:p.y+(p.back?6:10),my:-26,r:22,f:function(){if(dlg||P.dead||bagOpen)return;talk([['Você','Boa noite...'],['Cliente',pk(aurFormal()?p.formal:aurParcial()?p.meio:p.fala)]])}})});
  var MAITRE='Augusto';
  function maitre(){
    if(dlg||P.dead||bagOpen)return;
    var fmal=aurFormal();
    if(fmal&&!NT.aurT){NT.aurT=1;lembrar('aurum2','Aurum','De terno completo, o Aurum me tratou com respeito: "senhor" para cá, "senhor" para lá. Roupa abre portas lá dentro.')}
    if(!NT.aurV&&fmal){NT.aurV=1;NT.aurT=1;lembrar('aurum1','Aurum','O Aurum é um bar de luxo na Rua 1 (lado oeste). De terno, fui tratado com respeito. As bebidas são raras e caríssimas. Elas vão para a mochila.');
      return talk([[MAITRE,'Boa noite, senhor. Seja bem-vindo ao Aurum.'],['Você','Boa noite. Quero beber alguma coisa.'],[MAITRE,'Naturalmente, senhor. O cardápio.']],abreAur)}
    if(fmal)return talk([[MAITRE,pk(['Boa noite, senhor.','Às ordens, senhor.','Pois não, senhor. Em que posso ser útil?','Sempre um prazer, senhor.'])]],abreAur);
    if(aurParcial()&&NT.aurV)return talk([[MAITRE,pk(['Hum. Quase apresentável, senhor.','O senhor está... a caminho, digamos.','Pois não. Seja breve.'])]],abreAur);
    if(!NT.aurV){NT.aurV=1;lembrar('aurum1','Aurum','O Aurum é um bar de luxo na Rua 1 (lado oeste). Todos me tratam com desprezo, mas as bebidas são raras e caríssimas. Elas vão para a mochila.');
      return talk([[MAITRE,'Boa noite. Receio que o senhor tenha entrado no estabelecimento errado.'],['Você','Eu só quero beber alguma coisa.'],[MAITRE,'Todos querem. Poucos podem. Veja o cardápio, se a vista não doer.']],abreAur)}
    talk([[MAITRE,pk(['Pois não.','Pelo menos o senhor voltou com dinheiro.','Hum. O senhor de novo.','Seja breve.'])]],abreAur);
  }
  function abreAur(){bagMode='aurum';bagOpen=true;$('bag').hidden=false;$('mm').hidden=true;ui=true;renderAur()}
  function renderAur(){
    var h='<div class="it"><b>'+MAITRE+' · Aurum</b><span>Cada drinque vai para a sua mochila, para beber quando quiser.</span><span>'+fm(money)+'</span></div>';
    BEBIDAS.forEach(function(d,i){h+='<div class="it"><span>'+d.n+' · '+fm(d.p)+(pack[d.k]>0?' <small>(na mochila: '+pack[d.k]+')</small>':'')+'</span><button class="b" data-j="aub_'+i+'">Comprar</button></div>'});
    h+='<div class="it"><button class="b" data-x="1">Sair</button></div>';
    $('bag').innerHTML=h;
  }
  EXTR.aurum=renderAur;
  EXTH.aub=function(j){var d=BEBIDAS[+j.slice(4)];if(!d)return;
    buy(d.p,function(){pack[d.k]=(pack[d.k]||0)+1;say(MAITRE+' embrulha com um ar de desdém: '+d.n+'. "Seja discreto."',5)});renderAur()};
  window.drawAurumInt=function(){
    var T=typeof t==='number'?t:0;
    for(var y=0;y<176;y+=16)for(var x=0;x<240;x+=16){R((x+y)/16%2?'#16161c':'#2a2a32',x,y,16,16);R('#ffffff08',x,y,16,1)}
    R('#3a0e1a',0,0,240,52);for(var q=0;q<240;q+=8)R('#4a1424',q,0,4,52);
    R('#c9a050',0,34,240,1);R('#8a6a2a',0,35,240,1);R('#c9a050',0,50,240,2);R('#1a0a0e',0,52,240,3);
    // estante iluminada com garrafas raras
    R('#0a0a0e',44,8,152,26);R('#1a1218',46,10,148,22);
    for(var s=0;s<2;s++){R('#c9a050',46,s?27:19,148,1);for(var b=0;b<24;b++){var gc=['#2a5a3a','#b87a2a','#7a1f2c','#d8d4c8','#3a4a7a','#1a1a1a'][(b+s*2)%6];R(gc,48+b*6,(s?27:19)-8,3,8);R('#ffffff30',48+b*6,(s?27:19)-8,1,5)}}
    g.globalAlpha=.1;R('#ffc870',44,8,152,26);g.globalAlpha=1;
    // espelho dourado e lustres
    R('#c9a050',8,8,26,24);R('#2a3a44',10,10,22,20);R('#ffffff18',12,11,6,16);R('#c9a050',206,8,26,24);R('#2a3a44',208,10,22,20);R('#ffffff18',210,11,6,16);
    [70,120,170].forEach(function(lx){R('#c9a050',lx,0,1,8);R('#f0d070',lx-5,8,11,2);R('#fff2b0',lx-4,10,2,2);R('#fff2b0',lx+3,10,2,2);R('#fff2b0',lx,11,1,2);g.globalAlpha=.14;R('#ffe8a0',lx-14,6,29,26);g.globalAlpha=1});
    // balcão preto com borda dourada e banquetas
    R('#0a0a0e',36,62,168,14);R('#16161c',37,63,166,9);R('#c9a050',36,62,168,1);R('#8a6a2a',36,75,168,1);R('#ffffff10',40,64,160,1);
    [60,92,148,180].forEach(function(bx){R('#8a1c2c',bx,92,8,4);R('#c9a050',bx+3,96,2,8);R('#c9a050',bx+1,103,6,1)});
    // mesas com velas e taças
    [[22,100],[190,100],[96,128]].forEach(function(p,n){var w=n===2?48:28;R('#0a0a0e',p[0],p[1],w,14);R('#1a1218',p[0]+1,p[1]+1,w-2,8);R('#c9a050',p[0],p[1],w,1);R('#f0e8d8',p[0]+5,p[1]+2,2,3);R('#ffd070',p[0]+5,p[1]+1,2,1);R('#c8d8e0',p[0]+w-10,p[1]+2,3,3);g.globalAlpha=.2;R('#ffd070',p[0]+2,p[1]-3,10,8);g.globalAlpha=1});
    // maître atrás do balcão e clientes elegantes
    R('#00000040',114,53,12,2);
    person(120,54,{h:'#1a1218',s:'#d9b08a',b:'#f0ece4',l:'#14141a'},Math.floor(T*1.1)%9===0?1:0,false);
    PAT.forEach(function(p){R('#00000040',p.x-6,p.y+1,12,2);person(p.x,p.y,Object.assign({k:p.x+','+p.y},p.pal),Math.floor(T*.9+p.x)%11===0?1:0,!!p.back)});
    // tapete e saída
    R('#5a1428',100,150,40,6);R('#c9a050',100,150,40,1);R('#c9a050',100,155,40,1);
    R('#0a0a0e',108,160,24,12);R('#2a1e14',110,162,20,10);R('#c9a050',126,166,2,2);
  };
  // comentário na primeira visita
  var goAnt=go;
  go=function(s,x,y){
    var r=goAnt.apply(this,arguments);
    if(s==='penhor'&&prim('penhor'))say('Penhores: cheiro de mofo e metal velho, um relógio que não anda e uma lâmpada nua pendurada.',6);
    if(s==='aurum'&&prim('aurum'))say('Aurum: veludo, ouro e silêncio caro. Todos olham, ninguém sorri.',6);
    return r;
  };
})();

// ===== BECO DO OESTE: joalheiro clandestino (Dedé) — o comprador que paga bem, mas cobra em honra =====
(function(){
  var PAGA=.70,HONRA_MAX=40,HONRA_CUSTO=10,POR_NOITE=2; // paga 70% do valor; só compra de quem tem honra abaixo de 40; até 2 peças por noite; cada venda custa 10 de honra
  var DEDE='Dedé',pk=function(a){return a[Math.floor(Math.random()*a.length)]};
  var feitas=function(){return NT.dedeNoite===noiteKey()?(NT.dedeN||0):0}; // peças vendidas na noite de hoje (a noite vai das 18h às 17h59)
  // porta: a placa "FICHAS · CÂMBIO · FIADO" agora tem uma porta que abre, com um letreiro que destaca o prédio
  var po=OBS.city.find(function(o){return o.x===-488&&o.y===450});
  if(po)po.f=function(){if(!NT.dedeJaEntrou&&honra>=HONRA_MAX&&ABRE.ourives(hora()))return talk([['Você','(bate na porta)'],[DEDE,'(por uma fresta) Quem é? ...Hm. Tua cara é de gente de bem.'],[DEDE,'Aqui não entra gente limpa. Some daqui.']]);NT.dedeJaEntrou=1;entrar('ourives',128,148)};
  var drawLab2Antes=drawLab2;
  drawLab2=function(){
    drawLab2Antes();
    var T=typeof t==='number'?t:0;
    // diamante e letreiro dourado acima da porta: o único prédio do beco com luz verde-dourada
    R('#9ae8f0',-489,404,2,1);R('#9ae8f0',-490,405,4,1);R('#7acad4',-491,406,6,1);R('#5aaab4',-490,407,4,1);R('#3a8a94',-489,408,2,1);
    R('#14110e',-502,411,26,9);R('#2a2410',-501,412,24,7);R('#c9a050',-501,412,24,1);R('#c9a050',-501,418,24,1);
    g.font='6px Pixelify Sans,monospace';g.fillStyle='#f0d070';g.fillText('CÂMBIO',-497,418,18);
    g.globalAlpha=.12+.05*Math.sin(T*3);R('#f0d070',-504,402,30,24);g.globalAlpha=1;
  };
  ABRE.ourives=function(h){return h>=18||h<6};FECH.ourives='A porta do beco está trancada. Só abre à noite, das 18h às 06h.';
  SC.ourives={w:240,x0:10,x1:230,y0:56,y1:156,sol:[[70,62,100,20],[16,76,32,26],[192,76,32,26],[12,56,14,12],[214,56,14,12]]};
  OBS.ourives=[{x:120,y:94,my:-32,r:28,f:function(){fala()}},{x:128,y:162,f:function(){go('city',-488,458)}}];
  function fala(){
    if(dlg||P.dead||bagOpen)return;
    if(honra>=HONRA_MAX)return talk([['Você','Boa noite... eu queria negociar umas peças.'],[DEDE,'Cai fora.'],[DEDE,'Tua cara é de gente de bem. Gente de bem me dá azar e polícia na porta.'],[DEDE,'Volta quando a tua ficha estiver suja de verdade.']]);
    if(!NT.dedeV){NT.dedeV=1;lembrar('ourives1','Dedé','O Dedé, joalheiro clandestino do beco do oeste, paga bem pelas peças raras, mas só compra duas peças por noite e cada negócio custa 10 de honra. Só atende quem tem a honra abaixo de 40.');
      return talk([[DEDE,'Entra e fecha a porta. Fala baixo.'],[DEDE,'Eu pago bem. Muito melhor do que a lojinha da Rua 1. Mas tem regras.'],[DEDE,'Primeiro: só compro de quem tem a ficha suja. Gente limpa chama polícia.'],[DEDE,'Segundo: até duas peças por noite. Mais que isso dá na vista.'],[DEDE,'Terceiro: cada negócio é um carimbo na tua ficha. Dez de honra, sempre. Faz parte do preço.'],[DEDE,'Se topar, mostra o que tem.']],abre)}
    talk([[DEDE,pk(['De novo por aqui.','Pelo menos tá sozinho. Mostra.','Fala baixo. Mostra o que tem.'])]],abre);
  }
  function abre(){bagMode='ourives';bagOpen=true;$('bag').hidden=false;$('mm').hidden=true;ui=true;render()}
  var preco=function(k){return Math.round(ITEMS[k].v*PAGA)};
  function render(){
    var ks=Object.keys(ITEMS).filter(function(k){return ITEMS[k].v&&pack[k]>0});
    var feito=feitas()>=POR_NOITE;
    var h='<div class="it"><b>'+DEDE+' · Beco do Oeste</b><span>'+(feito?'Hoje já fechamos dois negócios. Volta amanhã à noite.':ks.length?'Até duas peças por noite ('+(POR_NOITE-feitas())+' hoje). Cada negócio custa '+HONRA_CUSTO+' de honra.':'Você não tem nada que me interesse.')+'</span><span>'+fm(money)+' · Honra '+honra+'</span></div>';
    if(!feito)ks.forEach(function(k){h+='<div class="it"><span>'+ITEMS[k].n+' ×'+pack[k]+' · '+fm(preco(k))+'</span><button class="b" data-j="dev_'+k+'">Vender</button></div>'});
    h+='<div class="it"><button class="b" data-x="1">Sair</button></div>';
    $('bag').innerHTML=h;
  }
  EXTR.ourives=render;
  EXTH.dev=function(j){
    var k=j.slice(4);
    if(!ITEMS[k]||!ITEMS[k].v||!(pack[k]>0)||feitas()>=POR_NOITE)return;
        if(honra>=HONRA_MAX){toggleBag();return talk([[DEDE,'Espera. A tua ficha tá limpa demais pra isso. Cai fora.']])}
    pack[k]--;var p=preco(k);money+=p;var nv=feitas()+1;NT.dedeNoite=noiteKey();NT.dedeN=nv;honraAdd(-HONRA_CUSTO);
    toggleBag();
    talk([[DEDE,'(examina a peça com uma lupa)'],[DEDE,'Boa. Muito boa. Pago '+fm(p)+'.'],[DEDE,pk(['Pronto. Some daqui antes que alguém te veja.','Negócio feito. Volta amanhã, se tiver outra.','Carimbo na tua ficha. Faz parte.'])]],function(){say('Você perdeu '+HONRA_CUSTO+' de honra. Honra agora: '+honra+'.',5)});
  };
  window.drawOurivesInt=function(){
    var T=typeof t==='number'?t:0;
    for(var y=0;y<176;y+=8)for(var x=-8;x<248;x+=16){var ox=x+((y/8)%2?8:0);R(((ox/16|0)+(y/8|0))%2?'#2a2018':'#241a12',ox,y,16,8);R('#00000030',ox,y+7,16,1)}
    R('#14261e',0,0,240,52);for(var q=0;q<240;q+=10)R('#1a3228',q,0,5,52);for(var q2=0;q2<240;q2+=20)R('#c9a05044',q2,0,1,52);
    R('#0a1410',0,48,240,4);R('#c9a050',0,34,240,1);
    // cofre grande ao fundo e cortinas
    R('#2a2a30',92,8,56,40);R('#3a3a44',94,10,52,36);R('#14141a',104,16,32,28);R('#8a8a94',118,26,4,4);R('#c9a050',119,27,2,2);R('#5a5a64',94,10,52,2);
    R('#5a1428',20,4,26,46);R('#6a1a30',22,4,4,46);R('#c9a050',18,4,30,2);R('#5a1428',194,4,26,46);R('#6a1a30',196,4,4,46);R('#c9a050',192,4,30,2);
    // vitrines de joias nas laterais
    [[16,76],[192,76]].forEach(function(p){R('#0a0a0e',p[0],p[1],32,26);R('#16161c',p[0]+1,p[1]+1,30,12);R('#2a3a44',p[0]+1,p[1]+1,30,10);
      [['#e8c040',4],['#9ae8f0',12],['#c8283a',20],['#e8e0d0',26]].forEach(function(c){R(c[0],p[0]+c[1],p[1]+4,3,3);R('#ffffff',p[0]+c[1],p[1]+4,1,1)});
      R('#c9a050',p[0],p[1],32,1);R('#00000040',p[0]+1,p[1]+13,30,10)});
    // escrivaninha com abajur verde e balança
    R('#0a0a0e',70,62,100,20);R('#2a1e14',71,63,98,12);R('#3a2a1c',71,63,98,2);R('#14110e',71,75,98,6);
    R('#1f5a3c',150,58,10,5);R('#2f7a52',151,58,8,2);R('#3a3a40',154,63,2,6);g.globalAlpha=.18;R('#e8f0a0',138,60,34,26);g.globalAlpha=1;
    R('#c9a050',80,66,12,1);R('#c9a050',85,62,1,5);R('#c9a050',80,66,1,3);R('#c9a050',91,66,1,3);R('#8a8a94',100,66,6,2);R('#e8e0d0',112,66,8,3);R('#9ae8f0',124,66,2,2);
    // Dedé: chapéu escuro e dente de ouro
    R('#00000040',114,59,12,2);
    person(120,60,{h:'#14110e',s:'#b8946a',b:'#3a1a2a',l:'#14141a'},Math.floor(T*1.2)%9===0?1:0,false);
    R('#e8c040',119,52,1,1);R('#14110e',113,45,14,2);
    g.globalAlpha=.4;R('#000008',0,0,VW,VH);g.globalAlpha=1;
    // saída
    R('#0a0a0e',108,160,24,12);R('#2a1e14',110,162,20,10);R('#c9a050',126,166,2,2);
  };
  var goAnt=go;
  go=function(s,x,y){var r=goAnt.apply(this,arguments);if(s==='ourives'&&prim('ourives'))say('Uma salinha escura no fim do beco, com cofre, vitrines e cheiro de charuto. Nada aqui é legal.',6);return r};
})();

// ================= Casa estranha (cabana do centro): porta, cutscene dos círculos e pistas na Torre Ônix =================
// Regras: só abre de noite, depois de ouvir o mendigo da praça, e só para quem está chapado de etanol.
function cabNoite(){return luzNoite()>.3}
function cabBate(){
  if(dlg||P.dead)return;
  if(NT.olho)return talk([['Você','Não quero voltar lá. Já vi o suficiente.']]);
  if(!mpFala||!cabNoite()){
    return talk([['','Toc, toc.'],['','Ninguém atende.']]);
  }
  if(etanol>0)return cabEntra();
  if(P.L>90)return talk([['','Toc, toc.'],['','Nada. Só o vento nas tábuas.']]);
  talk([['','Toc, toc.'],['','Alguma coisa se arrasta do outro lado. Passos lentos, depois um riso baixo.'],['','Para tudo. A porta não se mexe.'],['Você','Não é pra mim, ainda. Alguma coisa me impede de entrar assim.']]);
}
function cabEntra(){
  talk([['','Toc, toc.'],['','A porta se abre sozinha. O cheiro lá dentro é de ar parado há anos.'],['Você','Meus pés entram antes de eu decidir.']],function(){
    dlg=null;
    aulaCena(function(){
      NT.olho=true;
      etanol=0;
      let h=hora(),dh=(6-h+24)%24;if(dh<.01)dh+=24;
      const seg=Math.round(dh*PERIOD/12);
      for(let i=0;i<seg;i++){P.L=Math.max(0,P.L-PACE.L*suave());P.F=Math.max(10,P.F-(P.L<=0?PACE.F0:P.L>35?PACE.Fn:PACE.Fh));clock+=1}
      H.length=0;
      lembrar('olho1','Casa estranha','Círculos dentro de círculos, como um olho aberto no chão. Entrei de noite e acordei em casa, já no dia seguinte. Perdi a noite inteira.');
      const aw=(window.alcAluguel&&alcAluguel.acordar)?alcAluguel.acordar():{cena:'room',x:CAMA_POS[0],y:CAMA_POS[1]};
      const carM=(!aw.semCasa&&window.alcCarroParaCasa)?alcCarroParaCasa():'';
      const msg=function(){say('Dia '+day()+', '+clockText()+'. Ainda vejo os círculos quando fecho os olhos.'+carM,9)};
      if(aw.cena==='room'&&!aw.semCasa){
        go('room',CAMA_POS[0],CAMA_POS[1]);camaDe={x:34,y:96};ui=true;
        anim={k:'lie',t:0,dur:2.2,end:function(){sairCama();setTimeout(msg,600)}};
      }else{go(aw.cena,aw.x,aw.y);ui=false;msg()}
    });
    cut.tipo='olho';cut.dur=11;
  });
}
OBS.city.push({x:CAB.x+30,y:CAB.y+54,my:-30,r:20,f:cabBate});
window.drawOlhoCut=function(){
  const tt=cut.t,sh=tt>6.5?Math.sin(tt*60)*Math.min(2,(tt-6.5)):0;
  g.setTransform(1,0,0,1,Math.round(sh),0);
  VX0=-8;VX1=248;VY0=-4;VY1=180;
  R('#07060a',-8,0,256,176);
  // tábuas do chão em perspectiva
  for(let y=70;y<176;y+=8){R(y%16?'#16110d':'#1b1510',0,y,240,8);R('#0b0806',0,y+7,240,1)}
  R('#0e0b09',0,0,240,70);R('#1a1410',0,66,240,4);
  // relógio de parede cujos ponteiros disparam
  R('#2a2018',108,10,24,24);R('#d8d0be',110,12,20,20);R('#16110d',112,14,16,16);R('#d8d0be',113,15,14,14);
  const a1=tt*(2+tt*1.6),a2=a1/12;
  for(let i=0;i<9;i++){R('#16110d',Math.round(120+Math.cos(a1)*i*.8),Math.round(22+Math.sin(a1)*i*.8),1,1)}
  for(let i=0;i<6;i++){R('#a8323e',Math.round(120+Math.cos(a2)*i*.8),Math.round(22+Math.sin(a2)*i*.8),1,1)}
  // círculos concêntricos no chão, pulsando
  const cx=120,cy=118,pu=Math.sin(tt*2.2)*2,aparece=Math.min(1,tt/2.5);
  for(let i=6;i>=1;i--){
    const r=Math.round((6+i*13+pu*(i%2?1:-1))*aparece);
    g.globalAlpha=.12*aparece;pkDisc('#7fe0c0',cx,cy,r+6,Math.round(r*.5)+3);g.globalAlpha=1;
    pkDisc(i%2?'#7fe0c0':'#0b1014',cx,cy,r,Math.max(1,Math.round(r*.5)));
  }
  pkDisc('#0b1014',cx,cy,5,3);pkDisc('#e8fff4',cx,cy,3,2);
  // pupila segue um pouco de lado a lado
  R('#07060a',cx-1+Math.round(Math.sin(tt*1.3)*2),cy-1,2,2);
  // vulto alto e fino na borda (o espantalho?)
  if(tt>4&&tt<8){const vx=216-Math.min(1,(tt-4)/1.5)*10;g.globalAlpha=.85;R('#050407',vx,46,6,60);R('#050407',vx-10,56,26,3);R('#050407',vx,38,7,8);g.globalAlpha=1;if(Math.floor(tt*8)%9===0)R('#e8e0d0',vx+1,41,1,1)}
  // legendas
  g.fillStyle='#d8d0be';g.font='8px Pixelify Sans,monospace';g.textAlign='center';
  const L=[[1.2,3.6,'O relógio parou.'],[3.8,6.2,'...ou correu.'],[6.6,9,'Quanto tempo faz?']];
  for(const l of L)if(tt>l[0]&&tt<l[1]){g.globalAlpha=Math.min(1,Math.min(tt-l[0],l[1]-tt)*3);g.fillText(l[2],120,162);g.globalAlpha=1}
  g.textAlign='left';
  // escurece no fim
  const f0=cut.dur-1.2;if(tt>f0){g.fillStyle='rgba(0,0,0,'+Math.min(1,(tt-f0)/1.2).toFixed(2)+')';g.fillRect(-8,0,256,176)}
  g.setTransform(1,0,0,1,0,0);
};
// ---- símbolo (anéis concêntricos) e as pistas na Torre ----
function olhoSimbolo(cx,cy,r,cor,fundo,a){
  g.globalAlpha=a;
  pkDisc(cor,cx,cy,r,Math.max(1,Math.round(r*.6)));
  if(r>=4)pkDisc(fundo,cx,cy,r-1,Math.max(1,Math.round(r*.6)-1));
  if(r>=6)pkDisc(cor,cx,cy,r-3,Math.max(1,Math.round((r-3)*.6)));
  if(r>=6)pkDisc(fundo,cx,cy,r-4,Math.max(1,Math.round((r-4)*.6)-1));
  pkDisc(cor,cx,cy,Math.max(1,Math.round(r/4)),Math.max(1,Math.round(r/6)));
  g.globalAlpha=1;
}
function luxoPistas(){
  if(!NT.olho)return;
  const pu=.55+.25*Math.sin(t*1.6);
  // tapete: o medalhão dourado ganha anéis verde-claros
  olhoSimbolo(120,117,12,'#7fe0c0','#5a1e2a',pu);
  // janela panorâmica: o símbolo riscado no vidro, entre duas pilastras
  olhoSimbolo(94,19,8,'#d8f5ea','#0e0f12',.28+.12*pu);
  // caderno de visitas aberto no balcão com o desenho rabiscado
  R('#f0ece4',133,49,12,4);R('#1b1b22',139,49,1,4);
  R('#7fe0c0',136,50,2,1);R('#7fe0c0',141,50,2,1);
}
OBS.luxo.push(
 {x:120,y:132,my:-14,r:16,hide:function(){return !NT.olho},f(){
   lembrar('olho2','Torre Ônix','O tapete da recepção tem o mesmo desenho da casa estranha, só que costurado em fios claros.');
   talk([['Você','Os mesmos círculos. Bem no meio do tapete.'],['Você','Quem costurou isso viu o que eu vi.']])}},
 {x:78,y:60,my:-40,r:22,hide:function(){return !NT.olho},f(){
   lembrar('olho3','Torre Ônix','No vidro da janela da recepção, o desenho está riscado de dentro para fora. Os anéis parecem apontar para baixo.');
   talk([['Você','Riscado no vidro da janela, bem entre duas pilastras.'],['Você','Os anéis parecem apontar pra baixo.']])}},
 {x:145,y:73,my:-20,r:16,hide:function(){return !NT.olho},f(){
   lembrar('olho4','Torre Ônix','No caderno de visitas, entre assinaturas comuns, alguém rabiscou o desenho e escreveu "subsolo". Nenhum nome, só a hora: sempre de noite.');
   talk([['Você','O caderno de visitas. Entre os nomes, o mesmo olho rabiscado.'],['Você','"Subsolo." E sempre de noite. Ninguém assina com nome.']])}}
);

// ================= Homem de terno no ponto de ônibus (só na primeira viagem) =================
// Fica na frente da porta do ônibus até o jogador falar com ele. Depois some, de olhos fechados.
const MANX=-545,MANY=182,MANSOL=[MANX-6,MANY-6,12,8];
SC.city.sol.push(MANSOL);
function manOn(){return !NT.homemOk&&!busMet}
function homemTerno(){
  const on=manOn();MANSOL[2]=on?12:0;MANSOL[3]=on?8:0;
  if(!on)return;
  const x=MANX,y=MANY;
  g.globalAlpha=.35;R('#0a0a10',x-6,y+1,12,3);g.globalAlpha=1;
  person(x,y,{s:'#c9a07a',b:'#16161c',h:'#1a1410',l:'#16161c'});
  R('#f0ece4',x-1,y-7,2,5);R('#a8323e',x,y-6,1,4);           // camisa e gravata
  R('#16161c',x-5,y-7,1,5);R('#16161c',x+4,y-7,1,5);         // ombros do paletó
  R('#c9a24a',x-3,y-6,1,1);                                    // alfinete dourado na lapela
  sorrisoCorretora(x,y);
}
OBS.city.push({x:MANX,y:MANY+6,my:-30,r:24,hide(){return !manOn()},f:homemFala});
function homemFala(){
  if(dlg||P.dead||!manOn())return;
  talk([['Homem de terno','Bom dia. O ônibus já vai sair, mas antes... uma palavrinha.'],['Homem de terno','O senhor sabia que as rodovias e o ônibus só funcionam graças à Torre Ônix?'],['Homem de terno','Todo mundo usa e ninguém pergunta quem paga.'],['Você','Eu só quero pegar o ônibus.'],['Homem de terno','Claro. Fique à vontade. Eles sempre querem.'],['Homem de terno','Boa viagem. A Torre agradece.']],homemSome);
}
function homemSome(){
  dlg=null;ui=true;
  const d=document.createElement('div'),r=cv.getBoundingClientRect();
  d.style.cssText='position:fixed;left:'+r.left+'px;top:'+r.top+'px;width:'+r.width+'px;height:'+r.height+'px;background:#000;opacity:0;transition:opacity .9s;z-index:99999;pointer-events:none';
  document.body.appendChild(d);
  setTimeout(function(){d.style.opacity='1'},30);
  setTimeout(function(){NT.homemOk=true},1100);
  setTimeout(function(){d.style.opacity='0'},2000);
  setTimeout(function(){
    d.remove();ui=false;
    lembrar('homem1','Homem de terno','Um homem de terno e sorriso largo demais me barrou no ponto e disse que as rodovias e o ônibus só funcionam graças à Torre Ônix. Quando a tela voltou, ele tinha sumido.');
    say('Ele sumiu. Ninguém por perto parece ter notado.',6);
  },3000);
}

// ================= Torre Ônix de madrugada: sem recepção, com elevador =================
// A qualquer hora da noite, quem já viu os círculos e está sob efeito de etanol entra na torre. Lá dentro a recepção não existe e há um elevador.
function luxoJanela(){return luzNoite()>.3} // qualquer hora da noite (do anoitecer ao amanhecer)
function luxoEntradaNoite(){return !!NT.olho&&etanol>0&&luxoJanela()}
function luxoNoite(){return !!NT.olho&&luxoJanela()&&typeof sc!=='undefined'&&sc==='luxo'}
function luxoElevador(){
  const ga=a=>{g.globalAlpha=a},pu=.6+.4*Math.sin(t*1.8);
  ga(.35);R('#06060a',96,60,48,4);ga(1);
  // moldura dourada e parede de ônix em volta
  R('#8a6a2a',98,36,44,28);R('#c9a24a',99,37,42,27);R('#101116',101,39,38,25);
  // painel de andar (acima das portas) mostrando só um símbolo
  R('#0a0b0e',111,40,18,6);olhoSimbolo(120,43,4,'#7fe0c0','#0a0b0e',.5+.4*pu);
  // portas de aço escovado, entreabertas: fresta escura com brilho de dentro
  R('#6a6e78',103,47,16,17);R('#8a8e98',103,47,16,1);R('#4a4e58',118,47,1,17);
  R('#6a6e78',121,47,16,17);R('#8a8e98',121,47,16,1);R('#4a4e58',121,47,1,17);
  R('#02060a',119,47,2,17);ga(.5*pu);R('#7fe0c0',119,47,2,17);ga(1);
  for(let y=50;y<62;y+=4){R('#5a5e68',104,y,14,1);R('#5a5e68',122,y,14,1)}
  // botão único, ao lado, com o desenho dos círculos
  R('#c9a24a',142,48,6,10);R('#101116',143,49,4,8);olhoSimbolo(145,53,2,'#7fe0c0','#101116',.5+.5*pu);
  // reflexo no piso
  ga(.18*pu);R('#7fe0c0',112,64,16,2);ga(1);
}
OBS.luxo[0].hide=function(){return luxoNoite()};
OBS.luxo.push({x:120,y:62,my:-30,r:24,hide:function(){return !luxoNoite()},f(){
  lembrar('olho5','Torre Ônix','De noite, depois que vi os círculos, a recepção da Torre some e aparece um elevador com um único botão: o desenho do olho.');
  talk([['Você','A recepção sumiu. Onde ficava o balcão, agora há um elevador que ninguém instalou.'],['Você','Um botão só, com os círculos. As portas estão entreabertas e o escuro lá dentro parece respirar.'],['Você','Algo lá embaixo me espera. Mas ainda não estou pronto para descer.']])}});
