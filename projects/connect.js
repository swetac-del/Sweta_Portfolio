/* "Let's Connect" block added to the end of every project page: LinkedIn, Behance and Copy Contact Information.
   Usage, last thing in <body>:  <script src="connect.js"></script> */
(function () {
  var H = '"Helvetica Neue",Helvetica,Arial,sans-serif';
  var css = document.createElement('style');
  css.textContent =
    '.pc-sec{display:block!important;min-height:0!important;height:auto!important;margin:0!important;width:auto!important;opacity:1!important;transform:none!important;overflow:visible!important;scroll-snap-align:none;position:relative;z-index:5;box-sizing:border-box;padding:clamp(80px,12vh,140px) clamp(22px,8vw,150px) clamp(120px,16vh,170px);background:radial-gradient(60% 70% at 4% 0%,rgba(255,244,242,.9),transparent 70%),radial-gradient(60% 70% at 100% 100%,rgba(20,214,176,.16),transparent 70%),#e8edf1;color:#14243a;font-family:' + H + ';border-top:.75px solid rgba(20,36,58,.12)}' +
    '.pc-in{max-width:1240px;margin:0 auto;display:grid;grid-template-columns:minmax(0,1fr) minmax(240px,440px);gap:clamp(28px,5vw,80px);align-items:end}' +
    '.pc-k{margin:0 0 14px;font:400 13px/1 ' + H + ';letter-spacing:.02em;color:#5b6b80}' +
    '.pc-h{margin:0 0 14px;font:300 clamp(40px,5.6vw,84px)/1 ' + H + ';letter-spacing:-.045em;color:#14243a}' +
    '.pc-h em{font-style:normal;color:#e8505b}' +
    '.pc-p{margin:0;max-width:40ch;font:300 clamp(15px,1.2vw,18px)/1.55 ' + H + ';color:#4a5a6e}' +
    '.pc-b{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;box-sizing:border-box;min-height:50px;margin:0 0 10px;padding:0 18px;border:.75px solid rgba(20,36,58,.16);border-radius:10px;background:rgba(232,237,241,.72);color:#14243a;font:300 15px/1 ' + H + ';text-decoration:none;cursor:pointer;transition:background .3s,border-color .3s}' +
    '.pc-b:last-child{margin-bottom:0}' +
    '.pc-b i{font-style:normal;color:#e8505b;transition:transform .25s}' +
    '.pc-b:hover,.pc-b:focus-visible{background:linear-gradient(135deg,rgba(255,246,244,.95),rgba(214,250,240,.95) 55%,rgba(255,214,206,.95));border-color:rgba(20,36,58,.26);outline:none}' +
    '.pc-b:hover i{transform:translate(2px,-2px)}' +
    '.pc-b.done{border-color:rgba(20,214,176,.6)}' +
    '@media (max-width:800px){.pc-in{grid-template-columns:1fr;align-items:start}}';
  document.head.appendChild(css);
  var sec = document.createElement('div');
  sec.className = 'pc-sec';
  sec.setAttribute('role', 'region');
  sec.setAttribute('aria-labelledby', 'pc-h');
  sec.innerHTML =
    '<div class="pc-in"><div><p class="pc-k">Thank you for reading</p><h2 class="pc-h" id="pc-h"><em>Let’s</em> Connect</h2>' +
    '<p class="pc-p">If this project sparked a thought, a question or an idea, I’d love to hear from you.</p></div>' +
    '<div><a class="pc-b" href="https://www.linkedin.com/in/sweta-c" target="_blank" rel="noopener">LinkedIn <i aria-hidden="true">↗</i></a>' +
    '<a class="pc-b" href="https://www.behance.net/chy_sweta" target="_blank" rel="noopener">Behance <i aria-hidden="true">↗</i></a>' +
    '<button class="pc-b" type="button">Copy Contact Information <i aria-hidden="true">⧉</i></button></div></div>';
  document.body.appendChild(sec);
  var b = sec.querySelector('button'), txt = 'Sweta Chowdhury\nchy.sweta@outlook.com\n+91 93825 07977';
  function fallback() { var t = document.createElement('textarea'); t.value = txt; t.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(t); t.select(); var ok = false; try { ok = document.execCommand('copy'); } catch (e) {} t.remove(); return ok; }
  b.addEventListener('click', function () {
    var done = function (ok) {
      b.firstChild.nodeValue = ok ? 'Copied — Name, Email and Phone ' : 'chy.sweta@outlook.com ';
      b.querySelector('i').textContent = ok ? '✓' : ''; b.classList.add('done');
      clearTimeout(b._t); b._t = setTimeout(function () { b.firstChild.nodeValue = 'Copy Contact Information '; b.querySelector('i').textContent = '⧉'; b.classList.remove('done'); }, 2200);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(function () { done(true); }, function () { done(fallback()); });
    else done(fallback());
  });
})();
