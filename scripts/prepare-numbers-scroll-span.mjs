import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const source = readFileSync(0, 'utf8');
const blob = createHash('sha1')
  .update(`blob ${Buffer.byteLength(source)}\0`)
  .update(source)
  .digest('hex');
if (blob !== '56107d7a3dada4c7d8f5d9c1f9e80bd99bba5240') {
  throw new Error('Expected the published dist/main.js at 5e518c15.');
}

const start = source.indexOf('function oa(){');
const end = source.indexOf('function sa(){', start);
if (start < 0 || end < 0) throw new Error('The marquee controller was not found.');

const numbersController = `function prepareNumbersWordmark(wordmark, mask, section, gsap, scrollTrigger, ease, clamp) {
  wordmark.style.visibility = 'visible';
  const media = gsap.matchMedia();
  media.add('(prefers-reduced-motion: no-preference)', () => {
    const split = window.SplitText.create(wordmark, { type: 'chars', charsClass: 'am-char' });
    const letters = split.chars.filter(char => char.textContent.trim());
    const hasTouchLayer = matchMedia('(pointer:coarse) and (hover:none)').matches;
    if (hasTouchLayer) {
      amTouchScrollStyles();
      mask.setAttribute('data-am-scroll-layer', '');
    }

    gsap.set(split.chars, { display: 'inline-block', yPercent: 100 });
    gsap.set(wordmark, { x: 0, ...(hasTouchLayer && { force3D: true }) });
    const setX = gsap.quickSetter(wordmark, 'x', 'px');
    const setY = letters.map(char => gsap.quickSetter(char, 'yPercent'));
    const revealLead = 0.18;
    let geometry;
    let lastProgress;

    const render = progress => {
      if (!geometry || progress === lastProgress) return;
      lastProgress = progress;
      const { centers, travel, sweepWidth, sweepDistance } = geometry;
      const sweep = centers[0] + sweepDistance * progress;
      const horizontalProgress = clamp((progress - revealLead) / (1 - revealLead));
      setX(-travel * horizontalProgress);
      centers.forEach((center, index) => {
        const reveal = progress === 1 ? 1 : ease(clamp((sweep - center) / sweepWidth));
        setY[index](100 * (1 - reveal));
      });
    };

    const measure = trigger => {
      const viewportWidth = window.innerWidth;
      const wordmarkLeft = wordmark.getBoundingClientRect().left;
      const centers = letters.map(char => {
        const bounds = char.getBoundingClientRect();
        return bounds.left - wordmarkLeft + bounds.width / 2;
      });
      if (!centers.length) return;
      const sweepWidth = viewportWidth * (1 - re.fullAt);
      geometry = {
        centers,
        travel: Math.max(0, wordmark.scrollWidth - viewportWidth) * re.travel,
        sweepWidth,
        sweepDistance: centers.at(-1) - centers[0] + sweepWidth,
      };
      lastProgress = undefined;
      render(trigger.progress);
    };

    const trigger = scrollTrigger.create({
      id: 'am-numbers-wordmark-pass',
      trigger: section,
      start: 'top bottom',
      // When the block is taller than the viewport, full visibility is impossible.
      // The top alignment is the first point of greatest visibility.
      end: () => section.getBoundingClientRect().height <= window.innerHeight ? 'bottom bottom' : 'top top',
      onUpdate: self => render(self.progress),
      onRefresh: measure,
    });
    if (!geometry) measure(trigger);

    const refreshFonts = () => trigger.refresh();
    document.fonts?.addEventListener('loadingdone', refreshFonts);
    return () => {
      document.fonts?.removeEventListener('loadingdone', refreshFonts);
      if (hasTouchLayer) mask.removeAttribute('data-am-scroll-layer');
      split.revert();
    };
  });
}
`;

let marquee = source.slice(start, end);
const replace = (before, after) => {
  if (marquee.split(before).length !== 2) throw new Error(`Unique marquee patch point missing: ${before}`);
  marquee = marquee.replace(before, after);
};

const setupStart = marquee.indexOf('  const isNumbersWordmark');
const setupEnd = marquee.indexOf('let s=window.SplitText.create(n,', setupStart);
if (setupStart < 0 || setupEnd < 0) throw new Error('Expected numbers setup in the existing marquee.');
marquee = marquee.slice(0, setupStart)
  + `  if (n.matches('.am-numbers-wordmark')) {
    prepareNumbersWordmark(n, o, i, e, t, a, r);
    return;
  }
  n.style.visibility = 'visible';
`
  + marquee.slice(setupEnd);

replace('const anchoredNumbers=()=>isNumbersWordmark&&matchMedia("(max-width:1279px)").matches;', '');
replace(
  'start:()=>anchoredNumbers()?"top top":"top bottom",end:()=>anchoredNumbers()?"bottom -"+window.innerHeight+"px":"bottom top"',
  'start:"top bottom",end:"bottom top"',
);
const reset = marquee.indexOf('  const resetPhoneWordmark');
const tick = marquee.indexOf('    if(!h.isActive)', reset);
if (reset < 0 || tick < 0) throw new Error('Expected phone reset in the existing marquee.');
marquee = marquee.slice(0, reset)
  + `  let L=t.create({trigger:o,start:'top bottom',end:'top '+re.enterEnd});
  let h=t.create({trigger:i,start:'top bottom',end:'bottom top'});
  f();
  e.ticker.add(()=>{
`
  + marquee.slice(tick);
replace('I=x+(1-m)*y-(numbersPhone?.matches?(l[0]??0):0)', 'I=x+(1-m)*y');

process.stdout.write(source.slice(0, start) + numbersController + marquee + source.slice(end));
