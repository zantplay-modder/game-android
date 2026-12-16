// ================= TELA CHEIA DE VERDADE (versão de teste) =================
// O jogo ocupa a janela inteira e a interface (barras, dia/dinheiro, F/R) fica POR CIMA do jogo, ancorada nos cantos da área visível,
// em vez de ficar numa faixa preta fora dele. A escala é inteira (pixel perfeito) e a câmera NÃO é reduzida:
//  - ruas e áreas abertas (centro, residencial, rural, favela): a área visível fica mais larga (16:9, 21:9...), mostrando mais mundo dos lados;
//  - interiores, minigames, cutscenes e dungeons: continuam no quadro 240x176 original, centralizado, com a interface sobre ele.
// O motor lê window.TELA_W (largura máxima, em pixels do jogo) e VW (largura atual). Sem este arquivo o jogo é idêntico ao de antes.
(function(){
'use strict';
var R=document.documentElement,S=3,cv=document.getElementById('c'),wrap=cv&&cv.parentNode,agenda=0;
if(!wrap)return;
var css=document.createElement('style');css.id='telaLargaCss';
css.textContent=
 'html.tl,html.tl body{margin:0;padding:0;height:100%;overflow:hidden;background:#000}'
+'html.tl body{display:block}'
+'html.tl{--cw:calc(240px*var(--s));--u:calc(1px*var(--s))}'
+'html.tl #tela{position:fixed!important;left:50%;top:50%;transform:translate(-50%,-50%);width:calc(var(--vw)*var(--u));height:calc(176*var(--u));margin:0}'
+'html.tl #c{width:100%;height:100%;aspect-ratio:auto;border:0;display:block}'
+'html.tl .dica,html.tl #tchonra{display:none!important}'
+'@media (pointer:fine){html.tl #mnb{display:none!important}}'
+'@media (pointer:coarse){html.tl #mnb{position:fixed;right:6px;bottom:6px;z-index:30;opacity:.55;font-size:11px;padding:1px 8px}}'
// barras de status: canto superior esquerdo, depois dos quadrados F/R, sobre o jogo
+'html.tl #tela>.hud{position:absolute;left:calc(40*var(--u));top:calc(3*var(--u));width:calc(120*var(--u));display:grid;grid-template-columns:1fr 1fr;gap:calc(1.5*var(--u)) calc(4*var(--u));z-index:6;pointer-events:none}'
+'html.tl #tela>.hud .row{grid-template-columns:auto 1fr;gap:calc(2*var(--u));font-size:max(9px,calc(5*var(--u)))!important;line-height:1;color:#e8e0d0;text-shadow:1px 1px 0 #000,0 0 3px #000}'
+'html.tl #tela>.hud .tr{height:calc(3.4*var(--u));border-width:max(1px,calc(.4*var(--u)));background:#0d0b10cc}'
// dia/hora/dinheiro: canto superior direito
+'html.tl #tela>#inv{position:absolute;right:calc(4*var(--u));top:calc(3*var(--u));width:auto;max-width:calc(100% - 170*var(--u));display:flex!important;flex-direction:column;align-items:flex-end;gap:calc(1*var(--u));font-size:max(9px,calc(5*var(--u)))!important;line-height:1.15;text-align:right;color:#e8e0d0;text-shadow:1px 1px 0 #000,0 0 3px #000;z-index:6;pointer-events:none}'
+'html.tl #tela>#inv>span:last-child{border-left:0;padding-left:0}'
// respeita o jogo: menu inicial e abertura escondem a interface (ela não pode aparecer, nem com dados do save anterior)
+'html.tl #tela>#inv[style*="none"],html.tl #tela>.hud[style*="none"],html.tl.semhud #tela>#inv,html.tl.semhud #tela>.hud{display:none!important}'
// caixas de diálogo e mochila: largura do quadro original, centralizadas
+'html.tl #tela #msg,html.tl #tela #bag{left:calc((100% - 228*var(--u))/2);right:auto;width:calc(228*var(--u))}'
+'html.tl #tela #msg:not(.big){left:calc((100% - 216*var(--u))/2);width:calc(216*var(--u))}';
document.head.appendChild(css);
wrap.id='tela';
var hud=document.querySelector('.hud'),inv=document.getElementById('inv');
if(hud)wrap.insertBefore(hud,wrap.firstChild.nextSibling||null);
if(inv)wrap.appendChild(inv);
if(hud)hud.classList.remove('w');if(inv)inv.classList.remove('w');
var dentro=true;
function poeDentro(){if(dentro)return;wrap.insertBefore(hud,wrap.firstChild.nextSibling||null);wrap.appendChild(inv);if(hud)hud.classList.remove('w');if(inv)inv.classList.remove('w');dentro=true}
function poeFora(){if(!dentro)return;var p=wrap.parentNode;if(hud){hud.classList.add('w');p.insertBefore(hud,wrap)}if(inv){inv.classList.add('w');p.insertBefore(inv,wrap)}dentro=false}
var ultTc=null;
function classico(){return R.classList.contains('tc')||(window.innerWidth<window.innerHeight&&window.innerWidth<820)}
function aplica(){
  agenda=0;
  // celular / controles de toque (classe tc do touch.js): volta ao layout clássico do celular (jogo 240x176 escalado pelo CSS do touch.js, barras fora do jogo, controles de toque); o modo tela cheia sobreposta é só para PC
  if(classico()){
    ultTc=true;poeFora();R.classList.remove('tl');R.style.removeProperty('--s');R.style.removeProperty('--vw');
    window.TELA_W=240;S=1;return;
  }
  ultTc=false;poeDentro();
  var vw=window.innerWidth,vh=window.innerHeight;
  var f=Math.min(vw/240,vh/176);S=f>=3?Math.floor(f):Math.max(1,Math.floor(f*20)/20); // PC grande: escala inteira (pixel perfeito); janela pequena/celular deitado: escala fracionária, para preencher a tela
  window.TELA_W=Math.max(240,Math.min(427,Math.floor(vw/S)));
  R.classList.add('tl');R.style.setProperty('--s',S);
  R.style.setProperty('--vw',cv.width);
}
setInterval(function(){if(classico()!==!!ultTc)aplica();var o=!!window.alcIntroOn||!!document.querySelector('#mn.bg.on')||(typeof mg!=='undefined'&&!!mg.on)||(typeof cut!=='undefined'&&!!cut.on);if(R.classList.contains('semhud')!==o)R.classList.toggle('semhud',o)},50);
function pede(){if(!agenda)agenda=setTimeout(aplica,60)}
window.addEventListener('resize',pede);document.addEventListener('fullscreenchange',pede);
window.addEventListener('vista',function(){R.style.setProperty('--vw',cv.width)});
aplica();
// a opção "Tamanho da tela" do menu deixa de existir neste modo (sempre preenche); "Tela cheia" continua
window.alcEscala={ligado:function(){return true},atual:function(){return S},aplica:aplica,set:function(){},
  tela:function(){try{if(document.fullscreenElement)document.exitFullscreen();else if(R.requestFullscreen){var p=R.requestFullscreen();if(p&&p.catch)p.catch(function(){})}}catch(e){}},
  cheia:function(){return !!document.fullscreenElement}};
window.alcTelaLarga={escala:function(){return S},largura:function(){return cv.width}};
})();
