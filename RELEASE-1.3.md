# Alta Mare 1.3

Published to the [Webflow staging subdomain](https://alta-mare-yacht-services.webflow.io/) on 2026-12-05. Webflow publication task `29852b8d-a3ad-48f3-970b-cc9857666dac`. This branch is based on `release/1.2`.

The shared Webflow footer pins `dist/main.js` at commit `317523d587f6bd593998bbfa4ae842dc6eb7d7b2` with SHA-384 integrity. Its existing `am-scroll-behavior-script` contains the source in `webflow/scroll-progress.js`. All other footer blocks and the stylesheet pin stayed as published in 1.2.

- On touch screens up to 767 CSS pixels, inline enquiry rows on Home and pages that share its form panel reveal as they enter the viewport. The label, field and divider share the same cue. Keyboard focus can reveal a pending row immediately. Reduced motion leaves the fields available without the row animation.
- The scroll progress handler caches the header targets and recalculates the scroll range on resize and page restore. In two controlled Chromium runs at 390 px and CPU throttling 4×, height reads in that handler fell from 71 to 9–10 over 70 frames. The bar still followed scroll position and recalculated after the page grew. Frame timing did not show a consistent improvement.

Published Chromium checks covered Home, Contacts and Interior at 390 and 1440 px, and Home focus, email validation, popup closing and reduced motion. No real enquiry was submitted. Physical phones were not tested.
