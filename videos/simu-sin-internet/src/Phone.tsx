import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import timing from './timing.json';

const clamp={extrapolateLeft:'clamp',extrapolateRight:'clamp'} as const;
const ink='#232842', teal='#007E71', pale='#C1E7BF';
type IconName='wifi'|'bus'|'search'|'pin'|'arrow'|'check';
export function Icon({name,size=22}:{name:IconName;size?:number}) {
  const paths:Record<IconName,React.ReactNode>={
    wifi:<><path d="M2 8q9-8 20 0M5 12q6-5 13 0m-9 4q3-2 6 0M3 2l18 19"/><circle cx="12" cy="20" r="1" /></>,
    bus:<><rect x="3" y="5" width="18" height="13" rx="3"/><path d="M4 12h16M9 6v5m6-5v5M6 18v2m12-2v2"/></>,
    search:<><circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/></>,
    pin:<><path d="M12 21S4 14 4 9a8 8 0 0 1 16 0c0 5-8 12-8 12Z"/><circle cx="12" cy="9" r="2"/></>,
    arrow:<path d="M4 12h15m-6-6 6 6-6 6"/>,
    check:<path d="m4 12 5 5L20 6"/>
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}
function MapArt({trip,progress}:{trip:boolean;progress:number}) {
  const pts=trip?[[41,182],[82,182],[112,151],[174,151],[197,127],[197,102],[228,70],[264,70]]:[[29,172],[56,172],[94,134],[143,134],[180,98],[216,98],[257,57]];
  const lengths=pts.slice(1).map(([x,y],i)=>Math.hypot(x-pts[i][0],y-pts[i][1]));
  let distance=progress*lengths.reduce((a,b)=>a+b,0), marker=pts[0];
  for(let i=0;i<lengths.length;i++){
    const u=Math.min(1,distance/lengths[i]);
    marker=[pts[i][0]+u*(pts[i+1][0]-pts[i][0]),pts[i][1]+u*(pts[i+1][1]-pts[i][1])];
    if(distance<=lengths[i])break;
    distance-=lengths[i];
  }
  const route=pts.map(([x,y],i)=>(i?'L':'M')+x+' '+y).join(' ');
  return <svg width="100%" height="218" viewBox="0 0 300 218" preserveAspectRatio="xMidYMid slice" style={{display:'block',borderRadius:16,background:'#F1E7D7'}}>
    <defs><pattern id="street" width="37" height="30" patternUnits="userSpaceOnUse" patternTransform="rotate(-21)">
      <rect x="2" y="2" width="32" height="25" rx="4" fill="#E9D8BF"/></pattern></defs>
    <rect width="300" height="218" fill="url(#street)"/>
    <path d="m0 40 65-32 26 47-53 29zm202 114 63-15 19 43-70 24z" fill="#B4D8AF"/>
    <g fill="none" stroke="#FFFAEB" strokeWidth="8"><ellipse cx="122" cy="194" rx="103" ry="89"/><ellipse cx="122" cy="194" rx="153" ry="136"/><path d="M0 98 300 45M45 0l146 218"/></g>
    <path d={route} stroke="#FFF9E8" strokeWidth="13" fill="none"/>
    <path d={route} pathLength="1" stroke={teal} strokeWidth="7" fill="none" strokeDasharray="1 1" strokeDashoffset={1-progress} strokeLinejoin="round" strokeLinecap="round"/>
    <text x="23" y="29" fill="#676952" fontSize="12" fontWeight="700">Santa Cruz de la Sierra</text>
    {trip && [pts[0],pts[pts.length-1]].map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r="13" fill={i?ink:teal}/><text x={x} y={y+5} fill="#FFF" textAnchor="middle" fontSize="16" fontWeight="800">{i?'B':'A'}</text></g>)}
    <circle cx={marker[0]} cy={marker[1]} r="7" fill="#FB865A" stroke="white" strokeWidth="3"/>
  </svg>;
}
const row:React.CSSProperties={display:'flex',alignItems:'center',gap:9};
export function Phone({stage}:{stage:number}){
 const f=useCurrentFrame(), cue=timing.cues;
 const local=f-(stage===0?0:cue[Math.min(stage,4)].from);
 const p=interpolate(local,[0,stage===3?27:45],[.01,1],clamp);
 return <div style={{width:302,height:493,padding:9,borderRadius:44,background:'linear-gradient(135deg,#534852,#242234 38%,#403941)',boxShadow:'4px 9px 0 #684A4980, 10px 25px 42px #764B3533',transform:'perspective(1200px) rotateY(-7deg) rotateZ(2deg)'}}>
  <div style={{position:'relative',height:'100%',borderRadius:35,background:'#FFFCF0',overflow:'hidden',color:ink}}>
    <div style={{height:32,padding:'7px 23px 0',display:'flex',justifyContent:'space-between',fontWeight:800,fontSize:13}}>
      <span>09:41</span><div style={{position:'absolute',left:'40%',top:8,width:'20%',height:13,background:'#282634',borderRadius:9}}/>
      <span style={row}><Icon name="wifi" size={13}/> ▰</span>
    </div>
    <div style={{padding:'5px 18px 12px',...row,justifyContent:'space-between',borderBottom:'1px solid #D8D6C8'}}>
      <b style={{fontSize:34,letterSpacing:-2}}>simu</b><b style={{fontSize:12,borderRadius:16,padding:'5px 9px',background:pale}}>MODO OFFLINE</b>
    </div>
    <div style={{padding:'17px 17px 7px'}}>
      {stage<=1 ? <>
        <div style={{height:188,background:stage===0?'#F6BF91':'#BADFC1',borderRadius:23,display:'grid',placeItems:'center',color:stage===0?'#732F39':'#076654'}}>
          {stage===0?<Icon name="wifi" size={91}/>:<Icon name="bus" size={97}/>}
        </div>
        <h3 style={{fontSize:34,letterSpacing:-1.5,lineHeight:1.02,margin:'19px 0 9px'}}>{stage===0?'Sin conexión':'Simu sigue acá'}</h3>
        <div style={{fontSize:18,lineHeight:1.25}}>{stage===0?'No hay acceso a internet.':'Tus líneas y mapas están disponibles.'}</div>
      </> : stage===2 ? <>
        <b style={{fontSize:29}}>Buscar línea</b>
        <div style={{...row,border:'2px solid '+teal,borderRadius:14,padding:12,margin:'12px 0',fontSize:22}}><Icon name="search"/>{'Línea 24'.slice(0,Math.min(8,Math.floor(local/2)+1))}</div>
        {['24','42','72'].map((line,i)=><div key={line} style={{...row,marginBottom:9,padding:'13px 11px',borderRadius:14,background:i===0?'#B9E6CB':'#F2ECDC'}}>
          <Icon name="bus"/><b style={{flex:1,fontSize:22}}>Línea {line}</b><Icon name="arrow" size={18}/></div>)}
      </> : <>
        <h3 style={{fontSize:30,letterSpacing:-1,margin:'0 0 12px'}}>{stage===3?'Línea 24':'¿Cómo llego?'}</h3>
        <MapArt trip={stage>=4} progress={p}/>
        <div style={{...row,padding:'13px 0 5px',fontSize:18,fontWeight:800}}><Icon name={stage===3?'bus':'pin'}/>{stage===3?'Recorrido de línea':'Punto A → Punto B'}</div>
        <small style={{fontSize:13,color:'#655F69'}}>Mapa ilustrativo · Santa Cruz</small>
      </>}
    </div>
    <div style={{position:'absolute',bottom:9,left:'35%',width:'30%',height:4,borderRadius:4,background:'#3D3743'}}/>
  </div>
 </div>;
}
