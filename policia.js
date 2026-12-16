// ===== POLÍCIA: níveis de procurado (branco, amarelo, vermelho) e perseguição a pé =====
// Tempo do procurado em "horas" do jogo (1 h = 25 s). A busca termina sozinha quando o tempo acaba e o nível zera.
const PROC_H=[0,3,6,10];          // duração por nível
const PROC_QTD=[0,2,4,6];         // policiais de busca na área
const PROC_VEL=[0,.8,.9,1];       // velocidade da perseguição, em fração da velocidade do jogador
const PROC_VER=[0,70,85,100];     // até onde o policial enxerga
const PROC_CARS=[0,1,2,3];        // viaturas de busca por nível
const PROC_VELC=[0,60,78,96];     // velocidade da viatura na perseguição (px/s; o jogador faz uns 34 na 1ª marcha e passa de 100 na 4ª)
const PROC_VELP=[0,95,115,135];   // velocidade da viatura quando o jogador está a pé (ele consegue fugir dela, então ela corre mais para os policiais descerem)
const PROC_VERC=[0,90,110,130];   // até onde a viatura enxerga
const PROC_COR=['','#f4f4f4','#f2c21b','#e8343a'];

// ---------- ficha: crimes acumulados ----------
// A ficha guarda quantos crimes o jogador cometeu. Cada 5 crimes somam +1 ao nível de procurado de qualquer novo crime (máx. 3).
// Fica limpa ao pagar multa/ser preso, ou depois de 7 dias sem crime com honra acima de 25.
const FICHA_DIAS=7,FICHA_HONRA=25,FICHA_CADA=5,FICHA_H=1.5;
function fichaN(){
  if(procCrimes>0&&honra>FICHA_HONRA&&procCrimeDia>=0&&day()-procCrimeDia>=FICHA_DIAS)procCrimes=0;
  return procCrimes;
}
function polCrime(){fichaN();procCrimes++;procCrimeDia=day()}
function fichaLimpa(){procCrimes=0;procViaFicha=false}
window.fichaN=fichaN;window.polCrime=polCrime;window.fichaLimpa=fichaLimpa;
// honra abaixo de 20 com a ficha suja: o policial (ou viatura) comum que te enxerga vira perseguição, nível 1 e mais curta
const FICHA_VE_PED=45,FICHA_VE_CAR=50; // distância (px) em que a polícia comum te reconhece com honra baixa e ficha suja (antes 85 e 95)
function polFichaVigia(){
  if(!honraSuja()||ehProcurado()||P.dead||(sc!=='city'&&sc!=='resid'))return;
  const perto=(x,y,r)=>Math.hypot(x-P.x,y-P.y)<r&&x>cam-8&&x<cam+VW+8&&y>camY-4&&y<camY+190&&polVe(x,y,P.x,P.y);
  let viu=false;
  for(const o of PED)if(o.pol&&!o.busca&&!o.conv&&!o.caido&&!o.dead){const [x,y]=pedPos(o);if(perto(x,y,FICHA_VE_PED)){viu=true;break}}
  if(!viu)for(const o of CARS)if(o.pol&&!o.busca&&!o.dead){const [x,y]=carPos(o);if(perto(x,y,FICHA_VE_CAR)){viu=true;break}}
  if(!viu)return;
  procSobe(1,FICHA_H);procViaFicha=true;procMot='Eu conheço a sua ficha';
  say('A polícia te reconheceu! Fuja!',4);
}
window.polFichaVigia=polFichaVigia;
// aba Documentos: "Diplomas" e "Ficha Criminal" são documentos que se expandem com um botão
var mmExp={dipl:false,ficha:false};
function expBtn(k){return '<button class="b" data-exp="'+k+'">'+(mmExp[k]?'Recolher':'Expandir')+'</button>'}
function diplomasDocHtml(){
  const L=[];if(docs.diploma)L.push('Ofícios da Construção');if(docs.diplomaMus)L.push('Iniciação Musical');
  let h='<div class="row">'+ico('docs',26)+'<span class="g">Diplomas</span>'+expBtn('dipl')+'</div>';
  if(mmExp.dipl)h+='<div class="lb">'+(L.length?L.map(x=>'<span>'+x+'</span>').join(''):'<span>Você não tem diplomas.</span>')+'</div>';
  return h;
}
// ficha criminal: só os crimes ativos (ficha limpa mostra 0) e o nível de procurado; a explicação fica atrás do botão
function fichaDocHtml(){
  const n=fichaN(),nv=nivelProc(),NOME=['não','nível 1 (branco)','nível 2 (amarelo)','nível 3 (vermelho)'];
  const cor=nv?' style="color:'+PROC_COR[nv]+'"':'';
  let h='<div class="row">'+ico('docs',26)+'<span class="g">Ficha Criminal</span><span class="d">crimes ativos: '+n+'</span>'+expBtn('ficha')+'</div>'
    +'<div class="row"><span class="g">Procurado</span><span class="d"'+cor+'>'+NOME[nv]+'</span></div>';
  if(mmExp.ficha)h+='<div class="lb"><span class="d">Como funciona</span><span>Crimes entram na ficha. A cada 5 ativos, o próximo te deixa mais procurado. Para limpar a ficha, é só ficar um tempo sem cometer delitos. Ficha suja e honra baixa: a polícia te persegue. Procurado: só dá para se esconder em casa.</span></div>';
  return h;
}
window.fichaDocHtml=fichaDocHtml;window.diplomasDocHtml=diplomasDocHtml;
document.getElementById('mm').addEventListener('click',e=>{const k=e.target.dataset&&e.target.dataset.exp;if(k&&k in mmExp){mmExp[k]=!mmExp[k];renderBag()}});
// sobe o nível (nunca desce) e renova o tempo; os policiais e pedestres que estão na tela viram os da busca
function procSobe(n,horas){
  if(!ehProcurado()){procNivel=0;procViaFicha=false} // a contagem de atropelamentos já foi zerada em infracao()
  procNivel=Math.max(procNivel,n);
  procurado=Math.max(procurado,clock+(horas||PROC_H[procNivel])*PERIOD/12);
  procLocal={sc:sc,x:P.x,y:P.y,env:0};
  polPromove();
}
// quem já está na tela continua onde está, só muda de função; os policiais comuns fora da tela somem em silêncio
function polPromove(){
  if(sc!=='city'&&sc!=='resid')return;
  let fx=PED.filter(q=>q.fixo).length;
  for(const o of PED){
    if(o.caido||o.dead||o.livre)continue;
    if(o.pol){
      if(pedVisivel(o)){
        const [x,y]=pedPos(o);
        Object.assign(o,{livre:true,busca:true,x,y,l:[o.l[0]],novo:false,v:0,estado:'busca',alvo:null,wp:null,wpT:0,stuck:0,perdeu:0,alerta:0});
        if(procLocal&&procLocal.sc===sc&&procLocal.env<2){o.alvo={x:procLocal.x,y:procLocal.y};procLocal.env++}
      }else o.dead=true;
    }else if(!o.fixo&&pedVisivel(o)&&fx<14){o.fixo=true;fx++}
  }
  let fc=CARS.filter(q=>q.fixo).length;
  for(const o of CARS){
    if(o.dead||o.busca)continue;
    if(o.pol){
      if(carVis(o)){
        Object.assign(o,{busca:true,fixo:true,estado:'busca',wp:null,wpT:0,perdeu:0,alerta:0,desT:0,uT:0,vm:45});
        if(procLocal&&procLocal.sc===sc&&!procLocal.carro){o.alvo={x:procLocal.x,y:procLocal.y};procLocal.carro=1}
      }else o.dead=true;
    }else if(!o.fixo&&carVis(o)&&fc<6){o.fixo=true;fc++}
  }
}
// linha de visão: nenhum bloco sólido entre os dois pontos
function polVe(x0,y0,x1,y1){
  const c=SC[sc],d=Math.hypot(x1-x0,y1-y0),n=Math.floor(d/3);
  for(let k=1;k<n;k++){
    const f=k/n,x=x0+(x1-x0)*f,y=y0+(y1-y0)*f;
    if(c.walk&&!inW(c.walk,x,y))return false;
    for(const r of c.sol)if(x>=r[0]&&x<r[0]+r[2]&&y>=r[1]&&y<r[1]+r[3])return false;
  }
  return true;
}
var polSpT=0;
// distância mínima: a polícia de busca nunca nasce nem fica a menos de POL_DMIN px do jogador ao ele chegar na rua,
// e nos primeiros POL_GRACA s ninguém o enxerga nem prende (dá tempo de reagir e fugir, em qualquer nível de procurado)
const POL_DMIN=110,POL_GRACA=1.8;
var polGraca=0;
window.POL_DMIN=POL_DMIN;
// repõe os policiais de busca pela borda da tela, nunca no meio dela
// há policial (a pé ou de viatura) com o jogador à vista agora?
function policiaVendo(){return PED.some(o=>o.busca&&!o.caido&&!o.dead&&o.estado==='persegue')||CARS.some(o=>o.busca&&!o.dead&&o.estado==='persegue')}
window.policiaVendo=policiaVendo;
// policial a pé não desvia do trânsito: carro em movimento que o atinge derruba; outro policial chega mais tarde
function polAtropelado(o){
  for(const c of CARS){
    if(c.busca||c.dead||!(c.v>6))continue;
    const [cx,cy]=carPos(c),[bw,bh]=carBoxN(c);
    if(Math.abs(o.x-cx)<bw+2&&Math.abs(o.y-cy)<bh+3){
      o.caido=true;o.conv=false;c.stop=1.4;
      polSpT=Math.max(polSpT,12+Math.random()*6); // a reposição demora
      return true;
    }
  }
  return false;
}
function polSpawn(dt){
  if(polGraca>0)polGraca=Math.max(0,polGraca-dt);
  if(!ehProcurado()||(sc!=='city'&&sc!=='resid'))return;
  polCarSpawn(dt);
  polSpT-=dt;if(polSpT>0)return;
  const n=nivelProc(),atual=PED.filter(o=>o.busca&&!o.caido&&!o.dead&&o.estado!=='sai').length;
  if(atual>=PROC_QTD[n]){polSpT=1;return}
  polSpT=1.2+Math.random()*1.8;
  const ls=PEDL.filter(l=>!l[4]&&(l[0]==='h'?(l[1]>camY-4&&l[1]<camY+186):(l[1]>cam-4&&l[1]<cam+VW+4)));
  if(!ls.length)return;
  const l=ls[Math.floor(Math.random()*ls.length)],lado=Math.random()<.5?1:-1;
  const p=l[0]==='h'?(lado>0?cam-16:cam+VW+16):(lado>0?camY-16:camY+192);
  if(p<l[2]||p>l[3])return;
  const [x,y]=l[0]==='h'?[p,l[1]]:[l[1],p];
  if(hit(x,y)||pedBeco(x,y)||Math.hypot(x-P.x,y-P.y)<POL_DMIN)return;
  const pk=a=>a[Math.floor(Math.random()*a.length)];
  const o={livre:true,busca:true,pol:true,x,y,l:[l[0]],d:lado,v:0,t:Math.random()*5,nome:'Policial',skin:pk(PEDPAL.skin),hair:'#14110e',shirt:'#2a3f6e',pants:'#1c2230',bag:false,hat:true,estado:'busca',alvo:null,wp:null,wpT:0,stuck:0,perdeu:0,alerta:0};
  if(procLocal&&procLocal.sc===sc&&procLocal.env<2){o.alvo={x:procLocal.x,y:procLocal.y};procLocal.env++}
  PED.push(o);
}
function polNovoWp(o){
  const n=Math.max(1,nivelProc());
  for(let i=0;i<10;i++){
    const perto=Math.random()<.6,a=Math.random()*6.283,r=perto?40+Math.random()*130:50+Math.random()*80;
    const bx=perto?P.x:o.x,by=perto?P.y:o.y,x=bx+Math.cos(a)*r,y=by+Math.sin(a)*r;
    if(!hit(x,y)){o.wp={x,y};break}
  }
  o.wpT=5+Math.random()*4;o.stuck=0;
}
// um passo do policial de busca: patrulha, vê o jogador, persegue, perde de vista, volta a procurar
function polBuscaStep(o,dt){
  if(ui||dlg||P.dead)return;
  if(polAtropelado(o))return;
  o.t+=dt;o.alerta=Math.max(0,o.alerta-dt);
  const n=Math.max(1,nivelProc()),dx=P.x-o.x,dy=P.y-o.y,dist=Math.hypot(dx,dy);
  let vx=0,vy=0,sp=30;
  if(!ehProcurado())o.estado='sai';
  if(o.estado==='sai'){
    const ax=o.x-(cam+VW/2),ay=o.y-(camY+88),m=Math.hypot(ax,ay)||1;vx=ax/m;vy=ay/m;sp=24;
    if(!pedVisivel(o)){o.dead=true;return}
  }else{
    const ve=polGraca<=0&&dist<PROC_VER[n]&&polVe(o.x,o.y,P.x,P.y);
    if(ve){
      if(o.estado!=='persegue'){o.estado='persegue';o.alerta=1.1}
      o.perdeu=0;o.ult={x:P.x,y:P.y};
    }else if(o.estado==='persegue'){
      o.perdeu+=dt;
      if(o.perdeu>3.5){o.estado='busca';o.alvo=o.ult;o.alvoT=0}
    }
    if(o.estado==='persegue'){
      sp=60*PROC_VEL[n];
      let tx=P.x,ty=P.y;if(!ve&&o.ult){tx=o.ult.x;ty=o.ult.y}
      const ux=tx-o.x,uy=ty-o.y,um=Math.hypot(ux,uy)||1;vx=ux/um;vy=uy/um;
      if(Math.abs(dx)<9&&Math.abs(dy)<7&&!viagem&&!cela.on){procMot=procMot||'Você é o procurado';punir(procMot,procReb);return}
    }else{
      if(o.alvo){
        const ax=o.alvo.x-o.x,ay=o.alvo.y-o.y,am=Math.hypot(ax,ay);o.alvoT=(o.alvoT||0)+dt;
        if(am<8||o.alvoT>14){o.alvo=null;o.alvoT=0}else{vx=ax/am;vy=ay/am;sp=46}
      }
      if(!o.alvo){
        if(!o.wp||o.wpT<=0||Math.hypot(o.wp.x-o.x,o.wp.y-o.y)<8||o.stuck>.9)polNovoWp(o);
        o.wpT-=dt;
        if(o.wp){const ax=o.wp.x-o.x,ay=o.wp.y-o.y,am=Math.hypot(ax,ay)||1;vx=ax/am;vy=ay/am;sp=34}
      }
    }
  }
  if(vx||vy){
    if(o.desvT>0){o.desvT-=dt;const t=vx;vx=-vy*o.desvS;vy=t*o.desvS}
    const x0=o.x,y0=o.y,nx=o.x+vx*sp*dt,ny=o.y+vy*sp*dt;
    if(!hit(nx,o.y))o.x=nx;
    if(!hit(o.x,ny))o.y=ny;
    const mv=Math.hypot(o.x-x0,o.y-y0);
    o.stuck=mv<sp*dt*.35?o.stuck+dt:Math.max(0,o.stuck-dt*2);
    if((o.estado==='persegue'||o.estado==='sai')&&o.stuck>.3&&!(o.desvT>0)){o.desvT=.8;o.desvS=Math.random()<.5?1:-1;o.stuck=0}
    o.l[0]=Math.abs(vx)>=Math.abs(vy)?'h':'v';o.d=(o.l[0]==='h'?vx:vy)>=0?1:-1;
  }
}
// ---------- viaturas de busca ----------
var polSpC=0;
function polCarSpawn(dt){
  polSpC-=dt;if(polSpC>0)return;
  const n=nivelProc(),atual=CARS.filter(o=>o.busca&&!o.dead).length;
  if(atual>=PROC_CARS[n]){polSpC=1;return}
  polSpC=2+Math.random()*2;
  const cand=[];
  for(const ax of ['h','v'])for(const rd of ax==='h'?HR:VR)for(const d of [1,-1]){
    const hz=ax==='h',fx=carFx(ax,rd,d);
    if(!(hz?(fx>camY-6&&fx<camY+182):(fx>cam-6&&fx<cam+VW+6)))continue;
    const p=hz?(d>0?cam-34:cam+VW+34):(d>0?camY-34:camY+210);
    const lo=hz?rd.a:rd.y0,hi=hz?rd.b:rd.y1;
    if(Math.hypot((hz?p:fx)-P.x,(hz?fx:p)-P.y)<POL_DMIN)continue;
    if(p>=lo&&p<=hi&&!CARS.some(c=>c.rd===rd&&c.ax===ax&&c.d===d&&Math.abs(c.p-p)<60))cand.push([ax,rd,d,fx,p]);
  }
  if(!cand.length)return;
  const [ax,rd,d,fx,p]=cand[Math.floor(Math.random()*cand.length)];
  const o={ax,rd,p,d,f:fx,v:36,vm:45,t:0,novo:true,stop:0,mod:'viat',col:'#e4e6ea',pol:true,busca:true,fixo:true,estado:'busca',wp:null,wpT:0,perdeu:0,alerta:0,desT:0,uT:0};
  if(procLocal&&procLocal.sc===sc&&!procLocal.carro){o.alvo={x:procLocal.x,y:procLocal.y};procLocal.carro=1}
  CARS.push(o);
}
function polCarAlvo(o){
  if(o.estado==='persegue')return o.ult||{x:P.x,y:P.y};
  return o.alvo||o.wp||null;
}
// nos cruzamentos a viatura de busca vira na direção do alvo (o normal é virar ao acaso)
const _carViraPol=carVira;
carVira=function(o,p0){
  const t=o.busca?polCarAlvo(o):null;
  if(!t)return _carViraPol(o,p0);
  const hz=o.ax==='h',rd=o.rd;
  if(hz){
    for(const q of VR){
      if(!(q.x[0]>=rd.a&&q.x[1]<=rd.b&&o.f>=q.y0&&o.f<=q.y1))continue;
      for(const X of q.x){
        if(!((p0-X)*(o.p-X)<=0&&p0!==o.p)||o.skp===X)continue;
        const nd=X===q.x[0]?1:-1,ok=nd>0?q.y1-o.f>20:o.f-q.y0>20,forced=(o.d>0?rd.b-X:X-rd.a)<20;
        const dy=t.y-o.f,dx=t.x-o.p,quer=dy*nd>12&&Math.abs(dy)>=Math.abs(dx)*.5;
        if(ok&&(forced||quer)){const y=o.f;o.ax='v';o.rd=q;o.d=nd;o.p=y;o.f=X;o.skp=y;return}
      }
    }
  }else{
    for(const q of HR){
      if(!(o.f>=q.a&&o.f<=q.b&&q.y[1]>=rd.y0&&q.y[0]<=rd.y1))continue;
      for(const Y of q.y){
        if(!((p0-Y)*(o.p-Y)<=0&&p0!==o.p)||o.skp===Y)continue;
        const nd=Y===q.y[0]?1:-1,ok=nd>0?q.b-o.f>20:o.f-q.a>20,forced=(o.d>0?rd.y1-Y:Y-rd.y0)<20;
        const dx=t.x-o.f,dy=t.y-o.p,quer=dx*nd>12&&Math.abs(dx)>=Math.abs(dy)*.5;
        if(ok&&(forced||quer)){const x=o.f;o.ax='h';o.rd=q;o.d=nd;o.p=x;o.f=Y;o.skp=x;return}
      }
    }
  }
};
function polCarWp(o){
  const a=Math.random()*6.283,r=80+Math.random()*200;
  o.wp={x:P.x+Math.cos(a)*r,y:P.y+Math.sin(a)*r};o.wpT=8+Math.random()*4;
}
// um passo da viatura de busca: roda procurando, enxerga, persegue e prende ao encostar; a pé, os policiais descem dela
function polCarStep(o,dt){
  if(!ehProcurado()){o.busca=false;o.fixo=false;o.estado=null;o.vm=40+Math.random()*10;return}
  const n=Math.max(1,nivelProc()),[x,y]=carPos(o),dx=P.x-x,dy=P.y-y,dist=Math.hypot(dx,dy);
  o.alerta=Math.max(0,(o.alerta||0)-dt);o.desT=Math.max(0,(o.desT||0)-dt);
  const ve=polGraca<=0&&dist<PROC_VERC[n]&&polVe(x,y,P.x,P.y);
  if(ve){
    if(o.estado!=='persegue'){o.estado='persegue';o.alerta=1.1}
    o.perdeu=0;o.ult={x:P.x,y:P.y};
  }else if(o.estado==='persegue'){
    o.perdeu+=dt;
    if(o.perdeu>4){o.estado='busca';o.alvo=o.ult;o.alvoT=0}
  }
  if(o.estado==='persegue'){
    o.vm=dirigindo?PROC_VELC[n]:PROC_VELP[n];
    const [pw,ph]=dirigindo?carBox(carro.o):[5,4],[bw,bh]=carBoxN(o);
    if(ve&&Math.abs(dx)<pw+bw+5&&Math.abs(dy)<ph+bh+5&&!viagem&&!cela.on&&!dlg&&!ui&&!P.dead){procMot=procMot||'Você é o procurado';punir(procMot,procReb);return}
    // a pé e fora do alcance da rua: os policiais descem e vão a pé
    if(ve&&!dirigindo&&dist<75&&o.desT<=0&&PED.filter(q=>q.busca&&!q.caido&&!q.dead).length<PROC_QTD[n]+2){
      o.desT=25;o.stop=2.5;
      for(let i=0;i<2;i++){
        const pk=a=>a[Math.floor(Math.random()*a.length)];
        const e={livre:true,busca:true,pol:true,x:x+(i?7:-7),y:y+(o.ax==='h'?(dy>0?9:-9):0),l:['h'],d:1,v:0,t:Math.random()*5,nome:'Policial',skin:pk(PEDPAL.skin),hair:'#14110e',shirt:'#2a3f6e',pants:'#1c2230',bag:false,hat:true,estado:'persegue',alvo:null,wp:null,wpT:0,stuck:0,perdeu:0,alerta:1,ult:{x:P.x,y:P.y}};
        PED.push(e);
      }
    }
  }else{
    o.vm=o.alvo?55:45;
    if(o.alvo){
      o.alvoT=(o.alvoT||0)+dt;
      if(Math.hypot(o.alvo.x-x,o.alvo.y-y)<50||o.alvoT>25){o.alvo=null;o.alvoT=0}
    }
    if(!o.alvo){
      o.wpT=(o.wpT||0)-dt;
      if(!o.wp||o.wpT<=0||Math.hypot(o.wp.x-x,o.wp.y-y)<40)polCarWp(o);
    }
  }
  // indo na direção contrária ao alvo por muito tempo: faz o retorno
  const t=polCarAlvo(o);
  if(t){
    const ao=(o.ax==='h'?t.x-o.p:t.y-o.p)*o.d;
    o.uT=ao<-60?(o.uT||0)+dt:0;
    if(o.uT>1.6){o.d*=-1;o.uT=0}
  }
}
window.polCarStep=polCarStep;
const _drawCarsPol=drawCars;
drawCars=function(frente){
  _drawCarsPol(frente);
  if(frente===true)return;
  for(const o of CARS){
    if(!o.busca||!(o.alerta>0)||!carVis(o))continue;
    const [x,y]=carPos(o);R('#e8343a',Math.round(x)-1,Math.round(y)-27,2,5);R('#e8343a',Math.round(x)-1,Math.round(y)-20,2,2);
  }
};
window.polBuscaStep=polBuscaStep;window.polSpawn=polSpawn;
// o "!" vermelho sobre quem acabou de te ver
const _drawPedsPol=drawPeds;
drawPeds=function(frente){
  _drawPedsPol(frente);
  if(frente===true)return;
  for(const o of PED){
    if(!o.busca||!(o.alerta>0)||!pedVisivel(o))continue;
    const x=Math.round(o.x),y=Math.round(o.y);
    R('#e8343a',x-1,y-31,2,5);R('#e8343a',x-1,y-24,2,2);
  }
};
// texto do procurado no painel: a cor muda com o nível e pisca quando alguém está te perseguindo
window.procTxt=function(){
  const n=nivelProc(),pers=PED.some(o=>o.busca&&o.estado==='persegue')||CARS.some(o=>o.busca&&o.estado==='persegue'),h=Math.ceil((procurado-clock)/(PERIOD/12)*10)/10;
  const st='color:'+PROC_COR[n]+(pers&&Math.floor(performance.now()/180)%2?';opacity:.3':'');
  return ' · <b class="proc" data-n="'+n+'" style="'+st+'">PROCURADO ('+h+'h)</b>';
};
// o valor do que foi levado sem pagar entra na hora de decidir o nível
const _caloteSaiPol=caloteSai;
caloteSai=function(){
  try{window._caloteReais=((sc==='shop'||sc==='mercR'||sc==='esqC')?cestaTotal():sc==='temtudo'?ttTotal():fcestaTotal())/100}catch(e){window._caloteReais=0}
  try{return _caloteSaiPol.apply(this,arguments)}finally{window._caloteReais=0}
};
// o que gera cada nível: roubo pequeno (abaixo de R$ 20) = 1; atropelamento ou roubo de R$ 20 a 50 = 2;
// 2 roubos pequenos no dia = 2; 4 no dia = 3; 3 atropelamentos ou roubo acima de R$ 50 = 3
infracao=function(motivo,dh,visto,reb,horas){
  honraAdd(-dh);procMot=motivo;procReb=!!reb;
  if(visto)return punir(motivo,reb);
  if(!ehProcurado()){procNivel=0;procAtrop=0}
  let n=1;
  if(motivo==='Atropelamento'){procAtrop++;n=procAtrop>=3?3:2}
  else if(motivo==='Saiu sem pagar'){
    const r=window._caloteReais||0;
    if(r<20){
      if(procRoubosDia!==day()){procRoubosDia=day();procRoubos=0}
      procRoubos++;n=procRoubos>=4?3:procRoubos>=2?2:1;
    }else n=r>50?3:2;
  }
  polCrime();n=Math.min(3,n+Math.floor(fichaN()/FICHA_CADA)); // cada 5 crimes na ficha: +1 nível, seja qual for o crime
  procSobe(n);procViaFicha=false;
  say('Você é procurado pela polícia. Fuja dos policiais e se esconda: nenhum lugar vai te receber, só sua casa.',6);
};
// ao chegar na rua procurado (saindo de uma loja, por exemplo): quem estiver perto demais some, e a reposição vem pelas bordas
const _goPol=go;
go=function(s,x,y){
  const antes=sc,r=_goPol.apply(this,arguments);
  try{
    if(ehProcurado()&&!P.dead&&sc!==antes&&(sc==='city'||sc==='resid')){
      polGraca=POL_GRACA;polSpT=Math.max(polSpT,2.5);polSpC=Math.max(polSpC,3);
      for(const o of PED)if(o.busca&&!o.caido&&!o.dead&&Math.hypot((o.x||0)-P.x,(o.y||0)-P.y)<POL_DMIN)o.dead=true;
      for(const o of CARS)if(o.busca&&!o.dead){const [cx,cy]=carPos(o);if(Math.hypot(cx-P.x,cy-P.y)<POL_DMIN)o.dead=true}
    }
  }catch(e){}
  return r;
};
const _resetPol=reset;
reset=function(){polGraca=0;procCrimes=0;procCrimeDia=-1;procViaFicha=false;procNivel=0;procAtrop=0;procRoubos=0;procRoubosDia=-1;procLocal=null;polSpT=0;return _resetPol.apply(this,arguments)};
