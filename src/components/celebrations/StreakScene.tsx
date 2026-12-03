import { useId, useState, type CSSProperties } from 'react';
import { RotateCcw } from 'lucide-react';

const milestones = {
  3: ['celebration dance', 'Finding your rhythm'],
  5: ['rocket launch', 'You are taking off'],
  7: ['confetti burst', 'A whole week of wins'],
} as const;

function DanceFloor() {
  const id = useId();
  return <svg viewBox="0 0 360 210" className="streak-poster">
    <defs>
      <clipPath id={id}><circle cx="180" cy="98" r="64" /></clipPath>
      <radialGradient id={id + 'light'} cx=".32" cy=".24" r=".8">
        <stop stopColor="#fffde8"/><stop offset=".34" stopColor="#ffc4f0"/><stop offset=".66" stopColor="#bf85fe"/><stop offset="1" stopColor="#48317c"/>
      </radialGradient>
    </defs>
    <path d="M180 0v42" stroke="#eed5fa" opacity=".65"/>
    <g className="streak-dancer">
      <circle cx="180" cy="98" r="64" fill={`url(#${id}light)`}/>
      <g clipPath={`url(#${id})`} transform="rotate(-15 180 98)">
        {Array.from({length: 13}, (_, i) => <ellipse key={i} cx="180" cy="98" rx={6 + i * 5} ry="65" fill="none" stroke="#41245f" strokeOpacity=".36" strokeWidth="1.3"/>)}
        {Array.from({length: 13}, (_, i) => <path key={i} d={`M110 ${30+i*11}q70 22 140 0`} fill="none" stroke="#301545" strokeOpacity=".46" strokeWidth="2"/>)}
        <path d="m150 56 10 2-4 10-10-2zm48 32 9-1 1 10-9 1zm-43 38 8 1 3 9-8-1z" fill="#fff9ef"/>
      </g>
    </g>
    {[[119,72,1],[231,125,.72],[258,58,.43],[94,143,.44]].map(([x,y,s]) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`}><path className="mirror-glint" d="M0-18Q1-1 16 0 1 1 0 18-1 1-16 0-1-1 0-18" fill="#fffae8"/></g>)}
  </svg>;
}

function OrbitFlight() {
  const id = useId();
  return <svg viewBox="0 0 360 210" className="streak-poster">
    <defs>
      <linearGradient id={id+'hull'}><stop stopColor="#78adc4"/><stop offset=".44" stopColor="#fffef0"/><stop offset="1" stopColor="#a0e6da"/></linearGradient>
      <linearGradient id={id+'sea'} x2=".4" y2="1"><stop stopColor="#84f4d9"/><stop offset=".12" stopColor="#267a83"/><stop offset="1" stopColor="#092534"/></linearGradient>
    </defs>
    <circle cx="76" cy="318" r="173" fill={`url(#${id}sea)`} stroke="#adffe4" strokeWidth="1.5"/>
    <ellipse cx="74" cy="197" rx="147" ry="20" transform="rotate(-16 74 197)" fill="none" stroke="#b5f9e6" opacity=".44"/>
    <g className="streak-rocket"><g transform="translate(196 88) rotate(36)">
      <path d="M-10 31Q-16 53 0 95 15 52 10 31" fill="#ff9260"/><path d="M-6 31Q-7 54 0 69 8 48 6 31" fill="#fff4a9"/>
      <path d="M-13 2Q-33 13-29 39l18-12m24-25q20 11 16 37L11 27" fill="#5bd8be"/>
      <path d="M0-52Q-25-23-15 27q15 9 30 0Q25-23 0-52" fill={`url(#${id}hull)`}/>
      <circle cy="-10" r="10" fill="#386574"/><circle cy="-10" r="7" fill="#132d42"/><path d="m-4-12 5-3" stroke="#a5eee8" strokeLinecap="round"/>
    </g></g>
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
        {days === 3 ? <DanceFloor/> : days === 5 ? <OrbitFlight/> : <WeekBurst/>}
        <span className="streak-caption">{caption}</span>
      </span>
    </button>
    <button type="button" className="celebration-replay" onClick={replay} data-radix-toast-announce-exclude><RotateCcw size={14} aria-hidden="true" /> Replay animation</button>
  </div>;
}
