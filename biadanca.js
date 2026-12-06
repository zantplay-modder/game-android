// ================= DANÇAR COM A BIA (minigame simples, na pista da Eclipse) =================
// A Bia faz um passo a cada 2 batidas; você repete o mesmo passo (setas/WASD/direcional) no ritmo.
// Acertando bem, ela encosta em você e sai um coração. Só rola uma vez (depois do coração, ela só conversa).
(function(){
'use strict';
if(typeof OBS==='undefined'||!OBS.boate||!window.alcDanca||typeof person!=='function'||typeof EXTH==='undefined'||typeof EXTR==='undefined')return;
var D=window.alcDanca,BPM=123,INI=17,BARS=[8,10,12],BX=128,BY=116;
var PASSOS=['esq','dir','cima','baixo'];
var G=window.biaDanca={on:false,est:'',bx:BX,seq:[],hit:[],b0:0,te:0,bar:0,N:8};
function fase(){
  try{var b=alcSom&&alcSom.boate&&alcSom.boate();if(b&&b.tocando&&b.t!=null)return (b.t-INI)*BPM/60}catch(e){}
  return t*BPM/60;
}
function pk(a){return a[Math.floor(Math.random()*a.length)]}
function sorteia(){var s=[],i,p;for(i=0;i<G.N;i++){do{p=pk(PASSOS)}while(i&&p===s[i-1]);s.push(p)}return s}
G.inicia=function(){
  if(G.on||dlg||P.dead||sc!=='boate')return;
  D.comeca();if(!D.on)return;
  D.aviso=0;G.on=true;G.est='lead';G.bx=BX;G.te=0;G.bar=0;G.N=BARS[0];G.seq=sorteia();G.hit=[];
  P.x=BX-17;P.y=BY;
  G.b0=Math.ceil(fase())+4;
};
function acaba(){G.on=false;G.est='';G.bx=BX}
// ao parar de dançar (E, sair da cena, diálogo) o jogo termina sem nada
var dp=D.para;D.para=function(){if(G.on)acaba();return dp.apply(this,arguments)};
function rodada(b){return Math.floor(b-G.b0)} // um passo por batida
var up=update;update=function(dt){
  var r=up.apply(this,arguments);
  try{
    if(G.on&&D.on){
      var b=fase(),k=rodada(b);G.te+=dt;
      if(G.est==='lead'&&b>=G.b0)G.est='jogo';
      if(G.est==='jogo'){
        if(k>=G.N){
          var n=G.hit.filter(Boolean).length;
          if(n>=Math.ceil(G.N*.75)){
            if(G.bar<BARS.length-1){G.bar++;G.N=BARS[G.bar];G.seq=sorteia();G.hit=[];G.b0=Math.ceil(b)+3;G.est='lead'}
            else{G.est='vai';G.te=0}
          }else{var ba=G.bar;acaba();D.para();talk([['Bia',ba>0?'Uau, você já passou de '+(ba===1?'uma barra':ba+' barras')+'! Só falta soltar o corpo.':'Hahaha, tudo bem! Dança é assim mesmo.'],['Bia','Quando quiser, a gente tenta de novo.']])}
        }else if(k>=0){
          var f=b-G.b0-k; // 0..1 dentro do passo
          if(f>=.15&&D.passo===G.seq[k])G.hit[k]=true;
        }
      }else if(G.est==='vai'){
        var alvo=P.x+7;G.bx+=Math.sign(alvo-G.bx)*Math.min(Math.abs(alvo-G.bx),22*dt);
        if(Math.abs(alvo-G.bx)<.5){G.est='beijo';G.te=0}
      }else if(G.est==='beijo'){
        if(G.te>1.7){NT.biaBeijou=1;acaba();D.para();talk([['Bia','Nossa... você dança muito bem!'],['Bia','Eu vim pra esquecer a semana, e acho que consegui. Obrigada por essa dança.']])}
      }
    }
  }catch(e){}
  return r;
};
function seta(x,y,p,c){
  if(p==='cima'){R(c,x,y-4,1,1);R(c,x-1,y-3,3,1);R(c,x-2,y-2,5,1);R(c,x,y-1,1,4)}
  else if(p==='baixo'){R(c,x,y+4,1,1);R(c,x-1,y+3,3,1);R(c,x-2,y+2,5,1);R(c,x,y-3,1,4)}
  else if(p==='esq'){R(c,x-4,y,1,1);R(c,x-3,y-1,1,3);R(c,x-2,y-2,1,5);R(c,x-1,y,4,1)}
  else if(p==='dir'){R(c,x+4,y,1,1);R(c,x+3,y-1,1,3);R(c,x+2,y-2,1,5);R(c,x-3,y,4,1)}
}
function coracao(x,y,c){R(c,x-3,y,2,2);R(c,x+1,y,2,2);R(c,x-4,y+1,8,2);R(c,x-3,y+3,6,1);R(c,x-2,y+4,4,1);R(c,x-1,y+5,2,1);R('#ffffff',x-3,y+1,1,1)}
// a Bia desenhada no lugar de uma das dançarinas
window.biaDesenha=function(d,T,bob){
  var x=G.on?G.bx:d[0],y=d[1],s='#c9a07a',p='base',o,b=G.on?fase():0,k=G.on?rodada(b):-1;
  if(G.on&&G.est==='jogo'&&k>=0&&k<G.N)p=G.seq[k];
  if(G.on&&(G.est==='vai'||G.est==='beijo'))p='base';
  var par=Math.floor(G.on?b:T*7)%2;
  var yb=y-(p==='baixo'?1:bob);
  var xb=x+(p==='esq'?-(par?1:0):p==='dir'?(par?1:0):0);
  R('#00000040',x-5,y,10,2);
  person(xb,yb,{h:'#2a1038',s:s,b:'#ff5a9a',l:'#2a2335'},0,false);
  R('#2a1038',xb-5,yb-14,1,7);R('#2a1038',xb+4,yb-14,1,7); // cabelo comprido dos lados
  if(!G.on){o=Math.sin(T*7)>0?3:0;R(s,x-7,yb-11-o,2,5);R(s,x+5,yb-11-(3-o),2,5);return}
  o=par;
  if(p==='cima'){R(s,xb-7,yb-19-o,2,9);R(s,xb+5,yb-19-(1-o),2,9)}
  else if(p==='esq'){R(s,xb-12,yb-9,6,2);R(s,xb+5,yb-13-o*2,2,5)}
  else if(p==='dir'){R(s,xb+6,yb-9,6,2);R(s,xb-7,yb-13-o*2,2,5)}
  else if(p==='baixo'){R(s,xb-9,yb-6,4,2);R(s,xb+5,yb-6,4,2)}
  else{R(s,xb-7,yb-9+o*2,2,4);R(s,xb+5,yb-9+(1-o)*2,2,4)}
};
// por cima de tudo: marcador de acertos, avisos e o coração
var av=D.avisa;D.avisa=function(){
  av.apply(this,arguments);
  if(!G.on)return;
  var i,b=fase(),k=rodada(b);
  g.textAlign='center';g.font='bold 7px monospace';
  var tx=G.est==='lead'?(G.bar?'Barra '+(G.bar+1)+' de 3 - prepare-se!':'Repita os passos da Bia, no ritmo!'):G.est==='jogo'?'Barra '+(G.bar+1)+' de 3   E: sair':'';
  if(tx){g.fillStyle='#000';g.fillText(tx,121,151);g.fillStyle='#fff0f8';g.fillText(tx,120,150)}
  g.textAlign='left';
  if(G.est==='jogo'&&k>=0&&k<G.N){seta(G.bx+1,BY-23+1,G.seq[k],'#000');seta(G.bx,BY-23,G.seq[k],'#ffe8f4')}
  // barra de passos: cada casinha mostra o passo certo; verde = acertou, vermelho = errou, rosa = o da vez
  for(i=0;i<G.N;i++){
    var bx=Math.round((240-G.N*10)/2)+i*10,cor='#8a84a8',fundo='#1b1726';
    if(G.hit[i]){cor='#3dc4a8';fundo='#14342e'}
    else if(G.est!=='lead'&&k>i){cor='#c43d6b';fundo='#341424'}
    else if(k===i){cor='#ffffff';fundo='#6a2a4a'}
    R('#000',bx-1,160,10,11);R(fundo,bx,161,8,9);
    seta(bx+4,165,G.seq[i],cor);
  }
  if(G.est==='vai'||G.est==='beijo'){tx='Ela gostou!';g.textAlign='center';g.fillStyle='#000';g.fillText(tx,121,151);g.fillStyle='#ffd0e4';g.fillText(tx,120,150);g.textAlign='left'}
  if(G.est==='beijo'){var a=Math.max(0,1-G.te/1.7);g.globalAlpha=Math.min(1,a*2);coracao(Math.round((G.bx+P.x)/2+3),Math.round(BY-30-G.te*8),'#ff3a6a');g.globalAlpha=1}
};
// escolha: dançar ou não
function escolha(){bagMode='bia';bagOpen=true;$('bag').hidden=false;$('mm').hidden=true;ui=true;rEscolha()}
function rEscolha(){
  $('bag').innerHTML='<div class="it"><b>Bia · Eclipse</b><span>Repetir os passos dela, no ritmo. Acertando, ela gosta.</span></div>'+
    '<div class="it"><button class="b" data-j="bia_sim">Dançar com ela</button><button class="b" data-j="bia_nao">Agora não</button></div>';
}
EXTR.bia=rEscolha;
EXTH.bia=function(j){
  toggleBag();
  if(j==='bia_sim')return G.inicia();
  talk([['Bia',pk(['Tudo bem. Se mudar de ideia, eu estou por aqui.','Sem problema. A noite é longa.'])]]);
};
// conversa com a Bia (substitui a antiga)
OBS.boate.forEach(function(o){
  if(o.x===118&&o.y===112){
    o.x=BX;o.y=BY+4;
    o.f=function(){
      if(dlg||P.dead||ui||G.on)return;
      if(NT.biaBeijou)return talk([['Bia',pk(['Foi a melhor parte da noite.','Eu vim pra esquecer a semana. Essa foi longa.','Se o som estiver alto, ninguém ouve o que você pensa.'])]]);
      var primeira=!NT.biaTentou;NT.biaTentou=1;
      talk(primeira?[['Bia','Dança comigo! Ninguém aqui te conhece, essa é a melhor parte.']]:[['Bia','Quer tentar de novo?']],escolha);
    };
  }
});
})();
