import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

let source = readFileSync(0, 'utf8');
const blob = createHash('sha1')
  .update(`blob ${Buffer.byteLength(source)}\0`)
  .update(source)
  .digest('hex');
if (blob !== '3c519e9ce1c2ad4479302883faa0b6adcb58a3c9') {
  throw new Error('Expected the published dist/main.js at 9f01b00b9584e9b444daa7ca029c5bdb88bb7182.');
}

const contactsEntry = `
function prepareContactRows({ panel, sorted }, timeline, startTime) {
  timeline.set(panel, { autoAlpha: 1 }, startTime);
  sorted.forEach(({ elements }, rowIndex) => {
    const rowTime = startTime + rowIndex * q.step;
    elements.forEach(element => {
      const label = element.matches('[data-roll]') && k('.roll-line', element);
      // The late roll initializer may replace the contents of an unprepared link.
      if (element.matches('a.am-contact-link') && !label) {
        J(timeline, [element], rowTime);
        return;
      }
      const text = se(label || element, {
        words: false,
        shared: true,
        alignRows: true,
        neutralizeOffsets: true,
      });
      Z(timeline, text || K(element, 'lines'), rowTime);
    });
  });
}

function waitForContactMarkup() {
  if (!k('.section_contacts') || document.readyState === 'complete' ||
      performance.getEntriesByType('navigation')[0]?.domContentLoadedEventEnd > 0) {
    return null;
  }

  return new Promise(resolve => {
    const done = () => {
      document.removeEventListener('DOMContentLoaded', afterDomReady);
      window.removeEventListener('load', done);
      resolve();
    };
    // Let the CMS and Contacts DOMContentLoaded callbacks finish in registration order.
    const afterDomReady = () => setTimeout(done, 0);
    document.addEventListener('DOMContentLoaded', afterDomReady, { once: true });
    window.addEventListener('load', done, { once: true });
  });
}
`;

const oldRows = 'function pt({panel:e,sorted:t},a,r){a.set(e,{autoAlpha:1},r),t.forEach(({elements:n},o)=>{n.forEach(i=>{let s=i.matches("[data-roll]")&&k(".roll-line",i),c=se(s||i,{words:!1,shared:!0,alignRows:!0,neutralizeOffsets:!0});Z(a,c||K(i,"lines"),r+o*q.step)})})}';
const oldEntry = 'let A=()=>_("roll-links (before intro)",ee);d==="preload"?T.then(()=>{oe(ce.visited,"1"),_("anchor",C),A(),gt(l,g)}):d==="cover"?(oe(ce.transition,null),x.then(()=>{_("anchor",C),A(),gt(l,g)})):x.then(()=>{_("anchor",C),A(),u&&!v?_("text-reveal",ve):ft(V.textAfterNoVeil,!0),g?.(),t.refresh()})';
const newEntry = `let A=()=>_("roll-links (before intro)",ee);
const contactMarkupReady = waitForContactMarkup();
const entryReady = ready => contactMarkupReady ? Promise.all([ready, contactMarkupReady]) : ready;
d==="preload"?entryReady(T).then(()=>{oe(ce.visited,"1"),_("anchor",C),A(),gt(l,g)}):d==="cover"?(oe(ce.transition,null),entryReady(x).then(()=>{_("anchor",C),A(),gt(l,g)})):entryReady(x).then(()=>{_("anchor",C),A(),u&&!v?_("text-reveal",ve):ft(V.textAfterNoVeil,!0),g?.(),t.refresh()})`;

for (const [before, after] of [
  [oldRows, contactsEntry],
  ['pt(s,t,a)', 'prepareContactRows(s,t,a)'],
  ['pt(s,t,g)', 'prepareContactRows(s,t,g)'],
  [oldEntry, newEntry],
]) {
  if (source.split(before).length !== 2) throw new Error(`Unique patch point missing: ${before}`);
  source = source.replace(before, after);
}

process.stdout.write(source);
