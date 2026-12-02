#!/usr/bin/env node
// SEO audit of the static build: node .claude/skills/seo/scripts/audit.mjs [outDir=out]
// Checks every HTML page against the rules in ../SKILL.md and the sitemap against the pages.
// No dependencies: regex over our own generated HTML is enough here. Exit code 1 if any error.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const OUT = process.argv[2] ?? "out";
const SITE = "https://189ball.uz";

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });

// out/ru/privacy/index.html → /ru/privacy/
const urlPath = (file) => {
  const rel = relative(OUT, file).split(sep).join("/");
  return "/" + rel.replace(/index\.html$/, "");
};

const attr = (html, re) => html.match(re)?.[1];
const decode = (s) =>
  s
    ?.replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");

const pages = walk(OUT).filter(
  (f) =>
    f.endsWith("index.html") &&
    !f.includes("_not-found") &&
    urlPath(f) !== "/404/", // Next's error page: not indexed, not in the sitemap
);

// Generated OG images have no file extension, so Netlify must be told they are PNG (netlify.toml).
let headerRules = [];
try {
  headerRules = [
    ...readFileSync("netlify.toml", "utf8").matchAll(/for = "([^"]*)"/g),
  ].map(
    (m) =>
      new RegExp(
        "^" +
          m[1].replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*") +
          "$",
      ),
  );
} catch {
  // Not run from the repo root: skip this check.
}
const problems = [];
const report = (level, path, msg) => problems.push({ level, path, msg });

for (const file of pages) {
  const html = readFileSync(file, "utf8");
  const path = urlPath(file);

  const title = decode(attr(html, /<title>([^<]*)<\/title>/));
  const description = decode(
    attr(html, /<meta name="description" content="([^"]*)"/),
  );
  const canonical = attr(html, /<link rel="canonical" href="([^"]*)"/);
  const lang = attr(html, /<html[^>]*\blang="([^"]*)"/);
  const h1Count = (html.match(/<h1[\s>]/g) ?? []).length;
  const hreflangs = [
    ...html.matchAll(
      /<link rel="alternate" hrefLang="([^"]*)" href="([^"]*)"/gi,
    ),
  ].map((m) => m[1]);
  const ogTitle = attr(html, /<meta property="og:title" content="([^"]*)"/);
  const ogImage = attr(html, /<meta property="og:image" content="([^"]*)"/);
  const jsonLd = [
    ...html.matchAll(
      /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,
    ),
  ];

  if (!title) report("error", path, "no <title>");
  else if (title.length > 65)
    report("warn", path, `title ${title.length} chars (> 65): "${title}"`);
  if (!description) report("error", path, "no meta description");
  else if (description.length < 70 || description.length > 170)
    report(
      "warn",
      path,
      `description ${description.length} chars (want 70–170)`,
    );
  if (!canonical) report("error", path, "no canonical");
  else if (canonical !== SITE + path)
    report("error", path, `canonical ${canonical} ≠ ${SITE + path}`);
  if (!lang) report("error", path, "no <html lang>");
  if (h1Count !== 1) report("error", path, `${h1Count} <h1> (want exactly 1)`);
  for (const l of ["uz", "ru", "x-default"])
    if (!hreflangs.includes(l)) report("warn", path, `no hreflang ${l}`);
  if (!ogTitle) report("warn", path, "no og:title");
  if (!ogImage) report("warn", path, "no og:image");
  else if (headerRules.length) {
    const imgPath = new URL(ogImage, SITE).pathname;
    if (
      /opengraph-image-[^/.]*$/.test(imgPath) &&
      !headerRules.some((r) => r.test(imgPath))
    )
      report(
        "error",
        path,
        `og:image ${imgPath} has no Content-Type rule in netlify.toml`,
      );
  }
  for (const [, body] of jsonLd) {
    try {
      JSON.parse(body);
    } catch {
      report("error", path, "JSON-LD does not parse");
    }
  }
  const imgsNoAlt = (html.match(/<img(?![^>]*\balt=)[^>]*>/g) ?? []).length;
  if (imgsNoAlt) report("warn", path, `${imgsNoAlt} <img> without alt`);
}

// Sitemap ↔ pages
const sitemapFile = join(OUT, "sitemap.xml");
const builtPaths = new Set(pages.map(urlPath));
let sitemapPaths = new Set();
try {
  const xml = readFileSync(sitemapFile, "utf8");
  sitemapPaths = new Set(
    [...xml.matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) =>
      m[1].replace(SITE, ""),
    ),
  );
  for (const p of sitemapPaths)
    if (!builtPaths.has(p)) report("error", p, "in sitemap but no page built");
  for (const p of builtPaths)
    if (!sitemapPaths.has(p)) report("warn", p, "page not in sitemap");
} catch {
  report("error", "/sitemap.xml", "missing");
}
try {
  const robots = readFileSync(join(OUT, "robots.txt"), "utf8");
  if (/Disallow:\s*\/\s*$/m.test(robots))
    report("error", "/robots.txt", "blocks the whole site");
  if (!/Sitemap:/i.test(robots))
    report("warn", "/robots.txt", "no Sitemap line");
} catch {
  report("error", "/robots.txt", "missing");
}

const errors = problems.filter((p) => p.level === "error");
console.log(
  `SEO audit: ${pages.length} pages, ${sitemapPaths.size} sitemap URLs`,
);
for (const p of problems.sort((a, b) => a.path.localeCompare(b.path)))
  console.log(`${p.level === "error" ? "✗" : "!"} ${p.path} — ${p.msg}`);
console.log(
  `${errors.length} errors, ${problems.length - errors.length} warnings`,
);
process.exit(errors.length ? 1 : 0);
