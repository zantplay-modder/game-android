// ================= DANÇAR NA PISTA DA ECLIPSE (sem recompensa nenhuma: só dançar) =================
// Chegue na pista e aperte E (ou o botão de ação). Setas/WASD (ou o direcional do celular) escolhem o passo; E (ou o botão de ação) sai; Esc abre o menu de pausa como sempre.
// Os passos seguem a batida da música (123 BPM, a batida começa em 0:17).
(function(){
'use strict';
var BPM=123,INI=17;
var D=window.alcDanca={on:false,t:0,passo:'base',aviso:0};
function okSc(){return sc==='boate'||sc==='bailao'||(sc==='favela'&&window.quadraNaFesta&&quadraNaFesta())}
function fase(){ // posição na batida (0..∞): usa o relógio da música se ela estiver tocando, senão o do jogo
  if(sc==='bailao'||sc==='favela'){try{var f=alcSom.bailao();if(f&&f.tocando&&f.t!=null)return (f.t-.38)*130.4/60}catch(e){}return t*130.4/60}
  try{var b=alcSom&&alcSom.boate&&alcSom.boate();if(b&&b.tocando&&b.t!=null)return (b.t-INI)*BPM/60}catch(e){}
  return t*BPM/60;
}
function entrada(){
  var dx=0,dy=0;
  if(typeof keys==='object'){dx=(keys.ArrowRight||keys.d?1:0)-(keys.ArrowLeft||keys.a?1:0);dy=(keys.ArrowDown||keys.s?1:0)-(keys.ArrowUp||keys.w?1:0)}
  if(typeof touch==='object'&&touch){dx+=(touch.r?1:0)-(touch.l?1:0);dy+=(touch.d?1:0)-(touch.u?1:0)}
  return [dx,dy];
}
D.comeca=function(){
  if(D.on||dlg||P.dead||!okSc())return;
  D.on=true;D.t=0;D.passo='base';D.aviso=1;ui=true;
  if(typeof keys==='object')keys.ArrowLeft=keys.ArrowRight=keys.ArrowUp=keys.ArrowDown=keys.a=keys.d=keys.w=keys.s=false;
  if(sc==='bailao')P.x=Math.max(150,Math.min(250,P.x));else if(sc==='boate')P.x=Math.max(70,Math.min(170,P.x));pFace.x=0;pFace.y=1;
};
D.para=function(){if(!D.on)return;D.on=false;ui=false;if(typeof cd==='number')cd=.4};
D.passoDe=function(){var m=entrada();return m[1]<0?'cima':m[1]>0?'baixo':m[0]<0?'esq':m[0]>0?'dir':'base'};
// o jogador desenhado dançando; devolve true se desenhou
D.desenha=function(px,py){
  if(!D.on)return false;
  var b=fase(),n=Math.floor(b),s=n%2,fr=b-n,pulso=fr<.3?1:0,p=D.passo,J=AP.J,JS=AP.JS,JL=AP.JL,PEL='#c9a07a',CAB='#1a1410';
  var dx=0,agacha=0,bobv=pulso;
  if(p==='baixo')agacha=2;
  if(p==='esq')dx=s?-1:0;if(p==='dir')dx=s?1:0;
  var x=px+dx,hy=py-bobv+agacha;
  R('#00000050',px-5,py+1,10,2);
  // pernas (afastadas no passo da vez)
  var ab=p==='baixo'?2:s?1:0;
  R(AP.C,x-4-ab,py-2-agacha,3,4+agacha);R(AP.C,x+1+ab,py-2-agacha,3,4+agacha);
  R('#14110e',x-4-ab,py+1,3,1);R('#14110e',x+1+ab,py+1,3,1);
  // tronco
  R(J,x-5,hy-8,10,6);R(JL,x-3,hy-8,6,1);R(JS,x-4,hy-3,8,1);if(AP.terno)AP.peito(x-5,hy-8,10,6);else{R(AP.JG,x-1,hy-8,2,1);R(AP.JZ,x,hy-7,1,4)}
  // braços conforme o passo
  var o=s?1:0;
  if(p==='cima'){ // as duas mãos para o alto, uma mais alta que a outra
    R(J,x-6,hy-14-o,1,7);R(PEL,x-6,hy-15-o,1,1);R(J,x+5,hy-15+o,1,7);R(PEL,x+5,hy-16+o,1,1);
  }else if(p==='esq'){
    R(J,x-9,hy-7,4,1);R(PEL,x-10,hy-7,1,1);R(J,x+4,hy-9-o*2,1,5);R(PEL,x+4,hy-10-o*2,1,1);
  }else if(p==='dir'){
    R(J,x+5,hy-7,4,1);R(PEL,x+9,hy-7,1,1);R(J,x-5,hy-9-o*2,1,5);R(PEL,x-5,hy-10-o*2,1,1);
  }else if(p==='baixo'){
    R(J,x-8,hy-5,3,1);R(PEL,x-9,hy-5,1,1);R(J,x+5,hy-5,3,1);R(PEL,x+8,hy-5,1,1);
  }else{ // passo básico: braços balançando no ritmo
    R(J,x-6,hy-8+o*2,1,4);R(PEL,x-6,hy-4+o*2,1,1);R(J,x+5,hy-8+(1-o)*2,1,4);R(PEL,x+5,hy-4+(1-o)*2,1,1);
  }
  // cabeça (olhando de frente, balançando junto)
  var hx=x+(p==='esq'?-1:p==='dir'?1:0);
  R(PEL,hx-4,hy-12,8,5);R(CAB,hx-4,hy-12,1,2);R(CAB,hx+3,hy-12,1,2);
  R('#14110e',hx-2,hy-10,1,1);R('#14110e',hx+1,hy-10,1,1);R('#a07a5a',hx-2,hy-9,1,1);R('#a07a5a',hx+1,hy-9,1,1);R('#8a5a44',hx-1,hy-8,2,1);
  R(CAB,hx-4,hy-14,8,3);R('#3a2c22',hx-3,hy-14,4,1);
  // luzinhas ao redor, no ritmo
  if(pulso){g.globalAlpha=.5;R('#3dc4a8',px-12,hy-12,1,1);R('#ff5a9a',px+11,hy-9,1,1);R('#e8c14a',px-9,hy-2,1,1);g.globalAlpha=1}
  return true;
};
D.avisa=function(){ // dica na tela, some depois de alguns segundos
  if(!D.on||D.aviso<=0)return;
  g.globalAlpha=Math.min(1,D.aviso);g.font='bold 7px monospace';g.textAlign='center';
  g.fillStyle='#000';g.fillText('Setas: passos   E: parar',121,171);g.fillStyle='#f0e8ff';g.fillText('Setas: passos   E: parar',120,170);
  g.textAlign='left';g.globalAlpha=1;
};
// ---- ligações ----
// E / Enter / espaço / botão de ação: para de dançar (em vez de falar com alguém)
var oa=act;act=function(){if(D.on){if(D.t>.5)D.para();return}return oa.apply(this,arguments)};
var up=update;update=function(dt){
  var r=up.apply(this,arguments);
  try{
    if(D.on){
      if(!okSc()||P.dead||dlg)D.para();
      else{D.t+=dt;D.passo=D.passoDe();if(D.aviso>0&&D.t>4)D.aviso-=dt}
    }
  }catch(e){}
  return r;
};
// o ponto da pista onde se dança (nada de recompensa: só a animação)
OBS.boate.push({x:150,y:124,my:-18,r:22,hide:function(){return D.on},f:function(){
  if(dlg||P.dead||ui)return;
  say('Você se joga na pista.',2.5);D.comeca();
}});
})();
