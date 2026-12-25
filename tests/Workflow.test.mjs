import assert from "node:assert/strict";
import { test } from "node:test";
import { formatTime, journey, minutesBetween, positionInDay } from "../src/Utils/Workflow.ts";

const BUILD = 2;
const CHECK = 3;
const REVIEW = 4;
const STEPS = 6;

test("a mistake stops at the step that caught it, goes back to Build, then runs to the end", () => {
  const { legs } = journey({ gate: REVIEW, backTo: BUILD, steps: STEPS });
  assert.deepEqual(
    legs.map(({ from, to }) => [from, to]),
    [
      [0, REVIEW],
      [REVIEW, BUILD],
      [BUILD, STEPS - 1],
    ],
  );
});

test("a mistake caught while building has no way back to travel", () => {
  const { legs } = journey({ gate: BUILD, backTo: BUILD, steps: STEPS });
  assert.deepEqual(
    legs.map(({ from, to }) => [from, to]),
    [
      [0, BUILD],
      [BUILD, STEPS - 1],
    ],
  );
});

test("each leg starts after the one before it ends", () => {
  const { legs } = journey({ gate: CHECK, backTo: BUILD, steps: STEPS });
  for (let i = 1; i < legs.length; i++) assert.ok(legs[i].start >= legs[i - 1].end);
});

test("the light stays under 5 seconds, so it needs no pause button", () => {
  for (const gate of [BUILD, CHECK, REVIEW]) {
    assert.ok(journey({ gate, backTo: BUILD, steps: STEPS }).total < 5000);
  }
});

test("every step ends up lit, and only the step that caught it turns red on the way", () => {
  const { changes } = journey({ gate: CHECK, backTo: BUILD, steps: STEPS });
  assert.equal(changes.length, STEPS);
  changes.forEach((step, i) => {
    assert.equal(step.at(-1).state, "on");
    assert.equal(step.some(({ state }) => state === "stopped"), i === CHECK);
  });
});

test("a step lights up when the light reaches it, not before", () => {
  const { changes, legs } = journey({ gate: CHECK, backTo: BUILD, steps: STEPS });
  assert.equal(changes[0][0].time, 0);
  assert.equal(changes[CHECK][0].time, legs[0].end);
  assert.equal(changes[STEPS - 1][0].time, legs.at(-1).end);
});

test("times of day become positions on the line", () => {
  assert.equal(positionInDay("15:00", "15:00", "18:00"), 0);
  assert.equal(positionInDay("16:30", "15:00", "18:00"), 50);
  assert.equal(positionInDay("18:00", "15:00", "18:00"), 100);
});

test("the build time is counted in minutes", () => {
  assert.equal(minutesBetween("15:21", "16:09"), 48);
});

test("times read the way people say them", () => {
  assert.equal(formatTime("15:21"), "3:21 pm");
  assert.equal(formatTime("16:00"), "4 pm");
  assert.equal(formatTime("00:05"), "12:05 am");
  assert.equal(formatTime("12:30"), "12:30 pm");
});
