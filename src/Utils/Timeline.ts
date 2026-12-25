// Jobs on a shared time axis. Months are written as "2025-08", and an end month counts in full.

export interface Axis {
  start: string;
  end: string;
}

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/** Months since year 0, so that two dates can be subtracted. */
const toIndex = (yearMonth: string) => {
  const [year, month] = yearMonth.split("-").map(Number);
  return year * 12 + month - 1;
};

const formatMonth = (yearMonth: string) => {
  const index = toIndex(yearMonth);
  return `${MONTHS[index % 12]} ${Math.floor(index / 12)}`;
};

export const formatPeriod = (start: string, end?: string) =>
  `${formatMonth(start)} to ${end ? formatMonth(end) : "present"}`;

export const toYearMonth = (date: Date) => date.toISOString().slice(0, 7);

/** How far along the axis something is, in percent. */
const along = (months: number, axis: Axis) =>
  (months / (toIndex(axis.end) + 1 - toIndex(axis.start))) * 100;

export const placeSpan = (start: string, end: string, axis: Axis) => ({
  left: along(toIndex(start) - toIndex(axis.start), axis),
  width: along(toIndex(end) + 1 - toIndex(start), axis),
});

export const yearTicks = (axis: Axis) => {
  const first = Math.ceil(toIndex(axis.start) / 12);
  const last = Math.floor(toIndex(axis.end) / 12);
  return Array.from({ length: last - first + 1 }, (_, i) => ({
    year: first + i,
    left: along((first + i) * 12 - toIndex(axis.start), axis),
  }));
};
