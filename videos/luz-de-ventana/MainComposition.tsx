import * as React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';

// FrameCode Studio: 1080 × 1920 · 30 fps · 450 frames.
// Sustituye /media/foto-a.jpg y /media/foto-b.jpg por tus fotos, con el objeto
// alineado en ambas tomas. El origen de la luz se edita en LightArrow.side.
const left = 60;
const width = 840;
const height = 600;
const fontFamily = 'Arial, sans-serif';

function Question({ text }: { text: string }) {
  return (
    <h1 style={{
      position: 'absolute', top: 82, left, width, margin: 0, color: '#F9FAFC',
      fontFamily, fontWeight: 800, fontSize: 68, lineHeight: 1.06, letterSpacing: -2,
    }}>
      {text}
    </h1>
  );
}

type PhotoProps = { src: string; top: number; label: string };

function PhotoPanel({ src, top, label }: PhotoProps) {
  return (
    <figure style={{
      position: 'absolute', top, left, width, height, margin: 0,
      overflow: 'hidden', borderRadius: 18, backgroundColor: '#151B22',
    }}>
      <img src={src} alt={label} style={{
        width: '100%', height: '100%', display: 'block',
        objectFit: 'cover', objectPosition: '50% 50%',
      }} />
      <figcaption style={{
        position: 'absolute', top: 20, left: 20, padding: '8px 20px',
        borderRadius: 10, backgroundColor: '#10151C', color: '#FFFFFF',
        fontFamily, fontSize: 42, fontWeight: 700, lineHeight: 1.1,
      }}>
        {label}
      </figcaption>
    </figure>
  );
}

type ArrowProps = { side: 'izquierda' | 'derecha'; top: number; color: string };

function LightArrow({ side, top, color }: ArrowProps) {
  const path = 'M 42 188 Q 128 150 292 260 M 265 202 L 292 260 L 229 252';
  return (
    <svg viewBox="0 0 840 600" width={width} height={height}
      style={{ position: 'absolute', left, top, pointerEvents: 'none' }}
      aria-label={`Luz desde la ${side}`}>
      <g transform={side === 'derecha' ? 'translate(840 0) scale(-1 1)' : undefined}
        fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d={path} stroke="#10151C" strokeWidth={16} />
        <path d={path} stroke={color} strokeWidth={9} />
      </g>
    </svg>
  );
}

export function MainComposition() {
  return (
    <AbsoluteFill style={{ backgroundColor: '#0B0F17' }}>
      <Sequence from={0} durationInFrames={90} layout="none">
        <Question text="¿Cuál publicarías?" />
      </Sequence>
      <Sequence from={0} durationInFrames={90} layout="none">
        <PhotoPanel src="/media/foto-a.jpg" top={270} label="A" />
      </Sequence>
      <Sequence from={0} durationInFrames={90} layout="none">
        <PhotoPanel src="/media/foto-b.jpg" top={898} label="B" />
      </Sequence>
      <Sequence from={90} durationInFrames={120} layout="none">
        <Question text="Solo lo acerqué a la ventana" />
      </Sequence>
      <Sequence from={90} durationInFrames={120} layout="none">
        <PhotoPanel src="/media/foto-b.jpg" top={490} label="B" />
      </Sequence>
      <Sequence from={90} durationInFrames={120} layout="none">
        <LightArrow side="izquierda" top={490} color="#FFE08A" />
      </Sequence>
      <Sequence from={210} durationInFrames={30} layout="none">
        <PhotoPanel src="/media/foto-a.jpg" top={490} label="Luz de techo" />
      </Sequence>
      <Sequence from={240} durationInFrames={30} layout="none">
        <PhotoPanel src="/media/foto-b.jpg" top={490} label="Luz de ventana" />
      </Sequence>
      <Sequence from={270} durationInFrames={30} layout="none">
        <PhotoPanel src="/media/foto-a.jpg" top={490} label="Luz de techo" />
      </Sequence>
      <Sequence from={300} durationInFrames={60} layout="none">
        <PhotoPanel src="/media/foto-b.jpg" top={490} label="Luz de ventana" />
      </Sequence>
      <Sequence from={360} durationInFrames={90} layout="none">
        <Question text="¿Cambiaste de opinión?" />
      </Sequence>
      <Sequence from={360} durationInFrames={90} layout="none">
        <PhotoPanel src="/media/foto-a.jpg" top={270} label="A" />
      </Sequence>
      <Sequence from={360} durationInFrames={90} layout="none">
        <PhotoPanel src="/media/foto-b.jpg" top={898} label="B" />
      </Sequence>
    </AbsoluteFill>
  );
}
