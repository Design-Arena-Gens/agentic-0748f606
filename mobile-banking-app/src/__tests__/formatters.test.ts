import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { formatRelativeDate } from '../lib/formatters';

describe('formatRelativeDate', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('returns Today for current date', () => {
    const today = new Date('2024-06-15T12:00:00.000Z');
    vi.setSystemTime(today);
    expect(formatRelativeDate('2024-06-15T08:00:00.000Z')).toBe('Today');
  });

  it('returns days ago for past date', () => {
    const today = new Date('2024-06-15T12:00:00.000Z');
    vi.setSystemTime(today);
    expect(formatRelativeDate('2024-06-13T08:00:00.000Z')).toBe('2d ago');
  });
});
