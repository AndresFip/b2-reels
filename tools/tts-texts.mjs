// Prints every text the app speaks as JSON [{text, voice}], read from the content section of index.html.
// Used by tools/tts.py. Run from the repo root: node tools/tts-texts.mjs
import {readFileSync} from 'node:fs';
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const js = html.slice(html.indexOf('/* ---------- content ---------- */'), html.indexOf('const byT='));
const ALL = new Function(js + '\nreturn ALL;')();
const out = new Map();
const put = (text, voice) => { text = String(text).trim(); if (text && !out.has(text)) out.set(text, voice); };
for (const it of ALL) {
  put(it.w, 'main');
  put(it.ex, 'main');
  if (it.t === 'rep') put(it.dir, 'quote'); // direct speech: someone else talking
}
console.log(JSON.stringify([...out].map(([text, voice]) => ({text, voice}))));
