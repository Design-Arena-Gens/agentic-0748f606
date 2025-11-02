'use client';

import Link from 'next/link';
import { ArrowUpRight, ChevronRight, ExternalLink } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useBanking } from '@/context/banking-context';
import { formatCurrency, formatRelativeDate } from '@/lib/formatters';

const categoryColors: Record<string, string> = {
  groceries: 'bg-emerald-100 text-emerald-700',
  restaurants: 'bg-orange-100 text-orange-600',
  transport: 'bg-sky-100 text-sky-600',
  entertainment: 'bg-purple-100 text-purple-600',
  utilities: 'bg-indigo-100 text-indigo-600',
  shopping: 'bg-pink-100 text-pink-600',
  transfer: 'bg-slate-100 text-slate-600',
  investment: 'bg-amber-100 text-amber-600',
  income: 'bg-emerald-100 text-emerald-700',
  other: 'bg-slate-100 text-slate-600',
};

export function RecentTransactions() {
  const { transactions, accounts } = useBanking();
  const [filter, setFilter] = useState<'all' | 'in' | 'out'>('all');

  const filtered = useMemo(() => {
    if (filter === 'all') return transactions.slice(0, 6);
    return transactions.filter((tx) => tx.direction === filter).slice(0, 6);
  }, [filter, transactions]);

  return (
    <section className="space-y-6 rounded-3xl bg-white/80 p-6 shadow-sm shadow-slate-900/5 ring-1 ring-slate-200/60 backdrop-blur">
      <header className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-slate-400">
            Recent activity
          </p>
          <h2 className="text-xl font-semibold text-slate-900">
            Last 7 days movement
          </h2>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 p-1 text-xs font-medium">
          {(['all', 'in', 'out'] as const).map((option) => (
            <button
              key={option}
              onClick={() => setFilter(option)}
              className={`rounded-full px-3 py-1 transition ${
                filter === option
                  ? 'bg-white text-emerald-600 shadow-sm'
                  : 'text-slate-500'
              }`}
            >
              {option === 'all'
                ? 'All'
                : option === 'in'
                  ? 'Money in'
                  : 'Money out'}
            </button>
          ))}
        </div>
      </header>
      <div className="space-y-4">
        {filtered.map((tx) => {
          const account = accounts.find((acc) => acc.id === tx.accountId);
          const color = categoryColors[tx.category] ?? categoryColors.other;
          return (
            <article
              key={tx.id}
              className="flex items-center justify-between rounded-3xl border border-slate-100 bg-white px-4 py-3 shadow-sm shadow-slate-900/5 transition hover:-translate-y-0.5 hover:border-slate-200 hover:shadow-md"
            >
              <div className="flex items-center gap-3">
                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium capitalize ${color}`}
                >
                  {tx.category}
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    {tx.description}
                  </p>
                  <p className="text-xs text-slate-500">
                    {account?.name ?? 'Unknown'} · {formatRelativeDate(tx.date)}
                  </p>
                </div>
              </div>
              <div className="flex items-end gap-3">
                <span
                  className={`text-sm font-semibold ${
                    tx.direction === 'out' ? 'text-rose-500' : 'text-emerald-600'
                  }`}
                >
                  {tx.direction === 'out' ? '-' : '+'}
                  {formatCurrency(tx.amount)}
                </span>
                <ChevronRight className="h-4 w-4 text-slate-300" />
              </div>
            </article>
          );
        })}
      </div>
      <footer className="flex items-center justify-between">
        <div className="text-xs text-slate-500">
          Tap to view full ledger, receipts, or dispute charges instantly.
        </div>
        <Link
          href="/transactions"
          className="inline-flex items-center gap-2 text-sm font-medium text-emerald-600 hover:text-emerald-700"
        >
          View all
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </footer>
      <div className="rounded-3xl border border-dashed border-slate-200 bg-slate-50/60 px-4 py-3 text-xs text-slate-500">
        <div className="flex items-center justify-between gap-4">
          <p className="font-medium text-slate-600">Instant receipt scanning</p>
          <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
        </div>
        <p className="mt-1 text-slate-500">
          Upload or forward receipts to reconcile transactions automatically and
          tag for budgets.
        </p>
      </div>
    </section>
  );
}
