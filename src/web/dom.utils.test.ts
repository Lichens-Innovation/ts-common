import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { getScrollableParent } from './dom.utils';

interface FakeElementArgs {
  parentElement?: HTMLElement | null;
  overflowY?: string;
  scrollHeight?: number;
}

const createElement = ({
  parentElement = null,
  overflowY = 'visible',
  scrollHeight = 100,
}: FakeElementArgs = {}): HTMLElement =>
  ({ parentElement, overflowY, scrollHeight, clientHeight: 100 }) as unknown as HTMLElement;

describe('getScrollableParent', () => {
  beforeEach(() => {
    vi.stubGlobal('window', { getComputedStyle: (element: unknown) => element });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it.each(['auto', 'scroll'])('returns the nearest overflowing ancestor with overflow-y %s', (overflowY) => {
    // arrange
    const root = createElement({ overflowY, scrollHeight: 500 });
    const scrollable = createElement({ parentElement: root, overflowY, scrollHeight: 500 });
    const notOverflowing = createElement({ parentElement: scrollable, overflowY });
    const hidden = createElement({ parentElement: notOverflowing, overflowY: 'hidden', scrollHeight: 500 });
    const element = createElement({ parentElement: hidden });
    // act
    const result = getScrollableParent(element);
    // assert
    expect(result).toBe(scrollable);
  });

  it('returns null when no ancestor scrolls', () => {
    // arrange
    const element = createElement({ parentElement: createElement() });
    // act
    const result = getScrollableParent(element);
    // assert
    expect(result).toBeNull();
  });

  it.each([null, undefined])('returns null for %s', (element) => {
    // act
    const result = getScrollableParent(element);
    // assert
    expect(result).toBeNull();
  });
});
