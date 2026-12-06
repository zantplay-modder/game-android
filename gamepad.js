// ================= CONTROLE (Xbox e similares) =================
// Arquivo separado, como o touch.js: lê o controle e o traduz para as mesmas teclas do jogo.
//   analógico esquerdo ou direcional = andar (o analógico anda mais devagar quando inclinado só um pouco)
//   A = agir (E) · B ou Start = menu/fechar (Esc) · Y ou Back = mochila (I)
//   X = o F padrão do teclado (ataca com a arma equipada, sobe a marcha, sai do carro), sem gastar item
//   LB = usa o item do quadrado da esquerda da tela (o R) · RB = usa o item do quadrado da direita (o F); só itens, nunca outras ações
//   A pé: LT ou RT = correr · Dirigindo (câmbio manual): RT = sobe a marcha, LT = desce; o resto dos botões não faz nada
//   Menus (mochila, lojas, escolhas de diálogo, notebook, pausa): direcional/analógico move o destaque amarelo, A confirma, B fecha,
//   LB/RB trocam as abas da mochila.
// Para remover o suporte a controle, basta apagar este arquivo e a linha que o carrega.
(function(){
'use strict';
var ZM=.22,LIM=.5; // zona morta do analógico e limiar para virar "tecla"
var DIRS=[['ArrowLeft'],['ArrowRight'],['ArrowUp'],['ArrowDown']];
var BOTOES={0:'e',1:'Escape',9:'Escape',3:'i',8:'i',2:'f',6:'Shift'};
var tec={},ligado=false;
window.padVec={x:0,y:0,m:0};
window.padLigado=function(){return ligado}; // para avisos na tela falarem em "A" e "analógico" quando há controle
function tecla(k,down){
  if(!!tec[k]===down)return;tec[k]=down;
  try{var ev=new KeyboardEvent(down?'keydown':'keyup',{key:k,bubbles:true,cancelable:true});ev.pad=true;window.dispatchEvent(ev)}catch(e){}
}
var marchaAnt={u:false,d:false};
function toque(k){tecla(k,true);tecla(k,false)} // um aperto só (troca de marcha)
function pega(){
  var l=navigator.getGamepads?navigator.getGamepads():[];
  for(var i=0;i<l.length;i++)if(l[i]&&l[i].connected)return l[i];
  return null;
}

// ---------- menus: destaque e navegação por controle ----------
var OV=['#av','#mn','#nb','#bag','#mm'],SEL='button:not(:disabled),.tab,[data-ap],[data-a],[data-j]',foco=null,idx=0,ovAtivo=null,rep={d:null,t:0};
var css=document.createElement('style');
css.textContent='body.padmode #nb .ic.ok.f:not(.padf){background:#12306a}.padf{outline:3px solid #ffd54a!important;outline-offset:1px;box-shadow:0 0 0 5px #000a!important;position:relative;z-index:2}';
document.head.appendChild(css);
function visivel(e){
  if(!e||!e.isConnected)return false;
  for(var n=e;n&&n!==document.body;n=n.parentElement){if(n.hidden)return false;var cs=getComputedStyle(n);if(cs.display==='none'||cs.visibility==='hidden')return false}
  var r=e.getBoundingClientRect();return r.width>0&&r.height>0;
}
function overlay(){
  for(var i=0;i<OV.length;i++){var e=document.querySelector(OV[i]);if(e&&visivel(e)){if(OV[i]==='#bag'&&!e.innerHTML.trim())continue;return e}}
  return null;
}
function lista(ov){return Array.prototype.filter.call(ov.querySelectorAll(SEL),function(e){return visivel(e)&&!e.disabled})}
// onde o destaque começa: no notebook é a aba "Ajuda"; nos demais, o primeiro botão
function inicial(ov,L){
  if(ov.id==='nb'){var a=ov.querySelector('[data-a="ajuda"]');if(a&&L.indexOf(a)>=0)return a}
  return L[0];
}
function marca(e){
  if(foco&&foco!==e)foco.classList.remove('padf');
  foco=e;if(e){e.classList.add('padf');try{e.scrollIntoView({block:'nearest'})}catch(x){}}
}
function centro(e){var r=e.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2,r:r}}
function mover(ov,dir){
  var L=lista(ov);if(!L.length)return;
  if(!foco||!foco.isConnected||L.indexOf(foco)<0){marca(L[Math.min(idx,L.length-1)]);return}
  var c=centro(foco),melhor=null,bs=1e9;
  L.forEach(function(e){
    if(e===foco)return;var k=centro(e),dx=k.x-c.x,dy=k.y-c.y,ok,sc;
    if(dir==='d'){ok=dy>3;sc=dy+Math.abs(dx)*2}
    else if(dir==='u'){ok=dy<-3;sc=-dy+Math.abs(dx)*2}
    else if(dir==='r'){ok=dx>3;sc=dx+Math.abs(dy)*2}
    else{ok=dx<-3;sc=-dx+Math.abs(dy)*2}
    if(ok&&sc<bs){bs=sc;melhor=e}
  });
  if(melhor){marca(melhor);idx=L.indexOf(melhor)}
}
function clica(){if(foco&&foco.isConnected){try{foco.click()}catch(e){}}}
var ant={},bloq={},itemAnt={};
function menus(ov,bt,dirAtual,agora){
  // entrou num menu novo: solta as setas e põe o destaque no primeiro botão
  if(ov!==ovAtivo){ovAtivo=ov;idx=0;ant={};for(var q=0;q<17;q++)ant[q]=bt(q);if(foco)foco.classList.remove('padf');foco=null;rep={d:null,t:0};
    ['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','e','f','r','Shift'].forEach(function(k){tecla(k,false)});
    document.body.classList.add('padmode');
    var L=lista(ov);if(L.length)marca(inicial(ov,L))}
  if(!foco||!foco.isConnected||!visivel(foco)){var L2=lista(ov);if(L2.length)marca(L2[Math.min(idx,L2.length-1)])}
  // direção com repetição
  if(dirAtual!==rep.d){rep.d=dirAtual;rep.t=agora+350;if(dirAtual)mover(ov,dirAtual)}
  else if(dirAtual&&agora>=rep.t){rep.t=agora+130;mover(ov,dirAtual)}
  function borda(i){var on=bt(i),f=on&&!ant[i];ant[i]=on;return f}
  if(borda(0))clica();                       // A confirma
  if(borda(1)||borda(9)){ // B ou Start fecha (mochila e lojas fecham direto, para a pausa não abrir junto)
    if((ov.id==='bag'||ov.id==='mm')&&typeof bagOpen!=='undefined'&&bagOpen&&typeof toggleBag==='function')toggleBag();
    else{tecla('Escape',true);tecla('Escape',false)}
  }
  if(borda(3)||borda(8)){tecla('i',true);tecla('i',false)}            // Y ou Back: mochila
  var lb=borda(4),rb=borda(5);
  if(ov.id==='mm'&&typeof mmAba==='function'){if(lb)mmAba(-1);if(rb)mmAba(1)}
}
function passo(){
  var p=pega();
  if(!p){
    if(ligado){ligado=false;for(var k in tec)if(tec[k])tecla(k,false);window.padVec={x:0,y:0,m:0}}
    return;
  }
  if(!ligado){ligado=true;try{if(typeof say==='function')say('Controle conectado.',2)}catch(e){}}
  var b=p.buttons||[],ax=p.axes||[];
  function bt(i){return !!(b[i]&&(b[i].pressed||b[i].value>.5))}
  var ov=overlay();
  // direção: analógico com zona morta (radial) ou direcional
  var x=ax[0]||0,y=ax[1]||0,mag=Math.hypot(x,y),m=0;
  if(mag>ZM){m=Math.min(1,(mag-ZM)/(1-ZM));x=x/mag;y=y/mag}else{x=0;y=0}
  var dx=(bt(15)?1:0)-(bt(14)?1:0),dy=(bt(13)?1:0)-(bt(12)?1:0);
  if(dx||dy){var h=Math.hypot(dx,dy);x=dx/h;y=dy/h;m=1}
  if(ov){
    window.padVec={x:0,y:0,m:0};
    ['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].forEach(function(k){tecla(k,false)});tecla('Shift',false);tecla('e',false);tecla('f',false);tecla('r',false);
    var dir=Math.abs(x*m)>=Math.abs(y*m)?(x*m>LIM?'r':x*m<-LIM?'l':null):(y*m>LIM?'d':y*m<-LIM?'u':null);
    menus(ov,bt,dir,performance.now());return;
  }
  if(ovAtivo){document.body.classList.remove('padmode');ovAtivo=null;if(foco)foco.classList.remove('padf');foco=null;ant={};bloq={};for(var i2=0;i2<17;i2++)if(bt(i2))bloq[i2]=true;itemAnt={}} // saiu do menu: os botões ainda apertados não valem como novos
  window.padVec={x:x*m,y:y*m,m:m};
  var dirg=typeof dirigindo!=='undefined'&&dirigindo,rt=bt(7);
  tecla('ArrowLeft',x*m<-LIM);tecla('ArrowRight',x*m>LIM);tecla('ArrowUp',y*m<-LIM);tecla('ArrowDown',y*m>LIM);
  // botões (Shift pode vir de mais de um botão)
  var sh=false,vistos={};
  for(var i in BOTOES){
    if(bloq[i]){if(bt(+i))continue;delete bloq[i]}
    var k=BOTOES[i],on=bt(+i);
    if(k==='Shift'){sh=sh||on;continue}
    vistos[k]=vistos[k]||on;
  }
  if(dirg)vistos.f=false; // dirigindo, o X não faz nada (a marcha é só nos gatilhos)
  for(var k2 in vistos){
    var antes=!!tec[k2];tecla(k2,vistos[k2]);
    if(k2==='f'&&vistos[k2]&&!antes&&!(typeof ui!=='undefined'&&ui)&&typeof dirigindo!=='undefined'&&!dirigindo&&window.combateArma&&combateArma()&&window.combateAtaca)combateAtaca(); // X ataca com a arma equipada
  }
  // LB e RB: só atalhos de item
  [[4,'R'],[5,'F']].forEach(function(q){
    var on=bt(q[0]);
    if(on&&!itemAnt[q[0]]&&!bloq[q[0]]&&window.combateUsaItem)combateUsaItem(q[1]);
    if(!on)delete bloq[q[0]];
    itemAnt[q[0]]=on;
  });
  // dirigindo: RT sobe a marcha e LT desce (um toque cada); a pé: LT ou RT correm
  var gUp=dirg&&rt,gDn=dirg&&bt(6);
  if(gUp&&!marchaAnt.u)toque('f');
  if(gDn&&!marchaAnt.d)toque('Shift');
  marchaAnt.u=gUp;marchaAnt.d=gDn;
  tecla('Shift',dirg?false:(sh||rt)); // a pé: LT ou RT correm
}
setInterval(passo,16);
})();
