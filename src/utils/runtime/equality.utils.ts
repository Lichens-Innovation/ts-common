const isObject = (value: unknown): value is object => typeof value === 'object' && value !== null;

const hasEqualEntries = (a: object, b: object): boolean => {
  const entriesA = Object.entries(a);
  const entriesB = new Map<string, unknown>(Object.entries(b));
  if (entriesA.length !== entriesB.size) return false;

  return entriesA.every(([key, value]) => entriesB.has(key) && deepEqual(value, entriesB.get(key)));
};

/** habit-hooks-disable non-essential-comment
 * Structural equality for JSON-shaped values (objects, arrays, primitives).
 * Not meant for `Date`, `Map`, `Set` or class instances, whose content is not compared.
 */
export const deepEqual = (a: unknown, b: unknown): boolean => {
  if (a === b) return true;
  if (!isObject(a) || !isObject(b)) return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;

  return hasEqualEntries(a, b);
};

/** habit-hooks-disable non-essential-comment
 * Whether both lists hold the same distinct values, regardless of order and repetitions.
 */
export const sameSet = <T>(a: readonly T[], b: readonly T[]): boolean => {
  const setA = new Set(a);
  const setB = new Set(b);
  return setA.size === setB.size && [...setA].every((value) => setB.has(value));
};
