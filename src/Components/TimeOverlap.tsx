"use client";

import { useSyncExternalStore } from "react";
import {
  dayRanges,
  describeGap,
  describeOverlap,
  minutesAhead,
  sharedRanges,
  WORK_END,
  WORK_START,
} from "@/Utils/WorkingHours";

const DAY = 24 * 60;

const subscribe = (onChange: () => void) => {
  const timer = setInterval(onChange, 10_000);
  return () => clearInterval(timer);
};
/** The current minute. Changes at most once a minute, so nothing renders in between. */
const currentMinute = () => Math.floor(Date.now() / 60_000);

const formatTime = (date: Date, timeZone?: string) =>
  new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit", timeZone }).format(date);

interface LaneProps {
  label: string;
  ranges: [number, number][];
  shared: [number, number][];
}

const Lane = ({ label, ranges, shared }: LaneProps) => (
  <div className="grid grid-cols-[4.5rem_1fr] items-center">
    <span className="text-sm text-subtle">{label}</span>
    <span className="time-lane">
      {ranges.map(([start, end]) => (
        <span key={start} style={{ left: `${(start / DAY) * 100}%`, width: `${((end - start) / DAY) * 100}%` }} />
      ))}
      {shared.map(([start, end]) => (
        <span
          key={start}
          className="is-shared"
          style={{ left: `${(start / DAY) * 100}%`, width: `${((end - start) / DAY) * 100}%` }}
        />
      ))}
    </span>
  </div>
);

/** Dhaka time beside the visitor's own working day. Worked out in their browser, never sent. */
const TimeOverlap = ({ location }: { location: string }) => {
  // The server doesn't know where the visitor is, so it leaves the space empty.
  const minute = useSyncExternalStore(subscribe, currentMinute, () => null);

  if (minute === null) {
    return <p className="min-h-56 text-muted">{location}</p>;
  }

  const now = new Date(minute * 60_000);
  const ahead = minutesAhead(-now.getTimezoneOffset());
  const shared = sharedRanges(ahead);
  const nowInDay = now.getHours() * 60 + now.getMinutes();

  return (
    <div className="min-h-56">
      <p className="type-title text-xl">It&apos;s {formatTime(now, "Asia/Dhaka")} in Dhaka</p>
      <p className="mt-1 text-muted">{describeGap(ahead)}</p>

      <div aria-hidden="true" className="relative mt-9 grid gap-2">
        <Lane label="Your day" ranges={[[WORK_START, WORK_END]]} shared={shared} />
        <Lane label="Dhaka" ranges={dayRanges(ahead)} shared={shared} />
        <span className="time-now">
          <span style={{ left: `${(nowInDay / DAY) * 100}%` }} />
        </span>
      </div>

      <p className="mt-4 text-soft">{describeOverlap(ahead)}</p>
    </div>
  );
};

export default TimeOverlap;
