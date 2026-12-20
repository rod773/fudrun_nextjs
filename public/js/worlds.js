'use strict';
const Worlds=(()=>{
 const {PI,TAU,seed,clamp,canvas,gradient,rect,circle,poly,line,halo,star,neon}=Art
 const names=['COLD STORAGE','SERVER FARM','WHALE BAY','SAKURA PASS','ICE VAULT','BURN ZONE','MOON BASE','NEON HEIGHTS']
 const colors=[
 ['#06132e','#335b9d','#b2f7ff','#82efff','#99a3ff','#123061'],
 ['#030e1c','#054354','#4cfadc','#39ffca','#39acf1','#042535'],
 ['#11143b','#573776','#ffa1a5','#52ddff','#ff447f','#152047'],
 ['#381238','#e04464','#ffce6f','#ff9666','#ff66b6','#601c48'],
 ['#170932','#432089','#82fbff','#9acfff','#b44dff','#27165a'],
 ['#200b32','#9a2039','#ffb45a','#ff763b','#fc375d','#43122e'],
 ['#04051b','#24205a','#636ce0','#c4a9ff','#54fbff','#211540'],
 ['#0c0a31','#39238a','#fa67ad','#f650d5','#39e6ff','#281352']]
 const cache=new Map(),rand=seed(3776),bits=Array.from({length:115},()=>[rand(),rand(),rand(),rand()])
 // Render the large, distant features once. Only two paintings are used during a crossing.
 function painting(k,stretch){
  const key=k+'-'+stretch
  if(cache.has(key))return cache.get(key)
  const bg=canvas(1800,660),c=bg.getContext('2d'),rng=seed(443+k)
  const [top,mid,dawn,a,b,road]=colors[k]
  rect(c,0,0,1800,660,gradient(c,0,595,[[0,top],[.54,mid],[1,dawn]]))
  for(let i=0;i<670;i++){
   const x=rng()*1800,y=530*rng()
   if(i%20===0)star(c,x,y,2+rng()*6,a)
   else circle(c,x,y,rng()*1.42,'#ffffffaa')
  }
  function sun(x,y,r,col,lines=false){
   c.save();c.translate(x,y);c.scale(stretch,1);x=0;y=0
   halo(c,x,y,r*2.1,col+'b3');circle(c,x,y,r,gradient(c,y-r,y+r,[[0,'#fffdd7'],[.42,col],[1,lines?'#ff5f57':a]]))
   if(lines){
    c.save();c.beginPath();c.arc(x,y,r,0,TAU);c.clip()
    for(let i=0;i<10;i++)rect(c,x-r,y+r*i*.11,r*2,2+i*1.4,mid)
    c.restore()
   }
   c.restore()
  }
  function ridge(baseline,scale,lit,shade,snow){
   for(let x=-140;x<2050;x+=38+65*rng()){
    const y=baseline-scale*(.13+rng()*.88),d=64+rng()*170
    poly(c,[x-d,615,x,y,x+d,615],shade)
    poly(c,[x-d,615,x,y,x-d*.19,y+(615-y)*.51,x+d*.01,615],lit)
    if(snow)poly(c,[x-d*.27,y+(615-y)*.27,x,y,x+d*.22,y+(615-y)*.22,x+d*.051,y+(615-y)*.136,x-d*.016,y+(615-y)*.208,x-d*.059,y+(615-y)*.153],'#d5ffffd8')
   }
  }
  if(k===0){
   sun(1170,203,90,'#b9ffff')
   c.globalCompositeOperation='lighter'
   for(let i=0;i<520;i++){
    const x=3.6*i,y=245+62*Math.sin(x*.0063)+24*Math.cos(x*.012)
    const ht=120+85*Math.cos(x*.016)
    rect(c,x,y-ht,4,ht,gradient(c,y-ht,y,[[0,'#186ef100'],[.74,'#20e5bd3e'],[1,'#56ffda99']]))
   }
   c.globalCompositeOperation='source-over'
   ridge(509,275,'#81b6e9','#364c96',true);ridge(558,169,'#4375a4','#1e3565',true)
   for(let i=0;i<490;i++){
    const x=rng()*1800,y=474+114*rng()
    poly(c,[x-24,604,x,y,x+19,604],top)
   }
  }else if(k===1){
   c.font='18px monospace'
   for(let i=0;i<90;i++){
    const x=i*20,h=rng()*570
    for(let y=0;y<h;y+=20){
     c.fillStyle=y>h-22?'#96ffee':y>h-110?'#42ffd483':'#11e4cb26'
     c.fillText(rng()>.5?'0':'1',x,y)
    }
   }
   halo(c,900,480,500,'#18fdb5a3')
   for(let j=0;j<9;j++){
    c.strokeStyle=j%3===0?a:'#30e6e05a';c.lineWidth=j%3?3:9
    c.setLineDash([j%2?56:19,j%2?21:9]);c.beginPath();c.arc(900,513,140+32*j,0,TAU);c.stroke()
   }
   c.setLineDash([])
   for(let d of [-1,1])for(let i=0;i<8;i++){
    let x=900+d*(290+89*i)-43,y=433-i*51-rng()*64
    rect(c,x,y,83,620,road)
    for(let y0=y+6;y0<600;y0+=19){
     rect(c,x+4,y0,75,15,top)
     rect(c,x+10,y0+3,7,5,rng()<.65?a:b)
     rect(c,x+31,y0+5,39,3,mid)
    }
   }
  }else if(k===2){
   for(let i=0;i<125;i++){
    const x=rng()*1800,y=rng()*320
    halo(c,x,y,90+rng()*350,i%2?'#180f42be':'#5825848d',.18)
   }
   for(let x of [599,1308]){
    let y=45
    for(let i=0;i<10;i++){
     let xx=x-70+rng()*129,yy=y+40
     neon(c,x,y,xx,yy,'#85a8ff',2.5);x=xx;y=yy
    }
    halo(c,x,y,174,'#f5d0ffab')
   }
   ridge(550,87,'#5f3c78','#432956')
   for(let i=0;i<6;i++){
    let x=104+i*322,y=467+74*rng(),ht=115+128*rng()
    for(let d of [-1,1]){
     line(c,x+53*d,y,x+53*d,615,top,14)
     line(c,x+39*d,y,x+7*d,y-ht,top,9)
     for(let j=0;j<8;j++)line(c,x+(39-j*4)*d,y-ht*j/8,x-(35-j*4)*d,y-ht*(j+1)/8,top,4)
    }
    rect(c,x-99,y-41,198,50,top)
    for(let m=-86;m<88;m+=17)rect(c,x+m,y-29,12,7,m%3?'#ffb652':a)
    halo(c,x,y-ht,46,'#ff4658');circle(c,x,y-ht,5,'#ffe3b6')
   }
  }else if(k===3){
   sun(1061,327,236,'#ffdf86',true)
   ridge(555,265,'#cd4968','#ad3562');ridge(573,150,'#883262','#63245b')
   for(let x of [110,475,660,1284,1550,1720]){
    const y=280+rng()*195,sz=.67+rng()*.48
    c.save();c.translate(x,y);c.scale(sz,sz)
    line(c,0,-103,0,0,top,6);circle(c,0,-85,6,top)
    rect(c,-41,0,82,605,top)
    for(let i=0;i<5;i++){
     let s=68+i*14,t=i*56
     rect(c,-s*.55,t,s*1.1,54,top)
     for(let x=-s*.45;x<s*.48;x+=15)rect(c,x,t+13,9,19,'#ffab5d')
     poly(c,[-s,t-10,-s*.84,t-1,-s*.44,t-9,0,t-46,s*.44,t-9,s*.84,t-1,s,t-10,s*.87,t+10,-s*.87,t+10],top)
     line(c,-s*.82,t+10,s*.82,t+10,'#ff8544',2.6)
    }
    c.restore()
   }
   for(let i=0;i<370;i++){
    const x=1800*rng(),y=542+57*rng()+37*Math.sin(x*.018)
    circle(c,x,y,18+rng()*37,i%3?'#852050':'#da4476')
   }
  }else if(k===4){
   halo(c,910,483,630,'#51f9ff9d')
   for(let inv of [1,-1]){
    c.save();if(inv<0){c.translate(0,595);c.scale(1,-1)}
    for(let i=0;i<132;i++){
     const x=1800*rng(),s=24+rng()*114,y=40+rng()*(124+Math.abs(x-900)*.34),dx=(900-x)*.19
     poly(c,[x-s,-5,x+dx,y,x+s,-5],i%2?'#241053':'#442281')
     poly(c,[x-s,-5,x+dx,y,x+s*.24,-5],gradient(c,0,y,[[0,top],[.67,'#4632a3'],[1,i%3?b:a]]))
     line(c,x+s*.25,0,x+dx,y,'#bbfaffad',2)
    }
    c.restore()
   }
  }else if(k===5){
   for(let j=0;j<62;j++){
    const x=1038+(rng()-.5)*880,y=195-rng()*220
    halo(c,x,y,85+176*rng(),'#3e1337ae',.53)
   }
   halo(c,1040,285,360,'#ff5f13')
   poly(c,[285,600,756,420,969,249,1106,249,1313,390,1600,600],top)
   for(let i=0;i<52;i++){
    let x=967+rng()*144,y=243,dx=(x-1038)*.58
    for(let j=0;j<10;j++){
     const xx=x+dx+rng()*44-22
     neon(c,x,y,xx,y+36,i%4?'#ff4109':'#ff9d19',1+rng()*5)
     x=xx;y+=36
    }
   }
   halo(c,1035,244,132,'#ffbe35',.49)
   for(let i=0;i<420;i++){
    const y=rng()*252,x=1035+(rng()-.5)*(770-2.41*y)
    line(c,x,y,x+4,y+8,i%4?a:dawn,rng()*4)
   }
   ridge(578,215,'#64123d','#330d2d');ridge(592,118,'#361027','#210d28')
  }else if(k===6){
   halo(c,580,110,388,'#5795ff5c');sun(543,272,49,'#ebfafc')
   c.save();c.translate(1100,284);c.scale(stretch,1);c.rotate(-.32)
   halo(c,0,0,330,'#9380ffab')
   for(let i=-1;i<=1;i+=2){
    if(i>0){
     circle(c,0,0,228,gradient(c,-228,228,[[0,'#ffe4ae'],[.29,'#e387b6'],[.67,'#9055c8'],[1,'#28266a']]))
     c.save();c.beginPath();c.arc(0,0,228,0,TAU);c.clip()
     for(let j=0;j<38;j++)rect(c,-235,-222+rng()*450,470,rng()*17,'#ffd8ed33')
     halo(c,-179,121,387,'#18164eec');c.restore()
    }
    for(let r=290;r<480;r+=4){
     c.beginPath();c.ellipse(0,0,r,r*.186,0,i>0?0:PI,i>0?PI:TAU)
     c.lineWidth=r>388&&r<409?1:3.4;c.strokeStyle=r%12===2?'#fff7de':'#bb86efae';c.stroke()
    }
   }
   c.restore();ridge(566,129,'#534aa6','#292361')
  }else{
   sun(852,354,220,'#ff9e5e',true)
   for(let l=0;l<3;l++)for(let x=0;x<1820;){
    const y=512-(.28+.72*Math.abs(x-900)/900)*rng()*(636-l*106)+l*40,w=42+76*rng()
    rect(c,x,y,w,650,l===0?mid:l===1?road:top)
    line(c,x,y,x,620,l===1?b:a,3)
    line(c,x,y,x+w,y,a,3)
    if(rng()>.65){line(c,x+w*.5,y,x+w*.5,y-76,road,6);circle(c,x+w*.5,y-76,4,a)}
    for(let j=y+10;j<597;j+=15)for(let i=x+6;i<x+w-9;i+=12)if(rng()>.31)rect(c,i,j,7,7,rng()<.4?'#f29dc6':'#51aaf0')
    x+=w+3
   }
  }
  if(cache.size>=3)cache.delete(cache.keys().next().value)
  cache.set(key,bg);return bg
 }
 const sparse=bits.slice(0,42)
 const smooth=x=>{x=clamp(x);return x*x*(3-2*x)}
 // Near props leave the frame last. Each material uses the same transition
 // clock, so effects never cut ahead of the actual ground under the player.
 const cacheColors=colors.map(row=>row.map(s=>parseInt(s.slice(1),16)))
 function palette(r){
  const {id,prev}=r.world,u=smooth(r.transition)
  if(u>=1||prev===id)return colors[id]
  if(!u)return colors[prev]
  return cacheColors[id].map((n,i)=>{
   const m=cacheColors[prev][i],mix=shift=>Math.round(((n>>shift)&255)*u+((m>>shift)&255)*(1-u))
   return '#'+((mix(16)<<16)+(mix(8)<<8)+mix(0)).toString(16).padStart(6,'0')
  })
 }
 let queued=''
 function warm(next,stretch){
  const key=next+'-'+stretch
  if(key===queued||cache.has(key))return
  queued=key
  const prepare=()=>{if(queued===key){painting(next,stretch);queued=''}}
  if(typeof requestIdleCallback==='function')requestIdleCallback(prepare,{timeout:540})
  else setTimeout(prepare,0)
 }
 function sky(c,w,h,r,hy,bank,bend,lite,ink){
  const stretch=Math.round(20*clamp(.93*h/w,.3,1.06))/20
  const {id,prev}=r.world,blend=smooth(r.transition*1.22)
  // Pre-render the incoming skyline about two seconds before a crossing.
  if(r.endless&&r.worlds[1]&&r.world.end-r.d<Math.max(48,2*r.speed)){
   warm(r.worlds[1].id,stretch)
  }else if(!r.endless&&id===prev&&!r.flat){
   const change=r.base+(r.edge-r.base)*.54
   if(change-r.d<Math.max(48,2*r.speed)&&change>r.d)warm(r.districtAt(change+1).id,stretch)
  }
  function layer(k,alpha){
   c.save();c.globalAlpha=alpha
   const [top,mid,dawn,,,road]=colors[k],H=hy*1.12,W=Math.max(w*1.25,H*2.55)
   const x=(w-W)*.5-(W-w)*(.19*Math.sin(r.d*.009)+.22*bank)+bend*.19
   const bg=painting(k,stretch);c.drawImage(bg,x,0,W,H)
   rect(c,0,hy,w,h-hy,gradient(c,hy,h,[[0,dawn],[.065,mid],[.38,road],[1,top]]))
   c.globalAlpha=alpha*(k===2||k===3?.27:.119);c.translate(0,hy*2);c.scale(1,-1);c.drawImage(bg,x,0,W,H);c.restore()
  }
  if(blend<1&&id!==prev)layer(prev,1)
  if(blend>0)layer(id,blend)
  for(let i=0;i<(lite?20:48);i++){
   const [a,b,q]=bits[i],f=((a+r.d*.017+2)%1)**2,y=hy+(h-hy)*f
   line(c,w*b,y,w*(b+q*.23),y,ink[3]+'51',.46+f*2)
  }
 }
 function particles(c,w,h,r,hy,lite){
  const {id,prev}=r.world,b=smooth((r.transition-.09)/.88)
  function weather(k,weight){
   if(weight<=0)return
   c.save();c.globalAlpha*=weight
   const t=r.t
  for(let [a,b,q,s] of lite?sparse:bits){
   const x=w*((a+2+.02*Math.sin(t*1.7+s*22)+t*(.028*q+.012))%1),f=(b+2+t*(.13+.12*s))%1,y=f*h,z=(.001+.0026*q)*h
   if(k===0)circle(c,x,y,z*.93,'#e9fcffd9')
   else if(k===1)line(c,x,y,x,y+z*8,'#73ffd970',z*.42)
   else if(k===2)line(c,x,y,x-z*3.2,y+z*8,'#bfdfff76',z*.33)
   else if(k===3){
    c.save();c.translate(x,y);c.rotate(t*3+b*54);c.scale(1.8,.72);circle(c,0,0,z,'#ffb1dccc');c.restore()
   }else if(k===5)line(c,x,h-y,x+z,h-y-z*3,'#ffa345d9',z*.87)
   else if(q>.62&&y<hy)star(c,x,y,(2+Math.sin(t*4+s*20))*z,'#f6e4ff')
  }
   c.restore()
  }
  if(b<1)weather(prev,1-b)
  weather(id,b)
 }
 return {names,colors,sky,particles,palette,smooth}
})()
