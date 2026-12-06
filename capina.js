// Capinar o lote da Casa da Roça com o facão (de açougueiro ou de caça): F (ou R) dá o golpe de sempre, com a animação de ataque, e corta as moitas à frente e derruba árvores mortas, troncos e lixo (cada um aguenta vários golpes).
// Só vale dentro do terreno da casa (depois de comprado) e só com o facão (capinar) ou a enxada (cavar a horta) equipados: nada de tiro fora das masmorras.
(function(){
  var X0=770,X1=1210,Y0=580,Y1=762,ant=false;
  window.capinaLivre=function(){
    if(sc!=='rural'||!window.CASAP||!CASAP.lote||!window.combateRapido)return false;
    if(P.x<X0||P.x>X1||P.y<Y0||P.y>Y1)return false;
    var tem=false,bad=false;
    ['F','R'].forEach(function(k){var s=combateRapido(k);if(s&&s.t==='arma'){if(s.id==='facao'||s.id==='facaca'||s.id==='enxada'||s.id==='foice'||s.id==='ceifadeira')tem=true;else bad=true}});
    return tem&&!bad; // só facão e enxada valem no terreno; qualquer outra arma equipada trava
  };
  // para capinar, cavar e plantar o lote, a casa precisa ao menos de cama e mesa (do notebook)
  window.hortaLiberada=function(quieto){
    var it=(window.CASAP&&CASAP.it)||{};if(it.cama&&it.mesa)return true;
    if(!quieto){var f=!it.cama&&!it.mesa?'uma cama e uma mesa para o notebook':!it.cama?'uma cama':'uma mesa para o notebook';say('Antes de mexer nessa terra, preciso ao menos de um canto para viver na casa. Falta '+f+'.',5)}
    return false;
  };
  function golpe(){
    if(!capinaLivre())return;
    var a=window.combateArma&&combateArma();
    if(a!=='foice'&&a!=='ceifadeira'&&!hortaLiberada())return;
    if(a==='enxada'){if(window.plantioGolpe)plantioGolpe();return}
    if(a==='foice'||a==='ceifadeira'){if(window.plantioColhe)plantioColhe(a==='foice'?4:9);return}
    var cx=P.x+pFace.x*12,cy=P.y-4+pFace.y*12;
    if(window.loteMato&&window.cortaMatoLote)loteMato().forEach(function(m){if(!(CASAP.cort&&CASAP.cort[m.i])&&Math.hypot(m.x-cx,m.y-cy)<=15)cortaMatoLote(m,true)});
    if(window.golpeLixo)golpeLixo(cx,cy);
  }
  var uO=update;
  update=function(){var r=uO.apply(this,arguments);var s=!!(window.combateAtacando&&combateAtacando());if(s&&!ant)golpe();ant=s;return r};
})();
