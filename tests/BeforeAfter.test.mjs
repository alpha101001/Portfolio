import assert from "node:assert/strict";
import { test } from "node:test";
import { describeAt, INTRO_MS, introAt, numbersAt } from "../src/Utils/BeforeAfter.ts";

const results = { pages: { from: "2", value: "500+" }, score: { from: "42", value: "85" } };

test("the numbers match the real results at both ends", () => {
  assert.deepEqual(numbersAt(results, 0, 2), { pages: "2", score: "42" });
  assert.deepEqual(numbersAt(results, 1, 512), { pages: "500+", score: "85" });
});

test("the page count follows the lights and never shows more than the site claims", () => {
  assert.equal(numbersAt(results, 0.5, 160).pages, "160");
  assert.equal(numbersAt(results, 0.95, 499).pages, "499");
  assert.equal(numbersAt(results, 0.97, 511).pages, "500+");
});

test("screen readers hear the results at the ends and only a position in between", () => {
  assert.equal(describeAt(results, 0), "Before: 2 pages, Lighthouse score 42");
  assert.equal(describeAt(results, 1), "After: 500+ pages, Lighthouse score 85");
  assert.equal(describeAt(results, 0.4), "40% of the way from before to after");
});

test("the intro rewinds from after to before, then plays forward once", () => {
  const positions = Array.from({ length: 101 }, (_, i) => introAt((i / 100) * INTRO_MS));
  const lowest = positions.indexOf(0);
  assert.equal(positions[0], 1);
  assert.equal(positions[100], 1);
  assert.ok(lowest > 0);

  const rewind = positions.slice(0, lowest + 1);
  const forward = positions.slice(lowest);
  assert.deepEqual(rewind, [...rewind].sort((a, b) => b - a));
  assert.deepEqual(forward, [...forward].sort((a, b) => a - b));
});

test("the intro is short enough to need no pause button", () => {
  assert.ok(INTRO_MS < 5000);
});

test("the intro holds its last position after it ends", () => {
  assert.equal(introAt(INTRO_MS + 10_000), 1);
});
