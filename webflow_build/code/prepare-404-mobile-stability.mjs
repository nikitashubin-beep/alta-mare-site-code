import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const source = readFileSync(0, 'utf8');
const blob = createHash('sha1')
  .update(`blob ${Buffer.byteLength(source)}\0`)
  .update(source)
  .digest('hex');
if (blob !== 'ebab3ff45469c84fd77125ce55a0f6e4de2bb52b') {
  throw new Error('Expected the published dist/main.js at 191e463c.');
}

const titleMarker = '  const title = prepareErrorTitle(e);';
const revealMarker = 'if(t.kind==="static"){e.set(t.el,{visibility:"visible"},a);return}';
const replacements = [
  [
    titleMarker,
    `  if (matchMedia('(width < 768px)').matches) {
    const veil = k('[data-veil]');
    const veilStyle = veil && getComputedStyle(veil);
    if (!veilStyle || veilStyle.display === 'none' || veilStyle.visibility === 'hidden' ||
        Number(veilStyle.opacity) < 1) {
      return { el: e, kind: 'static' };
    }
    // Use the real title throughout the reveal. The mask extends past its ink.
    const closed = 'polygon(-25% -25%, 125% -25%, 125% -25%, -25% -25%)';
    const wordCount = e.textContent.trim().split(/\\s+/).length;
    W().set(e, { clipPath: closed });
    return { el: e, kind: 'mobile-error-title', wordCount };
  }
${titleMarker}`,
  ],
  [
    revealMarker,
    `${revealMarker}
if (t.kind === 'mobile-error-title') {
  e.to(t.el, {
    clipPath: 'polygon(-25% -25%, 125% -25%, 125% 125%, -25% 125%)',
    duration: n + (t.wordCount - 1) * q.wordStep,
    ease: 'am-soft',
    clearProps: 'clipPath',
  }, a);
  return;
}
`,
  ],
];

let candidate = source;
for (const [before, after] of replacements) {
  if (candidate.split(before).length !== 2) throw new Error('Unique patch point missing: ' + before);
  candidate = candidate.replace(before, after);
}
process.stdout.write(candidate);
