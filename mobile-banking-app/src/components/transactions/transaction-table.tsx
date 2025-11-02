'use client';

import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { useBanking } from '@/context/banking-context';
import { formatCurrency, formatDate } from '@/lib/formatters';

const categories = [
  'all',
  'groceries',
  'restaurants',
  'transport',
  'entertainment',
  'utilities',
  'shopping',
  'transfer',
  'investment',
  'income',
  'other',
] as const;

type Category = (typeof categories)[number];

export function TransactionTable() {
  const { transactions, accounts } = useBanking();
  const [category, setCategory] = useState<Category>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    return transactions.filter((tx) => {
      if (category !== 'all' && tx.category !== category) return false;
      if (
        query &&
        !tx.description.toLowerCase().includes(query.toLowerCase()) &&
        !(tx.merchant ?? '').toLowerCase().includes(query.toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [category, query, transactions]);

  return (
    <section className="space-y-5 rounded-3xl bg-white/85 p-6 shadow-sm shadow-slate-900/5 ring-1 ring-slate-200/60 backdrop-blur">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.35em] text-slate-400">
            Transactions
          </p>
          <h2 className="text-xl font-semibold text-slate-900">
            Search, filter, export
          </h2>
        </div>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-300" />
          <input
            type="search"
            placeholder="Search merchants or notes…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="h-11 w-64 rounded-full border border-slate-200 bg-white pl-9 pr-3 text-sm text-slate-700 shadow-inner focus:border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-200"
          />
        </div>
      </header>
      <div className="flex flex-wrap gap-2">
        {categories.map((option) => (
          <button
            key={option}
            onClick={() => setCategory(option)}
            className={`rounded-full px-3 py-1 text-xs font-medium capitalize transition ${
              category === option
                ? 'bg-emerald-500 text-white shadow-sm shadow-emerald-500/40'
                : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
            }`}
          >
            {option}
          </button>
        ))}
      </div>
      <div className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-400">
            <tr>
              <th className="px-4 py-3">Description</th>
              <th className="px-4 py-3">Account</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3 text-right">Amount</th>
              <th className="px-4 py-3 text-right">Date</th>
              <th className="px-4 py-3 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700">
            {filtered.map((tx) => {
              const account = accounts.find((acc) => acc.id === tx.accountId);
              return (
                <tr
                  key={tx.id}
                  className="transition hover:bg-slate-50/60"
                >
                  <td className="px-4 py-3">
                    <div className="font-medium text-slate-900">
                      {tx.description}
                    </div>
                    {tx.merchant ? (
                      <div className="text-xs text-slate-500">{tx.merchant}</div>
                    ) : null}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-500">
                    {account?.name ?? 'Unknown'}
                  </td>
                  <td className="px-4 py-3 text-xs capitalize text-slate-500">
                    {tx.category}
                  </td>
                  <td
                    className={`px-4 py-3 text-right font-semibold ${
                      tx.direction === 'out'
                        ? 'text-rose-500'
                        : 'text-emerald-600'
                    }`}
                  >
                    {tx.direction === 'out' ? '-' : '+'}
                    {formatCurrency(tx.amount)}
                  </td>
                  <td className="px-4 py-3 text-right text-xs text-slate-500">
                    {formatDate(tx.date)}
                  </td>
                  <td className="px-4 py-3 text-right text-xs capitalize text-slate-500">
                    {tx.status}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {filtered.length === 0 ? (
          <div className="bg-white px-6 py-16 text-center text-sm text-slate-500">
            No transactions match your filters. Try a broader search.
          </div>
        ) : null}
      </div>
    </section>
  );
}
