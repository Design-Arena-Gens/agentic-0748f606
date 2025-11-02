import { act, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { BankingProvider, useBanking } from '../context/banking-context';
import { formatCurrency } from '../lib/formatters';

function Harness() {
  const { totalBalance, makeTransfer, accounts } = useBanking();

  const handleTransfer = () => {
    makeTransfer({
      fromAccountId: accounts[0].id,
      toAccountId: accounts[1].id,
      amount: 100,
      memo: 'Test transfer',
      date: new Date().toISOString().split('T')[0],
      time: '10:00',
    });
  };

  return (
    <div>
      <div data-testid="total-balance">{formatCurrency(totalBalance)}</div>
      <div data-testid="from-balance">{accounts[0].balance.toFixed(2)}</div>
      <div data-testid="to-balance">{accounts[1].balance.toFixed(2)}</div>
      <button type="button" onClick={handleTransfer}>
        transfer
      </button>
    </div>
  );
}

describe('BankingProvider', () => {
  it('moves funds between accounts while keeping totals consistent', () => {
    render(
      <BankingProvider>
        <Harness />
      </BankingProvider>,
    );

    const totalBefore = screen.getByTestId('total-balance').textContent;
    const fromBefore = Number(screen.getByTestId('from-balance').textContent);
    const toBefore = Number(screen.getByTestId('to-balance').textContent);

    const transferButton = screen.getByRole('button', { name: /transfer/i });

    act(() => {
      transferButton.click();
    });

    const totalAfter = screen.getByTestId('total-balance').textContent;
    const fromAfter = Number(screen.getByTestId('from-balance').textContent);
    const toAfter = Number(screen.getByTestId('to-balance').textContent);

    expect(totalAfter).toEqual(totalBefore);
    expect(fromAfter).toBeLessThan(fromBefore);
    expect(toAfter).toBeGreaterThan(toBefore);
  });
});
