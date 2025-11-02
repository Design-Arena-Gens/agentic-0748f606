'use client';

import { useMemo } from 'react';
import { ChevronRight, CircleCheck, ToggleLeft, ToggleRight } from 'lucide-react';
import { useBanking } from '@/context/banking-context';
import { formatCurrency, formatDate } from '@/lib/formatters';

const statusCopy: Record<string, { label: string; tint: string }> = {
  due: { label: 'Due soon', tint: 'bg-amber-50 text-amber-600 border-amber-200' },
  scheduled: {
    label: 'Scheduled',
    tint: 'bg-sky-50 text-sky-600 border-sky-200',
  },
  paid: { label: 'Paid', tint: 'bg-emerald-50 text-emerald-600 border-emerald-200' },
};

export function BillList() {
  const { bills, toggleAutoPay } = useBanking();
  const sorted = useMemo(
    () =>
      [...bills].sort(
        (a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime(),
      ),
    [bills],
  );

  return (
    <section className="space-y-5 rounded-3xl bg-white/80 p-6 shadow-sm shadow-slate-900/5 ring-1 ring-slate-200/60 backdrop-blur">
      <header className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.35em] text-slate-400">
            Bills hub
          </p>
          <h2 className="text-xl font-semibold text-slate-900">
            Upcoming payments
          </h2>
        </div>
        <button className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600 transition hover:border-emerald-200 hover:text-emerald-600">
          <CircleCheck className="h-3.5 w-3.5" />
          Mark as paid
        </button>
      </header>
      <div className="space-y-3">
        {sorted.map((bill) => {
          const status = statusCopy[bill.status] ?? statusCopy.due;
          return (
            <article
              key={bill.id}
              className="flex flex-col gap-3 rounded-3xl border border-slate-100 bg-white px-4 py-4 shadow-sm transition hover:border-slate-200 hover:shadow-md md:flex-row md:items-center md:justify-between"
            >
              <div className="flex items-center gap-3">
                <span
                  className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-medium uppercase tracking-wider ${status.tint}`}
                >
                  {bill.category}
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    {bill.name}
                  </p>
                  <p className="text-xs text-slate-500">
                    Due {formatDate(bill.dueDate)}
                  </p>
                </div>
              </div>
              <div className="flex flex-col items-start gap-3 text-sm font-semibold text-slate-900 md:flex-row md:items-center">
                <span>{formatCurrency(bill.amount)}</span>
                <button
                  onClick={() => toggleAutoPay(bill.id)}
                  className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 transition hover:bg-emerald-50 hover:text-emerald-600"
                >
                  {bill.autoPay ? (
                    <>
                      <ToggleRight className="h-4 w-4" />
                      Auto-pay on
                    </>
                  ) : (
                    <>
                      <ToggleLeft className="h-4 w-4" />
                      Auto-pay off
                    </>
                  )}
                </button>
                <ChevronRight className="hidden h-4 w-4 text-slate-300 md:block" />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
