// The film: ten shots, one voice. `voice` false is the trial's other half: same picture, same
// words on screen, no narration.
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Audio, Img, continueRender, delayRender, staticFile, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import * as THREE from 'three';
import {Diorama} from '../../engine/Diorama';
import {Look} from '../../engine/Look';
import {FPS, H, W, clamp01, sstep} from '../../lib';
import {TRAIMIT_LAY} from './cover';
import {Burst, Crack, Today} from './gold';
import {Hall, River, TinRoof} from './journey';
import {ease, hash} from './kit';
import {Inside, Lamps, Torch} from './night';
import {BREAK, DURATION, SHOTS, SNAP, WORDS} from './timeline';

const SHADOW = '0 3px 14px rgba(0,0,0,0.6), 0 1px 3px rgba(0,0,0,0.65)';
const Cover: React.FC = () => (
  <ThreeCanvas width={W} height={H} frameloop="never" shadows gl={{antialias: true, alpha: true, preserveDrawingBuffer: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.15}} camera={{fov: 30, near: 0.5, far: 2000, position: [80, 60, 80]}}>
    <Look c={TRAIMIT_LAY} />
    <Diorama c={TRAIMIT_LAY} />
  </ThreeCanvas>
);

type Id = keyof typeof SHOTS;
const VIEW: Record<Id, React.FC<{t: number}>> = {cover: Cover, hall: Hall, inside: Inside, torch: Torch, lamps: Lamps, river: River, tin: TinRoof, crack: Crack, burst: Burst, today: Today};
const IDS = Object.keys(SHOTS) as Id[];
/** where the words sit in each shot, px from the top */
const TOP: Record<Id, number> = {cover: 300, hall: 285, inside: 285, torch: 1215, lamps: 285, river: 290, tin: 270, crack: 290, burst: 290, today: 285};

/** The hall ends under the trowel: dark strokes of plaster drawn over the lens. */
const Strokes: React.FC<{t: number}> = ({t}) => (
  <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>
    <defs>
      <filter id="rough" x="-20%" y="-20%" width="140%" height="140%">
        <feTurbulence type="fractalNoise" baseFrequency="0.012 0.03" numOctaves="3" seed="4" />
        <feDisplacementMap in="SourceGraphic" scale="70" />
      </filter>
    </defs>
    <g filter="url(#rough)" fill="none" strokeLinecap="round">
      {Array.from({length: 7}, (_, i) => {
        const k = ease(10.95 + i * 0.075, 11.45 + i * 0.045, t);
        const y = 1960 - i * 330;
        const d = i % 2 ? `M1250 ${y} Q540 ${y - 190} -170 ${y + 40}` : `M-170 ${y} Q540 ${y - 190} 1250 ${y + 40}`;
        if (k <= 0) return null;
        const dash = {pathLength: 1, strokeDasharray: `${k} 2`};
        return (
          <g key={i}>
            <path d={d} stroke={['#6b5038', '#755939', '#624a33'][i % 3]} strokeWidth={430} {...dash} />
            {/* the ridges the trowel leaves, lit from above */}
            {Array.from({length: 15}, (_, j) => (
              <path key={j} d={d} transform={`translate(0 ${-195 + j * 28 + 12 * hash(i * 15 + j)})`} strokeLinecap="butt" stroke={j % 2 ? '#a8845a' : '#3d2c1e'} strokeOpacity={(0.12 + 0.4 * hash(i * 15 + j, 1)) * (j % 2 ? 1.15 - j / 18 : 0.45 + j / 24)} strokeWidth={4 + 17 * hash(i * 15 + j, 2)} {...dash} />
            ))}
          </g>
        );
      })}
    </g>
  </svg>
);

const Words: React.FC<{t: number}> = ({t}) => (
  <>
    {WORDS.map((w, i) => {
      const next = WORDS[i + 1];
      const out = next && next.t0 - w.t1 < 0.55 ? next.t0 - 0.03 : w.t1 + 0.5;
      const start = Math.max(w.t0 - 0.06, 3.02);
      const a = sstep(start, start + 0.22, t) * (1 - sstep(out - 0.14, out, t));
      if (a < 0.01) return null;
      const id = IDS.slice().reverse().find((s) => w.t0 >= SHOTS[s][0] - 0.05)!;
      const year = w.text.match(/^(.*)\nพ\.ศ\. (\d+)$/);
      return (
        <div key={i} style={{position: 'absolute', left: 100, right: 100, top: TOP[id], textAlign: 'center', fontFamily: "'Kanit', sans-serif", color: '#fff', textShadow: w.t0 > SNAP && w.t0 < BREAK ? `0 0 34px rgba(70,28,0,0.95), 0 0 12px rgba(70,28,0,0.9), ${SHADOW}` : SHADOW, opacity: a, transform: `translateY(${(1 - sstep(start, start + 0.3, t)) * 18}px)`}}>
          {year ? (
            <>
              <div style={{fontSize: 58, fontWeight: 500, color: '#f6cf73'}}>{year[1]} พ.ศ.</div>
              <div style={{fontSize: 210, fontWeight: 700, lineHeight: 1}}>{year[2]}</div>
            </>
          ) : (
            <div style={{fontSize: 74, fontWeight: 600, lineHeight: 1.24, whiteSpace: 'pre-line'}}>{w.text}</div>
          )}
        </div>
      );
    })}
  </>
);

export const TraimitFilm: React.FC<{voice?: boolean}> = ({voice = true}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const [handle] = useState(() => delayRender('Loading Kanit'));
  const [ready, setReady] = useState(false);
  useEffect(() => {
    // the street signs are painted with Kanit, so nothing is drawn before it is in
    Promise.all(['400', '500', '600', '700'].map((w) => document.fonts.load(`${w} 40px Kanit`, 'ไทย 0123'))).then(() => setReady(true));
  }, []);
  useEffect(() => {
    if (ready) continueRender(handle);
  }, [ready, handle]);
  if (!ready) return null;
  const intro = sstep(0, 0.25, t + 0.2) * (1 - sstep(2.55, 3, t));
  const end = sstep(56.2, 57.2, t);
  return (
    <AbsoluteFill style={{background: '#1a1210'}}>
      {IDS.map((id, i) => {
        const [a, b] = SHOTS[id];
        if (t < a || t >= b) return null;
        const V = VIEW[id];
        const prev = i > 0 ? SHOTS[IDS[i - 1]][1] : 0;
        // each shot comes up over the last; the river opens the tin roof from its own sun
        const k = i === 0 ? 1 : clamp01((t - a) / Math.max(0.05, prev - a));
        const iris = id === 'tin' && k < 1;
        const r = 230 + 1500 * ease(0, 1, k);
        return (
          <AbsoluteFill key={id} style={iris ? {opacity: sstep(0, 0.3, k), WebkitMaskImage: `radial-gradient(circle at 540px 760px, black ${r - 160}px, transparent ${r}px)`, maskImage: `radial-gradient(circle at 540px 760px, black ${r - 160}px, transparent ${r}px)`} : {opacity: sstep(0, 1, k)}}>
            <V t={t} />
          </AbsoluteFill>
        );
      })}
      {t > 10.9 && t < 12.3 && <div style={{position: 'absolute', inset: 0, opacity: 1 - sstep(11.72, 12.3, t)}}><Strokes t={t} /></div>}
      {/* the light that gets out when the shell goes */}
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 45% at 50% 52%, rgba(255,226,150,0.95), rgba(255,170,60,0.4) 55%, rgba(255,150,40,0) 100%)', mixBlendMode: 'screen', opacity: 0.75 * sstep(BREAK - 0.35, BREAK + 0.12, t) * (1 - sstep(BREAK + 0.2, BREAK + 1.3, t))}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 85% 70% at 50% 52%, rgba(0,0,0,0) 58%, rgba(0,0,0,0.34) 100%)'}} />
      <div style={{position: 'absolute', inset: 0, opacity: 0.06, mixBlendMode: 'overlay', backgroundImage: `url(${staticFile('grain.png')})`, backgroundPosition: `${(frame * 137) % 512}px ${(frame * 229) % 512}px`}} />
      <Img src={staticFile('grain.png')} style={{display: 'none'}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(5,10,25,0.5) 0%, rgba(5,10,25,0.24) 22%, rgba(5,10,25,0) 36%)'}} />
      {intro > 0 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 470, textAlign: 'center', fontFamily: "'Kanit', sans-serif", color: '#fff', textShadow: SHADOW, opacity: intro, transform: `scale(${1 + t * 0.02})`}}>
          <div style={{fontSize: 40, fontWeight: 500, letterSpacing: 6, color: '#f6cf73'}}>ตำนานใน 1 นาที</div>
          <div style={{fontSize: 132, fontWeight: 700, lineHeight: 1.15}}>หลวงพ่อทองคำ</div>
          <div style={{fontSize: 50, fontWeight: 400}}>ใครจะไปเชื่อ ว่ารอดเพราะปูนขาว</div>
        </div>
      )}
      <Words t={t} />
      {end > 0 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 262, textAlign: 'center', fontFamily: "'Kanit', sans-serif", color: '#fff', textShadow: SHADOW, opacity: end, transform: `translateY(${(1 - end) * 26}px)`}}>
          <div style={{fontSize: 42, fontWeight: 500, letterSpacing: 3, color: '#f6cf73'}}>วัดไตรมิตรวิทยาราม เยาวราช</div>
          <div style={{fontSize: 132, fontWeight: 700, lineHeight: 1.15}}>หลวงพ่อทองคำ</div>
          <div style={{fontSize: 46, fontWeight: 400}}>ทอง 5.5 ตัน ที่เคยซ่อนอยู่ในปูนขาว</div>
        </div>
      )}
      <Audio src={staticFile(voice ? 'soundtrack_traimit.wav' : 'soundtrack_traimit_novoice.wav')} />
    </AbsoluteFill>
  );
};
export const TRAIMIT_FRAMES = DURATION * FPS;
