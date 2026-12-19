// Validates every game's content: node scripts/guides/check.mjs
import { readdirSync } from 'node:fs';
import { SOURCES } from './sources.mjs';
let failed = false;
for (const file of readdirSync(new URL('./content/', import.meta.url))) {
  const game = (await import('./content/' + file)).default;
  const { moments, wrap, setup, ages } = game.coach;
  const problems = [];
  const triple = (value, where) => { if (!value || (Array.isArray(value) && value.length !== 3)) problems.push(where); };
  for (const m of moments) {
    for (const key of ['do', 'say', 'next']) triple(m[key], `${m.id}.${key}`);
    for (const key of ['id', 'title', 'nextLabel']) if (!m[key]) problems.push(`${m.id}.${key}`);
  }
  for (const key of ['do', 'say', 'ask', 'next']) triple(wrap[key], 'wrap.' + key);
  if (setup.steps.length !== 3 || ages.length !== 3) problems.push('ages');
  if (new Set(moments.map(m => m.id)).size !== moments.length) problems.push('duplicate moment id');
  const text = JSON.stringify(game);
  for (const [, key] of text.matchAll(/\{(\w+)\}/g)) if (!SOURCES[key]) problems.push('unknown source ' + key);
  // House rule: not every grown-up at the table is a parent.
  problems.push(...(text.match(/.{0,20}\b(parents?|my kid|your kid|your child)\b.{0,20}/gi) ?? []));
  if (problems.length) failed = true;
  console.log(game.slug, moments.length, 'moments', problems.length ? problems : 'ok');
}
process.exit(failed ? 1 : 0);
