/* Shared light / dark mode and link + button type for every page of the site.
   Load it first thing in <head>:  <script src="theme.js"></script>  (from the home page: projects/theme.js)
   Add data-dark to the tag on pages that have their own dark styling built here (studio, making, resume).
   The home page loads it with data-home: it is the only place the mode is switched.
   - Every visit to the home page opens in light mode.
   - Every other page, including tabs already open, follows whatever the home page is set to.
   - Every link and button uses the site's Helvetica stack. */
(function () {
  var K = 'sweta-theme', r = document.documentElement, me = document.currentScript, t = 'light';
  var home = !!(me && me.hasAttribute('data-home'));
  function clean(v) { return v === 'dark' ? 'dark' : 'light'; }
  try {
    var q = new URLSearchParams(location.search).get('theme');
    if (q === 'dark' || q === 'light') t = q;
    /* no mode in the link: always start in light (never trust an old saved value) */
  } catch (e) {}
  r.setAttribute('data-theme', t);
  var want = t;   /* the mode this page is meant to be in */
  /* only the home page decides the mode; every other page, open tabs included, follows it */
  function save() { if (!home) return; try { localStorage.setItem(K, clean(r.getAttribute('data-theme'))); } catch (e) {} }
  save();
  if (home && window.MutationObserver) new MutationObserver(save).observe(r, { attributes: true, attributeFilter: ['data-theme'] });
  window.addEventListener('storage', function (e) {
    if (e.key === K && e.newValue) { want = clean(e.newValue); if (want !== clean(r.getAttribute('data-theme'))) r.setAttribute('data-theme', want); }
  });
  window.SwetaTheme = {
    get: function () { return clean(r.getAttribute('data-theme')); },
    set: function (v) { want = clean(v); r.setAttribute('data-theme', want); }
  };
  /* on the other website pages nothing else may flip the mode (an old script, the browser, an extension) */
  if (!home && window.MutationObserver) new MutationObserver(function () {
    if (r.getAttribute('data-theme') !== want) r.setAttribute('data-theme', want);
  }).observe(r, { attributes: true, attributeFilter: ['data-theme'] });

  /* carry the mode on every link to another page of the site */
  function tag(e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var h = a.getAttribute('href') || '';
    if (!h || h.charAt(0) === '#') return;
    if (/^[a-z][a-z0-9+.-]*:/i.test(h)) {            /* absolute link: only our own pages */
      try { if (new URL(h).origin !== location.origin) return; } catch (x) { return; }
    }
    var hash = '', k = h.indexOf('#');
    if (k > -1) { hash = h.slice(k); h = h.slice(0, k); }
    var path = h.split('?')[0];
    if (!/\.html?$/i.test(path)) return;
    h = h.replace(/([?&])theme=(dark|light)(&|$)/, function (m, p1, p2, p3) { return p3 ? p1 : ''; });
    h += (h.indexOf('?') > -1 ? '&' : '?') + 'theme=' + SwetaTheme.get();
    a.setAttribute('href', h + hash);
  }
  document.addEventListener('pointerdown', tag, true);
  document.addEventListener('click', tag, true);
  document.addEventListener('keydown', function (e) { if (e.key === 'Enter') tag(e); }, true);

  var H = '"Helvetica Neue",Helvetica,Arial,sans-serif';
  var css =
    'a,button,[role=button],summary,select,input,textarea,.pf-b{font-family:' + H + '!important}' +
    'button,input,select,textarea{font-size:inherit;font-weight:inherit;line-height:inherit;letter-spacing:inherit}';
  if (me && me.hasAttribute('data-dark')) css +=
    ':root{color-scheme:light}' +
    ':root[data-theme=dark]{--paper:#0d1622;--ink:#e4edf4;--g2:#8ea3b6;--line:color-mix(in srgb,#e4edf4 16%,transparent);color-scheme:dark}' +
    ':root[data-theme=dark] body{background:radial-gradient(70% 60% at 96% 14%,rgba(20,214,176,.10),transparent 68%),radial-gradient(90% 55% at 40% 108%,rgba(255,92,76,.09),transparent 70%),var(--paper);background-attachment:fixed}' +
    ':root[data-theme=dark] img{background-color:transparent}';
  var st = document.createElement('style');
  st.id = 'sweta-theme-css';
  st.textContent = css;
  (document.head || r).appendChild(st);
})();
