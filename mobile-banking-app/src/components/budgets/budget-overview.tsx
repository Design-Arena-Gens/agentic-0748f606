'use client';

import type { LucideIcon } from 'lucide-react';
import { TrendingDown, TrendingUp } from 'lucide-react';
import { useMemo } from 'react';
import { useBanking } from '@/context/banking-context';
import { formatCurrency } from '@/lib/formatters';

const trendIcon: Record<'up' | 'down' | 'steady', LucideIcon> = {
  up: TrendingUp,
  down: TrendingDown,
  steady: TrendingDown,
};

export function BudgetOverview() {
  const { budgets } = useBanking();
  const totals = useMemo(() => {
    const limit = budgets.reduce((sum, budget) => sum + budget.limit, 0);
    const spent = budgets.reduce((sum, budget) => sum + budget.spent, 0);
    return { limit, spent, remaining: limit - spent };
  }, [budgets]);

  return (
    <section className="space-y-5 rounded-3xl bg-white/80 p-6 shadow-sm shadow-slate-900/5 ring-1 ring-slate-200/60 backdrop-blur">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.4em] text-slate-400">
            Spending plan
          </p>
          <h2 className="text-xl font-semibold text-slate-900">
            Smart budgets snapshot
          </h2>
        </div>
        <p className="text-sm text-slate-500">
          {formatCurrency(totals.spent)} spent of{' '}
          <span className="font-semibold text-slate-700">
            {formatCurrency(totals.limit)}
          </span>{' '}
          ·{' '}
          <span className="text-emerald-600">
            {formatCurrency(totals.remaining)} remaining
          </span>
        </p>
      </header>
      <div className="space-y-4">
        {budgets.map((budget) => {
          const Icon = trendIcon[budget.trend as keyof typeof trendIcon];
          const progress = Math.min((budget.spent / budget.limit) * 100, 100);
          return (
            <article
              key={budget.id}
              className="rounded-3xl border border-slate-100 bg-white px-4 py-4 shadow-sm transition hover:border-slate-200 hover:shadow-md"
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-slate-800">
                    {budget.name}
                  </p>
                  <p className="text-xs text-slate-500 capitalize">
                    {budget.category}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="text-xs uppercase tracking-wide text-slate-400">
                      Remaining
                    </p>
                    <p className="text-sm font-semibold text-emerald-600">
                      {formatCurrency(budget.limit - budget.spent)}
                    </p>
                  </div>
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-emerald-50 text-emerald-600">
                    <Icon className="h-5 w-5" />
                  </span>
                </div>
              </div>
              <div className="mt-4 h-2 rounded-full bg-slate-100">
                <div
                  className="h-2 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="mt-2 flex justify-between text-xs text-slate-500">
                <span>{formatCurrency(budget.spent)} spent</span>
                <span>{formatCurrency(budget.limit)} planned</span>
              </div>
            </article>
          );
        })}
      </div>
      <footer className="rounded-2xl border border-dashed border-emerald-200 bg-emerald-50/40 px-4 py-3 text-xs text-emerald-700">
        Smart rule suggestion: divert 12% of every paycheck to your vacation
        goal to stay on track.
      </footer>
    </section>
  );
}
