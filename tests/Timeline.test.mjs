import assert from "node:assert/strict";
import { test } from "node:test";
import { formatPeriod, placeSpan, toYearMonth, yearTicks } from "../src/Utils/Timeline.ts";

test("a period reads as plain words", () => {
  assert.equal(formatPeriod("2025-01", "2025-07"), "January 2025 to July 2025");
});

test("a job without an end is still going", () => {
  assert.equal(formatPeriod("2025-08"), "August 2025 to present");
});

test("a span covers its last month in full", () => {
  const axis = { start: "2022-01", end: "2022-12" };
  assert.deepEqual(placeSpan("2022-01", "2022-06", axis), { left: 0, width: 50 });
  assert.deepEqual(placeSpan("2022-07", "2022-12", axis), { left: 50, width: 50 });
});

test("jobs that follow each other touch without overlapping", () => {
  const axis = { start: "2022-01", end: "2025-12" };
  const first = placeSpan("2022-06", "2024-05", axis);
  const second = placeSpan("2024-06", "2024-12", axis);
  assert.ok(Math.abs(first.left + first.width - second.left) < 1e-9);
});

test("each January gets a tick, and an axis that starts mid-year skips the first", () => {
  assert.deepEqual(yearTicks({ start: "2022-01", end: "2023-12" }), [
    { year: 2022, left: 0 },
    { year: 2023, left: 50 },
  ]);
  assert.deepEqual(yearTicks({ start: "2022-07", end: "2023-06" }), [{ year: 2023, left: 50 }]);
});

test("a date becomes its month", () => {
  assert.equal(toYearMonth(new Date(Date.UTC(2026, 11, 25))), "2026-12");
  assert.equal(toYearMonth(new Date(Date.UTC(2027, 0, 1))), "2027-01");
});
