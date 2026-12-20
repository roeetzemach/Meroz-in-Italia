// Checks that he.json and en.json have the same keys and no empty values.
import { readFileSync } from 'node:fs';

const locales = ['he', 'en'];
// Keys that are empty on purpose in one locale (grammar differs). Keep this list short.
const allowEmpty = new Set(['he:home.reviews.translationNote']);
const flat = (obj, prefix = '', out = {}) => {
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) flat(v, key, out);
    else out[key] = v;
  }
  return out;
};
const maps = Object.fromEntries(
  locales.map((l) => [l, flat(JSON.parse(readFileSync(new URL(`../src/messages/${l}.json`, import.meta.url))))])
);
const problems = [];
for (const a of locales) {
  for (const b of locales) {
    if (a === b) continue;
    for (const key of Object.keys(maps[a])) if (!(key in maps[b])) problems.push(`${key}: in ${a}.json, missing in ${b}.json`);
  }
  for (const [key, v] of Object.entries(maps[a])) {
    if (allowEmpty.has(`${a}:${key}`)) continue;
    if (v === null || v === undefined || (typeof v === 'string' && v.trim() === '') || (Array.isArray(v) && v.length === 0))
      problems.push(`${key}: empty in ${a}.json`);
  }
}
if (problems.length) {
  console.error(`i18n check failed (${problems.length}):\n` + [...new Set(problems)].join('\n'));
  process.exit(1);
}
console.log(`i18n check passed: ${Object.keys(maps.he).length} keys in each locale.`);
