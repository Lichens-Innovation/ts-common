import { describe, expect, it } from 'vitest';
import { formatDotNetTimeSpan, parseDotNetTimeSpan } from './dotnet-timespan.utils';

describe('parseDotNetTimeSpan', () => {
  it.each`
    value                 | expected
    ${'07:11:41.4758619'} | ${{ days: 0, hours: 7, minutes: 11, seconds: 41 }}
    ${'2.03:04:05'}       | ${{ days: 2, hours: 3, minutes: 4, seconds: 5 }}
    ${null}               | ${null}
    ${undefined}          | ${null}
    ${''}                 | ${null}
    ${'garbage'}          | ${null}
    ${'12:34'}            | ${null}
    ${'-01:00:00'}        | ${null}
  `('parses "$value"', ({ value, expected }) => {
    // act
    const result = parseDotNetTimeSpan(value);
    // assert
    expect(result).toEqual(expected);
  });
});

describe('formatDotNetTimeSpan', () => {
  it.each`
    value                 | expected
    ${'07:11:41.4758619'} | ${'7 h 11 min'}
    ${'2.03:04:05'}       | ${'2 d 3 h'}
    ${'1.00:30:00'}       | ${'1 d'}
    ${'00:00:42'}         | ${'42 s'}
    ${'00:00:00'}         | ${'0 s'}
    ${'garbage'}          | ${'garbage'}
    ${null}               | ${''}
  `('formats "$value" as "$expected"', ({ value, expected }) => {
    // act
    const result = formatDotNetTimeSpan(value);
    // assert
    expect(result).toBe(expected);
  });

  it('uses the provided unit labels', () => {
    // arrange
    const labels = { day: 'j', hour: 'h', minute: 'min', second: 's' };
    // act
    const result = formatDotNetTimeSpan('2.03:04:05', labels);
    // assert
    expect(result).toBe('2 j 3 h');
  });
});
