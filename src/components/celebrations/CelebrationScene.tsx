import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { useStore } from '../../store';
import { CelebrationVideo } from './CelebrationVideo';

/** Replay remounts only the artwork; the toast, focus, and saved data stay intact. */
export function CelebrationScene({ kind, saved = true }: { kind: 'timer' | 'trophy'; saved?: boolean }) {
  const [run, setRun] = useState(0);
  const fullMotion = useStore(state => state.fullCelebrationMotion);
  const replay = () => setRun(value => value + 1);
  return (
    <div className={`celebration-scene celebration-scene-${kind}`} data-saved={saved}>
      <button type="button" className="celebration-art-button" aria-label={`Replay ${kind} celebration`}
        disabled={!saved} onClick={replay} data-radix-toast-announce-exclude>
        <span key={run} className="celebration-art" data-run={run} aria-hidden="true">
          {saved ? <>
            <CelebrationVideo kind={kind} fullMotion={fullMotion} />
            <span className="celebration-art-label">{kind === 'timer' ? 'TIME WELL SPENT' : 'YOU DID IT!'}</span>
          </> :
            <svg viewBox="0 0 200 200" className="timer-artwork" fill="none">
              <circle cx="100" cy="104" r="77" className="timer-track" />
              <path d="M88 13h24M100 13v14M150 38l10-10" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
              <circle cx="100" cy="104" r="61" className="timer-face" />
              {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(angle =>
                <path key={angle} d="M100 51v5" transform={`rotate(${angle} 100 104)`} className="timer-tick" />)}
              <g className="timer-hands">
                <path d="M100 104V65" className="timer-hand" />
                <path d="M100 104l-24 16" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
                <circle cx="100" cy="104" r="6" fill="currentColor" />
              </g>
            </svg>}
        </span>
      </button>
      {saved && <button type="button" className="celebration-replay" onClick={replay} data-radix-toast-announce-exclude>
        <RotateCcw size={14} aria-hidden="true" /> Replay animation
      </button>}
    </div>
  );
}
