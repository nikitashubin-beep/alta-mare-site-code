import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const source = readFileSync(0, 'utf8');
const blob = createHash('sha1')
  .update(`blob ${Buffer.byteLength(source)}\0`)
  .update(source)
  .digest('hex');
if (blob !== 'c5ffd306546c3bac9764ed9da2ccc119124b8343') {
  throw new Error('Expected the published dist/main.js with the mobile In Numbers update.');
}

const proposalBackdrop = `
function getPopupBackdrop(root) {
  const existing = k('[data-popup-overlay]', root);
  if (!root.matches('[data-popup="enquiry"][data-modal="form"]')) return existing;

  const isMobile = matchMedia(
    '(max-width: 767px), (hover: none) and (pointer: coarse)'
  ).matches;
  if (!isMobile) {
    if (!existing?.hasAttribute('data-am-proposal-backdrop')) return existing;
    existing.remove();
    return null;
  }

  if (existing) return existing;

  // The dialog already animates a backdrop child when one is present.
  const backdrop = document.createElement('div');
  backdrop.setAttribute('data-popup-overlay', '');
  backdrop.setAttribute('data-am-proposal-backdrop', '');
  backdrop.setAttribute('aria-hidden', 'true');
  root.prepend(backdrop);
  return backdrop;
}
`;

const original = 'd=k("[data-popup-overlay]",c),l=d?null:c._amBg';
if (source.split(original).length !== 2) throw new Error('Unique dialog backdrop lookup not found.');
const popupScope = 'function ra(';
if (source.split(popupScope).length !== 2) throw new Error('Unique dialog animator not found.');

process.stdout.write(source
  .replace(popupScope, proposalBackdrop + popupScope)
  .replace(original, 'd=getPopupBackdrop(c),l=d?null:c._amBg'));
