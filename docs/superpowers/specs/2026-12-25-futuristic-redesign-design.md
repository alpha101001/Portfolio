# Futuristic redesign

Approved by Avishek on 25 December 2026, from a working sketch of the hero and a written outline.
Published the same day. The design before it is commit `cdc78f6`.

## Why

The current site is clean but looks like many others, and it only describes skill in text. Recruiters and engineers hiring for remote frontend roles should see within seconds that Avishek can build hard interfaces, and still find the CV and contact details right away.

## Goals

- A look nobody mistakes for a template, built from real results.
- Every main claim becomes something a visitor can try.
- Easier to use than today: a shorter phone page, less scanning, contact in one tap.

## Non-goals

- No new claims, no rewritten profile facts, no changed section addresses.
- No new libraries. The 3D scene is written by hand.
- No publishing. Nothing is pushed or merged as part of this work.

## What would make it a failure

- It looks impressive but is slower. The headline promises "fast".
- A recruiter has to learn how to use it, or scrolling is hijacked.
- Something only works with a mouse, with JavaScript, or with motion turned on.
- Avishek cannot switch between the two designs without Git complaining.

## Approaches considered

| Approach | Trade-off |
|---|---|
| **Results you can touch** (chosen) | Every effect explains a result. Needs the most custom work. |
| Control-panel cockpit | Striking, but recruiters would have to learn it. |
| Floating glass layers | Pretty, but common, and slow on phones. |

## The design

**Position.** Changed on 25 December at Avishek's request: the site leads with the role of AI-assisted software engineer, with frontend as where it is applied. The headline is "AI builds fast. My workflow makes sure it's right."

**Look.** Deep indigo night, one warm light colour for anything that is "on", and squared screen-like curves in both the type (Anybody) and the shapes. Body text is Hanken Grotesk. A small lit page is the recurring mark: in the hero, the timeline, the skill map and the lists.

**Hero.** Nested screen outlines in 3D with 512 lights. Each light stands for a page search engines can find. A slider moves between Shadhin Music before (2 lights, Lighthouse 42) and after (500+ lights, Lighthouse 85). It plays once, then moves only when the visitor does.

**Workflow.** The section after the hero, and the main addition for the new position. Its examples are Start-Known and Alpha Dev Pro. The first version used this website instead, and Avishek asked for the real projects:
- Six steps: agree, rules, build, check, review, ship. Each names one of the two projects and says what the step looked like there. Both are private, so nothing links to them.
- Four real mistakes the AI made in them. Pick one and a light runs to the step that stopped it, goes back to be fixed, then passes. The claim is that mistakes are caught, not that none happen.
- A website in a day. The Start-Known website on 23 December 2026: four pictures of the versions saved that day, beside what Avishek asked for, approved and tried. The words "0-day" are avoided, because they mean a security hole.

**Work.** Start-Known, the tool built for AI agents, comes first. Each case study shows the real thing beside its summary:
- Shadhin Music: four pages from the live site (artist, album, playlist, audiobook). Each has a picture, its title and address as search engines read them, and a link to the page.
- Start-Known: three real screens of the app, cropped so that no other project shows. The code is private, so there is no link.
- Lynorg and All Things API: a list of the work done. Both products are behind a login, so there is no picture.

This replaced three small demos with made-up data. Avishek pointed out that their screens and stories did not match the real products.

**Personal projects.** Added on 25 December at Avishek's request, from public and private GitHub repositories. Three projects come first in their own panels, then a short list, then the rest behind one row that opens. Private projects say "Private" and are never linked. Descriptions state only what the code or its documents show. Left out: hiring exercises, forks, starter templates, empty repositories and work owned by others.

**Experience.** One row per job on a shared time axis, drawn to scale. Rows open for details. The current job starts open.

**Skills.** Pick a skill to light up the jobs and projects that used it, or pick a place to see its skills. Only links that the tags and bullets support are drawn. Skills without a place are listed as plain text.

**Contact.** A copy-email button, and Dhaka time compared with the visitor's working day. When the days do not overlap, it mentions the work with US clients and teams from 2022 to 2024, which the CV supports.

**Case studies.** The case the visitor clicks grows into its page. The real pages are there too.

**Publications, education, footer, 404, share image, icons.** Same content in the new look.

## Rules

- All text is in the HTML before JavaScript loads and readable without it.
- Everything works with a keyboard and a screen reader. Reduced motion turns off the intro, the tilt and the page transitions.
- Without WebGL the hero shows the same scene as a still image, and the slider still works.
- Every claim about the workflow is something that happened on this site, and the number of tests is checked by a test.
- Text is at least 13px and touch targets at least 44px.
- Real products are shown as they are or described in words. No invented screens.

## Left to the builder

- Exact spacing, sizes and colour values, checked in a browser at 390, 768 and 1440px.
- Rules for this design go in `src/AGENTS.md`.
