'use client';

import { FormEvent, useState } from 'react';
import { Check, Loader2, Receipt } from 'lucide-react';
import { useBanking } from '@/context/banking-context';
import { formatCurrency } from '@/lib/formatters';

const today = new Date().toISOString().split('T')[0];

export function BillPaymentForm() {
  const { bills, accounts, scheduleBillPayment } = useBanking();
  const [billId, setBillId] = useState(bills[0]?.id ?? '');
  const [accountId, setAccountId] = useState(accounts[0]?.id ?? '');
  const [scheduleDate, setScheduleDate] = useState(today);
  const [memo, setMemo] = useState('Scheduled via Aurora assistant');
  const [loading, setLoading] = useState(false);

  const selectedBill = bills.find((bill) => bill.id === billId);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedBill || !accountId) return;
    setLoading(true);
    setTimeout(() => {
      scheduleBillPayment({
        billId,
        accountId,
        amount: selectedBill.amount,
        scheduleDate,
        memo,
      });
      setLoading(false);
    }, 400);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-3xl bg-white/85 p-6 shadow-sm shadow-slate-900/5 ring-1 ring-slate-200/60"
    >
      <header>
        <p className="text-xs font-medium uppercase tracking-[0.4em] text-slate-400">
          Bill automation
        </p>
        <h2 className="text-xl font-semibold text-slate-900">
          Schedule in one tap
        </h2>
      </header>
      <label className="flex flex-col gap-2 text-xs font-medium text-slate-500">
        Select bill
        <select
          value={billId}
          onChange={(event) => setBillId(event.target.value)}
          className="h-11 rounded-2xl border border-slate-200 bg-white px-3 text-sm text-slate-800 shadow-inner focus:border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-200"
        >
          {bills.map((bill) => (
            <option key={bill.id} value={bill.id}>
              {bill.name} • {formatCurrency(bill.amount)} due {bill.dueDate}
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-2 text-xs font-medium text-slate-500">
        Pay from
        <select
          value={accountId}
          onChange={(event) => setAccountId(event.target.value)}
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
        Schedule date
        <input
          type="date"
          value={scheduleDate}
          onChange={(event) => setScheduleDate(event.target.value)}
          className="h-11 rounded-2xl border border-slate-200 bg-white px-3 text-sm text-slate-800 shadow-inner focus:border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-200"
        />
      </label>
      <label className="flex flex-col gap-2 text-xs font-medium text-slate-500">
        Memo
        <textarea
          rows={3}
          value={memo}
          onChange={(event) => setMemo(event.target.value)}
          className="rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 shadow-inner focus:border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-200"
        />
      </label>
      <button
        type="submit"
        disabled={!selectedBill || loading}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-slate-900 to-slate-700 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/20 transition hover:from-slate-800 hover:to-slate-600 disabled:cursor-not-allowed disabled:from-slate-200 disabled:to-slate-200"
      >
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Scheduling
          </>
        ) : (
          <>
            <Check className="h-4 w-4" />
            Confirm schedule
          </>
        )}
      </button>
      <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 px-4 py-3 text-xs text-slate-500">
        <Receipt className="mr-2 inline h-4 w-4 text-emerald-500" />
        Receipts will sync to your personal finance workspace automatically.
      </div>
    </form>
  );
}
