import React from 'react';
import {AbsoluteFill, Audio, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Mascot} from './Mascot';
import {Phone,Icon} from './Phone';
import timing from './timing.json';

const options={extrapolateLeft:'clamp',extrapolateRight:'clamp'} as const;
const plum='#302636', green='#006859';
const font=staticFile('fonts/Bricolage.ttf');
function Plaza(){
  return <svg width="1280" height="285" viewBox="0 0 1280 285" style={{position:'absolute',bottom:63,left:0}}>
    <defs>
      <pattern id="facade" width="13" height="12" patternUnits="userSpaceOnUse"><rect x="3" y="3" width="4" height="5" fill="#AA6654" opacity=".37"/></pattern>
      <g id="palm"><path d="M-3 0 Q7 -25 0 -52 L4 -53 Q14 -28 5 0Z"/><path d="M2 -54Q-18 -75 -35 -55Q-12 -64 2 -52Q-22 -56 -28 -35Q-10 -51 2 -51Q-4 -76 4 -82Q9 -70 5 -54Q23 -73 39 -54Q20 -61 6 -51Q31 -50 31 -32Q22 -45 4 -51Z"/></g>
    </defs>
    <path d="M0 227Q150 200 301 229T633 211Q836 184 1012 223T1280 193V285H0Z" fill="#D1BA83"/>
    <g fill="#C98B70">
      <path d="M0 267v-52h34v-22h59v12h28v-34h61v42h41v-25h69v30h83v-40h51v51h70v-16h95v54z"/>
      <path d="M859 268v-53h43v-31h54v49h41v-68h56v41h40v-20h62v28h45v-37h50v22h30v69z"/>
      <path d="M498 269v-82h12v-37h7v-17l7-15 7 15v17h7v37h12v22l32-24 32 24v-22h12v-37h7v-17l7-15 7 15v17h7v37h12v82z"/>
    </g>
    <path d="M0 264v-34h36v-22h56v20h90v-8h72v44zm922 2v-44h35v15h44v-57h52v30h38v56z" fill="url(#facade)"/>
    <g fill="#829071"><use href="#palm" transform="translate(450 256) scale(.8)"/><use href="#palm" transform="translate(697 257) scale(.9)"/><use href="#palm" transform="translate(742 253) scale(.68)"/><use href="#palm" transform="translate(60 266) scale(.8)"/></g>
    <path d="M0 262Q260 244 545 261T1011 252Q1155 244 1280 258V285H0Z" fill="#C7AD80"/>
  </svg>;
}
function Label({children}:{children:React.ReactNode}){
 return <div style={{display:'flex',alignItems:'center',gap:9,fontSize:16,fontWeight:750,letterSpacing:1.6,color:green}}><span style={{width:26,height:3,background:green}}/>{children}</div>;
}

export function MainComposition(){
 const f=useCurrentFrame(),{fps}=useVideoConfig(), cues=timing.cues;
 const step=Math.max(0,cues.filter(c=>c.from<=f).length-1);
 const end=f>=cues[5].from;
 const reveal=spring({frame:Math.max(0,f-cues[5].from),fps,config:{damping:23,stiffness:115}});
 const zoom=interpolate(f,[cues[2].from-9,cues[2].from+7],[0,1],options);
 const titles=[['¿Sin','internet?'],['¡Tranqui!','Simu sigue.'],['Buscá','tu línea.'],['Mirá su','recorrido.'],['Del punto A','al punto B.']];
 const headlines=titles[Math.min(step,4)];
 const hints=['SIN SEÑAL','MODO SIN CONEXIÓN','LÍNEAS DE MICRO','RECORRIDO EN EL MAPA','RUTA ENTRE DOS PUNTOS'];
 const letterIn=spring({frame:Math.max(0,f-(step===0?0:cues[step].from)),fps,config:{damping:22,stiffness:190}});
 const size=355+reveal*141;
 const gx=225-zoom*45+reveal*(500+zoom*45),gy=279-reveal*176;
 return <AbsoluteFill style={{background:'#FCEBCB'}}>
   <style>{`@font-face{font-family:SimuDisplay;src:url("${font}") format("truetype");font-weight:200 800;}`}</style>
   <Audio src={staticFile('voz.wav')}/><Audio src={staticFile('musica.wav')} volume={.105}/>
   <div style={{width:1280,height:720,transform:'scale(1.5)',transformOrigin:'top left',overflow:'hidden',position:'relative',
     fontFamily:'SimuDisplay, sans-serif',color:plum,background:'linear-gradient(127deg,#FFF4DB 2%,#FFE9C4 54%,#FFCA94 100%)'}}>
     <div style={{position:'absolute',left:684,top:69,width:560,height:560,borderRadius:'50%',background:'linear-gradient(155deg,#FFC26E,#FF9477)'}}/>
     <svg viewBox="0 0 1280 720" style={{position:'absolute',inset:0,width:'100%',height:'100%'}} fill="none">
       <g stroke="#CD7B56" opacity=".28" strokeWidth="1.5"><circle cx="964" cy="349" r="295"/><circle cx="964" cy="349" r="313"/></g>
       <path d="M550 435Q500 374 548 336T669 341Q717 365 737 316" stroke="#C2765B" strokeWidth="3" strokeDasharray="4 10" opacity=".65"/>
     </svg>
     <Plaza/>
     <div style={{position:'absolute',top:20,left:58,right:58,height:49,borderBottom:'1px solid #AD987A',display:'flex',alignItems:'flex-start',justifyContent:'space-between'}}>
       <b style={{fontSize:38,lineHeight:1,letterSpacing:-2.8}}>simu<span style={{color:green}}>.</span></b>
       <div style={{display:'flex',alignItems:'center',gap:7,fontSize:17,fontWeight:650,marginTop:6}}><Icon name="pin" size={17}/>Santa Cruz de la Sierra</div>
     </div>
     {!end && <div style={{position:'absolute',left:65,top:105,transform:'translateY('+((1-letterIn)*9)+'px)'}}>
       <Label>{hints[Math.min(step,4)]}</Label>
       <div style={{fontSize:91,lineHeight:.92,letterSpacing:-5.8,fontWeight:800,marginTop:17}}>
         {headlines[0]}<br/><span style={{color:green}}>{headlines[1]}</span>
       </div>
     </div>}
     {end && <div style={{position:'absolute',left:66,top:173,opacity:Math.min(1,reveal*1.8),transform:'translateY('+((1-reveal)*18)+'px)'}}>
       <div style={{fontSize:87,fontWeight:800,lineHeight:.98,letterSpacing:-5}}>
         Simu: tu ciudad,<br/><span style={{color:green}}>incluso sin<br/>internet</span>
       </div>
     </div>}
     <div style={{position:'absolute',left:gx+size*.16,top:gy+size*.91,width:size*.68,height:15,borderRadius:'50%',background:'#715644',opacity:.17,filter:'blur(6px)'}}/>
     {reveal<.995 && <div style={{position:'absolute',left:805-57*zoom+reveal*600,top:109+zoom*4,
       opacity:Math.max(0,1-reveal),transform:'scale('+(1+.088*zoom)+')',transformOrigin:'50% 40%'}}>
       <Phone stage={Math.min(step,4)}/>
     </div>}
     <Mascot x={gx} y={gy} size={size} mode={end?'wave':step===0?'ask':step===1?'talk':'point'}/>
     <div style={{position:'absolute',bottom:0,left:0,right:0,height:62,padding:'0 60px',display:'flex',alignItems:'center',justifyContent:'space-between',
       background:'#2D293A',color:'#FFEFCE',fontSize:17,fontWeight:680}}>
       {end?<><span>Simu · Movilidad urbana</span><span style={{color:'#ABDBB6'}}>Santa Cruz, Bolivia</span></>:
       ['Sin conexión','Buscar línea','Ver recorrido','Navegar de A a B'].map((s,i)=>{
         const active=i===Math.max(0,step-1);
         return <div key={s} style={{display:'flex',gap:11,alignItems:'center',color:active?'#FFF3D4':'#C0B8BB'}}>
           <span style={{width:active?27:9,height:9,borderRadius:9,background:active?'#FFAD7E':'#706775'}}/>{s}
         </div>;
       })}
     </div>
   </div>
 </AbsoluteFill>;
}
