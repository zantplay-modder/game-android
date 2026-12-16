// Terceiro caminho para o terço branco: ameaçar o padre com a faca militar ou o facão de caça.
// Estados (todos em NT, para entrar no save): padAm=1 (ameaçou e foi embora: precisa se confessar), padFecha (a igreja só abre a partir desse dia),
// padLuta/padHp/padSg (luta de 15 facadas), padMorto (o padre não existe mais), tercoPego.
(function(){
  var PADHP=15; // facadas até o padre morrer
  var modo=null; // 'esc' = ir embora ou matar | 'lemb' = padre lembra da ameaça
  // a faca militar ou o facão de caça servem para ameaçar e para matar o padre (o facão de açougueiro e as demais armas não: o golpe é de ameaça, não de força)
  var temFaca=function(){return !!(window.combateTem&&(combateTem('facamil')||combateTem('facaca')))};
  var armaPadre=function(){ // a que já está na mão, senão a faca militar, senão o facão de caça
    var a=window.combateArma&&combateArma();if(a==='facamil'||a==='facaca')return a;
    return window.combateTem&&combateTem('facamil')?'facamil':'facaca';
  };
  var rp0=renderPadre;
  renderPadre=function(){
    if((typeof PADRU!=='undefined'&&PADRU)||sc!=='igreja'||(!modo&&NT.padAm!==1))return rp0.apply(this,arguments);
    var h='';
    if(modo==='sinal'){ // logo depois de perguntar sobre o sinal sem confiança suficiente: só estas duas opções
      h='<div class="it"><b>Padre</b><span>O sinal? Todos podem ter, meu filho. Basta ser devoto e deixar o tempo agir.</span></div>'+
        '<div class="it"><button class="b" data-j="pdamea">Ameaçar com a faca</button><button class="b" data-x="1">Sair</button></div>';
    }else if(modo==='esc'){
      h='<div class="it"><b>Padre</b><span>Eu não tenho medo da morte, meu filho. A escolha é sua.</span></div>'+
        '<div class="it"><button class="b" data-j="pdamIr">Ir embora</button></div>'+
        '<div class="it"><button class="b" data-j="pdamMata">Matar o Padre (caminho sem volta)</button></div>';
    }else{
      h='<div class="it"><b>Padre</b><span>Você precisa se confessar, meu filho.</span></div>'+
        '<div class="it"><button class="b" data-j="pdamCon">Me confessar</button>'+(temFaca()&&!pack.tercoB?'<button class="b" data-j="pdamea">Ameaçar com a faca</button>':'')+'<button class="b" data-x="1">Sair</button></div>';
    }
    $('bag').innerHTML=h;
  };
  function abre(m){modo=m;bagMode='padre';bagOpen=true;$('bag').hidden=false;ui=true;renderPadre()}

  var pd0=padre;
  padre=function(){
    if(dlg||P.dead)return;
    if(NT.padMorto)return;
    if(NT.padLuta)return say('O padre está de pé, de braços abertos. Não vai reagir.',3);
    modo=null;
    if(NT.padAm===1&&!missaAgora()){
      relMeet('padre');
      return talk([['Padre','Meu filho. Eu me lembro do que você fez: uma faca contra um velho, dentro da casa de Deus.'],['Padre','Não o odeio por isso. Mas o senhor precisa se confessar.']],function(){abre('lemb')});
    }
    return pd0.apply(this,arguments);
  };

  // sair sem ferir o padre vale como "ir embora": perde a reputação, a igreja fecha até amanhã e depois é preciso se confessar
  function foiEmbora(){
    relGarante('padre');REL.padre.conf=0;
    NT.padAm=1;NT.padFecha=day()+1;NT.padLuta=0;NT.padHp=PADHP;NT.padSg=0;
    lembrar('pad_ameaca','Padre','Ameacei o padre com uma faca para pegar o terço e fui embora. Ele perdeu a confiança em mim. Preciso me confessar quando a igreja reabrir.');
  }
  window.padSai=function(){
    if(NT.padLuta&&NT.padHp<PADHP)return say('Minhas pernas não obedecem. Não posso sair antes de acabar.',4);
    if(NT.padLuta){foiEmbora();try{alcMenu.musica(false)}catch(e){}dlg=null;go('city',262,598);return talk([['','(O padre ficou lá dentro, de braços abertos. A igreja fecha até amanhã. Você perdeu toda a reputação com ele.)']])}
    go('city',262,598);
  };

  var pa0=padreAcao;
  padreAcao=function(j,k){
    if(j==='pdsin'&&NT.padAm!==1&&!NT.padMorto&&!pack.tercoB&&temFaca()&&(REL.padre?REL.padre.conf:0)<7){
      toggleBag();
      if(!NT.sinPerg){NT.sinPerg=1;lembrar('pad_sin','Padre','O padre disse que posso perguntar a ele mais sobre o sinal e sobre a Torre Ônix.')}
      return talk([['Você','Padre, o senhor sabe algo sobre o sinal?'],['Padre','O sinal? Todos podem ter, meu filho. Basta ser devoto e deixar o tempo agir.']],function(){abre('sinal')});
    }
    if(j==='pdamea'){
      toggleBag();
      var ap=armaPadre();if(window.combateArma&&combateArma()!==ap&&window.combateDarArma)combateDarArma(ap); // a faca vai para a mão (F); a arma que estava lá volta para a mochila
      return talk([['Você','(puxa '+(ap==='facaca'?'o facão de caça':'a faca militar')+') O terço branco. Agora.'],['Padre','Guarde isso, meu filho. O caminho de Deus não se conquista através da violência.'],['Padre','Vá embora. Confesse-se mais tarde e o perdão virá.'],['Padre','Mas eu também não tenho medo da morte.']],function(){abre('esc')});
    }
    if(j==='pdamIr'){
      toggleBag();modo=null;
      foiEmbora();
      return talk([['Você','...'],['Padre','Vá em paz, meu filho. A porta continua aberta para quem volta arrependido.'],['','(A igreja fecha até amanhã. Você perdeu toda a reputação com o padre.)']],function(){go('city',262,598);dlg=null;ui=false});
    }
    if(j==='pdamMata'){
      toggleBag();modo=null;
      try{alcMenu.musicaSuave()}catch(e){} // a música do menu entra baixinha assim que o jogador decide matar
      return talk([['Você','Eu não vou embora.'],['Padre','Então faça o que veio fazer. Eu não vou reagir.']],function(){
        NT.padLuta=1;NT.padHp=PADHP;NT.padSg=0;ui=false;
        say('Ataque o padre com a faca (F ou R).',4);
      });
    }
    if(j==='pdamCon'){
      toggleBag();modo=null;
      return talk([['Você','Padre... eu quero me confessar. Eu ameacei o senhor com uma faca.'],['Padre','Deus escuta o arrependimento antes das palavras, meu filho.'],['Padre','Está perdoado. Vá em paz.']],function(){
        NT.padAm=0;lembrar('pad_perdao','Padre','Me confessei ao padre por ter ameaçado ele com a faca. Ele me perdoou.');
      });
    }
    return pa0.apply(this,arguments);
  };

  // alvo da faca: o padre, de braços abertos em frente ao altar
  window.combateAlvo&&combateAlvo({sc:'igreja',r:12,x:function(){return 120},y:function(){return 68},
    on:function(){return !!NT.padLuta&&NT.padHp>0&&!ui},
    hit:function(){
      NT.padHp--;NT.padSg=(NT.padSg||0)+1;
      if(window.combateFx){combateFx(120,66,12,'#a01424');combateFx(120,70,7,'#6a0c14');combateFx(118,74,4,'#d83040')}
      if(window.alcSom)try{alcSom.tocar('abalo')}catch(e){}
      if(NT.padHp>0)return;
      NT.padLuta=0;NT.padMorto=1;NT.padCorpo=1;NT.padFecha=day()+1;NT.padSono=10;
      if(window.combateFx){combateFx(120,66,22,'#7a1a24');combateFx(120,70,10,'#a01424')}
      honraAdd(-100);if(window.polCrime)polCrime(); // matar o padre entra na ficha
      lembrar('pad_morto','Padre','Matei o padre com a faca para pegar o terço branco. A igreja fechou e o padre não existe mais.');
      talk([['Padre','...Que Deus... te perdoe.'],['','(O padre cai. Algo branco brilha no chão, sobre o sangue.)']],function(){cenaMorte()});
    }});

  window.padPegaTerco=function(){
    if(dlg||NT.tercoPego)return;
    NT.tercoPego=1;
    pack.tercoB=(pack.tercoB||0)+1;if(window.alcSom)try{alcSom.tocar('item')}catch(e){}
    lembrar('terco','Padre','Peguei o terço branco do chão da igreja, ainda sujo de sangue. O Gennaro e a fechadura da segunda Torre vão reconhecer o sinal.');
    say('Você recebeu: Terço branco.',5);
  };

  // ---------- cena depois da morte: igreja macabra (3 s), fade, casa cheia de olhos (5 s), acorda no dia seguinte ----------
  var cena=null,veu=null;
  var FADE=3; // segundos de cada fade para o preto (bem lento)
  var K=function(){return window.padCenaK||1}; // só os testes usam, para a cena rodar mais rápido
  function cobre(on,ms){
    if(!veu){var r=cv.getBoundingClientRect();veu=document.createElement('div');
      veu.style.cssText='position:fixed;left:'+r.left+'px;top:'+r.top+'px;width:'+r.width+'px;height:'+r.height+'px;background:#000;opacity:0;pointer-events:none;z-index:99999';
      document.body.appendChild(veu)}
    veu.style.transition='opacity '+(ms/1000)+'s linear';void veu.offsetWidth;veu.style.opacity=on?'1':'0';
  }
  function cenaMorte(){
    ui=true;dlg=null;cena={fase:'igreja',t0:performance.now()};
    var ti=setInterval(passo,40);
    function passo(){
      if(cena.fase==='casa'||cena.fase==='fade2'){var sh=1.1;cv.style.transform='translate('+((Math.random()*2-1)*sh).toFixed(2)+'px,'+((Math.random()*2-1)*sh).toFixed(2)+'px)'}else cv.style.transform='';
      var el=(performance.now()-cena.t0)*K()/1000;
      if(cena.fase==='igreja'){ui=true;if(el>=6){cena.fase='fadeout';cena.t1=el;cobre(true,FADE*1000/K())}} // o fade é lento e vem depois dos 6 s, sem entrar na conta
      else if(cena.fase==='fadeout'){if(el-cena.t1>=FADE+.1){vaiParaCasa();cena.fase='casa';cena.t1=el;cobre(false,FADE*500/K())}}
      else if(cena.fase==='casa'){ui=true;if(el-cena.t1>=10){cena.fase='fade2';cena.t1=el;cobre(true,FADE*1000/K())}}
      else if(cena.fase==='fade2'){if(el-cena.t1>=FADE+.1){acorda();cena.fase='fim';cobre(false,FADE*500/K());try{alcMenu.musica('lento')}catch(e){}}}
      else if(cena.fase==='fim'){if(el-cena.t1>=FADE*.5+.4){clearInterval(ti);cv.style.transform='';cena=null;if(veu&&veu.parentNode)veu.parentNode.removeChild(veu);veu=null}}
    }
  }
  window.padCenaFase=function(){return cena?cena.fase:null};
  function vaiParaCasa(){
    var aw=(window.alcAluguel&&alcAluguel.acordar)?alcAluguel.acordar():{cena:'room',x:CAMA_POS[0],y:CAMA_POS[1]};
    cena.aw=aw;
    // a casa é sempre de noite, a qualquer hora em que o padre tenha morrido: pula para as 22h (o corpo gasta torpor e fome nesse tempo)
    var h0=hora();
    if(h0>=6&&h0<22){var seg0=Math.round((22-h0)*PERIOD/12);for(var j=0;j<seg0;j++){P.L=Math.max(0,P.L-PACE.L*suave());P.F=Math.max(10,P.F-(P.L<=0?PACE.F0:P.L>35?PACE.Fn:PACE.Fh));clock+=1}}
    if(window.combateLimpa)combateLimpa();
    go(aw.cena,aw.x,aw.y);if(aw.cena==='room'&&!aw.semCasa){P.x=CAMA_POS[0];P.y=CAMA_POS[1];camaDe={x:34,y:96};anim={k:'lie',t:0,dur:9999,end:null}}
    ui=true;pFace.x=0;pFace.y=1;H.length=0;
    NT.padCorpo=0;NT.padSg=0; // ao voltar, a igreja está limpa: sem sangue e sem corpo
  }
  function acorda(){
    window.padOlhos=0;
    var h=hora(),dh=(6-h+24)%24;if(dh<.01)dh+=24;
    var seg=Math.round(dh*PERIOD/12);
    for(var i=0;i<seg;i++){P.L=Math.max(0,P.L-PACE.L*suave());P.F=Math.max(10,P.F-(P.L<=0?PACE.F0:P.L>35?PACE.Fn:PACE.Fh));clock+=1}
    etanol=0;H.length=0;
    NT.tercoPego=1;pack.tercoB=(pack.tercoB||0)+1;
    lembrar('terco','Padre','Acordei com o terço branco apertado na mão. Ainda sinto o sangue nos dedos. O Gennaro e a fechadura da segunda Torre vão reconhecer o sinal.');
    var aw=cena.aw||{cena:'room'};
    var carM=(!aw.semCasa&&window.alcCarroParaCasa)?alcCarroParaCasa():'';
    var msg=function(){say('Dia '+day()+', '+clockText()+'. Acordei com o terço branco na mão.'+carM,9)};
    if(aw.cena==='room'&&!aw.semCasa){anim={k:'lie',t:0,dur:2.2/K(),end:function(){sairCama();setTimeout(msg,600)}};ui=true}
    else{ui=false;msg()}
  }
  // olhos que brotam das paredes (igreja: 6 s; casa: 10 s). Sem piscar: abrem devagar, em ordem fixa, e ficam abertos.
  // [x, y, largura, tipo]  tipo 0 = íris redonda, 1 = pupila em fenda, 2 = pálpebra caída
  var OLHOS=[[30,32,7,1],[58,24,5,0],[96,9,6,2],[146,13,6,1],[178,25,5,0],[214,11,7,2],[8,62,5,2],[231,72,6,1],[12,118,6,0],[227,128,5,2],[40,158,6,1],[110,165,5,0],[170,161,7,2],[212,148,5,1],[70,60,4,0],[160,52,4,1]];
  var IRIS=['#6a2a18','#7a6a28','#2a4a5a','#5a2a4a'];
  function olho(x,y,w,tp,k,n){
    if(k<=0)return;
    var ry=Math.max(1,Math.round((tp===2?2.2:3.6)*k)),rx=Math.max(2,Math.round(w*(.35+.65*k)));
    pkDisc('#1a0a0c',x,y,rx+2,ry+2); // fresta escura na parede, de onde o olho sai
    pkDisc('#2a1214',x,y,rx+1,ry+1);
    pkDisc('#b8b0a0',x,y,rx,ry);
    if(k>.35){
      var ir=tp===1?2:3,ix=x+(n%2?1:-1);
      pkDisc(IRIS[n%4],ix,y,ir,Math.min(ir,ry));
      if(tp===1)R('#050203',ix,y-ry,1,ry*2+1);else pkDisc('#050203',ix,y,1,1);
    }
    if(tp===2&&k>.6)R('#1a0a0c',x-rx,y-ry,rx*2+1,1+Math.round(ry/2)); // pálpebra caída
  }
  function desenhaOlhos(el,dur){
    var c0=VX0,c1=VX1,c2=VY0,c3=VY1;VX0=VY0=-1e9;VX1=VY1=1e9;
    g.globalAlpha=Math.min(.22,el/dur*.3);R('#1a0408',cam,camY,240,176);g.globalAlpha=.9;
    var gap=(dur-2.4)/OLHOS.length;
    for(var i=0;i<OLHOS.length;i++){var o=OLHOS[i],k=Math.max(0,Math.min(1,(el-i*gap)/1.4));olho(cam+o[0],camY+o[1],o[2],o[3],k,i)}
    g.globalAlpha=1;
    VX0=c0;VX1=c1;VY0=c2;VY1=c3;
  }
  var ds1=drawSparks;
  drawSparks=function(){
    ds1.apply(this,arguments);
    if(!cena)return;
    var el=(performance.now()-cena.t0)*K()/1000;
    if(cena.fase==='igreja')desenhaOlhos(el,6);
    else if(cena.fase==='fadeout')desenhaOlhos(99,6); // os olhos continuam abertos enquanto a tela escurece
    else if(cena.fase==='casa')desenhaOlhos(el-cena.t1,10);
    else if(cena.fase==='fade2')desenhaOlhos(99,10);
  };

  // depois de matar o padre: nas próximas 10 vezes que dormir, 25% de chance de sonhar com ele
  var SONHOS=[
    [['','(Sonho)'],['Você','O padre está de costas, no altar, de braços abertos. Eu chamo e ele não vira.'],['Você','O chão embaixo dele está molhado. Eu acordo antes de ver de quê.']],
    [['','(Sonho)'],['Você','Eu ainda seguro a faca. Está limpa. O padre me olha e pergunta se eu já me confessei.'],['Você','Eu tento responder e minha boca se enche de contas brancas.']],
    [['','(Sonho)'],['Você','Cada conta do terço é um olho. Todos olham para mim e piscam juntos.'],['Você','Do fundo da igreja, uma voz baixa repete: "Deus não tem medo da morte".']]
  ];
  var dm0=dormir;
  dormir=function(){
    var r=dm0.apply(this,arguments);
    if(NT.padSono>0){
      NT.padSono--;
      if(Math.random()<(window.padSonhoP!==undefined?window.padSonhoP:.25)){
        var s=SONHOS[Math.floor(Math.random()*SONHOS.length)];
        setTimeout(function(){if(!dlg&&!P.dead&&!cena){flash=.6;talk(s,function(){ui=false})}},2900);
      }
    }
    return r;
  };

  // barra de vida do padre, igual à dos chefes
  var ds0=drawSparks;
  drawSparks=function(){
    ds0.apply(this,arguments);
    if(sc!=='igreja'||!NT.padLuta||NT.padHp<=0)return;
    var bx=cam+30,by=camY+8,w=180,f=NT.padHp/PADHP;
    R('#000000cc',bx-2,by-2,w+4,12);R('#3a1018',bx,by,w,6);R('#d8d8e8',bx,by,Math.round(w*f),6);R('#fff',bx,by,Math.round(w*f),1);
    g.fillStyle='#f4f0e8';g.font='bold 7px monospace';g.fillText('Padre',bx+2,by+16);
  };
})();
