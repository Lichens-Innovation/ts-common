import { isNullish } from '../runtime/types.utils';

export interface TimeSpanParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

// .NET TimeSpan serialization: "[d.]hh:mm:ss[.fffffff]" (e.g. "07:11:41.4758619") habit-hooks-disable non-essential-comment
const DOTNET_TIMESPAN_REGEX = /^(?:(\d+)\.)?(\d{1,2}):(\d{2}):(\d{2})(?:\.\d+)?$/;

/** habit-hooks-disable non-essential-comment
 * Fractional seconds are dropped; `null` for a missing, negative or unreadable value.
 */
export const parseDotNetTimeSpan = (value?: string | null): TimeSpanParts | null => {
  if (isNullish(value)) return null;

  const match = DOTNET_TIMESPAN_REGEX.exec(value.trim());
  if (!match) return null;

  const [, days, hours, minutes, seconds] = match;
  return {
    days: Number(days ?? 0),
    hours: Number(hours),
    minutes: Number(minutes),
    seconds: Number(seconds),
  };
};

export interface DurationUnitLabels {
  day: string;
  hour: string;
  minute: string;
  second: string;
}

const DEFAULT_UNIT_LABELS: DurationUnitLabels = { day: 'd', hour: 'h', minute: 'min', second: 's' };

/** habit-hooks-disable non-essential-comment
 * Shows the largest unit and the next one: `"07:11:41.47"` → `"7 h 11 min"`, `"2.03:04:05"` → `"2 d 3 h"`.
 * An unreadable value is returned as is.
 */
export const formatDotNetTimeSpan = (
  value?: string | null,
  unitLabels: DurationUnitLabels = DEFAULT_UNIT_LABELS
): string => {
  const parts = parseDotNetTimeSpan(value);
  if (isNullish(parts)) return value ?? '';

  const units = [
    { amount: parts.days, label: unitLabels.day },
    { amount: parts.hours, label: unitLabels.hour },
    { amount: parts.minutes, label: unitLabels.minute },
    { amount: parts.seconds, label: unitLabels.second },
  ];

  const firstNonZeroIndex = units.findIndex(({ amount }) => amount > 0);
  if (firstNonZeroIndex === -1) return `0 ${unitLabels.second}`;

  return units
    .slice(firstNonZeroIndex, firstNonZeroIndex + 2)
    .filter(({ amount }) => amount > 0)
    .map(({ amount, label }) => `${amount} ${label}`)
    .join(' ');
};
