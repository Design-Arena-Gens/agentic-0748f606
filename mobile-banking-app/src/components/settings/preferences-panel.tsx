'use client';

import { useState } from 'react';
import { Bell, Moon, Sun, SwitchCamera } from 'lucide-react';

export function PreferencesPanel() {
  const [darkMode, setDarkMode] = useState(false);
  const [faceId, setFaceId] = useState(true);
  const [pushEnabled, setPushEnabled] = useState(true);

  return (
    <section className="space-y-4 rounded-3xl bg-white/85 p-6 shadow-sm shadow-slate-900/5 ring-1 ring-slate-200/60">
      <header>
        <p className="text-xs font-medium uppercase tracking-[0.35em] text-slate-400">
          Preferences
        </p>
        <h2 className="text-xl font-semibold text-slate-900">
          Personalize your experience
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Privacy-first settings synced across all your devices.
        </p>
      </header>
      <div className="space-y-3">
        <div className="flex items-center justify-between rounded-3xl border border-slate-100 bg-white px-4 py-4 text-sm shadow-sm">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-slate-100 text-slate-500">
              <Moon className="h-5 w-5" />
            </span>
            <div>
              <p className="font-semibold text-slate-900">Dark mode</p>
              <p className="text-xs text-slate-500">
                Reduce eye strain and match ambient lighting automatically.
              </p>
            </div>
          </div>
          <button
            onClick={() => setDarkMode((value) => !value)}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition ${
              darkMode
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 text-slate-500'
            }`}
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            {darkMode ? 'Enabled' : 'Disabled'}
          </button>
        </div>
        <div className="flex items-center justify-between rounded-3xl border border-slate-100 bg-white px-4 py-4 text-sm shadow-sm">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-slate-100 text-slate-500">
              <SwitchCamera className="h-5 w-5" />
            </span>
            <div>
              <p className="font-semibold text-slate-900">Face ID / biometric</p>
              <p className="text-xs text-slate-500">
                Secure sign-in with device-native biometrics and step-up auth.
              </p>
            </div>
          </div>
          <button
            onClick={() => setFaceId((value) => !value)}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition ${
              faceId
                ? 'bg-emerald-500 text-white shadow-sm shadow-emerald-500/40'
                : 'bg-slate-100 text-slate-500'
            }`}
          >
            {faceId ? 'Enabled' : 'Disabled'}
          </button>
        </div>
        <div className="flex items-center justify-between rounded-3xl border border-slate-100 bg-white px-4 py-4 text-sm shadow-sm">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-slate-100 text-slate-500">
              <Bell className="h-5 w-5" />
            </span>
            <div>
              <p className="font-semibold text-slate-900">
                Push notifications
              </p>
              <p className="text-xs text-slate-500">
                Instant alerts for transfers, large purchases, and bill reminders.
              </p>
            </div>
          </div>
          <button
            onClick={() => setPushEnabled((value) => !value)}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition ${
              pushEnabled
                ? 'bg-emerald-500 text-white shadow-sm shadow-emerald-500/40'
                : 'bg-slate-100 text-slate-500'
            }`}
          >
            {pushEnabled ? 'Enabled' : 'Disabled'}
          </button>
        </div>
      </div>
    </section>
  );
}
