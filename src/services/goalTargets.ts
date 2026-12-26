import type { GoalSettings } from '../types';

export function timeTargetHours({ type, value }: GoalSettings['target']): number | undefined {
  if (type !== 'minutes' && type !== 'hours') return undefined;
  const hours = type === 'minutes' ? value / 60 : value;
  return Number.isFinite(hours) && hours > 0 ? hours : undefined;
}

export function isWeeklyTimeGoal({ frequency, target }: GoalSettings): boolean {
  return frequency === 'weekly' && (target.type === 'minutes' || target.type === 'hours');
}
