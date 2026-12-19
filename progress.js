/* The save format is shared with the original Tide Pool playtest. */
window.PopekaProgress = (() => {
 'use strict'
 const key='popeka.tides.v1'
 const defaults={music:true,sfx:true,haptics:true,still:matchMedia('(prefers-reduced-motion: reduce)').matches}
 const prefs={...defaults}
 const data={scores:{},sessions:{},records:{},last:0,prefs,day:'',unwindWorld:0,buddy:-1,unwindBest:0}
 let stored=null,available=true
 function importSave(text){
  if(!text)return false
  let src
  try{src=JSON.parse(text)}catch{return false}
  if(!src?.scores||!src.sessions||typeof src.scores!=='object'||typeof src.sessions!=='object')return false
  for(const k of Object.keys(defaults))prefs[k]=typeof src.prefs?.[k]==='boolean'?src.prefs[k]:defaults[k]
  data.scores=src.scores
  data.sessions=src.sessions
  data.records=src.records&&typeof src.records==='object'?src.records:{}
  data.previous=Array.isArray(src.previous)&&src.previous.some(Boolean)?src.previous.map(Boolean):[true,true]
  data.last=Number.isInteger(src.last)&&src.last>=0&&src.last<60?src.last:0
  data.day=typeof src.day==='string'?src.day:''
  data.unwindWorld=Number.isInteger(src.unwindWorld)&&src.unwindWorld>=0&&src.unwindWorld<5?src.unwindWorld:0
  data.buddy=Number.isInteger(src.buddy)&&src.buddy>=0&&src.buddy<15?src.buddy:-1
  data.unwindBest=Math.max(+src.unwindBest||0,+src.sessions.unwind?.best||0)
  stored=text
  return true
 }
 try{importSave(localStorage.getItem(key))}catch{available=false}
 function write(){
  const text=JSON.stringify(data)
  try{
   if(available&&text!==stored)localStorage.setItem(key,text)
   stored=text
   return available
  }catch{available=false;return false}
 }
 // Read the latest revision even when several storage events were queued in the background.
 function sync(){
  if(!available)return false
  let text
  try{text=localStorage.getItem(key)}catch{available=false;return false}
  if(!text||text===stored)return false
  const before={...data}
  if(!importSave(text))return false
  return {sessionChanged:id=>JSON.stringify(before.sessions[id])!==JSON.stringify(data.sessions[id])}
 }
 return {key,data,write,sync,get available(){return available}}
})()
