// ================= VISUAL RETRÔ (TV antiga) · arquivo de teste =================
// Liga/desliga em Esc > Opções > "Visual retrô". Só cobre o jogo com CSS (linhas de varredura, máscara RGB,
// vidro curvo com sombra nas bordas, brilho que oscila e uma barra clara que desce devagar). Não mexe em nenhuma regra do jogo:
// para apagar o efeito do jogo, basta remover este arquivo, a linha <script> dele no html e o botão em save.js.
(function(){
'use strict';
var CH='alcsim_retro2',ligado=false,box=null,over=null,css=null;
function ler(){try{return localStorage.getItem(CH)==='1'}catch(e){return false}}
function gravar(v){try{localStorage.setItem(CH,v?'1':'0')}catch(e){}}
function estilo(){
  if(css)return;
  css=document.createElement('style');css.id='retroCss';
  css.textContent=
   '.retroW{overflow:hidden;'
  +'filter:contrast(1.1) saturate(1.15) brightness(1.05)}'
  +'.retroW{position:relative}'
  +'.retroW.lig{animation:retroLiga .5s ease-out}'
  +'@keyframes retroLiga{0%{transform:scaleY(.006) scaleX(.6);filter:brightness(4)}45%{transform:scaleY(.006) scaleX(1);filter:brightness(3)}100%{transform:none}}'
  +'#retro{position:absolute;inset:0;pointer-events:none;z-index:50;border-radius:inherit;overflow:hidden}'
  +'#retro i{position:absolute;inset:0;display:block}'
  // linhas de varredura alinhadas aos pixels do jogo (176 linhas, uma faixa escura a cada duas)
  +'#retro .sc{background:linear-gradient(rgba(0,0,0,0) 50%,rgba(0,0,0,.22) 50%);background-size:100% calc(100%/88)}'
  // máscara RGB: um trio de listras por pixel de largura (240 colunas)
  +'#retro .rg{background:linear-gradient(90deg,rgba(255,0,0,.07) 33%,rgba(0,255,0,.05) 33% 66%,rgba(0,0,255,.07) 66%);background-size:calc(100%/240) 100%;mix-blend-mode:overlay}'
  // vidro: escurece as bordas e dá brilho suave no canto superior
  +'#retro .vg{background:radial-gradient(ellipse at 50% 50%,rgba(0,0,0,0) 52%,rgba(0,0,0,.30) 78%,rgba(0,0,0,.72) 100%),radial-gradient(ellipse at 28% 12%,rgba(255,255,255,.10),rgba(255,255,255,0) 38%);box-shadow:inset 0 0 40px rgba(0,0,0,.85)}'
  // oscilação de brilho
  +'#retro .fl{background:#cfe8ff;opacity:.03;animation:retroFl 0.14s steps(2) infinite}'
  +'@keyframes retroFl{0%{opacity:.012}50%{opacity:.045}100%{opacity:.02}}'
  // barra clara que desce devagar
  +'#retro .rl{background:linear-gradient(rgba(255,255,255,0) 0,rgba(255,255,255,.07) 50%,rgba(255,255,255,0) 100%);height:18%;inset:auto 0 auto 0;top:-20%;animation:retroRl 7s linear infinite}'
  +'@keyframes retroRl{0%{top:-20%}100%{top:105%}}';
  document.head.appendChild(css);
}
function liga(){
  var cv=document.getElementById('c');if(!cv)return;
  estilo();
  box=cv.parentElement;box.classList.add('retroW','lig');
  setTimeout(function(){if(box)box.classList.remove('lig')},600);
  if(!over){over=document.createElement('div');over.id='retro';over.innerHTML='<i class="sc"></i><i class="rg"></i><i class="fl"></i><i class="rl"></i><i class="vg"></i>'}
  box.appendChild(over);
}
function desliga(){
  if(box){box.classList.remove('retroW','lig');box=null}
  if(over&&over.parentNode)over.parentNode.removeChild(over);
}
function set(on){ligado=!!on;gravar(ligado);if(ligado)liga();else desliga()}
window.alcRetro={ligado:function(){return ligado},set:set};
// ---- CRT puro: só linhas de varredura e máscara RGB sobre a imagem (sem bordas, vidro, brilho oscilante, barra nem animação de ligar) ----
var CK='alcsim_crt',crtOn=false,crtBox=null,crtEl=null,crtCss=null;
function crtLer(){try{return localStorage.getItem(CK)==='1'}catch(e){return false}}
function crtGravar(v){try{localStorage.setItem(CK,v?'1':'0')}catch(e){}}
function crtLiga(){
  var cv=document.getElementById('c');if(!cv)return;
  if(!crtCss){crtCss=document.createElement('style');crtCss.id='crtCss';
    crtCss.textContent='#crt{position:absolute;inset:0;pointer-events:none;z-index:49;overflow:hidden}'
     +'#crt i{position:absolute;inset:0;display:block}'
     +'#crt .sc{background:linear-gradient(rgba(0,0,0,0) 50%,rgba(0,0,0,.22) 50%);background-size:100% calc(100%/88)}'
     +'#crt .rg{background:linear-gradient(90deg,rgba(255,0,0,.07) 33%,rgba(0,255,0,.05) 33% 66%,rgba(0,0,255,.07) 66%);background-size:calc(100%/240) 100%;mix-blend-mode:overlay}'
     +'.retroW #crt{display:none}'; // se o Visual retrô completo estiver ligado, ele já traz estas camadas
    document.head.appendChild(crtCss)}
  crtBox=cv.parentElement;
  if(getComputedStyle(crtBox).position==='static')crtBox.style.position='relative';
  if(!crtEl){crtEl=document.createElement('div');crtEl.id='crt';crtEl.innerHTML='<i class="sc"></i><i class="rg"></i>'}
  crtBox.appendChild(crtEl);
}
function crtDesliga(){if(crtEl&&crtEl.parentNode)crtEl.parentNode.removeChild(crtEl)}
function crtSet(on){crtOn=!!on;crtGravar(crtOn);if(crtOn)crtLiga();else crtDesliga()}
window.alcCrt={ligado:function(){return crtOn},set:crtSet};
// uma opção só, três modos: Desligado -> TV antiga (completo) -> CRT puro (só linhas e cores) -> Desligado
window.alcRetro.modo=function(){return ligado?1:crtOn?2:0};
window.alcRetro.modoNome=function(){return ['Desligado','TV antiga','CRT puro'][alcRetro.modo()]};
window.alcRetro.proximo=function(){var m=(alcRetro.modo()+1)%3;set(m===1);crtSet(m===2)};
function crtIni(){crtOn=crtLer();if(crtOn)crtLiga()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',crtIni);else crtIni();
function ini(){ligado=ler();if(ligado)liga()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ini);else ini();
})();
