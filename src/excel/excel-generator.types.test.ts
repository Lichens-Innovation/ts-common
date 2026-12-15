import { describe, expect, it } from 'vitest';
import { createBorderAllSides } from './excel-generator.types';

describe('createBorderAllSides', () => {
  it('puts the same thin border on the four sides', () => {
    // arrange
    const side = { style: 'thin', color: { argb: 'FF2F5597' } };
    // act
    const result = createBorderAllSides('2F5597');
    // assert
    expect(result).toEqual({ top: side, bottom: side, left: side, right: side });
  });
});
