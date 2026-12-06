// Trator da Casa da Roça (R$ 5.000 na agropecuária). Fica sempre dentro do terreno.
// F troca o implemento (desligado, arado, plantadeira, regador) · R troca a semente · E desce.
// Arado: cava uma faixa de 2 quadrados por onde passa. Plantadeira: planta nos quadrados cavados (gasta 1 semente cada). Regador: tanque de 200, enche no poço, gasta 1 por quadrado.
(function(){
  var X0=786,X1=1198,Y0=598,Y1=756,AGUA_MAX=200,POCO=[1087,658,22,11];
  var on=false,box=null,aviso={};
  var MODOS=['Desligado','Arado','Plantadeira','Regador'];
  function A(){return window.hortaApi}
  function T(){return window.CASAP&&CASAP.lote?CASAP.tr:null}
  function dir(){var fx=pFace.x,fy=pFace.y;if(!fx&&!fy)fy=1;return [fx,fy]}
  window.tratorComprar=function(){if(!window.CASAP||!CASAP.lote||CASAP.tr)return false;CASAP.tr={x:925,y:718,f:[0,1],a:0,m:0,s:null};return true};
  window.tratorTem=function(){return !!(window.CASAP&&CASAP.tr)};
  window.tratorMontado=function(){return on};
  // caixa de colisão do tamanho do desenho (comprido no sentido em que ele aponta): [x,y,largura,altura]
  function caixa(x,y,f){
    var ax=Math.abs(f[0]),ay=Math.abs(f[1]);
    if(ax&&ay)return [x-14,y-21,28,28];
    if(ax)return [x-19,y-15,38,16];
    return [x-9,y-25,18,35];
  }
  window.tratorBox=function(){var t=T();if(!t)return null;var c=caixa(on?P.x:t.x,on?P.y:t.y,on?dir():t.f);return [c[0]-2,c[1]-2,c[0]+c[2]+2,c[1]+c[3]+2]}; // para o trânsito parar antes
  window.tratorPerto=function(){var t=T();return !!t&&!on&&Math.hypot(P.x-t.x,P.y-t.y)<30};
  window.tratorAgua=function(){return T()?T().a|0:0};

  // ---- colisão do trator estacionado ----
  function sync(){
    var S=SC.rural.sol,t=T();
    if(box&&S.indexOf(box.b)<0)box=null;
    var want=!!(t&&!on);
    var fk=t?t.f[0]+','+t.f[1]:'';
    if(box&&(!want||box.x!==t.x||box.y!==t.y||box.fk!==fk)){var i=S.indexOf(box.b);if(i>=0)S.splice(i,1);box=null}
    if(want&&!box){var b=caixa(t.x,t.y,t.f);S.push(b);box={b:b,x:t.x,y:t.y,fk:fk}}
  }
  // ---- subir e descer ----
  function sobe(){
    var t=T();if(!t||on||dlg||P.dead||anim)return;
    on=true;aviso={};sync();
    P.x=t.x;P.y=t.y;pFace.x=t.f[0];pFace.y=t.f[1];
    cd=.6;say('Trator: F troca o implemento (arado, plantadeira, regador), R troca a semente e E desce.',7);
  }
  function desce(quieto){
    var t=T();if(!on)return;
    on=false;
    if(t){t.x=P.x;t.y=P.y;t.f=dir()}
    sync();
    // põe o jogador em um ponto livre ao lado do trator
    if(typeof hit==='function'&&hit(P.x,P.y)||true){
      var ok=false;
      for(var r=14;r<=70&&!ok;r+=2)for(var a=0;a<16&&!ok;a++){var x=P.x+Math.round(Math.cos(a*Math.PI/8)*r),y=P.y+Math.round(Math.sin(a*Math.PI/8)*r);if(!hit(x,y)){P.x=x;P.y=y;ok=true}}
    }
    if(!quieto)say('Desci do trator. Ele fica estacionado aqui no terreno.',4);
  }
  function ciclo(){
    var t=T();if(!t)return;
    t.m=(t.m+1)%4;
    if(t.m===2){var c=escolhe();say(c?'Plantadeira ligada: '+c.n.toLowerCase()+' ('+(pack['sem_'+c.k]|0)+'). Ela planta nos quadrados cavados. R troca a semente.':'Plantadeira ligada, mas estou sem sementes. A agropecuária vende.',5)}
    else if(t.m===1)say('Arado ligado. Ele cava uma faixa de 2 quadrados por onde passa.',4);
    else if(t.m===3)say('Regador ligado. Tanque: '+t.a+'/'+AGUA_MAX+(t.a<=0?'. Encho no poço do terreno.':'.'),4);
    else say('Implemento desligado.',2.5);
  }
  function lista(){return A()?A().sementes():[]}
  function escolhe(){
    var t=T(),L=lista();if(!t||!L.length)return null;
    var c=L.filter(function(x){return x.k===t.s})[0]||L[0];t.s=c.k;return c;
  }
  function trocaSemente(){
    var t=T(),L=lista();if(!t)return;
    if(t.m!==2)return say('Para trocar a semente, ligue a plantadeira (tecla F).',3.5);
    if(!L.length)return say('Estou sem sementes.',3);
    var i=0;L.forEach(function(x,n){if(x.k===t.s)i=n});
    var c=L[(i+1)%L.length];t.s=c.k;say('Semente: '+c.n.toLowerCase()+' ('+(pack['sem_'+c.k]|0)+').',2.5);
  }
  // ---- trabalho a cada quadro ----
  function avisa(k,txt){if(aviso[k])return;aviso[k]=1;say(txt,4.5)}
  function gotas(x,y){for(var i=0;i<4;i++)FX.push({x:P.x,y:P.y-4,vx:(x-P.x)*3+(Math.random()-.5)*14,vy:(y-P.y)*3-22+(Math.random()-.5)*8,t:0,l:.32,c:['#bfe6fa','#6ab4e4','#3a86c4'][i%3]})}
  function trabalha(){
    var a=A(),t=T();if(!a||!t||t.m===0)return;
    a.atualiza();
    if((t.m===1||t.m===2)&&window.hortaLiberada&&!hortaLiberada(true)){avisa('casa','Antes de mexer nessa terra, preciso ao menos de uma cama e de uma mesa para o notebook na casa.');return}
    var d=dir(),cx=P.x,cy=P.y-4,G=a.GX0,H0=a.GY0,S=a.CS,cells;
    if(d[0]){var c=Math.floor((cx-G)/S),b=Math.floor((cy-H0)/S-.5);cells=[[c,b],[c,b+1]]}
    else{var r=Math.floor((cy-H0)/S),b2=Math.floor((cx-G)/S-.5);cells=[[b2,r],[b2+1,r]]}
    cells.forEach(function(q){
      if(!a.dentro(q[0],q[1]))return;
      var kk=a.key(q[0],q[1]),h=a.H(),cel=h[kk],R_=a.rect(q[0],q[1]);
      if(t.m===1){
        if(cel)return;
        var m=a.motivo(q[0],q[1]);
        if(m==='sujo'){avisa('sujo','Tem mato ou entulho no caminho. O trator não limpa: preciso do facão.');return}
        if(m)return;
        h[kk]={s:'t'};if(window.combateFx)combateFx(R_[0]+8,R_[1]+8,5,'#6a4428');
      }else if(t.m===2){
        if(!cel||cel.s!=='t')return;
        var c2=escolhe();
        if(!c2){avisa('semsem','Acabaram as sementes.');return}
        pack['sem_'+c2.k]--;
        h[kk]={s:'p',k:c2.k,d:day(),g:0,m:0,u:day(),w:cel.w};a.sol();
        if(window.combateFx)combateFx(R_[0]+8,R_[1]+8,3,'#8ac05a');
      }else if(t.m===3){
        if(!cel||cel.w===day())return;
        if(t.a<=0){avisa('seco','O tanque secou. Encho no poço do terreno.');return}
        cel.w=day();t.a--;gotas(R_[0]+8,R_[1]+8);
        if(t.a<=0)avisa('seco','O tanque secou. Encho no poço do terreno.');
      }
    });
  }
  function poco(){
    var t=T();if(!t||t.a>=AGUA_MAX)return;
    var dx=Math.max(POCO[0]-P.x,0,P.x-(POCO[0]+POCO[2])),dy=Math.max(POCO[1]-P.y,0,P.y-(POCO[1]+POCO[3]));
    if(Math.hypot(dx,dy)>26)return;
    t.a=AGUA_MAX;aviso.seco=0;if(typeof aguaJorra==='function')aguaJorra(1098,664,30);
    say('Enchi o tanque do trator no poço ('+AGUA_MAX+'/'+AGUA_MAX+').',3.5);
  }
  function tick(){
    if(!on){lpx=null;mov=false}
    if(typeof SC==="undefined"||!SC.rural)return;
    sync();
    if(!on)return;
    if(sc!=='rural'||!T()||P.dead){desce(true);return}
    var t=T();t.x=P.x;t.y=P.y;t.f=dir();
    if(lpx!==null){var dd=Math.hypot(P.x-lpx,P.y-lpy);mov=dd>.05;rod+=dd}else mov=false;
    lpx=P.x;lpy=P.y;
    if(ui||dlg||bagOpen||anim||cut.on||mg.on)return;
    trabalha();poco();
  }
  var uO=update;
  update=function(){if(on)keys.Shift=false; /* no trator não tem corrida: não acelera nem gasta fome */var r=uO.apply(this,arguments);try{tick()}catch(e){window.__trErr=e.message+" @"+(e.stack||"").split("\n")[1]}return r};
  // dentro do terreno, sempre
  var h0=hit;
  hit=function(x,y){if(on&&(x<X0||x>X1||y<Y0||y>Y1))return true;return h0.apply(this,arguments)};
  // tecla de ação (E) no trator desce dele
  var a0=act;
  act=function(){
    if(on&&!dlg&&!bagOpen&&!ui&&!anim&&!cut.on&&!mg.on&&!P.dead){if(cd>0)return;cd=.4;desce();return}
    return a0.apply(this,arguments);
  };
  addEventListener('keydown',function(ev){
    if(on&&ev.key==='Shift'){keys.Shift=false;ev.stopImmediatePropagation();return}
    if(!on)return;var k=(ev.key||'').toLowerCase();if(k!=='f'&&k!=='r')return;
    ev.stopImmediatePropagation();if(ev.repeat||dlg||ui||bagOpen)return;
    if(k==='f')ciclo();else trocaSemente();
  },true);
  if(window.combateUsaSlot){var cu=window.combateUsaSlot;window.combateUsaSlot=function(k){if(on){if(k==='F')ciclo();else trocaSemente();return}return cu.apply(this,arguments)}}
  // subir: tecla de ação de frente para o trator estacionado
  OBS.rural.push({get x(){var t=T();return t?t.x:0},get y(){var t=T();return t?t.y:0},my:-14,r:24,
    hide:function(){return on||!T()||sc!=='rural'},f:function(){sobe()}});

  // ---- desenho: igual ao carro. Modelo 3D simples (caixas com altura) girado em 8 direções, guardado em cache ----
  var rod=0,mov=false,lpx=null,lpy=null,SPR={},SS=64,CC=32,RED='#c43a22',RED2='#e45a3a',RED3='#8a2a18';
  function tt(){return typeof t==='number'?t:0}
  function humo(x,y){for(var i=0;i<3;i++){var ph=(tt()*9+i*6)%18,a=1-ph/18;g.globalAlpha=.55*a;R('#d0d0d8',x+Math.round(Math.sin(tt()*3+i*2)*1.5),y-Math.round(ph*.8),2,2);g.globalAlpha=1}}
  function kdir(fx,fy){return ((Math.round(Math.atan2(fy,fx)/(Math.PI/4))%8)+8)%8}
  function sprite(k,modo,ph){
    var key=k+'_'+modo+'_'+ph;if(SPR[key]!==undefined)return SPR[key];
    var out=null;
    try{
      var th=k*Math.PI/4,cs=document.createElement('canvas');cs.width=SS;cs.height=SS;var a=cs.getContext('2d');
      var box=function(mx,my,len,wid,col,sy){a.save();a.translate(CC,CC+(sy||0));a.rotate(th);a.fillStyle=col;a.fillRect(mx-len/2,my-wid/2,len,wid);a.restore()};
      // bloco com altura h: lados escuros por baixo e tampa clara no topo
      var blk=function(mx,my,len,wid,h,top,side,base){base=base||0;for(var i=0;i<h;i++)box(mx,my,len,wid,side,base-i);box(mx,my,len,wid,top,base-h)};
      // implemento atrás
      if(modo===1){ // arado: barra com 3 lâminas
        blk(-19,0,4,18,2,'#8a8e98','#5a5e68',0);
        for(var i=-1;i<=1;i++){blk(-22,i*6,5,3,1,'#c8ccd4','#6a6e78',0)}
      }else if(modo===2){ // plantadeira: caixa verde com sementes e bicos
        blk(-20,0,7,16,5,'#4a8a3a','#2a5a2a',-1);box(-20,-4,3,3,'#e8c840',-6);box(-20,4,3,3,'#e8c840',-6);
        for(var i=-1;i<=1;i+=2)blk(-24,i*6,3,2,1,'#6a6e78','#3a3e48',0);
      }else if(modo===3){ // regador: tanque azul com água
        blk(-20,0,8,16,6,'#4a7aa8','#2a4a6a',-1);box(-20,0,5,12,'#8ac8e8',-7);
        for(var i=-1;i<=1;i++)box(-25,i*6,2,2,'#8ac8e8',0);
      }
      box(-4,0,16,3,'#3a3a44',-1); // eixo
      // rodas: pneus com faixas que andam conforme a distância rodada
      var roda=function(mx,my,len,wid){
        blk(mx,my,len,wid,1,'#2a2a32','#14141a',1);
        var n=Math.floor(len/3);
        for(var i=0;i<n+1;i++){var off=((i*3+ph*.75)%len)-len/2+.5;box(mx+off,my,1,wid,'#4a4a54',0)}
      };
      roda(-6,-8,11,4);roda(-6,8,11,4);roda(11,-6,6,3);roda(11,6,6,3);
      // paralamas
      blk(-6,-7,12,3,1,RED,RED3,-4);blk(-6,7,12,3,1,RED,RED3,-4);
      // corpo e capô
      blk(-3,0,9,9,5,RED,RED3,-2);                    // bloco traseiro
      blk(8,0,14,8,4,RED2,RED3,-1);                   // capô
      box(8,-2,12,1,'#f08a6a',-5);                    // brilho do capô
      box(15.5,0,1,6,'#2a2a30',-3);box(15.5,0,1,3,'#8a8a94',-3); // grade
      box(15,-3,1.5,2,'#f0e8a0',-3);box(15,3,1.5,2,'#f0e8a0',-3); // faróis
      // banco, coluna e volante
      blk(-6,0,5,6,1,'#2a2a30','#16161a',-5);
      blk(0,0,1.5,1.5,3,'#6a6a72','#4a4a52',-5);box(0,0,1.5,6,'#14141a',-9);
      // escapamento
      blk(5,-3.5,1.6,1.6,7,'#4a4a52','#14141a',-5);
      pixelizaAlfa&&pixelizaAlfa(a,SS,SS);
      var cb=document.createElement('canvas');cb.width=SS;cb.height=SS;var b=cb.getContext('2d');
      b.save();b.translate(CC,CC+3);b.rotate(th);b.fillStyle='rgba(0,0,0,.35)';b.fillRect(-14,-10,34,20);b.restore();
      b.drawImage(cs,0,0);out=cb;
    }catch(e){out=null;window.__trSprErr=e.message}
    SPR[key]=out;return out;
  }
  // o piloto é o próprio personagem (mesmas cores e traços do sprite original), sentado: só tronco e cabeça
  function piloto(px,hy,fx,fy){
    var back=fy<0&&!fx,AP_=window.AP;if(!AP_)return;
    R(AP_.J,px-5,hy-8,10,6);R(AP_.JL,px-3,hy-8,6,1);R(AP_.JS,px-5,hy-8,1,6);R(AP_.JS,px+4,hy-8,1,6);R(AP_.JS,px-4,hy-3,8,1);
    if(!back){if(AP_.terno)AP_.peito(px-5,hy-8,10,6);else{R(AP_.JG,px-1,hy-8,2,1);R(AP_.JZ,px,hy-7,1,4)}}
    R('#c9a07a',px-5,hy-3,1,1);R('#c9a07a',px+4,hy-3,1,1);
    R('#c9a07a',px-4,hy-12,8,5);
    if(back){R('#1a1410',px-4,hy-12,8,4);R('#0e0a08',px-4,hy-9,8,1)}
    else{
      R('#1a1410',px-4,hy-12,1,2);R('#1a1410',px+3,hy-12,1,2);
      if(fx>0)R('#1a1410',px-4,hy-12,2,3);else if(fx<0)R('#1a1410',px+2,hy-12,2,3);
      var e1=fx>0?px:fx<0?px-3:px-2,e2=fx>0?px+2:fx<0?px-1:px+1;
      R('#14110e',e1,hy-10,1,1);R('#14110e',e2,hy-10,1,1);R('#a07a5a',e1,hy-9,1,1);R('#a07a5a',e2,hy-9,1,1);
    }
    R('#1a1410',px-4,hy-14,8,3);R('#3a2c22',px-3,hy-14,4,1);R('#2e241c',px+1,hy-13,2,1);
  }
  function spr(px,py,fx,fy,rider,modo){
    if(!fx&&!fy)fy=1;
    var k=kdir(fx,fy),ph=Math.floor(rod/2)%4,b=(rider&&mov&&window.P&&P.L>90&&Math.floor(tt()*14)%2)?-1:0,s=sprite(k,modo||0,ph),cy=Math.round(py)-7;
    if(!s){R('#c43a22',px-10,py-12,20,12);return}
    g.drawImage(s,Math.round(px)-CC,cy-CC+(b?-1:0));
    var th=k*Math.PI/4,ex=5*Math.cos(th)+3.5*Math.sin(th),ey=5*Math.sin(th)-3.5*Math.cos(th); // posição do escapamento na tela
    if(rider)piloto(Math.round(px),Math.round(py)-9+b,fx,fy);
    if(rider)humo(Math.round(px+ex),Math.round(cy+ey-12));
  }
  function rotulo(px,py){
    var t=T();if(!t)return;
    var c=t.m===2?escolhe():null;
    var txt=t.m===3?'REGADOR '+(t.a|0)+'/'+AGUA_MAX:t.m===2?'PLANTA'+(c?' '+c.n.toUpperCase()+' '+(pack['sem_'+c.k]|0):' (SEM SEMENTE)'):t.m===1?'ARADO':'DESLIGADO';
    g.save();g.font='bold 6px monospace';g.textAlign='center';
    g.fillStyle='#000000b0';g.fillText(txt,Math.round(px)+1,Math.round(py)-33);
    g.fillStyle=t.m?'#ffe8a0':'#c8c8c8';g.fillText(txt,Math.round(px),Math.round(py)-34);g.restore();
  }
  window.tratorSpr=spr;window.tratorAnima=function(d,m){rod+=d;mov=m}; // o minigame de lavoura (lavoura.js) usa o mesmo desenho
  window.tratorVel=function(){return on&&mov?1:0};
  window.tratorDesenha=function(px,py){
    if(!on||!T())return false;
    var kx=(keys.ArrowRight||keys.d||touch.r?1:0)-(keys.ArrowLeft||keys.a||touch.l?1:0),ky=(keys.ArrowDown||keys.s||touch.d?1:0)-(keys.ArrowUp||keys.w||touch.u?1:0);
    if((kx||ky)&&!ui&&!dlg&&!cut.on&&!P.dead){pFace.x=kx;pFace.y=ky}
    var d=dir();spr(px,py,d[0],d[1],true,T().m);rotulo(px,py);return true;
  };
  var d0=window.SUBDRAW.rural;
  window.SUBDRAW.rural=function(){
    var r=d0.apply(this,arguments);
    try{var t=T();if(t&&!on&&t.x>VX0-30&&t.x<VX1+30&&t.y>VY0-10&&t.y<VY1+40)spr(t.x,t.y,t.f[0],t.f[1],false,t.m)}catch(e){}
    return r;
  };
  ICON.trator={p:{o:'#14141a',r:'#c43a22',s:'#e45a3a',g:'#6a6a72',w:'#2a2a32'},m:['............','......oo....','......oo..oo','..oooooooorr','..orrrrrrrrr','.oorssrrrrro','oggoorrrrgoo','owwwo.oowwwo','owgwo.owgwo','owwwo.owwwo','.ooo...ooo.','............']};
})();
