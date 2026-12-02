import React,{useState,useEffect,useMemo,useRef} from 'react';
import Char from './Char.jsx';
import Ill from './icons/Ill.jsx';
import {ANIMALS,LETTERS,LETTER_WORDS,COLORS} from './data.js';
export function say(t){try{const u=new SpeechSynthesisUtterance(t);u.lang='ar-EG';u.rate=.85;u.pitch=1.2;speechSynthesis.cancel();speechSynthesis.speak(u);}catch{}}
const shuffle=a=>[...a].sort(()=>Math.random()-.5);
const pick=(a,n)=>shuffle(a).slice(0,n);
function Burst({k}){return <div key={k} className="burst">{['star','sparkle','star','sparkle','star'].map((c,i)=><span key={i} style={{'--i':i}}><Ill n={c} size={34}/></span>)}</div>}

// 6-12 شهر: فقاعات
export function Bubbles({onWin}){
  const [b,setB]=useState(()=>Array.from({length:8},(_,i)=>({id:i,x:10+(i*11)%80,c:COLORS[i%7].c,pop:false})));
  const [n,setN]=useState(0);
  const pop=id=>{setB(b=>b.map(x=>x.id===id?{...x,pop:true}:x));setN(n=>n+1);say('بوب');if(n+1>=8)onWin&&onWin();};
  return <div className="g-bubbles">{b.map(x=>!x.pop&&<button key={x.id} aria-label="فقاعة" className="bubble" style={{left:x.x+'%',background:x.c,animationDelay:x.id*.4+'s'}} onClick={()=>pop(x.id)}/>)}<p className="g-hint">دوسي على الفقاعات {n}/8</p></div>;
}
// أصوات الحيوانات
export function AnimalSounds({onWin}){
  const [a,setA]=useState(null);const [c,setC]=useState(0);
  const tap=x=>{setA(x);say(x.n+'، '+x.s);setC(v=>{if(v+1===6)onWin&&onWin();return v+1;});};
  return <div><div className="g-grid">{ANIMALS.map(x=><button key={x.n} className={'g-card '+(a===x?'pulse':'')} onClick={()=>tap(x)}><span className="big-e"><Char c={x.c} size={76}/></span><b>{x.n}</b></button>)}</div>{a&&<div className="g-say"><Char c={a.c} size={56}/> {a.s}</div>}</div>;
}
// حروف
export function Letters({onWin}){
  const [i,setI]=useState(0);const [ok,setOk]=useState(0);
  const L=LETTERS[i];const w=LETTER_WORDS[L]||['',''];
  const opts=useMemo(()=>shuffle([L,...pick(LETTERS.filter(x=>x!==L),2)]),[i]);
  const [fb,setFb]=useState(null);
  const ans=x=>{if(x===L){setFb('ok');say('برافو');setOk(v=>v+1);setTimeout(()=>{setFb(null);if(ok+1>=5){onWin&&onWin();setOk(0);}setI(Math.floor(Math.random()*LETTERS.length));},700);}else{setFb('no');say('جربي تاني');setTimeout(()=>setFb(null),500);}};
  return <div className="g-center"><button className="g-big" onClick={()=>say(w[1])}><span className="g-word"><b>؟</b>{w[1].slice(1)}</span><small>اضغطي تسمعي الاسم</small></button><p>إيه الحرف اللي بيبدأ بيه الاسم؟ ({ok}/5)</p><div className="g-row">{opts.map(x=><button key={x} className={'g-letter '+(fb==='no'?'shake':'')} onClick={()=>ans(x)}>{x}</button>)}</div>{fb==='ok'&&<Burst k={Math.random()}/>}</div>;
}
// أرقام وعد
export function Counting({onWin}){
  const [n,setN]=useState(()=>1+Math.floor(Math.random()*8));const [ok,setOk]=useState(0);const [e]=useState(()=>pick(['apple','star','chick','balloon','berry'],1)[0]);const [fb,setFb]=useState(null);
  const opts=useMemo(()=>shuffle([...new Set([n,Math.max(1,n-1),n+1])]),[n]);
  const ans=x=>{if(x===n){setFb('ok');say('عدد '+n);setOk(v=>v+1);setTimeout(()=>{setFb(null);if(ok+1>=5){onWin&&onWin();setOk(0);}setN(1+Math.floor(Math.random()*8));},700);}else{say('عدّي تاني');setFb('no');setTimeout(()=>setFb(null),500);}};
  return <div className="g-center"><div className="g-count">{Array.from({length:n},(_,i)=><span key={i} style={{animationDelay:i*.08+'s'}}><Ill n={e} size={46}/></span>)}</div><p>كام واحدة؟ ({ok}/5)</p><div className="g-row">{opts.map(x=><button key={x} className={'g-letter '+(fb==='no'?'shake':'')} onClick={()=>ans(x)}>{x}</button>)}</div>{fb==='ok'&&<Burst k={Math.random()}/>}</div>;
}
// ألوان
export function Colors({onWin}){
  const [t,setT]=useState(()=>pick(COLORS,1)[0]);const [ok,setOk]=useState(0);const [fb,setFb]=useState(null);
  const opts=useMemo(()=>shuffle([t,...pick(COLORS.filter(c=>c.n!==t.n),2)]),[t]);
  const ans=c=>{if(c.n===t.n){setFb('ok');say('برافو، '+t.n);setOk(v=>v+1);setTimeout(()=>{setFb(null);if(ok+1>=5){onWin&&onWin();setOk(0);}setT(pick(COLORS,1)[0]);},700);}else{say('جربي تاني');setFb('no');setTimeout(()=>setFb(null),500);}};
  return <div className="g-center"><h2 className="g-title">فين اللون ال<b style={{color:t.c}}>{t.n}</b>؟</h2><div className="g-row">{opts.map(c=><button key={c.n} aria-label={c.n} className={'g-dot '+(fb==='no'?'shake':'')} style={{background:c.c}} onClick={()=>ans(c)}/>)}</div><p>({ok}/5)</p>{fb==='ok'&&<Burst k={Math.random()}/>}</div>;
}
// أشكال
const SHAPES=[{n:'دايرة',s:<circle cx="50" cy="50" r="40"/>},{n:'مربع',s:<rect x="12" y="12" width="76" height="76" rx="6"/>},{n:'مثلث',s:<polygon points="50,8 92,88 8,88"/>},{n:'نجمة',s:<polygon points="50,6 62,38 96,38 68,58 78,92 50,72 22,92 32,58 4,38 38,38"/>},{n:'قلب',s:<path d="M50 88 C10 56 6 28 28 20 C40 16 48 24 50 30 C52 24 60 16 72 20 C94 28 90 56 50 88Z"/>}];
export function Shapes({onWin}){
  const [t,setT]=useState(()=>pick(SHAPES,1)[0]);const [ok,setOk]=useState(0);const [fb,setFb]=useState(null);
  const opts=useMemo(()=>shuffle([t,...pick(SHAPES.filter(c=>c.n!==t.n),2)]),[t]);
  const ans=c=>{if(c.n===t.n){setFb('ok');say('برافو، '+t.n);setOk(v=>v+1);setTimeout(()=>{setFb(null);if(ok+1>=5){onWin&&onWin();setOk(0);}setT(pick(SHAPES,1)[0]);},700);}else{say('جربي تاني');setFb('no');setTimeout(()=>setFb(null),500);}};
  return <div className="g-center"><h2 className="g-title">فين ال{t.n}؟</h2><div className="g-row">{opts.map(c=><button key={c.n} aria-label={c.n} className={'g-shape '+(fb==='no'?'shake':'')} onClick={()=>ans(c)}><svg viewBox="0 0 100 100" fill="var(--c1)">{c.s}</svg></button>)}</div><p>({ok}/5)</p>{fb==='ok'&&<Burst k={Math.random()}/>}</div>;
}
// ذاكرة
export function Memory({onWin}){
  const [cards,setCards]=useState(()=>shuffle([...pick(ANIMALS,6),...[]]).flatMap((a,i)=>[{id:i*2,c:a.c,k:i},{id:i*2+1,c:a.c,k:i}]).sort(()=>Math.random()-.5));
  const [open,setOpen]=useState([]);const [found,setFound]=useState([]);
  const flip=c=>{if(open.length>=2||open.includes(c.id)||found.includes(c.k))return;const o=[...open,c.id];setOpen(o);if(o.length===2){const [x,y]=o.map(id=>cards.find(z=>z.id===id));if(x.k===y.k){setTimeout(()=>{setFound(f=>{const nf=[...f,x.k];if(nf.length===6)onWin&&onWin();return nf;});setOpen([]);say('برافو');},500);}else setTimeout(()=>setOpen([]),800);}};
  return <div><div className="g-mem">{cards.map(c=>{const up=open.includes(c.id)||found.includes(c.k);return <button key={c.id} className={'mem '+(up?'up':'')} onClick={()=>flip(c)}><span>{up?<Char c={c.c} size={52}/>:<Ill n="sparkle" size={30}/>}</span></button>;})}</div><p className="g-hint">لاقي كل زوج ({found.length}/6)</p></div>;
}
// ترتيب بالحجم (سحب بسيط: دوس بالترتيب من الأصغر)
export function SizeOrder({onWin}){
  const [items,setItems]=useState(()=>shuffle([1,2,3,4]));const [next,setNext]=useState(1);
  const tap=n=>{if(n===next){say('برافو');setItems(i=>i.filter(x=>x!==n));setNext(next+1);if(next===4)onWin&&onWin();}else say('الأصغر الأول');};
  return <div className="g-center"><h2 className="g-title">دوسي من الأصغر للأكبر</h2><div className="g-row end">{items.map(n=><button key={n} className="g-ball" style={{width:30+n*22,height:30+n*22}} onClick={()=>tap(n)}><Ill n="ball" size={30+n*22}/></button>)}</div>{items.length===0&&<><Burst k={1}/><button className="btn" onClick={()=>{setItems(shuffle([1,2,3,4]));setNext(1);}}>مرة تانية</button></>}</div>;
}
export const GAMES=[
 {id:'bubbles',t:'فقاقيع',e:'bubbles',min:6,max:18,C:Bubbles},
 {id:'animals',t:'أصوات الحيوانات',e:'animals',min:6,max:36,C:AnimalSounds},
 {id:'colors',t:'الألوان',e:'colors',min:12,max:48,C:Colors},
 {id:'shapes',t:'الأشكال',e:'shapes',min:18,max:60,C:Shapes},
 {id:'size',t:'رتبي بالحجم',e:'size',min:18,max:60,C:SizeOrder},
 {id:'count',t:'عدّ معايا',e:'count',min:24,max:72,C:Counting},
 {id:'letters',t:'حروف عربي',e:'letters',min:30,max:72,C:Letters},
 {id:'memory',t:'لعبة الذاكرة',e:'memory',min:30,max:72,C:Memory},
];
