import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const content = readFileSync(new URL("../src/Data/Constant.ts", import.meta.url), "utf8");

/** Private work is shown without a link. Add a repository here only once it is public. */
const publicRepositories = [
  "Blogging-Site-Web-Project---ASP.NET-",
  "Buddy-Script",
  "Cardiac-Recorder-",
  "Compiler-Project",
  "DBMS_Project",
  "Portfolio",
  "Remote-Recruit",
  "SmartNotes-backend",
  "SmartNotes-frontend",
  "jamuna-shifting-prediction",
  "verdant-dark",
];

test("every GitHub link goes to a public repository", () => {
  const linked = [...content.matchAll(/github\.com\/alpha101001\/([\w.-]+)/g)].map(([, name]) => name);
  assert.ok(linked.length > 0);
  assert.deepEqual([...new Set(linked)].sort(), publicRepositories);
});

test("each mistake was caught at a step the workflow has", () => {
  const workflow = content.slice(content.indexOf("export const workflow"));
  const steps = [...workflow.matchAll(/^ {6}name: "(\w+)"/gm)].map(([, name]) => name);
  const caughtAt = [...workflow.matchAll(/^ {6}step: "(\w+)"/gm)].map(([, name]) => name);
  assert.equal(steps.length, 6);
  assert.ok(caughtAt.length > 0);
  for (const step of caughtAt) assert.ok(steps.includes(step), step);
});

test("the workflow is shown on real projects, not on this website", () => {
  const workflow = content.slice(content.indexOf("export const workflow"), content.indexOf("export const caseStudies"));
  assert.match(workflow, /project: startKnown/);
  assert.match(workflow, /project: alphaDevPro/);
  assert.doesNotMatch(workflow, /repository|this website/i);
});
