// ===== A BOCA: chefe da Pirâmide Ônix =====
// Uma minhoca de vísceras, grossa na frente e fina no rabo, com um guizo na ponta e uma boca enorme no lugar da cabeça.
// Fase 1: persegue e tenta devorar. Acertar o GUIZO (qualquer arma) a deixa de boca aberta: só um TIRO dentro da boca a fere (o facão não adianta).
// Fase 2 (depois do 1º tiro na boca): chama 2 minhocas pequenas e passa a se afastar para cuspir bolas de ácido (a poça dura alguns segundos).
// Fase 3 (depois do 2º tiro): chama 3 minhocas e fica mais agressiva. O 3º tiro na boca a mata.
// Rastro vermelho por onde passa: some rápido e é venenoso.
(function(){
var API=window.COMBATE_API;if(!API)return;
var TIPOS=API.TIPOS;
var NS=11,RAD=[],ESP=[],i;
for(i=0;i<NS;i++)RAD[i]=9.2-6.6*Math.pow(i/(NS-1),.85);
for(i=1;i<NS;i++)ESP[i]=(RAD[i-1]+RAD[i])*.68;
var NV=7,RADV=[],ESPV=[];
for(i=0;i<NV;i++)RADV[i]=4.8-3.4*Math.pow(i/(NV-1),.85);
for(i=1;i<NV;i++)ESPV[i]=(RADV[i-1]+RADV[i])*.7;
var B=null,POC=[],ACID=[],BOLAS=[],sacud=0,veneno=0,acido=0,dicaT=0;
function PD(){return window.PIR&&PIR.D?PIR.D():null}
function ang(a){while(a>Math.PI)a-=2*Math.PI;while(a<-Math.PI)a+=2*Math.PI;return a}
function rnd(){return Math.random()}
function som(n){try{if(window.alcSom&&alcSom.tocar)alcSom.tocar(n)}catch(e){}}
function dica(txt,s){if(dicaT>0)return;dicaT=2.5;say(txt,s||3)}

// ---------- inimigo pequeno: minhoca de vísceras ----------
TIPOS.verme={n:'Minhoca de vísceras',minion:true,balas:5,hp:3,vel:35,dano:7,r:5,draw:desenhaVerme,
  // qualquer parte do corpo (cabeça, tronco ou guizo) leva dano de qualquer arma
  partes:function(e){
    var o=[{x:e.x,y:e.y-6,r:7}];
    if(e.ch)for(var k=1;k<e.ch.length;k++)o.push({x:e.ch[k].x,y:e.ch[k].y-4,r:RADV[k]+3});
    return o;
  },
  msgs:['A minhoca crava a boca no meu tornozelo.','Uma bocada rápida na minha perna.','Ela me morde e se enrola no meu pé.'],
  morte:'As minhocas me devoraram aos poucos.'};

// ---------- início da luta ----------
function inicia(){
  var seg=[],x=140;
  for(var k=0;k<NS;k++){seg.push({x:x,y:110});x-=ESP[k+1]||0}
  B={st:'tremer',tm:0,hp:30,max:30,fase:1,a:Math.PI,seg:seg,boca:0,fl:0,rcd:0,cd:4,mast:0,z:230,poc:0,alvo:null,disp:0,dr:0,bm:0};
  POC.length=0;ACID.length=0;BOLAS.length=0;semT=0;semCd=0;
}
function limpa(){
  B=null;POC.length=0;ACID.length=0;BOLAS.length=0;sacud=0;
  if(window.combateLimpa)combateLimpa('pi4');
}
function fase(){return B?B.fase:0}
function velo(){return B.fase===1?50:B.fase===2?55:66}
function giro(){return B.fase===1?2.2:B.fase===2?2.5:3.1}

// ---------- movimento ----------
function mover(v,dt){
  if(B.fix)return;
  var h=B.seg[0],nx=h.x+Math.cos(B.a)*v*dt,ny=h.y+Math.sin(B.a)*v*dt,X0=22,X1=218,Y0=68,Y1=150;
  if(nx<X0||nx>X1){B.a=Math.PI-B.a;nx=Math.max(X0,Math.min(X1,nx))}
  if(ny<Y0||ny>Y1){B.a=-B.a;ny=Math.max(Y0,Math.min(Y1,ny))}
  var mv=Math.hypot(nx-h.x,ny-h.y);h.x=nx;h.y=ny;
  B.poc+=mv;
  if(B.poc>=5){B.poc=0;POC.push({x:h.x,y:h.y,l:1.6,m:1.6});if(POC.length>240)POC.shift()}
  for(var k=1;k<NS;k++){var p=B.seg[k-1],s=B.seg[k],dx=s.x-p.x,dy=s.y-p.y,m=Math.hypot(dx,dy)||1;s.x=p.x+dx/m*ESP[k];s.y=p.y+dy/m*ESP[k]}
}
function virar(tx,ty,w,dt){
  var h=B.seg[0],df=ang(Math.atan2(ty-h.y,tx-h.x)-B.a);
  B.a+=Math.max(-w*dt,Math.min(w*dt,df));
}
function alvoP(){return {x:P.x,y:P.y-4}}
function dist(){var h=B.seg[0];return Math.hypot(P.x-h.x,P.y-4-h.y)}
function morde(){
  var h=B.seg[0],d=dist();
  if(d<16&&B.boca>.6&&!P.dead){
    var M=['A boca se fecha em cima de mim. Sinto os dentes na costela.','Ela me abocanha inteiro por um segundo e me cospe.','Uma mordida enorme. O hálito é de carne podre.'];
    if(API.fere(16,M[Math.floor(rnd()*M.length)],'A boca me devorou. Foi rápido, e quente.',(P.x-h.x)/(d||1)*7,(P.y-4-h.y)/(d||1)*7)){B.mast=1.3;som('abalo')}
  }
}
function persegue(dt){
  var a=alvoP();
  if(B.mast>0){ // acabou de morder: fica parada mastigando, dá tempo de se reposicionar
    B.boca+=((.15+.15*Math.sin(t*14))-B.boca)*Math.min(1,dt*14);return}
  virar(a.x,a.y,giro(),dt);B.a+=Math.sin(t*5)*.7*dt;
  var d=dist();
  mover(velo()*(d<22?.85:1),dt);
  var alvoB=d<50?1:.3+.25*Math.sin(t*8);
  B.boca+=(alvoB-B.boca)*Math.min(1,dt*12);
  morde();
}
function chamaVermes(n){
  var pts=[[30,72],[210,72],[30,146],[210,146],[120,72],[120,148],[70,148],[170,72]].filter(function(p){return Math.hypot(p[0]-P.x,p[1]-P.y)>55});
  for(var k=0;k<n&&pts.length;k++){
    var j=Math.floor(rnd()*pts.length),p=pts.splice(j,1)[0];
    var e=combateInimigo('verme',p[0],p[1],'pi4');if(e){e.ph=rnd()*6}
    if(window.combateFx)combateFx(p[0],p[1]-3,10,'#a8323e');
  }
  som('abalo');
}
// ---------- garantia de munição: sem balas (e sem nenhuma minhoca viva para dropar), caem 2 minhocas pequenas ----------
var semT=0,semCd=0;
function semMun(dt){
  semCd=Math.max(0,semCd-dt);
  var vivos=window.INIM?window.INIM.filter(function(e){return e.sc==='pi4'&&e.k==='verme'&&e.hp>0}).length:0;
  if((pack.bala||0)>0||vivos>0){semT=0;return}
  semT+=dt;
  if(semT>=2&&semCd<=0){semT=0;semCd=8;chamaVermes(2);dica('Sem balas! Duas minhocas saem das rachaduras do chão.',3.5)}
}
function recupera(){B.st='recupera';B.tm=1.4;B.boca=1;sacud=1.2}

// ---------- máquina de estados ----------
function passo(dt){
  var h=B.seg[0];
  B.fl=Math.max(0,B.fl-dt);B.rcd=Math.max(0,B.rcd-dt);B.mast=Math.max(0,B.mast-dt);
  if(B.st!=='tremer'&&B.st!=='cai'&&B.st!=='pousa'&&B.st!=='morre'&&B.st!=='morta')semMun(dt);
  if(B.st==='tremer'){
    B.tm+=dt;sacud=Math.min(1.6,B.tm*.8);
    if(Math.floor(B.tm*9)!==Math.floor((B.tm-dt)*9)&&window.combateFx)combateFx(26+rnd()*188,62+rnd()*80,4,'#8a8478');
    if(B.tm>2.4){B.st='cai';B.tm=0;som('abalo');say('Algo enorme se solta do teto!',3)}
    return;
  }
  if(B.st==='cai'){
    B.tm+=dt;var k=Math.min(1,B.tm/.9);B.z=Math.pow(1-k,2)*230;sacud=1.6+k*.8;
    if(k>=1){
      B.z=0;B.st='pousa';B.tm=0;sacud=3.4;som('abalo');
      if(window.combateFx){combateFx(120,110,26,'#8a8478');combateFx(120,108,14,'#a8323e')}
      var d=Math.hypot(P.x-120,P.y-110);
      if(d<30)API.fere(12,'A onda do impacto me arremessa contra a pedra.','A boca despencou em cima de mim.',(P.x-120)/(d||1)*10,(P.y-110)/(d||1)*10);
    }
    return;
  }
  if(B.st==='pousa'){ // se contorce ao pousar
    B.tm+=dt;B.a+=dt*3;mover(14,dt);B.boca+=(.8-B.boca)*Math.min(1,dt*8);
    if(B.tm>1.3){B.st='persegue';B.cd=4.5}
    return;
  }
  if(B.st==='persegue'){
    persegue(dt);
    if(B.fase>=2){B.cd-=dt;if(B.cd<=0){
      // escolhe o canto mais distante do jogador para recuar
      var C=[[34,76],[206,76],[34,144],[206,144]],best=C[0],bd=-1;
      C.forEach(function(c){var dd=Math.hypot(c[0]-P.x,c[1]-P.y);if(dd>bd){bd=dd;best=c}});
      B.alvo={x:best[0],y:best[1]};B.st='recua';B.tm=2.4;
    }}
    return;
  }
  if(B.st==='recua'){
    B.tm-=dt;virar(B.alvo.x,B.alvo.y,giro()*1.2,dt);mover(velo()*1.1,dt);B.boca+=(.2-B.boca)*Math.min(1,dt*8);
    if(Math.hypot(B.alvo.x-h.x,B.alvo.y-h.y)<14||B.tm<=0){B.st='cospe';B.tm=.9;B.disp=0}
    return;
  }
  if(B.st==='cospe'){ // vira para o jogador, abre a boca (brilho verde) e cospe
    B.tm-=dt;var a=alvoP();virar(a.x,a.y,8,dt);B.boca+=(1-B.boca)*Math.min(1,dt*10);
    if(B.tm<=.4&&!B.disp){
      B.disp=1;var dx=a.x-h.x,dy=P.y-h.y,m=Math.hypot(dx,dy)||1;
      BOLAS.push({x:h.x,y:h.y,sx:h.x,sy:h.y,tx:P.x,ty:P.y,vx:dx/m*125,vy:dy/m*125,tot:m/125,tt:0});som('ataque');
    }
    if(B.tm<=0){B.st='persegue';B.cd=B.fase===2?5+rnd()*2:3+rnd()*1.5}
    return;
  }
  if(B.st==='atordoada'){ // contorcendo, boca aberta: hora do tiro
    B.tm-=dt;B.a+=Math.sin(t*3)*3*dt;mover(16,dt);B.boca+=(1-B.boca)*Math.min(1,dt*10);
    if(Math.floor(t*4)!==Math.floor((t-dt)*4)&&window.combateFx)combateFx(h.x+Math.cos(B.a)*8,h.y-4,2,'#cfe8c8');
    if(B.tm<=0){B.st='persegue';B.rcd=2.5;B.cd=3;say('Ela se recompõe e volta a atacar.',3)}
    return;
  }
  if(B.st==='recupera'){
    B.tm-=dt;B.a+=dt*4;mover(10,dt);sacud=Math.max(sacud,.9);
    if(B.tm<=0){
      if(B.hp<=0){B.st='morre';B.tm=3.2;som('abalo')}
      else{B.fase=B.hp<=10?3:2;B.st='chama';B.tm=1.2;chamaVermes(B.fase===2?2:3);dica(B.fase===2?'A boca chia e duas minhocas saem das rachaduras!':'A boca urra e mais três minhocas rastejam para fora!',4)}
    }
    return;
  }
  if(B.st==='chama'){
    B.tm-=dt;B.a+=dt*2.5;B.boca=.9;sacud=Math.max(sacud,.6);
    if(B.tm<=0){B.st='persegue';B.rcd=1.5;B.cd=B.fase===2?4:2.5}
    return;
  }
  if(B.st==='morre'){
    B.tm-=dt;B.a+=dt*5;mover(8,dt);sacud=1.8;B.boca=1;
    if(Math.floor(t*8)!==Math.floor((t-dt)*8)){var s=B.seg[Math.floor(rnd()*NS)];if(window.combateFx)combateFx(s.x,s.y-6,10,'#a8323e')}
    if(B.tm<=0){
      B.seg.forEach(function(s){if(window.combateFx)combateFx(s.x,s.y-6,14,'#a8323e')});
      window.INIM.forEach(function(e){if(e.sc==='pi4'&&e.k==='verme'&&e.hp>0){e.hp=0;e.flash=0;if(window.combateFx)combateFx(e.x,e.y-3,10,'#a8323e')}});
      var d=PD();if(d)d.boss=2;
      POC.length=0;ACID.length=0;BOLAS.length=0;B=null;sacud=2.5;som('abalo');
      say('A Boca se desfaz numa poça escura. As portas de pedra se soltam.',6);
      try{lembrar('pi_boca','Pirâmide Ônix','Derrubei a Boca no centro da pirâmide: acertei o guizo, atirei dentro da boca três vezes e enfrentei as minhocas que ela chamou.')}catch(e){}
    }
    return;
  }
}

// ---------- veneno, ácido e bolas de ácido ----------
function perigos(dt){
  var k,p,dentro;
  for(k=POC.length-1;k>=0;k--){p=POC[k];p.l-=dt;if(p.l<=0)POC.splice(k,1)}
  for(k=ACID.length-1;k>=0;k--){p=ACID[k];p.l-=dt;if(p.l<=0)ACID.splice(k,1)}
  if(!P.dead){
    dentro=POC.some(function(p){return Math.hypot(P.x-p.x,P.y-p.y)<7});
    if(dentro){veneno+=dt;if(veneno>=.6){veneno=0;P.V-=3;flash=.2;morteMsg='O veneno do rastro da Boca me consumiu por dentro.';dica('O rastro vermelho queima! Sair de cima dele!',2.5)}}else veneno=Math.max(0,veneno-dt);
    dentro=ACID.some(function(p){return Math.hypot(P.x-p.x,P.y-p.y)<p.r*.9});
    if(dentro){acido+=dt;if(acido>=.5){acido=0;P.V-=5;flash=.2;morteMsg='O ácido da Boca me corroeu até os ossos.'}}else acido=Math.max(0,acido-dt);
  }
  for(k=BOLAS.length-1;k>=0;k--){
    var b=BOLAS[k];b.tt+=dt;b.x+=b.vx*dt;b.y+=b.vy*dt;
    var hitP=!P.dead&&Math.hypot(P.x-b.x,P.y-b.y)<9;
    var chegou=b.tt>=b.tot||Math.hypot(b.tx-b.x,b.ty-b.y)<4;
    if(hitP||chegou){
      if(hitP)API.fere(14,'Uma bola de ácido me acerta em cheio e a pele derrete.','O ácido da Boca me corroeu até os ossos.',(P.x-b.sx)/(Math.hypot(P.x-b.sx,P.y-b.sy)||1)*5,(P.y-b.sy)/(Math.hypot(P.x-b.sx,P.y-b.sy)||1)*5);
      ACID.push({x:b.x,y:b.y,l:6,m:6,r:14});if(ACID.length>8)ACID.shift();
      if(window.combateFx)combateFx(b.x,b.y-3,10,'#8ac040');som('abalo');
      BOLAS.splice(k,1);
    }
  }
}

// ---------- alvos de dano: guizo (qualquer arma) e boca aberta (só tiro) ----------
function ratPos(){
  var a=B.seg[NS-1],b=B.seg[NS-2],dx=a.x-b.x,dy=a.y-b.y,m=Math.hypot(dx,dy)||1,j=B.st==='atordoada'?2:.6;
  return {x:a.x+dx/m*5+Math.sin(t*60)*j,y:a.y+dy/m*5};
}
function cabecaP(){var h=B.seg[0];return {x:h.x+Math.cos(B.a)*7,y:h.y+Math.sin(B.a)*7}}
var dicaFacao=0;
combateAlvo({sc:'pi4',on:function(){return !!B&&B.st==='atordoada'},x:function(){return cabecaP().x},y:function(){return cabecaP().y-6},r:12,
  hit:function(dano){
    if(!B||B.st!=='atordoada')return;
    if(dano<6){if(dicaFacao<=0){dicaFacao=2;say('A lâmina não alcança a garganta dela. Só um tiro forte dentro da boca resolve.',3.5)}return}
    B.hp-=dano;B.fl=.35;
    if(window.combateFx){var h=B.seg[0];combateFx(h.x,h.y-6,16,'#a8323e');combateFx(h.x,h.y-6,8,'#f0e8d0')}
    som('abalo');recupera();
  }});
combateAlvo({sc:'pi4',on:function(){return !!B&&(B.st==='persegue'||B.st==='recua'||B.st==='cospe')&&B.rcd<=0},x:function(){return ratPos().x},y:function(){return ratPos().y-6},r:8,
  hit:function(dano){
    if(!B)return;
    B.st='atordoada';B.tm=B.fase===1?6:B.fase===2?5.5:5;B.fl=.3;B.boca=1;BOLAS.length=0;sacud=.9;som('abalo');
    var r=ratPos();if(window.combateFx)combateFx(r.x,r.y-6,8,'#c9a24a');
    say('Acertei o guizo! Ela se contorce de boca escancarada. Agora: atirar dentro da boca!',5);
    if(window.combateArma&&combateArma()!=='bacamarte')dicaT=0;
  }});

// ---------- desenho ----------
function setor(cx,cy,a0,a1,len,c){
  var n=Math.max(2,Math.ceil(Math.abs(a1-a0)*len*.9));
  for(var k=0;k<=n;k++){var a=a0+(a1-a0)*k/n;pkLine(c,cx,cy,cx+Math.cos(a)*len,cy+Math.sin(a)*len)}
}
function cabeca(hx,hy,a,boca,fl,s){
  hx=Math.round(hx);hy=Math.round(hy);
  var r=Math.max(2,Math.round(10*s)),gap=.07+boca*.95,L=Math.max(4,Math.round(15*s)),k,base=fl?'#fff0f0':'#c04650',lab=fl?'#ffd8d8':'#9a2e3a';
  pkDisc(fl?'#ffd8d8':'#4a0e16',hx,hy,r+1,r+1);pkDisc(base,hx,hy,r,r);
  setor(hx,hy,a+gap,a+gap+.55,L-1,lab);setor(hx,hy,a-gap-.55,a-gap,L-1,lab); // lábios grossos
  setor(hx,hy,a-gap,a+gap,L,'#16040a');                                      // goela
  if(boca>.3)setor(hx,hy,a-gap*.5,a+gap*.5,Math.round(L*.62),'#d8607a');     // língua
  for(k=0;k<4;k++){ // dentes
    var rr=(5+k*2.6)*s;
    [a-gap,a+gap].forEach(function(ea){
      var px=hx+Math.cos(ea)*rr,py=hy+Math.sin(ea)*rr,ax=hx+Math.cos(a)*rr,ay=hy+Math.sin(a)*rr,dx=ax-px,dy=ay-py,m=Math.hypot(dx,dy)||1;
      pkLine('#f0e8d0',px,py,px+dx/m*Math.max(1.5,3*s),py+dy/m*Math.max(1.5,3*s));
    });
  }
  pkDisc(fl?'#fff':'#e07a84',hx-Math.round(r*.35),hy-Math.round(r*.45),Math.max(1,Math.round(r*.22)),Math.max(1,Math.round(r*.16)));
}
function guizo(x,y,esc,jit){
  x=Math.round(x+jit);y=Math.round(y);
  var r=Math.max(2,Math.round(3.4*esc));
  pkDisc('#14100a',x,y,r+1,r+1);pkDisc('#c9a24a',x,y,r,r);pkDisc('#e8c870',x-1,y-1,Math.max(1,r-2),Math.max(1,r-2));
  R('#8a6a20',x-r,y+1,r*2+1,1);R('#14100a',x-r,y-1,r*2+1,1);
}
// desenha uma minhoca: pos[i] (chão), rad[i], ângulo da cabeça, boca 0..1, flash, elevação, guizo, escala
function minhoca(pos,rad,a,boca,fl,yo,esc,ond){
  var n=pos.length,i,P2=[];
  for(i=0;i<n;i++){
    var o=0;
    if(ond&&i>0){var q=pos[i-1],dx=pos[i].x-q.x,dy=pos[i].y-q.y,m=Math.hypot(dx,dy)||1;o=Math.sin(t*10-i*.85)*ond*(1+i*.12);P2[i]={x:pos[i].x-dy/m*o,y:pos[i].y+dx/m*o}}
    else P2[i]={x:pos[i].x,y:pos[i].y};
  }
  for(i=0;i<n;i+=2){var r2=Math.round(rad[i]);g.globalAlpha=.5;pkDisc('#000',Math.round(P2[i].x),Math.round(P2[i].y),r2+1,Math.max(1,Math.round((r2+1)*.45)));g.globalAlpha=1}
  // guizo na ponta do rabo
  var a1=P2[n-1],b1=P2[n-2],gx=a1.x-b1.x,gy=a1.y-b1.y,gm=Math.hypot(gx,gy)||1,jit=(ond?2:.7)*Math.sin(t*60);
  var gX=a1.x+gx/gm*5*esc,gY=a1.y+gy/gm*5*esc-yo;
  guizo(a1.x+gx/gm*2.5*esc,a1.y+gy/gm*2.5*esc-yo,esc*.8,jit);guizo(gX,gY,esc,jit);guizo(gX+gx/gm*3*esc,gY+gy/gm*3*esc,esc*.8,jit);
  for(i=n-1;i>=1;i--){
    var s=P2[i],rr=Math.max(1,Math.round(rad[i])),x=Math.round(s.x),y=Math.round(s.y-yo);
    pkDisc(fl?'#ffd8d8':'#4a0e16',x,y,rr+1,rr+1);
    pkDisc(fl?'#fff0f0':(i%2?'#b03640':'#a02e3a'),x,y,rr,rr);
    if(rr>=2){
      pkDisc(fl?'#fff':'#d8707a',x-Math.round(rr*.3),y-Math.round(rr*.4),Math.max(1,Math.round(rr*.35)),Math.max(1,Math.round(rr*.25)));
      R('#7a1420',x-rr+1,y+Math.round(rr*.25),rr*2-1,1);
      if(rr>=4){R('#5a1018',x+(i%2?-1:2),y-rr+1,1,2);R('#e0909a',x+(i%2?rr-2:-rr+1),y,1,1);R('#5a1018',x-2+(i%3),y+rr-2,2,1)}
    }
  }
  cabeca(P2[0].x,P2[0].y-yo,a,boca,fl,rad[0]/9.2);
}
function posBoss(){var o=[];for(var k=0;k<NS;k++)o.push({x:B.seg[k].x,y:B.seg[k].y});return o}
function desenhaBoss(){
  if(!B)return;
  if(B.st==='tremer')return;
  var c=B.st==='cai';
  if(c){var kk=1-B.z/230;g.globalAlpha=.55*kk;pkDisc('#000',120,112,Math.round(6+kk*34),Math.round(3+kk*14));g.globalAlpha=1}
  minhoca(posBoss(),RAD,B.a,B.boca,B.fl>0,6+(c?B.z:0),1,(B.st==='atordoada'||B.st==='recupera'||B.st==='morre')?2.6:(B.st==='chama'?1.6:0));
}
function desenhaVerme(e){
  if(e.hp<=0)return;
  var x=e.x,y=e.y;
  if(e.nasc<1){g.globalAlpha=.8;pkDisc('#4a0e16',Math.round(x),Math.round(y),7,3);pkDisc('#a8323e',Math.round(x),Math.round(y),5,2);g.globalAlpha=1}
  if(!e.ch){e.ch=[];for(var k=0;k<NV;k++)e.ch.push({x:x-k*2,y:y});e.va=0}
  var h=e.ch[0],mv=Math.hypot(x-h.x,y-h.y);if(mv>.05)e.va=Math.atan2(y-h.y,x-h.x);
  h.x=x;h.y=y;
  for(var j=1;j<NV;j++){var p=e.ch[j-1],s=e.ch[j],dx=s.x-p.x,dy=s.y-p.y,m=Math.hypot(dx,dy)||1;s.x=p.x+dx/m*ESPV[j];s.y=p.y+dy/m*ESPV[j]}
  var d=Math.hypot(P.x-x,P.y-4-y),boca=d<26?1:.35+.3*Math.sin(t*9+e.ph);
  var pos=e.ch.map(function(q){return {x:q.x,y:q.y}});
  minhoca(pos,RADV,e.va,boca,e.flash>0,3*(e.nasc<1?e.nasc:1),.55,0);
}

// ---------- chão (por baixo de tudo): rastro venenoso e poças de ácido ----------
function chao(){
  POC.forEach(function(p){
    var a=Math.max(0,p.l/p.m);g.globalAlpha=.7*a;
    pkDisc('#6a0c18',Math.round(p.x),Math.round(p.y),7,4);pkDisc('#c0283a',Math.round(p.x),Math.round(p.y),4,2);
    g.globalAlpha=a>.5?.8:.4;R('#ff6a7a',Math.round(p.x)-1,Math.round(p.y)-1,2,1);g.globalAlpha=1;
  });
  ACID.forEach(function(p){
    var a=Math.min(1,p.l/1.5);g.globalAlpha=.75*a;
    pkDisc('#2f5a14',Math.round(p.x),Math.round(p.y),p.r,Math.round(p.r*.55));pkDisc('#5a9a24',Math.round(p.x),Math.round(p.y),Math.round(p.r*.7),Math.round(p.r*.38));
    g.globalAlpha=a;
    for(var k=0;k<4;k++){var bt=(t*1.3+k*.27+p.x*.1)%1,bx=Math.round(p.x+Math.sin(k*2.1+p.y)*p.r*.6),by=Math.round(p.y+Math.cos(k*1.7)*p.r*.3);if(bt<.5)R('#c8f060',bx,by-Math.round(bt*4),1+(bt<.25?1:0),1)}
    g.globalAlpha=1;
  });
}
function bolas(){
  BOLAS.forEach(function(b){
    var pr=Math.min(1,b.tt/b.tot),arco=Math.sin(pr*Math.PI)*14,x=Math.round(b.x),y=Math.round(b.y-6-arco);
    g.globalAlpha=.4;pkDisc('#000',x,Math.round(b.y),3,1);g.globalAlpha=1;
    pkDisc('#2f5a14',x,y,4,4);pkDisc('#8ac040',x,y,3,3);pkDisc('#d8f080',x-1,y-1,1,1);
  });
  if(B&&B.st==='cospe'){var h=B.seg[0],k2=1-Math.max(0,B.tm-.4)/.5;g.globalAlpha=.3+.4*Math.sin(t*30);pkDisc('#8ac040',Math.round(h.x+Math.cos(B.a)*10),Math.round(h.y+Math.sin(B.a)*10-6),Math.round(3+k2*3),Math.round(3+k2*3));g.globalAlpha=1}
}
function barra(){
  if(!B||B.st==='tremer'||B.st==='cai')return;
  var bx=cam+30,by=camY+8,w=180,hp=Math.max(0,B.hp);
  R('#000000cc',bx-2,by-2,w+4,12);R('#3a1018',bx,by,w,6);R('#d8404e',bx,by,Math.round(w*hp/B.max),6);R('#ff9aa4',bx,by,Math.round(w*hp/B.max),1);
  R('#000',bx+Math.round(w/3)-1,by,1,6);R('#000',bx+Math.round(w*2/3)-1,by,1,6);
  g.fillStyle='#f4f0e8';g.font='bold 7px monospace';g.fillText('A Boca',bx+2,by+16);
}

// ---------- ligações com o jogo ----------
var up=update;
update=function(dt){
  var r=up.apply(this,arguments);
  try{
    dt=Math.min(dt,.05);dicaT=Math.max(0,dicaT-dt);dicaFacao=Math.max(0,dicaFacao-dt);
    sacud=Math.max(0,sacud-dt*1.4);
    if(sc!=='pi4'){if(B||POC.length||ACID.length)limpa();return r}
    if(!API.livre())return r;
    if(!B){var d=PD();if(d&&d.fim&&!d.boss)inicia();return r}
    passo(dt);
    if(B)perigos(dt);else{POC.length=0}
  }catch(e){console.error(e)}
  return r;
};
var ca=window.combateAtras;
window.combateAtras=function(){
  if(ca)ca.apply(this,arguments);
  try{if(sc==='pi4'&&B&&B.seg[0].y<P.y)desenhaBoss()}catch(e){}
};
var ds=drawSparks;
drawSparks=function(){
  ds.apply(this,arguments);
  try{if(sc==='pi4'){if(B&&B.seg[0].y>=P.y)desenhaBoss();bolas();barra()}}catch(e){console.error(e)}
};
var rs=reset;
reset=function(){B=null;POC.length=0;ACID.length=0;BOLAS.length=0;sacud=0;return rs.apply(this,arguments)};
var tr0=window.alcTremor;
window.alcTremor=function(){return (tr0?tr0.apply(this,arguments):0)+(sacud>0&&sc==='pi4'?Math.sin(performance.now()/1000*70)*Math.min(3,sacud):0)};

window.BOCA={ativo:function(){return !!B&&B.st!=='morta'},chao:chao,estado:function(){return B},inicia:inicia,limpa:limpa,
  perigos:function(){return {poc:POC.length,acid:ACID.length,bolas:BOLAS.length}},
  cabecaP:function(){return B?cabecaP():null},ratPos:function(){return B?ratPos():null}};
// a luta da Boca está em andamento (as portas ficam trancadas)
window.bossBoca=function(){return sc==='pi4'&&!!B};
})();
