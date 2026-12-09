import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

let source = readFileSync(0, 'utf8');
const blob = createHash('sha1')
  .update(`blob ${Buffer.byteLength(source)}\0`)
  .update(source)
  .digest('hex');
if (blob !== 'fd5166ad474d56579df48429d8407cf46dcf51f6') {
  throw new Error('Expected the published dist/main.js at 026a43eb94937d2d1c0c0a289384e1a11019cbb6.');
}

const replacements = [
  [
    'const initialStyle = { opacity: button.style.opacity, pointerEvents: button.style.pointerEvents };',
    `const initialStyle = {
      clipPath: button.style.clipPath,
      pointerEvents: button.style.pointerEvents,
      transform: button.style.transform,
      transitionProperty: button.style.transitionProperty,
    };`,
  ],
  [
    'timeline.to(button, { opacity: 1, duration: .3, ease: "am-soft" });',
    `// Match the downward translate with the bottom inset to keep the mask edge fixed.
      timeline.fromTo(button, { yPercent: 100, clipPath: "inset(0% 0% 100% 0%)" }, {
        yPercent: 0,
        clipPath: "inset(0% 0% 0% 0%)",
        duration: .55,
        ease: "am-soft",
        immediateRender: false,
        clearProps: "transform",
      });`,
  ],
  [
    'Object.assign(button.style, { opacity: "0", pointerEvents: "none" });',
    `Object.assign(button.style, {
        clipPath: "inset(0% 0% 100% 0%)",
        pointerEvents: "none",
        transitionProperty: "none",
      });`,
  ],
];

for (const [before, after] of replacements) {
  if (source.split(before).length !== 2) throw new Error(`Unique patch point missing: ${before}`);
  source = source.replace(before, after);
}
process.stdout.write(source);
