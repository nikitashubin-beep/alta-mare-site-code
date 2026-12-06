# Mobile inline enquiry reveal

Staging publish `b3a18e0f-7bdc-4250-983a-95fc883860c9`. Script `3d500b06ca1bb9838bade8393341ef57cc0c61cb`. Rollback script `be040af067f9483609aa5d5016f0facc3152dcb3` with its original SRI.

CSS runs the touch field's existing translation inside the same clipped wrappers. GSAP still sets the original order, easing and durations. Published Chrome at 390 px fired eight CSS mask animations on Home and all four services and nine on Contacts, with form height 312 px before and after and no page errors. Desktop and reduced motion were verified independently with the exact staged bundle.

Physical iPhone 13 Safari with iPhone Mirroring: quick scrolling to inline forms on Home, Interior and Contacts showed masks in motion and complete fields afterwards. No frame timings were collected on iPhone.

Chromium 390 CPU 4× controlled near-form A/B maximum gap improved 100→83 ms on Home, 83→67 on Interior, 67→33 on Contacts. Full scroll still showed long frames, including a 183 ms maximum on Home in the author run. Independent whole-viewport run had mixed results, including Home 194→216 ms largest LoAF. These observations support lower work in the isolated form path, not an overall page FPS claim.
