import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

let source = readFileSync(0, 'utf8');
const blob = createHash('sha1')
  .update(`blob ${Buffer.byteLength(source)}\0`)
  .update(source)
  .digest('hex');
if (blob !== '3b77e01bb3ef81a427b274e116974e2b0ce114f2') {
  throw new Error('Expected the published dist/main.js at 1ee931bf.');
}

const inlineReveal = `function installInlinePanelReveal(panel, handled, groups) {
  const form = panel.querySelector('form[data-am-enquiry="inline"]');
  if (!form) return;

  const intro = panel.querySelector(':scope > .am-form-content[data-anim-group]');
  const direct = panel.querySelector(':scope > .am-home-form-direct');
  const fieldSelector = '[data-am-field-row][data-anim="line"]';
  const actionSelector = '.am-ui-submit, input.am-form-submit, .am-home-messenger-button';
  const submit = form.querySelector('.am-ui-submit') || form.querySelector('input.am-form-submit');
  const entries = [
    ...(intro ? O('[data-anim]', intro) : []),
    ...O(fieldSelector + ', .am-form-consent[data-anim="lines"]', form),
    ...(submit ? [submit] : []),
    ...(direct ? O('[data-anim], .am-home-messenger-button', direct) : []),
  ].map(element => ({
    element,
    field: element.matches(fieldSelector),
    action: element.matches(actionSelector),
    formItem: form.contains(element),
    prepared: false,
  }));
  if (!entries.length) return;
  [intro, form, direct].filter(Boolean).forEach(group => groups.add(group));
  entries.forEach(({ element }) => {
    handled.add(element);
    O('[data-anim]', element).forEach(child => handled.add(child));
  });

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const duration = .58;
  const step = .055;
  let eligible = -1;
  let next = 0;
  let startAt = 0;
  let frame = 0;
  let finished = false;
  let watcher;
  let nearby;
  let timeline;

  function finish(immediate = false) {
    if (finished) return;
    finished = true;
    cancelAnimationFrame(frame);
    watcher?.disconnect();
    nearby?.disconnect();
    panel.removeEventListener('focusin', onFocus);
    motion.removeEventListener('change', onMotionChange);
    if (immediate) {
      timeline?.progress(1).kill();
      entries.forEach(({ element, masks, text, originalActionStyle }) => {
        text?.split?.revert();
        if (text?.kind === 'fade-up') W().set(element, { opacity: 1, clearProps: 'transform' });
        if (originalActionStyle) Object.assign(element.style, originalActionStyle);
        element.style.visibility = 'visible';
        element.removeAttribute('data-am-inline-pending');
        element.removeAttribute('data-am-form-line');
        masks?.forEach(mask => {
          mask.removeAttribute('data-am-inline-mask');
          mask.style.removeProperty('--am-inline-mask-duration');
        });
        O('[data-anim]', element).forEach(child => { if (!text) child.style.visibility = 'visible'; });
      });
    }
    [intro, form, direct].filter(Boolean).forEach(group => group.setAttribute('data-anim-played', ''));
  }

  function onFocus() { finish(true); }
  function onMotionChange() { if (motion.matches) finish(true); }

  function playReadyEntries() {
    if (finished || next > eligible || !entries[next]?.prepared) return;
    timeline ??= W().timeline({ paused: true, onComplete: () => { if (next === entries.length) finish(); } });
    let at = Math.max(timeline.time(), startAt);
    while (next <= eligible && entries[next]?.prepared) {
      const { element, masks, text, originalActionStyle, formItem } = entries[next++];
      timeline.call(() => {
        // A fully clipped trigger has no intersection area. Apply the clip only once it plays.
        if (originalActionStyle) {
          element.style.clipPath = 'inset(0% 0% 100% 0%)';
          element.style.transitionProperty = 'none';
        }
        element.style.visibility = 'visible';
        element.removeAttribute('data-am-inline-pending');
      }, [], at);
      if (masks) {
        masks.forEach(mask => st(mask, timeline, at, duration));
        lt(element, timeline, at, duration);
      } else if (originalActionStyle) {
        timeline.fromTo(element, { yPercent: 100, clipPath: 'inset(0% 0% 100% 0%)' }, {
          yPercent: 0,
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: .55,
          ease: 'am-soft',
          immediateRender: false,
          clearProps: 'transform',
          onComplete: () => Object.assign(element.style, originalActionStyle),
        }, at);
      } else {
        Z(timeline, text, at, formItem ? { duration, step } : undefined);
      }
      at += element.matches('.am-ui-submit, input.am-form-submit') ? .14 : (formItem ? step : q.step);
    }
    startAt = at;
    timeline.play();
  }

  function prepareNextEntry() {
    frame = 0;
    if (finished) return;
    const entry = entries.find(item => !item.prepared);
    if (!entry) return;
    let { element } = entry;
    const { action, field } = entry;
    try {
      const upgraded = element.matches('input.am-form-submit') && element.closest('.am-ui-submit');
      if (upgraded) {
        const index = positions.get(element);
        watcher.unobserve(element);
        element.removeAttribute('data-am-inline-pending');
        entry.element = element = upgraded;
        positions.set(element, index);
        element.setAttribute('data-am-inline-pending', '');
        if (index > eligible) watcher.observe(element);
      }
      if (field) {
        entry.masks = O('[data-anim="mask"]', element);
        const displays = entry.masks.map(mask => getComputedStyle(mask).display);
        entry.masks.forEach((mask, index) => ot(mask, displays[index]));
      } else if (action) {
        entry.originalActionStyle = {
          clipPath: element.style.clipPath,
          transform: element.style.transform,
          transitionProperty: element.style.transitionProperty,
        };
      } else {
        entry.text = K(element);
        element.style.visibility = 'hidden';
      }
      entry.prepared = true;
      playReadyEntries();
      if (entries.some(item => !item.prepared)) frame = requestAnimationFrame(prepareNextEntry);
    } catch (error) {
      console.error('[alta-mare] inline form reveal', error);
      finish(true);
    }
  }

  function beginPreparation() {
    nearby?.disconnect();
    if (!finished && !frame && entries.some(item => !item.prepared)) {
      frame = requestAnimationFrame(prepareNextEntry);
    }
  }

  if (motion.matches || panel.contains(document.activeElement) || !('IntersectionObserver' in window)) {
    finish(true);
    return;
  }
  Re();
  const positions = new Map(entries.map(({ element }, index) => [element, index]));
  watcher = new IntersectionObserver(records => {
    for (const record of records) {
      if (!record.isIntersecting || record.intersectionRatio < .35) continue;
      eligible = Math.max(eligible, positions.get(record.target));
      watcher.unobserve(record.target);
    }
    if (eligible < next) return;
    beginPreparation();
    playReadyEntries();
  }, { threshold: .35 });
  nearby = new IntersectionObserver(records => {
    if (records.some(record => record.isIntersecting)) beginPreparation();
  }, { rootMargin: '70% 0px' });
  entries.forEach(({ element, formItem }) => {
    if (formItem) element.setAttribute('data-am-inline-pending', '');
    else element.style.visibility = 'hidden';
    watcher.observe(element);
  });
  nearby.observe(panel);
  panel.addEventListener('focusin', onFocus);
  motion.addEventListener('change', onMotionChange);
}
`;

const start = source.indexOf('function Bt(');
const end = source.indexOf('function ct(', start);
if (start < 0 || end <= start || !source.slice(start, end).includes('threshold:.35')) {
  throw new Error('Expected the individual mobile form observers.');
}
source = source.slice(0, start) + inlineReveal + source.slice(end);

const replacements = [
  [
    'if(Ge=!0,te.forEach(t=>e.add(t.lead)),"IntersectionObserver"in window',
    'const inlinePanelGroups = new Set();\nO(".am-home-form-panel").forEach(panel => installInlinePanelReveal(panel, e, inlinePanelGroups));\nif(Ge=!0,te.forEach(t=>e.add(t.lead)),"IntersectionObserver"in window',
  ],
  [
    'if(startNda){startNda();return}Bt(t)||ye(t,ge,',
    'if(startNda){startNda();return}if(inlinePanelGroups.has(t))return;ye(t,ge,',
  ],
  [
    `function ct(e,t,a,r,n){let o=O("[data-anim]",e).filter(f=>f!==r&&f.parentElement.closest("[data-anim-group]")===e),i='form[data-am-enquiry="inline"]',s=o.map`,
    `function ct(e,t,a,r,n){
const inlineForm = 'form[data-am-enquiry="inline"]';
const directMessenger = '.am-home-form-direct .am-home-messenger-button';
const contactSection = e.matches('.section_contacts');
const contactPanel = e.matches(inlineForm) && e.closest('.am-contact-form-panel');
const contactMessenger = contactSection ? k('.am-contact-form-panel ' + directMessenger, e) : contactPanel && k(directMessenger, contactPanel);
if (contactMessenger) {
  contactMessenger.setAttribute('data-anim', 'mask');
  if (contactSection && !matchMedia('(prefers-reduced-motion: reduce)').matches) contactMessenger.style.visibility = 'hidden';
}
const contactSubmit = contactPanel && (k('.am-ui-submit', e) || k('input.am-form-submit', e));
if (contactSubmit && !contactSubmit.hasAttribute('data-anim')) contactSubmit.setAttribute('data-anim', 'mask');
let o=O("[data-anim]",e).filter(f=>f!==r&&f.parentElement.closest("[data-anim-group]")===e&&(!contactSection||f!==contactMessenger));
if (contactPanel && contactMessenger) o.push(contactMessenger);
let i=inlineForm,s=o.map`,
  ],
  [
    'p=T[s.findIndex(Boolean)],P=w.indexOf(p);return E.forEach',
    `p=T[s.findIndex(Boolean)],P=w.indexOf(p);
const contactDirectStart = contactSubmit ? P*q.step + Math.max(0, w.indexOf(T[o.indexOf(contactSubmit)])-P)*.06 + .14 : 0;
return E.forEach`,
  ],
  [
    'D=a+M+A.indexOf(g[L])*q.step;',
    'D=a+(!x && contactSubmit && f.el===contactMessenger ? Math.max(contactDirectStart, M) : M)+A.indexOf(g[L])*q.step;',
  ],
];

for (const [before, after] of replacements) {
  if (source.split(before).length !== 2) throw new Error('Unique patch point missing: ' + before);
  source = source.replace(before, after);
}
process.stdout.write(source);
