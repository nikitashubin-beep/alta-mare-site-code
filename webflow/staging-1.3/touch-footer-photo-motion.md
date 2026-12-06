# Touch motion for the footer, photos and In Numbers

Staging publication `430f17e5-7905-4c40-b4b4-4f70c818119d`. The Webflow site footer pins `dist/main.js` at `a3d5aba585bb12479629a7e11fba042e4bbfa6c0` with SHA-384 integrity. The prior pin was `38a8a2bb2a827b41dc4a9e53d1477109bf6cc6cb`.

The existing `am-footer-stripe-motion` block calls `window.amPrepareTouchFooter?.(r)` before observing each footer stripe. Its footer reveal delegates to `window.amRevealTouchFooter?.(t)` and keeps the original animation when that function does not handle it. Service hero stripe behaviour stays in the existing block.

- On touch screens the 23 footer segments retain their layout and colors. One solid cover moves away over 1.2 seconds. Desktop retains its segment-by-segment reveal.
- Touch parallax uses a native view timeline where supported and a short GSAP scrub otherwise. Photos remain still when reduced motion is requested.
- The mobile In Numbers lettering keeps its scroll trajectory and per-letter entry. The fade is a stationary gradient over the lettering, using the beige section background, instead of an alpha mask over the moving glyphs.

In mobile WebKit at 390 px, the two Home photos stayed within 0.02 px of the previous settled offsets at the four sampled points per photo. They covered their frames in all samples. The footer went from 23 simultaneous animations to one and retained all 23 segments afterwards. Desktop, reduced motion and a simulated browser without native view timeline support were also checked before publication. This test did not measure frame timing on a physical iPhone.
