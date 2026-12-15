import { describe, expect, it } from 'vitest';
import { preserveAspectFit } from './dimensions.utils';

describe('preserveAspectFit', () => {
  it.each`
    availableWidth | availableHeight | aspectRatio  | expected
    ${1600}        | ${1200}         | ${undefined} | ${{ width: 1600, height: 900 }}
    ${1600}        | ${450}          | ${undefined} | ${{ width: 800, height: 450 }}
    ${400}         | ${300}          | ${1}         | ${{ width: 300, height: 300 }}
    ${0}           | ${0}            | ${undefined} | ${{ width: 0, height: 0 }}
  `('fits ratio $aspectRatio in $availableWidth x $availableHeight', ({ expected, ...args }) => {
    // act
    const result = preserveAspectFit(args);
    // assert
    expect(result).toEqual(expected);
  });
});
