// Notebook da casa do jogador: abre uma tela com 12 espaços de ícones. O primeiro é a ajuda (?).
// Arquivo isolado. Ganchos no jogo: <script src="notebook.js"> e uma linha alcNote.draw() no desenho do quarto.
(function(){
'use strict';
var DESK=[84,31,26,20]; // mesa + notebook (sólido), ao lado esquerdo da janela
var NB_X=97,NB_Y=52;
SC.room.sol.push(DESK);
OBJ.push({x:NB_X,y:NB_Y,r:28,f:function(){abrir()}});

// ---------- desenho no quarto ----------
function draw(){
  // Visual novo (só aparência): mesa gasta com veios, riscos e marcas de copo; notebook velho com fita na tela,
  // teclas separadas, touchpad, migalhas; carregador caindo pela borda, caneca com resto de café, papel amassado e post-it. Halo pulsante mantido.
  var x=DESK[0],y=DESK[1],pul=.5+.5*Math.sin(t*2.2);
  // luz do notebook: halo largo e pulsante sobre o chão e as paredes (chama o jogador)
  g.save();
  var gr=g.createRadialGradient(x+13,y+8,2,x+13,y+8,46+6*pul);
  gr.addColorStop(0,'rgba(140,210,255,'+(.40+.16*pul).toFixed(3)+')');gr.addColorStop(.45,'rgba(90,160,240,'+(.17+.08*pul).toFixed(3)+')');gr.addColorStop(1,'rgba(60,120,220,0)');
  g.fillStyle=gr;g.fillRect(x-40,y-10,106,90);
  g.restore();
  // sombra da mesa no chão (em bloco)
  g.globalAlpha=.5;R('#000',x+2,y+20,24,2);R('#000',x+25,y+2,1,18);g.globalAlpha=.25;R('#000',x+3,y+22,23,1);g.globalAlpha=1;
  // mesa: contorno, tampo com veios, frente
  R('#2e2016',x,y,26,20);
  R('#5a4128',x+1,y,24,16);R('#6b4e30',x+1,y,24,1);R('#4e3822',x+1,y+15,24,1);
  R('#4e3822',x+2,y+4,9,1);R('#4e3822',x+14,y+7,8,1);R('#4e3822',x+3,y+12,6,1);R('#634830',x+16,y+13,7,1);R('#634830',x+5,y+8,4,1);
  R('#7a5a3a',x+19,y+12,1,1);R('#7a5a3a',x+20,y+13,1,1);R('#7a5a3a',x+21,y+14,1,1); // risco
  R('#3b2a1c',x,y+16,26,4);R('#4a3420',x,y+16,26,1);R('#2e2016',x+12,y+17,2,3);R('#241810',x,y+19,26,1);
  // marcas de copo
  R('#4a3420',x+1,y+3,1,2);R('#4a3420',x+2,y+2,2,1);R('#4a3420',x+4,y+3,1,2);R('#4a3420',x+2,y+5,2,1);
  R('#4e3822',x+20,y+9,3,1);R('#4e3822',x+19,y+10,1,1);R('#4e3822',x+23,y+10,1,1);R('#4e3822',x+20,y+11,3,1);
  // post-it âmbar e papel amassado
  R('#9a7e48',x+1,y+8,4,4);R('#c9a86a',x+1,y+8,4,3);R('#8a6a3a',x+2,y+9,2,1);
  R('#8a8478',x+22,y+3,3,3);R('#c8c0b0',x+22,y+3,2,2);R('#e0d8c8',x+22,y+3,1,1);R('#a8a094',x+24,y+4,1,1);
  // notebook: tampa (tela) com moldura e fita
  R('#121318',x+5,y,16,10);R('#2a2d36',x+6,y+1,14,8);
  R('#2a6ab0',x+7,y+2,12,6);R('#3a8fe0',x+7,y+2,12,5);R('#6ab4f0',x+7,y+2,12,1);
  R('#cfe8ff',x+8,y+3,5,1);R('#8ac8f8',x+8,y+5,8,1);R('#8ac8f8',x+8,y+6,4,1);R('#cfe8ff',x+14,y+3,3,1); // linhas de texto
  if(Math.floor(t*1.6)%2)R('#ffffff',x+13,y+6,1,1); // cursor piscando
  R('#1e4e88',x+16,y+5,1,1);R('#1e4e88',x+17,y+6,1,1); // trinca no canto da tela
  R('#c9a86a',x+5,y,3,2);R('#a88a50',x+5,y+1,3,1);R('#c9a86a',x+19,y+8,2,2); // fita colada
  R('#14161a',x+5,y+10,16,1);R('#3a3d46',x+7,y+10,2,1);R('#3a3d46',x+17,y+10,2,1); // dobradiça
  // base: teclado com teclas separadas, barra de espaço, touchpad, sujeira
  R('#1e2026',x+4,y+11,18,7);R('#3a3d46',x+5,y+11,16,6);R('#4a4d58',x+5,y+11,16,1);
  for(var k=0;k<7;k++){R('#22242b',x+6+k*2,y+12,1,1);R('#22242b',x+7+k*2,y+13,1,1)}
  R('#22242b',x+9,y+14,8,1);
  R('#2e3038',x+11,y+15,4,2);R('#44474f',x+11,y+15,4,1);
  R('#5a5048',x+8,y+12,1,1);R('#6a5a44',x+18,y+14,1,1);R('#5a5048',x+16,y+16,1,1);
  // luz da tela sobre o teclado
  g.globalAlpha=.10+.06*pul;R('#9ad0ff',x+5,y+11,16,3);g.globalAlpha=1;
  // carregador: sai da lateral, atravessa a mesa e cai pela borda
  R('#14141a',x+21,y+14,2,1);R('#1a1a1e',x+23,y+15,1,1);R('#1a1a1e',x+24,y+16,1,2);R('#1a1a1e',x+25,y+18,1,2);R('#2a2a30',x+24,y+12,2,2);R('#3e8a4a',x+25,y+12,1,1);
  // caneca com resto de café e pingo na mesa
  R('#8a8478',x+1,y+12,4,4);R('#d9cfc0',x+1,y+12,3,3);R('#3a2414',x+2,y+13,1,1);R('#c8c0b0',x+4,y+13,1,2);
  R('#4a3420',x+5,y+14,1,1);
  // brilho pulsante da tela
  g.globalAlpha=.20+.12*pul;R('#bfe6ff',x+7,y+2,12,6);g.globalAlpha=1;
  g.globalAlpha=.08+.05*pul;R('#9ad0ff',x,y,26,20);g.globalAlpha=1;
}

// ---------- tela ----------
var DICAS=[
 {t:'Dicas gerais',l:['Quem conversa descobre muita coisa. O bar é um bom lugar para ouvir.','Gente que você ajuda lembra de você: alguns trabalhos só aparecem para quem tem a confiança certa.','Nem tudo precisa ser resolvido no mesmo dia. O tempo passa, mas as portas costumam continuar lá.','Cuide de Fome e Torpor antes de sair andando longe. Dormir e comer são mais baratos que se arrepender.','O aluguel vence: renove pelo notebook (Moradias ou AlugaFácil) antes de perder a casa.','De vez em quando, uma lembrança toca ao longe. Preste atenção.']},
 {t:'Controles',l:['Setas ou WASD: andar. Shift: correr (gasta fome). Funciona com Caps Lock ligado.','E, Espaço ou Enter: agir, falar, avançar texto.','I: abrir a mochila. Esc: menu (salvar, opções).','No celular, use os botões na tela.']},
 {t:'Controle (Xbox)',l:['Basta conectar e apertar um botão: o jogo avisa.','Analógico ou direcional: andar. LT ou RT: correr.','A: agir. B ou Start: menu e fechar. Y ou Back: mochila.','X: atacar com a arma equipada. LB e RB: itens dos quadrados da tela.','Nos menus, o direcional move o destaque amarelo, A confirma e B fecha.','Dirigindo com câmbio manual: RT sobe a marcha e LT desce.']},
 {t:'As barras',l:['Vida: se zerar, acabou.','Fome: coma antes de ela zerar.','Torpor: o álcool no seu corpo. Muito alto atrapalha tudo. Zero cobra um preço.','Honra: o que a cidade pensa de você.']},
 {t:'Dinheiro e tempo',l:['O dia passa sozinho, e a noite também.','Muitos lugares têm hora para abrir e fechar.','Dormir na cama passa o tempo e recupera o corpo.']},
 {t:'Trabalhos',l:['Há bicos espalhados pela cidade.','Alguns pedem que você esteja inteiro.','Quanto melhor você faz, mais recebe.','Converse com todo mundo: sempre tem alguém precisando de algo.']},
 {t:'Mochila e anotações',l:['A mochila tem abas: Mochila, Pessoas, Lembranças, Documentos e Tesouros.','Lembranças guarda o que você já descobriu e as pistas que ouviu.','No controle, LB e RB trocam de aba.','Aqui no notebook, o app Mapas mostra as regiões que você já visitou.']},
 {t:'Armas e perigo',l:['F ataca com a arma equipada (X no controle). Cada arma tem seu alcance e sua pausa entre golpes.','Só há combate em lugares escondidos. Nas ruas ninguém luta com você.']},
 {t:'Polícia',l:['Nem tudo que parece de graça é de graça.','Ser visto fazendo besteira tem consequências.','Quem está sendo procurado não entra em lugar nenhum, só em casa.']},
 {t:'Áreas e carro',l:['A cidade é só o começo.','Para ir longe, é preciso carro ou ônibus.','O carro anda a combustível. Com o câmbio manual ligado nas Opções, F sobe a marcha e Shift desce.','Cada lugar novo vale uma visita.']},
 {t:'Jogos',l:['Alguns bares têm gente disposta a apostar dinheiro.','Nos jogos de mira, setas ou analógico giram a mira (↑ ou LT mira devagar). E ou A carrega a força, e de novo solta.','Segurar ↓ por 2 segundos é desistir, e desistir perde a aposta.','Beber demais faz a mão tremer.']},
 {t:'Opções',l:['Esc abre o menu: salvar, carregar e opções.','Som liga e desliga, e o Volume muda o nível de tudo. Há também tela cheia e câmbio manual do carro. A tela se ajusta sozinha ao tamanho da janela: nas ruas a visão alarga, e em interiores fica no quadro clássico.','Visual retrô tem três jeitos de deixar a tela com cara de TV antiga, de efeito completo a só o CRT puro.','Quem quiser a imagem limpa, é só desligar.']},
 {t:'Salvar',l:['O jogo nunca salva sozinho.','Esc, depois Salvar agora, e escolha um espaço.','São 3 espaços. Salvar num espaço ocupado substitui o que estava lá.']}
];
var el=null,aberta=false,vista='desk',sel=0,apps=[],appI=0,foco=0,tAbre=0;
var css=document.createElement('style');
css.textContent=''
+'#nb{position:absolute;inset:0;z-index:18;display:none;flex-direction:column;font-family:inherit;color:#e8e0d0;background:linear-gradient(#10264a,#0b1630);overflow:hidden}'
+'#nb.on{display:flex}'
+'#nb .top{display:flex;justify-content:space-between;align-items:center;padding:calc(var(--cw)/90) calc(var(--cw)/60);background:#0a1020;border-bottom:2px solid #2f6fb0;font-size:calc(var(--cw)/50)}'
+'#nb .x{font:inherit;font-size:calc(var(--cw)/48);background:#a8323e;color:#fff;border:2px solid #e8e0d0;padding:0 calc(var(--cw)/60);cursor:pointer}'
+'#nb .grade{flex:1;display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(3,1fr);gap:calc(var(--cw)/40);padding:calc(var(--cw)/30);align-content:center}'
+'#nb .ic{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2%;border:2px dashed #2a4a78;background:#0d1b38;border-radius:6px;font:inherit;color:#8aa4c8;font-size:calc(var(--cw)/60);padding:0;min-height:0}'
+'#nb .ic.ok{border:2px solid #e8e0d0;background:#12306a;color:#fff;cursor:pointer}'
+'#nb .ic.ok:hover,#nb .ic.ok.f{background:#1f4a96}'
+'#nb .gl{font-size:calc(var(--cw)/10);line-height:1;font-weight:700;text-shadow:0 0 calc(var(--cw)/60) currentColor}'
+'#nb .appc{flex:1;overflow:auto;padding:calc(var(--cw)/40);font-size:calc(var(--cw)/50);line-height:1.5}'
+'#nb .appc h2{margin:0 0 calc(var(--cw)/90);font-size:calc(var(--cw)/36);color:#ffd21a}'
+'#nb .appc .cx{border:2px solid #2f6fb0;background:#0f1a36;padding:calc(var(--cw)/60);margin-bottom:calc(var(--cw)/60)}'
+'#nb .appc .ln{display:flex;justify-content:space-between;gap:8px}'
+'#nb .appc .ok{color:#7ad88a}#nb .appc .ruim{color:#ff7a7a}#nb .appc .dim{color:#8aa4c8}'
+'#nb .appc button{font:inherit;font-size:calc(var(--cw)/50);background:#2a7a3a;color:#fff;border:2px solid #e8e0d0;padding:calc(var(--cw)/150) calc(var(--cw)/50);cursor:pointer}'
+'#nb .appc button[disabled]{opacity:.4;cursor:default}'
+'#nb .q{font-size:calc(var(--cw)/9);line-height:1;color:#ffd21a;text-shadow:0 0 calc(var(--cw)/40) #ffb800,calc(var(--cw)/160) calc(var(--cw)/160) 0 #7a4a00;font-weight:700;animation:nbp 1.2s ease-in-out infinite}'
+'@keyframes nbp{0%,100%{transform:scale(1)}50%{transform:scale(1.14)}}'
+'#nb .jan{flex:1;display:flex;min-height:0;margin:calc(var(--cw)/60);border:3px solid #e8e0d0;background:#0f1a36;box-shadow:0 0 0 2px #0a1020}'
+'#nb .lado{display:flex;flex-direction:column;gap:2px;padding:calc(var(--cw)/90);background:#0a1226;border-right:2px solid #2f6fb0;overflow:auto;min-width:28%}'
+'#nb .lado button{font:inherit;font-size:calc(var(--cw)/55);text-align:left;color:#cfe0ff;background:#13234a;border:2px solid transparent;padding:calc(var(--cw)/130) calc(var(--cw)/90);cursor:pointer}'
+'#nb .lado button.on,#nb .lado button:hover{background:#2a4a96;border-color:#e8e0d0;color:#fff}'
+'#nb .txt{flex:1;padding:calc(var(--cw)/50);overflow:auto;font-size:calc(var(--cw)/52);line-height:1.5}'
+'#nb .txt h2{margin:0 0 calc(var(--cw)/80);font-size:calc(var(--cw)/38);color:#ffd21a}'
+'#nb .txt p{margin:0 0 calc(var(--cw)/110)}'
+'#nb .txt p:before{content:"• ";color:#5aa0e0}'
+'#nb .bar{display:flex;justify-content:space-between;padding:calc(var(--cw)/140) calc(var(--cw)/60);background:#0a1020;border-top:2px solid #2f6fb0;font-size:calc(var(--cw)/70);color:#8aa4c8}';
document.head.appendChild(css);
var cont=document.getElementById('c').parentNode;
el=document.createElement('div');el.id='nb';cont.appendChild(el);
function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function render(){
  var h='';
  if(vista==='desk'){
    h='<div class="top"><span>Meu notebook</span><button class="x" data-a="sair">Fechar ✕</button></div><div class="grade">';
    h+='<button class="ic ok'+(foco===0?' f':'')+'" data-a="ajuda" aria-label="Ajuda"><span class="q">?</span><span>Ajuda</span></button>';
    apps.forEach(function(a,i){h+='<button class="ic ok'+(foco===i+1?' f':'')+'" data-ap="'+i+'" aria-label="'+esc(a.nome)+'"><span class="gl" style="color:'+(a.cor||'#fff')+'">'+a.icone+'</span><span>'+esc(a.nome)+'</span></button>'});
    for(var i=1+apps.length;i<12;i++)h+='<div class="ic"></div>';
    h+='</div><div class="bar"><span>12 espaços</span><span>Esc fecha</span></div>';
  }else if(vista==='app'){
    var ap=apps[appI];
    if(ap.pleno)h='<div class="appc pleno">'+ap.html()+'</div>';else
    h='<div class="top"><span>'+esc(ap.titulo||ap.nome)+'</span><button class="x" data-a="volta">Voltar ✕</button></div><div class="appc">'+ap.html()+'</div><div class="bar"><span>'+esc(ap.nome)+'</span><span>Esc volta</span></div>';
  }else{
    var d=DICAS[sel];
    h='<div class="top"><span>Ajuda</span><button class="x" data-a="volta">Voltar ✕</button></div><div class="jan"><div class="lado">';
    DICAS.forEach(function(s,i){h+='<button data-s="'+i+'" class="'+(i===sel?'on':'')+'">'+esc(s.t)+'</button>'});
    h+='</div><div class="txt"><h2>'+esc(d.t)+'</h2>'+d.l.map(function(l){return '<p>'+esc(l)+'</p>'}).join('')+'</div></div><div class="bar"><span>Dicas gerais, sem spoilers</span><span>Esc volta</span></div>';
  }
  el.innerHTML=h;
}
function abrir(){
  if(aberta||dlg||P.dead||mg.on||bagOpen||(sc!=='room'&&sc!=='aptor'&&sc!=='casal'&&sc!=='casaP'&&sc!=='barraco'&&sc!=='favA'&&sc!=='favB'))return; // só abre dentro de casa, no quarto
  aberta=true;vista='desk';sel=0;foco=0;tAbre=performance.now();ui=true;window.pausa=true;
  keys.ArrowLeft=keys.ArrowRight=keys.ArrowUp=keys.ArrowDown=false;
  render();el.classList.add('on');
}
function fechar(){
  if(!aberta)return;aberta=false;el.classList.remove('on');ui=false;window.pausa=false;last=performance.now();
}
// segurança: a tela nunca fica aberta fora do quarto (carregar save, morrer, trocar de lugar)
function soFecha(){if(!aberta)return;aberta=false;el.classList.remove('on')}
var resetOrig=reset;
reset=function(){soFecha();return resetOrig.apply(this,arguments)};
setInterval(function(){if(aberta&&((sc!=='room'&&sc!=='aptor'&&sc!=='casal'&&sc!=='casaP'&&sc!=='barraco'&&sc!=='favA'&&sc!=='favB')||P.dead)){soFecha();ui=false;window.pausa=false;last=performance.now()}},250);
function voltar(){if(vista==='app'&&apps[appI].voltar&&apps[appI].voltar()){render();return}if(vista==='ajuda'||vista==='app'){vista='desk';render()}else fechar()}
el.addEventListener('click',function(e){
  var ba=e.target.closest&&e.target.closest('[data-ap]');
  if(ba){var n=+ba.dataset.ap;if(vista==='desk'&&ba.classList.contains('ic')){appI=n;vista='app';if(apps[n].abrir)apps[n].abrir();render();return}
    if(vista==='app'){if(apps[appI].click&&apps[appI].click(ba.dataset))render();return}}
  var b=e.target.closest&&e.target.closest('[data-a],[data-s]');if(!b)return;
  if(b.dataset.s!==undefined){sel=+b.dataset.s;render();return}
  var a=b.dataset.a;
  if(a==='ajuda'){vista='ajuda';sel=0;render()}else if(a==='volta')voltar();else if(a==='sair')fechar();
});
// com a tela aberta, o teclado não chega ao jogo; Esc volta/fecha
addEventListener('keydown',function(e){
  if(!aberta)return;
  e.stopImmediatePropagation();
  if(e.key==='Escape'){e.preventDefault();voltar();return}
  if(vista==='ajuda'&&(e.key==='ArrowDown'||e.key==='s'||e.key==='ArrowUp'||e.key==='w')){e.preventDefault();sel=(sel+(e.key==='ArrowDown'||e.key==='s'?1:-1)+DICAS.length)%DICAS.length;render()}
  else if(vista==='desk'){
    var n=1+apps.length,k=e.key;
    if(k==='ArrowRight'||k==='d'){e.preventDefault();foco=(foco+1)%n;render()}
    else if(k==='ArrowLeft'||k==='a'){e.preventDefault();foco=(foco-1+n)%n;render()}
    else if(k==='ArrowDown'||k==='s'){e.preventDefault();foco=Math.min(n-1,foco+4);render()}
    else if(k==='ArrowUp'||k==='w'){e.preventDefault();foco=Math.max(0,foco-4);render()}
    else if((k==='Enter'||k==='e'||k===' ')&&!e.repeat&&performance.now()-tAbre>400){e.preventDefault();
      if(foco===0){vista='ajuda';sel=0}else{appI=foco-1;vista='app';if(apps[appI].abrir)apps[appI].abrir()}render()}
  }
},true);
addEventListener('keyup',function(e){if(aberta)e.stopImmediatePropagation()},true);
window.alcNote={addApp:function(a){apps.push(a)},render:function(){if(aberta)render()},draw:draw,abrir:abrir,fechar:fechar,aberta:function(){return aberta}};
})();
