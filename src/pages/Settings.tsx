import type { GoalSettings } from '../types';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useStore, MAX_ACTIVE_TIMERS_LIMIT } from '../store';
import { CelebrationMotionSettings } from '../components/celebrations/CelebrationMotionSettings';

export function Settings() {
  const navigate = useNavigate();
  const { defaultSettings, updateDefaultSettings, maxActiveTimers, setMaxActiveTimers } = useStore();
  const [timerLimitInput, setTimerLimitInput] = useState(String(maxActiveTimers));
  const [targetInput, setTargetInput] = useState(String(defaultSettings.target.value));
  useEffect(() => setTimerLimitInput(String(maxActiveTimers)), [maxActiveTimers]);
  useEffect(() => setTargetInput(String(defaultSettings.target.value)), [defaultSettings.target.value]);

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <div className="mb-8">
        <button
          onClick={() => navigate('/goals')}
          className="flex items-center text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Goals
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h1 className="text-2xl font-bold mb-6">Global Settings</h1>
        
        <div className="space-y-6">
          <div className="space-y-2">
            <h3 className="text-lg font-semibold">Celebration animations</h3>
            <CelebrationMotionSettings />
          </div>
          <div className="space-y-2">
            <h3 className="text-lg font-semibold">Default Goal Settings</h3>
            <p className="text-gray-600 text-sm">
              These settings apply to new goals you create during this session.
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Default Tracking Frequency
              </label>
              <select
                value={defaultSettings.frequency}
                onChange={(e) => updateDefaultSettings({ frequency: e.target.value as GoalSettings['frequency'] })}
                className="w-full p-2 border rounded-md"
              >
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Default Target Type
              </label>
              <select
                value={defaultSettings.target.type}
                onChange={(e) => updateDefaultSettings({ target: { ...defaultSettings.target, type: e.target.value as GoalSettings['target']['type'] } })}
                className="w-full p-2 border rounded-md"
              >
                <option value="minutes">Minutes</option>
                <option value="hours">Hours</option>
                <option value="days">Days</option>
                <option value="weeks">Weeks</option>
                <option value="months">Months</option>
                <option value="books">Books</option>
                <option value="tutorials">Tutorials</option>
                <option value="videos">Videos</option>
              </select>
            </div>

            <div>
              <label htmlFor="default-target-value" className="block text-sm font-medium text-gray-700 mb-1">
                Default Target Value
              </label>
              <input
                id="default-target-value"
                type="number"
                value={targetInput}
                onChange={(e) => {
                  setTargetInput(e.target.value);
                  const value = Number(e.target.value);
                  if (Number.isFinite(value) && value > 0) {
                    updateDefaultSettings({ target: { ...defaultSettings.target, value } });
                  }
                }}
                onBlur={() => setTargetInput(String(defaultSettings.target.value))}
                min="0.01" step="any"
                className="w-full p-2 border rounded-md"
              />
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-lg font-semibold">Timers</h3>
            <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="max-active-timers">
              Timers that can run at once
            </label>
            <input
              id="max-active-timers"
              type="number"
              value={timerLimitInput}
              onChange={(e) => {
                setTimerLimitInput(e.target.value);
                const value = Number(e.target.value);
                if (Number.isInteger(value) && value >= 1 && value <= MAX_ACTIVE_TIMERS_LIMIT) {
                  setMaxActiveTimers(value);
                }
              }}
              onBlur={() => setTimerLimitInput(String(maxActiveTimers))}
              min="1"
              step="1"
              max={MAX_ACTIVE_TIMERS_LIMIT}
              className="w-full p-2 border rounded-md"
            />
            <p className="text-gray-600 text-sm">Between 1 and {MAX_ACTIVE_TIMERS_LIMIT}. Saved on this device. Lowering the limit keeps existing timers running; stop them before starting more.</p>
          </div>

          <div className="space-y-2">
            <h3 className="text-lg font-semibold">Notifications</h3>
            <div className="space-y-2">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={defaultSettings.reminders}
                  onChange={(e) => updateDefaultSettings({ reminders: e.target.checked })}
                  className="w-4 h-4"
                />
                Enable reminders by default
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={defaultSettings.notifications}
                  onChange={(e) => updateDefaultSettings({ notifications: e.target.checked })}
                  className="w-4 h-4"
                />
                Enable notifications by default
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
