'use client';

import { useMemo } from 'react';
import { Sparkles, TrendingUp } from 'lucide-react';
import { useBanking } from '@/context/banking-context';
import { formatCurrency } from '@/lib/formatters';

export function SpendingInsights() {
  const { transactions, budgets } = useBanking();

  const grouped = useMemo(() => {
    const map = new Map<string, number>();
    transactions.forEach((tx) => {
      if (tx.direction === 'out') {
        map.set(tx.category, (map.get(tx.category) ?? 0) + tx.amount);
      }
    });
    return Array.from(map.entries())
      .map(([category, spent]) => ({
        category,
        spent,
        planned:
          budgets.find((budget) => budget.category === category)?.limit ?? 0,
      }))
      .sort((a, b) => b.spent - a.spent)
      .slice(0, 5);
  }, [budgets, transactions]);

  const totalOut = useMemo(
    () =>
      transactions
        .filter((tx) => tx.direction === 'out')
        .reduce((sum, tx) => sum + tx.amount, 0),
    [transactions],
  );

  return (
    <section className="space-y-6 rounded-3xl bg-white/85 p-6 shadow-sm shadow-slate-900/5 ring-1 ring-slate-200/70 backdrop-blur">
      <header className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.4em] text-slate-400">
            Insights
          </p>
          <h2 className="text-xl font-semibold text-slate-900">
            Spending highlights
          </h2>
        </div>
        <div className="flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-600">
          <TrendingUp className="h-4 w-4" />
          {formatCurrency(totalOut)} out this month
        </div>
      </header>
      <div className="grid gap-4 md:grid-cols-5">
        {grouped.map((item) => {
          const ratio =
            item.planned > 0 ? Math.min((item.spent / item.planned) * 100, 120) : 80;
          return (
            <div
              key={item.category}
              className="flex flex-col items-center gap-3 rounded-3xl border border-slate-100 bg-white px-4 py-5 text-center shadow-sm"
            >
              <div className="flex h-20 w-20 items-end justify-center rounded-full bg-slate-50 p-3">
                <div
                  className="w-8 rounded-full bg-gradient-to-t from-emerald-500 to-teal-400 transition-all"
                  style={{ height: `${ratio}%` }}
                />
              </div>
              <div className="text-xs uppercase tracking-wider text-slate-400">
                {item.category}
              </div>
              <div className="text-sm font-semibold text-slate-900">
                {formatCurrency(item.spent)}
              </div>
              <div className="text-[11px] text-slate-500">
                Planned {formatCurrency(item.planned)}
              </div>
            </div>
          );
        })}
      </div>
      <footer className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/80 px-4 py-4 text-xs text-slate-500">
        <Sparkles className="mr-2 inline h-4 w-4 text-emerald-500" />
        Insight: Dining is trending 8% higher than last month. Consider moving
        $120 from the shopping budget to stay on track.
      </footer>
    </section>
  );
}
