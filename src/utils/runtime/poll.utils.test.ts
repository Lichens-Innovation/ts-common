import { describe, expect, it, vi } from 'vitest';
import { pollUntil } from './poll.utils';

describe('pollUntil', () => {
  it('stops as soon as the predicate passes', async () => {
    // arrange
    const fetchValue = vi.fn().mockResolvedValueOnce('pending').mockResolvedValue('done');
    // act
    const result = await pollUntil({ fetchValue, predicate: (v) => v === 'done', maxAttempts: 5, intervalMs: 1 });
    // assert
    expect(result).toBe(true);
    expect(fetchValue).toHaveBeenCalledTimes(2);
  });

  it('returns false when the attempts run out', async () => {
    // arrange
    const fetchValue = vi.fn().mockResolvedValue('pending');
    // act
    const result = await pollUntil({ fetchValue, predicate: (v) => v === 'done', maxAttempts: 3, intervalMs: 1 });
    // assert
    expect(result).toBe(false);
    expect(fetchValue).toHaveBeenCalledTimes(3);
  });

  it('passes a fetch rejection on', async () => {
    // arrange
    const fetchValue = vi.fn().mockRejectedValue(new Error('offline'));
    // act
    const polling = pollUntil({ fetchValue, predicate: () => true, maxAttempts: 3, intervalMs: 1 });
    // assert
    await expect(polling).rejects.toThrow('offline');
  });
});
