// Horta da Casa da Roça: malha invisível de quadrados de 16x16 sobre o terreno limpo.
// Enxada equipada (F/R): o golpe cava o quadrado à frente. Tecla de ação de frente para um quadrado cavado: planta uma semente (ou colhe, se estiver madura).
// A planta cresce em dias REGADOS (CULT, da agropecuária); 3 dias secos e ela morre. Regador: item de uso rápido, enche no poço do terreno. A colheita vai para a mochila e vende na agropecuária.
(function(){
  var GX0=784,GY0=592,CS=16,COLS=26,ROWS=10;
  // o que nunca vira canteiro: a frente da porta da casa (placa e poças saem a golpes de facão)
  var BLQ=[[972,672,36,32]]; // só a fileira colada na porta (a de baixo é plantável)
  var hb=[]; // caixas de colisão das plantas (somem da lista de sólidos quando a planta sai)
  var alvoPlt=null,dicaCava=false;

  function H(){return CASAP.hort||(CASAP.hort={})}
  function key(c,r){return c+','+r}
  function rect(c,r){return [GX0+c*CS,GY0+r*CS,CS,CS]}
  function ov(a,b,m){m=m||0;return a[0]<b[0]+b[2]+m&&a[0]+a[2]>b[0]-m&&a[1]<b[1]+b[3]+m&&a[1]+a[3]>b[1]-m}
  function dentro(c,r){return c>=0&&r>=0&&c<COLS&&r<ROWS}
  function ativo(){return sc==='rural'&&window.CASAP&&CASAP.lote}
  function celula(px,py){return {c:Math.floor((px-GX0)/CS),r:Math.floor((py-GY0)/CS)}}
  function frente(){
    var fx=pFace.x,fy=pFace.y;if(!fx&&!fy)fy=1;
    return celula(P.x+fx*12,P.y+fy*10);
  }
  // motivo pelo qual o quadrado não serve: null = livre
  function naPorta(c,r){return ov(rect(c,r),BLQ[0])}
  function motivo(c,r){
    if(!dentro(c,r))return 'fora';
    var R_=rect(c,r),i;
    if(window.loteMato){var M=loteMato();for(i=0;i<M.length;i++){var m=M[i];if(CASAP.cort&&CASAP.cort[m.i])continue;if(ov(R_,[m.x-5,m.y-8,10,10],2))return 'sujo'}}
    if(window.loteLixo){var X=loteLixo();for(i=0;i<X.length;i++)if(ov(R_,X[i].hb,2))return 'sujo'}
    for(i=0;i<BLQ.length;i++)if(ov(R_,BLQ[i]))return 'obst';
    var S=SC.rural.sol;
    for(i=0;i<S.length;i++){var b=S[i];if(hb.indexOf(b)>=0)continue;if(b[2]&&b[3]&&ov(R_,b))return 'obst'}
    return null;
  }
  window.hortaMotivo=motivo;window.hortaCel=function(){return {rect:rect,key:key,H:H}};
  window.hortaApi={dentro:dentro,key:key,rect:rect,H:H,cult:cult,sementes:function(){return sementes()},atualiza:function(){atualiza()},sol:function(){sol()},motivo:motivo,GX0:GX0,GY0:GY0,CS:CS}; // usado pelo trator (trator.js)

  // ---- colisão das plantas ----
  function sol(){
    var S=SC.rural.sol,i;
    for(i=0;i<hb.length;i++){var k=S.indexOf(hb[i]);if(k>=0)S.splice(k,1)}
    hb=[]; // plantas não têm colisão: dá para andar por cima
  }
  function precisa(){
    var h=H(),n=0;for(var kk in h)if(h[kk].s==='p')n++;
    return false;
  }

  // ---- crescimento ----
  function cult(k){return (window.CULT||[]).filter(function(c){return c.k===k})[0]}
  function dias(cel){return Math.max(0,cel.g|0)} // dias de crescimento = dias em que foi regada
  function fase(cel){var c=cult(cel.k);if(!c)return 0;var r=dias(cel)/c.dias;return r>=1?3:r<.34?0:r<.67?1:2}
  // rega: precisa de água todo dia para crescer; 3 dias secos seguidos e a planta morre (a conta é feita aos poucos, a cada virada de dia)
  var REG_MAX=12;
  // três regadores: o comum (12 de água, rega 1 quadrado), o grande (30 de água, 4 quadrados: 2x2) e o gigante (90 de água, 9 quadrados: 3x3)
  var REGS={regador:{max:12,nv:'regAgua',area:1,n:'regador'},regadorG:{max:30,nv:'regAguaG',area:4,n:'regador grande'},regadorX:{max:90,nv:'regAguaX',area:9,n:'regador gigante'}};
  function agua(k){var d=REGS[k||'regador'];return NT[d.nv]|0}
  function avanca(cel){
    if(cel.s!=='p')return false;var c=cult(cel.k);if(!c)return false;
    if(cel.g==null){cel.g=Math.max(0,Math.min(c.dias,day()-cel.d));cel.m=0;cel.u=day()} // save antigo, de antes da rega
    while(cel.u<day()){
      if(cel.g>=c.dias){cel.u=day();break}
      if(cel.w===cel.u){cel.g++;cel.m=0}else cel.m=(cel.m|0)+1;
      cel.u++;
      if(cel.m>=3)return true;
    }
    return false;
  }
  function atualiza(){
    var h=H(),mortas=[],kk;
    for(kk in h)if(avanca(h[kk]))mortas.push(kk);
    if(!mortas.length)return;
    var nomes=mortas.map(function(k){return (cult(h[k].k)||{n:'planta'}).n.toLowerCase()});
    mortas.forEach(function(k){h[k]={s:'t'}});sol();
    if(sc==='rural'&&!dlg)say('Três dias sem água: '+nomes.join(', ')+' secou e morreu na horta. Preciso regar todo dia.',6);
    else NT.hortaMorta=nomes.length;
  }
  window.hortaAtualiza=atualiza;

  // ---- golpe da enxada (chamado por capina.js) ----
  window.plantioGolpe=function(){
    if(!ativo())return;
    var a=frente(),h=H(),kk=key(a.c,a.r);
    if(!dentro(a.c,a.r))return;
    var st=h[kk];
    if(st){return say(st.s==='t'?'Esse quadrado já está cavado. Agora é plantar: tecla de ação, de frente para ele.':'Tem planta aqui. Não vou cavar por cima.',3.5)}
    var m=motivo(a.c,a.r);
    if(m==='sujo')return say('Tem mato ou entulho nesse pedaço. Preciso limpar com o facão antes de cavar.',4.5);
    if(m)return say(naPorta(a.c,a.r)?'Preciso deixar a entrada da casa livre.':'Aqui não dá para fazer canteiro.',3);
    h[kk]={s:'t'};
    var R_=rect(a.c,a.r);
    if(window.combateFx)combateFx(R_[0]+8,R_[1]+8,9,'#6a4428');
    P.F=Math.max(0,P.F-1);
    if(!NT.hortaDica){NT.hortaDica=1;lembrar('horta1','Casa da Roça','Com a enxada equipada eu cavo um quadrado do terreno limpo. Depois, de frente para ele, aperto a tecla de ação e planto uma semente da agropecuária. Cada planta cresce em alguns dias.');say('Canteiro cavado. Agora planto uma semente: tecla de ação, de frente para ele.',6)}
    else say('Canteiro cavado.',2);
  };

  // ---- golpe da foice (2x2) e da ceifadeira (3x3): colhe todas as plantas maduras da área à frente (chamado por capina.js) ----
  window.plantioColhe=function(n){
    if(!ativo())return;atualiza();
    var a=frente(),h=H(),feitos={},tot=0,ainda=0;
    alvos(n,a).forEach(function(q){
      if(!dentro(q[0],q[1]))return;
      var kk=key(q[0],q[1]),st=h[kk];if(!st||st.s!=='p')return;
      var c=cult(st.k);if(!c)return;
      if(fase(st)<3){ainda++;return}
      pack['col_'+c.k]=(pack['col_'+c.k]|0)+1;h[kk]={s:'t'};tot++;feitos[c.n.toLowerCase()]=(feitos[c.n.toLowerCase()]||0)+1;
      var R_=rect(q[0],q[1]);if(window.combateFx)combateFx(R_[0]+8,R_[1]+8,6,c.cor);
    });
    if(!tot){return say(ainda?'Ainda não está maduro. Falta crescer.':'Nada para colher aqui. A colheita é nas plantas maduras.',3)}
    sol();P.F=Math.max(0,P.F-1);
    if(!NT.hortaCol){NT.hortaCol=1;lembrar('horta2','Casa da Roça','Colhi as primeiras plantas do meu terreno. A colheita vai para a mochila e eu vendo na agropecuária.')}
    var nomes=Object.keys(feitos).map(function(k){return feitos[k]+' '+k}).join(', ');
    say('Colhi '+nomes+'.'+(ainda?' '+ainda+' ainda não '+(ainda>1?'estão maduras':'está madura')+'.':''),4);
  };
  // ---- usar semente (F/R equipada ou botão Usar da mochila): planta no quadrado cavado à frente ----
  function usaSemente(c){
    var id='sem_'+c.k;pack[id]=(pack[id]|0)+1; // devolve a semente que o chamador já tirou; planta() tira de novo se der certo
    if(!ativo())return say('Aqui não dá para plantar. Só no terreno da Casa da Roça, depois de arar com a enxada.',4.5);
    if(window.hortaLiberada&&!hortaLiberada())return;
    var a=frente(),st=H()[key(a.c,a.r)];
    if(!dentro(a.c,a.r))return say('Esse pedaço fica fora da área de plantio do terreno.',4);
    if(!st){var m=motivo(a.c,a.r);
      if(m==='sujo')return say('Tem mato ou entulho nesse pedaço. Limpo com o facão e aro com a enxada antes de plantar.',5);
      if(m)return say(naPorta(a.c,a.r)?'Preciso deixar a entrada da casa livre.':'Aqui não dá para plantar.',3.5);
      return say('A terra aqui ainda não foi arada. Preciso cavar com a enxada (F ou R) antes.',5)}
    if(st.s==='p')return say('Já tem planta nesse quadrado.',3.5);
    planta(c,key(a.c,a.r));
  }
  (window.CULT||[]).forEach(function(c){if(ITEMS['sem_'+c.k])ITEMS['sem_'+c.k].use=function(){usaSemente(c)}});

  // ---- regador: item de uso rápido (F ou R). Encher no poço do terreno; sem cooldown, dá para apertar rápido ----
  var POCO=[1087,658,22,11];
  function pertoPoco(){var dx=Math.max(POCO[0]-P.x,0,P.x-(POCO[0]+POCO[2])),dy=Math.max(POCO[1]-P.y,0,P.y-(POCO[1]+POCO[3]));return Math.hypot(dx,dy)<=20}
  function gotas(tx,ty){
    var ox=P.x+pFace.x*7,oy=P.y-7+pFace.y*4;
    for(var i=0;i<9;i++){var f=.25+Math.random()*.2;FX.push({x:ox,y:oy,vx:(tx-ox)/f+(Math.random()-.5)*14,vy:(ty-oy)/f-28+(Math.random()-.5)*10,t:0,l:f,c:['#bfe6fa','#6ab4e4','#3a86c4'][i%3]})}
  }
  function enche(k){
    var d=REGS[k];
    if(agua(k)>=d.max)return say('O '+d.n+' já está cheio.',2);
    NT[d.nv]=d.max;
    if(typeof aguaJorra==='function')aguaJorra(1098,664,30); // a mesma água de encher o galão
    try{if(window.alcSom)alcSom.tocar('item')}catch(e){}
    say('Enchi o '+d.n+' no poço ('+d.max+'/'+d.max+').',3.5);
  }
  function enchePerto(){ // tecla de ação no poço: enche o que estiver vazio ou pela metade
    var ks=Object.keys(REGS).filter(function(k){return (pack[k]|0)>0});
    var falta=ks.filter(function(k){return agua(k)<REGS[k].max});
    if(!ks.length)return;
    if(!falta.length)return say(ks.length>1?'Os regadores já estão cheios.':'O regador já está cheio.',2);
    falta.forEach(function(k){NT[REGS[k].nv]=REGS[k].max});
    if(typeof aguaJorra==='function')aguaJorra(1098,664,30);
    try{if(window.alcSom)alcSom.tocar('item')}catch(e){}
    say(falta.length>1?'Enchi os dois regadores no poço.':'Enchi o '+REGS[falta[0]].n+' no poço ('+REGS[falta[0]].max+'/'+REGS[falta[0]].max+').',3.5);
  }
  // os quadrados regados por um uso: o da frente e, no grande, mais três (2x2: a frente, o de trás e os dois do lado direito deles)
  function alvos(k,a){
    var L=[[a.c,a.r]],n=typeof k==='number'?k:REGS[k].area;
    if(n>1){
      var fx=pFace.x,fy=pFace.y;if(!fx&&!fy)fy=1;
      var sx=fx?fx:0,sy=fx?0:fy; // um passo para a frente (diagonal conta como horizontal)
      var lx=fx?0:1,ly=fx?1:0;   // para o lado: direita da tela se olha para cima/baixo, para baixo se olha para os lados
      L=[];
      if(n===4){[[0,0],[1,0],[0,1],[1,1]].forEach(function(q){L.push([a.c+sx*q[0]+lx*q[1],a.r+sy*q[0]+ly*q[1]])})}
      else{for(var d=0;d<3;d++)for(var w=-1;w<=1;w++)L.push([a.c+sx*d+lx*w,a.r+sy*d+ly*w])} // 3x3: 3 de fundo, centrado na frente
    }
    return L;
  }
  window.regadorUsa=function(k){
    k=k||'regador';var d=REGS[k];
    if(dlg||P.dead||anim)return;
    if(sc!=='rural'||!window.CASAP||!CASAP.lote)return say('Aqui não tem o que regar. O '+d.n+' é para a horta da Casa da Roça.',3.5);
    atualiza();
    var a=frente(),h=H(),cel=dentro(a.c,a.r)?h[key(a.c,a.r)]:null,perto=pertoPoco();
    if(perto&&(agua(k)<=0||!cel))return enche(k);
    if(!cel)return say(agua(k)?'Aqui não tem canteiro. Rego só terra arada e plantações.':'O '+d.n+' está vazio e não há canteiro à frente. O poço fica ali no terreno.',3.5);
    if(agua(k)<=0)return say(d.n.charAt(0).toUpperCase()+d.n.slice(1)+' vazio. Encho no poço do terreno.',3);
    var feitos=0;
    alvos(k,a).forEach(function(q){
      var c2=dentro(q[0],q[1])?h[key(q[0],q[1])]:null;
      if(!c2||c2.w===day()||agua(k)<=0)return;
      c2.w=day();NT[d.nv]=agua(k)-1;feitos++;
      var R_=rect(q[0],q[1]);gotas(R_[0]+8,R_[1]+9);
      if(window.combateFx)combateFx(R_[0]+8,R_[1]+9,3,'#6ab4e4');
    });
    if(!feitos)return say(d.area>1?'Esses quadrados já estão regados hoje.':'Esse quadrado já está regado hoje.',1.6);
    say(agua(k)?(d.n.charAt(0).toUpperCase()+d.n.slice(1))+': '+agua(k)+'/'+d.max:'O '+d.n+' secou. Encho no poço do terreno.',agua(k)?1.1:3);
  };
  ITEMS.regador={n:'Regador',tip:'Equipe no F ou R e use de frente para a terra arada ou a planta. Encha no poço do terreno. A planta precisa de água todo dia.',
    use:function(){pack.regador=(pack.regador|0)+1;window.regadorUsa()}}; // ferramenta: a chamada que usa já tirou 1, aqui devolve
  ICON.regador={p:{o:'#14141c',a:'#8aa0b8',b:'#c8d8e8',c:'#5a7088'},m:['............','..oooo....oo','.o....o..occ','.o.oooooocco','.ooaabbaaoo.','..oabbbbaao.','..oabbbbaao.','..oaabbaaao.','..ocaaaaaco.','...oooooooo.','............','............']};
  ITEMS.regadorG={n:'Regador grande',tip:'Leva 30 de água e rega 4 quadrados de uma vez (cada quadrado gasta 1). Equipe no F ou R. Encha no poço do terreno.',
    use:function(){pack.regadorG=(pack.regadorG|0)+1;window.regadorUsa('regadorG')}};
  ICON.regadorG={p:{o:'#14141c',a:'#c9a24a',b:'#f0d880',c:'#8a6a2a'},m:ICON.regador.m};
  ITEMS.regadorX={n:'Regador gigante',tip:'Leva 90 de água e rega 9 quadrados de uma vez (3x3, cada quadrado gasta 1). Equipe no F ou R. Encha no poço do terreno.',
    use:function(){pack.regadorX=(pack.regadorX|0)+1;window.regadorUsa('regadorX')}};
  ICON.regadorX={p:{o:'#14141c',a:'#c43a52',b:'#f08a9a',c:'#7a1a2e'},m:ICON.regador.m};
  OBS.rural.push({x:1098,y:674,my:-14,r:24,hide:function(){return !ativo()||!((pack.regador>0)||(pack.regadorG>0)||(pack.regadorX>0))},f:function(){if(dlg||P.dead)return;enchePerto()}});

  // ---- ação (tecla de ação) sobre o quadrado à frente ----
  function sementes(){return (window.CULT||[]).filter(function(c){return (pack['sem_'+c.k]|0)>0})}
  function planta(c,kk){
    if(!(pack['sem_'+c.k]>0))return;
    if(window.hortaLiberada&&!hortaLiberada())return;
    pack['sem_'+c.k]--;
    var w0=H()[kk]&&H()[kk].w;
    H()[kk]={s:'p',k:c.k,d:day(),g:0,m:0,u:day(),w:w0};sol();
    say('Plantei '+c.n.toLowerCase()+'. Cresce em '+c.dias+' dias regados: preciso regar todo dia.',5);
  }
  function acao(){
    if(dlg||P.dead||anim)return;
    atualiza();
    var a=frente(),kk=key(a.c,a.r),st=H()[kk];if(!st)return;
    if(st.s==='t'){
      var L=sementes();
      if(!L.length)return say('Sem sementes. A agropecuária vende, e depois eu planto aqui.',4.5);
      if(L.length===1)return planta(L[0],kk);
      alvoPlt=kk;return abrePainel();
    }
    var c=cult(st.k);if(!c)return;
    if(fase(st)<3){var d=dias(st),seco=st.w!==day();return say(c.n+': crescendo, '+d+' de '+c.dias+' dias.'+(st.m>=1?' Está murchando de sede!':'')+(seco?' Precisa de água hoje.':' Já regada hoje.'),4.5)}
    pack['col_'+c.k]=(pack['col_'+c.k]|0)+1;H()[kk]={s:'t'};sol();
    if(window.combateFx){var R_=rect(a.c,a.r);combateFx(R_[0]+8,R_[1]+8,6,c.cor)}
    if(!NT.hortaCol){NT.hortaCol=1;lembrar('horta2','Casa da Roça','Colhi a primeira planta do meu terreno. A colheita vai para a mochila e eu vendo na agropecuária.')}
    say('Colhi '+c.n.toLowerCase()+'. Vende na agropecuária.',4);
  }
  function abrePainel(){bagMode='plt';bagOpen=true;$('bag').hidden=false;$('mm').hidden=true;ui=true;renderPlt()}
  function renderPlt(){
    var h='<div class="it"><b>Plantar</b><span>Qual semente?</span></div>',L=sementes();
    L.forEach(function(c){var i=CULT.indexOf(c);h+='<div class="it">'+ico('sem_'+c.k,24)+'<span>'+c.n+' ×'+pack['sem_'+c.k]+' · '+c.dias+' dias</span><button class="b" data-j="plt_p_'+i+'">Plantar</button></div>'});
    $('bag').innerHTML=h+'<div class="it"><button class="b" data-x="1">Cancelar</button></div>';
  }
  EXTR.plt=renderPlt;
  EXTH.plt=function(j){
    var q=j.split('_'),c=CULT[+q[2]];if(q[1]!=='p'||!c||!alvoPlt)return;
    var st=H()[alvoPlt];if(!st||st.s!=='t')return;
    bagOpen=false;$('bag').hidden=true;$('mm').hidden=true;ui=false;
    planta(c,alvoPlt);alvoPlt=null;
  };
  // objeto de interação: fica no jogador (distância 0) e só existe quando há um quadrado cavado ou plantado à frente
  OBS.rural.push({get x(){return P.x},get y(){return P.y},my:-30,r:6,
    hide:function(){if(!ativo())return true;
      if(window.tratorMontado&&(tratorMontado()||tratorPerto()))return true; // trator: a tecla de ação é para subir nele
      if(typeof carro==='object'&&carro.loc==='rua'&&carro.reg==='rural'&&Math.hypot(P.x-carro.x,P.y-carro.y)<30)return true; // carro estacionado por cima: a tecla de ação é para entrar no carro
      var a=frente();return !H()[key(a.c,a.r)]},f:acao});

  // ---- sprite da enxada na mão (cabo longo, lâmina larga e curva na ponta) ----
  window.spriteEnxada=function(x,y,ang,flip,mini){
    var c0=VX0,c1=VX1,c2=VY0,c3=VY1;VX0=VY0=-1e9;VX1=VY1=1e9;
    g.save();g.translate(Math.round(x),Math.round(y));if(ang)g.rotate(ang);if(flip)g.scale(-1,1);
    R('#14141c',-1,-1,15,3);R('#7a5232',0,0,14,1);R('#a8794a',0,-1,14,1);R('#3a2214',0,1,14,1);   // cabo de madeira comprido
    R('#14141c',13,-4,4,9);R('#6a6e78',14,-3,2,7);R('#9aa0ac',15,-3,1,7);R('#c8ccd4',16,-2,1,5);   // lâmina larga, de lado
    R('#14141c',12,-1,2,3);R('#8a8e98',12,0,2,1);                                                // encaixe de ferro
    g.restore();VX0=c0;VX1=c1;VY0=c2;VY1=c3;
  };
  // ---- foice (cabo curto, lâmina em meia-lua) e ceifadeira (cabo longo, lâmina grande) na mão ----
  function lamina(len,alt,cabo,grip){
    var c0=VX0,c1=VX1,c2=VY0,c3=VY1;VX0=VY0=-1e9;VX1=VY1=1e9;
    R('#14141c',-1,-1,cabo+1,3);R('#7a5232',0,0,cabo,1);R('#a8794a',0,-1,cabo,1);R('#3a2214',0,1,cabo,1);R(grip,2,-1,4,3);
    var ys=[];for(var i=0;i<len;i++)ys.push(-Math.round(alt*Math.sin(Math.PI*i/(len-1)))-1);  // curva da lâmina
    ys.forEach(function(y,i){R('#14141c',cabo-1+i,y-1,3,4)});                                   // contorno primeiro
    ys.forEach(function(y,i){R('#9aa0ac',cabo+i,y,1,2);R('#e8ecf2',cabo+i,y,1,1)})              // fio brilhante por cima
    R('#14141c',cabo-2,0,3,3);R('#8a8e98',cabo-1,1,2,1);
    VX0=c0;VX1=c1;VY0=c2;VY1=c3;
  }
  window.spriteFoice=function(x,y,ang,flip,mini){g.save();g.translate(Math.round(x),Math.round(y));if(ang)g.rotate(ang);if(flip)g.scale(-1,1);lamina(8,5,9,'#c9a24a');g.restore()};
  window.spriteCeifadeira=function(x,y,ang,flip,mini){g.save();g.translate(Math.round(x),Math.round(y));if(ang)g.rotate(ang);if(flip)g.scale(-1,1);lamina(13,8,13,'#c43a52');g.restore()};
  ICON.foice={p:{o:'#14141c',w:'#a8794a',a:'#9aa0ac',b:'#c8ccd4'},m:['............','..oooooo....','.obbbbbaoo..','.oa....ooao.','.o......oao.','........owo.','.......owo..','......owo...','.....owo....','....owo.....','...owo......','............']};
  ICON.ceifadeira={p:{o:'#14141c',w:'#a8794a',a:'#9aa0ac',b:'#c8ccd4',r:'#c43a52'},m:['.ooooooooo..','obbbbbbbbaoo','oa.....ooaao','o.......oao.','........owo.','.......owo..','......owor..','.....owor...','....owo.....','...owo......','..owo.......','............']};
  ICON.enxada={p:{o:'#14141c',w:'#a8794a',d:'#3a2214',a:'#9aa0ac',b:'#c8ccd4',c:'#6a6e78'},m:['............','..........o.','.........owo','........owoo','.......owo..','......owo...','.....owo....','..oooowoooo.','..oaaabcccco','..oaaabbcco.','...oooooooo.','............']};

  // ---- desenho ----
  function cultivo(k,f,x,y,t0){
    var c=cult(k);if(!c)return;var bx=x+8,by=y+13,G='#3f8a44',G2='#58b058';
    if(f===0){R('#7a5232',bx-2,by-1,5,2);R('#8ac05a',bx,by-3,1,2);return}
    if(f===1){R(G,bx,by-5,1,5);R(G2,bx-2,by-5,2,1);R(G2,bx+1,by-6,2,1);return}
    if(f===2){R(G,bx,by-9,1,9);R(G2,bx-3,by-6,3,1);R(G2,bx+1,by-8,3,1);R(G2,bx-2,by-4,2,1);R(c.esc,bx-1,by-10,3,2);return}
    if(k==='milho'){R(G,bx-1,by-13,2,13);R(G2,bx-4,by-9,3,1);R(G2,bx+2,by-7,3,1);R(c.cor,bx+1,by-10,3,5);R(c.esc,bx+1,by-10,1,5);R('#8ac05a',bx-1,by-12,1,3)}
    else if(k==='trigo'){for(var i=-1;i<=1;i++){R('#c8a040',bx+i*3,by-10,1,10);R(c.cor,bx+i*3-1,by-13,3,4);R(c.esc,bx+i*3,by-14,1,2)}}
    else if(k==='girassol'){R(G,bx,by-9,1,9);R(G2,bx-3,by-5,3,2);R(G2,bx+1,by-4,3,2);R(c.cor,bx-4,by-15,9,7);R(c.cor,bx-3,by-16,7,9);R(c.esc,bx-2,by-13,5,3);R('#3a2414',bx-1,by-12,3,1)}
    else if(k==='abobora'){R(G,bx-6,by-3,12,1);R(G2,bx-7,by-5,4,2);R(G2,bx+3,by-5,4,2);R(c.cor,bx-4,by-8,9,7);R(c.esc,bx-1,by-8,1,7);R(c.esc,bx+3,by-7,1,6);R(G,bx,by-10,2,2)}
    else if(k==='repolho'){R(G2,bx-6,by-4,12,4);R(c.cor,bx-5,by-8,10,8);R('#8ad88a',bx-3,by-8,5,2);R(c.esc,bx-1,by-7,1,6);R(c.esc,bx-4,by-4,8,1)}
    else if(k==='tomate'){R(G,bx-5,by-11,10,11);R(G2,bx-4,by-10,6,2);R(c.cor,bx-4,by-7,3,3);R(c.cor,bx+1,by-5,3,3);R(c.cor,bx-2,by-3,3,3);R(c.esc,bx-4,by-5,1,1)}
    else{R('#6a4a2c',bx,by-13,1,13);R(G,bx-5,by-13,11,3);R(G2,bx-4,by-13,5,1);R(c.cor,bx-4,by-9,3,5);R(c.esc,bx-4,by-5,3,1);R(c.cor,bx+1,by-8,3,5);R(c.esc,bx+1,by-4,3,1)}
    if(Math.floor(t0*1.6)%4===0)R('#fff8c0',bx+4,by-14,1,1); // brilhinho: está pronta
  }
  function solo(x,y,mol){
    if(mol){ // terra regada hoje: bem mais escura
      R('#24150c',x+1,y+1,14,14);R('#180d07',x+2,y+4,12,1);R('#180d07',x+2,y+8,12,1);R('#180d07',x+2,y+12,12,1);
      R('#35200f',x+2,y+3,12,1);R('#35200f',x+2,y+7,12,1);R('#35200f',x+2,y+11,12,1);R('#4a6a7a',x+4,y+5,1,1);R('#4a6a7a',x+10,y+9,1,1);return}
    R('#4a2e1c',x+1,y+1,14,14);R('#3a2314',x+2,y+4,12,1);R('#3a2314',x+2,y+8,12,1);R('#3a2314',x+2,y+12,12,1);
    R('#6a4428',x+2,y+3,12,1);R('#6a4428',x+2,y+7,12,1);R('#6a4428',x+2,y+11,12,1);R('#7a5232',x+4,y+5,1,1);R('#7a5232',x+10,y+9,1,1);
  }
  function destaque(c,r,cor){
    var R_=rect(c,r),x=R_[0],y=R_[1];g.globalAlpha=.8;
    R(cor,x,y,4,1);R(cor,x,y,1,4);R(cor,x+CS-4,y,4,1);R(cor,x+CS-1,y,1,4);R(cor,x,y+CS-1,4,1);R(cor,x,y+CS-4,1,4);R(cor,x+CS-4,y+CS-1,4,1);R(cor,x+CS-1,y+CS-4,1,4);
    g.globalAlpha=1;
  }
  function desenha(){
    if(!window.CASAP||!CASAP.lote)return;
    if(precisa())sol();
    atualiza();
    var h=H(),t0=typeof t==='number'?t:0,kk;
    for(kk in h){var q=kk.split(','),R_=rect(+q[0],+q[1]);
      if(R_[0]+CS<VX0||R_[0]>VX1||R_[1]+CS<VY0||R_[1]>VY1)continue;
      solo(R_[0],R_[1],h[kk].w===day());
      if(h[kk].s==='p'){cultivo(h[kk].k,fase(h[kk]),R_[0],R_[1],t0);
        if(h[kk].m>=2){g.globalAlpha=.5;R('#8a6a2a',R_[0]+3,R_[1]+1,10,13);g.globalAlpha=1} // murcha de sede
        else if(h[kk].m>=1){g.globalAlpha=.3;R('#8a6a2a',R_[0]+3,R_[1]+1,10,13);g.globalAlpha=1}}
    }
    if(window.pocoTopoRural)pocoTopoRural(); // telhado do poço não pode ficar atrás das plantas
    // marcador do quadrado à frente (só aparece com a enxada equipada ou quando já há canteiro ali)
    if(P.dead||dlg)return;
    var a=frente(),st=h[key(a.c,a.r)],ench=window.combateArma&&combateArma()==='enxada';
    if(!dentro(a.c,a.r))return;
    if(st)destaque(a.c,a.r,st.s==='p'&&fase(st)>=3?'#fff2a0':'#d8c8a0');
    else if(ench)destaque(a.c,a.r,motivo(a.c,a.r)?'#c85a4a':'#9ad88a');
  }
  var d0=window.SUBDRAW.rural;
  window.SUBDRAW.rural=function(){var r=d0.apply(this,arguments);try{desenha()}catch(e){}return r};
})();
