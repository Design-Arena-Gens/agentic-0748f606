'use client';

import { useMemo } from 'react';
import { ArrowDownRight, ArrowUpRight, BarChartBig } from 'lucide-react';
import { useBanking } from '@/context/banking-context';
import { formatCurrency } from '@/lib/formatters';

export function CashflowOverview() {
  const { transactions } = useBanking();

  const { incoming, outgoing } = useMemo(() => {
    return transactions.reduce(
      (acc, tx) => {
        if (tx.direction === 'in') acc.incoming += tx.amount;
        if (tx.direction === 'out') acc.outgoing += tx.amount;
        return acc;
      },
      { incoming: 0, outgoing: 0 },
    );
  }, [transactions]);

  const net = incoming - outgoing;

  return (
    <section className="space-y-4 rounded-3xl bg-white/85 p-6 shadow-sm shadow-slate-900/5 ring-1 ring-slate-200/60">
      <header className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.4em] text-slate-400">
            Cashflow
          </p>
          <h2 className="text-xl font-semibold text-slate-900">
            Monthly summary
          </h2>
        </div>
        <BarChartBig className="h-6 w-6 text-emerald-500" />
      </header>
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-3xl border border-slate-100 bg-white px-4 py-4 shadow-sm">
          <p className="text-xs uppercase tracking-widest text-slate-400">
            Money in
          </p>
          <div className="mt-2 flex items-center gap-2 text-lg font-semibold text-emerald-600">
            <ArrowDownRight className="h-4 w-4" />
            {formatCurrency(incoming)}
          </div>
        </div>
        <div className="rounded-3xl border border-slate-100 bg-white px-4 py-4 shadow-sm">
          <p className="text-xs uppercase tracking-widest text-slate-400">
            Money out
          </p>
          <div className="mt-2 flex items-center gap-2 text-lg font-semibold text-rose-500">
            <ArrowUpRight className="h-4 w-4" />
            {formatCurrency(outgoing)}
          </div>
        </div>
        <div className="rounded-3xl border border-slate-100 bg-white px-4 py-4 shadow-sm">
          <p className="text-xs uppercase tracking-widest text-slate-400">
            Net cashflow
          </p>
          <div
            className={`mt-2 text-lg font-semibold ${
              net >= 0 ? 'text-emerald-600' : 'text-rose-500'
            }`}
          >
            {formatCurrency(net)}
          </div>
          <p className="mt-1 text-[11px] text-slate-500">
            Includes transfers & investments
          </p>
        </div>
      </div>
    </section>
  );
}
