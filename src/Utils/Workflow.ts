// How the light travels through the workflow, and where times of day sit on a line.

/** Time to cross from one step to the next. */
const STEP_MS = 260;
/** How long the light waits where a mistake was caught, and again after it goes back. */
const HOLD_MS = 600;

export type StepState = "on" | "off" | "stopped";

interface Leg {
  from: number;
  to: number;
  start: number;
  end: number;
}

interface Journey {
  /** The step that caught the mistake. */
  gate: number;
  /** The step it was sent back to. */
  backTo: number;
  steps: number;
}

/** A mistake runs to the step that catches it, goes back to be fixed, then runs to the end. */
export const journey = ({ gate, backTo, steps }: Journey) => {
  const last = steps - 1;
  const stops = gate === backTo ? [0, gate, last] : [0, gate, backTo, last];

  let time = 0;
  const legs = stops.slice(1).map((to, i): Leg => {
    const from = stops[i];
    const start = i === 0 ? 0 : time + HOLD_MS;
    time = start + Math.abs(to - from) * STEP_MS;
    return { from, to, start, end: time };
  });

  const [first] = legs;
  const final = legs[legs.length - 1];

  // What each step shows, and from when. All of them start dark.
  const changes = Array.from({ length: steps }, (_, step): { time: number; state: StepState }[] => {
    const reached = first.start + step * STEP_MS;
    const passed = final.start + (step - final.from) * STEP_MS;

    if (step === gate) {
      return [
        { time: first.end, state: "stopped" },
        { time: passed, state: "on" },
      ];
    }
    if (step > gate) return [{ time: passed, state: "on" }];
    if (step <= backTo) return [{ time: reached, state: "on" }];
    // Between the two, the light goes out on the way back and on again when the fix passes.
    return [
      { time: reached, state: "on" },
      { time: legs[1].start + (gate - step) * STEP_MS, state: "off" },
      { time: passed, state: "on" },
    ];
  });

  return { legs, changes, total: time };
};

const minutes = (time: string) => {
  const [hours, rest] = time.split(":").map(Number);
  return hours * 60 + rest;
};

export const minutesBetween = (start: string, end: string) => minutes(end) - minutes(start);

/** "15:21" as "3:21 pm". */
export const formatTime = (time: string) => {
  const [hours, rest] = time.split(":");
  const hour = Number(hours);
  return `${hour % 12 || 12}${rest === "00" ? "" : `:${rest}`} ${hour < 12 ? "am" : "pm"}`;
};

/** Where a time sits between two others, in percent. */
export const positionInDay = (time: string, start: string, end: string) =>
  (minutesBetween(start, time) / minutesBetween(start, end)) * 100;
