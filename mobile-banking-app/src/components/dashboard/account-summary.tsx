'use client';

import { formatCurrency } from '@/lib/formatters';
import { useBanking } from '@/context/banking-context';
import { ArrowUpRight, PiggyBank, ShieldCheck, TrendingUp } from 'lucide-react';

const typeCopy: Record<
  'checking' | 'savings' | 'investment',
  { label: string; sub: string }
> = {
  checking: {
    label: 'Primary Checking',
    sub: 'Instant access for everyday spending',
  },
  savings: {
    label: 'High-Yield Savings',
    sub: '4.35% APY compounded monthly',
  },
  investment: {
    label: 'Managed Portfolio',
    sub: 'Automated investing with smart rebalancing',
  },
};

export function AccountSummary() {
  const { accounts, totalBalance } = useBanking();

  return (
    <section className="space-y-6 rounded-3xl bg-white/80 p-6 shadow-sm shadow-slate-900/5 ring-1 ring-slate-200/60 backdrop-blur">
      <header className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-slate-400">
            Total balance
          </p>
          <p className="text-3xl font-semibold text-slate-900">
            {formatCurrency(totalBalance)}
          </p>
        </div>
        <div className="flex items-center gap-3 text-xs text-slate-500">
          <ShieldCheck className="h-4 w-4 text-emerald-500" />
          FDIC insured up to $250k per account
        </div>
      </header>
      <div className="grid gap-4 sm:grid-cols-3">
        {accounts.map((account) => (
          <article
            key={account.id}
            className="flex flex-col justify-between rounded-3xl border border-slate-100 bg-gradient-to-br from-slate-50 via-white to-white px-5 py-4 shadow-sm shadow-slate-900/5 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-900/10"
          >
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-xs font-medium uppercase tracking-wider">
                {account.type}
              </span>
              <PiggyBank className="h-4 w-4 text-emerald-400" />
            </div>
            <div className="mt-4">
              <h3 className="text-sm font-semibold text-slate-900">
                {typeCopy[account.type].label}
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                {typeCopy[account.type].sub}
              </p>
            </div>
            <div className="mt-6 flex items-end justify-between">
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-400">
                  Available
                </p>
                <p className="text-xl font-semibold text-slate-900">
                  {formatCurrency(account.balance)}
                </p>
              </div>
              <button className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600 transition hover:border-emerald-200 hover:text-emerald-600">
                Manage
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </article>
        ))}
      </div>
      <footer className="flex flex-wrap items-center gap-x-6 gap-y-2 rounded-2xl border border-dotted border-emerald-200/70 bg-emerald-50/40 p-4 text-xs text-emerald-700">
        <TrendingUp className="h-4 w-4" />
        Automate your savings with goals & round-ups to stay on track without
        thinking about it.
      </footer>
    </section>
  );
}
