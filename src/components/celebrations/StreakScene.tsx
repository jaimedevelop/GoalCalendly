import { useId, useState, useSyncExternalStore, type CSSProperties } from 'react';
import { RotateCcw } from 'lucide-react';

import shootingStarWebm from '../../assets/celebrations/shooting-star.webm';
import shootingStarMp4 from '../../assets/celebrations/shooting-star.mp4';
import shootingStarPoster from '../../assets/celebrations/shooting-star.webp';

const milestones = {
  3: ['shooting star', 'Shooting star'],
  5: ['rocket launch', 'You are taking off'],
  7: ['confetti burst', 'A whole week of wins'],
} as const;

const reducedMotionQuery = '(prefers-reduced-motion: reduce)';

function subscribeToReducedMotion(onChange: () => void) {
  const media = window.matchMedia(reducedMotionQuery);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
}

function ShootingStars() {
  const reducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    () => window.matchMedia(reducedMotionQuery).matches,
    () => true,
  );

  return reducedMotion
    ? <img className="shooting-star" src={shootingStarPoster} alt="" />
    : <video className="shooting-star" autoPlay muted playsInline poster={shootingStarPoster}>
        <source src={shootingStarWebm} type="video/webm" />
        <source src={shootingStarMp4} type="video/mp4" />
      </video>;
}

function OrbitFlight() {
  const id = useId();
  return <svg viewBox="0 0 360 210" className="streak-poster">
    <defs>
      <linearGradient id={id+'steel'}><stop stopColor="#637587"/><stop offset=".32" stopColor="#faf5e8"/><stop offset=".55" stopColor="#c6d2d3"/><stop offset="1" stopColor="#63737a"/></linearGradient>
      <linearGradient id={id+'fire'} x2="0" y2="1"><stop stopColor="#fff5c9"/><stop offset=".35" stopColor="#ffa856"/><stop offset="1" stopColor="#fd6954" stopOpacity=".08"/></linearGradient>
    </defs>
    <g className="launch-site">
      <path d="m0 181 59-8 49 4 54-9 83 9 60-8 55 6v35H0" fill="#182e3a"/>
      <g stroke="#89a1a3" strokeWidth="2" fill="none">
        <path d="M143 184V62h12v122m-12-9 12-15-12-15 12-15-12-15 12-15-12-15 12-15m0 22h23m-23 7h19"/>
      </g>
      <path d="M163 179h42v7h-5v13h-5v-13h-22v13h-5v-13h-5z" fill="#85959a"/>
    </g>
    <g className="streak-rocket">
      <path className="starship-flame" d="M175 173q-2 24 9 59 10-31 9-59z" fill={`url(#${id}fire)`}/>
      <path d="M175 175v-80h18v80zM175 93V70q0-17 9-30 9 13 9 30v23z" fill={`url(#${id}steel)`}/>
      <path d="M184 40q8 14 8 31v22h-6V69q1-18-2-29" fill="#23303b"/>
      <path d="m176 62-5 11v5l5-3m16-13 5 11v5l-5-3m-16 5-7 13v4l7-3m16-14 7 13v4l-7-3" fill="#94a5ab"/>
      <path d="M173 97h22m-21 4h20m-19 52h18m-18 16h18" stroke="#50616d"/>
    </g>
    {[-1,1].map(side => <g key={side} transform={`translate(184 182) scale(${side} 1)`}><g className="launch-cloud" fill="#cdd4cf">
      <ellipse cx="15" cy="2" rx="17" ry="8"/><circle cx="25" cy="0" r="9"/><ellipse cx="39" cy="4" rx="16" ry="7"/>
    </g></g>)}
  </svg>;
}
function WeekBurst() {
  return <>
    {Array.from({length: 46}, (_, i) => <i key={i} className="streak-confetti" style={{
      '--x': `${(i % 2 ? 1 : -1) * (30 + i * 47 % 145)}px`, '--lift': `${-30 - i * 29 % 100}px`,
      '--turn': `${i * 53}deg`, '--delay': `${i % 7 * 38}ms`,
      backgroundColor: ['#ffb194','#f4e4af','#ef749f','#cba2ff'][i%4],
    } as CSSProperties}/>)}
    <svg className="streak-poster week-seal" viewBox="0 0 360 210">
      <g transform="translate(180 100)">
        {Array.from({length: 18}, (_, i) => <ellipse key={i} rx="72" ry="26" fill="none" stroke={i%2 ? '#ffceac' : '#eeb0d1'} transform={`rotate(${i*10})`}/>)}
        <circle r="44" fill="#502543" stroke="#efb6a0"/>
        <text y="24" textAnchor="middle" fill="#fff1cf" fontSize="76" fontFamily="Georgia, serif" fontStyle="italic">7</text>
      </g>
    </svg>
  </>;
}

export function StreakScene({ days }: { days: 3 | 5 | 7 }) {
  const [run, setRun] = useState(0);
  const [name, caption] = milestones[days];
  const replay = () => setRun(value => value + 1);
  return <div className="celebration-scene celebration-scene-streak">
    <button type="button" className="celebration-art-button" aria-label={`Replay ${name}`} onClick={replay} data-radix-toast-announce-exclude>
      <span key={`${days}:${run}`} className={`celebration-art streak-scene streak-scene-${days}`} aria-hidden="true">
        {days === 3 ? <ShootingStars/> : days === 5 ? <OrbitFlight/> : <WeekBurst/>}
        <span className="streak-caption">{caption}</span>
      </span>
    </button>
    <button type="button" className="celebration-replay" onClick={replay} data-radix-toast-announce-exclude><RotateCcw size={14} aria-hidden="true" /> Replay animation</button>
  </div>;
}
