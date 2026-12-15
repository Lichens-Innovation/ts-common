import { isBlank } from './string.utils';

export const getFileExtension = (filename?: string | null): string => {
  if (isBlank(filename)) {
    return '';
  }

  const lastDotIndex = filename.lastIndexOf('.');
  const hasNoDot = lastDotIndex === -1;
  if (hasNoDot) {
    return '';
  }

  const isDotfile = lastDotIndex === 0;
  if (isDotfile) {
    return filename.slice(1).toLowerCase();
  }

  return filename.slice(lastDotIndex + 1).toLowerCase();
};

/** habit-hooks-disable non-essential-comment
 * `"/path/to/file.txt"` → `"file.txt"`; empty when the path ends with `/`.
 */
export const getFilenameOnly = (fileUri: string): string => fileUri.slice(fileUri.lastIndexOf('/') + 1);

/** habit-hooks-disable non-essential-comment
 * `"/path/to/archive.tar.gz"` → `"archive.tar"`; empty for a dotfile such as `.hidden`.
 */
export const getFilenameWithoutExtension = (fileUri: string): string => {
  const filename = getFilenameOnly(fileUri);
  const lastDotIndex = filename.lastIndexOf('.');
  return lastDotIndex === -1 ? filename : filename.slice(0, lastDotIndex);
};

/** habit-hooks-disable non-essential-comment
 * `"/path/to/file.txt"` → `"/path/to"`; empty when there is no directory.
 */
export const getDirectoryOnly = (fileUri: string): string => fileUri.substring(0, fileUri.lastIndexOf('/'));
