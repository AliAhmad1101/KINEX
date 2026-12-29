/*! KINEX.js v1.1.1 | MIT | Drop-in UI components for any website */
/*

    <script src="https://cdn.jsdelivr.net/gh/KINEX-js/kinex.js-components@main/kinex.js"></script>
    <div data-kinex="tilt-card">Your content</div>

  Cards:       flip-card (put <div data-front> and <div data-back> inside), tilt-card, holo-card,
               develop-card, stamp-card, peel-card
  Buttons:     shimmer-btn, magnetic-btn, ripple-btn, neon-btn, confetti-btn, progress-btn,
               keycap-btn, hold-btn, sticker-btn
  Text:        liquid-text, press-text, print-text, flap-text, scramble-text, wave-text
  Navigation:  dock-nav, slide-nav, scroll-nav
  Forms:       float-field, otp-field, morph-check
  Loaders:     arc-loader, dots-loader, skeleton-loader, ripple-loader

  Style any component with CSS variables, e.g. style="--kx-bg:#222;--kx-radius:12px".
  The full markup for every component is in the KINEX docs / Components folder.
*/
(() => {
  'use strict';
  const kxVar=(b,k)=>getComputedStyle(b).getPropertyValue(k).trim();
  const kxTrack=b=>b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--mx',e.clientX-r.left+'px');b.style.setProperty('--my',e.clientY-r.top+'px')});

  document.head.prepend(Object.assign(document.createElement('style'), { id: 'kx-css', textContent: `
.kx-card{--kx-w:200px;--kx-radius:20px;--kx-front-bg:linear-gradient(160deg,#ff8a5b,#e83e8c);--kx-front-fg:#fff;--kx-back-bg:#fffaf5;--kx-back-fg:#1c1c24;display:inline-block;width:var(--kx-w);aspect-ratio:5/7;perspective:1200px;cursor:pointer;outline:none;transition:transform .35s cubic-bezier(.2,.9,.3,1)}
.kx-card:hover{transform:scale(1.06)}
.kx-card:focus-visible{outline:3px solid #4f8cff;outline-offset:6px;border-radius:var(--kx-radius)}
.kx-inner{position:relative;width:100%;height:100%;transform-style:preserve-3d;transition:transform .8s cubic-bezier(.4,.2,.2,1)}
.kx-flipped .kx-inner{transform:rotateY(180deg)}
.kx-face{position:absolute;inset:0;border-radius:var(--kx-radius);overflow:hidden;backface-visibility:hidden;-webkit-backface-visibility:hidden;box-shadow:0 14px 34px rgba(0,0,0,.18);transition:box-shadow .35s}
.kx-card:hover .kx-face{box-shadow:0 26px 54px rgba(0,0,0,.28)}
.kx-front{background:var(--kx-front-bg);color:var(--kx-front-fg)}
.kx-front::before{content:'';position:absolute;inset:0;background:radial-gradient(circle at 85% 12%,rgba(255,255,255,.28),transparent 45%)}
.kx-back{background:var(--kx-back-bg);color:var(--kx-back-fg);transform:rotateY(180deg)}
.kx-face{display:flex;flex-direction:column;box-sizing:border-box;padding:1.6rem;text-align:left;font-family:inherit}
.kx-tilt{--kx-w:300px;--kx-radius:20px;--kx-bg:#1b1b24;--kx-fg:#fff;--kx-tilt:14;--kx-glare:rgba(255,255,255,.35);position:relative;display:inline-block;vertical-align:top;box-sizing:border-box;width:var(--kx-w);aspect-ratio:5/7;padding:1.6rem;border-radius:var(--kx-radius);background:var(--kx-bg);color:var(--kx-fg);font-family:inherit;box-shadow:0 14px 34px rgba(0,0,0,.25);transform-style:preserve-3d;transform:perspective(900px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg)) scale(var(--s,1));transition:transform .5s cubic-bezier(.2,.9,.3,1),box-shadow .4s}
.kx-tilt.kx-on{transition:transform .08s linear,box-shadow .4s;box-shadow:0 30px 60px rgba(0,0,0,.4)}
.kx-tilt>*{transform:translateZ(30px)}
.kx-tilt::after{content:'';position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:0;transition:opacity .4s;background:radial-gradient(circle at var(--gx,50%) var(--gy,50%),var(--kx-glare),transparent 55%)}
.kx-tilt.kx-on::after{opacity:1}
@media(prefers-reduced-motion:reduce){.kx-tilt{transition:none!important}}
.kx-holo{--kx-w:300px;--kx-radius:20px;--kx-bg:#12121a;--kx-fg:#fff;position:relative;display:inline-block;vertical-align:top;box-sizing:border-box;width:var(--kx-w);aspect-ratio:5/7;padding:1.6rem;border-radius:var(--kx-radius);background:var(--kx-bg);color:var(--kx-fg);font-family:inherit;overflow:hidden;isolation:isolate;box-shadow:0 14px 34px rgba(0,0,0,.3);transition:transform .4s cubic-bezier(.2,.9,.3,1),box-shadow .4s}
.kx-holo:hover{transform:translateY(-8px);box-shadow:0 28px 50px rgba(0,0,0,.45)}
.kx-holo::before,.kx-holo::after{content:'';position:absolute;inset:0;z-index:-1;pointer-events:none;mix-blend-mode:screen}
.kx-holo::before{background:linear-gradient(115deg,transparent 25%,#ff00aa77 38%,#00e5ff77 50%,#ffe60077 62%,transparent 75%) var(--hx,0%) 0/260% 100% no-repeat;animation:kx-shine 3.5s ease-in-out infinite alternate}
.kx-holo.kx-on::before{animation:none}
.kx-holo::after{opacity:0;transition:opacity .4s;background:radial-gradient(circle at var(--gx,50%) var(--gy,50%),rgba(255,255,255,.25),transparent 50%)}
.kx-holo.kx-on::after{opacity:1}
@keyframes kx-shine{from{background-position:0 0}to{background-position:100% 0}}
@media(prefers-reduced-motion:reduce){.kx-holo::before{animation:none}}
.kx-b{--kx-fg:#fff;--kx-radius:999px;--kx-size:1rem;display:inline-flex;align-items:center;justify-content:center;gap:.5rem;position:relative;overflow:hidden;isolation:isolate;padding:.85em 2em;border:0;border-radius:var(--kx-radius);color:var(--kx-fg);font-family:inherit;font-weight:700;font-size:var(--kx-size);line-height:1.2;white-space:nowrap;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .25s cubic-bezier(.2,.9,.3,1),box-shadow .3s,filter .3s}
.kx-b:focus-visible{outline:3px solid currentColor;outline-offset:3px}
.kx-b:disabled{opacity:.5;cursor:not-allowed}
@media(prefers-reduced-motion:reduce){.kx-b,.kx-b *{animation:none!important;transition-duration:.01s!important}}
.kx-b-shimmer{--kx-c1:#7c3aed;--kx-c2:#db2777;--kx-speed:2.4s;background:linear-gradient(135deg,var(--kx-c1),var(--kx-c2));box-shadow:0 6px 22px color-mix(in srgb,var(--kx-c1) 45%,transparent)}
.kx-b-shimmer::before,.kx-b-shimmer::after{content:'';position:absolute;inset:0;z-index:-1;pointer-events:none}
.kx-b-shimmer::before{background:linear-gradient(100deg,transparent 30%,rgba(255,255,255,.45) 50%,transparent 70%) -150% 0/60% 100% no-repeat;animation:kx-shim var(--kx-speed) linear infinite}
.kx-b-shimmer::after{opacity:0;transition:opacity .3s;background:radial-gradient(circle 70px at var(--mx,50%) var(--my,50%),rgba(255,255,255,.35),transparent)}
.kx-b-shimmer:hover{transform:translateY(-3px);box-shadow:0 12px 30px color-mix(in srgb,var(--kx-c1) 60%,transparent)}
.kx-b-shimmer:hover::after{opacity:1}
.kx-b-shimmer:active{transform:scale(.97)}
@keyframes kx-shim{to{background-position:250% 0}}
.kx-b-magnetic{--kx-bg:#fafafa;--kx-fg:#111;--kx-depth:6px;--kx-pull:.35;--kx-radius:14px;background:var(--kx-bg);transform:translate(var(--tx,0px),var(--ty,0px));box-shadow:0 var(--kx-depth) 0 color-mix(in srgb,var(--kx-bg) 50%,#000),0 calc(var(--kx-depth)*2.5) 24px rgba(0,0,0,.3);transition:transform .2s cubic-bezier(.2,.9,.3,1),box-shadow .15s}
.kx-b-magnetic:hover{filter:brightness(1.06)}
.kx-b-magnetic:active{transform:translate(var(--tx,0px),calc(var(--ty,0px) + var(--kx-depth)));box-shadow:0 0 0 color-mix(in srgb,var(--kx-bg) 50%,#000),0 2px 8px rgba(0,0,0,.3)}
.kx-b-ripple{--kx-bg:#e11d48;--kx-ripple:#ffffff;--kx-radius:14px;background:var(--kx-bg);box-shadow:0 6px 20px color-mix(in srgb,var(--kx-bg) 40%,transparent)}
.kx-b-ripple:hover{transform:translateY(-2px);box-shadow:0 12px 28px color-mix(in srgb,var(--kx-bg) 55%,transparent)}
.kx-b-ripple:active{transform:scale(.97)}
.kx-rip{position:absolute;z-index:-1;border-radius:50%;pointer-events:none;background:var(--kx-ripple);transform:translate(-50%,-50%) scale(0);animation:kx-rip .7s ease-out forwards}
@keyframes kx-rip{from{opacity:.55}to{opacity:0;transform:translate(-50%,-50%) scale(1)}}
.kx-b-neon{--kx-neon:#22d3ee;--kx-glow:28px;background:transparent;color:var(--kx-neon);box-shadow:inset 0 0 0 2px var(--kx-neon);transition:transform .25s cubic-bezier(.2,.9,.3,1),box-shadow .3s}
.kx-b-neon::before{content:'';position:absolute;inset:0;z-index:-1;opacity:0;transition:opacity .3s;background:radial-gradient(circle 90px at var(--mx,50%) var(--my,50%),color-mix(in srgb,var(--kx-neon) 45%,transparent),transparent 70%)}
.kx-b-neon:hover{transform:scale(1.04);box-shadow:inset 0 0 0 2px var(--kx-neon),inset 0 0 calc(var(--kx-glow)/2) color-mix(in srgb,var(--kx-neon) 35%,transparent),0 0 var(--kx-glow) color-mix(in srgb,var(--kx-neon) 65%,transparent)}
.kx-b-neon:hover::before{opacity:1}
.kx-b-neon:active{transform:scale(.97)}
.kx-ping{animation:kx-ping .6s ease-out}
@keyframes kx-ping{from{outline:2px solid var(--kx-neon);outline-offset:0}to{outline:2px solid transparent;outline-offset:18px}}
.kx-b-confetti{--kx-bg:#f59e0b;--kx-fg:#1f1300;--kx-p1:#ef4444;--kx-p2:#3b82f6;--kx-count:22;--kx-radius:14px;overflow:visible;background:var(--kx-bg);box-shadow:0 6px 0 color-mix(in srgb,var(--kx-bg) 55%,#000)}
.kx-b-confetti:hover{transform:translateY(-3px) rotate(-1.5deg)}
.kx-b-confetti:active{transform:translateY(5px);box-shadow:0 1px 0 color-mix(in srgb,var(--kx-bg) 55%,#000)}
.kx-cf{position:absolute;z-index:5;width:7px;height:11px;border-radius:2px;pointer-events:none}
.kx-b-progress{--kx-bg:#2563eb;--kx-fill:#60a5fa;--kx-time:1.6s;--kx-radius:14px;background:var(--kx-bg);box-shadow:0 6px 20px color-mix(in srgb,var(--kx-bg) 40%,transparent)}
.kx-b-progress::before{content:'';position:absolute;inset:0;z-index:-1;background:var(--kx-fill);transform:scaleX(0);transform-origin:left}
.kx-b-progress.kx-run::before{transform:none;transition:transform var(--kx-time) cubic-bezier(.4,0,.2,1)}
.kx-b-progress.kx-done::before{background:#22c55e}
.kx-b-progress:hover{transform:translateY(-2px)}
.kx-b-progress.kx-run{pointer-events:none}

/* ───────────── library components (cards, buttons, text) ───────────── */

.kx-dev{--kx-w:300px;--kx-paper:#f7f3ea;--kx-ink:#2b2620;--kx-time:.9s;position:relative;display:inline-block;vertical-align:top;box-sizing:border-box;width:var(--kx-w);padding:.9rem .9rem 3.2rem;border-radius:5px;background:var(--kx-paper);color:var(--kx-ink);font-family:inherit;box-shadow:0 4px 8px #0002,0 22px 44px #0005;transform:rotate(-2deg);transition:transform .5s cubic-bezier(.2,.9,.3,1),box-shadow .5s;outline:none}
.kx-dev:hover,.kx-dev:focus-visible{transform:rotate(-.4deg) translateY(-7px);box-shadow:0 8px 14px #0002,0 34px 62px #0006}
.kx-dev-win{position:relative;aspect-ratio:1/1;border-radius:2px;overflow:hidden;background:linear-gradient(168deg,#93c5fd,#c084fc 42%,#fdba74 78%,#fca5a5);filter:saturate(.08) brightness(1.4) contrast(.72);transition:filter var(--kx-time) ease,transform var(--kx-time) ease}
.kx-dev:hover .kx-dev-win,.kx-dev:focus-visible .kx-dev-win{filter:none;transform:scale(1.015)}
.kx-dev-win::after{content:'';position:absolute;inset:0;pointer-events:none;opacity:.85;mix-blend-mode:overlay;background:radial-gradient(circle at 28% 18%,#fff8 0 38%,transparent 62%),repeating-linear-gradient(118deg,#0000 0 3px,#0002 3px 4px)}
.kx-dev-cap{margin:.85rem .15rem 0;font:italic 400 .95rem/1.4 Georgia,'Times New Roman',serif;letter-spacing:.01em;color:color-mix(in srgb,var(--kx-ink) 45%,transparent);transition:color var(--kx-time) ease}
.kx-dev:hover .kx-dev-cap,.kx-dev:focus-visible .kx-dev-cap{color:var(--kx-ink)}
@media(prefers-reduced-motion:reduce){.kx-dev,.kx-dev-win,.kx-dev-cap{transition:none}}

.kx-stamp{--kx-w:260px;--kx-paper:#fffdf4;--kx-ink:#243a52;--kx-perf:18px;--kx-hole:5.5px;position:relative;display:inline-block;vertical-align:top;box-sizing:border-box;width:var(--kx-w);aspect-ratio:5/7;padding:1.3rem;background:var(--kx-paper);color:var(--kx-ink);font-family:inherit;transform:rotate(-3deg);transition:transform .45s cubic-bezier(.2,.9,.3,1);outline:none;
-webkit-mask:radial-gradient(circle var(--kx-hole) at 50% 0,#0000 96%,#000) 50% 0/var(--kx-perf) 100% repeat-x,radial-gradient(circle var(--kx-hole) at 50% 100%,#0000 96%,#000) 50% 100%/var(--kx-perf) 100% repeat-x,radial-gradient(circle var(--kx-hole) at 0 50%,#0000 96%,#000) 0 50%/100% var(--kx-perf) repeat-y,radial-gradient(circle var(--kx-hole) at 100% 50%,#0000 96%,#000) 100% 50%/100% var(--kx-perf) repeat-y;
-webkit-mask-composite:source-in;
mask:radial-gradient(circle var(--kx-hole) at 50% 0,#0000 96%,#000) 50% 0/var(--kx-perf) 100% repeat-x,radial-gradient(circle var(--kx-hole) at 50% 100%,#0000 96%,#000) 50% 100%/var(--kx-perf) 100% repeat-x,radial-gradient(circle var(--kx-hole) at 0 50%,#0000 96%,#000) 0 50%/100% var(--kx-perf) repeat-y,radial-gradient(circle var(--kx-hole) at 100% 50%,#0000 96%,#000) 100% 50%/100% var(--kx-perf) repeat-y;
mask-composite:intersect}
.kx-stamp:hover,.kx-stamp:focus-visible{transform:rotate(-.8deg) translateY(-6px)}
.kx-stamp-i{position:absolute;inset:.7rem;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.55rem;border:1px dashed color-mix(in srgb,var(--kx-ink) 40%,transparent)}
.kx-stamp-v{font-weight:800;font-size:1.35rem;line-height:1;letter-spacing:.16em;text-indent:.16em}
.kx-stamp-n{font-weight:700;font-size:.75rem;letter-spacing:.1em;padding:.12em .55em;border:1.5px solid currentColor}
.kx-stamp::before,.kx-stamp::after{content:'';position:absolute;border-radius:50%;pointer-events:none;opacity:0;mix-blend-mode:multiply;transform:rotate(-16deg) scale(1.4);transition:opacity .4s,transform .5s cubic-bezier(.2,1.5,.35,1)}
.kx-stamp::before{right:11%;bottom:18%;width:32%;aspect-ratio:1;border:1px dashed currentColor}
.kx-stamp::after{right:6%;bottom:13%;width:42%;aspect-ratio:1;border:2px solid currentColor;transition-delay:.05s}
.kx-stamp:hover::before,.kx-stamp:hover::after,.kx-stamp:focus-visible::before,.kx-stamp:focus-visible::after{opacity:.55;transform:rotate(-16deg) scale(1)}
@media(prefers-reduced-motion:reduce){.kx-stamp,.kx-stamp::before,.kx-stamp::after{transition:none}}

.kx-peel{--kx-w:300px;--kx-bg:#141821;--kx-under:#f97316;--kx-fg:#fff;--kx-radius:18px;--kx-peel:70px;--kx-fold:62deg;position:relative;display:inline-block;vertical-align:top;box-sizing:border-box;width:var(--kx-w);aspect-ratio:5/7;padding:1.6rem;border-radius:var(--kx-radius);background:var(--kx-bg);color:var(--kx-fg);font-family:inherit;overflow:hidden;isolation:isolate;perspective:700px;box-shadow:0 18px 40px #0006;transition:transform .45s cubic-bezier(.2,.9,.3,1),box-shadow .45s;outline:none}
.kx-peel:hover,.kx-peel:focus-visible{transform:translateY(-7px);box-shadow:0 30px 62px #0007}
.kx-peel::before,.kx-peel::after{content:'';position:absolute;right:0;bottom:0;width:calc(var(--kx-peel)*2);height:calc(var(--kx-peel)*2);clip-path:polygon(100% 0,100% 100%,0 100%)}
.kx-peel::before{background:var(--kx-under);z-index:-1}
.kx-peel::after{background:linear-gradient(315deg,color-mix(in srgb,var(--kx-bg) 72%,#fff),var(--kx-bg) 62%);transform-origin:100% 100%;filter:drop-shadow(-4px -4px 8px #0006);transition:transform .55s cubic-bezier(.3,1.2,.4,1)}
.kx-peel:hover::after,.kx-peel:focus-visible::after{transform:rotate3d(1,-1,0,var(--kx-fold))}
@media(prefers-reduced-motion:reduce){.kx-peel,.kx-peel::after{transition:none}}

/* kinex.js: paste this css */
.kx-b-keycap{--kx-bg:#e8edf4;--kx-fg:#1c2430;--kx-lip:#b9c4d4;--kx-depth:7px;--kx-radius:12px;background:linear-gradient(180deg,#fff 0%,var(--kx-bg) 72%);color:var(--kx-fg);letter-spacing:.03em;box-shadow:0 var(--kx-depth) 0 var(--kx-lip),0 calc(var(--kx-depth) + 3px) 14px #0008,inset 0 1px 0 #fff;transition:transform .07s linear,box-shadow .07s linear,filter .2s}
.kx-b-keycap:hover{filter:brightness(1.03)}
.kx-b-keycap:active{transform:translateY(var(--kx-depth));box-shadow:0 0 0 var(--kx-lip),0 2px 6px #0009,inset 0 1px 0 #fff}

/* kinex.js: paste this css */
.kx-b-hold{--kx-bg:#1f2937;--kx-fill:#22c55e;--kx-time:1.2s;--kx-radius:999px;background:var(--kx-bg);touch-action:none;user-select:none;-webkit-user-select:none;transition:color .25s,box-shadow .3s}
.kx-b-hold::before{content:'';position:absolute;inset:0;z-index:-1;background:var(--kx-fill);transform:scaleX(0);transform-origin:left;transition:transform .16s ease-out}
.kx-b-hold.kx-holding::before{transform:scaleX(1);transition:transform var(--kx-time) linear}
.kx-b-hold.kx-held::before{transform:scaleX(1);transition:none}
.kx-b-hold.kx-held{color:#04120a;box-shadow:0 0 0 3px color-mix(in srgb,var(--kx-fill) 40%,transparent)}
.kx-b-hold:hover{filter:brightness(1.08)}

/* kinex.js: paste this css */
.kx-b-sticker{--kx-bg:#fde047;--kx-fg:#181410;--kx-radius:10px;overflow:visible;background:var(--kx-bg);color:var(--kx-fg);border:3px solid var(--kx-fg);box-shadow:5px 5px 0 var(--kx-fg);transform:rotate(-2deg);transition:transform .22s cubic-bezier(.2,1.5,.35,1),box-shadow .22s}
.kx-b-sticker::before{content:'';position:absolute;inset:-11px;border:2px dashed color-mix(in srgb,var(--kx-fg) 38%,transparent);border-radius:calc(var(--kx-radius) + 9px);pointer-events:none}
.kx-b-sticker:hover{transform:rotate(1.5deg) translate(-2px,-3px);box-shadow:8px 9px 0 var(--kx-fg)}
.kx-b-sticker:active{transform:rotate(0) translate(4px,5px);box-shadow:1px 1px 0 var(--kx-fg)}

.kx-tx-liquid{--kx-size:2.4rem;--kx-line:#f5f5f7;--kx-fill:#30d158;--kx-speed:.72s;display:inline-block;font-family:inherit;font-weight:800;font-size:var(--kx-size);line-height:1.15;letter-spacing:-.02em;color:transparent;-webkit-text-stroke:1.5px var(--kx-line);background:linear-gradient(var(--kx-fill),var(--kx-fill)) no-repeat 0 100%/100% 0;-webkit-background-clip:text;background-clip:text;transition:background-size var(--kx-speed) cubic-bezier(.2,.9,.3,1);cursor:default;outline:none}
.kx-tx-liquid:hover,.kx-tx-liquid:focus-visible{background-size:100% 100%}
@media(prefers-reduced-motion:reduce){.kx-tx-liquid{transition:none}}

.kx-tx-press{--kx-size:2.4rem;--kx-fg:#87878f;--kx-hi:#ffffff26;--kx-lo:#000000b3;display:inline-block;font-family:inherit;font-weight:800;font-size:var(--kx-size);line-height:1.15;letter-spacing:.03em;color:var(--kx-fg);text-shadow:0 1px 0 var(--kx-hi),0 -1px 1px var(--kx-lo),0 0 0 #0000;transition:color .35s,text-shadow .35s}
.kx-tx-press:hover,.kx-tx-press:focus-visible{color:#f5f5f7;text-shadow:0 1px 0 #ffffff66,0 6px 14px #000c,0 -1px 0 #000000d9}
@media(prefers-reduced-motion:reduce){.kx-tx-press{transition:none}}

.kx-tx-print{--kx-size:2.4rem;--kx-fg:#f5f5f7;--kx-ink-a:#ff2d55;--kx-ink-b:#00d1ff;display:inline-block;font-family:inherit;font-weight:800;font-size:var(--kx-size);line-height:1.15;letter-spacing:-.01em;color:var(--kx-fg);text-shadow:-3px -2px 0 var(--kx-ink-a),3px 2px 0 var(--kx-ink-b);transition:text-shadow .3s cubic-bezier(.2,.9,.3,1);cursor:default;outline:none}
.kx-tx-print:hover,.kx-tx-print:focus-visible{text-shadow:-9px -5px 0 var(--kx-ink-a),9px 5px 0 var(--kx-ink-b)}
@media(prefers-reduced-motion:reduce){.kx-tx-print{transition:none}}

.kx-tx-flap{--kx-size:2.1rem;--kx-fg:#f5f5f7;--kx-cell:#ffffff10;display:inline-flex;gap:.08em;white-space:pre;font-family:inherit;font-weight:800;font-size:var(--kx-size);line-height:1;color:var(--kx-fg);perspective:600px;cursor:default;outline:none}
.kx-flap{display:inline-block;padding:.1em .14em;border-radius:5px;background:var(--kx-cell);box-shadow:inset 0 1px 0 #ffffff1a,inset 0 -1px 0 #000000a6;transform-origin:50% 50%;transition:transform .16s ease-in,background .16s}
.kx-flap.kx-flip{transform:rotateX(-88deg);background:#ffffff05}
@media(prefers-reduced-motion:reduce){.kx-flap{transition:none}}

.kx-tx-scramble{--kx-size:1.7rem;--kx-fg:#30d158;--kx-cursor:#30d158;display:inline-block;white-space:pre;font-family:ui-monospace,SFMono-Regular,Consolas,monospace;font-weight:700;font-size:var(--kx-size);line-height:1.3;letter-spacing:.06em;color:var(--kx-fg);cursor:default;outline:none}
.kx-tx-scramble::after{content:'';display:inline-block;width:.5em;height:1em;margin-left:.14em;vertical-align:-.14em;background:var(--kx-cursor);animation:kx-caret 1.05s steps(1) infinite}
@keyframes kx-caret{50%{opacity:0}}

.kx-tx-wave{--kx-size:2.4rem;--kx-fg:#f5f5f7;--kx-lift:-.42em;display:inline-block;white-space:pre;font-family:inherit;font-weight:800;font-size:var(--kx-size);line-height:1.2;color:var(--kx-fg);cursor:default;outline:none}
.kx-wv{display:inline-block;animation:kx-wave .62s cubic-bezier(.36,.07,.19,.97) both}
@keyframes kx-wave{0%,100%{transform:none}45%{transform:translateY(var(--kx-lift)) rotate(-7deg)}}
@media(prefers-reduced-motion:reduce){.kx-wv{animation:none}}


/* ───────────── navigation ───────────── */
.kx-dock{--kx-bg:#121218cc;--kx-fg:#f2f2f6;--kx-accent:#30d158;--kx-size:52px;--kx-radius:24px;display:inline-flex;align-items:flex-end;gap:.5rem;padding:.6rem .7rem;border-radius:var(--kx-radius);background:var(--kx-bg);border:1px solid #ffffff1f;box-shadow:0 20px 44px #00000080,inset 0 1px 0 #ffffff26;backdrop-filter:blur(16px) saturate(140%);-webkit-backdrop-filter:blur(16px) saturate(140%);font-family:inherit}
.kx-dock a{--kx-sc:1;--kx-lift:0px;position:relative;display:grid;place-items:center;width:var(--kx-size);height:var(--kx-size);border-radius:calc(var(--kx-size)*.3);color:var(--kx-fg);background:#ffffff0e;border:1px solid #ffffff14;text-decoration:none;transform-origin:50% 100%;transform:translateY(var(--kx-lift)) scale(var(--kx-sc));transition:transform .28s cubic-bezier(.2,1.5,.35,1),background .25s,color .25s,border-color .25s;outline:none}
.kx-dock a svg{width:46%;height:46%;pointer-events:none}
.kx-dock a::after{content:attr(aria-label);position:absolute;bottom:calc(100% + 12px);left:50%;transform:translate(-50%,5px);padding:.34rem .6rem;border-radius:8px;background:#08080b;color:#eaeaef;border:1px solid #ffffff1f;font:600 .68rem/1.2 system-ui,sans-serif;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .2s,transform .2s}
.kx-dock a:hover{background:color-mix(in srgb,var(--kx-accent) 20%,#ffffff0e);border-color:color-mix(in srgb,var(--kx-accent) 40%,transparent);color:var(--kx-accent)}
.kx-dock a:hover::after,.kx-dock a:focus-visible::after{opacity:1;transform:translate(-50%,0)}
.kx-dock a:focus-visible{outline:2px solid var(--kx-accent);outline-offset:2px}
.kx-dock a:active{transform:translateY(var(--kx-lift)) scale(calc(var(--kx-sc)*.94))}
@media(prefers-reduced-motion:reduce){.kx-dock a,.kx-dock a::after{transition:none!important}}
.kx-slide{--kx-bg:#0f0f14;--kx-fg:#a3a3ae;--kx-on:#f5f5f7;--kx-accent:#30d158;--kx-radius:999px;position:relative;display:inline-flex;align-items:center;gap:.15rem;padding:.3rem;border-radius:var(--kx-radius);background:var(--kx-bg);border:1px solid #ffffff17;box-shadow:0 14px 32px #00000073,inset 0 1px 0 #ffffff14;font-family:inherit}
.kx-slide-ink{position:absolute;top:.3rem;bottom:.3rem;left:0;width:0;border-radius:999px;background:#ffffff14;box-shadow:inset 0 1px 0 #ffffff24;opacity:0;transition:transform .44s cubic-bezier(.2,.9,.3,1),width .44s cubic-bezier(.2,.9,.3,1),opacity .3s}
.kx-slide.kx-on .kx-slide-ink{opacity:1}
.kx-slide a{position:relative;z-index:1;padding:.62em 1.15em;border-radius:999px;color:var(--kx-fg);font-family:inherit;font-size:.88rem;font-weight:600;line-height:1;white-space:nowrap;text-decoration:none;transition:color .25s;outline:none}
.kx-slide a:hover,.kx-slide a:focus-visible,.kx-slide a.is-on{color:var(--kx-on)}
.kx-slide a.is-on::after{content:'';position:absolute;left:50%;bottom:.12em;width:4px;height:4px;border-radius:50%;background:var(--kx-accent);transform:translateX(-50%)}
.kx-slide a:focus-visible{box-shadow:0 0 0 2px var(--kx-accent)}
@media(prefers-reduced-motion:reduce){.kx-slide-ink{transition:none!important}}
.kx-snav{--kx-bg:#0b0b0fcc;--kx-fg:#f5f5f7;--kx-mute:#9a9aa6;--kx-accent:#30d158;--kx-radius:16px;position:sticky;top:0;z-index:30;display:flex;align-items:center;gap:1.3rem;box-sizing:border-box;width:100%;padding:.72rem 1rem;border-radius:var(--kx-radius);background:var(--kx-bg);border:1px solid #ffffff17;box-shadow:0 12px 32px #00000066;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);font-family:inherit;overflow:hidden;transition:transform .45s cubic-bezier(.2,.9,.3,1),opacity .3s}
.kx-snav.kx-hide{transform:translateY(-130%);opacity:.3}
.kx-snav>b{font-family:inherit;font-size:.95rem;font-weight:800;letter-spacing:-.01em;color:var(--kx-fg);white-space:nowrap}
.kx-snav>b i{font-style:normal;color:var(--kx-accent)}
.kx-snav nav{display:flex;gap:.1rem;margin-left:auto}
.kx-snav nav a{padding:.5em .85em;border-radius:9px;color:var(--kx-mute);font-family:inherit;font-size:.85rem;font-weight:600;text-decoration:none;transition:color .2s,background .2s;outline:none}
.kx-snav nav a:hover,.kx-snav nav a:focus-visible{color:var(--kx-fg);background:#ffffff0f}
.kx-snav .kx-cta{padding:.55em 1em;border-radius:9px;background:var(--kx-accent);color:#05130a;font-family:inherit;font-size:.82rem;font-weight:800;text-decoration:none;white-space:nowrap;transition:filter .2s,transform .2s}
.kx-snav .kx-cta:hover{filter:brightness(1.08);transform:translateY(-1px)}
.kx-snav::after{content:'';position:absolute;left:0;bottom:0;height:2px;width:100%;transform:scaleX(var(--kx-p,0));transform-origin:left;background:linear-gradient(90deg,var(--kx-accent),color-mix(in srgb,var(--kx-accent) 20%,transparent))}
@media(prefers-reduced-motion:reduce){.kx-snav{transition:none!important}}
@media(max-width:620px){.kx-snav nav{display:none}}

/* ───────────── forms ───────────── */
.kx-field{--kx-bg:#0e0e13;--kx-fg:#f2f2f6;--kx-line:#2a2a34;--kx-accent:#30d158;--kx-radius:12px;position:relative;display:block;box-sizing:border-box;width:100%;max-width:330px;font-family:inherit}
.kx-field input{box-sizing:border-box;width:100%;padding:1.42rem 1rem .62rem;border-radius:var(--kx-radius);border:1px solid var(--kx-line);background:var(--kx-bg);color:var(--kx-fg);font-family:inherit;font-size:.95rem;font-weight:500;line-height:1.3;outline:none;transition:border-color .25s,box-shadow .25s}
.kx-field input::placeholder{color:transparent}
.kx-field span{position:absolute;left:1rem;top:50%;transform:translateY(-50%);color:#8b8b96;font-family:inherit;font-size:.92rem;pointer-events:none;transform-origin:left center;transition:top .22s cubic-bezier(.2,.9,.3,1),transform .22s cubic-bezier(.2,.9,.3,1),font-size .22s,color .22s,letter-spacing .22s}
.kx-field input:focus+span,.kx-field input:not(:placeholder-shown)+span{top:.6rem;transform:translateY(0);font-size:.66rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--kx-accent)}
.kx-field input:focus{border-color:color-mix(in srgb,var(--kx-accent) 65%,transparent);box-shadow:0 0 0 4px color-mix(in srgb,var(--kx-accent) 14%,transparent)}
.kx-field::after{content:'';position:absolute;left:1rem;right:1rem;bottom:0;height:1px;transform:scaleX(0);transform-origin:left;background:linear-gradient(90deg,var(--kx-accent),transparent);transition:transform .5s cubic-bezier(.2,.9,.3,1)}
.kx-field:focus-within::after{transform:scaleX(1)}
@media(prefers-reduced-motion:reduce){.kx-field *,.kx-field::after{transition:none!important}}
.kx-otp{--kx-bg:#0f0f14;--kx-fg:#f5f5f7;--kx-line:#2b2b35;--kx-accent:#30d158;--kx-radius:12px;--kx-cell:44px;display:inline-flex;gap:.5rem;font-family:inherit}
.kx-otp input{box-sizing:border-box;width:var(--kx-cell);height:calc(var(--kx-cell)*1.18);border-radius:var(--kx-radius);border:1px solid var(--kx-line);background:var(--kx-bg);color:var(--kx-fg);text-align:center;font-family:ui-monospace,SFMono-Regular,Consolas,monospace;font-size:1.15rem;font-weight:700;caret-color:var(--kx-accent);outline:none;transition:border-color .2s,box-shadow .2s,transform .2s,background .2s}
.kx-otp input.kx-filled{background:#ffffff0a;border-color:#ffffff33}
.kx-otp input:focus{border-color:var(--kx-accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--kx-accent) 16%,transparent);transform:translateY(-2px)}
.kx-otp.kx-done input{border-color:var(--kx-accent);background:color-mix(in srgb,var(--kx-accent) 10%,#0f0f14);box-shadow:0 0 0 1px var(--kx-accent)}
@media(prefers-reduced-motion:reduce){.kx-otp input{transition:none!important}}
.kx-check{--kx-fg:#e9e9ee;--kx-accent:#30d158;--kx-size:20px;display:inline-flex;align-items:center;gap:.7rem;font-family:inherit;font-size:.92rem;font-weight:500;line-height:1.4;color:var(--kx-fg);cursor:pointer;user-select:none;-webkit-user-select:none;outline:none}
.kx-check input{position:absolute;opacity:0;width:0;height:0}
.kx-check svg{flex:none;display:block;width:var(--kx-size);height:var(--kx-size);overflow:visible;transition:transform .3s cubic-bezier(.2,1.7,.35,1)}
.kx-check svg rect{fill:#ffffff08;stroke:#4a4a56;stroke-width:1.6;transition:fill .3s cubic-bezier(.2,.9,.3,1),stroke .3s}
.kx-check svg path{fill:none;stroke:#04120a;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:20;stroke-dashoffset:20;transition:stroke-dashoffset .35s cubic-bezier(.6,0,.2,1) .05s}
.kx-check input:checked+svg rect{fill:var(--kx-accent);stroke:var(--kx-accent)}
.kx-check input:checked+svg path{stroke-dashoffset:0}
.kx-check:hover svg rect{stroke:color-mix(in srgb,var(--kx-accent) 70%,#4a4a56)}
.kx-check:active svg{transform:scale(.88)}
.kx-check input:focus-visible+svg{outline:2px solid color-mix(in srgb,var(--kx-accent) 70%,transparent);outline-offset:3px;border-radius:7px}
.kx-check input:focus-visible~span{color:var(--kx-accent)}
@media(prefers-reduced-motion:reduce){.kx-check svg,.kx-check svg rect,.kx-check svg path{transition:none!important}}

/* ───────────── backgrounds ───────────── */
@property --kx-x {syntax: "<number>";inherits: true;initial-value: 0.5;}@property --kx-y {syntax: "<number>";inherits: true;initial-value: 0.5;}
.kx-aurora {/* Colors */ --kx-aurora-bg: #03040b;--kx-aurora-color-1: #2effb0;--kx-aurora-color-2: #3b7bff;
  --kx-aurora-color-3: #a855f7;--kx-aurora-streak: rgba(3, 4, 11, 0.45);--kx-aurora-glow: rgba(150, 170, 255, 0.1);
 /* Appearance */
  --kx-aurora-opacity: 0.6;--kx-aurora-blur: 40px;--kx-aurora-saturation: 1.3;--kx-aurora-height: 75%;--kx-aurora-glow-size: 35%;--kx-aurora-vignette: 85%;
  /* Motion */
  --kx-aurora-speed: 40s;--kx-aurora-sway-speed: 14s;--kx-aurora-sway-angle: 4deg;--kx-aurora-stretch: 1.15;
  /* Interaction */ --kx-aurora-parallax: 50px;--kx-aurora-follow: 1s;
  position: relative;width: 100%;height: 100%;overflow: hidden;isolation: isolate;background-color: var(--kx-aurora-bg);
  transition:--kx-x var(--kx-aurora-follow) cubic-bezier(0.22, 1, 0.36, 1),--kx-y var(--kx-aurora-follow) cubic-bezier(0.22, 1, 0.36, 1);}
/* Aurora ribbons */.kx-aurora::before { content: "";position: absolute;
  top: -20%;  bottom: 0; left: -30%;width: 300%;z-index: 0;pointer-events: none;
  background-image: repeating-linear-gradient(90deg, transparent 0%,transparent 2%,var(--kx-aurora-streak) 3%,transparent 5%),
    linear-gradient( 90deg,var(--kx-aurora-color-1) 0%,var(--kx-aurora-color-2) 12.5%,var(--kx-aurora-color-3) 25%, var(--kx-aurora-color-2) 37.5%,var(--kx-aurora-color-1) 50%,var(--kx-aurora-color-2) 62.5%,var(--kx-aurora-color-3) 75%,var(--kx-aurora-color-2) 87.5%,var(--kx-aurora-color-1) 100%);
  mask-image: linear-gradient(to bottom, #000 0%, #000 20%, transparent var(--kx-aurora-height));
  -webkit-mask-image: linear-gradient(to bottom, #000 0%, #000 20%, transparent var(--kx-aurora-height));
  opacity: var(--kx-aurora-opacity);
  filter: blur(var(--kx-aurora-blur)) saturate(var(--kx-aurora-saturation));
  mix-blend-mode: screen;
  transform-origin: 50% 0;
  translate: calc((var(--kx-x) - 0.5) * var(--kx-aurora-parallax))calc((var(--kx-y) - 0.5) * var(--kx-aurora-parallax) * 0.5);
  animation:kx-aurora-flow var(--kx-aurora-speed) linear infinite,kx-aurora-sway var(--kx-aurora-sway-speed) ease-in-out infinite alternate;will-change: transform, rotate, scale, translate;}
/* Mouse glow + vignette */
.kx-aurora::after {content: "";position: absolute;inset: 0;z-index: 0;pointer-events: none;
  background:radial-gradient(circle at calc(var(--kx-x) * 100%) calc(var(--kx-y) * 100%),var(--kx-aurora-glow), transparent var(--kx-aurora-glow-size)),
    radial-gradient( ellipse at 50% 30%,transparent 35%,var(--kx-aurora-bg) var(--kx-aurora-vignette));
}
.kx-aurora > * {position: relative; z-index: 1;}
@keyframes kx-aurora-flow {to {transform: translateX(-50%);}}
@keyframes kx-aurora-sway {from {rotate: calc(var(--kx-aurora-sway-angle) * -1);scale: 1 1;}
  to { rotate: var(--kx-aurora-sway-angle);scale: 1 var(--kx-aurora-stretch);}}
@media (prefers-reduced-motion: reduce) {.kx-aurora {transition: none;}
  .kx-aurora::before {animation: none;translate: none;}}
@property --kx-active {
  syntax: "<number>";
  inherits: true;
  initial-value: 0;
}
@property --kx-gx {
  syntax: "<percentage>";
  inherits: true;
  initial-value: 30%;
}
@property --kx-gy {
  syntax: "<percentage>";
  inherits: true;
  initial-value: 20%;
}
.kx-spot {
  /* Colors */
  --kx-spot-bg: #05060a;
  --kx-spot-dot-color: rgba(255, 255, 255, 0.14);
  --kx-spot-line-color: rgba(255, 255, 255, 0.035);
  --kx-spot-accent: #30D158;
  --kx-spot-accent-line: rgba(124, 140, 255, 0.18);
  --kx-spot-ambient: rgba(110, 90, 255, 0.12);
  /* Grid */
  --kx-spot-cell: 28px;
  --kx-spot-dot: 1px;
  --kx-spot-accent-dot: 1.6px;
  --kx-spot-line: 1px;
  --kx-spot-fade: 85%;
  /* Spotlight */
  --kx-spot-size: 220px;
  --kx-spot-glow-strength: 14%;
  --kx-spot-follow: 0.35s;
  --kx-spot-fade-time: 0.6s;
  /* Motion */
  --kx-spot-speed: 6s;
  --kx-spot-pulse-speed: 3s;
  --kx-spot-pulse-min: 0.7;
  --kx-spot-ambient-speed: 18s;

  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  isolation: isolate;
  background:
    radial-gradient(
      circle var(--kx-spot-size) at calc(var(--kx-x) * 100%) calc(var(--kx-y) * 100%),
      color-mix(in srgb, var(--kx-spot-accent) calc(var(--kx-active) * var(--kx-spot-glow-strength)), transparent),
      transparent 100%
    ),
    radial-gradient(
      ellipse 60% 50% at var(--kx-gx) var(--kx-gy),
      var(--kx-spot-ambient),
      transparent 70%
    ),
    var(--kx-spot-bg);
  transition:
    --kx-x var(--kx-spot-follow) ease-out,
    --kx-y var(--kx-spot-follow) ease-out,
    --kx-active var(--kx-spot-fade-time) ease;
  animation: kx-spot-ambient var(--kx-spot-ambient-speed) ease-in-out infinite alternate;
}

/* Shared grid layer setup */
.kx-spot::before,
.kx-spot::after {
  content: "";
  position: absolute;
  inset: calc(var(--kx-spot-cell) * -1);
  z-index: 0;
  pointer-events: none;
  background-size: var(--kx-spot-cell) var(--kx-spot-cell);
  animation: kx-spot-drift var(--kx-spot-speed) linear infinite;
  will-change: transform;
}

/* Base grid: dim dots + faint lines */
.kx-spot::before {
  background-image:
    radial-gradient(
      circle,
      var(--kx-spot-dot-color) var(--kx-spot-dot),
      transparent calc(var(--kx-spot-dot) + 0.6px)
    ),
    linear-gradient(to right, var(--kx-spot-line-color) var(--kx-spot-line), transparent var(--kx-spot-line)),
    linear-gradient(to bottom, var(--kx-spot-line-color) var(--kx-spot-line), transparent var(--kx-spot-line));
  background-position:
    calc(var(--kx-spot-cell) / -2) calc(var(--kx-spot-cell) / -2),
    0 0,
    0 0;
  mask-image: radial-gradient(ellipse at 50% 50%, #000 30%, transparent var(--kx-spot-fade));
  -webkit-mask-image: radial-gradient(ellipse at 50% 50%, #000 30%, transparent var(--kx-spot-fade));
}

/* Highlight grid: revealed under the cursor */
.kx-spot::after {
  --kx-spot-mask: radial-gradient(
    circle var(--kx-spot-size)
      at calc(var(--kx-spot-cell) + var(--kx-x) * (100% - var(--kx-spot-cell) * 2))
         calc(var(--kx-spot-cell) + var(--kx-y) * (100% - var(--kx-spot-cell) * 2)),
    rgba(0, 0, 0, var(--kx-active)) 0%,
    transparent 100%
  );

  background-image:
    radial-gradient(
      circle,
      var(--kx-spot-accent) var(--kx-spot-accent-dot),
      transparent calc(var(--kx-spot-accent-dot) + 0.6px)
    ),
    linear-gradient(to right, var(--kx-spot-accent-line) var(--kx-spot-line), transparent var(--kx-spot-line)),
    linear-gradient(to bottom, var(--kx-spot-accent-line) var(--kx-spot-line), transparent var(--kx-spot-line));
  background-position:
    calc(var(--kx-spot-cell) / -2) calc(var(--kx-spot-cell) / -2),
    0 0,
    0 0;
  mask-image: var(--kx-spot-mask);
  -webkit-mask-image: var(--kx-spot-mask);
  animation:
    kx-spot-drift var(--kx-spot-speed) linear infinite,
    kx-spot-pulse var(--kx-spot-pulse-speed) ease-in-out infinite alternate;
}

.kx-spot > * {
  position: relative;
  z-index: 1;
}

@keyframes kx-spot-drift {
  to {
    transform: translate(var(--kx-spot-cell), var(--kx-spot-cell));
  }
}

@keyframes kx-spot-pulse {
  from {
    opacity: 1;
  }
  to {
    opacity: var(--kx-spot-pulse-min);
  }
}

@keyframes kx-spot-ambient {
  0% {
    --kx-gx: 25%;
    --kx-gy: 15%;
  }
  50% {
    --kx-gx: 70%;
    --kx-gy: 35%;
  }
  100% {
    --kx-gx: 40%;
    --kx-gy: 75%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .kx-spot,
  .kx-spot::before,
  .kx-spot::after {
    animation: none;
  }

  .kx-spot {
    transition: --kx-active var(--kx-spot-fade-time) ease;
  }
}
  .kx-beam {
 /* Colors */
--kx-beam-bg: #050706;
--kx-beam-color: #30d158;
--kx-beam-vignette: #050706;
--kx-beam-track: rgba(255,255,255,0.035);

/* Beam */
--kx-beam-opacity: 0.85;
--kx-beam-width: 1px;
--kx-beam-length: 16%;
--kx-beam-angle: 18deg;

/* Effects */
--kx-beam-glow-width: 14px;
--kx-beam-blur: 6px;
--kx-beam-glow-intensity: 30%;

/* Motion + Interaction */
--kx-beam-speed: 9s;
--kx-beam-tilt: 5deg;
--kx-beam-parallax: 24px;
--kx-beam-follow: 1.2s;

/* Internal values (not customizable) */
--kx-beam-haze-intensity: 10%;
--kx-beam-haze-size: 70%;
--kx-beam-haze-speed: 8s;
--kx-beam-spot-size: 340px;
--kx-beam-spot-intensity: 7%;
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  isolation: isolate;
  background-color: var(--kx-beam-bg);
  transition:
    --kx-x var(--kx-beam-follow) cubic-bezier(0.22, 1, 0.36, 1),
    --kx-y var(--kx-beam-follow) cubic-bezier(0.22, 1, 0.36, 1);
}

/* Top haze */
.kx-beam::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background: radial-gradient(
    ellipse var(--kx-beam-haze-size) 55% at 50% -10%,
    color-mix(in srgb, var(--kx-beam-color) var(--kx-beam-haze-intensity), transparent),
    transparent 70%
  );
  animation: kx-beam-breathe var(--kx-beam-haze-speed) ease-in-out infinite alternate;
}

/* Cursor glow + vignette */
.kx-beam::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 2;
  pointer-events: none;
  background:
    radial-gradient(
      circle var(--kx-beam-spot-size) at calc(var(--kx-x) * 100%) calc(var(--kx-y) * 100%),
      color-mix(in srgb, var(--kx-beam-color) var(--kx-beam-spot-intensity), transparent),
      transparent 100%
    ),
    radial-gradient(
      ellipse at 50% 40%,
      transparent 45%,
      var(--kx-beam-vignette) 100%
    );
}

/* Ray track */
.kx-beam__ray {
  --kx-ray-x: 50%;
  --kx-ray-speed: 1;
  --kx-ray-delay: 0s;
  --kx-ray-opacity: 1;

  position: absolute;
  top: -25%;
  left: var(--kx-ray-x);
  z-index: 1;
  width: var(--kx-beam-width);
  height: 150%;
  pointer-events: none;
  opacity: calc(var(--kx-beam-opacity) * var(--kx-ray-opacity));
  background: linear-gradient(
    to bottom,
    transparent,
    var(--kx-beam-track) 30%,
    var(--kx-beam-track) 70%,
    transparent
  );
  mask-image: linear-gradient(to bottom, transparent 10%, #000 30%, #000 60%, transparent 90%);
  -webkit-mask-image: linear-gradient(to bottom, transparent 10%, #000 30%, #000 60%, transparent 90%);
  rotate: calc(var(--kx-beam-angle) + (var(--kx-x) - 0.5) * var(--kx-beam-tilt));
  translate: calc((var(--kx-x) - 0.5) * var(--kx-beam-parallax)) 0;
}

/* Moving streak (core + soft glow) */
.kx-beam__ray::before,
.kx-beam__ray::after {
  content: "";
  position: absolute;
  inset: 0;
  left: 50%;
  translate: -50% 0;
  animation: kx-beam-fall calc(var(--kx-beam-speed) * var(--kx-ray-speed)) linear infinite;
  animation-delay: var(--kx-ray-delay);
  will-change: transform;
}

.kx-beam__ray::before {
  width: var(--kx-beam-width);
  background: linear-gradient(
    to bottom,
    transparent 0%,
    transparent calc(50% - var(--kx-beam-length)),
    var(--kx-beam-color) 50%,
    transparent 50.4%
  );
}

.kx-beam__ray::after {
  width: var(--kx-beam-glow-width);
  filter: blur(var(--kx-beam-blur));
  background: linear-gradient(
    to bottom,
    transparent 0%,
    transparent calc(50% - var(--kx-beam-length) * 0.6),
    color-mix(in srgb, var(--kx-beam-color) var(--kx-beam-glow-intensity), transparent) 50%,
    transparent 51%
  );
}

/* Ray placement */
.kx-beam__ray:nth-child(1) { --kx-ray-x: 8%;  --kx-ray-speed: 1.1; --kx-ray-delay: -1s;   --kx-ray-opacity: 0.6; }
.kx-beam__ray:nth-child(2) { --kx-ray-x: 22%; --kx-ray-speed: 1.4; --kx-ray-delay: -4.5s; --kx-ray-opacity: 0.9; }
.kx-beam__ray:nth-child(3) { --kx-ray-x: 36%; --kx-ray-speed: 0.9; --kx-ray-delay: -2.5s; --kx-ray-opacity: 0.7; }
.kx-beam__ray:nth-child(4) { --kx-ray-x: 50%; --kx-ray-speed: 1.2; --kx-ray-delay: -6s;   --kx-ray-opacity: 1;   }
.kx-beam__ray:nth-child(5) { --kx-ray-x: 64%; --kx-ray-speed: 1.6; --kx-ray-delay: -3.2s; --kx-ray-opacity: 0.75; }
.kx-beam__ray:nth-child(6) { --kx-ray-x: 78%; --kx-ray-speed: 1;   --kx-ray-delay: -7.4s; --kx-ray-opacity: 0.85; }
.kx-beam__ray:nth-child(7) { --kx-ray-x: 92%; --kx-ray-speed: 1.3; --kx-ray-delay: -0.6s; --kx-ray-opacity: 0.55; }

.kx-beam > :not(.kx-beam__ray) {
  position: relative;
  z-index: 3;
}

@keyframes kx-beam-fall {
  from {
    transform: translateY(-55%);
  }
  to {
    transform: translateY(55%);
  }
}

@keyframes kx-beam-breathe {
  from {
    opacity: 0.6;
  }
  to {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .kx-beam {
    transition: none;
  }

  .kx-beam::before,
  .kx-beam__ray::before,
  .kx-beam__ray::after {
    animation: none;
  }

  .kx-beam__ray {
    rotate: var(--kx-beam-angle);
    translate: none;
  }
},
@property --kx-spotlight-x {
  syntax: "<length>";
  inherits: true;
  initial-value: 0px;
}
@property --kx-spotlight-y {
  syntax: "<length>";
  inherits: true;
  initial-value: 0px;
}
@property --kx-spotlight-hx {
  syntax: "<length>";
  inherits: true;
  initial-value: 0px;
}
@property --kx-spotlight-hy {
  syntax: "<length>";
  inherits: true;
  initial-value: 0px;
}
@property --kx-spotlight-active {
  syntax: "<number>";
  inherits: true;
  initial-value: 0;
}

.kx-spotlight {
  /* Colors */
  --kx-spotlight-bg: #060807;
  --kx-spotlight-color: #30d158;
  --kx-spotlight-grid: rgba(255, 255, 255, 0.04);
  --kx-spotlight-grid-lit: rgba(48, 209, 88, 0.16);

  /* Spotlight */
  --kx-spotlight-size: 560px;
  --kx-spotlight-blur: 60px;
  --kx-spotlight-opacity: 0.55;
  --kx-spotlight-core: 28%;
  --kx-spotlight-mid: 10%;
  --kx-spotlight-idle: 0.5;

  /* Trailing halo */
  --kx-spotlight-halo-size: 900px;
  --kx-spotlight-halo-intensity: 6%;

  /* Ambient top light */
  --kx-spotlight-ambient: 7%;

  /* Grid */
  --kx-spotlight-cell: 48px;
  --kx-spotlight-reveal: 320px;
  --kx-spotlight-grid-fade: 80%;

  /* Motion */
  --kx-spotlight-smooth: 0.6s;
  --kx-spotlight-halo-smooth: 1.6s;
  --kx-spotlight-ease: cubic-bezier(0.22, 1, 0.36, 1);
  --kx-spotlight-float: 24px;
  --kx-spotlight-float-speed: 9s;

  /* Rest position when idle (fractions, read by JS) */
  --kx-spotlight-rest-x: 0.5;
  --kx-spotlight-rest-y: 0.3;

  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  isolation: isolate;
  background:
    radial-gradient(
      circle calc(var(--kx-spotlight-halo-size) / 2) at var(--kx-hx) var(--kx-hy),
      color-mix(in srgb, var(--kx-spotlight-color) var(--kx-spotlight-halo-intensity), transparent),
      transparent 100%
    ),
    radial-gradient(
      ellipse 60% 40% at 50% -10%,
      color-mix(in srgb, var(--kx-spotlight-color) var(--kx-spotlight-ambient), transparent),
      transparent 70%
    ),
    var(--kx-spotlight-bg);
  transition:
    --kx-x var(--kx-spotlight-smooth) var(--kx-spotlight-ease),
    --kx-y var(--kx-spotlight-smooth) var(--kx-spotlight-ease),
    --kx-hx var(--kx-spotlight-halo-smooth) var(--kx-spotlight-ease),
    --kx-hy var(--kx-spotlight-halo-smooth) var(--kx-spotlight-ease),
    --kx-active var(--kx-spotlight-halo-smooth) ease;
}

/* Grid texture, revealed by the light */
.kx-spotlight::before {
  --kx-spotlight-mask:
    radial-gradient(
      circle var(--kx-spotlight-reveal) at var(--kx-x) var(--kx-y),
      #000 0%,
      transparent 100%
    ),
    radial-gradient(
      ellipse at 50% 0%,
      rgba(0, 0, 0, 0.5) 0%,
      transparent var(--kx-spotlight-grid-fade)
    );

  content: "";
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background-image:
    linear-gradient(to right, var(--kx-spotlight-grid) 1px, transparent 1px),
    linear-gradient(to bottom, var(--kx-spotlight-grid) 1px, transparent 1px);
  background-size: var(--kx-spotlight-cell) var(--kx-spotlight-cell);
  background-position: 50% 0;
  mask-image: var(--kx-spotlight-mask);
  -webkit-mask-image: var(--kx-spotlight-mask);
}

/* Main soft light */
.kx-spotlight::after {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  z-index: 0;
  width: var(--kx-spotlight-size);
  height: var(--kx-spotlight-size);
  margin: calc(var(--kx-spotlight-size) / -2) 0 0 calc(var(--kx-spotlight-size) / -2);
  pointer-events: none;
  border-radius: 50%;
  background: radial-gradient(
    closest-side,
    color-mix(in srgb, var(--kx-spotlight-color) var(--kx-spotlight-core), transparent) 0%,
    color-mix(in srgb, var(--kx-spotlight-color) var(--kx-spotlight-mid), transparent) 45%,
    transparent 100%
  );
  filter: blur(var(--kx-spotlight-blur));
  mix-blend-mode: screen;
  opacity: calc(
    var(--kx-spotlight-opacity) *
    (var(--kx-spotlight-idle) + (1 - var(--kx-spotlight-idle)) * var(--kx-active))
  );
  translate: var(--kx-x) var(--kx-y);
  animation: kx-spotlight-float var(--kx-spotlight-float-speed) ease-in-out infinite alternate;
  will-change: translate, transform, opacity;
}

.kx-spotlight > * {
  position: relative;
  z-index: 1;
}

@keyframes kx-spotlight-float {
  0% {
    transform: translate(0, 0) scale(1);
  }
  50% {
    transform: translate(var(--kx-spotlight-float), calc(var(--kx-spotlight-float) * -0.6)) scale(1.06);
  }
  100% {
    transform: translate(calc(var(--kx-spotlight-float) * -0.8), calc(var(--kx-spotlight-float) * 0.5)) scale(0.97);
  }
}

@media (prefers-reduced-motion: reduce) {
  .kx-spotlight {
    --kx-spotlight-smooth: 0.15s;
    --kx-spotlight-halo-smooth: 0.3s;
  }

  .kx-spotlight::after {
    animation: none;
  }
}
  @property --kx-ascii-x {
  syntax: "<number>";
  inherits: true;
  initial-value: 0.5;
}

@property --kx-ascii-y {
  syntax: "<number>";
  inherits: true;
  initial-value: 0.5;
}
.kx-ascii {
  /* Colors (KINEX green) */
  --kx-ascii-bg: #08090a;
  --kx-ascii-core: #f2fff6;
  --kx-ascii-light: #8af0a8;
  --kx-ascii-accent: #30d158;
  --kx-ascii-deep: #0b4a23;

  /* Blue variant:
  --kx-ascii-core: #ffffff;
  --kx-ascii-light: #7dd3fc;
  --kx-ascii-accent: #1d4ed8;
  --kx-ascii-deep: #0b1240;
  */

  /* Characters */
  --kx-ascii-chars: " .+xX0S8#@";
  --kx-ascii-font: ui-monospace, "SF Mono", Menlo, Consolas, monospace;
  --kx-ascii-size: 15px;
  --kx-ascii-line: 1.45;
  --kx-ascii-spacing: 0.12em;
  --kx-ascii-weight: 500;
  --kx-ascii-opacity: 0.8;

  /* Glow shape (shared with JS, values are fractions of the box) */
  --kx-ascii-rx: 0.75;
  --kx-ascii-ry: 0.85;
  --kx-ascii-cy: -0.05;
  --kx-ascii-shift: 0.25;

  /* Glow look */
  --kx-ascii-glow-opacity: 0.85;
  --kx-ascii-breathe-speed: 7s;
  --kx-ascii-breathe-scale: 1.06;
  --kx-ascii-vignette: 92%;

  /* Live characters (read by JS) */
  --kx-ascii-fps: 24;
  --kx-ascii-speed: 1;
  --kx-ascii-flicker: 0.1;
  --kx-ascii-grain: 0.12;

  /* Mouse (read by JS + CSS) */
  --kx-ascii-mouse-radius: 0.2;
  --kx-ascii-mouse-strength: 0.5;
  --kx-ascii-follow: 0.9s;

  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  isolation: isolate;
  background-color: var(--kx-ascii-bg);
  transition:
    --kx-x var(--kx-ascii-follow) cubic-bezier(0.22, 1, 0.36, 1),
    --kx-y var(--kx-ascii-follow) cubic-bezier(0.22, 1, 0.36, 1);
}

/* Shared gradient geometry */
.kx-ascii::before,
.kx-ascii__field {
  --kx-ascii-gx: calc((0.5 + (var(--kx-x) - 0.5) * var(--kx-ascii-shift)) * 100%);
  --kx-ascii-gy: calc(var(--kx-ascii-cy) * 100%);
  --kx-ascii-shape: ellipse calc(var(--kx-ascii-rx) * 100%) calc(var(--kx-ascii-ry) * 100%) at var(--kx-ascii-gx) var(--kx-ascii-gy);
}

/* Background glow */
.kx-ascii::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  opacity: var(--kx-ascii-glow-opacity);
  background: radial-gradient(
    var(--kx-ascii-shape),
    var(--kx-ascii-core) 0%,
    var(--kx-ascii-light) 20%,
    var(--kx-ascii-accent) 46%,
    var(--kx-ascii-deep) 70%,
    transparent 100%
  );
  transform-origin: 50% 0;
  animation: kx-ascii-breathe var(--kx-ascii-breathe-speed) ease-in-out infinite alternate;
  will-change: transform;
}

/* Live ASCII layer */
.kx-ascii__field {
  position: absolute;
  inset: 0;
  z-index: 1;
  margin: 0;
  padding: 0;
  overflow: hidden;
  pointer-events: none;
  user-select: none;
  white-space: pre;
  font-family: var(--kx-ascii-font);
  font-size: var(--kx-ascii-size);
  font-weight: var(--kx-ascii-weight);
  line-height: var(--kx-ascii-line);
  letter-spacing: var(--kx-ascii-spacing);
  opacity: var(--kx-ascii-opacity);
  color: transparent;
  background: radial-gradient(
    var(--kx-ascii-shape),
    #ffffff 0%,
    color-mix(in srgb, var(--kx-ascii-light) 55%, #ffffff) 24%,
    color-mix(in srgb, var(--kx-ascii-accent) 70%, #ffffff) 48%,
    color-mix(in srgb, var(--kx-ascii-accent) 60%, var(--kx-ascii-deep)) 72%,
    var(--kx-ascii-deep) 100%
  );
  -webkit-background-clip: text;
  background-clip: text;
}

/* Edge vignette */
.kx-ascii::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 2;
  pointer-events: none;
  background:
    linear-gradient(to bottom, transparent 55%, var(--kx-ascii-bg) 100%),
    radial-gradient(ellipse at 50% 30%, transparent 55%, var(--kx-ascii-bg) var(--kx-ascii-vignette));
}

.kx-ascii > :not(.kx-ascii__field) {
  position: relative;
  z-index: 3;
}

@keyframes kx-ascii-breathe {
  from {
    transform: scale(1);
  }
  to {
    transform: scale(var(--kx-ascii-breathe-scale));
  }
}

@media (prefers-reduced-motion: reduce) {
  .kx-ascii {
    transition: none;
  }

  .kx-ascii::before {
    animation: none;
  }
}
  @property --kx-x {
  syntax: "<length>";
  inherits: true;
  initial-value: 0px;
}

@property --kx-y {
  syntax: "<length>";
  inherits: true;
  initial-value: 0px;
}

@property --kx-nx {
  syntax: "<number>";
  inherits: true;
  initial-value: 0.5;
}

@property --kx-ny {
  syntax: "<number>";
  inherits: true;
  initial-value: 0.5;
}

@property --kx-active {
  syntax: "<number>";
  inherits: true;
  initial-value: 0;
}

.kx-liquidglass {
  /* Colors */
  --kx-liquidglass-bg: #050706;
  --kx-liquidglass-accent: #30d158;

  /* Scene */
  --kx-liquidglass-glow: 16%;
  --kx-liquidglass-grid-opacity: 0.05;
  --kx-liquidglass-grid-accent: 14%;
  --kx-liquidglass-cell: 48px;
  --kx-liquidglass-grid-fade: 78%;

  /* Lens */
  --kx-liquidglass-lens-size: 180px;
  --kx-liquidglass-zoom: 1.45;
  --kx-liquidglass-lift: 1.15;
  --kx-liquidglass-opacity: 0.05;
  --kx-liquidglass-blur: 3px;
  --kx-liquidglass-highlight: 0.6;
  --kx-liquidglass-border-opacity: 0.2;
  --kx-liquidglass-lens-glow: 30%;
  --kx-liquidglass-idle: 0.85;

  /* Motion */
  --kx-liquidglass-speed: 14s;

  /* Interaction */
  --kx-liquidglass-strength: 40px;
  --kx-liquidglass-follow: 0.35s;
  --kx-liquidglass-parallax-follow: 1.4s;
  --kx-liquidglass-ease: cubic-bezier(0.22, 1, 0.36, 1);

  /* Rest position when the cursor is away (fractions, read by JS) */
  --kx-liquidglass-rest-x: 0.66;
  --kx-liquidglass-rest-y: 0.42;

  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  isolation: isolate;
  container-type: size;
  background-color: var(--kx-liquidglass-bg);
  transition:
    --kx-x var(--kx-liquidglass-follow) var(--kx-liquidglass-ease),
    --kx-y var(--kx-liquidglass-follow) var(--kx-liquidglass-ease),
    --kx-nx var(--kx-liquidglass-parallax-follow) var(--kx-liquidglass-ease),
    --kx-ny var(--kx-liquidglass-parallax-follow) var(--kx-liquidglass-ease),
    --kx-active 0.6s ease;
}

/* Content placed inside the component stays above the lens */
.kx-liquidglass > :not([class*="kx-liquidglass__"]) {
  position: relative;
  z-index: 3;
}

/* ---------- Scene (rendered twice: base + magnified inside the lens) ---------- */

.kx-liquidglass__scene {
  position: absolute;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
  background-color: var(--kx-liquidglass-bg);
}

/* Grid + dots */
.kx-liquidglass__scene::before {
  content: "";
  position: absolute;
  inset: 0;
  background-image:
    radial-gradient(
      circle,
      rgb(255 255 255 / calc(var(--kx-liquidglass-grid-opacity) * 3)) 1px,
      transparent 1.6px
    ),
    linear-gradient(
      to right,
      color-mix(in srgb, var(--kx-liquidglass-accent) var(--kx-liquidglass-grid-accent), transparent) 1px,
      transparent 1px
    ),
    linear-gradient(
      to bottom,
      color-mix(in srgb, var(--kx-liquidglass-accent) var(--kx-liquidglass-grid-accent), transparent) 1px,
      transparent 1px
    ),
    linear-gradient(to right, rgb(255 255 255 / var(--kx-liquidglass-grid-opacity)) 1px, transparent 1px),
    linear-gradient(to bottom, rgb(255 255 255 / var(--kx-liquidglass-grid-opacity)) 1px, transparent 1px);
  background-size:
    var(--kx-liquidglass-cell) var(--kx-liquidglass-cell),
    calc(var(--kx-liquidglass-cell) * 4) calc(var(--kx-liquidglass-cell) * 4),
    calc(var(--kx-liquidglass-cell) * 4) calc(var(--kx-liquidglass-cell) * 4),
    var(--kx-liquidglass-cell) var(--kx-liquidglass-cell),
    var(--kx-liquidglass-cell) var(--kx-liquidglass-cell);
  background-position:
    calc(var(--kx-liquidglass-cell) / -2) calc(var(--kx-liquidglass-cell) / -2),
    0 0,
    0 0,
    0 0,
    0 0;
  mask-image: radial-gradient(ellipse at 50% 38%, #000 18%, transparent var(--kx-liquidglass-grid-fade));
  -webkit-mask-image: radial-gradient(ellipse at 50% 38%, #000 18%, transparent var(--kx-liquidglass-grid-fade));
}

/* Ambient green light */
.kx-liquidglass__scene::after {
  content: "";
  position: absolute;
  inset: -15%;
  background:
    radial-gradient(
      ellipse 48% 38% at 50% 6%,
      color-mix(in srgb, var(--kx-liquidglass-accent) var(--kx-liquidglass-glow), transparent),
      transparent 72%
    ),
    radial-gradient(
      ellipse 26% 22% at 80% 88%,
      color-mix(in srgb, var(--kx-liquidglass-accent) calc(var(--kx-liquidglass-glow) * 0.45), transparent),
      transparent 72%
    );
  translate:
    calc((var(--kx-nx) - 0.5) * var(--kx-liquidglass-strength) * -1)
    calc((var(--kx-ny) - 0.5) * var(--kx-liquidglass-strength) * -0.5);
  animation: kx-liquidglass-breathe var(--kx-liquidglass-speed) ease-in-out infinite alternate;
  will-change: transform, translate;
}

/* ---------- Lens ---------- */

.kx-liquidglass__lens {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 2;
  width: var(--kx-liquidglass-lens-size);
  aspect-ratio: 1;
  margin:
    calc(var(--kx-liquidglass-lens-size) / -2)
    0
    0
    calc(var(--kx-liquidglass-lens-size) / -2);
  overflow: hidden;
  border-radius: 50%;
  pointer-events: none;
  translate: var(--kx-x) var(--kx-y);
  scale: calc(0.92 + 0.08 * var(--kx-active));
  opacity: calc(var(--kx-liquidglass-idle) + (1 - var(--kx-liquidglass-idle)) * var(--kx-active));
  box-shadow:
    0 24px 50px -14px rgb(0 0 0 / 0.65),
    0 0 70px -24px color-mix(in srgb, var(--kx-liquidglass-accent) var(--kx-liquidglass-lens-glow), transparent);
  will-change: translate, scale, opacity;
}

/* Magnified copy of the scene, anchored so the cursor point sits at the lens center */
.kx-liquidglass__lens .kx-liquidglass__scene {
  inset: auto;
  top: 0;
  left: 0;
  width: 100cqw;
  height: 100cqh;
  transform-origin: var(--kx-x) var(--kx-y);
  translate:
    calc(var(--kx-liquidglass-lens-size) / 2 - var(--kx-x))
    calc(var(--kx-liquidglass-lens-size) / 2 - var(--kx-y));
  scale: var(--kx-liquidglass-zoom);
  filter: brightness(var(--kx-liquidglass-lift)) saturate(1.2);
  will-change: translate, scale;
}

/* Edge refraction: soft blur ring + faint green caustic */
.kx-liquidglass__lens::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 1;
  border-radius: inherit;
  background:
    radial-gradient(
      circle at 72% 90%,
      color-mix(in srgb, var(--kx-liquidglass-accent) var(--kx-liquidglass-lens-glow), transparent),
      transparent 46%
    ),
    rgb(255 255 255 / var(--kx-liquidglass-opacity));
  backdrop-filter: blur(var(--kx-liquidglass-blur));
  -webkit-backdrop-filter: blur(var(--kx-liquidglass-blur));
  mask-image: radial-gradient(closest-side, transparent 66%, #000 100%);
  -webkit-mask-image: radial-gradient(closest-side, transparent 66%, #000 100%);
}

/* Rim light, specular highlight, inner depth */
.kx-liquidglass__lens::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 2;
  border-radius: inherit;
  background:
    radial-gradient(
      ellipse 55% 38% at 32% 14%,
      rgb(255 255 255 / calc(var(--kx-liquidglass-highlight) * 0.3)),
      transparent 70%
    ),
    linear-gradient(
      150deg,
      rgb(255 255 255 / calc(var(--kx-liquidglass-highlight) * 0.1)),
      transparent 38%
    );
  box-shadow:
    inset 0 0 0 1px rgb(255 255 255 / var(--kx-liquidglass-border-opacity)),
    inset 0 1px 1px rgb(255 255 255 / calc(var(--kx-liquidglass-highlight) * 0.75)),
    inset 0 -2px 8px -2px color-mix(in srgb, var(--kx-liquidglass-accent) calc(var(--kx-liquidglass-lens-glow) * 1.5), transparent),
    inset 0 0 36px rgb(0 0 0 / 0.5);
}

/* ---------- Keyframes ---------- */

@keyframes kx-liquidglass-breathe {
  from {
    opacity: 0.65;
    transform: scale(1);
  }
  to {
    opacity: 1;
    transform: scale(1.08);
  }
}

/* ---------- States ---------- */

.kx-liquidglass.is-paused .kx-liquidglass__scene::after {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .kx-liquidglass {
    --kx-liquidglass-follow: 0.12s;
    --kx-liquidglass-parallax-follow: 0.3s;
  }

  .kx-liquidglass__scene::after {
    animation: none;
  }
}
@property --kx-nx {
  syntax: "<number>";
  inherits: true;
  initial-value: 0.5;}@property --kx-ny {
  syntax: "<number>";
  inherits: true;
  initial-value: 0.5;}
.kx-sunset {
  /* Colors */
  --kx-sunset-bg: #050706;
  --kx-sunset-accent: #30d158;
  --kx-sunset-warm: #ffb27a;
  --kx-sunset-dusk: #4a3a8c;
  /* Horizon */
  --kx-sunset-horizon: 62%;
  --kx-sunset-sun-size: 34%;
  --kx-sunset-sun-opacity: 0.55;
  --kx-sunset-warm-intensity: 26%;
  --kx-sunset-dusk-intensity: 22%;
  --kx-sunset-accent-intensity: 20%;
  --kx-sunset-blur: 24px;
  /* Atmosphere */
  --kx-sunset-haze: 0.8;
  --kx-sunset-vignette: 90%;
  --kx-sunset-grain: 0.05;
  /* Motion */
  --kx-sunset-speed: 18s;
  --kx-sunset-breathe: 1.07;
  --kx-sunset-min-opacity: 0.7;
  /* Interaction */
  --kx-sunset-parallax: 36px;
  --kx-sunset-follow: 1.4s;
  --kx-sunset-ease: cubic-bezier(0.22, 1, 0.36, 1);
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  isolation: isolate;
  background:
    linear-gradient(
      to bottom,
      var(--kx-sunset-bg) 0%,
      color-mix(in srgb, var(--kx-sunset-dusk) var(--kx-sunset-dusk-intensity), var(--kx-sunset-bg)) 38%,
      color-mix(in srgb, var(--kx-sunset-warm) calc(var(--kx-sunset-warm-intensity) * 0.5), var(--kx-sunset-bg)) var(--kx-sunset-horizon),
      var(--kx-sunset-bg) 100%
    );
  transition:
    --kx-nx var(--kx-sunset-follow) var(--kx-sunset-ease),
    --kx-ny var(--kx-sunset-follow) var(--kx-sunset-ease);
}
/* Sun glow + horizon haze */
.kx-sunset::before {
  content: "";
  position: absolute;
  inset: -12%;
  z-index: 0;
  pointer-events: none;
  background:
    radial-gradient(
      ellipse var(--kx-sunset-sun-size) calc(var(--kx-sunset-sun-size) * 0.8) at 50% var(--kx-sunset-horizon),
      color-mix(in srgb, var(--kx-sunset-warm) calc(var(--kx-sunset-sun-opacity) * 100%), transparent),
      color-mix(in srgb, var(--kx-sunset-warm) var(--kx-sunset-warm-intensity), transparent) 38%,
      transparent 72%
    ),
    radial-gradient(
      ellipse 90% 22% at 50% var(--kx-sunset-horizon),
      color-mix(in srgb, var(--kx-sunset-warm) calc(var(--kx-sunset-haze) * 30%), transparent),
      transparent 100%
    );
  filter: blur(var(--kx-sunset-blur));
  transform-origin: 50% var(--kx-sunset-horizon);
  translate:
    calc((var(--kx-nx) - 0.5) * var(--kx-sunset-parallax))
    calc((var(--kx-ny) - 0.5) * var(--kx-sunset-parallax) * 0.4);
  animation: kx-sunset-breathe var(--kx-sunset-speed) ease-in-out infinite alternate;
  will-change: transform, translate, opacity;
}

/* KINEX green accent from below + vignette + faint grain */
.kx-sunset::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  background:
    radial-gradient(
      ellipse 70% 38% at 50% 108%,
      color-mix(in srgb, var(--kx-sunset-accent) var(--kx-sunset-accent-intensity), transparent),
      transparent 72%
    ),
    radial-gradient(
      ellipse at 50% 50%,
      transparent 48%,
      var(--kx-sunset-bg) var(--kx-sunset-vignette)
    ),
    repeating-conic-gradient(
      rgb(255 255 255 / var(--kx-sunset-grain)) 0% 25%,
      transparent 0% 50%
    ) 0 0 / 3px 3px;
  translate:
    calc((var(--kx-nx) - 0.5) * var(--kx-sunset-parallax) * -0.5)
    0;
}

/* Content placed inside the component stays above the effect */
.kx-sunset > * {
  position: relative;
  z-index: 2;
}

@keyframes kx-sunset-breathe {
  from {
    opacity: var(--kx-sunset-min-opacity);
    transform: scale(1);
  }
  to {
    opacity: 1;
    transform: scale(var(--kx-sunset-breathe));
  }
}

@media (prefers-reduced-motion: reduce) {
  .kx-sunset {
    --kx-sunset-follow: 0.2s;
  }

  .kx-sunset::before {
    animation: none;
  }
}
@property --kx-nx {
  syntax: "<number>";
  inherits: true;
  initial-value: 0.5;
}

@property --kx-ny {
  syntax: "<number>";
  inherits: true;
  initial-value: 0.5;
}

.kx-noise {
  /* Colors */
  --kx-noise-bg: #050706;
  --kx-noise-accent: #30d158;
  --kx-noise-light: #9be9b3;
  --kx-noise-deep: #0b3d1e;

  /* Gradient */
  --kx-noise-accent-intensity: 34%;
  --kx-noise-light-intensity: 14%;
  --kx-noise-deep-intensity: 60%;
  --kx-noise-blur: 50px;
  --kx-noise-vignette: 95%;

  /* Noise */
  --kx-noise-opacity: 0.16;
  --kx-noise-size: 7px;
  --kx-noise-speed: 1.2s;

  /* Motion */
  --kx-noise-speed-drift: 22s;
  --kx-noise-drift: 8%;

  /* Interaction */
  --kx-noise-spot-size: 360px;
  --kx-noise-spot-intensity: 8%;
  --kx-noise-parallax: 40px;
  --kx-noise-follow: 1.2s;
  --kx-noise-ease: cubic-bezier(0.22, 1, 0.36, 1);

  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  isolation: isolate;
  background:
    radial-gradient(
      circle var(--kx-noise-spot-size) at calc(var(--kx-nx) * 100%) calc(var(--kx-ny) * 100%),
      color-mix(in srgb, var(--kx-noise-accent) var(--kx-noise-spot-intensity), transparent),
      transparent 100%
    ),
    var(--kx-noise-bg);
  transition:
    --kx-nx var(--kx-noise-follow) var(--kx-noise-ease),
    --kx-ny var(--kx-noise-follow) var(--kx-noise-ease);
}

/* Soft gradient blobs */
.kx-noise::before {
  content: "";
  position: absolute;
  inset: -20%;
  z-index: 0;
  pointer-events: none;
  background:
    radial-gradient(
      ellipse 45% 40% at 22% 20%,
      color-mix(in srgb, var(--kx-noise-accent) var(--kx-noise-accent-intensity), transparent),
      transparent 100%
    ),
    radial-gradient(
      ellipse 38% 34% at 78% 28%,
      color-mix(in srgb, var(--kx-noise-light) var(--kx-noise-light-intensity), transparent),
      transparent 100%
    ),
    radial-gradient(
      ellipse 55% 45% at 60% 85%,
      color-mix(in srgb, var(--kx-noise-deep) var(--kx-noise-deep-intensity), transparent),
      transparent 100%
    );
  filter: blur(var(--kx-noise-blur));
  translate:
    calc((var(--kx-nx) - 0.5) * var(--kx-noise-parallax) * -1)
    calc((var(--kx-ny) - 0.5) * var(--kx-noise-parallax) * -0.6);
  animation: kx-noise-drift var(--kx-noise-speed-drift) ease-in-out infinite alternate;
  will-change: transform, translate;
}

/* Grain texture + vignette */
.kx-noise::after {
  content: "";
  position: absolute;
  inset: -50%;
  z-index: 1;
  pointer-events: none;
  opacity: var(--kx-noise-opacity);
  mix-blend-mode: overlay;
  background-image:
    repeating-conic-gradient(from 13deg at 31% 47%, #fff 0 0.7%, #000 0 2.1%, #888 0 3.3%, #000 0 4.9%),
    repeating-conic-gradient(from 71deg at 67% 23%, #000 0 0.9%, #fff 0 2.6%, #777 0 3.8%, #fff 0 5.3%),
    repeating-conic-gradient(from 129deg at 44% 78%, #fff 0 1.1%, #222 0 2.4%, #aaa 0 4.1%, #000 0 5.9%);
  background-size:
    var(--kx-noise-size) calc(var(--kx-noise-size) * 1.4),
    calc(var(--kx-noise-size) * 1.7) var(--kx-noise-size),
    calc(var(--kx-noise-size) * 0.6) calc(var(--kx-noise-size) * 0.9);
  animation: kx-noise-grain var(--kx-noise-speed) steps(1) infinite;
  will-change: transform;
}

/* Content placed inside the component stays above the effect */
.kx-noise > * {
  position: relative;
  z-index: 2;
}

@keyframes kx-noise-drift {
  0% { transform: translate(0, 0) scale(1); }
  50% { transform: translate(var(--kx-noise-drift), calc(var(--kx-noise-drift) * -0.6)) scale(1.06); }
  100% { transform: translate(calc(var(--kx-noise-drift) * -0.8), calc(var(--kx-noise-drift) * 0.5)) scale(0.97); }
}

@keyframes kx-noise-grain {
  0%   { transform: translate(0, 0); }
  20%  { transform: translate(-7%, 4%); }
  40%  { transform: translate(5%, -6%); }
  60%  { transform: translate(-4%, -3%); }
  80%  { transform: translate(8%, 5%); }
  100% { transform: translate(-2%, 7%); }
}

@media (prefers-reduced-motion: reduce) {
  .kx-noise { --kx-noise-follow: 0.2s; }
  .kx-noise::before, .kx-noise::after { animation: none; }
}
  @property --kx-angle { syntax: "<angle>"; inherits: true; initial-value: 0deg; }
@property --kx-nx { syntax: "<number>"; inherits: true; initial-value: 0.5; }
@property --kx-ny { syntax: "<number>"; inherits: true; initial-value: 0.5; }

.kx-conic {
  /* Colors */
  --kx-conic-bg: #050706;
  --kx-conic-accent: #30d158;
  --kx-conic-light: #a8f0bd;
  --kx-conic-deep: #0b3d1e;

  /* Gradient */
  --kx-conic-intensity: 38%;
  --kx-conic-light-intensity: 14%;
  --kx-conic-size: 150%;
  --kx-conic-blur: 60px;
  --kx-conic-opacity: 0.9;
  --kx-conic-vignette: 85%;

  /* Motion */
  --kx-conic-speed: 24s;

  /* Interaction */
  --kx-conic-parallax: 40px;
  --kx-conic-spot-intensity: 8%;
  --kx-conic-spot-size: 340px;
  --kx-conic-follow: 1.2s;
  --kx-conic-ease: cubic-bezier(0.22, 1, 0.36, 1);

  position: relative; width: 100%; height: 100%; overflow: hidden; isolation: isolate;
  background:
    radial-gradient(circle var(--kx-conic-spot-size) at calc(var(--kx-nx) * 100%) calc(var(--kx-ny) * 100%), color-mix(in srgb, var(--kx-conic-accent) var(--kx-conic-spot-intensity), transparent), transparent 100%),
    var(--kx-conic-bg);
  transition: --kx-nx var(--kx-conic-follow) var(--kx-conic-ease), --kx-ny var(--kx-conic-follow) var(--kx-conic-ease);
}

/* Rotating conic light */
.kx-conic::before {
  content: ""; position: absolute; z-index: 0; pointer-events: none;
  top: 50%; left: 50%; width: var(--kx-conic-size); aspect-ratio: 1; border-radius: 50%;
  background: conic-gradient(from var(--kx-angle) at 50% 50%,
    transparent 0deg,
    color-mix(in srgb, var(--kx-conic-accent) var(--kx-conic-intensity), transparent) 60deg,
    color-mix(in srgb, var(--kx-conic-light) var(--kx-conic-light-intensity), transparent) 110deg,
    transparent 170deg,
    color-mix(in srgb, var(--kx-conic-deep) 70%, transparent) 230deg,
    color-mix(in srgb, var(--kx-conic-accent) calc(var(--kx-conic-intensity) * 0.6), transparent) 300deg,
    transparent 360deg);
  filter: blur(var(--kx-conic-blur));
  opacity: var(--kx-conic-opacity);
  translate: calc(-50% + (var(--kx-nx) - 0.5) * var(--kx-conic-parallax) * -1) calc(-50% + (var(--kx-ny) - 0.5) * var(--kx-conic-parallax) * -1);
  animation: kx-conic-spin var(--kx-conic-speed) linear infinite;
  will-change: translate;
}

/* Vignette */
.kx-conic::after {
  content: ""; position: absolute; inset: 0; z-index: 1; pointer-events: none;
  background: radial-gradient(ellipse at 50% 50%, transparent 30%, var(--kx-conic-bg) var(--kx-conic-vignette));
}

/* Content placed inside the component stays above the effect */
.kx-conic > * { position: relative; z-index: 2; }

@keyframes kx-conic-spin { to { --kx-angle: 360deg; } }
@media (prefers-reduced-motion: reduce) {
  .kx-conic { --kx-conic-follow: 0.2s; }
  .kx-conic::before { animation: none; }
}
  .kx-static {
  /* Colors */
  --kx-static-bg: #020507;
  --kx-static-accent: #1599b8;
  --kx-static-deep: #0a4a5c;
  /* KINEX green variant: --kx-static-accent: #30d158; --kx-static-deep: #0b3d1e; */

  /* Rays */
  --kx-static-angle: 135deg;
  --kx-static-intensity: 55%;
  --kx-static-ray-intensity: 38%;
  --kx-static-ray-2-intensity: 22%;
  --kx-static-blur: 28px;
  --kx-static-opacity: 1;

  /* Shape */
  --kx-static-glow-size: 55%;
  --kx-static-fade: 80%;
  --kx-static-vignette: 100%;

  position: relative; width: 100%; height: 100%; overflow: hidden; isolation: isolate;
  background-color: var(--kx-static-bg);
}

/* Diagonal rays */
.kx-static::before {
  content: ""; position: absolute; inset: -10%; z-index: 0; pointer-events: none;
  background: linear-gradient(var(--kx-static-angle),
    transparent 0%,
    color-mix(in srgb, var(--kx-static-accent) var(--kx-static-ray-intensity), transparent) 14%,
    color-mix(in srgb, var(--kx-static-deep) 70%, transparent) 26%,
    transparent 38%,
    color-mix(in srgb, var(--kx-static-accent) var(--kx-static-ray-2-intensity), transparent) 52%,
    transparent 66%,
    color-mix(in srgb, var(--kx-static-deep) 40%, transparent) 78%,
    transparent 100%);
  filter: blur(var(--kx-static-blur));
  opacity: var(--kx-static-opacity);
  -webkit-mask-image: linear-gradient(to bottom, #000 0%, #000 25%, transparent var(--kx-static-fade));
  mask-image: linear-gradient(to bottom, #000 0%, #000 25%, transparent var(--kx-static-fade));
}

/* Top-left glow + vignette */
.kx-static::after {
  content: ""; position: absolute; inset: 0; z-index: 1; pointer-events: none;
  background:
    radial-gradient(ellipse var(--kx-static-glow-size) 50% at 0% 0%, color-mix(in srgb, var(--kx-static-accent) var(--kx-static-intensity), transparent), transparent 100%),
    radial-gradient(ellipse at 50% 20%, transparent 40%, var(--kx-static-bg) var(--kx-static-vignette));
}

/* Content placed inside the component stays above the effect */
.kx-static > * { position: relative; z-index: 2; }
/* ───────────── Carousels ───────────── */
.kx-carousel--wheel{
  --_accent:var(--kx-accent, #30D158);
  --_bg:var(--kx-bg,#0b0b0d);
  --_text:var(--kx-text,#ededf0);
  --_radius:var(--kx-radius,18px);
  --_speed:var(--kx-speed,600ms);
  --_curve:var(--kx-curve,260px);
  --_step:var(--kx-step,14deg);
  --_tilt:var(--kx-tilt,.7);
  --_scale:var(--kx-scale,.07);
  --_opacity:var(--kx-opacity,.22);
  --_blur:var(--kx-blur,1.2px);
  --_shadow:var(--kx-shadow,0 30px 60px -20px rgba(0,0,0,.7));
  --_ease:cubic-bezier(.22,1,.36,1);
  --_pad:clamp(16px,5%,56px);

  position:relative;
  box-sizing:border-box;

  width:100%;
  height:100%;
  min-height:var(--kx-height,480px);

  overflow:hidden;
  container-type:inline-size;

  background:var(--_bg);
  color:var(--_text);
  border-radius:var(--_radius);
  font-family:inherit;

  user-select:none;
  touch-action:pan-y;

  cursor:grab;
  outline:none;
}
.kx-carousel--wheel:focus-visible{box-shadow:inset 0 20px 50px rgba (0,0,0,.45)}
.kx-carousel--wheel.is-dragging{cursor:grabbing;--_speed:0ms}
.kx-carousel--wheel .kx-carousel__track{
  position:absolute;
  inset:0;
  margin:0;
  padding:0;
  list-style:none;
}
.kx-carousel--wheel .kx-carousel__item{--d:0;--ad:0;--_a:calc(var(--d) * var(--_step))}
.kx-carousel--wheel .kx-carousel__caption{
  position:absolute;
  left:var(--_pad);
  top:50%;
  max-width:calc(52% - var(--_pad) - 24px);
  height:48px;
  margin:-24px 0 0;
  padding:0 0 0 70px;
  overflow:hidden;
  white-space:nowrap;
  text-overflow:ellipsis;
  border:0;
  background:none;
  color:var(--_text);
  font-family:inherit;
  font-size:clamp(20px,5cqw,34px);
  font-weight:500;
  line-height:48px;
  letter-spacing:-.02em;
  cursor:pointer;
  transform-origin:left center;
  transform:
    translate3d(calc((cos(var(--_a)) - 1) * var(--_curve)),calc(sin(var(--_a)) * var(--_curve)),0)
    rotate(calc(var(--_a) * var(--_tilt)))
    scale(calc(1 - min(var(--ad),4) * var(--_scale)));
  :calc(1 - var(--ad) * var(--_opacity));
  filter:blur(calc(var(--ad) * vopacityar(--_blur)));
  transition:transform var(--_speed) var(--_ease),opacity var(--_speed) var(--_ease),filter var(--_speed) var(--_ease),color var(--_speed);
}
.kx-carousel--wheel .kx-carousel__caption::before{
  content:"";
  position:absolute;
  left:0;
  top:14px;
  width:2px;
  height:18px;
  border-radius:3px;
  background:var(--_accent);
  transform:scaleY(0);
  transition:transform var(--_speed) var(--_ease);
}
.kx-carousel--wheel .is-active .kx-carousel__caption{color:var(--_accent)}
.kx-carousel--wheel .is-active .kx-carousel__caption::before{transform:scaleY(1)}
.kx-carousel--wheel .is-hidden .kx-carousel__caption{visibility:hidden}
.kx-carousel--wheel .kx-carousel__item img{
  position:absolute;
  right:clamp(16px,8%,120px);
  top:10%;
  width:min(48% - var(--_pad),340px);
  height:80%;
  object-fit:cover;
  border-radius:var(--_radius);
  box-shadow:var(--_shadow);
  opacity:0;
  transform:translate3d(0,calc(var(--d) * 24px),0) scale(.94);
  pointer-events:none;
  transition:transform var(--_speed) var(--_ease),opacity var(--_speed) var(--_ease);
}
.kx-carousel--wheel .kx-carousel__item.is-active img{opacity:1;transform:none}
.kx-carousel--wheel .kx-carousel__prev,
.kx-carousel--wheel .kx-carousel__next{
  position:absolute;
  bottom:16px;
  left:var(--_pad);
  width:36px;
  height:36px;
  padding:0;
  border:1px solid rgba(127,127,127,.25);
  border-radius:50%;
  background:var(--_bg);
  color:var(--_text);
  cursor:pointer;
  transition:border-color .2s,opacity .2s;
}
.kx-carousel--wheel .kx-carousel__next{left:calc(var(--_pad) + 44px)}
.kx-carousel--wheel .kx-carousel__prev::before,
.kx-carousel--wheel .kx-carousel__next::before{
  content:"";
  display:block;
  width:7px;
  height:7px;
  margin:auto;
  border:solid currentColor;
  border-width:1.5px 0 0 1.5px;
  transform:translateY(2px) rotate(45deg);
}
.kx-carousel--wheel .kx-carousel__next::before{transform:translateY(-2px) rotate(225deg)}
.kx-carousel--wheel button:hover{border-color:var(--_accent)}
.kx-carousel--wheel button:focus-visible{outline:2px solid var(--_accent);outline-offset:2px}
.kx-carousel--wheel button:disabled{opacity:.3;cursor:default}
@media (prefers-reduced-motion:reduce){
  .kx-carousel--wheel{--_speed:0ms!important}
}
  .kx-carousel--morph{--_accent:var(--kx-accent,#30D158);--_speed:var(--kx-speed,1200ms);--_auto:var(--kx-auto,5s);--_blur:var(--kx-blur,18px);--_ease:cubic-bezier(.4,0,.2,1);position:relative;box-sizing:border-box;width:100%;height:100%;min-height:var(--kx-height,600px);margin:auto;overflow:hidden;isolation:isolate;container-type:inline-size;background:var(--kx-bg,#0a0a0a);border-radius:var(--kx-radius,20px);user-select:none;touch-action:pan-y;outline:none}
.kx-carousel--morph:focus-visible{box-shadow:inset 0 0 0 2px var(--_accent)}
.kx-carousel--morph .kx-carousel__track{position:absolute;inset:0;margin:0;padding:0;list-style:none}
.kx-carousel--morph .kx-carousel__item{position:absolute;inset:0;overflow:hidden;visibility:hidden}
.kx-carousel--morph .kx-carousel__item.is-previous{visibility:visible;z-index:1}
.kx-carousel--morph .kx-carousel__item.is-active{visibility:visible;z-index:2;animation:kx-morph-in var(--_speed) var(--_ease) both}
.kx-carousel--morph .kx-carousel__item.is-previous img{transform:scale(var(--kx-scale,1.1));filter:blur(var(--_blur))}
.kx-carousel--morph .kx-carousel__item img{display:block;width:100%;height:100%;object-fit:cover;transition:transform var(--_speed) var(--_ease),filter var(--_speed) var(--_ease);-webkit-user-drag:none}
.kx-carousel--morph .kx-carousel__track::after{content:"";position:absolute;inset:55% 0 0;z-index:3;background:linear-gradient(transparent,rgba(0,0,0,.6));pointer-events:none}
.kx-carousel--morph button{padding:0;cursor:pointer}
.kx-carousel--morph button:focus-visible{outline:2px solid var(--_accent);outline-offset:2px}
.kx-carousel--morph .kx-carousel__prev,.kx-carousel--morph .kx-carousel__next{position:absolute;top:50%;left:20px;z-index:4;width:48px;height:48px;margin-top:-24px;border:1px solid rgba(255,255,255,.16);border-radius:50%;background:rgba(10,10,10,.5);color:#fff;backdrop-filter:blur(10px);transition:border-color .2s,color .2s}
.kx-carousel--morph .kx-carousel__next{left:auto;right:20px}
.kx-carousel--morph .kx-carousel__prev:hover,.kx-carousel--morph .kx-carousel__next:hover{border-color:var(--_accent);color:var(--_accent)}
.kx-carousel--morph .kx-carousel__prev::before,.kx-carousel--morph .kx-carousel__next::before{content:"";display:block;width:8px;height:8px;margin:auto;border:solid currentColor;border-width:1.5px 0 0 1.5px;transform:translateX(2px) rotate(-45deg)}
.kx-carousel--morph .kx-carousel__next::before{transform:translateX(-2px) rotate(135deg)}
.kx-carousel--morph .kx-carousel__dots{position:absolute;left:12px;right:12px;bottom:24px;z-index:4;display:flex;justify-content:safe center;gap:12px;padding:4px;overflow-x:auto;scrollbar-width:none}
.kx-carousel--morph .kx-carousel__dots button{position:relative;flex:none;width:clamp(52px,10cqw,100px);aspect-ratio:8/5;overflow:hidden;border:1px solid rgba(255,255,255,.2);border-radius:8px;background:#161616;opacity:.6;transition:opacity .3s,transform .3s}
.kx-carousel--morph .kx-carousel__dots button:hover{opacity:1;transform:translateY(-3px)}
.kx-carousel--morph .kx-carousel__dots button[aria-current="true"]{opacity:1;border-color:var(--_accent)}
.kx-carousel--morph .kx-carousel__dots img{display:block;width:100%;height:100%;object-fit:cover}
.kx-carousel--morph .kx-carousel__dots button::after{content:"";position:absolute;left:0;right:0;bottom:0;height:3px;background:var(--_accent);transform:scaleX(0);transform-origin:left}
.kx-carousel--morph .kx-carousel__dots button[aria-current="true"]::after{animation:kx-morph-progress var(--_auto) linear forwards}
@media (hover:hover){.kx-carousel--morph:has(button:hover) .kx-carousel__dots button::after{animation-play-state:paused}}
@keyframes kx-morph-in{from{opacity:0;filter:blur(var(--_blur)) saturate(1.3);transform:scale(1.08)}}
@keyframes kx-morph-progress{to{transform:scaleX(1)}}
@media (prefers-reduced-motion:reduce){.kx-carousel--morph{--_speed:1ms!important;--_blur:0px!important}.kx-carousel--morph .kx-carousel__dots button::after{animation:none!important}}
.kx-carousel--fabric{
  --_bg:var(--kx-bg,#050506);
  --_text:var(--kx-text,#ededf0);
  --_accent:var(--kx-accent,#7c6cff);
  --_radius:var(--kx-radius,4px);
  position:relative;
  box-sizing:border-box;
  width:100%;
  height:var(--kx-height,560px);
  overflow:hidden;
  container-type:inline-size;
  background:var(--_bg);
  color:var(--_text);
  user-select:none;
  touch-action:pan-y;
  cursor:grab;
  outline:none;
}
.kx-carousel--fabric:focus-visible{box-shadow:inset 0 0 0 2px var(--_accent)}
.kx-carousel--fabric.is-dragging{cursor:grabbing}
.kx-carousel--fabric .kx-carousel__track{
  position:absolute;
  inset:0 0 96px;
  margin:0;
  padding:0;
  list-style:none;
}
.kx-carousel--fabric .kx-carousel__item{
  position:absolute;
  top:50%;
  left:50%;
  height:min(var(--kx-size,320px),72cqw);
  aspect-ratio:3/4;
  translate:-50% -50%;
  transform-origin:50% 0;
}
.kx-carousel--fabric .kx-carousel__item > img{
  display:block;
  width:100%;
  height:100%;
  object-fit:cover;
  border-radius:var(--_radius);
  -webkit-user-drag:none;
}
.kx-carousel--fabric .is-cloth > img{opacity:0}
.kx-carousel--fabric .kx-cloth{
  position:absolute;
  inset:0;
  display:flex;
}
.kx-carousel--fabric .kx-cloth span{
  position:relative;
  flex:none;
  height:100%;
  margin-right:-1px;
  background-repeat:no-repeat;
}
.kx-carousel--fabric .kx-cloth span:first-child{border-radius:var(--_radius) 0 0 var(--_radius)}
.kx-carousel--fabric .kx-cloth span:last-child{margin-right:0;border-radius:0 var(--_radius) var(--_radius) 0}
.kx-carousel--fabric .kx-cloth i{
  position:absolute;
  inset:0;
  opacity:0;
  border-radius:inherit;
}

.kx-carousel--fabric .kx-carousel__caption{
  position:absolute;
  left:16px;
  right:16px;
  bottom:28px;
  display:grid;
  gap:4px;
  text-align:center;
  pointer-events:none;
}
.kx-carousel--fabric .kx-carousel__caption strong{
  font-size:clamp(20px,4cqw,30px);
  font-weight:500;
  letter-spacing:-.02em;
}
.kx-carousel--fabric .kx-carousel__caption span{font-size:14px;opacity:.55}
.kx-marquee--logos{
  --_accent:var(--kx-accent,#30D158);
  --_bg:var(--kx-bg,#0a0a0a);
  --_tile:var(--kx-tile,#141414);
  --_size:var(--kx-size,76px);
  --_gap:var(--kx-gap,56px);
  --_radius:var(--kx-radius,16px);
  --_speed:var(--kx-speed,24s);
  --_fade:var(--kx-fade,14%);
  position:relative;
  box-sizing:border-box;
  display:flex;
  align-items:center;
  width:100%;
   height:100%;
  min-height:var(--kx-height,420px);
  margin:auto;
  overflow:hidden;
  background:var(--_bg);
}
.kx-marquee--logos .kx-marquee__track{
  display:flex;
  flex:none;
  width:max-content;
  animation:kx-marquee-logos var(--_speed) linear infinite;
}
.kx-marquee--logos::before,
.kx-marquee--logos::after{
  content:"";
  position:absolute;
  top:0;
  bottom:0;
  z-index:1;
  width:var(--_fade);
  pointer-events:none;
}
.kx-marquee--logos::before{left:0;background:linear-gradient(90deg,var(--_bg),transparent)}
.kx-marquee--logos::after{right:0;background:linear-gradient(270deg,var(--_bg),transparent)}
.kx-marquee--logos:hover .kx-marquee__track{animation-play-state:paused}
.kx-marquee--logos .kx-marquee__group{
  display:flex;
  flex:none;
  margin:0;
  padding:0;
  list-style:none;
}
.kx-marquee--logos .kx-marquee__item{
  display:grid;
  place-items:center;
  flex:none;
  box-sizing:border-box;
  width:var(--_size);
  height:var(--_size);
  margin-right:var(--_gap);
  border:1px solid rgba(255,255,255,.08);
  border-radius:var(--_radius);
  background:var(--_tile);
  transition:transform .35s cubic-bezier(.22,1,.36,1),border-color .35s;
}
.kx-marquee--logos .kx-marquee__item:hover{
  border-color:var(--_accent);
  transform:translateY(-4px);
}
.kx-marquee--logos .kx-marquee__item img,
.kx-marquee--logos .kx-marquee__icon{
  grid-area:1 / 1;
  width:52%;
  height:52%;
}
.kx-marquee--logos .kx-marquee__item img{object-fit:contain}
.kx-marquee--logos .kx-marquee__icon{
  display:none;
  background:var(--_accent);
  -webkit-mask:center / contain no-repeat;
  mask:center / contain no-repeat;
}
.kx-marquee--logos .is-masked img{opacity:0}
.kx-marquee--logos .is-masked .kx-marquee__icon{display:block}
@keyframes kx-marquee-logos{
  to{transform:translate3d(-50%,0,0)}
}
@media (prefers-reduced-motion:reduce){
  .kx-marquee--logos .kx-marquee__track{animation:none}
}
  .kx-carousel--horizon{
  --_accent:var(--kx-accent,#30D158);
  --_bg:var(--kx-bg,#0a0a0a);
  --_text:var(--kx-text,#f5f5f7);
  --_radius:var(--kx-radius,14px);
  --_fade:var(--kx-fade,24%);
  position:relative;
  box-sizing:border-box;
  display:flex;
  flex-direction:column;
  justify-content:center;
  align-items:center;
  width:100%;
  height:100%;
  min-height:var(--kx-height,640px);
  margin:auto;
  overflow:hidden;
  isolation:isolate;
  background:var(--_bg);
  color:var(--_text);
  text-align:center;
  user-select:none;
  touch-action:pan-y;
  cursor:grab;
  outline:none;
}
.kx-carousel--horizon:focus-visible{box-shadow:inset 0 0 0 2px var(--_accent)}
.kx-carousel--horizon.is-dragging{cursor:grabbing}
.kx-carousel--horizon .kx-carousel__title{
  margin:0;
  padding:0 16px;
  font-size:clamp(30px,5vw,58px);
  font-weight:600;
  line-height:1.05;
  letter-spacing:-.035em;
}
.kx-carousel--horizon .kx-carousel__title em{
  display:block;
  font-style:normal;
  color:var(--_accent);
}
.kx-carousel--horizon .kx-carousel__caption{
  max-width:36ch;
  margin:0;
  padding:0 16px;
  font-size:15px;
  line-height:1.6;
  opacity:.55;
}
.kx-carousel--horizon .kx-carousel__track{display:none}
.kx-carousel--horizon .kx-carousel__stage{
  position:relative;
  flex:none;
  width:100%;
  margin:12px 0;
}
.kx-carousel--horizon .kx-carousel__stage::after{
  content:"";
  position:absolute;
  inset:-30px 0;
  z-index:1;
  pointer-events:none;
  background:linear-gradient(90deg,var(--_bg),transparent var(--_fade),transparent calc(100% - var(--_fade)),var(--_bg));
}
.kx-carousel--horizon .kx-carousel__stage span{
  position:absolute;
  top:50%;
  left:50%;
  background-repeat:no-repeat;
  backface-visibility:hidden;
}
.kx-carousel--horizon .kx-carousel__stage .is-first{border-radius:var(--_radius) 0 0 var(--_radius)}
.kx-carousel--horizon .kx-carousel__stage .is-last{border-radius:0 var(--_radius) var(--_radius) 0}
.kx-carousel--fan{
  --_accent:var(--kx-accent,#30D158);
  --_bg:var(--kx-bg,#0a0a0a);
  --_radius:var(--kx-radius,22px);
  --_angle:var(--kx-angle,8deg);
  --_arc:var(--kx-arc,4);
  --_dim:var(--kx-dim,.12);
  --_speed:var(--kx-speed,600ms);
  --_ease:cubic-bezier(.22,1,.36,1);
  position:relative;
  box-sizing:border-box;
  width:100%;
  height:100%;
  min-height:var(--kx-height,580px);
  margin:auto;
  overflow:hidden;
  isolation:isolate;
  container-type:inline-size;
  background:var(--_bg);
  user-select:none;
  touch-action:pan-y;
  outline:none;
}
.kx-carousel--fan:focus-visible{box-shadow:inset 0 0 0 2px var(--_accent)}
.kx-carousel--fan.is-dragging{cursor:grabbing;--_speed:120ms}
.kx-carousel--fan .kx-carousel__track{
  position:absolute;
  inset:0 0 88px;
  margin:0;
  padding:0;
  list-style:none;
}
.kx-carousel--fan .kx-carousel__item{
  --_w:min(var(--kx-size,240px),56cqw);
  --d:0;
  --ad:0;
  --push:0;
  --lift:0px;
  position:absolute;
  top:50%;
  left:50%;
  width:var(--_w);
  aspect-ratio:2/3;
  margin:calc(var(--_w) * -.75) 0 0 calc(var(--_w) / -2);
  overflow:hidden;
  border-radius:var(--_radius);
  background:#161616;
  box-shadow:var(--kx-shadow,0 24px 50px -20px rgba(0,0,0,.85));
  cursor:pointer;
  transform-origin:50% calc(var(--_w) * var(--_arc));
  transform:rotate(calc(var(--d) * var(--_angle) + var(--push) * 1deg)) translateY(var(--lift));
  transition:transform var(--_speed) var(--_ease),opacity var(--_speed) var(--_ease),filter var(--_speed) var(--_ease);
  filter:brightness(calc(1 - var(--ad) * var(--_dim)));
}
.kx-carousel--fan .kx-carousel__item::after{
  content:"";
  position:absolute;
  inset:0;
  border:1px solid rgba(255,255,255,.12);
  border-radius:inherit;
  transition:border-color .3s;
}
.kx-carousel--fan .kx-carousel__item.is-active{--lift:-16px}
.kx-carousel--fan .kx-carousel__item.is-active::after{border:2px solid var(--_accent)}
.kx-carousel--fan .kx-carousel__item.is-hover{--lift:-30px;filter:none}
.kx-carousel--fan .kx-carousel__item.is-hidden{opacity:0;pointer-events:none}
.kx-carousel--fan .kx-carousel__item img{
  display:block;
  width:100%;
  height:100%;
  object-fit:cover;
  -webkit-user-drag:none;
}
.kx-carousel--fan .kx-carousel__controls{
  position:absolute;
  bottom:24px;
  left:0;
  right:0;
  display:flex;
  justify-content:center;
  align-items:center;
  gap:16px;
}
.kx-carousel--fan .kx-carousel__prev,
.kx-carousel--fan .kx-carousel__next{
  flex:none;
  width:42px;
  height:42px;
  padding:0;
  border:1px solid rgba(255,255,255,.12);
  border-radius:50%;
  background:#141414;
  color:#f5f5f7;
  cursor:pointer;
  transition:border-color .2s,color .2s;
}
.kx-carousel--fan .kx-carousel__prev::before,
.kx-carousel--fan .kx-carousel__next::before{
  content:"";
  display:block;
  width:7px;
  height:7px;
  margin:auto;
  border:solid currentColor;
  border-width:1.5px 0 0 1.5px;
  transform:translateX(2px) rotate(-45deg);
}
.kx-carousel--fan .kx-carousel__next::before{transform:translateX(-2px) rotate(135deg)}
.kx-carousel--fan .kx-carousel__controls > button:hover{border-color:var(--_accent);color:var(--_accent)}
.kx-carousel--fan button:focus-visible{outline:2px solid var(--_accent);outline-offset:2px}
.kx-carousel--fan .kx-carousel__dots{display:flex;gap:2px}
.kx-carousel--fan .kx-carousel__dots button{
  display:grid;
  place-items:center;
  width:16px;
  height:24px;
  padding:0;
  border:0;
  background:none;
  cursor:pointer;
}
.kx-carousel--fan .kx-carousel__dots button::before{
  content:"";
  width:7px;
  height:7px;
  border-radius:7px;
  background:rgba(255,255,255,.22);
  transition:width .3s var(--_ease),background-color .3s;
}
.kx-carousel--fan .kx-carousel__dots button[aria-current="true"]{width:28px}
.kx-carousel--fan .kx-carousel__dots button[aria-current="true"]::before{width:20px;background:var(--_accent)}
@media (prefers-reduced-motion:reduce){
  .kx-carousel--fan{--_speed:0ms!important}
}
  .kx-carousel--orbit{
  --_accent:var(--kx-accent,#30D158);
  --_bg:var(--kx-bg,#0a0a0a);
  --_text:var(--kx-text,#f5f5f7);
  --_radius:var(--kx-radius,12px);
  --_step:var(--kx-step,20deg);
  --_dim:var(--kx-dim,.2);
  --_speed:var(--kx-speed,700ms);
  --_ease:cubic-bezier(.22,1,.36,1);
  position:relative;
  box-sizing:border-box;
  width:100%;
  height:100%;
  min-height:var(--kx-height,620px);
  margin:auto;
  overflow:hidden;
  isolation:isolate;
  container-type:inline-size;
  background:var(--_bg);
  color:var(--_text);
  user-select:none;
  outline:none;
}
.kx-carousel--orbit:focus-visible{box-shadow:inset 0 0 0 2px var(--_accent)}
.kx-carousel--orbit.is-dragging{--_speed:120ms}
.kx-carousel--orbit .kx-carousel__track,
.kx-carousel--orbit .kx-carousel__caption{
  --_w:min(var(--kx-size,230px),38cqw);
  --_x:8cqw;
}
.kx-carousel--orbit .kx-carousel__track{
  position:absolute;
  top:0;
  bottom:0;
  left:0;
  width:calc(var(--_x) + var(--_w));
  margin:0;
  padding:0;
  list-style:none;
  touch-action:none;
  cursor:grab;
}
.kx-carousel--orbit .kx-carousel__item{
  --d:0;
  --ad:0;
  position:absolute;
  left:var(--_x);
  top:50%;
  width:var(--_w);
  aspect-ratio:8/5;
  margin-top:calc(var(--_w) * -.3125);
  overflow:hidden;
  border-radius:var(--_radius);
  background:#161616;
  cursor:pointer;
  transform-origin:calc(var(--_w) / 2 - min(var(--kx-curve,520px),110cqw)) 50%;
  transform:rotate(calc(var(--d) * var(--_step)));
  filter:brightness(calc(1 - var(--ad) * var(--_dim)));
  transition:transform var(--_speed) var(--_ease),filter var(--_speed) var(--_ease),opacity var(--_speed);
}
.kx-carousel--orbit .kx-carousel__item::after{
  content:"";
  position:absolute;
  inset:0;
  border:1.5px solid var(--_accent);
  border-radius:inherit;
  opacity:0;
  transition:opacity var(--_speed);
}
.kx-carousel--orbit .kx-carousel__item.is-active::after{opacity:1}
.kx-carousel--orbit .kx-carousel__item.is-hidden{opacity:0;pointer-events:none}
.kx-carousel--orbit .kx-carousel__item img{
  display:block;
  width:100%;
  height:100%;
  object-fit:cover;
  -webkit-user-drag:none;
}
.kx-carousel--orbit .kx-carousel__caption{
  position:absolute;
  top:50%;
  left:calc(var(--_x) + var(--_w) + clamp(20px,4cqw,56px));
  right:20px;
  transform:translateY(-50%);
}
.kx-carousel--orbit .kx-carousel__caption p{margin:0}
.kx-carousel--orbit .kx-carousel__count{
  font-size:14px;
  letter-spacing:.14em;
  font-variant-numeric:tabular-nums;
}
.kx-carousel--orbit .kx-carousel__count b{font-weight:600;color:var(--_accent)}
.kx-carousel--orbit .kx-carousel__count span{opacity:.5}
.kx-carousel--orbit h2{
  margin:14px 0;
  font-size:clamp(28px,6cqw,68px);
  font-weight:600;
  line-height:1.05;
  letter-spacing:-.035em;
}
.kx-carousel--orbit .kx-carousel__meta{font-size:15px;opacity:.55}
.kx-carousel--orbit .is-a h2,
.kx-carousel--orbit .is-a .kx-carousel__meta{animation:kx-orbit-a .6s var(--_ease) both}
.kx-carousel--orbit .is-b h2,
.kx-carousel--orbit .is-b .kx-carousel__meta{animation:kx-orbit-b .6s var(--_ease) both}
.kx-carousel--orbit .kx-carousel__controls{display:flex;gap:10px;margin-top:32px}
.kx-carousel--orbit button{
  width:42px;
  height:42px;
  padding:0;
  border:1px solid rgba(255,255,255,.14);
  border-radius:50%;
  background:none;
  color:inherit;
  cursor:pointer;
  transition:border-color .2s,color .2s;
}
.kx-carousel--orbit button:hover{border-color:var(--_accent);color:var(--_accent)}
.kx-carousel--orbit button:focus-visible{outline:2px solid var(--_accent);outline-offset:2px}
.kx-carousel--orbit button::before{
  content:"";
  display:block;
  width:7px;
  height:7px;
  margin:auto;
  border:solid currentColor;
  border-width:1.5px 0 0 1.5px;
  transform:translateY(2px) rotate(45deg);
}
.kx-carousel--orbit .kx-carousel__next::before{transform:translateY(-2px) rotate(225deg)}
@keyframes kx-orbit-a{from{opacity:0;transform:translateY(16px)}}
@keyframes kx-orbit-b{from{opacity:0;transform:translateY(16px)}}
@media (prefers-reduced-motion:reduce){
  .kx-carousel--orbit{--_speed:0ms!important}
  .kx-carousel--orbit .kx-carousel__caption *{animation:none!important}
}
  .kx-carousel--ring{
  --_accent:var(--kx-accent,#30D158);
  --_bg:var(--kx-bg,#0a0a0a);
  --_text:var(--kx-text,#f5f5f7);
  --_radius:var(--kx-radius,18px);
  position:relative;
  box-sizing:border-box;
  display:flex;
  flex-direction:column;
  width:100%;
  height:100%;
  min-height:var(--kx-height,680px);
  margin:auto;
  padding:32px 0 24px;
  overflow:hidden;
  isolation:isolate;
  container-type:inline-size;
  background:var(--_bg);
  color:var(--_text);
  text-align:center;
  user-select:none;
  outline:none;
}
.kx-carousel--ring:focus-visible{box-shadow:inset 0 0 0 2px var(--_accent)}
.kx-carousel--ring .kx-carousel__header h2{
  margin:0 0 6px;
  font-size:clamp(28px,4cqw,44px);
  font-weight:600;
  letter-spacing:-.03em;
}
.kx-carousel--ring .kx-carousel__header em{font-style:normal;color:var(--_accent)}
.kx-carousel--ring .kx-carousel__header p{margin:0;font-size:14px;opacity:.5}
.kx-carousel--ring .kx-carousel__track{
  position:relative;
  flex:1;
  margin:0;
  padding:0;
  list-style:none;
  perspective:var(--kx-depth,1600px);
  touch-action:pan-y;
  cursor:grab;
}
.kx-carousel--ring.is-dragging .kx-carousel__track{cursor:grabbing}
.kx-carousel--ring .kx-carousel__item{
  --_w:min(var(--kx-size,300px),64cqw);
  position:absolute;
  top:50%;
  left:50%;
  width:var(--_w);
  aspect-ratio:3/4;
  margin:calc(var(--_w) / -1.5) 0 0 calc(var(--_w) / -2);
  overflow:hidden;
  border-radius:var(--_radius);
  background:#161616;
  text-align:left;
  cursor:pointer;
}
.kx-carousel--ring .kx-carousel__item img{
  display:block;
  width:100%;
  height:100%;
  object-fit:cover;
  -webkit-user-drag:none;
}
.kx-carousel--ring .kx-carousel__item::after{
  content:"";
  position:absolute;
  inset:0;
  border:1px solid rgba(255,255,255,.12);
  border-radius:inherit;
  transition:border-color .4s;
}
.kx-carousel--ring .kx-carousel__item.is-active::after{border:2px solid var(--_accent)}
.kx-carousel--ring figcaption{
  position:absolute;
  left:0;
  right:0;
  bottom:0;
  display:grid;
  gap:4px;
  padding:64px 22px 22px;
  background:linear-gradient(transparent,rgba(0,0,0,.82));
  color:#fff;
  opacity:0;
  transform:translateY(10px);
  transition:opacity .4s,transform .5s cubic-bezier(.22,1,.36,1);
}
.kx-carousel--ring .is-active figcaption{opacity:1;transform:none}
.kx-carousel--ring figcaption strong{font-size:22px;font-weight:600;letter-spacing:-.02em}
.kx-carousel--ring figcaption span{font-size:13px;opacity:.75}
.kx-carousel--ring figcaption small{margin-top:6px;font-size:12px;color:var(--_accent)}
.kx-carousel--ring .kx-carousel__controls{
  display:flex;
  justify-content:center;
  align-items:center;
  gap:18px;
}
.kx-carousel--ring .kx-carousel__count{
  min-width:64px;
  font-size:13px;
  letter-spacing:.12em;
  font-variant-numeric:tabular-nums;
  opacity:.6;
}
.kx-carousel--ring button{
  width:42px;
  height:42px;
  padding:0;
  border:1px solid rgba(255,255,255,.14);
  border-radius:50%;
  background:none;
  color:inherit;
  cursor:pointer;
  transition:border-color .2s,color .2s;
}
.kx-carousel--ring button:hover{border-color:var(--_accent);color:var(--_accent)}
.kx-carousel--ring button:focus-visible{outline:2px solid var(--_accent);outline-offset:2px}
.kx-carousel--ring button::before{
  content:"";
  display:block;
  width:7px;
  height:7px;
  margin:auto;
  border:solid currentColor;
  border-width:1.5px 0 0 1.5px;
  transform:translateX(2px) rotate(-45deg);
}
.kx-carousel--ring .kx-carousel__next::before{transform:translateX(-2px) rotate(135deg)}
.kx-carousel--box{--_accent:var(--kx-accent,#30D158);--_w:min(var(--kx-size,420px),72cqw);--lift:0px;position:relative;box-sizing:border-box;width:100%;height:100%;min-height:var(--kx-height,520px);margin:auto;overflow:hidden;isolation:isolate;container-type:inline-size;background:var(--kx-bg,#0a0a0a);color:var(--kx-text,#f5f5f7);user-select:none;outline:none}
.kx-carousel--box:focus-visible{box-shadow:inset 0 0 0 2px var(--_accent)}
.kx-carousel--box .kx-carousel__track{position:absolute;inset:0 0 80px;margin:0;padding:0;list-style:none;perspective:var(--kx-depth,1200px);touch-action:pan-y;cursor:grab}
.kx-carousel--box.is-dragging .kx-carousel__track{cursor:grabbing}
.kx-carousel--box .kx-carousel__item{position:absolute;top:50%;left:50%;width:var(--_w);aspect-ratio:4/3;margin:calc(var(--_w) * -.375) 0 0 calc(var(--_w) / -2);overflow:hidden;border-radius:var(--kx-radius,6px);background:#161616;visibility:hidden;backface-visibility:hidden;transform:translateZ(calc(var(--_w) / -2 - var(--lift))) rotateY(var(--a,0deg)) translateZ(calc(var(--_w) / 2))}
.kx-carousel--box .kx-carousel__item.is-visible{visibility:visible}
.kx-carousel--box .kx-carousel__item img{display:block;width:100%;height:100%;object-fit:cover;filter:brightness(var(--light,1));-webkit-user-drag:none}
.kx-carousel--box .kx-carousel__controls{position:absolute;left:0;right:0;bottom:28px;display:flex;justify-content:center;gap:10px}
.kx-carousel--box button{padding:8px 18px;border:1px solid rgba(255,255,255,.16);border-radius:99px;background:none;color:inherit;font:inherit;font-size:14px;cursor:pointer;transition:border-color .2s,color .2s}
.kx-carousel--box button:hover{border-color:var(--_accent);color:var(--_accent)}
.kx-carousel--box button:focus-visible{outline:2px solid var(--_accent);outline-offset:2px}
.kx-marquee--curve{
  --_bg:var(--kx-bg,#050506);
  --_accent:var(--kx-accent,#7c6cff);
  --_size:var(--kx-size,190px);
  --_gap:var(--kx-gap,16px);
  --_radius:var(--kx-radius,14px);
  --_speed:var(--kx-speed,40s);
  --_curve:var(--kx-curve,9deg);
  --_tilt:var(--kx-tilt,8deg);
  --_angle:var(--kx-angle,-6deg);
  --_opacity:var(--kx-opacity,.65);
  --_scale:var(--kx-scale,1.04);
  position:relative;
  box-sizing:border-box;
  width:100%;
  height:var(--kx-height,560px);
  overflow:hidden;
  isolation:isolate;
  background:var(--_bg);
  perspective:1200px;
}
.kx-marquee--curve::after{
  content:"";
  position:absolute;
  inset:0;
  z-index:1;
  pointer-events:none;
  background:
    linear-gradient(var(--_bg),transparent 22%,transparent 78%,var(--_bg)),
    linear-gradient(90deg,var(--_bg),transparent 16%,transparent 84%,var(--_bg));
}
.kx-marquee--curve .kx-marquee__track{display:contents}
.kx-marquee--curve .kx-marquee__col{
  --_r:calc((var(--_size) + var(--_gap)) / (2 * sin(var(--_curve) / 2)));
  --_a:calc(var(--n) * var(--_curve));
  position:absolute;
  top:-20%;
  left:calc(50% - var(--_size) / 2);
  width:var(--_size);
  height:140%;
  transform:
    rotateX(calc(var(--_tilt) - var(--py,0) * 3deg))
    rotateY(calc(var(--px,0) * 4deg))
    rotateZ(var(--_angle))
    translate3d(calc(sin(var(--_a)) * var(--_r)),0,calc((1 - cos(var(--_a))) * var(--_r)))
    rotateY(calc(var(--_a) * -1));
  transition:transform .8s cubic-bezier(.22,1,.36,1);
}
.kx-marquee--curve .kx-marquee__lane{
  animation:kx-marquee-curve calc(var(--_speed) * var(--k)) linear infinite;
  animation-delay:calc(var(--_speed) * var(--o) * -1);
}
.kx-marquee--curve .kx-marquee__col:nth-child(even) .kx-marquee__lane{animation-direction:reverse}
.kx-marquee--curve .kx-marquee__col:hover .kx-marquee__lane{animation-play-state:paused}
.kx-marquee--curve .kx-marquee__item{
  margin:0 0 var(--_gap);
  aspect-ratio:10/13;
  overflow:hidden;
  border-radius:var(--_radius);
  opacity:var(--_opacity);
  box-shadow:var(--kx-shadow,0 18px 40px -18px rgba(0,0,0,.8));
  transition:opacity .35s,transform .35s cubic-bezier(.22,1,.36,1),box-shadow .35s;
}
.kx-marquee--curve .kx-marquee__item img{
  display:block;
  width:100%;
  height:100%;
  object-fit:cover;
}
.kx-marquee--curve .kx-marquee__item:hover{
  opacity:1;
  transform:scale(var(--_scale));
  box-shadow:0 0 0 1px var(--_accent),0 24px 50px -18px rgba(0,0,0,.9);
}
@keyframes kx-marquee-curve{
  to{transform:translate3d(0,-50%,0)}
}
@media (max-width:600px){
  .kx-marquee--curve{--_size:calc(var(--kx-size,190px) * .65)}
}
@media (prefers-reduced-motion:reduce){
  .kx-marquee--curve .kx-marquee__lane{animation:none}
  .kx-marquee--curve .kx-marquee__col{transition:none}
}




/* ───────────── loaders ───────────── */
.kx-arc{--kx-size:54px;--kx-accent:#30d158;--kx-speed:1.05s;display:inline-block;width:var(--kx-size);height:var(--kx-size);border-radius:50%;background:conic-gradient(from 0deg,#0000 0 58%,var(--kx-accent) 96% 100%);-webkit-mask:radial-gradient(farthest-side,#0000 calc(100% - 4px),#000 calc(100% - 3.5px));mask:radial-gradient(farthest-side,#0000 calc(100% - 4px),#000 calc(100% - 3.5px));animation:kx-arc-spin var(--kx-speed) cubic-bezier(.55,.15,.45,.85) infinite;filter:drop-shadow(0 0 6px color-mix(in srgb,var(--kx-accent) 45%,transparent))}
@keyframes kx-arc-spin{to{transform:rotate(360deg)}}
.kx-dots{--kx-size:9px;--kx-gap:.42rem;--kx-accent:#30d158;--kx-speed:1.15s;display:inline-flex;align-items:center;gap:var(--kx-gap)}
.kx-dots i{display:block;width:var(--kx-size);height:var(--kx-size);border-radius:50%;background:var(--kx-accent);animation:kx-dots-b var(--kx-speed) ease-in-out infinite}
.kx-dots i:nth-child(2){animation-delay:.14s}
.kx-dots i:nth-child(3){animation-delay:.28s}
@keyframes kx-dots-b{0%,100%{transform:translateY(0) scale(.84);opacity:.45}42%{transform:translateY(-.5rem) scale(1);opacity:1}}
.kx-sk{--kx-bg:#0f0f15;--kx-sh:#1c1c25;--kx-hi:#2a2a37;--kx-radius:16px;--kx-speed:1.5s;display:flex;gap:1rem;box-sizing:border-box;width:100%;max-width:340px;padding:1rem;border-radius:var(--kx-radius);background:var(--kx-bg);border:1px solid #ffffff0f;font-family:inherit}
.kx-sk i{display:block;border-radius:8px;background:linear-gradient(100deg,var(--kx-sh) 28%,var(--kx-hi) 50%,var(--kx-sh) 72%) 0 0/220% 100%;animation:kx-sk-sweep var(--kx-speed) linear infinite}
.kx-sk-thumb{flex:none;width:64px;height:64px;border-radius:14px}
.kx-sk-lines{display:flex;flex:1;flex-direction:column;justify-content:center;gap:.55rem}
.kx-sk-lines i{height:.6rem}
.kx-sk-lines i:nth-child(1){width:60%}
.kx-sk-lines i:nth-child(2){width:100%}
.kx-sk-lines i:nth-child(3){width:76%}
@keyframes kx-sk-sweep{to{background-position:-220% 0}}
.kx-rp{--kx-size:64px;--kx-accent:#30d158;--kx-speed:2.4s;position:relative;display:inline-grid;place-items:center;width:var(--kx-size);height:var(--kx-size)}
.kx-rp i{position:absolute;width:100%;height:100%;border-radius:50%;border:1.5px solid var(--kx-accent);opacity:0;animation:kx-rp-pulse var(--kx-speed) cubic-bezier(.2,.7,.3,1) infinite}
.kx-rp i:nth-child(2){animation-delay:calc(var(--kx-speed)/3)}
.kx-rp i:nth-child(3){animation-delay:calc(var(--kx-speed)/3*2)}
.kx-rp::after{content:'';width:18%;height:18%;border-radius:50%;background:var(--kx-accent);box-shadow:0 0 14px color-mix(in srgb,var(--kx-accent) 65%,transparent)}
@keyframes kx-rp-pulse{0%{transform:scale(.15);opacity:0}28%{opacity:.9}100%{transform:scale(1);opacity:0}}` }));


  // flip-card: the user's own <div data-front> and <div data-back> become the two faces
  const flip = el => {
    const face = (cls, src) => { const d = document.createElement('div'); d.className = 'kx-face ' + cls; if (src) d.append(...src.childNodes); return d; };
    const front = face('kx-front', el.querySelector(':scope > [data-front]')), back = face('kx-back', el.querySelector(':scope > [data-back]'));
    const inner = document.createElement('div');
    inner.className = 'kx-inner';
    inner.append(front, back);
    el.replaceChildren(inner);
    el.classList.add('kx-card');
    el.tabIndex = 0;
    if (!el.hasAttribute('aria-label')) el.setAttribute('aria-label', 'Flip card, press Enter to flip');
    const set = v => { el.classList.toggle('kx-flipped', v); front.inert = v; back.inert = !v; };
    const toggle = () => set(!el.classList.contains('kx-flipped'));
    set(false);
    el.addEventListener('click', e => { if (!e.target.closest('a,button')) toggle(); });
    el.addEventListener('keydown', e => { if (e.target === el && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toggle(); } });
  };

  // every other component: its CSS classes plus its interaction
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches, FOLLOW = ['tilt-card', 'holo-card', 'magnetic-btn', 'dock-nav', 'spot-grid-bg'];
  const SPEC = {
    'tilt-card': [["kx-tilt"], c=>{const s=(k,v)=>c.style.setProperty(k,v);
   c.onpointermove=e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height,m=parseFloat(getComputedStyle(c).getPropertyValue('--kx-tilt'))||14;
    c.classList.add('kx-on');s('--ry',(x-.5)*2*m+'deg');s('--rx',(.5-y)*2*m+'deg');s('--gx',x*100+'%');s('--gy',y*100+'%');s('--s',1.04)};
   c.onpointerleave=()=>{c.classList.remove('kx-on');['--rx','--ry','--s'].forEach(p=>c.style.removeProperty(p))}}],
    'holo-card': [["kx-holo"], c=>{c.onpointermove=e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    c.classList.add('kx-on');c.style.setProperty('--hx',(1-x)*60+20+'%');c.style.setProperty('--gx',x*100+'%');c.style.setProperty('--gy',y*100+'%')};
   c.onpointerleave=()=>c.classList.remove('kx-on')}],
    'shimmer-btn': [["kx-b","kx-b-shimmer"], b => kxTrack(b)],
    'magnetic-btn': [["kx-b","kx-b-magnetic"], b => { const f = e => { if (!b.isConnected) return removeEventListener('pointermove', f); const r = b.getBoundingClientRect(), dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height / 2, near = Math.hypot(dx, dy) < Math.max(r.width, r.height) / 2 + 60, p = parseFloat(kxVar(b, '--kx-pull')) || .35; b.style.setProperty('--tx', near ? dx * p + 'px' : '0px'); b.style.setProperty('--ty', near ? dy * p + 'px' : '0px') }; addEventListener('pointermove', f) }],
    'ripple-btn': [["kx-b","kx-b-ripple"], b => b.addEventListener('click', e => { const r = b.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2, s = document.createElement('span'); s.className = 'kx-rip'; s.style.cssText = `width:${d}px;height:${d}px;left:${e.detail ? e.clientX - r.left : r.width / 2}px;top:${e.detail ? e.clientY - r.top : r.height / 2}px`; b.append(s); s.onanimationend = () => s.remove() })],
    'neon-btn': [["kx-b","kx-b-neon"], b => { kxTrack(b); b.addEventListener('click', () => { b.classList.remove('kx-ping'); void b.offsetWidth; b.classList.add('kx-ping') }) }],
    'confetti-btn': [["kx-b","kx-b-confetti"], b => b.addEventListener('click', e => { const r = b.getBoundingClientRect(), n = +kxVar(b, '--kx-count') || 22, x = e.detail ? e.clientX - r.left : r.width / 2, y = e.detail ? e.clientY - r.top : r.height / 2, cols = [kxVar(b, '--kx-p1'), kxVar(b, '--kx-p2'), kxVar(b, '--kx-bg'), '#fff']; for (let i = 0; i < n; i++) { const s = document.createElement('i'), a = Math.random() * 6.283, d = 50 + Math.random() * 70; s.className = 'kx-cf'; s.style.cssText = `left:${x}px;top:${y}px;background:${cols[i % 4]}`; b.append(s); s.animate([{ transform: 'translate(-50%,-50%) rotate(0)', opacity: 1 }, { transform: `translate(calc(-50% + ${Math.cos(a) * d}px),calc(-50% + ${Math.sin(a) * d + 30}px)) rotate(${Math.random() * 720}deg)`, opacity: 0 }], { duration: 600 + Math.random() * 400, easing: 'cubic-bezier(.2,.8,.3,1)' }).onfinish = () => s.remove() } })],
    'progress-btn': [["kx-b","kx-b-progress"], b => b.addEventListener('click', () => { if (b.classList.contains('kx-run')) return; const t = (parseFloat(kxVar(b, '--kx-time')) || 1.6) * 1000, html = b.innerHTML; b.classList.add('kx-run'); b.textContent = b.dataset.loading || 'Loading\u2026'; setTimeout(() => { b.classList.add('kx-done'); b.textContent = b.dataset.done || 'Done \u2713' }, t); setTimeout(() => { b.classList.remove('kx-run', 'kx-done'); b.innerHTML = html }, t + 1300) })],
    'keycap-btn': [["kx-b","kx-b-keycap"], null],
    'sticker-btn': [["kx-b","kx-b-sticker"], null],
    'hold-btn': [["kx-b","kx-b-hold"], b => {
      let timer, back;
      const stop = () => { clearTimeout(timer); clearTimeout(back) };
      const reset = () => { b.classList.remove('kx-holding', 'kx-held'); if (b.dataset.kxLabel) { b.textContent = b.dataset.kxLabel; delete b.dataset.kxLabel } };
      const start = e => {
        if (b.disabled || b.classList.contains('kx-held')) return;
        if (e.type === 'keydown' && e.key !== ' ' && e.key !== 'Enter') return;
        stop(); b.classList.remove('kx-held');
        if (!b.dataset.kxLabel) b.dataset.kxLabel = b.textContent;
        b.classList.add('kx-holding');
        timer = setTimeout(() => { b.classList.remove('kx-holding'); b.classList.add('kx-held'); b.textContent = b.dataset.done || 'Confirmed'; back = setTimeout(reset, 1400) }, (parseFloat(kxVar(b, '--kx-time')) || 1.2) * 1000)
      };
      const end = () => { clearTimeout(timer); if (!b.classList.contains('kx-held')) b.classList.remove('kx-holding') };
      b.addEventListener('pointerdown', start); b.addEventListener('pointerup', end); b.addEventListener('pointerleave', end); b.addEventListener('pointercancel', end);
      b.addEventListener('keydown', start); b.addEventListener('keyup', e => { (e.key === ' ' || e.key === 'Enter') && end() });
      b.addEventListener('contextmenu', e => e.preventDefault()) }],
    'liquid-text': [["kx-tx-liquid"], null],
    'press-text': [["kx-tx-press"], null],
    'print-text': [["kx-tx-print"], null],
    'flap-text': [["kx-tx-flap"], el => {
      let busy = false; const quiet = matchMedia('(prefers-reduced-motion:reduce)').matches;
      el.addEventListener('pointerenter', () => {
        if (busy || quiet) return; const txt = el.textContent; if (!txt.trim()) return; busy = true;
        const cells = [...txt].map(ch => { const s = document.createElement('span'); s.className = 'kx-flap'; s.textContent = ch; return s });
        el.textContent = ''; el.append(...cells);
        const gap = Math.max(40, Math.min(90, 520 / cells.length));
        cells.forEach((c, i) => setTimeout(() => { c.classList.add('kx-flip'); setTimeout(() => { c.textContent = txt[i]; c.classList.remove('kx-flip') }, 150) }, i * gap));
        setTimeout(() => { el.textContent = txt; busy = false }, cells.length * gap + 430)
      });
      el.addEventListener('focus', () => el.dispatchEvent(new PointerEvent('pointerenter'))) }],
    'scramble-text': [["kx-tx-scramble"], el => {
      const glyphs = '!<>-_\\/[]{}=+*^?#$%&@'; let busy = false; const quiet = matchMedia('(prefers-reduced-motion:reduce)').matches;
      el.addEventListener('pointerenter', () => {
        if (busy || quiet) return; const txt = el.textContent; if (!txt.trim()) return; busy = true;
        const n = txt.length, ms = Math.min(900, 260 + n * 30), t0 = performance.now();
        const step = now => { const p = Math.min(1, (now - t0) / ms), lock = Math.floor(p * n * 1.7);
          el.textContent = [...txt].map((ch, i) => ch === ' ' ? ' ' : (i < lock ? ch : glyphs[Math.random() * glyphs.length | 0])).join('');
          if (p < 1) requestAnimationFrame(step); else { el.textContent = txt; busy = false } };
        requestAnimationFrame(step)
      });
      el.addEventListener('focus', () => el.dispatchEvent(new PointerEvent('pointerenter'))) }],
    'wave-text': [["kx-tx-wave"], el => {
      let busy = false; const quiet = matchMedia('(prefers-reduced-motion:reduce)').matches;
      el.addEventListener('pointerenter', () => {
        if (busy || quiet) return; const txt = el.textContent; if (!txt.trim()) return; busy = true;
        const cells = [...txt].map((ch, i) => { const s = document.createElement('span'); s.className = 'kx-wv'; s.textContent = ch; s.style.animationDelay = (i * 45) + 'ms'; return s });
        el.textContent = ''; el.append(...cells);
        setTimeout(() => { el.textContent = txt; busy = false }, cells.length * 45 + 700)
      });
      el.addEventListener('focus', () => el.dispatchEvent(new PointerEvent('pointerenter'))) }],

    'develop-card': [["kx-dev"], null],
    'stamp-card': [["kx-stamp"], null],
    'peel-card': [["kx-peel"], null],

    /* navigation */
    'dock-nav': [["kx-dock"], d => {
      const items = [...d.querySelectorAll('a')];
      const move = e => {
        items.forEach(it => {
          const r = it.getBoundingClientRect(), dist = Math.abs(e.clientX - (r.left + r.width / 2));
          const sc = 1 + Math.max(0, 1 - dist / 130) * .85;
          it.style.setProperty('--kx-sc', sc.toFixed(3));
          it.style.setProperty('--kx-lift', (-(sc - 1) * 22).toFixed(1) + 'px')
        })
      };
      const reset = () => items.forEach(it => { it.style.removeProperty('--kx-sc'); it.style.removeProperty('--kx-lift') });
      d.addEventListener('pointermove', move);
      d.addEventListener('pointerleave', reset);
    }],
    'slide-nav': [["kx-slide"], n => {
      const ink = n.querySelector('.kx-slide-ink'), links = [...n.querySelectorAll('a')];
      const current = () => n.querySelector('a.is-on') || links[0];
      const put = el => {
        if (!el || !ink) return;
        const r = el.getBoundingClientRect(), b = n.getBoundingClientRect();
        ink.style.width = r.width + 'px';
        ink.style.transform = 'translateX(' + (r.left - b.left) + 'px)';
        n.classList.add('kx-on');
      };
      requestAnimationFrame(() => put(current()));
      links.forEach(a => {
        a.addEventListener('pointerenter', () => put(a));
        a.addEventListener('focus', () => put(a));
        a.addEventListener('click', () => { links.forEach(x => x.classList.toggle('is-on', x === a)); put(a) });
      });
      n.addEventListener('pointerleave', () => put(current()));
      if (window.ResizeObserver) new ResizeObserver(() => put(current())).observe(n);
    }],
    'scroll-nav': [["kx-snav"], n => {
      let last = window.scrollY || 0;
      const onScroll = () => {
        const y = window.scrollY || 0, doc = document.documentElement;
        const max = Math.max(1, doc.scrollHeight - window.innerHeight);
        n.style.setProperty('--kx-p', Math.min(1, Math.max(0, y / max)).toFixed(3));
        n.classList.toggle('kx-hide', y > last && y > 90);
        last = y;
      };
      addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }],

    /* forms */
    'float-field': [["kx-field"], f => {
      const input = f.querySelector('input');
      if (input) f.addEventListener('click', e => { if (e.target !== input) input.focus() });
    }],
    'otp-field': [["kx-otp"], o => {
      const ins = [...o.querySelectorAll('input')];
      ins.forEach((i, idx) => {
        i.addEventListener('input', () => {
          i.value = i.value.replace(/\D/g, '').slice(-1);
          i.classList.toggle('kx-filled', !!i.value);
          if (i.value && idx < ins.length - 1) ins[idx + 1].focus();
          o.classList.toggle('kx-done', ins.every(x => x.value));
        });
        i.addEventListener('keydown', e => {
          if (e.key === 'Backspace' && !i.value && idx > 0) {
            const prev = ins[idx - 1];
            prev.focus(); prev.value = ''; prev.classList.remove('kx-filled');
            o.classList.remove('kx-done'); e.preventDefault();
          }
        });
        i.addEventListener('paste', e => {
          e.preventDefault();
          const t = (e.clipboardData.getData('text') || '').replace(/\D/g, '').slice(0, ins.length - idx);
          [...t].forEach((ch, k) => { const cell = ins[idx + k]; if (cell) { cell.value = ch; cell.classList.add('kx-filled') } });
          const next = ins.find((x, k) => k >= idx && !x.value) || ins[ins.length - 1];
          next.focus();
          o.classList.toggle('kx-done', ins.every(x => x.value));
        });
      });
    }],
    'morph-check': [["kx-check"], c => {
      const box = c.querySelector('input');
      if (!box) return;
      c.addEventListener('click', e => { if (e.target !== box) { e.preventDefault(); box.checked = !box.checked; box.dispatchEvent(new Event('change', { bubbles: true })) } });
    }],

    /* backgrounds */
    'aurora-bg': [["kx-aurora"],
    (el)=>{const clamp = (v)=>Math.min(Math.max(v,0),1);
        const set=(x,y)=>{el.style.setProperty("--kx-x",x);el.style.setProperty("--kx-y",y);
        }; const onMove=(e)=>{const r=el.getBoundingClientRect();if(!r.width||!r.height)return;set(clamp((e.clientX-r.left)/r.width).toFixed(3), clamp((e.clientY-r.top)/r.height).toFixed(3));};const onLeave=()=>set(0.5,0.5);
        el.addEventListener("pointermove",onMove,{passive:true});
        el.addEventListener("pointerleave",onLeave);}],
   
        'spot-grid-bg':[["kx-spot"],(el) => {const set = (name, value) => el.style.setProperty(name, value);const onMove = (e) => {
            const r = el.getBoundingClientRect();
            if (!r.width || !r.height) return;
            const x = (e.clientX - r.left) / r.width;
            const y = (e.clientY - r.top) / r.height;
            const inside = x >= 0 && x <= 1 && y >= 0 && y <= 1;
            set("--kx-active", inside ? 1 : 0);
            if (!inside) return;
            set("--kx-x", x.toFixed(4));
            set("--kx-y", y.toFixed(4));};
        const onLeave = () => set("--kx-active", 0);el.addEventListener("pointermove", onMove, { passive: true });el.addEventListener("pointerleave", onLeave);}],
        'beam-bg': [["kx-beam"],(el) => {const clamp = (v) => Math.min(Math.max(v, 0), 1);const set = (x, y) => {
            el.style.setProperty("--kx-x", x);
            el.style.setProperty("--kx-y", y);};
        const onMove = (e) => {const r = el.getBoundingClientRect();if (!r.width || !r.height) return;  set(
                clamp((e.clientX - r.left) / r.width).toFixed(3),
                clamp((e.clientY - r.top) / r.height).toFixed(3)
            );};const onLeave = () => set(0.5, 0.5);
        el.addEventListener("pointermove", onMove, { passive: true });
        el.addEventListener("pointerleave", onLeave);}],
      'spotlight-bg':[["kx-spotlight"],(el)=>{
  const css = getComputedStyle(el);
  const restX = parseFloat(css.getPropertyValue("--kx-spotlight-rest-x")) || 0.5;
  const restY = parseFloat(css.getPropertyValue("--kx-spotlight-rest-y")) || 0.3;
  let active = false;
  const set = (x, y, a) => {
    el.style.setProperty("--kx-x", x + "px");
    el.style.setProperty("--kx-y", y + "px");
    el.style.setProperty("--kx-hx", x + "px");
    el.style.setProperty("--kx-hy", y + "px");
    el.style.setProperty("--kx-active", a);
  };
  const rest = () => {
    active = false;
    set(el.clientWidth * restX, el.clientHeight * restY, 0);
  };
  const onMove = (e) => {
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const inside = x >= 0 && x <= r.width && y >= 0 && y <= r.height;
    if (inside) {
      active = true;
      set(x.toFixed(1), y.toFixed(1), 1);
    } else if (active) {
      rest();
    }
  };
  const resize = new ResizeObserver(() => {
    if (!active) rest();
  });
  rest();
  resize.observe(el);
  el.addEventListener("pointermove", onMove, { passive: true });
  el.addEventListener("pointerleave", rest);
}],
'ascii-bg':[["kx-ascii"],(el)=>{
  const field = el.querySelector(".kx-ascii__field");
  const css = getComputedStyle(el);
  const num = (name, fallback) => {
    const v = parseFloat(css.getPropertyValue(name));return Number.isNaN(v) ? fallback : v;
  };
  const ramp = css.getPropertyValue("--kx-ascii-chars").trim().replace(/^["']|["']$/g, "") || " .+xX0S8#@";
  const fps = num("--kx-ascii-fps", 24);
  const speed = num("--kx-ascii-speed", 1);
  const flicker = num("--kx-ascii-flicker", 0.1);
  const grain = num("--kx-ascii-grain", 0.12);
  const rx = num("--kx-ascii-rx", 0.75);
  const ry = num("--kx-ascii-ry", 0.85);
  const cy = num("--kx-ascii-cy", -0.05);
  const shift = num("--kx-ascii-shift", 0.25);
  const radius = num("--kx-ascii-mouse-radius", 0.2);
  const strength = num("--kx-ascii-mouse-strength", 0.5);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  let cols = 0;
  let rows = 0;
  let width = 0;
  let height = 0;
  let mx = 0.5, my = 0.5, tx = 0.5, ty = 0.5;
  let active = 0, targetActive = 0;
  let frame = null;
  let last = 0;

  const hash = (x, y, k) => {
    const s = Math.sin(x * 12.9898 + y * 78.233 + k * 37.719) * 43758.5453;
    return s - Math.floor(s);
  };

  const measure = () => {
    const probe = document.createElement("span");
    probe.textContent = "X".repeat(20);
    field.appendChild(probe);
    const charW = probe.getBoundingClientRect().width / 20;
    probe.remove();

    const fs = getComputedStyle(field);
    const lineH = parseFloat(fs.lineHeight) || parseFloat(fs.fontSize) * 1.4;

    width = field.clientWidth;
    height = field.clientHeight;
    cols = Math.ceil(width / charW) + 1;
    rows = Math.ceil(height / lineH) + 1;
  };
  const render = (t) => {
    const gx = 0.5 + (mx - 0.5) * shift;
    const reach = radius * Math.max(width, height);
    const tick = Math.floor(t * 6);
    let out = "";
    for (let y = 0; y < rows; y++) {
      const ny = y / rows;
      for (let x = 0; x < cols; x++) {
        const nx = x / cols;
        const dx = (nx - gx) / rx;
        const dy = (ny - cy) / ry;
        let v = 1 - Math.sqrt(dx * dx + dy * dy);
        v += Math.sin(nx * 16 + t * 1.3 + Math.sin(ny * 8 - t)) * Math.cos(ny * 12 - t * 0.9) * flicker;
        v += (hash(x, y, tick) - 0.5) * grain;
        if (active > 0.01) {
          const ax = (nx - mx) * width;
          const ay = (ny - my) * height;
          const d = Math.sqrt(ax * ax + ay * ay) / reach;
          if (d < 1) v += (1 - d) * (1 - d) * strength * active;
        }
        out += v <= 0 ? " " : ramp[Math.min(ramp.length - 1, Math.floor(v * ramp.length))];
      }
      out += "\n";
    }
    field.textContent = out;
  };
  const loop = (now) => {
    frame = requestAnimationFrame(loop);
    if (now - last < 1000 / fps) return;
    last = now;
    mx += (tx - mx) * 0.12;
    my += (ty - my) * 0.12;
    active += (targetActive - active) * 0.1;
    render((now / 1000) * speed);
  };
  const start = () => {
    if (reduced) return render(0);
    if (frame === null) frame = requestAnimationFrame(loop);
  };
  const stop = () => {
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
  };
  const onMove = (e) => {
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    const inside = x >= 0 && x <= 1 && y >= 0 && y <= 1;
    targetActive = inside ? 1 : 0;
    if (!inside) return;
    tx = x;
    ty = y;
    el.style.setProperty("--kx-x", x.toFixed(4));
    el.style.setProperty("--kx-y", y.toFixed(4));
    if (reduced) {
      mx = tx; my = ty; active = targetActive;
      render(0);
    }
  };
  const onLeave = () => {
    targetActive = 0;
    tx = 0.5;
    el.style.setProperty("--kx-x", 0.5);
  };
  const resize = new ResizeObserver(() => {
    measure();
    render(0);
  });
  const visibility = new IntersectionObserver((entries) => {
    entries[0].isIntersecting ? start() : stop();
  });
  resize.observe(el);
  visibility.observe(el);
  el.addEventListener("pointermove", onMove, { passive: true });
  el.addEventListener("pointerleave", onLeave);}, `<pre class="kx-ascii__field" aria-hidden="true"></pre>`],

  'liquidglass-bg': [[
  "kx-liquidglass"],
  (el) => {

    const css = getComputedStyle(el);
    const restX = parseFloat(css.getPropertyValue("--kx-liquidglass-rest-x")) || 0.66;
    const restY = parseFloat(css.getPropertyValue("--kx-liquidglass-rest-y")) || 0.42;

    let active = false;

    const set = (x, y, nx, ny, a) => {
      el.style.setProperty("--kx-x", x + "px");
      el.style.setProperty("--kx-y", y + "px");
      el.style.setProperty("--kx-nx", nx);
      el.style.setProperty("--kx-ny", ny);
      el.style.setProperty("--kx-active", a);
    };

    const rest = () => {
      active = false;
      set(el.clientWidth * restX, el.clientHeight * restY, 0.5, 0.5, 0);
    };

    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;

      const inside =
        x >= 0 && x <= r.width &&
        y >= 0 && y <= r.height;

      if (!inside) {
        if (active) rest();
        return;
      }

      active = true;

      set(
        x.toFixed(1),
        y.toFixed(1),
        (x / r.width).toFixed(3),
        (y / r.height).toFixed(3),
        1
      );
    };

    const resize = new ResizeObserver(() => {
      if (!active) rest();
    });

    const visibility = new IntersectionObserver(([entry]) => {
      el.classList.toggle("is-paused", !entry.isIntersecting);
    });

    rest();

    resize.observe(el);
    visibility.observe(el);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", rest);

  }, 
  `<div class="kx-liquidglass__scene"></div>

  <div class="kx-liquidglass__lens">
    <div class="kx-liquidglass__scene"></div>
  </div>`

],
'sunset-gradient-bg':[["kx-sunset"],(el)=>{
  const clamp = (v) => Math.min(Math.max(v, 0), 1);
  const set = (x, y) => {
    el.style.setProperty("--kx-nx", x);
    el.style.setProperty("--kx-ny", y);
  };
  const onMove = (e) => {
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) return;
    set(
      clamp((e.clientX - r.left) / r.width).toFixed(3),
      clamp((e.clientY - r.top) / r.height).toFixed(3)
    );
  };
  const onLeave = () => set(0.5, 0.5);
  window.addEventListener("pointermove", onMove, { passive: true });
  document.documentElement.addEventListener("pointerleave", onLeave);},],
  'noise-gradient-bg':[["kx-noise"],(el)=>{const clamp = (v) => Math.min(Math.max(v, 0), 1);

  const set = (x, y) => {
    el.style.setProperty("--kx-nx", x);
    el.style.setProperty("--kx-ny", y);
  };

  const onMove = (e) => {
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) return;
    set(
      clamp((e.clientX - r.left) / r.width).toFixed(3),
      clamp((e.clientY - r.top) / r.height).toFixed(3)
    );
  }; const onLeave = () => set(0.5, 0.5);
  window.addEventListener("pointermove", onMove, { passive: true });
  document.documentElement.addEventListener("pointerleave", onLeave);
},],
'conic-gradient-bg':[["kx-conic"],(el)=>{const clamp = (v) => Math.min(Math.max(v, 0), 1);
  const set = (x, y) => { el.style.setProperty("--kx-nx", x); el.style.setProperty("--kx-ny", y); };

  const onMove = (e) => {
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) return;
    set(clamp((e.clientX - r.left) / r.width).toFixed(3), clamp((e.clientY - r.top) / r.height).toFixed(3));
  };
  const onLeave = () => set(0.5, 0.5);

  window.addEventListener("pointermove", onMove, { passive: true });
  document.documentElement.addEventListener("pointerleave", onLeave);
},],
'static-gradient-bg': [
    ["kx-static"],
    () => {}
],
/* carousels */
 'scroll-wheel-carousel': [
  ["kx-carousel--wheel"],
  (el)=>{
    const track = el.querySelector(".kx-carousel__track");
  const prev = el.querySelector(".kx-carousel__prev");
  const next = el.querySelector(".kx-carousel__next");
  const pad = (n) => String(n).padStart(2, "0");
 

  if (!track.children.length) {
    for (let i = 1; i <= Number(track.dataset.count); i++) {
      const li = document.createElement("li");
      const img = new Image();
      li.className = "kx-carousel__item";
      img.src = track.dataset.src.replace("{i}", i);
      img.alt = "";
      li.append(img);
      track.append(li);
    }
  }

  const items = [...track.children];
  const last = items.length - 1;
  if (last < 0) return;

  const captions = items.map((item, i) => {
    let caption = item.querySelector(".kx-carousel__caption");

    if (!caption) {
      caption = document.createElement("button");
      caption.type = "button";
      caption.className = "kx-carousel__caption";
      caption.textContent =
        item.dataset.caption ||
        item.querySelector("img")?.alt ||
        pad(i + 1);

      item.append(caption);
    }

    return caption;
  });

  const ac = new AbortController();

  const on = (target, type, fn, options) =>
    target.addEventListener(type, fn, {
      signal: ac.signal,
      ...options
    });

  const clamp = (v) => Math.min(last, Math.max(0, v));

  let pos = Math.floor(last / 2);
  let drag = null;
  let dragged = false;
  let wheelSum = 0;
  let wheelTime = 0;

  const render = () => {

    const active = Math.round(pos);

    items.forEach((item, i) => {

      const d = i - pos;

      item.style.setProperty("--d", d);
      item.style.setProperty("--ad", Math.abs(d));

      item.classList.toggle("is-active", i === active);
      item.classList.toggle("is-hidden", Math.abs(d) > 4);

      captions[i].tabIndex = i === active ? 0 : -1;
      captions[i].setAttribute("aria-current", i === active);

    });

    prev.disabled = active === 0;
    next.disabled = active === last;

  };

  const go = (i) => {

    pos = clamp(Math.round(i));

    render();

  };

  on(prev, "click", () => go(pos - 1));
  on(next, "click", () => go(pos + 1));

  captions.forEach((caption, i) =>

    on(caption, "click", () => {

      if (!dragged) go(i);

    })

  );

  on(el, "keydown", (e) => {

    const to = {

      ArrowUp: pos - 1,
      ArrowDown: pos + 1,
      Home: 0,
      End: last

    }[e.key];

    if (to === undefined) return;

    e.preventDefault();

    go(to);

    if (captions.includes(document.activeElement)) {

      captions[pos].focus({ preventScroll: true });

    }

  });

  on(el, "wheel", (e) => {

    const dir = Math.sign(e.deltaY);

    if (
      !dir ||
      e.ctrlKey ||
      (dir < 0 && pos <= 0) ||
      (dir > 0 && pos >= last)
    ) return;

    e.preventDefault();

    if (
      e.timeStamp - wheelTime > 200 ||
      Math.sign(wheelSum) !== dir
    ) {

      wheelSum = 0;

    }

    wheelTime = e.timeStamp;

    wheelSum += e.deltaY * (e.deltaMode ? 40 : 1);

    if (Math.abs(wheelSum) < 40) return;

    wheelSum = 0;

    go(pos + dir);

  }, { passive: false });

  on(el, "pointerdown", (e) => {

    dragged = false;

    if (
      e.button ||
      e.target.closest(".kx-carousel__prev,.kx-carousel__next")
    ) return;

    drag = {

      y: e.clientY,
      pos,
      id: e.pointerId

    };

  });

  on(el, "pointermove", (e) => {

    if (!drag || e.pointerId !== drag.id) return;

    const dy = e.clientY - drag.y;

    if (!dragged && Math.abs(dy) < 6) return;

    if (!dragged) {

      dragged = true;

      el.setPointerCapture(e.pointerId);

      el.classList.add("is-dragging");

    }

    pos = clamp(drag.pos - dy / 60);

    render();

  });

  const end = () => {

    if (!drag) return;

    drag = null;

    el.classList.remove("is-dragging");

    go(pos);

  };

  on(el, "pointerup", end);
  on(el, "pointercancel", end);

  on(el, "pointerleave", () => {

    if (!dragged) drag = null;

  });

  render();

  return () => ac.abort();},
  `
<section class="kx-carousel kx-carousel--wheel" tabindex="0" aria-roledescription="carousel" aria-label="Carousel">
  <ul class="kx-carousel__track" data-count="10" data-src="https://picsum.photos/400/600?random={i}"></ul>
  <button class="kx-carousel__prev" type="button" aria-label="Previous"></button>
  <button class="kx-carousel__next" type="button" aria-label="Next"></button>
</section>
`

],
'curve-marquee-carousel':[["kx-mq-carousel--wheel"],(el)=>{
  const root = el.matches(".kx-carousel--morph") ? el : el.querySelector(".kx-carousel--morph");
  if (!root) return;
  const track = root.querySelector(".kx-carousel__track"), dots = root.querySelector(".kx-carousel__dots");

  if (!track.children.length) for (let i = 1; i <= Number(track.dataset.count); i++) {
    const li = document.createElement("li"), img = new Image();
    li.className = "kx-carousel__item";
    img.src = track.dataset.src.replace("{i}", i);
    img.alt = "";
    li.append(img);
    track.append(li);
  }

  const items = [...track.children], total = items.length;
  if (!total) return;

  const ac = new AbortController();
  const listen = (target, type, fn) => target.addEventListener(type, fn, { signal: ac.signal });
  let active = 0, startX = null;

  const go = (n) => {
    const next = (n + total) % total;
    if (next === active) return;
    items.forEach((item, i) => {
      item.classList.toggle("is-previous", i === active);
      item.classList.toggle("is-active", i === next);
      item.setAttribute("aria-hidden", i !== next);
    });
    active = next;
    [...dots.children].forEach((dot, i) => dot.setAttribute("aria-current", i === active));
    dots.scrollTo({ left: dots.children[active].offsetLeft - dots.clientWidth / 2, behavior: "smooth" });
  };

  dots.replaceChildren(...items.map((item, i) => {
    const dot = document.createElement("button"), thumb = new Image();
    dot.type = "button";
    dot.setAttribute("aria-label", `Go to image ${i + 1}`);
    dot.setAttribute("aria-current", i === 0);
    thumb.src = item.querySelector("img").src;
    thumb.alt = "";
    dot.append(thumb);
    listen(dot, "click", () => go(i));
    return dot;
  }));
  items.forEach((item, i) => { item.classList.toggle("is-active", i === 0); item.setAttribute("aria-hidden", i !== 0); });

  listen(root.querySelector(".kx-carousel__prev"), "click", () => go(active - 1));
  listen(root.querySelector(".kx-carousel__next"), "click", () => go(active + 1));
  listen(dots, "animationend", () => { if (parseFloat(getComputedStyle(root).getPropertyValue("--_auto")) > 0) go(active + 1); });
  listen(root, "keydown", (e) => { const dir = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (dir) { e.preventDefault(); go(active + dir); } });
  listen(root, "dragstart", (e) => e.preventDefault());
  listen(root, "pointerdown", (e) => { startX = e.target.closest("button") ? null : e.clientX; });
  listen(root, "pointerup", (e) => { if (startX !== null && Math.abs(e.clientX - startX) > 40) go(active + (e.clientX < startX ? 1 : -1)); startX = null; });
  listen(root, "pointercancel", () => { startX = null; });

  return () => ac.abort();
},],
'card-fan-carousel': [["kx-cf-carousel"],(el)=>{
  const root = el.matches(".kx-carousel--fan") ? el : el.querySelector(".kx-carousel--fan");
  if (!root) return;
  const track = root.querySelector(".kx-carousel__track");
  const dots = root.querySelector(".kx-carousel__dots");

  if (!track.children.length) {
    for (let i = 1; i <= Number(track.dataset.count); i++) {
      const li = document.createElement("li");
      const img = new Image();
      li.className = "kx-carousel__item";
      img.src = track.dataset.src.replace("{i}", i);
      img.alt = "";
      li.append(img);
      track.append(li);
    }
  }

  const items = [...track.children];
  const total = items.length;
  if (!total) return;

  const ac = new AbortController();
  const listen = (target, type, fn, options) =>
    target.addEventListener(type, fn, { signal: ac.signal, ...options });
  const wrap = (n) => ((n % total) + total) % total;
  const offset = (i) => wrap(i - pos + total / 2) - total / 2;
  let pos = Math.floor((total - 1) / 2);
  let drag = null, dragged = false, hover = -1;
  let wheelSum = 0, wheelLock = 0;

  dots.replaceChildren(...items.map((_, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", `Go to card ${i + 1}`);
    listen(dot, "click", () => go(pos + offset(i)));
    return dot;
  }));

  const render = () => {
    const active = wrap(Math.round(pos));
    items.forEach((item, i) => {
      const d = offset(i);
      item.style.setProperty("--d", d);
      item.style.setProperty("--ad", Math.abs(d));
      item.style.setProperty("--push", hover < 0 || drag ? 0 : Math.sign(Math.round(d - offset(hover))) * 3);
      item.style.zIndex = Math.round(100 - Math.abs(d) * 10);
      item.classList.toggle("is-active", i === active);
      item.classList.toggle("is-hover", i === hover && i !== active && !drag);
      item.classList.toggle("is-hidden", Math.abs(d) > Math.min(3.5, total / 2 - 1));
      item.setAttribute("aria-hidden", i !== active);
    });
    [...dots.children].forEach((dot, i) => dot.setAttribute("aria-current", i === active));
  };

  function go(n) {
    pos = Math.round(n);
    hover = -1;
    render();
  }

  listen(root.querySelector(".kx-carousel__prev"), "click", () => go(pos - 1));
  listen(root.querySelector(".kx-carousel__next"), "click", () => go(pos + 1));

  items.forEach((item, i) => {
    listen(item, "pointerenter", (e) => {
      if (e.pointerType !== "mouse" || drag) return;
      hover = i;
      render();
    });
    listen(item, "click", () => { if (!dragged) go(pos + offset(i)); });
  });
  listen(track, "pointerout", (e) => {
    if (items.some((item) => item.contains(e.relatedTarget))) return;
    hover = -1;
    render();
  });

  listen(root, "pointerdown", (e) => {
    dragged = false;
    if (e.button || e.target.closest("button")) return;
    drag = { x: e.clientX, from: pos, id: e.pointerId };
  });

  listen(root, "pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x;
    if (!dragged && Math.abs(dx) < 6) return;
    if (!dragged) {
      dragged = true;
      root.setPointerCapture(e.pointerId);
      root.classList.add("is-dragging");
    }
    pos = drag.from - dx / (items[0].offsetWidth * .65);
    render();
  });

  const release = () => {
    if (!drag) return;
    drag = null;
    root.classList.remove("is-dragging");
    go(pos);
  };
  listen(root, "pointerup", release);
  listen(root, "pointercancel", release);
  listen(root, "pointerleave", () => { if (!dragged) drag = null; });
  listen(root, "dragstart", (e) => e.preventDefault());

  listen(root, "keydown", (e) => {
    const dir = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!dir) return;
    e.preventDefault();
    go(pos + dir);
  });

  listen(root, "wheel", (e) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault();
    if (e.timeStamp < wheelLock) return;
    wheelSum += e.deltaX;
    if (Math.abs(wheelSum) < 40) return;
    go(pos + Math.sign(wheelSum));
    wheelSum = 0;
    wheelLock = e.timeStamp + 250;
  }, { passive: false });

  render();
  return () => ac.abort();
}, ],
'box-carousel': [["kx-box-carousel"],(el)=>{
  const root = el.matches(".kx-carousel--box") ? el : el.querySelector(".kx-carousel--box");
  if (!root) return;
  const track = root.querySelector(".kx-carousel__track");

  if (!track.children.length) for (let i = 1; i <= Number(track.dataset.count); i++) {
    const li = document.createElement("li"), img = new Image();
    li.className = "kx-carousel__item";
    img.src = track.dataset.src.replace("{i}", i);
    img.alt = "";
    li.append(img);
    track.append(li);
  }

  const items = [...track.children], total = items.length;
  if (!total) return;

  const ac = new AbortController(), still = matchMedia("(prefers-reduced-motion: reduce)");
  const listen = (target, type, fn) => target.addEventListener(type, fn, { signal: ac.signal });
  const wrap = (n) => ((n % total) + total) % total;
  let pos = 0, target = 0, velocity = 0, drawn = null, drag = null, hover = false, frame = 0, rested = performance.now();

  const render = () => {
    items.forEach((item, i) => {
      const d = wrap(i - pos + total / 2) - total / 2, seen = Math.abs(d) < 1;
      item.classList.toggle("is-visible", seen);
      item.setAttribute("aria-hidden", i !== wrap(Math.round(pos)));
      if (!seen) return;
      item.style.setProperty("--a", `${d * 90}deg`);
      item.style.setProperty("--light", 1 - Math.abs(d) * .6);
    });
    track.style.setProperty("--lift", `${Math.abs(Math.sin(pos * Math.PI)) * 90}px`);
    drawn = pos;
  };

  const go = (n) => { target = Math.round(n); rested = performance.now(); };

  const tick = (now) => {
    if (!root.isConnected) return destroy();
    const style = getComputedStyle(root);
    const auto = parseFloat(style.getPropertyValue("--kx-auto") || 4);
    const stiffness = parseFloat(style.getPropertyValue("--kx-speed") || .018);

    if (auto && !hover && !drag && !still.matches && now - rested > auto * 1000) go(target + 1);
    if (!drag) {
      velocity = (velocity + (target - pos) * stiffness) * .8;
      pos += velocity;
      if (still.matches || (Math.abs(target - pos) < .0005 && Math.abs(velocity) < .0005)) { pos = target; velocity = 0; }
    }
    if (pos !== drawn) render();
    frame = requestAnimationFrame(tick);
  };

  listen(root.querySelector(".kx-carousel__prev"), "click", () => go(target - 1));
  listen(root.querySelector(".kx-carousel__next"), "click", () => go(target + 1));
  listen(root, "keydown", (e) => { const dir = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (dir) { e.preventDefault(); go(target + dir); } });
  listen(track, "pointerenter", (e) => { hover = e.pointerType === "mouse"; });
  listen(track, "pointerleave", () => { hover = false; rested = performance.now(); });
  listen(track, "dragstart", (e) => e.preventDefault());
  listen(track, "pointerdown", (e) => {
    if (e.button) return;
    drag = { x: e.clientX, from: pos, id: e.pointerId };
    velocity = 0;
    track.setPointerCapture(e.pointerId);
    root.classList.add("is-dragging");
  });
  listen(track, "pointermove", (e) => { if (drag && e.pointerId === drag.id) pos = drag.from - (e.clientX - drag.x) / items[0].offsetWidth; });

  const release = () => {
    if (!drag) return;
    const moved = pos - drag.from;
    go(Math.abs(moved) > .15 ? drag.from + Math.sign(moved) * Math.max(1, Math.round(Math.abs(moved))) : drag.from);
    drag = null;
    root.classList.remove("is-dragging");
  };
  listen(track, "pointerup", release);
  listen(track, "pointercancel", release);

  function destroy() { cancelAnimationFrame(frame); ac.abort(); }

  render();
  frame = requestAnimationFrame(tick);
  return destroy;
}, ],
'orbit-index-carousel': [["kx-oi-carousel"],(el)=>{
  const root = el.matches(".kx-carousel--orbit") ? el : el.querySelector(".kx-carousel--orbit");
  if (!root) return;
  const track = root.querySelector(".kx-carousel__track");
  const caption = root.querySelector(".kx-carousel__caption");
  const current = caption.querySelector("b");
  const count = caption.querySelector(".kx-carousel__count span");
  const title = caption.querySelector("h2");
  const meta = caption.querySelector(".kx-carousel__meta");

  if (!track.children.length) {
    const titles = track.dataset.titles.split(",");
    for (let i = 1; i <= Number(track.dataset.count); i++) {
      const li = document.createElement("li");
      const img = new Image();
      li.className = "kx-carousel__item";
      li.dataset.title = titles[(i - 1) % titles.length];
      img.src = track.dataset.src.replace("{i}", i);
      img.alt = "";
      li.append(img);
      track.append(li);
    }
  }

  const items = [...track.children];
  const total = items.length;
  if (!total) return;

  const ac = new AbortController();
  const listen = (target, type, fn, options) =>
    target.addEventListener(type, fn, { signal: ac.signal, ...options });
  const wrap = (n) => ((n % total) + total) % total;
  const offset = (i) => wrap(i - pos + total / 2) - total / 2;
  const pad = (n) => String(n).padStart(2, "0");
  let pos = 0, shown = -1;
  let drag = null, dragged = false;
  let wheelSum = 0, wheelLock = 0;

  const render = () => {
    const active = wrap(Math.round(pos));
    items.forEach((item, i) => {
      const d = offset(i);
      item.style.setProperty("--d", d);
      item.style.setProperty("--ad", Math.min(Math.abs(d), 3));
      item.classList.toggle("is-active", i === active);
      item.classList.toggle("is-hidden", Math.abs(d) > Math.min(3.5, total / 2 - 1));
    });

    if (active === shown) return;
    shown = active;
    const item = items[active];
    current.textContent = pad(active + 1);
    count.textContent = ` / ${pad(total)}`;
    title.textContent = item.dataset.title || item.querySelector("img")?.alt || pad(active + 1);
    meta.textContent = item.dataset.caption || track.dataset.caption || "";
    const useA = !caption.classList.contains("is-a");
    caption.classList.toggle("is-a", useA);
    caption.classList.toggle("is-b", !useA);
  };

  const go = (n) => {
    pos = Math.round(n);
    render();
  };

  listen(caption.querySelector(".kx-carousel__prev"), "click", () => go(pos - 1));
  listen(caption.querySelector(".kx-carousel__next"), "click", () => go(pos + 1));
  items.forEach((item, i) => listen(item, "click", () => { if (!dragged) go(pos + offset(i)); }));

  listen(track, "pointerdown", (e) => {
    dragged = false;
    if (e.button) return;
    drag = { y: e.clientY, from: pos, id: e.pointerId };
  });

  listen(track, "pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dy = e.clientY - drag.y;
    if (!dragged && Math.abs(dy) < 6) return;
    if (!dragged) {
      dragged = true;
      track.setPointerCapture(e.pointerId);
      root.classList.add("is-dragging");
    }
    pos = drag.from - dy / (items[0].offsetHeight * 1.2);
    render();
  });

  const release = () => {
    if (!drag) return;
    drag = null;
    root.classList.remove("is-dragging");
    go(pos);
  };
  listen(track, "pointerup", release);
  listen(track, "pointercancel", release);
  listen(track, "pointerleave", () => { if (!dragged) drag = null; });
  listen(track, "dragstart", (e) => e.preventDefault());

  listen(root, "keydown", (e) => {
    const dir = { ArrowUp: -1, ArrowLeft: -1, ArrowDown: 1, ArrowRight: 1 }[e.key];
    if (!dir) return;
    e.preventDefault();
    go(pos + dir);
  });

  listen(track, "wheel", (e) => {
    if (e.ctrlKey || !e.deltaY) return;
    e.preventDefault();
    if (e.timeStamp < wheelLock) return;
    wheelSum += e.deltaY * (e.deltaMode ? 40 : 1);
    if (Math.abs(wheelSum) < 40) return;
    go(pos + Math.sign(wheelSum));
    wheelSum = 0;
    wheelLock = e.timeStamp + 220;
  }, { passive: false });

  render();
  return () => ac.abort();
},],
'logo-marquee-carousel':[["kx-mq-carousel"],(el)=>{
  const root = el.matches(".kx-marquee--logos") ? el : el.querySelector(".kx-marquee--logos");
  if (!root) return;
  const track = root.querySelector(".kx-marquee__track");
  if (!track || track.querySelector(".kx-marquee__group")) return;

  let items = [...track.querySelectorAll(":scope > .kx-marquee__item")];
    if (!items.length) {
    items = track.dataset.icons.split(",").map((name) => {
      const item = document.createElement("li");
      const img = new Image();
      item.className = "kx-marquee__item";
      img.src = track.dataset.src.replace("{name}", name);
      img.alt = name;
      item.append(img);
      return item;
    });
  }

  const groups = [0, 1].map((n) => {
    const group = document.createElement("ul");
    group.className = "kx-marquee__group";
    if (n) group.setAttribute("aria-hidden", "true");
    return group;
  });
  track.replaceChildren(...groups);

  let copies = 0;
  const build = (next) => {
    copies = next;
    groups.forEach((group) => {
      group.replaceChildren(...Array.from({ length: copies }, () => items.map((item) => item.cloneNode(true))).flat());
    });
  };

  const fit = () => {
    const setWidth = groups[0].scrollWidth / copies;
    const next = setWidth ? Math.ceil(root.clientWidth / setWidth) : 1;
    if (next && next !== copies) build(next);
  };

  build(1);

  let alive = true;
  items.forEach((item) => {
    const img = item.querySelector("img");
    if (!img) return;
    const icon = item.querySelector(".kx-marquee__icon") || document.createElement("span");
    icon.className = "kx-marquee__icon";
    icon.setAttribute("aria-hidden", "true");
    item.append(icon);

    const probe = new Image();
    probe.crossOrigin = "anonymous";
    probe.onload = () => {
      if (!alive) return;
      icon.style.webkitMaskImage = icon.style.maskImage = `url("${probe.src}")`;
      item.classList.add("is-masked");
      build(copies);
    };
    probe.src = img.src;
  });

  const resize = new ResizeObserver(fit);
  resize.observe(root);
  resize.observe(groups[0]);

  return () => {
    alive = false;
    resize.disconnect();
  };
}, ],  
'horizon-reel-carousel':[["kx-hr-carousel"],(el)=>{
  const root = el.matches(".kx-carousel--horizon") ? el : el.querySelector(".kx-carousel--horizon");
  if (!root) return;
  const track = root.querySelector(".kx-carousel__track");
  const stage = root.querySelector(".kx-carousel__stage");
  const STRIPS = 16;

  if (!track.children.length) {
    for (let i = 1; i <= Number(track.dataset.count); i++) {
      const li = document.createElement("li");
      const img = new Image();
      li.className = "kx-carousel__item";
      img.src = track.dataset.src.replace("{i}", i);
      img.alt = "";
      li.append(img);
      track.append(li);
    }
  }

  const images = [...track.querySelectorAll("img")];
  if (!images.length) return;

  const ac = new AbortController();
  const listen = (target, type, fn) => target.addEventListener(type, fn, { signal: ac.signal });
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const read = (style, name, fallback) => {
    const n = parseFloat(style.getPropertyValue(name));
    return Number.isFinite(n) ? n : fallback;
  };

  let frames = [];
  let width = 0, w = 0, h = 0, step = 0;
  let offset = 0, velocity = 0, drag = null;
  let frame = 0, last = 0;

  const wake = () => {
    if (!frame) frame = requestAnimationFrame(tick);
  };

  const layout = () => {
    const style = getComputedStyle(root);
    width = stage.clientWidth;
    if (!width) return;
    h = Math.max(100, Math.min(read(style, "--kx-size", 200), width * .3));
    w = h * 1.6;
    step = w + read(style, "--kx-gap", 14);
    stage.style.height = h * 1.9 + "px";
    stage.style.perspective = width * .6 + "px";

    const total = Math.max(images.length, Math.ceil(width * 1.8 / step) + 1);
    const sw = w / STRIPS;

    stage.replaceChildren();
    frames = Array.from({ length: total }, (_, i) => {
      const img = images[i % images.length];
      const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight) || 0;
      const bw = img.naturalWidth * scale;
      const bh = img.naturalHeight * scale;

      return Array.from({ length: STRIPS }, (_, j) => {
        const strip = document.createElement("span");
        if (j === 0) strip.className = "is-first";
        if (j === STRIPS - 1) strip.className = "is-last";
        strip.style.width = sw + (j < STRIPS - 1 ? .8 : 0) + "px";
        strip.style.height = h + "px";
        strip.style.margin = `${-h / 2}px 0 0 ${-sw / 2}px`;
        if (scale) {
          strip.style.backgroundImage = `url("${img.currentSrc || img.src}")`;
          strip.style.backgroundSize = `${bw}px ${bh}px`;
          strip.style.backgroundPosition = `${(w - bw) / 2 - j * sw}px ${(h - bh) / 2}px`;
        }
        stage.append(strip);
        return strip;
      });
    });
    wake();
  };

  const render = (bend) => {
    const radius = width / 2 / Math.sin(bend * Math.PI / 180);
    const loop = frames.length * step;
    const sw = w / STRIPS;

    frames.forEach((strips, i) => {
      const centre = ((i * step - offset) % loop + loop * 1.5) % loop - loop / 2;
      strips.forEach((strip, j) => {
        const arc = centre - w / 2 + (j + .5) * sw;
        const angle = arc / radius;
        const visible = Math.abs(angle) < 1.2 && Math.abs(arc) < width * .8;
        strip.style.visibility = visible ? "" : "hidden";
        if (!visible) return;
        strip.style.transform = `translate3d(${radius * Math.sin(angle)}px,0,${radius * (1 - Math.cos(angle))}px) rotateY(${-angle}rad)`;
      });
    });
  };

  function tick(now) {
    frame = 0;
    if (!root.isConnected) return destroy();
    const dt = Math.min((now - (last || now)) / 1000, .05);
    last = now;

    const style = getComputedStyle(root);
    const speed = still.matches ? 0 : read(style, "--kx-speed", 40);
    const bend = Math.max(1, read(style, "--kx-bend", 45));

    if (!drag) {
      velocity *= Math.pow(.04, dt);
      offset += (speed + velocity) * dt;
    }
    render(bend);

    if (speed || drag || Math.abs(velocity) > 1) wake();
  }

  listen(root, "pointerdown", (e) => {
    if (e.button) return;
    drag = { x: e.clientX, time: e.timeStamp, id: e.pointerId };
    velocity = 0;
    root.setPointerCapture(e.pointerId);
    root.classList.add("is-dragging");
    wake();
  });

  listen(root, "pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x;
    const dt = Math.max(e.timeStamp - drag.time, 8) / 1000;
    offset -= dx;
    velocity = Math.max(-1600, Math.min(1600, -dx / dt));
    drag.x = e.clientX;
    drag.time = e.timeStamp;
    wake();
  });

  const release = (e) => {
    if (!drag) return;
    if (e.timeStamp - drag.time > 80) velocity = 0;
    drag = null;
    root.classList.remove("is-dragging");
    wake();
  };
  listen(root, "pointerup", release);
  listen(root, "pointercancel", release);

  listen(root, "keydown", (e) => {
    const dir = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!dir) return;
    e.preventDefault();
    velocity = dir * 700;
    wake();
  });

  images.forEach((img) => listen(img, "load", layout));
  const resize = new ResizeObserver(() => {
    if (stage.clientWidth !== width) layout();
  });
  resize.observe(stage);
  const restyle = new MutationObserver(layout);
  restyle.observe(root, { attributes: true, attributeFilter: ["style"] });
  if (el !== root) restyle.observe(el, { attributes: true, attributeFilter: ["style"] });

  function destroy() {
    cancelAnimationFrame(frame);
    ac.abort();
    resize.disconnect();
    restyle.disconnect();
  }

  layout();
  return destroy;
},],
'fabric-flow-carousel':[["kx-ff-carousel"],(el)=>{
  const root = el.matches(".kx-carousel--fabric") ? el : el.querySelector(".kx-carousel--fabric");
  if (!root) return;
  const track = root.querySelector(".kx-carousel__track");
  const title = root.querySelector(".kx-carousel__caption strong");
  const meta = root.querySelector(".kx-carousel__caption span");
  const count = Number(track.dataset.strips) || 20;

  if (!track.children.length) {
    const widths = track.dataset.widths.split(",");
    for (let i = 1; i <= Number(track.dataset.count); i++) {
      const li = document.createElement("li");
      const img = new Image();
      li.className = "kx-carousel__item";
      img.src = track.dataset.src.replace("{i}", i).replace("{w}", widths[(i - 1) % widths.length]);
      img.alt = "";
      li.append(img);
      track.append(li);
    }
  }

  const cards = [...track.querySelectorAll(".kx-carousel__item")].map((item) => {
    let cloth = item.querySelector(".kx-cloth");
    if (!cloth) {
      cloth = document.createElement("div");
      cloth.className = "kx-cloth";
      cloth.setAttribute("aria-hidden", "true");
      for (let j = 0; j < count; j++) cloth.appendChild(document.createElement("span")).append(document.createElement("i"));
      item.append(cloth);
    }
    let pin = item.querySelector(".kx-pin");
    if (!pin) {
      pin = document.createElement("b");
      pin.className = "kx-pin";
      pin.setAttribute("aria-hidden", "true");
      item.append(pin);
    }
    return {
      item,
      pin,
      tilt: (Math.random() < .5 ? -1 : 1) * (.35 + Math.random() * .65),
      drop: Math.random() * 2 - 1,
      angle: 0,
      spin: 0,
      img: item.querySelector("img"),
      strips: [...cloth.children],
      y: new Float32Array(count + 1),
      v: new Float32Array(count + 1),
      x: 0,
      w: 0
    };
  });
  if (!cards.length) return;

  const ac = new AbortController();
  const listen = (target, type, fn, options) =>
    target.addEventListener(type, fn, { signal: ac.signal, ...options });
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  let index = Math.floor((cards.length - 1) / 2);
  let pos = 0, target = 0, speed = 0, shown = -1;
  let drag = null, dragged = false, snapAt = 0;
  let frame = 0, last = 0;

  const read = (style, name, fallback) => {
    const n = parseFloat(style.getPropertyValue(name));
    return Number.isFinite(n) ? n : fallback;
  };
  const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
  const nearest = (p) =>
    cards.reduce((best, c, i) => Math.abs(c.x - p) < Math.abs(cards[best].x - p) ? i : best, 0);

  const wake = () => {
    if (!frame) frame = requestAnimationFrame(tick);
  };

  const go = (i) => {
    index = clamp(i, 0, cards.length - 1);
    target = cards[index].x;
    snapAt = 0;
    wake();
  };

  const layout = () => {
    const gap = read(getComputedStyle(root), "--kx-gap", 28);
    let x = 0;
    cards.forEach((card) => {
      const { item, img, strips } = card;
      const h = item.offsetHeight;
      const ratio = img.naturalWidth ? img.naturalWidth / img.naturalHeight : .75;
      const w = h * clamp(ratio, .6, 1.4);
      item.style.width = w + "px";
      card.w = w;
      card.x = x + w / 2;
      x += w + gap;

      if (!img.naturalWidth) return;
      const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
      const bw = img.naturalWidth * scale;
      const bh = img.naturalHeight * scale;
      const sw = w / count;
      strips.forEach((strip, j) => {
        strip.style.width = sw + (j < count - 1 ? 1 : 0) + "px";
        strip.style.backgroundImage = `url("${img.currentSrc || img.src}")`;
        strip.style.backgroundSize = `${bw}px ${bh}px`;
        strip.style.backgroundPosition = `${(w - bw) / 2 - j * sw}px ${(h - bh) / 2}px`;
      });
      item.classList.add("is-cloth");
    });
    pos = target = cards[index].x;
    wake();
  };

  const caption = (i) => {
    if (i === shown) return;
    shown = i;
    const { item, img } = cards[i];
    title.textContent = item.dataset.title || img.alt || String(i + 1).padStart(2, "0");
    meta.textContent = item.dataset.caption || `${i + 1} / ${cards.length}`;
  };

  function tick(now) {
    frame = 0;
    if (!root.isConnected) return destroy();
    const steps = clamp(Math.round((now - (last || now)) / 16.7), 1, 3);
    last = now;

    const style = getComputedStyle(root);
    const calm = still.matches;
    const wind = calm ? 0 : read(style, "--kx-wind", 3);
    const flow = calm ? 0 : read(style, "--kx-flow", 1);
    const tension = read(style, "--kx-tension", .22);
    const damping = read(style, "--kx-damping", .9);
    const shade = read(style, "--kx-shade", 1);
    const hang = read(style, "--kx-hang", 3);

    if (snapAt && now > snapAt && !drag) go(nearest(target));

    let energy = 0;
    for (let s = 0; s < steps; s++) {
      const before = pos;
      pos += (target - pos) * (calm ? 1 : .11);
      speed += ((pos - before) - speed) * .2;
      const amp = wind + Math.min(Math.abs(speed) * flow * 1.6, 34);

      cards.forEach((card) => {
        const { y, v } = card;
        const left = card.x - pos - card.w / 2;
        const rest = (j) => Math.sin((left + j * card.w / count) / 95 + now * .0022) * amp;
        for (let j = 0; j <= count; j++) {
          const a = Math.max(j - 1, 0);
          const b = Math.min(j + 1, count);
          const off = y[j] - rest(j);
          const near = (y[a] - rest(a) + y[b] - rest(b)) / 2;
          v[j] = (v[j] + (near - off) * tension - off * .06) * damping;
        }
        for (let j = 0; j <= count; j++) {
          y[j] += v[j];
          energy = Math.max(energy, Math.abs(v[j]));
        }

        const sway = Math.sin(now * .0011 + card.tilt * 9) * wind * .15;
        const trail = calm ? 0 : clamp(speed * .3, -8, 8);
        card.spin = (card.spin + (card.tilt * hang + sway - trail - card.angle) * .018) * .94;
        card.angle += card.spin;
        energy = Math.max(energy, Math.abs(card.spin));
      });
    }

    cards.forEach((card) => {
      const x = card.x - pos;
      card.item.style.transform = `translate(${x}px,${card.drop * hang * 6}px) rotate(${card.angle}deg)`;
      card.pin.style.translate = `0 ${card.y[Math.round(count / 2)]}px`;
      const sw = card.w / count;
      card.strips.forEach((strip, j) => {
        const slope = (card.y[j + 1] - card.y[j]) / sw;
        strip.style.transform = `translateY(${(card.y[j] + card.y[j + 1]) / 2}px) skewY(${Math.atan(slope)}rad)`;
        const light = strip.firstChild.style;
        light.background = slope > 0 ? "#000" : "#fff";
        light.opacity = Math.min(Math.abs(slope) * shade * (slope > 0 ? 1.4 : .7), .5);
      });
    });

    caption(nearest(pos));

    if (wind || drag || snapAt || energy > .02 || Math.abs(target - pos) > .1) wake();
  }

  const end = () => {
    if (!drag) return;
    drag = null;
    root.classList.remove("is-dragging");
    if (dragged) go(nearest(target + speed * 10));
  };

  listen(root, "pointerdown", (e) => {
    if (e.button) return;
    dragged = false;
    snapAt = 0;
    drag = { x: e.clientX, from: pos, id: e.pointerId };
  });

  listen(root, "pointermove", (e) => {
    if (drag && e.pointerId === drag.id) {
      const dx = e.clientX - drag.x;
      if (!dragged && Math.abs(dx) > 6) {
        dragged = true;
        root.setPointerCapture(e.pointerId);
        root.classList.add("is-dragging");
      }
      if (dragged) target = clamp(drag.from - dx, cards[0].x - 80, cards[cards.length - 1].x + 80);
    } else if (!still.matches) {
      const card = cards.find((c) => c.item.contains(e.target));
      if (!card) return;
      const box = card.item.getBoundingClientRect();
      const at = (e.clientX - box.left) / box.width * count;
      const push = clamp(e.movementY * .35 + e.movementX * .2, -6, 6);
      for (let j = 0; j <= count; j++) card.v[j] += push * Math.exp(-((j - at) ** 2) / 8);
      card.spin -= clamp(e.movementX, -12, 12) * .012;
    }
    wake();
  });

  listen(root, "pointerup", (e) => {
    const card = cards.findIndex((c) => c.item.contains(e.target));
    const tap = drag && !dragged;
    end();
    if (tap && card > -1) go(card);
  });
  listen(root, "pointercancel", end);
  listen(root, "pointerleave", () => { if (!dragged) drag = null; });
  listen(root, "dragstart", (e) => e.preventDefault());

  listen(root, "keydown", (e) => {
    const to = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: cards.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    go(to);
  });

  listen(root, "wheel", (e) => {
    const delta = (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * (e.deltaMode ? 40 : 1);
    const min = cards[0].x;
    const max = cards[cards.length - 1].x;
    if (e.ctrlKey || !delta || (delta < 0 && target <= min) || (delta > 0 && target >= max)) return;
    e.preventDefault();
    target = clamp(target + delta, min, max);
    index = nearest(target);
    snapAt = performance.now() + 160;
    wake();
  }, { passive: false });

  const resize = new ResizeObserver(layout);
  const restyle = new MutationObserver(layout);
  resize.observe(root);
  cards.forEach(({ item, img }) => {
    resize.observe(item.firstElementChild);
    listen(img, "load", layout);
  });
  restyle.observe(root, { attributes: true, attributeFilter: ["style"] });
  if (el !== root) restyle.observe(el, { attributes: true, attributeFilter: ["style"] });

  function destroy() {
    cancelAnimationFrame(frame);
    ac.abort();
    resize.disconnect();
    restyle.disconnect();
  }

  layout();
  return destroy;
},],
'orbit-ring-carousel':[["kx-or-carousel"],(el)=>{
  const root = el.matches(".kx-carousel--ring") ? el : el.querySelector(".kx-carousel--ring");
  if (!root) return;
  const track = root.querySelector(".kx-carousel__track");
  const counter = root.querySelector(".kx-carousel__count");
  const pad = (n) => String(n).padStart(2, "0");

  if (!track.children.length) {
    const titles = track.dataset.titles.split(",");
    for (let i = 1; i <= Number(track.dataset.count); i++) {
      const li = document.createElement("li");
      const img = new Image();
      const caption = document.createElement("figcaption");
      li.className = "kx-carousel__item";
      img.src = track.dataset.src.replace("{i}", i);
      img.alt = titles[(i - 1) % titles.length];
      [["strong", img.alt], ["span", track.dataset.meta], ["small", track.dataset.credit]].forEach(([tag, text]) => {
        const node = document.createElement(tag);
        node.textContent = text;
        caption.append(node);
      });
      li.append(img, caption);
      track.append(li);
    }
  }

  const items = [...track.children];
  const total = items.length;
  if (!total) return;

  const ac = new AbortController();
  const listen = (target, type, fn, options) =>
    target.addEventListener(type, fn, { signal: ac.signal, ...options });
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const wrap = (n) => ((n % total) + total) % total;
  const offset = (i, from) => wrap(i - from + total / 2) - total / 2;
  let pos = 0, target = 0, radius = 0;
  let drag = null, dragged = false;
  let frame = 0, wheelSum = 0, wheelLock = 0;

  const render = () => {
    const active = wrap(Math.round(pos));
    items.forEach((item, i) => {
      const angle = offset(i, pos) * Math.PI * 2 / total;
      const depth = Math.cos(angle);
      item.style.transform = `translate3d(${Math.sin(angle) * radius}px,0,${(depth - 1) * radius}px) rotateY(${angle}rad)`;
      item.style.zIndex = Math.round((depth + 1) * 100);
      item.style.filter = `brightness(${.25 + .75 * Math.pow((depth + 1) / 2, 1.6)})`;
      item.classList.toggle("is-active", i === active);
      item.setAttribute("aria-hidden", i !== active);
    });
    counter.textContent = `${pad(active + 1)} / ${pad(total)}`;
  };

  const tick = () => {
    frame = 0;
    if (!root.isConnected) return destroy();
    const gapLeft = target - pos;
    pos = still.matches || Math.abs(gapLeft) < .001 ? target : pos + gapLeft * .12;
    render();
    if (pos !== target) wake();
  };

  function wake() {
    if (!frame) frame = requestAnimationFrame(tick);
  }

  const go = (n) => {
    target = Math.round(n);
    wake();
  };

  const layout = () => {
    const gap = parseFloat(getComputedStyle(root).getPropertyValue("--kx-gap"));
    const width = items[0].offsetWidth + (Number.isFinite(gap) ? gap : 36);
    radius = width / (2 * Math.tan(Math.PI / Math.max(total, 3)));
    render();
  };

  listen(root.querySelector(".kx-carousel__prev"), "click", () => go(target - 1));
  listen(root.querySelector(".kx-carousel__next"), "click", () => go(target + 1));
  items.forEach((item, i) => listen(item, "click", () => {
    if (!dragged) go(target + Math.round(offset(i, target)));
  }));

  listen(track, "pointerdown", (e) => {
    dragged = false;
    if (e.button) return;
    drag = { x: e.clientX, from: pos, lastX: e.clientX, time: e.timeStamp, speed: 0, id: e.pointerId };
  });

  listen(track, "pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x;
    if (!dragged && Math.abs(dx) < 6) return;
    if (!dragged) {
      dragged = true;
      track.setPointerCapture(e.pointerId);
      root.classList.add("is-dragging");
    }
    const unit = items[0].offsetWidth;
    drag.speed = (drag.lastX - e.clientX) / Math.max(e.timeStamp - drag.time, 8) / unit;
    drag.lastX = e.clientX;
    drag.time = e.timeStamp;
    pos = target = drag.from - dx / unit;
    render();
  });

  const release = (e) => {
    if (!drag) return;
    const fling = e.timeStamp - drag.time < 80 ? Math.max(-2, Math.min(2, drag.speed * 180)) : 0;
    drag = null;
    root.classList.remove("is-dragging");
    go(pos + fling);
  };
  listen(track, "pointerup", release);
  listen(track, "pointercancel", release);
  listen(track, "pointerleave", () => { if (!dragged) drag = null; });
  listen(track, "dragstart", (e) => e.preventDefault());

  listen(root, "keydown", (e) => {
    const dir = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!dir) return;
    e.preventDefault();
    go(target + dir);
  });

  listen(track, "wheel", (e) => {
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (e.ctrlKey || !delta) return;
    e.preventDefault();
    if (e.timeStamp < wheelLock) return;
    wheelSum += delta * (e.deltaMode ? 40 : 1);
    if (Math.abs(wheelSum) < 40) return;
    go(target + Math.sign(wheelSum));
    wheelSum = 0;
    wheelLock = e.timeStamp + 220;
  }, { passive: false });

  const resize = new ResizeObserver(layout);
  resize.observe(items[0]);
  const restyle = new MutationObserver(layout);
  restyle.observe(root, { attributes: true, attributeFilter: ["style"] });
  if (el !== root) restyle.observe(el, { attributes: true, attributeFilter: ["style"] });

  function destroy() {
    cancelAnimationFrame(frame);
    ac.abort();
    resize.disconnect();
    restyle.disconnect();
  }

  layout();
  return destroy;
},
],
'morph-gallery-carousel':[["kx-morph-carousel"],(el)=>{
  const root = el.matches(".kx-carousel--morph") ? el : el.querySelector(".kx-carousel--morph");
  if (!root) return;
  const track = root.querySelector(".kx-carousel__track"), dots = root.querySelector(".kx-carousel__dots");

  if (!track.children.length) for (let i = 1; i <= Number(track.dataset.count); i++) {
    const li = document.createElement("li"), img = new Image();
    li.className = "kx-carousel__item";
    img.src = track.dataset.src.replace("{i}", i);
    img.alt = "";
    li.append(img);
    track.append(li);
  }

  const items = [...track.children], total = items.length;
  if (!total) return;

  const ac = new AbortController();
  const listen = (target, type, fn) => target.addEventListener(type, fn, { signal: ac.signal });
  let active = 0, startX = null;

  const go = (n) => {
    const next = (n + total) % total;
    if (next === active) return;
    items.forEach((item, i) => {
      item.classList.toggle("is-previous", i === active);
      item.classList.toggle("is-active", i === next);
      item.setAttribute("aria-hidden", i !== next);
    });
    active = next;
    [...dots.children].forEach((dot, i) => dot.setAttribute("aria-current", i === active));
    dots.scrollTo({ left: dots.children[active].offsetLeft - dots.clientWidth / 2, behavior: "smooth" });
  };

  dots.replaceChildren(...items.map((item, i) => {
    const dot = document.createElement("button"), thumb = new Image();
    dot.type = "button";
    dot.setAttribute("aria-label", `Go to image ${i + 1}`);
    dot.setAttribute("aria-current", i === 0);
    thumb.src = item.querySelector("img").src;
    thumb.alt = "";
    dot.append(thumb);
    listen(dot, "click", () => go(i));
    return dot;
  }));
  items.forEach((item, i) => { item.classList.toggle("is-active", i === 0); item.setAttribute("aria-hidden", i !== 0); });

  listen(root.querySelector(".kx-carousel__prev"), "click", () => go(active - 1));
  listen(root.querySelector(".kx-carousel__next"), "click", () => go(active + 1));
  listen(dots, "animationend", () => { if (parseFloat(getComputedStyle(root).getPropertyValue("--_auto")) > 0) go(active + 1); });
  listen(root, "keydown", (e) => { const dir = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (dir) { e.preventDefault(); go(active + dir); } });
  listen(root, "dragstart", (e) => e.preventDefault());
  listen(root, "pointerdown", (e) => { startX = e.target.closest("button") ? null : e.clientX; });
  listen(root, "pointerup", (e) => { if (startX !== null && Math.abs(e.clientX - startX) > 40) go(active + (e.clientX < startX ? 1 : -1)); startX = null; });
  listen(root, "pointercancel", () => { startX = null; });

  return () => ac.abort();
},],
 
      /* loaders */
    'arc-loader': [["kx-arc"], null],
    'dots-loader': [["kx-dots"], null],
    'skeleton-loader': [["kx-sk"], null],
    'ripple-loader': [["kx-rp"], null]
    
  };

   const build = {
    'flip-card': flip,
    ...Object.fromEntries(Object.entries(SPEC).map(([id, [cls, on, html]]) => [id, el => {
      el.classList.add(...cls);
      if (html) el.innerHTML = html;
      if (on && !(still && FOLLOW.includes(id))) on(el);
    }]))
  };

  const init = () => document.querySelectorAll('[data-kinex]:not([data-kx-ready])').forEach(el => {
    const make = build[el.dataset.kinex];
    if (make) { el.dataset.kxReady = '1'; make(el); }
  });
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();
  new MutationObserver(init).observe(document.documentElement, { childList: true, subtree: true }); // components added later

  window.Kinex = { version: '1.1.1', init, components: Object.keys(build) };
})(); 