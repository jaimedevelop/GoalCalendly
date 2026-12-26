import type { Goal } from '../types';
import { timeTargetHours } from './goalTargets';

export function weeklyTrophyCount(goal: Goal, hours: number): number {
  const targetHours = timeTargetHours(goal.settings.target);
  return targetHours !== undefined && Number.isFinite(hours)
    ? Math.max(0, Math.floor((hours + 1e-9) / targetHours)) : 0;
}
