'use client';

import { useMemo } from 'react';
import { ArrowRightLeft, BadgeCheck, Sparkles } from 'lucide-react';
import { useBanking } from '@/context/banking-context';
import { formatCurrency } from '@/lib/formatters';

export function TransferInsights() {
  const { transactions } = useBanking();
  const monthlyTransfers = useMemo(() => {
    const currentMonth = new Date().getMonth();
    return transactions
      .filter(
        (tx) =>
          tx.category === 'transfer' &&
          new Date(tx.date).getMonth() === currentMonth,
      )
      .reduce((sum, tx) => sum + tx.amount, 0);
  }, [transactions]);

  return (
    <aside className="space-y-4 rounded-3xl bg-white/85 p-6 shadow-sm shadow-slate-900/5 ring-1 ring-slate-200/60">
      <div className="flex items-center gap-3">
        <ArrowRightLeft className="h-10 w-10 rounded-full bg-emerald-50 p-2 text-emerald-600" />
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-slate-400">
            Activity
          </p>
          <p className="text-lg font-semibold text-slate-900">
            {formatCurrency(monthlyTransfers)} moved this month
          </p>
        </div>
      </div>
      <div className="rounded-2xl border border-slate-100 bg-white px-4 py-4 text-sm text-slate-600 shadow-sm">
        <BadgeCheck className="mb-2 h-5 w-5 text-emerald-500" />
        Transfers under $2,500 clear instantly. Larger transfers leverage secure
        ACH rails with intelligent routing to arrive within hours.
      </div>
      <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 px-4 py-3 text-xs text-slate-500">
        <Sparkles className="mr-2 inline h-4 w-4 text-emerald-500" />
        Tip: Enable dynamic sweeps to move excess cash into your high-yield
        vault automatically.
      </div>
    </aside>
  );
}
