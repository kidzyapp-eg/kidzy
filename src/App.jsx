import React,{useState,useMemo,useEffect} from 'react';
import {useStore,kid,addPlay,screenToday,today} from './store.js';
import {VACCINES,CHARACTERS,FOODS,QA,MILESTONES,FACTS,ALLERGY_NOTE,ageMonths,ageText} from './data.js';
import {loginGoogle,logout,useUser} from './firebase.js';
import {GAMES,say} from './games.jsx';
import Char from './Char.jsx';
import Ic from './icons/Ic.jsx';
import Ill from './icons/Ill.jsx';
import Landing from './Landing.jsx';
import {confetti} from './fx.js';

const LIMIT=20;
const charOf=k=>CHARACTERS.find(c=>c.id===(k&&k.char))||CHARACTERS[0];
const fmt=d=>new Date(d).toLocaleDateString('ar-EG',{day:'numeric',month:'short',year:'numeric'});
function addMonths(dob,m){const d=new Date(dob);d.setMonth(d.getMonth()+m);return d;}

const NAV=[['home','home','الرئيسية'],['games','game','ألعاب'],['health','heart','صحة'],['food','food','أكل'],['more','grid','المزيد']];
const TITLES={home:'الرئيسية',games:'ألعاب',health:'صحة الطفل',food:'أكل صحي',more:'المزيد'};

export default function App(){
  const [s,up]=useStore();
  const k=kid(s);
  const [tab,setTab]=useState('home');
  const [sub,setSub]=useState(null);
  useEffect(()=>{document.documentElement.dataset.theme=k?k.gender:'girl';},[k&&k.gender]);
  const [started,setStarted]=useState(()=>sessionStorage.getItem('kidzy.go')==='1');
  if(!k)return started?<Onboard up={up}/>:<Landing onStart={()=>{sessionStorage.setItem('kidzy.go','1');setStarted(true);window.scrollTo(0,0);}}/>;
  const go=(t,x=null)=>{setTab(t);setSub(x);window.scrollTo(0,0);};
  const c=charOf(k);
  return (<div className="shell">
    <aside className="side">
      <div className="brand"><Char c={CHARACTERS[0]} size={42}/><span>كيدزي</span></div>
      {NAV.map(([id,ic,t])=><button key={id} className={'nv '+(tab===id?'on':'')} onClick={()=>go(id)}><Ic n={ic}/>{t}</button>)}
      <button className="kidcard" onClick={()=>go('more','kids')}><div className="av"><Char c={c} size={40}/></div><div><b>{k.name}</b><small>{ageText(k.dob)}</small></div><Ic n="ch" cls="ch"/></button>
    </aside>
    <div className="main">
      <header className="topbar" data-title={TITLES[tab]}>
        <button className="who" onClick={()=>go('more','kids')}><span className="av"><Char c={c} size={36}/></span><span><b>{k.name}</b><small>{ageText(k.dob)}</small></span></button>
        <span className="chip fire"><Ic n="flame"/>{s.streak.n||0}</span><span className="chip star"><Ic n="star"/><Count n={s.stars}/></span>
      </header>
      <main key={tab+sub} className="page enter">
        {tab==='home'&&<Home s={s} k={k} go={go}/>}
        {tab==='games'&&<Games s={s} k={k} up={up} sub={sub}/>}
        {tab==='health'&&<Health s={s} k={k} up={up} sub={sub} go={go}/>}
        {tab==='food'&&<Food k={k}/>}
        {tab==='more'&&<More s={s} k={k} up={up} sub={sub} go={go}/>}
      </main>
    </div>
    <nav className="nav">{NAV.map(([id,ic,t])=><button key={id} className={tab===id?'on':''} onClick={()=>go(id)}><Ic n={ic}/><small>{t}</small></button>)}</nav></div>);
}

function Count({n}){const [v,setV]=useState(n);useEffect(()=>{let f,st=performance.now(),from=v;const to=n;if(from===to)return;const d=700;const tick=t=>{const p=Math.min(1,(t-st)/d);setV(Math.round(from+(to-from)*(1-Math.pow(1-p,3))));if(p<1)f=requestAnimationFrame(tick);};f=requestAnimationFrame(tick);return()=>cancelAnimationFrame(f);},[n]);return <>{v}</>;}
function Head({title,back,right,sub}){return <div className="head">{back&&<button className="back" onClick={back} aria-label="رجوع"><Ic n="ch"/></button>}<h1>{title}{sub&&<span className="sub">{sub}</span>}</h1>{right}</div>;}

/* ---------- onboarding ---------- */
function Onboard({up}){
  const [step,setStep]=useState(0);
  const [f,setF]=useState({name:'',dob:'',gender:'',char:'bear'});
  const ok=[f.name.trim().length>0,f.dob&&new Date(f.dob)<=new Date()&&ageMonths(f.dob)<=72,!!f.gender,true][step];
  const set=o=>setF(x=>({...x,...o}));
  document.documentElement.dataset.theme=f.gender||'girl';
  const finish=()=>up(s=>{const id='k'+Date.now();return {...s,kids:[...s.kids,{id,name:f.name.trim(),dob:f.dob,gender:f.gender,char:f.char}],active:id};});
  const c=CHARACTERS.find(x=>x.id===f.char);
  return (<div className="onb">
   <section className="onb-art"><div className="big"><Char c={c} size={260}/></div><h2>كيدزي</h2><p>رفيق الأم والأب من 6 شهور لـ 5 سنين: تطعيمات، نمو، ألعاب تعليمية وأكل صحي.</p><ul><li><Ill n="vaccine" size={30}/>متابعة التطعيمات</li><li><Ill n="growth" size={30}/>الوزن والطول</li><li><Ill n="game" size={30}/>ألعاب تعليمية</li><li><Ill n="lunch" size={30}/>أفكار أكل</li></ul></section>
   <div className="onb-main"><div className="onb-card enter" key={step}>
    <div className="dots">{[0,1,2,3].map(i=><i key={i} className={i<=step?'on':''}/>)}</div>
    <div className="onb-char"><Char c={c} size={130}/></div>
    {step===0&&<><h1>أهلا بيكي في كيدزي</h1><p>اسم طفلك إيه؟</p><input className="inp" placeholder="اسم الطفل" value={f.name} onChange={e=>set({name:e.target.value})} autoFocus/></>}
    {step===1&&<><h1>إمتى اتولد {f.name}؟</h1><p>عشان نظبط التطعيمات والألعاب على سنه</p><input className="inp" type="date" max={today()} value={f.dob} onChange={e=>set({dob:e.target.value})}/>{f.dob&&ageMonths(f.dob)>72&&<small className="err">التطبيق مناسب لحد 5 سنين</small>}</>}
    {step===2&&<><h1>{f.name} ولد ولا بنت؟</h1><p>ده بيحدد ألوان التطبيق</p><div className="gender"><button className={f.gender==='girl'?'on pink':'pink'} onClick={()=>set({gender:'girl'})}>{<Char c={CHARACTERS[2]} size={64}/>}<b>بنت</b></button><button className={f.gender==='boy'?'on blue':'blue'} onClick={()=>set({gender:'boy'})}>{<Char c={CHARACTERS[0]} size={64}/>}<b>ولد</b></button></div></>}
    {step===3&&<><h1>اختاري رفيق {f.name}</h1><div className="chars">{CHARACTERS.map(x=><button key={x.id} className={f.char===x.id?'on':''} onClick={()=>{set({char:x.id});say(x.name);}}><Char c={x} size={64}/><small>{x.name}</small></button>)}</div></>}
    <div className="onb-actions">{step>0&&<button className="btn ghost" onClick={()=>setStep(step-1)}>رجوع</button>}<button className="btn" disabled={!ok} onClick={()=>step<3?setStep(step+1):finish()}>{step<3?'التالي':'يلا نبدأ'}</button></div>
   </div></div></div>);
}

/* ---------- home ---------- */
function Home({s,k,go}){
  const c=charOf(k);const m=ageMonths(k.dob);
  const next=useMemo(()=>{const done=s.vacc[k.id]||{};for(let i=0;i<VACCINES.length;i++){if(!done[i]){const d=addMonths(k.dob,VACCINES[i].m);return {v:VACCINES[i],d,i};}}return null;},[s,k]);
  const days=next?Math.ceil((next.d-new Date())/864e5):null;
  const scr=screenToday(s);const lim=m=>m<24?0:LIMIT;
  const lastG=(s.growth[k.id]||[]).slice(-1)[0];
  const fact=FACTS[new Date().getDate()%FACTS.length];
  const hour=new Date().getHours();
  const lastW=(s.growth[k.id]||[]).filter(r=>r.w).sort((a,b)=>a.date.localeCompare(b.date));
  const col='var(--c1)';
  return (<div className="home">
   <section className="hero" data-par="18"><div className="aur2"><i/><i/><i/></div><div className="spk"><i/><i/><i/><i/><i/><i/></div><div className="hero-txt"><small>{hour<12?'صباح الخير':'مساء الخير'}</small><h1>{k.name}</h1><p>{ageText(k.dob)}</p><div className="chips"><span className="chip fire"><Ic n="flame"/>{s.streak.n||0} يوم متتالي</span><span className="chip star"><Ic n="star"/>{s.stars} نجمة</span></div></div><button className="hero-char" style={{transform:"translate(var(--px,0),var(--py,0))"}} onClick={()=>say('أهلا يا '+k.name)}><Char c={c} size={window.innerWidth>=1024?210:132}/></button></section>
   <Banner k={k} next={next} days={days} go={go} m={m}/>
   <div className="tiles">
     <button className="tile rvs" data-tilt onClick={()=>go('health','vacc')}><span className="tile-ill"><Ill n="vaccine" size={72}/></span><b>التطعيم القادم</b><small>{next?(days<0?`متأخر ${-days} يوم · ${next.v.title}`:days===0?'النهاردة!':`بعد ${days} يوم · ${next.v.title}`):'كلها اتعملت'}</small><Ic n="ch" cls="go"/></button>
     <button className="tile rvs" data-tilt onClick={()=>go('health','growth')}><span className="tile-ill"><Ill n="growth" size={72}/></span><b>الوزن والطول</b><small>{lastG?`${lastG.w||'-'} كجم · ${lastG.h||'-'} سم`:'سجلي أول قياس'}</small><Ic n="ch" cls="go"/></button>
     <button className="tile rvs" data-tilt onClick={()=>go('food')}><span className="tile-ill"><Ill n="lunch" size={72}/></span><b>لانش بوكس</b><small>أفكار صحية سريعة</small><Ic n="ch" cls="go"/></button>
     <button className="tile rvs" data-tilt onClick={()=>go('games')}><span className="tile-ill"><Ill n="game" size={72}/></span><b>لعبة اليوم</b><small>{m<24?'وقت الشاشة قليل تحت سنتين':`${scr} من ${LIMIT} دقيقة`}</small><Ic n="ch" cls="go"/></button>
   </div>
   <div className="colL"><MilestoneCard k={k} m={m} s={s} go={go}/></div>
   <div className="colR"><div className="card tip"><span className="bd b3"><Ic n="bulb"/></span><div><b>معلومة اليوم</b><p>{fact}</p></div></div>{lastW.length>0&&<Chart pts={lastW.map(r=>({date:r.date,v:r.w}))} k={k} color={col} label="منحنى الوزن" unit="كجم"/>}</div>
  </div>);
}
function Banner({k,next,days,go,m}){
  const slides=[
   {t:'لعبة اليوم',d:'العبي مع '+k.name+' 10 دقايق وخلي التعلم متعة',b:'العبي دلوقتي',to:['games'],e:'game',cls:'s1'},
   {t:'التطعيم القادم',d:next?(days<0?`متأخر ${-days} يوم: ${next.v.title}`:`بعد ${days} يوم: ${next.v.title}`):'كل التطعيمات مكتملة',b:'شوفي الجدول',to:['health','vacc'],e:'vaccine',cls:'s2'},
   {t:'لانش بوكس صحي',d:'أفكار سريعة ومغذية لوجبة المدرسة',b:'شوفي الأفكار',to:['food'],e:'lunch',cls:'s3'},
   {t:'سجلي النمو',d:'تابعي وزن وطول '+k.name+' شهر بشهر',b:'سجلي قياس',to:['health','growth'],e:'growth',cls:'s4'}];
  const [i,setI]=useState(0);const [h,setH]=useState(false);
  useEffect(()=>{if(h)return;const t=setInterval(()=>setI(x=>(x+1)%slides.length),4200);return()=>clearInterval(t);},[h]);
  return <section className="banner" onPointerEnter={()=>setH(true)} onPointerLeave={()=>setH(false)}>
    <div className="bn-track" style={{transform:`translateX(${i*100}%)`}}>{slides.map((x,j)=><div key={j} className={'bn-slide '+x.cls+(i===j?' act':'')}><div className="bn-e"><Ill n={x.e} size={92}/></div><div className="bn-t"><small>{x.t}</small><b>{x.d}</b><button onClick={()=>go(...x.to)}>{x.b}<Ic n="ch"/></button></div></div>)}</div>
    <div className="bn-dots">{slides.map((_,j)=><button key={j} className={i===j?'on':''} onClick={()=>setI(j)} aria-label={'slide '+(j+1)}/>)}</div>
  </section>;
}
function MilestoneCard({k,m,s,go}){const cur=MILESTONES.filter(x=>x.m<=m+3).slice(-2);const d=s.miles[k.id]||{};
  return <div className="card"><span className="cardt">مهارات في السن ده</span>{cur.map(x=><div key={x.m} className="rowline"><span className={'ck '+(d[x.m]?'on':'')}>{d[x.m]&&<Ic n="check"/>}</span> {x.t}<small>~ {x.m} شهر</small></div>)}<button className="link" onClick={()=>go('more','miles')}>كل المراحل ›</button></div>;}

/* ---------- games ---------- */
function Games({s,k,up,sub}){
  const m=ageMonths(k.dob);const [g,setG]=useState(sub?GAMES.find(x=>x.id===sub):null);const [age,setAge]=useState(m<12?'a':m<24?'b':m<36?'c':'d');
  const [win,setWin]=useState(0);
  const range={a:[0,11],b:[12,23],c:[24,35],d:[36,72]}[age];
  const list=GAMES.filter(x=>x.min<=range[1]&&x.max>=range[0]);
  const scr=screenToday(s);const over=m>=24&&scr>=LIMIT;
  const onWin=()=>{confetti();up(x=>addPlay(x,3,2));setWin(w=>w+1);};
  if(g){const G=g.C;return <div className="gplay"><Head title={g.t} back={()=>setG(null)}/><div className="card game-card" key={win}><G onWin={onWin}/></div>{win>0&&<div className="toast"><Ill n="star" size={26}/> +3 نجوم</div>}</div>;}
  return <><Head title="ألعاب" sub="اختاري لعبة مناسبة لسن طفلك"/>
   <div className="seg">{[['a','6-12 شهر'],['b','1-2'],['c','2-3'],['d','3-5']].map(([id,t])=><button key={id} className={age===id?'on':''} onClick={()=>setAge(id)}>{t}</button>)}</div>
   {m<24?<div className="card note">الأفضل تحت سنتين: لعب حقيقي ووقت شاشة قليل جدا مع الأهل.</div>:<div className="card"><small>وقت اللعب النهاردة</small><div className="bar"><i style={{width:Math.min(100,scr/LIMIT*100)+'%'}}/></div><b>{scr} / {LIMIT} دقيقة</b>{over&&<p className="err"><Ic n="moon"/> خلص وقت الشاشة النهاردة</p>}</div>}
   <div className="gamegrid">{list.map((x,i)=><button key={x.id} disabled={over} className={'gcard gc'+(i%6)} onClick={()=>setG(x)}><Ill n={x.e} size={78}/><b>{x.t}</b></button>)}</div></>;
}

/* ---------- health ---------- */
function Health({s,k,up,sub,go}){
  const [t,setT]=useState(sub||'vacc');
  return <><Head title="صحة الطفل" sub={k.name}/><div className="seg">{[['vacc','التطعيمات'],['growth','النمو'],['doc','وضع الدكتور']].map(([id,x])=><button key={id} className={t===id?'on':''} onClick={()=>setT(id)}>{x}</button>)}</div>
   {t==='vacc'&&<Vacc s={s} k={k} up={up}/>}{t==='growth'&&<Growth s={s} k={k} up={up}/>}{t==='doc'&&<DocMode s={s} k={k}/>}</>;
}
function Vacc({s,k,up}){
  const done=s.vacc[k.id]||{};const n=Object.keys(done).filter(i=>done[i]).length;
  const tog=i=>up(x=>({...x,vacc:{...x.vacc,[k.id]:{...(x.vacc[k.id]||{}),[i]:!(x.vacc[k.id]||{})[i]}}}));
  const firstOpen=VACCINES.findIndex((_,i)=>!done[i]);
  const lateIdx=VACCINES.map((v,i)=>i).filter(i=>!done[i]&&addMonths(k.dob,VACCINES[i].m)<new Date());
  const markLate=()=>up(x=>({...x,vacc:{...x.vacc,[k.id]:{...(x.vacc[k.id]||{}),...Object.fromEntries(lateIdx.map(i=>[i,true]))}}}));
  return <div className="cols"><div><div className="timeline">{VACCINES.map((v,i)=>{const d=addMonths(k.dob,v.m);const late=!done[i]&&d<new Date();return <div key={i} className={'tl '+(done[i]?'ok':i===firstOpen?'now':late?'late':'')}><button className="chk" onClick={()=>tog(i)} aria-label="تم">{done[i]&&<Ic n="check"/>}</button><div><b>{v.title}</b><small>{fmt(d)}{late&&!done[i]?' · متأخر':''}</small><ul>{v.items.map(x=><li key={x}>{x}</li>)}</ul></div></div>;})}</div></div>
   <aside><div className="card"><span className="cardt">{n} من {VACCINES.length} مواعيد اتعملت</span><div className="bar"><i style={{width:n/VACCINES.length*100+'%'}}/></div></div>
   {lateIdx.length>0&&<div className="card note">{k.name} عدّى على {lateIdx.length} مواعيد. لو كلهم اتعملوا فعلا اضغطي هنا وبعدين عدّلي أي واحد ناقص.<button className="btn wide" onClick={markLate}>كلهم اتعملوا</button></div>}<p className="src">المصدر: هيئة الرعاية الصحية المصرية (eha.gov.eg). التواريخ تقريبية حسب تاريخ الميلاد. راجعي دكتور الأطفال أو الوحدة الصحية.</p></aside></div>;
}
function Chart({pts,k,color,label,unit}){
  if(pts.length<1)return null;
  const W=300,H=140,P=24;const xs=pts.map(p=>+new Date(p.date));const ys=pts.map(p=>p.v);
  const x0=Math.min(...xs),x1=Math.max(...xs,x0+1),y0=Math.min(...ys)-1,y1=Math.max(...ys)+1;
  const X=x=>P+(x-x0)/(x1-x0)*(W-2*P),Y=y=>H-P-(y-y0)/(y1-y0)*(H-2*P);
  const d=pts.map((p,i)=>(i?'L':'M')+X(+new Date(p.date))+' '+Y(p.v)).join(' ');
  return <div className="card chart"><b>{label}</b><svg viewBox={`0 0 ${W} ${H}`}>{[0,1,2].map(i=><line key={i} x1={P} x2={W-P} y1={P+i*(H-2*P)/2} y2={P+i*(H-2*P)/2} stroke="#0001"/>)}<path d={d} fill="none" style={{stroke:color}} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" className="draw"/>{pts.map((p,i)=><g key={i}><circle cx={X(+new Date(p.date))} cy={Y(p.v)} r="5" fill="#fff" style={{stroke:color}} strokeWidth="3"/><text x={X(+new Date(p.date))} y={Y(p.v)-9} fontSize="10" textAnchor="middle" fill="#555">{p.v}</text></g>)}</svg><small>{unit}</small></div>;
}
function Growth({s,k,up}){
  const list=[...(s.growth[k.id]||[])].sort((a,b)=>a.date.localeCompare(b.date));
  const [f,setF]=useState({date:today(),w:'',h:'',hc:''});const [open,setOpen]=useState(false);
  const save=()=>{if(!f.w&&!f.h&&!f.hc)return;up(x=>({...x,growth:{...x.growth,[k.id]:[...(x.growth[k.id]||[]),{id:Date.now(),date:f.date,w:f.w?+f.w:null,h:f.h?+f.h:null,hc:f.hc?+f.hc:null}]}}));setF({date:today(),w:'',h:'',hc:''});setOpen(false);};
  const del=id=>up(x=>({...x,growth:{...x.growth,[k.id]:(x.growth[k.id]||[]).filter(r=>r.id!==id)}}));
  const col='var(--c1)';
  return <div className="cols"><div className="stackc">
   <div className="chartgrid"><Chart pts={list.filter(r=>r.w).map(r=>({date:r.date,v:r.w}))} k={k} color={col} label="الوزن" unit="كجم"/>
   <Chart pts={list.filter(r=>r.h).map(r=>({date:r.date,v:r.h}))} k={k} color="#ffa62b" label="الطول" unit="سم"/></div>
   {list.length===0&&<div className="card note">لسه مفيش قياسات. سجلي أول وزن وطول.</div>}
   {open?<div className="card form"><label>التاريخ<input className="inp" type="date" max={today()} value={f.date} onChange={e=>setF({...f,date:e.target.value})}/></label><label>الوزن (كجم)<input className="inp" inputMode="decimal" value={f.w} onChange={e=>setF({...f,w:e.target.value})}/></label><label>الطول (سم)<input className="inp" inputMode="decimal" value={f.h} onChange={e=>setF({...f,h:e.target.value})}/></label><label>محيط الراس (سم)<input className="inp" inputMode="decimal" value={f.hc} onChange={e=>setF({...f,hc:e.target.value})}/></label><div className="onb-actions"><button className="btn ghost" onClick={()=>setOpen(false)}>إلغاء</button><button className="btn" onClick={save}>حفظ</button></div></div>:<button className="btn wide" onClick={()=>setOpen(true)}>+ سجّل قياس جديد</button>}
   </div><aside><div className="card"><span className="cardt">السجل</span>{[...list].reverse().map(r=><div key={r.id} className="rowline">{fmt(r.date)}<span>{r.w?r.w+' كجم':''} {r.h?'· '+r.h+' سم':''} {r.hc?'· راس '+r.hc:''}</span><button className="x" onClick={()=>del(r.id)} aria-label="حذف">×</button></div>)}</div>
   <p className="src">منحنيات منظمة الصحة العالمية للمقارنة هتتضاف في النسخة القادمة بعد مراجعة الجداول. الرقم لوحده مش تشخيص، راجعي دكتور الأطفال.</p></aside></div>;
}
function DocMode({s,k}){
  const list=[...(s.growth[k.id]||[])].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,5);const done=s.vacc[k.id]||{};
  return <div className="card doc narrow"><h2>{k.name}</h2><p>العمر: {ageText(k.dob)} · تاريخ الميلاد: {fmt(k.dob)} · {k.gender==='boy'?'ولد':'بنت'}</p><b>آخر القياسات</b>{list.map(r=><div key={r.id} className="rowline">{fmt(r.date)}<span>{r.w||'-'} كجم · {r.h||'-'} سم</span></div>)}{!list.length&&<p>لا يوجد</p>}<b>التطعيمات المسجلة</b>{VACCINES.map((v,i)=>done[i]?<div key={i} className="rowline"><span className="ck on"><Ic n="check"/></span> {v.title}</div>:null)}<button className="btn wide no-print" onClick={()=>window.print()}>طباعة / حفظ PDF</button></div>;
}

/* ---------- food ---------- */
const FILLI=['lunch','apple','berry','chick'],FILLC=['#fff3d6','#ffe3ec','#e3f6ff','#e9fbe9'];
function Food({k}){
  const [t,setT]=useState('lunch');const m=ageMonths(k.dob);
  const names={meals:'وجبات',snacks:'سناكس',lunch:'لانش بوكس'};
  return <><Head title="أكل صحي"/><div className="seg">{Object.entries(names).map(([id,x])=><button key={id} className={t===id?'on':''} onClick={()=>setT(id)}>{x}</button>)}</div>
   {m<6&&<div className="card note">قبل 6 شهور: رضاعة فقط. اسألي دكتور الأطفال قبل أي أكل.</div>}
   <div className="foodgrid">{FOODS[t].map((f,i)=><div key={f.t} className="card food"><span className="food-ill" style={{'--fc':FILLC[i%4]}}><Ill n={FILLI[i%4]} size={40}/></span><div className="food-tx"><b>{f.t}</b><p>{f.d}</p><small><Ic n="clock"/> {f.min} دقيقة · <span className="tagp">{f.tag}</span></small></div></div>)}</div>
   <div className="card note" style={{marginTop:14}}>{ALLERGY_NOTE}</div></>;
}

/* ---------- more ---------- */
function More({s,k,up,sub,go}){
  const [v,setV]=useState(sub);
  const W=x=><div className="narrow">{x}</div>;
  if(v==='ai')return W(<Assistant k={k} back={()=>setV(null)}/>);
  if(v==='qa')return W(<QAView back={()=>setV(null)}/>);
  if(v==='rem')return W(<Rem s={s} up={up} back={()=>setV(null)}/>);
  if(v==='miles')return W(<Miles s={s} k={k} up={up} back={()=>setV(null)}/>);
  if(v==='char')return W(<CharPick k={k} up={up} back={()=>setV(null)}/>);
  if(v==='kids')return W(<Kids s={s} up={up} back={()=>setV(null)}/>);
  const items=[['ai','bot','المساعد الذكي (تجريبي)','b4'],['qa','help','أسئلة وأجوبة','b2'],['rem','bell','تذكيرات','b3'],['miles','trophy','مراحل النمو','b5'],['char','smile','رفيق '+k.name,'b6'],['kids','users','الأطفال والحساب','b1']];
  return <><Head title="المزيد"/><div className="list">{items.map(([id,e,t,b])=><button key={id} className="li" onClick={()=>setV(id)}><span className={'bd '+b}><Ic n={e}/></span><b>{t}</b><Ic n="ch" cls="ch"/></button>)}</div>
   <div className="card note" style={{marginTop:14}}>تسجيل الدخول بجوجل والمزامنة شغالين من صفحة الأطفال والحساب. المساعد الذكي حاليا تجريبي.</div></>;
}
function QAView({back}){const [q,setQ]=useState('');const [o,setO]=useState(null);const L=QA.filter(x=>!q||(x.q+x.a).includes(q));
  return <><Head title="أسئلة وأجوبة" back={back}/><input className="inp" placeholder="ابحثي..." value={q} onChange={e=>setQ(e.target.value)}/>{L.map((x,i)=><div key={i} className={'card acc '+(o===i?'open':'')}><button onClick={()=>setO(o===i?null:i)}><b>{x.q}</b><i>{o===i?'−':'+'}</i></button>{o===i&&<p>{x.a}</p>}</div>)}{!L.length&&<div className="card note">مفيش نتيجة.</div>}<div className="card warn"><Ic n="alert"/> اطلبي الطوارئ فورا: صعوبة تنفس، تشنج، شفايف زرقا، خمول شديد، أو رضيع أقل من 3 شهور بحرارة 38+.</div><p className="src">معلومات عامة للتوعية وليست بديلا عن الطبيب.</p></>;}
function Rem({s,up,back}){
  const [t,setT]=useState('');const [w,setW]=useState('');
  const add=()=>{if(!t.trim())return;up(x=>({...x,reminders:[...x.reminders,{id:'r'+Date.now(),t:t.trim(),when:w||'عند الحاجة',icon:'bell'}]}));setT('');setW('');};
  const del=id=>up(x=>({...x,reminders:x.reminders.filter(r=>r.id!==id)}));
  const tg=id=>up(x=>({...x,done:{...x.done,[id+today()]:!x.done[id+today()]}}));
  return <><Head title="تذكيرات" back={back}/>{s.reminders.map(r=><div key={r.id} className="card rem"><button className="chk" onClick={()=>tg(r.id)}>{s.done[r.id+today()]&&<Ic n="check"/>}</button><div><b><Ic n={r.icon||'bell'}/>  {r.t}</b><small>{r.when}</small></div><button className="x" onClick={()=>del(r.id)}>×</button></div>)}
   <div className="card form"><input className="inp" placeholder="تذكير جديد" value={t} onChange={e=>setT(e.target.value)}/><input className="inp" placeholder="الميعاد (مثلا يوميا 9 ص)" value={w} onChange={e=>setW(e.target.value)}/><button className="btn wide" onClick={add}>+ إضافة</button></div><p className="src">التنبيهات على الهاتف هتتفعل مع نسخة الأندرويد.</p></>;
}
function Miles({s,k,up,back}){const d=s.miles[k.id]||{};const m=ageMonths(k.dob);
  const tg=x=>up(z=>({...z,miles:{...z.miles,[k.id]:{...(z.miles[k.id]||{}),[x]:!(z.miles[k.id]||{})[x]}}}));
  return <><Head title="مراحل النمو" back={back}/>{MILESTONES.map(x=><div key={x.m} className={'card rem '+(x.m>m+3?'dim':'')}><button className="chk" onClick={()=>tg(x.m)}>{d[x.m]&&<Ic n="check"/>}</button><div><b>{x.t}</b><small>غالبا عند ~{x.m} شهر</small></div></div>)}<p className="src">كل طفل بيتطور بسرعته. لو في قلق راجعي دكتور الأطفال.</p></>;}
function CharPick({k,up,back}){return <><Head title="اختاري الرفيق" back={back}/><div className="chars big">{CHARACTERS.map(x=><button key={x.id} className={k.char===x.id?'on':''} onClick={()=>{up(s=>({...s,kids:s.kids.map(z=>z.id===k.id?{...z,char:x.id}:z)}));say(x.name);}}><Char c={x} size={90}/><small>{x.name}</small></button>)}</div></>;}
function AccountCard(){const u=useUser();const [busy,setBusy]=useState(false);const [err,setErr]=useState('');
 const go=async()=>{setBusy(true);setErr('');try{await loginGoogle();}catch{setErr('ماتسجلش الدخول. جربي تاني.');}setBusy(false);};
 return <div className="card acct">{u?
  <><div className="acct-in">{u.photo?<img src={u.photo} alt="" referrerPolicy="no-referrer"/>:<Ic n="users"/>}<div><b>{u.name||'حسابي'}</b><small>{u.email}</small></div></div>
  <p className="src">المزامنة شغالة: بيانات أطفالك محفوظة في حسابك وهتظهر على الموقع والتطبيق بنفس الحساب.</p>
  <button className="btn wide ghost" onClick={logout}>تسجيل الخروج</button></>
  :<><b className="acct-t"><Ic n="users"/> حسابك والمزامنة</b>
  <p className="acct-p">سجلي الدخول بجوجل عشان تحفظي بيانات أطفالك وتزامنيها بين الموقع والتطبيق.</p>
  <button className="btn wide gbtn" onClick={go} disabled={busy}><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z"/><path fill="#FBBC05" d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.18a11 11 0 0 0 0 9.88l3.66-2.84z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15A11 11 0 0 0 2.18 7.06l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z"/></svg><span>{busy?'جاري تسجيل الدخول...':'تسجيل الدخول بجوجل'}</span></button>
  {err&&<p className="src" style={{color:'#d33'}}>{err}</p>}</>}</div>;
}
function Kids({s,up,back}){const [adding,setAdding]=useState(false);const [f,setF]=useState({name:'',dob:'',gender:'girl'});
  const add=()=>{if(!f.name||!f.dob)return;up(x=>{const id='k'+Date.now();return {...x,kids:[...x.kids,{id,name:f.name,dob:f.dob,gender:f.gender,char:'bear'}],active:id};});setAdding(false);};
  return <><Head title="الأطفال" back={back}/>{s.kids.map(x=><button key={x.id} className={'card kidrow '+(s.active===x.id?'on':'')} onClick={()=>up(z=>({...z,active:x.id}))}><Char c={charOf(x)} size={48}/><div><b>{x.name}</b><small>{ageText(x.dob)}</small></div>{s.active===x.id&&<span className="okk"><Ic n="check"/></span>}</button>)}
   {adding?<div className="card form"><input className="inp" placeholder="الاسم" value={f.name} onChange={e=>setF({...f,name:e.target.value})}/><input className="inp" type="date" max={today()} value={f.dob} onChange={e=>setF({...f,dob:e.target.value})}/><div className="gender sm"><button className={f.gender==='girl'?'on pink':'pink'} onClick={()=>setF({...f,gender:'girl'})}>بنت</button><button className={f.gender==='boy'?'on blue':'blue'} onClick={()=>setF({...f,gender:'boy'})}>ولد</button></div><button className="btn wide" onClick={add}>إضافة</button></div>:<button className="btn wide" onClick={()=>setAdding(true)}>+ إضافة طفل</button>}<AccountCard/></>;}

/* ---------- AI assistant (beta) ---------- */
// الخادم الحقيقي (Gemini عبر Firebase) يتوصل لاحقا في window.kidzyAI. لحد ما يتوصل بيرد من مكتبة الأسئلة.
const SYS='أنتِ مساعدة لأمهات وآباء أطفال من 6 شهور لـ 5 سنين. جاوبي بالعربي المصري ببساطة وباختصار. لا تشخّصي ولا تصفي أدوية بجرعات. في أي علامة خطر اطلبي الطوارئ أو الدكتور.';
async function askAI(text,age){
  const clean=text.replace(/\d{6,}/g,'');
  if(window.kidzyAI){return await window.kidzyAI(SYS,clean,age);}
  const words=clean.split(/\s+/).filter(w=>w.length>2);
  let best=null,sc=0;for(const x of QA){const n=words.filter(w=>(x.q+x.a).includes(w)).length;if(n>sc){sc=n;best=x;}}
  return best?best.a:'ماعنديش إجابة دقيقة على ده دلوقتي. جربي تسألي دكتور الأطفال.';
}
function Assistant({k,back}){
  const [msgs,setMsgs]=useState([{r:'bot',t:'أهلا! أنا مساعد كيدزي التجريبي. اسأليني عن النوم والأكل والنمو. معلوماتي عامة وليست بديلا عن الدكتور.'}]);
  const [t,setT]=useState('');const [busy,setBusy]=useState(false);
  const send=async()=>{const q=t.trim();if(!q||busy)return;setT('');setMsgs(m=>[...m,{r:'me',t:q}]);setBusy(true);
    try{const a=await askAI(q,ageText(k.dob));setMsgs(m=>[...m,{r:'bot',t:a}]);}catch{setMsgs(m=>[...m,{r:'bot',t:'حصل خطأ. جربي تاني بعد شوية.'}]);}setBusy(false);};
  return <><Head title="المساعد الذكي" back={back}/>
   <div className="card warn">تجريبي: الأسئلة بتتبعت لخدمة جوجل المجانية وممكن تتراجع. ما بنبعتش اسم الطفل. ماتكتبيش أسماء أو أرقام تليفون أو بيانات شخصية. مش بديل للدكتور.</div>
   <div className="chat">{msgs.map((m,i)=><div key={i} className={'bub '+m.r}>{m.t}</div>)}{busy&&<div className="bub bot">...</div>}</div>
   <div className="chatbar"><input className="inp" value={t} placeholder="اكتبي سؤالك" onChange={e=>setT(e.target.value)} onKeyDown={e=>e.key==='Enter'&&send()}/><button className="btn" onClick={send}>إرسال</button></div></>;
}
