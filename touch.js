// Controles de toque (celular/tablet). Arquivo isolado: para desativar, basta tirar a linha <script src="touch.js"> do jogo.
// Modo celular: Automático (liga só em tela de toque), Ligado ou Desligado (Esc > Opções). Usa as mesmas teclas do jogo.
(function(){
'use strict';
var forca=/[?&]touch\b/.test(location.search);
var toque=forca||('ontouchstart' in window)||(navigator.maxTouchPoints>0)||(window.matchMedia&&matchMedia('(pointer:coarse)').matches);
var CH_OPC='alcsim_opcoes',modo='auto'; // VERSÃO ANDROID: abre com o modo celular em Automático (controles de toque só em tela de toque); o original abre Desligado (Esc > Opções liga: Automático liga só em tela de toque); dá para mudar nas opções, mas não fica salvo para a próxima abertura
var ligado=function(){return forca||modo==='on'||(modo==='auto'&&toque)};
var css=document.createElement('style');
css.textContent=''
+'#tc{display:none}body.tc #tc{display:block}'
+'body.tc{padding-bottom:230px}'
+'#tc{position:fixed;left:0;right:0;bottom:0;height:220px;z-index:30;pointer-events:none;font-family:inherit;padding-bottom:env(safe-area-inset-bottom)}'
+'#tc button{pointer-events:auto;position:absolute;display:flex;align-items:center;justify-content:center;border-radius:14px;border:3px solid #e8e0d0;background:#1a1d44cc;color:#fff;font:inherit;font-size:22px;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;padding:0}'
+'#tc button.on{background:#3a3f7aee;transform:scale(.94)}'
+'#tc .p{width:64px;height:64px}'
+'#tc .a{width:84px;height:84px;border-radius:50%;font-size:30px}'
+'#tc .s{width:56px;height:56px;border-radius:50%;font-size:20px}'
+'#tc .m{height:34px;width:76px;font-size:14px;border-radius:10px}'
+'#tcj{position:absolute;left:0;bottom:0;width:50%;height:220px;pointer-events:auto;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}'
+'#tcj .jb{position:absolute;width:92px;height:92px;border-radius:50%;border:3px solid #e8e0d0;background:#1a1d4455;opacity:0;pointer-events:none}#tcj .jb.on{opacity:.85}'
+'#tcj .jk{position:absolute;left:50%;top:50%;width:40px;height:40px;margin:-20px 0 0 -20px;border-radius:50%;background:#e8e0d0cc;border:3px solid #1a1d44}'
+'#tcj .jd{position:absolute;left:34px;bottom:70px;width:92px;height:92px;border-radius:50%;border:3px dashed #e8e0d055;pointer-events:none}'
+'@media (orientation:landscape) and (max-height:520px){'
+'#tc button{background:#1a1d4438;border-color:#e8e0d066;color:#ffffffb8;box-shadow:none}#tc button.on{background:#3a3f7a99}#tcj .jb{background:#1a1d4426;border-color:#e8e0d066}#tcj .jk{background:#e8e0d066;border-color:#1a1d4466}#tcj .jd{border-color:#e8e0d033}'
+'#tcj{width:30%;height:100%}#tcj .jd{bottom:30%}body.tc{padding:6px 0 6px;justify-content:center;min-height:100vh}#tc{height:100%;top:0}html.tc:root{--cw:min(64vw,calc((100vh - 14px)*240/176))}'
+'body.tc .hud{position:fixed;left:8px;top:8px;width:23vw;grid-template-columns:1fr;gap:5px;z-index:5;pointer-events:none}'
+'body.tc #msg,body.tc #msg:not(.big){left:21%;right:21%;bottom:3%;font-size:calc(var(--cw)/62);padding:1% 3%;border-width:3px}body.tc #bag{left:18%;right:18%;bottom:3%;font-size:calc(var(--cw)/56)}'
+'body.tc .hud,body.tc #inv{opacity:.82;text-shadow:1px 1px 0 #000,0 0 3px #000}'
+'body.tc .row{font-size:13px;gap:6px}body.tc .tr{height:9px}'
+'body.tc #inv{position:fixed;right:8px;top:8px;width:23vw;flex-direction:column;gap:2px;font-size:13px;z-index:5;pointer-events:none;text-align:right}'
+'body.tc #inv>span:last-child{border-left:0;padding-left:0}'
+'}';
document.head.appendChild(css);
var box=document.createElement('div');box.id='tc';document.body.appendChild(box);
function tecla(k,down){
  try{window.dispatchEvent(new KeyboardEvent(down?'keydown':'keyup',{key:k,bubbles:true,cancelable:true}))}catch(e){}
}
function botao(txt,cls,pos,aoDown,aoUp,mantem){
  var b=document.createElement('button');b.className=cls;b.textContent=txt;b.setAttribute('aria-label',txt);
  for(var k in pos)b.style[k]=pos[k];
  var ativo=false;
  function dn(e){e.preventDefault();if(ativo)return;ativo=true;b.classList.add('on');try{b.setPointerCapture(e.pointerId)}catch(x){}aoDown()}
  function up(e){e.preventDefault();if(!ativo)return;ativo=false;b.classList.remove('on');if(aoUp)aoUp()}
  b.addEventListener('pointerdown',dn);b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up);b.addEventListener('lostpointercapture',up);
  b.addEventListener('contextmenu',function(e){e.preventDefault()});
  box.appendChild(b);return b;
}
function dir(txt,k,pos){botao(txt,'p',pos,function(){tecla(k,true)},function(){tecla(k,false)})}
// analógico flutuante (esquerda): aparece onde o dedo encosta e vira as setas do teclado (8 direções, com zona morta)
var jz=document.createElement('div');jz.id='tcj';box.appendChild(jz);
var jb=document.createElement('div'),jk=document.createElement('div'),jd=document.createElement('div');
jb.className='jb';jk.className='jk';jd.className='jd';jz.appendChild(jd);jz.appendChild(jb);jb.appendChild(jk);
var JR=46,JZ=.3,jid=null,jcx=0,jcy=0,jk4={ArrowUp:0,ArrowDown:0,ArrowLeft:0,ArrowRight:0};
function jsolta(){for(var k in jk4){if(jk4[k]){jk4[k]=0;tecla(k,false)}}}
function jseta(k,on){if(on&&!jk4[k]){jk4[k]=1;tecla(k,true)}else if(!on&&jk4[k]){jk4[k]=0;tecla(k,false)}}
function jmove(x,y){
  var dx=x-jcx,dy=y-jcy,m=Math.hypot(dx,dy);
  if(m>JR){dx=dx/m*JR;dy=dy/m*JR;m=JR}
  jk.style.transform='translate('+dx.toFixed(1)+'px,'+dy.toFixed(1)+'px)';
  var nx=dx/JR,ny=dy/JR,viva=m/JR>JZ;
  jseta('ArrowLeft',viva&&nx<-.38);jseta('ArrowRight',viva&&nx>.38);jseta('ArrowUp',viva&&ny<-.38);jseta('ArrowDown',viva&&ny>.38);
}
jz.addEventListener('pointerdown',function(e){
  if(jid!==null)return;e.preventDefault();jid=e.pointerId;try{jz.setPointerCapture(jid)}catch(x){}
  var r=jz.getBoundingClientRect();
  jcx=Math.max(r.left+JR+8,Math.min(r.right-JR-8,e.clientX));jcy=Math.max(r.top+JR+8,Math.min(r.bottom-JR-8,e.clientY));
  jb.style.left=(jcx-r.left-JR)+'px';jb.style.top=(jcy-r.top-JR)+'px';jb.classList.add('on');jd.style.display='none';
  jmove(e.clientX,e.clientY);
});
jz.addEventListener('pointermove',function(e){if(e.pointerId!==jid)return;e.preventDefault();jmove(e.clientX,e.clientY)});
function jfim(e){if(e.pointerId!==jid)return;jid=null;jb.classList.remove('on');jd.style.display='';jk.style.transform='';jsolta()}
jz.addEventListener('pointerup',jfim);jz.addEventListener('pointercancel',jfim);jz.addEventListener('lostpointercapture',jfim);
jz.addEventListener('contextmenu',function(e){e.preventDefault()});
window.alcJoySolta=function(){jid=null;jb.classList.remove('on');jd.style.display='';jk.style.transform='';jsolta()};
// ações (direita)
botao('E','a',{right:'14px',bottom:'60px'},function(){tecla('e',true)},function(){tecla('e',false)});
botao('F','s',{right:'108px',bottom:'30px'},function(){tecla('f',true)},function(){tecla('f',false)});
// câmbio manual: botão para descer a marcha (F sobe); só aparece dirigindo com o câmbio ligado
var bShift=botao('»','s',{right:'202px',bottom:'30px'},function(){tecla('Shift',true)},function(){tecla('Shift',false)});
// a pé: correr (segurar); dirigindo com câmbio manual: descer a marcha
setInterval(function(){var d=typeof dirigindo!=='undefined'&&dirigindo,man=d&&window.cambioManual&&cambioManual();var mt=!!(window.MOTO&&MOTO.on);bShift.textContent=(d&&!mt)?'⇩':'»';bShift.style.display=(!d||man||mt)?'':'none'},300);
botao('🎒','s',{right:'108px',bottom:'100px'},function(){tecla('i',true);tecla('i',false)});
botao('Menu','m',{right:'14px',bottom:'160px'},function(){tecla('Escape',true);tecla('Escape',false)});
// R: segundo slot de uso rápido (igual à tecla R); Cheats: abre/fecha a aba de cheats (igual à tecla ')
botao('R','s',{right:'202px',bottom:'100px'},function(){tecla('r',true)},function(){tecla('r',false)});
botao('Cheats','m',{right:'98px',bottom:'160px'},function(){tecla("'",true);tecla("'",false)});
// no celular: some a dica de teclado e o botão Menu pequeno
var ocultar=['.dica','#mnb'].map(function(q){return document.querySelector(q)});
ocultar.forEach(function(e){if(e)e.setAttribute('data-tc-oculto','1')});
css.textContent+='body.tc [data-tc-oculto]{display:none!important}';
// tocar na caixa de diálogo avança (igual à tecla E)
var msg=document.getElementById('msg');
if(msg)msg.addEventListener('pointerdown',function(e){if(!ligado())return;tecla('e',true);tecla('e',false)});
// tela cheia no primeiro toque (esconde a barra do navegador, onde o aparelho permitir)
var jaCheia=false;
box.addEventListener('pointerdown',function(){if(jaCheia||!ligado())return;jaCheia=true;try{var el=document.documentElement;(el.requestFullscreen||el.webkitRequestFullscreen||function(){}).call(el)}catch(e){}},true);
// ao trocar de aba / perder foco, solta tudo
function soltaTudo(){['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','e','f','r'].forEach(function(k){tecla(k,false)});try{window.alcJoySolta&&window.alcJoySolta()}catch(e){}}
document.addEventListener('visibilitychange',function(){if(document.hidden)soltaTudo()});
window.addEventListener('blur',soltaTudo);
// evita zoom por toque duplo e rolagem acidental
document.addEventListener('dblclick',function(e){if(ligado())e.preventDefault()},{passive:false});

// ---- celular em pé: o jogo preenche a altura livre e acompanha o personagem (zoom) ----
(function(){
var cv0=document.getElementById('c'),wrap=cv0&&cv0.parentNode;
if(!wrap)return;
var offX=0,vivo=false,pw=window.matchMedia('(orientation:portrait)');
// em pé: a barra de torpor sai do topo e vai para uma faixa logo abaixo do jogo (as outras 3 barras ganham espaço)
var hud=document.querySelector('.hud'),hRow=hud&&hud.querySelector('#bl')&&hud.querySelector('#bl').closest('.row'),hRows=hud?[].slice.call(hud.querySelectorAll('.row')):[];
var faixa=document.createElement('div');faixa.id='tchonra';faixa.className='w';
wrap.parentNode.insertBefore(faixa,wrap.nextSibling);
var cs=document.createElement('style');cs.textContent='#tchonra{display:none;margin-top:2px}body.tc.tcp #tchonra{display:block}body.tc.tcp #tchonra .row{font-size:15px}body.tc.tcp .hud{grid-template-columns:repeat(3,1fr)}';document.head.appendChild(cs);
function posHonra(){
  var p=pw.matches&&ligado();document.body.classList.toggle('tcp',p);
  if(!hRow)return;
  if(p&&hRow.parentNode!==faixa)faixa.appendChild(hRow);
  else if(!p&&hRow.parentNode!==hud){var pos=hRows.indexOf(hRow),nx=hRows[pos+1];hud.insertBefore(hRow,nx&&nx.parentNode===hud?nx:null)}
}
window.alcTouchPos=posHonra;posHonra();if(pw.addEventListener)pw.addEventListener('change',posHonra);else if(pw.addListener)pw.addListener(posHonra);
function livre(){ // telas que precisam aparecer inteiras (minigames, cenas, viagem)
  try{
    if(mg.on||window.alcIntroOn||est||viagem||cut.on||cela.on)return true;
    var mn=document.getElementById('mn');if(mn&&mn.classList.contains('on'))return true;
  }catch(e){}
  return false;
}
var lw=matchMedia('(orientation:landscape) and (max-height:520px)'),vivoL=false,offY=0,posOrig=wrap.style.position;
function limpaL(){if(!vivoL)return;vivoL=false;var w=wrap.style;w.position=posOrig;w.left='';w.top='';w.width='';w.height='';w.overflow='';w.margin='';w.zIndex='';w.removeProperty('--cw');cv0.style.position='';cv0.style.width='';cv0.style.height='';cv0.style.left='';cv0.style.top='';cv0.style.border=''}
// horizontal: o jogo ocupa a tela inteira do celular (zoom que acompanha o personagem na vertical); telas que precisam aparecer inteiras ficam centralizadas
function quadroL(){
  var vw=innerWidth,vh=innerHeight,w=wrap.style;
  if(!vivoL){vivoL=true;w.position='fixed';w.margin='0';w.zIndex='1';w.overflow='hidden';cv0.style.position='absolute';cv0.style.border='0'}
  var bw,bh,bl,bt;
  if(livre()){bw=Math.min(vw,vh*240/176);bh=bw*176/240;bl=(vw-bw)/2;bt=(vh-bh)/2;offY=0;
    w.left=Math.round(bl)+'px';w.top=Math.round(bt)+'px';w.width=Math.round(bw)+'px';w.height=Math.round(bh)+'px';
    cv0.style.width=Math.round(bw)+'px';cv0.style.height=Math.round(bh)+'px';cv0.style.left='0px';cv0.style.top='0px';
  }else{
    var k=vw/240,ch=176*k;bw=vw;bh=vh;
    w.left='0px';w.top='0px';w.width=vw+'px';w.height=vh+'px';
    var alvo;if(ch<=vh)alvo=(vh-ch)/2;else{var py=0;try{py=(P.y-camY)*k}catch(e){py=ch/2}alvo=Math.max(vh-ch,Math.min(0,vh/2-py))}
    offY+=(alvo-offY)*.25;
    cv0.style.width=vw+'px';cv0.style.height=Math.round(ch)+'px';cv0.style.left='0px';cv0.style.top=Math.round(offY)+'px';
  }
  w.setProperty('--cw',Math.round(bw)+'px');
}
function limpa(){if(!vivo)return;vivo=false;wrap.style.height='';wrap.style.overflow='';cv0.style.position='';cv0.style.width='';cv0.style.height='';cv0.style.left='';cv0.style.top=''}
function quadro(){
  requestAnimationFrame(quadro);
  if(lw.matches&&ligado()&&!pw.matches){limpa();quadroL();return}
  limpaL();
  if(!pw.matches||!ligado()){limpa();return}
  var vw=wrap.clientWidth,top=wrap.getBoundingClientRect().top+(window.pageYOffset||0)-(window.pageYOffset||0);
  var nat=vw*176/240,H=Math.floor(innerHeight-wrap.getBoundingClientRect().top-264);
  if(H<nat+20){limpa();return}
  if(!vivo){vivo=true;wrap.style.overflow='hidden';cv0.style.position='absolute'}
  wrap.style.height=H+'px';
  var alvo,W,topo=0;
  if(livre()){W=vw;var h=nat;topo=Math.max(0,(H-h)/2);cv0.style.height=h+'px';alvo=0}
  else{
    var sc0=H/176;W=Math.round(240*sc0);cv0.style.height=H+'px';
    var px=0;try{px=(P.x-cam)*sc0}catch(e){px=W/2}
    alvo=Math.max(vw-W,Math.min(0,vw/2-px));
  }
  offX+=(alvo-offX)*(livre()?1:.25);
  cv0.style.width=W+'px';cv0.style.left=Math.round(offX)+'px';cv0.style.top=Math.round(topo)+'px';
}
requestAnimationFrame(quadro);
})();

function aplica(){
  var on=ligado();document.body.classList.toggle('tc',on);document.documentElement.classList.toggle('tc',on);
  if(!on)soltaTudo();
  try{window.alcTouchPos&&window.alcTouchPos()}catch(e){}
}
window.alcTouch={modo:function(){return modo},ligado:ligado,set:function(m){
  if(m!=='on'&&m!=='off'&&m!=='auto')return;modo=m;
  aplica();
}};
aplica();
// minigame de música ao vivo: 4 botões grandes (um por pista) no lugar do analógico; cada toque vale uma nota
(function(){
  var cs=document.createElement('style');
  cs.textContent='#tcmus{display:none}body.tc.tcmus #tcmus{display:flex}body.tc.tcmus #tcj,body.tc.tcmus #tc button:not(.mp){display:none!important}'
  +'#tcmus{position:fixed;left:2vw;right:2vw;bottom:calc(10px + env(safe-area-inset-bottom));height:min(170px,34vh);gap:2vw;z-index:31;pointer-events:none}'
  +'#tcmus button.mp{pointer-events:auto;flex:1;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;border:3px solid #e8e0d0;border-radius:14px;color:#fff;font:inherit;font-size:34px;display:flex;align-items:center;justify-content:center;opacity:.82}'
  +'#tcmus button.mp.on{opacity:1;transform:scale(.96);filter:brightness(1.4)}'
  +'@media (orientation:landscape) and (max-height:520px){#tcmus button.mp{opacity:.5}#tcmus button.mp.on{opacity:.9}}';
  document.head.appendChild(cs);
  var row=document.createElement('div');row.id='tcmus';document.body.appendChild(row);
  [['\u2190','#d9372f'],['\u2193','#3a9a5a'],['\u2191','#3a6fc0'],['\u2192','#c9a02a']].forEach(function(p,l){
    var b=document.createElement('button');b.className='mp';b.textContent=p[0];b.style.background=p[1];b.setAttribute('aria-label','pista '+(l+1));
    b.addEventListener('pointerdown',function(e){e.preventDefault();b.classList.add('on');if(window.musicaToque)window.musicaToque(l)});
    var up=function(e){e.preventDefault();b.classList.remove('on')};
    b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up);b.addEventListener('pointerleave',up);
    b.addEventListener('contextmenu',function(e){e.preventDefault()});
    row.appendChild(b);
  });
  setInterval(function(){var v=false;try{v=!!(mg.on&&mg.tipo==='musica'&&mg.st==='task')}catch(e){}document.body.classList.toggle('tcmus',v)},100);
})();
})();
