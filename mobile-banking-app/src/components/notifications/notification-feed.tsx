'use client';

import { Clock, Info, ShieldAlert, Sparkles } from 'lucide-react';
import { useMemo } from 'react';
import { useBanking } from '@/context/banking-context';
import { formatRelativeDate } from '@/lib/formatters';

const iconMap = {
  warning: ShieldAlert,
  info: Info,
  success: Sparkles,
};

const tintMap = {
  warning: 'bg-amber-50 text-amber-700 border-amber-200',
  info: 'bg-sky-50 text-sky-600 border-sky-200',
  success: 'bg-emerald-50 text-emerald-600 border-emerald-200',
};

export function NotificationFeed() {
  const { notifications } = useBanking();
  const recent = useMemo(() => notifications.slice(0, 5), [notifications]);

  return (
    <section className="space-y-4 rounded-3xl bg-white/90 p-6 shadow-sm shadow-slate-900/5 ring-1 ring-slate-200/60 backdrop-blur">
      <header className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.35em] text-slate-400">
            Timeline
          </p>
          <h2 className="text-lg font-semibold text-slate-900">
            Real-time alerts
          </h2>
        </div>
        <Clock className="h-5 w-5 text-slate-300" />
      </header>
      <div className="space-y-3">
        {recent.map((notification) => {
          const Icon = iconMap[notification.type];
          const tint = tintMap[notification.type];
          return (
            <article
              key={notification.id}
              className={`flex items-start gap-3 rounded-3xl border px-4 py-3 text-xs shadow-sm shadow-slate-900/5 ${tint}`}
            >
              <span className="grid h-7 w-7 flex-shrink-0 place-items-center rounded-full bg-white/50 text-current">
                <Icon className="h-4 w-4" />
              </span>
              <div>
                <p className="text-slate-700">{notification.message}</p>
                <p className="mt-1 text-[11px] uppercase tracking-widest text-slate-400">
                  {formatRelativeDate(notification.timestamp)}
                </p>
              </div>
            </article>
          );
        })}
      </div>
      <footer className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 px-4 py-3 text-xs text-slate-500">
        Pro tip: you can tune push notifications by threshold, merchant, or
        location from settings.
      </footer>
    </section>
  );
}
