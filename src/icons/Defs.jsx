import React from 'react';
const GR=[['gPink','#ff9ac0','#ec3f86'],['gBlue','#7cc4ff','#2b6ff0'],['gYellow','#ffe27a','#ffa51f'],['gGreen','#9af0b8','#1fb877'],['gPurple','#c3a5ff','#7a4cf0'],['gOrange','#ffc27a','#ff6f3c'],['gRed','#ff8f8f','#e0344b'],['gTeal','#8ff0e0','#13a5a5'],['gWhite','#ffffff','#dfe6f5'],['gSky','#bfe6ff','#69b8ff']];
// shared gradient + filter definitions used by every custom icon and illustration
export default function Defs(){
  return (<svg width="0" height="0" style={{position:'absolute'}} aria-hidden="true"><defs>
    {GR.map(([id,a,b])=><linearGradient key={id} id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={a}/><stop offset="1" stopColor={b}/></linearGradient>)}
    <radialGradient id="gGlass" cx=".32" cy=".28" r=".8"><stop offset="0" stopColor="#fff" stopOpacity=".95"/><stop offset=".35" stopColor="#bfe9ff" stopOpacity=".55"/><stop offset="1" stopColor="#5fb7ff" stopOpacity=".35"/></radialGradient>
    <linearGradient id="gShine" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".55"/><stop offset="1" stopColor="#fff" stopOpacity="0"/></linearGradient>
    <filter id="fSoft" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="2.2" stdDeviation="1.8" floodColor="#1b0f3a" floodOpacity=".25"/></filter>
  </defs></svg>);
}
