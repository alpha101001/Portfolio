import assert from "node:assert/strict";
import { test } from "node:test";
import {
  dayRanges,
  describeGap,
  describeOverlap,
  minutesAhead,
  overlapMinutes,
} from "../src/Utils/WorkingHours.ts";

// Minutes east of UTC. The place names are only there to make the numbers easy to check.
const LONDON = 0;
const BERLIN = 60;
const NEW_YORK = -300;
const LOS_ANGELES = -480;
const MUMBAI = 330;
const DHAKA = 360;
const SYDNEY = 660;
const AUCKLAND = 780;

const shared = (offset) => overlapMinutes(minutesAhead(offset));

test("days in Europe overlap in the morning", () => {
  assert.equal(shared(LONDON), 180);
  assert.equal(shared(BERLIN), 240);
});

test("days in the USA do not overlap", () => {
  assert.equal(shared(NEW_YORK), 0);
  assert.equal(shared(LOS_ANGELES), 0);
});

test("a half-hour zone keeps its half hour", () => {
  assert.equal(shared(MUMBAI), 510);
  assert.equal(describeGap(minutesAhead(MUMBAI)), "Dhaka is 30 minutes ahead of you");
});

test("a day that runs past midnight still counts", () => {
  assert.equal(shared(AUCKLAND), 120);
  assert.deepEqual(dayRanges(minutesAhead(NEW_YORK)), [
    [0, 420],
    [1320, 1440],
  ]);
});

test("the same zone shares the whole day", () => {
  assert.equal(shared(DHAKA), 540);
  assert.equal(describeGap(minutesAhead(DHAKA)), "You are in the same time zone");
  assert.equal(describeOverlap(minutesAhead(DHAKA)), "We would share the whole working day.");
});

test("the gap says which way it goes", () => {
  assert.equal(describeGap(minutesAhead(LONDON)), "Dhaka is 6 hours ahead of you");
  assert.equal(describeGap(minutesAhead(BERLIN + 240)), "Dhaka is 1 hour ahead of you");
  assert.equal(describeGap(minutesAhead(345)), "Dhaka is 15 minutes ahead of you");
  assert.equal(describeGap(minutesAhead(SYDNEY)), "Dhaka is 5 hours behind you");
});

test("the overlap is described in hours, and without one it points to the US work", () => {
  assert.equal(describeOverlap(minutesAhead(BERLIN)), "9 to 6 days in both places share 4 hours.");
  assert.equal(describeOverlap(minutesAhead(270)), "9 to 6 days in both places share 7.5 hours.");
  assert.equal(
    describeOverlap(minutesAhead(NEW_YORK)),
    "9 to 6 days don't overlap, but I worked with US clients and teams from 2022 to 2024.",
  );
});

test("every zone on Earth gives a sensible day", () => {
  for (let offset = -720; offset <= 840; offset += 15) {
    const ranges = dayRanges(minutesAhead(offset));
    const total = ranges.reduce((sum, [start, end]) => sum + end - start, 0);
    assert.equal(total, 540, `offset ${offset}`);
    for (const [start, end] of ranges) assert.ok(start >= 0 && end <= 1440 && start < end);
    assert.ok(shared(offset) >= 0 && shared(offset) <= 540);
  }
});
