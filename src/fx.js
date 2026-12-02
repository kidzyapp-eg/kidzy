// global micro-interactions: ripple, tilt, scroll reveal, confetti
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
document.addEventListener('pointerdown',e=>{
  const t=e.target.closest('button,.tile,.gcard,.btn');if(!t||t.disabled||reduce)return;
  const r=t.getBoundingClientRect();const s=document.createElement('span');s.className='rip';
  const d=Math.max(r.width,r.height)*1.6;s.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;
  if(getComputedStyle(t).position==='static')t.style.position='relative';
  t.style.overflow=t.style.overflow||'hidden';t.appendChild(s);setTimeout(()=>s.remove(),650);
},{passive:true});
document.addEventListener('pointermove',e=>{
  if(reduce||e.pointerType==='touch')return;
  const t=e.target.closest&&e.target.closest('[data-tilt]');
  if(t){const r=t.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    t.style.setProperty('--rx',(-y*7).toFixed(2)+'deg');t.style.setProperty('--ry',(x*9).toFixed(2)+'deg');t.style.setProperty('--mx',(x*100+50)+'%');t.style.setProperty('--my',(y*100+50)+'%');}
  document.querySelectorAll('[data-par]').forEach(p=>{const k=+p.dataset.par;p.style.setProperty('--px',((e.clientX/innerWidth-.5)*k).toFixed(1)+'px');p.style.setProperty('--py',((e.clientY/innerHeight-.5)*k).toFixed(1)+'px');});
},{passive:true});
document.addEventListener('pointerout',e=>{const t=e.target.closest&&e.target.closest('[data-tilt]');if(t&&!t.contains(e.relatedTarget)){t.style.setProperty('--rx','0deg');t.style.setProperty('--ry','0deg');}});
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);}}),{threshold:.12});
new MutationObserver(()=>document.querySelectorAll('.rv:not(.in):not([data-o])').forEach(n=>{n.dataset.o=1;io.observe(n);})).observe(document.documentElement,{childList:true,subtree:true});
export function confetti(n=46){
  if(reduce)return;const cols=['#ff5c8a','#ffc53d','#35c4a0','#4e9bff','#9b6bff','#ff8a5c'];
  const box=document.createElement('div');box.className='confetti';document.body.appendChild(box);
  for(let i=0;i<n;i++){const p=document.createElement('i');const a=Math.random()*Math.PI-Math.PI/2*3,v=140+Math.random()*320;
    p.style.cssText=`background:${cols[i%6]};--dx:${Math.cos(a)*v*.6}px;--dy:${-Math.abs(Math.sin(a))*v-80}px;--r:${Math.random()*720-360}deg;left:50%;top:62%;width:${6+Math.random()*7}px;height:${8+Math.random()*9}px;animation-delay:${Math.random()*.15}s`;
    box.appendChild(p);}
  setTimeout(()=>box.remove(),1900);
}
