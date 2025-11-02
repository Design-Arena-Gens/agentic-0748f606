'use client';

import { FormEvent, useState } from 'react';
import { ArrowRight, Headphones, Loader2, ThumbsUp } from 'lucide-react';

const topics = [
  'Card dispute',
  'International travel',
  'Digital wallet',
  'Fraud prevention',
  'Mortgage consultation',
] as const;

export function SupportCenter() {
  const [selected, setSelected] = useState<string>('International travel');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setMessage('');
    }, 500);
  };

  return (
    <section className="space-y-5 rounded-3xl bg-white/85 p-6 shadow-sm shadow-slate-900/5 ring-1 ring-slate-200/60">
      <header className="flex flex-col gap-2">
        <p className="text-xs font-medium uppercase tracking-[0.4em] text-slate-400">
          Concierge
        </p>
        <h2 className="text-xl font-semibold text-slate-900">
          Human support in under 2 minutes
        </h2>
        <p className="text-sm text-slate-500">
          Aurora concierges are licensed specialists who understand your goals,
          available 24/7.
        </p>
      </header>
      <div className="grid gap-4 md:grid-cols-5">
        {topics.map((topic) => (
          <button
            key={topic}
            onClick={() => {
              setSelected(topic);
              setSubmitted(false);
            }}
            className={`rounded-3xl border px-4 py-4 text-left text-sm font-medium transition ${
              selected === topic
                ? 'border-emerald-500 bg-emerald-50 text-emerald-700 shadow-sm'
                : 'border-slate-100 bg-white text-slate-700 hover:border-slate-200'
            }`}
          >
            {topic}
          </button>
        ))}
      </div>
      <form
        onSubmit={handleSubmit}
        className="space-y-3 rounded-3xl border border-slate-100 bg-white px-6 py-5 text-sm shadow-sm"
      >
        <label className="block text-xs font-medium uppercase tracking-widest text-slate-400">
          How can we help with {selected.toLowerCase()}?
          <textarea
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            rows={4}
            className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-inner focus:border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-200"
            placeholder="Share context or requests…"
          />
        </label>
        <button
          type="submit"
          disabled={message.length < 10 || loading}
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-emerald-500/30 transition hover:from-emerald-600 hover:to-teal-600 disabled:cursor-not-allowed disabled:from-slate-200 disabled:to-slate-200"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Connecting
            </>
          ) : (
            <>
              <Headphones className="h-4 w-4" />
              Reach a concierge
            </>
          )}
        </button>
        {submitted ? (
          <div className="flex items-center gap-2 rounded-2xl bg-emerald-50/70 px-4 py-3 text-xs text-emerald-700">
            <ThumbsUp className="h-4 w-4" />
            You&apos;re in the queue. Expect a secure call or in-app message in
            90 seconds.
          </div>
        ) : (
          <p className="flex items-center gap-2 text-xs text-slate-500">
            <ArrowRight className="h-3.5 w-3.5 text-emerald-500" />
            Avg. concierge response 82 seconds. Priority for premium members.
          </p>
        )}
      </form>
    </section>
  );
}
