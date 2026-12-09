import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

let source = readFileSync(0, 'utf8');
const blob = createHash('sha1')
  .update(`blob ${Buffer.byteLength(source)}\0`)
  .update(source)
  .digest('hex');
if (blob !== '38c8a756db10fdbd3632ef155d8d25377f036344') {
  throw new Error('Expected the published dist/main.js at a78b1bc2.');
}

const preloader = `function readColdCounterAdvance(veil) {
  const digits = veil && k('[data-veil-digits]', veil);
  const transform = digits && getComputedStyle(digits).transform;
  if (!transform || transform === 'none' || typeof DOMMatrixReadOnly !== 'function') return 0;
  const rowHeight = parseFloat(getComputedStyle(j).fontSize);
  const offset = new DOMMatrixReadOnly(transform).m42;
  if (!rowHeight || !Number.isFinite(offset)) return 0;
  return Math.min(20, Math.max(0, Math.round(-offset / rowHeight))) / 20;
}

async function Xt(criticalReady, advance) {
  const gsap = window.gsap;
  const digits = k('[data-veil-digits]');
  const strip = k('[data-veil-strip]');
  const segments = strip ? [...strip.children] : [];
  const lastSegment = Math.max(1, segments.length - 1);
  const progress = { value: advance };
  let ready = false;
  const holdingLimit = Math.max(.95, advance);
  let lastRow = -1;
  const lastScales = [];

  j.classList.add('am-progress-started');
  if (digits) {
    for (const number of digits.children) {
      if (!number.textContent.endsWith('%')) number.textContent += '%';
    }
  }
  if (strip) strip.style.clipPath = 'none';
  for (const segment of segments) segment.style.transformOrigin = 'left center';

  function paint() {
    const value = ready ? progress.value : Math.min(progress.value, holdingLimit);
    const row = Math.round(value * 20);
    if (digits && row !== lastRow) {
      lastRow = row;
      digits.style.transform = 'translateY(' + -row + 'rem)';
    }
    segments.forEach((segment, index) => {
      const scale = Math.min(1, Math.max(0, value * 1.5 - .5 * index / lastSegment));
      if (scale === lastScales[index]) return;
      lastScales[index] = scale;
      segment.style.transform = 'scaleX(' + scale + ')';
    });
  }

  if (digits && advance > 0) {
    const transition = digits.style.transition;
    digits.style.transition = 'none';
    paint();
    // Commit the fallback's current row before restoring normal digit transitions.
    void getComputedStyle(digits).transform;
    digits.style.transition = transition;
  } else {
    paint();
  }
  const assets = Promise.race([criticalReady, me(2100)]).then(() => { ready = true; });
  try {
    const sweep = gsap.to(progress, { value: 1, duration: 1 - advance, ease: 'am-soft', onUpdate: paint });
    await Promise.all([sweep.then(), assets]);
    paint();
    await me(100);
  } finally {
    j.classList.add('am-progress-done');
  }
}
`;

const start = source.indexOf('async function Xt(');
const end = source.indexOf('function gt(', start);
if (start < 0 || end <= start || !source.slice(start, end).includes('am-progress-started')) {
  throw new Error('Expected the cold preloader function.');
}
source = source.slice(0, start) + preloader + source.slice(end);

const replacements = [
  [',j.classList.add("js-ready"),e.registerPlugin(t,a,r)', ';const coldCounterAdvance = ht() === "preload" ? readColdCounterAdvance(k("[data-veil]")) : 0;j.classList.add("js-ready"),e.registerPlugin(t,a,r)'],
  ['T=d==="preload"?Xt(x):x;', 'T=d==="preload"?Xt(x,coldCounterAdvance):x;'],
  ['E.then(()=>{let g=v?()=>_("text-reveal",ve)', 'const coldEntryFonts = !v && d === "preload" ? Promise.race([E, me(2100)]) : E;coldEntryFonts.then(()=>{let g=v?()=>_("text-reveal",ve)'],
];
for (const [before, after] of replacements) {
  if (source.split(before).length !== 2) throw new Error('Unique patch point missing: ' + before);
  source = source.replace(before, after);
}
process.stdout.write(source);
