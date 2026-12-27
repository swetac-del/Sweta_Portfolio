/* Smooth, continuous scrolling for the project pages (replaces one-screen-per-gesture paging).
   Mouse wheels and trackpads glide instead of jumping; keyboard, scrollbar, touch and links
   keep working natively. Scroll-linked effects on the page simply follow along.
   Usage, last thing in <body>:  <script src="smooth.js"></script> */
(function () {
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var root = document.documentElement, target = window.scrollY, cur = target, raf = 0, ours = false;
  var EASE = 0.1;

  function max() { return Math.max(0, root.scrollHeight - window.innerHeight); }
  function locked() {
    var a = getComputedStyle(root).overflowY, b = getComputedStyle(document.body).overflowY;
    return a === 'hidden' || b === 'hidden';
  }
  /* let inner scroll areas, zoomable viewers and sideways carousels keep the wheel */
  function inner(el, dy) {
    for (; el && el !== document.body && el !== root && el.nodeType === 1; el = el.parentNode) {
      var cs = getComputedStyle(el);
      if (/(auto|scroll)/.test(cs.overflowY) && el.scrollHeight > el.clientHeight + 2) {
        if (dy > 0 && el.scrollTop + el.clientHeight < el.scrollHeight - 1) return true;
        if (dy < 0 && el.scrollTop > 0) return true;
      }
    }
    return false;
  }
  function loop() {
    cur += (target - cur) * EASE;
    if (Math.abs(target - cur) < 0.5) cur = target;
    ours = true; window.scrollTo({ top: cur, behavior: 'instant' });
    raf = cur !== target ? requestAnimationFrame(loop) : 0;
  }
  window.addEventListener('wheel', function (e) {
    if (e.defaultPrevented || e.ctrlKey || e.metaKey) return;
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    if (locked() || inner(e.target, e.deltaY)) return;
    e.preventDefault();
    var d = e.deltaY * (e.deltaMode === 1 ? 36 : e.deltaMode === 2 ? window.innerHeight : 1);
    if (!raf) { cur = window.scrollY; target = cur; }
    target = Math.max(0, Math.min(max(), target + d));
    if (!raf) raf = requestAnimationFrame(loop);
  }, { passive: false });
  /* anything else that scrolls the page (keys, scrollbar, links, touch) takes over cleanly */
  window.addEventListener('scroll', function () {
    if (ours) { ours = false; return; }
    if (raf) { cancelAnimationFrame(raf); raf = 0; }
    cur = target = window.scrollY;
  }, { passive: true });
  ['keydown', 'touchstart', 'mousedown'].forEach(function (t) {
    window.addEventListener(t, function () { if (raf) { cancelAnimationFrame(raf); raf = 0; cur = target = window.scrollY; } }, { passive: true });
  });
})();
