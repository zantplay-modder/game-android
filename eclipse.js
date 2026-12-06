// ===== BOATE ECLIPSE: desenho do interior, da fachada e do neon (extraído do centro.js; mesmo conteúdo, só mudou de arquivo) =====
// Carregado logo depois do centro.js. As funções são chamadas só durante o jogo (draw), por isso a ordem de carga não importa para elas.
// ---------- ordem de desenho: o jogador passa por TRÁS de quem está mais abaixo (mais perto da câmera) ----------
// quem está abaixo do jogador é desenhado depois dele (fila esvaziada no drawSparks, já com a câmera aplicada), igual ao Bailão
var ECQ=[];
function ecDep(y,fn){if(typeof P!=='undefined'&&P&&y>P.y+3){if(ECQ.length>80)ECQ=[];ECQ.push(fn)}else fn()}
var ecWrap=false;
function ecInstala(){ // o drawSparks só existe depois de todos os scripts carregarem: o gancho entra no primeiro desenho da boate
  if(ecWrap)return;ecWrap=true;var dsEC=drawSparks;
  drawSparks=function(){
    dsEC.apply(this,arguments);
    if(ECQ.length){var q=ECQ;ECQ=[];try{g.globalAlpha=1;q.forEach(function(f){f()})}catch(e){console.error(e)}g.globalAlpha=1}
  };
}
// ---------- Eclipse: peças visuais (prefixo bld) ----------
const BLDBT_C=['#c43d6b','#3dc4a8','#e8c14a','#6a4ad8'];
function bldBtParede(h){ // parede de espuma acústica com faixas de LED
  R('#140f1c',0,0,240,h);
  for(let y=2,r=0;y<h-6;y+=8,r++)for(let x=(r%2)*6-6;x<240;x+=12){R('#1d1629',x,y,11,7);R('#271e36',x,y,11,1);R('#0f0b15',x+10,y,1,7)}
  R('#0e0b14',0,h-4,240,4);R('#2a2040',0,h-4,240,1);
  for(let i=0;i<10;i++){const c=BLDBT_C[(i+Math.floor(t*2))%4];R(c,8+i*24,2,1,h-8);R(shd(c,.5),9+i*24,2,1,h-8)}
}
function bldBtLed(x0,y0,nc,nr,dim){ // pista de LED: onda de cor que anda com o tempo
  for(let i=0;i<nc;i++)for(let j=0;j<nr;j++){
    const x=x0+i*16,y=y0+j*16,w=Math.sin(t*3-(i+j)*.8),c=BLDBT_C[mod(i+j*2+Math.floor(t*3),4)];
    R('#0c0a12',x,y,16,16);R(dim?shd(c,.32):shd(c,w>.3?1:.55),x+1,y+1,14,14);
    if(!dim&&w>.6)R(shd(c,1.35),x+3,y+3,10,10);
    R(dim?'#1a1426':shd(c,.35),x+1,y+14,14,1);R('#ffffff18',x+1,y+1,14,1);
  }
}
function bldBtLaser(x0,y0,x1,y1,c){ // laser pontilhado (barato)
  const n=Math.max(1,Math.round(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))/2));
  for(let i=0;i<=n;i+=1)R(c,Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n),1,1);
}
function bldBtCabine(y){ // cabine do DJ (y = topo)
  R('#0e0b14',87,y-1,66,20);R('#2a2440',88,y,64,18);R('#3a3256',88,y,64,4);R('#4a4070',88,y,64,1);
  for(let x=90;x<150;x+=4)R(BLDBT_C[mod(x/4+Math.floor(t*4),4)],x,y+17,2,1);
  for(const dx of [92,132]){R('#0e0b14',dx,y+6,16,10);R('#1b1b22',dx+2,y+8,12,6);pkDisc('#2a2a34',dx+8,y+11,3,2);R('#c9c2b0',dx+7,y+10,2,2);R('#c43d6b',dx+12,y+7,2,1)}
  R('#14101c',110,y+6,20,8);for(let k=0;k<6;k++){R('#3a3256',111+k*3,y+7,2,6);R(BLDBT_C[k%4],111+k*3,y+8+mod(k*5+Math.floor(t*6),5),2,1)}
}
function bldBtBar(y,dim){ // prateleira iluminada (y = topo da prateleira) — o balcão é desenhado à parte
  R('#0e0b14',168,y,62,18);R(dim?'#1a1426':'#2a1e3e',169,y+1,60,16);R(dim?'#221a32':'#3a2a52',169,y+12,60,5);
  R('#3a3256',168,y+9,62,1);R('#3a3256',168,y+16,62,1);
  const BC=['#c8782a','#7a9a5a','#a8323e','#d8c060','#5f8f9a','#8a3a1a','#e8e0d0','#3dc4a8','#c8782a'];
  for(let k=0;k<9;k++){const bx=171+k*6.5|0,c=BC[k];R(c,bx,y+4,4,6);R(shd(c,1.3),bx,y+4,1,6);R(c,bx+1,y+2,2,2);R('#e8e0d0',bx+1,y+1,2,1);R(shd(c,.6),bx+3,y+4,1,6)}
  for(let k=0;k<6;k++){const bx=172+k*9;R('#c8d4dc',bx,y+13,3,3);R('#e8f4fa',bx,y+13,1,1)}
}
function bldBtBalcao(y){
  R('#0e0b14',167,y-1,64,16);R('#2a2440',168,y,62,14);R('#4a4070',168,y,62,2);R('#c43d6b',168,y,62,1);R('#3dc4a8',168,y+12,62,1);
  for(let x=172;x<228;x+=11)R('#221c34',x,y+4,8,7);
  R('#b8bec6',186,y-3,2,4);R('#d8dee4',185,y-4,4,1);R('#c8d4dc',220,y-3,3,3);R('#e8c14a',221,y-2,1,2);
}
// ---------- interior ----------
function drawBoate(){
  ecInstala();
  const cs=BLDBT_C,T=t;
  // chão grudento com confete
  R('#120e19',0,0,240,176);
  for(let y=44;y<176;y+=16)for(let x=0;x<240;x+=16){R((x+y)/16%2?'#171220':'#1b1526',x,y,16,16);const q=mod(x*7+y*13,11);if(q===2)R('#241a2e',x+3,y+5,7,4);else if(q===5)R(cs[mod(x+y,4)],x+6,y+9,1,1);else if(q===8){R('#c8d4dc',x+4,y+4,2,3);R('#8a8e96',x+4,y+6,2,1)}}
  bldBtParede(44);
  // telão com equalizador (esq.) e telão com a lua (dir.)
  for(const sx of [18,170]){R('#06050a',sx-1,5,54,30);R('#0e0b14',sx,6,52,28)}
  for(let k=0;k<8;k++){const h=3+Math.round((Math.sin(T*6+k*1.3+18)+1)*9);R(cs[k%4],22+k*6,32-h,4,h);R(shd(cs[k%4],1.4),22+k*6,32-h,4,1)}
  pkDisc('#3dc4a8',196,16,7,7);pkDisc('#0e0b14',198,15,6,6);R('#ff5a9a',176,26,40,1);
  // caixas de som ao lado da cabine
  for(const sx of [74,154]){R('#06050a',sx-1,39,14,20);R('#1b1726',sx,40,12,18);pkDisc('#0a080e',sx+6,45,4,3);pkDisc('#2a2236',sx+6,45,2,1);pkDisc('#0a080e',sx+6,53,3,3);R('#3a3256',sx,40,12,1);R(cs[Math.floor(T*2)%4],sx+1,57,10,1)}
  // cabine do DJ
  bldBtCabine(46);
  person(120,50,{h:'#1a1218',s:'#b8946a',b:'#3dc4a8',l:'#2a2335'});R('#c43d6b',115,34,10,2);R('#c43d6b',114,36,2,4);R('#c43d6b',124,36,2,4);
  // pista de LED
  bldBtLed(64,76,7,4,false);
  // bar: prateleira iluminada, barman e balcão
  bldBtBar(28,false);
  person(200,48,{h:'#2a1e14',s:'#c9a07a',b:'#e8e0d0',l:'#1a1a22'});R('#14141a',198,40,4,1);
  bldBtBalcao(50);
  for(const sx of [180,214]){R('#00000040',sx-4,83,9,2);R('#8a2a4a',sx-4,74,8,4);R('#c43d6b',sx-4,74,8,1);R('#14101c',sx-1,78,2,6);R('#3a3256',sx-3,83,6,1)}
  ecDep(72,function(){person(180,72,{h:'#4a3a2a',s:'#b8946a',b:'#6a6a50',l:'#2a2f3a'},0,true);person(214,72,{h:'#d9d4cc',s:'#c9a07a',b:'#4f4a7a',l:'#2a2335'},0,true)});
  // paredes laterais: cortina do camarote, banheiro
  R('#0e0b14',0,44,10,132);R('#0e0b14',230,44,10,132);
  R('#5a1428',0,48,10,62);for(let y=48;y<110;y+=1)if(y%3===0)R('#3a0e1c',mod(y*3,8)+1,y,1,3);R('#7a1e3a',0,48,10,1);R('#c9a24a',0,47,10,1);
  R('#1b1726',231,104,8,22);R('#2a2440',232,105,6,20);R('#c9a24a',236,115,1,2);R('#3dc4a8',232,98,3,4);R('#ff5a9a',236,98,3,4);R('#e8e0d0',233,99,1,1);R('#e8e0d0',237,99,1,1);
  // camarote: sofá de veludo capitonê e mesa com balde de gelo
  R('#4a1428',11,69,40,12);R('#8a2a4a',12,70,38,10);R('#a83a5a',12,70,38,1);for(let x=15;x<48;x+=6)R('#6a1e3a',x,73,1,1);
  R('#4a1428',11,79,12,26);R('#6a1e3a',12,80,10,24);R('#8a2a4a',12,80,1,24);R('#4a1428',11,99,40,8);R('#6a1e3a',12,100,38,6);R('#8a2a4a',12,100,38,1);
  R('#14101c',25,83,14,10);R('#2a2440',26,84,12,8);R('#3a3256',26,84,12,1);R('#3dc4a8',29,85,6,3);
  R('#b8bec6',33,82,4,4);R('#d8dee4',33,82,4,1);R('#3a6a3a',34,79,2,3);R('#e8c14a',27,86,1,1);
  ecDep(82,function(){person(30,82,{h:'#1a1218',s:'#c9a07a',b:'#e8c14a',l:'#2a2335'},0,true)});
  // dançarinos
  const pal=[['#c43d6b','#c9a07a'],['#3dc4a8','#8a5a3a'],['#e8c14a','#b8946a'],['#6a4ad8','#c9a07a'],['#e8e0d0','#7a5238']];
  BOATE_DANC.map((d,i)=>[d,i]).sort((a,b)=>a[0][1]-b[0][1]).forEach(([d,i])=>ecDep(d[1],()=>{
    const ph=T*7+i*1.7,bob=Math.sin(ph)>0?1:0,up=Math.sin(ph*.5+i)>0?3:0,p=pal[i%5];
    if(i===9&&window.biaDesenha){window.biaDesenha(d,T,bob);return}
    R('#00000040',d[0]-5,d[1],10,2);
    const cc={h:i%3?'#1a1218':'#6a3a2a',s:p[1],b:p[0],l:'#2a2335',k:i},pl=window.alcDiv?alcDiv.pele(cc):p[1];
    person(d[0],d[1]-bob,cc,0,i%3!==0);
    R(pl,d[0]-7,d[1]-11-up,2,5);R(pl,d[0]+5,d[1]-11-(3-up),2,5);
    if(i%4===1)R('#e8e0d0',d[0]-1,d[1]-8-bob,2,1); // brilho na roupa
  }));
  // refletores e lasers
  g.globalAlpha=.08;
  for(let k=0;k<3;k++){const a=Math.sin(T*.9+k*1.6)*40;g.fillStyle=cs[k];g.beginPath();g.moveTo(70+k*50,0);g.lineTo(70+k*50-14+a,150);g.lineTo(70+k*50+14+a,150);g.closePath();g.fill()}
  g.globalAlpha=.55;
  for(let k=0;k<3;k++){const a=T*1.3+k*2.1;bldBtLaser(120,46,120+Math.sin(a)*110,150+Math.cos(a*1.3)*10,['#ff3a6a','#3affd0','#9a6aff'][k])}
  g.globalAlpha=1;
  // globo de espelhos com pontos de luz pela sala
  R('#6f757c',118,62,2,8);R('#9aa0a8',114,70,10,10);R('#cfd4dc',115,71,8,8);
  for(let k=0;k<6;k++){const fx=115+mod(k*3+Math.floor(T*6),8),fy=71+mod(k*5,8);R(k%2?'#ffffff':cs[k%4],fx,fy,1,1)}
  R('#8a9096',115,75,8,1);R('#8a9096',119,71,1,8);
  for(let k=0;k<14;k++){const px=mod(k*53+T*18,236)+2,py=46+mod(k*37+T*6,110);R(cs[k%4],px|0,py|0,2,1)}
  // fumaça
  g.globalAlpha=.06;for(let i=0;i<8;i++)R('#e8e0f0',mod(i*47+T*9,260)-10,56+mod(i*31,100),26,5);g.globalAlpha=1;
  // saída: porta e placa
  R('#0e0b14',112,160,32,16);R('#c43d6b',112,160,32,1);R('#2a2440',114,162,28,14);R('#3a3256',114,162,28,1);R('#e8e0d0',136,170,3,3);
  R('#0e3a1e',121,154,14,5);R('#3fbf6a',122,155,12,3);R('#e8f8ec',123,156,3,1);R('#e8f8ec',128,156,5,1);
}
function drawBoateFachada(){
  if(VX1<-285||VX0>-180||VY1<440||VY0>560)return;
  const on=aberto('boate');
  // prédio: laje vista de cima (mesmo telhado dos outros prédios) e fachada de tijolo pintado de preto
  bRoof(-276,445,86,34,'#241a30',27);
  R('#100b16',-276,479,86,56);R('#241a30',-275,480,84,55);
  for(let y=480,r=0;y<535;y+=3,r++){R('#2c2038',-275,y+2,84,1);for(let x=-275+(r%2?3:0);x<-191;x+=6)R('#2c2038',x,y,1,2)}
  R('#33264a',-275,480,84,2);R('#14101c',-276,479,86,1);R('#1a1424',-275,482,84,1);
  g.globalAlpha=.3;R('#0a0810',-275,527,84,8);R('#1e2a1e',-262,480,10,7);g.globalAlpha=1;
  // janelinhas com película
  for(let i=0;i<4;i++){R('#0a080e',-267+i*18,483,12,6);R(on?'#6a4ad8':'#2a2440',-266+i*18,484,10,4);R(on?'#8a6af0':'#342c4a',-266+i*18,484,10,1)}
  // caixa do letreiro (o neon é desenhado em drawBoateNeon)
  R('#06050a',-263,493,60,17);R('#0e0b14',-262,494,58,15);R('#1b1d26',-261,495,56,13);R('#26283a',-261,495,56,1);
  R('#3a3d46',-258,509,1,4);R('#3a3d46',-208,509,1,4);
  // cartazes de shows colados (meio rasgados)
  R('#c8c0a8',-272,512,9,12);R('#6a4ad8',-271,513,7,5);R('#e8e0d0',-270,519,5,1);R('#e8e0d0',-270,521,4,1);
  R('#e8c14a',-266,516,9,13);R('#14101c',-265,517,7,5);R('#c43d6b',-264,518,5,3);R('#14101c',-265,524,7,1);R('#14101c',-265,526,5,1);R('#241a30',-258,527,2,2);
  R('#3dc4a8',-256,512,8,10);R('#14101c',-255,514,6,1);R('#14101c',-255,517,4,1);R('#241a30',-256,520,3,2);
  // marquise/toldo sobre a porta
  R('#06050a',-249,510,32,4);R('#1b1326',-248,510,30,3);R('#2a2440',-248,510,30,1);g.globalAlpha=.4;R('#000',-246,514,26,2);g.globalAlpha=1;
  // porta dupla acolchoada (de dia, grade de ferro abaixada)
  R('#0e0b14',-243,515,20,20);
  if(on){R('#1a1326',-241,517,16,18);R('#2a2440',-241,517,7,18);R('#2a2440',-233,517,7,18);R('#0e0b14',-234,517,1,18);
    for(let y=519;y<533;y+=4)for(const x of [-239,-236,-231,-228])R('#3a3256',x,y,1,1);R('#c9a24a',-236,527,1,2);R('#c9a24a',-231,527,1,2)}
  else{R('#5a5e66',-241,516,16,19);for(let y=517;y<535;y+=2)R('#44484f',-241,y,16,1);R('#6a6e76',-241,516,16,1);R('#c9a24a',-234,532,2,2);
    g.globalAlpha=.8;bldBtLaser(-240,530,-235,522,'#3dc4a8');bldBtLaser(-235,522,-229,529,'#3dc4a8');g.globalAlpha=1}
  R('#3a3a40',-245,534,24,1); // soleira
  // câmera, saída de emergência e cano
  R('#b8bec6',-221,511,5,3);R('#3a3d46',-222,512,2,2);R(on&&Math.floor(t*2)%2?'#e04040':'#5a2020',-217,511,1,1);
  R('#0e3a1e',-206,512,11,4);R(on?'#3fbf6a':'#2a6a3a',-205,513,9,2);R('#3a3d46',-206,518,11,17);R('#4a4e56',-205,519,9,15);R('#5a5e66',-205,519,9,1);R('#b8bec6',-198,526,1,3);
  R('#3a3d46',-193,480,2,55);R('#4a4e56',-193,480,1,55);for(let y=488;y<535;y+=10)R('#2a2d33',-194,y,4,1);
  // grafite discreto
  g.globalAlpha=.75;bldBtLaser(-216,526,-212,521,'#c43d6b');bldBtLaser(-212,521,-209,527,'#c43d6b');bldBtLaser(-209,527,-205,522,'#e8c14a');g.globalAlpha=1;
  // segurança (só aberta) e cordão de veludo
  if(on)person(-218,543,{h:'#1a1410',s:'#8a5a3a',b:'#14141a',l:'#14141a'});
  if(on){R('#c9a24a',-250,536,2,6);R('#e0bf68',-250,536,2,1);R('#c9a24a',-226,536,2,6);R('#e0bf68',-226,536,2,1);R('#7a1e2e',-248,538,22,1);R('#5a1420',-244,539,14,1);R('#3a3d46',-251,541,4,1);R('#3a3d46',-227,541,4,1)}
  else{R('#c9a24a',-252,539,6,2);R('#c9a24a',-250,541,7,1);R('#7a1e2e',-246,541,10,1); // postes e cordão largados no chão
    // sujeira de ontem: copos, panfletos, garrafa e bitucas
    for(const [x,y,k] of [[-270,540,0],[-238,545,1],[-214,539,2],[-262,548,1],[-204,546,0],[-226,551,2],[-246,553,0]]){
      if(k===0){R('#c8d4dc',x,y,3,4);R('#8a8e96',x,y+3,3,1);R('#c43d6b',x+1,y+1,1,2)}
      else if(k===1){R('#e8c14a',x,y,5,3);R('#6a4ad8',x+1,y+1,3,1)}
      else{R('#2f5a2c',x,y,7,2);R('#4f8a48',x+1,y,4,1);R('#d9cfc0',x+9,y+1,2,1)}
    }
  }
}
function drawBoateNeon(){
  if(VX1<-290||VX0>-175||VY1<440||VY0>570)return;
  const on=aberto('boate'),pul=on?.82+.18*Math.sin(t*3):.3;
  const ROSA=on?'#ff5a9a':'#4a2a40',CIA=on?'#3dc4a8':'#24403e',ROXO=on?'#9a6aff':'#2e2848';
  // luz colorida refletindo no chão/calçada
  if(on){g.globalAlpha=.1*pul;R('#ff5a9a',-262,536,56,8);R('#3dc4a8',-290,520,26,32);R('#9a6aff',-212,520,26,32);g.globalAlpha=.06*pul;R('#c43d6b',-270,544,72,14);g.globalAlpha=1}
  // lua do eclipse: anel ciano com disco escuro
  pkDisc(CIA,-266,501,5,5);pkDisc('#0e0b14',-265,500,4,4);if(on){R('#e8fffa',-270,500,1,2);g.globalAlpha=.25*pul;R('#3dc4a8',-273,494,14,14);g.globalAlpha=1}
  // letreiro ECLIPSE com halo
  g.font='9px Pixelify Sans,monospace';
  if(on){g.globalAlpha=.3*pul;g.fillStyle='#ff9ac4';g.fillText('ECLIPSE',-257,505,44);g.fillText('ECLIPSE',-255,505,44);g.fillText('ECLIPSE',-256,504,44)}
  g.globalAlpha=on?pul:1;g.fillStyle=ROSA;g.fillText('ECLIPSE',-256,505,44);g.globalAlpha=1;
  // tubos de neon: borda da caixa, marquise e moldura da porta
  R(ROXO,-262,494,58,1);R(ROXO,-262,508,58,1);
  R(CIA,-248,513,30,1);
  R(ROSA,-243,515,20,1);R(ROSA,-243,515,1,20);R(ROSA,-224,515,1,20);
  if(on){g.globalAlpha=.18*pul;R('#ff5a9a',-266,490,64,22);R('#ff5a9a',-246,515,26,22);R('#3dc4a8',-250,511,34,5);g.globalAlpha=1}
}
