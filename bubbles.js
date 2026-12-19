// Popeka! · Board rules and gel surfaces
(() => {
'use strict'
function surface(w,h){let c=document.createElement('canvas');c.width=w;c.height=h;return c}
const W=720,H=960,S=104,X=100,Y=225,PI=Math.PI,T=2*PI,{sin,cos,pow,sqrt,abs,floor,max,min,exp}=Math
const sat=x=>min(1,max(0,x)), lerp=(a,b,x)=>a+(b-a)*x, smooth=x=>(x=sat(x),x*x*(3-2*x)), tween=(t,l,h)=>smooth((t-l)/(h-l))
let seed=911, rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
function stops(g,list){for(let i=0;i<list.length;i++){let v=list[i]; Array.isArray(v)?g.addColorStop(...v):g.addColorStop(i/(list.length-1),v)}return g}
let ctx
function radial(x,y,r,...cs){return stops(ctx.createRadialGradient(x,y,0,x,y,r),cs)}
function linear(x,y,u,v,...cs){return stops(ctx.createLinearGradient(x,y,u,v),cs)}
function path(){ctx.beginPath()}
function fill(color){ctx.fillStyle=color;ctx.fill()}
function line(col,w){ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle=col;ctx.lineWidth=w;ctx.stroke()}
function oval(x,y,a,b,ang,col){path();ctx.ellipse(x,y,a,b,ang,0,T);fill(col)}
function dot(x,y,r,col){oval(x,y,r,r,0,col)}
function arc(x,y,r,s,e,col,w){path();ctx.arc(x,y,r,s,e);line(col,w)}
function rbox(x,y,w,h,r){path();ctx.roundRect(x,y,w,h,r)}
function spark(x,y,r,col,angle=0){ctx.save();ctx.translate(x,y);ctx.rotate(angle);path();ctx.moveTo(0,-r);for(let [dx,dy] of [[.76,0],[0,1],[-.76,0],[0,-1]])ctx.quadraticCurveTo(0,0,r*dx,r*dy);ctx.closePath();fill(col);ctx.restore()}
function halo(x,y,r,col){dot(x,y,r,radial(x,y,r,col,col.slice(0,7)+'00'))}
function bake(w,h,fun,scale=1){let canvas=surface(w*scale,h*scale),prev=ctx;ctx=canvas.getContext('2d');ctx.scale(scale,scale);fun();ctx=prev;return canvas}
function label(str,x,y,size,col,weight=800){ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=weight+' '+size+'px Nunito, ui-rounded, "Trebuchet MS", system-ui, sans-serif';ctx.fillStyle=col;ctx.fillText(str,x,y)}
const pal={
 P:['#f9f3ff','#eab4ff','#cd86fa','#9d54f0','#8735cc','#42188b','#f399ff','#fff2ff'],
 O:['#fff6d3','#ffbf82','#ff9440','#ff6c23','#ec4411','#902332','#ffdb8f','#fff2d9'],
 G:['#ecfff0','#97ffb5','#28eba0','#00b98c','#008d82','#025267','#69ffe1','#dcffcc'],
 B:['#f1fbff','#87edff','#2cbdff','#1981ff','#1850be','#302688','#55e7ff','#e6faff'],
 R:['#fff0cf','#ffb58b','#ff6a6b','#f43b65','#c8185b','#830d55','#ff91b1','#ffe3c5'],
 Y:['#fffadd','#fff495','#ffdc44','#ffab1e','#fb7615','#bf3819','#ffe777','#fff9dc']
}
function flower(x,y,r,col){
 for(let i=0;i<6;i++){let a=i*PI/3;oval(x+sin(a)*r*.56,y-cos(a)*r*.56,r*.37,r*.47,a,col)}
 dot(x,y,r*.56,col)
}
function symbol(k,c,main){
 if(k==='G'){
  flower(0,0,25,c);if(main){dot(0,1,7,'#ffb333');dot(0,-.2,6.2,'#ffdb51');oval(-2,-2,2.5,1.4,-.4,'#fff5af')}
 }else if(k==='P'){
  path();ctx.moveTo(5,-24);ctx.bezierCurveTo(-29,-28,-32,23,0,23);ctx.bezierCurveTo(11,23,22,17,23,5);ctx.bezierCurveTo(2,18,-13,-12,5,-24);fill(c);line(c,2.5);dot(14,-11,4,c)
 }else if(k==='O'){
  path();ctx.moveTo(0,-11);ctx.bezierCurveTo(15,-36,50,-7,1,21);ctx.bezierCurveTo(-50,-7,-15,-36,0,-11);fill(c);line(c,2)
 }else if(k==='R'){
  path();let pts=[]
  for(let i=0;i<10;i++){let r=i%2?13:25;pts.push([sin(i*PI/5)*r,-cos(i*PI/5)*r])}
  for(let i=0;i<=10;i++){let p=pts[i%10],q=pts[(i+1)%10],x=(p[0]+q[0])/2,y=(p[1]+q[1])/2;if(!i)ctx.moveTo(x,y);else ctx.quadraticCurveTo(...p,x,y)}
  line(c,6.5);fill(c)
 }else if(k==='Y'){
  dot(0,0,12.5,c);for(let i=0;i<8;i++){let a=i*PI/4;path();ctx.moveTo(sin(a)*18,cos(a)*18);ctx.lineTo(sin(a)*23,cos(a)*23);line(c,5.4)}
 }else{
  for(let y of [-6,7]){path();ctx.moveTo(-20,y+1);ctx.bezierCurveTo(-8,y-13,6,y+13,20,y-1);line(c,7.5)}
 }
}
function bead(k){
 let p=pal[k];oval(0,9,53,47,0,radial(0,15,53,'#07112aaa','#070f3180','#030b2900'))
 dot(0,0,49.6,linear(-7,-50,15,50,p[0],p[2],p[4],p[6]))
 dot(0,0,48,radial(-14,-24,76,p[1],[.36,p[2]],[.64,p[3]],[.84,p[4]],p[5]))
 ctx.save();path();ctx.arc(0,0,47,0,T);ctx.clip()
 oval(8,37,46,18,-.24,radial(5,48,38,p[6],p[6]+'00'))
 oval(-7,-22,43,28,-.31,linear(-6,-49,-1,3,'#ffffffa6','#ffffff08'))
 oval(31,15,13,31,.47,linear(22,0,48,14,p[6]+'00',p[6]+'8a'))
 arc(-1,-1,46,1.28,3.5,'#ffffff4a',1.5)
 arc(0,0,44,-3.0,-.95,p[0]+'6a',1.6)
 arc(0,0,44,.52,1.25,p[0]+'81',2)
 arc(0,0,41,2.27,2.65,p[0]+'76',3)
 ctx.translate(0,2);ctx.save();ctx.translate(0,2.7);symbol(k,p[5]+'af',false);ctx.restore();symbol(k,'#fffdf0',true)
 oval(-21,-33,10,4,-.5,'#fffffff4');oval(-34,-22,3.2,2,-.8,'#ffffffe3');dot(31,-21,2.1,p[0]+'d5');oval(13,37,7,2.1,-.3,p[0]+'83')
 ctx.restore()
}
function tray(){
 rbox(29,153,662,668,53);fill(linear(0,153,0,820,'#70f5ff76','#5382e436','#b37df955'))
 rbox(29,153,662,668,53);line(linear(0,153,0,826,'#ccfffcac','#9b9de965','#c1b7ff7c'),2.7)
 rbox(34,160,652,654,49);fill(linear(0,160,0,821,'#062557eb','#071d49ed','#101547f2'));line('#042354b4',2)
 rbox(57,155,137,3.6,4);fill(linear(57,160,194,160,'#ffffff00','#ffffffd0','#ffffff00'))
 for(let i=0;i<36;i++){let x=X+i%6*S,y=Y+floor(i/6)*S;dot(x,y,48.5,'#020e311d');arc(x,y,48.5,.6,2.5,'#7dafef0d',1.5);dot(x,y,2.5,'#aeefff19')}
}
const beads={}
for(let k of Object.keys(pal)){beads[k]=bake(118,118,()=>{ctx.translate(59,58);bead(k)},2)}
const same=(a,b)=>a.k===b.k && abs(a.x-b.x)+abs(a.y-b.y)===1
function groups(b){
 let all=[],left=b.slice()
 while(left.length){
  let next=[left.shift()]
  for(let e of next){let add=left.filter(o=>same(o,e));next.push(...add);left=left.filter(o=>!add.includes(o))}
  all.push(next)
 }
 return all
}
const group=(b,id)=>groups(b).find(a=>a.some(e=>e.id===id))
function step(b,id){
 let popped=group(b,id)
 if(!popped || popped.length<2)return null
 let old=groups(b),next=[]
 for(let i=0,x=0;i<6;i++){
  let cells=b.filter(e=>e.x===i&&!popped.includes(e)).sort((a,b)=>b.y-a.y)
  cells.forEach((e,j)=>next.push({...e,x,y:5-j}))
  if(cells.length)x++
 }
 let merges=[]
 for(let g of groups(next)){
  let ids=new Set(g.map(e=>e.id))
  let prev=old.filter(a=>a.some(e=>ids.has(e.id)))
  let m=max(...g.map(e=>e.merges))+(prev.length>=2?1:0)
  if(prev.length>=2)merges.push({ids,sizes:prev.map(a=>a.length),k:g[0].k})
  for(let e of g)e.merges=m
 }
 return {old:b,next,popped,merges,center:b.find(e=>e.id===id),end:!groups(next).some(g=>g.length>1)}
}
function cue(b,id,start=0,press=.24,span=.17,fall=.3){
 let d=step(b,id)
 if(!d)return null
 let {popped,center}=d, p=popped.slice().sort((a,b)=>abs(a.x-center.x)+abs(a.y-center.y)-abs(b.x-center.x)-abs(b.y-center.y))
 let time=p.map((e,i)=>[e.id,i*span/(p.length-1)])
 return {...d,start,press,span,fall,land:press+span+fall,order:new Map(time)}
}
function centerOf(list){return list.reduce((p,e)=>[p[0]+e.x/list.length,p[1]+e.y/list.length],[0,0])}

function wavelet(t,amp=1){return t<0?0:amp*exp(-t*12)*sin(t*33)}
function showBead(e,x,y,sx,sy,t,flash,angle=0){
 ctx.save();ctx.translate(x,y);ctx.scale(sx,sy);ctx.rotate(angle)
 ctx.drawImage(beads[e.k],-59,-58,118,118)
 if(e.merges||flash){
  let g=pal[e.k],m=e.merges||0
  if(m){arc(0,0,48,0,T,m>1?'#fffee4':'#baffdd',m>1?3.5:2.4)
   let a=t*2+e.id*8
   spark(cos(a)*43,sin(a)*43,(m===1?6:9)*(1+.25*cos(3*a)),'#ffffea',.13)
  }
  if(flash){ctx.globalAlpha=sat(flash);dot(0,0,49,'#fafff99c');arc(0,0,48,0,T,'#fffeed',4)}
 }
 ctx.restore()
}
function bridge(lit,mode){
 for(let i=0;i<lit.length;i++)for(let j=i+1;j<lit.length;j++){
  let a=lit[i],b=lit[j],dx=b.x-a.x,dy=b.y-a.y
  if(a.e.k!==b.e.k || dx*dx+dy*dy>111*111 || abs(dx)>20&&abs(dy)>20)continue
  let double=a.e.merges>1||b.e.merges>1
  ctx.save();ctx.translate((a.x+b.x)/2,(a.y+b.y)/2);ctx.rotate(Math.atan2(dy,dx))
  path();ctx.moveTo(-33,-41);ctx.quadraticCurveTo(0,0,33,-41);ctx.lineTo(33,41);ctx.quadraticCurveTo(0,0,-33,41);ctx.closePath()
  fill(linear(0,-34,0,34,double?'#ffeda5':'#b7fff7',pal[a.e.k][2],double?'#fff399':'#cefff0'))
  ctx.restore()
 }
}
function explosion(e,x,y,elapsed,weight){
 if(elapsed<0||elapsed>.88)return
 seed=38343+e.id*43
 let p=elapsed/.82,k=e.k,pal0=pal[k]
 ctx.save();ctx.translate(x,y)
 if(elapsed<.26){
  let r=elapsed/.26
  ctx.globalAlpha=1-r;dot(0,0,52*(1-r),'#fff8d5');arc(0,0,39+60*(1-(1-r)**3),0,T,pal0[1],7*(1-r));arc(0,0,30+65*r,0,T,'#fffdeb',2*(1-r));halo(0,0,110,pal0[2]+'d4')
 }
 for(let i=0;i<12;i++){
  let a=T*(i+rnd())/12, v=65+97*rnd(), sz=2+rnd()*5, u=sat(p*(1.13+rnd()*.76)),r=29+(1-(1-u)**2)*v*weight, xx=cos(a)*r,yy=sin(a)*r+u*u*72-27*u
  ctx.globalAlpha=(1-u)**.7
  if(i%4===0)spark(xx,yy,sz*2,'#fffed0',a+u*.85)
  else{dot(xx,yy,sz,pal0[i%2===1?2:1]);dot(xx-.21*sz,yy-.38*sz,sz*.4,'#ffffffc2')}
 }
 if(k==='G'){
  let u=sat(p*1.09),a=rnd()*T,r=65*weight,xx=cos(a)*r*sin(u*1.6),yy=sin(a)*r*u-u*105
  ctx.globalAlpha=1-u*u;ctx.translate(xx,yy);ctx.rotate(u*4+a);flower(0,0,16*(1-u*.58),'#ffffdf');dot(0,0,4,'#ffd447')
 }
 ctx.restore()
}
function sparkleRing(t,ox,oy){
 if(t<0||t>1.3)return
 for(let i=0;i<2;i++){
  let f=sat((t-i*.14)/.74);if(!f)continue
  ctx.save();ctx.globalAlpha=.65*(1-f)**2;arc(ox,oy,15+405*(1-(1-f)**1.5),0,T,'#fffec2',5*(1-f)+.05);ctx.restore()
 }
}
function sprites(b,d,elapsed,t,reduce=false){
 let dt=d?elapsed-d.press:-10,post=d?elapsed-d.land:-12,shown=[],pops=[],co=d?d.center:{x:0,y:0}
 if(!d&&reduce)t=0
 for(let e of b){
  let x=e.x,y=e.y,sx=1,sy=1,flash=0,angle=0,m=e.merges
  if(d){
   let gone=d.order.has(e.id)
   if(gone){
    let w=d.order.get(e.id),u=dt-w,ht=d.press
    if(u>=0){pops.push([e,X+S*x,Y+S*y,u]);continue}
    let hold=tween(elapsed,0,min(.085,ht)),prep=tween(u,-.095,0),peak=e===co
    let amount=(peak?.22:.105)*hold
    sx=1-.48*amount+.16*prep;sy=1-amount+.18*prep
    x+=(co.x-x)*.028*hold;y+=(co.y-y)*.028*hold+.045*hold
    flash=.48*hold+prep*.24
   }else{
    let end=d.next.find(o=>o.id===e.id),drop=end.y-e.y,slide=end.x-e.x
    let u=sat((dt-d.span)/d.fall),bounce=wavelet(post),rise=sin(PI*u)
    if(drop||slide){
     x+=slide*smooth(u)-.065*bounce*Math.sign(slide)
     y+=drop*u*u+(drop?.096*bounce:0)
     angle=slide*rise*.11
     sx+=.14*bounce-.05*rise*Math.sign(drop);sy+=.07*rise*Math.sign(drop)-.16*bounce
    }
    let pulse=wavelet(dt-(abs(e.x-co.x)+abs(e.y-co.y))*.038)
    sx+=pulse*.045;sy-=pulse*.047
    if(post>=0){
     m=end.merges
     if(m>e.merges){
      let local=post-.043*(abs(3-e.x)+abs(3-e.y))
      if(local>0){let jo=sin(PI*sat(local/.39));sx+=jo*.063;sy+=jo*.063;flash=jo*.74}
     }
    }
   }
  }
  shown.push({e:{...e,merges:m},x:X+x*S,y:Y+y*S,sx,sy,flash,angle})
 }
 if(d && d.added)for(let e of d.added){
   let u=sat((dt-d.span)/d.fall)
   if(u>0){
    let y=e.y-(1-u*u)*e.distance+.1*wavelet(post)
    if(y>-1)shown.push({e,x:X+e.x*S,y:Y+y*S,sx:1+.12*wavelet(post),sy:1-.13*wavelet(post),angle:0,flash:0})
   }
 }
 let lit=shown.filter(o=>o.e.merges||d&&elapsed<d.press&&d.order.has(o.e.id))
 for(let q of lit){let deep=q.e.merges>1;halo(q.x,q.y,90,deep?'#fff4a9ce':'#6cffe276');dot(q.x,q.y,50.6,deep?'#ffe791':'#b1ffe6')}
 bridge(lit)
 for(let q of shown)showBead(q.e,q.x,q.y,q.sx,q.sy,t,q.flash,q.angle)
 if(d&&d.merges.length){let [x,y]=centerOf(d.next.filter(e=>d.merges[0].ids.has(e.id)));sparkleRing(post,X+x*S,Y+y*S)}
 if(d&&d.popped.length>9)sparkleRing(dt,X+co.x*S,Y+co.y*S)
 for(let args of pops)explosion(...args,d.popped.length>10?1.17:.83)
}
function fromGrid(grid){return [...grid].map((k,id)=>({k,id,x:id%6,y:floor(id/6),merges:0}))}
function randomLetter(r,kinds){return kinds[floor(r()*kinds.length)]}
function refill(d,rand=Math.random){
 const next=d.next, added=[],choices='GRYB'
 let id=max(0,...d.old.map(e=>e.id))+1
 for(let x=0;x<6;x++){
  const distance=6-next.filter(e=>e.x===x).length
  for(let y=0;y<distance;y++){
   const neighbor=next.find(v=>v.x===x-1&&v.y===y)
   const k=neighbor&&rand()<.22?neighbor.k:randomLetter(rand,choices)
   const e={id:id++,k,x,y,merges:0,distance}
   added.push(e);next.push(e)
  }
 }
 if(!groups(next).some(g=>g.length>1)){
  const e=added[0]
  e.k=next.find(v=>abs(v.x-e.x)+abs(v.y-e.y)===1).k
 }
 // A refill can bridge two surviving groups. Resolve the whole cluster
 // against its pre-tap members once so the glow and multiplier agree.
 const prior=groups(d.old)
 d.merges=[]
 for(const g of groups(next)){
  const ids=new Set(g.map(e=>e.id))
  const prev=prior.map(a=>a.filter(e=>ids.has(e.id))).filter(a=>a.length)
  const charge=max(0,...prev.flat().map(e=>e.merges))+(prev.length>=2?1:0)
  if(prev.length>=2)d.merges.push({ids,sizes:prev.map(a=>a.length),k:g[0].k})
  for(const e of g)e.merges=charge
 }
 d.added=added;d.end=false
 return d
}
function fresh(rand=Math.random){
 let grid=''
 for(let i=0;i<36;i++)grid+=i%6&&rand()<.35?grid[i-1]:randomLetter(rand,'GRYB')
 return fromGrid(grid[0]+grid[0]+grid.slice(2))
}
function daily(levels,day){
 const n=floor(Date.parse(day+'T00:00:00Z')/86400000)
 const i=(n*23+7)%levels.length
 let value=(n*48611+13)>>>0,roll=()=>((value=(Math.imul(1664525,value)+1013904223)>>>0)/4294967296)
 let chars=[...'GRYBPO'],colors=[...chars]
 for(let j=colors.length-1;j>0;j--){let r=floor(roll()*(j+1));[colors[j],colors[r]]=[colors[r],colors[j]]}
 let grid=levels[i].grid.match(/.{6}/g)
 if(roll()>.5)grid=grid.map(row=>[...row].reverse().join(''))
 let change=c=>colors[chars.indexOf(c)]
 return {grid:[...grid.join('')].map(change).join(''),par:levels[i].par,goal:levels[i].goal,target:change(levels[i].target),world:n%5}
}
let art
function paint(canvas,b,d,u,t,selected=-1,still=false){
 ctx=canvas.getContext('2d')
 if(!art)art=bake(W,H,tray,1.6)
 ctx.setTransform(canvas.width/680,0,0,canvas.width/680,-20*canvas.width/680,-146*canvas.width/680)
 ctx.clearRect(20,146,680,680);ctx.drawImage(art,0,0,W,H)
 ctx.save();rbox(34,160,652,654,49);ctx.clip()
 if(d&&d.end&&u>d.land+.03&&d.next.length){
  const p=tween(u,d.land+.03,d.land+.35)
  if(p<1)for(let e of d.next){
   ctx.save();ctx.globalAlpha=1-p;showBead(e,X+S*e.x,Y+S*e.y-70*p,1-p*.7,1-p*.7,t,.45)
   ctx.restore()
  }
  for(let e of d.next)explosion(e,X+S*e.x,Y+S*e.y-22,u-d.land-.1,.53)
  for(let e of d.popped)explosion(e,X+S*e.x,Y+S*e.y,u-d.press-d.order.get(e.id),.84)
 } else sprites(b,d,u,t,still)
 if(selected>=0){
  let list=group(b,selected)||[]
  for(let e of list)arc(X+S*e.x,Y+S*e.y,47,0,T,list.length>1?'#fffdd7':'#ffffffa1',list.length>1?4:2)
 }
 ctx.restore()
}
function medalIcon(c,k){c.getContext('2d').drawImage(beads[k],-7,-7,114,114)}
window.Pops={fromGrid,groups,group,cue,step,refill,fresh,daily,paint,medalIcon}
})()
