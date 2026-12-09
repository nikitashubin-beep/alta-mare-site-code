import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

let source = readFileSync(0, 'utf8');
const blob = createHash('sha1')
  .update(`blob ${Buffer.byteLength(source)}\0`)
  .update(source)
  .digest('hex');
if (blob !== '37a133f2f274b0621b974aef7b46989744e26c33') {
  throw new Error('Expected the published dist/main.js at db19347d.');
}

const start = source.indexOf('function prepareContactRows(');
const end = source.indexOf('function waitForContactMarkup(');
if (start < 0 || end <= start || !source.slice(start, end).includes('a.am-contact-link')) {
  throw new Error('Expected the contact detail entry timeline.');
}

const prepareRows = `function prepareContactRows({ panel, sorted }, timeline, startTime) {
  timeline.set(panel, { autoAlpha: 1 }, startTime);
  sorted.forEach(({ elements }, rowIndex) => {
    const rowTime = startTime + rowIndex * q.step;
    elements.forEach(element => {
      // The CMS link is stable even if the hover runtime replaces its label.
      if (element.matches('a.am-contact-link')) {
        J(timeline, [element], rowTime);
        return;
      }
      const text = se(element, {
        words: false,
        shared: true,
        alignRows: true,
        neutralizeOffsets: true,
      });
      Z(timeline, text || K(element, 'lines'), rowTime);
    });
  });
}

`;
source = source.slice(0, start) + prepareRows + source.slice(end);
process.stdout.write(source);
