import { describe, expect, it } from 'vitest';
import { formatDistanceMeters, geometryRepresentativePoint, haversineDistanceMeters } from './geo.utils';

const MONTREAL = { latitude: 45.501, longitude: -73.567 };
const QUEBEC_CITY = { latitude: 46.813, longitude: -71.208 };

describe('haversineDistanceMeters', () => {
  it('is zero for the same point', () => {
    // act
    const result = haversineDistanceMeters(MONTREAL, MONTREAL);
    // assert
    expect(result).toBe(0);
  });

  it('matches the known distance between Montreal and Quebec City, both ways', () => {
    // act
    const there = haversineDistanceMeters(MONTREAL, QUEBEC_CITY);
    const back = haversineDistanceMeters(QUEBEC_CITY, MONTREAL);
    // assert
    expect(there).toBeGreaterThan(225_000);
    expect(there).toBeLessThan(240_000);
    expect(back).toBeCloseTo(there, 6);
  });

  it('takes the short way across the antimeridian', () => {
    // arrange
    const west = { latitude: 0, longitude: 179.9 };
    const east = { latitude: 0, longitude: -179.9 };
    // act
    const result = haversineDistanceMeters(west, east);
    // assert
    expect(result).toBeLessThan(30_000);
  });

  it.each([
    { from: MONTREAL, to: { latitude: Number.NaN, longitude: -73.5 } },
    { from: { latitude: 45, longitude: Infinity }, to: MONTREAL },
  ])('returns Infinity for a non-finite coordinate', ({ from, to }) => {
    // act
    const result = haversineDistanceMeters(from, to);
    // assert
    expect(result).toBe(Infinity);
  });

  it.each([
    { latitude: 200, longitude: -73.5 },
    { latitude: 45, longitude: 181 },
  ])('throws for ($latitude, $longitude), outside the globe', (to) => {
    // act
    const measure = () => haversineDistanceMeters(MONTREAL, to);
    // assert
    expect(measure).toThrow('out of range');
  });
});

describe('geometryRepresentativePoint', () => {
  it.each`
    type                    | coordinates                             | expected
    ${'Point'}              | ${[-73.567, 45.501]}                    | ${{ latitude: 45.501, longitude: -73.567 }}
    ${'Point'}              | ${[-73.5, 45.5, 30]}                    | ${{ latitude: 45.5, longitude: -73.5 }}
    ${'LineString'}         | ${[[-74, 45], [-73, 46]]}               | ${{ latitude: 45.5, longitude: -73.5 }}
    ${'LineString'}         | ${[[-73.5, 45.5], ['nonsense', null]]}  | ${{ latitude: 45.5, longitude: -73.5 }}
    ${'MultiPolygon'}       | ${[[[[0, 0], [0, 2], [2, 2], [2, 0]]]]} | ${{ latitude: 1, longitude: 1 }}
    ${'Point'}              | ${[]}                                   | ${null}
    ${'Point'}              | ${undefined}                            | ${null}
    ${'GeometryCollection'} | ${undefined}                            | ${null}
  `('averages the positions of a $type', ({ type, coordinates, expected }) => {
    // act
    const result = geometryRepresentativePoint({ type, coordinates });
    // assert
    expect(result).toEqual(expected);
  });

  it.each([null, undefined])('returns null for %s', (geometry) => {
    // act
    const result = geometryRepresentativePoint(geometry);
    // assert
    expect(result).toBeNull();
  });
});

describe('formatDistanceMeters', () => {
  it.each`
    meters        | expected
    ${0}          | ${'0 m'}
    ${999.4}      | ${'999 m'}
    ${1000}       | ${'1.0 km'}
    ${1550}       | ${'1.6 km'}
    ${-5}         | ${null}
    ${null}       | ${null}
    ${undefined}  | ${null}
    ${Infinity}   | ${null}
    ${Number.NaN} | ${null}
  `('formats $meters as $expected', ({ meters, expected }) => {
    // act
    const result = formatDistanceMeters(meters);
    // assert
    expect(result).toBe(expected);
  });
});
