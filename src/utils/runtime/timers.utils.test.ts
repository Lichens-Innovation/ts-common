import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { RestartableTimeout, Stopwatch } from './timers.utils';

describe('timers', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('Stopwatch measures the time since it was created', () => {
    // arrange
    const stopwatch = new Stopwatch();
    // act
    vi.advanceTimersByTime(250);
    // assert
    expect(stopwatch.elapsedMs).toBe(250);
  });

  it('RestartableTimeout only runs the last started callback', () => {
    // arrange
    const first = vi.fn();
    const second = vi.fn();
    const timeout = new RestartableTimeout();
    timeout.start({ callback: first, delayMs: 100 });
    vi.advanceTimersByTime(50);
    // act
    timeout.start({ callback: second, delayMs: 100 });
    vi.advanceTimersByTime(100);
    // assert
    expect(first).not.toHaveBeenCalled();
    expect(second).toHaveBeenCalledTimes(1);
  });

  it('RestartableTimeout.clear cancels the pending callback', () => {
    // arrange
    const callback = vi.fn();
    const timeout = new RestartableTimeout();
    timeout.start({ callback, delayMs: 100 });
    // act
    timeout.clear();
    vi.advanceTimersByTime(200);
    // assert
    expect(callback).not.toHaveBeenCalled();
  });
});
