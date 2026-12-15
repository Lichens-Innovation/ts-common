import { describe, expect, it } from 'vitest';
import { getDirectoryOnly, getFileExtension, getFilenameOnly, getFilenameWithoutExtension } from './filename.utils';

describe('Tests suite for filename utilities', () => {
  describe('getFileExtension', () => {
    it.each`
      filename         | expected
      ${null}          | ${''}
      ${undefined}     | ${''}
      ${''}            | ${''}
      ${'   '}         | ${''}
      ${'\t\n'}        | ${''}
      ${'file.pdf'}    | ${'pdf'}
      ${'file.PDF'}    | ${'pdf'}
      ${'doc.xlsx'}    | ${'xlsx'}
      ${'image.JPEG'}  | ${'jpeg'}
      ${'a.b.c'}       | ${'c'}
      ${'.hidden'}     | ${'hidden'}
      ${'noextension'} | ${''}
      ${'file.'}       | ${''}
    `('should return "$expected" for "$filename"', ({ filename, expected }) => {
      // act
      const result = getFileExtension(filename);
      // assert
      expect(result).toBe(expected);
    });
  });
});

describe('path parts', () => {
  it.each`
    fileUri                          | filename                | withoutExtension     | directory
    ${'/path/to/file.txt'}           | ${'file.txt'}           | ${'file'}            | ${'/path/to'}
    ${'file:///path/to/file.txt'}    | ${'file.txt'}           | ${'file'}            | ${'file:///path/to'}
    ${'/path/to/file.backup.tar.gz'} | ${'file.backup.tar.gz'} | ${'file.backup.tar'} | ${'/path/to'}
    ${'/path.with.dots/file'}        | ${'file'}               | ${'file'}            | ${'/path.with.dots'}
    ${'/path/to/.hidden'}            | ${'.hidden'}            | ${''}                | ${'/path/to'}
    ${'relative/file.'}              | ${'file.'}              | ${'file'}            | ${'relative'}
    ${'file.txt'}                    | ${'file.txt'}           | ${'file'}            | ${''}
    ${'/'}                           | ${''}                   | ${''}                | ${''}
    ${''}                            | ${''}                   | ${''}                | ${''}
  `('splits "$fileUri"', ({ fileUri, filename, withoutExtension, directory }) => {
    // act
    const result = {
      filename: getFilenameOnly(fileUri),
      withoutExtension: getFilenameWithoutExtension(fileUri),
      directory: getDirectoryOnly(fileUri),
    };
    // assert
    expect(result).toEqual({ filename, withoutExtension, directory });
  });
});
