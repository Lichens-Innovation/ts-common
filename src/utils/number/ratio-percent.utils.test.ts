import { describe, expect, it } from 'vitest';
import { percentStringToRatio, ratioToPercentString } from './ratio-percent.utils';

describe('ratioToPercentString', () => {
  it.each`
    value        | decimals     | expected
    ${0.968}     | ${undefined} | ${'96.8'}
    ${1}         | ${undefined} | ${'100'}
    ${0}         | ${undefined} | ${'0'}
    ${0.9685}    | ${2}         | ${'96.85'}
    ${null}      | ${undefined} | ${''}
    ${undefined} | ${undefined} | ${''}
  `('converts $value to "$expected"', ({ value, decimals, expected }) => {
    // act
    const result = ratioToPercentString({ value, decimals });
    // assert
    expect(result).toBe(expected);
  });
});

describe('percentStringToRatio', () => {
  it.each`
    value        | expected
    ${'96.8'}    | ${0.968}
    ${'100'}     | ${1}
    ${'0'}       | ${0}
    ${''}        | ${undefined}
    ${'   '}     | ${undefined}
    ${null}      | ${undefined}
    ${undefined} | ${undefined}
    ${'abc'}     | ${undefined}
    ${'96.8%'}   | ${undefined}
  `('converts "$value" to $expected', ({ value, expected }) => {
    // act
    const result = percentStringToRatio(value);
    // assert
    expect(result).toBe(expected);
  });
});
