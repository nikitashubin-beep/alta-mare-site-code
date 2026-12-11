(() => {
  const styles = [
    [
      "am-menu-contact-alignment",
      "@media (width < 1280px) {\n  .am-menu-layer .am-menu-panel > [data-menu-contacts] {\n    flex: 0 0 auto;\n    display: flex;\n    flex-direction: column;\n    align-items: flex-start;\n    gap: .25rem;\n    padding: 0;\n    margin: auto 0 1.5rem;\n  }\n  .am-menu-layer .am-menu-panel > [data-menu-contacts] > a {\n    display: inline-flex;\n    align-items: center;\n    width: max-content;\n    max-width: 100%;\n    height: 1.125rem;\n    font: 400 .875rem / 1 \"Inter Tight\", sans-serif;\n  }\n}\n@media (768px <= width < 1280px) {.am-menu-layer .am-menu-panel > [data-menu-contacts]{margin-left:calc(1.5rem - 2 * var(--g,1.5rem))}}"
    ],
    [
      "am-modal-success-alignment",
      "[data-modal=form].am-modal-layer > .am-modal-card[data-am-outcome-panel=success]{--success-x:2.5rem;--success-top:2.5rem;height:min(46.375rem,calc(100dvh - 3rem))!important;max-height:none!important;padding:0!important;gap:0!important;justify-content:flex-start!important}\n[data-modal=form].am-modal-layer > .am-modal-card[data-am-outcome-panel=success] :is([data-modal-form-mount],[data-modal-form-mount]>div,.w-form,[data-am-response=success],.am-response-inner){height:100%}\n[data-modal=form].am-modal-layer > .am-modal-card[data-am-outcome-panel=success] .am-response-inner{justify-content:flex-start;padding:var(--success-top) 0 0}\n[data-modal=form].am-modal-layer > .am-modal-card[data-am-outcome-panel=success] :is(.am-response-icon,.am-response-title,.am-response-body){margin-inline:var(--success-x)}\n[data-modal=form].am-modal-layer > .am-modal-card[data-am-outcome-panel=success] :is(.am-response-title,.am-response-body){width:auto}\n[data-modal=form].am-modal-layer > .am-modal-card[data-am-outcome-panel=success] > [data-modal-close]{position:absolute!important;width:2.5rem!important;height:2.5rem!important;inset:.5rem .5rem auto auto!important;padding:0!important;display:grid;place-items:center}\n[data-modal=form].am-modal-layer > .am-modal-card[data-am-outcome-panel=success] .am-response-icon{color:#fff4de}\n[data-modal=form].am-modal-layer > .am-modal-card[data-am-outcome-panel=success] .am-response-direct{margin-top:auto;padding:1.5rem var(--success-x) 2.5rem;border-top:1px solid #02083833}\n[data-modal=form].am-modal-layer > .am-modal-card[data-am-outcome-panel=success] .am-response-direct a{--am-button-height:2rem;--am-button-base:transparent;--am-button-text:#020838;--am-button-hover:#e5dcc8;border:2px solid currentColor}\n[data-modal=form].am-modal-layer > .am-modal-card[data-am-outcome-panel=success] .am-response-direct small{color:#02083880}\n@media(width < 768px){[data-modal=form]:has(.am-modal-card[data-am-outcome-panel=success]){padding:0!important}\n[data-modal=form].am-modal-layer > .am-modal-card[data-am-outcome-panel=success]{--success-x:1rem;--success-top:2rem;width:100%!important;max-width:none!important;height:100dvh!important}\n[data-modal=form].am-modal-layer > .am-modal-card[data-am-outcome-panel=success] .am-response-body{line-height:1.125rem}\n[data-modal=form].am-modal-layer > .am-modal-card[data-am-outcome-panel=success] .am-response-direct{padding:1rem}\n[data-modal=form].am-modal-layer > .am-modal-card[data-am-outcome-panel=success] .am-response-direct p{font:400 .875rem/1 \"Inter Tight\",sans-serif}}"
    ],
    [
      "am-cta-and-tablet-header-align",
      "body:not(:has(.section_home-hero)) .section_cta [data-btn][data-wf--am-button--variant=\"fill-m-navy\"]{transition:padding var(--am-button-ease)}\nbody:not(:has(.section_home-hero)) .section_cta [data-btn][data-wf--am-button--variant=\"fill-m-navy\"] :is(.roll-stack,[data-btn-fill]){transition:transform var(--am-button-ease)}\nbody .section_service-items a.am-shared-cta[data-popup-open=enquiry]{--am-button-hover:#f8c33b}\nbody .am-home-messenger-button.am-ui-button{transition:padding .5s cubic-bezier(.17,.84,.44,1)}\n@media(hover:hover:where(html.am-desktop-hover,html.am-desktop-hover *)){\nbody:not(:has(.section_home-hero)) .section_cta [data-btn][data-wf--am-button--variant=\"fill-m-navy\"]:hover:where(html.am-desktop-hover,html.am-desktop-hover *),body .am-home-messenger-button.am-ui-button:hover:where(html.am-desktop-hover,html.am-desktop-hover *){padding-inline:1.125rem!important}\n}\n@media(prefers-reduced-motion:reduce){\nbody:not(:has(.section_home-hero)) .section_cta [data-btn][data-wf--am-button--variant=\"fill-m-navy\"],body .am-home-messenger-button.am-ui-button,body:not(:has(.section_home-hero)) .section_cta [data-btn][data-wf--am-button--variant=\"fill-m-navy\"] :is(.roll-stack,[data-btn-fill]){transition-duration:0s!important}\n}\n@media(768px <= width < 1280px){[data-header] [data-header-email]>.am-ui-roll{transform:translateY(-9px)}[data-header] [data-menu-open]{padding-block-end:14px}}"
    ],
    [
      "am-popup-default-figma",
      "\n[data-modal=form] .am-modal-card:not([data-am-outcome-panel]){\n  --am-enquiry-inset:2.5rem;\n  --am-enquiry-section-gap:2.5rem;\n  --am-enquiry-title:2rem;\n  --am-enquiry-copy-size:.9375rem;\n  --am-enquiry-copy-line:1.25rem;\n  --am-enquiry-field-size:1.375rem;\n  --am-enquiry-field-line:1.5625rem;\n  box-sizing:border-box;\n  height:auto!important;\n  max-height:calc(100dvh - 3rem)!important;\n  padding:var(--am-enquiry-section-gap) 0 0!important;\n}\n[data-modal=form] .am-modal-card:not([data-am-outcome-panel])>.anim-mask:has(>.am-modal-close){overflow:visible;flex:none;height:0}\n[data-modal=form] .am-modal-card:not([data-am-outcome-panel]) .am-modal-close{\n  position:absolute!important;inset:.5rem .5rem auto auto!important;\n  width:2.5rem!important;height:2.5rem!important;display:grid!important;place-items:center;z-index:3;\n}\n[data-modal=form] .am-modal-card:not([data-am-outcome-panel]) .am-modal-close::before,\n[data-modal=form] .am-modal-card:not([data-am-outcome-panel]) .am-modal-close::after{left:50%;top:50%}\n[data-modal=form] .am-modal-card:not([data-am-outcome-panel])>h2.am-pilot-nda-title{\n  width:auto!important;max-width:none!important;margin:0 var(--am-enquiry-inset) 1rem!important;\n  font:400 var(--am-enquiry-title)/1 \"Season Mix\",serif!important;letter-spacing:0!important;text-wrap:wrap!important;\n}\n[data-modal=form] .am-modal-card:not([data-am-outcome-panel])>h2.am-pilot-nda-title .am-mask-heading-mask-line-mask,\n[data-modal=form] .am-modal-card:not([data-am-outcome-panel])>h2.am-pilot-nda-title .am-heading-line{\n  margin-block:0!important;line-height:1!important;\n}\n[data-modal=form] .am-modal-card:not([data-am-outcome-panel])>p.am-home-services-caption{\n  margin:0 var(--am-enquiry-inset) var(--am-enquiry-section-gap)!important;padding:0!important;width:auto!important;\n  font:400 var(--am-enquiry-copy-size)/var(--am-enquiry-copy-line) \"Inter Tight\",sans-serif!important;\n}\n[data-modal=form] .am-modal-card:not([data-am-outcome-panel]) [data-am-field-row]{\n  flex-wrap:nowrap!important;align-items:center!important;height:3.8125rem!important;min-height:3.8125rem;padding:.5rem var(--am-enquiry-inset)!important;\n}\n[data-modal=form] .am-modal-card:not([data-am-outcome-panel]) [data-am-field-row]>.am-modal-input-mask{\n  flex:1 1 0%;min-width:0;\n}\n[data-modal=form] .am-modal-card:not([data-am-outcome-panel]) [data-am-field-row] :is(input,select).am-form-input{\n  width:100%;max-width:100%;font:400 var(--am-enquiry-field-size)/var(--am-enquiry-field-line) \"Inter Tight\",sans-serif!important;\n}\n[data-modal=form] .am-modal-card:not([data-am-outcome-panel]) [data-am-field-row] .am-form-label{\n  font:400 var(--am-enquiry-field-size)/var(--am-enquiry-field-line) \"Season Mix\",serif!important;letter-spacing:-.015em;\n}\n[data-modal=form] .am-modal-card:not([data-am-outcome-panel]) .am-form-consent{\n  width:auto!important;max-width:22.875rem;margin:1rem var(--am-enquiry-inset)!important;\n  font:400 .75rem/.875rem \"Inter Tight\",sans-serif!important;letter-spacing:.0075rem;color:rgba(2,8,56,.5);\n}\n[data-modal=form] .am-modal-card:not([data-am-outcome-panel]) .am-form-consent .am-mask-line-mask{margin-block:0!important}\n[data-modal=form] .am-modal-card:not([data-am-outcome-panel]) .am-ui-submit{\n  margin:0 var(--am-enquiry-inset)!important;min-height:2.5rem;min-width:8.75rem;\n  --am-submit-bg:#020838!important;--am-submit-color:#fff4de!important;\n}\n[data-modal=form] .am-modal-card:not([data-am-outcome-panel]) .am-ui-submit .am-ui-submit-visual{color:var(--am-submit-color)}\n[data-modal=form] .am-modal-card:not([data-am-outcome-panel]) .am-ui-submit:is(:hover:where(html.am-desktop-hover,html.am-desktop-hover *),:focus-within):not(.is-disabled) .am-ui-submit-visual{color:#020838}\n[data-modal=form] .am-modal-card:not([data-am-outcome-panel])>.am-response-direct{\n  margin:var(--am-enquiry-section-gap) 0 0!important;\n  padding:1.5rem var(--am-enquiry-inset) 2.5rem!important;border-top:1px solid rgba(2,8,56,.2);\n}\n[data-modal=form] .am-modal-card:not([data-am-outcome-panel])>.am-response-direct>p{\n  margin:0 0 1rem!important;font:400 var(--am-enquiry-copy-size)/1 \"Inter Tight\",sans-serif!important;\n}\n[data-modal=form] .am-modal-card:not([data-am-outcome-panel])>.am-response-direct small{\n  width:13.6875rem;max-width:100%;font:400 .75rem/.875rem \"Inter Tight\",sans-serif!important;letter-spacing:.0075rem;color:rgba(2,8,56,.5);\n}\n"
    ]
  ];
  for (const [selector, css] of styles) {
    const style = document.createElement('style');
    if (selector === '[data-am-home-audit]') style.setAttribute('data-am-home-audit', '');
    else style.id = selector;
    style.textContent = css;
    document.head.append(style);
  }
})();

(() => {
  const styles = document.createElement('style');
  styles.id = 'am-inner-enquiry-whatsapp';
  styles.textContent = `
    [data-inner-form-direct] [data-inner-messenger-slot] a[data-home-form-messenger] {
      box-sizing: border-box;
      inline-size: 92px;
      min-inline-size: 92px;
      max-inline-size: none;
      block-size: 32px;
      min-block-size: 32px;
      max-block-size: 32px;
      padding-inline: 8px;
      font-size: 14px;
      border-width: 2px;
      background-color: transparent !important;
      color: #020838 !important;
    }

    @media (max-width: 767px) {
      [data-inner-form-direct] {
        grid-template-columns: 92px minmax(0, 1fr);
      }

      [data-inner-form-direct] > p:last-child {
        align-self: start;
        max-inline-size: min(219px, 100%);
      }
    }

    @media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
      html.am-desktop-hover [data-inner-form-direct] [data-inner-messenger-slot] a[data-home-form-messenger] {
        transition: inline-size .5s cubic-bezier(.17, .84, .44, 1);
      }

      html.am-desktop-hover [data-inner-form-direct] [data-inner-messenger-slot] a[data-home-form-messenger]:hover {
        inline-size: 104px;
      }
    }
  `;
  document.head.append(styles);

  function syncMessengerLinks() {
    const buttons = document.querySelectorAll('[data-inner-messenger-slot] a[data-home-form-messenger]');
    if (!buttons.length) return;

    const source = Array.from(document.querySelectorAll('[data-footer-messengers] a[href]')).find(link => (
      link.protocol === 'https:' && /^(?:wa\.me|(?:api\.|www\.)?whatsapp\.com)$/.test(link.hostname)
    ));
    if (!source) return;

    for (const button of buttons) {
      button.href = source.href;
      for (const attribute of ['target', 'rel']) {
        if (source.hasAttribute(attribute)) {
          button.setAttribute(attribute, source.getAttribute(attribute));
        } else {
          button.removeAttribute(attribute);
        }
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', syncMessengerLinks, { once: true });
  } else {
    syncMessengerLinks();
  }
})();
