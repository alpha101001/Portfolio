// Compares a 9 to 6 day in Dhaka with the visitor's own. All times are minutes in the visitor's day.

const DHAKA_OFFSET = 6 * 60;
const DAY = 24 * 60;

export const WORK_START = 9 * 60;
export const WORK_END = 18 * 60;

/** How far Dhaka is ahead of the visitor, who gives their minutes east of UTC. */
export const minutesAhead = (visitorOffset: number) => DHAKA_OFFSET - visitorOffset;

/** When people in Dhaka work, by the visitor's clock. Two parts when it runs past midnight. */
export const dayRanges = (ahead: number): [start: number, end: number][] => {
  const start = (((WORK_START - ahead) % DAY) + DAY) % DAY;
  const end = start + WORK_END - WORK_START;
  if (end <= DAY) return [[start, end]];
  return [
    [0, end - DAY],
    [start, DAY],
  ];
};

/** The parts of the visitor's working day that people in Dhaka work too. */
export const sharedRanges = (ahead: number) =>
  dayRanges(ahead)
    .map(([start, end]): [number, number] => [
      Math.max(start, WORK_START),
      Math.min(end, WORK_END),
    ])
    .filter(([start, end]) => start < end);

export const overlapMinutes = (ahead: number) =>
  sharedRanges(ahead).reduce((total, [start, end]) => total + end - start, 0);

const count = (amount: number, unit: string) => `${amount} ${unit}${amount === 1 ? "" : "s"}`;

export const describeGap = (ahead: number) => {
  if (ahead === 0) return "You are in the same time zone";
  const hours = Math.floor(Math.abs(ahead) / 60);
  const minutes = Math.abs(ahead) % 60;
  const gap = [hours && count(hours, "hour"), minutes && count(minutes, "minute")]
    .filter(Boolean)
    .join(" ");
  return `Dhaka is ${gap} ${ahead > 0 ? "ahead of" : "behind"} you`;
};

export const describeOverlap = (ahead: number) => {
  const shared = overlapMinutes(ahead);
  if (shared === WORK_END - WORK_START) return "We would share the whole working day.";
  if (shared === 0) {
    return "9 to 6 days don't overlap, but I worked with US clients and teams from 2022 to 2024.";
  }
  return `9 to 6 days in both places share ${count(Number((shared / 60).toFixed(2)), "hour")}.`;
};
