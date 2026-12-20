'use strict';
const Cinema=(()=>{
 const {TAU,seed,clamp,halo,gradient,poly,rect,star,line}=Art
 const load=k=>{const i=new Image();i.src='film/'+k+'.webp';return i}
 const eyes=[0,1,2,3].map(n=>load('e'+n)),chase=[0,1,2].map(n=>load('r'+n))
 const jumps={back:load('back'),side:load('side')}
 const slide=load('slide'),turn=load('turn')
 const roll=[slide,turn,...eyes,...chase,...Object.values(jumps)]
 const available=()=>eyes.every(m=>m.naturalWidth>0)
 const rand=seed(3776),rays=Array.from({length:84},(_,i)=>[TAU*rand(),rand(),rand(),rand(),i])
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 const duration=reduced?.24:.62,opening=3.07
 const S=x=>(x=clamp(x),x*x*(3-2*x))
 function draw(c,w,h,t,accent,launch=false,backdrop=null,destination=null){
  const u=clamp(t/(launch?1.00:duration))
  const i=reduced?36:Math.round((launch?0:9)+(launch?47:38)*u),idx=i%12
  const delta=launch?S((u-.39)/.4):S((u-.29)/.44)
  const cx=w*.5,cy=h*.5,m=Math.min(w,h),rad=Math.hypot(w,h)*.5
  const flash=reduced?0:Math.max(0,1-Math.abs(u-(launch?.71:.62))/.116)
  const dh=Math.min(w*1.024,Math.max(h,w*.556))*(1+.037*u+.108*delta)
  const dw=dh*1.8
  c.save()
  rect(c,0,0,w,h,gradient(c,0,h,[[0,'#05051a'],[.5,'#382342'],[1,'#080819']]))
  if(backdrop){
   const z=1.23+.32*u
   const blend=destination?S((u-.05)/.79):0
   c.save();c.globalAlpha*=.75*(1-blend)
   if(blend<1)c.drawImage(backdrop,-w*(z-1)*.59,-h*(z-1)*.5,w*z,h*z)
   c.restore()
   if(blend>0){
    c.save();c.globalAlpha*=blend*.82
    c.drawImage(destination,0,0,w,h);c.restore()
   }
  }
  halo(c,cx,cy,m,accent+'a6');halo(c,cx+m*.22,cy+.06*m,m*.67,'#ff621db3')
  if(!reduced)for(const [a,p,f,v,j] of rays){
   const x=m*.13+((p+u*.79)%1)*rad*.76,dx=Math.cos(a),dy=Math.sin(a),d=.001+v**5*.011
   poly(c,[cx+x*dx,cy+x*dy,cx+1.2*rad*dx,cy+1.2*rad*dy,cx+rad*(1.2*dx-d*dy),cy+rad*(1.2*dy+d*dx)],j%7===0?'#ffb467aa':j%2?accent+'69':'#0004168e')
  }
  if(available()){
   c.drawImage(eyes[Math.floor(i/12)],(idx%4)*900,Math.floor(idx/4)*500,900,500,cx-dw/2,cy-dh/2,dw,dh)
  }
  const v=c.createRadialGradient(cx,cy,m*.21,cx,cy,rad)
  v.addColorStop(0,'#06021b00');v.addColorStop(.86,'#13073563');v.addColorStop(1,'#05061eea')
  rect(c,0,0,w,h,v)
  if(flash>0){
   const glint=cx-.193*dh
   c.save();c.globalAlpha*=flash
   halo(c,glint,cy,m*.67,'#ffdc889e',.071)
   star(c,glint,cy,.065*m*flash,'#fffbe8')
   c.restore()
  }
  const band=Math.max(h*(.077+.074*delta),(h-dh)*.5+1)
  rect(c,0,0,w,band,'#070616');rect(c,0,h-band,w,band,'#070616')
  line(c,0,band,w,band,accent+'75',2)
  if(launch&&!reduced&&u>.932){
   const y=cy-(u-.932)*h*9
   rect(c,0,y,w,h-2*y,'#070514')
   line(c,0,y,w,y,accent,3);line(c,0,h-y,w,h-y,accent,3)
  }
  c.restore()
 }
 function runner(c,r,H,normal,side=false,bank=0){
  if(!side&&r.glide>0&&slide.naturalWidth){
   const t=1-r.glide/.84
   const frame=(bank>=.54?15:0)+(t<.32?Math.round(t*7/.32):t<.69?7:8+Math.round((t-.69)*6/.31))
   const s=H*1.25
   c.drawImage(slide,(frame%5)*320,Math.floor(frame/5)*320,320,320,-s*.5,-s*.5,s,s)
   return
  }
  if(!side&&bank>.72){side=true;normal=Views.sprites.side}
  else if(!side&&bank>.26&&r.jumpT<0&&turn.naturalWidth){
   const j=Math.floor(r.stride*24),s=H*1.25
   c.drawImage(turn,(j%6)*240,Math.floor(j/6)*240,240,240,-s*.5,-s*.5,s,s)
   return
  }
  const sheet=side?jumps.side:jumps.back
  let frame=r.jumpT<0?-1:Math.round(42*r.airPhase)
  if(r.landing>0&&r.jumpT<0)frame=42+Math.round(11*(1-r.landing/.193))
  if(frame>=0&&sheet.naturalWidth){
   const s=H*1.25
   c.drawImage(sheet,(frame%9)*390,Math.floor(frame/9)*390,390,390,-s*.5,-s*.5,s,s)
   return
  }
  if(normal.naturalWidth){
   const j=Math.floor(r.stride*24)
   c.drawImage(normal,(j%8)*414,Math.floor(j/8)*450,414,450,-H*.575,-H*.625,H*1.15,H*1.25)
  }
 }
 return {available,draw,runner,duration,opening,reduced,roll,chase}
})()
