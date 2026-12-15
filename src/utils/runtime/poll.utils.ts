import { sleep } from './thread.utils';

interface PollUntilArgs<T> {
  fetchValue: () => Promise<T>;
  predicate: (value: T) => boolean;
  maxAttempts: number;
  intervalMs: number;
}

/** habit-hooks-disable non-essential-comment
 * Resolves to `false` when the attempts run out without the predicate ever passing.
 * A rejection of `fetchValue` stops the polling and is passed on.
 */
export const pollUntil = async <T>({
  fetchValue,
  predicate,
  maxAttempts,
  intervalMs,
}: PollUntilArgs<T>): Promise<boolean> => {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    if (predicate(await fetchValue())) return true;
    if (attempt < maxAttempts) await sleep(intervalMs);
  }

  return false;
};
