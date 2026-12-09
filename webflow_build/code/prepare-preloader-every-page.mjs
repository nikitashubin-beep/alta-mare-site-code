import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

let source = readFileSync(0, 'utf8');
const blob = createHash('sha1')
  .update(`blob ${Buffer.byteLength(source)}\0`)
  .update(source)
  .digest('hex');
if (blob !== 'c381083bc85fd0e673384f809b23b44b773524ee') {
  throw new Error('Expected the published dist/main.js at 06e0013e.');
}

const replacements = [
  [
    'const coldEntryFonts = !v && d === "preload" ? Promise.race([E, me(2100)]) : E;coldEntryFonts.then',
    `const stillVeil = d === "cover" && !j.classList.contains("am-veil-arrival") && matchMedia("(prefers-reduced-motion: reduce)").matches;
const stillEntryReady = stillVeil ? Promise.race([x, me(850)]) : null;
const veilEntryFonts = d === "preload" ? Promise.race([E, me(2100)]) : stillEntryReady || E;
veilEntryFonts.then`,
  ],
  [
    'd==="cover"?(oe(ce.transition,null),entryReady(x).then',
    'd==="cover"?(oe(ce.transition,null),entryReady(stillEntryReady || x).then',
  ],
];

for (const [before, after] of replacements) {
  if (source.split(before).length !== 2) throw new Error('Unique patch point missing: ' + before);
  source = source.replace(before, after);
}
process.stdout.write(source);
