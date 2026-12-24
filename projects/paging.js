/* One screen per gesture — shared by the portfolio and every project page.
   <script src="paging.js" data-pages="main > section" data-header=".topbar"></script>
   data-pages   which elements start a "page" (their tops are always stops)
   data-header  optional sticky bar to keep clear of (only when it spans the top of the screen)
   data-offset  px to keep clear at the top for floating controls
   Per element, data-pf-offset="48" stops that many px above its top.
   Mouse / trackpad: one flick = one screen; the tail of a fast trackpad swipe is ignored until the fingers pause.
   Touch: vertical swipe = one screen; sideways swipes are left alone.
   Keys: PageUp/PageDown, arrows, Space (Shift+Space back), Home/End.
   Scrollbar: dragged and released between pages, it settles on the nearest screen. */
(function () {
  var me = document.currentScript, cfg = me ? me.dataset : {};
  var SEL = cfg.pages || 'section', HDR = cfg.header || ''; var SMOOTH = cfg.ease === 'smooth';
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var stops = [], anim = false, quiet = true, lastWheel = 0, acc = 0, dragging = false, snapT = null, raf = 0;
  var root = document.documentElement;

  function vis(el) { return el.getClientRects().length && el.offsetHeight > 0; }
  var OFF = +(cfg.offset || 0);
  function headerH() {
    if (!HDR) return OFF; var h = document.querySelector(HDR); if (!h || !vis(h)) return 0;
    var cs = getComputedStyle(h), r = h.getBoundingClientRect();
    if (!/sticky|fixed/.test(cs.position) || r.top > 2 || r.bottom <= 0 || r.width < innerWidth * 0.6 || cs.opacity === '0') return OFF;
    return Math.max(OFF, Math.round(r.height));
  }
  function overlay() {
    if (document.querySelector('dialog[open], .presenting, .lightbox[open], [aria-modal="true"]:not([hidden])')) {
      var m = document.querySelectorAll('dialog[open], .presenting, .lightbox[open], [aria-modal="true"]:not([hidden])');
      for (var i = 0; i < m.length; i++) if (vis(m[i]) && getComputedStyle(m[i]).visibility !== 'hidden') return true;
    }
    return getComputedStyle(document.body).overflowY === 'hidden' || getComputedStyle(root).overflowY === 'hidden';
  }
  function build() {
    var vh = innerHeight, H = headerH(), step = Math.max(200, vh - H), max = root.scrollHeight - vh, ys = [0];
    var els = document.querySelectorAll(SEL);
    for (var i = 0; i < els.length; i++) {
      var el = els[i]; if (!vis(el)) continue;
      var off = el.hasAttribute('data-pf-offset') ? +el.getAttribute('data-pf-offset') : H;
      ys.push(Math.round(el.getBoundingClientRect().top + scrollY - off));
    }
    ys.push(max);
    ys = ys.map(function (y) { return Math.max(0, Math.min(max, y)); }).sort(function (a, b) { return a - b; });
    var base = [];
    ys.forEach(function (y) { if (!base.length || y - base[base.length - 1] > vh * 0.3) base.push(y); else if (y === max) base[base.length - 1] = max; });
    stops = [];
    for (var k = 0; k < base.length; k++) {
      stops.push(base[k]);
      if (k + 1 < base.length) {
        var gap = base[k + 1] - base[k], n = Math.max(1, Math.ceil(gap / step - 0.1));
        for (var j = 1; j < n; j++) stops.push(Math.round(base[k] + gap * j / n));
      }
    }
  }
  function nearest() { var y = scrollY, b = 0; for (var i = 1; i < stops.length; i++) if (Math.abs(stops[i] - y) < Math.abs(stops[b] - y)) b = i; return b; }
  function to(y) {
    var from = scrollY, d = y - from, T = reduce ? 0 : (SMOOTH ? Math.min(1400, 820 + Math.abs(d) * 0.3) : Math.min(900, 520 + Math.abs(d) * 0.18)), t0 = null;
    if (Math.abs(d) < 2) return;
    cancelAnimationFrame(raf); anim = true; quiet = false;
    var prev = root.style.scrollBehavior; root.style.scrollBehavior = 'auto';
    function stepF(ts) {
      if (t0 === null) t0 = ts;
      var k = T ? Math.min(1, (ts - t0) / T) : 1, e = SMOOTH ? (1 - Math.cos(Math.PI * k)) / 2 * .35 + (k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2) * .65 : (k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
      scrollTo(0, from + d * e);
      if (k < 1) raf = requestAnimationFrame(stepF); else { anim = false; lastWheel = Date.now(); root.style.scrollBehavior = prev; }
    }
    raf = requestAnimationFrame(stepF);
  }
  function go(dir) {
    build(); var y = scrollY, t = null, i;
    if (dir > 0) { for (i = 0; i < stops.length; i++) if (stops[i] > y + 3) { t = stops[i]; break; } }
    else { for (i = stops.length - 1; i >= 0; i--) if (stops[i] < y - 3) { t = stops[i]; break; } }
    if (t !== null) to(t);
  }
  function innerScroll(el, dy) {
    for (; el && el !== document.body && el.nodeType === 1; el = el.parentNode) {
      var cs = getComputedStyle(el);
      if (/(auto|scroll)/.test(cs.overflowY) && el.scrollHeight > el.clientHeight + 2) {
        if (dy > 0 && el.scrollTop + el.clientHeight < el.scrollHeight - 1) return true;
        if (dy < 0 && el.scrollTop > 0) return true;
      }
    }
    return false;
  }
  addEventListener('wheel', function (e) {
    if (overlay() || e.ctrlKey || e.defaultPrevented) return;
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    if (innerScroll(e.target, e.deltaY)) return;
    e.preventDefault();
    var now = Date.now(), gap = now - lastWheel; lastWheel = now;
    if (anim) return;
    if (!quiet) { if (gap < 220) return; quiet = true; }
    if (gap > 220) acc = 0;
    acc += e.deltaMode === 1 ? e.deltaY * 33 : e.deltaMode === 2 ? e.deltaY * innerHeight : e.deltaY;
    if (Math.abs(acc) >= 24) { var dir = acc > 0 ? 1 : -1; acc = 0; go(dir); }
  }, { passive: false });
  var ty = null, tx = null, tmoved = false;
  addEventListener('touchstart', function (e) { if (e.touches.length !== 1) { ty = null; return; } ty = e.touches[0].clientY; tx = e.touches[0].clientX; tmoved = false; }, { passive: true });
  addEventListener('touchmove', function (e) {
    if (ty === null || overlay()) return;
    var dy = ty - e.touches[0].clientY, dx = tx - e.touches[0].clientX;
    if (Math.abs(dy) > Math.abs(dx) && !innerScroll(e.target, dy)) { e.preventDefault(); tmoved = true; }
  }, { passive: false });
  addEventListener('touchend', function (e) {
    if (ty === null || !tmoved || overlay()) { ty = null; return; }
    var dy = ty - e.changedTouches[0].clientY; ty = null;
    if (!anim && Math.abs(dy) > 40) go(dy > 0 ? 1 : -1);
  }, { passive: true });
  addEventListener('keydown', function (e) {
    if (e.defaultPrevented || overlay() || e.altKey || e.ctrlKey || e.metaKey) return;
    var t = e.target, tag = (t.tagName || '').toLowerCase();
    if (/input|textarea|select/.test(tag) || t.isContentEditable) return;
    if (t.closest && t.closest('[role=tablist],[role=slider],[role=listbox],[role=menu],[role=radiogroup],.car,.tablist')) return;
    var k = e.key, dir = 0, isBtn = /^(button|a|summary)$/.test(tag);
    if (k === 'PageDown' || k === 'ArrowDown' || (k === ' ' && !e.shiftKey && !isBtn)) dir = 1;
    else if (k === 'PageUp' || k === 'ArrowUp' || (k === ' ' && e.shiftKey && !isBtn)) dir = -1;
    else if (k === 'Home' || k === 'End') { e.preventDefault(); if (!anim) { build(); to(k === 'Home' ? 0 : stops[stops.length - 1]); } return; }
    if (!dir) return;
    e.preventDefault(); if (!anim) go(dir);
  });
  /* scrollbar: when a drag on the bar is released between pages, settle on the nearest screen */
  addEventListener('pointerdown', function (e) { if (e.clientX >= root.clientWidth) dragging = true; }, true);
  function settle() { if (anim || overlay()) return; build(); var n = stops[nearest()]; if (n !== undefined && Math.abs(n - scrollY) > 3) to(n); }
  addEventListener('pointerup', function () { if (dragging) { dragging = false; clearTimeout(snapT); snapT = setTimeout(settle, 120); } }, true);
  addEventListener('scroll', function () { if (!dragging) return; clearTimeout(snapT); }, { passive: true });
  /* anchor links inside the page glide instead of jumping */
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
    var a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a) return;
    var id = a.getAttribute('href').slice(1); if (!id) return;
    var el = document.getElementById(id); if (!el || !vis(el)) return;
    e.preventDefault();
    var off = el.hasAttribute('data-pf-offset') ? +el.getAttribute('data-pf-offset') : headerH();
    to(Math.max(0, Math.round(el.getBoundingClientRect().top + scrollY - off)));
    try { history.replaceState(null, '', '#' + id); } catch (er) {}
  });
  window.pfPaging = { go: go, to: to, build: build };
})();
