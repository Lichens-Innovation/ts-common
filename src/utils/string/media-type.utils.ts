import { getFileExtension, getFilenameOnly } from './filename.utils';
import { isBlank } from './string.utils';

export type MediaType = 'image' | 'video' | 'audio';

export const IMAGE_EXTENSIONS: ReadonlySet<string> = new Set(
  'jpg jpeg png gif bmp webp svg tiff tif heic heif avif'.split(' ')
);

export const VIDEO_EXTENSIONS: ReadonlySet<string> = new Set(
  'mp4 mov avi mkv webm flv wmv m4v 3gp mpeg mpg'.split(' ')
);

export const AUDIO_EXTENSIONS: ReadonlySet<string> = new Set('mp3 wav ogg flac aac m4a opus'.split(' '));

/** habit-hooks-disable non-essential-comment
 * Based on the file extension only, query string and hash ignored; `undefined` when it is not a known media.
 */
export const getMediaTypeFromUri = (uri?: string | null): MediaType | undefined => {
  if (isBlank(uri)) return undefined;

  const [uriWithoutQueryAndHash] = uri.split(/[?#]/);
  const extension = getFileExtension(getFilenameOnly(uriWithoutQueryAndHash));

  if (IMAGE_EXTENSIONS.has(extension)) return 'image';
  if (VIDEO_EXTENSIONS.has(extension)) return 'video';
  if (AUDIO_EXTENSIONS.has(extension)) return 'audio';

  return undefined;
};
