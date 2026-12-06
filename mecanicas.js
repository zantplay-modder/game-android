// MECÂNICAS compartilhadas entre áreas: honra/punição, acidente, relacionamentos, posto e direção, viagem
// ---------- Viagem de carro entre o centro (fim da Rua 1) e a área residencial ----------
const VIAJ={frac:.15,hor:10}; // viagem de carro: a ida custa 15% da passagem de ônibus em gasolina (ida e volta = 50% de uma só ida de ônibus), em qualquer área
// litros gastos numa viagem entre o centro e a área (a área é a que não é o centro); mínimo no tanque = ida e volta
const viajArea=dest=>dest==='city'?sc:dest;
const viajGasta=dest=>{const d=BUSD.filter(b=>b.sc===viajArea(dest))[0];return Math.max(.1,Math.round((d?d.p:1200)*VIAJ.frac/GAS.preco*10)/10)};
const viajMin=dest=>Math.round(viajGasta(dest)*2*10)/10;
const EST={dur:7,fade:1};
var est=null,viajCd=0,viajDest='resid';
function viajarCheck(dt){
  viajCd=Math.max(0,viajCd-dt);
  if(est||ui||bagOpen||dlg||P.dead||anim||viajCd>0)return;
  let dest=null;
  if(sc==='city'&&P.x>=698&&P.y>=72&&P.y<130)dest='resid';
  else if(sc==='city'&&P.x>=698&&P.y>=252&&P.y<302)dest='rural'; // ponta leste da Rua 2 (uma rua abaixo da área residencial): estrada para o campo
  else if(sc==='city'&&P.x<=-606&&P.y>=630&&P.y<670)dest='favela'; // ponta oeste da Rua 4, perto do jogo do bicho: estrada para a favela
  else if(sc==='resid'&&P.x<=14&&P.y>=312&&P.y<352)dest='city';
  else if(sc==='resid'&&P.x<=14&&P.y>=686&&P.y<726)dest='rural'; // trecho oeste da rua de baixo: estrada para o campo
  else if(sc==='rural'&&window.RURW&&P.x>=window.RURW-14&&P.y>=400&&P.y<440)dest='resid'; // ponta leste da rua de baixo da área rural: leva à área residencial (ida e volta)
  else if(sc==='rural'&&P.x<=14&&P.y>=150&&P.y<190)dest='city'; // ponta oeste da rua de cima da roça: volta para a Rua 2 do centro
  else if(sc==='favela'&&window.FAVW&&P.x>=window.FAVW-14&&P.y>=652&&P.y<692)dest='city'; // ponta leste da rua de baixo da favela: volta para a Rua 4 do centro
  else if(sc==='resid'&&P.x>=RW-14&&P.y>=312&&P.y<352)dest='favela'; // ponta leste da avenida do meio: estrada para a favela
  else if(sc==='rural'&&P.x<=14&&P.y>=400&&P.y<440)dest='favela'; // ponta oeste da rua de baixo da roça: estrada para a favela
  else if(sc==='favela'&&P.x<=14&&P.y>=392&&P.y<432)dest='resid'; // ponte da rua do meio: volta para a área residencial
  else if(sc==='favela'&&window.FAVW&&P.x>=window.FAVW-14&&P.y>=392&&P.y<432)dest='rural'; // ponta leste da rua do meio: vai para a roça // ponta leste da rua de cima: leva ao centro
  if(!dest)return;
  viajCd=4;
  const back=()=>{P.x+=(sc==='city'&&(dest==='resid'||dest==='rural'))||(sc==='rural'&&dest==='resid')||(sc==='resid'&&dest==='favela')||(sc==='favela'&&P.x>600)?-16:16;if(dirigindo){carro.x=P.x;carro.y=P.y}};
  if(!dirigindo){
    back();
    return say(dest==='favela'?'Esse é o caminho da favela. Longe demais para ir a pé: dá para ir com o meu carro ou de ônibus.':dest==='resid'?'Esse é o caminho da área residencial. Longe demais para ir a pé: dá para ir com o meu carro ou de ônibus.':dest==='rural'?'Esse é o caminho da área rural. Longe demais para ir a pé: dá para ir com o meu carro ou de ônibus.':'Esse é o caminho de volta para o centro. Longe demais para ir a pé: dá para ir de carro ou de ônibus.',7);
  }
  back();
  if(carro.gas<viajMin(dest))return say('Preciso de pelo menos '+fL(viajMin(dest))+' L no tanque para ir e voltar. Tenho '+fL(carro.gas)+' L.',6);
  viajDest=dest;abrirViaj();
}
function abrirViaj(){bagMode='viaj';bagOpen=true;$('bag').hidden=false;$('mm').hidden=true;ui=true;renderViaj()}
function renderViaj(){
  $('bag').innerHTML='<div class="it"><b>Estrada</b><span>'+(viajDest==='favela'?'Viajar para a favela?':viajDest==='resid'?'Viajar para a área residencial?':viajDest==='rural'?'Viajar para a área rural?':'Voltar para o centro?')+' A viagem gasta '+fL(viajGasta(viajDest))+' L (tanque: '+fL(carro.gas)+' L).</span></div><div class="it"><button class="b" data-j="viaj">Viajar</button><button class="b" data-x="1">Ficar</button></div>';
}
function viajarIr(){
  if(carro.gas<viajMin(viajDest))return;
  toggleBag();
  carro.gas=Math.max(0,carro.gas-viajGasta(viajDest));
  keys.ArrowLeft=keys.ArrowRight=keys.ArrowUp=keys.ArrowDown=false;
  if(viajDest==='rural')window.ruralVolta=sc==='resid'?'resid':'city';
  est={t:0,dir:viajDest==='favela'?(sc==='resid'?1:-1):sc==='favela'?(viajDest==='resid'?-1:1):viajDest==='resid'?1:viajDest==='rural'?-1:(sc==='rural'?1:-1),dest:viajDest,orig:sc,esp:(viajDest==='rural'&&sc==='city')||(viajDest==='city'&&sc==='rural')};
  say(viajDest==='favela'?'Pegando a estrada para a favela...':viajDest==='resid'?'Pegando a estrada para a área residencial...':viajDest==='rural'?'Pegando a estrada para o campo...':'Pegando a estrada de volta para o centro...',6);
}
// ao chegar na roça sem nunca ter falado com a mãe (NT.mae.v), o jogador lembra dela; a mãe mora na fazenda do ponto de ônibus
function maeAviso(modo){
  if(NT.mae&&NT.mae.v)return;
  talk([['Você','Minha mãe ainda vive aqui, foi onde eu cresci. '+(modo==='onibus'?'Ela mora nessa casa aqui na frente.':'Ela mora em uma fazenda próxima ao ponto de ônibus.')]]);
}
function stepEst(dt){
  est.t+=dt;
  if(est.t<(est.dur||EST.dur))return;
  if(est.veh==='bus')return chegouOnibus();
  if(est.fim){const f=est.fim;est=null;viajCd=5;return f()} // viagem rápida entre casas (aluguel.js): chegada própria
  const d=est.dest,o=est.orig;est=null;clock+=VIAJ.hor;
  const ch=d==='favela'?(o==='resid'?[40,412,0]:o==='city'?[window.FAVW-40,672,Math.PI]:[window.FAVW-40,412,Math.PI]):d==='city'?(o==='rural'?[690,277,Math.PI]:o==='favela'?[-590,650,0]:[690,100,Math.PI]):o==='favela'?(d==='resid'?[RW-40,332,Math.PI]:[40,420,0]):d==='resid'?(o==='rural'?[40,706,0]:[40,332,0]):d==='rural'?(o==='city'?[40,170,0]:[window.RURW-40,o==='resid'?420:170,Math.PI]):[690,100,Math.PI]; // chegada: x, y e para onde o carro aponta
  go(d,ch[0],ch[1]);
  carro.loc='rua';carro.reg=d;carro.o='h';carro.f=1;carro.a=ch[2];carro.x=P.x;carro.y=P.y;viajCd=5;
  if(d==='rural')maeAviso('carro');
  say(d==='favela'?'Cheguei à favela. O carro está comigo.':d==='resid'?'Cheguei à área residencial. O carro está comigo.':d==='rural'?'Cheguei à área rural. O carro está comigo.':'Voltei ao centro. O carro está comigo.',5);
}
// cenário da estrada do campo: a cidade (prédios, calçada, lojas) vai ficando para trás e entra a natureza (colinas, gramado e árvores da cena base)
// indo para o campo (dr<0) a cidade fica para trás à direita; voltando (dr>0) ela vai surgindo à direita
function estCampo(dr,tt,dk,fase){
  const hh=(k,m)=>(((k*2654435761+m*40503)>>>0)%1000)/1000;
  const noite=dk>.5,camada=(L,f,ue,perto)=>{
    const fX=f*dr*150*tt,k0=Math.floor((fX-120-L)/L),k1=Math.ceil((fX+120)/L);
    for(let k=k0;k<=k1;k++){
      const u=k*L,sx=Math.round(120+u-fX),cidade=u+L/2>ue,h=hh(k,1);
      if(!perto){
        if(fase===1&&cidade){
          const alt=26+Math.round(h*22),top=74-alt,pal=['#5a5560','#6a5048','#4a5a6a','#7a6a58','#585a70'],c=pal[Math.floor(h*5)%5];
          R('#6e6e74',sx,74,L,4);R(c,sx+1,top,L-3,alt);R('#00000030',sx+L-5,top,2,alt);R('#ffffff22',sx+1,top,L-3,2);R('#2a2d33',sx,top-1,L-1,1);
          for(let j=0,wy=top+5;wy<70;wy+=7,j++)for(let i=0,wx=sx+4;wx<sx+L-8;wx+=7,i++){const lit=dk>.35&&hh(k,j*13+i*5+3)>.5;R(lit?'#e8c14a':(dk>.35?'#1a2230':'#34495a'),wx,wy,3,4)}
        }
      }else{
        if(fase===1&&cidade){
          R('#6e6e74',sx,116,L,5);R('#8a8a90',sx,116,L,1);
          const top=122+Math.round(h*6),c=['#6a3a38','#3a5a6a','#6a5a38','#4a4a5a'][Math.floor(h*4)%4];
          R('#6e6e74',sx,121,L,top-121);R(c,sx+1,top,L-3,176-top);R('#00000030',sx+1,top,L-3,2);
          for(let i=0;i<(L-3);i+=6)R(i%12?'#e8e0d0':'#b8323e',sx+1+i,top+2,6,4); // toldo listrado
          R('#7aa8c0',sx+5,top+9,12,12);R('#a8cce0',sx+5,top+9,12,2);R('#1b1d26',sx+22,top+9,9,22);
          if(k%2===0){R('#2a2d33',sx+L-8,104,2,12);R(dk>.3?'#ffe9a0':'#e8c14a',sx+L-10,102,6,2)}
        }else if(!cidade&&fase===0){
          R(noite?'#4a4338':'#8a7a5c',sx,116,L,3);R(noite?'#3a342c':'#6e6048',sx,119,L,1); // acostamento de terra batida
          R(noite?'#142a1c':'#3f6e34',sx,120,L,6);R(noite?'#18301f':'#4a7a3a',sx,126,L,6);   // gramado em faixas, escurecendo para a borda
          for(let i=0;i<3;i++){const tx=sx+Math.round(hh(k,20+i)*(L-4)),ty=130+Math.round(hh(k,30+i)*38);R(noite?'#14301c':'#2f5a2a',tx,ty,1,3);R(noite?'#14301c':'#2f5a2a',tx+2,ty+1,1,2);R(noite?'#2a4a30':'#5a8a48',tx+1,ty-1,1,2)}
        }else if(!cidade&&fase===1){
          if(h>.45){const bx=sx+6+Math.round(hh(k,4)*(L-22)),by=134+Math.round(hh(k,5)*24);R('#00000025',bx,by+9,14,3);R('#2f5a2a',bx+1,by+2,12,8);R('#3f7a34',bx+3,by,8,8);R('#5a9a46',bx+4,by+1,3,2)} // arbusto
          if(hh(k,6)>.7)R('#e8d84a',sx+Math.round(hh(k,7)*(L-4)),150+Math.round(hh(k,8)*20),2,2); // florzinha
        }
      }
    }
  };
  camada(40,.5,dr<0?-195:330,false);
  camada(44,1,dr<0?-270:540,true);
}
function drawEst(){
  const dl=daylight(),dk=1-dl,tt=est.t,dr=est.dir;
  g.setTransform(1,0,0,1,0,0);VX0=-4;VX1=246;VY0=-4;VY1=180;
  if(est.esp){g.translate(240,0);g.scale(-1,1)} // roça a leste do centro: a mesma estrada, espelhada
  const wr=(x,m)=>((x%m)+m)%m;
  // céu e colinas distantes
  g.fillStyle=skyColor(dl);g.fillRect(0,0,240,44);
  for(let x=0;x<240;x+=2){const h=10+Math.round(Math.sin((x+wr(-tt*6*dr,240))*.045)*5+Math.sin((x+wr(-tt*6*dr,240))*.11)*2);R(dk>.5?'#16222a':'#4a6a5a',x,44-h,2,h)}
  // gramado de fundo e fileiras de árvores (parallax)
  R(dk>.5?'#1a3022':'#4a7a46',0,44,240,34);R(dk>.5?'#223c2a':'#5a8a52',0,76,240,2);
  const fila=(y,r,sp,gap,sd)=>{const off=wr(tt*sp*dr,gap*40);for(let i=-2;i<240/gap+3;i++){const hs=((i*2654435761+sd*40503)>>>0)%1000/1000;const x=Math.round(i*gap+hs*gap*.6-off%gap-(Math.floor(off/gap)%1)*0);const xx=wr(i*gap+hs*gap*.6-off,gap*40)-gap*2;if(xx<-20||xx>260)continue;rarv(Math.round(xx),y+Math.round((hs-.5)*5),r+(hs>.6?1:0))}};
  fila(56,6,28,22,1);fila(72,8,46,30,2);
  // estrada reta
  R('#3a3c44',0,78,240,38);R('#44464e',0,78,240,2);R('#2e3038',0,114,240,2);
  R('#cfc8a8',0,80,240,1);R('#cfc8a8',0,113,240,1);
  const off=wr(tt*150*dr,24);
  for(let x=-24;x<264;x+=24)R('#e8c14a',Math.round(x-off),96,12,2);
  for(let i=0;i<8;i++)R('#4a4c54',wr(i*47-tt*150*dr,260)-10,84+((i*13)%24),6,1);
  // gramado da frente e árvores maiores
  R(dk>.5?'#1a3022':'#4a7a46',0,116,240,60);R(dk>.5?'#223c2a':'#5a8a52',0,116,240,2);
  const campo=est.dest==='rural'||est.orig==='rural';
  if(campo)estCampo(dr,tt,dk,0);
  fila(140,10,90,38,3);fila(170,12,130,46,4);
  if(campo)estCampo(dr,tt,dk,1);
  // o veículo (carro ou ônibus), balançando de leve, com poeira atrás
  const bus=est.veh==='bus',hw=bus?33:12;
  const cx=120,cy=(bus?93:97)+Math.round(Math.sin(tt*(bus?11:14))*(bus?.5:.6)+(est.sway?Math.sin(tt*1.7)*8+Math.sin(tt*3.3)*3:0));
  for(let i=0;i<5;i++){const u=((tt*2+i/5)%1);g.globalAlpha=(1-u)*.5;R('#b8b09a',Math.round(cx-dr*(hw+4+u*26)),cy+(bus?9:4)-Math.round(u*5),3+Math.round(u*4),2+Math.round(u*3))}g.globalAlpha=1;
  if(bus){desenhaOnibus(cx,cy,dr)}
  else{R('#00000040',cx-12,cy+7,24,3);drawCarro(cx,cy,dr>0?0:Math.PI,'h',1)}
  if(dk>.3){g.globalAlpha=.3*dk;R('#ffe9a0',cx+(dr>0?hw:-(hw+40)),cy-4,40,8);g.globalAlpha=.18*dk;R('#ffe9a0',cx+(dr>0?hw:-(hw+60)),cy-8,60,16);g.globalAlpha=1}
  if(dk>0){g.globalAlpha=.55*dk;R('#0a0c1a',0,0,240,176);g.globalAlpha=1}
  // faixas pretas de cinema e fade
  R('#000',0,0,240,10);R('#000',0,166,240,10);
  const f=Math.min(1,tt/EST.fade,((est.dur||EST.dur)-tt)/EST.fade);
  if(f<1){g.globalAlpha=1-Math.max(0,f);R('#000',0,0,240,176);g.globalAlpha=1}
}
// placas da estrada: fim da Rua 1 no centro e ponta esquerda da rua principal na área residencial
function drawSinalEstrada(){
  const placa=(x,y,txt)=>{
    if(x>VX1+4||x+64<VX0-4||y>VY1||y+24<VY0)return;
    R('#00000040',x+2,y+22,60,3);R('#3a3a42',x+30,y+12,3,12);
    R('#e8e0d0',x,y,64,13);R('#1f5a3a',x+1,y+1,62,11);R('#cfe8d0',x+1,y+1,62,1);
    g.font='9px Pixelify Sans,monospace';g.fillStyle='#f4f8ee';g.fillText(txt,x+4,y+10,56);
  };
  if(sc==='city'){placa(570,131,'RESIDENCIAL ›');placa(570,233,'RURAL ›');placa(-600,681,'‹ FAVELA')}
  else if(sc==='rural'){placa(window.RURW-80,444,'RESIDENCIAL ›');placa(14,194,'‹ CENTRO');placa(14,444,'‹ FAVELA')}
  else if(sc==='favela'){placa(window.FAVW-80,696,'CENTRO ›')}
  else if(sc==='resid'){placa(14,292,'‹ CENTRO');placa(14,666,'‹ RURAL');placa(RW-80,292,'FAVELA ›')}
}
ovr('city',420,320,26,14,332,()=>{R('#2a2d33',432,324,2,8);R('#e8c14a',422,322,22,7);R('#1b1d26',423,323,20,5);g.font='6px Pixelify Sans,monospace';g.fillStyle='#e8c14a';g.fillText('CANTEIRO',424,328,18)});
ovr('city',603,320,22,24,342,()=>{R('#2a2d33',609,326,2,16);R('#2a2d33',617,326,2,16);R('#e8c14a',605,322,18,10);R('#1b1d26',606,323,16,8);g.font='7px Pixelify Sans,monospace';g.fillStyle='#e8c14a';g.fillText('OBRA',607,330,14)});
ovr('city',570,131,64,25,155,()=>drawSinalEstrada());ovr('city',570,233,64,25,257,()=>drawSinalEstrada());ovr('city',-600,681,64,25,705,()=>drawSinalEstrada());ovr('favela',(window.FAVW||1260)-80,696,64,25,720,()=>drawSinalEstrada());ovr('rural',(window.RURW||1260)-80,444,64,25,468,()=>drawSinalEstrada());ovr('rural',14,194,64,25,218,()=>drawSinalEstrada());ovr('resid',14,292,64,25,316,()=>drawSinalEstrada());ovr('resid',14,666,64,25,690,()=>drawSinalEstrada());ovr('resid',RW-80,292,64,25,316,()=>drawSinalEstrada());ovr('rural',14,444,64,25,468,()=>drawSinalEstrada());
// ===== HONRA / PROCURADO / PUNIÇÃO =====
const HONRA={multa1:3000,multa2:9000,multa3:15000,diaPor:3000,procH:3,solto:40};
const ehProcurado=()=>procurado>clock;
const nivelProc=()=>ehProcurado()?Math.max(1,procNivel):0; // 1 branco, 2 amarelo, 3 vermelho (0 = não procurado)
const HONRA_SUJA=20; // abaixo disso, E com ao menos um crime na ficha, a polícia comum que te vê começa a perseguir (policia.js); sem crime nenhum, ela não faz nada
const honraSuja=()=>honra<HONRA_SUJA&&(window.fichaN?fichaN():0)>0;
const policiaReconhece=()=>ehProcurado()||honraSuja();
function honraAdd(n){
  const a=honra;honra=Math.max(0,Math.min(100,honra+n));
  if(n<0&&a>=40&&honra<40)say(window.fichaN&&fichaN()>0?'Sua honra está baixa. A polícia já está de olho em você.':'Sua honra está baixa.',5);
}
function fazProcurado(h){procurado=clock+(h||HONRA.procH)*PERIOD/12}
function infracao(motivo,dh,visto,reb,horas){
  honraAdd(-dh);procMot=motivo;procReb=!!reb;
  if(visto)return punir(motivo,reb);
  fazProcurado(horas);say('Você é procurado pela polícia. Fique longe das viaturas e dos policiais, e nenhum lugar vai te receber: só sua casa.',6);
}
// ---------- Acidente de trânsito: batida com outro carro ----------
const ACID={multa:15000,vida:50,parar:2,fuga:10};
var FX=[],acidMsg='';
function sparks(x,y,n){for(let i=0;i<n;i++){const a=Math.random()*6.283,v=30+Math.random()*80;FX.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:0,l:.35+Math.random()*.4,c:['#fff6c0','#ffc84a','#ff8a2a'][i%3]})}}
function sparksStep(dt){if(!FX.length)return;for(const f of FX){f.t+=dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.vx*=.93;f.vy*=.93}FX=FX.filter(f=>f.t<f.l)}
function drawSparks(){for(const f of FX){const k=1-f.t/f.l,z=k>.5?2:1;R(f.c,Math.round(f.x),Math.round(f.y),z,z)}}
function carroBate(){
  const [hw0,hh0]=carBox(carro.o),m=carro.o==='d'?3:0,hw=hw0+m,hh=hh0+m;
  for(const o of CARS){if(o.busca&&o.estado==='persegue')continue;const [x,y]=carPos(o),[bw,bh]=carBoxN(o);if(Math.abs(P.x-x)<hw+bw-1&&Math.abs(P.y-y)<hh+bh-1)return o}
  return null;
}
function acidente(o){
  const [ox,oy]=carPos(o);
  sparks((P.x+ox)/2,(P.y+oy)/2-4,20);
  carro.parado=ACID.parar;o.stop=ACID.parar;flash=.4;
  P.V-=ACID.vida;if(P.V<=0)morteMsg='Você morreu num acidente de carro.';
  const fum0=carro.dano>70;carro.dano=Math.min(100,carro.dano+DANO_POR);
  say('Batida! -'+ACID.vida+' de vida. Carro: '+(100-carro.dano)+'/100.'+(carro.dano>=100?' O motor está no limite: só anda devagar até o mecânico.':(!fum0&&carro.dano>70?' O capô começou a soltar fumaça.':'')),4);
  if(P.V>0&&policiaPerto())abrirAcidente();
}
function abrirAcidente(){acidMsg='';bagMode='acid';bagOpen=true;$('bag').hidden=false;$('mm').hidden=true;ui=true;renderAcid()}
function renderAcid(){
  $('bag').innerHTML='<div class="it"><b>Policial</b><span>'+(acidMsg||'Eu vi a batida. Multa de '+fm(ACID.multa)+'. Vai pagar ou vai sair correndo?')+'</span><span>'+fm(money)+'</span></div><div class="it"><button class="b" data-j="apag">Pagar multa ('+fm(ACID.multa)+')</button><button class="b" data-j="afug">Fugir</button></div>';
}
function fechaAcid(){bagOpen=false;ui=false;$('bag').hidden=true}
function acidPagar(){
  if(money<ACID.multa){acidMsg='Falta dinheiro. A multa é '+fm(ACID.multa)+'.';return renderAcid()}
  money-=ACID.multa;fechaAcid();say('Multa paga: '+fm(ACID.multa)+'. Dirija com mais cuidado.',5);
}
function acidFugir(){fechaAcid();infracao('Fugir do local do acidente',ACID.fuga,false)}
function atropela(){
  const [hw,hh]=carBox(carro.o);
  for(const o of PED){
    if(o.caido||!pedVisivel(o))continue;
    const [x,y]=pedPos(o); // pés do pedestre contra a área do carro no chão: cabeça e corpo desenhados acima dos pés não contam
    if(Math.abs(x-P.x)<hw+2&&Math.abs(y-P.y)<hh+3){o.caido=true;o.conv=false;atropelou=true;infracao('Atropelamento',20,false,true);say('Você atropelou alguém! Você é procurado pela polícia.',5);break}
  }
}
function punir(motivo,reb){
  if(P.dead||viagem||dlg)return;
  const nv=nivelProc(),leve=nv===1&&!procViaFicha; // nível 1 por crime: multa fixa de R$ 50 e sem detenção; os outros (e a busca por ficha suja) seguem a honra
  const det=!leve&&honra<30,multa=leve?5000:honra>=50?HONRA.multa1:honra>=30?HONRA.multa2:HONRA.multa3;
  if(window.fichaLimpa)fichaLimpa(); // multa paga ou cadeia: a ficha volta a ficar limpa
  const paga=Math.min(money,multa),resto=multa-paga;
  let dias=Math.ceil(resto/HONRA.diaPor);if(det&&dias<1)dias=1;
  const conf=[];
  if(ehProcurado()&&NT.butim){for(const k in NT.butim){
    if(TTIT&&TTIT[k]&&TTIT[k].arma){if(window.combateTirarArma&&combateTirarArma(k))conf.push((ITEMS[k]&&ITEMS[k].n)||TTIT[k].n)}
    else{const q=Math.min(pack[k]||0,NT.butim[k]);if(q>0){pack[k]-=q;conf.push(q+'x '+((ITEMS[k]&&ITEMS[k].n)||k))}}
  }}
  NT.butim={};
  money-=paga;procurado=0;procReb=false;
  const L=[['Policial','Parado aí! '+motivo+'.']];
  if(conf.length)L.push(['Policial','Isso aqui é produto de roubo. Vou confiscar: '+conf.join(', ')+'.']);
  L.push(['Policial',det?'Sua ficha está suja demais. Multa de '+fm(multa)+' e detenção.':'Multa de '+fm(multa)+'.']);
  if(paga>=multa)L.push(['','Você paga '+fm(paga)+'.']);
  else L.push(['',paga>0?'Você só tem '+fm(paga)+'. O resto, '+fm(resto)+', vira cadeia.':'Você não tem dinheiro para pagar.']);
  if(reb&&carro.loc==='rua')L.push(['Policial','O carro vai para o pátio do guincho.']);
  if(dias<=0&&honra<40)L.push(['Policial','Mais uma e você dorme no xadrez.']);
  talk(L,()=>{if(reb&&carro.loc==='rua')rebocar();if(dias>0)prisao(dias,paga<multa)});
}
function prisao(d,semGrana){
  const vive=P.V>50,dd=d+(d===1?' dia':' dias');
  const L=[['',semGrana?'Sem dinheiro para a multa, você ficará preso '+dd+'.':'Você ficará preso '+dd+'.'],['','Na cela, você vai sentir falta do álcool. A cabeça lateja e as mãos tremem.']];
  talk(L,()=>celaInicio(d,vive));
}
// ---------- Cela: cena própria, os dias passam ----------
const CELA={fade:.9,dia:2.6,fim:.9};
function celaInicio(d,vive){
  cela={on:true,t:0,d,vive,c0:clock,v0:P.V,f0:P.F,l0:P.L,n:-1};
  if(!vive)morteMsg='Você não aguentou tanto tempo sem álcool.';
  ui=true;bagOpen=false;$('bag').hidden=true;$('mm').hidden=true;dirigindo=false;
  keys.ArrowLeft=keys.ArrowRight=keys.ArrowUp=keys.ArrowDown=false;mt=0;$('msg').textContent='';
}
const CELAF=['A cabeça lateja.','As mãos tremem.','Falta o álcool.','O tempo não anda.','Alguém tosse na cela ao lado.','O banco é duro e o chão é frio.'];
function stepCela(dt){
  const c=cela;c.t+=dt;
  const prog=Math.max(0,Math.min(c.d,(c.t-CELA.fade)/CELA.dia)),k=prog/c.d;
  clock=c.c0+prog*2*PERIOD;
  P.V=c.v0+((c.vive?10:0)-c.v0)*k;P.F=c.f0+((c.vive?40:15)-c.f0)*k;P.L=c.l0*(1-k);
  const n=Math.min(c.d-1,Math.floor(prog));
  if(c.t>=CELA.fade&&n!==c.n){c.n=n;say('Dia '+(n+1)+' de '+c.d+' na cela. '+CELAF[Math.floor(Math.random()*CELAF.length)],CELA.dia+1)}
  if(c.t>=CELA.fade+c.d*CELA.dia+CELA.fim){
    const d=c.d,vive=c.vive;cela={on:false};ui=false;mt=0;$('msg').textContent='';
    clock=c.c0+d*2*PERIOD;
    if(vive){
      P.V=10;P.F=40;P.L=0;honra=Math.max(honra,HONRA.solto);procurado=0;
      go('city',517,609);
      talk([['','Passaram-se '+d+(d===1?' dia':' dias')+'. Você é solto, fraco e com a boca seca.']],()=>say('Vida 10. Honra recuperada um pouco.',5));
    }else{P.V=0;talk([['','Você não aguentou tanto tempo sem álcool.']])}
  }
}
function drawCela(){
  const c=cela;VX0=-4;VX1=246;VY0=-4;VY1=180;g.setTransform(1,0,0,1,0,0);
  const prog=Math.max(0,Math.min(c.d,(c.t-CELA.fade)/CELA.dia)),k=prog/c.d,dl=daylight();
  R('#0d0b10',-4,-4,250,190);
  for(let y=64;y<176;y+=16)for(let x=0;x<240;x+=16)R((x+y)/16%2?'#3a3d44':'#42454d',x,y,16,16);
  R('#4a4f58',0,0,240,64);for(let y=0;y<64;y+=8)for(let x=((y/8)%2)*8-8;x<240;x+=16)R('#555b66',x,y,15,7);
  R('#2a2d33',0,60,240,4);
  // janela gradeada
  R('#2a2d33',96,8,48,36);R(skyColor(dl),99,11,42,30);for(let x=105;x<141;x+=9)R('#2a2d33',x,11,2,30);R('#2a2d33',99,24,42,2);
  if(dl>.1){g.globalAlpha=.16*dl;for(let i=0;i<14;i++)R('#fff0c0',100+i*2,64+i*6,40,6);g.globalAlpha=1}
  // marcas na parede (um risco por dia, de cinco em cinco)
  const nm=Math.min(c.d,Math.floor(prog));
  for(let i=0;i<nm;i++){const gx=164+Math.floor(i/5)*14,j=i%5;if(j<4)R('#c8c0b0',gx+j*2,40,1,10);else R('#c8c0b0',gx-1,44,9,1)}
  // beliche
  R('#2a2d33',14,70,70,6);R('#6a6e76',16,74,66,22);R('#8a8e96',16,74,66,3);R('#d9cfc0',18,78,16,5);R('#2a2d33',16,96,3,30);R('#2a2d33',79,96,3,30);
  // vaso
  R('#8a8e96',200,86,22,20);R('#6a6e76',202,88,18,6);R('#aab0b8',204,98,14,8);
  // jogador sentado na beira da cama, tremendo mais conforme a vida cai
  const tr=Math.sin(c.t*38)*(1-P.V/100)*1.6,px=Math.round(56+tr),py=112,bow=Math.min(3,Math.floor(k*4));
  R('#0e0c10',px-8,py+1,22,3);
  R(AP.C,px-3,py-6,13,4);R(AP.C,px+7,py-6,4,12);R(AP.C,px-3,py-3,3,9);
  R(AP.J,px-5,py-18+bow,10,12);if(AP.terno)AP.peito(px-5,py-18+bow,10,12);
  R('#c9a07a',px-4,py-24+bow*2,8,7);R('#1a1410',px-4,py-26+bow*2,8,3);
  R('#c9a07a',px+4,py-12+bow,3,5);
  // grades do primeiro plano
  R('#14161c',0,132,240,5);R('#14161c',0,170,240,6);
  for(let x=4;x<240;x+=14){R('#8a8e96',x,132,3,44);R('#aab0b8',x,132,1,44)}
  // vinheta
  g.fillStyle='rgba(0,0,0,.28)';g.fillRect(0,0,240,176);
  // texto
  g.font='10px Pixelify Sans,monospace';g.fillStyle='#e8e0d0';g.fillText('Dia '+Math.min(c.d,Math.floor(prog)+1)+' / '+c.d,8,12);
  g.fillStyle='#a8323e';g.fillRect(8,16,Math.round(60*P.V/100),3);g.fillStyle='#e8e0d0';
  // fades
  const a=c.t<CELA.fade?1-c.t/CELA.fade:c.t>CELA.fade+c.d*CELA.dia?Math.min(1,(c.t-CELA.fade-c.d*CELA.dia)/CELA.fim):0;
  if(a>0){g.fillStyle='rgba(0,0,0,'+a.toFixed(2)+')';g.fillRect(0,0,240,176)}
}
// ---------- avisos: dirigir bêbado e sair sem pagar ----------
function avisoBebado(fn){avisoFn=fn;bagMode='aviso';bagOpen=true;$('bag').hidden=false;$('mm').hidden=true;ui=true;renderAviso()}
function renderAviso(){
  $('bag').innerHTML='<div class="it"><b>Aviso</b><span>Você está bêbado demais para dirigir. Dirigir alcoolizado é crime: se a polícia te vir, você é multado, perde honra e o carro vai para o pátio.</span></div><div class="it"><button class="b" data-j="avok">Dirigir mesmo assim</button><button class="b" data-x="1">Desistir</button></div>';
}
function avisoCalote(){bagMode='calote';bagOpen=true;$('bag').hidden=false;$('mm').hidden=true;ui=true;renderCalote()}
function renderCalote(){
  $('bag').innerHTML='<div class="it"><b>Aviso</b><span>Você ainda não pagou o que está na cesta. Sair assim é crime: você perde honra e a polícia passa a te procurar. Quanto mais levar, pior.</span></div><div class="it"><button class="b" data-j="cldev">Devolver e sair</button><button class="b" data-j="clsai">Sair mesmo assim</button><button class="b" data-x="1">Ficar</button></div>';
}
function caloteSai(){
  const d=caloteDest;if(!d)return toggleBag();
  const reais=((sc==='shop'||sc==='mercR'||sc==='esqC')?cestaTotal():sc==='temtudo'?ttTotal():fcestaTotal())/100; // o castigo cresce com o VALOR levado (preços em centavos)
  const perda=Math.min(30,Math.round(3+Math.sqrt(reais)*1.2)),horas=Math.min(10,Math.max(2,Math.round(1+Math.sqrt(reais)/2)));
  if(!ehProcurado())NT.butim={}; // roubo novo, perseguição nova: só vale o que entrou nesta perseguição
  NT.butim=NT.butim||{};
  const butinar=(k,q)=>{if(q>0)NT.butim[k]=(NT.butim[k]||0)+q};
  if(sc==='shop'||sc==='mercR'||sc==='esqC'){for(const k in cesta){pack[k]=(pack[k]||0)+cesta[k];butinar(k,cesta[k])}cesta={}}
  else if(sc==='temtudo'){for(const k in ttCart){if(TTIT[k]&&TTIT[k].arma&&window.combateDarArma){if(combateDarArma(k))butinar(k,1)}else{pack[k]=(pack[k]||0)+ttCart[k];butinar(k,ttCart[k])}}ttCart={}}
  else{for(const it of FARM.itens){pack[it.k]+=fcesta[it.k]||0;butinar(it.k,fcesta[it.k]||0)}fcesta={}}
  toggleBag();caloteDest=null;caloteOk=true;go(d[0],d[1],d[2]);caloteOk=false;
  infracao('Saiu sem pagar',perda,false,false,horas);
}
function caloteDev(){
  const d=caloteDest;if(!d)return toggleBag();
  cesta={};fcesta={};ttCart={};toggleBag();caloteDest=null;caloteOk=true;go(d[0],d[1],d[2]);caloteOk=false;say('Devolvi à prateleira o que não paguei.',3.5);
}
function policiaPerto(){
  const amp=1; // honra baixa não aumenta mais o alcance da visão da polícia (antes: 1.35)
  const perto=(x,y,r)=>Math.hypot(x-P.x,y-P.y)<r*amp&&x>cam-8&&x<cam+248&&y>camY-4&&y<camY+190;
  for(const o of PED)if(o.pol&&!o.busca&&!o.conv&&!o.caido){const [x,y]=pedPos(o);if(perto(x,y,85))return true}
  for(const o of CARS)if(o.pol){const [x,y]=carPos(o);if(perto(x,y,95))return true}
  return false;
}
function vigia(dt){
  const beb=dirigindo&&P.L>85;
  if(window.polFichaVigia)polFichaVigia(); // ficha suja: a polícia comum que te vê vira perseguição
  if(!beb){vistoT=0;return} // procurado: só é pego quando um policial da busca encosta (policia.js); só dirigir bêbado ainda prende por ficar à vista
  if(policiaPerto()){
    if(vistoT===0)say('A polícia te viu!',2);
    vistoT+=dt;
    if(vistoT>=2.4){vistoT=0;honraAdd(-15);procMot='';punir('Dirigir alcoolizado',true)}
  }else vistoT=Math.max(0,vistoT-dt*1.5);
}
// carro parado na rua tempo demais vira guincho
// o carro está parado na rua (fora do pátio e do posto)? vale para o guincho do tempo e para quem pega o ônibus
function carroSolto(){return carro.loc==='rua'&&!dirigindo&&carNaRua()&&(carro.reg==='resid'||(!(carro.x>=PAT.x0&&carro.x<=PAT.x1&&carro.y>=PAT.y0-10&&carro.y<=PAT.y1)&&!(carro.x>=DRIVE_IN[0]&&carro.x<DRIVE_IN[0]+DRIVE_IN[2]&&carro.y>=DRIVE_IN[1]&&carro.y<DRIVE_IN[1]+DRIVE_IN[3])))}
// carro parado na frente da porta: ao sair do estabelecimento o jogador pode aparecer dentro do carro e ficar preso; empurra para o ponto livre mais próximo
function desencrava(){
  if(dirigindo||P.dead||carro.loc!=='rua'||carro.reg!==sc||!(sc==='city'||sc==='resid'||sc==='rural'||sc==='favela'))return;
  const [hw,hh]=carBox(carro.o);
  if(!(P.x-5<carro.x+hw&&P.x+5>carro.x-hw&&P.y-4<carro.y+hh&&P.y+4>carro.y-hh))return;
  for(let r=3;r<=60;r+=3)for(let k=0;k<16;k++){const an=Math.PI/2+k*Math.PI/8,x=P.x+Math.cos(an)*r,y=P.y+Math.sin(an)*r;if(!hit(x,y)){P.x=x;P.y=y;return}}
}
function estacionaTick(){
  desencrava();
  const emRua=carroSolto();
  if(!emRua){carro.desde=null;return}
  if(carro.desde==null){carro.desde=clock;return}
  if(clock-carro.desde>=2*PERIOD/12){carro.desde=null;rebocar();honraAdd(-5);say('Seu carro foi guinchado por ficar parado na rua. Honra -5. Está no pátio atrás da delegacia.',7)}
}
function rebocar(){ // leva o carro do jogador para o pátio
  if(dirigindo){dirigindo=false;if(sc!=='city')go('city',517,498);P.x=517;P.y=498}
  carro.loc='rua';carro.reg='city';carro.x=PAT.vaga[0];carro.y=PAT.vaga[1];carro.o='h';carro.a=0;carro.f=1;patioAberto=false;PATGATE[2]=30;
  say('Seu carro foi guinchado. Está no pátio atrás da delegacia, na Rua 3.',6);
}
// ---------- Relacionamentos (base para o futuro menu de NPCs) ----------
// conf: 0..10 | visto: já conversou | extra: contadores próprios de cada NPC
const REL_BASE=()=>({
 mendigo:{nome:'Mendigo',conf:0,visto:false},
 zeca:{nome:'Zeca',conf:0,visto:false},
 seinao:{nome:'Recepcionista do SEINAO',conf:0,visto:false},
 farmacia:{nome:'Caixa da farmácia',conf:0,visto:false},
 brecho:{nome:'Atendente do brechó',conf:0,visto:false},
 otavio:{nome:'Otávio (intermediário do Aurum)',conf:0,visto:false},
 frentista:{nome:'Frentista',conf:0,visto:false},
 valdir:{nome:'Valdir',conf:0,visto:false},
 almir:{nome:'Seu Almir',conf:0,visto:false,turnos:0},
 caixa:{nome:'Caixa',conf:0,visto:false},
 estoquista:{nome:'Estoquista',conf:0,visto:false},
 padre:{nome:'Padre',conf:0,visto:false},
 kaue:{nome:'Kauê (barman da Eclipse)',conf:0,visto:false},
 gennaro:{nome:'Gennaro (Bar do Italiano)',conf:0,visto:false},
 heitor:{nome:'Seu Heitor',conf:0,visto:false},
 mae:{nome:'Mãe',conf:0,visto:false}
});
let REL=REL_BASE();
const relGarante=id=>{if(!REL[id]&&REL_BASE()[id])REL[id]=REL_BASE()[id]};
const relMeet=id=>{relGarante(id);if(REL[id])REL[id].visto=true};
const relAdd=(id,n)=>{relGarante(id);if(REL[id]){const a=REL[id].conf;REL[id].conf=Math.max(0,Math.min(10,a+n));if(n>0&&REL[id].conf>a&&relDia[id]!==day()){relDia[id]=day();honraAdd(3)}}};


// (minigame de entrega removido a pedido)
// ---------- Posto de gasolina (área aberta, 2 bombas) e garagem ----------
const GAS={preco:200,galao:5,tanque:20,gasto:.00084,vel:120}; // centavos/L | litros do tanque | L por pixel rodado | px/s (3x a pé)
const PUMPS=[[270,382],[300,382]];
const fL=n=>(Math.round(n*10)/10).toFixed(1).replace('.',',');
// ---------- Posto: peças compartilhadas pelo posto do centro e o da área residencial ----------
// Tudo em coordenadas do posto do centro; dx,dy deslocam (área residencial: PDX,PDY). lx = borda esquerda do lote real.
function pstChao(x,y,w,h){ // concreto do lote em placas, com juntas, manchas e rachaduras
  if(x>VX1||x+w<VX0||y>VY1||y+h<VY0)return;
  R('#5b5c63',x,y,w,h);
  for(let yy=y;yy<y+h;yy+=16)for(let xx=x;xx<x+w;xx+=18){
    const q=mod(xx*7+yy*13,17),cw=Math.min(18,x+w-xx),ch=Math.min(16,y+h-yy);
    if(q<4)R('#57585f',xx,yy,cw,ch);else if(q>13)R('#606169',xx,yy,cw,ch);
    R('#4a4b52',xx,yy,cw,1);R('#4a4b52',xx,yy,1,ch);R('#65666e',xx+1,yy+1,cw-2,1);
    if(q===5&&cw>12&&ch>12){R('#44454b',xx+4,yy+4,1,3);R('#44454b',xx+5,yy+7,3,1);R('#44454b',xx+8,yy+8,1,3);R('#44454b',xx+9,yy+11,2,1)}
    else if(q===8&&cw>12)R('#505159',xx+5,yy+5,6,4);
    else if(q===11&&cw>8)R('#6c6d75',xx+3,yy+10,2,1);
    else if(q===2&&cw>10){R('#4f6a3a',xx,yy+mod(xx,8)+3,1,2);R('#5a7a42',xx+1,yy+mod(xx,8)+3,1,1)}
  }
}
function pstQ(dx,dy,lx){return (c,x,y,w,h)=>{if(x+dx+w<=lx)return;const a=Math.max(x+dx,lx);R(c,a,y+dy,x+dx+w-a,h)}}
function pstChaoMarcas(dx,dy,lx,k){ // óleo, poça, ralo, pneus e faixas da pista (em cima do concreto)
  const Q=pstQ(dx,dy,lx);
  // manchas de óleo onde os carros param
  Q('#45464d',226,377,20,9);Q('#3c3d44',229,379,13,5);Q('#4a3e5a',233,380,3,1);Q('#3a5a52',238,382,3,1);
  Q('#45464d',232,392,14,8);Q('#3c3d44',234,394,9,4);Q('#5a4a3a',237,395,2,1);
  Q('#46474e',284,404,10,5);Q('#3e3f46',286,405,6,3);
  // marcas de pneu
  for(let i=0;i<10;i++){Q('#4c4d54',212+i*4,385+mod(i,3),4,1);Q('#4c4d54',212+i*4,393+mod(i+1,3),4,1)}
  // poça (reflete a luz à noite)
  Q('#454c58',212,364,14,5);Q('#4a5260',214,363,10,1);Q('#3e4450',214,368,10,1);Q(k>.5?'#c8b878':'#6a7484',216,365,4,1);
  // ralo
  Q('#2c2d32',294,410,12,5);for(let i=1;i<12;i+=2)Q('#6a6b72',294+i,410,1,5);Q('#7a7b82',294,410,12,1);
  // faixas de pista (amarelo desbotado, com falhas)
  for(let i=0;i<5;i++){const x=214+i*18;Q('#c9c27a',x,404,2,12);Q('#a9a370',x,404+mod(i*5,9),2,2);Q('#5b5c63',x+mod(i,2),411-mod(i,3),1,2)}
}
ovr('city',264,322,52,32,352,()=>pstTotem(0,0,1-daylight()));
function pstTotem(dx,dy,k){ // totem de preços
  const Q=(c,x,y,w,h)=>R(c,x+dx,y+dy,w,h);
  Q('#00000030',268,350,44,3);
  for(const px of [272,306]){Q('#1e2026',px,336,2,16);Q('#4a4e56',px,336,1,16);Q('#3a3d46',px-2,350,6,2);Q('#5a5e66',px-2,350,6,1)}
  Q('#2a3a6a',266,322,48,4);Q('#a8323e',266,322,24,4);Q('#e8e0d0',266,325,48,1); // topo com as cores do posto
  Q('#e8c14a',266,326,48,12);Q('#f0d070',266,326,48,1);Q('#b8962a',266,337,48,1);Q('#1b1d26',267,327,46,10);
  Q('#a8323e',268,328,3,8);Q('#3a6a9a',309,328,3,8);
  g.font='9px Pixelify Sans,monospace';
  if(k>.3){g.globalAlpha=.25*k;Q('#ffc040',264,324,52,16);g.globalAlpha=1}
  g.fillStyle=k>.3?'#ffd860':'#e8c14a';g.fillText(fm(GAS.preco),277+dx,335+dy,34);
}
function pstBomba(Q,bx,c,lit,et){
  const cd=shd(c,.62),cl=shd(c,1.25);
  // ilha de concreto com borda amarela e preta
  Q('#6a6760',bx-6,367,24,36);Q('#8a8780',bx-5,368,22,34);Q('#9c998f',bx-5,368,22,1);Q('#7a776f',bx-5,368,1,32);
  for(let i=0;i<11;i++)Q(i%2?'#2a2a30':'#e8c14a',bx-5+i*2,400,2,2);
  Q('#7e7b73',bx-3,396,4,1);Q('#7e7b73',bx+11,371,3,1);
  // corpo da bomba
  Q('#0000003a',bx+1,391,12,3);
  Q(cd,bx-1,371,14,22);Q(c,bx,372,12,20);Q(cl,bx,372,1,20);Q(shd(c,.78),bx+10,372,2,20);
  Q('#d9cfc0',bx,372,12,4);Q('#f0e8d8',bx,372,12,1);Q(c,bx+1,373,10,1);
  Q('#14181c',bx+1,375,10,7);Q('#2a3a4a',bx+2,376,8,5);Q(lit?'#9ae0c0':'#7ac0a0',bx+3,377,6,3);
  Q('#2a3a4a',bx+5,377,1,3);Q('#2a3a4a',bx+3,378,6,1);
  Q('#c9ccd0',bx+2,383,3,2);Q('#c9ccd0',bx+6,383,3,2); // botões
  Q(et?'#3fbf6a':'#e8c14a',bx+2,386,8,3);Q(et?'#e8e0d0':'#a8323e',bx+3,387,2,1);Q(et?'#e8e0d0':'#a8323e',bx+6,387,3,1); // adesivo do combustível
  Q('#e8e0d080',bx+1,374,1,1);Q(cd,bx+8,384,1,2);Q(cd,bx+3,390,2,1); // riscos de desgaste
  Q('#0000002e',bx,388,12,4);
  // mangueira em curva e bico no suporte
  Q('#c9ccd0',bx+12,378,2,3);Q('#2a2a30',bx+12,377,2,1);
  Q('#1b1d26',bx+12,381,2,6);Q('#1b1d26',bx+13,387,2,3);Q('#1b1d26',bx+12,390,2,1);Q('#1b1d26',bx+11,389,1,2);Q('#3a3d46',bx+12,381,1,6);
  if(lit){g.globalAlpha=.3;Q('#9ae0c0',bx+1,375,10,7);g.globalAlpha=1}
}
function pstCobertura(dx,dy,lx,k){ // marquise, pilares, luz noturna, bombas e miudezas das ilhas
  const Q=pstQ(dx,dy,lx),lit=k>.3;
  // sombra da marquise (de dia) ou luz da marquise no chão (de noite)
  g.globalAlpha=.3*(1-k);Q('#000',248,356,66,50);g.globalAlpha=1;
  if(k>0){g.globalAlpha=.16*k;Q('#fff4d0',246,356,70,52);g.globalAlpha=.12*k;for(const lx2 of [256,272,288,304])Q('#fff4d0',lx2-8,362,18,30);g.globalAlpha=1}
  // pilares metálicos
  for(const [x,y] of [[250,358],[310,358],[250,400],[310,400]]){Q('#00000030',x+1,y+5,4,2);Q('#3a3d46',x,y,3,6);Q('#6a6e76',x,y,1,6);Q('#a8323e',x,y+5,3,1);Q('#c84a52',x,y+5,1,1)}
  // bombas: vermelha = gasolina, azul = etanol
  pstBomba(Q,264,'#a8323e',lit,false);pstBomba(Q,294,'#3a6a9a',lit,true);
  // extintor, lixeira, balde com rodo e placa do frentista
  Q('#7a1e24',260,393,4,6);Q('#c84a52',260,393,2,6);Q('#2a2a30',261,391,2,2);Q('#e8e0d0',261,395,2,1);
  Q('#3a3d46',305,393,6,7);Q('#5a5e66',305,393,6,1);Q('#2f5a3a',306,392,4,1);Q('#d9cfc0',307,391,2,1);
  Q('#6a6e76',282,368,5,4);Q('#8a8e96',282,368,5,1);Q('#5a8aa0',283,368,3,1);Q('#5a4128',285,364,1,5);Q('#2a2a30',283,363,5,1);
  Q('#2a2a30',256,404,1,6);Q('#e8e0d0',254,404,6,4);Q('#a8323e',254,404,6,1);Q('#3a3a40',255,406,4,1);
  // faixa da marquise (metal, vermelho e azul) e luminárias embutidas
  Q('#2a2d36',248,352,66,2);Q('#5a5e66',248,352,66,1);
  Q('#a8323e',248,354,66,2);Q('#c84a52',248,354,66,1);Q('#2f4a82',248,356,66,1);
  Q(lit?'#fff8d8':'#e8e0d0',248,357,66,1);
  for(const lx2 of [254,270,286,302]){Q(lit?'#fff8d8':'#8a8e96',lx2,358,6,1);if(lit){g.globalAlpha=.3*k;Q('#fff4d0',lx2-2,357,10,4);g.globalAlpha=1}}
  if(lit){g.globalAlpha=.2*k;Q('#ff6070',246,351,70,8);g.globalAlpha=1}
}
function pstFaixa(x,y,w,h,k){ // faixa vermelha da loja com o letreiro POSTO
  R('#5a1a20',x,y,w,1);R(k>.3?'#c8404e':'#a8323e',x,y+1,w,h-3);R('#c84a52',x,y+1,w,1);R('#7a2430',x,y+h-4,w,1);R('#e8e0d0',x,y+h-2,w,2);R('#2f4a82',x,y+h-3,w,1);
  for(let i=0;i<w;i+=7)R('#00000018',x+i+mod(i*3,5),y+2,2,h-6);
}
function pstLetreiro(tx,ty,mw,k){
  g.font='9px Pixelify Sans,monospace';
  if(k>.3){g.globalAlpha=.35*k;g.fillStyle='#ffd0d8';g.fillText('POSTO',tx-1,ty,mw);g.fillText('POSTO',tx+1,ty,mw);g.fillText('POSTO',tx,ty-1,mw);g.globalAlpha=1}
  g.fillStyle='#fff';g.fillText('POSTO',tx,ty,mw);
}
function pstVitrine(x,y,w,h,k){
  R('#1e2026',x-1,y-1,w+2,h+2);R('#2a3a4a',x,y,w,h);
  R(k>.3?'#f0e2a8':'#8fb0c8',x+1,y+1,w-2,h-2);R(k>.3?'#fff2c8':'#b8d0e0',x+1,y+1,w-2,1);
  for(let i=0;i<w-4;i+=4)R(['#c28a3a','#a8323e','#3a8fc0','#e8c14a','#5f8f9a'][mod(x+i,5)],x+2+i,y+h-4,3,3); // produtos na vitrine
  R('#2a3a4a',x+Math.floor(w/2),y+1,1,h-2);R('#ffffff40',x+2,y+2,2,h-6);
  R('#e8c14a',x+w-7,y+2,5,3);R('#a8323e',x+w-6,y+3,3,1); // adesivo 24H
  if(k>.3){g.globalAlpha=.25*k;R('#ffe8a0',x-3,y+h,w+6,6);g.globalAlpha=1}
}
function pstPorta(x,y,w,h,k){
  R('#1e2026',x-1,y-1,w+2,h+1);R('#4a3220',x,y,w,h);R(k>.3?'#c8b878':'#6a8aa0',x+1,y+1,w-2,Math.floor(h*.55));R('#ffffff30',x+1,y+1,1,Math.floor(h*.5));
  R('#5a4430',x,y,w,1);R('#b8bec6',x+1,y+Math.floor(h*.6),w-2,1);R('#b89a52',x+w-3,y+Math.floor(h*.6)+2,2,2);
}
function pstPneus(x,y){ // pilha de pneus vista de cima
  for(const [ox,oy] of [[0,0],[5,3],[0,6]]){const X=x+ox,Y=y+oy;R('#141418',X+1,Y,5,7);R('#141418',X,Y+1,7,5);R('#2e2e34',X+1,Y+1,5,5);R('#46464e',X+1,Y+1,4,1);R('#1b1b20',X+2,Y+2,3,3);R('#5a5e66',X+3,Y+3,1,1)}
}
function pstGaloes(x,y){ // galões vermelhos empilhados
  for(const [ox,oy] of [[0,4],[6,4],[3,0]]){R('#5a1a20',x+ox,y+oy,6,7);R('#a8323e',x+ox,y+oy,5,6);R('#c84a52',x+ox,y+oy,5,1);R('#1b1d26',x+ox+1,y+oy-1,2,1);R('#e8c14a',x+ox+1,y+oy+3,3,1)}
}
function pstCalibrador(x,y){
  R('#00000030',x,y+9,6,1);R('#3a3d46',x+1,y,4,9);R('#e8c14a',x+1,y,4,3);R('#1b1d26',x+2,y+1,2,1);R('#5a5e66',x+4,y+4,1,1);R('#1b1b20',x+5,y+4,1,3);R('#1b1b20',x+5,y+7,2,1);
}
function pstCachorro(x,y){ // vira-lata dormindo enrolado
  const r=Math.sin(t*1.5)>0?0:1;
  R('#00000030',x,y+4,10,1);R('#8a6a44',x,y+1-r,9,4+r);R('#a8844e',x+1,y+1-r,6,1);R('#6a4a2a',x+7,y+1,3,3);R('#4a3420',x+8,y+1,1,1);R('#6a4a2a',x-1,y+3,2,1);
}
function drawPosto(){
  if(VX1<200||VX0>320||VY1<316||VY0>424){drawFrentista();return}
  const k=1-daylight();
  pstChao(206,322,109,96);
  pstChaoMarcas(0,0,206,k);
  // loja de conveniência / escritório
  R('#00000030',208,356,46,4);
  pstFaixa(208,324,44,14,k);pstLetreiro(215,334,34,k);
  R('#a8a090',208,338,44,20);R('#d9cfc0',209,338,42,19);R('#e8e0d0',209,338,42,1);R('#b8b0a0',248,338,3,19);
  g.globalAlpha=.25;R('#6a6a5a',209,350,42,7);R('#6a6a5a',230,344,3,6);g.globalAlpha=1;
  R('#a89e86',246,340,1,4);R('#a89e86',247,344,1,3);
  for(let i=0;i<6;i++)R(i%2?'#e8e0d0':'#a8323e',210+i*3,338,3,3);R('#00000030',210,341,18,1); // toldo listrado
  pstVitrine(212,342,16,10,k);pstPorta(234,342,10,16,k);
  R('#2a2d33',245,341,6,10);R('#e8c14a',246,342,4,2);pkDisc('#1b1b20',248,347,2,2);R('#8a8e96',248,347,1,1); // propaganda de pneus/óleo
  R('#4a4a52',230,356,16,2);R('#3a3a40',232,356,12,1); // capacho
  // ao lado da loja: pneus, galões, calibrador; cachorro dormindo
  pstPneus(253,325);pstGaloes(253,338);pstCalibrador(256,348);pstCachorro(212,361);
  // cones no canto do lote
  for(const [cx,cy] of [[208,408],[308,408]]){R('#00000030',cx-1,cy+5,7,1);R('#e8872b',cx+2,cy,2,1);R('#e8872b',cx+1,cy+1,4,2);R('#e8e0d0',cx+1,cy+3,4,1);R('#e8872b',cx,cy+4,6,1);R('#2a2a30',cx-1,cy+5,8,1)}
  pstTotem(0,0,k);
  pstCobertura(0,0,206,k);
  drawFrentista();
}
function drawFrentista(){
  const x=285,y=398;R('#0000002e',x-5,y+2,10,2);
  person(x,y,{h:'#a8323e',s:'#c9a07a',b:'#e8e0d0',l:'#2a2f3a'});R('#a8323e',x-5,y-8,3,6);R('#a8323e',x+2,y-8,3,6);R('#a8323e',x-5,y-15,10,2);R('#a8323e',x+1,y-14,5,1);
}
function frentista(){
  if(dlg||P.dead)return;relMeet('frentista');bagMode='frent';bagOpen=true;$('bag').hidden=false;ui=true;renderFrent();
}
function renderFrent(){
  $('bag').innerHTML='<div class="it"><b>Frentista</b><span>Opa! Precisa de alguma coisa?</span></div><div class="it"><button class="b" data-j="fcomo">Como funciona o posto?</button><button class="b" data-j="fgalao">Onde consigo um galão?</button><button class="b" data-x="1">Sair</button></div>';
}
function frentistaGalao(){
  toggleBag();
  talk([['Você','Onde consigo um galão?'],['Frentista','Galão? No centro você provavelmente não vai encontrar.'],['Frentista','Galão vazio eu não vendo. Mas se você trouxer um, é só encher na bomba.']]);
}
function frentistaComo(){
  toggleBag();lembrar('fre1','Frentista','Posto: duas bombas, a vermelha é gasolina ('+fm(GAS.preco)+'/L) e a azul é etanol. Os dois são combustível, para abastecer o carro. O tanque leva '+GAS.tanque+' L.');
  talk([['Você','Como funciona o posto?'],['Frentista','É simples. Duas bombas: a vermelha é de gasolina, a azul é de etanol.'],['Frentista','Os dois são combustível, é pra abastecer o carro. A gasolina custa '+fm(GAS.preco)+' o litro.'],['Frentista','Leva o carro até a bomba, mexe nela e escolhe abastecer. O tanque do carro leva '+GAS.tanque+' litros.'],['Frentista','Mais do que isso eu não sei, não me pagam pra isso.']]);
}
function drawGaragem(){
  for(let y=0;y<176;y+=16)for(let x=0;x<240;x+=16)R((x+y)/16%2?'#5e5e64':'#66666c',x,y,16,16);
  R('#4a4d55',0,0,240,36);R('#6f757c',0,0,240,3);for(let x=0;x<240;x+=8)R('#3d4247',x,3,1,33);
  R('#3a2a1c',16,60,44,14);R('#5a4128',16,60,44,5);R('#8a8a8a',22,52,6,8);R('#a8323e',34,54,8,6);R('#e8c14a',46,53,8,7);
  R('#2a2d33',180,8,36,24);R('#7a7f86',183,11,30,18);R('#a8323e',190,14,8,6);R('#e8c14a',202,14,6,8);
  R('#3a3a42',70,132,60,14);R('#2e2f36',150,128,24,10);
  // galão vazio no canto
  R('#a8323e',196,120,12,16);R('#7a2530',196,120,12,3);R('#c9ccd0',200,117,4,3);
  // carro (visto de cima): corpo, vidros, rodas
  if(window.garCarroAqui?garCarroAqui():carro.loc==='garagem'){ // o mesmo carro das ruas (mesmo sprite), em escala dupla
    const spr=carSprite(0);R('#00000040',96,106,48,6);
    if(spr){const sv=g.imageSmoothingEnabled;g.imageSmoothingEnabled=false;g.drawImage(spr,120-44,100-44,88,88);g.imageSmoothingEnabled=sv}
    else drawCarro0(120,100,0,'h',1);
    fumacaCarro(120,100,0)}
  else{R('#4a4d55',84,86,72,28);R('#3a3a42',86,88,68,24);g.font='9px Pixelify Sans,monospace';g.fillStyle='#8a8f98';g.fillText('VAGA',104,104)}
  R('#4a3624',112,160,32,16);
}
function carroAgir(){
  if(!garCarroAqui())return say(garMsgVaga(),4.5);
  if(dlg||P.dead)return;bagMode='carro';bagOpen=true;$('bag').hidden=false;ui=true;renderCarro();
}
function renderCarro(){
  let h='<div class="it"><b>Meu carro</b><span>Tanque: '+fL(carro.gas)+'/'+GAS.tanque+' L · Estado: '+(100-carro.dano)+'/100</span></div>';
  if(carro.gas<=0)h+='<div class="it"><span>Sem gasolina. O posto fica no centro.</span><button class="b" data-x="1">Fechar</button></div>';
  else h+='<div class="it"><button class="b" data-j="dirigir">Dirigir</button><button class="b" data-x="1">Fechar</button></div>';
  $('bag').innerHTML=h;
}
function dirigir(){
  if(P.L>85&&!avisoOk)return avisoBebado(()=>{avisoOk=true;dirigir();avisoOk=false});
  toggleBag();const G=GARS[garDeCena(sc)||'ini'];go(G.reg,G.sai[0],G.sai[1]);if(window.livrePerto)livrePerto();
  // o carro é maior que o jogador: se o ponto de saída estiver preso (ex.: trator estacionado na frente da garagem da roça), acha o ponto livre mais próximo para o carro
  if(hitCar(P.x,P.y,G.o)){const x0=P.x,y0=P.y;let ok=false;for(let r=3;r<=140&&!ok;r+=3)for(let k=0;k<32&&!ok;k++){const x=x0+Math.round(Math.cos(k*Math.PI/16)*r),y=y0+Math.round(Math.sin(k*Math.PI/16)*r);if(!hitCar(x,y,G.o)){P.x=x;P.y=y;ok=true}}}
  dirigindo=true;carro.loc='rua';carro.gar=null;carro.reg=G.reg;carro.o=G.o;carro.a=G.o==='v'?Math.PI/2:0;carro.f=1;carro.x=P.x;carro.y=P.y;
  say('Dirigindo. Setas movem, E abre o menu do carro.',5);
}
// ---------- Direção (só pelas pistas; o posto é "drive-in") ----------
const DRIVE_IN=[206,306,109,128];
const carBox=o=>window.MOTO&&MOTO.on?(o==='h'?[7,3]:o==='v'?[3,7]:[5,5]):o==='h'?[11,6]:o==='v'?[6,11]:[8,8]; // a moto da Tia Vera (motoboy.js) é menor que o carro
function hitCar(x,y,o){ // mesma regra do jogador: anda onde ele anda e para nos mesmos obstáculos
  const [hw,hh]=carBox(o),c=SC[sc]||SC.city;
  if(x-hw<c.x0||x+hw>c.x1||y-hh<c.y0||y+hh>c.y1)return true;
  if(sc==='city'&&x-hw<311&&x+hw>259&&y-hh<402&&y+hh>368)return true; // as bombas e o vão entre elas: o carro não atravessa o posto
  if(c.walk)for(const [dx,dy] of [[-hw,-hh],[hw,-hh],[-hw,hh],[hw,hh],[0,-hh],[0,hh],[-hw,0],[hw,0]])if(!inW(c.walk,x+dx,y+dy))return true;
  return c.sol.some(r=>x-hw<r[0]+r[2]&&x+hw>r[0]&&y-hh<r[1]+r[3]&&y+hh>r[1]);
}

// ---------- Câmbio manual (opção em Esc > Opções) ----------
// Marchas: R (ré), 1 lenta, 2 média, 3 rápida (a velocidade de sempre), 4 mais rápida ainda (gasta mais). F sobe, Shift desce. O carro nunca morre: sem andar, só não se move.
const CAMBIO={vel:{'-1':.4,1:.45,2:.75,3:1,4:1.4},acel:{'-1':6,1:6,2:3.5,3:2.2,4:1.4},gasto:{'-1':1,1:.8,2:.9,3:1,4:1.3}};
function cambioManual(){if(window.MOTO&&MOTO.on)return false;try{return localStorage.getItem('alcsim_cambio')!=='0'}catch(e){return true}}
function cambioSet(on){try{localStorage.setItem('alcsim_cambio',on?'1':'0')}catch(e){}}
window.cambioManual=cambioManual;window.cambioSet=cambioSet;
function marchaAtual(){const g=carro.marcha;return g===-1||g===2||g===3||g===4?g:1}
function marchaTxt(){const g=marchaAtual();return g<0?'R':String(g)}
window.marchaTxt=marchaTxt;
function marchaTroca(d){
  if(!dirigindo||!cambioManual())return;
  if(ui||bagOpen||dlg||window.pausa||P.dead||cut.on||mg.on)return;
  const g=marchaAtual();
  if(d>0){carro.marcha=g<0?1:Math.min(4,g+1);return}
  if(g===1){
    if((carro.v||0)>.05){say('Preciso parar o carro antes de engatar a ré.',2.5);return}
    carro.marcha=-1;return;
  }
  if(g>1)carro.marcha=g-1;
}
addEventListener('keydown',e=>{
  if(e.repeat)return;
  if(e.key==='f'||e.key==='F')marchaTroca(1);
  else if(e.key==='Shift')marchaTroca(-1);
});
// com Shift apertado as letras mudam de caixa: ao soltar, solta as duas versões para a tecla não ficar presa
addEventListener('keyup',e=>{if(e.key&&e.key.length===1){keys[e.key.toLowerCase()]=false;keys[e.key.toUpperCase()]=false}});
function driveStep(dt,dx,dy){
  if(carro.parado>0){carro.parado-=dt;carro.x=P.x;carro.y=P.y;return}
  const g0=carro.gas,x0=P.x,y0=P.y;
  // câmbio manual (opção): a marcha define a velocidade máxima; trocar de marcha acelera aos poucos. Desligado: tudo como antes.
  const man=cambioManual(),mg_=marchaAtual();let fv=1,gf=1;
  if(man){
    // parado, só sai do lugar na 1ª (ou na ré): na 2ª e na 3ª o carro não anda
    const preso=(dx||dy)&&carro.gas>0&&mg_>=2&&(carro.v||0)<.05;
    if(preso){carro.avisoMarcha=(carro.avisoMarcha||0)-dt;if(carro.avisoMarcha<=0){carro.avisoMarcha=4;say('A marcha está alta demais para sair do lugar. Preciso engatar a 1ª (Shift).',4)}}
    else carro.avisoMarcha=0;
    const alvo=(dx||dy)&&carro.gas>0&&!preso?CAMBIO.vel[mg_]:0,r=alvo>(carro.v||0)?CAMBIO.acel[mg_]:7;
    carro.v=(carro.v||0)+(alvo-(carro.v||0))*Math.min(1,dt*r);if(Math.abs(alvo-carro.v)<.01)carro.v=alvo;
    fv=carro.v;gf=CAMBIO.gasto[mg_];
    if(!(dx||dy)&&carro.v<.05&&mg_!==1)carro.marcha=1; // carro parado: engata a 1ª sozinho
  }
  // etanol ao volante NÃO deixa o carro lento como o jogador a pé: a velocidade fica (só o resto do torpor e o fluido pesam) e o que se perde é o controle (veja a deriva abaixo)
  const sp=GAS.vel*dt*fv*(window.MOTO&&MOTO.on?(MOTO.vk||MOTO.vel):1)*(dx&&dy?.7:1)*(etanolK()/etanolK0())*(etanol>0?.92:1)*(carro.dano>=100?.6:1);
  if(dx||dy){
    const want=dx&&dy?'d':dx?'h':'v',wa=Math.atan2(dy,dx);
    if(want===carro.o||!hitCar(P.x,P.y,want)){carro.o=want;carro.a=man&&mg_<0?wa+Math.PI:wa}
  }
  if(carro.gas>0){
    let mv=0;
    // ajuda de direção: se a frente está bloqueada por pouco, o carro desliza de lado até achar passagem (facilita entrar no posto)
    const desliza=(eixo)=>{
      for(let off=2;off<=44;off+=2)for(const sg of [1,-1]){
        const ax=eixo==='x'?P.x:P.x+sg*off,ay=eixo==='x'?P.y+sg*off:P.y;
        const fx=eixo==='x'?P.x+dx*sp:ax,fy=eixo==='x'?ay:P.y+dy*sp;
        if(!hitCar(ax,ay,carro.o)&&!hitCar(fx,fy,carro.o)){const st=Math.min(off,sp*.6)*sg;if(eixo==='x'){if(!hitCar(P.x,P.y+st,carro.o))P.y+=st}else{if(!hitCar(P.x+st,P.y,carro.o))P.x+=st}return true}
      }
      return false;
    };
    if(dx){const nx=P.x+dx*sp;if(!hitCar(nx,P.y,carro.o)){mv+=Math.abs(nx-P.x);P.x=nx}else if(!dy)desliza('x')}
    if(dy){const ny=P.y+dy*sp;if(!hitCar(P.x,ny,carro.o)){mv+=Math.abs(ny-P.y);P.y=ny}else if(!dx)desliza('y')}
    carro.gas=Math.max(0,carro.gas-mv*GAS.gasto*gf);
    // etanol: o carro foge para os lados (zigue-zague contínuo e guinadas bruscas de tempos em tempos), mais forte logo depois de beber
    if(etanol>0&&(dx||dy)){
      const dr=carro.dr||(carro.dr={t:0,b:2,imp:0,sg:1}),k=.55+.45*Math.min(1,etanol/30);
      dr.t+=dt;dr.b-=dt;
      if(dr.b<=0){dr.b=2.2+Math.random()*3;dr.imp=.45;dr.sg=Math.random()<.5?-1:1}
      let w=Math.sin(dr.t*1.9)+.5*Math.sin(dr.t*4.3+1);
      if(dr.imp>0){dr.imp-=dt;w+=dr.sg*2.2}
      const m=Math.hypot(dx,dy)||1,lx=-dy/m,ly=dx/m,esc=w*k*GAS.vel*.14*dt;
      const nx=P.x+lx*esc,ny=P.y+ly*esc;
      if(!hitCar(nx,P.y,carro.o))P.x=nx;
      if(!hitCar(P.x,ny,carro.o))P.y=ny;
      if(!carro.aviEt){carro.aviEt=1;say('Bêbado ao volante: o carro foge para os lados.',4)}
    }else if(etanol<=0)carro.aviEt=0;
  }
  if((sc==='city'||sc==='resid'||sc==='rural'||sc==='favela')&&(P.x!==x0||P.y!==y0)){
    const ov=carroBate();
    if(ov){const nx=P.x,ny=P.y;P.x=x0;P.y=y0;if(!carroBate())acidente(ov);else{P.x=nx;P.y=ny}}
  }
  if((sc==='city'||sc==='resid'||sc==='rural'||sc==='favela')&&(P.x!==x0||P.y!==y0))atropela();
  if(g0>0&&carro.gas<=0)say('O tanque secou. O carro parou. Preciso descer e dar um jeito.',6);
  carro.x=P.x;carro.y=P.y;
}
const carNear=(pt,d)=>carro.loc==='rua'&&carro.reg===sc&&Math.hypot(carro.x-pt[0],carro.y-pt[1])<=d;
const nearGaragem=()=>!!garPerto();
const PUMPSR=[[706,500],[736,500]];
const nearBomba=()=>(sc==='city'&&PUMPS.some(pt=>carNear(pt,44)))||(sc==='resid'&&PUMPSR.some(pt=>carNear(pt,44)))||(sc==='rural'&&window.PUMPSU&&PUMPSU.some(pt=>carNear(pt,44)))||(sc==='favela'&&window.PUMPSF&&PUMPSF.some(pt=>carNear(pt,44)));
function abrirVolante(){
  if(dlg||P.dead)return;bagMode='volante';bagOpen=true;$('bag').hidden=false;ui=true;renderVolante();
}
function renderVolante(){
  let h='<div class="it"><b>Carro</b><span>Tanque: '+fL(carro.gas)+'/'+GAS.tanque+' L · Estado: '+(100-carro.dano)+'/100</span></div><div class="it">';
  if(nearBomba())h+='<button class="b" data-j="vabast">Abastecer</button><button class="b" data-j="vetan">Beber etanol ('+fm(ETANOL.preco)+')</button>';
  if(nearGaragem())h+='<button class="b" data-j="vguarda">Guardar na garagem</button>';
  h+='<button class="b" data-j="vdesce">Descer</button><button class="b" data-x="1">Continuar</button></div>';
  $('bag').innerHTML=h;
}
const carNaRua=()=>carro.reg==='rural'||carro.reg==='favela'?false:carro.reg==='resid'?inAsph(carro.x,carro.y):onRoad(carro.x-1,carro.y-2)&&!patioDentro();
function avisoEstaciona(){
  if(sc==='rural')return 'Desci do carro. Na roça ninguém chama o guincho: ele fica onde está.';
  if(sc==='favela')return 'Desci do carro. Na favela ninguém chama o guincho: ele fica onde está.';
  if(carNaRua())return 'Estacionei na rua. Se o carro ficar aqui por mais de 2 horas, será guinchado. Na calçada ele não é guinchado.';
  if(patioDentro())return 'Desci do carro. Ele fica onde está.';
  return 'Estacionei fora da rua. Aqui ele não é guinchado, mas se eu for para outra região da cidade, ele será.';
}
function descerCarro(){
  const c=[[0,16],[0,-16],[20,0],[-20,0],[14,14],[-14,14],[14,-14],[-14,-14],[0,28],[0,-28]];
  const was=dirigindo;dirigindo=false;carro.loc='rua';carro.reg=sc;carro.x=P.x;carro.y=P.y;
  for(const [dx,dy] of c){if(!hit(P.x+dx,P.y+dy)){P.x+=dx;P.y+=dy;toggleBag();say(avisoEstaciona(),8);return}}
  dirigindo=was;toggleBag();say('Sem espaço para descer aqui. Preciso me afastar de prédios e postes.',4);
}
function guardarCarro(){
  const id=garPerto();if(!id)return;const G=GARS[id];
  if(!garAtiva(id)){toggleBag();return say('A garagem '+G.de+' está trancada: o aluguel está atrasado.',5)}
  dirigindo=false;carro.loc='garagem';carro.gar=id;carro.reg=G.reg;toggleBag();P.x=G.tp[0];P.y=G.tp[1];say('Guardei o carro na garagem '+G.de+'.',4);
}
function entrarCarro(){
  if(dlg||P.dead)return;
  if(P.L>85&&!avisoOk)return avisoBebado(()=>{toggleBag();avisoOk=true;entrarCarro();avisoOk=false});
  dirigindo=true;P.x=carro.x;P.y=carro.y;
  carro.v=0;
  say(carro.gas>0?(cambioManual()?'No volante. Setas movem, F sobe a marcha, Shift desce, E abre o menu do carro.':'No volante. Setas movem, E abre o menu do carro.'):'No volante, mas o tanque está seco.',5);
}
const CAR_SPR={};
function carSprite(k){
  if(CAR_SPR[k]!==undefined)return CAR_SPR[k];
  let out=null;
  try{
    const S=44,C=S/2,th=k*Math.PI/4;
    const mk=()=>{const c=document.createElement('canvas');c.width=S;c.height=S;return c};
    const A=mk(),a=A.getContext('2d');
    const box=(ctx,mx,my,len,wid,col,sy)=>{ctx.save();ctx.translate(C,C+(sy||0));ctx.rotate(th);ctx.fillStyle=col;ctx.fillRect(mx-len/2,my-wid/2,len,wid);ctx.restore()};
    // rodas
    for(const [mx,my] of [[-8,-6],[8,-6],[-8,6],[8,6]]){box(a,mx,my,6,3,'#14141a',1);box(a,mx,my,2,3,'#5a5e66',1)}
    // lateral (extrusão), contorno e carroceria
    box(a,0,0,26,12,'#16222e',2);box(a,0,0,25,11,'#2e4a66',2);
    box(a,0,0,26,12,'#16222e',0);box(a,0,0,25,11,'#4f7191',0);
    box(a,0,-4.5,21,1,'#7aa0c0',0);box(a,0,4.5,21,1,'#3c5a78',0);
    box(a,9,0,7,9,'#5f84a4',0);   // capô
    box(a,10,-2,4,1,'#86a8c4',0);
    box(a,-10,0,5,9,'#456583',0); // porta-malas
    box(a,12,0,1,8,'#c8ccd2',0);box(a,-12,0,1,8,'#4a4e56',0); // para-choques
    // cabine elevada
    box(a,-1,0,12,9,'#1e2c3a',-1);
    box(a,-1,0,12,9,'#2a3a4a',-2);
    box(a,-1.5,0,8,7,'#8fb0c8',-3.5);
    box(a,2,0,2,7,'#c4dceb',-3.5);
    box(a,4.2,-6.1,1.6,1.6,'#16222e',-1);box(a,4.2,6.1,1.6,1.6,'#16222e',-1); // retrovisores
    // faróis e lanternas
    const dot=(mx,my,col)=>box(a,mx,my,2,2.4,col,0);
    dot(12,-3.6,'#f0d060');dot(12,3.6,'#f0d060');dot(-12,-3.6,'#b0343e');dot(-12,3.6,'#b0343e');
    // pixeliza: corta a transparência parcial
    pixelizaAlfa(a,S,S);
    const B=mk(),b=B.getContext('2d');
    b.save();b.translate(C,C+3);b.rotate(th);b.fillStyle='rgba(0,0,0,.35)';b.fillRect(-13,-6,26,12);b.restore();
    b.drawImage(A,0,0);
    out=B;
  }catch(e){out=null}
  CAR_SPR[k]=out;return out;
}
function drawCarro(x,y,a,o,f){drawCarro0(x,y,a,o,f);fumacaCarro(x,y,a)}
function drawCarro0(x,y,a,o,f){
  const k=((Math.round((a||0)/(Math.PI/4))%8)+8)%8,spr=carSprite(k);
  if(spr){g.drawImage(spr,Math.round(x)-22,Math.round(y)-22);return}
  // reserva (sem canvas)
  o=o||'h';f=f||1;
  if(o==='h'){
    R('#1a1a20',x-9,y-7,5,2);R('#1a1a20',x+4,y-7,5,2);R('#1a1a20',x-9,y+5,5,2);R('#1a1a20',x+4,y+5,5,2);
    R('#4a6a8a',x-12,y-5,24,10);R('#5a7a9a',x-12,y-5,24,2);R('#2a3a4a',x-5,y-4,10,8);R('#7aa0b8',x-4,y-3,8,6);
    const fx=f>0?x+10:x-12,rx=f>0?x-12:x+10;
    R('#e8c14a',fx,y-4,2,2);R('#e8c14a',fx,y+2,2,2);R('#a8323e',rx,y-4,2,2);R('#a8323e',rx,y+2,2,2);
  }else{
    R('#1a1a20',x-7,y-9,2,5);R('#1a1a20',x+5,y-9,2,5);R('#1a1a20',x-7,y+4,2,5);R('#1a1a20',x+5,y+4,2,5);
    R('#4a6a8a',x-5,y-12,10,24);R('#5a7a9a',x-5,y-12,2,24);R('#2a3a4a',x-4,y-5,8,10);R('#7aa0b8',x-3,y-4,6,8);
    const fy=f>0?y+10:y-12,ry=f>0?y-12:y+10;
    R('#e8c14a',x-4,fy,2,2);R('#e8c14a',x+2,fy,2,2);R('#a8323e',x-4,ry,2,2);R('#a8323e',x+2,ry,2,2);
  }
}
function abrirBomba(){if(dlg||P.dead)return;bombaView='main';bombaAviso='';bagMode='bomba';bagOpen=true;$('bag').hidden=false;ui=true;renderBomba()}
function renderBomba(){
  const falta=GAS.tanque-carro.gas;
  let h='<div class="it"><b>Bomba · Posto</b><span>'+fm(money)+'</span></div>';
  if(bombaView==='conf'){
    h+='<div class="it"><span>Beber etanol dentro do carro? Vai deixar lento e tonto'+(NT.olho?'.':', e tira 80 de vida: pode te matar.')+' Tem certeza?</span></div>';
    h+='<div class="it"><button class="b" data-j="bsim">Sim, beber</button><button class="b" data-j="bnao">Não</button></div>';
  }else if(bombaView==='lit'){
    h+='<div class="it"><span>Gasolina '+fm(GAS.preco)+'/L · Tanque do carro: '+fL(carro.gas)+'/'+GAS.tanque+' L</span></div>';
    if(falta<.05)h+='<div class="it"><span>Tanque cheio.</span><button class="b" data-j="bnao">Voltar</button></div>';
    else h+='<div class="it"><button class="b" data-j="g1">+1 L</button><button class="b" data-j="g5">+5 L</button><button class="b" data-j="gf">Encher ('+fm(Math.round(falta*GAS.preco))+')</button><button class="b" data-j="bnao">Voltar</button></div>';
  }else{
    if(bombaAviso)h+='<div class="it"><span>'+bombaAviso+'</span></div>';
    h+='<div class="it"><button class="b" data-j="babast">Abastecer</button><button class="b" data-j="bgal">Encher galão ('+fm(GAS.galao*GAS.preco)+')</button><button class="b" data-j="betan">Beber etanol ('+fm(ETANOL.preco)+')</button><button class="b" data-x="1">Sair</button></div>';
  }
  $('bag').innerHTML=h;
}
function bombaGalao(){
  const c=GAS.galao*GAS.preco;
  if(!pack.galao)bombaAviso='Preciso de um galão vazio na mochila. Dá para comprar na loja do posto da área residencial.';
  else if(money<c)bombaAviso='Falta dinheiro. Encher o galão ('+GAS.galao+' L) custa '+fm(c)+'.';
  else{money-=c;pack.galao--;pack.galaoc++;bombaAviso='Galão cheio: '+GAS.galao+' L de gasolina por '+fm(c)+'. Está na mochila.'}
  bombaView='main';renderBomba();
}
function bombaAbastecer(){
  if(!nearBomba()){bombaAviso=carro.loc==='garagem'?'O carro está na garagem. Preciso trazê-lo até a bomba.':(carro.loc==='rua'&&carro.reg===sc?'O carro está longe da bomba. Preciso encostar nele aqui.':carro.reg==='resid'?'Sem o carro aqui, não tem o que abastecer. Meu carro ficou na área residencial.':'Sem o carro aqui, não tem o que abastecer. Meu carro ficou no centro.');return renderBomba()}
  bombaAviso='';bombaView='lit';renderBomba();
}
function bombaEtanol(){
  if(money<ETANOL.preco){bombaAviso='Falta dinheiro. Um gole custa '+fm(ETANOL.preco)+'.';return renderBomba()}
  if(dirigindo){bombaView='conf';return renderBomba()}
  beberEtanol();
}
// efeito do etanol puro (posto) e do álcool de cozinha (farmácia): exatamente o mesmo
function efeitoEtanol(msg,morteUm,morteTres){
  P.L=100;etanol=ETANOL.dur;
  if(NT.olho){ // depois de ver os círculos, o corpo aguenta o etanol: sem dano de vida e sem a morte por repetição
    if(bagOpen)toggleBag();
    return say(msg+' Estranho: o corpo não reclama mais.',7);
  }
  P.V-=ETANOL.vida;
  etLog.push(clock);etLog=etLog.filter(c=>clock-c<=ETANOL.janela*PERIOD);
  if(etLog.length>=ETANOL.mata){P.V=0;morteMsg=morteTres}
  else if(P.V<=0)morteMsg=morteUm;
  if(bagOpen)toggleBag();
  say(msg,7);
}
function beberFluido(){
  if(fluido>0){pack.fluido++;return say('Já estou envenenado. Não dá para piorar.',3)}
  fluido=FLUIDO.dur;P.L=100;
  if(bagOpen)toggleBag();
  say('Fluido de radiador. Gosto de metal, o mundo fica verde e as pernas viram chumbo. Preciso de um remédio, rápido.',8);
}
function beberEtanol(){
  if(money<ETANOL.preco){bombaAviso='Falta dinheiro. Um gole custa '+fm(ETANOL.preco)+'.';bombaView='main';return renderBomba()}
  money-=ETANOL.preco;bombaView='main';bombaAviso='';
  efeitoEtanol('Etanol puro. Queima por dentro, tudo gira e as pernas pesam.','O etanol puro foi demais para o corpo.','Terceiro etanol em três dias. O fígado desistiu.');
}
function abastecer(n){
  const q=Math.min(n,GAS.tanque-carro.gas);
  if(q<.05)return;
  const c=Math.round(q*GAS.preco);
  if(money<c)return say('Falta dinheiro. '+fL(q)+' L custam '+fm(c)+'.');
  money-=c;carro.gas=Math.min(GAS.tanque,carro.gas+q);say('Abasteci '+fL(q)+' L por '+fm(c)+'.');renderBomba();
}
// ===== IGREJA · Missa (cutscene) =====
// Ao tocar na porta da igreja durante o horário da missa, o jogo pergunta se quer assistir. Se sim, toca a cutscene.
(function(){
var SERMOES=[
 'Todo mundo carrega algum peso. Não há vergonha em pedir ajuda para carregar.',
 'O copo promete esquecer, mas devolve tudo no dia seguinte, e ainda cobra juros.',
 'Perdoar a si mesmo não é desculpa, é o primeiro passo para mudar.',
 'Quem cai e levanta uma vez já venceu mais do que quem nunca tentou.',
 'Não precisa mudar a vida inteira hoje. Só o dia de hoje.',
 'Ninguém se salva sozinho. Aceitar a mão de alguém também é coragem.'
];
function slotMissa(){return hora()<12?0:1}
function fimMissa(){return slotMissa()?19.5:10.5}
function chaveMissa(){return day()*2+slotMissa()}
var SERMOESR=[
 'A vida na roça ensina: o que a gente planta com paciência, a gente colhe com gratidão.',
 'Ninguém é tão pequeno que não caiba no abraço de Deus, nem tão sujo que a graça não alcance.',
 'A garrafa é um poço que não mata a sede. Procure a água que sacia de verdade.',
 'Voltar para casa é sempre possível, meu filho. A porta é só encostada.',
 'O que pesa sozinho fica leve quando a gente reparte com alguém.',
 'Cada manhã é uma terra nova para recomeçar.'
];
function ehR(ig){return ig==='R'}
function fimMissaR(){return slotMissa()?18.5:9.5}
function chaveMissaR(){return day()*2+slotMissa()}
function missaPergunta(ig){
  var R_=ehR(ig);
  if(!(R_?missaRural():missaAgora()))return false;
  if((R_?NT.missaUltR:NT.missaUlt)===(R_?chaveMissaR():chaveMissa()))return false; // já assistiu a esta missa: entra normalmente
  if(dlg||P.dead)return true;
  abrirLoja(R_?'missa_qR':'missa_q');return true;
}
window.missaPergunta=missaPergunta;
window.missaPerguntaR=function(){return missaPergunta('R')};
var rlr=renderLojaR,lc=lojaCompra;
renderLojaR=function(){
  if(lojaAtual!=='missa_q'&&lojaAtual!=='missa_qR')return rlr.apply(this,arguments);
  $('bag').innerHTML='<div class="it"><b>'+(lojaAtual==='missa_qR'?'Igrejinha':'Igreja')+'</b><span>A missa está começando. Assistir?</span></div><div class="it"><button class="b" data-j="lr" data-k="1">Assistir à missa</button><button class="b" data-j="lr" data-k="0">Só entrar</button></div>';
};
lojaCompra=function(i){
  if(lojaAtual!=='missa_q'&&lojaAtual!=='missa_qR')return lc.apply(this,arguments);
  var R_=lojaAtual==='missa_qR';
  toggleBag();
  if(i===0)return R_?go('igrejaR',128,148):go('igreja',128,148);
  if(seiBebado())return talk([[R_?'Padre Tomé':'Padre',R_?'Meu filho, nesse estado não dá para ficar na missa. Volte sóbrio, a porta é só encostada.':'Meu jovem, nesse estado não dá para ficar na missa. Volte sóbrio, a porta estará aberta.']]);
  assisteMissa(R_?'R':'C');
};
function assisteMissa(ig){
  var R_=ehR(ig);
  if(R_){NT.missaUltR=chaveMissaR()}else NT.missaUlt=chaveMissa();
  var hoje=day(),primeira=R_||(NT.missaAss=NT.missaAss||[]).every(function(k){return (k>>1)!==hoje}); // só a primeira missa do dia conta
  if(!R_){NT.missaAss.push(chaveMissa());if(NT.missaAss.length>30)NT.missaAss.shift()}
  aulaCena(function(){
    var seg=Math.round(((R_?fimMissaR():fimMissa())-hora())*PERIOD/12);
    for(var i=0;i<seg;i++){P.L=Math.max(0,P.L-PACE.L*suave());P.F=Math.max(0,P.F-(P.L<=0?PACE.F0:P.L>35?PACE.Fn:PACE.Fh));clock+=1}
    NT.missaN=(NT.missaN||0)+1;
    if(R_){
      go('igrejaR',128,148);honraAdd(2);
      var fr=SERMOESR[(NT.missaN-1)%SERMOESR.length];
      lembrar('missar'+NT.missaN,'Padre Tomé','Missa na igrejinha: "'+fr+'"');
      return talk([['Padre Tomé','Que a paz esteja com você, meu filho.'],['Padre Tomé','Hoje falei isto: '+fr],['','(Honra +2)']]);
    }
    go('igreja',128,148);
    relMeet('padre');if(primeira){relAdd('padre',1);honraAdd(2)}
    var f=SERMOES[(NT.missaN-1)%SERMOES.length];
    lembrar('missa'+NT.missaN,'Padre','Missa: "'+f+'"');
    var fala=[['Padre','Que a paz esteja com você.'],['Padre','Hoje falei isto: '+f]];
    if(!primeira)fala.splice(1,0,['Padre','Você já esteve conosco hoje, mas é sempre bem-vindo.']);
    else fala.push(['','(Reputação com o padre +1)']);
    talk(fala);
  });
  cut.tipo='missa';cut.ig=ig;cut.dur=9;
}
// faltas: depois de uma confissão (NT.padArma), a primeira missa que passa sem o jogador custa 2 pontos de reputação com o padre; sem nova confissão, as próximas faltas não custam nada
function verifica(){
  if(!REL.padre||!REL.padre.visto||P.dead||NT.padMorto)return;
  var cur=0,d,s;
  for(d=day();d>=Math.max(1,day()-8)&&!cur;d--){
    if(d%7!==0&&d%7!==3)continue;
    for(s=1;s>=0;s--){if(d<day()||hora()>=(s?19.5:10.5)){cur=d*2+s;break}}
  }
  if(NT.missaChk===undefined){NT.missaChk=cur;return}
  if(cur<=NT.missaChk)return;
  var falta=0;
  for(var k=Math.max(NT.missaChk+1,cur-20);k<=cur;k++){
    var dd=k>>1;if(dd<1||(k&1)===0||(dd%7!==0&&dd%7!==3))continue; // avalia o dia ao fim da missa da noite
    if(!(NT.missaAss||[]).some(function(a){return (a>>1)===dd}))falta++;
  }
  NT.missaChk=cur;
  if(falta&&NT.padArma){NT.padArma=0;relAdd('padre',-2);NT.missaFalta=(NT.missaFalta||0)+1;lembrar('missaf'+cur,'Padre','Faltei à missa. O padre ficou decepcionado.')} // só a 1ª falta depois de uma confissão custa 2; as seguintes não custam nada até confessar de novo
}
setInterval(verifica,1500);
var padreOrig=padre;
padre=function(){
  if(NT.missaFalta&&!dlg&&!P.dead&&!missaAgora()){
    var n=NT.missaFalta;NT.missaFalta=0;relMeet('padre');
    return talk([['Padre','Meu filho, senti a sua falta na Santa Missa.'],['Padre','Faltar é um pecado grave, e isso me entristece. Jesus também espera por você.'],['','(Reputação com o padre -'+(2*n)+')']],padreOrig);
  }
  return padreOrig();
};
// terço branco: o padre entrega ao jogador a indicação para o Gennaro
ITEMS.tercoB={n:'Terço branco',tip:'Sinal do padre; o Gennaro reconhece. Abre a porta da segunda Torre. Não pode ser vendido.',tesouro:true}; // sem "v": nenhum comprador aceita
ICON.tercoB={p:{w:'#f2efe6',s:'#c8c0b0',g:'#e8c14a',o:'#8a8478'},m:['....ss....','...swws...','....ww....','..s.ww.s..','.sw.ww.ws.','.s..gg..s.','.sw.gg.ws.','..sw....ws','...swwws..','....ssss..']};
window.darTerco=function(lem){
  aulaCena(function(){pack.tercoB=(pack.tercoB||0)+1;lembrar('terco','Padre',lem||'O padre me deu um terço branco. Ele disse que o Gennaro vai reconhecer o sinal.');say('Você recebeu: Terço branco.',5)});
  cut.tipo='terco';cut.dur=4.2;
};
window.drawTercoCut=function(){
  var t=cut.t,i,e=function(k){k=Math.max(0,Math.min(1,k));return k*k*(3-2*k)};
  g.setTransform(1,0,0,1,0,0);
  R('#100c16',0,0,240,176);
  g.globalAlpha=.10;for(i=0;i<5;i++)R('#ffd28a',40+i*12,20+i*10,160-i*24,136-i*20);g.globalAlpha=1;
  // mão do padre (manga preta, igual à batina) entra pela direita
  var ph=e(t/.9),pr=e((t-2.2)/.7),px=240-100*ph+60*pr,py=46;
  // mão do jogador sobe pela esquerda-baixo
  var jh=e((t-.5)/.9),jx=96,jy=176-58*jh;
  R('#1b1b20',px,py-8,150,22);R('#2a2a30',px,py-8,150,3);R('#0e0e12',px+6,py-8,3,22);
  R('#c9a07a',px-14,py-3,14,12);R('#b8906a',px-14,py+6,14,3);R('#c9a07a',px-18,py-1,5,3);
  R(AP.J,jx-6,jy+12,34,70);R(AP.JS2,jx-6,jy+12,3,70);
  R('#c9a07a',jx,jy,24,14);R('#b8906a',jx,jy+11,24,3);R('#c9a07a',jx+3,jy-6,4,7);R('#c9a07a',jx+9,jy-8,4,9);R('#c9a07a',jx+15,jy-6,4,7);
  // terço: pendurado na mão do padre e depois caindo na mão do jogador
  var k=e((t-1.5)/.8),ax=(px-12)*(1-k)+(jx+12)*k,ay=(py+8)*(1-k)+(jy-2)*k,sw=Math.sin(t*4)*(1-k*.7);
  for(i=0;i<16;i++){
    var bx=ax+sw*i*.5+Math.sin(i*.5)*1,by=ay+i*3.6*(1-.35*k);
    R(i%4===3?'#e8c14a':'#f2efe6',Math.round(bx),Math.round(by),3,3);R('#00000030',Math.round(bx)+2,Math.round(by)+2,1,1);
  }
  var cx=ax+sw*16*.5,cy=ay+16*3.6*(1-.35*k)+2;
  R('#f2efe6',Math.round(cx),Math.round(cy),3,10);R('#f2efe6',Math.round(cx)-3,Math.round(cy)+3,9,3);R('#e8c14a',Math.round(cx),Math.round(cy)+3,3,3);
  // brilho quando o terço chega à mão
  if(t>2.3&&t<3.4){g.globalAlpha=.8*(1-(t-2.3)/1.1);var br=Math.floor(t*10)%2;R('#fff2c0',jx+8,jy-14,2,6);R('#fff2c0',jx+3,jy-10+br,2,2);R('#fff2c0',jx+18,jy-11-br,2,2);g.globalAlpha=1}
  // legenda
  if(t>2.6){R('#0b0b14',30,146,180,18);R('#e8e0d0',31,147,178,16);R('#0b0b14',32,148,176,14);g.fillStyle='#e8e0d0';g.font='8px Pixelify Sans,monospace';g.textAlign='center';g.fillText('Você recebeu: Terço branco',120,159);g.textAlign='left'}
  var f0=cut.dur-.7;if(t>f0){g.fillStyle='rgba(0,0,0,'+Math.min(1,(t-f0)/.7).toFixed(2)+')';g.fillRect(0,0,240,176)}
};
window.drawMissaCut=function(){
  // A cena usa o desenho real do interior da igreja (centro ou roça): o que se vê aqui é exatamente o que existe lá dentro.
  var tt=cut.t,R_=cut.ig==='R',e=function(k){k=Math.max(0,Math.min(1,k));return k*k*(3-2*k)},z=e((tt-1.2)/4.8),s=1+.7*z,i,y;
  VX0=-4;VX1=244;VY0=-4;VY1=180;
  g.setTransform(1,0,0,1,0,0);R('#0d0b10',0,0,240,176);
  g.setTransform(s,0,0,s,120*(1-s),-22*z);
  if(R_)drawIgrejaRInt();else drawIgrejaInt();
  var b=76,mis=!R_; // centro: o interior já desenha estola e fiéis durante a missa
  if(R_)R('#2f6a3a',118,b-13,4,15),R('#e8c14a',118,b-13,4,1); // estola verde do Padre Tomé
  {
    var cab=['#2a1810','#4a3220','#8a6a44','#d9cfc0','#1a1410'],cor=['#4d5a42','#7a4a3a','#3a5a8a','#6a5a7a','#8a7a4a','#a8323e','#e8e0d0'];
    for(var r=0;r<3;r++)for(var p=0;p<6;p++)for(var bi=0;bi<2;bi++){
      if((r*7+p*3+bi*5)%5===0)continue;
      var bx=R_?(bi?142:28)+5+p*11:(bi?140:24)+4+p*12,by=R_?[86,108,130][r]:[84,106,128][r],nod=(tt>5&&Math.floor(tt*1.5+p+r)%4===0)?1:0;
      R(cab[(r+p+bi)%5],bx+1,by-12+nod,5,4);R(cor[(r*2+p*3+bi)%7],bx,by-8+nod,7,6);
    }
  }
  // o jogador, de costas, no último banco ao lado do corredor
  var jy=R_?130:128,jx=R_?90:92,bow=tt>5.2&&tt<7.2?1:0;
  R('#1a1410',jx+1,jy-12+bow,6,5);R(AP.J,jx,jy-8+bow,8,8);R(AP.JS2,jx,jy-8+bow,1,8);
  // o padre fala: pequenos sinais acima da cabeça
  if(tt>1.5){var q=Math.floor(tt*3)%3;g.globalAlpha=.8;for(i=0;i<=q;i++)R('#fff2c0',126+i*3,b-24-i,2,2);g.globalAlpha=1}
  g.setTransform(1,0,0,1,0,0);
  if(tt<1.2){g.fillStyle='rgba(0,0,0,'+(1-tt/1.2).toFixed(2)+')';g.fillRect(0,0,240,176)}
  var f0=cut.dur-1.2;if(tt>f0){g.fillStyle='rgba(0,0,0,'+Math.min(1,(tt-f0)/1.2).toFixed(2)+')';g.fillRect(0,0,240,176)}
  g.fillStyle='rgba(0,0,0,.12)';g.fillRect(0,0,240,176);
};
})();


// ---------- Tesouros: itens que só servem para vender ou colecionar (ITEMS[k].tesouro=true) ----------
// Cada tesouro que passa pela mochila fica registrado para sempre em NT.tes (o caderno usará isso para a coleção).
(function(){
  window.tesRegistra=function(){
    if(typeof NT!=='object'||!NT||typeof pack!=='object'||!pack)return;
    for(var k in ITEMS)if(ITEMS[k].tesouro&&pack[k]>0){if(!NT.tes)NT.tes={};NT.tes[k]=1}
  };
  setInterval(window.tesRegistra,300);
})();

// ---------- Terço branco: não pode ser vendido (sem "v"), nunca se perde e abre a porta da segunda Torre. Sem diálogos de terço vendido/perdido. ----------

