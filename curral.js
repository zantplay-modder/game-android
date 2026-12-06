// Estábulo (chave interna 'curral') do terreno da Casa da Roça: comprado na Agropecuária, ocupa 4x3 quadrados no canto de cima à direita da horta (colunas 22 a 25, linhas 0 a 2). Desenhado como celeiro vermelho; os animais ficam lá dentro (não aparecem).
// Sólido (não dá para plantar nem andar ali). O gado comprado (AGROP.gado, da rural.js) aparece lá dentro. Tecla de ação de frente para a cerca: diz quem está no estábulo.
(function(){
  var AREA=[1136,592,64,48]; // x, y, largura, altura (3 linhas de 16 + 4 colunas de 16)
  window.curralArea=AREA;
  window.curralCel=function(c,r){return c>=22&&c<=25&&r>=0&&r<=2};
  window.gadoLiberado=function(){return !!(window.CASAP&&CASAP.curral)};
  var blk=null;
  function garante(){
    var S=SC.rural.sol,k=blk?S.indexOf(blk):-1,tem=!!(window.CASAP&&CASAP.curral);
    if(tem&&k<0){blk=AREA.slice();S.push(blk)}
    else if(!tem&&k>=0){S.splice(k,1);blk=null}
  }
  var u0=update;update=function(){var r=u0.apply(this,arguments);try{garante()}catch(e){}return r};
  function lista(){return window.gadoNoCurral?gadoNoCurral():[]}
  OBS.rural.push({x:AREA[0]+32,y:AREA[1]+AREA[3]+6,my:-4,r:24,hide:function(){return !window.gadoLiberado()},f:function(){
    var L=lista(),c={bezerro:0,boi:0,vaca:0};L.forEach(function(k){c[k]=(c[k]||0)+1});
    if(!L.length)return say('O estábulo está vazio. Bezerro, boi e vaca compro na Agropecuária. Cabem '+(window.gadoMax?gadoMax():4)+'.',5);
    var p=[];if(c.bezerro)p.push(c.bezerro+(c.bezerro>1?' bezerros':' bezerro'));if(c.boi)p.push(c.boi+(c.boi>1?' bois':' boi'));if(c.vaca)p.push(c.vaca+(c.vaca>1?' vacas':' vaca'));
    var q=window.gadoOrdenha?gadoOrdenha():0,fim=q?' Tirei '+q+(q>1?' litros':' litro')+' de leite.':c.vaca?' As vacas ainda não têm leite para tirar.':'';
    if(q&&window.lembrar)lembrar('leite1','Estábulo','Cada vaca dá 4 litros de leite por dia e guarda até 8 (dois dias). Pego o leite no estábulo. Dá para beber ou vender na Agropecuária.');
    say('No estábulo: '+p.join(', ')+'.'+fim+(c.bezerro||c.boi?' Vendo na Agropecuária, o preço muda todo dia.':''),6)}});
  // ---- desenho: celeiro vermelho de telhado em duas águas, portas com X, janela do feno, janela acesa e base de pedra (sem animais) ----
  function desenha(){
    if(!window.gadoLiberado||!gadoLiberado())return;
    var x=AREA[0],y=AREA[1],w=AREA[2],h=AREA[3],i,yy;
    if(x+w<VX0||x>VX1||y+h<VY0||y>VY1)return;
    var cx=x+32,TELHA='#7a3426',TELHA2='#5e271f',VERM='#a8302c',VERM2='#8a2420',TAB='#b83c36',BRANCO='#e8dcc8';
    R('#00000038',x+2,y+45,w-4,3); // sombra no chão
    function meia(r){return r<=11?8+Math.round((r-1)*1.6):r<=22?24+Math.round((r-11)*.55):30} // meia-largura da fachada em cada linha (telhado em duas águas)
    for(var r=1;r<=40;r++){var hw=meia(r);yy=y+r;
      R(VERM,cx-hw,yy,hw*2,1);                       // parede
      if(r<=22){R(r%4===0?TELHA2:TELHA,cx-hw-2,yy,5,1);R(r%4===0?TELHA2:TELHA,cx+hw-3,yy,5,1)} // beiral de telhas dos dois lados
      else {R(BRANCO,cx-hw,yy,1,1);R(BRANCO,cx+hw-1,yy,1,1)} // quina branca da parede
    }
    R(TELHA2,cx-8,y,16,1);R(TELHA,cx-9,y+1,18,1);       // cumeeira
    for(i=cx-28;i<cx+28;i+=4)for(yy=y+6;yy<y+40;yy++)if(Math.abs(i-cx)<meia(yy-y)-1)R(VERM2,i,yy,1,1); // tábuas na vertical
    for(i=cx-27;i<cx+27;i+=8)for(yy=y+14;yy<y+40;yy+=3)if(Math.abs(i-cx)<meia(yy-y)-1)R(TAB,i+1,yy,1,2);
    // friso branco sob o telhado
    R(BRANCO,cx-26,y+23,52,1);R('#c4b498',cx-26,y+24,52,1);
    // janela do feno
    R(BRANCO,cx-7,y+7,14,13);R('#2a1c12',cx-5,y+9,10,9);R('#d8b050',cx-5,y+13,10,5);R('#f0d078',cx-4,y+12,8,1);R('#b8903c',cx-3,y+15,2,1);R('#b8903c',cx+1,y+16,3,1);R(BRANCO,cx-6,y+13,12,1);
    // portas grandes com X
    R(BRANCO,cx-11,y+26,22,15);R('#5e3a20',cx-9,y+28,18,13);
    [cx-9,cx+1].forEach(function(lx){R('#8a5a36',lx,y+28,8,13);R(BRANCO,lx,y+28,8,1);R(BRANCO,lx,y+40,8,1);R(BRANCO,lx,y+28,1,13);R(BRANCO,lx+7,y+28,1,13);
      for(var j=0;j<13;j++){var px=Math.round(j*6/12);R(BRANCO,lx+1+px,y+28+j,1,1);R(BRANCO,lx+7-1-px,y+28+j,1,1)}});
    // janela acesa (lado esquerdo)
    R(BRANCO,cx-27,y+27,12,10);R('#f2d070',cx-25,y+29,8,6);R('#fff0b0',cx-25,y+29,8,1);R(BRANCO,cx-22,y+29,1,6);R(BRANCO,cx-25,y+32,8,1);
    // base de pedra
    R('#6a6a72',cx-30,y+40,60,5);
    for(i=0;i<60;i+=6){R('#8a8890',cx-30+i,y+40,5,2);R('#8a8890',cx-27+i,y+42,5,2);R('#4e4e56',cx-30+i+5,y+40,1,2);R('#4e4e56',cx-27+i+5,y+42,1,2)}
    R('#4e4e56',cx-30,y+44,60,1);
    // chaminé de tijolo
    R('#8a3a30',cx+13,y-1,6,6);R('#5e271f',cx+12,y-2,8,2);R('#a8503f',cx+14,y,2,1);R('#3a1a16',cx+14,y-2,4,1);
    // luz da janela no chão
    R('#f2d07022',cx-30,y+45,16,3);
  }
  var d0=window.SUBDRAW.rural;
  window.SUBDRAW.rural=function(){var r=d0.apply(this,arguments);try{desenha()}catch(e){}return r};
})();
