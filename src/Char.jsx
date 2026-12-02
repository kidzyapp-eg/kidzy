import React,{useId} from 'react';
const mix=(h,t,a)=>{const n=parseInt(h.slice(1),16);const r=[n>>16&255,n>>8&255,n&255].map(v=>Math.round(v+(t-v)*a));return '#'+r.map(v=>v.toString(16).padStart(2,'0')).join('');};
const lt=(h,a)=>mix(h,255,a),dk=(h,a)=>mix(h,0,a);
export default function Char({c,size=120,mood='happy',className=''}){
  const id=useId().replace(/:/g,'');
  const {body,belly,nose,ears,mane}=c;
  const dark=ears==='roundDark';
  const G=(k,col)=>(<radialGradient id={`${k}${id}`} cx=".33" cy=".28" r=".85"><stop offset="0" stopColor={lt(col,.55)}/><stop offset=".45" stopColor={col}/><stop offset="1" stopColor={dk(col,.32)}/></radialGradient>);
  const u=k=>`url(#${k}${id})`;
  const earC=dark?'#2a2a2e':body, inC=dark?'#55555c':belly;
  return (<svg className={'char '+className} width={size} height={size} viewBox="0 0 120 124" aria-label={c.name} style={{overflow:'visible'}}>
    <defs>
      {G('b',body)}{G('l',belly)}{G('e',earC)}{G('i',inC)}{G('n',nose)}{mane&&G('m',mane)}{G('d','#2a2a2e')}{G('y','#ffd23f')}
      <radialGradient id={`iris${id}`} cx=".35" cy=".3" r=".9"><stop offset="0" stopColor="#5a4636"/><stop offset=".5" stopColor="#1d1612"/><stop offset="1" stopColor="#000"/></radialGradient>
      <radialGradient id={`sh${id}`}><stop offset="0" stopColor="#000" stopOpacity=".28"/><stop offset="1" stopColor="#000" stopOpacity="0"/></radialGradient>
      <filter id={`bl${id}`} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.2"/></filter>
      <filter id={`bl2${id}`} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="1"/></filter>
    </defs>
    <ellipse cx="60" cy="112" rx="38" ry="7" fill={`url(#sh${id})`}/>
    <g className="char-bob">
    {ears==='long'&&[42,78].map(x=><g key={x}><ellipse cx={x} cy="24" rx="11" ry="27" fill={u('e')}/><ellipse cx={x} cy="27" rx="5.5" ry="19" fill={u('i')}/><ellipse cx={x-4} cy="10" rx="2.5" ry="7" fill="#fff" opacity=".4" filter={`url(#bl2${id})`}/></g>)}
    {ears==='big'&&[22,98].map(x=><g key={x}><ellipse cx={x} cy="58" rx="21" ry="27" fill={u('e')}/><ellipse cx={x} cy="59" rx="12" ry="19" fill={u('i')}/></g>)}
    {(ears==='round'||ears==='roundDark')&&<>{mane&&<circle cx="60" cy="64" r="52" fill={u('m')}/>}{[28,92].map(x=><g key={x}><circle cx={x} cy="30" r="15" fill={u('e')}/><circle cx={x} cy="31" r="8" fill={u('i')}/><ellipse cx={x-4} cy="24" rx="5" ry="3" fill="#fff" opacity=".35" filter={`url(#bl2${id})`}/></g>)}</>}
    {ears==='point'&&<><path d="M22 52 L28 8 L54 30Z" fill={u('e')} strokeLinejoin="round" stroke={body} strokeWidth="6"/><path d="M98 52 L92 8 L66 30Z" fill={u('e')} strokeLinejoin="round" stroke={body} strokeWidth="6"/><path d="M31 38 L32 21 L45 31Z" fill={u('i')} stroke={belly} strokeWidth="3" strokeLinejoin="round"/><path d="M89 38 L88 21 L75 31Z" fill={u('i')} stroke={belly} strokeWidth="3" strokeLinejoin="round"/></>}
    {ears==='spikes'&&[[44,22],[60,16],[76,22]].map(([x,y],i)=><path key={i} d={`M${x-9} 30 L${x} ${y-12} L${x+9} 30Z`} fill={u('y')} stroke="#ffd23f" strokeWidth="3" strokeLinejoin="round"/>)}
    {ears==='floppy'&&[[20,1],[100,-1]].map(([x,f])=><g key={x}><ellipse cx={x} cy="58" rx="12" ry="26" fill={u('e')} transform={`rotate(${f*12} ${x} ${58})`}/></g>)}
    {ears==='wool'&&<>{[[34,28],[60,20],[86,28],[22,46],[98,46]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="17" fill={u('l')}/>)}{[[28,60],[92,60]].map(([x,y],i)=><ellipse key={i} cx={x} cy={y} rx="9" ry="14" fill={u('e')} transform={`rotate(${x<60?30:-30} ${x} ${y})`}/>)}</>}
    {ears==='cow'&&<>{[[14,38,-30],[106,38,30]].map(([x,y,r],i)=><ellipse key={i} cx={x} cy={y} rx="15" ry="8" fill={u('b')} transform={`rotate(${r} ${x} ${y})`}/>)}{[34,86].map(x=><path key={x} d={`M${x} 28 q${x<60?-4:4} -16 ${x<60?-2:2} -20`} stroke="#e8d9b5" strokeWidth="7" strokeLinecap="round" fill="none"/>)}</>}
    {ears==='horse'&&<><path d="M30 40 L32 6 L52 28Z" fill={u('e')} stroke={body} strokeWidth="5" strokeLinejoin="round"/><path d="M90 40 L88 6 L68 28Z" fill={u('e')} stroke={body} strokeWidth="5" strokeLinejoin="round"/><path d="M52 18 Q60 0 68 18 Q60 12 52 18Z" fill={mane}/></>}
    {ears==='beak'&&<>{mane&&<path d="M46 26 Q50 8 58 20 Q62 4 70 18 Q76 10 76 28Z" fill={u('m')}/>}</>}
    {ears==='eyes'&&[38,82].map(x=><circle key={x} cx={x} cy="30" r="16" fill={u('b')}/>)}
    <circle cx="60" cy="68" r="44" fill={u('b')}/>
    <ellipse cx="60" cy="104" rx="30" ry="7" fill="#000" opacity=".12" filter={`url(#bl${id})`}/>
    {dark&&[[42,60,20],[78,60,-20]].map(([x,y,r])=><ellipse key={x} cx={x} cy={y} rx="10" ry="13" fill={u('d')} transform={`rotate(${r} ${x} ${y})`}/>)}
    <ellipse cx="40" cy="42" rx="15" ry="9" fill="#fff" opacity=".4" filter={`url(#bl${id})`} transform="rotate(-25 40 42)"/>
    {ears==='cow'&&<path d="M24 52 Q30 34 48 38 Q44 56 34 62 Q26 62 24 52Z" fill="#3b3243"/>}
    <ellipse cx="60" cy="86" rx={ears==='horse'?25:23} ry={ears==='horse'?21:18} fill={u('l')}/>
    <ellipse cx="52" cy="78" rx="9" ry="4" fill="#fff" opacity=".35" filter={`url(#bl2${id})`}/>
    <g className="char-eyes">{[46,74].map(x=><g key={x}><ellipse cx={x} cy="60" rx="7.5" ry="8.5" fill="#fff"/><ellipse cx={x} cy="60" rx="7.5" ry="8.5" fill="none" stroke="#000" opacity=".12"/><circle cx={x+.8} cy="61" r="5.2" fill={`url(#iris${id})`}/><circle cx={x+3} cy="57.6" r="2.1" fill="#fff"/><circle cx={x-1.6} cy="63.4" r="1" fill="#fff" opacity=".8"/></g>)}</g>
    {[33,87].map(x=><ellipse key={x} cx={x} cy="76" rx="7" ry="4.5" fill="#ff7fa6" opacity=".5" filter={`url(#bl2${id})`}/>)}
    {ears==='big'&&<path d="M52 76 Q60 106 68 94 Q74 84 68 76Z" fill={u('b')} stroke={dk(body,.2)} strokeWidth="1.2"/>}
    {ears==='beak'?<><path d="M48 76 Q60 66 72 76 Q60 94 48 76Z" fill={u('n')}/><path d="M50 80 Q60 86 70 80" stroke="#00000022" strokeWidth="1.5" fill="none"/></>:<><ellipse cx="60" cy="74" rx="7" ry="5" fill={u('n')}/><ellipse cx="58" cy="72.4" rx="2.6" ry="1.4" fill="#fff" opacity=".7"/></>}
    {ears==='beak'?null:mood==='happy'?<path d="M50 82 Q60 95 70 82Z" stroke={dk(nose,.2)} strokeWidth="2.6" fill="#7a2a3a" strokeLinejoin="round" strokeLinecap="round"/>:<path d="M52 86 Q60 82 68 86" stroke={dk(nose,.2)} strokeWidth="3" fill="none" strokeLinecap="round"/>}
    {mood==='happy'&&ears!=='beak'&&<ellipse cx="60" cy="89.5" rx="5" ry="2.4" fill="#ff7b9c"/>}
    </g></svg>);
}
