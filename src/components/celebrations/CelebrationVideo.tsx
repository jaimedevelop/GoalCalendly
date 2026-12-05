import { useSyncExternalStore } from 'react';

import shootingstarwebm from '../../assets/celebrations/shooting-star.webm';
import shootingstarmp4 from '../../assets/celebrations/shooting-star.mp4';
import shootingstarwebp from '../../assets/celebrations/shooting-star.webp';
import starshipwebm from '../../assets/celebrations/starship.webm';
import starshipmp4 from '../../assets/celebrations/starship.mp4';
import starshipwebp from '../../assets/celebrations/starship.webp';
import confettiwebm from '../../assets/celebrations/confetti.webm';
import confettimp4 from '../../assets/celebrations/confetti.mp4';
import confettiwebp from '../../assets/celebrations/confetti.webp';
import timerwebm from '../../assets/celebrations/timer.webm';
import timermp4 from '../../assets/celebrations/timer.mp4';
import timerwebp from '../../assets/celebrations/timer.webp';
import trophywebm from '../../assets/celebrations/trophy.webm';
import trophymp4 from '../../assets/celebrations/trophy.mp4';
import trophywebp from '../../assets/celebrations/trophy.webp';

const reducedMotionQuery = '(prefers-reduced-motion: reduce)';

function subscribeToReducedMotion(onChange: () => void) {
  const media = window.matchMedia(reducedMotionQuery);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
}

const clips = {
  'shooting-star': [shootingstarwebm, shootingstarmp4, shootingstarwebp],
  'starship': [starshipwebm, starshipmp4, starshipwebp],
  'confetti': [confettiwebm, confettimp4, confettiwebp],
  'timer': [timerwebm, timermp4, timerwebp],
  'trophy': [trophywebm, trophymp4, trophywebp],
} as const;

export function CelebrationVideo({ kind, fullMotion = false }: {
  kind: keyof typeof clips;
  fullMotion?: boolean;
}) {
  const reducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    () => window.matchMedia(reducedMotionQuery).matches,
    () => true,
  );
  const [webm, mp4, poster] = clips[kind];
  return reducedMotion && !fullMotion
    ? <img className="celebration-video" src={poster} alt="" />
    : <video className="celebration-video" autoPlay muted playsInline poster={poster}>
        <source src={webm} type="video/webm" />
        <source src={mp4} type="video/mp4" />
      </video>;
}
