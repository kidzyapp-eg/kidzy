import React from 'react';
import Char from './Char.jsx';
import Ill from './icons/Ill.jsx';
import {CHARACTERS} from './data.js';
const FEAT=[['vaccine','متابعة التطعيمات','جدول التطعيمات المصري بتواريخه وتنبيه قبل كل موعد.','#ff6b8f'],['growth','الوزن والطول','سجلي القياسات ويتعرض منحنى نمو واضح لكل شهر.','#4e9bff'],['game','ألعاب تعليمية','ألعاب بتناسب سن طفلك من 6 شهور لـ 5 سنين.','#9b6bff'],['lunch','أكل ولانش بوكس','أفكار صحية سهلة مع تنبيهات الحساسية.','#ffa62b'],['ai','مساعد ذكي','أسئلة وإجابات سريعة عن الرضاعة والنوم والأكل.','#25c4a0'],['bell','تذكيرات ذكية','نفكرك بالتطعيم والقياس واللعب كل يوم.','#ff7a45']];
const WORDS=['تطعيمات','نمو','ألعاب','أكل صحي','مهارات','نوم','تذكيرات','أسئلة وأجوبة'];
export default function Landing({onStart}){
  const ring=CHARACTERS.slice(1);
  return (<div className="land" data-theme="girl">
    <div className="aur"><i/><i/><i/><i/></div>
    <header className="l-nav"><div className="l-brand"><Char c={CHARACTERS[0]} size={40}/><b>كيدزي</b></div><button className="l-login" onClick={onStart}>ابدأ</button></header>
    <section className="l-hero">
      <div className="l-copy">
        <span className="l-badge"><i/>جديد · مجاني بالكامل</span>
        <h1>كل اللي طفلك محتاجه<br/><em>في مكان واحد</em></h1>
        <p>رفيق الأم والأب من 6 شهور لـ 5 سنين: تطعيمات، نمو، ألعاب تعليمية وأكل صحي، بتصميم يخليها متعة كل يوم.</p>
        <div className="l-cta"><button className="l-btn" onClick={onStart}><span>ابدأ دلوقتي</span><svg viewBox="0 0 24 24"><path d="m15 6-6 6 6 6"/></svg></button><a className="l-sec" href="#feat" onClick={e=>{e.preventDefault();document.getElementById('feat').scrollIntoView({behavior:'smooth'});}}>شوف المميزات</a></div>
        <div className="l-stats"><div><b>٨</b><small>شخصيات رفقاء</small></div><div><b>٢٠+</b><small>لعبة تعليمية</small></div><div><b>٠</b><small>جنيه اشتراك</small></div></div>
      </div>
      <div className="l-stage" data-par="26">
        <div className="orbit o1"/><div className="orbit o2"/>
        <div className="l-main" style={{transform:'translate(var(--px,0),var(--py,0))'}}><Char c={CHARACTERS[0]} size={300}/></div>
        {ring.map((c,i)=><div key={c.id} className="l-sat" style={{'--a':(i*360/ring.length)+'deg','--d':(i*.5)+'s'}}><span><Char c={c} size={78}/></span></div>)}
        <div className="l-float f1"><b><Ill n="vaccine" size={28}/></b> التطعيم القادم بعد 12 يوم</div>
        <div className="l-float f2"><b><Ill n="star" size={28}/></b> ٥ نجوم النهاردة</div>
        <div className="l-float f3"><b><Ill n="growth" size={28}/></b> الوزن في المسار</div>
      </div>
    </section>
    <div className="l-marq"><div>{[...WORDS,...WORDS,...WORDS].map((w,i)=><span key={i}>{w} <i><Ill n="sparkle" size={16}/></i></span>)}</div></div>
    <section id="feat" className="l-feat"><h2 className="rv">كل حاجة في تطبيق واحد</h2><div className="l-grid">{FEAT.map(([e,t,d,c],i)=><article key={t} className="rv" data-tilt style={{'--c':c,'--d':i*80+'ms'}}><span><Ill n={e} size={64}/></span><h3>{t}</h3><p>{d}</p></article>)}</div></section>
    <section className="l-end rv"><h2>جاهز تبدأ مع طفلك؟</h2><p>دقيقة واحدة وتكون جاهز.</p><button className="l-btn" onClick={onStart}><span>يلا نبدأ</span><svg viewBox="0 0 24 24"><path d="m15 6-6 6 6 6"/></svg></button></section>
  </div>);
}
