import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const source = readFileSync(0, 'utf8');
const blob = createHash('sha1')
  .update(`blob ${Buffer.byteLength(source)}\0`)
  .update(source)
  .digest('hex');
if (blob !== 'b10d3676128e6ef392e4149090dcc8262eae2317') {
  throw new Error('Expected the published dist/main.js at fcad2942.');
}

const marker = 'function K(e,t=e.getAttribute("data-anim"),a=!0,r){e.style.visibility="visible";';
const patch = `
function useStableErrorTitleFont(title) {
  const fonts = document.fonts;
  if (!fonts) return;
  const { fontFamily } = getComputedStyle(title);
  const familyEnd = fontFamily.indexOf(',');
  if (familyEnd < 0) return;
  const normalizeFamily = family => family.replace(/["']/g, '').trim().toLowerCase();
  const primaryFamily = normalizeFamily(fontFamily.slice(0, familyEnd));
  const faces = [...fonts].filter(face => normalizeFamily(face.family) === primaryFamily);
  if (faces.length && faces.every(face => face.status !== 'loaded')) {
    // Entry has already passed its font deadline. Keep the current fallback for this visit.
    title.style.fontFamily = fontFamily.slice(familyEnd + 1).trim();
  }
}

function prepareErrorTitle(title) {
  const composition = title.closest('.am-error-composition');
  if (!composition) return null;
  const transform = composition.style.getPropertyValue('transform');
  const priority = composition.style.getPropertyPriority('transform');
  // Range rects are in viewport space, but the masks rotate with this parent.
  composition.style.setProperty('transform', 'none', 'important');
  try {
    return se(title, {
      shared: true,
      alignRows: true,
      resizeBounds: () => ({ width: title.offsetWidth, height: title.offsetHeight }),
    });
  } finally {
    if (transform) composition.style.setProperty('transform', transform, priority);
    else composition.style.removeProperty('transform');
  }
}
${marker}
if (t === 'lines' && e.matches('.section_404 h1.am-404-title[data-split="words"]')) {
  useStableErrorTitleFont(e);
  if (matchMedia('(prefers-reduced-motion: reduce), (forced-colors: active)').matches) {
    return { el: e, kind: 'static' };
  }
  const title = prepareErrorTitle(e);
  if (title) return title;
}
`;

const replacements = [
  [marker, patch],
  [
    'function se(e,{words:t=!0,shared:a=!1,alignRows:r=!1,neutralizeOffsets:n=!1}={})',
    'function se(e,{words:t=!0,shared:a=!1,alignRows:r=!1,neutralizeOffsets:n=!1,resizeBounds}={})',
  ],
  [
    'let p=[s.fontSize,s.lineHeight,s.letterSpacing,s.fontVariationSettings];function P(){let f=e.getBoundingClientRect()',
    'let p=[s.fontSize,s.lineHeight,s.letterSpacing,s.fontVariationSettings],initialBounds=resizeBounds?.()??c;function P(){let f=resizeBounds?.()??e.getBoundingClientRect()',
  ],
  [
    'Math.abs(f.width-c.width)>.5||Math.abs(f.height-c.height)>.5||h.some',
    'Math.abs(f.width-initialBounds.width)>.5||Math.abs(f.height-initialBounds.height)>.5||h.some',
  ],
];

let candidate = source;
for (const [before, after] of replacements) {
  if (candidate.split(before).length !== 2) throw new Error('Unique patch point missing: ' + before);
  candidate = candidate.replace(before, after);
}
process.stdout.write(candidate);
