import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { useStore } from '../../store';
import { CelebrationVideo } from './CelebrationVideo';

const milestones = {
  3: ['shooting star', 'Shooting star'],
  5: ['rocket launch', 'You are taking off'],
  7: ['confetti burst', 'A whole week of wins'],
} as const;

export function StreakScene({ days }: { days: 3 | 5 | 7 }) {
  const [run, setRun] = useState(0);
  const fullMotion = useStore(state => state.fullCelebrationMotion);
  const [name, caption] = milestones[days];
  const replay = () => setRun(value => value + 1);
  return <div className="celebration-scene celebration-scene-streak">
    <button type="button" className="celebration-art-button" aria-label={`Replay ${name}`} onClick={replay} data-radix-toast-announce-exclude>
      <span key={`${days}:${run}`} className="celebration-art" aria-hidden="true">
        <CelebrationVideo kind={days === 3 ? 'shooting-star' : days === 5 ? 'starship' : 'confetti'} fullMotion={fullMotion} />
        <span className="streak-caption">{caption}</span>
      </span>
    </button>
    <button type="button" className="celebration-replay" onClick={replay} data-radix-toast-announce-exclude><RotateCcw size={14} aria-hidden="true" /> Replay animation</button>
  </div>;
}
