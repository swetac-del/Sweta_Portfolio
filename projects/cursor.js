/* Site cursor: a coral point plus a lagging construction ring (circle with four tick marks, like the
   Fibonacci construction lines). Grows and tints over anything clickable, shows "Open" over project
   covers, presses in on click. Only on mouse/trackpad; touch keeps the normal behaviour. */
(()=>{
  if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const css=`
html.cc,html.cc *{cursor:none!important}
.cc-dot,.cc-ring{position:fixed;left:0;top:0;pointer-events:none;z-index:2147483646;opacity:0;transition:opacity .25s}
html.cc-on .cc-dot,html.cc-on .cc-ring{opacity:1}
.cc-dot{width:8px;height:8px;margin:-4px 0 0 -4px;border-radius:50%;background:#e8505b;box-shadow:0 0 0 2px rgba(255,255,255,.55);transition:opacity .25s,background .3s}
.cc-dot::after{content:"";position:absolute;inset:0;border-radius:50%;transition:transform .2s}
.cc-ring{width:22px;height:22px;margin:-11px 0 0 -11px}
.cc-ring i{position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle,rgba(249,114,121,.22),rgba(143,243,220,.16) 70%,transparent 72%);transition:transform .45s cubic-bezier(.2,.8,.2,1),background .35s}
.cc-ring b{position:absolute;inset:0;display:grid;place-items:center;font:400 10px/1 "Helvetica Neue",Helvetica,Arial,sans-serif;letter-spacing:.03em;color:#fff;opacity:0;transition:opacity .25s}
html.cc-link .cc-ring i{transform:scale(1.45);background:radial-gradient(circle,rgba(143,243,220,.45),rgba(246,184,185,.35) 70%,transparent 72%)}
html.cc-link .cc-dot{background:#14243a}
html.cc-open .cc-ring i{transform:scale(2.4);background:radial-gradient(circle,rgba(232,80,91,.92) 70%,transparent 72%)}
html.cc-open .cc-ring b{opacity:1}
html.cc-open .cc-dot{opacity:0}
html.cc-down .cc-ring i{transform:scale(.7)!important}
:root[data-theme="dark"] .cc-dot{background:#f97279;box-shadow:0 0 0 2px rgba(13,22,34,.5)}
html[data-theme="dark"].cc-link .cc-dot{background:#8ff3dc}`;
  const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  const dot=document.createElement('div'),ring=document.createElement('div');
  dot.className='cc-dot';ring.className='cc-ring';ring.innerHTML='<i></i><b>Open</b>';
  const add=()=>{document.body.append(dot,ring)};document.body?add():addEventListener('DOMContentLoaded',add);
  const H=document.documentElement;H.classList.add('cc');
  let x=-100,y=-100,rx=-100,ry=-100,raf=0;
  const CLICK='a,button,[role="button"],label,select,summary,input,textarea,.pr,.mb-s,.pill,.card,.ex,.cn-b';
  const OPEN='.cv,.h3a';
  const tick=()=>{const k=reduce?1:.28;rx+=(x-rx)*k;ry+=(y-ry)*k;
    dot.style.transform=`translate(${x}px,${y}px)`;ring.style.transform=`translate(${rx.toFixed(1)}px,${ry.toFixed(1)}px)`;
    raf=Math.abs(x-rx)+Math.abs(y-ry)>.3?requestAnimationFrame(tick):0};
  addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'&&e.pointerType!=='pen')return;x=e.clientX;y=e.clientY;
    if(!H.classList.contains('cc-on')){rx=x;ry=y;H.classList.add('cc-on')}
    const t=e.target instanceof Element?e.target:null,op=t&&t.closest(OPEN),ln=!op&&t&&t.closest(CLICK);
    H.classList.toggle('cc-open',!!op);H.classList.toggle('cc-link',!!ln);
    if(!raf)raf=requestAnimationFrame(tick)},{passive:true});
  document.addEventListener('mouseleave',()=>H.classList.remove('cc-on'));
  document.addEventListener('mouseout',e=>{if(!e.relatedTarget||e.relatedTarget.tagName==='IFRAME')H.classList.remove('cc-on')});
  addEventListener('blur',()=>H.classList.remove('cc-on'));
  addEventListener('pointerdown',()=>H.classList.add('cc-down'));
  addEventListener('pointerup',()=>H.classList.remove('cc-down'));
})();
