import assert from "node:assert/strict";
import { test } from "node:test";
import { placesFor, rowMiddles, skillFor } from "../src/Utils/SkillMap.ts";

const place = (id, tags) => ({ id, name: id, note: "", href: "/", tags });
const places = [
  place("music", ["Next.js", "Zustand"]),
  place("erp", ["React", "WebSockets"]),
  place("recruit", ["React 19", "Tailwind CSS 4"]),
  place("notes", ["Redux Toolkit", "Express"]),
];

test("a version number still counts as the same skill", () => {
  assert.equal(skillFor("Next.js 16", {}), "Next.js");
  assert.equal(skillFor("Tailwind CSS 4", {}), "Tailwind CSS");
});

test("a name that ends in letters is left alone", () => {
  assert.equal(skillFor("Next.js", {}), "Next.js");
  assert.equal(skillFor("CI/CD", {}), "CI/CD");
});

test("another name for a skill points to the skill", () => {
  assert.equal(skillFor("REST API", { "REST API": "REST APIs" }), "REST APIs");
});

test("a skill leads to every place that lists it, in order", () => {
  assert.deepEqual(placesFor("React", places, {}), ["erp", "recruit"]);
  assert.deepEqual(placesFor("Node.js", places, { Express: "Node.js" }), ["notes"]);
});

test("a skill without a place claims none", () => {
  assert.deepEqual(placesFor("Docker", places, {}), []);
});

test("each line starts at the middle of its row, below the group captions", () => {
  // Captions are 2 high and rows 4: a caption, two rows, a caption, one row.
  assert.deepEqual(rowMiddles([2, 1], 2, 4), { middles: [4, 8, 14], height: 16 });
});
