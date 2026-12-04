(() => {
  const styles = [
    [
      "am-enquiry-consent-link-font",
      "[data-modal=form] .am-modal-card:not([data-am-outcome-panel]) .am-form-consent a{font-family:\"Season Mix\",serif!important;font-size:.75rem;line-height:.875rem;color:inherit!important;text-decoration-line:underline;text-decoration-thickness:.04em}"
    ],
    [
      "am-outlined-button-hover",
      "body :is([data-wf--am-button--variant^=\"outlined-\"],.am-home-messenger-button.am-ui-button)::before{background-color:#020838!important}\nbody :is([data-wf--am-button--variant^=\"outlined-\"],.am-home-messenger-button.am-ui-button):focus-visible :is(.am-ui-roll,.am-ui-roll-line,.roll-stack){color:#fff4de!important}\n@media(hover:hover:where(html.am-desktop-hover,html.am-desktop-hover *)){body :is([data-wf--am-button--variant^=\"outlined-\"],.am-home-messenger-button.am-ui-button):hover:where(html.am-desktop-hover,html.am-desktop-hover *) :is(.am-ui-roll,.am-ui-roll-line,.roll-stack){color:#fff4de!important}}\n@media(max-width:767px){[data-modal=form] .am-modal-card:not([data-am-outcome-panel])>.am-response-direct a[href*=\"wa.me\"]{transform:none!important;visibility:visible!important}}"
    ],
    [
      "am-mobile-interaction-fixes",
      "@media (any-pointer:coarse){:is([data-drag],[data-project-track],.am-whom-track,[data-journal-wheel],[data-am-project-gallery]){touch-action:manipulation !important}:is([data-drag],[data-journal-wheel]){overflow-y:hidden}}.am-menu-navigating [data-veil].is-on{z-index:10001 !important}@media (max-width:767px){form[data-am-enquiry] .am-form-error[hidden]{display:none !important}form[data-am-enquiry=\"inline\"] [data-am-field-row] input.am-form-input{interpolate-size:allow-keywords;transition:width .18s ease,margin-inline-end .18s ease,color .42s ease}form[data-am-enquiry=\"inline\"] [data-am-field-row] input.am-form-input:placeholder-shown{width:5.5rem;margin-inline-end:calc(1px - 5.5rem)}form[data-am-enquiry] [data-am-field-row] input.am-form-input:not(:placeholder-shown,[aria-invalid=\"true\"]){color:#020838}@supports (field-sizing:content){form[data-am-enquiry=\"inline\"] [data-am-field-row]:not(.is-completed) input.am-form-input:not(:placeholder-shown){field-sizing:content;width:auto}}form[data-am-enquiry] [data-am-field-row] input.am-form-input:is(:autofill,:-webkit-autofill){animation:am-mobile-autofill 1ms;-webkit-text-fill-color:currentColor;box-shadow:0 0 0 1000px #f95f00 inset !important}@keyframes am-mobile-autofill{from{caret-color:#020838}to{caret-color:#020838}}form[data-am-enquiry] [data-am-field-row] select[name=\"area_of_interest\"]{appearance:none !important;background:transparent url(\"https://cdn.prod.website-files.com/6afb00abc11032675141859c/6b005b7a3da60b521162ce47_AM-v2-form-chevron.svg\") right center / .75rem auto no-repeat !important;padding-inline-end:1.5rem !important}form[data-am-enquiry] [data-am-field-row] select[name=\"area_of_interest\"]::picker(select){appearance:auto !important}}@media (max-width:767px) and (prefers-reduced-motion:reduce){form[data-am-enquiry=\"inline\"] [data-am-field-row] input.am-form-input{transition:none}}"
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
