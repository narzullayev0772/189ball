import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { parse } from "yaml";

import type { Locale } from "@/locales";

// Blog posts: content/blog/<locale>/<slug>.mdx, written by the blog skill (.claude/skills/blog).
export interface Post {
  slug: string;
  locale: Locale;
  title: string;
  description: string;
  date: string;
  updated: string;
  tags: string[];
  audience: string;
  sources: { name: string; url: string }[];
  body: string;
}

// The page lists `sources` from the frontmatter, so the list a post also carries at the end of its body is dropped.
const SOURCES_SECTION = /^## (?:Manbalar|Источники)\s*\n[\s\S]*$/m;

const ROOT = join(process.cwd(), "content", "blog");

// YAML turns 2026-12-02 into a Date; posts keep plain "YYYY-MM-DD" strings.
const day = (value: unknown) =>
  value instanceof Date
    ? value.toISOString().slice(0, 10)
    : String(value ?? "");

function read(locale: Locale, file: string): Post {
  const raw = readFileSync(join(ROOT, locale, file), "utf8");
  const match = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) throw new Error(`content/blog/${locale}/${file}: no frontmatter`);
  const fm = parse(match[1]) as Record<string, unknown>;
  const slug = file.replace(/\.mdx?$/, "");
  for (const key of ["title", "description", "date"])
    if (!fm[key])
      throw new Error(`content/blog/${locale}/${file}: missing ${key}`);
  return {
    slug,
    locale,
    title: String(fm.title),
    description: String(fm.description),
    date: day(fm.date),
    updated: day(fm.updated ?? fm.date),
    tags: (fm.tags as string[] | undefined) ?? [],
    audience: String(fm.audience ?? ""),
    sources: (fm.sources as Post["sources"] | undefined) ?? [],
    body: match[2].replace(SOURCES_SECTION, ""),
  };
}

// Newest first.
export function getPosts(locale: Locale): Post[] {
  const dir = join(ROOT, locale);
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((f) => /^[a-z0-9-]+\.mdx?$/.test(f))
    .map((f) => read(locale, f))
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(locale: Locale, slug: string): Post | undefined {
  return getPosts(locale).find((p) => p.slug === slug);
}

// Slugs that exist in this locale and in the other one: only pairs are published (hreflang needs both).
export function pairedSlugs(locale: Locale): string[] {
  const other: Locale = locale === "uz" ? "ru" : "uz";
  const theirs = new Set(getPosts(other).map((p) => p.slug));
  return getPosts(locale)
    .map((p) => p.slug)
    .filter((s) => theirs.has(s));
}

// Posts to read next: most shared tags first, then newest. Only published pairs.
export function relatedPosts(post: Post, count = 3): Post[] {
  const paired = new Set(pairedSlugs(post.locale));
  const shared = (p: Post) =>
    p.tags.filter((tag) => post.tags.includes(tag)).length;
  return getPosts(post.locale)
    .filter((p) => p.slug !== post.slug && paired.has(p.slug))
    .sort((a, b) => shared(b) - shared(a) || b.date.localeCompare(a.date))
    .slice(0, count);
}
