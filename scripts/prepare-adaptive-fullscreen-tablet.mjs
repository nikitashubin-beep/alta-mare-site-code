import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const source = readFileSync(0, 'utf8');
const mode = process.argv[2];
const adaptiveQuery = '(width < 1280px), (pointer: coarse) and (hover: none)';
const wideTouch = '(width >= 1280px) and (pointer: coarse) and (hover: none)';
const replaceOnce = (text, before, after) => {
  if (text.split(before).length !== 2) throw new Error(`Unique patch point missing: ${before}`);
  return text.replace(before, after);
};
const gitBlob = text => createHash('sha1')
  .update(`blob ${Buffer.byteLength(text)}\0`)
  .update(text)
  .digest('hex');

if (mode === 'css') {
  if (gitBlob(source) !== '273993c921545cbc2d11d504589f24160b32c9d8') {
    throw new Error('Expected the published dist/main.css at 6d205cd6.');
  }
  const menu = readFileSync(new URL('./adaptive-menu-consistency.css', import.meta.url), 'utf8');
  const bridge = readFileSync(new URL('./adaptive-fullscreen-tablet.css', import.meta.url), 'utf8');
  const expanded = menu
    .replace('@media (width < 1280px)', `@media ${adaptiveQuery}`)
    .replace('@media (768px <= width < 1280px)', `@media (768px <= width < 1280px), ${wideTouch}`);
  process.stdout.write(replaceOnce(source, menu, expanded) + '\n' + bridge);
} else if (mode === 'js') {
  if (gitBlob(source) !== 'f1555cad9cbf430ff8f6239d627205c4a78d5210') {
    throw new Error('Expected the published dist/main.js at 91c4fb74.');
  }
  const desktopStart = source.indexOf('function la(){');
  const adaptiveStart = source.indexOf('function ca(', desktopStart);
  if (desktopStart < 0 || adaptiveStart < 0) throw new Error('Navigation controllers were not found.');
  let desktop = source.slice(desktopStart, adaptiveStart);
  desktop = replaceOnce(desktop, 'window.matchMedia("(min-width: 1280px)")', 'window.matchMedia(amAdaptiveNavQuery)');
  desktop = replaceOnce(desktop, 'm?u||!i.matches:', 'm?u||i.matches:');
  desktop = replaceOnce(desktop, 'm=>{i.matches&&(m.preventDefault(),y(!u))}', 'm=>{!i.matches&&(m.preventDefault(),y(!u))}');
  desktop = replaceOnce(desktop, 'if(i.matches&&m.key===" ")', 'if(!i.matches&&m.key===" ")');

  let adaptive = replaceOnce(
    source.slice(adaptiveStart),
    's=window.matchMedia("(max-width: 1279px)"),c=h=>h.classList.contains("am-home-services-caption")',
    's=window.matchMedia(amAdaptiveNavQuery),c=h=>h.classList.contains("am-home-services-caption")',
  );
  adaptive = replaceOnce(
    adaptive,
    'a.setAttribute("data-ui-open",""),i.inert=!1,f(!0),P(!0)',
    'a.setAttribute("data-ui-open",""),i.inert=!1,document.dispatchEvent(new CustomEvent("am-adaptive-menu-state",{detail:true})),f(!0),P(!0)',
  );
  adaptive = replaceOnce(
    adaptive,
    'clearProps:"opacity,transform"}),P(!1),S?.()',
    'clearProps:"opacity,transform"}),P(!1),document.dispatchEvent(new CustomEvent("am-adaptive-menu-state",{detail:false})),S?.()',
  );
  let intro = replaceOnce(
    source.slice(0, desktopStart),
    '!t&&window.matchMedia("(max-width: 1279px)").matches;n.set(r,{opacity:1}',
    '!t&&window.matchMedia(amAdaptiveNavQuery).matches;n.set(r,{opacity:1}',
  );
  const headerStart = intro.indexOf('function Pt(){');
  const headerEnd = intro.indexOf('function Tt(', headerStart);
  if (headerStart < 0 || headerEnd < 0) throw new Error('Header visibility controller not found.');
  const header = `function Pt() {
  const header = k('[data-header]');
  const marker = k('[data-header-hide-at]');
  if (!header || !marker) return;

  const gsap = window.gsap;
  const rows = O(':scope > :not([data-wake])', header);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const menu = k('[data-adaptive-menu]');
  let holdsToggleFocus = false;

  const applyVisibility = (hide, immediate = false) => {
    const hidden = Boolean(hide) && !menu?.hasAttribute('data-ui-open') && !holdsToggleFocus;
    if (!immediate && header.classList.contains('is-hidden') === hidden && header.inert === hidden) return;
    header.classList.toggle('is-hidden', hidden);
    header.inert = hidden;
    if (hidden) document.dispatchEvent(new CustomEvent('am-header-hide'));
    const duration = immediate || reduce.matches ? 0 : Le.dur;
    gsap.to(rows, { y: hidden ? -Le.shift : 0, duration, ease: 'am-in-out', overwrite: 'auto' });
    gsap.to(rows, { autoAlpha: hidden ? 0 : 1, duration, ease: hidden ? 'power1.in' : 'power1.out', overwrite: 'auto' });
  };

  const trigger = window.ScrollTrigger.create({
    trigger: marker,
    start: () => 'top bottom-=' + Le.hideOffset,
    onToggle: self => applyVisibility(self.isActive),
  });

  document.addEventListener('am-adaptive-menu-state', event => {
    // The shared header contains the visible Close button and must survive rotation.
    holdsToggleFocus = !event.detail && trigger.isActive &&
      !!document.activeElement?.matches('[data-menu-open]');
    applyVisibility(trigger.isActive, event.detail);
  });
  header.addEventListener('focusout', event => {
    if (!holdsToggleFocus || !event.target.matches('[data-menu-open]')) return;
    holdsToggleFocus = false;
    applyVisibility(trigger.isActive);
  });
}`;
  intro = intro.slice(0, headerStart) + header + intro.slice(headerEnd);
  process.stdout.write(intro + `const amAdaptiveNavQuery = "${adaptiveQuery}";\n` + desktop + adaptive);
} else if (mode === 'head') {
  const tag = source.match(/<script\b[^>]*\bid=(["'])am-services-disclosure\1[^>]*>[\s\S]*?<\/script>/)?.[0];
  if (!tag) throw new Error('Expected <script id="am-services-disclosure"> in Site Head.');
  const updated = replaceOnce(
    tag,
    'matchMedia("(min-width: 1280px)").matches',
    `!matchMedia("${adaptiveQuery}").matches`,
  );
  process.stdout.write(replaceOnce(source, tag, updated));
} else {
  throw new Error('Specify js, css or head and provide the matching published source on stdin.');
}
