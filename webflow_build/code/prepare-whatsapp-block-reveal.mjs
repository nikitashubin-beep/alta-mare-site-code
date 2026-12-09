import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

let source = readFileSync(0, 'utf8');
const blob = createHash('sha1')
  .update(`blob ${Buffer.byteLength(source)}\0`)
  .update(source)
  .digest('hex');
if (blob !== '41ccb209cf3a46623cad21a9f77999ec26779894') {
  throw new Error('Expected the published dist/main.js at 9d773d24.');
}

const helpers = `const amDirectBlockMotion = new WeakMap();
const amAfterSubmitGap = .06;
const whatsappLink = 'a:is([href*="//wa.me/"], [href*="whatsapp.com/"])';

function findWhatsAppBlock(scope, selector) {
  const block = scope && k(selector, scope);
  return block && k(whatsappLink, block) ? block : null;
}

function prepareWhatsAppBlock(block) {
  // Shared button enhancement can add animation attributes after startup.
  O('[data-anim], [data-pop], p, small, ' + whatsappLink, block).forEach(item => { item.style.visibility = 'visible'; });
  const existing = amDirectBlockMotion.get(block);
  if (existing) return existing;

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const initialStyle = { opacity: block.style.opacity, pointerEvents: block.style.pointerEvents };
  let animation;
  let finished = false;

  function finish() {
    if (finished) return;
    finished = true;
    animation?.cancel();
    Object.assign(block.style, initialStyle);
    block.removeEventListener('focusin', finish);
    motion.removeEventListener('change', onMotionChange);
  }

  function onMotionChange() { if (motion.matches) finish(); }

  function play(delay = 0) {
    if (finished || animation) return;
    if (motion.matches || typeof block.animate !== 'function') { finish(); return; }
    animation = block.animate([
      { clipPath: 'inset(0% 0% 100% 0%)', opacity: 1 },
      { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 },
    ], { duration: 550, delay: delay * 1000, easing: 'cubic-bezier(.17,.84,.44,1)', fill: 'both' });
    animation.finished.then(finish, () => {});
  }

  const control = {
    play,
    finish,
    pause() { animation?.pause(); },
    reset() { finish(); amDirectBlockMotion.delete(block); },
  };
  amDirectBlockMotion.set(block, control);
  if (motion.matches || block.contains(document.activeElement)) finish();
  else {
    // Leave the layout box intact until its scroll observer has recorded the entry.
    block.style.opacity = '0';
    block.style.pointerEvents = 'none';
    block.addEventListener('focusin', finish, { once: true });
    motion.addEventListener('change', onMotionChange);
  }
  return control;
}

function installWhatsAppBlockReveal() {
  for (const form of O('form[data-am-enquiry="inline"]')) {
    const panel = form.closest('.am-home-form-panel, .am-contact-form-panel');
    const block = findWhatsAppBlock(panel, ':scope > .am-home-form-direct');
    if (block) prepareWhatsAppBlock(block);
  }
  if (!('MutationObserver' in window)) return;
  const previous = new WeakMap();
  const observe = new MutationObserver(records => {
    for (const panel of new Set(records.map(record => record.target))) {
      const state = panel.getAttribute('data-am-outcome-panel');
      const block = state === 'error' || state === 'success'
        ? findWhatsAppBlock(panel, '[data-am-response="' + state + '"] .am-response-direct')
        : null;
      if (previous.get(panel)?.block === block) continue;
      previous.get(panel)?.control.reset();
      previous.delete(panel);
      if (!block) continue;
      const control = prepareWhatsAppBlock(block);
      previous.set(panel, { block, control });
      control.play(.14);
    }
  });
  O('.am-home-form-panel, .am-contact-form-panel, [data-popup="enquiry"] .am-modal-card').forEach(panel => {
    observe.observe(panel, { attributes: true, attributeFilter: ['data-am-outcome-panel'] });
  });
}
`;

const replacements = [
  [
    'function installInlinePanelReveal(panel, handled, groups) {',
    helpers + '\nfunction installInlinePanelReveal(panel, handled, groups) {',
  ],
  [
    "  const direct = panel.querySelector(':scope > .am-home-form-direct');",
    "  const direct = findWhatsAppBlock(panel, ':scope > .am-home-form-direct');\n  const directReveal = direct && prepareWhatsAppBlock(direct);",
  ],
  [
    "  const actionSelector = '.am-ui-submit, input.am-form-submit, .am-home-messenger-button';",
    "  const actionSelector = '.am-ui-submit, input.am-form-submit';\n  const submitDuration = .55;",
  ],
  [
    "    ...(direct ? O('[data-anim], .am-home-messenger-button', direct) : []),",
    '    ...(direct ? [direct] : []),',
  ],
  [
    '    action: element.matches(actionSelector),\n    formItem:',
    '    action: element.matches(actionSelector),\n    directBlock: element === direct,\n    formItem:',
  ],
  [
    '      timeline?.progress(1).kill();\n      entries.forEach',
    '      timeline?.progress(1).kill();\n      directReveal?.finish();\n      entries.forEach',
  ],
  [
    '      const { element, masks, text, originalActionStyle, formItem } = entries[next++];\n      timeline.call',
    `      const { element, masks, text, originalActionStyle, formItem, directBlock } = entries[next++];
      if (directBlock) {
        timeline.call(() => directReveal.play(), [], at);
        continue;
      }
      timeline.call`,
  ],
  [
    '          duration: .55,\n          ease:',
    '          duration: submitDuration,\n          ease:',
  ],
  [
    "      at += element.matches('.am-ui-submit, input.am-form-submit') ? .14 : (formItem ? step : q.step);",
    '      at += originalActionStyle ? submitDuration + amAfterSubmitGap : (formItem ? step : q.step);',
  ],
  [
    '    const { action, field } = entry;\n    try {',
    '    const { action, field, directBlock } = entry;\n    try {',
  ],
  [
    '      } else {\n        entry.text = K(element);',
    '      } else if (!directBlock) {\n        entry.text = K(element);',
  ],
  [
    "  entries.forEach(({ element, formItem }) => {\n    if (formItem) element.setAttribute('data-am-inline-pending', '');\n    else element.style.visibility = 'hidden';",
    "  entries.forEach(({ element, formItem, directBlock }) => {\n    if (formItem) element.setAttribute('data-am-inline-pending', '');\n    else if (!directBlock) element.style.visibility = 'hidden';",
  ],
  [
    `const directMessenger = '.am-home-form-direct .am-home-messenger-button';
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
if (contactPanel && contactMessenger) o.push(contactMessenger);`,
    `const contactSection = e.matches('.section_contacts');
const contactPanel = e.matches(inlineForm) && e.closest('.am-contact-form-panel');
const contactDirect = contactSection
  ? findWhatsAppBlock(e, '.am-contact-form-panel > .am-home-form-direct')
  : findWhatsAppBlock(contactPanel, ':scope > .am-home-form-direct');
const contactReveal = contactDirect && prepareWhatsAppBlock(contactDirect);
const contactSubmit = contactPanel && (k('.am-ui-submit', e) || k('input.am-form-submit', e));
if (contactSubmit && !contactSubmit.hasAttribute('data-anim')) contactSubmit.setAttribute('data-anim', 'mask');
let o=O("[data-anim]",e).filter(f=>f!==r&&f.parentElement.closest("[data-anim-group]")===e&&!contactDirect?.contains(f));`,
  ],
  [
    'const contactDirectStart = contactSubmit ? P*q.step + Math.max(0, w.indexOf(T[o.indexOf(contactSubmit)])-P)*.06 + .14 : 0;',
    `if (contactPanel && contactReveal && !x) {
  const submitIndex = o.indexOf(contactSubmit);
  const submitRow = submitIndex >= 0 ? w.indexOf(T[submitIndex]) : w.length - 1;
  const contactDirectStart = Math.max(0, P)*q.step + Math.max(0, submitRow-P)*.06 + .67 + amAfterSubmitGap;
  t.call(() => contactReveal.play(), [], a + contactDirectStart);
}`, 
  ],
  [
    'D=a+(!x && contactSubmit && f.el===contactMessenger ? Math.max(contactDirectStart, M) : M)+A.indexOf(g[L])*q.step;',
    'D=a+M+A.indexOf(g[L])*q.step;',
  ],
  [
    'function ra(e,t,a,r,n){const o=matchMedia("(prefers-reduced-motion: reduce)").matches,i=O("[data-pop]",e),',
    `function ra(e,t,a,r,n){
const directBlock = findWhatsAppBlock(e, ':scope > .am-response-direct');
const directReveal = directBlock && prepareWhatsAppBlock(directBlock);
const o=matchMedia("(prefers-reduced-motion: reduce)").matches,i=O("[data-pop]",e).filter(item=>!directBlock?.contains(item)),`,
  ],
  [
    'if(!g.parentElement.matches(".anim-mask,[data-anim-mask]")){const p=document.createElement("span");p.className="anim-mask",g.before(p),p.append(g)}v[A]&&(g.style.display="inline-block")}}),o)return{items:s,from:l,tl:{kill(){}}};',
    'if(!g.parentElement.matches(".anim-mask,[data-anim-mask]")){const p=document.createElement("span");p.className="anim-mask",g.before(p),p.append(g)}v[A]&&(g.style.display="inline-block")}}),o)return{items:s,from:l,tl:{kill(){}},directReveal};',
  ],
  [
    's.push(P)}),t?d(t,{opacity:0}',
    `s.push(P)});
if (directReveal) {
  const submit = s.find(({el}) => el.matches('.am-ui-submit, input.am-form-submit'));
  const lastFormRow = s.filter(({el}) => el.closest('form[data-am-enquiry="popup"]')).at(-1)?.row ?? 0;
  directReveal.play(.1 + (submit?.row ?? lastFormRow)*.04 + .7 + amAfterSubmitGap);
}
t?d(t,{opacity:0}`,
  ],
  [
    '{items:s,from:l,tl:{kill:C}}}function ia(e)',
    '{items:s,from:l,tl:{kill:C},directReveal}}function ia(e)',
  ],
  [
    'a=null,s.tl.kill();let c=()=>{',
    'a=null,s.tl.kill();s.directReveal?.pause();let c=()=>{',
  ],
  [
    's.root.hidden=!0,s.root.setAttribute("aria-hidden","true"),e.start()',
    's.root.hidden=!0,s.root.setAttribute("aria-hidden","true"),s.directReveal?.reset(),e.start()',
  ],
  [
    '_("NDA reveal",installNdaReveal),window.scrollTo(0,0)',
    '_("NDA reveal",installNdaReveal),_("WhatsApp block reveal",installWhatsAppBlockReveal),window.scrollTo(0,0)',
  ],
];

for (const [before, after] of replacements) {
  if (source.split(before).length !== 2) throw new Error('Unique patch point missing: ' + before);
  source = source.replace(before, after);
}
process.stdout.write(source);
