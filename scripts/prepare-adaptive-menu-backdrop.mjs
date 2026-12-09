import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const source = readFileSync(0, 'utf8');
const blob = createHash('sha1')
  .update(`blob ${Buffer.byteLength(source)}\0`)
  .update(source)
  .digest('hex');
if (blob !== '4ab67b291c2f24fa21d0f4f7c98d41fabbf32db1') {
  throw new Error('Expected the published dist/main.js at eb65fcdd5aeeb4b255e4293475e78200b5bd5523.');
}

const start = source.indexOf('function ca(e){');
const end = source.indexOf('const amTouchFooterCovers', start);
if (start < 0 || end < 0) throw new Error('Adaptive menu controller not found.');

// Keep the fixed orange surface opaque while the panel content moves and fades.
let menu = source.slice(start, end);
for (const [before, after] of [
  ['D&&(t.set(a,{opacity:0}),t.set(i,{opacity:0,y:-H.shift})', 'D&&(t.set(i,{opacity:0,y:-H.shift})'],
  ['T=t.timeline().to(a,{opacity:1,duration:H.fade,ease:"none"},0).to(i,', 'T=t.timeline().to(i,'],
  [',b||T.to(a,{opacity:0,duration:H.close,ease:"none"},0)', ''],
]) {
  if (menu.split(before).length !== 2) throw new Error(`Unique menu patch point missing: ${before}`);
  menu = menu.replace(before, after);
}

process.stdout.write(source.slice(0, start) + menu + source.slice(end));
