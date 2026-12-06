// ================= CANVAS FORA DA TELA NA MEMÓRIA COMUM =================
// Chão da área residencial/rural, sprites de carros e outros caches são desenhados UMA vez em canvas escondidos e depois só colados.
// Canvas escondidos aceleradas pela placa de vídeo podem perder o conteúdo (memória baixa, driver reiniciando, aba em segundo plano):
// depois de um tempo de jogo, ruas, calçadas e carros somem e nada os redesenha. Com willReadFrequently o navegador guarda esses
// canvas na memória comum (CPU), que não é descartada. A tela principal (#c) continua normal.
(function(){
  var gc=HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext=function(t,o){
    if(t==='2d'&&!this.isConnected){o=Object.assign({},o||{},{willReadFrequently:true})}
    return gc.call(this,t,o);
  };
})();
