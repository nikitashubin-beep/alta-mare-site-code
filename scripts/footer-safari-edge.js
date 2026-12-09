// Extend the shared footer stripe into any web-drawable iOS inset.
// WebKit can sample a fixed edge's background for its own toolbar area.
(() => {
  const ua = navigator.userAgent;
  if (!/iPhone/.test(ua) || !/Version\/[\d.]+.*Safari\//.test(ua) ||
      /CriOS|FxiOS|EdgiOS|OPiOS/.test(ua)) return;

  const install = () => {
    if (document.querySelector('.section_404')) return;
    const footer = document.querySelector('footer.am-footer');
    if (!footer) return;
    const getStripe = () => footer.querySelector(':scope > .am-figma-stripe[data-am-illustration]');
    if (getStripe()) {
      mount(footer);
      return;
    }

    // The existing footer renderer adds the stripe after the footer markup is ready.
    const observer = new MutationObserver(() => {
      if (!getStripe()) return;
      observer.disconnect();
      mount(footer);
    });
    observer.observe(footer, { childList: true });
  };

  const mount = (footer) => {
    const style = document.createElement('style');
    style.id = 'am-ios-footer-edge';
    style.textContent = `
      @media (max-width: 767px) {
        body .am-footer {
          --am-footer-edge-height: 12px;
          min-height: calc(54rem + env(safe-area-inset-bottom, 0px) + var(--am-footer-edge-height));
          padding-bottom: calc(2rem + env(safe-area-inset-bottom, 0px) + var(--am-footer-edge-height));
        }
        footer.am-footer > .am-figma-stripe[data-am-illustration] {
          bottom: var(--am-footer-edge-height);
          height: calc(2rem + env(safe-area-inset-bottom, 0px));
        }
      }
      #am-footer-toolbar-edge {
        display: none;
      }
      html:not(.is-preload, .is-cover):not(:has([data-adaptive-menu][data-ui-open], [data-modal][data-ui-open], [data-popup].is-open))
      #am-footer-toolbar-edge:not([hidden]) {
        display: block;
        position: fixed;
        z-index: 1;
        right: 0;
        bottom: 0;
        left: 0;
        height: 12px;
        background-color: var(--am-footer-tint, #fff4de);
        /* WebKit can sample this color without a fixed strip covering the footer. */
        -webkit-background-clip: text;
        background-clip: text;
        pointer-events: none;
      }
    `;
    document.body.append(style);

    const edge = document.createElement('div');
    edge.id = 'am-footer-toolbar-edge';
    edge.setAttribute('aria-hidden', 'true');
    edge.hidden = true;
    document.body.append(edge);

    const canvas = getComputedStyle(document.documentElement).backgroundColor;
    const [red, green, blue] = canvas.match(/^rgb\(\s*(\d+),\s*(\d+),\s*(\d+)\s*\)$/)?.slice(1).map(Number) ?? [255, 244, 222];
    const tintDistance = 128;
    let lastColor;
    // Measure the whole footer so fast jumps and content relayouts are also observed.
    // Each callback already includes the geometry, so scroll does not force layout.
    const threshold = Array.from({ length: 257 }, (_, index) => index / 256);
    const observer = new IntersectionObserver(entries => {
      const entry = entries[entries.length - 1];
      if (edge.hidden && !entry.isIntersecting) return;
      const viewportBottom = entry.rootBounds?.bottom ?? window.innerHeight;
      const progress = Math.max(0, Math.min(1, (viewportBottom - entry.boundingClientRect.top) / tintDistance));
      const channel = (from, to) => Math.round(from + (to - from) * progress);
      const color = `rgb(${channel(red, 2)}, ${channel(green, 8)}, ${channel(blue, 56)})`;
      if (color !== lastColor) {
        edge.style.setProperty('--am-footer-tint', color);
        lastColor = color;
      }
      // Keep the neutral sample after reverse scroll so WebKit can clear cached navy.
      if (edge.hidden) edge.hidden = false;
    }, { threshold });
    observer.observe(footer);

    window.addEventListener('pageshow', event => {
      if (!event.persisted) return;
      observer.unobserve(footer);
      observer.observe(footer);
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', install, { once: true });
  } else {
    install();
  }
})();
