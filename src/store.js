import {useState,useEffect,useCallback} from 'react';
import {DEFAULT_REMINDERS} from './data.js';
const KEY='kidzy.v1';
const today=()=>new Date().toISOString().slice(0,10);
export const initial={v:1,kids:[],active:null,vacc:{},growth:{},reminders:DEFAULT_REMINDERS,done:{},stars:0,streak:{last:null,n:0},plays:0,screen:{},miles:{},memories:[],updatedAt:0};
function load(){try{return {...initial,...JSON.parse(localStorage.getItem(KEY)||'{}')};}catch{return initial;}}
let listeners=new Set(); let cache=load();
export const sync={push:null};
export const getState=()=>cache; // سيتم ربطه بالخادم لاحقا
function commit(next){cache={...next,updatedAt:Date.now()};try{localStorage.setItem(KEY,JSON.stringify(cache));}catch{}listeners.forEach(l=>l(cache));if(sync.push)sync.push(cache);}
export function replaceAll(s){commit(s);}
export function useStore(){
  const [s,set]=useState(cache);
  useEffect(()=>{listeners.add(set);return()=>listeners.delete(set);},[]);
  const up=useCallback(fn=>commit(fn(cache)),[]);
  return [s,up];
}
export const kid=s=>s.kids.find(k=>k.id===s.active)||s.kids[0];
export function addPlay(s,stars=1,minutes=1){
  const t=today();const k=kid(s);
  let streak={...s.streak};
  if(streak.last!==t){const y=new Date(Date.now()-864e5).toISOString().slice(0,10);streak={last:t,n:streak.last===y?streak.n+1:1};}
  const scr={...s.screen};const id=k?k.id:'x';scr[id]={...(scr[id]||{}),[t]:((scr[id]||{})[t]||0)+minutes};
  return {...s,stars:s.stars+stars,plays:s.plays+1,streak,screen:scr};
}
export const screenToday=(s)=>{const k=kid(s);return k?((s.screen[k.id]||{})[today()]||0):0;};
export {today};
