'use strict';
const POSTS=[
 ['@perma_bear','BTC IS DEAD','Bitcoin died again. See you at ATH.'],
 ['@paper_hands','SELL IT ALL','You sold. It pumped. Classic.'],
 ['@zeroSoon','GOING TO $0','He’s been waiting for $12k since 2020.'],
 ['@4h_guru','TOP IS IN','Called 17 of the last 2 tops.'],
 ['@exit_liquidity','IT’S OVER','It was over for exactly 3 minutes.'],
 ['@jpeg_police','NFTS ARE DEAD','He saved your JPEG. You still own the ape.'],
 ['@weekly_close','LOWER SOON','Bro zoomed in on the 1s chart.'],
 ['@eth_obituary','ETH TO ZERO','His entire net worth is in gas fees.'],
 ['@spot_only','SHORT IT','Spot only. Except for that 100x short.'],
 ['@bearish_af','NO BOUNCE','He deleted the tweet. You kept the receipt.'],
 ['@paid_group','EXIT NOW','Full thread in the paid group.'],
 ['@macro_larp','DEAD CAT','Sir, this is a higher low.'],
 ['@bagholder','ALTS ARE DEAD','Altseason postponed until next Thursday.'],
 ['@zero_utility','JUST A JPEG','That JPEG ran farther than his portfolio.'],
 ['@sl_tight','DUMP INCOMING','Stopped out to the tick. Again.'],
 ['@trust_me_bro','BANNED AGAIN','Source? Trust me bro.']
]
const GATES=[
 ['RUG PULL','The dev is still typing…'],
 ['100x LONG','Your position lasted one candle.'],
 ['GAS FEES','Swapped $3. Paid $84 in gas.'],
 ['MARGIN CALL','Have you tried adding more collateral?'],
 ['WRONG CHAIN','Your funds are on a spiritual journey.'],
 ['FAT FINGER','You meant to sell 0.1, right?'],
 ['BAD BRIDGE','Estimated arrival time… soon™.'],
 ['SEED LEAK','Support will never DM first.'],
 ['FTX','Funds were, in fact, not SAFU.'],
 ['MEV BOT','That sandwich cost you the whole bag.'],
 ['PUMP & DUMP','You bought the wick. All of it.'],
 ['HARD FORK','Not that kind of fork.']
]
const POWER_TIME=5.5, HANDOFF=1.1, POWER_COST=48, DAILY_CYCLES=3
// A common clock keeps the skeleton, projected obstacles and audio cues together.
// Each power has its own slow-motion shot, with every camera meeting the same key poses.
const STUNT_CUES=[.097,.216,.345,.507,.638,.808,.949]
const STUNT_SPEED=[
 [[0,0],[.64,.7296],[.902,.874224],[1,1]],
 [[0,0],[.218,.275],[.44,.392],[.735,.767],[.875,.865],[1,1]],
 [[0,0],[.333,.414],[.56,.562],[.754,.773],[.895,.867],[1,1]]
]
function stuntTime(u,type=0){
 const keys=STUNT_SPEED[type]||STUNT_SPEED[0]
 for(let i=1;i<keys.length;i++){
  const [end,q]=keys[i],[start,p]=keys[i-1]
  if(u<=end)return p+(q-p)*(u-start)/(end-start)
 }
 return 1
}
const BOSS={2:'AI DRAINER',4:'MARKET MAKER',6:'THE WHALE'}
const dailySeed=day=>Number(day.replaceAll('-',''))+3776
function randomCourse(seed){
 return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
}
const POWERS=['GHOST MODE','GOD CANDLE','DIAMOND HANDS']
const STAGES=['CRYPTO WINTER','ACCUMULATION','SHAKEOUT','HALVING','BULL RUN','EUPHORIA','CAPITULATION']
const ACCENTS=['#96ebff','#53ffcf','#ff5176','#ffb542','#4bffbc','#ffa0ea','#ff5970']
// The side-scrolling chapters keep their original lengths. The chase spans 1,162 m.
const SECTIONS=[0,236,384,696,846,1158,1298,1600]
const CYCLE_METERS=SECTIONS.at(-1)
function cruise(distance){
 const lap=distance/CYCLE_METERS
 // Carry momentum across the HODL cut, with diminishing gains in later cycles.
 return 10.8+6.7*Math.min(1,lap)+12.8*(1-Math.exp(-.22*Math.max(0,lap-1)))
}
const VIEWS=SECTIONS.slice(1).map((_,i)=>i%2?'side':'runner')
class Run{
 constructor(emit=()=>{},rng=Math.random){
  this.event=emit;this.rand=rng;this.reset()
 }
 daily(day){
  this.rand=randomCourse(dailySeed(day))
  this.reset()
  this.rotation=dailySeed(day)%3
  this.day=day
 }
 reset(endless=false,hardcore=false){
  Object.assign(this,{x:0,lane:0,y:0,side:0,jumpT:-1,buffer:0,life:3,power:0,autoType:-1,autoZone:-1,spent:false,rotation:0,day:null,loss:0,held:0,taken:false,bonus:0,bossKills:0,steps:0,autoTotal:0,landing:0,banked:0,inv:0,t:0,d:0,speed:10,cycle:0,stage:0,sats:0,stride:0,flash:0,turbo:0,dead:false,cleared:false,items:[],fx:[],row:0,next:38,lastLane:0,prevGate:false,postId:0,gateId:0,lastAlarm:-1,lastCrash:-1,avoided:0,liquidations:0,rescued:0,sweeps:0,lastHit:null})
  this.endless=endless;this.hardcore=endless&&hardcore
  this.life=this.hardcore?1:3
  this.streak=0;this.longest=0;this.tried=-1
  const first=endless?[3,6,7,5][Math.floor(this.rand()*4)]:0
  this.worlds=[{id:first,prev:first,start:0,end:this.hardcore?194:166}];this.deck=[]
  this.section(0)
 }
 get flat(){return this.view==='side'}
 section(idx){
  this.zone=idx;this.base=this.cycle*CYCLE_METERS+SECTIONS[idx];this.edge=this.cycle*CYCLE_METERS+SECTIONS[idx+1]
  this.view=VIEWS[idx];this.ice=0;this.chain=0;this.boss=BOSS[idx]||null;this.bossDown=false;this.wounds=0;this.items=[];this.pads=[];this.fx=[]
  this.x=this.side=this.lane=this.lastLane=this.buffer=this.y=this.vy=this.airTime=this.jumps=0
  this.jumpT=-1;this.landing=0;this.prevGate=false;this.row=0;this.warned=false;this.reclaim=false
  this.tracks=[];this.glide=0;this.boost=false;this.drop=0;this.fall=0;this.fastDrop=this.duckQueued=false;this.tried=-1
  this.group=0;this.lastRow=this.base;this.nextSweep=4;this.lastSymbol=this.recent=''
  if(this.endless){this.edge=Infinity;this.view='runner';this.speed=this.pace(this.d)}
  this.world=this.districtAt(this.d)
  if(this.flat)this.makeRoofs()
  else{
   this.next=this.base+(this.endless?(this.hardcore?36:32):Math.max(idx===0?32:27,this.pace(this.base)*1.46))
   this.addCoins(0,this.base+6,5,3.3);this.makeRows()
  }
  if(this.base>0)this.event('section',this.view)
 }
 makeRoofs(){
  this.addCoins(0,this.base+5,3,3.3)
  let n=0
  for(let at=this.base+22;at<this.edge-11;){
   const type=(this.zone===3?[3,0,1,5,3,0,2,5]:this.zone===5?[1,2,5,1,3,5,2,3]:[0,1,2,3,4,1,0,4])[(n+(n>1?this.cycle*3:0))%8]
   const item={type:type===3?'hole':type===1||type===4?'post':'gate',at,lane:0,first:n===0,high:type===5}
   if(this.zone===3&&item.type==='hole'){item.split=true;item.radius=2.12+.34*(n%3)}
   if(item.type==='post')item.id=this.postId++%POSTS.length
   else item.id=item.type==='hole'?0:this.gateId++%GATES.length
   this.items.push(item)
   let len=(n%2?14.7:13.6)-Math.min(2.3,this.cycle*.6)
   if(type===5){
    for(let k=0;k<8;k++)this.items.push({type:'coin',at:at-9+k*2.45,lane:0,h:.9+Math.sin(k*Math.PI/7)*3.35})
   }else if(type===1||type===3){
    this.pads.push({start:at-len*.52,end:at+len*.48,h:1.66})
    this.pads.push({start:at-.9,end:at+len*.87,h:3.05})
    if(this.zone===3||this.zone===5)this.items.push({type:'rescue',at:at+8.8,lane:0,h:3.93})
    for(let k=0;k<5;k++)this.items.push({type:'coin',at:at-6+k*2.9,lane:0,h:2.38})
    for(let k=0;k<(this.zone===1?4:2);k++)this.items.push({type:'coin',at:at+1.1+k*3.15,lane:0,h:3.8})
   }else{
    for(let k=0;k<5;k++)this.items.push({type:'coin',at:at-5.8+k*2.9,lane:0,h:.83+Math.sin(k*Math.PI/4)*1.93})
   }
   if(this.zone===1&&[0,3,6].includes(n)){
    // A single jump follows the low arc. A second jump gets the premium ledge.
    this.pads.push({start:at+.22,end:at+8.2,h:3.07,upper:true})
    for(let j=0;j<3;j++)this.items.push({type:'coin',at:at+.75+j*3.02,h:4.52,lane:0,premium:true})
   }
   if(this.zone===5&&n%2===0){
    this.items.push({type:'coin',at:at+3.9,h:4.99,lane:0,fomo:true})
   }
   n++
   const gap=this.zone===1?15.8:this.zone===3?17.9:18.65
   const v=cruise(at+11)
   const future=(n+(n>1?this.cycle*3:0))%8
   const nextTall=this.zone===3?[3,7].includes(future):this.zone===5?[2,5].includes(future):false
   at+=Math.max(gap,v*1.025)+this.rand()*1.97+(type===5?4:0)+(nextTall?4.15:0)
  }
 }
 roofMotion(dt){
  const y0=this.y
  this.vy-=22.8*dt;this.y+=this.vy*dt
  let floor=0
  if(this.vy<=0&&this.drop<=0){
   for(const pad of this.pads){
    if(this.d>=pad.start-.35&&this.d<=pad.end+.35&&y0>=pad.h-.01&&this.y<=pad.h)floor=Math.max(floor,pad.h)
   }
  }
  if(this.y<=floor&&this.vy<=0){
   if(this.jumpT>=0&&this.airTime>.12)this.touchdown()
   this.y=floor;this.vy=0;this.jumps=0;this.airTime=0;this.jumpT=-1
  }else{
   if(!this.jumps)this.jumps=1
   this.airTime+=dt;this.jumpT=Math.min(.729,this.airTime*.886)
   if(this.y>=4.75){this.y=4.75;this.vy=Math.min(0,this.vy)}
  }
 }
 touchdown(){
  this.landing=.193;this.stride=0;this.event('land')
 }
 get airPhase(){
  if(!this.flat)return Math.min(1,this.jumpT/(this.boost?1.14:.80))
  // Drive the falling half from velocity and the nearest landing surface.
  if(this.vy>0)return .5*Math.min(1,1-this.vy/(this.jumps>1?9.15:10.1))
  let floor=0
  for(const p of this.pads)if(this.d>=p.start-.1&&this.d<p.end&&this.y>=p.h)floor=Math.max(floor,p.h)
  const eta=(this.vy+Math.sqrt(this.vy*this.vy+45.6*Math.max(0,this.y-floor)))/22.8
  return .5+.5*Math.max(0,Math.min(1,1-eta/.442))
 }
 get multiple(){return Math.min(5,this.endless?1+Math.floor(this.streak/8):this.cycle+1)}
 get multiplier(){return this.multiple*(this.zone===4&&this.chain>=5?2:1)}
 get exposed(){return Math.floor(this.held/2)}
 get canHold(){return !this.endless&&(!this.day||this.cycle+1<DAILY_CYCLES)}
 // Charge measures the route to the first rooftop exit. The same unlock
 // condition is replayed by the daily verifier, including after HODL.
 get charge(){
  if(this.endless||this.spent)return 0
  if(this.zone>=2)return POWER_COST
  const travelled=this.d-this.cycle*CYCLE_METERS
  return Math.max(0,Math.min(POWER_COST-1,Math.floor(POWER_COST*travelled/SECTIONS[2])))
 }
 get ready(){return !this.endless&&this.zone>=2&&!this.flat&&!this.spent&&!this.dead&&!this.cleared}
 get nextCycle(){return (this.cycle+1)*CYCLE_METERS}
 stack(n){
  const earned=n*this.multiplier
  this.sats+=earned
  if(this.auto)this.banked+=earned
 }
 get auto(){return this.power>0}
 get stunt(){return this.power>HANDOFF}
 get shotProgress(){return Math.min(1,(POWER_TIME-this.power)/(POWER_TIME-HANDOFF))}
 get nextPower(){return (this.rotation+this.autoTotal)%POWERS.length}
 ignite(){
  if(!this.ready||this.auto)return false
  this.autoType=this.nextPower;this.autoTotal++;this.spent=true
  this.power=POWER_TIME;this.turbo=.39;this.autoZone=this.base
  this.banked=0;this.buffer=0;this.glide=0;this.boost=false;this.fall=0;this.duckQueued=this.fastDrop=false
  // Ease time when used right before a cut. Control always returns in the same zone.
  this.ampSpeed=Math.min(1,Math.max(0,(this.edge-this.d-1)/(POWER_TIME*Math.max(14.5,(this.speed+1.3)*.67))))
  this.event('power',this.autoType)
  return true
 }
 autoMotion(dt){
  const was=this.power
  this.power=Math.max(0,was-dt)
  if(was>HANDOFF&&this.power<=HANDOFF){
   this.inv=0;this.x=this.lane=this.side=this.y=this.vy=this.jumps=this.buffer=0;this.jumpT=-1
   this.fx=[];this.event('handoff',this.banked)
  }
  if(this.power===0){
   this.inv=1.08;this.event('manual')
  }else if(this.stunt){
   const u=stuntTime(this.shotProgress,this.autoType)
   const oldU=stuntTime((POWER_TIME-was)/(POWER_TIME-HANDOFF),this.autoType)
   const beats=STUNT_CUES
   for(let i=0;i<beats.length;i++)if(oldU<beats[i]&&u>=beats[i]){
    this.stack(this.autoType===1?2:1);this.avoided++;this.event('stunt',i)
    if(i===6&&this.autoType===2)this.life=Math.min(3,this.life+1)
   }
  }
 }
 addCoins(lane,from,n,gap,arc=false){
  for(let i=0;i<n;i++)this.items.push({type:'coin',lane,at:from+i*gap,h:arc?.72+Math.sin(Math.PI*i/(n-1))*1.25:.79})
 }
 // Each motif is a short, readable rhythm. In a lane motif each action can be
 // completed from the previous safe lane. A sweep is always full-width.
 nextMotif(){
  const i=this.group++,pick=(a)=>a[Math.floor(this.rand()*a.length)]
  const debut=!this.cycle&&this.zone===0
  if(this.hardcore){
   if(i===0)return pick(['BFV','LJF','FVD','BJL','DFV','VBF'])
   if(i===1)return pick(['VRJ','JVR','RJV','JVJ'])
   if(i===2)return pick(['XTVF','BXR','GDV','LDJF','TBX'])
  }
  if(debut&&i===0)return this.endless?pick(['FB','FD','FJ']):'FJ'
  if(debut&&i===1)return this.endless?pick(['VRJ','JVR','VRV']):'VRV'
  if(debut&&i===2)return pick(['DXB','BDX','BGF','DFB','TBX'])
  if(i===3||i>4&&i%5===3&&i!==this.nextSweep)return 'P'
  if(i===0)return ({0:'BDX',2:'LLB',4:'XXD',6:'LLW'})[this.zone]
  const local=this.endless?this.zoneAt(this.next):this.zone
  const library={
   0:['FBD','DFJ','BLD','DXF','BDV','BFR','GDB','DFB','FGL'],
   2:['LLF','BLV','LDL','LBX','DGL','LBL','RLL','BXL'],
   4:['XXB','DXG','XFX','XTB','XDX','XBV','GXX','XLF'],
   6:['LWBL','LBD','DLW','BWL','LLW','TBL','LXL','LWD']
  }
  const sweep=i===this.nextSweep||(!debut&&i===1)
  if(sweep){
   this.nextSweep=i+3+Math.floor(this.rand()*3)
   return pick(this.d>780?['VRJV','JVR','RVJV','VJR','RVR','VJV','VRVJ']:['JVR','VRJ','RVJ','VJV'])
  }
  // Break up the regular slalom with quick changes between lanes, jumps and slides.
  const patterns=this.hardcore&&this.rand()<.68
   ?['BVFX','DJBV','LXRF','XBLV','JFDB','LVTB','BGJL','FVDX','DTFB','VFLJ','XRLB','JXTV','DBVL','XDFB']
   :library[local]
  let options=patterns.filter(s=>s!==this.recent&&s[0]!==this.lastSymbol)
  const motif=pick(options.length?options:patterns)
  this.recent=motif
  return motif
 }
 zoneAt(at){
  if(!this.endless)return this.zone
  return [0,2,6,4,0,6,4,2][this.districtAt(at).id]
 }
 districtAt(d){
  if(!this.endless){
   const sign=this.zone===0?0:this.zone===2?1:this.zone===4?3:2
   const paired=[4,7,5,6][sign],alt=this.cycle%2
   const a=alt?paired:sign,b=alt?sign:paired
   const change=this.base+(this.edge-this.base)*.54
   return d<change?{id:a,start:this.base,prev:a}:{id:b,start:change,prev:a}
  }
  while(this.worlds.at(-1).end<d+170){
   const last=this.worlds.at(-1)
   if(!this.deck.length){
    this.deck=[0,1,2,3,4,5,6,7].filter(x=>x!==last.id)
    for(let i=this.deck.length-1;i>0;i--){
     const j=Math.floor(this.rand()*(i+1));[this.deck[i],this.deck[j]]=[this.deck[j],this.deck[i]]
    }
   }
   // Keep a district on screen for several seconds even at very high speeds.
   const length=(7.7+this.rand()*2.95)*this.pace(last.end)
   this.worlds.push({id:this.deck.pop(),prev:last.id,start:last.end,end:last.end+length})
  }
  return this.worlds.find(o=>d<o.end)||this.worlds.at(-1)
 }
 // All speeds are in metres / second. Both log curves keep growing.
 // Shorter action animations let tight sequences remain playable on touch.
 rhythm(at){
  if(!this.endless)return 1
  return this.hardcore?.74+.092/(1+at/800):.86+.14/(1+at/1100)
 }
 get tempo(){return this.rhythm(this.d)}
 get transition(){
  const w=this.world
  if(w.id===w.prev)return 1
  const span=Math.min((this.endless?w.end-w.start:this.edge-w.start)*.68,3.1*this.pace(w.start))
  return Math.min(1,Math.max(0,(this.d-w.start)/span))
 }
 get district(){return this.transition<.5?this.world.prev:this.world.id}
 pace(at){
  if(this.hardcore)return 22+16*Math.log1p(at/300)
  if(this.endless)return 14+14*Math.log1p(at/380)
  const k=this.zone,f=Math.min(1,Math.max(0,(at-this.base)/(this.edge-this.base)))
  return cruise(at)*(k===1?.97:1)+Math.sin(Math.PI*f)*({2:1.48,4:2.25,6:2.7}[k]||0)
 }
 makeRows(){
  const lanes=[-1,0,1]
  const lookAhead=this.endless?Math.max(126,this.speed*2.8):126
  while(this.next<this.d+lookAhead&&this.next<this.edge-10){
   const motif=this.nextMotif()
   const sweep=/^[RVJ]+$/.test(motif)&&motif.length>=3
   // Finish the last lane change before the lens leaves the chase view.
   if(sweep)this.next=Math.max(this.next,this.lastRow+(this.hardcore?1.28:this.endless?1.48:1.61)*this.pace(this.next))
   const start=this.next
   const heat=Math.min(1,Math.max(0,start/(this.endless?1800:2650)))
   const flow=Math.min(1,Math.max(0,start/500))
   let last=start,n=0
   for(const symbol of motif){
    if(this.next>=this.edge-10)break
    const at=this.next,v=this.pace(at),row=this.row++,k=this.zoneAt(at)
    const interval=(at-this.lastRow)/v,tempo=this.rhythm(at)
    this.lastRow=at
    let seconds
    if(this.endless){
     const slalom=this.hardcore?.398+.30/(1+at/570):.528+.655/(1+at/430)
     // A full-width action requires the previous animation to be recoverable.
     const wide='RJWV'.includes(symbol)
     const action=wide?(this.hardcore?.918:.974)*tempo:0
     const beat=slalom+this.rand()*(this.hardcore?.086:.132)
     seconds=Math.max(beat,action)+(sweep&&n===motif.length-1?(this.hardcore?.45:.53):0)
    }else{
     const margin=1.44-.38*flow-.29*heat
     seconds=Math.max(margin+this.rand()*.156,sweep?.96:'RJWV'.includes(symbol)?.91:.62)
     if(sweep&&n===motif.length-1)seconds+=.68
    }
    this.next=at+v*seconds
    const tagged={at,id:0,lane:0,first:!this.zone&&!this.cycle&&row<5,group:this.group,cmd:symbol}
    const before=this.lastLane
    const jump=symbol==='J'||symbol==='W',duck=symbol==='V',gap=symbol==='R'
    if(symbol==='P'){
     // A voluntary shortcut. A pad carries the player over the blades.
     // Staying off it leaves an open bridge. Both routes reconnect in time.
     if(at+1.49*v>this.edge-7){this.next=this.edge;break}
     const launch=before===0?(this.rand()>.5?1:-1):0
     this.items.push({...tagged,lane:launch,safe:before,type:'pad',radius:1.17})
     for(let j=-2;j<3;j++)this.items.push({type:'coin',h:.79,at:at+v*j*.21,lane:before})
     for(const lane of lanes.filter(q=>q!==before))this.items.push({...tagged,at:at+v*.585,type:'mine',lane,safe:before,radius:.92})
     for(let j=1;j<8;j++){
      const u=j/8
      this.items.push({type:'coin',at:at+u*1.14*v,h:.78+2.58*4*u*(1-u),lane:launch,premium:true})
     }
     this.next=at+v*(1.88-.29*heat);this.lastRow=at+v*.59
    }else if(jump||duck||gap){
     const type=duck?'beam':gap?'rift':'gate'
     this.items.push({...tagged,type,wide:true,tidal:symbol==='W',id:jump?this.gateId++%GATES.length:0,
      radius:gap?v*(.134+.027*heat)*tempo:duck?.062*v*tempo:.68})
     const stride=v*.168*tempo
     for(let i=-2;i<=2;i++)this.items.push({type:'coin',at:at+i*stride,lane:before,h:duck?.28:.81+1.52*(1-i*i/4)})
    }else{
     const holdLine=row>3&&symbol!=='X'&&symbol!=='G'&&symbol!=='T'&&this.rand()<.19
     // Two-lane crosses get a longer approach. No blind changes under Rush cam.
     const cross=this.endless&&before!==0&&!holdLine&&interval>.65&&this.rand()<(this.hardcore?.39:.19)
     const safe=holdLine?before:cross?-before:before!==0?0:(this.rand()<.5?1:-1)
     const one=row===0&&this.zone===0&&!this.cycle&&!this.hardcore
     const blocked=one?[before]:lanes.filter(x=>x!==safe)
     for(const lane of blocked){
      const data={...tagged,lane,safe,spawn:lane===blocked[0]}
      if(symbol==='L'){
       this.items.push({...data,type:'liq',drain:k===2,leverage:[25,50,100,125][(row+lane+1)%4],shorts:k===6&&row%3===1,triggered:false,landed:false})
      }else if(symbol==='D'||(symbol==='G'&&lane===before)){
       this.items.push({...data,type:'rift',radius:v*.144*tempo,wide:false})
      }else if(symbol==='B'||symbol==='T'&&lane===before){
       this.items.push({...data,type:'mine',rise:symbol==='T',radius:.84})
      }else{
       const fake=symbol==='X'&&lane===before
       const id=(row>5&&this.rand()<.64)?Math.floor(this.rand()*POSTS.length):this.postId++%POSTS.length
       this.items.push({...data,type:'post',id,fake,origin:fake?safe:lane})
      }
     }
     // Leave a generous, clearly marked coin line through every slalom.
     for(let i=-1;i<=1;i++)this.items.push({type:'coin',at:at+i*v*.219,lane:safe,h:.78})
     if(symbol==='G'||symbol==='T'){
      this.items.push({type:'coin',at,lane:before,h:2.48,premium:true})
     }
     this.lastLane=safe
    }
    last=at;n++;this.lastSymbol=symbol
   }
   if(sweep&&n>=2){
    this.tracks.push({first:start,last,inSpeed:this.pace(start),outSpeed:this.pace(last)})
   }
  }
 }
 // Camera motion is cosmetic. A player can disable it without changing the run.
 get bank(){
  const track=this.tracks[0]
  if(!track)return 0
  const into=this.hardcore?.985:this.endless?1.145:1.31
  const out=this.hardcore?.667:this.endless?.76:.837
  const q=Math.max(0,Math.min(1,((this.d-track.first)/track.inSpeed+into)/(this.hardcore?.429:.55),((track.last-this.d)/track.outSpeed+out)/(this.hardcore?.443:.58)))
  return q*q*(3-2*q)
 }
 slide(){
  if(this.dead||this.cleared||this.auto||this.glide>.17)return
  if(this.flat){
   if(this.jumpT>=0||this.y>0){this.drop=.21;this.vy=-12;this.y=Math.max(0,this.y-.04)}
   return
  }
  if(this.jumpT>=0){this.fastDrop=true;this.duckQueued=true;this.buffer=0;return}
  this.landing=0;this.glide=.84;this.event('slide')
 }
 get sliding(){return this.glide>0&&this.glide<=.779&&this.glide>.095}
 get duckAmount(){
  return Math.max(0,Math.min(1,(.84-this.glide)/.17,this.glide/.17))
 }
 clearRow(o){
  if(!this.endless||o.at===this.tried)return
  this.tried=o.at
  if(this.inv>0)return
  this.streak++
  this.longest=Math.max(this.streak,this.longest)
  if(this.streak%8===0&&this.streak<=32)this.event('streak',this.multiple)
 }
 move(delta){
  if(this.dead||this.cleared||this.flat||this.auto)return
  const to=Math.min(1,Math.max(-1,this.lane+delta))
  if(to!==this.lane){this.lane=to;this.event('move',delta)}
 }
 jump(){
  if(this.dead||this.cleared||this.auto)return
  if(this.flat){
   if(this.jumps>=2)return
   this.landing=0;this.vy=this.jumps===0?10.1:9.15;this.jumps++;this.airTime=0;this.jumpT=0;this.event('jump')
   return
  }
  if(this.jumpT>=0){if(this.jumpT>.6)this.buffer=.13;return}
  this.glide=0;this.duckQueued=this.fastDrop=false;this.jumpT=0;this.buffer=0;this.landing=0;this.event('jump')
 }
 settle(){
  if(!this.cleared||this.taken)return false
  this.taken=true;this.held=0
  return true
 }
 more(){
  if(!this.cleared||this.taken||!this.canHold)return false
  this.held=this.sats
  this.cycle++;this.stage=0;this.spent=false;this.cleared=false;this.next=this.d+37;this.inv=1;this.life=3
  this.section(0);return true
 }
 command(code){
  if(code===0)this.move(-1)
  else if(code===1)this.move(1)
  else if(code===2)this.jump()
  else if(code===3)this.ignite()
  else if(code===4)return this.more()
  else if(code===5)this.slide()
 }
 // Market Maker orders slide from the decoy to the final solid lane before collision.
 orderLane(o){
  if(!o.fake)return o.lane
  const f=Math.min(1,Math.max(0,(1.50-(o.at-this.d)/this.speed)/.76))
  return o.origin+(o.lane-o.origin)*f*f*(3-2*f)
 }
 tick(dt){
  if(this.dead||this.cleared)return
  this.steps++;this.t+=dt;this.speed=this.pace(this.d)
  let progress=(this.d-this.base)/(this.edge-this.base)
  const actionTime=dt/this.tempo
  this.glide=Math.max(0,this.glide-actionTime);this.drop=Math.max(0,this.drop-dt);this.fall=Math.max(0,this.fall-dt)
  if(this.auto)this.autoMotion(dt)

  const previous=this.d-this.cycle*CYCLE_METERS;this.d+=dt*this.speed*(this.auto?this.ampSpeed*(this.stunt?.54:.64):1);
  for(const m of [69,420,666,1000,1337])if(previous<m&&this.d-this.cycle*CYCLE_METERS>=m)this.event('meme',m);
  if(this.tracks.length&&this.d>this.tracks[0].last+this.tracks[0].outSpeed)this.tracks.shift()
  if(!this.flat){
   const last=this.world
   this.world=this.districtAt(this.d)
   if(this.endless){
    while(this.worlds[0].end<=this.d)this.worlds.shift()
    if(last.id!==this.world.id){this.ice=0;this.event('district',this.world.id)}
   }
  }
  if(this.boss&&!this.bossDown&&this.edge-this.d<5){
   this.bossDown=true;this.bossKills++
   const reward=this.wounds===0?12:4
   this.stack(reward);this.event('bossEnd',reward*this.multiplier)
  }
  if(this.zone<VIEWS.length-1&&this.d>=this.edge){this.section(this.zone+1);progress=0}
  if(this.zone<VIEWS.length-1&&!this.warned&&this.edge-this.d<=this.speed*1.26){this.warned=true;this.event('warning',VIEWS[this.zone+1])}
  if(!this.reclaim&&((this.zone===3&&progress>.656)||(this.zone===5&&progress>.762))){
   this.reclaim=true;this.event('reclaim',this.zone)
  }
  this.stride=(this.stride+dt*(1.55+this.speed*.032))%1
  let delta=this.lane-this.x
  if(this.world.id===0){
   // Damped spring. Short overshoot on ice settles before the next winter row.
   const snap=this.hardcore?1.48:this.endless?1.21:1
   this.ice+=dt*(delta*170*snap*snap-this.ice*16.2*snap)
   this.x+=this.ice*dt
   if(Math.abs(this.x)>1){this.x=Math.sign(this.x);this.ice=0}
   if(Math.abs(delta)<.002&&Math.abs(this.ice)<.08){this.x=this.lane;this.ice=0}
  }else this.x+=Math.sign(delta)*Math.min(Math.abs(delta),dt*(this.hardcore?8.4:this.endless?6.7:5.65))
  this.side+=(Math.sign(delta)*Math.min(1,Math.abs(delta)*4)-this.side)*(1-Math.exp(-dt*16))
  for(let k of ['inv','buffer','flash','turbo','landing'])this[k]=Math.max(0,this[k]-dt)
  if(this.flat)this.roofMotion(dt)
  else if(this.jumpT>=0){
   this.jumpT+=(this.boost?dt:actionTime)*(this.fastDrop?3.8:1);const q=this.jumpT/(this.boost?1.14:.80)
   this.y=(this.boost?2.49:1.69)*Math.max(0,4*q*(1-q))*(1+.068*Math.sin(q*Math.PI))
   if(q>=1){this.jumpT=-1;this.boost=false;this.y=0;this.touchdown();this.fastDrop=false
    if(this.duckQueued){this.duckQueued=false;this.slide()}
    else if(this.buffer)this.jump()}
  }
  for(let o of this.items){
   if(o.done)continue
   const z=o.at-this.d,diff=Math.abs(o.lane-this.x)
   if(o.tidal&&!o.warned&&z<this.speed*1.04){o.warned=true;this.event('wave',o)}
   if(o.fake&&!o.warned&&z<this.speed*1.42){o.warned=true;this.event('spoof',o)}
   if(o.type==='pad'){
    if(z<.06){
     o.done=true
     if(z> -Math.max(.35,this.speed*dt+.01)&&diff<.46&&this.y<.29&&!this.auto){
      this.glide=0;this.jumpT=0;this.landing=0;this.fastDrop=this.duckQueued=false
      this.boost=true;this.event('spring')
     }
    }
    continue
   }
   if(o.type==='rescue'){
    if(Math.abs(z)<1.2&&Math.abs(o.h-this.y-.8)<.88){
     o.done=true;this.rescued++
     if(this.life<3){this.life++;this.event('rescue',true)}
     else{this.stack(5);this.event('rescue',false)}
    }
    continue
   }
   if(o.type==='liq'){
    if(z<=this.speed*1.47&&!o.triggered){
     o.triggered=true
     if(this.lastAlarm!==o.at){this.lastAlarm=o.at;this.event('alarm',o)}
    }
    if(z<=this.speed*.43&&!o.landed){
     o.landed=true;this.liquidations++
     if(this.lastCrash!==o.at){this.lastCrash=o.at;this.sweeps++;this.event('liquidated',o)}
    }
   }
   if(o.type==='coin'){
    if(z>1.1||z< -Math.max(.98,this.speed*dt)||(!this.auto&&(diff>.48||Math.abs(o.h-this.y-.8)>(this.flat?1.15:1.04))))continue
    o.done=true
    if(this.zone===4&&++this.chain===5)this.event('rally')
    this.stack(o.fomo?6:o.premium?3:1)
    this.event('coin',o)
    if(o.fomo)this.event('fomo')
   }else{
    const tol=this.flat?(o.type==='hole'?o.radius||1.75:1.02):o.radius||.62
    if(z>tol)continue
    // At extreme speeds a whole thin obstacle can pass between two ticks.
    const crossed=this.endless&&z+this.speed*dt>tol
    if(z< -tol*(this.flat?.84:1)&&!crossed){
     o.done=true;this.avoided++
     if(!this.auto){
      this.clearRow(o)
      if(o.type==='post')this.event('dodge',o)
      if((o.type==='beam'||o.type==='rift'&&o.wide)&&!this.inv)this.event('thread',o.type)
     }
     continue
    }
    if(!this.auto){
     if(this.flat){
      if(this.y>(o.type==='hole'?.15:o.type==='post'?1.04:o.high?2.42:.76))continue
     }else if(o.type==='beam'){if(this.sliding)continue}
     else if(o.type==='rift'){if((!o.wide&&diff>.51)||this.y>.14)continue}
     else if(o.type==='mine'){if(diff>.52||this.y>1.02)continue}
     else if(o.type==='post'||o.type==='liq'){if(diff>.52)continue}
     else if(this.y>.65)continue
    }
    o.done=true;o.broken=true
    if(this.power>0){this.avoided++;this.event('smash',o);continue}
    if(this.inv>0){this.avoided++;continue}
    if(o.type==='rift')this.fall=.44
    this.wounds++;this.chain=0;this.streak=0;this.tried=o.at
    if(o.drain){
     o.stolen=Math.min(this.sats-this.held,7*this.multiple);this.sats-=o.stolen
    }
    this.inv=this.endless?1.09:1.46;this.life--;this.flash=.42;this.lastHit=o
    if(!this.life){this.dead=true;this.loss=this.exposed;this.sats-=this.loss;this.event('death',o);return}
    this.event('hit',o)
   }
  }
  this.items=this.items.filter(o=>o.at>this.d-(this.flat?21:Math.max(8,(o.radius||0)+1))&&!((o.type==='coin'||o.type==='rescue')&&o.done))
  if(!this.flat)this.makeRows()
  if(this.endless)return
  const st=Math.min(3,Math.floor((this.d-this.cycle*CYCLE_METERS)/(CYCLE_METERS/4)))
  if(st!==this.stage){this.stage=st;let recovered=st===2&&this.life<3;if(recovered)this.life++;this.event('stage',recovered)}
  if(this.d>=this.nextCycle){this.d=this.nextCycle;this.cleared=true;this.event('clear')}
 }
}

