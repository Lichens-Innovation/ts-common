import { describe, expect, it } from 'vitest';
import { getMediaTypeFromUri } from './media-type.utils';

describe('getMediaTypeFromUri', () => {
  it.each`
    uri                                         | expected
    ${'file:///photos/a.JPG'}                   | ${'image'}
    ${'https://acme.com/a.mp4?token=x.png#t=1'} | ${'video'}
    ${'note.m4a'}                               | ${'audio'}
    ${'report.pdf'}                             | ${undefined}
    ${'/folder.png/file'}                       | ${undefined}
    ${'https://acme.com/a?file=b.png'}          | ${undefined}
    ${''}                                       | ${undefined}
    ${null}                                     | ${undefined}
  `('returns $expected for "$uri"', ({ uri, expected }) => {
    // act
    const result = getMediaTypeFromUri(uri);
    // assert
    expect(result).toBe(expected);
  });
});
