'use client';

import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { nanoid } from 'nanoid';
import {
  accounts as defaultAccounts,
  bills as defaultBills,
  budgets as defaultBudgets,
  cards as defaultCards,
  goals as defaultGoals,
  notifications as defaultNotifications,
  transactions as defaultTransactions,
} from '../lib/mock-data';
import type {
  Account,
  Bill,
  BillPaymentPayload,
  Budget,
  Card,
  Goal,
  Notification,
  Transaction,
  TransferPayload,
} from '../lib/types';

type BankingContextValue = {
  accounts: Account[];
  transactions: Transaction[];
  cards: Card[];
  bills: Bill[];
  budgets: Budget[];
  goals: Goal[];
  notifications: Notification[];
  totalBalance: number;
  upcomingBills: Bill[];
  makeTransfer: (payload: TransferPayload) => void;
  scheduleBillPayment: (payload: BillPaymentPayload) => void;
  toggleAutoPay: (billId: string) => void;
  toggleCardFreeze: (cardId: string) => void;
  incrementGoal: (goalId: string, amount: number) => void;
};

const BankingContext = createContext<BankingContextValue | null>(null);

const getTotalBalance = (accs: Account[]) =>
  accs.reduce((sum, account) => sum + account.balance, 0);

const extractUpcomingBills = (items: Bill[]) => {
  const now = Date.now();
  return items
    .filter((bill) => new Date(bill.dueDate).getTime() >= now)
    .sort(
      (a, b) =>
        new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime(),
    )
    .slice(0, 4);
};

export function BankingProvider({ children }: { children: React.ReactNode }) {
  const [accounts, setAccounts] = useState<Account[]>(defaultAccounts);
  const [transactions, setTransactions] =
    useState<Transaction[]>(defaultTransactions);
  const [cards, setCards] = useState<Card[]>(defaultCards);
  const [bills, setBills] = useState<Bill[]>(defaultBills);
  const [budgets] = useState<Budget[]>(defaultBudgets);
  const [goals, setGoals] = useState<Goal[]>(defaultGoals);
  const [notifications, setNotifications] =
    useState<Notification[]>(defaultNotifications);

  const makeTransfer = useCallback(
    (payload: TransferPayload) => {
      const { fromAccountId, toAccountId, amount, memo, date, time } = payload;
      if (amount <= 0) return;

      setAccounts((prev) =>
        prev.map((account) => {
          if (account.id === fromAccountId) {
            return {
              ...account,
              balance: Math.max(account.balance - amount, 0),
              updatedAt: new Date().toISOString(),
            };
          }
          if (account.id === toAccountId) {
            return {
              ...account,
              balance: account.balance + amount,
              updatedAt: new Date().toISOString(),
            };
          }
          return account;
        }),
      );

      const transferTransaction: Transaction = {
        id: nanoid(),
        description: memo ? `Transfer • ${memo}` : 'Transfer',
        amount,
        category: 'transfer',
        date,
        time,
        direction: 'out',
        accountId: fromAccountId,
        status: 'posted',
      };

      const depositTransaction: Transaction = {
        id: nanoid(),
        description: memo
          ? `Transfer Received • ${memo}`
          : 'Transfer Received',
        amount,
        category: 'transfer',
        date,
        time,
        direction: 'in',
        accountId: toAccountId,
        status: 'posted',
      };

      setTransactions((prev) => [
        transferTransaction,
        depositTransaction,
        ...prev,
      ]);

      setNotifications((prev) => [
        {
          id: nanoid(),
          message: `Transfer of $${amount.toFixed(
            2,
          )} completed successfully.`,
          timestamp: new Date().toISOString(),
          type: 'success',
        },
        ...prev,
      ]);
    },
    [setAccounts, setNotifications, setTransactions],
  );

  const scheduleBillPayment = useCallback(
    (payload: BillPaymentPayload) => {
      const { amount, scheduleDate, billId, memo, accountId } = payload;
      const scheduleTime = new Date(scheduleDate);

      setBills((prev) =>
        prev.map((bill) =>
          bill.id === billId
            ? {
                ...bill,
                amount,
                dueDate: scheduleDate,
                status: 'scheduled',
              }
            : bill,
        ),
      );

      setTransactions((prev) => [
        {
          id: nanoid(),
          description: memo
            ? `Scheduled • ${memo}`
            : 'Scheduled Bill Payment',
          amount,
          category: 'utilities',
          date: scheduleDate,
          time: scheduleTime
            .toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            .toString(),
          direction: 'out',
          accountId,
          status: 'pending',
        },
        ...prev,
      ]);

      setNotifications((prev) => [
        {
          id: nanoid(),
          message: `Bill for $${amount.toFixed(
            2,
          )} scheduled for ${new Date(scheduleDate).toLocaleDateString()}.`,
          timestamp: new Date().toISOString(),
          type: 'info',
        },
        ...prev,
      ]);
    },
    [setBills, setNotifications, setTransactions],
  );

  const toggleAutoPay = useCallback((billId: string) => {
    setBills((prev) =>
      prev.map((bill) =>
        bill.id === billId ? { ...bill, autoPay: !bill.autoPay } : bill,
      ),
    );
  }, []);

  const toggleCardFreeze = useCallback(
    (cardId: string) => {
      let nextStatus: Card['status'] = 'active';
      setCards((prev) =>
        prev.map((card) => {
          if (card.id !== cardId) return card;
          nextStatus = card.status === 'active' ? 'frozen' : 'active';
          return { ...card, status: nextStatus };
        }),
      );

      setNotifications((prev) => [
        {
          id: nanoid(),
          message: `Card ${cardId} ${
            nextStatus === 'frozen' ? 'frozen' : 'reactivated'
          }.`,
          timestamp: new Date().toISOString(),
          type: 'warning',
        },
        ...prev,
      ]);
    },
    [setCards, setNotifications],
  );

  const incrementGoal = useCallback(
    (goalId: string, amount: number) => {
      if (amount <= 0) return;
      setGoals((prev) =>
        prev.map((goal) =>
          goal.id === goalId
            ? {
                ...goal,
                currentAmount: Math.min(
                  goal.currentAmount + amount,
                  goal.targetAmount,
                ),
              }
            : goal,
        ),
      );
    },
    [setGoals],
  );

  const value = useMemo<BankingContextValue>(
    () => ({
      accounts,
      transactions,
      cards,
      bills,
      budgets,
      goals,
      notifications,
      totalBalance: getTotalBalance(accounts),
      upcomingBills: extractUpcomingBills(bills),
      makeTransfer,
      scheduleBillPayment,
      toggleAutoPay,
      toggleCardFreeze,
      incrementGoal,
    }),
    [
      accounts,
      bills,
      budgets,
      cards,
      goals,
      notifications,
      transactions,
      makeTransfer,
      scheduleBillPayment,
      toggleAutoPay,
      toggleCardFreeze,
      incrementGoal,
    ],
  );

  return (
    <BankingContext.Provider value={value}>
      {children}
    </BankingContext.Provider>
  );
}

export function useBanking() {
  const ctx = useContext(BankingContext);
  if (!ctx) {
    throw new Error('useBanking must be used within BankingProvider');
  }
  return ctx;
}
