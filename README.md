# Avishek Roy, AI-Assisted Software Engineer

My portfolio, built with Next.js 16, React 19, TypeScript and Tailwind CSS 4, and deployed to GitHub Pages as static files.

**Live: https://alpha101001.github.io/Portfolio/**

![Avishek Roy, AI-Assisted Software Engineer. AI builds fast. My workflow makes sure it's right.](public/share.jpg)

## Results

Lighthouse on the live home page, mobile, before and after the move from a client-rendered Vite app (December 2026):

| | Before | After |
|---|---|---|
| Performance | 73 | 100 |
| Accessibility | 100 | 100 |
| Best practices | 100 | 100 |
| SEO | 91 | 100 |
| Largest Contentful Paint | 3.6 s | 1.4 s |
| Cumulative Layout Shift | 0.143 | 0 |
| Page weight | 724 KiB | 245 KiB |
| JavaScript | 98 KiB | 152 KiB |

JavaScript grew because of the Next.js runtime. The page is faster anyway, because the content no longer waits for it. These numbers are from before the redesign below.

## Decisions

- **Static export.** GitHub Pages only serves files, so every page is generated at build time. Visitors and crawlers get the full content before any JavaScript runs.
- **The workflow is the proof.** The site shows how I work with AI on the site itself: the approved design, the rules, the tests, the release checks, the real commit times and four real mistakes with the step that stopped each one.
- **Results you can touch.** In the hero, each light is a page search engines can find. Drag from 2 to 500+ and watch the Lighthouse score follow. The skill map draws only links that my tags support.
- **Real screens or none.** The Shadhin Music case shows pages from the live site and links to them. Start-Known shows its real app. Products behind a login are described in words. The switch between screens is plain CSS, so it works without JavaScript.
- **3D without a 3D library.** The hero is hand-written WebGL. The same geometry draws a still image on the server, which shows first and stays where there is no WebGL.
- **Server components by default.** Only the parts a visitor can operate run in the browser.
- **Pages that turn into each other.** A case study grows out of its card with browser-native page transitions, so plain links and the Back button keep working.
- **One content file.** [`src/Data/Constant.ts`](src/Data/Constant.ts) feeds the pages, metadata, structured data and sitemap, so they can't disagree.
- **Blur only where it counts.** The old design blurred 229 elements. Now only the navigation does, and the rest of the glass look comes from gradients.
- **Links checked on every deploy.** [`scripts/check-links.mjs`](scripts/check-links.mjs) fails the deployment if an internal link, file or section target is missing.

## Run it

Needs Node 20.9 or newer and pnpm. The tests need Node 22.18 or newer.

```bash
pnpm install
pnpm dev          # http://localhost:3000/Portfolio
```

```bash
pnpm lint
pnpm test         # the logic in src/Utils/
pnpm build        # static site in out/
pnpm check:links
pnpm preview      # http://localhost:4173/Portfolio/
```

The contact form uses EmailJS. To use your own account, set `NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` and `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`.

## Contact

[LinkedIn](https://www.linkedin.com/in/avishek-roy-/) · [csekuet.avi.053@gmail.com](mailto:csekuet.avi.053@gmail.com)
