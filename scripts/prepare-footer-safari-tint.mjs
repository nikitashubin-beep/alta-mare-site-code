import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const source = readFileSync(0, 'utf8');
const start = source.lastIndexOf('// Extend the shared footer stripe into any web-drawable iOS inset.');
const previous = source.slice(start);
const blob = createHash('sha1')
  .update(`blob ${Buffer.byteLength(previous)}\0`)
  .update(previous)
  .digest('hex');

if (start < 0 || blob !== '86822b2f4d0f6a4d695085139ab7edeedb099611') {
  throw new Error('Expected the previous Safari footer edge helper at the end of dist/main.js.');
}

const helper = readFileSync(new URL('./footer-safari-edge.js', import.meta.url), 'utf8');
process.stdout.write(source.slice(0, start) + helper);
