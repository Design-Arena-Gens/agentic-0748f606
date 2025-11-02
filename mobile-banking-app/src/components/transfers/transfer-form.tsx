'use client';

import { FormEvent, useMemo, useState } from 'react';
import { Calendar, CheckCircle2, Loader2, Sparkles } from 'lucide-react';
import { useBanking } from '@/context/banking-context';
import { formatCurrency } from '@/lib/formatters';

const now = new Date();
const defaultDate = now.toISOString().split('T')[0];
const defaultTime = now.toTimeString().slice(0, 5);

export function TransferForm() {
  const { accounts, makeTransfer } = useBanking();
  const [amount, setAmount] = useState(250);
  const [from, setFrom] = useState(accounts[0]?.id ?? '');
  const [to, setTo] = useState(accounts[1]?.id ?? '');
  const [date, setDate] = useState(defaultDate);
  const [time, setTime] = useState(defaultTime);
  const [memo, setMemo] = useState('Monthly savings rule');
  const [loading, setLoading] = useState(false);
  const isDisabled = !from || !to || from === to || amount <= 0;

  const fromAccount = useMemo(
    () => accounts.find((account) => account.id === from),
    [accounts, from],
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isDisabled) return;
    setLoading(true);
    setTimeout(() => {
      makeTransfer({
        fromAccountId: from,
        toAccountId: to,
        amount,
        memo,
        date,
        time,
      });
      setLoading(false);
    }, 400);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-3xl bg-white/85 p-6 shadow-sm shadow-slate-900/5 ring-1 ring-slate-200/60 backdrop-blur"
    >
      <header>
        <p className="text-xs font-medium uppercase tracking-[0.4em] text-slate-400">
          Transfer builder
        </p>
        <h2 className="text-xl font-semibold text-slate-900">
          Move money in seconds
        </h2>
      </header>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="flex flex-col gap-2 text-xs font-medium text-slate-500">
          From account
          <select
            value={from}
            onChange={(event) => setFrom(event.target.value)}
            className="h-11 rounded-2xl border border-slate-200 bg-white px-3 text-sm text-slate-800 shadow-inner focus:border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-200"
          >
            {accounts.map((account) => (
              <option key={account.id} value={account.id}>
                {account.name} • {formatCurrency(account.balance)}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-2 text-xs font-medium text-slate-500">
          To account
          <select
            value={to}
            onChange={(event) => setTo(event.target.value)}
            className="h-11 rounded-2xl border border-slate-200 bg-white px-3 text-sm text-slate-800 shadow-inner focus:border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-200"
          >
            {accounts
              .filter((account) => account.id !== from)
              .map((account) => (
                <option key={account.id} value={account.id}>
                  {account.name} • {formatCurrency(account.balance)}
                </option>
              ))}
          </select>
        </label>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="flex flex-col gap-2 text-xs font-medium text-slate-500">
          Amount
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-400">
              $
            </span>
            <input
              type="number"
              min={10}
              step={10}
              value={amount}
              onChange={(event) => setAmount(Number(event.target.value))}
              className="h-11 w-full rounded-2xl border border-slate-200 bg-white px-3 pl-7 text-sm text-slate-800 shadow-inner focus:border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-200"
            />
          </div>
        </label>
        <div className="grid grid-cols-2 gap-4">
          <label className="flex flex-col gap-2 text-xs font-medium text-slate-500">
            Date
            <input
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
              className="h-11 rounded-2xl border border-slate-200 bg-white px-3 text-sm text-slate-800 shadow-inner focus:border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-200"
            />
          </label>
          <label className="flex flex-col gap-2 text-xs font-medium text-slate-500">
            Time
            <input
              type="time"
              value={time}
              onChange={(event) => setTime(event.target.value)}
              className="h-11 rounded-2xl border border-slate-200 bg-white px-3 text-sm text-slate-800 shadow-inner focus:border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-200"
            />
          </label>
        </div>
      </div>
      <label className="flex flex-col gap-2 text-xs font-medium text-slate-500">
        Memo (optional)
        <textarea
          value={memo}
          onChange={(event) => setMemo(event.target.value)}
          rows={3}
          className="rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 shadow-inner focus:border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-200"
          placeholder="E.g. Rebalancing to investments"
        />
      </label>
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 px-4 py-3 text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-emerald-500" />
          Repeats every month on the selected date.
        </div>
        {fromAccount ? (
          <span>
            Available balance:{' '}
            <strong className="text-emerald-600">
              {formatCurrency(fromAccount.balance)}
            </strong>
          </span>
        ) : null}
      </div>
      <button
        type="submit"
        disabled={isDisabled || loading}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/30 transition hover:from-emerald-600 hover:to-teal-600 disabled:cursor-not-allowed disabled:from-slate-200 disabled:to-slate-200"
      >
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Processing
          </>
        ) : (
          <>
            <CheckCircle2 className="h-4 w-4" />
            Confirm transfer
          </>
        )}
      </button>
      <p className="flex items-center justify-center gap-2 rounded-2xl bg-emerald-50/60 px-4 py-3 text-xs text-emerald-600">
        <Sparkles className="h-4 w-4" />
        Smart suggestion: increase to $350 to reach your vacation goal 2 weeks
        faster.
      </p>
    </form>
  );
}
