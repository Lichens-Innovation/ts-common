const SCROLLABLE_OVERFLOWS = ['auto', 'scroll'];

const isVerticallyScrollable = (element: HTMLElement): boolean => {
  const { overflowY } = window.getComputedStyle(element);
  return SCROLLABLE_OVERFLOWS.includes(overflowY) && element.scrollHeight > element.clientHeight;
};

/** habit-hooks-disable non-essential-comment
 * Nearest ancestor of `element` that can scroll vertically, or `null`.
 * Useful before navigation, when a shared layout scroll container would otherwise keep its scroll position.
 */
export const getScrollableParent = (element?: HTMLElement | null): HTMLElement | null => {
  let current = element?.parentElement ?? null;
  while (current && !isVerticallyScrollable(current)) {
    current = current.parentElement;
  }

  return current;
};
