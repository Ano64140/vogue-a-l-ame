import {Game} from './engine.mjs';
const $=id=>document.getElementById(id);
const game=new Game();
let last=0,previousPhase='intro',previousReady=false,best=0,muted=true,audio,manualPause=false,armUntil=0,feedbackTimer;
try{best=Number(localStorage.getItem('vogue-best'))||0;}catch{}
$('record').textContent=best?`Le record de la terrasse : ${best} cigarette${best>1?'s':''}.`:'';
function resize(){ $('scene').setAttribute('viewBox',matchMedia('(max-width: 700px)').matches?'190 0 650 620':'0 0 1000 620'); }
resize();window.addEventListener('resize',resize);
function beep(frequency=580,duration=.08){
  if(muted)return;
  try{audio??=new(window.AudioContext||window.webkitAudioContext)();audio.resume();const o=audio.createOscillator(),g=audio.createGain();o.connect(g);g.connect(audio.destination);o.type='sine';o.frequency.setValueAtTime(frequency,audio.currentTime);g.gain.setValueAtTime(.055,audio.currentTime);g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+duration);o.start();o.stop(audio.currentTime+duration);}catch{}
}
$('sound').addEventListener('click',()=>{muted=!muted;$('sound').setAttribute('aria-pressed',String(!muted));$('sound').setAttribute('aria-label',muted?'Activer le son':'Couper le son');document.querySelector('.sound-off').hidden=!muted;beep();});
function start(){game.start();manualPause=false;previousPhase='playing';$('overlay').hidden=true;$('intro-card').classList.remove('paused');document.querySelector('.game-area').classList.remove('resting');$('pause').disabled=false;$('pause').textContent='Ⅱ';$('pause').setAttribute('aria-label','Mettre en pause');$('grab').disabled=false;$('effects').replaceChildren();armUntil=0;last=performance.now();beep(400,.12);$('grab').focus({preventScroll:true});}
$('start').addEventListener('click',()=>{if(manualPause)togglePause();else if(game.phase==='intro'||game.phase==='finished')start();});
function announce(text){clearTimeout(feedbackTimer);$('feedback').textContent=text;$('feedback').classList.remove('show');void $('feedback').offsetWidth;$('feedback').classList.add('show');feedbackTimer=setTimeout(()=>$('feedback').classList.remove('show'),900);}
function grab(){
  const result=game.grab();
  if(result==='ignored')return;
  $('grab').classList.add('pressed');setTimeout(()=>$('grab').classList.remove('pressed'),130);
  if(result==='caught'){
    armUntil=performance.now()+360;
    announce(game.streak>=3?`+1 clope · ${game.streak} à la suite !`:'+1 glaçon, +1 clope !');
    beep(740,.1);setTimeout(()=>beep(980,.13),80);
    const cube=document.createElementNS('http://www.w3.org/2000/svg','use');cube.setAttribute('href','#ice');cube.setAttribute('x',String(game.waiterX-116));cube.setAttribute('y','240');cube.classList.add('ice-particle');$('effects').append(cube);setTimeout(()=>cube.remove(),700);
    if(navigator.vibrate)navigator.vibrate(25);
  }else if(result==='already'){announce('Un seul glaçon par passage !');}
  else{announce(game.waiterX>790?'Un peu de patience…':'Trop tard, le prochain !');beep(180,.1);}
}
$('grab').addEventListener('pointerdown',event=>{event.preventDefault();grab();});
$('grab').addEventListener('click',event=>{if(event.detail===0)grab();});
window.addEventListener('keydown',event=>{if((event.code==='Space'||event.code==='Enter')&&event.target===$('grab')){event.preventDefault();if(!event.repeat)grab();}if(event.code==='Escape'&&['playing','rest'].includes(game.phase))togglePause();});
function togglePause(){
  if(!['playing','rest'].includes(game.phase))return;
  manualPause=!manualPause;game.suspended=manualPause||document.hidden;
  $('pause').textContent=manualPause?'▶':'Ⅱ';$('pause').setAttribute('aria-label',manualPause?'Reprendre':'Mettre en pause');
  if(manualPause){showCard('ON PREND SON TEMPS','Un instant…','Le serveur vous attend.<br>Reprenez quand vous voulez.','Reprendre',false);$('overlay-note').textContent='Le chronomètre est arrêté.';$('overlay').hidden=false;}
  else{$('overlay').hidden=game.phase==='playing';if(game.phase==='rest')showRest();last=performance.now();}
}
$('pause').addEventListener('click',togglePause);
document.addEventListener('visibilitychange',()=>{game.suspended=document.hidden||manualPause;last=performance.now();});
function showCard(eyebrow,title,copy,button,disabled){$('overlay-eyebrow').textContent=eyebrow;$('overlay-title').innerHTML=title;$('overlay-copy').innerHTML=copy;$('instructions').hidden=true;$('start').textContent=button;$('start').disabled=disabled;$('overlay').hidden=false;}
function showRest(){document.querySelector('.game-area').classList.add('resting');showCard('LE SERVICE EST TERMINÉ','Pause clope<span class="title-dot">.</span>',`<strong>${game.score} cigarette${game.score!==1?'s':''}</strong> dans la poche.<br>Le rosé peut attendre un instant.`,`On souffle… ${Math.ceil(game.remaining)} s`,true);$('overlay-note').textContent='15 secondes de pause avant de retourner à table.';$('record').textContent=game.score>=best&&game.score>0?'Nouveau record de la terrasse !':`Record de la terrasse : ${best} cigarette${best!==1?'s':''}.`;}
function finish(){
  showCard('ON REMET ÇA ?','La belle vie<span class="title-dot">.</span>',`<strong>${game.score} glaçon${game.score!==1?'s':''}, ${game.score} cigarette${game.score!==1?'s':''}.</strong><br>${game.score>=10?'Le serveur n’a rien vu venir.':game.score>=5?'Vous avez le coup de main.':'Le prochain déjeuner sera le bon.'}`,'Retour à table',false);
  $('overlay-note').textContent='Un nouveau service de 45 secondes vous attend.';$('pause').disabled=true;
}
function frame(now){
  const dt=last?Math.min((now-last)/1000,.1):0;last=now;game.update(dt);
  if(previousPhase!==game.phase){
    if(game.phase==='rest'){if(game.score>best){best=game.score;try{localStorage.setItem('vogue-best',String(best));}catch{}}showRest();beep(330,.25);}
    if(game.phase==='finished')finish();previousPhase=game.phase;
  }
  $('time').textContent=String(Math.ceil(game.remaining));$('score').textContent=String(game.score);$('clock-label').textContent=game.phase==='rest'?'PAUSE CLOPE':'SERVICE';
  if(game.phase==='rest'&&!manualPause)$('start').textContent=`On souffle… ${Math.ceil(game.remaining)} s`;
  $('grab').disabled=game.phase!=='playing'||game.suspended;
  const ready=game.canCatch;
  $('cue').classList.toggle('ready',ready);$('grab').classList.toggle('ready',ready);
  $('cue').textContent=ready?'À portée ! Touchez la main.':game.caught?'Merci pour le glaçon !':game.waiterX<560?'Il revient avec une autre tournée…':'Le serveur arrive…';
  $('hint').textContent=ready?'C’est le moment !':'Attendez le bon moment.';$('combo').textContent=game.streak>1?`${game.streak} prises à la suite !`:'Un glaçon = une clope.';
  if(ready&&!previousReady)beep(540,.035);previousReady=ready;
  const x=game.phase==='intro'?830:game.waiterX;
  $('waiter').setAttribute('transform',`translate(${x.toFixed(2)} ${Math.sin(game.elapsed*12)*2})`);
  const step=Math.sin(game.elapsed*13)*15;
  $('leg-left').setAttribute('d',`M-17 366l${-13+step} 72`);$('leg-right').setAttribute('d',`M17 366l${20-step} 72`);
  $('bucket').style.opacity=game.caught?'.45':'1';
  $('reaching-arm').setAttribute('d',now<armUntil?`M445 378 Q${x-150} 315 ${x-116} 247`:'M445 378 Q466 415 493 430');
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
