// Checks the "Quote of the day" library: count, unique ids, traditions
// alternating day to day, required fields, and consistent punctuation
// (curly quotes and en dashes in English, CJK text in the originals).
// Run with: npm run check:quotes
import { quotes } from "../src/app/quotes.ts";

const EXPECTED = 90;
const problems = [];
const ids = new Set();
const fail = (q, i, msg) => problems.push(`#${i + 1} ${q?.id ?? "?"}: ${msg}`);

quotes.forEach((q, i) => {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(q.id)) fail(q, i, "id must be a lowercase slug");
  if (ids.has(q.id)) fail(q, i, "duplicate id");
  ids.add(q.id);

  if (q.tradition !== "Taoism" && q.tradition !== "Chan") fail(q, i, `unknown tradition ${q.tradition}`);
  if (i > 0 && quotes[i - 1].tradition === q.tradition) fail(q, i, "same tradition as the day before");

  for (const field of ["text", "zh", "by", "source"]) {
    if (!q[field]?.trim()) fail(q, i, `missing ${field}`);
  }

  const english = [q.text, q.context, q.by, q.source, q.note].filter(Boolean).join(" ");
  if (english.includes("—")) fail(q, i, "em dash in English text (use an en dash –)");
  if (/["']/.test(english)) fail(q, i, "straight quote or apostrophe in English text (use “ ” ‘ ’)");
  if (/\s{2,}|\s\n|\n\s/.test(english)) fail(q, i, "stray whitespace in English text");
  if (/[一-鿿]/.test(english)) fail(q, i, "Chinese characters in English fields");

  if (!/[一-鿿]/.test(q.zh)) fail(q, i, "zh has no Chinese characters");
  if (/["'“”‘’]/.test(q.zh)) fail(q, i, "zh should use 「」 quotation marks");
  if (/[,;:!?]/.test(q.zh)) fail(q, i, "zh has half-width punctuation");
});

if (quotes.length !== EXPECTED) problems.push(`expected ${EXPECTED} quotes, found ${quotes.length}`);

const count = (t) => quotes.filter((q) => q.tradition === t).length;
const longest = [...quotes].sort((a, b) => b.text.length - a.text.length).slice(0, 3);

console.log(`${quotes.length} quotes – ${count("Taoism")} Taoism, ${count("Chan")} Chan`);
console.log(`Longest: ${longest.map((q) => `${q.id} (${q.text.length})`).join(", ")}`);

if (problems.length) {
  console.log(`\n${problems.length} problem(s):`);
  for (const p of problems) console.log(`  FAIL ${p}`);
  process.exit(1);
}
console.log("All checks passed.");
