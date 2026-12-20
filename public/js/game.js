'use strict';
(()=>{
const $=id=>document.getElementById(id)
const get=k=>{try{return localStorage.getItem('fudrun.'+k)}catch{return null}}
const put=(k,v)=>{try{localStorage.setItem('fudrun.'+k,String(v))}catch{}}
Art.choose(get('asset'))
const touch=matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0||window.innerWidth<560
let lang=get('lang')==='fr'?'fr':'en',muted=get('mute')==='1',best=Math.max(0,Number(get('best'))||0)
let hardcore=get('mode')==='hardcore',infinite=hardcore||get('mode')==='endless',rush=get('rush')!=='0'&&!Cinema.reduced
let ranked=false,backToCard=false,pendingDaily=false
let mode='menu',elapsed=0,free=0,last=0,step=1/120,noticeUntil=-1,hintUntil=-1,intent=0,drag=null,lock=0,previousBest=best,high=false
let decoded=false,ready=false,tipEnd=0,tip='',reel=-1,impact=false,launchShot=false,delayedMeme='',priorityUntil=-1,flyBy=false
const tr=(fr,en)=>lang==='fr'?fr:en
const T={
 endless:['Infini','Endless'],slide:['Glisser','Slide'],
 under:[touch?'Passe sous le laser cyan en glissant vers le bas. En l’air, ce geste te ramène au sol.':'Flèche bas ou S pour glisser sous le laser cyan. En l’air, tu redescends vite.',touch?'Swipe down to slide under cyan lasers. Swipe down midair to dive.':'Down arrow or S to slide under cyan lasers. Dive by sliding midair.'],
 hardHelp:['Infini hardcore. Une vie, zéro marge. '+(touch?'Balaie deux fois pour traverser deux voies.':'Appuie deux fois pour traverser deux voies.'),'Endless Hardcore. One life. One hit and you’re rekt. '+(touch?'Swipe twice to cross two lanes.':'Double tap a direction to cross two lanes.')],
 infiniteHelp:['Infini en 3D. Tu as 3 vies. Huit obstacles de suite sans dégât font monter le multiplicateur jusqu’à ×5.','Nonstop 3D. Three lives. Every eight clean obstacles increase your multiplier up to ×5.'],
 camHelp:['Rush cam passe de côté pour les séries de sauts et de glissades. Active-la dans le menu ou avec C.', 'Rush cam tracks you from the side on jump and slide combos. Toggle it in the menu or press C.'],
 daily:['Défi du jour','Daily challenge'],
 trader:['Joueur','Player'],net:['Score net','Net score'],name:['Pseudo','Handle'],
 format:['Même tracé pour tous. Jusqu’à 3 cycles. Le meilleur score net compte, puis la distance en cas d’égalité.','One course for everyone. Up to 3 cycles. Best net score wins, then distance breaks ties.'],
 optin:['Ton pseudo et ton meilleur score fictif du jour seront publics. En invité, ton record est lié à ce navigateur.','Your handle and best in-game score today will be public. Guest records are tied to this browser.'],
 skip:['Passer','Skip'],
 tag:'',tagline:['Esquive le FUD. Garde la foi.','Dodge the FUD. Keep the faith.'],start:['Jouer','Play'],help:['Comment jouer','How to play'],best:['Record','Best'],dodge:['Esquiver','Dodge'],jump:['Sauter','Jump'],space:['Espace','Space'],swipe:['Esquiver','Dodge'],tap:['Sauter','Jump'],again:['Recommencer','Restart'],menu:['Menu','Menu'],saveCard:['Enregistrer la carte','Save card'],distance:['Distance','Distance'],
 tip6:['Évite les lasers et les voies rouges. Les faux ordres du Market Maker se déplacent. Saute les vagues de la baleine.', 'Dodge the beams and red lanes. Market Maker orders move. Jump the whale’s waves.'],
 tip5:['En 2D, saute au-dessus des tweets. Double saut vers le haut, commande de glissade pour redescendre.', 'In 2D jump over tweets. Double jump to climb, use slide to drop down.'],
 tip1:['Évite les tweets, les scies et les croix rouges. '+(touch?'Glisse à gauche ou à droite.':'Utilise les flèches gauche et droite.'),'Dodge posts, saws and red crosses. '+(touch?'Swipe left or right.':'Use the left and right arrow keys.')],
 tip2:['Saute les barrières et les trous. Les tremplins roses donnent accès au ×3. '+(touch?'Touche l’écran ou glisse vers le haut.':'Appuie sur Espace ou sur la flèche haut.'),'Jump barriers and gaps. Ride pink launch pads for ×3 coins. '+(touch?'Tap or swipe up.':'Press Space or the up arrow.')],
 tip3:['Ton pouvoir se débloque après le premier passage 2D de chaque cycle. En 3D, appuie sur E ou sur le bouton pour 5,5 s d’esquive automatique. Une seule utilisation par cycle.', 'Finish the first 2D section to unlock your power. In 3D, press E or tap the button for 5.5 seconds of automatic dodges. Once per cycle.'],
 tipGas:['Don ETH','Tip ETH'],gasTitle:['Un peu de gas ?','Spare some gas?'],
  gasText:['Laisse un pourboire en ETH.','Send a tip in ETH.'],
 copyGas:['Copier l’adresse','Copy address'],
 tip4:['Tous les 1 600 m, encaisse ou risque la moitié de ton score pour un cycle plus rapide avec un multiplicateur. Récupère une vie à 800 m.', 'Every 1,600 m, cash out or risk half your stack for a faster cycle and a multiplier. Recover a life at 800 m.'],
}
const audio=(()=>{
 let ac,master,clock=0,index=0
 const scale=[36,36,39,34,32,32,39,34],melody=[60,67,63,70,67,63,60,63,65,70,67,74,72,67,63,62]
 function begin(){
  if(muted)return
  try{
   if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=.35;master.connect(ac.destination)}
   if(ac.state==='suspended')ac.resume().catch(()=>{})
   master.gain.setTargetAtTime(.35,ac.currentTime,.02)
  }catch{}
 }
 function tone(f0,f1,time,len,vol,wave='sine'){
  if(!ac||muted||!master)return
  const osc=ac.createOscillator(),gain=ac.createGain()
  osc.type=wave;osc.frequency.setValueAtTime(f0,time);osc.frequency.exponentialRampToValueAtTime(f1,time+len*.83)
  gain.gain.setValueAtTime(.0001,time);gain.gain.exponentialRampToValueAtTime(vol,time+.007);gain.gain.exponentialRampToValueAtTime(.0001,time+len)
  osc.connect(gain);gain.connect(master);osc.start(time);osc.stop(time+len+.02)
 }
 function sweep(freq,dest,span,amount){
  if(!ac||muted)return
  const n=Math.floor(ac.sampleRate*span),b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0)
  for(let j=0;j<n;j++)d[j]=(Math.random()*2-1)*Math.sin(j/n*Math.PI)
  const src=ac.createBufferSource(),filter=ac.createBiquadFilter(),g=ac.createGain()
  src.buffer=b;filter.type='bandpass';filter.Q.value=2.4;filter.frequency.value=freq
  filter.frequency.exponentialRampToValueAtTime(dest,ac.currentTime+span)
  g.gain.value=amount;src.connect(filter);filter.connect(g);g.connect(master);src.start()
 }
 function sound(e){
  if(!ac||muted)return;let t=ac.currentTime
  if(e==='coin'){tone(920,1060,t,.088,.24);tone(1350,1480,t+.051,.18,.13)}
  if(e==='slide'){sweep(3000,360,.435,.26);tone(115,40,t,.24,.23,'triangle')}
  if(e==='thread'){tone(555,860,t,.06,.065,'triangle')}
  if(e==='jump')tone(150,450,t,.22,.2,'triangle')
  if(e==='move')tone(425,215,t,.086,.09,'triangle')
  if(e==='gravel'){sweep(2200,320,.15,.3);tone(137,48,t,.18,.22);tone(77,42,t+.042,.16,.14)}
  if(e==='alley'){sweep(830,315,3.63,.045);tone(852,1186,t+.52,.179,.042);tone(820,1276,t+.76,.197,.035)}
  if(e==='land')tone(90,41,t,.1,.19)
  if(e==='hit'||e==='death'){tone(155,30,t,.42,.29,'sawtooth');tone(92,33,t,.27,.37)}
  if(e==='death')[261,207,196,131].forEach((f,i)=>tone(f,f*.88,t+.14*i,.54,.23,'triangle'))
  if(e==='stage'||e==='clear'||e==='power'||e==='start')[330,494,660,784,988].forEach((f,i)=>tone(f,f,t+.068*i,.26,.15,'triangle'))
  if(e==='wind'){sweep(3600,90,.53,.64);tone(190,33,t,.41,.35)}
  if(e==='strike'){sweep(2550,90,.26,.62);tone(95,34,t,.25,.64);tone(877,110,t,.21,.13,'triangle')}
  if(e==='spin'){sweep(131,4000,.72,.55);tone(72,359,t,.59,.13,'triangle')}
  if(e==='focus'){tone(620,62,t,.31,.19,'triangle');tone(93,240,t+.15,.24,.18)}
  if(e==='snap'){tone(251,38,t,.34,.66);tone(824,99,t,.12,.18,'triangle')}
  if(e==='cut'){tone(118,30,t,.39,.61);tone(2010,166,t,.09,.15,'triangle')}
  if(e==='alarm'){tone(408,494,t,.12,.073,'triangle');tone(408,494,t+.115,.15,.06,'triangle')}
  if(e==='liquidated'){tone(196,39,t,.21,.36);tone(650,55,t,.14,.092,'sawtooth')}
  if(e==='rescue'){tone(495,990,t,.26,.25);tone(741,1482,t+.093,.26,.16)}
  if(e==='smash')tone(675,100,t,.15,.15,'sawtooth')
 }
 function beat(){
  if(!ac||muted||mode!=='play')return
  if(clock<ac.currentTime)clock=ac.currentTime+.01
  const freq=n=>440*Math.pow(2,(n-69)/12)
  while(clock<ac.currentTime+.08){
   const scene=run
   const mood=scene.endless?[0,-4,-2,2,5,-5,7,3][scene.district]:[0,3,-4,-2,2,5,7][scene.zone]
   const accent=scene.power>0,root=freq(scale[Math.floor(index/16)%8]+mood)
   if(index%4===0)tone(123,38,clock,.24,.44)
   if(index%8===4)tone(225,76,clock,.14,.08,'triangle')
   if(index%2===0)tone(7100,4450,clock,.043,.018,'square')
   if(index%4===2||index%8===7)tone(root,root*.994,clock,.23,.33,'triangle')
   if(index%2===0||accent){
    const note=freq(melody[Math.floor(index/2)%16]+(accent?12:0))
    tone(note,note,clock,.22,index%4===0?.068:.041,'triangle')
    tone(note,note,clock+.19,.23,.023)
   }
   index++;clock+=60/Math.min(146,116+scene.speed)/4
  }
 }
 return {begin,sound,beat,silence:()=>{if(master)master.gain.setTargetAtTime(0,ac.currentTime,.013)},reset:()=>{index=0;clock=0}}
})()
function units(d){return Math.floor(d).toLocaleString(lang==='fr'?'fr-CH':'en-US')+' m'}
function label(el,txt){el.setAttribute('aria-label',txt);el.title=txt}
function setAudio(){
 label($('sound'),muted?tr('Activer le son','Unmute'):tr('Couper le son','Mute'))
 $('sound').querySelector('use').setAttribute('href',muted?'#muteicon':'#soundicon')
}
function recordKey(endless,hard){
 return endless?(hard?'hardcoreBest':'endlessBest'):'best'
}
function selectRecord(endless){
 best=Math.max(0,Number(get(recordKey(endless,hardcore)))||0)
 $('record').textContent=units(best)
}
function cameraLabel(){
 Drive.switchCam(rush)
 $('camera').setAttribute('aria-pressed',String(rush))
 label($('camera'),(rush?tr('Désactiver','Disable'):tr('Activer','Enable'))+' Rush cam (C)')
}
function syncMode(){
 document.body.dataset.course=infinite?'endless':'cycles'
 document.body.toggleAttribute('data-hardcore',hardcore)
 $('cycles').setAttribute('aria-pressed',String(!infinite))
 $('endless').setAttribute('aria-pressed',String(infinite&&!hardcore))
 $('hardcore').setAttribute('aria-pressed',String(hardcore))
 $('start').setAttribute('aria-label',tr('Jouer','Play')+' '+(hardcore?tr('en mode infini hardcore','Endless Hardcore'):infinite?tr('en mode infini','Endless'):'Cycles'))
 $('start').querySelector('b').textContent=tr(...T.start)
 document.querySelector('.tagline').textContent=hardcore?tr('Infini. Une vie. Zéro marge.','Endless. One life. No mercy.'):infinite?tr('Trois vies. Vitesse illimitée.','Three lives. No speed limit.'):tr(...T.tagline)
 selectRecord(infinite);cameraLabel()
}
function syncLang(){
 document.documentElement.lang=lang
 $('lang').textContent=lang.toUpperCase()
 label($('lang'),tr('Passer en anglais','Switch to French'))
  $('track').setAttribute('aria-label',tr('Course','Course'))
 label($('full'),tr('Plein écran','Fullscreen'));label($('close'),tr('Fermer','Close'))
 label($('help'),tr(...T.help));$('record').textContent=units(best)
 for(let el of document.querySelectorAll('[data-t]'))el.textContent=tr(...T[el.dataset.t]).replace('UNIT',Art.unit().toLowerCase())
 for(let tag of ['btc','eth'])$(tag).setAttribute('aria-pressed',String(tag.toUpperCase()===Art.ticker()))
 document.body.dataset.asset=Art.ticker()
 $('unit').textContent=Art.unit()
  $('creator').setAttribute('aria-label',tr('Ouvrir le profil sur X','Open on X'))
 $('closeGas').setAttribute('aria-label',tr('Fermer','Close'))
 $('hud').querySelector('.stash use').setAttribute('href',Art.ticker()==='ETH'?'#ethicon':'#coinicon')
 syncMode();setAudio()
}
function banner(text='',color='#fff',duration=1.3,loud=false){
 if(!loud&&run.t<priorityUntil)return
 if(loud)priorityUntil=run.t+duration
 noticeUntil=run.t+duration
 const el=$('banner')
 el.className='';void el.offsetWidth
 el.className=loud?'statement':'pop'
 el.textContent=text;el.style.color=color
}
function punchline(m){
 const msg=({69:'69 M. NICE.',420:'420 M. STILL HIGHER.',666:'666 M. MAX PAIN.',1000:'1K M. STILL EARLY.',1337:'1,337 M. L33T.'})[m]
 if(run.auto||reel>=0)delayedMeme=msg
 else banner(msg,'#ffdf63',2,true)
}
// The HODL cut never advances simulation time or the daily replay clock.
const walk=$('walk')
let walkShot=null
function playWalk(){
 const state=walkShot
 if(!state||state.fallback)return
 walk.play().catch(()=>{if(state===walkShot&&!state.paused)state.fallback=true})
}
function clearWalk(){
 if(!walkShot)return
 walkShot=null;walk.pause();$('street').removeAttribute('src');$('street').hidden=true;$('alley').hidden=true;$('line').hidden=true
 if(walk.readyState)walk.currentTime=0
}
function openWalk(){
 walkShot={time:0,stall:0,foot:0,paused:false,fallback:Cinema.reduced||!!walk.error}
 reel=0;document.body.dataset.reel='on'
 $('alley').hidden=false;$('alley').style.opacity='1';$('prePower').hidden=true
 Road.runway(run,-.52)
 walk.muted=true;playWalk();audio.sound('alley')
}
function advanceWalk(dt){
 const m=walkShot
 m.stall=walk.currentTime<=m.time?m.stall+dt:0
 if(walk.ended||walk.currentTime>=3.985){endShot();return}
 if(walk.error||m.stall>.85){m.fallback=true;walk.pause()}
 // Older browser engines may reject H.264 or inline autoplay.
 if(m.fallback&&!Cinema.reduced&&m.time<.2&&$('street').hidden){
  $('street').src='film/again.webp';$('street').hidden=false
 }
 m.time=m.fallback?m.time+dt:walk.currentTime
 $('line').hidden=m.time<.45||m.time>3.81
 const duration=Cinema.reduced?2.8:3.985
 if(m.time>=duration-.52){
  Road.runway(run,m.time-duration)
  $('alley').style.opacity=1-Worlds.smooth((m.time-duration+.52)/.52)
 }
 if(m.time>=.13+m.foot*.531){m.foot++;audio.sound('gravel')}
 if(m.time>=4||Cinema.reduced&&m.time>=2.8)endShot()
}
$('skipWalk').onclick=()=>{if(walkShot&&mode==='play'){$('skipWalk').blur();endShot()}}
function beginShot(skip=false,opening=false,retry=false){
 $('signal').hidden=true
 $('prePower').hidden=true
 launchShot=opening&&!Cinema.reduced&&Cinema.chase.every(im=>im.naturalWidth>0)
 flyBy=false;priorityUntil=-1
 document.body.dataset.camera=run.view
 document.body.dataset.zone=run.zone
 $('game').toggleAttribute('data-raid',!!run.boss)
 document.documentElement.style.setProperty('--accent',ACCENTS[run.zone])
 tipEnd=noticeUntil=-1
 $('hint').textContent=$('banner').textContent=''
 $('power').hidden=true
 drag=null;impact=false
 if(retry||!skip&&run.zone===0&&run.cycle>0){openWalk();return}
 if(!skip&&Cinema.available()){
  reel=0;document.body.dataset.reel='on'
  audio.sound(launchShot?'wind':'focus')
  if(launchShot){
   document.body.dataset.launch='on'
   Road.intro(0,run)
  }else Road.focus(0,run)
 }else endShot(false)
}
function endShot(thump=true){
 clearWalk()
 if(launchShot){run.stride=.125;Road.release()}
 launchShot=false;reel=-1;delete document.body.dataset.reel;delete document.body.dataset.launch
 free=0;drag=null
 if(thump)audio.sound('cut')
 const k=run.zone
 const intro=[
  ['GM, CT.','GM, CT.'],
  ['Les whales accumulent.','Whales are stacking.'],
  ['Dernière chasse aux stops.','One last stop hunt.'],
  ['Émission BTC divisée par deux.','BTC issuance cut in half.'],
  ['Les bears attendent le dip.','Bears still waiting for the dip.'],
  ['Ton voisin achète le top.','Your neighbor bought the top.'],
  ['Tout le monde sort en même temps.','Everyone exits at once.']
 ]
 const action=[
  ['Attention, le sol glisse','Watch the ice'],
  touch?['Double saut en deux touches','Tap twice to double jump']:['Double saut avec Espace ×2','Double jump with Space ×2'],
  ['Lasers rouges = vol de jetons','Red beams drain your bag'],
  ['Double saut pour les grands murs','Double jump over the high walls'],
  ['Les ordres bougent. Suis les pièces pour le ×2','Orders move. Follow the coins for ×2'],
  ['Double saut au-dessus des pièges','Double jump over the traps'],
  ['Évite le rouge, saute les vagues','Avoid red lanes, jump the waves']
 ]
 if(run.endless){
  banner(run.hardcore?'HARDCORE':'ENDLESS',run.hardcore?'#ff7287':'#88ffea',run.hardcore?.68:1.08)
  action[0]=run.hardcore?['Une vie. Zéro marge.','One hit and you’re rekt.']:[touch?'Balaie vers le bas pour glisser':'Flèche bas ou S pour glisser',touch?'Swipe down to slide':'Down arrow or S to slide']
 }else if(k===0&&run.cycle){
  banner('CYCLE '+(run.cycle+1)+'   /   ×'+run.multiple,'#89ffec',1.61,true)
  action[0]=['Le rythme accélère. Surveille la glace !','Faster now. Watch the ice!']
 }else if(delayedMeme){banner(delayedMeme,'#ffdf63',2,true);delayedMeme=''}
 else banner(tr(...intro[k]),'#fff7cd',k===0?1.21:1.6)
 if(k===2&&run.ready){
  audio.sound('rescue');Tour.react(run,5)
  action[k]=[touch?'Pouvoir prêt. Touche le bouton !':'Pouvoir prêt. Appuie sur E !',touch?'Power ready. Tap the button!':'Power ready. Press E!']
 }
 tipFor(tr(...action[k]),run.hardcore?.64:k===0?1.63:2.27)
 Road.frame(run);hud()
}
function advanceShot(dt){
 if(walkShot){advanceWalk(dt);return}
 const lastShot=reel
 reel+=dt
 if(launchShot){
  if(lastShot<.55&&reel>=.55)audio.sound('focus')
  if(!impact&&reel>=1.18){audio.sound('strike');impact=true}
  if(!flyBy&&reel>=1.535){audio.sound('spin');flyBy=true}
  for(const hit of [1.678,2.094])if(lastShot<hit&&reel>=hit)audio.sound('strike')
  if(reel>=Cinema.opening){endShot();return}
  Road.intro(reel,run)
  return
 }
 if(!impact&&reel>=Cinema.duration*.63){audio.sound('snap');impact=true}
 if(reel>=Cinema.duration){endShot();return}
 Road.focus(reel,run)
}
function tipFor(text,duration){tip=text;tipEnd=run.t+duration}
function event(e,o){
 if(e==='stunt'){
  audio.sound([2,3,5].includes(o)?'strike':'wind')
  return
 }
 if(e==='handoff'){
  audio.sound('snap');drag=null
  noticeUntil=tipEnd=priorityUntil=-1;$('banner').textContent='';return
 }
 if(e==='manual'){
  drag=null;audio.sound('cut')
  if(delayedMeme){banner(delayedMeme,'#ffe163',2,true);delayedMeme=''}
  else banner(tr('À TOI !','GO!'),'#89ffe3',.78)
  return
 }
 if(e==='dodge'){if(run.t>1.5&&run.inv===0)Tour.react(run,1);return}
 if(e==='hit')Tour.react(run,4)
 if(e==='alarm'||e==='wave')Tour.react(run,2,.79)
 if(e==='coin'&&(o.fomo||o.premium||run.sats%12===0))Tour.react(run,3)
 if(run.stunt&&!['meme','power','death','clear','section'].includes(e))return
 audio.sound(e)
 switch(e){
  case 'spring':audio.sound('wind');audio.sound('rescue');Road.burst(run,'#ff76f7',true,run.x,.03,18);tipFor('SHORT SQUEEZE   ×3',.92);break
  case 'slide':Road.burst(run,'#7df9ff',false,run.x,.02,13);break
  case 'thread':Road.burst(run,'#ffcd59',true,run.x,.18,7);break
  case 'streak':audio.sound('rescue');banner('CLEAN   ×'+o,'#6dffdc',.73);break
  case 'district':audio.sound('wind');break
  case 'wave':audio.sound('wind');tipFor(tr('VAGUE !   SAUTE !','WAVE!   JUMP!'),1.02);break
  case 'spoof':audio.sound('snap');break
  case 'rally':audio.sound('rescue');tipFor('BULL RUN   ×2',1.61);break
  case 'fomo':audio.sound('rescue');tipFor('FOMO   +'+6*run.multiple,1.02);break
  case 'bossEnd':audio.sound('rescue');Tour.react(run,3);tipFor(run.boss+'   +'+o,1.01);break
  case 'reclaim':
   banner(o===3?tr('Support repris.','Support reclaimed.'):'NEW ATH','#89ffec',1.03)
   audio.sound('rescue');Road.burst(run,'#89ffec',true,run.x,.48,16);break
  case 'warning':
   tipFor('→   '+STAGES[run.zone+1],1.25)
   break
  case 'section':
   if(run.zone===4&&walk.preload==='none'&&!Cinema.reduced){walk.preload='auto';walk.load()}
   beginShot();break
  case 'rescue':
   Road.burst(run,'#7affce',true,run.x,.5,21)
   banner(o?'+1 CONVICTION':'+5 '+Art.unit(),'#83ffcd',.86);break
  case 'liquidated':
   if(run.t>noticeUntil)tipFor((o.shorts?'SHORTS':'LONGS')+' REKT    ×'+run.liquidations,.74)
   break
  case 'coin':Road.burst(run,Art.shade(),true,o.lane,o.h*.5,7);break
  case 'smash':Road.burst(run,'#73fff0',false,run.x,.68,30);break
  case 'land':Road.burst(run,'#ffe998',false,run.x,.01,6);break
  case 'meme':punchline(o);break
  case 'stage':if(o)banner('+1 CONVICTION','#85ffda',1.04);break
  case 'hit':{
   Road.burst(run,'#ff4062',false,run.x,.65,22)
   const text=o.type==='beam'?'LASER EYES':o.type==='mine'?'CHOPPED UP':o.type==='rift'?'RUG PULL':o.drain?'DRAINED   −'+o.stolen+' '+Art.unit():o.tidal?'WHALE ALERT':o.fake?'GOT SPOOFED':o.type==='liq'?o.leverage+'x REKT':o.type!=='post'?['RUGGED','ZERO COLLATERAL','OUT OF GAS','LIQUIDATED','WRONG CHAIN','FAT FINGER'][o.id]||'REKT':o.id===0?'BTC DIED. AGAIN.':o.id===1?'PAPER HANDS':o.id===5?'RIGHT CLICK, SAVE':'YOU BOUGHT THE FUD'
   banner(text+(o.drain?'':'   −1'),'#ff919e',1.18);break
  }
  case 'power':drag=null;put('rotation',(run.autoType+1)%3);$('prePower').hidden=true;audio.sound('spin')
   if(priorityUntil>run.t)delayedMeme=$('banner').textContent
   break
  case 'clear':if(run.canHold)askHold();else {run.settle();finish(e)}break
  case 'death':finish(e);break
 }
}
const run=new Run(event)
function modeTo(m){if(m!=='play'){$('signal').hidden=true;$('prePower').hidden=true}mode=m;document.body.dataset.scene=m;drag=null}
function readyUp(){
 ready=decoded&&[Road.sheet,...Object.values(Views.sprites)].every(img=>img.naturalWidth>0)&&[...Cinema.roll,Rush.sheet].every(img=>img.complete)
 if(intent&&ready){intent=0;start(pendingDaily)}
}
function start(wantsDaily=false){
 pendingDaily=wantsDaily===true
 audio.begin()
 if(!ready){
  intent=1;$(mode==='menu'?'start':'mainAction').querySelector('b').textContent=tr('Chargement…','Loading…')
  for(let [k,m] of Object.entries({runner:Road.sheet,...Views.sprites}))if(m.complete&&!m.naturalWidth)m.src=k+'.webp?retry='+Date.now()
  return
 }
 $('start').querySelector('b').textContent=tr(...T.start)
 $('veil').hidden=true;document.activeElement?.blur();selectRecord(!pendingDaily&&infinite);previousBest=best;high=false
 const fromMenu=mode==='menu'||mode==='help'||mode==='daily'&&!backToCard
 if(fromMenu)Road.take()
 stopMovie();delayedMeme=''
 ranked=pendingDaily
 Tour.begin(run,ranked,Math.abs(parseInt(get('rotation'))||0)%3,infinite&&!ranked,hardcore&&!ranked)
 document.body.dataset.course=run.endless?'endless':'cycles'
 document.body.toggleAttribute('data-hardcore',run.hardcore)
 $('cycleChart').hidden=run.endless
 Road.size(false);modeTo('play');tipEnd=0
 const replay=!fromMenu&&run.endless
 audio.reset();if(!replay)audio.sound('start')
 lock=0;free=0;last=performance.now();hintUntil=-1
 if(run.endless&&walk.preload==='none'&&!Cinema.reduced)walk.preload='auto'
 beginShot(!fromMenu,fromMenu,replay);hud()
}
function daily(fromCard=false){
 backToCard=fromCard
 modeTo('daily');intent=0;lock=0
 dialog('FUD RUN   /   UTC',tr('Défi du jour','Daily challenge'),tr('Jouer le défi','Start challenge'))
 Tour.loadBoard()
}
function askHold(){
 modeTo('decision');lock=performance.now()+280
 $('banner').textContent='';$('hint').textContent='';drag=null;free=0
 Tour.decision(run)
 dialog('CYCLE '+(run.cycle+1)+'   /   '+tr('TERMINÉ','COMPLETE'),tr('Tu encaisses ?','Cash out?'),'')
 $('secure').focus({preventScroll:true})
}
$('hold').onclick=()=>{
 if(mode!=='decision'||performance.now()<lock||!Tour.input(run,4))return
 audio.begin();$('veil').hidden=true;modeTo('play');last=performance.now();free=0
 document.activeElement?.blur();hud()
}
$('secure').onclick=()=>{
 if(mode!=='decision'||performance.now()<lock||!run.settle())return
 finish('clear')
}
function scoreDialog(){
 const clear=run.taken
 dialog(run.day?tr('Défi du jour','Daily challenge'):clear?'TAKE PROFITS':high?tr('Nouveau record','New record'):tr('Conviction épuisée','No conviction left'),clear?'WAGMI':'REKT',tr('Rejouer','Retry'))
}
function finish(e){
 const clear=e==='clear'
 high=Math.floor(run.d)>previousBest
 best=Math.max(best,Math.floor(run.d));put(recordKey(run.endless,run.hardcore),best);$('record').textContent=units(best)
 modeTo('over');lock=performance.now()+430
 $('lastRun').textContent=units(run.d);$('lastSats').textContent=run.sats;$('lastBest').textContent=units(best)
 ScoreCard.prepare({meters:Math.floor(run.d),sats:run.sats,best,chapter:run.endless?Worlds.names[run.district]:STAGES[run.zone],endless:run.endless,hardcore:run.hardcore,longest:run.longest,cleared:clear,day:run.day,loss:run.loss,level:run.cycle+1,bosses:run.bossKills},lang)
 const obj=run.lastHit
 $('recap').textContent=run.endless?(run.hardcore?'HARDCORE':'ENDLESS')+'   ·   '+run.longest+tr(' ESQUIVES DE SUITE',' CLEAN IN A ROW'):(clear?'NEW ATH':STAGES[run.zone])+(run.liquidations?'   ·   '+run.liquidations+' LIQ.':'')
 $('verdict').textContent=clear?tr('Gains encaissés. ','Profits taken. ')+run.bossKills+tr(' boss passés.',' bosses cleared.'):run.loss?'HODL   −'+run.loss+' '+Art.unit()+'   /   '+tr('Solde net sur la carte.','Net score on the card.'):obj.type==='beam'?'Next time, go low.':obj.type==='rift'?'Liquidity vanished. So did the floor.':obj.type==='mine'?'Choppy market. Literally.':obj.drain?'Nice wallet. Mine now.':obj.tidal?'You were the exit liquidity.':obj.fake?'That bid was never real.':obj.type==='liq'?(obj.shorts?'Shorting the breakout. With '+obj.leverage+'x.':'The dip dipped again. '+obj.leverage+'x long didn’t make it.'):obj.type!=='post'?GATES[obj.id][1]:POSTS[obj.id][2]
 $('banner').textContent='';$('hint').textContent='';$('power').hidden=true
 scoreDialog()
 Tour.submit(run,()=>daily(true))
}
function dialog(k,h,a){
 $('guide').hidden=mode!=='help'
 $('result').hidden=mode!=='over'
 $('tournament').hidden=mode!=='daily'
 $('decision').hidden=mode!=='decision'
 $('again').hidden=mode!=='paused'
 $('home').hidden=['help','decision','daily'].includes(mode)
 $('close').hidden=['over','decision'].includes(mode)
 $('mainAction').hidden=mode==='decision'
 $('kicker').textContent=k;$('heading').textContent=h
 $('mainAction').querySelector('b').textContent=a
 $('mainAction').querySelector('use').setAttribute('href',mode==='over'?'#retry':'#play')
 $('veil').hidden=false;$('card').scrollTop=0
 if(mode!=='decision')$('mainAction').focus({preventScroll:true})
}
function pause(){
 if(mode!=='play')return
 if(walkShot){walkShot.paused=true;walk.pause()}
 modeTo('paused');audio.silence();dialog('TOUCHING GRASS','Pause',tr('Reprendre','Resume'))
}
function back(){
 if(mode==='daily'&&backToCard){modeTo('over');scoreDialog();return}
 if(mode==='help'||mode==='daily')return home()
 if(mode!=='paused')return
 if(walkShot){walkShot.paused=false;playWalk()}
 audio.begin();modeTo('play');$('veil').hidden=true;document.activeElement?.blur();last=performance.now();free=0
}
function stopMovie(){
 clearWalk()
 reel=-1;launchShot=false;delete document.body.dataset.reel;delete document.body.dataset.launch;delete document.body.dataset.auto
}
function home(){
 stopMovie();Road.release()
 modeTo('menu');audio.silence();intent=0;syncLang()
 $('veil').hidden=true;Road.size(true);Road.home(elapsed)
}
function launch(){
 if(performance.now()<lock)return
 if(mode==='paused')back()
 else if(mode==='daily'){if(Tour.choose())start(true)}
 else if(mode==='over')start(ranked)
 else if(mode==='menu'||mode==='help')start(false)
}
function hud(){
 if(run.auto||run.flat||reel>=0||mode!=='play')$('signal').hidden=true
 if(run.stunt){document.body.dataset.auto='stunt';$('prePower').hidden=true;return}
 if(run.auto)document.body.dataset.auto='return'
 else if(document.body.dataset.auto)delete document.body.dataset.auto
 const meter=String(Math.floor(run.d))
 const stage=run.endless?Worlds.names[run.district]:STAGES[run.zone]
 const fade=run.endless?Math.min(1,.16+Math.abs(run.transition-.5)*4):1
 if(fade<1||$('stage').style.opacity!=='1')$('stage').style.opacity=fade.toFixed(3)
 if($('meters').textContent!==meter||$('stage').textContent!==stage){
  $('meters').textContent=meter;$('stage').textContent=stage
  if(!run.endless)Market.ticker($('cycleChart').getContext('2d'),420,56,run)
 }
 if($('sats').textContent!==String(run.sats))$('sats').textContent=run.sats
 $('charge').hidden=run.spent||run.endless
 $('charge').firstElementChild.style.width=100*run.charge/POWER_COST+'%'
 Tour.face(run)
 $('prePower').hidden=!run.ready||mode!=='play'||reel>=0
 if(run.ready){
  const el=$('prePower')
  const title=POWERS[run.nextPower]
  if(el.dataset.name!==title||el.dataset.lang!==lang){
   el.dataset.name=title;el.dataset.lang=lang
   el.querySelector('span').textContent=title
   el.querySelector('kbd').textContent=touch?tr('ACTIVER','TAP') : tr('TOUCHE E','PRESS E')
   el.setAttribute('aria-label',tr('Activer ','Activate ')+title+(touch?'':tr(' avec E',' with E')))
  }
 }
 const bonus=$('multi')
 const status=run.endless?(run.hardcore?'HC   ×':'∞   ×')+run.multiple+'   ·   '+Math.round(run.speed*3.6)+' km/h':(run.day?'DAILY ':'')+(run.cycle?'C'+(run.cycle+1)+'  ':'')+'×'+run.multiplier
 if(bonus.textContent!==status)bonus.textContent=status
 bonus.hidden=!run.endless&&!run.day&&run.multiplier===1
 const boss=$('boss')
 boss.hidden=!run.boss||run.bossDown
 if(!boss.hidden){
  if(boss.firstChild.textContent!==run.boss)boss.firstChild.textContent=run.boss
  boss.lastChild.style.transform='scaleX('+Art.clamp((run.edge-run.d-5)/(run.edge-run.base-5))+')'
 }
 const hearts=$('hearts')
 for(let i=0;i<3;i++)hearts.children[i].classList.toggle('lost',i>=run.life)
 hearts.setAttribute('aria-label',run.life+(run.hardcore?'/1':'/3'))
 if(mode!=='play'||reel>=0)return
 $('power').hidden=run.power<=0
 if(run.power>0){
  $('powerVal').textContent=tr('À toi dans ','Take over in ')+Math.ceil(run.power/HANDOFF*3)
 }
 if(run.t>noticeUntil)$('banner').textContent=''
 const post=run.flat||run.auto?null:run.items.find(o=>o.type!=='coin'&&!o.done&&o.at+(o.radius||.62)>run.d)
 const eta=post?(post.at-run.d)/run.speed:99
 const show=post&&run.inv<.42&&eta<1.4
 const signal=$('signal')
 const lead=(post?.type==='beam'?.748:post?.type==='rift'?.628:.704)*run.tempo
 signal.hidden=!(show&&post.wide&&eta<lead&&eta>0&&!(post.type==='beam'?run.glide>.22:run.jumpT>=0))
 let hint=''
 if(show){
  const low=post.type==='beam'
  if(post.wide){
   signal.dataset.action=low?'slide':'jump'
   signal.querySelector('span').textContent=low?tr('Glisse','Slide'):tr('Saute','Jump')
   signal.style.setProperty('--eta',Math.max(.015,Math.min(1,eta/lead)))
  }
  if(post.type==='pad')hint=tr('Tremplin rose   ×3','Pink launch pad   ×3')
  else if(post.first){
   if(!post.wide)hint=touch?tr('Glisse sur le côté','Swipe sideways'):tr('Flèches gauche / droite','Left / right arrows')
   else if(low)hint=touch?tr('Glisse vers le bas','Swipe down'):tr('Flèche bas ou S','Down arrow or S')
   else hint=touch?tr('Touche pour sauter','Tap to jump'):tr('Espace pour sauter','Space to jump')
  }
 }
 const hintText=run.auto?'':hint||(tipEnd>run.t?tip:'')
 if($('hint').textContent!==hintText)$('hint').textContent=hintText
}
let slowFrames=0,missed=0,detail=0
function loop(t){
 requestAnimationFrame(loop)
 let dt=Math.max(0,Math.min(.085,(t-last)*.001));last=t
 if(ready&&mode==='menu'){
  slowFrames=Math.max(0,Math.min(12,slowFrames+(dt>.048?1:-1)))
  if(slowFrames>=8)Road.budget(1152)
 }
 elapsed+=dt
 if(mode==='menu'){
  if(elapsed>hintUntil){Road.home(elapsed);hintUntil=elapsed+.03}
 }else if(mode==='play'){
  if(detail<2&&!run.stunt&&!run.flat&&(reel<0||launchShot)){
   const slow=launchShot?.049:detail?.044:.031
   missed=Math.max(0,missed+(dt>slow?1:-1))
   if(missed>=(launchShot?5:12)){
    Road.reduce(detail?800:1120)
    missed=0;detail++
   }
  }
  if(reel>=0){advanceShot(dt);return}
  free+=dt
  while(free>=step&&mode==='play'&&reel<0){free-=step;run.tick(step)}
  if(reel>=0||mode!=='play'){free=0;return}
  run.fx=run.fx.filter(o=>run.t-o.t<o.life)
  Road.frame(run);hud();audio.beat()
 }
}
for(let tag of ['btc','eth'])$(tag).onclick=()=>{
 Art.choose(tag.toUpperCase());put('asset',Art.ticker());syncLang()
 Road.size(true);Road.home(elapsed);audio.begin();audio.sound('coin');$(tag).blur()
}
for(const value of ['cycles','endless','hardcore'])$(value).onclick=()=>{
 if(mode!=='menu')return
 intent=0;hardcore=value==='hardcore';infinite=value!=='cycles';put('mode',value);syncMode()
 audio.begin();audio.sound('move');$(value).blur()
}
function toggleCam(){
 rush=!rush;put('rush',rush?'1':'0');cameraLabel();$('camera').blur()
 if(mode==='play')tipFor('Rush cam   '+(rush?'ON':'OFF'),.85)
}
$('camera').onclick=toggleCam
function trigger(){if(mode==='play'&&reel<0&&run.ready){Tour.input(run,3);hud()}}
$('prePower').onclick=trigger
$('openDaily').onclick=()=>daily(false)
$('start').onclick=start;$('mainAction').onclick=launch;$('pause').onclick=pause
$('lang').onclick=()=>{lang=lang==='fr'?'en':'fr';put('lang',lang);syncLang()}
$('close').onclick=back;$('home').onclick=home;$('again').onclick=()=>start(ranked)
$('help').onclick=()=>{
 intent=0;modeTo('help');dialog('FUD RUN',tr('Comment jouer','How to play'),tr('Jouer','Play'))
}
$('sound').onclick=()=>{
 muted=!muted;put('mute',+muted)
 if(muted)audio.silence();else{audio.begin();audio.sound('coin')}setAudio();$('sound').blur()
}
if(!document.fullscreenEnabled)$('full').hidden=true
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('full').hidden=true}$('full').blur()}
document.addEventListener('fullscreenchange',()=>{$('full').querySelector('use').setAttribute('href',document.fullscreenElement?'#compress':'#expand')})
const gas=$('gasDialog')
$('openGas').onclick=()=>{
 if(mode!=='menu'||gas.open)return
 $('gasStatus').textContent='';gas.showModal()
}
$('closeGas').onclick=()=>gas.close()
gas.addEventListener('click',e=>{
 if(e.target!==gas)return
 const b=gas.getBoundingClientRect()
 if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)gas.close()
})
$('copyGas').onclick=async()=>{
 const addr=$('gasAddress'),result=$('gasStatus')
 try{
  await navigator.clipboard.writeText(addr.textContent)
  result.textContent=tr('Adresse copiée','Address copied')
 }catch{
  const range=document.createRange(),sel=window.getSelection()
  range.selectNodeContents(addr);sel.removeAllRanges();sel.addRange(range)
  result.textContent=tr('Copie l’adresse sélectionnée.','Copy the selected address.')
 }
}
document.addEventListener('keydown',e=>{
 if(gas.open)return
 if(e.altKey||e.ctrlKey||e.metaKey)return
 const k=e.code
 if(e.target===$('handle')&&k!=='Tab'&&k!=='Escape'){
  if(k==='Enter'){e.preventDefault();launch()}
  return
 }
 if(walkShot&&mode==='play'&&(k==='Space'||k==='Enter')){e.preventDefault();if(!e.repeat)$('skipWalk').click();return}
 if(k==='KeyE'&&mode==='play'){if(!e.repeat)trigger();e.preventDefault();return}
 if(k==='Tab'&&!$('veil').hidden){
  let group=[...$('card').querySelectorAll('button,a[href]')].filter(b=>b.offsetParent!==null&&!b.disabled)
  const i=group.indexOf(document.activeElement)
  group[(i+(e.shiftKey?-1:1)+group.length)%group.length].focus();e.preventDefault();return
 }
 if(k==='Escape'||k==='KeyP'){if(!e.repeat)(mode==='play'?pause():back());return}
 if((k==='Space'||k==='Enter')&&e.target.closest('button,a[href]')&&mode!=='play')return
 if(k==='KeyC'&&(mode==='play'||mode==='menu')){if(!e.repeat)toggleCam();e.preventDefault();return}
 if(k==='KeyM'){if(!e.repeat)$('sound').click();return}
 if(!['ArrowDown','KeyS','Space','ArrowUp','KeyW','KeyZ','ArrowLeft','KeyA','KeyQ','ArrowRight','KeyD','Enter','KeyR'].includes(k))return
 e.preventDefault();if(e.repeat)return
 if(mode!=='play'){if(k==='Enter'||k==='Space'||k==='KeyR'&&mode==='over')launch();return}
 if(reel>=0||run.auto)return
 if(k==='KeyS'||k==='ArrowDown')Tour.input(run,5)
 if(['ArrowLeft','KeyA','KeyQ'].includes(k))Tour.input(run,0)
 if(['ArrowRight','KeyD'].includes(k))Tour.input(run,1)
 if(['Space','ArrowUp','KeyW','KeyZ'].includes(k))Tour.input(run,2)
})
$('track').addEventListener('pointerdown',e=>{
 if(mode!=='play'||reel>=0||run.auto||!e.isPrimary||e.button!==0)return
 drag={x:e.clientX,y:e.clientY,id:e.pointerId,moved:false}
 $('track').setPointerCapture(e.pointerId)
})
function pointer(e,last){
 if(!drag||mode!=='play'||drag.id!==e.pointerId)return
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y
 let len=Math.max(18,Math.min(36,window.innerWidth*.05))
 if(Math.abs(dx)>len&&Math.abs(dx)>Math.abs(dy)){
  if(run.flat)Tour.input(run,2);else Tour.input(run,dx<0?0:1);drag=null;return
 }else if(dy>len){Tour.input(run,5);drag=null;return}
 else if(dy<-len){Tour.input(run,2);drag.moved=true;drag=null;return}
 if(last){if(!drag.moved&&Math.abs(dy)<len&&Math.abs(dx)<len)Tour.input(run,2);drag=null}
}
$('track').addEventListener('pointermove',e=>pointer(e,false))
$('track').addEventListener('pointerup',e=>pointer(e,true))
$('track').addEventListener('pointercancel',()=>drag=null)
window.addEventListener('blur',pause)
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
function resize(){
 const m=mode==='menu'||mode==='help'||mode==='daily'&&!backToCard
 Road.size(m);if(m)Road.home(elapsed);else if(walkShot)Road.frame(run);else if(reel>=0)launchShot?Road.intro(reel,run):Road.focus(reel,run);else Road.frame(run)
}
window.addEventListener('resize',resize)
for(const m of [Road.sheet,...Object.values(Views.sprites),...Cinema.roll,Rush.sheet]){m.addEventListener('load',readyUp);m.addEventListener('error',readyUp)}
Road.sheet.addEventListener('error',()=>{intent=0;$('start').querySelector('b').textContent=tr('Réessayer','Retry')})
Road.hero.addEventListener('load',()=>{if(mode==='menu')Road.home(elapsed)})
Promise.allSettled([...Cinema.roll,Road.sheet,Rush.sheet,Idle.head,Idle.body,...Object.values(Views.sprites)].map(im=>im.decode())).then(()=>{decoded=true;readyUp()})
readyUp();syncLang();resize();document.fonts.ready.then(resize)
last=performance.now();requestAnimationFrame(loop)
})()
