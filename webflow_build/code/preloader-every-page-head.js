(function () {
  var root = document.documentElement;
  root.classList.add('js-anim');

  var anchor = location.hash.length > 1 ? location.hash : '';
  if (anchor) {
    window.__amAnchor = anchor;
    history.replaceState(history.state, '', location.pathname + location.search);
  }

  // An outgoing cover is continued on the next document only.
  var arrival = false;
  try {
    arrival = sessionStorage.getItem('am-transition') === '1';
    if (arrival) sessionStorage.removeItem('am-transition');
  } catch (error) {}

  if (arrival) root.classList.add('is-cover', 'am-veil-arrival');
  else if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) root.classList.add('is-cover');
  else root.classList.add('is-preload');

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
})();
