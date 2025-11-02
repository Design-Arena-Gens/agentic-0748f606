'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowDownCircle,
  Gift,
  Landmark,
  SmartphoneNfc,
  Sparkles,
  Wallet,
} from 'lucide-react';
import { useBanking } from '@/context/banking-context';
import { formatCurrency } from '@/lib/formatters';

const actions = [
  {
    label: 'Send money',
    description: 'Instantly move cash to contacts or external banks.',
    icon: Wallet,
    href: '/transfers',
  },
  {
    label: 'Pay a bill',
    description: 'Schedule rent, utilities, or any recurring invoice.',
    icon: Landmark,
    href: '/bills',
  },
  {
    label: 'Split purchase',
    description: 'Auto-split transactions across cards and budgets.',
    icon: SmartphoneNfc,
    href: '/transactions',
  },
  {
    label: 'Boost savings',
    description: 'Round-ups and smart rules grow savings on autopilot.',
    icon: Sparkles,
    href: '/budgets',
  },
];

export function QuickActions() {
  const { totalBalance } = useBanking();
  const [roundUpsEnabled, setRoundUpsEnabled] = useState(true);

  return (
    <section className="space-y-4 rounded-3xl bg-white/80 p-6 shadow-sm shadow-slate-900/5 ring-1 ring-slate-200/60 backdrop-blur">
      <header className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-slate-400">
            Quick automation
          </p>
          <h2 className="text-lg font-semibold text-slate-900">
            Do more with every dollar
          </h2>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-600">
          <Gift className="h-3.5 w-3.5" />
          Rewards: {formatCurrency(totalBalance * 0.004)}
        </span>
      </header>
      <div className="grid gap-3 md:grid-cols-2">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <Link
              key={action.label}
              href={action.href}
              className="group flex h-full flex-col justify-between rounded-3xl border border-slate-100 bg-gradient-to-br from-white to-slate-50 px-4 py-4 shadow-sm shadow-slate-900/5 transition hover:-translate-y-0.5 hover:border-emerald-100 hover:shadow-lg hover:shadow-slate-900/10"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-emerald-50 text-emerald-600">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    {action.label}
                  </p>
                  <p className="text-xs text-slate-500">{action.description}</p>
                </div>
              </div>
              <span className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-emerald-600">
                Continue
                <ArrowDownCircle className="h-4 w-4 transition group-hover:translate-y-px" />
              </span>
            </Link>
          );
        })}
      </div>
      <footer className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 px-4 py-3 text-xs text-slate-600">
        <div className="flex items-center gap-2">
          <input
            id="round-ups"
            type="checkbox"
            checked={roundUpsEnabled}
            onChange={() => setRoundUpsEnabled((prev) => !prev)}
            className="h-4 w-4 rounded border-emerald-400 text-emerald-500 focus:ring-emerald-500"
          />
          <label htmlFor="round-ups" className="font-medium text-slate-600">
            Auto-round spare change into savings
          </label>
        </div>
        <div className="text-slate-500">
          Estimated monthly boost: {formatCurrency(roundUpsEnabled ? 42.5 : 0)}
        </div>
      </footer>
    </section>
  );
}
