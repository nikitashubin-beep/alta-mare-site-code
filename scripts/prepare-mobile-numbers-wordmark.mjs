import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const source = readFileSync(0, 'utf8');
const blob = createHash('sha1')
  .update(`blob ${Buffer.byteLength(source)}\0`)
  .update(source)
  .digest('hex');
if (blob !== '0c4673d7b0ce56ca1f7ba0bb54a085e004de6109') {
  throw new Error('Expected the published dist/main.js at 65cbccab.');
}

const start = source.indexOf('function oa(){');
const end = source.indexOf('function sa(){', start);
if (start < 0 || end < 0) throw new Error('Numbers marquee controller not found.');

const setup = `
  const isNumbersWordmark = n.matches('.am-numbers-wordmark');
  const numbersPhone = isNumbersWordmark && matchMedia('(max-width:767px)');
  const reduceNumbers = isNumbersWordmark && matchMedia('(prefers-reduced-motion: reduce)');
  n.style.visibility = 'visible';
  if (numbersPhone?.matches && reduceNumbers?.matches) return;
`;

const lifecycle = `
  const resetPhoneWordmark = () => {
    if (!numbersPhone?.matches) return;
    d.forEach((value, index) => {
      if (value !== 100) u[index](100);
      d[index] = 100;
    });
    v = true;
    E = false;
  };
  let L=t.create({trigger:o,start:'top bottom',end:'top '+re.enterEnd});
  let h=t.create({
    trigger:i,start:'top bottom',end:'bottom top',
    onLeaveBack: resetPhoneWordmark,
    onRefresh(trigger) { if (trigger.progress === 0) resetPhoneWordmark(); },
  });
  f();
  e.ticker.add(()=>{
    if (numbersPhone?.matches && reduceNumbers?.matches) return;
    if(!h.isActive){v=!0;return}
`;

let marquee = source.slice(start, end);
for (const [before, after] of [
  ['i=n.closest("[data-marquee-scope]")||o.parentNode,s=window.SplitText.create(n,',
    'i=n.closest("[data-marquee-scope]")||o.parentNode;' + setup + 'let s=window.SplitText.create(n,'],
  ['e.set(s.chars,{display:"inline-block",yPercent:100}),n.style.visibility="visible";let u=',
    'e.set(s.chars,{display:"inline-block",yPercent:100});let u='],
  ['const tabletNumbers=()=>n.matches(".am-numbers-wordmark")&&matchMedia("(min-width:768px) and (max-width:1279px)").matches;',
    'const anchoredNumbers=()=>isNumbersWordmark&&matchMedia("(max-width:1279px)").matches;'],
  ['start:()=>tabletNumbers()?"top top":"top bottom",end:()=>tabletNumbers()?"bottom -"+window.innerHeight+"px":"bottom top"',
    'start:()=>anchoredNumbers()?"top top":"top bottom",end:()=>anchoredNumbers()?"bottom -"+window.innerHeight+"px":"bottom top"'],
  ['let L=t.create({trigger:o,start:"top bottom",end:"top "+re.enterEnd}),h=t.create({trigger:i,start:"top bottom",end:"bottom top"});f(),e.ticker.add(()=>{if(!h.isActive){v=!0;return}', lifecycle],
  ['I=x+(1-m)*y,F=', 'I=x+(1-m)*y-(numbersPhone?.matches?(l[0]??0):0),F='],
]) {
  if (marquee.split(before).length !== 2) throw new Error(`Unique marquee patch point missing: ${before}`);
  marquee = marquee.replace(before, after);
}

process.stdout.write(source.slice(0, start) + marquee + source.slice(end));
