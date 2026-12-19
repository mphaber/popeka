/* Popeka! / Real Sparks · Tide Pool edition */
(()=>{
'use strict'
const $=q=>document.querySelector(q), $$=q=>Array.from(document.querySelectorAll(q))
const main=$('#main'),modal=$('#dialog'),A=window.sound,B=window.Pops,L=window.LEVELS,F=window.FRIENDS
const worlds=['Tide Pool','Firefly Garden','Candy Clouds','Crystal Caverns','Midnight Galaxy']
const names={G:'flower',B:'wave',Y:'sun',P:'moon',O:'heart',R:'star'}
const count=(k,n)=>n+' '+names[k]+(n===1?'':'s')
const sceneFor=i=>Math.floor(i/12), badge='<i class="jewel" aria-hidden="true"></i>'
const paths={
 book:'<path d="M12 6c-2-2-6-2.5-10-1v14c4-1.5 7-1 10 1 3-2 6-2.5 10-1V5c-4-1.5-8-1-10 1Zm0 0v14"/>',
 home:'<path d="M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-8H9v8H4a1 1 0 0 1-1-1Z"/>',
 help:'<path d="M7.7 7.6C7.7 2 17 2 17 7.5c0 4-5.2 3.2-5.2 7"/><circle cx="11.8" cy="19.2" r=".6"/>',
 settings:'<path d="m10 2-.5 2.5-2.2 1.2L5 5l-2 3.6 1.9 1.8v3.1L3 15.3 5 19l2.5-.8 2.1 1.3L10 22h4l.6-2.5 2.1-1.3 2.4.8 2-3.7-1.9-1.8v-3.1l1.9-1.8-2-3.6-2.4.7-2.2-1.2L14 2Z"/><circle cx="12" cy="12" r="3.4"/>',
 music:'<path d="M8 17V6l12-3v12M8 10l12-3"/><ellipse cx="5" cy="18" rx="3.1" ry="2.6" fill="currentColor"/><ellipse cx="17" cy="15.4" rx="3.1" ry="2.6" fill="currentColor"/>',
 volume:'<path d="M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',
 off:'<path d="M3 9h4l5-4v14l-5-4H3zM16 10l5 5m0-5-5 5"/>',
 phone:'<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M3 8v8m18-8v8"/>',
 close:'<path d="M6 6l12 12M18 6 6 18"/>',
 play:'<path d="M6 5Q6 2 9 3.7L21 11Q23 12 21 13L9 20.3Q6 22 6 19Z" fill="currentColor" stroke-width="1"/>',
 map:'<path d="m2 6 7-3 6 3 7-3v15l-7 3-6-3-7 3Zm7-3v15m6-12v15"/>',
 friends:'<path d="M5 18c0-2.5 4.6-7.4 7-7.4s7 4.9 7 7.4c0 4.6-4.9 1.9-7 1.9S5 22.6 5 18Z" fill="currentColor"/><g stroke="none" fill="currentColor"><ellipse cx="3.5" cy="10" rx="2.4" ry="3.3"/><ellipse cx="8.8" cy="5.6" rx="2.5" ry="3.4"/><ellipse cx="15.2" cy="5.6" rx="2.5" ry="3.4"/><ellipse cx="20.5" cy="10" rx="2.4" ry="3.3"/></g>',
 daily:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-11 6 2 2 3-4"/>',
 unwind:'<path d="M12 12C9 8 8 6.8 5.8 6.8c-6.1 0-6.1 10.4 0 10.4C10 17.2 14 6.8 18.2 6.8c6.1 0 6.1 10.4 0 10.4-2.2 0-3.2-1.2-6.2-5.2Z" stroke-width="2.7"/>',
 left:'<path d="m15 6-6 6 6 6"/>',right:'<path d="m9 6 6 6-6 6"/>',
 undo:'<path d="M4 10h11a5.5 5.5 0 0 1 0 11h-4M9 4l-6 6 6 6"/>',
 redo:'<path d="M4 4v6h6m-6 0a8 8 0 1 1 .7 6"/>',
 lock:'<rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
 motion:'<circle cx="16" cy="12" r="6"/><path d="M4 7h4m-6 5h4m-2 5h4"/>',
 pop:'<circle cx="8" cy="15" r="5.5"/><circle cx="17" cy="8" r="4.5"/><path d="M6 14q0-1 1-1"/>',
 check:'<path d="m5 12 4 4L19 6"/>',
 pearl:'<circle cx="12" cy="12" r="9"/><path d="M7 11q0-3 4-4"/>'
}
const icon=name=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">'+paths[name]+'</svg>'
const progress=window.PopekaProgress,data=progress.data,opts=data.prefs
const today=()=>new Date().toISOString().slice(0,10)
A.configure(opts)
function save(){
 if(progress.available&&!progress.write())toast('Progress will stay in this tab. Storage is unavailable.')
}
const maxLevel=()=>{let n=0;while(n<60&&data.scores[n])n++;return n}
const found=()=>Math.floor(maxLevel()/4)
const countLabel=(n,noun)=>n+' '+noun+(n===1?'':'s')
const pearls=()=>Object.values(data.scores).filter(v=>v.pearl).length
const atPar=i=>data.scores[i]?.fewest<=L[i].par
const nextPearl=()=>L.findIndex((_,i)=>data.scores[i]&&!data.scores[i].pearl)
const nextPar=()=>L.findIndex((_,i)=>data.scores[i]&&!atPar(i))
const currentLevel=()=>Math.min(data.last,maxLevel(),59)
const traveling=()=>data.buddy>=0&&data.buddy<found()
const finished=()=>maxLevel()===60&&!data.sessions['j'+currentLevel()]
const dayString=d=>new Date(d+'T12:00:00Z').toLocaleDateString('en-US',{month:'short',day:'numeric',timeZone:'UTC'})
let view='title',world=0,mode='journey',level=0,s,slot,spec,hover=-1,pressed=-1,action,boardEl,notice,lastLive='',liveTime=0,frameTime=0,prizeStart=0,screenTime=0,epoch=0
const dialogOpen=()=>modal.open
function toast(v){
 let a=$('#alert');a.textContent=v;a.hidden=false;clearTimeout(notice)
 notice=setTimeout(()=>a.hidden=true,2600)
}
function place(v,w){
 if(dialogOpen())modal.close()
 cancel();view=v;world=w
 document.body.dataset.view=v;document.body.dataset.world=w
 $('#alert').hidden=true
 document.body.classList.toggle('still',opts.still)
 main.innerHTML='';boardEl=null;screenTime=performance.now();epoch++
 A.setWorld(w)
}
const round=(id,i,txt,ex='')=>'<button id="'+id+'" class="round" aria-label="'+txt+'" title="'+txt+'" '+ex+'>'+icon(i)+'</button>'
const soft=(id,txt,i='')=>'<button id="'+id+'" class="soft">'+(i?icon(i):'')+txt+'</button>'
const cta=(id,txt)=>'<button id="'+id+'" class="cta">'+txt+'</button>'
const pill=(id,txt,i)=>'<button id="'+id+'" class="pill" aria-label="'+txt+'">'+icon(i)+'<span>'+txt+'</span></button>'
const friend=(id,cls='prize')=>'<div class="'+cls+'"><canvas width="380" height="380" data-friend="'+id+'" aria-hidden="true"></canvas></div>'
const allGames=()=>'<a class="allgames" href="https://games.realsparks.net/">← All Real Sparks games</a>'
const title=(small,large)=>'<div class="headline"><div class="overline">'+small+'</div><h1>'+large+'</h1></div>'
function tools(v){
 const title=v==='title', inGame=v==='play'
 return '<nav class="utility">'+(title?round('help','help','How to play'):round('home','home','Home'))+'</nav><nav class="tools">'+
 (inGame?round('home2','home','Home'):'')+(inGame?round('help','help','How to play'):'')+
 (title||inGame?round('volume',opts.music||opts.sfx?'volume':'off',opts.music||opts.sfx?'Mute all sound':'Turn sound on'):'')+
 round('settings','settings','Settings')+'</nav>'
}
function home(){
 place('title',0)
 const next=currentLevel()
 const any=maxLevel()||data.sessions['j'+next]
 const label=finished()?'Journey complete':any?'Continue':'Play'
 const sub=finished()?'60 levels · '+countLabel(pearls(),'pearl'):worlds[sceneFor(next)]+' · Level '+(next+1)
 main.innerHTML=tools('title')+'<section class="splash"><img class="logo" src="logo.webp" alt="Popeka!" draggable="false"><div class="playmenu">'+
 cta('play',icon(finished()?'book':'play')+'<span>'+label+'<small>'+sub+'</small></span>')+
 '<div class="sideBy"><button id="unwind" class="mode">'+icon('unwind')+'Unwind</button><button id="daily" class="mode">'+icon('daily')+'Daily Pop</button></div>'+
 '<div class="lower"><button id="map">'+icon('map')+'Journey</button><button id="friends">'+icon('friends')+'Friends'+(found()?' <small class="pearls">'+found()+'/15</small>':'')+'</button></div>'+allGames()+'</div></section>'
 if(finished())$('#play').classList.add('bookLink')
 if(data.records[today()]){$('#daily').classList.add('todayDone');$('#daily').setAttribute('aria-label','Daily Pop completed. Play again')}
 if(!progress.available)toast('Saving is unavailable in this browser.')
}
// Each world has one continuous trail, with a second arrangement for short screens.
const trail=[[11,21],[34,14],[57,20],[80,15],[89,49],[65,53],[42,47],[18,51],[11,83],[34,79],[57,86],[81,80]]
const horizontal=[[8,27],[24,21],[40,28],[56,21],[72,28],[88,21],[92,76],[76,70],[60,78],[44,71],[28,78],[12,72]]
function pathLine(stops,cleared,layout){
 const p=stops.map(([x,y])=>[10*x,6*y])
 let sections=''
 for(let i=1;i<p.length;i++){
  const [x,y]=p[i-1],[a,b]=p[i],mid=(x+a)/2
  const turn=Math.abs(b-y)>105,side=a>x?1:-1
  const bend=turn?[x+side*115,y,a+side*34,b]:[mid,y,mid,b]
  const d='M'+x+' '+y+' C'+bend.join(' ')+' '+a+' '+b
  sections+='<path class="'+(i<=cleared?'visited':'unseen')+'" d="'+d+'"/>'
 }
 return '<svg class="thread '+layout+'" aria-hidden="true" viewBox="0 0 1000 600" preserveAspectRatio="none">'+sections+'</svg>'
}
function worldSummary(w){
 const ids=Array.from({length:12},(_,n)=>w*12+n)
 return {clears:ids.filter(i=>data.scores[i]).length,gold:ids.filter(i=>data.scores[i]?.pearl).length,par:ids.filter(atPar).length}
}
function routeMap(w){
 const start=w*12,complete=maxLevel(),{clears,gold}=worldSummary(w)
 let nodes=pathLine(trail,clears,'tall')+pathLine(horizontal,clears,'wide')
 for(let j=0;j<12;j++){
  const i=start+j,record=data.scores[i],locked=i>complete,meet=j%4===3,pal=Math.floor(i/4)
  const detail=record?(record.pearl?', pearl earned':', cleared')+(atPar(i)?', par reached':'')+', best '+record.fewest+' taps':locked?', locked':', up next'
  const style='--x:'+trail[j][0]+'%;--y:'+trail[j][1]+'%;--xx:'+horizontal[j][0]+'%;--yy:'+horizontal[j][1]+'%'
  const state=locked?'locked':record?'cleared':'current'
  nodes+='<div class="stop" style="'+style+'"><button data-level="'+i+'" class="level '+state+'" aria-label="Level '+(i+1)+detail+(meet?', '+(record?F[pal].name:'new friend'):'')+'" '+(locked?'disabled':'')+'>'+
   (i+1)+(meet?'<small class="marker '+(record?'known':'')+'">'+(record?friend(pal,'mini'):icon('friends'))+'</small>':'')+
   (record?.pearl?badge:'')+'</button></div>'
 }
 const msg=start>complete?'Clear level '+start+' to unlock this world.':
  clears===12?(gold===12?'All 12 pearls collected!':'Replay a level to find its pearl.'):
  'Meet a new friend at level '+(Math.floor(complete/4)*4+4)+'.'
 return '<div class="worldinfo"><span>'+icon('check')+clears+'/12 levels</span><span>'+badge+gold+'/12 pearls</span></div>'+
  '<div class="trail">'+nodes+'</div><p class="blurb">'+msg+'</p>'
}
function worldPicker(w,typ){
 const isMap=typ==='map'
 place(typ,w)
 const worldName='<div class="worldTitle">'+round('prev','left','Previous world',w===0?'disabled':'')+
  title(isMap?'World '+(w+1)+' of 5':'Friends · '+found()+' / 15',worlds[w])+round('nextWorld','right','Next world',w===4?'disabled':'')+'</div>'
 let content=''
 if(isMap)content=routeMap(w)
 else{
  content='<div class="friendRow">'
  for(let j=0;j<3;j++){
   const id=w*3+j,met=id<found(),chosen=met&&data.buddy===id
   content+='<button class="companion" data-pal="'+id+'"><div class="orb '+(met?'':'hiddenPal')+(chosen?' favorite':'')+'"><canvas width="260" height="260" data-friend="'+id+'" aria-hidden="true"></canvas>'+(met?'':'<b>?</b>')+'</div>'+(met?F[id].name:'Level '+((id+1)*4))+'</button>'
  }
  const msg=traveling()?F[data.buddy].name+' is playing with you.':w*3>=found()?'Clear four levels to meet each new friend.':'Choose a friend to join you on the board.'
  content+='</div><p class="blurb">'+msg+'</p>'
 }
 content+='<div class="row ports">'+(isMap?soft('friends','Friends','friends'):soft('map','Journey','map'))+soft('journal','Logbook','book')+'</div>'+(isMap?allGames():'')
 main.innerHTML=tools(typ)+'<section class="panel '+(isMap?'routeMap':'album')+'">'+worldName+content+'</section>'
 drawFriends(0)
}
function journal(){
 place('journal',world)
 const done=maxLevel(),gold=pearls(),days=Object.keys(data.records).length
 const pars=L.filter((_,i)=>atPar(i)).length
 const biggest=Math.max(0,...Object.values(data.scores).map(r=>r.best))
 const score=Object.values(data.scores).reduce((sum,r)=>sum+r.score,0)
 const rows=worlds.map((name,w)=>{
  const {clears,gold}=worldSummary(w)
  const earned=gold===12
  return '<button class="entry '+(earned?'gilded':'')+'" data-world-index="'+w+'" aria-label="'+name+', '+countLabel(clears,'level')+' cleared, '+countLabel(gold,'pearl')+'"><i class="stamp stamp'+w+'"></i><b>'+name+'</b><span>'+clears+'/12</span><span>'+badge+gold+'</span></button>'
 }).join('')
 const target=nextPearl(),par=nextPar()
 const challenge=target>=0?'Find a pearl · Level '+(target+1):par>=0?'Try for par · Level '+(par+1):done===60?'See all friends':'Continue · Level '+(done+1)
 const head=done===60?(gold===60?(pars===60?'Perfect Journey!':'All 60 pearls!'):'Journey complete!'):'My logbook'
 main.innerHTML=tools('journal')+'<section class="panel journal">'+
  title('Journey · '+done+' / 60',head)+
  '<div class="awards"><span>'+badge+countLabel(gold,'pearl')+'</span><span>'+icon('friends')+countLabel(found(),'friend')+'</span><span>'+icon('check')+pars+' at par</span></div>'+
  '<div class="entries">'+rows+'</div>'+
  '<div class="records"><span>Best pop <b>'+biggest+'</b></span><span>Journey score <b>'+score.toLocaleString()+'</b></span><span>Daily wins <b>'+days+'</b></span><span>Unwind best pop <b>'+data.unwindBest+'</b></span></div>'+
  cta('challenge',challenge)+'</section>'
}
function challenge(){
 const i=nextPearl(),j=nextPar()
 if(i>=0||j>=0)play('journey',i>=0?i:j)
 else if(maxLevel()<60)play('journey',maxLevel())
 else worldPicker(4,'friends')
}
function showDialog(heading,html){
 modal.innerHTML=round('close','close','Close')+'<h2 id="heading">'+heading+'</h2>'+html
 if(!modal.open)modal.showModal()
 drawFriends(0)
}
function showFriend(n){
 if(n>=found()){toast('Finish level '+(n*4+4)+' to meet this friend.');return}
 showDialog(F[n].name,'<div class="profile">'+friend(n)+'<p>'+F[n].fact+'</p><button class="cta" data-choose="'+n+'">'+(n===data.buddy?'Play solo':'Bring along')+'</button></div>')
}
function help(){
 const rows=[['pop','Tap a matching group','Tap two or more matching symbols touching side by side or up and down.'],
 ['motion','Grow a bigger pop','Joined groups glow and score double. Join again for triple points.'],
 ['pearl','Clear to advance','Singles clear for free. Pop all target symbols together for a pearl. Par is the fewest taps.'],
 ['unwind','Play your way','Unwind refills forever. Daily Pop changes at midnight UTC.']]
 showDialog('How to play','<div class="helpcontent">'+rows.map(([i,h,t])=>'<div>'+icon(i)+'<p><strong>'+h+'</strong>'+t+'</p></div>').join('')+'</div>'+cta('dismiss','Got it'))
}
function settings(){
 let items=[['sfx','volume','Pop sounds'],['music','music','Music'],['haptics','phone','Haptics'],['still','motion','Reduce motion']]
 let html=items.map(([k,i,label])=>{
  let unsupported=k==='haptics'&&!A.supported
  return '<button class="pref" data-key="'+k+'" role="switch" aria-checked="'+(!unsupported&&opts[k])+'" '+(unsupported?'disabled':'')+'>'+icon(i)+'<span>'+label+'</span>'+(unsupported?'<small>Unavailable</small>':'')+'<i></i></button>'
 }).join('')
 showDialog('Settings','<div class="prefs">'+html+'</div><p class="tiny">'+(progress.available?'Progress saves on this device.':'Progress is temporary in this browser.')+'</p>'+cta('showHelp','How to play'))
}
function setPrefs(persist=true){
 A.configure(opts);if(persist)save()
 document.body.classList.toggle('still',opts.still)
 const b=$('#volume')
 if(b){const vol=opts.sfx||opts.music;b.innerHTML=icon(vol?'volume':'off');b.title=vol?'Mute all sound':'Turn sound on';b.setAttribute('aria-label',b.title)}
 if(opts.still){drawFriends(0);drift(0);if(boardEl&&!action)draw(performance.now(),true)}
}
function mute(){
 if(opts.music||opts.sfx){data.previous=[opts.music,opts.sfx];opts.music=false;opts.sfx=false}
 else [opts.music,opts.sfx]=data.previous||[true,true]
 setPrefs()
}
function newSession(b){
 return {board:b,history:[],taps:0,score:0,best:0,color:'G',targetBest:0,turnMax:0,built:0,builtKind:'G',bestJoin:0,total:0}
}
function play(type,i=0,fresh=false){
 mode=type;level=i
 const journey=mode==='journey',daily=mode==='daily',date=today()
 if(journey&&level>maxLevel())return
 if(daily&&data.day!==date){delete data.sessions.daily;data.day=date}
 spec=journey?L[i]:daily?B.daily(L,date):null
 slot=journey?'j'+i:mode
 if(journey)data.last=i
 place('play',journey?sceneFor(level):daily?spec.world:data.unwindWorld)
 s=fresh?null:data.sessions[slot]
 if(!s||!s.board?.length||!Array.isArray(s.history)||!B.groups(s.board).some(g=>g.length>1))
  s=newSession(spec?B.fromGrid(spec.grid):B.fresh())
 data.sessions[slot]=s;save()
 const name=journey?worlds[world]:daily?'Daily Pop':'Unwind'
 const top=journey?'Level '+(i+1):daily?dayString(date):worlds[world]
 const buddy=traveling()?friend(data.buddy,'buddy'):''
 main.innerHTML=tools('play')+'<section class="boardview"><aside>'+title(top,name)+
 '<div id="goal" class="status"></div><div id="hint" role="status" aria-live="polite"></div><div class="controls">'+pill('undo','Undo','undo')+pill('restart','Restart','redo')+
 (journey?pill('map','Journey','map'):daily?pill('rules','Help','help'):pill('theme','World','map'))+
  '</div></aside><div id="boardBox"><canvas id="board" width="1120" height="1120" aria-hidden="true"></canvas><div id="hits" role="group" aria-label="Bubble board"></div></div></section>'
 boardEl=$('#board')
 if(buddy){$('.boardview .headline').insertAdjacentHTML('afterbegin',buddy);drawFriends(0)}
 updateBoard();draw(performance.now(),true)
}
function targets(){
 const area=$('#hits'), parts=B.groups(s.board)
 area.replaceChildren()
 let sorted=[...s.board].sort((a,b)=>a.y*6+a.x-b.y*6-b.x)
 for(let e of sorted){
  let btn=document.createElement('button'),g=parts.find(a=>a.includes(e))
  btn.style.left=((28+e.x*104)/6.8)+'%';btn.style.top=((27+e.y*104)/6.8)+'%'
  btn.dataset.id=e.id;btn.dataset.cell=e.y*6+e.x
  btn.setAttribute('aria-label',(g.length>1?'Pop '+count(e.k,g.length):'Single '+names[e.k])+(e.merges?', '+Math.min(3,1+e.merges)+' times points':'')+', row '+(e.y+1)+', column '+(e.x+1))
  btn.onpointerenter=ev=>{if(ev.pointerType==='mouse'&&!action&&!dialogOpen()){hover=e.id;draw(performance.now(),true)}}
  btn.onpointerdown=ev=>{
   if(action?.landed&&!action.end)action=null; if(action||ev.button!==0||ev.isPrimary===false)return
   pressed=e.id;hover=e.id;A.press(g.length);draw(performance.now(),true)
  }
  btn.onpointerleave=btn.onpointercancel=()=>{hover=pressed=-1;if(!action)draw(performance.now(),true)}
  btn.onpointerup=()=>{pressed=-1}
  btn.onclick=ev=>{if(action?.landed&&!action.end)action=null;if(!action){if(ev.detail===0)A.press(g.length);pop(e.id,ev.detail===0)}}
  area.append(btn)
 }
}
function hint(t){
 lastLive=t;liveTime=performance.now()
 if($('#hint'))$('#hint').textContent=t
}
function chasingPar(){
 return mode==='journey'&&data.scores[level]?.pearl&&!atPar(level)
}
function normalHint(){
 if(chasingPar())return !s.taps?'Can you finish in '+spec.par+' taps?':s.taps>=spec.par?'Undo or finish at your own pace.':'Your best · '+data.scores[level].fewest+' taps'
 if(!s.taps){
  if(mode==='unwind')return 'Pop as long as you like.'
  if(mode==='journey'&&level===0&&!data.scores[0])return 'Tap the suns to join the flowers.'
  if(mode==='journey'&&data.scores[level])return 'Best · '+data.scores[level].fewest+' taps   ·   Par '+spec.par
  if(mode==='daily')return 'One board for everyone today.'
  return 'Clear the board at your own pace.'
 }
 if(!spec)return 'Biggest pop · '+count(s.color,s.best)
 if(s.targetBest>=spec.goal)return 'Pearl earned! Finish the board.'
 if(s.targetBest>0)return 'Keep playing or undo for the pearl.'
 let ready=B.groups(s.board).some(g=>g.length>=spec.goal&&g[0].k===spec.target)
 if(ready)return 'All '+count(spec.target,spec.goal)+' joined!'
 if(mode==='journey'&&level===0&&s.taps===1&&s.bestJoin===17)return '17 joined. Can you add four more?'
 return 'Biggest pop · '+count(s.color,s.best)
}
function updateBoard(t){
 targets();$('#undo').disabled=!s.history.length
 const goal=$('#goal')
 if(chasingPar()){
  goal.classList.add('got')
  goal.innerHTML=badge+' Par '+spec.par+'<span class="sep">·</span>'+s.taps+(s.taps===1?' tap':' taps')
 }else if(spec){
  const earned=s.targetBest>=spec.goal
  goal.classList.toggle('got',earned)
  const split=s.targetBest>0&&!earned
  goal.classList.toggle('split',split)
  goal.innerHTML=(earned?badge+'Pearl earned':split?'Bonus missed':'<canvas width="100" height="100" aria-hidden="true"></canvas> '+count(spec.target,spec.goal)+' in one pop')+
   '<span class="sep">·</span>'+(earned?'Well done':split?'Clear to finish':'Bonus')
  if(!earned&&!split)B.medalIcon(goal.querySelector('canvas'),spec.target)
 }else goal.textContent=s.total.toLocaleString()+' popped'
 hint(t||normalHint())
}
function cancel(){action=null;pressed=hover=-1;lastLive=''}
function remember(){
 const {history,...snapshot}=s
 history.push(snapshot)
 if(mode==='unwind'&&history.length>120)history.shift()
}
function undo(){
 if(view!=='play'||action?.end||!s.history.length)return
 cancel();Object.assign(s,s.history.pop());data.sessions[slot]=s;save();updateBoard('Pop undone');draw(performance.now(),true)
}
function pop(id,keyboard){
 const g=B.group(s.board,id)
 if(!g||g.length<2){hint('Find a matching neighbor.');pressed=-1;return}
 const n=g.length,k=g[0].k,charge=Math.min(2,g[0].merges)
 const d=B.cue(s.board,id,performance.now(),.046,Math.min(.37,.04+.017*n),.188)
 if(mode==='unwind')B.refill(d)
 d.keyboard=keyboard;d.soundPlayed=false;d.landed=false
 action=d;hover=pressed=-1
 remember()
 s.board=d.next;s.taps++;s.total+=n
 s.score+=n*n*10*(charge+1)
 s.turnMax=n
 if(n>s.best){s.best=n;s.color=k}
 if(spec&&spec.target===k)s.targetBest=Math.max(s.targetBest,n)
 const join=d.merges.sort((a,b)=>b.ids.size-a.ids.size)[0]
 d.join=join?.ids.size||0
 if(charge&&n>(s.built||0)){s.built=n;s.builtKind=k}
 s.bestJoin=Math.max(s.bestJoin,d.join)
 const multiplier=join?Math.min(3,1+d.next.find(e=>join.ids.has(e.id)).merges):1
 d.hint=d.join?count(join.k,d.join)+' joined · '+multiplier+'× points!':charge?(charge+1)+'× pop · '+count(k,n):n>=10?count(k,n)+' in one pop!':''
 if(spec&&k===spec.target&&s.targetBest<spec.goal)d.hint=normalHint()
 if(spec&&(s.targetBest>=spec.goal||(join?.k===spec.target&&d.join>=spec.goal)))d.hint=normalHint()
 if(mode==='journey'&&level===0&&s.taps===1&&d.join===17)d.hint=normalHint()
 if(mode==='unwind')data.unwindBest=Math.max(data.unwindBest,s.best)
 if(mode==='journey')data.last=level
 if(d.end)d.outcome=recordWin()
 save()
 $('#undo').disabled=d.end
 $('#restart').disabled=d.end
 draw(performance.now(),true)
}
function transition(d,now){
 const u=opts.still?3:Math.max(0,(now-d.start)/1000)
 if(!d.soundPlayed&&u>=d.press){
  A.pop(d.popped.length,d.span,d.center.k,d.center.merges);d.soundPlayed=true
 }
 if(!d.landed&&u>=d.land){
  d.landed=true
  if(!d.end){
   A.land(d.join)
   if(traveling()&&!opts.still&&(d.join||d.popped.length>=10))$('.buddy')?.animate?.(
    [{translate:'0 0'},{translate:'0 -6px',offset:.36},{translate:'0 0'}],{duration:350,easing:'ease-out'})
  }
  if(d.end&&d.next.length)hint('Last singles are on us!')
  if(!d.end){
   updateBoard(d.hint)
   if(d.keyboard){const next=$('#hits button');if(next)next.focus({preventScroll:true})}
  }
 }
 if(d.end&&u>d.land+(d.next.length?.52:.29)){
  complete(d.outcome);return
 }
 if(!d.end&&u>d.land+.42){action=null;B.paint(boardEl,s.board,null,0,now/1000,-1,opts.still);return}
 B.paint(boardEl,d.old,d,u,now/1000,-1,opts.still)
}
function draw(now,forced=false){
 if(!boardEl)return
 if(action){transition(action,now);return}
 if(lastLive&&now-liveTime>2550){$('#hint').textContent=normalHint();lastLive=''}
 if(!forced&&(opts.still||!s.board.some(e=>e.merges)))return
 let d=pressed>=0&&!opts.still?B.cue(s.board,pressed,0,.25):null
 B.paint(boardEl,s.board,d,.14,now/1000,hover,opts.still)
}
// Commit the last tap immediately. The animation only controls when the result appears.
function recordWin(){
 const daily=mode==='daily',won=s.targetBest>=spec.goal
 const old=daily?data.records[data.day]:data.scores[level]
 const record={pearl:won||!!old?.pearl,best:Math.max(old?.best||0,s.best),fewest:Math.min(old?.fewest||100,s.taps),score:Math.max(s.score,old?.score||0)}
 delete data.sessions[slot]
 if(daily)data.records[data.day]=record
 else{data.scores[level]=record;data.last=Math.min(59,maxLevel())}
 return {old,record,won,daily,discovery:!old&&!daily&&(level+1)%4===0}
}
function complete({old,record,won,daily,discovery}){
 const last=level===59&&!daily,endWorld=!daily&&(level+1)%12===0
 const id=Math.floor(level/4),full=maxLevel()===60
 const allGold=!daily&&won&&!old?.pearl&&pearls()===60
 place('result',world);A.win(discovery||allGold)
 const headline=last?'Journey complete!':allGold?'All 60 pearls!':endWorld?worlds[world]+' complete!':discovery?'Meet '+F[id].name:daily?'Daily Pop complete!':'Level complete!'
 const line=daily?'Daily Pop · '+dayString(data.day):worlds[world]+' · Level '+(level+1)
 const built=s.built>0
 const highlight=built?'You grew this pop':'Biggest pop'
 const reward=discovery?friend(id)+(endWorld?'<strong class="meet">Meet '+F[id].name+'</strong>':'')+'<p class="blurb">'+F[id].fact+'</p>':'<div class="popResult"><canvas id="prizePop" width="100" height="100"></canvas><div><p class="tiny">'+highlight+'</p><h2 class="topPop">'+count(built?s.builtKind:s.color,built?s.built:s.best)+'</h2></div></div>'
 const text=won?'<span class="goalwon">'+badge+(allGold||last&&pearls()===60?'All 60 pearls collected!':old?.pearl?'Pearl collected':'You earned a pearl!')+'</span>':'<span class="tiny">'+(record.pearl?'Pearl saved on a previous play':'Pearl goal · '+count(spec.target,spec.goal)+' at once')+'</span>'
 const best=last?'':endWorld?'<span>'+worldSummary(world).gold+'/12 pearls · '+worldSummary(world).par+'/12 at par</span>':discovery?'<span>Biggest pop · '+count(s.color,s.best)+'</span>':built&&s.built<s.best?'<span class="tiny">Biggest pop · '+count(s.color,s.best)+'</span>':''
 const next=daily?'Play again':full?'View logbook':endWorld?'Visit '+worlds[world+1]:'Next level'
 const more=4-(level+1)%4
 const detail=last?'5 worlds · 15 friends · '+countLabel(pearls(),'pearl'):daily?'Today’s best · '+record.best+' in one pop':discovery?'':old?(s.taps<=spec.par?'Par reached!':'Personal best · '+record.fewest+' taps'):more+' more '+(more===1?'level':'levels')+' to meet a friend'
 main.innerHTML=tools('result')+'<section class="panel result'+(endWorld?' milestone':'')+'">'+title(line,headline)+'<div class="reward">'+reward+'</div><div class="stats">'+best+text+
  '<span>'+s.taps+' taps · Par '+spec.par+' · '+s.score.toLocaleString()+' pts</span>'+
  (detail?'<span class="tiny">'+detail+'</span>':'')+
  '</div>'+cta('proceed',next)+'<div class="row">'+(daily?soft('copy','Copy result'):soft('again','Replay'))+soft('map','Journey','map')+'</div></section>'
 if(!discovery)B.medalIcon($('#prizePop'),built?s.builtKind:s.color)
 prizeStart=performance.now()
 drawFriends(0)
}
function copy(){
 const share='Popeka! · Daily Pop · '+data.day+String.fromCharCode(10)+'Biggest pop: '+count(s.color,s.best)+' · '+s.taps+' taps · '+s.score+' pts'+(s.targetBest>=spec.goal?' · Pearl earned!':'')
 const manual=()=>{showDialog('Your result','<p style="user-select:text;-webkit-user-select:text">'+share+'</p>'+cta('dismiss','Done'))}
 try{navigator.clipboard.writeText(share).then(()=>toast('Result copied.')).catch(manual)}catch(_){manual()}
}
function adventure(){if(finished())journal();else play('journey',currentLevel())}
function restart(){
 if(!s.taps){play(mode,level,true);return}
 showDialog('Start over?',(mode==='unwind'?'<p>Start a new stream of bubbles?</p>':'<p>Replay this board from the beginning?</p>')+cta('confirm','Start over'))
}
function drawFriends(t){
 for(const c of $$('[data-friend]')){
  let ctx=c.getContext('2d'),i=+c.dataset.friend,w=c.width
  ctx.clearRect(0,0,w,w)
  const x=performance.now()-prizeStart
  const size=view==='result'&&!opts.still&&x<550?.12+.88*Math.min(1,x/410)+Math.sin(Math.min(1,x/550)*Math.PI)*.14:1
  drawFriend(ctx,i,w/2,w/2,w*.93*size,opts.still?0:t)
 }
}
const actions={
 home,home2:home,play:adventure,daily:()=>play('daily'),unwind:()=>play('unwind'),undo,restart,settings,volume:mute,help,rules:help,copy,
 map:()=>worldPicker(view==='title'?sceneFor(Math.min(data.last,59)):world,'map'),
 friends:()=>worldPicker(view==='title'?Math.floor(Math.max(0,found()-1)/3):world,'friends'),
 journal,challenge,prev:()=>worldPicker(world-1,view),nextWorld:()=>worldPicker(world+1,view),
 close:()=>modal.close(),dismiss:()=>modal.close(),showHelp:help,
 theme:()=>{data.unwindWorld=(world+1)%5;play('unwind')},
 again:()=>play(mode,level,true),confirm:()=>play(mode,level,true),
 proceed:()=>mode==='daily'?play('daily',0,true):maxLevel()===60?journal():play('journey',level+1)
}
document.addEventListener('click',event=>{
 const b=event.target.closest('button')
 if(!b||b.disabled||b.dataset.cell!==undefined)return
 const {key:k,pal,level:i,choose,worldIndex}=b.dataset
 if(k){opts[k]=!opts[k];b.setAttribute('aria-checked',opts[k]);setPrefs();A.ui();return}
 if(b.id!=='volume')A.ui()
 if(choose!==undefined&&+choose<found()){
  data.buddy=+choose===data.buddy?-1:+choose
  save();worldPicker(world,'friends')
 }
 else if(worldIndex!==undefined)worldPicker(+worldIndex,'map')
 else if(pal!==undefined)showFriend(+pal)
 else if(i!==undefined)play('journey',+i)
 else if(actions[b.id])actions[b.id]()
})
modal.addEventListener('click',e=>{
 if(e.target!==modal)return
 const r=modal.getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()
})
document.addEventListener('keydown',e=>{
 if(dialogOpen()||e.altKey||e.metaKey||e.ctrlKey)return
 if(e.key==='Escape'&&view!=='title'){home();return}
 if(view==='play'){
  if(e.key.toLowerCase()==='z'){undo();return}
  const dir={ArrowLeft:-1,ArrowRight:1,ArrowDown:6,ArrowUp:-6}[e.key]
  if(dir){
   e.preventDefault();const cell=e.target.dataset.cell
   if(cell===undefined){$('#hits button')?.focus({preventScroll:true});return}
   let best=null,dist=100
   for(let b of $$('#hits button')){
    let other=+b.dataset.cell,dx=other%6-cell%6,dy=Math.floor(other/6)-Math.floor(cell/6)
    let side=Math.abs(dir)===6,offset=side?dy:dx
    if(dir*offset<=0)continue
    let score=Math.abs(offset)+Math.abs(side?dx:dy)*6
    if(score<dist){best=b;dist=score}
   }
   best?.focus({preventScroll:true})
  }
 }
})
const sky=$('#drift'),particles=Array.from({length:33},()=>[Math.random(),Math.random(),Math.random(),Math.random()])
let plinks=[]
function resize(){
 const r=Math.min(1.5,devicePixelRatio||1)
 sky.width=Math.round(innerWidth*r);sky.height=Math.round(innerHeight*r)
 sky.getContext('2d').setTransform(r,0,0,r,0,0)
 drift(0)
}
function drift(t){
 const c=sky.getContext('2d'),w=innerWidth,h=innerHeight
 c.clearRect(0,0,w,h)
 if(opts.still)return
 let age=t-prizeStart/1000
 if(view==='result'&&age>=0&&age<2.25){
  c.save()
  for(let i=0;i<90;i++){
   const phase=age-(i%5)*.035
   if(phase<0)continue
   const side=i%2?1:-1,rx=Math.sin(1.34*i),ry=Math.cos(i*.24)
   const x=w/2+side*(Math.min(207,.4*w)+phase*(140*rx+21))
   const y=h*.62-h*phase*(.71+.42*ry)+phase*phase*h*.46
   c.save();c.translate(x,y);c.rotate(6*phase+rx);c.globalAlpha=Math.min(1,(2.25-age)*2)
   c.fillStyle=['#ffef97','#ffaec2','#93ffef','#ffcf40','#e4b1ff'][i%5]
   c.beginPath();c.ellipse(0,0,3.5,6.8,0,0,Math.PI*2);c.fill();c.restore()
  }
  c.restore()
 }
 const twinkle=world>0
 for(let [x,y,a,b] of particles){
  let xx=x*w+12*Math.sin(t*.65+b*10),yy=(1-((1-y+t*(.012+.024*a))%1))*(h+66)-33
  const r=(2+13*a*a)*Math.min(1,w/640)
  c.globalAlpha=.55+.29*Math.sin(2*t+20*b)
  if(twinkle){
   let f=r*1.35,g=c.createRadialGradient(xx,yy,0,xx,yy,f)
   g.addColorStop(0,world===1?'#ffffa1':'#ffffffee');g.addColorStop(.26,'#fff4b277');g.addColorStop(1,'#ffd8bb00');c.fillStyle=g;c.fillRect(xx-f,yy-f,f*2,f*2)
  }else{
   c.beginPath();c.arc(xx,yy,r,0,Math.PI*2);c.fillStyle='#84f7ff19';c.fill();c.lineWidth=1.1;c.strokeStyle='#c6ffff83';c.stroke()
   c.beginPath();c.ellipse(xx-r*.38,yy-r*.63,r*.28,r*.125,-.62,0,Math.PI*2);c.fillStyle='#ffffffca';c.fill()
  }
 }
 c.globalAlpha=1
 plinks=plinks.filter(p=>t-p.t<.55)
 for(const p of plinks){
  let k=(t-p.t)/.55
  for(let i=0;i<11;i++){
   let dx=Math.sin(i*6.28/11),dy=Math.cos(i*6.28/11),r=(14+Math.sqrt(Math.max(0,k))*59)
   c.beginPath();c.arc(p.x+dx*r,p.y+dy*r+k*k*16,Math.max(0,4*(1-k)),0,Math.PI*2);c.fillStyle=i%2?'#aaffff':'#fff1a9';c.fill()
  }
 }
}
window.addEventListener('pointerdown',e=>{
 if(e.target.closest('button')||view!=='title'||dialogOpen()||opts.still)return
 A.pop(2,.05,'B',0);plinks.push({x:e.clientX,y:e.clientY,t:performance.now()/1000})
})
window.addEventListener('resize',resize)
function syncTabs(){
 const change=progress.sync()
 if(!change)return
 const settingsOpen=dialogOpen()&&!!modal.querySelector('.prefs')
 if(view==='play'&&change.sessionChanged(slot)){
  home()
  toast('Your board changed in another tab. Progress saved.')
 }else if(view==='play'&&!action?.end){
  // Keep live animation objects connected to the newly read save.
  data.sessions[slot]=s
 }else if(view==='title')home()
 else if(view==='friends'||view==='map')worldPicker(world,view)
 else if(view==='journal')journal()
 setPrefs(false)
 if(settingsOpen)settings()
}
window.addEventListener('storage',e=>{if(e.key===progress.key)syncTabs()})
window.addEventListener('pageshow',syncTabs)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncTabs()})

function tick(now){
 requestAnimationFrame(tick)
 if(document.hidden)return
 if(!action&&now-frameTime<(opts.still?150:33))return
 frameTime=now
 if(!opts.still){drift(now/1000);if(view==='friends'||view==='result'||dialogOpen()||view==='play'&&traveling())drawFriends(now/1000)}
 if(view==='play'&&!dialogOpen())draw(now)
}
resize();home();requestAnimationFrame(tick)
})()
