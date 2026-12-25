import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";

const content = readFileSync(new URL("../src/Data/Constant.ts", import.meta.url), "utf8");

test("the number of tests on the site is the real one", () => {
  const folder = new URL("./", import.meta.url);
  const real = readdirSync(folder)
    .filter((file) => file.endsWith(".test.mjs"))
    .flatMap((file) => readFileSync(new URL(file, folder), "utf8").match(/^test\(/gm) ?? []).length;
  assert.equal(Number(content.match(/See all (\d+) tests/)?.[1]), real);
});
