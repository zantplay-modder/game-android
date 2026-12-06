// Abertura: o jogador chega bêbado ao antigo emprego e o patrão conta que ele já foi demitido.
// Roda só em jogo novo (chamada por save.js). Esc pula.
(function(){
'use strict';
var PRED=[28,8,184,78],CX=120,PORTA=86,SY=99,FALAS=[
 ['Seu Araújo','Você de novo? Meu Deus, olha o seu estado.'],
 ['Você','Seu Araújo... eu vim pegar meu lugar de volta.'],
 ['Seu Araújo','Seu lugar? Rapaz, você foi demitido faz uma semana.'],
 ['Você','Uma semana? Eu achei que... era ontem.'],
 ['Seu Araújo','Todo dia aquele cheiro de cachaça. Primeiro você atrasava, depois errava, depois nem aparecia.'],
 ['Seu Araújo','Eu gostava de você. Mas essa cachaça está te comendo vivo.'],
 ['Você','Só mais uma chance... eu paro. Eu juro.'],
 ['Seu Araújo','Você disse isso semana passada. Vai pra casa. Dorme, come alguma coisa.'],
 ['Seu Araújo','E pensa no que eu falei. Não é por mal.']
];
var ST=null,actOrig=act;
act=function(){if(ST&&!dlg)return;return actOrig()};
function lerp(a,b,k){return a+(b-a)*Math.max(0,Math.min(1,k))}
function ceu(){ // entardecer
  var C=['#1c1a30','#2a2140','#3a2a4c','#55354e','#7a4450','#a8584c'];
  for(var i=0;i<C.length;i++)R(C[i],-4,i*4,248,4);
  R('#c8704a',-4,24,248,2);
}
function fundo(t){
  ceu();
  // prédios vizinhos
  R('#1e1c2a',-4,18,36,70);R('#262434',-4,18,36,2);R('#1e1c2a',208,24,40,64);R('#262434',208,24,40,2);
  for(var y=30;y<80;y+=12){R('#30303e',2,y,6,7);R('#e0c070',2,y,6,3);R('#30303e',16,y,6,7);R('#1b1d26',216,y,8,7);R('#e0c070',228,y,6,7)}
  // calçada e rua
  R('#5e5a54',-4,PORTA,248,22);R('#7a766c',-4,PORTA,248,2);
  for(var x=-4;x<248;x+=22)R('#4e4a44',x,PORTA+2,1,20);
  R('#2a2b35',-4,PORTA+22,248,100);R('#3a3b46',-4,PORTA+22,248,2);
  for(var x2=4;x2<248;x2+=26)R('#a8a070',x2,140,12,2);
  // poste de luz com brilho
  R('#14161c',18,56,3,52);R('#14161c',14,54,12,3);R('#ffe9a0',15,57,7,2);
  g.globalAlpha=.18;R('#ffe9a0',6,58,28,40);g.globalAlpha=1;
}
function predio(aberta){
  resPredio(PRED,true,5);
  // placa
  R('#14161c',CX-36,14,72,12);R('#e8c14a',CX-35,15,70,10);R('#1b1d26',CX-33,17,66,6);
  g.font='8px Pixelify Sans,monospace';g.fillStyle='#e8c14a';g.textAlign='center';g.fillText('ARAÚJO & CIA',CX,23,60);g.textAlign='left';
  if(aberta){R('#f0d890',CX-6,PORTA-13,12,13);R('#c8a85a',CX-6,PORTA-13,12,1);g.globalAlpha=.2;R('#ffe9a0',CX-10,PORTA,20,10);g.globalAlpha=1}
}
var COR_J={h:'#1a1410',s:'#c9a07a',get b(){return AP.J},get l(){return AP.C}},COR_P={h:'#8a8a8a',s:'#c9a07a',b:'#2a3550',l:'#1b1b22'};
function pessoa(x,y,c,bob,costas){R('#00000040',Math.round(x)-6,Math.round(y)+1,12,2);person(Math.round(x),Math.round(y)-(bob?1:0),Object.assign({fixo:1},c),0,costas)}
function legenda(txt,a){mgT=[];if(txt&&a>0.02)mgTx(txt,120,150,a>.6?'#d9cfc0':'#8a8092','center',8);mgFlush()}
function desenha(){
  if(!ST)return;
  var now=performance.now(),dt=Math.min(.05,(now-ST.ult)/1000)*1.2;ST.ult=now; // 20% mais rápido
  ST.t+=dt;var t=ST.t;
  g.setTransform(1,0,0,1,0,0);VX0=-4;VX1=246;VY0=-4;VY1=180;g.globalAlpha=1;
  // câmera tonta
  var k=ST.fase==='saida'?.4:1;
  cv.style.transform='rotate('+(Math.sin(t*1.3)*.8*k).toFixed(2)+'deg) translateX('+(Math.sin(t*1.9)*2*k).toFixed(1)+'px)';
  cv.style.filter='blur('+(.5*k).toFixed(2)+'px) saturate(1.25) hue-rotate('+(Math.sin(t*.9)*8).toFixed(1)+'deg)';
  if(ST.fase==='carro'){
    var et=ST.t-ST.t2;est={t:et,dir:-1,sway:1};
    cv.style.transform='rotate('+(Math.sin(t*1.6)*1.6).toFixed(2)+'deg) translateX('+(Math.sin(t*2.3)*3).toFixed(1)+'px)';
    cv.style.filter='blur(.8px) saturate(1.25) hue-rotate('+(Math.sin(t*.9)*8).toFixed(1)+'deg)';
    try{drawEst()}finally{est=null}
    if(et>=7)fim();
    return;
  }
  fundo(t);
  var jx=ST.jx,jy=SY,bob=Math.floor(t*6)%2,bx=CX,by=ST.by;
  if(ST.fase==='anda'){
    var v=24*(.55+.45*Math.sin(t*2.1)),pare=Math.sin(t*1.1)>.82?0:1; // de vez em quando quase para
    jx+=v*pare*dt;jy+=Math.sin(t*3.3)*2.4;ST.jx=jx;
    if(jx>=98){ST.jx=98;ST.fase='espera';ST.t2=t}
  }else{jy+=Math.sin(t*2.2)*1.4}
  if(ST.fase==='espera'&&t-ST.t2>.9){ST.fase='porta';ST.t2=t}
  var aberta=ST.fase==='porta'||ST.fase==='fala'||ST.fase==='volta';
  predio(aberta);
  if(ST.fase==='porta'){ST.by=lerp(PORTA,SY-2,(t-ST.t2)/.9);by=ST.by;if(t-ST.t2>1){ST.fase='fala';ST.t2=t;talk(FALAS,function(){if(ST){ST.fase='volta';ST.t2=ST.t}})}}
  if(ST.fase==='volta'){ST.by=lerp(SY-2,PORTA,(t-ST.t2)/1);by=ST.by;if(t-ST.t2>1.1){ST.fase='saida';ST.t2=t}}
  var desenhaPatrao=ST.fase==='porta'||ST.fase==='fala'||ST.fase==='volta';
  // ordem de profundidade: quem tem y menor fica atrás
  var L=[];if(desenhaPatrao)L.push([by,function(){pessoa(bx,by,COR_P,0,false)}]);
  L.push([jy,function(){pessoa(jx,jy,COR_J,bob,false)}]);
  L.sort(function(a,b){return a[0]-b[0]});L.forEach(function(e){e[1]()});
  // legenda e fades
  var al=1;
  if(t<1.2)al=1-t/1.2;else al=0;
  if(ST.fase==='saida'){al=Math.min(1,(t-ST.t2)/1.3)}
  if(al>0){g.fillStyle='rgba(0,0,0,'+al.toFixed(2)+')';g.fillRect(-4,-4,252,184)}
  if(ST.fase==='saida'&&t-ST.t2>1.5){ST.fase='carro';ST.t2=t;clock=PERIOD*18/12}
}
function fim(){
  if(!ST)return;var e=ST.fim;ST=null;est=null;
  window.alcIntroOn=false;window.pausaDraw=null;
  cv.style.transform='';cv.style.filter='';
  dlg=null;ui=false;$('msg').textContent='';mgT=[];mgLimpa();
  clock=window.__introClock;
  window.quedaIni=true;
  talk([['Você','Acordei de novo. A cabeça pesa e o bolso está vazio.'],['Você','O aluguel está atrasado. Em 10 dias vou ser despejado.'],['Você','Acho que tudo que preciso saber está no computador.']]);
  if(e)e();
}
addEventListener('keydown',function(e){
  if(ST&&e.key==='Escape'){e.stopImmediatePropagation();e.preventDefault();fim()}
},true);
window.alcIntro={fase:function(){return ST?ST.fase:null},
  tocar:function(aoFim){
    window.__introClock=clock;clock=PERIOD*.93; // fim de tarde só durante a cena
    window.alcIntroOn=true;ST={t:0,ult:performance.now(),fase:'anda',jx:-14,by:PORTA,t2:0,fim:aoFim};
    $('msg').textContent='';mt=0;dlg=null;ui=false;window.pausaDraw=desenha;
  },
  ativa:function(){return !!ST}
};
})();
