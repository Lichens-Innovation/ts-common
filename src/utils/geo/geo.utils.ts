import { isNullish } from '../runtime/types.utils';

export interface Coordinates {
  latitude: number;
  longitude: number;
}

/** habit-hooks-disable non-essential-comment
 * Any GeoJSON geometry, typed or as an opaque JSON object handed over by an API.
 */
export interface GeometryLike {
  type?: unknown;
  coordinates?: unknown;
}

/** GeoJSON order: `[longitude, latitude]`. habit-hooks-disable non-essential-comment */
type Position = [number, number];

const EARTH_RADIUS_M = 6_371_000;
const MAX_LATITUDE = 90;
const MAX_LONGITUDE = 180;
const METERS_IN_KM = 1000;

export const degreesToRadians = (degrees: number): number => (degrees * Math.PI) / 180;

const hasFiniteCoordinates = ({ latitude, longitude }: Coordinates): boolean =>
  Number.isFinite(latitude) && Number.isFinite(longitude);

const assertCoordinatesInRange = ({ latitude, longitude }: Coordinates): void => {
  if (Math.abs(latitude) > MAX_LATITUDE || Math.abs(longitude) > MAX_LONGITUDE) {
    throw new Error(`[haversineDistanceMeters] Coordinates out of range: (${latitude}, ${longitude})`);
  }
};

/** habit-hooks-disable non-essential-comment
 * Great-circle distance. A non-finite coordinate yields `Infinity`, so an unknown position sorts last instead
 * of scrambling the sort with `NaN`; a latitude or longitude outside the globe throws.
 */
export const haversineDistanceMeters = (from: Coordinates, to: Coordinates): number => {
  if (!hasFiniteCoordinates(from) || !hasFiniteCoordinates(to)) return Infinity;

  assertCoordinatesInRange(from);
  assertCoordinatesInRange(to);

  const deltaLatitude = degreesToRadians(to.latitude - from.latitude);
  const deltaLongitude = degreesToRadians(to.longitude - from.longitude);
  const h =
    Math.sin(deltaLatitude / 2) ** 2 +
    Math.cos(degreesToRadians(from.latitude)) *
      Math.cos(degreesToRadians(to.latitude)) *
      Math.sin(deltaLongitude / 2) ** 2;

  return 2 * EARTH_RADIUS_M * Math.asin(Math.min(1, Math.sqrt(h)));
};

const collectPositions = (coordinates: unknown): Position[] => {
  if (!Array.isArray(coordinates)) return [];

  const [longitude, latitude] = coordinates as unknown[];
  if (typeof longitude === 'number' && typeof latitude === 'number') return [[longitude, latitude]];

  return coordinates.flatMap(collectPositions);
};

/** habit-hooks-disable non-essential-comment
 * Average of every position of the geometry: a rough centroid, good enough to sort by proximity.
 * `null` without usable coordinates (a `GeometryCollection` included). Not reliable across the antimeridian.
 */
export const geometryRepresentativePoint = (geometry?: GeometryLike | null): Coordinates | null => {
  if (isNullish(geometry) || geometry.type === 'GeometryCollection') return null;

  const positions = collectPositions(geometry.coordinates);
  if (positions.length === 0) return null;

  const longitudeSum = positions.reduce((sum, [longitude]) => sum + longitude, 0);
  const latitudeSum = positions.reduce((sum, [, latitude]) => sum + latitude, 0);
  return { latitude: latitudeSum / positions.length, longitude: longitudeSum / positions.length };
};

/** habit-hooks-disable non-essential-comment
 * `999.4` → `999 m`, `1550` → `1.6 km`; `null` for a missing, non-finite or negative distance.
 */
export const formatDistanceMeters = (meters?: number | null): string | null => {
  if (isNullish(meters) || !Number.isFinite(meters) || meters < 0) return null;
  if (meters < METERS_IN_KM) return `${Math.round(meters)} m`;

  return `${(meters / METERS_IN_KM).toFixed(1)} km`;
};
