#!/usr/bin/env node
// Copy check for automated publishing (docs/content/rules.md §1): how much of a post repeats a source word for word.
//   node scripts/content/overlap.mjs <post.mdx> <source.txt|url>...
// Compares 8-word sequences. Fails (exit 1) when any source shares a run of 12+ words with the post,
// or more than 8% of the post's 8-word sequences appear in one source. Quoted text ("…", «…») is ignored.
import { readFileSync } from "node:fs";

const [post, ...sources] = process.argv.slice(2);
if (!post || !sources.length) {
  console.error("usage: overlap.mjs <post> <source file or url>...");
  process.exit(2);
}

const words = (text) =>
  text
    .replace(/^---[\s\S]*?---/, "") // frontmatter
    .replace(/<[^>]+>/g, " ") // tags / MDX components
    .replace(/\$\$[\s\S]*?\$\$|\$[^$\n]*\$/g, " ") // math
    .replace(/https?:\/\/\S+/g, " ")
    .replace(/[«“"][^»”"]{0,300}[»”"]/g, " ") // allowed short quotes
    .toLowerCase()
    .replace(/[‘’ʻʼ`']/g, "'")
    .match(/[\p{L}\p{N}']+/gu) ?? [];

const N = 8;
const grams = (ws) => {
  const set = new Set();
  for (let i = 0; i + N <= ws.length; i++)
    set.add(ws.slice(i, i + N).join(" "));
  return set;
};

const load = async (s) => {
  if (!/^https?:/.test(s)) return readFileSync(s, "utf8");
  const res = await fetch(s, {
    headers: { "user-agent": "189-content-check" },
  });
  return res.text();
};

const postWords = words(readFileSync(post, "utf8"));
const postGrams = [...grams(postWords)];
let failed = false;

for (const src of sources) {
  let text;
  try {
    text = await load(src);
  } catch (e) {
    // Not checked is not passed: an unreachable source fails the gate.
    failed = true;
    console.log(`✗ ${src}: could not fetch (${e.cause?.code ?? e.message})`);
    continue;
  }
  const srcGrams = grams(words(text));
  let shared = 0;
  let run = 0;
  let longest = 0;
  for (const g of postGrams) {
    if (srcGrams.has(g)) {
      shared++;
      run++;
      longest = Math.max(longest, run);
    } else run = 0;
  }
  // A run of k shared 8-grams = k + 7 identical words in a row.
  const longestWords = longest ? longest + N - 1 : 0;
  const share = postGrams.length ? shared / postGrams.length : 0;
  const bad = longestWords >= 12 || share > 0.08;
  failed ||= bad;
  console.log(
    `${bad ? "✗" : "✓"} ${src}: ${(share * 100).toFixed(1)}% shared, longest copied run ${longestWords} words`,
  );
}
process.exit(failed ? 1 : 0);
