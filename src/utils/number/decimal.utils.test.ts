import { describe, expect, it } from 'vitest';
import { parseDecimal } from './decimal.utils';

describe('parseDecimal', () => {
  it.each`
    raw               | expected
    ${'1,664'}        | ${1.664}
    ${'1.664'}        | ${1.664}
    ${'.5'}           | ${0.5}
    ${'16'}           | ${16}
    ${'0'}            | ${0}
    ${'0,0'}          | ${0}
    ${'-3,5'}         | ${-3.5}
    ${'+7'}           | ${7}
    ${'2 600'}        | ${2600}
    ${'2\u00A0600'}   | ${2600}
    ${'2\u202F600,5'} | ${2600.5}
  `('reads "$raw" as $expected', ({ raw, expected }) => {
    // act
    const result = parseDecimal(raw);
    // assert
    expect(result).toBe(expected);
  });

  it.each([
    null,
    undefined,
    '',
    '  ',
    '\u00A0',
    '<0,005',
    '1.234,56',
    '1,234.56',
    '1,2,3',
    '1.2.3',
    'n/a',
    '1e3',
    '9'.repeat(400),
  ])('refuses %j', (raw) => {
    // act
    const result = parseDecimal(raw);
    // assert
    expect(result).toBeNull();
  });
});
