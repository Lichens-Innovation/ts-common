export interface Dimensions {
  width: number;
  height: number;
}

export const DEFAULT_ASPECT_RATIO = 16 / 9;

interface PreserveAspectFitArgs {
  availableWidth: number;
  availableHeight: number;
  aspectRatio?: number;
}

/** habit-hooks-disable non-essential-comment
 * Largest dimensions of the given aspect ratio (width / height) that fit in the available space.
 */
export const preserveAspectFit = ({
  availableWidth,
  availableHeight,
  aspectRatio = DEFAULT_ASPECT_RATIO,
}: PreserveAspectFitArgs): Dimensions => {
  const heightFromWidth = availableWidth / aspectRatio;
  if (heightFromWidth <= availableHeight) {
    return { width: availableWidth, height: heightFromWidth };
  }

  return { width: availableHeight * aspectRatio, height: availableHeight };
};
