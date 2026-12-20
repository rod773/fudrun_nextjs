'use strict';
const Road=(()=>{
 const {PI,TAU,clamp,seed,canvas,ramp,gradient,rect,circle,poly,line,halo,neon,star,btc,eth,candles,city,coin,tweet}=Art
 const sky=document.getElementById('sky'),screen=document.getElementById('track')
 const ctx=screen.getContext('2d'),sc=sky.getContext('2d',{alpha:false})
 const hero=Idle.body,sheet=new Image()
 sheet.src='runner.webp'
 let w,h,pr,small,mid,hy,H,L,heroMode,fp,span,front,dust=[],menuTweet,menuBitmap
 const motion=!matchMedia('(prefers-reduced-motion: reduce)').matches
 const flyers=['HYPERLIQUID','GM','HODL','BTFD','₿','1 BTC = 1 BTC','GN','NGMI','DEGEN','FUNDS SAFU','21M MAX','ZOOM OUT','WAGMI','ETH','SER','NO FUD','WEN LAMBO','SEND IT','HALVING','STILL HERE']
 // Select a smaller drawing buffer on devices that repeatedly miss their frame budget.
 // Keep coordinates, UI and the shared 120 Hz simulation independent of this scale.
 let pixelLimit=2300
 function budget(n){pixelLimit=Math.min(pixelLimit,n)}
 // Only resize the gameplay layer. The HUD and the home screen retain full resolution.
 function reduce(limit){
  budget(limit)
  Drive.quality(true)
  const next=Math.min(pr,pixelLimit/Math.max(w,h))
  if(next>=pr||heroMode)return
  pr=next;screen.width=Math.round(w*pr);screen.height=Math.round(h*pr)
  ctx.setTransform(pr,0,0,pr,0,0);Views.resize(w,h,pr)
 }
 function size(isMenu){
  if(isMenu){wasStunt=false;cutShot=null}
  heroMode=isMenu;w=window.innerWidth;h=window.innerHeight;pr=Math.min(window.devicePixelRatio||1,1.8,(isMenu?2300:pixelLimit)/Math.max(w,h))
  small=w/h<=.9;mid=isMenu?small?w*.59:w/2+Math.min(w*.181,h*.295):w*.5
  hy=isMenu?h*(small?.58:.615):h*(small?.315:.338)
  fp=small?12.3:10.5;front=h*(isMenu?.961:small?.817:.844)
  H=(isMenu?1:Math.min(1,w/h*1.85))*h
  L=isMenu?Math.min(w*.31,h*.37):Math.min(w*.301,h*.287)
  span=isMenu?L*1.65:L*1.61
  for(let q of [sky,screen]){q.width=Math.round(w*pr);q.height=Math.round(h*pr);q.getContext('2d').setTransform(pr,0,0,pr,0,0)}
  Views.resize(w,h,pr)
  // The world renderer covers the whole frame. Don't rebuild the menu city
  // behind it on every launch, restart or change of screen orientation.
  if(!isMenu){menuBitmap=null;return}
  city(sc,w,h,mid,hy,isMenu,small)
  const rng=seed(2100)
  dust=Array.from({length:80},()=>[rng(),rng(),rng(),rng()])
  const a=gradient(sc,hy,h,[[0,'#7d365c'],[.028,'#592963'],[.13,'#342160'],[.53,'#211947'],[1,'#0d0d23']])
  rect(sc,0,hy,w,h-hy,a)
  let gg=ramp(sc.createLinearGradient(0,0,w,0),[[0,'#07051a'],[Math.max(0,mid/w-.22),'#23064322'],[mid/w,'#fa654f44'],[Math.min(1,mid/w+.22),'#23165318'],[1,'#08071d']])
  rect(sc,0,hy,w,h-hy,gg)
  for(let i=0;i<w*h/174;i++){
   let rnd=rng(),y=hy+(h-hy)*rnd,x=w*rng(),width=.6+rng()*rnd*4
   rect(sc,x,y,width,.3+rnd*.85,i%3===0?'#b390ed17':'#0807232a')
  }
  let street=front-hy
  for(let side of [-1,1]){
   for(let j=0;j<9;j++){
    const dx=side*span*(.12+j*.113),b=side*span*(.25+.12*j)
    poly(sc,[mid,hy,mid+dx*(h-hy)/street,h,mid+b*(h-hy)/street,h],j%2?'#11091915':'#cc95ff05')
   }
   for(let f of [.967,1.002,1.032]){
    let x2=mid+side*span*f*(h-hy)/street
    line(sc,mid,hy,x2,h,'#b196ff26',h*.008)
   }
  }
  halo(sc,mid,hy,h*.18,'#ff92798a',.32)
  for(let i=0;i<510;i++){
   const f=rng()**2,x=mid+(rng()-.5)*L*(f*1.8+.02)
   rect(sc,x,hy+street*f,rng()*L*.085,h*.0017,'#ffac7640')
  }
  if(isMenu){
   menuTweet=tweet('@paperhands',Art.ticker()==='ETH'?'ETH is dead.':'Bitcoin is dead.',0,true)
   menuBitmap=canvas(sky.width,sky.height)
   const bg=menuBitmap.getContext('2d');bg.setTransform(pr,0,0,pr,0,0);road(bg,11.2,0,0)
   streaks(bg,rng)
  }

 }
 function streaks(c,rng){
  const bright=['#ffd05b','#ff7434','#ef316f','#47dae6','#cab8ff']
  for(let i=0;i<87;i++){
   const side=i%2?-1:1,r=rng(),x=mid+side*w*(.07+r*.54),y=h*(.03+.94*rng()),len=.088+rng()*.64
   let g=c.createLinearGradient(x,y,x+(x-mid)*len,y+(y-hy)*len)
   let col=bright[i%5];g.addColorStop(0,col+'00');g.addColorStop(1,col+(rng()>.75?'bd':'50'))
   line(c,x,y,x+(x-mid)*len,y+(y-hy)*len,g,h*(.0006+.003*rng()))
  }
 }
 function proj(z){return fp/(fp+Math.max(-fp+.01,z))}
 function road(c,d,pan,pow,curve=()=>0,zone=-1){
  const height=front-hy,far=(h-hy)/height,edge=mid+pan*far
  function P(x,y,f){return [mid+f*(x*L+pan)+curve(f),hy+f*(height-L*y)]}
  function quad(x1,x2,y1,y2,p,q,col){
   if(zone!==4||q-p<.11||p>1)return poly(c,[...P(x1,y1,p), ...P(x2,y2,p),...P(x2,y2,q),...P(x1,y1,q)],col)
   const path=[]
   for(let v=p;v<Math.min(1,q);v+=.055)path.push(...P(x1,y1,v))
   path.push(...P(x1,y1,q),...P(x2,y2,q))
   for(let v=Math.min(1,q);v>p;v-=.055)path.push(...P(x2,y2,v))
   path.push(...P(x2,y2,p));poly(c,path,col)
  }
  let teal=pow?'#36fddc':zone===2||zone===6?'#ff5763':zone===4?'#42ffc6':'#29caff'
  if(zone>=0){
   const fill=zone===0?'#83ccff38':zone===4?'#22bd9333':'#de123936'
   quad(-1.49,1.49,0,0,0,far,fill)
  }
  for(let side of [-1,1]){
   const reach=side*1.585
   const shoulder=zone===0?gradient(c,hy,h,[[0,'#09143700'],[.13,'#16294b9e'],[.34,'#0a112cdf'],[1,'#0a0d28ed']]):gradient(c,hy,h,[[0,'#0a081f00'],[.21,'#0a081fc4'],[1,'#0a081fe8']])
   quad(reach,side*240,0,0,0,far,shoulder)
   quad(reach,side*240,.22,.22,0,far+3,'#130c2925')
   quad(side*1.49,side*1.57,0,0,0,far,'#170e32')
   quad(side*1.455,side*1.464,0,0,0,far,pow?'#8affea':'#bda1df')
   quad(side*.498,side*.505,0,0,0,far,'#a796de59')
   quad(side*1.49,side*1.51,0,0,0,far,'#ed668d')
   quad(reach,reach,.0,.12,0,far+2,'#2d184d')
   quad(reach,side*1.685,.12,.12,0,far+2,'#875697')
   quad(side*1.67,side*1.67,.12,.27,0,far+2,'#190d34')
   const tint=side===-1?teal:zone===0?'#bbf0ff':zone===4?'#ffe173':'#ff376e'
   for(let k of [0,.12,.26]){
    let xx=side*(k===.26?1.67:1.59)
    quad(xx,xx,k,k+.025,0,far+2,tint+'33')
    quad(xx,xx,k+.005,k+.015,0,far+2,k===0?'#feb175':tint)
    quad(xx,xx,k+.006,k+.009,0,far+2,'#ffefff')
   }
   for(let j=17;j>=-1;j--){
    let z=(j*4.2)-(d%4.2),q=proj(z),p=proj(z+2.3)
    if(p>far+1.4)continue
    quad(side*.488,side*.514,0,0,p,q,'#e7dbffbe')
    quad(side*1.41,side*1.439,0,0,proj(z+3.5),q,side<0?'#4eb8ddaa':'#f54c8e99')
    quad(reach,reach,.036,.086,proj(z+3.8),q,j%2===0?'#e9b6ea':'#ddd0ffad')
    quad(reach,reach,.034,.09,proj(z+1),q,tint)
    quad(side*1.67,side*1.67,.12,.31,proj(z+.35),q,'#080723')
    quad(side*1.67,side*1.67,.32,.34,proj(z+.28),q,'#fff')
    if(side===1)quad(-1.5,1.5,0,0,proj(z+1.67),proj(z+1.645),'#9689dc4a')
   }
   if(zone===0){
    quad(side*1.54,side*1.705,.275,.275,.01,far,'#d2f7ff')
    for(let j=22;j>=-1;j--){
     const z=j*4.5-d%4.5,f=proj(z)
     if(f>1.54)continue
     const key=Math.abs(j+Math.floor(d/4.5)+side*45)
     const x=side*(2.65+.87*Math.sin(key*6.554)),a=.33+.6*Math.abs(Math.sin(key*7.35))
     const v=P(x,0,f),t=P(x+side*.29,a,f),b=P(x+side*.37,0,f)
     poly(c,[...v,...t,...b,...P(x-.22*side,.119,f)],'#87d6f6ad')
     poly(c,[...v,...t,...P(x+.07*side,.34*a,f)],'#f2feff')
     poly(c,[...b,...t,...P(x+.24*side,.24*a,f)],'#1e7dd9bb')
    }
   }
   for(let j=17;j>=-1;j--){
    const z=j*8-(d%8),f=proj(z),id=(j+Math.floor(d/8))*2+(side===1?1:0)
    if(f>1.5||z>114)continue
    let x=mid+(side*2.17*L+pan)*f+curve(f),y=hy+(height-.17*L)*f,wx=L*f
    if(x<-wx||x>w+wx)continue
    c.save();c.globalAlpha=clamp((114-z)/51)
    if(!heroMode){
     const code=Math.abs(id+16),dir=zone===2||zone===6?code%7===0:zone===4?code%9!==0:(code%5<=2),color=dir?'#21efb8':'#ff316a',k=.35+(Math.sin(code*19.318)+1)*.69
     line(c,x,y-k*wx-wx*.24,x,y+wx*.25,color,Math.max(1,.018*wx))
     rect(c,x-.068*wx,y-k*wx,wx*.136,k*wx,color)
     rect(c,x-.05*wx,y-k*wx+.02*wx,wx*.09,k*wx-.04*wx,'#180c2e8f')
     halo(c,x,y-k*wx,wx*.24,color+'55')
     if(code%5===1||code%7===0){
      let t=Market.signs(zone,code,flyers[(code*7)%flyers.length]),xx=x-side*wx*.12,yy=y-(.67+k*.5)*wx
      line(c,xx,yy,xx,y+.12*wx,'#0d0929',wx*.04)
      rect(c,xx-wx*.466,yy-wx*.24,wx*.932,wx*.48,'#120b24')
      rect(c,xx-wx*.45,yy-wx*.225,wx*.9,wx*.45,color)
      rect(c,xx-wx*.44,yy-wx*.215,wx*.88,wx*.43,'#120b2e')
      c.textAlign='center';c.textBaseline='middle';c.font=wx*.233+'px Cond,Impact';c.fillStyle='#fff0cc';if(t==='₿')btc(c,xx,yy,wx*.22,'#fca741');else if(t==='ETH')eth(c,xx,yy,wx*.19,'#b2b2ff');else c.fillText(t,xx,yy+.01*wx,wx*.8)
     }
    }else{
     let y1=y-wx*.43
     line(c,x,y1,x,y+.2*wx,'#180e36',.039*wx)
     neon(c,x,y1,x,y+.2*wx,tint,.013*wx)
     halo(c,x,y1,wx*.25,tint+'8a');circle(c,x,y1,.02*wx,'#fff')
    }
    c.restore()
   }
  }
  halo(c,mid+curve(0),hy,w*.12,zone===0?'#b5e4ffdb':zone===4?'#6affc7c6':'#ffa56d94',.18)
 }
 let lastMenu=0
 function home(t,backgroundOnly=false){
  lastMenu=t
  if(!motion)t=0
  let c=ctx
  c.clearRect(0,0,w,h);c.drawImage(menuBitmap,0,0,w,h)
  const personH=small?Math.min(h*.617,w*1.284):Math.min(h*.926,w*.703)
  let personX=small?w*.719:mid,personY=small?h*.453:h*.519
  let heroW=personH*1120/1440,pulse=Math.sin(t*1.87),bounce=pulse*h*.0045
  const cardW=small?Math.min(w*.38,h*.19):Math.min(w*.173,h*.261),cardX=small?w*.244:Math.min(w-cardW*.612,mid+personH*.366),cardY=small?h*.54:h*.614
  c.save();c.translate(cardX,cardY+Math.sin(t*1.62)*4);c.rotate((small?-.12:.14)+.03*pulse);c.shadowBlur=cardW*.118;c.shadowColor='#ff2c597d';c.drawImage(menuTweet,-cardW*.5,-cardW*.284,cardW,cardW*.568);c.restore()
  const cm=small?Math.min(h*.89,w*1.33):personH
  let coins=small?[[.175,.153,.043,.65],[.934,.652,.04,-.56],[.371,.676,.043,.89]]:[[.512,.348,.051,.6],[.882,.244,.079,-.64],[.512,.737,.081,.53],[.946,.824,.041,-.33]]
  for(let i=0;i<coins.length;i++){
   const [X,Y,r,tilt]=coins[i],cx=X*w,cy=Y*h+Math.sin(i*1.2+t*1.6)*h*.012,cr=cm*r
   coin(c,cx,cy,cr,tilt+Math.cos(t+i)*.2,tilt*.97)
   star(c,cx+cr*.36,cy-cr*.8,cr*(.19+.09*Math.sin(i+t*2.8)),'#fffceb')
  }
  for(let [x,y,f,v] of dust){
   let px=x*w,py=((y-t*.029*f)%1+1)%1*h
   if(Math.abs(px-personX)<personH*.174&&py<personY)continue
   if(f>.86)star(c,px,py,cm*(.003+v*.008),v>.44?'#fff698':'#fff')
   else line(c,px,py,px+Math.sign(px-personX)*v*cm*.007,py-f*cm*.004,v<.55?'#ffe79b9a':'#ff774697',cm*.0025)
  }
  let shadowY=personY+personH*.432
  halo(c,personX,shadowY,personH*.21,'#020313e8',.18)
  
  if(!backgroundOnly)Idle.draw(c,t,personX,shadowY,personH*.875)
 }
 let cutShot=null,wasStunt=false
 function wipe(progress,color){
  if(!cutShot||progress>=1){cutShot=null;return}
  const a=clamp(progress),s=a*a*(3-2*a),x=(1-s)*(w+h*.26)
  ctx.save()
  ctx.beginPath();ctx.moveTo(-1,0);ctx.lineTo(x,0);ctx.lineTo(x-h*.26,h);ctx.lineTo(-1,h);ctx.clip()
  ctx.drawImage(cutShot,0,0,w,h)
  ctx.restore()
  neon(ctx,x,0,x-h*.26,h,color,Math.min(w,h)*.013)
 }
 function frame(run,empty=false){
  if(!empty&&wasStunt!==run.stunt){
   cutShot=null
   if(motion&&(run.auto||run.stunt)){
    cutShot=canvas(screen.width,screen.height)
    cutShot.getContext('2d').drawImage(screen,0,0)
   }
   wasStunt=run.stunt
  }
  scene(run,empty)
  if(!empty&&cutShot)wipe(run.stunt?run.shotProgress/.064:(HANDOFF-run.power)/.255,['#47f2ff','#37fc9c','#ffd347'][run.autoType])
 }
 function scene(run,empty=false){
  if(run.stunt&&!empty)return Rush.draw(ctx,w,h,run,document.documentElement.lang)

  if(run.flat)return Views.side(ctx,run)
  ctx.clearRect(0,0,w,h)
  Drive.draw(ctx,w,h,run,empty,sheet)
 }
 function burst(run,color,gem=false,x=run.x,y=.58,num=14){
   if(!motion)return
   for(let i=0;i<num;i++){
     let a=Math.random()*TAU,spd=.23+Math.random()*1.52
     run.fx.push({x,y,vx:spd*Math.cos(a),vy:spd*Math.sin(a)+.61,r:.009+Math.random()*(gem?.044:.035),color,gem,t:run.t,life:.25+Math.random()*.32})
   }
 }
 // Blend through the expression shot instead of cutting the entire viewport.
 let outgoing=null
 function focus(time,run){
  if(!motion){Cinema.draw(ctx,w,h,time,ACCENTS[run.zone]);return}
  const v=time/Cinema.duration
  if(time===0){
   outgoing=canvas(screen.width,screen.height)
   outgoing.getContext('2d').drawImage(screen,0,0)
  }
  if(v>.62){
   scene(run)
   ctx.save();ctx.globalAlpha=1-Worlds.smooth((v-.62)/.38)
   Cinema.draw(ctx,w,h,time,ACCENTS[run.zone])
   ctx.restore()
  }else Cinema.draw(ctx,w,h,time,ACCENTS[run.zone])
  if(outgoing&&v<.23){
   ctx.save();ctx.globalAlpha=1-Worlds.smooth(v/.23)
   ctx.drawImage(outgoing,0,0,w,h);ctx.restore()
  }else outgoing=null
 }
 // A live push in, a blink on the FBX, then one camera track from shoe height.
 // The hero keeps running forward. The final lens matches the gameplay projection.
 let saved=null
 const orbit=Cinema.chase[0]
 function take(){
  if(!heroMode)return
  const still=canvas(sky.width,sky.height),c=still.getContext('2d')
  home(lastMenu,true);c.drawImage(sky,0,0);c.drawImage(screen,0,0)
  const ph=small?Math.min(h*.617,w*1.284):Math.min(h*.926,w*.703)
  const y=h*(small?.453:.519)+ph*.432
  saved={still,x:small?.719:mid/w,feet:y/h,H:ph*.875/h,t:lastMenu}
 }
 function release(){saved=null;outgoing=null}
 function runway(run,seconds){
  const v=Object.create(run)
  v.d=run.d+seconds*run.speed;v.t=run.t+seconds
  v.stride=(1+(seconds*(1.55+run.speed*.032))%1)%1
  scene(v)
 }
 function intro(time,run){
  const c=ctx,cx=w*.5,cy=h*.5
  const mix=(x,y,u)=>x+(y-x)*u,S=v=>(v=clamp(v),v*v*(3-2*v))
  // During the push-in, cache the first real horizon for the eye close-up.
  if(saved&&!saved.destination&&time>=.32&&time<1.55){
   const ratio=Math.min(1,920/Math.max(w,h))
   const dest=saved.destination=canvas(Math.round(w*ratio),Math.round(h*ratio))
   const next=Object.create(run);next.d=run.d-(Cinema.opening-1.55)*run.speed
   Worlds.sky(dest.getContext('2d'),dest.width,dest.height,next,dest.height*.623,1,0,true,Worlds.palette(run))
  }
  if(time<.55&&saved){
   const t=S(time/.55),zoom=mix(1,Math.min(5.4,Math.min(2.5,w/h*2.33)/saved.H),t)
   const x=w*saved.x,y=h*saved.feet,H=h*saved.H
   const left=clamp(mix(x,cx,t)-x*zoom,w*(1-zoom),0)
   const top=clamp(mix(y-.897*H,h*.379,t)-(y-.897*H)*zoom,h*(1-zoom),0)
   c.save();c.translate(left,top);c.scale(zoom,zoom)
   c.drawImage(saved.still,0,0,w,h)
   Idle.draw(c,saved.t+time,x,y,H,S(time/.35));c.restore()
   const band=.08*h*t
   rect(c,0,0,w,band,'#070616');rect(c,0,h-band,w,band,'#070616')
   if(time>.469)shutter(.08+.423*S((time-.469)/.081))
   return
  }
  function shutter(amount){
   const b=h*amount
   rect(c,0,0,w,b,'#070616');rect(c,0,h-b,w,b,'#070616')
   const edge=Worlds.colors[run.world.id][3]+'8a'
   line(c,0,b,w,b,edge,2);line(c,0,h-b,w,h-b,edge,2)
  }
  if(time<1.55){
   Cinema.draw(c,w,h,time-.55,Worlds.colors[run.world.id][3],true,saved?.still,saved?.destination)
   if(time<.65)shutter(.503-.426*S((time-.55)/.1))
   return
  }
  const q=clamp((time-1.55)/(Cinema.opening-1.55)),k=Math.round(89*q)
  if(k===89){
   const ready=Object.create(run)
   ready.stride=.125;ready.d=run.d+(time-Cinema.opening)*run.speed
   ready.t=run.t+time-Cinema.opening
   scene(ready);return
  }
  const page=Math.floor(k/30),j=k%30,cols=page?6:3,sw=page?576:1152
  // Orbit is composited directly on the active district. Match projection,
  // light, player scale, clock and stride to the first normal gameplay frame.
  const m=Math.min(h,w),Hf=Math.min(h*.304,w*.451)*1.25
  const approach=S((q-.51)/.49),rotate=S((q-.297)/.42)
  const sh=mix(mix(Math.max(h*1.066,w*.543),h*.909,S((q-.2)/.3)),Hf,approach)
  const x=cx-w*.043*Math.sin(Math.PI*q)*(1-approach)
  const y=mix(h*(.495-.019*S((q-.34)/.24)),h*(small?.807:.847)-Hf*.4,approach)
  const foot=y+sh*mix(.298,.396,S((q-.05)/.57))
  const shot={bank:1-rotate,x,foot:mix(foot,h*(small?.807:.847),approach),
   horizon:h*mix(.623,small?.306:.344,S((q-.23)/.77)),
   zoom:1.57*(1-rotate),props:.24+.76*S((q-.09)/.6),items:S((q-.51)/.415)}
  const lead=Object.create(run),dt=time-Cinema.opening
  lead.d=run.d+dt*run.speed;lead.t=run.t+dt
  c.clearRect(0,0,w,h)
  Drive.draw(c,w,h,lead,true,sheet,shot)
  const tint=Worlds.colors[run.world.id][3]
  const streak=1-S((q-.12)/.52)
  if(streak){
   c.save();c.globalAlpha=.52*streak
   for(let i=0;i<44;i++){
    const [a,b,g,r]=dust[i],sx=((a-q*(2.7+g*1.3)+9)%1)*1.54*w
    const dy=b*h,width=w*(.11+.42*g)
    line(c,sx-width,dy,sx,dy+h*.034*(1-rotate),r>.52?'#ffbb84a6':tint,1.5+g*3)
   }
   c.restore()
  }
  halo(c,x,shot.foot,sh*mix(.38,.288,approach),'#020218ef',mix(.103,.21,approach))
  if(streak)halo(c,x,y,sh*.63,tint+'33')
  const rw=sh*sw/576
  c.drawImage(Cinema.chase[page],(j%cols)*sw,Math.floor(j/cols)*576,sw,576,x-rw/2,y-sh/2,rw,sh)
  if(q<.5){
   for(const at of [.081,.361]){
    const dt=(q-at)*7
    if(dt<=0||dt>1)continue
    c.save();c.globalAlpha=1-dt
    const dx=x+sh*(at<.2?.193:.074)
    halo(c,dx,foot,.36*sh,'#ffad2df3',.18)
    for(let i=0;i<54;i++){
     const [a,b,d,e]=dust[i]
     const px=dx-sh*(a+.16)*dt,py=foot+sh*(.3*dt*dt-dt*.41*b)
     line(c,px,py,px+.07*sh*a,py+.022*sh*d,e>.47?'#faffbb':'#ff9c47',m*.004)
    }
    c.restore()
   }
  }
  const bars=h*(.103+.4*(1-S(q/.08)))*(1-approach)
  rect(c,0,0,w,bars,'#060518');rect(c,0,h-bars,w,bars,'#060518')
 }
 return {size,budget,reduce,home,frame,burst,sheet,hero,focus,intro,runway,take,release,orbit}
})()
