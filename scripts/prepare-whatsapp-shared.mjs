import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

let source = readFileSync(0, 'utf8');
const blob = createHash('sha1')
  .update(`blob ${Buffer.byteLength(source)}\0`)
  .update(source)
  .digest('hex');
if (blob !== '0b04594f645ee31a066df7b7460f276fdf706b16') {
  throw new Error('Expected the published dist/main.js at e782b9a8b43610e1831705ab83b8e757f3cc0d3b.');
}

const prepareWhatsApp = `
function prepareEnquiryWhatsAppButtons(root) {
  const selector = '[data-popup="enquiry"] .am-response-direct a.am-ui-button:is([href*="//wa.me/"], [href*="whatsapp.com/"])';
  for (const button of O(selector, root)) {
    if (button.hasAttribute('data-btn')) continue;
    const nativeLabel = k('.am-ui-roll-line', button);
    if (!nativeLabel) continue;

    // Keep the editable link and normalize its label to the existing button renderer.
    const fill = document.createElement('span');
    fill.setAttribute('data-btn-fill', '');
    fill.setAttribute('aria-hidden', 'true');
    const label = document.createElement('span');
    label.setAttribute('data-roll', '');
    label.textContent = nativeLabel.textContent;
    De(label);
    button.replaceChildren(fill, label);
    button.removeAttribute('data-wf--am-button--variant');
    button.setAttribute('data-btn', '');
  }
}
`;

const original = 'function ke(e=document){if(!$())return;';
const replacement = prepareWhatsApp + 'function ke(e=document){prepareEnquiryWhatsAppButtons(e);if(!$())return;';
if (source.split(original).length !== 2) throw new Error('Unique existing button initializer not found.');
source = source.replace(original, replacement);

process.stdout.write(source);
