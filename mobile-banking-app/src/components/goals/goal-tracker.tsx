'use client';

import { useMemo, useState } from 'react';
import { Calendar, Plus } from 'lucide-react';
import { useBanking } from '@/context/banking-context';
import { formatCurrency, formatDate } from '@/lib/formatters';

export function GoalTracker() {
  const { goals, incrementGoal } = useBanking();
  const [amount, setAmount] = useState(100);
  const totals = useMemo(() => {
    const target = goals.reduce((sum, goal) => sum + goal.targetAmount, 0);
    const current = goals.reduce((sum, goal) => sum + goal.currentAmount, 0);
    return { target, current, remaining: target - current };
  }, [goals]);

  return (
    <section className="space-y-5 rounded-3xl bg-white/85 p-6 shadow-sm shadow-slate-900/5 ring-1 ring-slate-200/60 backdrop-blur">
      <header className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-slate-400">
            Savings goals
          </p>
          <h2 className="text-xl font-semibold text-slate-900">
            Personalized milestones
          </h2>
        </div>
        <div className="text-right text-xs text-slate-500">
          <p>
            {formatCurrency(totals.current)} saved of{' '}
            <span className="font-semibold text-slate-700">
              {formatCurrency(totals.target)}
            </span>
          </p>
          <p className="text-emerald-600">
            {formatCurrency(Math.max(totals.remaining, 0))} {totals.remaining > 0 ? 'to go' : 'surplus'}
          </p>
        </div>
      </header>
      <div className="grid gap-4 md:grid-cols-3">
        {goals.map((goal) => {
          const progress = Math.min(
            (goal.currentAmount / goal.targetAmount) * 100,
            100,
          );
          return (
            <article
              key={goal.id}
              className="flex flex-col gap-3 rounded-3xl border border-slate-100 bg-white px-4 py-4 shadow-sm transition hover:border-slate-200 hover:shadow-md"
            >
              <div>
                <h3 className="text-sm font-semibold text-slate-800">
                  {goal.name}
                </h3>
                <p className="text-xs text-slate-500">
                  <Calendar className="mr-1 inline h-3.5 w-3.5 text-slate-400" />
                  Target {formatDate(goal.dueDate)}
                </p>
              </div>
              <div className="mt-2 h-2 rounded-full bg-slate-100">
                <div
                  className="h-2 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-slate-500">
                <span>{formatCurrency(goal.currentAmount)} saved</span>
                <span>{formatCurrency(goal.targetAmount)}</span>
              </div>
              <button
                onClick={() => incrementGoal(goal.id, amount)}
                className="mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-600 transition hover:bg-emerald-100"
              >
                <Plus className="h-3.5 w-3.5" />
                Add {formatCurrency(amount)}
              </button>
            </article>
          );
        })}
      </div>
      <footer className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <label htmlFor="goal-amount" className="font-medium text-slate-600">
            Quick add amount
          </label>
          <input
            id="goal-amount"
            type="number"
            min={25}
            step={25}
            value={amount}
            onChange={(event) => setAmount(Number(event.target.value))}
            className="h-8 rounded-full border border-slate-200 bg-white px-3 text-xs shadow-inner focus:border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-200"
          />
        </div>
        <p>Automate contributions every payday with adaptive rules.</p>
      </footer>
    </section>
  );
}
