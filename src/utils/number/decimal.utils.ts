import { isBlank } from '../string/string.utils';

// \s also matches the non-breaking spaces spreadsheets group digits with. habit-hooks-disable non-essential-comment
const GROUPING_SPACES_REGEX = /\s/g;
const DECIMAL_REGEX = /^[+-]?(\d+(\.\d+)?|\.\d+)$/;

/** habit-hooks-disable non-essential-comment
 * Reads a decimal written with a comma or a point, grouping spaces allowed: `"2 600,5"` → `2600.5`.
 *
 * Exists because `parseFloat("1,664")` is `1` and `Number("")` is `0`. Anything ambiguous or not a plain
 * number (`"1.234,56"`, `"<0,005"`, `"1e3"`, blank) is refused with `null` rather than guessed at.
 */
export const parseDecimal = (raw?: string | null): number | null => {
  if (isBlank(raw)) return null;

  const text = raw.replace(GROUPING_SPACES_REGEX, '');
  if (text.includes('.') && text.includes(',')) return null;

  const normalized = text.replace(',', '.');
  if (!DECIMAL_REGEX.test(normalized)) return null;

  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : null;
};
