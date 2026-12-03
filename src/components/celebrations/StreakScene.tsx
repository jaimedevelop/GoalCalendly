import { useId, useState, type CSSProperties } from 'react';
import { RotateCcw } from 'lucide-react';

const milestones = {
  3: ['celebration dance', 'Finding your rhythm'],
  5: ['rocket launch', 'You are taking off'],
  7: ['confetti burst', 'A whole week of wins'],
} as const;

function DanceFloor() {
  const jacket = useId();
  return <svg viewBox="0 0 360 210" className="streak-poster">
    <defs><linearGradient id={jacket} x2="1" y2="1"><stop stopColor="#fb9a80"/><stop offset=".6" stopColor="#ff567f"/><stop offset="1" stopColor="#bf357c"/></linearGradient></defs>
    <ellipse cx="180" cy="187" rx="84" ry="10" fill="#e997dc" opacity=".18"/>
    <g className="streak-dancer">
      <g className="dance-kick">
        <path d="M175 113l-21 29 6 32" stroke="#ad8bea" strokeWidth="18" fill="none" strokeLinejoin="round"/>
        <path d="m151 169 16-2 6 13-22 3q-7-3 0-14" fill="#fff1bd"/>
      </g>
      <g className="dance-step">
        <path d="m187 113 15 28-17 34" stroke="#d0b9ff" strokeWidth="19" fill="none" strokeLinejoin="round"/>
        <path d="m179 169 15 5 12 7q4 5-3 6l-29-5z" fill="#fff1bd"/>
      </g>
      <g className="dance-reach">
        <path d="m172 78-27-8-11-22" stroke="#ff967f" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        <circle cx="133" cy="45" r="6" fill="#ba745b"/>
      </g>
      <g className="dance-sweep">
        <path d="m191 78 22 12 22-18" stroke="#f65f86" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        <circle cx="237" cy="70" r="6" fill="#da946e"/>
      </g>
      <path d="M170 69q10-5 22 1l10 45q-18 9-39 0z" fill={`url(#${jacket})`}/>
      <path d="m177 71 6 13 5-14" fill="#fff1bd"/>
      <path d="m177 60 1 10q5 6 10-1l-2-12" fill="#b97459"/>
      <path d="M167 48q0-16 14-16 16 1 14 18l3 5-5 1q-4 13-16 8-9-4-10-16" fill="#df9b77"/>
      <path d="M167 54q-7-3-6-10-4-7 2-11 0-7 8-7 5-6 12-2 10-3 13 6 6 9-2 13-4 3-12 0-1 9-9 9l-1 6z" fill="#281e39"/>
    </g>
  </svg>;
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
        {days === 3 ? <DanceFloor/> : days === 5 ? <OrbitFlight/> : <WeekBurst/>}
        <span className="streak-caption">{caption}</span>
      </span>
    </button>
    <button type="button" className="celebration-replay" onClick={replay} data-radix-toast-announce-exclude><RotateCcw size={14} aria-hidden="true" /> Replay animation</button>
  </div>;
}

