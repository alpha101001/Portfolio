# Avishek Roy, Frontend Engineer

My portfolio, built with Next.js 16, React 19, TypeScript and Tailwind CSS 4, and deployed to GitHub Pages as static files.

**Live: https://alpha101001.github.io/Portfolio/**

![Avishek Roy, Frontend Engineer. I make React and Next.js products fast and findable.](public/share.jpg)

## Decisions

- **Static export.** GitHub Pages only serves files, so every page is generated at build time. Visitors and crawlers get the full content before any JavaScript runs.
- **Server components by default.** Only the navigation and the contact form run in the browser.
- **One content file.** [`src/Data/Constant.ts`](src/Data/Constant.ts) feeds the pages, metadata, structured data and sitemap, so they can't disagree.
- **Blur only where it counts.** The old design blurred 229 elements. Now only the navigation does, and the rest of the glass look comes from gradients.
- **Links checked on every deploy.** [`scripts/check-links.mjs`](scripts/check-links.mjs) fails the deployment if an internal link, file or section target is missing.

## Run it

Needs Node 20.9 or newer and pnpm.

```bash
pnpm install
pnpm dev          # http://localhost:3000/Portfolio
```

```bash
pnpm lint
pnpm build        # static site in out/
pnpm check:links
pnpm preview      # http://localhost:4173/Portfolio/
```

The contact form uses EmailJS. To use your own account, set `NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` and `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`.

## Contact

[LinkedIn](https://www.linkedin.com/in/avishek-roy-/) · [csekuet.avi.053@gmail.com](mailto:csekuet.avi.053@gmail.com)
