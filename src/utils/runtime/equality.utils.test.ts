import { describe, expect, it } from 'vitest';
import { deepEqual, sameSet } from './equality.utils';

describe('deepEqual', () => {
  it.each`
    a                          | b                          | expected
    ${1}                       | ${1}                       | ${true}
    ${1}                       | ${'1'}                     | ${false}
    ${null}                    | ${null}                    | ${true}
    ${null}                    | ${{}}                      | ${false}
    ${[]}                      | ${{}}                      | ${false}
    ${[1, 2]}                  | ${[1, 2]}                  | ${true}
    ${[1, 2]}                  | ${[2, 1]}                  | ${false}
    ${[1]}                     | ${[1, 2]}                  | ${false}
    ${{ a: 1, b: [{ c: 2 }] }} | ${{ b: [{ c: 2 }], a: 1 }} | ${true}
    ${{ a: { b: 1 } }}         | ${{ a: { b: 2 } }}         | ${false}
    ${{ a: undefined }}        | ${{ b: undefined }}        | ${false}
  `('compares $a and $b: $expected', ({ a, b, expected }) => {
    // act
    const result = deepEqual(a, b);
    // assert
    expect(result).toBe(expected);
  });
});

describe('sameSet', () => {
  it.each`
    a             | b             | expected
    ${[]}         | ${[]}         | ${true}
    ${['x', 'y']} | ${['y', 'x']} | ${true}
    ${['x']}      | ${['x', 'y']} | ${false}
    ${['x', 'x']} | ${['x', 'y']} | ${false}
    ${['x', 'x']} | ${['x']}      | ${true}
  `('compares $a and $b: $expected', ({ a, b, expected }) => {
    // act
    const result = sameSet(a, b);
    // assert
    expect(result).toBe(expected);
  });
});
