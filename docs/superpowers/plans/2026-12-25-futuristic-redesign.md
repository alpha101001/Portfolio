# Futuristic Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

> **Changed since:** the demos in Task 4 were replaced with real pages and lists of real work. The spec describes the current design.

**Goal:** Rebuild the portfolio's look and interactions so each main claim is something a visitor can try, on a branch Avishek can switch to later.

**Architecture:** Server components keep rendering all content to static HTML. Small client components add the interactive parts. Anything with real logic (scene geometry, time axis, skill links, working hours) is a pure module in `src/Utils/` with tests, and the components only draw what those modules return.

**Tech Stack:** Next.js 16.5 static export, React 19.3, TypeScript 5.9, Tailwind CSS 4.3, raw WebGL 1, Node's built-in test runner. No new packages.

**Spec:** `docs/superpowers/specs/2026-12-25-futuristic-redesign-design.md`

## Global Constraints

- No new dependencies, and `package.json` gains only a `test` script.
- Do not touch `AGENTS.md`. Rules for this design go in `src/AGENTS.md`.
- Profile facts stay as they are in `src/Data/Constant.ts`. New data there only restates existing facts.
- Section ids stay `About`, `Projects`, `Experience`, `Skills`, `ConferencePapers`, `Education`, `Contact`.
- Internal links are `<a href={withBasePath("/...")}>`, never `next/link`.
- Text at least 13px, touch targets at least 44px, no horizontal scroll from 320px up.
- All content is in the static HTML. Reduced motion turns off the intro, tilt and page transitions.
- Demos say "Made-up data".
- Do not push, and do not touch `main`.
- Modules under test use only erasable TypeScript, no `@/` alias and no image imports, so Node can run them directly.

## Review Focus

1. A browser without WebGL, or one that drops it mid-visit: the still image shows and the slider still works. (Task 3)
2. A visitor grabs the slider while the intro plays: the intro stops and their position wins. (Task 3)
3. A visitor in a half-hour zone, or one whose day crosses midnight in Dhaka: hours stay correct, never negative. (Task 7)
4. A visitor opens `/#Experience` or returns with Back: they land on the section, with no intro playing off screen. (Tasks 3 and 9)
5. A 320px phone or 200% zoom: no sideways scrolling and no clipped controls. (Task 9)

## File map

| File | Responsibility |
|---|---|
| `src/app/fonts/` | Trimmed Anybody and Hanken Grotesk, with their licences |
| `src/app/globals.css` | Tokens, shapes, panel and nav styles, slider, page transitions |
| `src/Utils/Field.ts` | Scene geometry, camera, still-image paths, lit count |
| `src/Components/Field/FieldRenderer.ts` | WebGL drawing only |
| `src/Components/Field/FieldStill.tsx` | The same scene as inline SVG |
| `src/Components/Field/HeroField.tsx` | Slider, numbers, intro, fallback |
| `src/Utils/Timeline.ts` | Dates to labels and positions |
| `src/Utils/SkillMap.ts` | Tags to skill and place links |
| `src/Utils/WorkingHours.ts` | Dhaka compared with the visitor's day |
| `src/Components/SkillMap.tsx`, `TimeOverlap.tsx`, `CopyEmail.tsx` | Client components for those sections |
| `src/Components/Demos/*.tsx` | `SongPages`, `LiveOrders`, `RolesAndLanguages`, and `CaseStudyDemo` that picks one by slug |
| `tests/*.test.mjs` | Tests for the four `src/Utils/` modules |

---

### Task 1: Visual system, navigation and footer

**Files:** Create `src/app/fonts/*`. Modify `src/app/globals.css`, `src/app/layout.tsx`, `src/Components/UI/Primitives.tsx`, `src/Components/NavBar.tsx`, `src/Components/Footer.tsx`.

**Interfaces:**
- Produces: the existing token names with new values (`background`, `surface`, `text`, `soft`, `muted`, `subtle`, `primary`, `accent`, `danger`, `success`, `focus`, `line`, `line-strong`), plus `--font-display`, `--color-before`; utilities `display`, `panel`, `glass-nav`, `squircle`, `light`; `buttonClass(variant)`, `Section`, `Container`, `TagList`, `LogoTile`, `MetricValue`, `ArrowRight` with unchanged signatures.

- [ ] Add the fonts with `next/font/local` as `--font-anybody` (weight `500 750`, `font-stretch: 100% 125%`) and `--font-hanken` (weight `400 700`).
- [ ] Set tokens: background `#07061f`, surface `#100e3d`, text `#eceeff`, muted `#b4b8e4`, subtle `#979bcd`, primary `#ffb072`, before `#ff5f56`, accent `#6f6bff`, focus `#ffffff`.
- [ ] Restyle the navigation: transparent at the top, blurred once scrolled, moving marker on the current section, full-width panel on phones. Keep Escape, focus return and `aria-current`.
- [ ] Run `pnpm lint && pnpm typecheck && pnpm build`. Expected: no errors.
- [ ] Browser check: body text contrast is at least 4.5:1 for `muted` and `subtle` on `background`.
- [ ] Commit `Add the new visual system and navigation`.

### Task 2: Scene geometry

**Files:** Create `src/Utils/Field.ts`, `tests/Field.test.mjs`. Modify `package.json` (`"test": "node --test tests/*.test.mjs"`).

**Interfaces:**
- Produces:
  - `interface Light { x: number; y: number; z: number; size: number; at: number }` where `at` is the slider position (0 to 1) that turns it on, and below 0 means always on
  - `interface Field { lights: Light[]; links: [number, number][]; screens: { z: number; at: number; points: [number, number][] }[] }`
  - `buildField(): Field`
  - `litCount(field: Field, progress: number): number`
  - `SCENE_ASPECT: number`, `sceneMatrix(view: { tiltX: number; tiltY: number; dolly: number }): Float32Array`
  - `project(matrix: Float32Array, x: number, y: number, z: number): { x: number; y: number; depth: number }` in 0 to 1 scene coordinates
  - `stillPaths(field: Field): { screens: string; lights: string; first: string }` in a `1200 × 1200 / SCENE_ASPECT` view box

- [ ] Write the failing tests:

```js
test("there is one light per page", () => assert.equal(buildField().lights.length, 512));
test("two pages could be found before", () => assert.equal(litCount(buildField(), 0), 2));
test("every page can be found after", () => assert.equal(litCount(buildField(), 1), 512));
test("lights only ever turn on as the slider moves right", () => {
  const field = buildField();
  const counts = Array.from({ length: 101 }, (_, i) => litCount(field, i / 100));
  assert.deepEqual(counts, [...counts].sort((a, b) => a - b));
});
test("the server and the browser build the same scene", () => assert.deepEqual(buildField(), buildField()));
test("every light links to one on the screen before it", () => assert.equal(buildField().links.length, 511));
test("the still image draws every light", () => {
  const { lights, first } = stillPaths(buildField());
  assert.equal(lights.match(/M/g).length + first.match(/M/g).length, 512);
});
```

- [ ] Run `pnpm test`. Expected: FAIL, module not found.
- [ ] Implement. Twelve nested superellipses (exponent 4.2, 1.5 times wider than tall), lights spaced by arc length with counts `6, 10, 16, 22, 30, 37, 44, 52, 60, 69, 78, 87` plus one in the middle, and a seeded generator instead of `Math.random`.
- [ ] Run `pnpm test`. Expected: PASS.
- [ ] Commit `Add the geometry for the hero scene`.

### Task 3: Hero and about

**Files:** Create `src/Components/Field/FieldRenderer.ts`, `FieldStill.tsx`, `HeroField.tsx`. Modify `src/Components/Sections/Hero.tsx`.

**Interfaces:**
- Consumes: everything from Task 2.
- Produces:
  - `createFieldRenderer(canvas: HTMLCanvasElement, field: Field): FieldRenderer | null`, with `render(view: FieldView): void`, `resize(): void`, `dispose(): void`, `readonly ready: boolean`
  - `<FieldStill lit={boolean} className? />`, usable from server components
  - `<HeroField pages={Metric} score={Metric} company={string}>{children}</HeroField>`

- [ ] Write the renderer: two draw calls (lines, lights), additive blending, pixel ratio capped at 2, shader compile polled with `KHR_parallel_shader_compile` so the page never blocks.
- [ ] Write `HeroField`. The HTML shows the finished "after" state. The intro rewinds to "before" and plays forward once per visit, in under 5 seconds, only while the hero is on screen. The loop stops when nothing moves.
- [ ] Slider is a native range input, 0 to 100, with "Before" and "After" buttons at its ends and an `aria-valuetext` such as `After: 500+ pages, Lighthouse 85`.
- [ ] Rebuild the hero text, and an about block with the portrait, facts, papers and LeetCode count.
- [ ] Browser checks: numbers read 2 and 42 at the left end, 500+ and 85 at the right end. Arrow keys move it. Dragging during the intro stops the intro. With WebGL disabled the still image shows and the slider still changes it. With reduced motion nothing moves by itself. No console errors.
- [ ] Run lint, typecheck, test and build. Commit `Add the before and after hero`.

### Task 4: Work and the three demos

**Files:** Create `src/Components/Demos/SongPages.tsx`, `LiveOrders.tsx`, `RolesAndLanguages.tsx`, `CaseStudyDemo.tsx`. Modify `src/Components/Sections/Projects.tsx`.

**Interfaces:**
- Produces: `<CaseStudyDemo slug={string} />`, returning the matching demo or `null`.

- [ ] `SongPages`: five invented songs on `example.com`. The count starts at 2. Making a page raises it by one, lights its mark and shows its search result. "Make all pages" and "Start over" are there.
- [ ] `LiveOrders`: a warehouse list and an office summary of the same four orders. Advancing an order updates both. With live updates off, the office shows how many changes are waiting and a refresh button.
- [ ] `RolesAndLanguages`: Viewer, Editor and Admin, English and Bangla (`lang="bn"`). Locked actions stay focusable and explain which role they need.
- [ ] Each demo announces its result in one polite live region and is titled "Try it".
- [ ] Browser checks for each with mouse and with keyboard only.
- [ ] Run lint, typecheck and build. Commit `Give each case study a working demo`.

### Task 5: Experience on a time axis

**Files:** Create `src/Utils/Timeline.ts`, `tests/Timeline.test.mjs`. Modify `src/Data/Constant.ts` (`date` becomes `start` and optional `end`, such as `"2025-08"`), `src/Components/Sections/Experience.tsx`.

**Interfaces:**
- Produces: `formatPeriod(start: string, end?: string): string`; `placeSpan(start: string, end: string, axis: { start: string; end: string }): { left: number; width: number }` in percent, end month included; `yearTicks(axis): { year: number; left: number }[]`; `toYearMonth(date: Date): string`

- [ ] Write the failing tests:

```js
assert.equal(formatPeriod("2025-08"), "August 2025 to present");
assert.equal(formatPeriod("2025-01", "2025-07"), "January 2025 to July 2025");
assert.deepEqual(placeSpan("2022-01", "2022-06", { start: "2022-01", end: "2022-12" }), { left: 0, width: 50 });
assert.deepEqual(placeSpan("2022-07", "2022-12", { start: "2022-01", end: "2022-12" }), { left: 50, width: 50 });
assert.deepEqual(yearTicks({ start: "2022-01", end: "2023-12" }), [{ year: 2022, left: 0 }, { year: 2023, left: 50 }]);
assert.equal(toYearMonth(new Date(Date.UTC(2026, 11, 25))), "2026-12");
```

- [ ] Run, see them fail, implement, run again. Expected: PASS.
- [ ] Rows are native `<details>`, the current job open. The four period labels in the built page match the old text exactly.
- [ ] Commit `Draw experience on a time axis`.

### Task 6: Skill map

**Files:** Create `src/Utils/SkillMap.ts`, `tests/SkillMap.test.mjs`, `src/Components/SkillMap.tsx`. Modify `src/Data/Constant.ts` (`skillAliases`, and `alsoUsed` for Lynorg REST APIs and this portfolio's CI/CD), `src/Components/Sections/Skills.tsx`.

**Interfaces:**
- Produces: `interface Place { id: string; name: string; note: string; href: string; tags: string[] }`; `skillFor(tag: string, aliases: Record<string, string>): string`; `placesFor(skill: string, places: Place[], aliases): string[]` (place ids); `<SkillMap groups={{ title, skills: { name, image?, places: string[] }[] }[]} places={Place[]} />`

- [ ] Write the failing tests:

```js
assert.equal(skillFor("Next.js 16", {}), "Next.js");
assert.equal(skillFor("Tailwind CSS 4", {}), "Tailwind CSS");
assert.equal(skillFor("REST API", { "REST API": "REST APIs" }), "REST APIs");
assert.deepEqual(placesFor("React", places, {}), ["a", "c"]);
assert.deepEqual(placesFor("Docker", places, {}), []);
```

- [ ] Run, see them fail, implement, run again. Expected: PASS.
- [ ] Rows have fixed heights, so the curves are drawn on the server without measuring. Picking works from both sides, uses `aria-pressed`, and the result is written as a sentence.
- [ ] Commit `Map skills to where they were used`.

### Task 7: Publications, education and contact

**Files:** Create `src/Utils/WorkingHours.ts`, `tests/WorkingHours.test.mjs`, `src/Components/TimeOverlap.tsx`, `src/Components/CopyEmail.tsx`. Modify `src/Components/Sections/Publications.tsx`, `Education.tsx`, `Contact.tsx`, `src/Components/ContactForm.tsx`.

**Interfaces:**
- Produces: `minutesAhead(visitorOffset: number): number` (offsets in minutes east of UTC); `dayRanges(ahead: number): [number, number][]` for Dhaka's 9:00 to 18:00 in the visitor's day; `overlapMinutes(ahead: number): number`; `describeGap(ahead: number): string`; `describeOverlap(ahead: number): string`

- [ ] Write the failing tests:

```js
assert.equal(overlapMinutes(minutesAhead(0)), 180);     // London, winter
assert.equal(overlapMinutes(minutesAhead(60)), 240);    // Berlin, winter
assert.equal(overlapMinutes(minutesAhead(-300)), 0);    // New York, winter
assert.equal(overlapMinutes(minutesAhead(330)), 510);   // India
assert.equal(overlapMinutes(minutesAhead(780)), 120);   // Auckland, summer
assert.equal(overlapMinutes(minutesAhead(360)), 540);   // Dhaka
assert.deepEqual(dayRanges(minutesAhead(-300)), [[0, 420], [1320, 1440]]);
assert.equal(describeGap(minutesAhead(330)), "Dhaka is 30 minutes ahead of you");
assert.equal(describeGap(minutesAhead(660)), "Dhaka is 5 hours behind you");
assert.equal(describeGap(minutesAhead(360)), "You are in the same time zone");
```

- [ ] Run, see them fail, implement, run again. Expected: PASS.
- [ ] The clock renders only in the browser and its space is reserved, so nothing jumps.
- [ ] Commit `Make contact quicker and show shared hours`.

### Task 8: Case study pages, transitions and 404

**Files:** Modify `src/app/work/[slug]/page.tsx`, `src/app/not-found.tsx`, `src/app/globals.css`, `src/app/layout.tsx`.

- [ ] Give logo, title and demo matching `view-transition-name`s on both pages and turn on `@view-transition { navigation: auto }`. Turn it off for reduced motion.
- [ ] Add speculation rules that prerender `/Portfolio/work/*` on hover, so the transition starts at once.
- [ ] The 404 page uses `<FieldStill lit={false} />`.
- [ ] Browser checks: clicking a case grows it into its page, Back returns to the same place, plain links still work with transitions off.
- [ ] Commit `Let case studies grow into their pages`.

### Task 9: Share image, docs and full check

**Files:** Modify `public/share.jpg`, `src/app/icon.png`, `src/app/apple-icon.png`, `README.md`, `.github/workflows/deploy.yml` (run `pnpm test`). Create `src/AGENTS.md`.

- [ ] Make the share image (1200 × 630) and icons in the new look.
- [ ] Update the README's screenshot, decisions and commands.
- [ ] Check 320, 390, 768 and 1440px on every page: no sideways scroll, no text under 13px, no target under 44px.
- [ ] Check keyboard order, visible focus, reduced motion, JavaScript off, WebGL off, and Firefox.
- [ ] Run `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build`, `pnpm check:links`. Expected: all pass.
- [ ] Measure Lighthouse for `main` and this branch on the same machine and record both.
- [ ] Prove switching works: `git switch main` and back, with the uncommitted `AGENTS.md` change in place.
- [ ] Commit `Update the share image and docs for the new design`.
