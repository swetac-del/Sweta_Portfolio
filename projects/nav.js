/* Portfolio navigation shown on every project page: Back (bottom-left) and Next project (bottom-right).
   Usage, last thing in a project's <body>:
   <script src="nav.js" data-back="../index.html#work" data-next="next-project.html" data-next-title="Project title"></script>
   Leave data-next empty while there is no next project yet.
   data-prev / data-prev-title add a Previous project button beside Next; data-back-label renames Back (e.g. Home); data-next-label turns Next into a labelled link that opens in a new tab.
   Add data-mode to show the light / dark switch beside Back (pages with their own dark design).
   Buttons share the site's tab style: soft paper fill, hairline border, Helvetica, blush-to-mint hover,
   and the same in dark mode with the dark palette. */
(function () {
  var me = document.currentScript, d = me ? me.dataset : {};
  var back = d.back || '../index.html#work', next = d.next || '', nt = d.nextTitle || '', prev = d.prev || '', pt = d.prevTitle || '', backLabel = d.backLabel || 'Back';
  var withMode = me && me.hasAttribute('data-mode') && !document.getElementById('themeBtn');
  var H = '"Helvetica Neue",Helvetica,Arial,sans-serif';
  var css = document.createElement('style');
  css.textContent =
    '.pf-nav{position:fixed;left:0;right:0;bottom:max(18px,env(safe-area-inset-bottom,0px));z-index:120;display:flex;justify-content:space-between;align-items:center;padding:0 clamp(16px,3vw,40px);pointer-events:none;opacity:0;transform:translateY(14px);transition:opacity .5s ease,transform .5s cubic-bezier(.2,.8,.2,1)}' +
    '.pf-nav.on{opacity:1;transform:none}' +
    '.pf-l,.pf-r{display:flex;gap:10px;align-items:center}' +
    '.pf-b{pointer-events:auto;display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:44px;padding:0 20px;margin:0;border:.75px solid rgba(20,36,58,.16);border-radius:10px;background:rgba(232,237,241,.72);color:#14243a;text-decoration:none;font:400 14px/1 ' + H + ';letter-spacing:-.005em;text-transform:none;box-shadow:0 10px 26px -18px rgba(13,15,20,.4);cursor:pointer;-webkit-appearance:none;appearance:none;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);transition:background .3s,color .3s,border-color .3s}' +
    '.pf-b:hover,.pf-b:focus-visible{background:linear-gradient(135deg,rgba(255,246,244,.95),rgba(214,250,240,.95) 55%,rgba(255,214,206,.95));border-color:rgba(20,36,58,.26);color:#14243a;outline:none}' +
    '.pf-b .ar{font-size:15px;letter-spacing:0;transition:transform .25s}' +
    '.pf-b.bk:hover .ar,.pf-b.pv:hover .ar{transform:translateX(-3px)}.pf-b.nx:hover .ar{transform:translateX(3px)}' +
    '.pf-b small{font-size:12.5px;font-weight:300;letter-spacing:-.005em;opacity:.7;text-transform:none}' +
    '.pf-b.md{width:44px;padding:0}.pf-b.md svg{width:18px;height:18px;display:block}' +
    '.pf-b.md .mn{display:none}[data-theme=dark] .pf-b.md .sn{display:none}[data-theme=dark] .pf-b.md .mn{display:block}' +
    '.pf-b[aria-disabled=true]{cursor:default;color:#8b91a0;border-color:rgba(20,36,58,.12)}' +
    '.pf-b[aria-disabled=true]:hover{background:rgba(232,237,241,.72);color:#8b91a0;border-color:rgba(20,36,58,.12)}' +
    '[data-theme=dark] .pf-b{background:rgba(13,22,34,.72);color:#e4edf4;border-color:rgba(228,237,244,.18);box-shadow:0 10px 26px -18px rgba(0,0,0,.7)}' +
    '[data-theme=dark] .pf-b:hover,[data-theme=dark] .pf-b:focus-visible{background:linear-gradient(135deg,rgba(30,40,56,.94),rgba(14,60,56,.94) 55%,rgba(70,32,36,.94));border-color:rgba(228,237,244,.3);color:#e4edf4}' +
    '[data-theme=dark] .pf-b[aria-disabled=true],[data-theme=dark] .pf-b[aria-disabled=true]:hover{background:rgba(13,22,34,.72);color:#6b7686;border-color:rgba(228,237,244,.12)}' +
    '@media (max-width:520px){.pf-b{padding:0 14px}.pf-b.md{padding:0}.pf-b small,.pf-b .wd{display:none}.pf-l,.pf-r{gap:6px}}' +
    '@media (prefers-reduced-motion:reduce){.pf-nav,.pf-b,.pf-b .ar{transition:none}}';
  document.head.appendChild(css);
  var nav = document.createElement('nav');
  nav.className = 'pf-nav';
  nav.setAttribute('aria-label', 'Portfolio');
  var left = document.createElement('div');
  left.className = 'pf-l';
  var a = document.createElement('a');
  a.className = 'pf-b bk'; a.href = back;
  a.innerHTML = '<span class="ar" aria-hidden="true">←</span>'; a.appendChild(document.createTextNode(backLabel));
  left.appendChild(a);
  if (withMode) {
    var m = document.createElement('button');
    m.type = 'button'; m.className = 'pf-b md';
    m.innerHTML = '<svg class="sn" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>' +
                  '<svg class="mn" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" aria-hidden="true"><path d="M19.5 14.6A8 8 0 0 1 9.4 4.5a8 8 0 1 0 10.1 10.1z"/></svg>';
    var lab = function () { var dk = document.documentElement.getAttribute('data-theme') === 'dark'; m.setAttribute('aria-pressed', dk ? 'true' : 'false'); m.title = dk ? 'Light mode' : 'Dark mode'; m.setAttribute('aria-label', m.title); };
    lab();
    m.addEventListener('click', function () {
      var dk = document.documentElement.getAttribute('data-theme') === 'dark';
      if (window.SwetaTheme) SwetaTheme.set(dk ? 'light' : 'dark'); else document.documentElement.setAttribute('data-theme', dk ? 'light' : 'dark');
      lab();
    });
    left.appendChild(m);
  }
  var right = document.createElement('div');
  right.className = 'pf-r';
  if (prev) {
    var pv = document.createElement('a');
    pv.className = 'pf-b pv'; pv.href = prev;
    pv.innerHTML = '<span class="ar" aria-hidden="true">←</span><span>Previous<span class="wd">&nbsp;project</span></span>' + (pt ? ' <small></small>' : '');
    if (pt) pv.querySelector('small').textContent = pt;
    right.appendChild(pv);
  }
  var n = document.createElement('a');
  n.className = 'pf-b nx';
  if (next && d.nextLabel) { n.href = next; n.target = '_blank'; n.rel = 'noopener'; n.innerHTML = '<span></span><span class="ar" aria-hidden="true">↗</span>'; n.firstChild.textContent = d.nextLabel; }
  else if (next) { n.href = next; n.innerHTML = '<span>Next<span class="wd">&nbsp;project</span></span>' + (nt ? ' <small></small>' : '') + '<span class="ar" aria-hidden="true">→</span>'; if (nt) n.querySelector('small').textContent = nt; }
  else { n.setAttribute('aria-disabled', 'true'); n.setAttribute('role', 'link'); n.innerHTML = 'Next project <small>coming soon</small>'; }
  right.appendChild(n);
  nav.appendChild(left); nav.appendChild(right);
  document.body.appendChild(nav);
  setTimeout(function () { nav.classList.add('on'); }, 500);
})();
