// Lembranças: só pistas curtas para guiar o jogador (sem resumo da aventura). Rumores também entram.
(function(){
  var L={
    zeca5:'No bar sempre tem coisa nova para ouvir. Vale passar lá todo dia.',
    mend5:'O mendigo disse que o Zeca, do ferro-velho, é quem mais conhece a cidade. Procurá-lo sempre.',
    zeca2:'O Zeca pediu para ver como está o mendigo do parque abandonado. Pegá-lo sóbrio e perguntar o que ele sabe.',
    mend3:'A casa do outro lado da curva fica estranha depois do anoitecer. O mendigo entrou lá depois de beber um álcool que nenhum bar vende.',
    mendc2:'O desenho de círculos da casa estranha também está no tapete da Torre Ônix.',
    mend4:'À noite a maioria das portas fecha. Só bar, farmácia e posto ficam sempre abertos.',
    pol1:'Carro guinchado vai para o pátio atrás da delegacia.',
    mae0:'Minha mãe mora na casa grande perto do ponto de ônibus, na área rural. Só fala pela porta, uma vez por dia, e só se eu estiver sóbrio.',
    mae2:'Minha mãe aceitou minha ajuda na horta de repolho, nos fundos da casa dela. Ajudar aumenta a confiança dela comigo.',
    mae1:'Minha mãe disse que joguei o RG no esgoto do centro, num porre. Já pode ter sido levado pela correnteza.',
    pol2:'Perdi o RG. A polícia não ajuda com isso: procurar um familiar.',
    est1:'Mercado: falar com o Seu Almir, na sala dos fundos. Ir sóbrio e chegar cedo.',
    sei1:'O SEINAO dá os diplomas de Ofícios da Construção e de Iniciação Musical. Uma aula por dia, das 13h às 15h.',
    mes1:'A obra só contrata quem tem o diploma de Ofícios.',
    emp0:'O turno de empilhadeira na roça também exige o diploma de Ofícios.',
    sete_m1:'O Sete Reis só aceita músicos com o diploma de Música.',
    rec1:'Sem o RG não abrem a minha ficha no psiquiatra. A primeira consulta é gratuita.',
    penhor1:'A loja de penhores compra objetos raros, mas talvez pague menos do que valem.',
    otavio1:'No Aurum, um homem atrás do balcão faz negócios com relíquias, mas só com quem é respeitado. Vestido assim, não serei.',
    otavio2:'De terno completo, o Otávio, do Aurum, compra relíquias por um bom preço.',
    gen_p:'O Gennaro só contrata com indicação de alguém em quem ele confia. Perguntar sobre ele ao dono do Bar dos Amigos e ao Zeca.',
    gen_v:'O dono do Bar dos Amigos diz que o Gennaro não respeita ninguém mais do que o padre.',
    zeca8:'O Zeca disse para falar com o padre sobre o sinal da porta. Se precisar, dá para dar um susto nele com coisas do Tem Tudo Store.',
    pad_sin:'O padre disse que posso perguntar mais sobre o sinal e a Torre Ônix.',
    pad_ameaca:'O padre perdeu a confiança em mim. Preciso me confessar quando a igreja reabrir.',
    terco:'Tenho o terço branco do padre. Preciso achar onde ele se encaixa.',
    t2_fech:'A porta da segunda Torre tem um encaixe em forma de terço.',
    olho5:'De noite, depois de ver os círculos, a recepção da Torre dá lugar a um elevador de um botão só. No caderno de visitas, alguém escreveu "subsolo".',
    sub_esp:'Câmara dos Espelhos: seis espelhos giratórios, um olho negro que dispara um feixe e um encaixe vazio do outro lado.',
    sub_portao:'Câmara dos Relógios: portão de ônix com três anéis, cada um com oito desenhos.',
    sub_placa:'A placa da balança diz: "O que passou iguala o que falta. Duas ampulhetas de cada lado. A mais pesada fica de fora."',
    sub_livroG:'O livro "Os Guardiões do Portão" está na aba Tesouros e diz o que guarda cada círculo do portão.',
    sub_t2:'Surgiu uma segunda Torre Ônix no lote vazio do nordeste da área residencial.',
    t2_elev:'De noite e com etanol no sangue, a recepção da segunda Torre dá lugar a um elevador de um botão só.',
    maus0:'O mausoléu da Corporação Ônix tem guarda de dia e portão trancado. Perguntar aos moradores da área rural. Um bêbado do Bar do Maluco pode saber mais.',
    maus1:'O guarda do mausoléu mora numa casinha no norte da área residencial. A chave dele abre o portão.',
    gc3:'O portão da Corporação Ônix abre de noite com as chaves do guarda.',
    mausc2:'O esqueleto gigante do mausoléu acordou com etanol no corpo e a noite lá fora. Quem fala por ele se chama "Aquele que Viu".',
    maus4:'Onde ficava o mausoléu agora há uma pirâmide de pedra negra que ninguém mais vê.',
    pi_rec:'Dentro da pirâmide há uma recepção igual à das torres. A recepcionista diz que a boca está faminta.',
    pi_rel:function(t){var m=/(\d{1,2}:\d{2})/.exec(t||'');return 'O relógio gigante da pirâmide'+(m?' marcava '+m[1]:'')+': a hora certa é usada na sala seguinte.'}
  };
  // rumores: entram com o texto original
  var RUM=function(id){return /^(rum_|rv_)/.test(id)||id==='est3'};
  var orig=lembrar;
  window.lembOk=function(id){return Object.prototype.hasOwnProperty.call(L,id)||RUM(id)};
  window.lembTxt=function(x){var v=L[x.id];return typeof v==='function'?v(x.txt):(v||x.txt)};
  // tudo continua sendo guardado (o jogo usa alguns ids por dentro); só as pistas aparecem na aba
  lembrar=function(id,quem,txt){
    var ok=window.lembOk(id),v=L[id],novo=lembNovo;
    if(v!==undefined)txt=typeof v==='function'?v(txt):v;
    orig(id,quem,txt);
    if(!ok)lembNovo=novo;
  };
})();
