import assert from "node:assert/strict";
import { test } from "node:test";
import { buildField, litCount, project, sceneMatrix, stillPaths } from "../src/Utils/Field.ts";

const field = buildField();
const facing = sceneMatrix({ tiltX: 0, tiltY: 0, dolly: 0 });
const countMoves = (path) => path.match(/M/g).length;

test("there is one light per page", () => {
  assert.equal(field.lights.length, 512);
});

test("two pages could be found before", () => {
  assert.equal(litCount(field, 0), 2);
});

test("every page can be found after", () => {
  assert.equal(litCount(field, 1), 512);
});

test("lights only ever turn on as the slider moves right", () => {
  const counts = Array.from({ length: 101 }, (_, percent) => litCount(field, percent / 100));
  assert.deepEqual(counts, [...counts].sort((a, b) => a - b));
});

test("the server and the browser build the same scene", () => {
  assert.deepEqual(buildField(), field);
});

test("every light except the home page links to one on the screen before it", () => {
  assert.equal(field.links.length, 511);
  for (const [from, to] of field.links) assert.ok(field.lights[from].z < field.lights[to].z);
});

test("the home page sits inside the scene, and nearer screens look larger", () => {
  const home = project(facing, 0, 0, field.lights[0].z);
  assert.ok(home.x > 0.3 && home.x < 0.7 && home.y > 0.3 && home.y < 0.7);

  const widthOf = ({ z, points }) => {
    const xs = points.map(([x, y]) => project(facing, x, y, z).x);
    return Math.max(...xs) - Math.min(...xs);
  };
  const widths = field.screens.map(widthOf);
  assert.deepEqual(widths, [...widths].sort((a, b) => a - b));
});

test("the still image draws every light once", () => {
  const { lights, first } = stillPaths(field);
  assert.equal(countMoves(first), 2);
  assert.equal(countMoves(lights), 510);
});
