'use client';

import { useMemo } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Lock,
  ShieldCheck,
  Signal,
  Wifi,
} from 'lucide-react';
import { useBanking } from '@/context/banking-context';
import { formatCurrency, formatRelativeDate } from '@/lib/formatters';
import type { Card as CardType } from '@/lib/types';

const brandGradients: Record<CardType['brand'], string> = {
  visa: 'from-slate-900 to-slate-700',
  mastercard: 'from-orange-500 to-rose-500',
};

export function CardManagement() {
  const { cards, transactions, toggleCardFreeze } = useBanking();
  const latestSwipe = useMemo(
    () => transactions.find((tx) => tx.category === 'restaurants'),
    [transactions],
  );

  return (
    <section className="space-y-6 rounded-3xl bg-white/85 p-6 shadow-sm shadow-slate-900/5 ring-1 ring-slate-200/60 backdrop-blur">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.35em] text-slate-400">
            Cards
          </p>
          <h2 className="text-xl font-semibold text-slate-900">
            Control every swipe
          </h2>
        </div>
        {latestSwipe ? (
          <div className="flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-500">
            <Signal className="h-3.5 w-3.5 text-emerald-500" />
            Last swipe {formatRelativeDate(latestSwipe.date)}
          </div>
        ) : null}
      </header>
      <div className="grid gap-4 lg:grid-cols-2">
        {cards.map((card) => (
          <article
            key={card.id}
            className="flex flex-col gap-4 rounded-3xl border border-slate-100 bg-white/90 p-4 shadow-sm transition hover:border-slate-200 hover:shadow-md"
          >
            <div
              className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${brandGradients[card.brand]} p-5 text-white`}
            >
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-white/70">
                <span>Aurora bank</span>
                <Wifi className="h-4 w-4" />
              </div>
              <div className="mt-6 text-2xl font-medium tracking-widest">
                **** **** **** {card.last4}
              </div>
              <div className="mt-8 flex items-end justify-between text-sm">
                <div>
                  <p className="text-xs text-white/60">Current balance</p>
                  <p className="text-lg font-semibold">
                    {formatCurrency(card.balance)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-white/60">Available credit</p>
                  <p className="text-lg font-semibold">
                    {formatCurrency(card.limit - card.balance)}
                  </p>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
              <span>APR {card.apr}%</span>
              <span>Statement closes {formatRelativeDate(card.dueDate)}</span>
              <span>Minimum due {formatCurrency(card.minimumDue)}</span>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => toggleCardFreeze(card.id)}
                className={`inline-flex items-center gap-2 rounded-3xl px-3 py-2 text-xs font-medium ${
                  card.status === 'active'
                    ? 'bg-rose-50 text-rose-600 hover:bg-rose-100'
                    : 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100'
                }`}
              >
                <Lock className="h-3.5 w-3.5" />
                {card.status === 'active' ? 'Freeze card' : 'Unfreeze card'}
              </button>
              <button className="inline-flex items-center gap-2 rounded-3xl bg-slate-100 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-200">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                Spend controls
              </button>
            </div>
          </article>
        ))}
      </div>
      <footer className="flex flex-col gap-3 rounded-3xl border border-dashed border-rose-200 bg-rose-50/60 px-4 py-4 text-xs text-rose-600">
        <div className="flex items-center gap-2 font-medium">
          <AlertTriangle className="h-4 w-4" />
          Smart alerts prevent fraudulent activity before it posts.
        </div>
        <p>
          Freeze foreign transactions, set merchant-level limits, and control
          online spending with one tap.
        </p>
        <button className="flex items-center gap-2 self-start text-xs font-semibold uppercase tracking-[0.3em] text-rose-500">
          Manage card profile <ArrowRight className="h-3 w-3" />
        </button>
      </footer>
    </section>
  );
}
