// Mantém a posição de rolagem da mochila e do notebook (sites) quando um clique redesenha o painel.
// Sem isso, clicar num item do fim da lista fazia o painel voltar ao topo.
(function(){
'use strict';
function rolaveis(root){
  var r=[],els=[root].concat([].slice.call(root.querySelectorAll('*')));
  els.forEach(function(e){var o=getComputedStyle(e).overflowY;if((o==='auto'||o==='scroll')&&e.scrollHeight>e.clientHeight)r.push(e)});
  return r;
}
function assinatura(root){var e=root.querySelector('.it b,.nt-url,.top span,h1,h2');return e?e.textContent.trim():''}
function liga(id){
  var root=document.getElementById(id);if(!root)return;
  var snap=null;
  root.addEventListener('click',function(){
    var r=rolaveis(root);snap={t:Date.now(),sig:assinatura(root),tops:r.map(function(e){return e.scrollTop}),n:r.length};
  },true);
  new MutationObserver(function(){
    if(!snap||Date.now()-snap.t>600)return;
    var s=snap;snap=null;
    if(assinatura(root)!==s.sig)return; // outra tela: começa do topo
    var r=rolaveis(root);
    // a lista nova pode ter mudado de tamanho: restaura o que existir, na mesma ordem
    r.forEach(function(e,i){if(s.tops[i]!=null)e.scrollTop=s.tops[i]});
    if(r.length<s.n&&s.n>0)requestAnimationFrame(function(){rolaveis(root).forEach(function(e,i){if(s.tops[i]!=null&&e.scrollTop===0)e.scrollTop=s.tops[i]})});
  }).observe(root,{childList:true,subtree:true});
}
['bag','mm','nb'].forEach(liga);
})();
