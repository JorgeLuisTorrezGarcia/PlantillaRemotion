import * as React from 'react';
import { AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { AnimatedTitle, BrowserMockup, CallToActionBadge, GridBackdrop, KineticCaptions, LowerThird } from '@framecode/elements';

// FrameCode Studio · 1920 × 1080 · 30 fps · 1350 frames.
// Cada prop narration pertenece al bloque editorial que empieza en su Sequence.
// Los bloques silenciosos llevan narration="". El host puede sintetizar el guion por separado.
const ink = '#EAF5F9';
const green = '#10B981';
const blue = '#2563EB';
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const panel: React.CSSProperties = {
  position: 'absolute', left: 140, top: 115, width: 1640, height: 625,
  overflow: 'hidden', borderRadius: 34, border: '2px solid #30465B',
  background: '#101C2A', color: ink, fontFamily: 'Arial, sans-serif',
  boxShadow: '0 26px 80px #03091280',
};
const tag: React.CSSProperties = {
  color: '#7BE4C0', fontSize: 24, fontWeight: 700, letterSpacing: 2,
};
type Script = { narration: string };

function BusIcon() {
  return (
    <svg viewBox="0 0 160 120" width={160} height={120} aria-label="Micro urbano">
      <rect x="10" y="21" width="140" height="80" rx="21" fill={green} />
      <path d="M20 39h81v31H20z M108 39h25l8 31h-33z" fill="#102639" />
      <path d="M48 39v31m26-31v31" stroke={green} strokeWidth="6" />
      <rect x="18" y="80" width="18" height="6" rx="3" fill="#D2FFF0" />
      <circle cx="44" cy="99" r="13" fill="#091421" stroke="#9FECD2" strokeWidth="5" />
      <circle cx="119" cy="99" r="13" fill="#091421" stroke="#9FECD2" strokeWidth="5" />
    </svg>
  );
}

function HookScene({ question, title, narration }: Script & { question: string; title: string }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const entry = spring({ frame, fps, config: { damping: 17, stiffness: 120 } });
  return (
    <div data-narration={narration} style={{ ...panel, top: 180, height: 650 }}>
      <div style={{ position: 'absolute', inset: '40px 70px 295px' }}>
        <AnimatedTitle title={title} subtitle="Santa Cruz de la Sierra" accentColor="#10B981" fontSize={78} />
      </div>
      <div style={{ position: 'absolute', top: 400, left: 360, display: 'flex', gap: 42, alignItems: 'center' }}>
        <BusIcon />
        <div style={{ background: blue, padding: '22px 42px', borderRadius: '36px 36px 36px 6px',
          fontSize: 52, fontWeight: 700, transform: 'translateY(' + (1-entry)*65 + 'px) scale(' + (0.85+entry*0.15) + ')' }}>
          {question}
        </div>
      </div>
    </div>
  );
}

function IntroScene({ title, narration }: Script & { title: string }) {
  return (
    <div data-narration={narration} style={{ ...panel, boxSizing: 'border-box', padding: '80px 95px' }}>
      <div style={tag}>SIMU ASISTENTE · SANTA CRUZ</div>
      <h1 style={{ fontSize: 94, margin: '55px 0 32px', letterSpacing: -4 }}>{title}</h1>
      <p style={{ fontSize: 42, margin: 0 }}>Consultas en lenguaje natural</p>
    </div>
  );
}

function Streets() {
  return (
    <g fill="none" stroke="#304357" strokeWidth="4">
      <ellipse cx="400" cy="228" rx="122" ry="77" />
      <ellipse cx="400" cy="228" rx="219" ry="141" />
      <ellipse cx="400" cy="228" rx="320" ry="214" />
      <path d="M0 35l800 385 M30 430L760 0 M350 0l100 432 M0 272l800-72 M250 0L40 430 M790 0L560 430" />
    </g>
  );
}

type MapProps = Script & { question: string; result: string; lineMode: boolean };

function RouteScene({ narration, question, result, lineMode }: MapProps) {
  const frame = useCurrentFrame();
  const query = question.slice(0, Math.floor(interpolate(frame, [0, 40], [0, question.length], clamp)));
  const answer = interpolate(frame, [43, 58], [0, 1], clamp);
  const drawn = interpolate(frame, [58, lineMode ? 185 : 194], [0, 1], clamp);
  const path = lineMode
    ? 'M94 334 L192 302 L288 206 L420 206 L530 110 L680 82'
    : 'M94 334 L198 334 L294 240 L408 240 L535 112 L680 82';
  return (
    <div data-narration={narration} style={panel}>
      <BrowserMockup url="simu.movilidad" />
      <div style={{ position: 'absolute', inset: '62px 0 0', backgroundColor: '#101C2A',
        padding: '48px 55px', display: 'grid', gridTemplateColumns: '585px 1fr', gap: 52 }}>
        <div>
          <div style={tag}>SIMU · CONSULTA DE RUTAS</div>
          <div style={{ margin: '32px 0 30px', minHeight: 88, background: '#204CAB', borderRadius: 22,
            padding: '18px 26px', fontSize: 37, lineHeight: 1.2, fontWeight: 700 }}>{query}</div>
          <div style={{ opacity: answer, transform: 'translateY(' + (1-answer)*18 + 'px)',
            padding: '20px 24px', borderLeft: '6px solid #10B981', background: '#192C3D' }}>
            <div style={tag}>{lineMode ? 'RECORRIDO SELECCIONADO' : 'RUTA SUGERIDA'}</div>
            <div style={{ marginTop: 12, fontSize: 33 }}>{result}</div>
          </div>
        </div>
        <svg viewBox="0 0 800 430" width="100%" height="430" style={{ borderRadius: 22, backgroundColor: '#142436' }}>
          <Streets />
          <path d={path} fill="none" stroke="#476C85" strokeWidth="7" strokeDasharray="6 12" />
          <path d={path} pathLength="1" fill="none" stroke={lineMode ? '#649AFF' : green}
            strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1 1" strokeDashoffset={1-drawn} />
          <g fill="#F1FCFF" stroke="#122234" strokeWidth="5">
            <circle cx="94" cy="334" r="12" /><circle cx="680" cy="82" r="12" />
          </g>
          <g fill={ink} fontSize="26" fontWeight="700" stroke="#142436" strokeWidth="6" paintOrder="stroke">
            <text x="55" y="385">{lineMode ? 'Centro' : 'UAGRM (La Gabriel)'}</text>
            <text x="730" y="55" textAnchor="end">{lineMode ? 'Equipetrol' : 'Ventura Mall'}</text>
            {lineMode && <text x="315" y="178">Anillos</text>}
          </g>
          <text x="775" y="409" textAnchor="end" fill="#ACBECF" fontSize="19">Mapa esquemático</text>
        </svg>
      </div>
    </div>
  );
}

type ParkProps = Script & { question: string; message: string; startOffset: number };
function ParkAlertRadar({ narration, question, message, startOffset }: ParkProps) {
  const frame = useCurrentFrame() + startOffset;
  // El extremo inferior del pin pasa por x=476 en el frame global 990.
  const x = interpolate(frame, [0,210,254], [95,476,548], clamp);
  const active = frame >= 210;
  return (
    <div data-narration={narration} style={{ ...panel, display: 'flex', alignItems: 'center', justifyContent: 'space-evenly' }}>
      <div style={{ width: 630 }}>
        <div style={tag}>SIMU · ALERTA DE LLEGADA</div>
        <p style={{ fontSize: 49, lineHeight: 1.15, fontWeight: 700 }}>{question}</p>
        <div style={{ fontSize: 30, lineHeight: 1.25, padding: 24, borderRadius: 18,
          color: active ? '#05281D' : ink, backgroundColor: active ? green : '#23374C' }}>
          {active ? message : 'Siguiendo tu ubicación…'}
        </div>
      </div>
      <svg width="830" height="480" viewBox="0 0 800 430" style={{ background: '#142436', borderRadius: 24 }}>
        <Streets />
        <circle cx="600" cy="230" r="124" fill={active ? '#184C40' : '#1B3341'} stroke={green}
          strokeWidth="4" strokeDasharray="9 8" />
        <path d="M95 230H600" stroke="#6899ED" strokeWidth="4" strokeDasharray="7 10" />
        <circle cx="600" cy="230" r="12" fill={green} />
        <text x="600" y="78" fill="#9AEACB" textAnchor="middle" fontSize="27">2 cuadras</text>
        <text x="600" y="284" fill={ink} textAnchor="middle" fontSize="28" fontWeight="700">Parque Urbano</text>
        <g transform={'translate(' + x + ' 230)'}>
          <path d="M0 0 Q-25 -30 -25 -44 A25 25 0 1 1 25 -44 Q25 -30 0 0Z" fill={blue} stroke="white" strokeWidth="3" />
          <circle cy="-44" r="8" fill="white" />
        </g>
      </svg>
    </div>
  );
}

function BrandSignoff({ narration, label }: Script & { label: string }) {
  return (
    <div data-narration={narration} style={{ position: 'absolute', left: 140, top: 90,
      display: 'flex', alignItems: 'center', gap: 30, color: ink, font: '700 54px Arial, sans-serif' }}>
      <BusIcon />{label}
    </div>
  );
}

export const MainComposition: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#0B0F17' }}>
      <Sequence from={0} durationInFrames={1350}>
        <GridBackdrop baseColor="#0B0F17" gridColor="#1D3043" glowColor="#173C55" cellSize={64} particleCount={0} showGlow={true} />
      </Sequence>
      <Sequence from={0} durationInFrames={75}>
        <HookScene narration="" title="¿Qué micro tomar hoy?" question="¿Qué micro tomo?" />
      </Sequence>
      <Sequence from={75} durationInFrames={195}>
        <IntroScene narration="¿No sabés qué micro tomar? ¡Preguntale a Simu como si estuvieras hablando con un amigo!" title="¿No sabés qué micro tomar?" />
      </Sequence>
      <Sequence from={75} durationInFrames={195}>
        <LowerThird name="Simu Conversacional" role="Consultas de rutas en Santa Cruz" accentColor="#10B981" align="left" />
      </Sequence>
      <Sequence from={75} durationInFrames={195}>
        <KineticCaptions transcript="¿No sabés qué micro tomar? ¡Preguntale a Simu como si estuvieras hablando con un amigo!" highlightColor="#10B981" fontSize={48} yOffset={340} />
      </Sequence>
      <Sequence from={270} durationInFrames={240}>
        <RouteScene narration="Podés decirle: ¿Qué micro me lleva de la Gabriel al Ventura Mall?" question="¿Qué micro me lleva de la Gabriel al Ventura Mall?" result="UAGRM (La Gabriel) → Ventura Mall" lineMode={false} />
      </Sequence>
      <Sequence from={270} durationInFrames={195}>
        <KineticCaptions transcript="Podés decirle: ¿Qué micro me lleva de la Gabriel al Ventura Mall?" highlightColor="#10B981" fontSize={48} yOffset={340} />
      </Sequence>
      <Sequence from={510} durationInFrames={270}>
        <RouteScene narration="o simplemente: Mostrame la 72. Simu entiende tus preguntas y las referencias de Santa Cruz." question="Mostrame la 72" result="Línea 72" lineMode={true} />
      </Sequence>
      <Sequence from={510} durationInFrames={270}>
        <KineticCaptions transcript="o simplemente: Mostrame la 72. Simu entiende tus preguntas y las referencias de Santa Cruz." highlightColor="#10B981" fontSize={48} yOffset={340} />
      </Sequence>
      <Sequence from={780} durationInFrames={225}>
        <ParkAlertRadar narration="Y si no querés pasarte de tu destino, pedile: Avísame cuando esté a dos cuadras del Parque Urbano." question="Avísame cuando esté a dos cuadras del Parque Urbano" message="¡Alerta activada! Te avisamos a 2 cuadras del Parque Urbano" startOffset={0} />
      </Sequence>
      <Sequence from={1005} durationInFrames={75}>
        <ParkAlertRadar narration="" question="Avísame cuando esté a dos cuadras del Parque Urbano" message="¡Alerta activada! Te avisamos a 2 cuadras del Parque Urbano" startOffset={225} />
      </Sequence>
      <Sequence from={780} durationInFrames={225}>
        <KineticCaptions transcript="Y si no querés pasarte de tu destino, pedile: Avísame cuando esté a dos cuadras del Parque Urbano." highlightColor="#10B981" fontSize={48} yOffset={340} />
      </Sequence>
      <Sequence from={1080} durationInFrames={270}>
        <BrandSignoff narration="¡Así de fácil! Con Simu, moverte por la ciudad empieza con una pregunta." label="Simu · Santa Cruz" />
      </Sequence>
      <Sequence from={1110} durationInFrames={240}>
        <CallToActionBadge headline="Moverte por Santa Cruz empieza con una pregunta" ctaText="Preguntale a Simu" domain="simu.movilidad" />
      </Sequence>
      <Sequence from={1080} durationInFrames={165}>
        <KineticCaptions transcript="¡Así de fácil! Con Simu, moverte por la ciudad empieza con una pregunta." highlightColor="#10B981" fontSize={48} yOffset={340} />
      </Sequence>
    </AbsoluteFill>
  );
};
