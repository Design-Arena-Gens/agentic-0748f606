'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BarChart3,
  Bell,
  CreditCard,
  GaugeCircle,
  Home,
  LifeBuoy,
  PiggyBank,
  Repeat2,
  Send,
  Settings,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { useBanking } from '@/context/banking-context';

const navItems = [
  { label: 'Dashboard', href: '/dashboard', icon: Home },
  { label: 'Transactions', href: '/transactions', icon: GaugeCircle },
  { label: 'Transfers', href: '/transfers', icon: Send },
  { label: 'Cards', href: '/cards', icon: CreditCard },
  { label: 'Budgets', href: '/budgets', icon: PiggyBank },
  { label: 'Bills', href: '/bills', icon: Repeat2 },
  { label: 'Insights', href: '/insights', icon: BarChart3 },
  { label: 'Support', href: '/support', icon: LifeBuoy },
  { label: 'Settings', href: '/settings', icon: Settings },
];

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { notifications } = useBanking();

  return (
    <div className="relative flex min-h-screen w-full bg-slate-50 text-slate-900">
      <aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white/70 p-6 lg:block">
        <div className="mb-10 flex items-center gap-2">
          <div className="grid h-10 w-10 place-items-center rounded-full bg-emerald-500/10 text-emerald-500">
            <PiggyBank className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-slate-400">
              Aurora
            </p>
            <p className="text-base font-semibold text-slate-900">
              Mobile Banking
            </p>
          </div>
        </div>
        <nav className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              pathname === item.href ||
              (item.href !== '/dashboard' && pathname?.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-slate-900 text-white shadow-lg shadow-slate-900/10'
                    : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="mt-12 rounded-3xl bg-gradient-to-br from-emerald-500 to-teal-500 p-5 text-white shadow-lg shadow-emerald-600/30">
          <p className="text-sm">Have a question?</p>
          <p className="mt-1 font-semibold">Personal concierge</p>
          <p className="mt-2 text-sm text-emerald-100">
            Message our in-app concierge for tailored guidance from a real
            person, 24/7.
          </p>
          <Link
            href="/support"
            className="mt-4 inline-flex items-center rounded-full bg-white/10 px-4 py-2 text-sm font-medium hover:bg-white/20"
          >
            Chat now
          </Link>
        </div>
      </aside>
      <div className="flex min-h-screen flex-1 flex-col">
        <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/80 backdrop-blur">
          <div className="flex items-center justify-between px-4 py-3 lg:px-10">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-slate-400">
                Welcome back
              </p>
              <h1 className="text-xl font-semibold text-slate-900">
                Manage your money effortlessly
              </h1>
            </div>
            <button className="relative rounded-full border border-slate-200 bg-white p-2 text-slate-500 transition hover:text-slate-900">
              <Bell className="h-5 w-5" />
              {notifications.length > 0 ? (
                <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-emerald-500" />
              ) : null}
            </button>
          </div>
        </header>
        <main className="flex-1 px-4 py-6 lg:px-10 lg:py-10">{children}</main>
      </div>
      <nav className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-around border-t border-slate-200 bg-white/95 px-6 py-3 shadow-lg shadow-slate-900/5 lg:hidden">
        {navItems.slice(0, 5).map((item) => {
          const Icon = item.icon;
          const isActive =
            pathname === item.href ||
            (item.href !== '/dashboard' && pathname?.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center gap-1 text-xs ${
                isActive ? 'text-emerald-600' : 'text-slate-400'
              }`}
            >
              <Icon className="h-5 w-5" />
              {item.label.split(' ')[0]}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
