// Durante a luta contra um chefe de dungeon (a mão da Torre II, a Boca da Pirâmide, o esqueleto do mausoléu) as portas da sala ficam trancadas:
// não dá para sair até o chefe morrer. Morrer ou carregar um save não é bloqueado.
(function(){
  function luta(){return !!((window.bossT2&&bossT2())||(window.bossBoca&&bossBoca())||(window.bossMaus&&bossMaus()))}
  window.bossTrancado=luta;
  var go0=go;
  go=function(s,x,y){
    if(s!==sc&&!P.dead&&luta()){say('A porta não abre. Só resta lutar até o fim.',3);return}
    return go0.apply(this,arguments);
  };
})();
