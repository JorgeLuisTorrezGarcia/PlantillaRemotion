import React from 'react';
import {Img, staticFile, useCurrentFrame} from 'remotion';
import faces from './face.json';
import timing from './timing.json';

function Mitten({wave, beat}: {wave: boolean; beat: number}) {
  const angle = wave ? -51 + 19 * Math.sin(beat * 2.6) : -6 + 6 * Math.sin(beat);
  return <g transform={`translate(421 363) rotate(${angle})`}>
    <path d="M-5 12Q17 36 57 5" fill="none" stroke="#542E36" strokeWidth="18" strokeLinecap="round"/>
    <path d="M-5 10Q17 32 57 4" fill="none" stroke="#F87664" strokeWidth="12" strokeLinecap="round"/>
    <path d={wave
      ? 'M48 6Q41 -2 39 -15Q39 -23 46 -20L53 -11L51 -29Q52 -37 58 -33L63 -18L63 -36Q67 -43 72 -36L73 -18L77 -30Q84 -35 86 -27L82 -6Q78 17 61 17Z'
      : 'M47 2Q51 -11 59 -13L70 -14L90 -23Q100 -27 101 -20Q101 -16 96 -13L76 -2Q84 2 78 9Q79 16 66 19L55 16Q48 14 47 2Z'}
      fill="#FFF4DB" stroke="#522F35" strokeWidth="3.6" strokeLinejoin="round" />
  </g>;
}

export function Mascot({x,y,size,mode}:{x:number;y:number;size:number;mode:'ask'|'point'|'wave'|'talk'}) {
  const f=useCurrentFrame();
  const beat=f/8.1, talking=timing.energy[f] || 0;
  const point=mode==='point', wave=mode==='wave';
  const pose=Math.max(0,Math.min(24,Math.round(12+(point?6:0)+Math.sin(f/19)*4)));
  const [left,right,mouth]=faces[pose];
  const mouthX=mouth[0]+mouth[2]/2, mouthY=mouth[1]+mouth[3]*.34;
  const blink=Math.min(1,Math.abs((f+32)%102-9)/3);
  const smile=10+talking*37;
  const bob=7*Math.sin(f/10)+2*Math.sin(f/4.8);
  return <div style={{position:'absolute',left:x,top:y,width:size,height:size,
    transform:`translateY(${bob}px) rotate(${Math.sin(f/15)*2+(point?-3:0)}deg)`}}>
    <Img src={staticFile('avatar/'+String(pose).padStart(2,'0')+'.webp')} style={{width:'100%',height:'100%'}}/>
    <svg viewBox="0 0 600 600" style={{position:'absolute',inset:0,width:'100%',height:'100%'}}>
      {[left,right].map(([ex,ey,w,h],i)=>{
        const cx=ex+w*.49,cy=ey+h*.6;
        return <g key={i} transform={`translate(${cx} ${cy}) scale(1 ${.12+.88*blink})`}>
          <ellipse rx="17" ry="21" fill="#FFFAED" stroke="#512E38" strokeWidth="3.4"/>
          <ellipse cx={point?6:1} cy={mode==='ask'?-3:1} rx="9" ry="14" fill="#312334"/>
          <circle cx={point?8:3} cy="-5" r="3.4" fill="white"/>
        </g>;
      })}
      <g transform={`translate(${mouthX} ${mouthY})`}>
        <path d={`M-39 -7 Q-2 5 39 -7 Q34 ${smile} 1 ${smile} Q-27 ${smile} -39 -7Z`} fill="#532639" stroke="#512734" strokeWidth="3"/>
        {smile>19 && <ellipse cx="1" cy={smile-7} rx="14" ry="5" fill="#FB8B85"/>}
      </g>
      <Mitten wave={wave || mode==='talk'} beat={beat}/>
    </svg>
  </div>;
}
