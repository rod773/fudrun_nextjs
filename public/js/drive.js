'use strict';
const Drive=(()=>{
 const {PI,TAU,clamp,rect,poly,line,circle,gradient,halo,neon,star,tweet}=Art
 const cache=[],motion=!matchMedia('(prefers-reduced-motion: reduce)').matches
 let tracking=true,lite=false
 const quality=v=>{lite=v}
 // Small spinning tokens use a shared atlas instead of separate radial gradients.
 const atlas={BTC:[],ETH:[]}
 function coin(c,x,y,r,phase,tilt){
  if(!lite&&r>17)return Art.coin(c,x,y,r,phase,tilt)
  const i=Math.round(phase*14),frames=atlas[Art.ticker()]
  let tile=frames[i+18]
  if(!tile){
   tile=frames[i+18]=Art.canvas(128,128)
   Art.coin(tile.getContext('2d'),64,64,38,i/14)
  }
  const u=r*64/38
  c.save();c.translate(x,y);c.rotate(tilt);c.drawImage(tile,-u,-u,2*u,2*u);c.restore()
 }
 const switchCam=v=>{tracking=v}
 function draw(c,w,h,r,empty,normal,shot=null){
  const small=w/h<.9,k=r.world.id,previous=r.world.prev,u=r.transition
  const bank=shot?shot.bank:empty||r.auto||!motion||!tracking?0:r.bank
  const paint=Worlds.palette(r)
  const [,mid,,primary,secondary,base]=paint,gold='#ffc04e',ice='#57fff2',hot='#ff254d'
  const L=Math.min(w*.303,h*.277),dist=r.d,speed=r.speed,t=r.t
  const H=Math.min(h*.304,w*.451)*(1-bank*(small?.29:.10))
  const horizon=shot?shot.horizon:h*((small?.306:.344)+.065*bank)
  const front=shot?shot.foot:h*((small?.807:.847)-.113*bank),a=front-horizon
  const fp=(small?12.6:11.3)*(1+.48*Math.log1p(Math.max(0,speed-30)/21)),offset=-L*r.x*(small?.115:.22)
  const bend=id=>id===1||id===4?.32:1
  const roadBend=bend(previous)+(bend(k)-bend(previous))*Worlds.smooth(u)
  const curvature=motion?(Math.sin(dist*.026)*.59+.32*Math.sin(dist*.071))*roadBend*(small?.38:.91)*L*(1-bank):0
  const curve=f=>curvature*Math.max(0,1-f)**2
  // On a sweeping camera move the track remains a single continuous surface.
  // Each point shares the same projection, including pits, coin lines and the runner.
  const camX=shot?shot.x:w*(.5-bank*.285),turn=bank*.87,LX=L*(1-turn)
  const px=bank*w*(small?.71:.77)/Math.max(15,speed*1.09)*(shot?1+shot.zoom:1)
  const depth=(1-bank*.8)/fp,tilt=bank*(small?.092:.102)
  const F=(z,l=0)=>1/Math.max(.13,1+z*depth-(l-r.x)*tilt)
  const VX=l=>LX*(l-r.x*bank)+offset*(1-bank)
  const P=(l,z,q=0)=>{const f=F(z,l);return [camX+(px*z+VX(l))*f+curve(f),horizon+(a-H*q)*f]}
  function surface(l,u,z0,z1,y,col){poly(c,[...P(l,z0,y),...P(u,z0,y),...P(u,z1,y),...P(l,z1,y)],col)}
  function seg(l,u,z0,z1,y,y1,col,lw=1,lit=false){const A=P(l,z0,y),B=P(u,z1,y1);(lit?neon:line)(c,A[0],A[1],B[0],B[1],col,Math.max(.45,lw))}
  function wall(l,u,z,y,y1,col){poly(c,[...P(l,z,y),...P(u,z,y),...P(u,z,y1),...P(l,z,y1)],col)}
  function sign(x,y,w,h,msg,tint,bg='#130e29'){
   rect(c,x-w*.5,y-h*.5,w,h,tint,h*.15)
   rect(c,x-w*.5+h*.036,y-h*.462,w-h*.072,h*.924,bg,h*.12)
   c.font=h*.65+'px Cond,Impact,sans-serif';c.textAlign='center';c.textBaseline='middle'
   c.fillStyle=tint;c.fillText(msg,x,y+h*.045,w*.89)
  }
  function arrow(x,y,s,dir,col){
   const t=s*dir
   poly(c,[x-s*.57,y-t*.15,x,y+t*.35,x+s*.57,y-t*.15,x+s*.57,y+t*.2,x,y+t*.71,x-s*.57,y+t*.2],col)
  }
  const anchor=P(r.x,0),heroX=anchor[0],foot=anchor[1]-r.y*H*.47
  c.save()
  if(motion&&r.flash>.11)c.translate(Math.sin(t*119)*r.flash*11,Math.cos(t*87)*r.flash*7)
  Worlds.sky(c,w,h,r,horizon,bank,curvature,lite,paint)
  if(!r.endless&&bank<.07)Raids.sky(c,w,h,r,horizon,w/2,offset,L,F,front,curve)
  function scenery(k,incoming){
  const [night,,,primary,secondary,base]=Worlds.colors[k]
  const space=k===1||k===4?6.4:9.8
  for(let j=14;j>=-1;j--){
   const n=Math.floor(dist/space)+j,z=n*space-dist
   if(z>(lite?66:108)||z< -5)continue
   const phase=Worlds.smooth((u-(1-clamp(z/58))*.425)/.575)
   const alpha=(incoming?phase:1-phase)*(shot?shot.props:1)
   if(alpha<.002)continue
   for(let d of [-1,1]){
    const v=2.19*d,f=F(z,v),[x,y]=P(v,z),s=L*f
    if(x< -s*1.1||x>w+s*1.1||(d>0&&bank>.25))continue
    c.save();c.translate(x,y);c.globalAlpha=alpha*clamp(lite?(66-z)/22:(108-z)/54)*clamp((z+5)/5)
    if(k===0){
     rect(c,-s*.027,-s*.39,s*.054,s*.8,'#190f36')
     poly(c,[-s*.63,s*.19,0,-s*.12,s*.64,s*.19,s*.22,s*.37,-s*.29,s*.37],'#809ed3')
     for(let level=0;level<4;level++){
      const wide=s*(.51-.082*level),top=-s*(.81+.342*level+.22*Math.cos(n*8))
      poly(c,[-wide,top+s*.79,0,top,wide,top+s*.79],level%2?'#142654':'#173d65')
      poly(c,[-wide*.8,top+s*.63,0,top,wide*.78,top+s*.63,wide*.17,top+s*.49,-wide*.08,top+s*.59,-wide*.29,top+s*.44],level%2?'#81c2f3':'#e0f7ff')
     }
    }else if(k===1||k===7){
     const tall=k===1?2.7*s:(1.75+.83*Math.sin(n*5+d))*s
     rect(c,-s*.43,-tall,.86*s,tall+h,night)
     line(c,d*s*.43,-tall,d*s*.43,h,primary,s*.026)
     for(let i=0;i<(lite&&z>18?6:13);i++){
      const y=-tall+i*.196*s,col=i%3===0?secondary:primary
      rect(c,-s*.38,y,s*.76,s*.15,base)
      if(k===1){
       rect(c,-s*.32,y+.04*s,s*.085,.052*s,col)
       rect(c,-s*.16,y+.05*s,.43*s,.031*s,mid)
       rect(c,.3*s,y+.05*s,.038*s,.031*s,ice)
      }else for(let b=0;b<4;b++)if((i+n*2+b*3)%5)rect(c,(-.29+b*.164)*s,y+.026*s,s*.09,s*.079,(i+b)%3?col:mid)
     }
    }else if(k===2){
     const off=-s*(1.25+.26*Math.cos(n))
     line(c,0,h,0,off,night,s*.091);line(c,-s*.034,h,-s*.034,off,primary,s*.016)
     c.save();c.translate(0,off);c.rotate((motion?t:0)*1.6+n)
     for(let j=0;j<3;j++){
      c.rotate(TAU/3)
      poly(c,[-s*.043,0,-s*.08,-s*.31,s*.035,-s*.82,s*.063,-s*.32,s*.022,0],'#fde5f3')
      rect(c,-s*.004,-s*.74,s*.041,s*.11,secondary)
     }
     c.restore();circle(c,0,off,s*.092,night);circle(c,0,off,s*.051,secondary)
    }else if(k===3){
     rect(c,-s*.16,-s*1.88,s*.32,s*2+h,'#30102d');rect(c,-s*.13,-s*1.88,s*.205,s*2+h,'#b83332')
     rect(c,-s*.19,-s*.21,s*.38,s*.37,'#280b28')
     const a=-d*s*.283
     line(c,0,-s*1.41,a,-s*1.41,night,s*.055)
     line(c,a,-s*1.41,a,-s*1.14,night,s*.035)
     halo(c,a,-s*1.11,s*.64,'#ff692d96')
     rect(c,a-s*.117,-s*1.28,s*.234,s*.335,'#ff8655',s*.084)
     rect(c,a-s*.065,-s*1.255,s*.125,s*.288,'#ffe383',s*.056)
     for(let j=0;j<5;j++)line(c,a-s*.115,s*(-1.226+.061*j),a+s*.115,s*(-1.226+.061*j),'#cf3e3e',s*.012)
    }else if(k===4||k===5){
     for(let i=0;i<3;i++){
      const v=(i-1)*s*.217,width=s*(.24+.036*i),b=-s*(.77+.4*Math.sin(n*5+i)+(i===1?.83:0))
      poly(c,[v-width,s*.31,v,b,v+width,s*.29],k===4?'#56239e':'#1d0e32')
      poly(c,[v-width,s*.31,v,b,v-s*.08,s*.19],k===4?'#768cf8':'#732039')
      line(c,v,b,v+width,s*.29,primary,s*.023)
      if(k===4)poly(c,[v-width*1.2,-s*3,v,-s*2.53-b*.48,v+width*1.2,-s*3],secondary)
     }
     halo(c,0,0,s*.9,primary+'85',.4)
    }else{
     c.translate(0,-s*(1.23+.4*Math.sin(n+t*.8)));c.rotate(d*.36)
     for(let d of [-1,1]){
      rect(c,d*s*.16,-s*.242,d*s*.662,s*.484,'#354894')
      for(let i=0;i<=4;i++)line(c,d*s*(.16+i*.165),-s*.243,d*s*(.16+i*.165),s*.243,primary,s*.013)
      for(let q of [-1,0,1])line(c,d*s*.16,s*.237*q,d*s*.824,s*.237*q,secondary,s*.015)
     }
     rect(c,-s*.166,-s*.341,s*.332,s*.687,'#ceccf4')
     circle(c,0,0,s*.122,base);circle(c,0,0,s*.07,ice)
     rect(c,-s*.057,-s*.63,s*.06,s*.32,primary)
    }
    if(bank<.08&&(n+1000*d)%4===0&&z<58){
     const tag=['GM CT','WEN?','HODL','NGMI','BTD','SER?','WAGMI','SEND IT'][Math.abs(Math.floor(n/4)+(d>0?3:0))%8]
     sign(0,-s*.65,s*1.04,s*.364,tag,d<0?primary:secondary)
    }
    c.restore()
   }
   if(bank<.45){
    const unit=L*F(z)
    c.save();c.globalAlpha=alpha*clamp((.45-bank)*3)*clamp((z+3)/3)*clamp((95-z)/50)
    if(k===1||k===4&&n%3===0||k===6&&n%2===0){
     for(let d of [-1,1]){
      seg(1.68*d,1.68*d,z,z,0,1.65,night,unit*.17)
      seg(1.68*d,1.33*d,z,z,1.65,1.95,night,unit*.18)
      seg(1.68*d,1.68*d,z,z,.17,1.65,primary,unit*.017)
      seg(1.68*d,1.33*d,z,z,1.65,1.95,primary,unit*.017)
     }
     seg(-1.35,1.35,z,z,1.95,1.95,night,unit*.18)
     seg(-1.33,1.33,z,z,1.95,1.95,n%2?primary:secondary,unit*.017)
    }
    if(k===3&&n%3===0){
     seg(-2.28,2.28,z,z,1.57,1.57,'#b33332',unit*.13)
     seg(-2.62,2.62,z,z,1.86,1.86,night,unit*.225)
     seg(-2.51,2.51,z,z,1.8,1.8,'#f1623a',unit*.107)
     for(let d of [-1,1])seg(2.58*d,2.99*d,z,z,1.86,1.96,night,unit*.18)
    }
    c.restore()
   }
  }
  }
  if(u<1)scenery(previous,false)
  if(u>0)scenery(k,true)
  const near=bank>.2?-8:-5.4,far=109,range=Math.max(88,speed*1.96)
  const road=gradient(c,horizon,h,[[0,mid],[.2,base],[1,'#0b0a20']])
  // Extend the vanishing point before fast obstacles enter the viewing range.
  const join=lite?52:108
  if(lite||range>join-8){
   const stop=Math.max(far,range+8)
   surface(-1.565,1.565,join,stop,0,road)
   for(let d of [-1,1])seg(1.495*d,1.495*d,join,stop,0,0,primary,L*.003)
  }
  for(let j=lite?13:27;j>=-2;j--){
   const start=Math.floor(dist/4)*4-dist+j*4,z=Math.max(near,start),end=Math.min(far,start+4.035)
   if(end<=z)continue
   const unit=L*F(z),shade=(j+Math.floor(dist/4))%2
   surface(-1.565,1.565,z,end,0,road)
   if(shade)surface(-1.536,1.536,z,end,0,primary+'08')
   seg(-1.55,1.55,z,z,0,0,primary+'33',.008*unit)
   for(let d of [-1,1]){
    if(z<start+2.46)surface(.49*d,.51*d,z,start+2.46,0,'#c6f0ffac')
    surface(1.35*d,1.564*d,z,end,0,primary+'24')
    seg(1.495*d,1.495*d,z,end,.012,.012,primary,unit*.014,!lite||z<12)
    seg(1.56*d,1.56*d,z,end,0,0,secondary,unit*.027)
    for(let i=0;i<4;i+=lite&&z>14?2:1)if(start+i>=near)seg(1.35*d,1.44*d,start+i,start+i+.59,.008,.008,shade?primary:secondary,unit*.023)
   }
  }
  if(!r.endless&&(k===0||previous===0)){
   c.save();c.globalAlpha*=k===0?Worlds.smooth(u):1-Worlds.smooth(u)
   Raids.storm(c,w,h,r,horizon,front,L,offset)
   c.restore()
  }
  if(bank<.07)Market.telegraph(c,r,F,L,horizon,front,offset,w/2,curve)
  Worlds.particles(c,w,h,r,horizon,lite)
  const reveal=shot?shot.items:1
  const items=r.items.filter(o=>o.at-dist<range&&o.at-dist> -Math.max(9,(o.radius||0)+5)).sort((a,b)=>b.at-a.at)
  for(const o of items){
   const z=o.at-dist
   if(o.type!=='rift'||z< -o.radius-5||!reveal)continue
   const l=o.lane-(o.wide?1.47:.49),u=o.lane+(o.wide?1.47:.49),hi=z+o.radius,lo=Math.max(z-o.radius,near)
   if(hi<lo)continue
   c.save();c.globalAlpha*=reveal*clamp((range-z)/(range*.42))
   const unit=L*F(z),tint=o.wide?gold:hot
   surface(l,u,lo,hi,.005,'#030311')
   surface(l,u,hi-(hi-lo)*.27,hi,.007,'#42122d')
   for(let q of [l,u])seg(q,q,lo,hi,.012,.012,tint,unit*.019,true)
   for(let b of [lo,hi])seg(l,u,b,b,.012,.012,tint,unit*.021,true)
   const count=o.wide?21:7
   for(let i=0;i<count;i++){
    const x=l+(u-l)*i/count
    poly(c,[...P(x,hi,.009),...P(x+.137,hi,.009),...P(x+.052,hi-(hi-lo)*(.16+.29*Math.abs(Math.sin(i*9))),.009)],'#ac213a')
   }
   for(let j of o.wide?[-1,0,1]:[o.lane]){
    const [x,y]=P(j,z,.036)
    if(o.wide){
     arrow(x,y,unit*.239,-1,'#ff9e27');arrow(x,y-unit*.133,unit*.239,-1,'#fff6ae')
    }else for(let d of [-1,1])line(c,x-d*unit*.16,y-unit*.103,x+d*unit*.16,y+unit*.103,'#ff5772',unit*.052)
   }
   c.restore()
  }
  for(const o of items){
   const z=o.at-dist,lane=r.orderLane(o),f=F(z,lane),[x,y]=P(lane,z),s=L*f,v=H*f
   if(!reveal||o.type==='rift'||o.broken||z< -3.2||x< -s*2||x>w+s*2)continue
   c.save();c.globalAlpha=reveal*clamp((range-4-z)/(range*.42))*clamp((z+2.36)/2.15)
   if(o.type==='coin'){
    const cy=y-(o.h*.47+.018*Math.sin(t*4.5+o.at))*v,r0=v*(o.premium?.138:.107)
    if(o.premium){
     halo(c,x,cy,r0*2.7,'#ec67ffd6')
     c.beginPath();c.arc(x,cy,r0*1.2,0,TAU);c.strokeStyle='#ff83f5';c.lineWidth=r0*.15;c.stroke()
    }
    if(!lite||z<10)halo(c,x,y,r0,'#fe961b70',.25)
    coin(c,x,cy,r0,Math.sin(t*3.3+o.at*.37)*1.125,.13*Math.sin(o.at+.4*t))
    if(Math.sin(o.at+t*6)>.76)star(c,x+.27*r0,cy-r0*.78,r0*.35)
   }else if(o.type==='pad'){
    const l=lane-.436,u=lane+.436
    surface(l,u,z-1.85,z+1.85,.003,'#53085f')
    for(let q of [l,u])seg(q,q,z-1.85,z+1.85,.01,.01,'#ff4bdb',s*.025,true)
    for(let i=-1;i<2;i++)for(let d of [-1,1]){
     const at=z+i+(motion?(t*3.5%1)-.5:0)
     seg(lane+d*.34,lane,at-.37,at+.32,.015,.015,'#ff94ed',s*.049,true)
    }
    if(z>1.8)sign(x,y-v*.18,s*.61,v*.21,'×3','#ff9ef4','#5d1366')
   }else if(o.type==='liq'){
    Market.liquidation(c,o,x,y,s,z,r)
   }else if(o.type==='mine'){
    const rise=o.rise?clamp((1.43-z/speed)/.52):1
    halo(c,x,y,s*.69,'#ff143988',.27)
    neon(c,x-s*.46,y,x+s*.46,y,hot,s*.028)
    if(rise<1)for(let d of [-1,1])line(c,x-d*s*.22,y-s*.15,x+d*s*.22,y-s*.53,'#ff5772',s*.082)
    if(rise>0){
     c.translate(x,y-s*.338*rise);c.scale(s,s*rise);c.rotate(motion?t*5:0)
     circle(c,0,0,.337,'#810731')
     for(let j=0;j<14;j++){
      c.rotate(TAU/14)
      poly(c,[0,-.276,.027,-.454,.151,-.303,.14,-.265],'#ff2a47')
      poly(c,[0,-.288,.027,-.454,.068,-.398],'#fff6c0')
     }
     circle(c,0,0,.284,'#ff8243');circle(c,0,0,.238,'#310928')
     for(let j=0;j<6;j++){
      c.rotate(TAU/6);circle(c,.174,0,.032,'#ff3661')
     }
     circle(c,0,0,.106,hot);circle(c,0,0,.053,'#fff6e3')
    }
   }else if(o.type==='post'){
    const tw=s*.94,th=tw*.568,b=y-.125*v
    if(o.fake&&z>speed*.74){
     const [target]=P(o.lane,z)
     rect(c,target-tw/2,b-th,tw,th,'#ff274647')
     neon(c,x,y,target,y,'#ffbd3c',s*.019)
     halo(c,x,b-th*.55,tw*.88,'#ffbf335e')
    }
    if(z<26)halo(c,x,y,tw*.98,'#ff165764',.29)
    for(let d of [-1,1]){
     const x1=x+d*tw*.373
     line(c,x1,b-th*.27,x1,y,'#320f28',s*.042)
     line(c,x1,b-th*.02,x1,y,hot,s*.018)
    }
    rect(c,x-tw*.5,y-s*.028,tw,s*.042,'#922141')
    neon(c,x-tw*.5,y-s*.02,x+tw*.5,y-s*.02,hot,s*.015)
    if(!cache[o.id])cache[o.id]=tweet(...POSTS[o.id].slice(0,2),o.id)
    c.drawImage(cache[o.id],x-tw/2,b-th,tw,th)
   }else if(o.type==='beam'){
    const low=.524+.30*(1-clamp((1.69-z/speed)/.58))
    for(let d of [-1,1])seg(1.51*d,1.51*d,z,z,0,low+.31,'#18374c',s*.096)
    wall(-1.55,1.55,z,low,low+.23,'#103044')
    seg(-1.55,1.55,z,z,low,low,ice,s*.025,true)
    seg(-1.55,1.55,z,z,low+.23,low+.23,ice,s*.014,true)
    for(let j of [-1,0,1]){
     const [x1,y1]=P(j,z,low+.156)
     arrow(x1,y1,v*.166,1,'#87fffa')
    }
    if(bank<.29&&z<speed*1.55)sign(x,y-v*(low+.39),s*1.07,v*.241,document.documentElement.lang==='fr'?'GLISSE':'SLIDE',ice,'#08344a')
    if(bank>.35){
     const [xs,ys]=P(r.x,z,low)
     sign(xs,ys-v*.41,Math.min(s*1.1,v*.844),v*.224,document.documentElement.lang==='fr'?'GLISSE':'SLIDE',ice,'#08344a')
     arrow(xs,ys+v*.079,v*.18,1,ice)
    }
   }else if(o.tidal&&bank<.1){
    Raids.wave(c,w,h,r,x,y,s,f)
   }else{
    wall(-1.49,1.49,z,0,.339,'#220d1a')
    for(let i=0;i<19;i++){
     const xx=-1.466+i*.153
     poly(c,[...P(xx,z,.012),...P(xx+.068,z,.012),...P(xx+.15,z,.321),...P(xx+.08,z,.321)],'#f07415')
    }
    seg(-1.49,1.49,z,z,.339,.339,gold,s*.021,true)
    seg(-1.49,1.49,z,z,.006,.006,'#ff8d3c',s*.02)
    if(bank<.48)sign(x,y-v*.168,Math.min(s*1.86,v*1.56),v*.323,GATES[o.id][0],'#ffdf86','#34132a')
    for(let j of bank>.5?[r.x]:[-1,0,1]){
     const [xx,yy]=P(j,z,.417)
     arrow(xx,yy,v*.175,-1,'#ffdf83')
    }
   }
   c.restore()
  }
  if(empty){c.restore();return}
  halo(c,heroX,anchor[1],H*(.36+.11*r.duckAmount),'#020218ef',.21)
  if(r.glide>0){
   for(let j=0;j<11;j++){
    const u=(j*.197+t*3.2)%1,d=j%2?1:-1
    const [x,y]=P(r.x+d*(.14+.28*u),-u*3,.11*Math.sin(PI*u))
    line(c,x,y,x+H*(.01+.073*bank),y-H*.02,ice,H*.008)
   }
  }
  if(r.boost){
   halo(c,heroX,foot-H*.36,H*.67,'#e748ff93')
   for(let a of [-1,1]){
    const [x,y]=P(r.x+a*.11,-3.3,Math.max(.05,r.y*.36))
    neon(c,x,y,heroX+a*H*.096,foot,'#ed6aff',H*.01)
   }
  }
  c.save()
  if(r.fall>0){
   c.beginPath();c.rect(0,0,w,anchor[1]+H*.02);c.clip()
   c.translate(0,Math.sin(r.fall*PI/.44)*H*.8)
  }
  c.translate(heroX,foot-H*.5);c.rotate(r.side*.166*(1-bank)*(1-r.duckAmount))
  if(r.inv>.15&&r.inv<1.46)c.globalAlpha=.74+.26*Math.cos(t*35)
  Cinema.runner(c,r,H,normal,false,bank);c.restore()
  for(const p of r.fx){
   const age=t-p.t,left=1-age/p.life
   if(left<0)continue
   c.globalAlpha=left
   const [x,y]=P(p.x+p.vx*age,-age*2,p.y+p.vy*age-age*age*2.22)
   if(p.gem)star(c,x,y,p.r*H,p.color)
   else rect(c,x,y,H*p.r*1.42,H*p.r,p.color)
  }
  if(r.flash>0||r.turbo>0){
   const red=r.flash>0
   let g=c.createRadialGradient(w*.5,h*.5,0,w*.5,h*.5,Math.hypot(w,h)*.52)
   g.addColorStop(.12,'#ffffff00');g.addColorStop(1,red?'#ff123b':'#43ffe1')
   c.globalAlpha=red?r.flash*1.91:r.turbo;rect(c,0,0,w,h,g)
  }
  c.restore()
 }
 return {draw,switchCam,quality}
})()
