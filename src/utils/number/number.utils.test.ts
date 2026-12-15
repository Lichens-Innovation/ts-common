import { describe, expect, it } from 'vitest';
import {
  clampToRange,
  formatBytes,
  formatCount,
  formatDuration,
  formatIntegerDisplay,
  formatWithSpaceSeparator,
  getOrderOfMagnitudeExponent,
  isInputValidInteger,
  isInputValidNegativeInteger,
  isInputValidNumber,
  isInputValidPositiveInteger,
  parseWithSpaceSeparator,
  roundUpToNearest10,
  toFixed,
} from './number.utils';

describe('Tests suite for number utilities', () => {
  describe('getOrderOfMagnitudeExponent', () => {
    it.each`
      value        | expected
      ${10}        | ${1}
      ${11}        | ${1}
      ${19}        | ${1}
      ${288}       | ${2}
      ${0}         | ${0}
      ${-10}       | ${1}
      ${-11}       | ${1}
      ${-19}       | ${1}
      ${-288}      | ${2}
      ${NaN}       | ${0}
      ${null}      | ${0}
      ${undefined} | ${0}
    `('should return $expected for value=$value', ({ value, expected }) => {
      // act
      const result = getOrderOfMagnitudeExponent(value);
      // assert
      expect(result).toBe(expected);
    });
  });

  describe('roundUpToNearest10', () => {
    it.each`
      value        | expected
      ${10}        | ${10}
      ${11}        | ${20}
      ${19}        | ${20}
      ${288}       | ${290}
      ${null}      | ${0}
      ${undefined} | ${0}
    `('should return $expected for value=$value', ({ value, expected }) => {
      // act
      const result = roundUpToNearest10(value);
      // assert
      expect(result).toBe(expected);
    });
  });
  describe('toFixed', () => {
    it.each`
      value        | decimals     | expected
      ${3.14159}   | ${3}         | ${3.142}
      ${3.14159}   | ${2}         | ${3.14}
      ${3.14159}   | ${1}         | ${3.1}
      ${3.14159}   | ${0}         | ${3}
      ${3.5}       | ${0}         | ${4}
      ${3.4}       | ${0}         | ${3}
      ${10.999}    | ${2}         | ${11}
      ${10.995}    | ${2}         | ${11}
      ${10.994}    | ${2}         | ${10.99}
      ${-3.14159}  | ${2}         | ${-3.14}
      ${0}         | ${2}         | ${0}
      ${0.1}       | ${1}         | ${0.1}
      ${0.05}      | ${1}         | ${0.1}
      ${0.04}      | ${1}         | ${0}
      ${null}      | ${2}         | ${0}
      ${undefined} | ${2}         | ${0}
      ${3.14159}   | ${undefined} | ${3}
    `('should return $expected for value=$value and decimals=$decimals', ({ value, decimals, expected }) => {
      // act
      const result = toFixed(value, decimals);
      // assert
      expect(result).toBe(expected);
    });

    it('should throw error when decimals is negative', () => {
      // act
      // assert
      expect(() => toFixed(3.14, -1)).toThrow('[toFixed] decimals must be >= 0');
    });
  });

  describe('isInputValidNumber', () => {
    it.each`
      value       | expected
      ${''}       | ${false}
      ${'   '}    | ${false}
      ${'abc'}    | ${false}
      ${'12.34'}  | ${true}
      ${'0'}      | ${true}
      ${'-5'}     | ${true}
      ${' 42 '}   | ${true}
      ${'1500.5'} | ${true}
      ${'1e2'}    | ${true}
      ${'NaN'}    | ${false}
      ${'1.2.3'}  | ${false}
    `('should return $expected for value="$value"', ({ value, expected }) => {
      // act
      const result = isInputValidNumber(value);
      // assert
      expect(result).toBe(expected);
    });
  });

  describe('isInputValidInteger', () => {
    it.each`
      value       | expected
      ${''}       | ${false}
      ${'   '}    | ${false}
      ${'12.34'}  | ${false}
      ${'1500.5'} | ${false}
      ${'0'}      | ${true}
      ${'42'}     | ${true}
      ${'-7'}     | ${true}
      ${' 100 '}  | ${true}
    `('should return $expected for value="$value"', ({ value, expected }) => {
      // act
      const result = isInputValidInteger(value);
      // assert
      expect(result).toBe(expected);
    });
  });

  describe('isInputValidPositiveInteger', () => {
    it.each`
      value       | expected
      ${''}       | ${false}
      ${'   '}    | ${false}
      ${'0'}      | ${false}
      ${'12.34'}  | ${false}
      ${'1500.5'} | ${false}
      ${'-7'}     | ${false}
      ${'1'}      | ${true}
      ${'42'}     | ${true}
      ${' 100 '}  | ${true}
    `('should return $expected for value="$value"', ({ value, expected }) => {
      // act
      const result = isInputValidPositiveInteger(value);
      // assert
      expect(result).toBe(expected);
    });
  });

  describe('isInputValidNegativeInteger', () => {
    it.each`
      value       | expected
      ${''}       | ${false}
      ${'   '}    | ${false}
      ${'0'}      | ${false}
      ${'42'}     | ${false}
      ${'12.34'}  | ${false}
      ${'1500.5'} | ${false}
      ${'-1'}     | ${true}
      ${'-7'}     | ${true}
      ${' -100 '} | ${true}
    `('should return $expected for value="$value"', ({ value, expected }) => {
      // act
      const result = isInputValidNegativeInteger(value);
      // assert
      expect(result).toBe(expected);
    });
  });

  describe('formatCount', () => {
    it.each`
      count        | expected
      ${500}       | ${'500'}
      ${1500}      | ${'1.5K'}
      ${2_500_000} | ${'2.5M'}
    `('should return $expected for count=$count', ({ count, expected }) => {
      // act
      const result = formatCount(count);
      // assert
      expect(result).toBe(expected);
    });
  });

  describe('formatDuration', () => {
    it.each`
      ms      | expected
      ${150}  | ${'150ms'}
      ${2500} | ${'2.5s'}
    `('should return $expected for ms=$ms', ({ ms, expected }) => {
      // act
      const result = formatDuration(ms);
      // assert
      expect(result).toBe(expected);
    });
  });

  describe('formatIntegerDisplay', () => {
    it.each`
      value        | expected
      ${42}        | ${'42'}
      ${42.7}      | ${'43'}
      ${42.3}      | ${'42'}
      ${0}         | ${'0'}
      ${-3.8}      | ${'-4'}
      ${null}      | ${'0'}
      ${undefined} | ${'0'}
    `('should return "$expected" for value=$value', ({ value, expected }) => {
      // act
      const result = formatIntegerDisplay(value);
      // assert
      expect(result).toBe(expected);
    });
  });

  describe('formatWithSpaceSeparator', () => {
    it.each`
      val          | rawExpected
      ${1000}      | ${1000}
      ${1000000}   | ${1000000}
      ${999}       | ${999}
      ${0}         | ${0}
      ${'1500'}    | ${1500}
      ${null}      | ${null}
      ${undefined} | ${null}
    `('round-trips $val through format→parse', ({ val, rawExpected }) => {
      // act
      const formatted = formatWithSpaceSeparator(val);
      // assert
      if (rawExpected === null) {
        expect(formatted).toBe('');
      } else {
        const parsed = parseWithSpaceSeparator(formatted);
        expect(parsed).toBe(rawExpected);
      }
    });
  });

  describe('parseWithSpaceSeparator', () => {
    it('returns NaN for undefined', () => {
      // act
      const result = parseWithSpaceSeparator(undefined);
      // assert
      expect(result).toBeNaN();
    });

    it('round-trips numbers through format→parse', () => {
      // act
      const roundTripped1000 = parseWithSpaceSeparator(formatWithSpaceSeparator(1000));
      const roundTripped1000000 = parseWithSpaceSeparator(formatWithSpaceSeparator(1000000));
      const roundTripped999 = parseWithSpaceSeparator(formatWithSpaceSeparator(999));
      // assert
      expect(roundTripped1000).toBe(1000);
      expect(roundTripped1000000).toBe(1000000);
      expect(roundTripped999).toBe(999);
    });
  });
});

describe('clampToRange', () => {
  it.each`
    value  | expected
    ${-1}  | ${0}
    ${0.4} | ${0.4}
    ${2}   | ${1}
  `('clamps $value to $expected within [0, 1]', ({ value, expected }) => {
    // act
    const result = clampToRange({ value, min: 0, max: 1 });
    // assert
    expect(result).toBe(expected);
  });
});

describe('formatBytes', () => {
  it.each`
    bytes            | expected
    ${0}             | ${'0 B'}
    ${0.5}           | ${'0 B'}
    ${1023}          | ${'1023 B'}
    ${1024}          | ${'1 KB'}
    ${1536}          | ${'1.5 KB'}
    ${1024 ** 2 - 1} | ${'1 MB'}
    ${2_456_789}     | ${'2.34 MB'}
    ${1024 ** 3}     | ${'1 GB'}
    ${1024 ** 5}     | ${'1024 TB'}
  `('formats $bytes as $expected', ({ bytes, expected }) => {
    // act
    const result = formatBytes(bytes);
    // assert
    expect(result).toBe(expected);
  });

  it.each([null, undefined, -1, Number.NaN, Infinity])('returns the fallback for %s', (bytes) => {
    // act
    const result = formatBytes(bytes, '—');
    // assert
    expect(result).toBe('—');
  });

  it('falls back to an empty string by default', () => {
    // act
    const result = formatBytes(null);
    // assert
    expect(result).toBe('');
  });
});
