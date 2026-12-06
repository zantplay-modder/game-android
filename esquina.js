// ================= ESQUINA DA CARNE · interior do mercado da favela =================
// Açougue + mercearia decadente: azulejo branco encardido, luz de tubo falhando, cesta de 8 itens, caixa e roubo (mesmas regras das outras lojas).
(function(){
'use strict';
var N='Nilton';
function t0(){return typeof t==='number'?t:0}
var ID='esqC';
SC[ID]={w:240,x0:10,x1:230,y0:56,y1:156,sol:[[56,62,128,18],[14,96,52,30],[94,96,52,30],[174,96,52,30],[186,44,46,16],[12,44,40,16]]};
ABRE[ID]=function(h){return true}; // aberta 24h
FECH[ID]='A Esquina da Carne está fechada.';
// ---------- mercadorias (as que já existem no jogo + farmácia) ----------
Object.assign(PRECO,{torresmo:350,pastel:400,salgado:300,ovo:150,sanduiche:500,cereal:200,cura:2500,curativo:500,mela:1250,alcool:600});
Object.assign(CNOME,{torresmo:'torresmo',pastel:'pastel de carne',salgado:'salgado',ovo:'ovo cozido',sanduiche:'sanduíche',cereal:'barra de cereal',cura:'Sanavit Forte',curativo:'Curabem',mela:'Dormix',alcool:'Etanol Chama Viva'});
var PRAT={
  b:{nome:'Bebidas e fumo',fala:'Gelada nem sempre. Barata sempre.',itens:[['cerveja','Cerveja gelada'],['pinga','Pinga da casa'],['vodca','Vodca barata'],['uisque','Uísque'],['vinho','Vinho tinto'],['cigarro','Cigarro']]},
  m:{nome:'Mercearia',fala:'Pão do dia e fruta que ainda está boa.',itens:[['pao','Pão'],['broa','Broa de milho'],['rosca','Rosca doce'],['bolo','Bolo de fubá'],['banana','Banana-prata'],['maca','Maçã'],['laranja','Laranja'],['mamao','Mamão']]},
  s:{nome:'Salgados e frios',fala:'Não pergunta há quanto tempo está aí.',itens:[['torresmo','Torresmo'],['pastel','Pastel de carne'],['salgado','Salgado requentado'],['ovo','Ovo cozido'],['sanduiche','Sanduíche natural'],['cereal','Barra de cereal']]},
  f:{nome:'Farmácia',fala:'Remédio e curativo. Receita, aqui, ninguém pede.',itens:[['cura','Sanavit Forte'],['curativo','Curabem'],['mela','Dormix'],['alcool','Etanol Chama Viva']]}
};
function abrirPrat(k){if(dlg||P.dead)return;lojaAtual=ID+'_'+k;lojaMsg='';bagMode='lojaR';bagOpen=true;$('bag').hidden=false;$('mm').hidden=true;ui=true;renderLojaR()}
{var rlO=renderLojaR;renderLojaR=function(){
  if(lojaAtual.indexOf(ID+'_')!==0)return rlO.apply(this,arguments);
  var S=PRAT[lojaAtual.slice(ID.length+1)],h='<div class="it"><b>Esquina da Carne · '+S.nome+'</b><span>'+(lojaMsg||S.fala)+'</span><span>'+fm(money)+'</span></div>';
  S.itens.forEach(function(it,i){h+='<div class="it"><span>'+it[1]+' · '+fm(PRECO[it[0]])+'</span><button class="b" data-j="lr" data-k="'+i+'">Pôr na cesta</button></div>'});
  if(cestaN())h+='<div class="it"><span>Na cesta: '+cestaN()+' item(ns) · '+fm(cestaTotal())+'. Pague no caixa.</span></div>';
  $('bag').innerHTML=h+'<div class="it"><button class="b" data-x="1">Sair</button></div>'}}
{var lcO=lojaCompra;lojaCompra=function(i){
  if(lojaAtual.indexOf(ID+'_')!==0)return lcO.apply(this,arguments);
  var it=PRAT[lojaAtual.slice(ID.length+1)].itens[i];if(!it)return;
  if(cestaN()>=CESTA_MAX)lojaMsg='A cesta está cheia ('+CESTA_MAX+' itens). Pague no caixa ou devolva algo antes.';
  else{cesta[it[0]]=(cesta[it[0]]||0)+1;lojaMsg=it[1]+' na cesta. Total: '+fm(cestaTotal())+'. Pague no caixa.'}
  renderLojaR()}}
{var rcO=renderCaixa;renderCaixa=function(){
  if(sc!==ID)return rcO.apply(this,arguments);
  var n=cestaN(),h='<div class="it"><b>Caixa · Esquina da Carne</b><span>'+fm(money)+'</span></div>';
  h+='<div class="it"><span>'+(n?'Cesta: '+Object.keys(cesta).filter(function(k){return cesta[k]}).map(function(k){return cesta[k]+' '+CNOME[k]}).join(', ')+' = '+fm(cestaTotal()):'Cesta vazia. Pega o que precisar nas prateleiras e volta aqui para pagar.')+'</span>'+(n?'<button class="b" data-j="pay">Pagar</button>':'')+'</div>';
  $('bag').innerHTML=h+'<div class="it"><button class="b" data-x="1">Fechar</button></div>'}}
function falaNilton(){
  if(dlg||P.dead)return;
  if(!NT.esqVis){
    NT.esqVis=1;
    lembrar('esq1',N,'A Esquina da Carne, na favela, vende bebida, pão, salgado e remédio. Pego o que quero na cesta e pago no caixa com o Nilton. Sair sem pagar é roubo. Funciona dia e noite.');
    return talk([[N,'Entra, mas não demora. Aqui é a Esquina da Carne.'],[N,'Pegou, põe na cesta e paga aqui. Fiado, não. E se sair sem pagar, eu sei onde você dorme.']],function(){openCaixa()});
  }
  openCaixa();
}
OBS[ID]=[{x:120,y:78,my:-30,r:28,f:falaNilton},{x:40,y:112,my:-24,r:36,f:function(){abrirPrat('b')}},{x:120,y:112,my:-24,r:36,f:function(){abrirPrat('m')}},{x:200,y:112,my:-24,r:36,f:function(){abrirPrat('s')}},{x:208,y:66,my:-24,r:26,f:function(){abrirPrat('f')}},{x:128,y:160,f:function(){var p=FAVDBG.portas().merc;go('favela',p[0],p[1]+4)}}];
// a porta da fachada deixa de avisar "ainda não abriu" e passa a entrar
(function(){var p=FAVDBG.portas().merc;for(var i=0;i<OBS.favela.length;i++){var o=OBS.favela[i];if(o.x===p[0]&&o.y===p[1]){o.f=function(){entrar(ID,128,148)};break}}})();
{var goO=go;go=function(s,x,y){var r=goO.apply(this,arguments);if(s===ID&&prim(ID))say('Esquina da Carne: cheiro de sangue velho e cloro. A luz de tubo pisca, o freezer reclama e o azulejo já foi branco.',5);return r}}
// ---------- desenho ----------
function lampOn(i,T){var u=(T*1.3+i*3.7)%9,b=rhs(Math.floor(T*14)+i*31,7);return !(u>8.35&&b<.7)&&!(b>.965)}
function gond(gx,gy,lab,cor,desenha){
  R('#0000002e',gx,gy+30,52,4);R('#5a5e5c',gx,gy,52,30);R('#7c807c',gx,gy,52,2);
  R(cor,gx+1,gy+2,50,7);g.font='6px Pixelify Sans,monospace';g.fillStyle='#e8e4d0';g.textAlign='center';g.fillText(lab,gx+26,gy+8,48);g.textAlign='left';
  R('#34383a',gx+1,gy+9,50,19);R('#6a6e6a',gx+1,gy+17,50,2);R('#6a6e6a',gx+1,gy+27,50,2);
  R('#7a4a2a',gx+44,gy+22,6,1);R('#7a4a2a',gx+46,gy+23,3,2); // ferrugem
  for(var i=0;i<4;i++){desenha(i,gx+3+i*12,gy+10,0);desenha(i,gx+3+i*12,gy+20,1)}
}
function garrafa(i,x,y,row){
  var k=row?(i+2)%4:i,c=['#7a4a1a','#d8e4ec','#9ac8e0','#6a1428'][k],r=['#d8a840','#3a8a3a','#3a8fc0','#d8c8a0'][k];
  R(c,x+2,y+3,5,6);R(c,x+3,y,3,4);R(r,x+2,y+5,5,2);R('#ffffff40',x+3,y+4,1,4);R('#2a2a30',x+3,y,3,1);
}
function mercearia(i,x,y,row){
  if(!row){ // pães
    if(i===0){R('#c28a3a',x,y+2,10,5);R('#8a5a22',x+1,y+1,8,1);R('#f0d08a',x+3,y+3,4,1)}
    else if(i===1){R('#d8a050',x+1,y+1,8,6);R('#8a5a22',x+4,y+2,2,4)}
    else if(i===2){R('#c28a3a',x+1,y+1,8,6);R('#8a5a22',x+3,y+3,4,2);R('#f0d08a',x+2,y+2,2,1)}
    else{R('#a8821e',x,y+2,10,5);R('#e8c14a',x+1,y+2,8,4);R('#fff6d8',x+2,y+3,2,1)}
  }else{ // frutas
    if(i===0){R('#d8b83a',x,y+3,8,2);R('#d8b83a',x+1,y+5,6,1);R('#d8b83a',x+6,y+1,2,3)}
    else if(i===1){R('#b02a3a',x+1,y+2,7,5);R('#b02a3a',x,y+3,9,3);R('#e07a7a',x+2,y+3,2,1);R('#4a7a2a',x+4,y,2,2)}
    else if(i===2){R('#d8782b',x+1,y+2,7,5);R('#d8782b',x,y+3,9,3);R('#ffd08a',x+2,y+3,2,1)}
    else{R('#6a9a3a',x+1,y+1,8,1);R('#d8782b',x,y+2,10,5);R('#ffc070',x+2,y+3,3,1)}
  }
}
function salgado(i,x,y,row){
  if(i===0){R('#7a4a22',x+1,y+3,8,4);R('#a86a30',x+2,y+2,6,2);R('#d8a050',x+3,y+3,2,1)} // torresmo
  else if(i===1){R('#c8923a',x+1,y+2,8,5);R('#e8b860',x+2,y+2,6,2);R('#8a5a22',x+1,y+6,8,1)} // pastel
  else if(i===2){R('#d8c8a0',x+2,y+2,6,6);R('#f4ecd0',x+3,y+3,2,2);R('#c8b888',x+2,y+7,6,1);R('#c8c8c0',x+2,y+1,6,1)} // ovos em pote
  else{R('#d8b070',x,y+3,10,2);R('#8aaa4a',x+1,y+5,8,1);R('#c8503a',x+2,y+6,6,1);R('#d8b070',x,y+7,10,2)} // sanduíche
}
function carneGancho(x,y,cor){R('#7a7a80',x,y,1,5);R('#7a7a80',x-1,y+4,3,1);R(cor,x-3,y+5,7,13);R('#e8d0c0',x-3,y+5,2,13);R('#00000030',x+2,y+8,2,10);R('#d8707a',x-1,y+7,2,3);R('#4a1018',x-3,y+17,7,1)}
function azulejo(x0,y0,x1,y1,s,c1,c2,gr){
  for(var y=y0;y<y1;y+=s)for(var x=x0;x<x1;x+=s){R(((x/s|0)+(y/s|0))%2?c1:c2,x,y,s,s)}
  for(var yy=y0;yy<y1;yy+=s)R(gr,x0,yy,x1-x0,1);
  for(var xx=x0;xx<x1;xx+=s)R(gr,xx,y0,1,y1-y0);
}
function mancha(x,y,w,h,cor,a){g.globalAlpha=a*.5;R(cor,x,y,w,h);g.globalAlpha=a*.6;R(cor,x+1,y+1,w-2,h-2);g.globalAlpha=a;R(cor,x+2,y+2,Math.max(1,w-4),Math.max(1,h-4));g.globalAlpha=1}
function drawEsq(){
  var T=t0(),hs=function(a,b){return rhs(a|0,b|0)};
  var l0=lampOn(0,T),l1=lampOn(1,T),l2=lampOn(2,T);
  // ---- piso: azulejo branco encardido (cores chapadas, sem granulado)
  azulejo(0,56,240,176,16,'#d4d6cf','#cdd0c8','#a4a79f');
  // sujeira em manchas largas e suaves
  mancha(30,70,40,18,'#8a7a5a',.10);mancha(150,128,50,16,'#7a7258',.10);mancha(96,140,30,12,'#6a6a58',.12);mancha(12,132,28,14,'#8a7a5a',.09);mancha(190,70,30,12,'#7a6a4a',.08);
  mancha(106,152,44,14,'#7a7a6a',.14); // caminho de gente na porta
  g.globalAlpha=.16;for(var m=0;m<5;m++)R('#7a7a70',92+m*9,146-m*2,3,12);g.globalAlpha=1; // rastro de esfregão
  // ladrilhos quebrados / trincas
  R('#9a9a90',34,100,8,5);R('#80807a',34,100,8,1);R('#b8b8ae',90,134,6,4);R('#80807a',90,134,6,1);R('#9a9a90',200,142,7,4);
  R('#9a9a90',150,100,1,6);R('#9a9a90',151,105,2,1);R('#9a9a90',153,106,1,5);R('#9a9a90',66,76,5,1);R('#9a9a90',70,77,1,5);
  // poça no canto
  g.globalAlpha=.35;R('#8aa0a8',18,146,22,5);R('#aac0c8',22,147,10,2);g.globalAlpha=1;
  // ---- parede: azulejo sujo embaixo, tinta descascada em cima
  R('#98a590',0,0,240,28);for(var x=0;x<240;x+=24)R('#8c9a84',x+(x%48?4:10),0,5,28); // faixas de tinta desbotada
  mancha(20,2,18,24,'#6a6a50',.18);mancha(150,0,16,20,'#6a6a50',.16);mancha(214,4,12,18,'#5a5a44',.14); // infiltração
  R('#bfc4b8',6,6,6,8);R('#bfc4b8',9,10,5,6);R('#d4d6cf',76,22,7,5); // tinta caindo
  azulejo(0,28,240,52,8,'#cfd3cb','#c6cac2','#9ea29a');
  mancha(60,30,30,14,'#8a7a5a',.12);mancha(168,34,26,12,'#7a6a4a',.12);
  R('#7a2a22',100,42,2,8);R('#7a2a22',150,38,1,12);g.globalAlpha=.4;R('#7a2a22',100,50,3,2);g.globalAlpha=1; // respingo seco
  R('#3a3a36',0,52,240,4);R('#6a6a62',0,52,240,1); // rodapé
  // teias de aranha
  R('#c8c8c0',0,0,1,1);R('#c8c8c0',1,1,1,1);R('#c8c8c0',2,2,1,1);R('#c8c8c0',3,3,1,1);R('#c8c8c0',0,4,3,1);R('#c8c8c0',4,0,1,3);
  // ---- geladeira de bebidas (esquerda): velha, amarelada, ferrugem
  R('#2a2e30',12,20,40,38);R('#c8cac0',14,22,36,34);R('#8a9aa0',16,29,32,23);
  for(var j=0;j<6;j++){R('#d8a840',18+j*5,31,3,9);R('#3a5a2a',18+j*5,42,3,8)}
  R('#2a2e30',14,38,36,1);R('#8a3030',14,22,36,6);g.font='6px Pixelify Sans,monospace';g.fillStyle='#e8e8e0';g.textAlign='center';g.fillText('GELADA',32,27,32);g.textAlign='left';
  R('#8a4a28',14,52,10,3);R('#8a4a28',40,48,8,2);R('#e0e4dc',14,22,36,1);
  if(l1)luzJ(32,40,26,.10,1,'200,235,230');
  // ---- letreiro: neon vermelho com letra apagando
  R('#1a1816',70,3,100,15);R('#2a2220',71,4,98,13);
  g.font='9px Pixelify Sans,monospace';g.textAlign='center';
  var nOn=l0&&Math.sin(T*3.1)>-.9;g.fillStyle=nOn?'#ff6a5a':'#7a3a34';g.fillText('ESQUINA DA CARNE',120,14,94);
  if(nOn){g.globalAlpha=.25;g.fillStyle='#ff6a5a';g.fillText('ESQUINA DA CARNE',120,14,94);g.globalAlpha=1}
  g.textAlign='left';
  // ---- trilho com carnes penduradas atrás do balcão
  R('#4a4a4e',62,22,116,2);R('#7a7a80',62,22,116,1);
  var cs=['#a02a38','#b8323e','#8a2030','#c04a50','#a02a38'];for(var q=0;q<5;q++)carneGancho(76+q*22,24,cs[q]);
  R('#2a2a2e',66,50,108,2); // rodapé do balcão
  // ---- farmácia (parede da direita)
  R('#2a2e30',186,16,46,44);R('#d4d2c8',188,18,42,40);
  R('#1e3a2a',188,18,42,7);g.font='6px Pixelify Sans,monospace';g.fillStyle=l2?'#8affb0':'#4a7a58';g.textAlign='center';g.fillText('+ FARMÁCIA',209,24,40);g.textAlign='left';
  for(var s=0;s<3;s++){R('#8a8a84',188,34+s*9,42,1);R('#6a6a64',188,35+s*9,42,1)}
  var cx=['#3a78c8','#d8d8d0','#8a5ac8','#e8c14a','#d8d8d0','#c8503a','#3a78c8','#d8d8d0','#3a8a5a','#e8c14a','#8a5ac8','#d8d8d0'];
  for(var r=0;r<3;r++)for(var c=0;c<6;c++){var bx=190+c*7,by=27+r*9;if((r*6+c)%7===4)continue;R(cx[(r*6+c)%12],bx,by,5,6);R('#ffffff50',bx,by,1,6);R('#00000030',bx,by+5,5,1)}
  R('#d8d8d0',190,52,10,6);R('#c8503a',194,53,2,4);R('#c8503a',193,54,4,2); // caixa com cruz
  R('#34383a',186,56,46,4);
  // ---- balcão: tampo de azulejo, vitrine de carnes, frente suja
  R('#00000038',58,80,128,4);R('#3a3e40',56,62,128,18);R('#cfd2c8',56,62,128,5);R('#f0f2ea',56,62,128,1);R('#a4a79f',56,66,128,1);
  mancha(76,63,18,3,'#7a2a22',.5);mancha(140,63,14,3,'#7a6a4a',.35);
  // vitrine refrigerada
  R('#26302e',58,67,76,13);R('#a8c4cc',60,68,72,9);g.globalAlpha=.9;R('#ccd8dc',60,74,72,3);g.globalAlpha=1;
  var cc=['#b03040','#d86070','#8a2030','#c04050','#e8a0a0','#a02838','#d86070','#8a2030'];
  for(var v=0;v<8;v++){R(cc[v],61+v*9,69+(v%2),7,4);R('#f0d8d0',61+v*9,69+(v%2),7,1);R('#00000030',61+v*9,72+(v%2),7,1)}
  R('#ffffff40',62,68,24,1);R('#ffffff30',100,68,10,1);R('#26302e',96,67,1,10);
  // frente de azulejo do resto do balcão
  azulejo(134,67,184,80,6,'#c8cbc2','#bfc3ba','#9a9e96');R('#7a4a2a',170,76,12,2);R('#7a4a2a',140,78,6,1);
  // em cima do balcão: balança, caixa registradora, tábua com cutelo, pote de ovos
  R('#a8acb0',68,56,14,3);R('#80848a',72,50,6,6);R('#d8d4c4',70,46,10,5);R('#a02a30',74,48,2,2);
  R('#3a3a42',146,54,16,9);R('#6a6e76',146,54,16,2);R('#c8c040',150,57,4,2);R('#1a1a1e',156,56,4,3);
  R('#8a6a44',100,58,22,5);R('#6a4a2c',100,62,22,1);R('#c8ccd4',104,55,10,2);R('#4a3220',114,55,5,2); // tábua + cutelo
  R('#c8dce6',172,50,8,12);R('#d8c8a0',173,53,2,3);R('#d8c8a0',176,56,2,3);R('#6a4a2c',172,48,8,3);
  // ---- Nilton: açougueiro com avental sujo
  person(120,60,{h:'#2a2420',s:'#b88a68',b:'#b8483a',l:'#3a3a48'},Math.floor(T*1.2)%2,false);
  // ---- gôndolas
  gond(14,96,'BEBIDAS','#4a2a2a',garrafa);gond(94,96,'MERCEARIA','#5a4a22',mercearia);gond(174,96,'FRIOS','#2a4a5a',salgado);
  // ---- lâmpadas de tubo (falhando) e brilho
  function tubo(x,y,on,i){R('#1a1a1e',x-1,y-4,1,4);R('#1a1a1e',x+25,y-4,1,4);R('#6a6a6e',x,y,26,3);R(on?'#f4ffee':'#7a8078',x+1,y+1,24,1);if(!on){R('#3a3a3a',x+4,y+1,2,1)}}
  tubo(30,6,l1,1);tubo(107,0,l0,0);tubo(190,6,l2,2);
  if(typeof luzJ==='function'){
    if(l0)luzJ(119,60,58,.16,.7,'210,240,225');if(l1)luzJ(43,60,40,.12,.8,'210,240,225');if(l2)luzJ(203,60,42,.12,.8,'210,240,225');
    if(l1&&l2)luzJ(120,128,86,.07,.55,'210,240,225');
  }
  // ---- escuridão de noite (e quando as lâmpadas piscam); sempre dá para enxergar
  var nk=1-(typeof daylight==='function'?daylight():1);
  var a=.04+.22*nk+(l0?0:.08)+(l1?0:.05)+(l2?0:.05);
  g.globalAlpha=Math.min(.42,a);R('#080c12',0,0,240,176);g.globalAlpha=1;
  // porta de saída com capacho
  R('#3a3228',112,160,32,16);R('#5a4a38',108,164,40,8);R('#8a7a5a',116,166,24,3);
}
window.SUBDRAW=window.SUBDRAW||{};window.SUBDRAW[ID]=drawEsq;
})();
