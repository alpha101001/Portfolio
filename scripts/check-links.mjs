// Checks the built site: every internal link and file must exist under /Portfolio/, including #section targets.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const ORIGIN = "https://alpha101001.github.io";
const BASE = "/Portfolio";
const ROOT = join(import.meta.dirname, "../out");

const files = readdirSync(ROOT, { recursive: true }).map(String);
const pages = files.filter((file) => file.endsWith(".html"));
const problems = [];
let checked = 0;

const resolve = (path) => {
  const file = join(ROOT, decodeURIComponent(path.slice(BASE.length)));
  return existsSync(file) && statSync(file).isDirectory() ? join(file, "index.html") : file;
};

const check = (page, raw, current) => {
  const url = new URL(raw.replaceAll("&amp;", "&"), `${ORIGIN}${current}`);
  if (url.origin !== ORIGIN || !url.protocol.startsWith("http")) return;
  checked += 1;

  if (!url.pathname.startsWith(`${BASE}/`)) {
    problems.push(`${page}: ${raw} is outside ${BASE}/`);
    return;
  }

  const target = resolve(url.pathname);
  if (!existsSync(target)) {
    problems.push(`${page}: ${raw} does not exist`);
  } else if (url.hash && !readFileSync(target, "utf8").includes(`id="${url.hash.slice(1)}"`)) {
    problems.push(`${page}: ${raw} has no matching section`);
  }
};

for (const page of pages) {
  const html = readFileSync(join(ROOT, page), "utf8");
  const current = `${BASE}/${page.replace(/index\.html$/, "")}`;
  // Structured data uses #person style identifiers that are names, not links.
  const markup = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, (tag) => tag.slice(0, tag.indexOf(">") + 1));

  for (const [, value] of markup.matchAll(/\s(?:href|src)="([^"]+)"/g)) check(page, value, current);
  for (const [, value] of markup.matchAll(/\scontent="(https:\/\/alpha101001\.github\.io[^"]+)"/g)) check(page, value, current);
}

for (const file of files.filter((name) => name.endsWith(".css"))) {
  const css = readFileSync(join(ROOT, file), "utf8");
  for (const [, value] of css.matchAll(/url\(["']?([^"')]+)["']?\)/g)) {
    if (!value.startsWith("data:")) check(file, value, `${BASE}/${file}`);
  }
}

for (const [, value] of readFileSync(join(ROOT, "sitemap.xml"), "utf8").matchAll(/<loc>([^<]+)/g)) {
  check("sitemap.xml", value, `${BASE}/`);
}

if (problems.length > 0) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`${checked} internal links and files checked across ${pages.length} pages. All good.`);
