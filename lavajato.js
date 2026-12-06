// ================= LAVA-JATO DA FAVELA · interior + minigame "Lavagem em etapas" =================
// Só trabalha aqui quem tem confiança do Tonho (lava-rápido da área residencial): reputação >= 3. Não precisa de galão.
// Minigame novo (diferente do lava-rápido do Tonho): cada carro passa por 3 etapas. Ensaboar e enxaguar = sequência de setas
// no tempo; encerar = parar o brilho na faixa verde com E. Erros diminuem o pagamento do carro; carro sem erro dá bônus.
(function(){
'use strict';
var ID='lavaJ',N='Seu Nilson';
var LJ={min:3,carros:4,pag:1800,bonus:600,horas:.4};
function t0(){return typeof t==='number'?t:0}
SC[ID]={w:240,x0:10,x1:230,y0:56,y1:156,sol:[[150,58,76,16],[12,44,56,16],[50,82,36,16],[170,122,40,15],[76,92,88,17]]};
ABRE[ID]=function(h){return true};
FECH[ID]='O lava-jato está fechado.';
function falaNilson(){
  if(dlg||P.dead)return;
  if(typeof lvRep==='undefined'||lvRep<LJ.min){
    return talk([[N,'Aqui eu só contrato com indicação de quem entende do ofício.']])}
  if(NT.ljDia===day())return talk([[N,'Hoje já deu, chefe. Os carros de amanhã ainda nem chegaram.']]);
  if(!NT.ljVis){NT.ljVis=1;lembrar('lavaj1',N,'O lava-jato da favela só deixa trabalhar quem o Tonho garante. Lavo 4 carros por dia, em etapas: ensaboar, enxaguar e encerar. Não preciso de galão.')}
  talk([[N,'O Tonho falou bem de você. Tenho '+LJ.carros+' carros na fila hoje.'],[N,'Ensaboar e enxaguar é na sequência das setas. Encerar é parar o brilho na faixa verde.'],[N,'Cada carro rende '+fm(LJ.pag)+'. Sem errar nada, tem '+fm(LJ.bonus)+' de bônus.']],function(){lavaIniciar()});
}
OBS[ID]=[
 {x:188,y:78,my:-30,r:28,f:falaNilson},
 {x:120,y:118,my:-26,r:30,f:function(){if(!dlg)falaNilson()}},
 {x:40,y:64,my:-20,r:24,f:function(){if(!dlg)say('Prateleira de shampoo automotivo, cera e pano. Metade dos potes está vazia.',4)}},
 {x:68,y:106,my:-20,r:24,f:function(){if(!dlg)say('A mangueira enrolada pinga o dia inteiro.',3.5)}},
 {x:190,y:142,my:-20,r:22,f:function(){if(!dlg)say('Baldes, esponjas e um rodo que já viu dias melhores.',3.5)}},
 {x:128,y:160,f:function(){var p=FAVDBG.portas().lava;go('favela',p[0],p[1]+4)}}
];
(function(){var p=FAVDBG.portas().lava;for(var i=0;i<OBS.favela.length;i++){var o=OBS.favela[i];if(o.x===p[0]&&o.y===p[1]){o.f=function(){entrar(ID,128,148)};break}}})();
{var goO=go;go=function(s,x,y){var r=goO.apply(this,arguments);if(s===ID&&prim(ID))say('Lava-jato: piso molhado, cheiro de sabão e água batendo no ralo. A tinta azul chorou em todas as paredes.',5);return r}}
// ---------- desenho do galpão ----------
function al(c,a,x,y,w,h){g.globalAlpha=a;R(c,x,y,w,h);g.globalAlpha=1}
function drawLavaJ(){
  var T=t0();
  // piso: concreto cinza molhado em placas, ralo ao centro
  for(var y=56;y<176;y+=16)for(var x=0;x<240;x+=16)R(((x+y)/16)%2?'#7e8690':'#767e88',x,y,16,16);
  for(var yy=56;yy<176;yy+=16)R('#5e666e',0,yy,240,1);for(var xx=0;xx<240;xx+=16)R('#5e666e',xx,56,1,120);
  al('#a8c0d4',.22,70,100,100,40);al('#a8c0d4',.16,76,104,88,32);al('#a8c0d4',.12,22,130,40,16);al('#a8c0d4',.14,176,70,38,10);
  R('#3a4046',96,112,48,3);R('#2a2e32',98,113,44,1);for(var d=0;d<8;d++)R('#4a525a',100+d*5,113,1,1); // canaleta/ralo
  // parede de fundo: azul desbotado, infiltração do teto e umidade na base
  R('#6f93b8',0,0,240,52);R('#86a6c6',0,0,240,4);R('#5f84ab',0,38,240,14);
  for(var i=0;i<[[12,24,3],[44,16,2],[88,28,3],[122,12,2],[164,26,3],[206,18,3]].length;i++){var q=[[12,24,3],[44,16,2],[88,28,3],[122,12,2],[164,26,3],[206,18,3]][i];al('#2e4a6a',.14,q[0]-1,0,q[2]+2,q[1]);al('#2e4a6a',.22,q[0],0,q[2],q[1])}
  al('#2e4a6a',.12,78,0,30,8);al('#2e4a6a',.10,196,0,28,7);
  al('#304d6e',.22,0,42,240,10);al('#304d6e',.14,0,38,240,4);al('#cfd8de',.10,30,50,16,1);al('#cfd8de',.10,150,50,22,1);
  R('#cfc8b4',104,14,18,12);R('#a89f88',103,26,20,1);R('#e0dac8',105,15,14,1);R('#8a6a50',109,18,3,2); // reboco aparecendo
  R('#3d5f8a',0,52,240,4);R('#5a7fae',0,52,240,1);
  // letreiro na parede
  R('#14181c',70,6,100,20);R('#3d5f8a',71,7,98,18);R('#5a7fae',71,7,98,1);R('#2c4768',71,24,98,1);
  g.textAlign='center';g.font='8px Pixelify Sans,monospace';g.fillStyle='#e4ecf4';g.fillText('LAVA-JATO',120,17,86);g.font='5px Pixelify Sans,monospace';g.fillStyle='#b8d0e8';g.fillText('LAVAGEM COMPLETA',120,23,86);g.textAlign='left';
  // prateleira (esquerda)
  R('#00000030',12,59,56,3);R('#5a4a38',12,44,56,16);R('#7a6850',12,44,56,2);R('#3a3024',12,56,56,2);
  for(var s=0;s<5;s++){R(['#2a62a8','#c8322a','#e8c14a','#3a8a4a','#e8e8e0'][s],16+s*10,47,6,9);R('#f0f0e8',17+s*10,49,4,2)}
  // mangueira enrolada e carretel (esquerda, meio)
  R('#00000030',50,98,36,3);R('#6a4a34',50,80,36,18);R('#2a2a2e',54,84,28,10);R('#3a8a4a',56,85,24,8);R('#2a5a30',58,87,20,4);R('#c8c8c0',66,88,4,2);
  R('#9ac8f0',86,92,1,5);if(Math.floor(T*2)%2)R('#9ac8f0',86,97,1,2);
  // balcão do Seu Nilson (direita)
  R('#00000038',150,74,76,3);R('#4a4a52',150,58,76,16);R('#8a8e96',150,58,76,4);R('#aab0b8',150,58,76,1);R('#3a5a8a',150,66,76,8);R('#5a7fae',150,66,76,1);
  R('#c8301f',160,54,3,6);R('#f0f0e8',160,53,3,1);R('#3a3a42',196,52,16,9);R('#6a6e76',196,52,16,2);R('#c8c040',200,55,4,2);
  person(188,60,{h:'#5a4a38',s:'#8a5a3a',b:'#2a62a8',l:'#2a2a38',fixo:1},Math.floor(T*1.2)%2,false);
  // baldes e rodo (direita, baixo)
  R('#00000030',170,136,40,3);R('#c8301f',172,124,10,12);R('#e85a44',172,124,10,2);R('#2a62a8',186,126,10,10);R('#5a8ae0',186,126,10,2);R('#e8c14a',200,128,8,8);R('#c89a20',200,128,8,2);R('#8a6a3a',206,112,1,22);R('#2a2a2e',203,110,8,2);
  // carro no box, esperando (cena; o minigame desenha a sua versão)
  if(typeof ecInstala==='function'){ecInstala();ecDep(110,function(){carroLav(120,92,'#7a8a3a',0,0,0)})}else carroLav(120,92,'#7a8a3a',0,0,0);
  // luminárias e escuridão leve à noite
  R('#1a1a1e',60,0,1,6);R('#e8f0f0',57,6,7,2);R('#1a1a1e',180,0,1,6);R('#e8f0f0',177,6,7,2);
  if(typeof luzJ==='function'){luzJ(60,38,56,.14,.9,'220,236,255');luzJ(180,38,56,.14,.9,'220,236,255');luzJ(120,100,80,.10,.6,'220,236,255')}
  var nk=1-(typeof daylight==='function'?daylight():1);
  g.globalAlpha=.03+.10*nk;R('#080c12',0,0,240,176);g.globalAlpha=1;
  R('#3a3228',112,160,32,16);R('#5a4a38',108,164,40,8);R('#8a7a5a',116,166,24,3);
}
// carro de lado: sujo (0..1), espuma (0..1), brilho (0..1)
function carroLav(cx,cy,col,sujo,espuma,brilho){
  R('#00000040',cx-50,cy+16,100,4);
  R(col,cx-48,cy-2,96,16);R(col,cx-26,cy-16,54,15);
  R('#00000030',cx-48,cy+11,96,3);R('#ffffff30',cx-48,cy-2,96,2);
  R('#9ac0d8',cx-22,cy-13,22,10);R('#9ac0d8',cx+3,cy-13,22,10);R('#e4f0f8',cx-20,cy-12,4,3);R('#e4f0f8',cx+5,cy-12,4,3);R('#00000030',cx+1,cy-14,2,13);
  R('#e8c14a',cx+44,cy+1,4,4);R('#c8301f',cx-48,cy+1,3,4);R('#2a2a30',cx-48,cy+9,96,3);
  R('#00000030',cx-6,cy+2,1,10);R('#d8d0c0',cx-10,cy+3,3,1);R('#d8d0c0',cx+10,cy+3,3,1);
  for(var w=0;w<2;w++){var wx=w?cx+22:cx-38;R('#16161a',wx,cy+9,16,10);R('#16161a',wx+2,cy+8,12,12);R('#8a8a90',wx+5,cy+11,6,6);R('#c8c8d0',wx+7,cy+13,2,2)}
  if(sujo>0){ // lama em manchas escalonadas, mais pesada embaixo
    al('#6a4a2a',.55*sujo,cx-48,cy+6,96,8);al('#6a4a2a',.40*sujo,cx-44,cy-2,24,8);al('#6a4a2a',.40*sujo,cx+8,cy-1,30,7);al('#6a4a2a',.35*sujo,cx-24,cy-14,50,6);al('#8a7a5a',.30*sujo,cx-14,cy-8,10,14)}
  if(espuma>0){
    var fx=[[-44,-2,12,6],[-30,-12,14,8],[-12,-16,18,7],[8,-14,16,8],[26,-6,14,8],[36,2,12,8],[-24,4,16,8],[0,2,14,8],[-40,8,10,6],[18,6,12,6]];
    for(var i=0;i<fx.length;i++){var f=fx[i];al('#f4f8ff',.9*espuma,cx+f[0],cy+f[1],f[2],f[3]);al('#ffffff',.9*espuma,cx+f[0]+2,cy+f[1]-1,f[2]-4,2);al('#c8dcf0',.8*espuma,cx+f[0],cy+f[1]+f[3]-2,f[2],2)}
  }
  if(brilho>0){var gl=[[-36,-1],[-8,-13],[18,-2],[40,2],[-20,6]];for(var j=0;j<gl.length;j++){if(((j*.37+t0()*2)%1)<.5*brilho+.15){R('#ffffff',cx+gl[j][0],cy+gl[j][1],3,1);R('#ffffff',cx+gl[j][0]+1,cy+gl[j][1]-1,1,3)}}}
}
// ---------- tempo passando ----------
function gasta(h){var seg=Math.round(h*PERIOD/12);for(var i=0;i<seg;i++){P.L=Math.max(0,P.L-PACE.L*(typeof suave==='function'?suave():1));P.F=Math.max(0,P.F-(P.L<=0?PACE.F0:P.L>35?PACE.Fn:PACE.Fh));clock+=1}}
// ---------- minigame ----------
var CORES=['#8a3a2a','#b8b0a0','#6a7a5a','#8a8e96','#c8a870','#3a5a7a','#a8a090','#7a6a3a','#9a4a32','#d8d0b8'];
var DIR=[['ArrowLeft','a','l','◀'],['ArrowRight','d','r','▶'],['ArrowUp','w','u','▲'],['ArrowDown','s','d','▼']];
var ETAPAS=['Ensaboar','Enxaguar','Encerar'];
window.lavaIniciar=function(){
  if(P.dead||mg.on)return;
  NT.ljDia=day();
  mg={on:true,ext:true,tipo:'lavaJ',st:'task',t:0,pv:{}};
  mg.c={fase:'intro',t:0,car:0,N:LJ.carros,ganho:0,limpos:0,perf:0,fx:[],msg:'',mt:0,erros:0,cor:CORES[Math.floor(Math.random()*CORES.length)],sujo:1,espuma:0,brilho:0};
  mt=0;$('msg').textContent='';keys.ArrowLeft=keys.ArrowRight=keys.ArrowUp=keys.ArrowDown=false;
};
function novoCarro(c){
  c.cor=CORES[Math.floor(Math.random()*CORES.length)];c.sujo=1;c.espuma=0;c.brilho=0;c.erros=0;c.etapa=0;comeca(c);
}
function comeca(c){
  c.fase='etapa';c.t=0;
  if(c.etapa<2){
    var n=4+Math.min(3,c.car)+c.etapa;c.seq=[];for(var i=0;i<n;i++)c.seq.push(Math.floor(Math.random()*4));
    c.i=0;c.tl=n*(c.etapa?1.0:1.25)+1.5;c.tmax=c.tl;
  }else{c.tm=0;c.zona=.2-Math.min(.06,c.car*.015);c.zx=.2+Math.random()*(.6-c.zona);c.tl=8;c.tmax=8;c.tent=0}
}
function fimEtapa(c){
  if(c.etapa===0){c.sujo=.45;c.espuma=1}else if(c.etapa===1){c.sujo=.12;c.espuma=0}else{c.sujo=0;c.brilho=1}
  if(c.etapa<2){c.etapa++;comeca(c)}else fimCarro(c);
}
function fimCarro(c){
  var q=Math.max(.3,1-c.erros*.12),p=Math.round(LJ.pag*q),perf=c.erros===0;
  if(perf){p+=LJ.bonus;c.perf++}
  c.ganho+=p;c.limpos++;c.fase='res';c.t=0;c.res={p:p,perf:perf,erros:c.erros};
  for(var i=0;i<14;i++)c.fx.push({x:120+(Math.random()-.5)*80,y:80+(Math.random()-.5)*20,vx:(Math.random()-.5)*40,vy:-20-Math.random()*30,l:.7,col:'#fff6c0'});
  gasta(LJ.horas);
}
function fimTudo(){
  var c=mg.c,g0=c.ganho;
  money+=g0;NT.ljTot=(NT.ljTot||0)+c.limpos;
  mg={on:false};mgLimpa();
  say('Lavei '+c.limpos+' carros e recebi '+fm(g0)+(c.perf?' ('+c.perf+' sem erro nenhum)':'')+'. Amanhã tem mais.',6);
}
function lAct(){
  var c=mg.c;if(!c)return;
  if(c.fase==='intro'){if(c.t>.5){c.car=0;novoCarro(c)}return}
  if(c.fase==='etapa'&&c.etapa===2){
    var d=Math.abs(c.tm-(c.zx+c.zona/2));
    if(d<=c.zona/2){c.fx.push({x:120,y:84,vx:0,vy:-30,l:.5,col:'#fff'});fimEtapa(c)}
    else{c.erros++;c.tent++;c.msg='Fora da faixa!';c.mt=.8;c.sh=.25}
    return;
  }
  if(c.fase==='res'){if(c.t>.6){c.car++;if(c.car>=c.N){c.fase='fim';c.t=0}else novoCarro(c)}return}
  if(c.fase==='fim'){if(c.t>.6)fimTudo()}
}
function lStep(dt){
  var c=mg.c;if(!c)return;mg.t+=dt;c.t+=dt;if(c.mt>0)c.mt-=dt;if(c.sh>0)c.sh-=dt;
  c.fx.forEach(function(p){p.l-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=50*dt});c.fx=c.fx.filter(function(p){return p.l>0});
  var K=keys,Tc=touch,cur=[];
  for(var d=0;d<4;d++)cur.push(!!(K[DIR[d][0]]||K[DIR[d][1]]||Tc[DIR[d][2]]));
  var pv=mg.pv.dir||[false,false,false,false];mg.pv.dir=cur;
  if(c.fase!=='etapa')return;
  c.tl-=dt;
  if(c.etapa<2){
    for(var k=0;k<4;k++)if(cur[k]&&!pv[k]){
      if(k===c.seq[c.i]){c.i++;c.fx.push({x:100+Math.random()*40,y:82,vx:(Math.random()-.5)*30,vy:-25,l:.5,col:c.etapa?'#bfe0f0':'#ffffff'});if(c.i>=c.seq.length){fimEtapa(c);return}}
      else{c.erros++;c.tl-=.5;c.msg='Seta errada!';c.mt=.7;c.sh=.2}
    }
    if(c.tl<=0){c.erros+=2;c.msg='Demorou! Passou mal.';c.mt=1;fimEtapa(c)}
  }else{
    // brilho vai e volta pela barra; fica mais rápido a cada carro
    var v=.55+.1*c.car;c.tm=.5+.5*Math.sin(c.t*v*Math.PI*2*1.1-Math.PI/2);
    if(c.tl<=0){c.erros+=2;c.msg='Deixou sem encerar direito.';c.mt=1;fimEtapa(c)}
  }
}
function lDraw(){
  var c=mg.c;g.setTransform(1,0,0,1,0,0);VX0=-4;VX1=246;VY0=-4;VY1=180;
  R('#1c2430',-4,0,248,180);R('#2c3a4c',-4,0,248,78);R('#3d5f8a',-4,76,248,2);R('#566270',-4,78,248,100);
  for(var x=-4;x<246;x+=24)R('#4a5460',x,78,1,100);for(var y=94;y<178;y+=24)R('#4a5460',-4,y,248,1);
  al('#a8c0d4',.2,20,150,200,16);
  var ox=c.sh>0?(Math.round(Math.sin(mg.t*60))):0;
  carroLav(120+ox,92,c.cor,c.sujo,c.espuma,c.brilho);
  c.fx.forEach(function(p){R(p.col,Math.round(p.x),Math.round(p.y),2,2)});
  mgTx('Lava-jato · carro '+Math.min(c.car+1,c.N)+'/'+c.N,6,10,'#e8c14a','left',7);
  mgTx(fm(c.ganho),234,10,'#9ac8a0','right',7);
  if(c.fase==='intro'){
    R('#06050a',26,30,188,96);R('#3d5f8a',27,31,186,94);R('#10223a',28,32,184,92);
    mgTx('Lavagem em etapas',120,46,'#e8c14a','center',9);
    mgTx('Ensaboar e enxaguar: aperte as setas na ordem.',120,62,'#e8e0d0','center',6);
    mgTx('Encerar: E quando o brilho estiver na faixa verde.',120,72,'#e8e0d0','center',6);
    mgTx('Erro = menos dinheiro. Carro perfeito = bônus.',120,82,'#e8e0d0','center',6);
    mgTx(LJ.carros+' carros · '+fm(LJ.pag)+' cada · bônus '+fm(LJ.bonus),120,98,'#9ac0a0','center',6);
    if(Math.floor(t0()*2)%2)mgTx('E para começar',120,114,'#e8e0d0','center',7);
    return;
  }
  if(c.fase==='etapa'){
    mgTx(ETAPAS[c.etapa]+' · erros '+c.erros,120,30,'#e8e0d0','center',8);
    R('#06050a',20,36,200,5);R(c.tl<2?'#c8423a':'#4a8ae0',21,37,Math.max(0,198*c.tl/c.tmax),3);
    if(c.etapa<2){
      var n=c.seq.length,w=18,x0=120-n*w/2;
      for(var i=0;i<n;i++){var done=i<c.i,cur=i===c.i;
        R('#06050a',x0+i*w,128,w-2,18);R(done?'#2f7a4a':cur?'#e8c14a':'#2a3a4a',x0+i*w+1,129,w-4,16);
        mgTx(DIR[c.seq[i]][3],x0+i*w+(w-2)/2,141,done?'#d8f0d8':cur?'#14110e':'#9ab0c8','center',9)}
    }else{
      R('#06050a',30,132,180,14);R('#2a3a4a',31,133,178,12);
      R('#2f7a4a',31+178*c.zx,133,178*c.zona,12);R('#4aaa6a',31+178*c.zx,133,178*c.zona,2);
      var mx=31+176*c.tm;R('#fff6c0',mx,131,3,16);R('#ffffff',mx+1,131,1,16);
      mgTx('E',120,160,'#e8e0d0','center',8);
    }
    if(c.mt>0)mgTx(c.msg,120,122,'#ffb0a0','center',7);
  }
  if(c.fase==='res'){
    R('#06050a',46,34,148,40);R(c.res.perf?'#2f7a4a':'#3d5f8a',47,35,146,38);R('#10223a',48,36,144,36);
    mgTx(c.res.perf?'Carro perfeito!':'Carro limpo.',120,50,c.res.perf?'#c8f0c8':'#e8e0d0','center',8);
    mgTx('+'+fm(c.res.p)+(c.res.erros?' · '+c.res.erros+' erro(s)':''),120,62,'#e8c14a','center',7);
    if(Math.floor(t0()*2)%2)mgTx('E: '+(c.car+1>=c.N?'receber':'próximo carro'),120,148,'#e8e0d0','center',7);
  }
  if(c.fase==='fim'){
    R('#06050a',36,40,168,60);R('#3d5f8a',37,41,166,58);R('#10223a',38,42,164,56);
    mgTx('Fila acabou',120,56,'#e8c14a','center',9);
    mgTx(c.limpos+' carros · '+fm(c.ganho),120,72,'#e8e0d0','center',8);
    mgTx(c.perf+' sem erro',120,84,'#9ac8a0','center',7);
    if(Math.floor(t0()*2)%2)mgTx('E para receber',120,148,'#e8e0d0','center',7);
  }
}
if(window.MINI)MINI.jogos.lavaJ={act:lAct,step:lStep,draw:lDraw};
window.SUBDRAW=window.SUBDRAW||{};window.SUBDRAW[ID]=drawLavaJ;
})();
