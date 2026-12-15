import { isNullish } from '../runtime/types.utils';
import { isBlank } from '../string/string.utils';
import { toFixed } from './number.utils';

interface RatioToPercentStringArgs {
  value?: number | null;
  decimals?: number;
}

/** habit-hooks-disable non-essential-comment
 * `0.968` → `"96.8"`; empty for a missing ratio.
 */
export const ratioToPercentString = ({ value, decimals = 1 }: RatioToPercentStringArgs): string =>
  isNullish(value) ? '' : String(toFixed(value * 100, decimals));

/** habit-hooks-disable non-essential-comment
 * `"96.8"` → `0.968`; `undefined` for a blank or non-numeric text.
 */
export const percentStringToRatio = (value?: string | null): number | undefined => {
  if (isBlank(value)) return undefined;

  const ratio = Number(value) / 100;
  return Number.isNaN(ratio) ? undefined : ratio;
};
