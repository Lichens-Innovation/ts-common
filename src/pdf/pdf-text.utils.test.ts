import { describe, expect, it } from 'vitest';
import { normalizePdfText } from './pdf-text.utils';

describe('normalizePdfText', () => {
  it.each`
    text            | expected
    ${'CO₂ / H₂O'}  | ${'CO2 / H2O'}
    ${'₀₁₂₃₄₅₆₇₈₉'} | ${'0123456789'}
    ${'Débit m³'}   | ${'Débit m³'}
    ${''}           | ${''}
  `('turns "$text" into "$expected"', ({ text, expected }) => {
    // act
    const result = normalizePdfText(text);
    // assert
    expect(result).toBe(expected);
  });
});
