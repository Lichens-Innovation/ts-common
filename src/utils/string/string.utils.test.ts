import { describe, expect, it } from 'vitest';
import {
  capitalizeFirst,
  countWords,
  isAlphanumeric,
  isBlank,
  isNotBlank,
  isValidEmail,
  isValidIpv4,
  normalizeForSearch,
  orDash,
  parseCommaSeparatedList,
  removeDiacriticalMarks,
  slugify,
  toCamelCase,
  toKebabCase,
  truncate,
} from './string.utils';

describe('Tests suite for string utilities', () => {
  describe('isAlphanumeric', () => {
    it.each`
      value          | expected
      ${'abc 123'}   | ${true}
      ${'Père Noël'} | ${false}
    `('should delegate to REGEX_ALPHANUMERIC and return $expected for "$value"', ({ value, expected }) => {
      // act
      const result = isAlphanumeric(value);
      // assert
      expect(result).toBe(expected);
    });
  });

  describe('Tests for the removeDiacriticalMarks function', () => {
    it.each`
      value                                           | expected
      ${"Ça va très bien, n'est-ce pas?"}             | ${"Ca va tres bien, n'est-ce pas?"}
      ${'éàùëïö'}                                     | ${'eaueio'}
      ${'Café'}                                       | ${'Cafe'}
      ${'Noël'}                                       | ${'Noel'}
      ${"L'été est là!"}                              | ${"L'ete est la!"}
      ${'München'}                                    | ${'Munchen'}
      ${'José'}                                       | ${'Jose'}
      ${'Fiancée'}                                    | ${'Fiancee'}
      ${'Résumé'}                                     | ${'Resume'}
      ${"À l'école"}                                  | ${"A l'ecole"}
      ${'Süs'}                                        | ${'Sus'}
      ${'naïve'}                                      | ${'naive'}
      ${''}                                           | ${''}
      ${'{{filename}}_{{{yyyy-MM-dd}}}_{{{HHmmss}}}'} | ${'{{filename}}_{{{yyyy-MM-dd}}}_{{{HHmmss}}}'}
    `('should return "$expected" for "$value"', ({ value, expected }) => {
      // act
      const result = removeDiacriticalMarks(value);
      // assert
      expect(result).toBe(expected);
    });
  });

  describe('isBlank', () => {
    it.each`
      value        | expected
      ${null}      | ${true}
      ${undefined} | ${true}
      ${''}        | ${true}
      ${'   '}     | ${true}
      ${'\t\n'}    | ${true}
      ${'hello'}   | ${false}
      ${'  hello'} | ${false}
      ${'hello  '} | ${false}
      ${'0'}       | ${false}
    `('should return $expected for "$value"', ({ value, expected }) => {
      // act
      const result = isBlank(value);
      // assert
      expect(result).toBe(expected);
    });
  });

  describe('isNotBlank', () => {
    it.each`
      value        | expected
      ${null}      | ${false}
      ${undefined} | ${false}
      ${''}        | ${false}
      ${'   '}     | ${false}
      ${'\t\n'}    | ${false}
      ${'hello'}   | ${true}
      ${'  hello'} | ${true}
      ${'hello  '} | ${true}
      ${'0'}       | ${true}
    `('should return $expected for "$value"', ({ value, expected }) => {
      // act
      const result = isNotBlank(value);
      // assert
      expect(result).toBe(expected);
    });
  });

  describe('capitalizeFirst', () => {
    it.each`
      value        | expected
      ${'hello'}   | ${'Hello'}
      ${'Hello'}   | ${'Hello'}
      ${'HELLO'}   | ${'HELLO'}
      ${'h'}       | ${'H'}
      ${''}        | ${''}
      ${null}      | ${null}
      ${undefined} | ${undefined}
      ${'123abc'}  | ${'123abc'}
      ${'éclair'}  | ${'Éclair'}
    `('should return "$expected" for "$value"', ({ value, expected }) => {
      // act
      const result = capitalizeFirst(value);
      // assert
      expect(result).toBe(expected);
    });
  });

  describe('countWords', () => {
    it.each`
      text                         | expected
      ${'hello world'}             | ${2}
      ${'one'}                     | ${1}
      ${'one two three four five'} | ${5}
      ${'  spaced   out  words  '} | ${3}
      ${''}                        | ${0}
      ${'   '}                     | ${0}
      ${null}                      | ${0}
      ${undefined}                 | ${0}
      ${'hello\nworld\ttab'}       | ${3}
    `('should return $expected for "$text"', ({ text, expected }) => {
      // act
      const result = countWords(text);
      // assert
      expect(result).toBe(expected);
    });
  });

  describe('truncate', () => {
    it.each`
      str              | maxLength | ellipsis | expected
      ${'hello world'} | ${5}      | ${'...'} | ${'he...'}
      ${'hello world'} | ${11}     | ${'...'} | ${'hello world'}
      ${'hello world'} | ${12}     | ${'...'} | ${'hello world'}
      ${'hello'}       | ${10}     | ${'...'} | ${'hello'}
      ${'hello world'} | ${8}      | ${'…'}   | ${'hello w…'}
      ${'short'}       | ${3}      | ${'...'} | ${'...'}
      ${''}            | ${10}     | ${'...'} | ${''}
      ${null}          | ${10}     | ${'...'} | ${null}
      ${undefined}     | ${10}     | ${'...'} | ${undefined}
    `(
      'should return "$expected" for str="$str", maxLength=$maxLength, ellipsis="$ellipsis"',
      ({ str, maxLength, ellipsis, expected }) => {
        // act
        const result = truncate(str, maxLength, ellipsis);
        // assert
        expect(result).toBe(expected);
      }
    );

    it('should use default ellipsis when not provided', () => {
      // act
      const result = truncate('hello world', 8);
      // assert
      expect(result).toBe('hello...');
    });
  });

  describe('toKebabCase', () => {
    it.each`
      value                      | expected
      ${'myComponentName'}       | ${'my-component-name'}
      ${'MyPascalCase'}          | ${'my-pascal-case'}
      ${'XMLParser'}             | ${'xml-parser'}
      ${'snake_case_string'}     | ${'snake-case-string'}
      ${'already-kebab'}         | ${'already-kebab'}
      ${'some string spaces'}    | ${'some-string-spaces'}
      ${'  trimmed  '}           | ${'trimmed'}
      ${'multiple__underscores'} | ${'multiple-underscores'}
      ${''}                      | ${''}
      ${null}                    | ${''}
      ${undefined}               | ${''}
    `('should return "$expected" for "$value"', ({ value, expected }) => {
      // act
      const result = toKebabCase(value);
      // assert
      expect(result).toBe(expected);
    });
  });

  describe('toCamelCase', () => {
    it.each`
      value                      | expected
      ${'my-component-name'}     | ${'myComponentName'}
      ${'my_snake_case'}         | ${'mySnakeCase'}
      ${'MyPascalCase'}          | ${'myPascalCase'}
      ${'hello world'}           | ${'helloWorld'}
      ${'already'}               | ${'already'}
      ${'multiple--dashes'}      | ${'multipleDashes'}
      ${'multiple__underscores'} | ${'multipleUnderscores'}
      ${'  spaced  words  '}     | ${'spacedWords'}
      ${''}                      | ${''}
      ${null}                    | ${''}
      ${undefined}               | ${''}
    `('should return "$expected" for "$value"', ({ value, expected }) => {
      // act
      const result = toCamelCase(value);
      // assert
      expect(result).toBe(expected);
    });
  });

  describe('slugify', () => {
    it.each`
      value                       | expected
      ${'Hello World'}            | ${'hello-world'}
      ${'Héllo Wörld!'}           | ${'hello-world'}
      ${'  My Blog Post  '}       | ${'my-blog-post'}
      ${'múltiple---hyphens'}     | ${'multiple-hyphens'}
      ${'---leading-trailing---'} | ${'leading-trailing'}
      ${'Ça va très bien'}        | ${'ca-va-tres-bien'}
      ${'UPPERCASE STRING'}       | ${'uppercase-string'}
      ${'special!@#$%chars'}      | ${'special-chars'}
      ${'already-a-slug'}         | ${'already-a-slug'}
      ${'123 numbers 456'}        | ${'123-numbers-456'}
      ${''}                       | ${''}
      ${null}                     | ${''}
      ${undefined}                | ${''}
    `('should return "$expected" for "$value"', ({ value, expected }) => {
      // act
      const result = slugify(value);
      // assert
      expect(result).toBe(expected);
    });
  });

  describe('parseCommaSeparatedList', () => {
    it.each`
      raw              | expected
      ${null}          | ${[]}
      ${undefined}     | ${[]}
      ${''}            | ${[]}
      ${'   '}         | ${[]}
      ${'\t\n'}        | ${[]}
      ${'a'}           | ${['a']}
      ${'a,b,c'}       | ${['a', 'b', 'c']}
      ${' a , b , c '} | ${['a', 'b', 'c']}
      ${'a,,b,,c'}     | ${['a', 'b', 'c']}
      ${',a,b,c,'}     | ${['a', 'b', 'c']}
      ${'  a  ,  b  '} | ${['a', 'b']}
    `('should return $expected for "$raw"', ({ raw, expected }) => {
      // act
      const result = parseCommaSeparatedList(raw);
      // assert
      expect(result).toEqual(expected);
    });
  });
});

describe('normalizeForSearch', () => {
  it.each`
    value                 | expected
    ${null}               | ${''}
    ${undefined}          | ${''}
    ${'   '}              | ${''}
    ${'Déversement'}      | ${'deversement'}
    ${'À côté'}           | ${'a cote'}
    ${'Français'}         | ${'francais'}
    ${'CŒUR'}             | ${'coeur'}
    ${'Ex æquo'}          | ${'ex aequo'}
    ${'e\u0301'}          | ${'e'}
    ${'\u00e9'}           | ${'e'}
    ${'  hello \t world'} | ${'hello world'}
    ${'Pompe #3 (nord)'}  | ${'pompe #3 (nord)'}
  `('folds "$value" to "$expected"', ({ value, expected }) => {
    // act
    const result = normalizeForSearch(value);
    // assert
    expect(result).toBe(expected);
  });
});

describe('isValidEmail', () => {
  it.each`
    value                     | expected
    ${'jean.dupont@acme.com'} | ${true}
    ${'a+b@sub.acme.ca'}      | ${true}
    ${'jean@acme'}            | ${false}
    ${'jean dupont@acme.com'} | ${false}
    ${'@acme.com'}            | ${false}
    ${'a@b@acme.com'}         | ${false}
    ${''}                     | ${false}
    ${null}                   | ${false}
  `('returns $expected for "$value"', ({ value, expected }) => {
    // act
    const result = isValidEmail(value);
    // assert
    expect(result).toBe(expected);
  });
});

describe('isValidIpv4', () => {
  it.each(['192.168.1.10', '0.0.0.0', '255.255.255.255', '10.0.0.1'])('accepts %s', (value) => {
    // act
    const result = isValidIpv4(value);
    // assert
    expect(result).toBe(true);
  });

  it.each([null, '', 'abc', '192.168.1', '192.168.1.256', '192.168.01.1', '1.2.3.4.5', ' 1.2.3.4', '1.2.3.-4'])(
    'rejects %j',
    (value) => {
      // act
      const result = isValidIpv4(value);
      // assert
      expect(result).toBe(false);
    }
  );
});

describe('orDash', () => {
  it.each`
    value        | expected
    ${null}      | ${'-'}
    ${undefined} | ${'-'}
    ${''}        | ${'-'}
    ${'  '}      | ${'-'}
    ${0}         | ${'0'}
    ${12.5}      | ${'12.5'}
    ${'text'}    | ${'text'}
  `('shows "$value" as "$expected"', ({ value, expected }) => {
    // act
    const result = orDash(value);
    // assert
    expect(result).toBe(expected);
  });

  it('uses the provided dash', () => {
    // act
    const result = orDash(null, '—');
    // assert
    expect(result).toBe('—');
  });
});
