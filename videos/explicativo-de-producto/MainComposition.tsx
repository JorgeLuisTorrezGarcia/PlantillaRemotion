import * as React from 'react';
import { AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { GridBackdrop, KineticCaptions, LowerThird } from '@framecode/elements';

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

type SpeakerProps = { src: string; size: number };

function CenterSpeakerVideo({ src, size }: SpeakerProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ref = React.useRef<HTMLVideoElement>(null);

  React.useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const sync = () => {
      const time = frame / fps;
      if (video.currentTime !== time) video.currentTime = time;
    };
    if (video.readyState >= 1) {
      sync();
    } else {
      video.addEventListener('loadedmetadata', sync, { once: true });
      return () => video.removeEventListener('loadedmetadata', sync);
    }
  }, [src, frame, fps]);

  const enter = spring({ frame, fps, config: { mass: 0.85, damping: 18, stiffness: 130 } });
  const scale = interpolate(enter, [0, 1], [0.82, 1], clamp);
  return (
    <div style={{
      position: 'absolute', left: '50%', top: '50%', zIndex: 20,
      width: size, height: size, boxSizing: 'border-box', padding: 5, borderRadius: '50%',
      transform: `translate(-50%, -50%) scale(${scale})`,
      opacity: interpolate(enter, [0, 0.75], [0, 1], clamp),
      background: 'linear-gradient(140deg, #7DF4D2, #5EADFF 58%, #9473F7)',
      boxShadow: '0 16px 54px #04081099, 0 0 44px #5EADFF33',
    }}>
      <video ref={ref} src={src} muted playsInline preload="auto" style={{
        display: 'block', width: '100%', height: '100%', objectFit: 'cover',
        borderRadius: '50%', backgroundColor: '#101A29',
      }} />
    </div>
  );
}

type CardProps = {
  title: string;
  description: string;
  imageUrl: string;
  baseAngleDeg: number;
  radiusX: number;
  radiusY: number;
  angularSpeed: number;
};

function OrbitFeatureCard({
  title, description, imageUrl, baseAngleDeg, radiusX, radiusY, angularSpeed,
}: CardProps) {
  const frame = useCurrentFrame();
  const angle = baseAngleDeg * Math.PI / 180 + frame * angularSpeed;
  const depth = Math.sin(angle);
  const x = radiusX * Math.cos(angle);
  const y = radiusY * depth;
  const scale = interpolate(depth, [-1, 1], [0.86, 1.06], clamp);
  const zIndex = Math.round(interpolate(depth, [-1, 1], [10, 30], clamp));

  return (
    <article style={{
      position: 'absolute', left: `calc(50% + ${x}px)`, top: `calc(50% + ${y}px)`,
      transform: `translate(-50%, -50%) scale(${scale})`, zIndex,
      width: 316, boxSizing: 'border-box', overflow: 'hidden', borderRadius: 18,
      border: '1px solid #3B526A', backgroundColor: '#121F30', color: '#F5FAFF',
      boxShadow: '0 12px 32px #03060C88', fontFamily: 'Arial, sans-serif',
    }}>
      <div style={{ height: 140 }}>
        <img src={imageUrl} alt="" style={{
          display: 'block', width: '100%', height: '100%', objectFit: 'cover',
        }} />
      </div>
      <div style={{ padding: '12px 18px 15px' }}>
        <strong style={{ display: 'block', fontSize: 24, lineHeight: 1.15 }}>{title}</strong>
        <p style={{ margin: '6px 0 0', color: '#C6D6E6', fontSize: 18, lineHeight: 1.3 }}>
          {description}
        </p>
      </div>
    </article>
  );
}

// Configuración del proyecto en FrameCode Studio: 1920 × 1080, 30 fps, 300 frames.
export function MainComposition() {
  return (
    <AbsoluteFill style={{ backgroundColor: '#0B0F17' }}>
      <Sequence from={0} durationInFrames={300} style={{ zIndex: 0 }}>
        <GridBackdrop baseColor="#0B0F17" gridColor="#1D3043" glowColor="#245E76"
          cellSize={64} particleCount={24} showGlow={true} />
      </Sequence>
      <Sequence from={0} durationInFrames={300} layout="none">
        <CenterSpeakerVideo src="/media/presentador-centrado.mp4" size={400} />
      </Sequence>
      <Sequence from={0} durationInFrames={300} layout="none">
        <OrbitFeatureCard title="Autenticación" description="Controla quién entra a tu espacio."
          imageUrl="/media/feat-autenticacion.png" baseAngleDeg={0}
          radiusX={560} radiusY={300} angularSpeed={0.018} />
      </Sequence>
      <Sequence from={0} durationInFrames={300} layout="none">
        <OrbitFeatureCard title="Analítica" description="Consulta tus métricas en un panel."
          imageUrl="/media/feat-analitica.png" baseAngleDeg={90}
          radiusX={560} radiusY={300} angularSpeed={0.018} />
      </Sequence>
      <Sequence from={0} durationInFrames={300} layout="none">
        <OrbitFeatureCard title="Automatización" description="Programa las tareas que repites."
          imageUrl="/media/feat-automatizacion.png" baseAngleDeg={180}
          radiusX={560} radiusY={300} angularSpeed={0.018} />
      </Sequence>
      <Sequence from={0} durationInFrames={300} layout="none">
        <OrbitFeatureCard title="Exportación" description="Descarga y comparte tus informes."
          imageUrl="/media/feat-exportacion.png" baseAngleDeg={270}
          radiusX={560} radiusY={300} angularSpeed={0.018} />
      </Sequence>
      <Sequence from={10} durationInFrames={110} style={{ zIndex: 40 }}>
        <LowerThird name="Equipo de producto" role="Guía de la plataforma"
          accentColor="#7DF4D2" align="left" />
      </Sequence>
      <Sequence from={40} durationInFrames={180} style={{ zIndex: 41 }}>
        <KineticCaptions transcript="Controla el acceso, consulta tus métricas, automatiza tareas y comparte tus informes."
          highlightColor="#7DF4D2" fontSize={40} yOffset={48} />
      </Sequence>
    </AbsoluteFill>
  );
}
