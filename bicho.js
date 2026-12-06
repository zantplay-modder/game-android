// ===== JOGO DO BICHO (centro, beco do oeste): o prédio mais à direita da fileira de baixo =====
(function(){
  var BX=-488,BY=612;                       // porta do prédio [-504,556,34,44]: o jogador fica na calçada, logo abaixo
  var BICHEIRO='Bicheiro',PAGA=18,VALS=[500,1000,2000],PERIODO_SORTEIO=PERIOD/2;
  var ANI=['Avestruz','Águia','Burro','Borboleta','Cachorro','Cabra','Carneiro','Camelo','Cobra','Coelho','Cavalo','Elefante','Galo','Gato','Jacaré','Leão','Macaco','Porco','Pavão','Peru','Touro','Tigre','Urso','Veado','Vaca'];
  var COR=['#c9a04a','#8a6a3a','#8a8a94','#4a9ad8','#b08a5a','#d8d0c0','#e8e0d0','#c8a060','#4a8a3a','#e8c0c0','#8a4a2a','#8a8a8a','#d85a2a','#6a6a72','#3a8a5a','#d8a030','#7a4a2a','#e89aa8','#2a8ad8','#a83a3a','#2a2a30','#e89a2a','#5a3a2a','#a8723a','#e8e0d0'];
  var BET_FALA=[
    'Avestruz? Cabeça enterrada no chão, igual à sua conta bancária.','Águia! Quem voa alto também cai. Mas aqui só cai aposta.','Burro... eu não ia comentar, mas tá bem.','Borboleta! Bonito. Frágil. Combina com o seu bolso.',
    'Cachorro. Sempre fiel. Ao contrário de mim com a lei.','Cabra, hein. Dizem que dá sorte. Dizem também que come papel, tipo o seu comprovante.','Carneiro. Segue o rebanho. Fez muito bem.','Camelo! Aguenta dias sem beber. Você não. Por isso vai de camelo.',
    'Cobra. Respeito. Aposta de quem já foi picado por tudo na vida.','Coelho! Multiplica rápido. Seu dinheiro, nem tanto.','Cavalo. Aposta nobre. Faz uns anos que não vejo cavalo ganhar.','Elefante! Dizem que elefante nunca esquece. Eu já esqueci seu nome.',
    'Galo. Canta cedo. O sorteio, não: sai quando eu quero.','Gato. Sete vidas. Sua carteira já gastou as seis primeiras.','Jacaré! Aposta de quem tem coragem e dentes.','Leão! Rei da selva. Aqui, o rei sou eu.',
    'Macaco. Aposta de quem não aprendeu com os anteriores.','Porco. Eu iria no mesmo. Sem ofensa.','Pavão! Muita pose e pouco resultado. Gostei.','Peru. Natal fora de época. Ótimo.',
    'Touro. Persistência. A casa sempre agradece.','Tigre! Ninguém aposta em tigre. Só os corajosos. E os desesperados.','Urso. Hiberna e acorda rico. Em tese.','Veado, é? Tá bom. Respeito. Não perguntei nada.','Vaca! Sagrada. Já a sua aposta...'];
  var GANHA=['Ganhou! Primeira vez? A gente finge surpresa, é o protocolo.','Deu! Quem diria. Eu mesmo apostei contra.','Parabéns. Não conta pra ninguém. Principalmente pro Fisco.'];
  var PERDE=['Não deu. Mas veja pelo lado bom: o animal tem mais sorte que você.','Deu outro. A vida é assim, o bicho também.','Perdeu. A casa agradece sua contribuição ao esporte.','Não foi dessa vez. Já tem outro sonho pra gastar?'];
  var pk=function(a){return a[Math.floor(Math.random()*a.length)]};
  var pag=0,val=1,sel=-1;
  var SELST=' style="background:#d8c040;border-color:#fff6b0;color:#14110e;font-weight:bold"';
  var st=function(){return NT.bicho||null};
  // o resultado NÃO vai para o save: sai ao abrir o sorteio e vale só enquanto essa aposta estiver na tela (carregar o save sorteia de novo)
  var sorteio=null;
  var resultado=function(b){if(!sorteio||sorteio.ref!==b)sorteio={ref:b,r:Math.floor(Math.random()*25)};return sorteio.r};
  window.bichoForca=function(r){var b=st();if(b)sorteio={ref:b,r:r}};
  var pronto=function(b){return b&&clock-b.t>=PERIODO_SORTEIO};

  // ----- porta e acesso
  ABRE.bicho=function(h){return h>=8&&h<22};FECH.bicho='A porta de ferro está fechada. Um papel colado diz: "Volto já". Não voltou ainda.';
  SC.bicho={w:240,x0:10,x1:230,y0:56,y1:156,sol:[[60,58,100,22],[14,58,34,24],[192,58,34,24],[12,56,12,12],[214,56,12,12]]};
  OBS.bicho=[{x:120,y:94,my:-32,r:28,f:function(){fala()}},{x:128,y:162,f:function(){go('city',BX,BY)}}];
  OBS.city.push({x:BX,y:BY,my:-22,r:22,f:function(){entrar('bicho',128,148)}});
  SC.city.walk.push([-620,600,150,5]); // a fresta entre o beco e a Rua 4 ficava fechada: as vielas não chegavam à rua
  var walkAnt=buildWalk;
  buildWalk=function(){var w=walkAnt.apply(this,arguments);w.push([-620,600,150,5]);return w};

  // ----- conversa e painel
  function fala(){
    if(dlg||P.dead||bagOpen)return;
    var b=st();
    if(!NT.bichoV){NT.bichoV=1;
      return talk([[BICHEIRO,'Opa! Entra, entra. Sem espiar a rua.'],[BICHEIRO,'Aqui é jogo do bicho. Totalmente legal. A polícia só fica de fora por educação.'],[BICHEIRO,'Funciona assim: você escolhe um dos 25 bichos e aposta. Mais tarde sai o sorteio. Se for o seu, eu pago '+PAGA+' vezes.'],[BICHEIRO,'Se não for... bem, o bicho foi embora. A casa fica com o resto.'],[BICHEIRO,'Quer apostar ou prefere continuar sonhando?']],abre)}
    talk([[BICHEIRO,pk(['Voltou! O bicho nunca erra, o apostador que erra.','Sentou, apostou. Simples.','Qual é o sonho de hoje?'])]],abre);
  }
  function abre(){bagMode='bicho';bagOpen=true;$('bag').hidden=false;$('mm').hidden=true;ui=true;render()}
  function render(){
    var b=st(),h='<div class="it"><b>Jogo do Bicho</b><span>';
    if(b&&pronto(b)){var res=resultado(b),ganhou=b.a===res;
      h+='Saiu o resultado: '+ANI[res]+' ('+(res+1)+'). '+(ganhou?'Você apostou no '+ANI[b.a]+' e GANHOU!':'Você apostou no '+ANI[b.a]+'. Não deu.')+'</span><span>'+fm(money)+'</span></div>'+
        '<div class="it"><button class="b" data-j="bicc">'+(ganhou?'Receber '+fm(b.v*PAGA):'Aceitar o resultado')+'</button><button class="b" data-x="1">Sair</button></div>';
      $('bag').innerHTML=h;return}
    if(b){h+='Aposta aberta: '+ANI[b.a]+' ('+(b.a+1)+') por '+fm(b.v)+'. O sorteio ainda não saiu. Volta mais tarde.</span><span>'+fm(money)+'</span></div><div class="it"><button class="b" data-x="1">Sair</button></div>';$('bag').innerHTML=h;return}
    if(NT.bichoDia===day()){h+='Hoje você já apostou. O bicheiro só aceita uma aposta por dia. Volta amanhã.</span><span>'+fm(money)+'</span></div><div class="it"><button class="b" data-x="1">Sair</button></div>';$('bag').innerHTML=h;return}
    h+='Escolha o valor e o bicho. Acertou, paga '+PAGA+' vezes.</span><span>'+fm(money)+'</span></div><div class="it"><span>Valor:</span>';
    VALS.forEach(function(v,i){h+='<button class="b'+(i===val?' on':'')+'"'+(i===val?SELST:'')+' data-j="bicv_'+i+'">'+(i===val?'✓ ':'')+fm(v)+'</button>'});
    h+='</div><div class="it">';
    for(var i=pag*8;i<Math.min(25,pag*8+8);i++)h+='<button class="b'+(i===sel?' on':'')+'"'+(i===sel?SELST:'')+' data-j="bics_'+i+'"><span style="display:inline-block;width:.7em;height:.7em;margin-right:.35em;background:'+COR[i]+';outline:1px solid #0008"></span>'+(i===sel?'✓ ':'')+(i+1)+' '+ANI[i]+'</button>';
    h+='</div><div class="it">'+(sel>=0?'<button class="b"'+SELST+' data-j="bica_'+sel+'">Apostar '+fm(VALS[val])+' no '+ANI[sel]+'</button>':'<span>Escolha um bicho para apostar.</span>')+'</div><div class="it"><button class="b" data-j="bicn_0">‹</button><span>'+(pag+1)+'/4</span><button class="b" data-j="bicn_1">›</button><button class="b" data-j="bicp">Pedir um palpite</button><button class="b" data-x="1">Sair</button></div>';
    $('bag').innerHTML=h;
  }
  EXTR.bicho=render;
  EXTH.bics=function(j){var a=+j.slice(5);sel=(sel===a)?-1:a;render()};
  EXTH.bicv=function(j){val=+j.slice(5);render()};
  EXTH.bicn=function(j){pag=(pag+(j.slice(5)==='1'?1:3))%4;render()};
  EXTH.bicp=function(){
    toggleBag();var a=Math.floor(Math.random()*25);
    talk([['Você','Me dá um palpite.'],[BICHEIRO,'Sonhou com o quê esta noite?'],['Você','Com nada. Eu desmaiei.'],[BICHEIRO,'Desmaiar é sonhar com a escuridão. Escuridão é... '+ANI[a]+'. É sempre '+ANI[a]+'.'],[BICHEIRO,'Não é garantia, tá? Eu só trabalho aqui.']],abre);
  };
  EXTH.bica=function(j){
    var a=+j.slice(5),v=VALS[val];if(st()||NT.bichoDia===day()||!(a>=0&&a<25))return;
    if(money<v){toggleBag();return talk([[BICHEIRO,'Isso daí não paga nem a pena de um peru. Volta com '+fm(v)+'.']],abre)}
    sel=-1;money-=v;NT.bicho={a:a,v:v,t:clock};NT.bichoDia=day();sorteio=null;
    toggleBag();
    talk([[BICHEIRO,'(anota num papelzinho amassado)'],[BICHEIRO,BET_FALA[a]],[BICHEIRO,'Apostou '+fm(v)+' no '+ANI[a]+'. Sorteio sai daqui a umas horas. Volta que eu pago, se tiver o que pagar.']]);
  };
  EXTH.bicc=function(){
    var b=st();if(!pronto(b))return;
    var ganhou=b.a===resultado(b),p=b.v*PAGA;NT.bicho=null;sorteio=null;toggleBag();
    if(ganhou){money+=p;talk([[BICHEIRO,pk(GANHA)],[BICHEIRO,'(conta as notas contrariado) '+fm(p)+'. Fica à vontade, é só dinheiro.'],['Você','...']])}
    else talk([[BICHEIRO,pk(PERDE)]]);
  };

  // ----- fachada: letreiro luminoso no telhado do prédio e desenho do interior
  var drawLab2Antes=drawLab2;
  drawLab2=function(){
    drawLab2Antes();
    var T=typeof t==='number'?t:0;
    R('#14110e',-503,558,32,12);R('#1c3a22',-502,559,30,10);R('#d8c040',-502,559,30,1);R('#d8c040',-502,568,30,1);
    g.font='5px Pixelify Sans,monospace';g.fillStyle=Math.floor(T*2)%7===0?'#8a8a50':'#f0e070';g.fillText('JOGO DO',-499,564,24);g.fillText('BICHO',-495,568,18);
    // bicho amarelo ao lado (um pavão atrevido)
    R('#2a8ad8',-474,562,3,3);R('#4aaaf0',-474,561,2,1);R('#d8c040',-472,563,2,1);
    g.globalAlpha=.1+.05*Math.sin(T*3);R('#f0e070',-505,556,34,16);g.globalAlpha=1;
  };
  window.SUBDRAW=window.SUBDRAW||{};
  window.SUBDRAW.bicho=function(){
    var T=typeof t==='number'?t:0;
    R('#2a3a20',0,0,240,176);
    for(var y=0;y<176;y+=8)for(var x=-8;x<248;x+=16){var ox=x+((y/8)%2?8:0);R(((ox/16|0)+(y/8|0))%2?'#3a3028':'#342a22',ox,y,16,8);R('#00000030',ox,y+7,16,1)}
    R('#4a7a3a',0,0,240,52);for(var q=0;q<240;q+=12)R('#5a8a48',q,0,6,52);R('#2a4a22',0,48,240,4);R('#d8c040',0,34,240,1);
    // quadro gigante dos 25 bichos (5 x 5) na parede
    R('#14110e',60,5,120,38);R('#e8e0d0',62,7,116,34);
    for(var i=0;i<25;i++){var cx=64+(i%5)*22,cy=9+Math.floor(i/5)*6;R(COR[i],cx,cy,18,5);R('#00000050',cx,cy+4,18,1)}
    R('#c8283a',62,7,116,1);
    // cartaz torto e TV com galo
    R('#d8c040',14,10,34,28);R('#14110e',16,12,30,24);g.font='6px Pixelify Sans,monospace';g.fillStyle='#e8c040';g.fillText('SONHOU?',18,22,26);g.fillText('JOGUE!',20,30,22);
    R('#14110e',192,10,32,24);R('#2a2a30',194,12,28,18);R('#d85a2a',203,17,6,6);R('#e8e0d0',207,15,2,2);R('#e8c040',209,19,3,1);
    if(Math.floor(T*2)%2)R('#8aaa5a',196,28,24,1);
    // balcão do bicheiro com papéis e uma garrafa de cachaça
    R('#0a0a0e',60,58,100,22);R('#5a3a22',61,59,98,12);R('#7a5232',61,59,98,2);R('#2a1c10',61,71,98,6);
    R('#e8e0d0',72,62,10,6);R('#d8d0c0',86,63,12,5);R('#e8e0d0',124,62,8,5);R('#6a3a1a',140,60,3,8);R('#8a5a2a',140,59,3,2);
    // pilhas de cartelas laterais
    [[14,58],[192,58]].forEach(function(p){R('#0a0a0e',p[0],p[1],34,24);R('#2a2218',p[0]+1,p[1]+1,32,22);for(var k=0;k<4;k++){R(['#e8e0d0','#d8c040','#c8a060','#e8e0d0'][k],p[0]+3+k*7,p[1]+4,5,12);R('#00000040',p[0]+3+k*7,p[1]+14,5,2)}});
    // bicheiro: bigode, camisa estampada
    R('#00000040',114,59,12,2);
    person(120,60,{h:'#14110e',s:'#c8946a',b:'#d8c040',l:'#2a2a30'},Math.floor(T*1.2)%9===0?1:0,false);
    R('#14110e',116,49,8,1);
    g.globalAlpha=.25;R('#000008',0,0,240,176);g.globalAlpha=1;
    R('#0a0a0e',108,160,24,12);R('#2a1e14',110,162,20,10);R('#d8c040',126,166,2,2);
  };
  // lugares descobertos + primeira visita
  var goAnt=go;
  go=function(s,x,y){var r=goAnt.apply(this,arguments);if(s==='bicho'&&prim('bicho'))say('Uma salinha apertada, com um quadro cheio de bichos coloridos na parede. Cheira a café requentado e a ilegalidade.',6);return r};
})();
