const SUBSCRIPT_ZERO_CODE = '₀'.charCodeAt(0);

/** habit-hooks-disable non-essential-comment
 * Replaces subscript digits (`CO₂` → `CO2`): the standard jsPDF fonts only support Latin-1
 * (U+0000–U+00FF) and would render them as garbage.
 */
export const normalizePdfText = (text: string): string =>
  text.replace(/[₀-₉]/g, (digit) => String(digit.charCodeAt(0) - SUBSCRIPT_ZERO_CODE));
