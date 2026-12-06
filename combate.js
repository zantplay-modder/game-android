// ================= COMBATE (estilo Zelda: A Link to the Past) =================
// F ataca com a arma equipada. Arma branca = golpe curto em arco na frente (como a espada). Arma de fogo = tiro em linha reta (como o arco).
// Mochila > Equipamentos: só UMA arma equipada por vez (branca OU de fogo) e slots para armaduras futuras.
// Estado no save: NT.equip = {armas:[ids], arma:id|null, arm:{cab,corpo,pes}}. Inimigos vivem só na cena em que nasceram.
(function(){
'use strict';
var WEAP={
  facao:{n:'Facão de açougueiro',tipo:'branca',dano:2,alc:23,cd:.4,tip:'Pesado e afiado. Golpe curto na frente, em arco.'},
  // faca militar (comprada no Tem Tudo): rápida, mas fraca; a lâmina fina não serve para forçar a janela do guarda
  facamil:{n:'Faca militar',tipo:'branca',dano:.5,alc:13,cd:.3,tip:'Lâmina fina e rápida, mas fraca. Não serve para forçar janelas: quebraria no trinco (a casa do guarda precisa de algo mais grosso).'},
  // facão de caça (Tem Tudo, depois da mãe contar do RG ou da 1ª dungeon): parecido com o de açougueiro, mas só 1 de dano; abre a tampa do esgoto, não força a janela do guarda nem machuca a mão da 2ª dungeon
  facaca:{n:'Facão de caça',tipo:'branca',dano:1,alc:22,cd:.42,tip:'Lâmina larga de caçador, parecida com o facão de açougueiro, mas mais leve e fraca. Dá para forçar uma tampa enferrujada, mas não aguenta uma janela do guarda nem arranha a pele de coisa grande.'},
  // réplica da Excalibur (Tem Tudo, depois da 2ª dungeon): espada comprida, boa de dano
  excalibur:{n:'Réplica da Excalibur',tipo:'branca',dano:3.5,alc:25,cd:.45,tip:'Réplica de loja da espada do rei, comprida e dourada no cabo. Golpe longo em arco e dano alto para o preço.'},
  // Glock (Tem Tudo, depois da 3ª dungeon): pistola rápida, 4 de dano, 9mm (até 50 balas; vem com 50)
  glock:{n:'Glock',tipo:'fogo',dano:4,cd:.35,vel:320,alc:230,pose:true,mun:'bala9',munIni:50,tip:'Pistola semiautomática preta. Atira bem mais rápido que o bacamarte e gasta uma munição 9mm por tiro (leva até 50).'},
  // enxada (Agropecuária): ferramenta de roça, cava os canteiros do terreno da Casa da Roça; como arma é fraca
  foice:{n:'Foice',tipo:'branca',dano:1,alc:16,cd:.5,tip:'Ferramenta de colheita. Equipada no terreno da Casa da Roça, colhe as plantas maduras de 4 quadrados (2x2) de uma vez. Como arma é fraca.'},
  ceifadeira:{n:'Ceifadeira',tipo:'branca',dano:1,alc:19,cd:.6,tip:'Ferramenta de colheita grande. Equipada no terreno da Casa da Roça, colhe as plantas maduras de 9 quadrados (3x3) de uma vez. Como arma é fraca.'},
  enxada:{n:'Enxada',tipo:'branca',dano:1,alc:15,cd:.55,tip:'Ferramenta de roça. Equipada no terreno da Casa da Roça, cava os canteiros. Como arma é fraca.'},
  // armas de fogo entram aqui: {n,tipo:'fogo',dano,cd,vel,alc}
  // bacamarte de osso (Pirâmide Ônix): um tiro só, lento para recarregar, mas bate muito forte. Por enquanto sem munição.
  bacamarte:{n:'Bacamarte de osso',tipo:'fogo',dano:10,cd:1.8,vel:250,alc:210,grande:true,mun:'bala',tip:'Um bacamarte moldado em osso. Recarrega devagar, mas cada tiro bate muito forte. Gasta uma bala de chumbo por tiro.'}
};
var ARM=[['cab','Cabeça'],['corpo','Corpo'],['pes','Pés']];
function EQ(){
  if(!NT.equip)NT.equip={armas:[],arma:null,arm:{cab:null,corpo:null,pes:null}};
  return NT.equip;
}
// ---------- quadrados de uso rápido (F e R) ----------
// NT.rapido = {F:slot|null, R:slot|null}; slot = {t:'arma',id} ou {t:'item',id}. Saves antigos: a arma que já estava equipada vira o F.
function RP(){
  var e=EQ();
  if(!NT.rapido){
    NT.rapido={F:null,R:null};
    if(e.arma&&WEAP[e.arma])NT.rapido.F={t:'arma',id:e.arma};
    var o=e.armas.filter(function(a){return a!==e.arma&&WEAP[a]})[0];
    if(o)NT.rapido.R={t:'arma',id:o};
  }
  if(armaDe(NT.rapido.F)&&armaDe(NT.rapido.R))NT.rapido.R=null; // regra: só uma arma entre F e R (saves antigos com duas ficam com a do F)
  return NT.rapido;
}
function armaDe(s){return s&&s.t==='arma'&&WEAP[s.id]?s.id:null}
function sincEq(){var r=RP();EQ().arma=armaDe(r.F)||armaDe(r.R)}
ICON.bala={p:{a:'#8a8e98',b:'#c8ccd4',o:'#1a1410'},m:['........','..oooo..','.oabbao.','oabbbbao','oabbbbao','.oaaaao.','..oooo..','........']};
ICON.bala9={p:{o:'#1a1410',b:'#c9a24a',h:'#f0d880',c:'#8a6a2a'},m:['..........','...oooo...','..ohbbo...','..obbbo...','..obbbo...','..occco...','..ooooo...','..........']};
ITEMS.bala9={n:'Munição 9mm',tip:'Munição da Glock. Cada tiro gasta uma (leva até 50).'};
ITEMS.bala={n:'Bala de chumbo',tip:'Munição do bacamarte de osso. Cada tiro gasta uma.'};
var MAXBALA=30,MAXMUN={bala:30,bala9:50};window.MAXMUN=MAXMUN;
function dropaBalas(e,n){var a=pack.bala||0,g2=Math.min(n,MAXBALA-a);pack.bala=a+g2;say(g2>0?'+'+g2+' balas de chumbo.':'Já estou com o máximo de balas (30).',2.5);if(g2>0&&window.combateFx)combateFx(e.x,e.y-6,6,'#c8ccd4')}
window.MAXBALA=MAXBALA;
var QUICK=['pao','salgado','sanduiche','cereal','cerveja','pinga','vodca','uisque','cigarro','remedio','cura','curativo'];
var CURA=['cura','curativo'],CD_CURA=6,cdCura=0,cdW={},flashS={F:0,R:0};
window.combateTem=function(id){return EQ().armas.indexOf(id)>=0};
window.combateTemArma=function(){return EQ().armas.length>0};
window.combateArma=function(){var r=RP();return armaDe(r.F)||armaDe(r.R)};
window.combateDarArma=function(id){
  var e=EQ(),r=RP();if(!WEAP[id]||e.armas.indexOf(id)>=0)return false;
  e.armas.push(id);
  if(WEAP[id].munIni)pack[WEAP[id].mun]=Math.min(MAXMUN[WEAP[id].mun]||999,(pack[WEAP[id].mun]||0)+WEAP[id].munIni);
  // a arma nova entra no F; a arma que estava em F ou R volta para a mochila; um item que estava no F passa para o R se o R estiver livre
  var velha=armaDe(r.F)||armaDe(r.R),itemF=r.F&&r.F.t==='item'?r.F:null;
  if(armaDe(r.F))r.F=null;if(armaDe(r.R))r.R=null;
  r.F={t:'arma',id:id};
  if(itemF&&!r.R)r.R=itemF;
  sincEq();
  lembrar('eq_'+id,'Equipamentos','Peguei: '+WEAP[id].n+'. '+WEAP[id].tip+' Ela foi para o quadrado F, no canto da tela'+(velha?' e '+WEAP[velha].n.toLowerCase()+' voltou para a mochila.':'.')+' Só dá para usar uma arma por vez; em Mochila > Equipamentos eu troco.');
  return true;
};
window.combateTirarArma=function(id){
  var e=EQ(),r=RP(),i=e.armas.indexOf(id);if(i<0)return false;
  e.armas.splice(i,1);
  if(armaDe(r.F)===id)r.F=null;if(armaDe(r.R)===id)r.R=null;
  if(WEAP[id]&&WEAP[id].munIni)pack[WEAP[id].mun]=Math.max(0,(pack[WEAP[id].mun]||0)-WEAP[id].munIni);
  sincEq();return true;
};
window.combateRapido=function(k){return RP()[k]};
// ---------- aba Equipamentos ----------
ICON.equip={p:{a:'#c8ccd4',b:'#8a8e98',c:'#e8ecf2',h:'#4a2e1c',g:'#c9a24a',o:'#1a1410'},m:['............','.....oooo...','....occcco..','...occccbo..','..occccbo...','..occcbo....','.occcbo.....','.ooaabo.....','.ohgoo......','ohho........','oho.........','oo..........']};
ICON.facao=ICON.equip;ICON.facaca=ICON.equip;
ICON.glock={p:{o:'#0a0a0e',a:'#8a8e98',b:'#3a3e48',g:'#1c1e24'},m:['............','.oooooooooo.','.oaaaaaaaao.','.obbbbbbbbo.','.oooooooooo.','...ogoog....','...ogo......','...ogo......','...ooo......']};
ICON.facamil={p:{a:'#4a4e58',b:'#2e323c',c:'#6a6e78',h:'#14161a',g:'#3a3e48',o:'#0a0a0e'},m:['............','..........oo','.........occ','........occo','.......occbo','......occbo.','.....occbo..','..ohoaabo...','.ohhoobo....','ohho........','oo..........','............']};
ICON.excalibur={p:{o:'#14100c',a:'#c8ccd4',b:'#8a8e98',c:'#f4f6fa',g:'#e0bf68',d:'#a8863a',u:'#4a7ac8',h:'#4a2e1c'},m:['..........oo','.........oco','........ocao','.......ocabo','..og..ocabo.','..ogdocabo..','...ogcabo...','..ogggbo....','.ogduggo....','.ohgogdo....','ohho.oo.....','oo..........']};
MM_TABS.push(['equip','Equipamentos']);
function slotNome(sl){if(!sl)return 'vazio';return sl.t==='arma'?WEAP[sl.id].n:(ITEMS[sl.id]?ITEMS[sl.id].n:'vazio')}
function btnSlot(t,id){
  var r=RP(),h='';
  ['F','R'].forEach(function(k){var on=r[k]&&r[k].t===t&&r[k].id===id;h+='<button class="b" data-j="eqs_'+k+'_'+t+'_'+id+'">'+(on?'Tirar '+k:'Pôr no '+k)+'</button>'});
  return h;
}
function equipHtml(){
  var e=EQ(),r=RP(),h='<div class="row"><span class="g">Uso rápido</span><span class="d">F: '+slotNome(r.F)+' · R: '+slotNome(r.R)+'</span></div>';
  h+='<div class="row"><span class="d">Os dois quadrados no canto da tela. Aperte F ou R para usar o que está dentro.</span></div>';
  h+='<div class="row"><span class="g">Armas</span><span class="d">uma arma por vez · só funcionam em masmorras</span></div>';
  if(!e.armas.length)h+='<div class="vazio">Nenhuma arma comigo. Precisa achar alguma por aí.</div>';
  e.armas.forEach(function(id){
    var w=WEAP[id];
    h+='<div class="row">'+ico(ICON[id]?id:'equip',id==='bacamarte'?30:26)+'<span class="g">'+w.n+'</span><span class="d">'+(w.tipo==='branca'?'branca':'fogo')+' · dano '+String(w.dano).replace('.',',')+'</span>'+btnSlot('arma',id)+'</div>';
  });
  var its=Object.keys(ITEMS).filter(function(k){return ITEMS[k]&&pack[k]>0&&(QUICK.indexOf(k)>=0||k==='regador'||k==='regadorG'||k==='regadorX'||k.indexOf('sem_')===0||k.indexOf('co_')===0)});
  h+='<div class="row"><span class="g">Itens</span><span class="d">'+(its.length?'comida, bebida, remédio, sementes, regador e peixe cozido':'nada de uso rápido na mochila')+'</span></div>';
  its.forEach(function(k){h+='<div class="row">'+ico(k,26)+'<span class="g">'+ITEMS[k].n+' ×'+pack[k]+'</span>'+btnSlot('item',k)+'</div>'});
  if(window.APAR&&APAR.equipHtml)h+=APAR.equipHtml(); // roupas (só visual), do aparencia.js
  h+='<div class="row"><span class="g">Armadura</span><span class="d">ainda não há peças</span></div>';
  ARM.forEach(function(a){h+='<div class="row off"><span class="g">'+a[1]+'</span><span class="d">vazio</span></div>'});
  return h;
}
var mmC=mmConteudo;
mmConteudo=function(){return mmTab===5?equipHtml():mmC()};
var rmm=renderMM;
renderMM=function(){rmm();var f=$('mm').querySelector('.mf');if(f)f.textContent=f.textContent.replace('1-5','1-6')};
EXTH.eqs=function(j){
  var q=j.split('_'),k=q[1],t=q[2],id=q.slice(3).join('_'),r=RP(),o=k==='F'?'R':'F';
  if(t==='arma'&&(!WEAP[id]||EQ().armas.indexOf(id)<0))return;
  if(t==='item'&&!ITEMS[id])return;
  if(r[k]&&r[k].t===t&&r[k].id===id)r[k]=null;
  else{if(r[o]&&r[o].t===t&&(r[o].id===id||t==='arma'))r[o]=null;r[k]={t:t,id:id}}
  sincEq();renderBag();
};
addEventListener('keydown',function(ev){if(bagOpen&&bagMode==='bag'&&ev.key==='6'){mmTab=5;renderBag()}});
// ---------- sprite do facão (usado no cepo e no golpe) ----------
// u: ao longo do facão (0 = ponta do cabo), v: de lado (negativo = dorso, positivo = fio). x,y = ponta do cabo; ang gira; flip espelha.
window.spriteEspada=function(x,y,ang,flip,mini){
  var c0=VX0,c1=VX1,c2=VY0,c3=VY1;VX0=VY0=-1e9;VX1=VY1=1e9;
  g.save();g.translate(Math.round(x),Math.round(y));if(ang)g.rotate(ang);if(flip)g.scale(-1,1);
  R('#14141c',-1,-1,5,3);R('#4a2e1c',0,0,4,1);R('#2e1c10',0,1,4,1);R('#e0bf68',4,-1,1,3);R('#a8863a',4,1,1,1);  // cabo de couro e guarda dourada (como o ícone)
  R('#14141c',5,-2,10,1);R('#14141c',5,1,10,1);R('#14141c',15,-1,1,2);R('#14141c',17,0,1,1);      // contorno
  R('#6a6e78',5,-1,11,1);R('#b8bec8',5,0,10,1);R('#f4f6fa',6,0,9,1);R('#9aa0ac',15,0,2,1);         // lâmina fina com ponta
  g.restore();VX0=c0;VX1=c1;VY0=c2;VY1=c3;
};
window.spriteFacaMil=function(x,y,ang,flip,mini){ // faca militar: curta e escura
  var c0=VX0,c1=VX1,c2=VY0,c3=VY1;VX0=VY0=-1e9;VX1=VY1=1e9;
  g.save();g.translate(Math.round(x),Math.round(y));if(ang)g.rotate(ang);if(flip)g.scale(-1,1);
  R('#0c0c10',-1,-1,4,3);R('#1c1e18',0,0,3,1);R('#101210',0,1,3,1);R('#2a2c34',3,-1,1,3);          // cabo preto e guarda
  R('#0c0c10',4,-1,6,1);R('#0c0c10',4,1,6,1);R('#0c0c10',10,0,2,1);                                 // contorno
  R('#2e323c',4,0,5,1);R('#6a6e78',5,0,4,1);R('#8a8e98',9,0,1,1);                                    // lâmina escura, fio apagado
  g.restore();VX0=c0;VX1=c1;VY0=c2;VY1=c3;
};
window.spriteFacao=function(x,y,ang,flip,mini){
  // R() descarta o que está fora da janela da câmera; dentro da rotação as coordenadas são locais, então desliga o corte aqui
  var c0=VX0,c1=VX1,c2=VY0,c3=VY1;VX0=VY0=-1e9;VX1=VY1=1e9;
  g.save();g.translate(Math.round(x),Math.round(y));if(ang)g.rotate(ang);if(flip)g.scale(-1,1);
  if(mini){ // na mão do jogador: pequeno e comprido, quase uma espada (cabo curto, lâmina fina esticada)
    R('#14141c',-1,-1,5,3);R('#5a3a24',0,0,3,1);R('#3a2214',0,1,3,1);R('#c9a24a',3,-1,1,3);  // cabo e guarda
    R('#14141c',4,-3,15,1);R('#14141c',4,2,15,1);R('#14141c',19,-2,1,4);                    // contorno leve
    R('#6a6e78',4,-2,15,1);                                                                  // dorso
    R('#9aa0ac',4,-1,15,2);R('#b8bec8',4,-1,15,1);                                           // aço
    R('#d0d4dc',4,1,15,1);R('#f4f6fa',5,1,14,1);                                             // fio
    R('#14141c',7,-1,2,1);                                                                   // furo
    g.restore();VX0=c0;VX1=c1;VY0=c2;VY1=c3;return;
  }
  R('#14141c',-1,-1,8,3);R('#5a3a24',0,0,6,1);R('#7a5232',0,-1,6,1);R('#3a2214',0,1,6,1);R('#c9a24a',3,0,1,1);  // cabo fino
  R('#c9a24a',6,-1,1,3);                                                                                       // virola
  R('#14141c',7,-6,12,1);R('#14141c',7,5,12,1);R('#14141c',19,-5,1,10);                                        // contorno leve
  R('#6a6e78',7,-5,12,1);                                                                                      // dorso fino
  R('#9aa0ac',7,-4,12,6);R('#b8bec8',7,-4,12,1);R('#7a808c',7,1,12,1);                                         // aço largo
  R('#d0d4dc',7,2,12,1);R('#f4f6fa',8,3,11,1);R('#d0d4dc',7,4,12,1);                                           // chanfro e fio
  R('#14141c',9,-3,2,2);                                                                                       // furo
  g.restore();VX0=c0;VX1=c1;VY0=c2;VY1=c3;
};
window.spriteGlock=function(x,y,ang,flip){ // pistola preta, pequena, na mão
  var c0=VX0,c1=VX1,c2=VY0,c3=VY1;VX0=VY0=-1e9;VX1=VY1=1e9;
  g.save();g.translate(Math.round(x),Math.round(y));if(ang)g.rotate(ang);if(flip)g.scale(1,-1);
  R('#0a0a0e',-1,-2,11,4);R('#2e323c',0,-1,10,2);R('#5a5e68',1,-1,8,1);R('#14161a',9,-1,1,2);       // ferrolho/cano
  R('#0a0a0e',0,1,4,5);R('#1c1e24',1,2,2,3);R('#2e323c',1,2,1,3);R('#0a0a0e',4,1,2,2);                // empunhadura e guarda-mato
  g.restore();VX0=c0;VX1=c1;VY0=c2;VY1=c3;
};
// ---------- sprite do bacamarte de osso (uma única fonte: tiro, pedestal e ícone da mochila) ----------
// x,y,largura,altura,cor,contorno?  — origem na coronha, o cano aponta para +x
var BAC=[];
(function(){
  var B=['#d8d0b4','#f4eedc','#9a9278'],BR=['#c9a24a','#e8c870','#8a6a20'],ST=['#4a4a58','#8a8a9a','#2a2a34'];
  function P(x,y,w,h,c,out){BAC.push([x,y,w,h,c[0],out?1:0]);return [x,y,w,h,c]}
  var fills=[];
  function Q(x,y,w,h,c){P(x,y,w,h,c,1);fills.push([x,y,w,h,c])}
  // coronha de osso: desce em degraus até o ombro
  Q(0,3,3,6,B);Q(3,2,3,6,B);Q(6,0,3,6,B);Q(9,-1,3,6,B);
  // fecho de latão, cão de aço armado e guarda-mato
  Q(11,-2,6,6,BR);Q(12,-5,3,3,ST);Q(11,-6,2,2,ST);Q(12,4,6,1,BR);Q(17,3,1,2,BR);
  // cano de osso curto, com juntas de latão e a ponta do osso (epífise) na culatra
  Q(15,-1,8,3,B);Q(14,-2,3,5,B);Q(18,-2,2,5,BR);Q(21,-2,2,5,BR);
  // boca em sino (trombeta): abre bem
  Q(23,-2,2,5,B);Q(25,-3,2,7,B);Q(27,-4,2,9,B);Q(29,-5,3,11,BR);
  fills.forEach(function(q){var c=q[4];BAC.push([q[0],q[1],q[2],q[3],c[0],0]);BAC.push([q[0],q[1],q[2],1,c[1],0]);BAC.push([q[0],q[1]+q[3]-1,q[2],1,c[2],0])});
  // detalhes
  [[1,5,1,3,'#7a7460'],[4,4,1,3,'#7a7460'],[7,2,1,3,'#7a7460'],[0,3,1,6,'#c9a24a'],[0,3,1,1,'#e8c870'],  // entalhes e placa da coronha
   [8,0,1,5,'#8a6a20'],                                                                                       // anel de latão no pulso
   [13,0,2,1,'#6a5018'],[14,1,1,1,'#6a5018'],                                                                 // parafusos do fecho
   [13,-1,2,1,'#e8c870'],[12,3,3,1,'#8a6a20'],
   [13,3,1,2,'#2a2a34'],                                                                                      // gatilho
   [29,-5,3,1,'#e8c870'],[31,-4,1,9,'#0a0a0e'],[30,-4,1,1,'#3a3946'],[30,4,1,1,'#3a3946'],                    // goela da boca
   [24,-1,10,0,'#000'],
   [16,0,5,1,'#b4ac94'],[25,0,2,1,'#b4ac94'],[27,0,2,1,'#b4ac94']                                            // veio do osso
  ].forEach(function(d){if(d[3]>0)BAC.push([d[0],d[1],d[2],d[3],d[4],0])});
})();
var BACm=[]; // versão de mão: do tamanho de uma pistola
(function(){
  var B=['#d8d0b4','#f4eedc','#9a9278'],BR=['#c9a24a','#e8c870','#8a6a20'],ST=['#4a4a58','#8a8a9a','#2a2a34'],fills=[];
  function Q(x,y,w,h,c){BACm.push([x,y,w,h,c[0],1]);fills.push([x,y,w,h,c])}
  Q(0,1,2,3,B);Q(2,0,2,3,B);                 // coronha de osso
  Q(4,-1,2,3,BR);Q(4,-3,2,2,ST);Q(4,3,3,1,BR); // fecho, cão e guarda-mato
  Q(6,-1,3,2,B);                               // cano curto
  Q(9,-1,2,3,B);Q(11,-2,2,5,BR);               // boca em sino
  fills.forEach(function(q){var c=q[4];BACm.push([q[0],q[1],q[2],q[3],c[0],0]);BACm.push([q[0],q[1],q[2],1,c[1],0]);if(q[3]>1)BACm.push([q[0],q[1]+q[3]-1,q[2],1,c[2],0])});
  BACm.push([12,-1,1,3,'#0a0a0e',0]);
})();
window.spriteBacamarte=function(x,y,ang,flip,mini){var BL=mini?BACm:BAC;
  var c0=VX0,c1=VX1,c2=VY0,c3=VY1;VX0=VY0=-1e9;VX1=VY1=1e9;
  g.save();g.translate(Math.round(x),Math.round(y));if(ang)g.rotate(ang);if(flip)g.scale(1,-1);
  if(mini)g.globalAlpha=.45;BL.forEach(function(q){if(q[5])R(mini?'#2a2420':'#14141c',q[0]-1,q[1]-1,q[2]+2,q[3]+2)});g.globalAlpha=1;
  BL.forEach(function(q){R(q[4],q[0],q[1],q[2],q[3])});
  g.restore();VX0=c0;VX1=c1;VY0=c2;VY1=c3;
};
(function(){ // ícone da mochila: o mesmo desenho, rasterizado
  var W=19,H=11,ox=1,oy=5,m=[],pal={},nx=0,L='abcdefghijklmnopqrstuvwxyz';
  for(var y=0;y<H;y++){m[y]=[];for(var x=0;x<W;x++)m[y][x]='.'}
  function pt(x,y,c){x+=ox;y+=oy;if(x<0||y<0||x>=W||y>=H)return;if(!pal[c])pal[c]=L[nx++];m[y][x]=pal[c]}
  function rc(q,ex,c){for(var yy=q[1]-ex;yy<q[1]+q[3]+ex;yy++)for(var xx=q[0]-ex;xx<q[0]+q[2]+ex;xx++)pt(xx,yy,c)}
  BACm.forEach(function(q){if(q[5])rc(q,1,'#3a3028')});BACm.forEach(function(q){rc(q,0,q[4])});
  var p={};Object.keys(pal).forEach(function(c){p[pal[c]]=c});
  ICON.bacamarte={p:p,m:m.map(function(r){return r.join('')})};
})();
// ---------- inimigos ----------
var INIM=window.INIM=[],BAL=[],PART=[],SW=null,GS=null,cdAtk=0;
var TIPOS={
  carne:{n:'Cria de carne',hp:4,vel:26,dano:9,r:6},
  // cria de carne gigante (sala 9 da Pirâmide Ônix): lenta, enorme, aguenta muito golpe e bate pesado
  gigante:{n:'Cria de carne gigante',hp:30,vel:19,dano:20,r:15,gig:true,pesado:true,semNasc:true,
    msgs:['A massa de carne cai sobre mim. Sinto as costelas cederem.','Ela me esmaga contra o chão e depois me solta.','Um peso quente e molhado me atropela.'],
    morte:'A carne gigante me esmagou. Nunca mais senti o chão.'},
  // cachorro-do-mato: rápido, morde forte, só ataca quando o jogador chega perto (ou quando é ferido)
  cao:{n:'Cachorro-do-mato',hp:5,vel:54,dano:6,r:6,cao:true,semNasc:true,aggro:84,ia:iaCao,
    msgs:['O cachorro crava os dentes na minha perna.','Ele pula e morde meu braço.','Dentes no meu tornozelo, e ele não solta.'],
    morte:'Os cachorros-do-mato me cercaram. O último som foi o rosnado.'},
  // chefe: lobo branco, enorme. Ataques: garra, investida, pisada e uivo (chama reforço)
  alfa:{n:'Alfa da matilha',hp:30,vel:36,dano:0,r:11,boss:true,cura:2,pesado:true,fica:true,semNasc:true,ia:iaAlfa}
};
window.combateInimigo=function(tipo,x,y,cena,aoMorrer){
  var T=TIPOS[tipo];if(!T)return null;
  var e={k:tipo,x:x,y:y,hp:T.hp,max:T.hp,sc:cena||sc,flash:0,kx:0,ky:0,nasc:T.semNasc?1:.9,ao:aoMorrer,ph:Math.random()*6,fx:1,wt:0,wx:0,wy:0,alerta:T.boss?1:0,st:'',tm:1,dir:Math.random()<.5?1:-1};
  INIM.push(e);return e;
};
window.combateLimpa=function(cena){for(var i=INIM.length-1;i>=0;i--)if(!cena||INIM[i].sc===cena)INIM.splice(i,1);BAL.length=0;SW=null;GS=null};
window.combateTipos=TIPOS;window.combateAnda=anda;window.combateFerePlayer=ferePlayer;window.combateFere=function(e,d,dx,dy){fere(e,d,dx,dy)}; // para tipos criados em outros arquivos (jacaré do esgoto)
window.combateVivos=function(cena){return INIM.filter(function(e){return e.sc===cena&&e.hp>0}).length};
// há parede (área não andável ou bloco sólido) entre dois pontos do chão? Ignora os 3 px de cada ponta
function linhaLivre(x0,y0,x1,y1){
  var c=SC[sc],d=Math.hypot(x1-x0,y1-y0),n=Math.floor(d/3),k,j,f,x,y,r;
  for(k=1;k<n;k++){
    f=k/n;x=x0+(x1-x0)*f;y=y0+(y1-y0)*f;
    if(c.walk&&!inW(c.walk,x,y))return false;
    for(j=0;j<c.sol.length;j++){r=c.sol[j];if(x>=r[0]&&x<r[0]+r[2]&&y>=r[1]&&y<r[1]+r[3])return false}
  }
  return true;
}
function livre(){return !(dlg||ui||bagOpen||mg.on||cut.on||P.dead||dirigindo||anim||est||cela.on)}
function dirAtk(){var x=pFace.x,y=pFace.y;if(!x&&!y)y=1;var m=Math.hypot(x,y);return {x:x/m,y:y/m}}
function sangue(x,y,n,cor){for(var i=0;i<n;i++)PART.push({x:x,y:y,vx:(Math.random()-.5)*70,vy:-10-Math.random()*40,l:.45+Math.random()*.3,c:cor||'#a8323e'})}
// ombro do braço que golpeia (o facão sai do braço, não do meio do corpo)
function ombro(s){return {x:P.x,y:P.y-7}} // centro dos ombros (o golpe usa os dois braços)
// ângulo do golpe: prepara (braço recua), varre e termina com um pequeno segurar
function anguloGolpe(s){
  var k=Math.min(1,s.t/s.dur),ba=Math.atan2(s.dy,s.dx),m=k<.2?-1.35-.1*Math.sin(k/.2*Math.PI):-1.35+2.7*(1-Math.pow(1-Math.min(1,(k-.2)/.6),3));
  return ba+m;
}
// ---------- IA: cachorro-do-mato (rodeia, avisa e salta) e o Alfa da matilha (chefe) ----------
var lunCd=0; // intervalo global entre saltos: a matilha não ataca toda de uma vez
function ferePlayer(dano,msg,morte,kx,ky){
  if(hitCd>0||P.dead)return false;
  P.V-=dano;hitCd=.9;flash=.3;
  if(P.V<=0)morteMsg=morte;
  say(msg,2.5);
  if(kx||ky){if(!hit(P.x+kx,P.y))P.x+=kx;if(!hit(P.x,P.y+ky))P.y+=ky}
  return true;
}
function anda(e,vx,vy,sp,dt){var nx=e.x+vx*sp*dt,ny=e.y+vy*sp*dt,bate=false;if(!hit(nx,e.y))e.x=nx;else bate=true;if(!hit(e.x,ny))e.y=ny;else bate=true;return bate}
function iaCao(e,dt){
  var T=TIPOS.cao,dx=P.x-e.x,dy=P.y-e.y,m=Math.hypot(dx,dy)||1;
  e.tm-=dt;e.cdm=Math.max(0,(e.cdm||0)-dt);
  if(!e.alerta){
    if(m<T.aggro||e.hp<e.max){e.alerta=1;e.st='rond';e.tm=.5+Math.random()*.8;INIM.forEach(function(o){if(o!==e&&o.k===e.k&&o.sc===e.sc&&Math.hypot(o.x-e.x,o.y-e.y)<100){o.alerta=1;o.st='rond';o.tm=.6+Math.random()}})}
    else{ // ainda não viu o jogador: fareja por perto
      e.wt-=dt;if(e.wt<=0){e.wt=1+Math.random()*2.2;var a=Math.random()*6.283,par=Math.random()<.4;e.wx=par?0:Math.cos(a);e.wy=par?0:Math.sin(a)}
      anda(e,e.wx,e.wy,T.vel*.3,dt);if(e.wx)e.fx=e.wx>0?1:-1;return}
  }
  var st=e.st||'rond';
  if(Math.abs(dx)>1&&st!=='pula')e.fx=dx>0?1:-1;
  if(st==='prep'){ // agacha, treme e mostra os dentes: dá tempo de se afastar ou de acertar primeiro
    if(e.tm<=0){e.st='pula';e.tm=.3;e.lx=dx/m;e.ly=dy/m;lunCd=1.5}
    return}
  if(st==='pula'){
    if(anda(e,e.lx,e.ly,175,dt))e.tm=0;
    var mm=Math.hypot(P.x-e.x,P.y-e.y);
    if(mm<T.r+6&&ferePlayer(11,T.msgs[Math.floor(Math.random()*T.msgs.length)],T.morte,e.lx*7,e.ly*7)){e.st='rec';e.tm=.7;return}
    if(e.tm<=0){e.st='rec';e.tm=.6}
    return}
  if(st==='rec'){if(e.tm<=0){e.st='rond';e.tm=1+Math.random()*1.4}return}
  // rodeia o jogador a uma distância, trocando de lado de vez em quando
  if(!e.dir||Math.random()<dt*.35)e.dir=Math.random()<.5?1:-1;
  var D=40,rad=Math.max(-1,Math.min(1,(m-D)*.07)),vx=dx/m*rad-dy/m*e.dir*.9,vy=dy/m*rad+dx/m*e.dir*.9,vm=Math.hypot(vx,vy)||1;
  anda(e,vx/vm,vy/vm,T.vel,dt);
  if(m<T.r+8&&e.cdm<=0&&ferePlayer(5,T.msgs[Math.floor(Math.random()*T.msgs.length)],T.morte,-dx/m*4,-dy/m*4))e.cdm=1.1;
  if(e.tm<=0){if(m<115&&lunCd<=0){e.st='prep';e.tm=.55}else e.tm=.35}
}
// o golpe só pega se os PÉS do jogador (P.x,P.y) estiverem dentro da mancha vermelha desenhada no chão (a mesma elipse do aviso)
function noChao(cx,cy,rx,ry){var a=(P.x-cx)/rx,b=(P.y-cy)/ry;return a*a+b*b<=1}
window.combateNoChao=noChao;
function iaAlfa(e,dt){
  var T=TIPOS.alfa,dx=P.x-e.x,dy=P.y-e.y,m=Math.hypot(dx,dy)||1,fase=e.hp<=T.hp/2?2:1,MSG='O alfa me atinge com a força de um cavalo.',MOR='O alfa da matilha me derrubou. O uivo foi a última coisa que ouvi.';
  e.tm-=dt;if(!e.st){e.st='anda';e.tm=1.6}
  if(e.gl>0)e.gl-=dt;if(e.pl>0)e.pl-=dt;
  if(Math.abs(dx)>1&&e.st!=='carga')e.fx=dx>0?1:-1;
  var st=e.st;
  if(st==='anda'){
    if(!e.u1&&e.hp<=T.hp*.66){e.u1=1;e.st='uivo';e.tm=1.3;e.sp=0;return}
    if(!e.u2&&e.hp<=T.hp*.33){e.u2=1;e.st='uivo';e.tm=1.3;e.sp=0;return}
    if(m>26)anda(e,dx/m,dy/m,fase===2?46:36,dt);
    if(e.tm<=0){
      var q=Math.random();
      if(m<40){if(fase===2&&q<.4){e.st='pprep';e.tm=.95}else{e.st='gprep';e.tm=.55;e.c2=0}}
      else if(m>72&&q<.7){e.st='cprep';e.tm=.85}
      else if(fase===2&&q<.3){e.st='pprep';e.tm=.95}
      else e.tm=.3}
    return}
  if(st==='gprep'){ // garra: levanta a pata (aviso) e golpeia na frente
    if(e.tm<=0){
      if(noChao(e.x+e.fx*14,e.y-4,34,20))ferePlayer(14,MSG,MOR,e.fx*10,0);
      e.gl=.2;
      if(fase===2&&!e.c2){e.c2=1;e.tm=.32}else{e.st='rec';e.tm=.55}}
    return}
  if(st==='cprep'){ // investida: agacha, raspa o chão e dispara em linha reta
    if(e.tm<=0){e.st='carga';e.tm=.6;e.lx=dx/m;e.ly=dy/m}
    return}
  if(st==='carga'){
    var bate=anda(e,e.lx,e.ly,205,dt);
    if(Math.hypot(P.x-e.x,P.y-e.y)<T.r+6&&ferePlayer(18,MSG,MOR,e.lx*16,e.ly*16)){e.st='rec';e.tm=1.1;return}
    if(bate){e.st='rec';e.tm=1.9;e.bate=1;return} // bateu na pedra: fica tonto, hora de atacar
    if(e.tm<=0){e.st='rec';e.tm=.9}
    return}
  if(st==='pprep'){ // pisada: empina e esmaga o chão em volta
    if(e.tm<=0){if(noChao(e.x,e.y-2,55,32))ferePlayer(15,MSG,MOR,dx/m*10,dy/m*10);e.pl=.35;e.st='rec';e.tm=.8}
    return}
  if(st==='uivo'){ // chama reforço
    if(!e.sp&&e.tm<.8){e.sp=1;if(window.combateUivo)combateUivo(e)}
    if(e.tm<=0){e.st='anda';e.tm=.8}
    return}
  if(st==='rec'){if(e.tm<=0){e.st='anda';e.bate=0;e.tm=fase===2?.4+Math.random()*.4:.7+Math.random()*.5}}
}
window.combateUivo=function(e){
  [[34,112],[206,112]].forEach(function(p){var c=combateInimigo('cao',p[0],p[1],e.sc);if(c){c.hp=c.max=3;c.reforco=1;c.alerta=1;c.st='rond';c.tm=.6}});
  say('O alfa uiva e dois cachorros saem das sombras!',3);
};
var NEGA=['Aqui não é lugar de usar isso.'],negaI=0;
function emMasmorra(){return typeof sc==='string'&&((/^t2[a-z]$/.test(sc)&&sc!=='t2r')||sc==='cacada'||sc==='cacada2'||sc==='mausA'||sc==='mausB'||/^esg\d+$/.test(sc)||(/^pi\d+$/.test(sc)&&sc!=='pi1')||(sc==='igreja'&&!!NT.padLuta)||(window.capinaLivre&&capinaLivre()))} // a igreja só vale como arena durante a luta com o padre
window.combateEmMasmorra=emMasmorra;
function ataca(key){
  key=key||'F';var a=armaDe(RP()[key]);
  if(!a||cdAtk>0||cdW[a]>0||SW||GS||!livre())return;
  if(!emMasmorra()){cdAtk=1.2;say(NEGA[negaI++%NEGA.length],3.5);return}
  var W=WEAP[a],d=dirAtk();
  if(W.mun){if(!(pack[W.mun]>0)){cdAtk=.7;say('Sem '+((ITEMS[W.mun]&&ITEMS[W.mun].n)||'munição').toLowerCase()+'. A arma só estala.',2.5);return}pack[W.mun]--}
  cdAtk=.25;cdW[a]=W.cd;if(window.alcSom)alcSom.tocar('ataque');
  if(W.tipo==='branca'){SW={t:0,dur:.3,dx:d.x,dy:d.y,w:a,hit:[]};pFace.x=d.x>.5?1:d.x<-.5?-1:0;pFace.y=d.y>.5?1:d.y<-.5?-1:0;if(!pFace.x&&!pFace.y)pFace.y=1}
  else BAL.push({x:P.x+d.x*6,y:P.y-8+d.y*6,vx:d.x*(W.vel||200),vy:d.y*(W.vel||200),l:W.alc/(W.vel||200),dano:W.dano,grande:W.grande});
  if(W.grande||W.pose){GS={t:0,dur:W.grande?.65:.3,w:a,dx:d.x,dy:d.y};pFace.x=d.x>.5?1:d.x<-.5?-1:0;pFace.y=d.y>.5?1:d.y<-.5?-1:0;if(!pFace.x&&!pFace.y)pFace.y=1;if(W.grande){sangue(P.x+d.x*9,P.y-8+d.y*9,9,'#d8d0b8');sangue(P.x+d.x*9,P.y-8+d.y*9,4,'#ffd070');if(window.alcSom)alcSom.tocar('abalo')}}
}
function usaItemRapido(k){
  var r=RP(),sl=r[k];if(!sl||sl.t!=='item'||!livre())return;
  var id=sl.id,it=ITEMS[id];
  if(!it||!(pack[id]>0)){r[k]=null;return}
  var grupo=CURA.indexOf(id)>=0;
  if(grupo&&cdCura>0){say('Acabei de me tratar. Preciso esperar um pouco para outro remédio.',2);return}
  var antes=pack[id];pack[id]--;flashS[k]=.2;
  it.use();
  if(pack[id]<antes&&grupo)cdCura=CD_CURA;
  if(!(pack[id]>0)){if(r.F&&r.F.id===id&&r.F.t==='item')r.F=null;if(r.R&&r.R.id===id&&r.R.t==='item')r.R=null}
}
function usaSlot(k){var sl=RP()[k];if(!sl)return;flashS[k]=.2;if(sl.t==='arma')ataca(k);else usaItemRapido(k)}
window.combateUsaSlot=usaSlot;
addEventListener('keydown',function(ev){
  if(ev.repeat||ev.ctrlKey||ev.metaKey||ev.altKey)return;
  if(ev.pad)return; // tecla vinda do controle: o X é o F padrão (sem gastar item) e LB/RB cuidam dos atalhos
  var k=(ev.key||'').toLowerCase();
  if(k==='f')usaSlot('F');else if(k==='r')usaSlot('R');
});
window.combateUsaItem=function(k){var sl=RP()[k];if(!sl||sl.t!=='item')return false;flashS[k]=.2;usaItemRapido(k);return true}; // atalho só de item (o controle: LB = quadrado da esquerda, o R; RB = quadrado da direita, o F); arma não ataca por aqui
window.combateAtaca=function(k){if(!k){var r=RP();k=armaDe(r.F)?'F':'R'}ataca(k)};
window.combateAtacando=function(){return (!!SW||!!GS)&&!P.dead};
var ALV=[];
window.combateAlvo=function(a){ALV.push(a)};
window.combateFx=sangue;
var limpaInim=window.combateLimpa; // a de cima tira os inimigos (da cena dada, ou todos); esta também tira as partículas de sangue paradas (ao trocar de cena depois da luta)
window.combateLimpa=function(cena){limpaInim(cena);PART.length=0;BAL.length=0};
function partesE(e){var T=TIPOS[e.k];return T.partes?T.partes(e):[{x:e.x,y:e.y-6,r:T.r}]} // pontos do corpo que levam dano
function fere(e,dano,dx,dy){
  var T=TIPOS[e.k];
  if(T.imune&&T.imune(e,dano)){sangue(e.x+(e.imx||0),e.y-6+(e.imy||0),4,'#d8e8d0');return} // couro grosso: o golpe não machuca (ex.: jacaré gigante com a boca fechada)
  e.hp-=dano;e.flash=.18;
  if(T.aoFerir&&e.hp>0)T.aoFerir(e,dano); // ex.: o jacaré gigante reinicia o ataque quando leva dano
  if(T.pesado){e.kx=0;e.ky=0}else{e.kx=dx*90;e.ky=dy*90}
  if(!T.ia)e.nasc=0;
  if(T.cao&&e.hp>0){e.alerta=1;e.st='rec';e.tm=.5} // levou golpe: cancela o salto e se recompõe
  sangue(e.x,e.y-(T.boss?12:6),T.boss?4:6);
  if(e.hp<=0){sangue(e.x,e.y-6,16,'#7a1a24');if(T.balas&&!e.drop){e.drop=1;dropaBalas(e,T.balas)}if((T.boss&&T.cura||e.reforco)&&!e.dropC){e.dropC=1;var q=e.reforco?1:T.cura;pack.curativo=(pack.curativo||0)+q;say('+'+q+' Curabem. Dá para improvisar um curativo.',3)}if(e.ao)try{e.ao(e)}catch(x){console.error(x)}}
}
window.combateFere=fere;
function separaMinions(){
  var L=INIM.filter(function(e){return e.sc===sc&&e.hp>0&&TIPOS[e.k].minion});
  for(var i=0;i<L.length;i++)for(var j=i+1;j<L.length;j++){
    var a=L[i],b=L[j],dx=b.x-a.x,dy=b.y-a.y,m=Math.hypot(dx,dy),min=TIPOS[a.k].r+TIPOS[b.k].r+4;
    if(m>=min)continue;
    if(m<.01){dx=1;dy=0;m=1}
    var k=(min-m)/2+.2,ux=dx/m*k,uy=dy/m*k;
    if(!hit(b.x+ux,b.y+uy)){b.x+=ux;b.y+=uy}
    if(!hit(a.x-ux,a.y-uy)){a.x-=ux;a.y-=uy}
  }
}
function atualiza(dt){
  if(INIM.length)separaMinions();
  if(!emMasmorra()){SW=null;GS=null;BAL.length=0}
  if(cdAtk>0)cdAtk-=dt;
  if(cdCura>0)cdCura-=dt;
  for(var wk in cdW)if(cdW[wk]>0)cdW[wk]-=dt;
  if(GS){GS.t+=dt;if(GS.t>=GS.dur)GS=null}
  if(lunCd>0)lunCd-=dt;
  PART.forEach(function(p){p.l-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=120*dt});
  for(var i=PART.length-1;i>=0;i--)if(PART[i].l<=0)PART.splice(i,1);
  for(i=INIM.length-1;i>=0;i--)if(INIM[i].hp<=0&&!TIPOS[INIM[i].k].fica&&(INIM[i].flash-=dt)<-.5)INIM.splice(i,1);
  if(!livre())return;
  // golpe em arco
  if(SW){
    SW.t+=dt;var W=WEAP[SW.w],ps=ombro(SW),ba=Math.atan2(SW.dy,SW.dx),sw=anguloGolpe(SW)-ba;
    INIM.forEach(function(e){
      if(e.sc!==sc||e.hp<=0||SW.hit.indexOf(e)>=0)return;
      if(!linhaLivre(P.x,P.y,e.x,e.y))return; // o golpe não atravessa parede
      var acertou=partesE(e).some(function(pt){
        var ex=pt.x-ps.x,ey=pt.y-ps.y,dist=Math.hypot(ex,ey),rel=Math.atan2(ey,ex)-ba;
        while(rel>Math.PI)rel-=2*Math.PI;while(rel<-Math.PI)rel+=2*Math.PI;
        return dist<W.alc+pt.r+2&&Math.abs(rel)<1.45&&sw>=rel-.15;
      });
      if(acertou){SW.hit.push(e);fere(e,W.dano,SW.dx,SW.dy)}
    });
    ALV.forEach(function(a){
      if(a.sc!==sc||!a.on()||SW.hit.indexOf(a)>=0)return;
      var ex=a.x()-ps.x,ey=a.y()-ps.y,dist=Math.hypot(ex,ey),rel=Math.atan2(ey,ex)-ba;
      while(rel>Math.PI)rel-=2*Math.PI;while(rel<-Math.PI)rel+=2*Math.PI;
      if(dist<W.alc+a.r+2&&Math.abs(rel)<1.45&&sw>=rel-.15){SW.hit.push(a);a.hit(W.dano)}
    });
    if(SW.t>=SW.dur)SW=null;
  }
  // tiros
  for(i=BAL.length-1;i>=0;i--){
    var b=BAL[i];b.x+=b.vx*dt;b.y+=b.vy*dt;b.l-=dt;var morre=b.l<=0;
    ALV.forEach(function(a){if(!morre&&a.sc===sc&&a.on()&&Math.hypot(a.x()-b.x,a.y()-b.y)<a.r){a.hit(b.dano);morre=true}});
    INIM.forEach(function(e){if(!morre&&e.sc===sc&&e.hp>0&&partesE(e).some(function(pt){return Math.hypot(pt.x-b.x,pt.y-b.y)<pt.r+(b.grande?4:2)})){fere(e,b.dano,b.vx>0?1:b.vx<0?-1:0,b.vy>0?1:b.vy<0?-1:0);morre=true}});
    if(hit(b.x,b.y+8))morre=true;
    if(morre)BAL.splice(i,1);
  }
  // inimigos
  if(hitCd>0)hitCd=Math.max(0,hitCd); // hitCd é do jogo (diminui em update)
  INIM.forEach(function(e){
    if(e.sc!==sc||e.hp<=0)return;
    e.flash=Math.max(0,e.flash-dt);
    var T=TIPOS[e.k];
    if(e.nasc<1){e.nasc+=dt/1.1}
    if(e.kx||e.ky){var nx=e.x+e.kx*dt,ny=e.y+e.ky*dt;if(!hit(nx,e.y))e.x=nx;if(!hit(e.x,ny))e.y=ny;e.kx*=Math.max(0,1-9*dt);e.ky*=Math.max(0,1-9*dt);if(Math.abs(e.kx)<4)e.kx=0;if(Math.abs(e.ky)<4)e.ky=0;return}
    if(e.nasc<1)return;
    if(T.ia){T.ia(e,dt);return}
    var dx=P.x-e.x,dy=P.y-e.y,m=Math.hypot(dx,dy)||1,sp=T.vel*dt;
    if(e.aggro&&m>e.aggro&&e.hp===e.max)return;
    var sx=dx/m*sp,sy=dy/m*sp;
    if(!hit(e.x+sx,e.y))e.x+=sx;else if(!hit(e.x,e.y+(dy>0?sp:-sp)))e.y+=dy>0?sp:-sp;
    if(!hit(e.x,e.y+sy))e.y+=sy;else if(!hit(e.x+(dx>0?sp:-sp),e.y))e.x+=dx>0?sp:-sp;
    if(m<T.r+5&&hitCd<=0){
      var MS=T.msgs||['Algo morde meu tornozelo.','A coisa gruda em mim e aperta.','Carne fria no meu braço, e ela tem dentes.'];
      ferePlayer(T.dano,MS[Math.floor(Math.random()*MS.length)],T.morte||'A carne se mexeu sozinha. A última coisa que vi foi o olho.',-dx/m*6,-dy/m*6);
    }
  });
}
var upC=update;
update=function(dt){upC.apply(this,arguments);try{atualiza(dt)}catch(x){console.error(x)}};
var rsC=reset;
reset=function(){combateLimpa();cdAtk=0;cdW={};cdCura=0;PART.length=0;return rsC.apply(this,arguments)};
// ---------- desenho (por cima do jogador) ----------
function desenhaCao(e){
  var x=Math.round(e.x),y=Math.round(e.y),mor=e.hp<=0,f=e.fx||1,fl=e.flash>0&&!mor,st=e.st||'',
      pel=fl?'#ffe0d0':'#7a6450',esc=fl?'#fff':'#3e3026',clar=fl?'#fff':'#b8a27c',pt='#1c140e',alr=e.alerta&&!mor,olho=alr?'#ff3a28':'#e8c060',dente='#f4f0e8';
  function r(c,dx,dy,w,h){R(c,f>0?x+dx:x-dx-w,y+dy,w,h)}
  if(mor)g.globalAlpha=Math.max(0,.6+e.flash);
  R('#00000055',x-8,y-1,16,2);
  if(mor){ // caído de lado
    r(esc,-7,-6,13,5);r(pel,-7,-6,13,3);r(clar,-5,-3,9,1);r(pel,5,-8,6,5);r(esc,5,-9,2,2);r(pt,10,-6,2,2);r(dente,9,-4,1,1);r('#e8e0d0',-1,-4,4,1);r(esc,-10,-5,3,2);
    g.globalAlpha=1;return}
  var c=Math.floor(t*(alr?11:4)+e.ph)%2,mov=(st==='rond'||(!alr&&(e.wx||e.wy)));
  if(st==='pula'){ // no ar: corpo esticado, focinho à frente, presas à mostra
    r(esc,-9,-12,17,5);r(pel,-9,-11,17,3);r(clar,-6,-8,11,1);r(esc,-13,-11,5,2);r(pel,-14,-10,3,2);
    r(pt,-8,-7,4,1);r(pt,-2,-6,3,1);r(pel,7,-15,7,6);r(esc,7,-17,2,3);r(esc,11,-17,2,3);r(pt,13,-13,3,3);r(olho,11,-14,2,1);r(dente,13,-10,1,2);r(dente,15,-10,1,2);
    g.globalAlpha=1;return}
  var agacha=st==='prep',lento=st==='rec',dy=agacha?3:lento?1:0,tr=agacha?(Math.floor(t*34)%2?1:-1):0,bob=mov?c:0;
  var l1=mov?c:0,l2=mov?1-c:0,lg=agacha?2:4;
  // pernas
  r(pt,-6+tr,-lg+dy,2,lg-l1);r(pt,-3+tr,-lg+dy,2,lg-l2);r(pt,3+tr,-lg+dy,2,lg-l1);r(pt,6+tr,-lg+dy,2,lg-(agacha?0:l2));
  if(agacha){r(pt,8,-1,3,1)}
  // cauda baixa
  r(esc,-9+tr,-9+dy-bob,3,3);r(pel,-11+tr,-7+dy-bob,3,2);
  // corpo: lombo alto, barriga clara, pelos eriçados
  r(esc,-7+tr,-12+dy-bob,13,7);r(pel,-7+tr,-11+dy-bob,13,5);r(clar,-4+tr,-6+dy-bob,9,1);
  for(var i=0;i<5;i++)r(esc,-6+i*3+tr,-14+dy-bob+(i%2),2,2);
  r('#8a3a3a',-2+tr,-10+dy-bob,5,1);
  // cabeça: grande, focinho escuro, orelhas pontudas
  var hy=-14+dy-bob+(agacha?3:alr?1:0),hx=5+tr;
  r(pel,hx,hy,7,6);r(esc,hx,hy,7,1);r(pt,hx+6,hy+2,4,3);r(clar,hx+3,hy+5,5,1);
  r(esc,hx,hy-4,2,5);r(pel,hx+1,hy-3,1,3);r(esc,hx+3,hy-4,2,4);r(pel,hx+4,hy-3,1,2);
  r(olho,hx+4,hy+2,2,1);
  if(alr){r(dente,hx+6,hy+5,1,2);r(dente,hx+8,hy+5,1,1)}
  if(lento)r('#d86a7a',hx+5,hy+5,2,2);
  if(agacha){R('#ff3a28',x-1,y-27,2,5);R('#ff3a28',x-1,y-21,2,2)} // aviso: vai saltar
  g.globalAlpha=1;
  if(e.hp<e.max){R('#14060a',x-7,y-22,14,3);R('#a8323e',x-6,y-21,Math.round(12*e.hp/e.max),1)}
}
function desenhaAlfa(e){
  var x=Math.round(e.x),y=Math.round(e.y),mor=e.hp<=0,f=e.fx||1,fl=e.flash>0&&!mor,st=e.st||'anda',
      W=fl?'#fff':'#eceef4',W2=fl?'#fff':'#c4c8d8',W3='#8e94aa',D='#4a4e62',olho='#5ad0ff',cic='#b04050',garra='#f0e8d8';
  function r(c,dx,dy,w,h){R(c,f>0?x+dx:x-dx-w,y+dy,w,h)}
  R('#00000066',x-17,y-1,34,4);
  if(mor){ // caído
    r(W3,-16,-9,30,8);r(W,-15,-10,28,7);r(W2,-14,-4,26,2);r(W,13,-10,10,6);r(D,21,-8,3,2);r(W3,18,-6,4,1);r(cic,-4,-9,6,1);r(D,16,-8,3,1);r(D,17,-9,1,3);
    for(var i=0;i<4;i++)r(W,-15+i*7,-12,4,3);
    return}
  var c=Math.floor(t*5+e.ph)%2,mov=st==='anda'||st==='carga',vel=st==='carga'?Math.floor(t*16)%2:c;
  var dy=0,hdx=0,hdy=0,tail=Math.round(Math.sin(t*3)*2);
  if(st==='cprep')dy=4; if(st==='rec'&&e.bate)dy=3; else if(st==='rec')dy=1;
  if(st==='pprep'){dy=-3;hdy=-5}
  if(st==='uivo'){hdy=-9;hdx=-2}
  if(st==='carga'){dy=1;hdx=3}
  var sh=st==='cprep'?(Math.floor(t*30)%2?1:-1):0;
  // pernas
  var l1=mov?vel:0,l2=mov?1-vel:0;
  if(st==='pprep'){r(W3,-13,-9,4,9);r(W2,-4,-9,4,9);r(W,8,-22,4,9);r(garra,10,-14,3,2);r(W,12,-22,3,8);r(garra,13,-15,2,2)}
  else{
    r(W3,-13+sh,-8-dy,4,8+dy-l1);r(W2,-5+sh,-8-dy,4,8+dy-l2);r(W3,6+sh,-8-dy,4,8+dy-l1);r(W2,10+sh,-8-dy,3,8+dy-l2);
    if(st==='gprep'){r(W,10,-20,5,12);r(W2,11,-20,3,10);r(garra,13,-21,2,3);r(garra,15,-19,2,3)}
    r(garra,-13+sh,-1,1,1);r(garra,7+sh,-1,1,1)}
  // cauda
  r(W,-21+sh,-22-dy+tail,8,4);r(W2,-25+sh,-24-dy+tail,6,4);r(W,-27+sh,-25-dy+tail,3,3);
  // corpo
  var by=-21-dy;
  r(W3,-16+sh,by,28,14);r(W,-15+sh,by-1,26,12);r(W2,-14+sh,by+8,24,3);r(W2,-17+sh,by+1,6,10);
  for(var i=0;i<6;i++)r(W,-13+i*4+sh,by-4-(i%2)*2,3,4); // pelos eriçados nas costas
  r(cic,-5+sh,by+2,7,1);r(cic,-3+sh,by+3,1,3);r(cic,2+sh,by+1,1,4); // cicatrizes
  // juba / ombros
  r(W,6+sh,by-4,9,6);r(W2,8+sh,by+2,6,4);r(W,9+sh,by-7,3,4);r(W,13+sh,by-5,2,4);
  // cabeça
  var hx=12+hdx,hy=by-3+hdy;
  r(W,hx,hy,11,9);r(W2,hx,hy+7,11,2);r(W3,hx+1,hy,3,2);
  r(W,hx+9,hy+2,7,5);r(D,hx+15,hy+2,3,3);r(W2,hx+8,hy+6,8,2);
  r(W3,hx+1,hy-4,3,5);r(W,hx+2,hy-4,2,4);r(W3,hx+6,hy-3,3,4);
  r(cic,hx+3,hy+1,1,5);
  r(olho,hx+7,hy+3,3,2);r('#fff',hx+8,hy+3,1,1);
  var boca=(st==='uivo')||(st==='gprep')||(st==='carga')||(st==='pprep');
  if(boca){r(D,hx+9,hy+6,7,2);r('#fff',hx+10,hy+5,1,2);r('#fff',hx+13,hy+5,1,2);r('#fff',hx+11,hy+8,1,1);r('#fff',hx+14,hy+8,1,1)}
  else{r('#fff',hx+12,hy+7,1,2);r('#fff',hx+15,hy+7,1,2)}
  // brilho azul dos olhos
  g.globalAlpha=.3+.15*Math.sin(t*4);R('#58c8ff',(f>0?x+hx+6:x-hx-12),y+hy+2,5,4);g.globalAlpha=1;
  // tonto: estrelinhas
  if(st==='rec'&&e.bate)for(var k=0;k<3;k++){var a=t*5+k*2.1;R('#f4d048',Math.round(x+Math.cos(a)*9),Math.round(y+by+hy-8+Math.sin(a)*3),2,2)}
  // poeira ao agachar/investir
  if(st==='cprep'||st==='carga')for(var k=0;k<4;k++){g.globalAlpha=.4;R('#b8b0a0',x-f*(14+k*4+(st==='carga'?k*3:0)),y-1-((t*20+k*5)%5),3,2);g.globalAlpha=1}
}
// avisos no chão (onde o ataque vai pegar) e efeitos do golpe
function desenhaAvisos(e){
  if(e.hp<=0)return;
  var x=Math.round(e.x),y=Math.round(e.y),f=e.fx||1,st=e.st;
  if(st==='gprep'){var k=Math.min(1,Math.max(0,1-e.tm/.55));g.globalAlpha=.18+.3*k;pkDisc('#e03a2a',Math.round(x+f*14),y-4,34,20);g.globalAlpha=1}
  if(st==='cprep'){var k=Math.min(1,Math.max(0,1-e.tm/.85)),dx=P.x-e.x,dy=P.y-e.y,m=Math.hypot(dx,dy)||1,ux=dx/m,uy=dy/m;
    g.globalAlpha=.15+.3*k;for(var i=0;i<28;i++){var px=Math.round(x+ux*i*5),py=Math.round(y+uy*i*5);R('#e03a2a',px-5,py-5,10,6)}g.globalAlpha=1}
  if(st==='carga'){g.globalAlpha=.25;for(var i=0;i<6;i++)R('#fff',Math.round(x-e.lx*(10+i*6))-3,Math.round(y-e.ly*(10+i*6))-8,6,3);g.globalAlpha=1}
  if(st==='pprep'){var k=Math.min(1,Math.max(0,1-e.tm/.95));g.globalAlpha=.14+.3*k;pkDisc('#e03a2a',x,y-2,55,32);g.globalAlpha=1;
    g.globalAlpha=.7;for(var a=0;a<24;a++){R('#ff6a4a',Math.round(x+Math.cos(a*.2618)*55),Math.round(y-2+Math.sin(a*.2618)*32),2,1)}g.globalAlpha=1}
  if(e.gl>0){g.globalAlpha=Math.min(1,e.gl*6);for(var s=0;s<3;s++){var ox=x+f*(14+s*4),oy=y-22+s*5;pkLine('#fff',Math.round(ox-6*f),Math.round(oy-6),Math.round(ox+6*f),Math.round(oy+8))}g.globalAlpha=1}
  if(e.pl>0){var k=1-e.pl/.35;g.globalAlpha=Math.max(0,1-k);for(var a=0;a<28;a++){R('#fff',Math.round(x+Math.cos(a*.2244)*(10+k*50)),Math.round(y-2+Math.sin(a*.2244)*(6+k*30)),2,2)}g.globalAlpha=1}
  if(st==='uivo'){for(var q=0;q<3;q++){var k=((t*1.6+q/3)%1);g.globalAlpha=.6*(1-k);for(var a=0;a<20;a++)R('#7ad8ff',Math.round(x+f*14+Math.cos(a*.314)*(6+k*40)),Math.round(y-30+Math.sin(a*.314)*(4+k*26)),1,1);g.globalAlpha=1}}
}
function desenhaInimigo(e){
  var T0=TIPOS[e.k];
  if(T0.draw)return T0.draw(e);
  if(T0.gig&&!e._gd){ // gigante: o mesmo corpo da cria, bem maior
    e._gd=1;var gx=Math.round(e.x),gy=Math.round(e.y);
    if(e.hp>0){R('#00000044',gx-18,gy-2,36,5)}
    g.save();g.translate(gx,gy);g.scale(2.6,2.6);g.translate(-gx,-gy);
    try{desenhaInimigo(e)}finally{g.restore();e._gd=0}
    return}
  if(T0.boss){desenhaAvisos(e);return desenhaAlfa(e)}
  if(T0.cao)return desenhaCao(e);
  var x=Math.round(e.x),y=Math.round(e.y),T=TIPOS[e.k],pulso=Math.sin(t*5+e.ph),mor=e.hp<=0;
  var esc=e.nasc<1?Math.max(.1,e.nasc):1;
  if(mor){g.globalAlpha=Math.max(0,.6+e.flash);}
  R('#00000055',x-7,y,14,2);
  if(e.nasc<1&&e.hp>0){R('#3a0c12',x-8,y-1,16,3);R('#7a1a24',x-5,y-1,10,2)}
  var h=Math.round((9+pulso)*esc),w=Math.round(13*esc),by=y-h;
  var fl=e.flash>0&&e.hp>0;
  pkDisc(fl?'#ffd0d0':'#6a2430',x,by+h/2+1,w/2+1,h/2+1);
  pkDisc(fl?'#ffe8e8':'#a04650',x,by+h/2,w/2,h/2);
  if(esc>.6){
    R(fl?'#fff':'#c06068',x-4,by+2,4,1);
    R('#7a1a24',x+2,by+h-3,1,3);
    // olho que segue o jogador
    var ex=Math.max(-1,Math.min(1,Math.round((P.x-e.x)/20)));
    R('#f4eee0',x-2,by+h/2-1,5,4);R('#b02838',x-1+ex,by+h/2,2,3);R('#08060a',x+ex,by+h/2+1,1,1);
    // pés rastejantes
    R('#6a2430',x-6,y-1,2,2+(Math.floor(t*6+e.ph)%2));R('#6a2430',x+4,y-1,2,2+(Math.floor(t*6+e.ph+1)%2));
  }
  g.globalAlpha=1;
  if(!mor&&e.hp<e.max){R('#14060a',x-7,by-5,14,3);R('#a8323e',x-6,by-4,Math.round(12*e.hp/e.max),1)}
}
function desenhaGolpe(){
  if(!SW||P.dead)return;
  // golpe com as duas mãos: os dois braços saem dos ombros (mesmo tamanho dos braços do sprite) e se juntam no cabo
    var W=WEAP[SW.w],ps=ombro(SW),ang=anguloGolpe(SW),L=W.alc;
    for(var s=1;s<4;s++){var a2=ang-s*.22,al=.24-s*.06;if(al<=0)continue;g.globalAlpha=al;pkLine('#e8ecf2',Math.round(ps.x+Math.cos(a2)*10),Math.round(ps.y+Math.sin(a2)*10),Math.round(ps.x+Math.cos(a2)*L),Math.round(ps.y+Math.sin(a2)*L))}
    g.globalAlpha=1;
    var gx=ps.x+Math.cos(ang)*5.5,gy=ps.y+Math.sin(ang)*5.5;
    [-4.5,4.5].forEach(function(ox,n){ // braços: do ombro até a mão no cabo
      var sx=ps.x+ox,sy=ps.y,len=Math.max(1,Math.round(Math.hypot(gx-sx,gy-sy)));
      for(var q=0;q<=len;q++){var f=q/len,ax=Math.round(sx+(gx-sx)*f),ay=Math.round(sy+(gy-sy)*f);R(n?AP.JS:AP.J,ax,ay,1,1);if(q&&q<len)R(n?AP.J:AP.JS,ax,ay+1,1,1)}
    });
    (SW.w==='foice'&&window.spriteFoice?spriteFoice:SW.w==='ceifadeira'&&window.spriteCeifadeira?spriteCeifadeira:SW.w==='enxada'&&window.spriteEnxada?spriteEnxada:SW.w==='facamil'?spriteFacaMil:SW.w==='excalibur'?spriteEspada:spriteFacao)(gx-Math.cos(ang)*1,gy-Math.sin(ang)*1,ang,false,true);
    R('#c9a07a',Math.round(gx)-1,Math.round(gy)-1,2,1);R('#c9a07a',Math.round(gx),Math.round(gy),2,1); // as duas mãos no cabo
  }
function desenhaTiro(){
  if(!GS||P.dead)return;
  var ps=ombro(GS),ang=Math.atan2(GS.dy,GS.dx),cx=Math.cos(ang),sn=Math.sin(ang),sg=cx>=0?1:-1,k=GS.t,
      rec=Math.max(0,1-k/.22)*4,raise=Math.max(0,1-k/.4)*.32*sg,a2=ang-raise,c2=Math.cos(a2),s2=Math.sin(a2),
      lado=sg*-1; // para onde fica "embaixo" da arma
  var ox=ps.x+c2*(2-rec),oy=ps.y+s2*(2-rec)+1;
  var h1={x:ox+c2*4,y:oy+s2*4},h2={x:ox+c2*8,y:oy+s2*8};
  h1.x+=-s2*(-lado)*2;h1.y+=c2*(-lado)*2;h2.x+=-s2*(-lado)*2.5;h2.y+=c2*(-lado)*2.5;
  [-4.5,4.5].forEach(function(o,n){
    var hand=(o*sg>0)?h2:h1,sx=ps.x+o,sy=ps.y,len=Math.max(1,Math.round(Math.hypot(hand.x-sx,hand.y-sy)));
    for(var q=0;q<=len;q++){var f=q/len,ax=Math.round(sx+(hand.x-sx)*f),ay=Math.round(sy+(hand.y-sy)*f);R(n?AP.JS:AP.J,ax,ay,1,1);if(q&&q<len)R(n?AP.J:AP.JS,ax,ay+1,1,1)}
  });
  var glk=GS.w==='glock';
  if(glk)spriteGlock(ox,oy,a2,cx<0);else spriteBacamarte(ox,oy,a2,cx<0,true);
  [h1,h2].forEach(function(h){R('#c9a07a',Math.round(h.x)-1,Math.round(h.y)-1,2,2)});
  if(k<.14){ // clarão na boca do bacamarte
    var tx=Math.round(ox+c2*(glk?10:15)),ty=Math.round(oy+s2*(glk?10:15)),r=glk?(k<.06?2:1):(k<.06?3:2);
    g.globalAlpha=k<.06?1:.7;R('#ffd070',tx-r,ty-1,r*2+1,3);R('#ffd070',tx-1,ty-r,3,r*2+1);R('#fff',tx-1,ty-1,3,3);R('#ff9a30',tx-r+1,ty-r+1,2,2);R('#ff9a30',tx+r-2,ty+r-2,2,2);g.globalAlpha=1;
  }
}
function desenhaArma(){if(SW)desenhaGolpe();if(GS)desenhaTiro()}
function golpeAtras(){return (!!SW&&Math.sin(anguloGolpe(SW))<-.2)||(!!GS&&GS.dy<-.3)}
window.combateAtras=function(){if(golpeAtras())desenhaArma()};
var dsC=drawSparks;
drawSparks=function(){
  dsC.apply(this,arguments);
  if(typeof sc!=='string')return;
  INIM.forEach(function(e){if(e.sc===sc)desenhaInimigo(e)});
  INIM.forEach(function(e){if(e.sc===sc&&TIPOS[e.k].boss&&e.hp>0&&(!TIPOS[e.k].barra||TIPOS[e.k].barra(e))){var bx=cam+30,by=camY+8,w=180;R('#000000cc',bx-2,by-2,w+4,12);R('#3a1018',bx,by,w,6);R('#d8d8e8',bx,by,Math.round(w*e.hp/e.max),6);R('#fff',bx,by,Math.round(w*e.hp/e.max),1);g.fillStyle='#f4f0e8';g.font='bold 7px monospace';g.fillText(TIPOS[e.k].n,bx+2,by+16)}});
  BAL.forEach(function(b){if(b.grande){R('#ffb040',Math.round(b.x)-2,Math.round(b.y)-2,5,5);R('#ffe08a',Math.round(b.x)-1,Math.round(b.y)-1,3,3);R('#fff',Math.round(b.x),Math.round(b.y),1,1);return}R('#ffe08a',Math.round(b.x)-1,Math.round(b.y)-1,3,3);R('#fff',Math.round(b.x),Math.round(b.y),1,1)});
  PART.forEach(function(p){R(p.c,Math.round(p.x),Math.round(p.y),2,2)});
  if((SW||GS)&&!golpeAtras())desenhaArma();
};

// ---------- quadrados F e R no canto da tela ----------
function quadro(x,y,k){
  var sl=RP()[k],c0=VX0,c1=VX1,c2=VY0,c3=VY1;VX0=VY0=-1e9;VX1=VY1=1e9;
  var on=flashS[k]>0,S=13;
  R('#14101a',x-1,y-1,S+2,S+2);R(on?'#6a5a3a':'#2a2230',x,y,S,S);R('#0c0a10',x+1,y+1,S-2,S-2);R(on?'#3a3020':'#1a1620',x+2,y+2,S-4,S-4);
  R('#c9a24a',x,y,2,1);R('#c9a24a',x,y,1,2);R('#c9a24a',x+S-2,y+S-1,2,1);R('#c9a24a',x+S-1,y+S-2,1,2);
  var ic=null,gris=false,n=0;
  if(sl){
    if(sl.t==='arma'){ic=ICON[sl.id]||ICON.equip;var mu=WEAP[sl.id].mun;if(mu)n=pack[mu]||0;gris=!emMasmorra()||(cdW[sl.id]>0)||(mu&&!(pack[mu]>0))}
    else{ic=ICON[sl.id];n=sl.id==='regador'?(NT.regAgua|0):sl.id==='regadorG'?(NT.regAguaG|0):sl.id==='regadorX'?(NT.regAguaX|0):(pack[sl.id]||0);gris=CURA.indexOf(sl.id)>=0&&cdCura>0}
    if(sl.t==='item'&&!(pack[sl.id]>0)){RP()[k]=null;ic=null}
  }
  if(ic){
    var m=ic.m,w=m[0].length,h=m.length,e=Math.min(1,(S-3)/Math.max(w,h)),ox=x+(S-w*e)/2,oy=y+(S-h*e)/2;
    g.globalAlpha=gris?.45:1;
    for(var yy=0;yy<h;yy++)for(var xx=0;xx<w;xx++){var ch=m[yy][xx];if(ch!=='.'&&ic.p[ch]){g.fillStyle=ic.p[ch];g.fillRect(ox+xx*e,oy+yy*e,e+.15,e+.15)}}
    g.globalAlpha=1;
    if(n>1||(sl&&sl.t==='arma'&&WEAP[sl.id].mun)){var tx=String(n);R('#000000cc',x+S-tx.length*4-1,y+S-8,tx.length*4+1,8);g.fillStyle='#fff';g.font='bold 7px monospace';g.textBaseline='top';g.fillText(tx,x+S-tx.length*4,y+S-7);g.textBaseline='alphabetic'}
  }
  R('#14101a',x,y-7,7,7);R('#e8e0c8',x+1,y-6,5,5);g.fillStyle='#14101a';g.font='bold 5px monospace';g.textBaseline='top';g.fillText(k,x+2,y-5);g.textBaseline='alphabetic';
  VX0=c0;VX1=c1;VY0=c2;VY1=c3;
}
var dsH=drawSparks;
drawSparks=function(){
  dsH.apply(this,arguments);
  if(typeof sc!=='string'||P.dead)return;
  for(var k in flashS)if(flashS[k]>0)flashS[k]-=1/60;
  RP();quadro(cam+21,camY+11,'F');quadro(cam+5,camY+11,'R');
};
// usados pelo painel de cheats: lista de armas, e munição no máximo
window.combateArmasLista=function(){return Object.keys(WEAP).map(function(k){return {id:k,n:WEAP[k].n}})};
window.combateMunCheia=function(){for(var k in MAXMUN)pack[k]=MAXMUN[k]};
window.COMBATE_API={TIPOS:TIPOS,fere:ferePlayer,livre:livre};
window.COMBDBG={WEAP:WEAP,EQ:EQ,INIM:INIM,ataca:ataca,SWf:function(){return SW}};
})();
