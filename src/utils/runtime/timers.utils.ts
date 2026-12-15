/** Measures the time elapsed since its creation. habit-hooks-disable non-essential-comment */
export class Stopwatch {
  private readonly startMs = Date.now();

  get elapsedMs(): number {
    return Date.now() - this.startMs;
  }
}

interface RestartableTimeoutStartArgs {
  callback: () => void;
  delayMs: number;
}

/** A timeout whose `start` cancels the pending one, if any. habit-hooks-disable non-essential-comment */
export class RestartableTimeout {
  private timer?: ReturnType<typeof setTimeout>;

  start({ callback, delayMs }: RestartableTimeoutStartArgs): void {
    this.clear();
    this.timer = setTimeout(callback, delayMs);
  }

  clear(): void {
    clearTimeout(this.timer);
    this.timer = undefined;
  }
}
