// ================= TELA CHEIA COM ESCALA INTEIRA (PC) =================
// Layout clássico (faixa de status em cima, jogo no meio, inventário/dinheiro embaixo, tudo centralizado), mas o jogo cresce em passos
// inteiros (3x, 4x, 5x, 6x...) até o maior tamanho em que TUDO cabe na janela, sem rolagem e sem limite de 1100 px.
// Janelas muito pequenas (menos de 2x) e o modo celular seguem o layout antigo.
// Esc > Opções: "Tamanho da tela" (liga/desliga este layout) e "Tela cheia" (tela cheia do navegador/aplicativo).
(function(){
'use strict';
var CH='alcsim_escala',on=true,agenda=0,atual=0,R=document.documentElement;
try{on=localStorage.getItem(CH)!=='0'}catch(e){}
var css=document.createElement('style');css.id='escalaCss';
css.textContent=
 'html.escC,html.escC body{overflow:hidden;height:100%}'
+'html.escC body{box-sizing:border-box;justify-content:center}'
+'html.escC body>*{flex-shrink:0}'
+'html.escC #c{border:0}'
+'html.escC .hud .row,html.escC #inv{font-size:max(17px,calc(var(--cw)/64)) !important}'
+'html.escC .dica{font-size:max(14px,calc(var(--cw)/80))}';
document.head.appendChild(css);
var extra=150;
function limpa(){R.classList.remove('escC');R.style.removeProperty('--cw');atual=0}
function fundo(){var m=-1e9,n=1e9,k=document.body.children,i,e;for(i=0;i<k.length;i++){e=k[i];if(e.offsetHeight>0&&getComputedStyle(e).position!=='fixed'&&getComputedStyle(e).position!=='absolute'){if(e.offsetTop+e.offsetHeight>m)m=e.offsetTop+e.offsetHeight;if(e.offsetTop<n)n=e.offsetTop}}return m-n}
function aplica(){
  agenda=0;
  var cv=document.getElementById('c'),hd=document.querySelector('.hud');if(!cv)return;
  if(!on||R.classList.contains('tc')){if(atual)limpa();return}
  var vw=window.innerWidth,vh=window.innerHeight,smax=Math.floor(Math.min(vw/240,vh/176)),s,vis=!!(hd&&hd.offsetHeight>0);
  R.classList.add('escC');
  for(s=smax;s>=2;s--){
    R.style.setProperty('--cw',240*s+'px');
    if(vis){var f=fundo();if(f+24<=vh){extra=Math.max(0,f-176*s);break}}
    else if(176*s+extra+24<=vh)break;
  }
  if(s<2){limpa();return}
  atual=s;
}
function pede(){if(!agenda)agenda=setTimeout(aplica,100)}
window.addEventListener('resize',pede);
document.addEventListener('fullscreenchange',pede);
try{var mo=new MutationObserver(pede);mo.observe(R,{attributes:true,attributeFilter:['class']});
  ['.hud','#inv','.dica'].forEach(function(q){var e=document.querySelector(q);if(e)mo.observe(e,{attributes:true,attributeFilter:['style']})})}catch(e){}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',pede);else pede();
setTimeout(pede,600);
function telaCheia(){
  try{
    if(document.fullscreenElement){document.exitFullscreen()}
    else if(R.requestFullscreen){var p=R.requestFullscreen();if(p&&p.catch)p.catch(function(){})}
  }catch(e){}
}
window.alcEscala={ligado:function(){return on},atual:function(){return atual},aplica:aplica,tela:telaCheia,
  cheia:function(){return !!document.fullscreenElement},
  set:function(v){on=!!v;try{localStorage.setItem(CH,on?'1':'0')}catch(e){}aplica()}};
})();
