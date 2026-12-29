// Downloads the raw Dota 2 constants used to build the card datasets.
// Source: https://github.com/odota/dotaconstants (community-maintained mirror of Valve's game data).
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const rawDir = join(root, '_rawdata');
const BASE = 'https://raw.githubusercontent.com/odota/dotaconstants/master/build';
const FILES = ['heroes.json', 'hero_abilities.json', 'abilities.json', 'items.json'];
const force = process.argv.includes('--force');

mkdirSync(rawDir, { recursive: true });

for (const file of FILES) {
  const dest = join(rawDir, file);
  if (existsSync(dest) && !force) {
    console.log(`skip ${file} (already exists)`);
    continue;
  }
  const url = `${BASE}/${file}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to fetch ${url}: HTTP ${res.status}`);
  const text = await res.text();
  writeFileSync(dest, text);
  console.log(`fetched ${file} (${Math.round(text.length / 1024)} KB)`);
}
