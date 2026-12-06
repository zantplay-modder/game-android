// TAMPA DE BUEIRO da Rua 4 (entre o jogo do bicho e a Eclipse): futura entrada da dungeon do esgoto (opcional, sem ligação com a torre).
// Só funciona depois que a mãe contou do RG (NT.rgEsgoto) e só abre com o facão. O Zeca indica onde fica a entrada.
// Abrir a tampa leva à dungeon do esgoto (esgdun.js).
(function(){
'use strict';
var TX=-424,TY=648,RAIO=8;
function liberada(){return !!NT.rgEsgoto}
// ---------- visual: ferro fundido escuro sobre o asfalto, no mesmo tom das tampas pequenas do centro ----------
function disco(cx,cy,r,col){for(var y=-r;y<=r;y++){var w=Math.round(Math.sqrt(r*r-y*y+.5));R(col,cx-w,cy+y,w*2+1,1)}}
function desenhaTampa(){
  disco(TX,TY+1,RAIO+1,'#47484d');           // sombra/encaixe no asfalto
  disco(TX,TY,RAIO,'#3a3b40');               // aro
  disco(TX,TY,RAIO-2,'#4e4f55');             // chapa
  disco(TX,TY,RAIO-5,'#45464b');             // miolo rebaixado
  for(var k=-3;k<=3;k+=3){R('#5f6067',TX-4,TY+k,9,1)} // frisos
  R('#6a6b72',TX-5,TY-5,3,1);R('#6a6b72',TX-6,TY-4,1,2); // brilho no canto superior esquerdo
  R('#34353a',TX+2,TY+RAIO-2,4,1);           // sujeira
}
// a tampa é redesenhada depois das faixas de cada rua (a tinta some só por baixo dela)
var band0=band,vband0=vband;
band=function(){band0.apply(this,arguments);desenhaTampa()};
vband=function(){vband0.apply(this,arguments);desenhaTampa()};
// ---------- interação ----------
OBS.city.push({x:TX,y:TY,my:-4,r:14,hide:function(){return !liberada()},f:function(){
  if(dlg||P.dead)return;
  var lam=window.combateTem&&(combateTem('facao')?'facão':combateTem('facaca')?'facão de caça':'');
  if(!lam){
    NT.esgTentou=1;
    return talk([['Você','(Tento levantar a tampa com as mãos.)'],['Você','Enferrujada, presa na borda. Preciso de uma lâmina larga e forte para forçar.']]);
  }
  talk([['Você','(Enfio o '+lam+' na fresta e faço força.)'],['Você','A borda cede. Sobe um cheiro de coisa velha e água parada.']],function(){if(window.esgEntrar)esgEntrar()});
}});
// ---------- Zeca: "Perguntar sobre o esgoto" depois do que a mãe contou ----------
var rj0=renderJunk;
renderJunk=function(){
  rj0.apply(this,arguments);
  if(!liberada())return;
  var its=$('bag').querySelectorAll('.it'),u=its[its.length-1];
  if(u)u.insertAdjacentHTML('beforeend','<button class="b" data-j="esg_zeca">Perguntar sobre o esgoto</button>');
};
EXTH.esg=function(j){
  if(j!=='esg_zeca')return;
  toggleBag();
  var tem=window.combateTem&&(combateTem('facao')||combateTem('facaca'));
  var L=NT.esgZeca?[['Você','Zeca, me lembra onde era a entrada do esgoto?'],['Zeca','A tampa na Rua 4, entre o jogo do bicho e a boate. No meio da rua, rapaz. Difícil errar.']]:
   [['Você','Zeca, preciso entrar no esgoto do centro. Sabe de alguma entrada?'],['Zeca','Esgoto? Perdeu o quê lá embaixo?'],['Você','Meu RG. Joguei num porre, segundo minha mãe.'],['Zeca','Hah. Não é o primeiro que a cidade engole assim.'],['Zeca','Tem uma tampa na Rua 4, entre o jogo do bicho e a boate. Bem no meio da rua.'],['Zeca','Só que está enferrujada e presa. Sem uma lâmina larga e forte pra forçar a borda, nem adianta tentar.']];
  if(NT.esgZeca&&!tem)L.push(['Zeca','E arruma uma lâmina decente. Mão nua não levanta aquilo.']);
  talk(L,function(){NT.esgZeca=1});
  lembrar('esg1','Zeca','O Zeca disse que a entrada do esgoto é uma tampa no meio da Rua 4, entre o jogo do bicho e a boate Eclipse. Está presa: preciso de uma lâmina larga e forte, como o facão, para forçar a borda.');
};
window.ESGOTO={x:TX,y:TY,liberada:liberada};
})();
