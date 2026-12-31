/* KINEX registry: the ONLY file you edit to add a component.
   To add a component: copy an entry below, give it a new key, name, cat, css, html, on and groups.
   Cards open card.html, Buttons open button.html (see kxPage). For a button entry also set tag:'button' and label.
   cat = category it appears in (one of CATEGORIES), featured:true = also listed under Featured.
   Use a unique class prefix in css so previews never clash with other components. */
const kxSlug=t=>t.toLowerCase().replace(/\W+/g,'-');
const CATEGORIES=['Buttons','Cards','Navigation','Forms','Text Effects','Backgrounds','Loaders','Carousels'];
const kxVar=(b,k)=>getComputedStyle(b).getPropertyValue(k).trim();
const kxTrack=b=>b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--mx',e.clientX-r.left+'px');b.style.setProperty('--my',e.clientY-r.top+'px')});
const kxPage=id=>({Cards:'card',Buttons:'button','Text Effects':'text',Navigation:'navigation',Forms:'forms',Backgrounds:'backgrounds',Loaders:'loaders',carousels:'carousels'}[COMPONENTS[id].cat]||'card')+'.html?c='+id;
const kxBtn=`.kx-b{--kx-fg:#fff;--kx-radius:999px;--kx-size:1rem;display:inline-flex;align-items:center;justify-content:center;gap:.5rem;position:relative;overflow:hidden;isolation:isolate;padding:.85em 2em;border:0;border-radius:var(--kx-radius);color:var(--kx-fg);font-family:inherit;font-weight:700;font-size:var(--kx-size);line-height:1.2;white-space:nowrap;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .25s cubic-bezier(.2,.9,.3,1),box-shadow .3s,filter .3s}
.kx-b:focus-visible{outline:3px solid currentColor;outline-offset:3px}
.kx-b:disabled{opacity:.5;cursor:not-allowed}
@media(prefers-reduced-motion:reduce){.kx-b,.kx-b *{animation:none!important;transition-duration:.01s!important}}
`;
const CDN='https://cdn.jsdelivr.net/gh/AliAhmad1101/KINEX@main/kinex.js';

/* shared markup for entries that need more than a one-line snippet */
const kxDockLinks='<a href="#" aria-label="Home"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 10.6 12 3.4l8.5 7.2"/><path d="M5.6 9.6V20h12.8V9.6"/></svg></a>\n  <a href="#" aria-label="Search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20.5 20.5-4-4"/></svg></a>\n  <a href="#" aria-label="Library"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/><path d="m3 17.5 9 5 9-5"/></svg></a>\n  <a href="#" aria-label="Messages"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7.5 8 5.5 8-5.5"/></svg></a>\n  <a href="#" aria-label="Settings"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.1"/><path d="M12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21M5.8 5.8l1.6 1.6M16.6 16.6l1.6 1.6M18.2 5.8l-1.6 1.6M7.4 16.6l-1.6 1.6"/></svg></a>';
const kxOtpCells=['1','2','3','4'].map(n=>'<input inputmode="numeric" maxlength="1" autocomplete="one-time-code" aria-label="Digit '+n+'">').join('\n  ');
const kxCheckInner='<input type="checkbox" checked>\n  <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="1.6" y="1.6" width="20.8" height="20.8" rx="6.4"/><path d="M6.6 12.5 10.2 16 17.6 8.2"/></svg>\n  <span>Remember this device</span>';

/* ═══════════════ kinex.js RUNTIME FUNCTIONS (paste these) ═══════════════
   These are the only four behaviours that need JavaScript. Each one is used
   twice: as `on` so the KINEX studio preview works, and as `kinex` so you can
   copy the very same function into kinex.js's runtime table, keyed by its
   component id (kxHold -> 'hold-btn', kxFlap -> 'flap-text', etc). */
const kxHold=b=>{ /* kinex.js runtime: key 'hold-btn' */
  let timer,back;
  const stop=()=>{clearTimeout(timer);clearTimeout(back)};
  const reset=()=>{b.classList.remove('kx-holding','kx-held');if(b.dataset.kxLabel){b.textContent=b.dataset.kxLabel;delete b.dataset.kxLabel}};
  const start=e=>{
    if(b.disabled||b.classList.contains('kx-held'))return;
    if(e.type==='keydown'&&e.key!==' '&&e.key!=='Enter')return;
    stop();b.classList.remove('kx-held');
    if(!b.dataset.kxLabel)b.dataset.kxLabel=b.textContent;
    b.classList.add('kx-holding');
    timer=setTimeout(()=>{b.classList.remove('kx-holding');b.classList.add('kx-held');b.textContent=b.dataset.done||'Confirmed';back=setTimeout(reset,1400)},(parseFloat(kxVar(b,'--kx-time'))||1.2)*1000)};
  const end=()=>{clearTimeout(timer);if(!b.classList.contains('kx-held'))b.classList.remove('kx-holding')};
  b.addEventListener('pointerdown',start);b.addEventListener('pointerup',end);b.addEventListener('pointerleave',end);b.addEventListener('pointercancel',end);
  b.addEventListener('keydown',start);b.addEventListener('keyup',e=>{(e.key===' '||e.key==='Enter')&&end()});
  b.addEventListener('contextmenu',e=>e.preventDefault())};
const kxFlap=el=>{ /* kinex.js runtime: key 'flap-text' */
  let busy=false;const quiet=matchMedia('(prefers-reduced-motion:reduce)').matches;
  el.addEventListener('pointerenter',()=>{
    if(busy||quiet)return;const txt=el.textContent;if(!txt.trim())return;busy=true;
    const cells=[...txt].map(ch=>{const s=document.createElement('span');s.className='kx-flap';s.textContent=ch;return s});
    el.textContent='';el.append(...cells);
    const gap=Math.max(40,Math.min(90,520/cells.length));
    cells.forEach((c,i)=>setTimeout(()=>{c.classList.add('kx-flip');setTimeout(()=>{c.textContent=txt[i];c.classList.remove('kx-flip')},150)},i*gap));
    setTimeout(()=>{el.textContent=txt;busy=false},cells.length*gap+430)
  });
  el.addEventListener('focus',()=>el.dispatchEvent(new PointerEvent('pointerenter')))};
const kxScramble=el=>{ /* kinex.js runtime: key 'scramble-text' */
  const glyphs='!<>-_\\/[]{}=+*^?#$%&@';let busy=false;const quiet=matchMedia('(prefers-reduced-motion:reduce)').matches;
  el.addEventListener('pointerenter',()=>{
    if(busy||quiet)return;const txt=el.textContent;if(!txt.trim())return;busy=true;
    const n=txt.length,ms=Math.min(900,260+n*30),t0=performance.now();
    const step=now=>{const p=Math.min(1,(now-t0)/ms),lock=Math.floor(p*n*1.7);
      el.textContent=[...txt].map((ch,i)=>ch===' '?' ':(i<lock?ch:glyphs[Math.random()*glyphs.length|0])).join('');
      if(p<1)requestAnimationFrame(step);else{el.textContent=txt;busy=false}};
    requestAnimationFrame(step)
  });
  el.addEventListener('focus',()=>el.dispatchEvent(new PointerEvent('pointerenter')))};
const kxWave=el=>{ /* kinex.js runtime: key 'wave-text' */
  let busy=false;const quiet=matchMedia('(prefers-reduced-motion:reduce)').matches;
  el.addEventListener('pointerenter',()=>{
    if(busy||quiet)return;const txt=el.textContent;if(!txt.trim())return;busy=true;
    const cells=[...txt].map((ch,i)=>{const s=document.createElement('span');s.className='kx-wv';s.textContent=ch;s.style.animationDelay=(i*45)+'ms';return s});
    el.textContent='';el.append(...cells);
    setTimeout(()=>{el.textContent=txt;busy=false},cells.length*45+700)
  });
  el.addEventListener('focus',()=>el.dispatchEvent(new PointerEvent('pointerenter')))};

/* ═════════════════ HOW A COMPONENT GETS INTO kinex.js ═════════════════
   Every entry below is split into the exact pieces kinex.js needs, so you can
   copy them across by hand and the component then works anywhere, for anyone
   who only loads kinex.js:

     css    → paste into the kinex.js stylesheet (the entry's first line is a
              "kinex.js: paste this css" marker). Needed by EVERY component.
     kinex  → paste into the kinex.js runtime/init table, keyed by the entry id.
              Only exists on components that need JS (hold-btn, text effects...).
     html   → the markup a user drops in their page: <TAG data-kinex="id">…</TAG>
              kinex.js finds it with [data-kinex] and wires up that entry's kinex.

   CSS-only components (develop-card, stamp-card, peel-card, keycap-btn,
   sticker-btn, liquid-text, press-text, print-text) have no `kinex` key —
   pasting their css is enough. */

/* ADD NEW COMPONENTS HERE. One entry each, no other change needed. The preview is self-contained (no kinex.js needed).
   inner = markup users fill in, css/html = what the preview shows (same as kinex.js builds), on = preview interaction,
   v = CSS variable, t = color | range, d = default, side = face shown while editing (0 front, 1 back) */
const COMPONENTS={
 'flip-card':{name:'Flip Card',hint:'Hover to zoom, click to flip',desc:'Zooms on hover, flips on click to reveal a second side.',cat:'Cards',featured:true,
  inner:'<div data-front><!-- your front content --></div>\n  <div data-back><!-- your back content --></div>',
  css:`.kx-card{--kx-w:200px;--kx-radius:20px;--kx-front-bg:linear-gradient(160deg,#ff8a5b,#e83e8c);--kx-front-fg:#fff;--kx-back-bg:#fffaf5;--kx-back-fg:#1c1c24;display:inline-block;width:var(--kx-w);aspect-ratio:5/7;perspective:1200px;cursor:pointer;outline:none;transition:transform .35s cubic-bezier(.2,.9,.3,1)}
.kx-card:hover{transform:scale(1.06)}
.kx-card:focus-visible{outline:3px solid #fff8;outline-offset:6px;border-radius:var(--kx-radius)}
.kx-inner{position:relative;width:100%;height:100%;transform-style:preserve-3d;transition:transform .8s cubic-bezier(.4,.2,.2,1)}
.kx-flipped .kx-inner{transform:rotateY(180deg)}
.kx-face{position:absolute;inset:0;border-radius:var(--kx-radius);overflow:hidden;backface-visibility:hidden;-webkit-backface-visibility:hidden;box-shadow:0 14px 34px rgba(0,0,0,.18);transition:box-shadow .35s}
.kx-card:hover .kx-face{box-shadow:0 26px 54px rgba(0,0,0,.28)}
.kx-front{background:var(--kx-front-bg);color:var(--kx-front-fg)}
.kx-front::before{content:'';position:absolute;inset:0;background:radial-gradient(circle at 85% 12%,rgba(255,255,255,.28),transparent 45%)}
.kx-back{background:var(--kx-back-bg);color:var(--kx-back-fg);transform:rotateY(180deg)}`,
  html:'<div class="kx-card" tabindex="0"><div class="kx-inner"><div class="kx-face kx-front"></div><div class="kx-face kx-back"></div></div></div>',
  on:c=>{c.onclick=()=>c.classList.toggle('kx-flipped');c.onkeydown=e=>e.key==='Enter'&&c.click()},
  groups:[
   {g:'Front',side:0,f:[{l:'Background',v:'--kx-front-bg',t:'color',d:'#e83e8c'},{l:'Text',v:'--kx-front-fg',t:'color',d:'#ffffff'}]},
   {g:'Back',side:1,f:[{l:'Background',v:'--kx-back-bg',t:'color',d:'#fffaf5'},{l:'Text',v:'--kx-back-fg',t:'color',d:'#1c1c24'}]},
   {g:'Size',f:[{l:'Width',v:'--kx-w',t:'range',min:160,max:400,d:200,u:'px'},{l:'Corners',v:'--kx-radius',t:'range',min:0,max:40,d:20,u:'px'}]}]},
 'tilt-card':{name:'Tilt Card',hint:'Move your cursor over the card',desc:'Leans toward your cursor in 3D with a moving glare.',cat:'Cards',
  inner:'<!-- your content -->',
  css:`.kx-tilt{--kx-w:300px;--kx-radius:20px;--kx-bg:#1b1b24;--kx-fg:#fff;--kx-tilt:14;--kx-glare:rgba(255,255,255,.35);position:relative;display:inline-block;vertical-align:top;box-sizing:border-box;width:var(--kx-w);aspect-ratio:5/7;padding:1.6rem;border-radius:var(--kx-radius);background:var(--kx-bg);color:var(--kx-fg);font-family:inherit;box-shadow:0 14px 34px rgba(0,0,0,.25);transform-style:preserve-3d;transform:perspective(900px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg)) scale(var(--s,1));transition:transform .5s cubic-bezier(.2,.9,.3,1),box-shadow .4s}
.kx-tilt.kx-on{transition:transform .08s linear,box-shadow .4s;box-shadow:0 30px 60px rgba(0,0,0,.4)}
.kx-tilt>*{transform:translateZ(30px)}
.kx-tilt::after{content:'';position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:0;transition:opacity .4s;background:radial-gradient(circle at var(--gx,50%) var(--gy,50%),var(--kx-glare),transparent 55%)}
.kx-tilt.kx-on::after{opacity:1}
@media(prefers-reduced-motion:reduce){.kx-tilt{transition:none!important}}`,
  html:'<div class="kx-tilt"></div>',
  on:c=>{const s=(k,v)=>c.style.setProperty(k,v);
   c.onpointermove=e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height,m=parseFloat(getComputedStyle(c).getPropertyValue('--kx-tilt'))||14;
    c.classList.add('kx-on');s('--ry',(x-.5)*2*m+'deg');s('--rx',(.5-y)*2*m+'deg');s('--gx',x*100+'%');s('--gy',y*100+'%');s('--s',1.04)};
   c.onpointerleave=()=>{c.classList.remove('kx-on');['--rx','--ry','--s'].forEach(p=>c.style.removeProperty(p))}},
  groups:[
   {g:'Card',f:[{l:'Background',v:'--kx-bg',t:'color',d:'#1b1b24'},{l:'Text',v:'--kx-fg',t:'color',d:'#ffffff'}]},
   {g:'Motion',f:[{l:'Tilt angle',v:'--kx-tilt',t:'range',min:2,max:30,d:14,u:''}]},
   {g:'Size',f:[{l:'Width',v:'--kx-w',t:'range',min:200,max:400,d:300,u:'px'},{l:'Corners',v:'--kx-radius',t:'range',min:0,max:40,d:20,u:'px'}]}]},
 'holo-card':{name:'Holo Card',hint:'Hover to see the foil follow you',desc:'A rainbow foil shimmer that drifts and follows the pointer.',cat:'Cards',featured:true,
  inner:'<!-- your content -->',
  css:`.kx-holo{--kx-w:300px;--kx-radius:20px;--kx-bg:#12121a;--kx-fg:#fff;position:relative;display:inline-block;vertical-align:top;box-sizing:border-box;width:var(--kx-w);aspect-ratio:5/7;padding:1.6rem;border-radius:var(--kx-radius);background:var(--kx-bg);color:var(--kx-fg);font-family:inherit;overflow:hidden;isolation:isolate;box-shadow:0 14px 34px rgba(0,0,0,.3);transition:transform .4s cubic-bezier(.2,.9,.3,1),box-shadow .4s}
.kx-holo:hover{transform:translateY(-8px);box-shadow:0 28px 50px rgba(0,0,0,.45)}
.kx-holo::before,.kx-holo::after{content:'';position:absolute;inset:0;z-index:-1;pointer-events:none;mix-blend-mode:screen}
.kx-holo::before{background:linear-gradient(115deg,transparent 25%,#ff00aa77 38%,#00e5ff77 50%,#ffe60077 62%,transparent 75%) var(--hx,0%) 0/260% 100% no-repeat;animation:kx-shine 3.5s ease-in-out infinite alternate}
.kx-holo.kx-on::before{animation:none}
.kx-holo::after{opacity:0;transition:opacity .4s;background:radial-gradient(circle at var(--gx,50%) var(--gy,50%),rgba(255,255,255,.25),transparent 50%)}
.kx-holo.kx-on::after{opacity:1}
@keyframes kx-shine{from{background-position:0 0}to{background-position:100% 0}}
@media(prefers-reduced-motion:reduce){.kx-holo::before{animation:none}}`,
  html:'<div class="kx-holo"></div>',
  on:c=>{c.onpointermove=e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    c.classList.add('kx-on');c.style.setProperty('--hx',(1-x)*60+20+'%');c.style.setProperty('--gx',x*100+'%');c.style.setProperty('--gy',y*100+'%')};
   c.onpointerleave=()=>c.classList.remove('kx-on')},
  groups:[
   {g:'Card',f:[{l:'Background',v:'--kx-bg',t:'color',d:'#12121a'},{l:'Text',v:'--kx-fg',t:'color',d:'#ffffff'}]},
   {g:'Size',f:[{l:'Width',v:'--kx-w',t:'range',min:200,max:400,d:300,u:'px'},{l:'Corners',v:'--kx-radius',t:'range',min:0,max:40,d:20,u:'px'}]}]},
 'shimmer-btn':{name:'Shimmer',desc:'A light sweep loops across it and a spotlight follows your cursor.',cat:'Buttons',featured:true,tag:'button',label:'Get started',inner:'Get started',hint:'Hover and click it',
  css:kxBtn+`.kx-b-shimmer{--kx-c1:#7c3aed;--kx-c2:#db2777;--kx-speed:2.4s;background:linear-gradient(135deg,var(--kx-c1),var(--kx-c2));box-shadow:0 6px 22px color-mix(in srgb,var(--kx-c1) 45%,transparent)}
.kx-b-shimmer::before,.kx-b-shimmer::after{content:'';position:absolute;inset:0;z-index:-1;pointer-events:none}
.kx-b-shimmer::before{background:linear-gradient(100deg,transparent 30%,rgba(255,255,255,.45) 50%,transparent 70%) -150% 0/60% 100% no-repeat;animation:kx-shim var(--kx-speed) linear infinite}
.kx-b-shimmer::after{opacity:0;transition:opacity .3s;background:radial-gradient(circle 70px at var(--mx,50%) var(--my,50%),rgba(255,255,255,.35),transparent)}
.kx-b-shimmer:hover{transform:translateY(-3px);box-shadow:0 12px 30px color-mix(in srgb,var(--kx-c1) 60%,transparent)}
.kx-b-shimmer:hover::after{opacity:1}
.kx-b-shimmer:active{transform:scale(.97)}
@keyframes kx-shim{to{background-position:250% 0}}`,
  html:'<button class="kx-b kx-b-shimmer">Get started</button>',
  on:b => kxTrack(b),
  groups:[{"g":"Label","f":[{"l":"Text","t":"text","d":"Get started"}]},{"g":"Color","f":[{"l":"From","v":"--kx-c1","t":"color","d":"#7c3aed"},{"l":"To","v":"--kx-c2","t":"color","d":"#db2777"},{"l":"Text","v":"--kx-fg","t":"color","d":"#ffffff"}]},{"g":"Shape","f":[{"l":"Radius","v":"--kx-radius","t":"range","min":0,"max":40,"d":40,"u":"px","step":1},{"l":"Text size","v":"--kx-size","t":"range","min":0.8,"max":1.6,"d":1,"u":"rem","step":0.05}]},{"g":"Motion","f":[{"l":"Shimmer speed","v":"--kx-speed","t":"range","min":1,"max":4,"d":2.4,"u":"s","step":0.1}]}]},
 'magnetic-btn':{name:'Magnetic',desc:'Leans toward your cursor as you approach, then presses down like a key.',cat:'Buttons',tag:'button',label:'Hover me',inner:'Hover me',hint:'Hover and click it',
  css:kxBtn+`.kx-b-magnetic{--kx-bg:#fafafa;--kx-fg:#111;--kx-depth:6px;--kx-pull:.35;--kx-radius:14px;background:var(--kx-bg);transform:translate(var(--tx,0px),var(--ty,0px));box-shadow:0 var(--kx-depth) 0 color-mix(in srgb,var(--kx-bg) 50%,#000),0 calc(var(--kx-depth)*2.5) 24px rgba(0,0,0,.3);transition:transform .2s cubic-bezier(.2,.9,.3,1),box-shadow .15s}
.kx-b-magnetic:hover{filter:brightness(1.06)}
.kx-b-magnetic:active{transform:translate(var(--tx,0px),calc(var(--ty,0px) + var(--kx-depth)));box-shadow:0 0 0 color-mix(in srgb,var(--kx-bg) 50%,#000),0 2px 8px rgba(0,0,0,.3)}`,
  html:'<button class="kx-b kx-b-magnetic">Hover me</button>',
  on:b => { const f = e => { if (!b.isConnected) return removeEventListener('pointermove', f); const r = b.getBoundingClientRect(), dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height / 2, near = Math.hypot(dx, dy) < Math.max(r.width, r.height) / 2 + 60, p = parseFloat(kxVar(b, '--kx-pull')) || .35; b.style.setProperty('--tx', near ? dx * p + 'px' : '0px'); b.style.setProperty('--ty', near ? dy * p + 'px' : '0px') }; addEventListener('pointermove', f) },
  groups:[{"g":"Label","f":[{"l":"Text","t":"text","d":"Hover me"}]},{"g":"Color","f":[{"l":"Background","v":"--kx-bg","t":"color","d":"#fafafa"},{"l":"Text","v":"--kx-fg","t":"color","d":"#111111"}]},{"g":"Shape","f":[{"l":"Radius","v":"--kx-radius","t":"range","min":0,"max":40,"d":14,"u":"px","step":1},{"l":"Text size","v":"--kx-size","t":"range","min":0.8,"max":1.6,"d":1,"u":"rem","step":0.05}]},{"g":"Motion","f":[{"l":"Depth","v":"--kx-depth","t":"range","min":2,"max":12,"d":6,"u":"px","step":1},{"l":"Pull","v":"--kx-pull","t":"range","min":0.1,"max":0.6,"d":0.35,"u":"","step":0.05}]}]},
 'ripple-btn':{name:'Ripple',desc:'A ripple spreads from the exact point you click or tap.',cat:'Buttons',tag:'button',label:'Click me',inner:'Click me',hint:'Hover and click it',
  css:kxBtn+`.kx-b-ripple{--kx-bg:#e11d48;--kx-ripple:#ffffff;--kx-radius:14px;background:var(--kx-bg);box-shadow:0 6px 20px color-mix(in srgb,var(--kx-bg) 40%,transparent)}
.kx-b-ripple:hover{transform:translateY(-2px);box-shadow:0 12px 28px color-mix(in srgb,var(--kx-bg) 55%,transparent)}
.kx-b-ripple:active{transform:scale(.97)}
.kx-rip{position:absolute;z-index:-1;border-radius:50%;pointer-events:none;background:var(--kx-ripple);transform:translate(-50%,-50%) scale(0);animation:kx-rip .7s ease-out forwards}
@keyframes kx-rip{from{opacity:.55}to{opacity:0;transform:translate(-50%,-50%) scale(1)}}`,
  html:'<button class="kx-b kx-b-ripple">Click me</button>',
  on:b => b.addEventListener('click', e => { const r = b.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2, s = document.createElement('span'); s.className = 'kx-rip'; s.style.cssText = `width:${d}px;height:${d}px;left:${e.detail ? e.clientX - r.left : r.width / 2}px;top:${e.detail ? e.clientY - r.top : r.height / 2}px`; b.append(s); s.onanimationend = () => s.remove() }),
  groups:[{"g":"Label","f":[{"l":"Text","t":"text","d":"Click me"}]},{"g":"Color","f":[{"l":"Background","v":"--kx-bg","t":"color","d":"#e11d48"},{"l":"Ripple","v":"--kx-ripple","t":"color","d":"#ffffff"},{"l":"Text","v":"--kx-fg","t":"color","d":"#ffffff"}]},{"g":"Shape","f":[{"l":"Radius","v":"--kx-radius","t":"range","min":0,"max":40,"d":14,"u":"px","step":1},{"l":"Text size","v":"--kx-size","t":"range","min":0.8,"max":1.6,"d":1,"u":"rem","step":0.05}]}]},
 'neon-btn':{name:'Neon Glow',desc:'An outline that lights up under your cursor and pulses when pressed.',cat:'Buttons',tag:'button',label:'Glow up',inner:'Glow up',hint:'Hover and click it',
  css:kxBtn+`.kx-b-neon{--kx-neon:#22d3ee;--kx-glow:28px;background:transparent;color:var(--kx-neon);box-shadow:inset 0 0 0 2px var(--kx-neon);transition:transform .25s cubic-bezier(.2,.9,.3,1),box-shadow .3s}
.kx-b-neon::before{content:'';position:absolute;inset:0;z-index:-1;opacity:0;transition:opacity .3s;background:radial-gradient(circle 90px at var(--mx,50%) var(--my,50%),color-mix(in srgb,var(--kx-neon) 45%,transparent),transparent 70%)}
.kx-b-neon:hover{transform:scale(1.04);box-shadow:inset 0 0 0 2px var(--kx-neon),inset 0 0 calc(var(--kx-glow)/2) color-mix(in srgb,var(--kx-neon) 35%,transparent),0 0 var(--kx-glow) color-mix(in srgb,var(--kx-neon) 65%,transparent)}
.kx-b-neon:hover::before{opacity:1}
.kx-b-neon:active{transform:scale(.97)}
.kx-ping{animation:kx-ping .6s ease-out}
@keyframes kx-ping{from{outline:2px solid var(--kx-neon);outline-offset:0}to{outline:2px solid transparent;outline-offset:18px}}`,
  html:'<button class="kx-b kx-b-neon">Glow up</button>',
  on:b => { kxTrack(b); b.addEventListener('click', () => { b.classList.remove('kx-ping'); void b.offsetWidth; b.classList.add('kx-ping') }) },
  groups:[{"g":"Label","f":[{"l":"Text","t":"text","d":"Glow up"}]},{"g":"Color","f":[{"l":"Neon","v":"--kx-neon","t":"color","d":"#22d3ee"}]},{"g":"Shape","f":[{"l":"Radius","v":"--kx-radius","t":"range","min":0,"max":40,"d":40,"u":"px","step":1},{"l":"Text size","v":"--kx-size","t":"range","min":0.8,"max":1.6,"d":1,"u":"rem","step":0.05}]},{"g":"Motion","f":[{"l":"Glow size","v":"--kx-glow","t":"range","min":10,"max":60,"d":28,"u":"px","step":1}]}]},
 'confetti-btn':{name:'Confetti',desc:'Pops a burst of confetti from wherever you click.',cat:'Buttons',tag:'button',label:'Celebrate',inner:'Celebrate',hint:'Hover and click it',
  css:kxBtn+`.kx-b-confetti{--kx-bg:#f59e0b;--kx-fg:#1f1300;--kx-p1:#ef4444;--kx-p2:#3b82f6;--kx-count:22;--kx-radius:14px;overflow:visible;background:var(--kx-bg);box-shadow:0 6px 0 color-mix(in srgb,var(--kx-bg) 55%,#000)}
.kx-b-confetti:hover{transform:translateY(-3px) rotate(-1.5deg)}
.kx-b-confetti:active{transform:translateY(5px);box-shadow:0 1px 0 color-mix(in srgb,var(--kx-bg) 55%,#000)}
.kx-cf{position:absolute;z-index:5;width:7px;height:11px;border-radius:2px;pointer-events:none}`,
  html:'<button class="kx-b kx-b-confetti">Celebrate</button>',
  on:b => b.addEventListener('click', e => { const r = b.getBoundingClientRect(), n = +kxVar(b, '--kx-count') || 22, x = e.detail ? e.clientX - r.left : r.width / 2, y = e.detail ? e.clientY - r.top : r.height / 2, cols = [kxVar(b, '--kx-p1'), kxVar(b, '--kx-p2'), kxVar(b, '--kx-bg'), '#fff']; for (let i = 0; i < n; i++) { const s = document.createElement('i'), a = Math.random() * 6.283, d = 50 + Math.random() * 70; s.className = 'kx-cf'; s.style.cssText = `left:${x}px;top:${y}px;background:${cols[i % 4]}`; b.append(s); s.animate([{ transform: 'translate(-50%,-50%) rotate(0)', opacity: 1 }, { transform: `translate(calc(-50% + ${Math.cos(a) * d}px),calc(-50% + ${Math.sin(a) * d + 30}px)) rotate(${Math.random() * 720}deg)`, opacity: 0 }], { duration: 600 + Math.random() * 400, easing: 'cubic-bezier(.2,.8,.3,1)' }).onfinish = () => s.remove() } }),
  groups:[{"g":"Label","f":[{"l":"Text","t":"text","d":"Celebrate"}]},{"g":"Color","f":[{"l":"Background","v":"--kx-bg","t":"color","d":"#f59e0b"},{"l":"Text","v":"--kx-fg","t":"color","d":"#1f1300"},{"l":"Burst A","v":"--kx-p1","t":"color","d":"#ef4444"},{"l":"Burst B","v":"--kx-p2","t":"color","d":"#3b82f6"}]},{"g":"Shape","f":[{"l":"Radius","v":"--kx-radius","t":"range","min":0,"max":40,"d":14,"u":"px","step":1},{"l":"Text size","v":"--kx-size","t":"range","min":0.8,"max":1.6,"d":1,"u":"rem","step":0.05}]},{"g":"Motion","f":[{"l":"Particles","v":"--kx-count","t":"range","min":8,"max":40,"d":22,"u":"","step":1}]}]},
 'progress-btn':{name:'Progress',desc:'Fills like a progress bar on click, then confirms with a check.',cat:'Buttons',tag:'button',label:'Save changes',inner:'Save changes',hint:'Hover and click it',
  css:kxBtn+`.kx-b-progress{--kx-bg:#2563eb;--kx-fill:#60a5fa;--kx-time:1.6s;--kx-radius:14px;background:var(--kx-bg);box-shadow:0 6px 20px color-mix(in srgb,var(--kx-bg) 40%,transparent)}
.kx-b-progress::before{content:'';position:absolute;inset:0;z-index:-1;background:var(--kx-fill);transform:scaleX(0);transform-origin:left}
.kx-b-progress.kx-run::before{transform:none;transition:transform var(--kx-time) cubic-bezier(.4,0,.2,1)}
.kx-b-progress.kx-done::before{background:#22c55e}
.kx-b-progress:hover{transform:translateY(-2px)}
.kx-b-progress.kx-run{pointer-events:none}`,
  html:'<button class="kx-b kx-b-progress">Save changes</button>',
  on:b => b.addEventListener('click', () => { if (b.classList.contains('kx-run')) return; const t = (parseFloat(kxVar(b, '--kx-time')) || 1.6) * 1000, html = b.innerHTML; b.classList.add('kx-run'); b.textContent = b.dataset.loading || 'Loading\u2026'; setTimeout(() => { b.classList.add('kx-done'); b.textContent = b.dataset.done || 'Done \u2713' }, t); setTimeout(() => { b.classList.remove('kx-run', 'kx-done'); b.innerHTML = html }, t + 1300) }),
  groups:[{"g":"Label","f":[{"l":"Text","t":"text","d":"Save changes"}]},{"g":"Color","f":[{"l":"Background","v":"--kx-bg","t":"color","d":"#2563eb"},{"l":"Fill","v":"--kx-fill","t":"color","d":"#60a5fa"},{"l":"Text","v":"--kx-fg","t":"color","d":"#ffffff"}]},{"g":"Shape","f":[{"l":"Radius","v":"--kx-radius","t":"range","min":0,"max":40,"d":14,"u":"px","step":1},{"l":"Text size","v":"--kx-size","t":"range","min":0.8,"max":1.6,"d":1,"u":"rem","step":0.05}]},{"g":"Motion","f":[{"l":"Duration","v":"--kx-time","t":"range","min":0.5,"max":4,"d":1.6,"u":"s","step":0.1}]}]},

 /* ══════════════════════════ NEW CARDS ══════════════════════════ */
 'develop-card':{name:'Instant Photo',hint:'Hover the print to develop it',desc:'A polaroid that slowly develops from washed-out grey into full colour.',cat:'Cards',featured:true,
  inner:'<div class="kx-dev-win"><!-- your photo or content --></div>\n  <p class="kx-dev-cap">summer, undeveloped</p>',
  /* kinex.js: paste this css into the kinex.js stylesheet (no JS needed) */
  css:`/* kinex.js: paste this css */
.kx-dev{--kx-w:300px;--kx-paper:#f7f3ea;--kx-ink:#2b2620;--kx-time:.9s;position:relative;display:inline-block;vertical-align:top;box-sizing:border-box;width:var(--kx-w);padding:.9rem .9rem 3.2rem;border-radius:5px;background:var(--kx-paper);color:var(--kx-ink);font-family:inherit;box-shadow:0 4px 8px #0002,0 22px 44px #0005;transform:rotate(-2deg);transition:transform .5s cubic-bezier(.2,.9,.3,1),box-shadow .5s;outline:none}
.kx-dev:hover,.kx-dev:focus-visible{transform:rotate(-.4deg) translateY(-7px);box-shadow:0 8px 14px #0002,0 34px 62px #0006}
.kx-dev-win{position:relative;aspect-ratio:1/1;border-radius:2px;overflow:hidden;background:linear-gradient(168deg,#93c5fd,#c084fc 42%,#fdba74 78%,#fca5a5);filter:saturate(.08) brightness(1.4) contrast(.72);transition:filter var(--kx-time) ease,transform var(--kx-time) ease}
.kx-dev:hover .kx-dev-win,.kx-dev:focus-visible .kx-dev-win{filter:none;transform:scale(1.015)}
.kx-dev-win::after{content:'';position:absolute;inset:0;pointer-events:none;opacity:.85;mix-blend-mode:overlay;background:radial-gradient(circle at 28% 18%,#fff8 0 38%,transparent 62%),repeating-linear-gradient(118deg,#0000 0 3px,#0002 3px 4px)}
.kx-dev-cap{margin:.85rem .15rem 0;font:italic 400 .95rem/1.4 Georgia,'Times New Roman',serif;letter-spacing:.01em;color:color-mix(in srgb,var(--kx-ink) 45%,transparent);transition:color var(--kx-time) ease}
.kx-dev:hover .kx-dev-cap,.kx-dev:focus-visible .kx-dev-cap{color:var(--kx-ink)}
@media(prefers-reduced-motion:reduce){.kx-dev,.kx-dev-win,.kx-dev-cap{transition:none}}`,
  html:'<div class="kx-dev" tabindex="0"><div class="kx-dev-win"></div><p class="kx-dev-cap">undeveloped</p></div>',
  groups:[
   {g:'Card',f:[{l:'Paper',v:'--kx-paper',t:'color',d:'#f7f3ea'},{l:'Ink',v:'--kx-ink',t:'color',d:'#2b2620'}]},
   {g:'Size',f:[{l:'Width',v:'--kx-w',t:'range',min:200,max:400,d:300,u:'px'}]},
   {g:'Motion',f:[{l:'Develop',v:'--kx-time',t:'range',min:0.3,max:2.5,d:0.9,u:'s',step:0.1}]}]},

 'stamp-card':{name:'Postage Stamp',hint:'Hover to postmark it',desc:'Perforated stamp edges that lift and get a postmark when you hover.',cat:'Cards',featured:true,
  inner:'<div class="kx-stamp-i"><!-- your content --></div>',
  /* kinex.js: paste this css into the kinex.js stylesheet (no JS needed) */
  css:`/* kinex.js: paste this css */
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
@media(prefers-reduced-motion:reduce){.kx-stamp,.kx-stamp::before,.kx-stamp::after{transition:none}}`,
  html:'<div class="kx-stamp" tabindex="0"><div class="kx-stamp-i"><span class="kx-stamp-v">KINEX</span><span class="kx-stamp-n">25</span></div></div>',
  groups:[
   {g:'Stamp',f:[{l:'Paper',v:'--kx-paper',t:'color',d:'#fffdf4'},{l:'Ink',v:'--kx-ink',t:'color',d:'#243a52'}]},
   {g:'Size',f:[{l:'Width',v:'--kx-w',t:'range',min:180,max:340,d:260,u:'px'},{l:'Perforation',v:'--kx-perf',t:'range',min:10,max:28,d:18,u:'px'}]}]},

 'peel-card':{name:'Peel Card',hint:'Hover to peel the corner',desc:'The bottom corner folds up in 3D to reveal a second colour underneath.',cat:'Cards',
  inner:'<!-- your content -->',
  /* kinex.js: paste this css into the kinex.js stylesheet (no JS needed) */
  css:`/* kinex.js: paste this css */
.kx-peel{--kx-w:300px;--kx-bg:#141821;--kx-under:#f97316;--kx-fg:#fff;--kx-radius:18px;--kx-peel:70px;--kx-fold:62deg;position:relative;display:inline-block;vertical-align:top;box-sizing:border-box;width:var(--kx-w);aspect-ratio:5/7;padding:1.6rem;border-radius:var(--kx-radius);background:var(--kx-bg);color:var(--kx-fg);font-family:inherit;overflow:hidden;isolation:isolate;perspective:700px;box-shadow:0 18px 40px #0006;transition:transform .45s cubic-bezier(.2,.9,.3,1),box-shadow .45s;outline:none}
.kx-peel:hover,.kx-peel:focus-visible{transform:translateY(-7px);box-shadow:0 30px 62px #0007}
.kx-peel::before,.kx-peel::after{content:'';position:absolute;right:0;bottom:0;width:calc(var(--kx-peel)*2);height:calc(var(--kx-peel)*2);clip-path:polygon(100% 0,100% 100%,0 100%)}
.kx-peel::before{background:var(--kx-under);z-index:-1}
.kx-peel::after{background:linear-gradient(315deg,color-mix(in srgb,var(--kx-bg) 72%,#fff),var(--kx-bg) 62%);transform-origin:100% 100%;filter:drop-shadow(-4px -4px 8px #0006);transition:transform .55s cubic-bezier(.3,1.2,.4,1)}
.kx-peel:hover::after,.kx-peel:focus-visible::after{transform:rotate3d(1,-1,0,var(--kx-fold))}
@media(prefers-reduced-motion:reduce){.kx-peel,.kx-peel::after{transition:none}}`,
  html:'<div class="kx-peel" tabindex="0"></div>',
  groups:[
   {g:'Card',f:[{l:'Background',v:'--kx-bg',t:'color',d:'#141821'},{l:'Text',v:'--kx-fg',t:'color',d:'#ffffff'},{l:'Underneath',v:'--kx-under',t:'color',d:'#f97316'}]},
   {g:'Fold',f:[{l:'Corner size',v:'--kx-peel',t:'range',min:40,max:120,d:70,u:'px'},{l:'Fold angle',v:'--kx-fold',t:'range',min:20,max:88,d:62,u:'deg'}]},
   {g:'Size',f:[{l:'Width',v:'--kx-w',t:'range',min:200,max:400,d:300,u:'px'},{l:'Corners',v:'--kx-radius',t:'range',min:0,max:40,d:18,u:'px'}]}]},

 /* ══════════════════════════ NEW BUTTONS ══════════════════════════ */
 'keycap-btn':{name:'Keycap',desc:'A mechanical keycap that sinks all the way down when you press it.',cat:'Buttons',featured:true,tag:'button',label:'Press me',inner:'Press me',hint:'Hover and click it',
  /* kinex.js: paste the css below; no JS needed */
  css:kxBtn+`/* kinex.js: paste this css */
.kx-b-keycap{--kx-bg:#e8edf4;--kx-fg:#1c2430;--kx-lip:#b9c4d4;--kx-depth:7px;--kx-radius:12px;background:linear-gradient(180deg,#fff 0%,var(--kx-bg) 72%);color:var(--kx-fg);letter-spacing:.03em;box-shadow:0 var(--kx-depth) 0 var(--kx-lip),0 calc(var(--kx-depth) + 3px) 14px #0008,inset 0 1px 0 #fff;transition:transform .07s linear,box-shadow .07s linear,filter .2s}
.kx-b-keycap:hover{filter:brightness(1.03)}
.kx-b-keycap:active{transform:translateY(var(--kx-depth));box-shadow:0 0 0 var(--kx-lip),0 2px 6px #0009,inset 0 1px 0 #fff}`,
  html:'<button class="kx-b kx-b-keycap">Press me</button>',
  groups:[{"g":"Label","f":[{"l":"Text","t":"text","d":"Press me"}]},{"g":"Color","f":[{"l":"Cap","v":"--kx-bg","t":"color","d":"#e8edf4"},{"l":"Text","v":"--kx-fg","t":"color","d":"#1c2430"},{"l":"Rim","v":"--kx-lip","t":"color","d":"#b9c4d4"}]},{"g":"Shape","f":[{"l":"Radius","v":"--kx-radius","t":"range","min":0,"max":40,"d":12,"u":"px","step":1},{"l":"Text size","v":"--kx-size","t":"range","min":0.8,"max":1.6,"d":1,"u":"rem","step":0.05}]},{"g":"Motion","f":[{"l":"Travel","v":"--kx-depth","t":"range","min":2,"max":14,"d":7,"u":"px","step":1}]}]},

 'hold-btn':{name:'Hold To Confirm',desc:'Only fires once you have held it, with a fill that tracks your press.',cat:'Buttons',tag:'button',label:'Hold to delete',inner:'Hold to delete',hint:'Press and hold it',
  /* kinex.js: paste the css AND the kinex function below */
  css:kxBtn+`/* kinex.js: paste this css */
.kx-b-hold{--kx-bg:#1f2937;--kx-fill:#22c55e;--kx-time:1.2s;--kx-radius:999px;background:var(--kx-bg);touch-action:none;user-select:none;-webkit-user-select:none;transition:color .25s,box-shadow .3s}
.kx-b-hold::before{content:'';position:absolute;inset:0;z-index:-1;background:var(--kx-fill);transform:scaleX(0);transform-origin:left;transition:transform .16s ease-out}
.kx-b-hold.kx-holding::before{transform:scaleX(1);transition:transform var(--kx-time) linear}
.kx-b-hold.kx-held::before{transform:scaleX(1);transition:none}
.kx-b-hold.kx-held{color:#04120a;box-shadow:0 0 0 3px color-mix(in srgb,var(--kx-fill) 40%,transparent)}
.kx-b-hold:hover{filter:brightness(1.08)}`,
  html:'<button class="kx-b kx-b-hold">Hold to delete</button>',
  /* kinex.js: paste the kxHold() function above into the runtime table under the key "hold-btn" */
  on:kxHold,kinex:kxHold,
  groups:[{"g":"Label","f":[{"l":"Text","t":"text","d":"Hold to delete"}]},{"g":"Color","f":[{"l":"Background","v":"--kx-bg","t":"color","d":"#1f2937"},{"l":"Fill","v":"--kx-fill","t":"color","d":"#22c55e"},{"l":"Text","v":"--kx-fg","t":"color","d":"#ffffff"}]},{"g":"Shape","f":[{"l":"Radius","v":"--kx-radius","t":"range","min":0,"max":40,"d":40,"u":"px","step":1},{"l":"Text size","v":"--kx-size","t":"range","min":0.8,"max":1.6,"d":1,"u":"rem","step":0.05}]},{"g":"Motion","f":[{"l":"Hold time","v":"--kx-time","t":"range","min":0.4,"max":3,"d":1.2,"u":"s","step":0.1}]}]},

 'sticker-btn':{name:'Sticker',desc:'A die-cut sticker with a dashed cut line that slaps down when pressed.',cat:'Buttons',tag:'button',label:'Stick it',inner:'Stick it',hint:'Hover and click it',
  /* kinex.js: paste the css below; no JS needed */
  css:kxBtn+`/* kinex.js: paste this css */
.kx-b-sticker{--kx-bg:#fde047;--kx-fg:#181410;--kx-radius:10px;overflow:visible;background:var(--kx-bg);color:var(--kx-fg);border:3px solid var(--kx-fg);box-shadow:5px 5px 0 var(--kx-fg);transform:rotate(-2deg);transition:transform .22s cubic-bezier(.2,1.5,.35,1),box-shadow .22s}
.kx-b-sticker::before{content:'';position:absolute;inset:-11px;border:2px dashed color-mix(in srgb,var(--kx-fg) 38%,transparent);border-radius:calc(var(--kx-radius) + 9px);pointer-events:none}
.kx-b-sticker:hover{transform:rotate(1.5deg) translate(-2px,-3px);box-shadow:8px 9px 0 var(--kx-fg)}
.kx-b-sticker:active{transform:rotate(0) translate(4px,5px);box-shadow:1px 1px 0 var(--kx-fg)}`,
  html:'<button class="kx-b kx-b-sticker">Stick it</button>',
  groups:[{"g":"Label","f":[{"l":"Text","t":"text","d":"Stick it"}]},{"g":"Color","f":[{"l":"Sticker","v":"--kx-bg","t":"color","d":"#fde047"},{"l":"Ink","v":"--kx-fg","t":"color","d":"#181410"}]},{"g":"Shape","f":[{"l":"Radius","v":"--kx-radius","t":"range","min":0,"max":30,"d":10,"u":"px","step":1},{"l":"Text size","v":"--kx-size","t":"range","min":0.8,"max":1.6,"d":1,"u":"rem","step":0.05}]}]},

 /* ═══════════════════════ NEW TEXT EFFECTS ═══════════════════════ */
 'liquid-text':{name:'Liquid Fill',hint:'Hover to fill the outline',desc:'An outlined word that floods with colour from the bottom up.',cat:'Text Effects',featured:true,tag:'span',label:'Liquid',inner:'Liquid',
  /* kinex.js: paste the css below; no JS needed */
  css:`/* kinex.js: paste this css */
.kx-tx-liquid{--kx-size:2.4rem;--kx-line:#f5f5f7;--kx-fill:#30d158;--kx-speed:.72s;display:inline-block;font-family:inherit;font-weight:800;font-size:var(--kx-size);line-height:1.15;letter-spacing:-.02em;color:transparent;-webkit-text-stroke:1.5px var(--kx-line);background:linear-gradient(var(--kx-fill),var(--kx-fill)) no-repeat 0 100%/100% 0;-webkit-background-clip:text;background-clip:text;transition:background-size var(--kx-speed) cubic-bezier(.2,.9,.3,1);cursor:default;outline:none}
.kx-tx-liquid:hover,.kx-tx-liquid:focus-visible{background-size:100% 100%}
@media(prefers-reduced-motion:reduce){.kx-tx-liquid{transition:none}}`,
  html:'<span class="kx-tx-liquid" tabindex="0">Liquid</span>',
  groups:[{"g":"Text","f":[{"l":"Text","t":"text","d":"Liquid"}]},{"g":"Color","f":[{"l":"Outline","v":"--kx-line","t":"color","d":"#f5f5f7"},{"l":"Fill","v":"--kx-fill","t":"color","d":"#30d158"}]},{"g":"Shape","f":[{"l":"Text size","v":"--kx-size","t":"range","min":1,"max":5,"d":2.4,"u":"rem","step":0.1}]},{"g":"Motion","f":[{"l":"Speed","v":"--kx-speed","t":"range","min":.2,"max":2,"d":.72,"u":"s","step":0.02}]}]},

 'press-text':{name:'Letterpress',hint:'Hover to raise the type',desc:'Type pressed into the page that lifts off it when you hover.',cat:'Text Effects',tag:'span',label:'Deep press',inner:'Deep press',
  /* kinex.js: paste the css below; no JS needed */
  css:`/* kinex.js: paste this css */
.kx-tx-press{--kx-size:2.4rem;--kx-fg:#87878f;--kx-hi:#ffffff26;--kx-lo:#000000b3;display:inline-block;font-family:inherit;font-weight:800;font-size:var(--kx-size);line-height:1.15;letter-spacing:.03em;color:var(--kx-fg);text-shadow:0 1px 0 var(--kx-hi),0 -1px 1px var(--kx-lo),0 0 0 #0000;transition:color .35s,text-shadow .35s}
.kx-tx-press:hover,.kx-tx-press:focus-visible{color:#f5f5f7;text-shadow:0 1px 0 #ffffff66,0 6px 14px #000c,0 -1px 0 #000000d9}
@media(prefers-reduced-motion:reduce){.kx-tx-press{transition:none}}`,
  html:'<span class="kx-tx-press" tabindex="0">Deep press</span>',
  groups:[{"g":"Text","f":[{"l":"Text","t":"text","d":"Deep press"}]},{"g":"Color","f":[{"l":"Engraved","v":"--kx-fg","t":"color","d":"#87878f"},{"l":"Highlight","v":"--kx-hi","t":"color","d":"#ffffff26"},{"l":"Shadow","v":"--kx-lo","t":"color","d":"#000000b3"}]},{"g":"Shape","f":[{"l":"Text size","v":"--kx-size","t":"range","min":1,"max":5,"d":2.4,"u":"rem","step":0.1}]}]},

 'print-text':{name:'Offset Print',hint:'Hover to misregister the inks',desc:'Two ink plates that drift apart like a badly aligned print run.',cat:'Text Effects',tag:'span',label:'Misprint',inner:'Misprint',
  /* kinex.js: paste the css below; no JS needed */
  css:`/* kinex.js: paste this css */
.kx-tx-print{--kx-size:2.4rem;--kx-fg:#f5f5f7;--kx-ink-a:#ff2d55;--kx-ink-b:#00d1ff;display:inline-block;font-family:inherit;font-weight:800;font-size:var(--kx-size);line-height:1.15;letter-spacing:-.01em;color:var(--kx-fg);text-shadow:-3px -2px 0 var(--kx-ink-a),3px 2px 0 var(--kx-ink-b);transition:text-shadow .3s cubic-bezier(.2,.9,.3,1);cursor:default;outline:none}
.kx-tx-print:hover,.kx-tx-print:focus-visible{text-shadow:-9px -5px 0 var(--kx-ink-a),9px 5px 0 var(--kx-ink-b)}
@media(prefers-reduced-motion:reduce){.kx-tx-print{transition:none}}`,
  html:'<span class="kx-tx-print" tabindex="0">Misprint</span>',
  groups:[{"g":"Text","f":[{"l":"Text","t":"text","d":"Misprint"}]},{"g":"Color","f":[{"l":"Type","v":"--kx-fg","t":"color","d":"#f5f5f7"},{"l":"Plate A","v":"--kx-ink-a","t":"color","d":"#ff2d55"},{"l":"Plate B","v":"--kx-ink-b","t":"color","d":"#00d1ff"}]},{"g":"Shape","f":[{"l":"Text size","v":"--kx-size","t":"range","min":1,"max":5,"d":2.4,"u":"rem","step":0.1}]}]},

 'flap-text':{name:'Split Flap',hint:'Hover to flip the board',desc:'Departure-board letters flip one after another, then settle.',cat:'Text Effects',tag:'span',label:'Departures',inner:'Departures',
  /* kinex.js: paste the css AND the kinex function below */
  css:`/* kinex.js: paste this css */
.kx-tx-flap{--kx-size:2.1rem;--kx-fg:#f5f5f7;--kx-cell:#ffffff10;display:inline-flex;gap:.08em;white-space:pre;font-family:inherit;font-weight:800;font-size:var(--kx-size);line-height:1;color:var(--kx-fg);perspective:600px;cursor:default;outline:none}
.kx-flap{display:inline-block;padding:.1em .14em;border-radius:5px;background:var(--kx-cell);box-shadow:inset 0 1px 0 #ffffff1a,inset 0 -1px 0 #000000a6;transform-origin:50% 50%;transition:transform .16s ease-in,background .16s}
.kx-flap.kx-flip{transform:rotateX(-88deg);background:#ffffff05}
@media(prefers-reduced-motion:reduce){.kx-flap{transition:none}}`,
  html:'<span class="kx-tx-flap" tabindex="0">Departures</span>',
  /* kinex.js: paste the kxFlap() function above into the runtime table under the key "flap-text" */
  on:kxFlap,kinex:kxFlap,
  groups:[{"g":"Text","f":[{"l":"Text","t":"text","d":"Departures"}]},{"g":"Color","f":[{"l":"Letters","v":"--kx-fg","t":"color","d":"#f5f5f7"},{"l":"Tiles","v":"--kx-cell","t":"color","d":"#ffffff10"}]},{"g":"Shape","f":[{"l":"Text size","v":"--kx-size","t":"range","min":1,"max":4.5,"d":2.1,"u":"rem","step":0.1}]}]},

 'scramble-text':{name:'Scramble',hint:'Hover to decode it',desc:'Letters shuffle through noise and lock in from left to right.',cat:'Text Effects',featured:true,tag:'span',label:'DECRYPTING',inner:'DECRYPTING',
  /* kinex.js: paste the css AND the kinex function below */
  css:`/* kinex.js: paste this css */
.kx-tx-scramble{--kx-size:1.7rem;--kx-fg:#30d158;--kx-cursor:#30d158;display:inline-block;white-space:pre;font-family:ui-monospace,SFMono-Regular,Consolas,monospace;font-weight:700;font-size:var(--kx-size);line-height:1.3;letter-spacing:.06em;color:var(--kx-fg);cursor:default;outline:none}
.kx-tx-scramble::after{content:'';display:inline-block;width:.5em;height:1em;margin-left:.14em;vertical-align:-.14em;background:var(--kx-cursor);animation:kx-caret 1.05s steps(1) infinite}
@keyframes kx-caret{50%{opacity:0}}`,
  html:'<span class="kx-tx-scramble" tabindex="0">DECRYPTING</span>',
  /* kinex.js: paste the kxScramble() function above into the runtime table under the key "scramble-text" */
  on:kxScramble,kinex:kxScramble,
  groups:[{"g":"Text","f":[{"l":"Text","t":"text","d":"DECRYPTING"}]},{"g":"Color","f":[{"l":"Text","v":"--kx-fg","t":"color","d":"#30d158"},{"l":"Cursor","v":"--kx-cursor","t":"color","d":"#30d158"}]},{"g":"Shape","f":[{"l":"Text size","v":"--kx-size","t":"range","min":1,"max":3.5,"d":1.7,"u":"rem","step":0.1}]}]},

 'wave-text':{name:'Wave Letters',hint:'Hover to send a wave through it',desc:'Each letter springs up and rotates in a fast staggered wave.',cat:'Text Effects',tag:'span',label:'Ripple',inner:'Ripple',
  /* kinex.js: paste the css AND the kinex function below */
  css:`/* kinex.js: paste this css */
.kx-tx-wave{--kx-size:2.4rem;--kx-fg:#f5f5f7;--kx-lift:-.42em;display:inline-block;white-space:pre;font-family:inherit;font-weight:800;font-size:var(--kx-size);line-height:1.2;color:var(--kx-fg);cursor:default;outline:none}
.kx-wv{display:inline-block;animation:kx-wave .62s cubic-bezier(.36,.07,.19,.97) both}
@keyframes kx-wave{0%,100%{transform:none}45%{transform:translateY(var(--kx-lift)) rotate(-7deg)}}
@media(prefers-reduced-motion:reduce){.kx-wv{animation:none}}`,
  html:'<span class="kx-tx-wave" tabindex="0">Ripple</span>',
  /* kinex.js: paste the kxWave() function above into the runtime table under the key "wave-text" */
  on:kxWave,kinex:kxWave,
  groups:[{"g":"Text","f":[{"l":"Text","t":"text","d":"Ripple"}]},{"g":"Color","f":[{"l":"Text","v":"--kx-fg","t":"color","d":"#f5f5f7"}]},{"g":"Shape","f":[{"l":"Text size","v":"--kx-size","t":"range","min":1,"max":5,"d":2.4,"u":"rem","step":0.1}]},{"g":"Motion","f":[{"l":"Lift","v":"--kx-lift","t":"range","min":-0.9,"max":-0.05,"d":-0.42,"u":"em","step":0.01}]}]}
,

 /* ══════════════════════════ NAVIGATION ══════════════════════════ */
 'dock-nav':{name:'Dock Nav',hint:'Glide your cursor along the dock',desc:'A glass dock whose icons swell and rise toward your pointer, macOS style.',cat:'Navigation',featured:true,
  inner:kxDockLinks,
  /* kinex.js: paste the css AND the kinex function below */
  css:`/* kinex.js: paste this css */
.kx-dock{--kx-bg:#121218cc;--kx-fg:#f2f2f6;--kx-accent:#30d158;--kx-size:52px;--kx-radius:24px;display:inline-flex;align-items:flex-end;gap:.5rem;padding:.6rem .7rem;border-radius:var(--kx-radius);background:var(--kx-bg);border:1px solid #ffffff1f;box-shadow:0 20px 44px #00000080,inset 0 1px 0 #ffffff26;backdrop-filter:blur(16px) saturate(140%);-webkit-backdrop-filter:blur(16px) saturate(140%);font-family:inherit}
.kx-dock a{--kx-sc:1;--kx-lift:0px;position:relative;display:grid;place-items:center;width:var(--kx-size);height:var(--kx-size);border-radius:calc(var(--kx-size)*.3);color:var(--kx-fg);background:#ffffff0e;border:1px solid #ffffff14;text-decoration:none;transform-origin:50% 100%;transform:translateY(var(--kx-lift)) scale(var(--kx-sc));transition:transform .28s cubic-bezier(.2,1.5,.35,1),background .25s,color .25s,border-color .25s;outline:none}
.kx-dock a svg{width:46%;height:46%;pointer-events:none}
.kx-dock a::after{content:attr(aria-label);position:absolute;bottom:calc(100% + 12px);left:50%;transform:translate(-50%,5px);padding:.34rem .6rem;border-radius:8px;background:#08080b;color:#eaeaef;border:1px solid #ffffff1f;font:600 .68rem/1.2 system-ui,sans-serif;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .2s,transform .2s}
.kx-dock a:hover{background:color-mix(in srgb,var(--kx-accent) 20%,#ffffff0e);border-color:color-mix(in srgb,var(--kx-accent) 40%,transparent);color:var(--kx-accent)}
.kx-dock a:hover::after,.kx-dock a:focus-visible::after{opacity:1;transform:translate(-50%,0)}
.kx-dock a:focus-visible{outline:2px solid var(--kx-accent);outline-offset:2px}
.kx-dock a:active{transform:translateY(var(--kx-lift)) scale(calc(var(--kx-sc)*.94))}
@media(prefers-reduced-motion:reduce){.kx-dock a,.kx-dock a::after{transition:none!important}}`,
  html:'<nav class="kx-dock">'+kxDockLinks+'</nav>',
  /* kinex.js: paste the dock function below into the runtime table under the key "dock-nav" */
  on:d=>{const items=[...d.querySelectorAll('a')];
   const move=e=>items.forEach(it=>{const r=it.getBoundingClientRect(),dist=Math.abs(e.clientX-(r.left+r.width/2)),sc=1+Math.max(0,1-dist/130)*.85;
    it.style.setProperty('--kx-sc',sc.toFixed(3));it.style.setProperty('--kx-lift',(-(sc-1)*22).toFixed(1)+'px')});
   const reset=()=>items.forEach(it=>{it.style.removeProperty('--kx-sc');it.style.removeProperty('--kx-lift')});
   d.addEventListener('pointermove',move);d.addEventListener('pointerleave',reset)},
  groups:[
   {g:'Dock',f:[{l:'Glass',v:'--kx-bg',t:'color',d:'#121218'},{l:'Icon',v:'--kx-fg',t:'color',d:'#f2f2f6'},{l:'Accent',v:'--kx-accent',t:'color',d:'#30d158'}]},
   {g:'Size',f:[{l:'Icon size',v:'--kx-size',t:'range',min:36,max:72,d:52,u:'px'},{l:'Corners',v:'--kx-radius',t:'range',min:0,max:40,d:24,u:'px'}]}]},

 'slide-nav':{name:'Slide Nav',hint:'Move across the links',desc:'A pill nav whose inked indicator glides to whichever link you touch.',cat:'Navigation',featured:true,
  inner:'<span class="kx-slide-ink" aria-hidden="true"></span>\n  <a href="#work">Work</a>\n  <a href="#studio" class="is-on">Studio</a>\n  <a href="#writing">Writing</a>\n  <a href="#contact">Contact</a>',
  /* kinex.js: paste the css AND the kinex function below */
  css:`/* kinex.js: paste this css */
.kx-slide{--kx-bg:#0f0f14;--kx-fg:#a3a3ae;--kx-on:#f5f5f7;--kx-accent:#30d158;--kx-radius:999px;position:relative;display:inline-flex;align-items:center;gap:.15rem;padding:.3rem;border-radius:var(--kx-radius);background:var(--kx-bg);border:1px solid #ffffff17;box-shadow:0 14px 32px #00000073,inset 0 1px 0 #ffffff14;font-family:inherit}
.kx-slide-ink{position:absolute;top:.3rem;bottom:.3rem;left:0;width:0;border-radius:999px;background:#ffffff14;box-shadow:inset 0 1px 0 #ffffff24;opacity:0;transition:transform .44s cubic-bezier(.2,.9,.3,1),width .44s cubic-bezier(.2,.9,.3,1),opacity .3s}
.kx-slide.kx-on .kx-slide-ink{opacity:1}
.kx-slide a{position:relative;z-index:1;padding:.62em 1.15em;border-radius:999px;color:var(--kx-fg);font-family:inherit;font-size:.88rem;font-weight:600;line-height:1;white-space:nowrap;text-decoration:none;transition:color .25s;outline:none}
.kx-slide a:hover,.kx-slide a:focus-visible,.kx-slide a.is-on{color:var(--kx-on)}
.kx-slide a.is-on::after{content:'';position:absolute;left:50%;bottom:.12em;width:4px;height:4px;border-radius:50%;background:var(--kx-accent);transform:translateX(-50%)}
.kx-slide a:focus-visible{box-shadow:0 0 0 2px var(--kx-accent)}
@media(prefers-reduced-motion:reduce){.kx-slide-ink{transition:none!important}}`,
  html:'<nav class="kx-slide"><span class="kx-slide-ink" aria-hidden="true"></span><a href="#work">Work</a><a href="#studio" class="is-on">Studio</a><a href="#writing">Writing</a><a href="#contact">Contact</a></nav>',
  /* kinex.js: paste the slide function below into the runtime table under the key "slide-nav" */
  on:n=>{const ink=n.querySelector('.kx-slide-ink'),links=[...n.querySelectorAll('a')];
   const current=()=>n.querySelector('a.is-on')||links[0];
   const put=el=>{if(!el||!ink)return;const r=el.getBoundingClientRect(),b=n.getBoundingClientRect();
    ink.style.width=r.width+'px';ink.style.transform='translateX('+(r.left-b.left)+'px)';n.classList.add('kx-on')};
   requestAnimationFrame(()=>put(current()));
   links.forEach(a=>{a.addEventListener('pointerenter',()=>put(a));a.addEventListener('focus',()=>put(a));
    a.addEventListener('click',()=>{links.forEach(x=>x.classList.toggle('is-on',x===a));put(a)})});
   n.addEventListener('pointerleave',()=>put(current()));
   if(window.ResizeObserver)new ResizeObserver(()=>put(current())).observe(n)},
  groups:[
   {g:'Nav',f:[{l:'Background',v:'--kx-bg',t:'color',d:'#0f0f14'},{l:'Link',v:'--kx-fg',t:'color',d:'#a3a3ae'},{l:'Hover',v:'--kx-on',t:'color',d:'#f5f5f7'},{l:'Accent',v:'--kx-accent',t:'color',d:'#30d158'}]},
   {g:'Shape',f:[{l:'Corners',v:'--kx-radius',t:'range',min:0,max:40,d:40,u:'px'}]}]},

 'scroll-nav':{name:'Scroll Nav',hint:'Scroll the page to hide and reveal it',desc:'A sticky bar that hides on the way down, returns on the way up, and tracks scroll progress.',cat:'Navigation',
  inner:'<b>KINEX<i>.js</i></b>\n  <nav><a href="#work">Work</a><a href="#about">About</a><a href="#pricing">Pricing</a></nav>\n  <a class="kx-cta" href="#start">Start free</a>',
  /* kinex.js: paste the css AND the kinex function below */
  css:`/* kinex.js: paste this css */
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
@media(max-width:620px){.kx-snav nav{display:none}}`,
  html:'<div class="kx-snav"><b>KINEX<i>.js</i></b><nav><a href="#work">Work</a><a href="#about">About</a><a href="#pricing">Pricing</a></nav><a class="kx-cta" href="#start">Start free</a></div>',
  /* kinex.js: paste the scroll function below into the runtime table under the key "scroll-nav" */
  on:n=>{let last=window.scrollY||0;
   const onScroll=()=>{const y=window.scrollY||0,doc=document.documentElement,max=Math.max(1,doc.scrollHeight-window.innerHeight);
    n.style.setProperty('--kx-p',Math.min(1,Math.max(0,y/max)).toFixed(3));
    n.classList.toggle('kx-hide',y>last&&y>90);last=y};
   addEventListener('scroll',onScroll,{passive:true});onScroll()},
  groups:[
   {g:'Bar',f:[{l:'Background',v:'--kx-bg',t:'color',d:'#0b0b0f'},{l:'Text',v:'--kx-fg',t:'color',d:'#f5f5f7'},{l:'Links',v:'--kx-mute',t:'color',d:'#9a9aa6'},{l:'Accent',v:'--kx-accent',t:'color',d:'#30d158'}]},
   {g:'Shape',f:[{l:'Corners',v:'--kx-radius',t:'range',min:0,max:30,d:16,u:'px'}]}]},

 /* ══════════════════════════ FORMS ══════════════════════════ */
 'float-field':{name:'Float Label Field',hint:'Click the field and type',desc:'A quiet input whose label lifts into a micro caption as you focus.',cat:'Forms',featured:true,
  inner:'<input type="email" placeholder=" " autocomplete="email">\n  <span>Email address</span>',
  /* kinex.js: paste this css below; no JS needed */
  css:`/* kinex.js: paste this css */
.kx-field{--kx-bg:#0e0e13;--kx-fg:#f2f2f6;--kx-line:#2a2a34;--kx-accent:#30d158;--kx-radius:12px;position:relative;display:block;box-sizing:border-box;width:100%;max-width:330px;font-family:inherit}
.kx-field input{box-sizing:border-box;width:100%;padding:1.42rem 1rem .62rem;border-radius:var(--kx-radius);border:1px solid var(--kx-line);background:var(--kx-bg);color:var(--kx-fg);font-family:inherit;font-size:.95rem;font-weight:500;line-height:1.3;outline:none;transition:border-color .25s,box-shadow .25s}
.kx-field input::placeholder{color:transparent}
.kx-field span{position:absolute;left:1rem;top:50%;transform:translateY(-50%);color:#8b8b96;font-family:inherit;font-size:.92rem;pointer-events:none;transform-origin:left center;transition:top .22s cubic-bezier(.2,.9,.3,1),transform .22s cubic-bezier(.2,.9,.3,1),font-size .22s,color .22s,letter-spacing .22s}
.kx-field input:focus+span,.kx-field input:not(:placeholder-shown)+span{top:.6rem;transform:translateY(0);font-size:.66rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--kx-accent)}
.kx-field input:focus{border-color:color-mix(in srgb,var(--kx-accent) 65%,transparent);box-shadow:0 0 0 4px color-mix(in srgb,var(--kx-accent) 14%,transparent)}
.kx-field::after{content:'';position:absolute;left:1rem;right:1rem;bottom:0;height:1px;transform:scaleX(0);transform-origin:left;background:linear-gradient(90deg,var(--kx-accent),transparent);transition:transform .5s cubic-bezier(.2,.9,.3,1)}
.kx-field:focus-within::after{transform:scaleX(1)}
@media(prefers-reduced-motion:reduce){.kx-field *,.kx-field::after{transition:none!important}}`,
  html:'<label class="kx-field"><input type="email" placeholder=" " autocomplete="email"><span>Email address</span></label>',
  on:f=>{const input=f.querySelector('input');if(input)f.addEventListener('click',e=>{if(e.target!==input)input.focus()})},
  groups:[
   {g:'Field',f:[{l:'Background',v:'--kx-bg',t:'color',d:'#0e0e13'},{l:'Text',v:'--kx-fg',t:'color',d:'#f2f2f6'},{l:'Border',v:'--kx-line',t:'color',d:'#2a2a34'},{l:'Accent',v:'--kx-accent',t:'color',d:'#30d158'}]},
   {g:'Shape',f:[{l:'Corners',v:'--kx-radius',t:'range',min:0,max:28,d:12,u:'px'}]}]},

 'otp-field':{name:'OTP Input',hint:'Type, paste or backspace through the cells',desc:'Segmented verification code cells that advance, accept a paste and confirm when full.',cat:'Forms',featured:true,
  inner:kxOtpCells,
  /* kinex.js: paste the css AND the kinex function below */
  css:`/* kinex.js: paste this css */
.kx-otp{--kx-bg:#0f0f14;--kx-fg:#f5f5f7;--kx-line:#2b2b35;--kx-accent:#30d158;--kx-radius:12px;--kx-cell:44px;display:inline-flex;gap:.5rem;font-family:inherit}
.kx-otp input{box-sizing:border-box;width:var(--kx-cell);height:calc(var(--kx-cell)*1.18);border-radius:var(--kx-radius);border:1px solid var(--kx-line);background:var(--kx-bg);color:var(--kx-fg);text-align:center;font-family:ui-monospace,SFMono-Regular,Consolas,monospace;font-size:1.15rem;font-weight:700;caret-color:var(--kx-accent);outline:none;transition:border-color .2s,box-shadow .2s,transform .2s,background .2s}
.kx-otp input.kx-filled{background:#ffffff0a;border-color:#ffffff33}
.kx-otp input:focus{border-color:var(--kx-accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--kx-accent) 16%,transparent);transform:translateY(-2px)}
.kx-otp.kx-done input{border-color:var(--kx-accent);background:color-mix(in srgb,var(--kx-accent) 10%,#0f0f14);box-shadow:0 0 0 1px var(--kx-accent)}
@media(prefers-reduced-motion:reduce){.kx-otp input{transition:none!important}}`,
  html:'<div class="kx-otp" role="group" aria-label="Verification code">'+kxOtpCells+'</div>',
  /* kinex.js: paste the otp function below into the runtime table under the key "otp-field" */
  on:o=>{const ins=[...o.querySelectorAll('input')];
   ins.forEach((i,idx)=>{
    i.addEventListener('input',()=>{i.value=i.value.replace(/\D/g,'').slice(-1);i.classList.toggle('kx-filled',!!i.value);
     if(i.value&&idx<ins.length-1)ins[idx+1].focus();o.classList.toggle('kx-done',ins.every(x=>x.value))});
    i.addEventListener('keydown',e=>{if(e.key==='Backspace'&&!i.value&&idx>0){const prev=ins[idx-1];
     prev.focus();prev.value='';prev.classList.remove('kx-filled');o.classList.remove('kx-done');e.preventDefault()}});
    i.addEventListener('paste',e=>{e.preventDefault();
     const t=(e.clipboardData.getData('text')||'').replace(/\D/g,'').slice(0,ins.length-idx);
     [...t].forEach((ch,k)=>{const cell=ins[idx+k];if(cell){cell.value=ch;cell.classList.add('kx-filled')}});
     const next=ins.find((x,k)=>k>=idx&&!x.value)||ins[ins.length-1];next.focus();
     o.classList.toggle('kx-done',ins.every(x=>x.value))})})},
  groups:[
   {g:'Cells',f:[{l:'Background',v:'--kx-bg',t:'color',d:'#0f0f14'},{l:'Digit',v:'--kx-fg',t:'color',d:'#f5f5f7'},{l:'Border',v:'--kx-line',t:'color',d:'#2b2b35'},{l:'Accent',v:'--kx-accent',t:'color',d:'#30d158'}]},
   {g:'Shape',f:[{l:'Cell size',v:'--kx-cell',t:'range',min:32,max:64,d:44,u:'px'},{l:'Corners',v:'--kx-radius',t:'range',min:0,max:24,d:12,u:'px'}]}]},

 'morph-check':{name:'Morph Check',hint:'Click the box',desc:'A checkbox that fills, springs and draws its tick with a single stroke.',cat:'Forms',
  inner:kxCheckInner,
  /* kinex.js: paste the css below; no JS needed for the visual */
  css:`/* kinex.js: paste this css */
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
@media(prefers-reduced-motion:reduce){.kx-check svg,.kx-check svg rect,.kx-check svg path{transition:none!important}}`,
  html:'<label class="kx-check">'+kxCheckInner+'</label>',
  on:c=>{const box=c.querySelector('input');if(!box)return;
   c.addEventListener('click',e=>{if(e.target!==box){e.preventDefault();box.checked=!box.checked;box.dispatchEvent(new Event('change',{bubbles:true}))}})},
  groups:[
   {g:'Check',f:[{l:'Text',v:'--kx-fg',t:'color',d:'#e9e9ee'},{l:'Accent',v:'--kx-accent',t:'color',d:'#30d158'}]},
   {g:'Shape',f:[{l:'Box size',v:'--kx-size',t:'range',min:14,max:32,d:20,u:'px'}]}]},

 /* ══════════════════════════ BACKGROUNDS ══════════════════════════ */
 'aurora-bg':{
  name:"Aurora Background",

desc:"A smooth animated aurora background with customizable properties and mouse interaction.",

cat:"Backgrounds",

html:`
<div class="kx-aurora"></div>
`,
css:`
@property --kx-x {
  syntax: "<number>";
  inherits: true;
  initial-value: 0.5;
}

@property --kx-y {
  syntax: "<number>";
  inherits: true;
  initial-value: 0.5;
}

.kx-aurora {
  /* Colors */
  --kx-aurora-bg: #03040b;
  --kx-aurora-color-1: #2effb0;
  --kx-aurora-color-2: #3b7bff;
  --kx-aurora-color-3: #a855f7;
  --kx-aurora-streak: rgba(3, 4, 11, 0.45);
  --kx-aurora-glow: rgba(150, 170, 255, 0.1);

  /* Appearance */
  --kx-aurora-opacity: 0.6;
  --kx-aurora-blur: 40px;
  --kx-aurora-saturation: 1.3;
  --kx-aurora-height: 75%;
  --kx-aurora-glow-size: 35%;
  --kx-aurora-vignette: 85%;

  /* Motion */
  --kx-aurora-speed: 40s;
  --kx-aurora-sway-speed: 14s;
  --kx-aurora-sway-angle: 4deg;
  --kx-aurora-stretch: 1.15;

  /* Interaction */
  --kx-aurora-parallax: 50px;
  --kx-aurora-follow: 1s;

  position: relative;
  width: 100%;
  height: 100%;
  min-height:340px;
 display:block;
  overflow: hidden;
  isolation: isolate;
  background-color: var(--kx-aurora-bg);
  transition:
    --kx-x var(--kx-aurora-follow) cubic-bezier(0.22, 1, 0.36, 1),
    --kx-y var(--kx-aurora-follow) cubic-bezier(0.22, 1, 0.36, 1);
}

/* Aurora ribbons */
.kx-aurora::before {
  content: "";
  position: absolute;
  top: -20%;
  bottom: 0;
  left: -30%;
  width: 300%;
  z-index: 0;
  pointer-events: none;

  background-image:
    repeating-linear-gradient(
      90deg,
      transparent 0%,
      transparent 2%,
      var(--kx-aurora-streak) 3%,
      transparent 5%
    ),
    linear-gradient(
      90deg,
      var(--kx-aurora-color-1) 0%,
      var(--kx-aurora-color-2) 12.5%,
      var(--kx-aurora-color-3) 25%,
      var(--kx-aurora-color-2) 37.5%,
      var(--kx-aurora-color-1) 50%,
      var(--kx-aurora-color-2) 62.5%,
      var(--kx-aurora-color-3) 75%,
      var(--kx-aurora-color-2) 87.5%,
      var(--kx-aurora-color-1) 100%
    );

  mask-image: linear-gradient(to bottom, #000 0%, #000 20%, transparent var(--kx-aurora-height));
  -webkit-mask-image: linear-gradient(to bottom, #000 0%, #000 20%, transparent var(--kx-aurora-height));

  opacity: var(--kx-aurora-opacity);
  filter: blur(var(--kx-aurora-blur)) saturate(var(--kx-aurora-saturation));
  mix-blend-mode: screen;
  transform-origin: 50% 0;

  translate:
    calc((var(--kx-x) - 0.5) * var(--kx-aurora-parallax))
    calc((var(--kx-y) - 0.5) * var(--kx-aurora-parallax) * 0.5);

  animation:
    kx-aurora-flow var(--kx-aurora-speed) linear infinite,
    kx-aurora-sway var(--kx-aurora-sway-speed) ease-in-out infinite alternate;
  will-change: transform, rotate, scale, translate;
}

/* Mouse glow + vignette */
.kx-aurora::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background:
    radial-gradient(
      circle at calc(var(--kx-x) * 100%) calc(var(--kx-y) * 100%),
      var(--kx-aurora-glow),
      transparent var(--kx-aurora-glow-size)
    ),
    radial-gradient(
      ellipse at 50% 30%,
      transparent 35%,
      var(--kx-aurora-bg) var(--kx-aurora-vignette)
    );
}

.kx-aurora > * {
  position: relative;
  z-index: 1;
}

@keyframes kx-aurora-flow {
  to {
    transform: translateX(-50%);
  }
}

@keyframes kx-aurora-sway {
  from {
    rotate: calc(var(--kx-aurora-sway-angle) * -1);
    scale: 1 1;
  }
  to {
    rotate: var(--kx-aurora-sway-angle);
    scale: 1 var(--kx-aurora-stretch);
  }
}

@media (prefers-reduced-motion: reduce) {
  .kx-aurora {
    transition: none;
  }

  .kx-aurora::before {
    animation: none;
    translate: none;
  }
}

`,



on:(el)=>{

    const clamp = (v) => Math.min(Math.max(v, 0), 1);

    const set = (x, y) => {
        el.style.setProperty("--kx-x", x);
        el.style.setProperty("--kx-y", y);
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

    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave);

},




  groups:[
{
    g:"Colors",
    f:[
        {
            l:"Color 1",
            v:"--kx-aurora-color-1",
            t:"color",
            d:"#2effb0"
        },
        {
            l:"Color 2",
            v:"--kx-aurora-color-2",
            t:"color",
            d:"#3b7bff"
        },
        {
            l:"Color 3",
            v:"--kx-aurora-color-3",
            t:"color",
            d:"#a855f7"
        },
        {
            l:"Background",
            v:"--kx-aurora-bg",
            t:"color",
            d:"#03040b"
        }
    ]
},

{
    g:"Motion",
    f:[
        {
            l:"Flow Speed",
            v:"--kx-aurora-speed",
            t:"range",
            min:10,
            max:80,
            d:40,
            u:"s",
            step:1
        },
        {
            l:"Sway Speed",
            v:"--kx-aurora-sway-speed",
            t:"range",
            min:5,
            max:30,
            d:14,
            u:"s",
            step:1
        }
    ]
},

{
    g:"Effects",
    f:[
        {
            l:"Opacity",
            v:"--kx-aurora-opacity",
            t:"range",
            min:0.1,
            max:1,
            d:0.6,
            step:0.05
        },
        {
            l:"Blur",
            v:"--kx-aurora-blur",
            t:"range",
            min:10,
            max:80,
            d:40,
            u:"px",
            step:1
        }
    ]
}
]

},




'spot-grid-bg':{
name:"Spot Grid Background",
desc:"A dynamic grid background with interactive spotlights",
cat:"Backgrounds",
html:`<div class="kx-spot" data-kx="spot-grid-bg"></div>
`,
css:`@property --kx-x {
  syntax: "<number>";
  inherits: true;
  initial-value: 0.5;
}
@property --kx-y {
  syntax: "<number>";
  inherits: true;
  initial-value: 0.5;
}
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

`,
on:(el)=>{

    const set = (name, value) => el.style.setProperty(name, value);

    const onMove = (e) => {
        const r = el.getBoundingClientRect();
        if (!r.width || !r.height) return;

        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        const inside = x >= 0 && x <= 1 && y >= 0 && y <= 1;

        set("--kx-active", inside ? 1 : 0);

        if (!inside) return;

        set("--kx-x", x.toFixed(4));
        set("--kx-y", y.toFixed(4));
    };

    const onLeave = () => set("--kx-active", 0);

    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave);

},
groups:[
{
    g:"Colors",
    f:[
        {
            l:"Grid Color",
            v:"--kx-grid-color",
            t:"color",
            d:"#ffffff"
        },
        {
            l:"Background",
            v:"--kx-bg",
            t:"color",
            d:"#050506"
        }
    ]
},

{
    g:"Grid",
    f:[
        {
            l:"Grid Size",
            v:"--kx-grid-size",
            t:"range",
            min:20,
            max:100,
            d:40,
            u:"px"
        },
        {
            l:"Opacity",
            v:"--kx-grid-opacity",
            t:"range",
            min:0.1,
            max:1,
            d:0.3,
            step:0.05
        }
    ]
}
]

},
'beam-bg':{name:"Beam Background",
desc:"A dynamic beam background with interactive rays",
cat:"Backgrounds",
html:`<div class="kx-beam" data-kx="beam-bg">
  <span class="kx-beam__ray"></span>
  <span class="kx-beam__ray"></span>
  <span class="kx-beam__ray"></span>
  <span class="kx-beam__ray"></span>
  <span class="kx-beam__ray"></span>
  <span class="kx-beam__ray"></span>
  <span class="kx-beam__ray"></span>
  </div>
`,
css:`
@property --kx-x {
  syntax: "<number>";
  inherits: true;
  initial-value: 0.5;
}

@property --kx-y {
  syntax: "<number>";
  inherits: true;
  initial-value: 0.5;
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
`,
'beam-bg': [
    ["kx-beam"],
    (el) => {

        const clamp = (v) => Math.min(Math.max(v, 0), 1);

        const set = (x, y) => {
            el.style.setProperty("--kx-x", x);
            el.style.setProperty("--kx-y", y);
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

        el.addEventListener("pointermove", onMove, { passive: true });
        el.addEventListener("pointerleave", onLeave);

    }
],
groups:[
  {
    g:"Colors",
    f:[
      { l:"Beam Color", v:"--kx-beam-color", t:"color" },
      { l:"Background", v:"--kx-beam-bg", t:"color" }
    ]
  },

  {
    g:"Beam",
    f:[
      { l:"Opacity", v:"--kx-beam-opacity", t:"range", min:0, max:1, step:0.05 },
      { l:"Width", v:"--kx-beam-width", t:"range", min:1, max:5, step:1, u:"px" },
      { l:"Length", v:"--kx-beam-length", t:"range", min:5, max:40, step:1, u:"%" },
      { l:"Angle", v:"--kx-beam-angle", t:"range", min:-45, max:45, step:1, u:"deg" }
    ]
  },

  {
    g:"Effects",
    f:[
      { l:"Glow", v:"--kx-beam-glow-intensity", t:"range", min:0, max:80, step:5, u:"%" },
      { l:"Blur", v:"--kx-beam-blur", t:"range", min:0, max:20, step:1, u:"px" }
    ]
  },

  {
    g:"Motion",
    f:[
      { l:"Speed", v:"--kx-beam-speed", t:"range", min:3, max:20, step:1, u:"s" },
      { l:"Tilt", v:"--kx-beam-tilt", t:"range", min:0, max:20, step:1, u:"deg" },
      { l:"Parallax", v:"--kx-beam-parallax", t:"range", min:0, max:60, step:2, u:"px" }
    ]
  }
]
},
'Gradient-ASCII-bg':{name:"Gradient-ASCII",
desc:"A gradient ASCII background with customizable properties and mouse interaction.",
cat:"Backgrounds",
html:`<div class="kx-ascii" data-kx="ascii-bg">
  <pre class="kx-ascii__field" aria-hidden="true"></pre>
</div>
`,
css:`@property --kx-ascii-x {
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
`,
on:(el)=>{{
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
  el.addEventListener("pointerleave", onLeave);

  
}},
    groups:[
{
    g:"Colors",
    f:[
        {
            l:"Character Color",
            v:"--kx-ascii-color",
            t:"color",
            d:"#30D158"
        },
        {
            l:"Background",
            v:"--kx-ascii-bg",
            t:"color",
            d:"#050506"
        }
    ]
},


{
    g:"ASCII",
    f:[
        {
            l:"Character Set",
            v:"--kx-ascii-chars",
            t:"text",
            d:" .+xX0S8#@"
        },
        {
            l:"Character Size",
            v:"--kx-ascii-size",
            t:"range",
            min:6,
            max:24,
            d:12,
            u:"px",
            step:1
        },
        {
            l:"Density",
            v:"--kx-ascii-density",
            t:"range",
            min:0.3,
            max:2,
            d:1,
            step:0.1
        }
    ]
},


{
    g:"Motion",
    f:[
        {
            l:"Speed",
            v:"--kx-ascii-speed",
            t:"range",
            min:0.2,
            max:3,
            d:1,
            step:0.1
        },
        {
            l:"Flicker",
            v:"--kx-ascii-flicker",
            t:"range",
            min:0,
            max:0.5,
            d:0.1,
            step:0.05
        }
    ]
},
{
    g:"Effects",
    f:[
        {
            l:"Mouse Glow",
            v:"--kx-ascii-mouse-strength",
            t:"range",
            min:0,
            max:1,
            d:0.5,
            step:0.05
        },
        {
            l:"Grain",
            v:"--kx-ascii-grain",
            t:"range",
            min:0,
            max:0.5,
            d:0.12,
            step:0.05
        }]}],},
        'spotlight-bg':{name:"Spotlight",desc:"A spotlight background with customizable properties and mouse interaction.",
cat:"Backgrounds",
html:`<div class="kx-spotlight" data-kx="spotlight-bg"></div>`,
css:`@property --kx-spotlight-x {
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
`,
on:(el)=>{ {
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
}},
groups:[
{
    g:"Colors",
    f:[
        {
            l:"Spotlight Color",
            v:"--kx-spotlight-color",
            t:"color",
            d:"#30D158"
        },
        {
            l:"Background",
            v:"--kx-spotlight-bg",
            t:"color",
            d:"#060807"
        }
    ]
},

{
    g:"Light",
    f:[
        {
            l:"Size",
            v:"--kx-spotlight-size",
            t:"range",
            min:200,
            max:900,
            d:560,
            u:"px",
            step:10
        },
        {
            l:"Blur",
            v:"--kx-spotlight-blur",
            t:"range",
            min:10,
            max:150,
            d:60,
            u:"px",
            step:5
        },
        {
            l:"Opacity",
            v:"--kx-spotlight-opacity",
            t:"range",
            min:0.1,
            max:1,
            d:0.55,
            step:0.05
        }
    ]
},

{
    g:"Grid",
    f:[
        {
            l:"Grid Size",
            v:"--kx-spotlight-cell",
            t:"range",
            min:20,
            max:100,
            d:48,
            u:"px",
            step:2
        },
        {
            l:"Grid Reveal",
            v:"--kx-spotlight-reveal",
            t:"range",
            min:100,
            max:600,
            d:320,
            u:"px",
            step:10
        }
    ]
},

{
    g:"Motion",
    f:[
        {
            l:"Float",
            v:"--kx-spotlight-float",
            t:"range",
            min:5,
            max:50,
            d:24,
            u:"px",
            step:1
        },
        {
            l:"Float Speed",
            v:"--kx-spotlight-float-speed",
            t:"range",
            min:3,
            max:20,
            d:9,
            u:"s",
            step:1
        }]}]},
        'Liquidglass-bg':{name:"Liquid Glass Background",

desc:"A beautiful liquid glass background effect with customizable properties and mouse interaction.",
cat:"Backgrounds",

html:`
<div class="kx-liquidglass" data-kx="liquidglass-bg">
    <div class="kx-liquidglass__scene"></div>

    <div class="kx-liquidglass__lens">
        <div class="kx-liquidglass__scene"></div>
    </div>
</div>`,

css:`@property --kx-x {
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
}`,

on:(el)=> {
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
    const inside = x >= 0 && x <= r.width && y >= 0 && y <= r.height;

    if (!inside) {
      if (active) rest();
      return;
    }

    active = true;
    set(x.toFixed(1), y.toFixed(1), (x / r.width).toFixed(3), (y / r.height).toFixed(3), 1);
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
groups:[
{
    g:"Glass Lens",
    f:[
        {
            t:"range",
            v:"--kx-liquidglass-lens-size",
            l:"Lens Size",
            d:180,
            min:100,
            max:350,
            step:10,
            u:"px"
        },
        {
            t:"range",
            v:"--kx-liquidglass-zoom",
            l:"Magnification",
            d:1.45,
            min:1,
            max:2,
            step:0.05
        },
        {
            t:"range",
            v:"--kx-liquidglass-blur",
            l:"Lens Blur",
            d:8,
            min:0,
            max:20,
            step:1,
            u:"px"
        },
        {
            t:"range",
            v:"--kx-liquidglass-opacity",
            l:"Glass Opacity",
            d:0.12,
            min:0,
            max:0.2,
            step:0.01
        }
    ]
},

{
    g:"Glow",
    f:[
        {
            t:"color",
            v:"--kx-liquidglass-accent",
            l:"Accent Color",
            d:"#30D158"
        },
        {
            t:"range",
            v:"--kx-liquidglass-glow",
            l:"Ambient Glow",
            d:20,
            min:0,
            max:40,
            step:1,
            u:"%"
        },
        {
            t:"range",
            v:"--kx-liquidglass-lens-glow",
            l:"Lens Glow",
            d:40,
            min:0,
            max:80,
            step:1,
            u:"%"
        }
    ]
},

{
    g:"Grid",
    f:[
        {
            t:"range",
            v:"--kx-liquidglass-grid-opacity",
            l:"Grid Opacity",
            d:0.05,
            min:0,
            max:0.15,
            step:0.01
        },
        {
            t:"range",
            v:"--kx-liquidglass-grid-accent",
            l:"Grid Accent",
            d:20,
            min:0,
            max:50,
            step:1,
            u:"%"
        },
        {
            t:"range",
            v:"--kx-liquidglass-cell",
            l:"Grid Size",
            d:48,
            min:24,
            max:120,
            step:4,
            u:"px"
        }
    ]
},

{
    g:"Interaction",
    f:[
        {
            t:"range",
            v:"--kx-liquidglass-strength",
            l:"Movement Strength",
            d:40,
            min:0,
            max:100,
            step:5,
            u:"px"
        },
        {
            t:"range",
            v:"--kx-liquidglass-follow",
            l:"Follow Speed",
            d:0.5,
            min:0.1,
            max:1,
            step:0.05,
            u:"s"
        }
    ]
},

{
    g:"Motion",
    f:[
        {
            t:"range",
            v:"--kx-liquidglass-speed",
            l:"Glow Animation",
            d:20,
            min:5,
            max:40,
            step:1,
            u:"s"
        }
    ]
},],},
'Sunset-gradient-bg':{name:"Sunset Gradient Background",
desc:"A beautiful sunset gradient background for your webpage",
cat:"Backgrounds",

html:`<div class="kx-sunset" data-kx="sunset-gradient-bg"></div>`,
css:`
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
`,
on:(el)=>{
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
  document.documentElement.addEventListener("pointerleave", onLeave);},
   groups:[
{
    g:"Colors",
    f:[
        {t:"color",v:"--kx-sunset-bg",l:"Background",d:"#050506"},
        {t:"color",v:"--kx-sunset-accent",l:"Accent Color",d:"#30D158"},
        {t:"color",v:"--kx-sunset-warm",l:"Warm Color",d:"#FF8A3D"},
        {t:"color",v:"--kx-sunset-dusk",l:"Dusk Color",d:"#6B4EFF"}
    ]
},

{
    g:"Horizon",
    f:[
        {t:"range",v:"--kx-sunset-horizon",l:"Horizon Position",d:68,min:30,max:90,step:1,u:"%"},
        {t:"range",v:"--kx-sunset-sun-size",l:"Sun Size",d:36,min:15,max:70,step:1,u:"%"},
        {t:"range",v:"--kx-sunset-sun-opacity",l:"Sun Opacity",d:0.8,min:0,max:1,step:0.05},
        {t:"range",v:"--kx-sunset-blur",l:"Glow Blur",d:36,min:0,max:80,step:2,u:"px"}
    ]
},

{
    g:"Glow",
    f:[
        {t:"range",v:"--kx-sunset-warm-intensity",l:"Warm Intensity",d:32,min:0,max:60,step:1,u:"%"},
        {t:"range",v:"--kx-sunset-dusk-intensity",l:"Dusk Intensity",d:24,min:0,max:60,step:1,u:"%"},
        {t:"range",v:"--kx-sunset-accent-intensity",l:"Accent Intensity",d:18,min:0,max:60,step:1,u:"%"}
    ]
},

{
    g:"Atmosphere",
    f:[
        {t:"range",v:"--kx-sunset-haze",l:"Haze",d:1,min:0,max:2,step:0.05},
        {t:"range",v:"--kx-sunset-vignette",l:"Vignette",d:90,min:60,max:120,step:1,u:"%"},
        {t:"range",v:"--kx-sunset-grain",l:"Grain",d:0.05,min:0,max:0.2,step:0.01}
    ]
},

{
    g:"Interaction",
    f:[
        {t:"range",v:"--kx-sunset-parallax",l:"Parallax Strength",d:40,min:0,max:100,step:2,u:"px"},
        {t:"range",v:"--kx-sunset-follow",l:"Follow Smoothness",d:0.6,min:0.2,max:3,step:0.1,u:"s"}
    ]
},

{
    g:"Motion",
    f:[
        {t:"range",v:"--kx-sunset-speed",l:"Glow Animation",d:18,min:5,max:40,step:1,u:"s"},
        {t:"range",v:"--kx-sunset-breathe",l:"Breathe Scale",d:1.08,min:1,max:1.3,step:0.01},
        {t:"range",v:"--kx-sunset-min-opacity",l:"Minimum Opacity",d:0.65,min:0.2,max:1,step:0.05}
    ]
}
],},
'Noise-gradient-bg':{name:"Noise Gradient Background",
desc:"A background with a noise gradient effect",
cat:"Backgrounds",
html:`<div class="kx-noise" data-kx="noise-gradient-bg"></div>`,

css:`@property --kx-nx {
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
`,
on: (el) => {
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
  document.documentElement.addEventListener("pointerleave", onLeave);
},
groups:[
{
    g:"Colors",
    f:[
        {t:"color",v:"--kx-noise-bg",l:"Background",d:"#050506"},
        {t:"color",v:"--kx-noise-accent",l:"Accent Color",d:"#30D158"},
        {t:"color",v:"--kx-noise-light",l:"Light Color",d:"#8AFFC1"},
        {t:"color",v:"--kx-noise-deep",l:"Deep Color",d:"#0B3D1E"}
    ]
},

{
    g:"Gradient",
    f:[
        {t:"range",v:"--kx-noise-accent-intensity",l:"Accent Intensity",d:24,min:0,max:60,step:1,u:"%"},
        {t:"range",v:"--kx-noise-light-intensity",l:"Light Intensity",d:16,min:0,max:40,step:1,u:"%"},
        {t:"range",v:"--kx-noise-deep-intensity",l:"Deep Intensity",d:65,min:0,max:100,step:1,u:"%"},
        {t:"range",v:"--kx-noise-blur",l:"Gradient Blur",d:48,min:0,max:120,step:2,u:"px"}
    ]
},

{
    g:"Noise",
    f:[
        {t:"range",v:"--kx-noise-opacity",l:"Noise Opacity",d:0.08,min:0,max:0.5,step:0.01},
        {t:"range",v:"--kx-noise-size",l:"Grain Size",d:8,min:3,max:16,step:1,u:"px"},
        {t:"range",v:"--kx-noise-speed",l:"Grain Speed",d:1.5,min:0.4,max:4,step:0.1,u:"s"}
    ]
},

{
    g:"Interaction",
    f:[
        {t:"range",v:"--kx-noise-parallax",l:"Parallax Strength",d:40,min:0,max:100,step:2,u:"px"},
        {t:"range",v:"--kx-noise-spot-intensity",l:"Spotlight Intensity",d:12,min:0,max:30,step:1,u:"%"},
        {t:"range",v:"--kx-noise-follow",l:"Follow Smoothness",d:0.6,min:0.2,max:3,step:0.1,u:"s"}
    ]
},

{
    g:"Motion",
    f:[
        {t:"range",v:"--kx-noise-speed-drift",l:"Gradient Animation",d:18,min:5,max:40,step:1,u:"s"}
    ]
}],},
'Conic-gradient-bg':{name:"Conic Gradient Background",
desc:"A background with a conic gradient effect",
cat:"Backgrounds",
html:`<div class="kx-conic" data-kx="conic-gradient-bg"></div>`,
css:`@property --kx-angle { syntax: "<angle>"; inherits: true; initial-value: 0deg; }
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
}`,

on:(el)=>{
  const clamp = (v) => Math.min(Math.max(v, 0), 1);
  const set = (x, y) => { el.style.setProperty("--kx-nx", x); el.style.setProperty("--kx-ny", y); };

  const onMove = (e) => {
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) return;
    set(clamp((e.clientX - r.left) / r.width).toFixed(3), clamp((e.clientY - r.top) / r.height).toFixed(3));
  };
  const onLeave = () => set(0.5, 0.5);

  window.addEventListener("pointermove", onMove, { passive: true });
  document.documentElement.addEventListener("pointerleave", onLeave);
},
groups:[
{
    g:"Colors",
    f:[
        {t:"color",v:"--kx-conic-bg",l:"Background",d:"#050506"},
        {t:"color",v:"--kx-conic-accent",l:"Accent Color",d:"#30D158"},
        {t:"color",v:"--kx-conic-light",l:"Light Color",d:"#8AFFC1"},
        {t:"color",v:"--kx-conic-deep",l:"Deep Color",d:"#0B3D1E"}
    ]
},

{
    g:"Gradient",
    f:[
        {t:"range",v:"--kx-conic-intensity",l:"Accent Intensity",d:24,min:0,max:70,step:1,u:"%"},
        {t:"range",v:"--kx-conic-light-intensity",l:"Light Intensity",d:16,min:0,max:40,step:1,u:"%"},
        {t:"range",v:"--kx-conic-size",l:"Gradient Size",d:150,min:80,max:250,step:5,u:"%"},
        {t:"range",v:"--kx-conic-blur",l:"Gradient Blur",d:40,min:0,max:120,step:2,u:"px"},
        {t:"range",v:"--kx-conic-opacity",l:"Opacity",d:0.85,min:0.2,max:1,step:0.05},
        {t:"range",v:"--kx-conic-vignette",l:"Vignette",d:90,min:50,max:120,step:1,u:"%"}
    ]
},

{
    g:"Interaction",
    f:[
        {t:"range",v:"--kx-conic-parallax",l:"Parallax Strength",d:40,min:0,max:100,step:2,u:"px"},
        {t:"range",v:"--kx-conic-spot-intensity",l:"Spotlight Intensity",d:12,min:0,max:30,step:1,u:"%"},
        {t:"range",v:"--kx-conic-follow",l:"Follow Smoothness",d:0.6,min:0.2,max:3,step:0.1,u:"s"}
    ]
},

{
    g:"Motion",
    f:[
        {t:"range",v:"--kx-conic-speed",l:"Rotation Speed",d:18,min:6,max:60,step:1,u:"s"}
    ]
}
]},
'Static-gradient-bg':{name:"Static Dark Gradient",

desc:"A premium static dark gradient background with subtle green ambient lighting.",

cat:"Backgrounds",

html:`
<div class="kx-static" data-kx="static-gradient-bg"></div>
`,

css:`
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
`,

on:(el)=>{

},

groups:[
{
    g:"Colors",
    f:[
        {t:"color",v:"--kx-static-bg",l:"Background",d:"#050506"},
        {t:"color",v:"--kx-static-accent",l:"Accent Color",d:"#30D158"},
        {t:"color",v:"--kx-static-deep",l:"Deep Color",d:"#0B3D1E"}
    ]
},

{
    g:"Rays",
    f:[
        {t:"range",v:"--kx-static-angle",l:"Ray Angle",d:135,min:100,max:170,step:1,u:"deg"},
        {t:"range",v:"--kx-static-ray-intensity",l:"Main Ray",d:32,min:0,max:70,step:1,u:"%"},
        {t:"range",v:"--kx-static-ray-2-intensity",l:"Second Ray",d:18,min:0,max:70,step:1,u:"%"},
        {t:"range",v:"--kx-static-blur",l:"Ray Blur",d:36,min:0,max:100,step:2,u:"px"},
        {t:"range",v:"--kx-static-opacity",l:"Opacity",d:0.85,min:0.2,max:1,step:0.05}
    ]
},

{
    g:"Glow",
    f:[
        {t:"range",v:"--kx-static-intensity",l:"Corner Glow",d:30,min:0,max:90,step:1,u:"%"},
        {t:"range",v:"--kx-static-glow-size",l:"Glow Size",d:60,min:20,max:100,step:1,u:"%"},
        {t:"range",v:"--kx-static-fade",l:"Bottom Fade",d:75,min:40,max:100,step:1,u:"%"},
        {t:"range",v:"--kx-static-vignette",l:"Vignette",d:90,min:60,max:130,step:1,u:"%"}
    ]
}
]},














 /* ══════════════════════════ LOADERS ══════════════════════════ */
 'arc-loader':{name:'Arc',hint:'Pure CSS, always running',desc:'A minimal masked arc that sweeps around with a faint neon bloom.',cat:'Loaders',
  inner:'',
  /* kinex.js: paste the css below; no JS needed */
  css:`/* kinex.js: paste this css */
.kx-arc{--kx-size:54px;--kx-accent:#30d158;--kx-speed:1.05s;display:inline-block;width:var(--kx-size);height:var(--kx-size);border-radius:50%;background:conic-gradient(from 0deg,#0000 0 58%,var(--kx-accent) 96% 100%);-webkit-mask:radial-gradient(farthest-side,#0000 calc(100% - 4px),#000 calc(100% - 3.5px));mask:radial-gradient(farthest-side,#0000 calc(100% - 4px),#000 calc(100% - 3.5px));animation:kx-arc-spin var(--kx-speed) cubic-bezier(.55,.15,.45,.85) infinite;filter:drop-shadow(0 0 6px color-mix(in srgb,var(--kx-accent) 45%,transparent))}
@keyframes kx-arc-spin{to{transform:rotate(360deg)}}`,
  html:'<div class="kx-arc" role="status" aria-label="Loading"></div>',
  groups:[
   {g:'Color',f:[{l:'Accent',v:'--kx-accent',t:'color',d:'#30d158'}]},
   {g:'Size',f:[{l:'Size',v:'--kx-size',t:'range',min:28,max:100,d:54,u:'px'}]},
   {g:'Motion',f:[{l:'Speed',v:'--kx-speed',t:'range',min:.5,max:3,d:1.05,u:'s',step:.05}]}]},

 'dots-loader':{name:'Bouncing Dots',hint:'Pure CSS, always running',desc:'Three dots that hop in sequence with a soft fade.',cat:'Loaders',
  inner:'<i></i>\n  <i></i>\n  <i></i>',
  /* kinex.js: paste the css below; no JS needed */
  css:`/* kinex.js: paste this css */
.kx-dots{--kx-size:9px;--kx-gap:.42rem;--kx-accent:#30d158;--kx-speed:1.15s;display:inline-flex;align-items:center;gap:var(--kx-gap)}
.kx-dots i{display:block;width:var(--kx-size);height:var(--kx-size);border-radius:50%;background:var(--kx-accent);animation:kx-dots-b var(--kx-speed) ease-in-out infinite}
.kx-dots i:nth-child(2){animation-delay:.14s}
.kx-dots i:nth-child(3){animation-delay:.28s}
@keyframes kx-dots-b{0%,100%{transform:translateY(0) scale(.84);opacity:.45}42%{transform:translateY(-.5rem) scale(1);opacity:1}}`,
  html:'<div class="kx-dots" role="status" aria-label="Loading"><i></i><i></i><i></i></div>',
  groups:[
   {g:'Color',f:[{l:'Accent',v:'--kx-accent',t:'color',d:'#30d158'}]},
   {g:'Size',f:[{l:'Dot',v:'--kx-size',t:'range',min:4,max:18,d:9,u:'px'},{l:'Gap',v:'--kx-gap',t:'range',min:.1,max:1,d:.42,u:'rem',step:.02}]},
   {g:'Motion',f:[{l:'Speed',v:'--kx-speed',t:'range',min:.5,max:2.5,d:1.15,u:'s',step:.05}]}]},

 'skeleton-loader':{name:'Skeleton',hint:'Pure CSS, always running',desc:'A content placeholder whose surfaces catch a slow diagonal light sweep.',cat:'Loaders',
  inner:'<i class="kx-sk-thumb"></i>\n  <div class="kx-sk-lines"><i></i><i></i><i></i></div>',
  /* kinex.js: paste the css below; no JS needed */
  css:`/* kinex.js: paste this css */
.kx-sk{--kx-bg:#0f0f15;--kx-sh:#1c1c25;--kx-hi:#2a2a37;--kx-radius:16px;--kx-speed:1.5s;display:flex;gap:1rem;box-sizing:border-box;width:100%;max-width:340px;padding:1rem;border-radius:var(--kx-radius);background:var(--kx-bg);border:1px solid #ffffff0f;font-family:inherit}
.kx-sk i{display:block;border-radius:8px;background:linear-gradient(100deg,var(--kx-sh) 28%,var(--kx-hi) 50%,var(--kx-sh) 72%) 0 0/220% 100%;animation:kx-sk-sweep var(--kx-speed) linear infinite}
.kx-sk-thumb{flex:none;width:64px;height:64px;border-radius:14px}
.kx-sk-lines{display:flex;flex:1;flex-direction:column;justify-content:center;gap:.55rem}
.kx-sk-lines i{height:.6rem}
.kx-sk-lines i:nth-child(1){width:60%}
.kx-sk-lines i:nth-child(2){width:100%}
.kx-sk-lines i:nth-child(3){width:76%}
@keyframes kx-sk-sweep{to{background-position:-220% 0}}`,
  html:'<div class="kx-sk" role="status" aria-label="Loading"><i class="kx-sk-thumb"></i><div class="kx-sk-lines"><i></i><i></i><i></i></div></div>',
  groups:[
   {g:'Surface',f:[{l:'Card',v:'--kx-bg',t:'color',d:'#0f0f15'},{l:'Shade',v:'--kx-sh',t:'color',d:'#1c1c25'},{l:'Highlight',v:'--kx-hi',t:'color',d:'#2a2a37'}]},
   {g:'Shape',f:[{l:'Corners',v:'--kx-radius',t:'range',min:0,max:28,d:16,u:'px'}]},
   {g:'Motion',f:[{l:'Speed',v:'--kx-speed',t:'range',min:.6,max:3,d:1.5,u:'s',step:.05}]}]},

 'ripple-loader':{name:'Ripple',hint:'Pure CSS, always running',desc:'Rings expanding from a glowing core, fading as they grow.',cat:'Loaders',
  inner:'<i></i>\n  <i></i>\n  <i></i>',
  /* kinex.js: paste the css below; no JS needed */
  css:`/* kinex.js: paste this css */
.kx-rp{--kx-size:64px;--kx-accent:#30d158;--kx-speed:2.4s;position:relative;display:inline-grid;place-items:center;width:var(--kx-size);height:var(--kx-size)}
.kx-rp i{position:absolute;width:100%;height:100%;border-radius:50%;border:1.5px solid var(--kx-accent);opacity:0;animation:kx-rp-pulse var(--kx-speed) cubic-bezier(.2,.7,.3,1) infinite}
.kx-rp i:nth-child(2){animation-delay:calc(var(--kx-speed)/3)}
.kx-rp i:nth-child(3){animation-delay:calc(var(--kx-speed)/3*2)}
.kx-rp::after{content:'';width:18%;height:18%;border-radius:50%;background:var(--kx-accent);box-shadow:0 0 14px color-mix(in srgb,var(--kx-accent) 65%,transparent)}
@keyframes kx-rp-pulse{0%{transform:scale(.15);opacity:0}28%{opacity:.9}100%{transform:scale(1);opacity:0}}`,
  html:'<div class="kx-rp" role="status" aria-label="Loading"><i></i><i></i><i></i></div>',
  groups:[
   {g:'Color',f:[{l:'Accent',v:'--kx-accent',t:'color',d:'#30d158'}]},
   {g:'Size',f:[{l:'Size',v:'--kx-size',t:'range',min:32,max:110,d:64,u:'px'}]},
   {g:'Motion',f:[{l:'Speed',v:'--kx-speed',t:'range',min:.8,max:5,d:2.4,u:'s',step:.1}]}]},

 /* ═══════════════════ NEW BUTTONS ═══════════════════ */
 'glitch-btn':{name:'Glitch',desc:'Text splits and glitches on hover with chromatic offset.',cat:'Buttons',tag:'button',label:'Glitch',inner:'Glitch',hint:'Hover and click it',
  css:kxBtn+`.kx-b-glitch{--kx-bg:#0a0a0f;--kx-fg:#f5f5f7;--kx-glitch:#ff2d55;--kx-radius:10px;background:var(--kx-bg);color:var(--kx-fg);letter-spacing:.04em;overflow:visible}
.kx-b-glitch::before,.kx-b-glitch::after{content:attr(data-text);position:absolute;inset:0;display:grid;place-items:center;font:inherit;pointer-events:none;opacity:0}
.kx-b-glitch:hover::before{opacity:.8;color:var(--kx-glitch);transform:translate(-2px,-1px);clip-path:inset(0 0 60% 0)}
.kx-b-glitch:hover::after{opacity:.8;color:#00d1ff;transform:translate(2px,1px);clip-path:inset(60% 0 0 0)}
.kx-b-glitch:hover{transform:translate(-1px,1px)}
.kx-b-glitch:active{transform:scale(.96)}`, 
  html:'<button class="kx-b kx-b-glitch" data-text="Glitch">Glitch</button>',
  on:b=>{b.dataset.text=b.textContent},
  groups:[{"g":"Label","f":[{"l":"Text","t":"text","d":"Glitch"}]},{"g":"Color","f":[{"l":"Background","v":"--kx-bg","t":"color","d":"#0a0a0f"},{"l":"Text","v":"--kx-fg","t":"color","d":"#f5f5f7"},{"l":"Glitch","v":"--kx-glitch","t":"color","d":"#ff2d55"}]},{"g":"Shape","f":[{"l":"Radius","v":"--kx-radius","t":"range","min":0,"max":40,"d":10,"u":"px","step":1},{"l":"Text size","v":"--kx-size","t":"range","min":0.8,"max":1.6,"d":1,"u":"rem","step":0.05}]}]},
 'liquid-btn':{name:'Liquid',desc:'A liquid fill rises from the bottom on hover.',cat:'Buttons',tag:'button',label:'Liquid',inner:'Liquid',hint:'Hover and click it',
  css:kxBtn+`.kx-b-liquid{--kx-bg:#0f172a;--kx-fill:#30d158;--kx-fg:#f5f5f7;--kx-radius:14px;background:var(--kx-bg);color:var(--kx-fg);border:1px solid #ffffff1a;overflow:hidden;isolation:isolate}
.kx-b-liquid::before{content:'';position:absolute;left:-10%;bottom:-60%;width:120%;aspect-ratio:1;border-radius:44%;background:var(--kx-fill);transform:translateY(0);transition:transform .7s cubic-bezier(.2,.9,.3,1),border-radius .7s}
.kx-b-liquid:hover::before{transform:translateY(-62%);border-radius:40%}
.kx-b-liquid span{position:relative;z-index:1}
.kx-b-liquid:hover{color:#05130a}
.kx-b-liquid:active{transform:scale(.97)}`, 
  html:'<button class="kx-b kx-b-liquid"><span>Liquid</span></button>',
  groups:[{"g":"Label","f":[{"l":"Text","t":"text","d":"Liquid"}]},{"g":"Color","f":[{"l":"Background","v":"--kx-bg","t":"color","d":"#0f172a"},{"l":"Fill","v":"--kx-fill","t":"color","d":"#30d158"},{"l":"Text","v":"--kx-fg","t":"color","d":"#f5f5f7"}]},{"g":"Shape","f":[{"l":"Radius","v":"--kx-radius","t":"range","min":0,"max":40,"d":14,"u":"px","step":1},{"l":"Text size","v":"--kx-size","t":"range","min":0.8,"max":1.6,"d":1,"u":"rem","step":0.05}]}]},
 'beam-btn':{name:'Border Beam',desc:'A light travels around the border continuously.',cat:'Buttons',tag:'button',label:'Beam',inner:'Beam',hint:'Hover and click it',
  css:kxBtn+`.kx-b-beam{--kx-bg:#0b0b12;--kx-beam:#30d158;--kx-radius:14px;background:var(--kx-bg);color:#f5f5f7;border:1px solid #ffffff14;overflow:hidden}
.kx-b-beam::before{content:'';position:absolute;inset:-40%;background:conic-gradient(from 0deg,transparent 0 300deg,var(--kx-beam) 340deg,transparent 360deg);animation:kx-beam-spin 3s linear infinite;opacity:.0;transition:opacity .3s}
.kx-b-beam:hover::before{opacity:1}
.kx-b-beam::after{content:'';position:absolute;inset:1px;border-radius:calc(var(--kx-radius)-1px);background:var(--kx-bg)}
.kx-b-beam span{position:relative;z-index:1}
.kx-b-beam:hover{transform:translateY(-2px)}
@keyframes kx-beam-spin{to{transform:rotate(360deg)}}`, 
  html:'<button class="kx-b kx-b-beam"><span>Beam</span></button>',
  groups:[{"g":"Label","f":[{"l":"Text","t":"text","d":"Beam"}]},{"g":"Color","f":[{"l":"Background","v":"--kx-bg","t":"color","d":"#0b0b12"},{"l":"Beam","v":"--kx-beam","t":"color","d":"#30d158"},{"l":"Text","v":"--kx-fg","t":"color","d":"#f5f5f7"}]},{"g":"Shape","f":[{"l":"Radius","v":"--kx-radius","t":"range","min":0,"max":40,"d":14,"u":"px","step":1},{"l":"Text size","v":"--kx-size","t":"range","min":0.8,"max":1.6,"d":1,"u":"rem","step":0.05}]}]},
 'spotlight-btn':{name:'Spotlight',desc:'A spotlight follows your cursor over the button.',cat:'Buttons',tag:'button',label:'Spotlight',inner:'Spotlight',hint:'Hover and click it',
  css:kxBtn+`.kx-b-spot{--kx-bg:#111827;--kx-spot:#ffffff;--kx-radius:14px;background:var(--kx-bg);color:#f5f5f7;border:1px solid #ffffff14}
.kx-b-spot::before{content:'';position:absolute;inset:0;opacity:0;transition:opacity .3s;background:radial-gradient(circle 90px at var(--mx,50%) var(--my,50%),color-mix(in srgb,var(--kx-spot) 22%,transparent),transparent 70%)}
.kx-b-spot:hover::before{opacity:1}
.kx-b-spot:hover{transform:translateY(-2px);border-color:#ffffff33}
.kx-b-spot:active{transform:scale(.97)}`, 
  html:'<button class="kx-b kx-b-spot">Spotlight</button>',
  on:b=>kxTrack(b),
  groups:[{"g":"Label","f":[{"l":"Text","t":"text","d":"Spotlight"}]},{"g":"Color","f":[{"l":"Background","v":"--kx-bg","t":"color","d":"#111827"},{"l":"Spot","v":"--kx-spot","t":"color","d":"#ffffff"},{"l":"Text","v":"--kx-fg","t":"color","d":"#f5f5f7"}]},{"g":"Shape","f":[{"l":"Radius","v":"--kx-radius","t":"range","min":0,"max":40,"d":14,"u":"px","step":1},{"l":"Text size","v":"--kx-size","t":"range","min":0.8,"max":1.6,"d":1,"u":"rem","step":0.05}]}]},
 'morph-btn':{name:'Morph',desc:'Morphs into a checkmark when clicked, then resets.',cat:'Buttons',tag:'button',label:'Submit',inner:'Submit',hint:'Hover and click it',
  css:kxBtn+`.kx-b-morph{--kx-bg:#7c3aed;--kx-fg:#fff;--kx-radius:14px;background:var(--kx-bg);color:var(--kx-fg);transition:width .35s,background .35s,border-radius .35s}
.kx-b-morph.kx-done{width:2.6em;padding:.85em;border-radius:50%;background:#22c55e}
.kx-b-morph.kx-done .kx-morph-t{opacity:0;transform:scale(0)}
.kx-b-morph .kx-morph-c{opacity:0;transform:scale(0) rotate(-45deg);transition:all .3s .15s}
.kx-b-morph.kx-done .kx-morph-c{opacity:1;transform:scale(1) rotate(0)}
.kx-b-morph:hover{transform:translateY(-2px)}
.kx-b-morph .kx-morph-t,.kx-b-morph .kx-morph-c{transition:opacity .2s,transform .25s}`, 
  html:'<button class="kx-b kx-b-morph"><span class="kx-morph-t">Submit</span><span class="kx-morph-c">✓</span></button>',
  on:b=>b.addEventListener('click',()=>{if(b.classList.contains('kx-done'))return;b.classList.add('kx-done');setTimeout(()=>b.classList.remove('kx-done'),1400)}),
  groups:[{"g":"Label","f":[{"l":"Text","t":"text","d":"Submit"}]},{"g":"Color","f":[{"l":"Background","v":"--kx-bg","t":"color","d":"#7c3aed"},{"l":"Text","v":"--kx-fg","t":"color","d":"#ffffff"}]},{"g":"Shape","f":[{"l":"Radius","v":"--kx-radius","t":"range","min":0,"max":40,"d":14,"u":"px","step":1},{"l":"Text size","v":"--kx-size","t":"range","min":0.8,"max":1.6,"d":1,"u":"rem","step":0.05}]}]},

 'glass-card':{name:'Glass',desc:'Frosted glass card with a moving light sheen.',cat:'Cards',featured:true,
  inner:'<!-- your content -->',
  css:`.kx-glass{--kx-w:300px;--kx-radius:22px;--kx-bg:rgba(255,255,255,.06);--kx-fg:#f5f5f7;--kx-border:rgba(255,255,255,.18);position:relative;display:inline-block;vertical-align:top;box-sizing:border-box;width:var(--kx-w);aspect-ratio:5/7;padding:1.6rem;border-radius:var(--kx-radius);background:var(--kx-bg);color:var(--kx-fg);font-family:inherit;border:1px solid var(--kx-border);backdrop-filter:blur(18px) saturate(140%);-webkit-backdrop-filter:blur(18px) saturate(140%);box-shadow:0 18px 40px #00000055;overflow:hidden;transition:transform .4s cubic-bezier(.2,.9,.3,1),box-shadow .4s}
.kx-glass:hover{transform:translateY(-8px);box-shadow:0 30px 60px #00000077}
.kx-glass::before{content:'';position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at var(--gx,30%) var(--gy,20%),rgba(255,255,255,.22),transparent 55%);transition:opacity .4s}
.kx-glass::after{content:'';position:absolute;top:-40%;left:-40%;width:60%;height:180%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.12),transparent);transform:rotate(25deg);animation:kx-glass-sheen 6s ease-in-out infinite}
@keyframes kx-glass-sheen{0%,100%{transform:translateX(-120%) rotate(25deg)}50%{transform:translateX(260%) rotate(25deg)}}
@media(prefers-reduced-motion:reduce){.kx-glass::after{animation:none}}`,
  html:'<div class="kx-glass"></div>',
  on:c=>{c.onpointermove=e=>{const r=c.getBoundingClientRect();c.style.setProperty('--gx',(e.clientX-r.left)/r.width*100+'%');c.style.setProperty('--gy',(e.clientY-r.top)/r.height*100+'%')}},
  groups:[
   {g:'Card',f:[{l:'Background',v:'--kx-bg',t:'color',d:'rgba(255,255,255,.06)'},{l:'Text',v:'--kx-fg',t:'color',d:'#f5f5f7'},{l:'Border',v:'--kx-border',t:'color',d:'rgba(255,255,255,.18)'}]},
   {g:'Size',f:[{l:'Width',v:'--kx-w',t:'range',min:200,max:400,d:300,u:'px'},{l:'Corners',v:'--kx-radius',t:'range',min:0,max:40,d:22,u:'px'}]}]},
 'reveal-card':{name:'Reveal',desc:'Hover to reveal a hidden image and caption.',cat:'Cards',
  inner:'<div class="kx-rev-img"></div>\n  <div class="kx-rev-cap"><b>Title</b><span>Subtitle</span></div>',
  css:`.kx-rev{--kx-w:300px;--kx-radius:20px;--kx-bg:#0d0d14;--kx-fg:#f5f5f7;position:relative;display:inline-block;vertical-align:top;box-sizing:border-box;width:var(--kx-w);aspect-ratio:5/7;border-radius:var(--kx-radius);background:var(--kx-bg);color:var(--kx-fg);font-family:inherit;overflow:hidden;box-shadow:0 18px 40px #00000055;transition:transform .4s cubic-bezier(.2,.9,.3,1)}
.kx-rev:hover{transform:translateY(-6px)}
.kx-rev-img{position:absolute;inset:0;background:linear-gradient(135deg,#30d158,#0ea5e9 60%,#7c3aed);transform:scale(1.08);transition:transform .6s cubic-bezier(.2,.9,.3,1),filter .6s}
.kx-rev:hover .kx-rev-img{transform:scale(1);filter:brightness(1.1)}
.kx-rev-cap{position:absolute;left:0;right:0;bottom:0;padding:1.4rem;background:linear-gradient(transparent,rgba(0,0,0,.85));transform:translateY(30%);opacity:0;transition:transform .45s cubic-bezier(.2,.9,.3,1),opacity .45s}
.kx-rev:hover .kx-rev-cap{transform:none;opacity:1}
.kx-rev-cap b{display:block;font-size:1.15rem;font-weight:800}
.kx-rev-cap span{font-size:.8rem;color:#a6a6a6}`,
  html:'<div class="kx-rev"><div class="kx-rev-img"></div><div class="kx-rev-cap"><b>Title</b><span>Subtitle</span></div></div>',
  groups:[
   {g:'Card',f:[{l:'Background',v:'--kx-bg',t:'color',d:'#0d0d14'},{l:'Text',v:'--kx-fg',t:'color',d:'#f5f5f7'}]},
   {g:'Size',f:[{l:'Width',v:'--kx-w',t:'range',min:200,max:400,d:300,u:'px'},{l:'Corners',v:'--kx-radius',t:'range',min:0,max:40,d:20,u:'px'}]}]},
 'stack-card':{name:'Stack',desc:'A stack of cards that fans out on hover.',cat:'Cards',
  inner:'<!-- your content -->',
  css:`.kx-stack{--kx-w:260px;--kx-radius:18px;--kx-bg:#1a1a24;--kx-fg:#f5f5f7;position:relative;display:inline-block;vertical-align:top;width:var(--kx-w);aspect-ratio:5/7;font-family:inherit}
.kx-stack .kx-stk{position:absolute;inset:0;border-radius:var(--kx-radius);background:var(--kx-bg);color:var(--kx-fg);border:1px solid #ffffff14;box-shadow:0 12px 30px #00000055;transition:transform .45s cubic-bezier(.2,1.4,.3,1)}
.kx-stack .kx-stk:nth-child(1){transform:rotate(-6deg) translate(-6px,4px)}
.kx-stack .kx-stk:nth-child(2){transform:rotate(-2deg) translate(-2px,2px)}
.kx-stack .kx-stk:nth-child(3){transform:rotate(2deg) translate(2px,0)}
.kx-stack:hover .kx-stk:nth-child(1){transform:rotate(-14deg) translate(-26px,10px)}
.kx-stack:hover .kx-stk:nth-child(2){transform:rotate(-4deg) translate(-8px,4px)}
.kx-stack:hover .kx-stk:nth-child(3){transform:rotate(6deg) translate(8px,-2px) scale(1.02)}`,
  html:'<div class="kx-stack"><div class="kx-stk"></div><div class="kx-stk"></div><div class="kx-stk"></div></div>',
  groups:[
   {g:'Card',f:[{l:'Background',v:'--kx-bg',t:'color',d:'#1a1a24'},{l:'Text',v:'--kx-fg',t:'color',d:'#f5f5f7'}]},
   {g:'Size',f:[{l:'Width',v:'--kx-w',t:'range',min:200,max:400,d:260,u:'px'},{l:'Corners',v:'--kx-radius',t:'range',min:0,max:40,d:18,u:'px'}]}]},
 'glow-card':{name:'Glow',desc:'Card with an animated glowing border.',cat:'Cards',
  inner:'<!-- your content -->',
  css:`.kx-glowc{--kx-w:300px;--kx-radius:20px;--kx-bg:#0a0a12;--kx-fg:#f5f5f7;--kx-glow:#30d158;position:relative;display:inline-block;vertical-align:top;box-sizing:border-box;width:var(--kx-w);aspect-ratio:5/7;padding:1.6rem;border-radius:var(--kx-radius);background:var(--kx-bg);color:var(--kx-fg);font-family:inherit;overflow:hidden;isolation:isolate}
.kx-glowc::before{content:'';position:absolute;inset:-2px;border-radius:calc(var(--kx-radius)+2px);background:conic-gradient(from 0deg,var(--kx-glow),#0000 60%,var(--kx-glow));animation:kx-glowc-spin 4s linear infinite;filter:blur(6px);opacity:.7;z-index:-1}
.kx-glowc::after{content:'';position:absolute;inset:0;border-radius:var(--kx-radius);background:var(--kx-bg);z-index:-1}
.kx-glowc:hover{transform:translateY(-4px)}
@keyframes kx-glowc-spin{to{transform:rotate(360deg)}}
@media(prefers-reduced-motion:reduce){.kx-glowc::before{animation:none}}`,
  html:'<div class="kx-glowc"></div>',
  groups:[
   {g:'Card',f:[{l:'Background',v:'--kx-bg',t:'color',d:'#0a0a12'},{l:'Text',v:'--kx-fg',t:'color',d:'#f5f5f7'},{l:'Glow',v:'--kx-glow',t:'color',d:'#30d158'}]},
   {g:'Size',f:[{l:'Width',v:'--kx-w',t:'range',min:200,max:400,d:300,u:'px'},{l:'Corners',v:'--kx-radius',t:'range',min:0,max:40,d:20,u:'px'}]}]},
 'depth-card':{name:'Depth',desc:'Layered 3D depth card that responds to the cursor.',cat:'Cards',
  inner:'<!-- your content -->',
  css:`.kx-depth{--kx-w:300px;--kx-radius:20px;--kx-bg:#12121c;--kx-fg:#f5f5f7;--kx-depth:18;position:relative;display:inline-block;vertical-align:top;box-sizing:border-box;width:var(--kx-w);aspect-ratio:5/7;padding:1.6rem;border-radius:var(--kx-radius);background:var(--kx-bg);color:var(--kx-fg);font-family:inherit;box-shadow:0 18px 40px #00000055;transform-style:preserve-3d;transform:perspective(900px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));transition:transform .5s cubic-bezier(.2,.9,.3,1)}
.kx-depth>*{transform:translateZ(40px)}
.kx-depth::before{content:'';position:absolute;inset:0;border-radius:inherit;background:linear-gradient(135deg,#ffffff0a,transparent 60%);pointer-events:none;transform:translateZ(20px)}
.kx-depth::after{content:'';position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 0 0 1px #ffffff14;pointer-events:none;transform:translateZ(0)}`,
  html:'<div class="kx-depth"></div>',
  on:c=>{const s=(k,v)=>c.style.setProperty(k,v);
   c.onpointermove=e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height,m=parseFloat(getComputedStyle(c).getPropertyValue('--kx-depth'))||18;
    s('--ry',(x-.5)*2*m+'deg');s('--rx',(.5-y)*2*m+'deg')};
   c.onpointerleave=()=>{['--rx','--ry'].forEach(p=>c.style.removeProperty(p))}},
  groups:[
   {g:'Card',f:[{l:'Background',v:'--kx-bg',t:'color',d:'#12121c'},{l:'Text',v:'--kx-fg',t:'color',d:'#f5f5f7'}]},
   {g:'Motion',f:[{l:'Depth',v:'--kx-depth',t:'range',min:4,max:40,d:18,u:''}]},
   {g:'Size',f:[{l:'Width',v:'--kx-w',t:'range',min:200,max:400,d:300,u:'px'},{l:'Corners',v:'--kx-radius',t:'range',min:0,max:40,d:20,u:'px'}]}]},
 'pill-nav':{name:'Pill Nav',desc:'Sliding pill indicator follows the active link.',cat:'Navigation',
  inner:'<a href="#">Home</a>\n  <a href="#" class="is-on">Work</a>\n  <a href="#">About</a>',
  css:`.kx-pillnav{--kx-bg:#0f0f14;--kx-fg:#a3a3ae;--kx-on:#f5f5f7;--kx-accent:#30d158;--kx-radius:999px;position:relative;display:inline-flex;align-items:center;gap:.15rem;padding:.3rem;border-radius:var(--kx-radius);background:var(--kx-bg);border:1px solid #ffffff17;box-shadow:0 14px 32px #00000073;font-family:inherit}
.kx-pillnav-ink{position:absolute;top:.3rem;bottom:.3rem;left:0;width:0;border-radius:999px;background:#ffffff14;box-shadow:inset 0 1px 0 #ffffff24;opacity:0;transition:transform .44s cubic-bezier(.2,.9,.3,1),width .44s cubic-bezier(.2,.9,.3,1),opacity .3s}
.kx-pillnav.kx-on .kx-pillnav-ink{opacity:1}
.kx-pillnav a{position:relative;z-index:1;padding:.62em 1.15em;border-radius:999px;color:var(--kx-fg);font-family:inherit;font-size:.88rem;font-weight:600;line-height:1;white-space:nowrap;text-decoration:none;transition:color .25s;outline:none}
.kx-pillnav a:hover,.kx-pillnav a:focus-visible,.kx-pillnav a.is-on{color:var(--kx-on)}
.kx-pillnav a.is-on::after{content:'';position:absolute;left:50%;bottom:.12em;width:4px;height:4px;border-radius:50%;background:var(--kx-accent);transform:translateX(-50%)}`,
  html:'<nav class="kx-pillnav"><span class="kx-pillnav-ink"></span><a href="#">Home</a><a href="#" class="is-on">Work</a><a href="#">About</a></nav>',
  on:n=>{const ink=n.querySelector('.kx-pillnav-ink'),links=[...n.querySelectorAll('a')];const current=()=>n.querySelector('a.is-on')||links[0];const put=el=>{if(!el||!ink)return;const r=el.getBoundingClientRect(),b=n.getBoundingClientRect();ink.style.width=r.width+'px';ink.style.transform='translateX('+(r.left-b.left)+'px)';n.classList.add('kx-on')};requestAnimationFrame(()=>put(current()));links.forEach(a=>{a.addEventListener('pointerenter',()=>put(a));a.addEventListener('focus',()=>put(a));a.addEventListener('click',()=>{links.forEach(x=>x.classList.toggle('is-on',x===a));put(a)})});n.addEventListener('pointerleave',()=>put(current()))},
  groups:[
   {g:'Nav',f:[{l:'Background',v:'--kx-bg',t:'color',d:'#0f0f14'},{l:'Text',v:'--kx-fg',t:'color',d:'#a3a3ae'},{l:'Active',v:'--kx-on',t:'color',d:'#f5f5f7'},{l:'Accent',v:'--kx-accent',t:'color',d:'#30d158'}]},
   {g:'Size',f:[{l:'Radius',v:'--kx-radius',t:'range',min:8,max:40,d:999,u:'px'}]}]},
 'mega-menu':{name:'Mega Menu',desc:'Dropdown panel with columns and featured item.',cat:'Navigation',
  inner:'<a href="#">Products</a>\n  <div class="kx-mega-panel"><!-- columns --></div>',
  css:`.kx-mega{--kx-bg:#0f0f14;--kx-fg:#f5f5f7;--kx-mute:#9a9aa6;--kx-accent:#30d158;position:relative;display:inline-block;font-family:inherit}
.kx-mega>a{display:inline-block;padding:.6em 1em;border-radius:10px;color:var(--kx-fg);font-weight:600;text-decoration:none;transition:background .2s}
.kx-mega>a:hover{background:#ffffff0f}
.kx-mega-panel{position:absolute;top:100%;left:0;margin-top:.5rem;min-width:320px;padding:1.2rem;border-radius:16px;background:var(--kx-bg);border:1px solid #ffffff17;box-shadow:0 20px 50px #00000080;opacity:0;transform:translateY(8px);pointer-events:none;transition:opacity .25s,transform .25s;display:grid;grid-template-columns:1fr 1fr;gap:1rem}
.kx-mega:hover .kx-mega-panel,.kx-mega:focus-within .kx-mega-panel{opacity:1;transform:none;pointer-events:auto}
.kx-mega-panel h4{font-size:.7rem;text-transform:uppercase;letter-spacing:.12em;color:var(--kx-mute);margin:0 0 .4rem}
.kx-mega-panel a{display:block;padding:.35rem 0;color:var(--kx-fg);text-decoration:none;font-size:.9rem;transition:color .2s}
.kx-mega-panel a:hover{color:var(--kx-accent)}`,
  html:'<div class="kx-mega"><a href="#">Products</a><div class="kx-mega-panel"><div><h4>Platform</h4><a href="#">Analytics</a><a href="#">Automation</a></div><div><h4>Resources</h4><a href="#">Docs</a><a href="#">Blog</a></div></div></div>',
  groups:[
   {g:'Nav',f:[{l:'Background',v:'--kx-bg',t:'color',d:'#0f0f14'},{l:'Text',v:'--kx-fg',t:'color',d:'#f5f5f7'},{l:'Accent',v:'--kx-accent',t:'color',d:'#30d158'}]}]},
 'breadcrumb-nav':{name:'Breadcrumb',desc:'Animated breadcrumb with chevron separators.',cat:'Navigation',
  inner:'<a href="#">Home</a>\n  <a href="#">Library</a>\n  <span>Current</span>',
  css:`.kx-bc{--kx-fg:#f5f5f7;--kx-mute:#8a8a94;--kx-accent:#30d158;display:flex;align-items:center;gap:.4rem;font-family:inherit;font-size:.9rem;flex-wrap:wrap}
.kx-bc a{color:var(--kx-mute);text-decoration:none;transition:color .2s;position:relative}
.kx-bc a:hover{color:var(--kx-fg)}
.kx-bc a::after{content:'';position:absolute;left:0;bottom:-2px;height:1px;width:0;background:var(--kx-accent);transition:width .3s}
.kx-bc a:hover::after{width:100%}
.kx-bc span{color:var(--kx-fg);font-weight:600}
.kx-bc i{color:#4a4a56;font-style:normal}`,
  html:'<nav class="kx-bc"><a href="#">Home</a><i>›</i><a href="#">Library</a><i>›</i><span>Current</span></nav>',
  groups:[
   {g:'Nav',f:[{l:'Text',v:'--kx-fg',t:'color',d:'#f5f5f7'},{l:'Muted',v:'--kx-mute',t:'color',d:'#8a8a94'},{l:'Accent',v:'--kx-accent',t:'color',d:'#30d158'}]}]},
 'tab-bar':{name:'Tab Bar',desc:'Bottom tab bar with sliding active indicator.',cat:'Navigation',
  inner:'<a href="#" class="is-on">Home</a>\n  <a href="#">Search</a>\n  <a href="#">Profile</a>',
  css:`.kx-tabbar{--kx-bg:#0b0b12;--kx-fg:#8a8a94;--kx-on:#30d158;--kx-radius:20px;display:inline-flex;align-items:center;gap:.2rem;padding:.4rem;border-radius:var(--kx-radius);background:var(--kx-bg);border:1px solid #ffffff14;box-shadow:0 14px 32px #00000066;font-family:inherit}
.kx-tabbar a{position:relative;padding:.6em 1.1em;border-radius:14px;color:var(--kx-fg);font-size:.85rem;font-weight:600;text-decoration:none;transition:color .25s,background .25s}
.kx-tabbar a:hover{color:#f5f5f7}
.kx-tabbar a.is-on{color:var(--kx-on);background:color-mix(in srgb,var(--kx-on) 12%,transparent)}
.kx-tabbar a.is-on::before{content:'';position:absolute;bottom:.25rem;left:50%;transform:translateX(-50%);width:4px;height:4px;border-radius:50%;background:var(--kx-on)}`,
  html:'<nav class="kx-tabbar"><a href="#" class="is-on">Home</a><a href="#">Search</a><a href="#">Profile</a></nav>',
  on:n=>{const links=[...n.querySelectorAll('a')];links.forEach(a=>a.addEventListener('click',e=>{e.preventDefault();links.forEach(x=>x.classList.toggle('is-on',x===a))}))},
  groups:[
   {g:'Nav',f:[{l:'Background',v:'--kx-bg',t:'color',d:'#0b0b12'},{l:'Text',v:'--kx-fg',t:'color',d:'#8a8a94'},{l:'Active',v:'--kx-on',t:'color',d:'#30d158'}]}]},
 'floating-nav':{name:'Floating Nav',desc:'Floating action button that expands into a menu.',cat:'Navigation',
  inner:'<button class="kx-fab-main">+</button>\n  <div class="kx-fab-items"><a href="#">A</a><a href="#">B</a></div>',
  css:`.kx-fab{--kx-bg:#30d158;--kx-fg:#05130a;--kx-size:52px;position:relative;display:inline-block;font-family:inherit}
.kx-fab-main{width:var(--kx-size);height:var(--kx-size);border-radius:50%;border:0;background:var(--kx-bg);color:var(--kx-fg);font-size:1.6rem;font-weight:700;cursor:pointer;box-shadow:0 12px 30px color-mix(in srgb,var(--kx-bg) 40%,transparent);transition:transform .3s cubic-bezier(.2,1.5,.35,1)}
.kx-fab:hover .kx-fab-main{transform:rotate(45deg)}
.kx-fab-items{position:absolute;bottom:100%;left:50%;transform:translateX(-50%);display:flex;flex-direction:column;gap:.5rem;opacity:0;pointer-events:none;transition:opacity .25s,transform .3s}
.kx-fab:hover .kx-fab-items{opacity:1;pointer-events:auto;transform:translateX(-50%) translateY(-8px)}
.kx-fab-items a{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:#0f0f14;color:#f5f5f7;text-decoration:none;box-shadow:0 8px 20px #00000066;transition:transform .2s}
.kx-fab-items a:hover{transform:scale(1.1)}`,
  html:'<div class="kx-fab"><div class="kx-fab-items"><a href="#">A</a><a href="#">B</a><a href="#">C</a></div><button class="kx-fab-main">+</button></div>',
  groups:[
   {g:'Nav',f:[{l:'Background',v:'--kx-bg',t:'color',d:'#30d158'},{l:'Text',v:'--kx-fg',t:'color',d:'#05130a'}]},
   {g:'Size',f:[{l:'Size',v:'--kx-size',t:'range',min:40,max:72,d:52,u:'px'}]}]},
 'search-field':{name:'Search Field',desc:'Expanding search input with animated icon.',cat:'Forms',
  inner:'<input type="search" placeholder="Search...">',
  css:`.kx-search{--kx-bg:#0f0f14;--kx-fg:#f5f5f7;--kx-line:#2a2a34;--kx-accent:#30d158;--kx-radius:999px;--kx-w:220px;position:relative;display:inline-block;font-family:inherit}
.kx-search input{box-sizing:border-box;width:var(--kx-w);padding:.7rem 1rem .7rem 2.6rem;border-radius:var(--kx-radius);border:1px solid var(--kx-line);background:var(--kx-bg);color:var(--kx-fg);font-family:inherit;font-size:.9rem;outline:none;transition:border-color .25s,width .4s,box-shadow .25s}
.kx-search input:focus{width:calc(var(--kx-w)+60px);border-color:color-mix(in srgb,var(--kx-accent) 65%,transparent);box-shadow:0 0 0 4px color-mix(in srgb,var(--kx-accent) 14%,transparent)}
.kx-search::before{content:'';position:absolute;left:.9rem;top:50%;transform:translateY(-50%);width:16px;height:16px;border:2px solid #8a8a94;border-radius:50%;pointer-events:none}
.kx-search::after{content:'';position:absolute;left:1.55rem;top:calc(50% + 5px);width:7px;height:2px;background:#8a8a94;transform:rotate(45deg);pointer-events:none}`,
  html:'<label class="kx-search"><input type="search" placeholder="Search..."></label>',
  groups:[
   {g:'Field',f:[{l:'Background',v:'--kx-bg',t:'color',d:'#0f0f14'},{l:'Text',v:'--kx-fg',t:'color',d:'#f5f5f7'},{l:'Accent',v:'--kx-accent',t:'color',d:'#30d158'}]},
   {g:'Size',f:[{l:'Width',v:'--kx-w',t:'range',min:160,max:320,d:220,u:'px'},{l:'Radius',v:'--kx-radius',t:'range',min:8,max:40,d:999,u:'px'}]}]},
 'toggle-switch':{name:'Toggle',desc:'Animated toggle switch with smooth knob.',cat:'Forms',
  inner:'<input type="checkbox" id="t">\n  <span></span>',
  css:`.kx-toggle{--kx-bg:#1a1a24;--kx-on:#30d158;--kx-knob:#f5f5f7;display:inline-flex;align-items:center;gap:.7rem;font-family:inherit;font-size:.9rem;color:#f5f5f7;cursor:pointer;user-select:none}
.kx-toggle input{position:absolute;opacity:0;width:0;height:0}
.kx-toggle span{position:relative;width:46px;height:26px;border-radius:999px;background:var(--kx-bg);border:1px solid #ffffff1a;transition:background .3s}
.kx-toggle span::after{content:'';position:absolute;top:3px;left:3px;width:18px;height:18px;border-radius:50%;background:var(--kx-knob);box-shadow:0 2px 6px #00000055;transition:transform .3s cubic-bezier(.2,1.4,.3,1)}
.kx-toggle input:checked+span{background:var(--kx-on)}
.kx-toggle input:checked+span::after{transform:translateX(20px);background:#05130a}
.kx-toggle input:focus-visible+span{box-shadow:0 0 0 3px color-mix(in srgb,var(--kx-on) 30%,transparent)}`,
  html:'<label class="kx-toggle"><input type="checkbox"><span></span> Enable</label>',
  on:l=>{const box=l.querySelector('input');l.addEventListener('click',e=>{if(e.target!==box){e.preventDefault();box.checked=!box.checked;box.dispatchEvent(new Event('change',{bubbles:true}))}})},
  groups:[
   {g:'Toggle',f:[{l:'Background',v:'--kx-bg',t:'color',d:'#1a1a24'},{l:'On color',v:'--kx-on',t:'color',d:'#30d158'},{l:'Knob',v:'--kx-knob',t:'color',d:'#f5f5f7'}]}]},
 'range-slider':{name:'Range Slider',desc:'Custom styled range slider with live value.',cat:'Forms',
  inner:'<input type="range" min="0" max="100" value="40">\n  <em>40</em>',
  css:`.kx-slider{--kx-bg:#0f0f14;--kx-track:#2a2a34;--kx-fill:#30d158;--kx-thumb:#f5f5f7;--kx-w:240px;display:inline-flex;align-items:center;gap:.8rem;font-family:inherit;color:#f5f5f7}
.kx-slider input{width:var(--kx-w);height:6px;appearance:none;-webkit-appearance:none;background:linear-gradient(to right,var(--kx-fill) var(--v,40%),var(--kx-track) var(--v,40%));border-radius:999px;outline:none}
.kx-slider input::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:18px;height:18px;border-radius:50%;background:var(--kx-thumb);border:2px solid var(--kx-fill);cursor:pointer;box-shadow:0 2px 8px #00000055}
.kx-slider input::-moz-range-thumb{width:18px;height:18px;border-radius:50%;background:var(--kx-thumb);border:2px solid var(--kx-fill);cursor:pointer}
.kx-slider em{font:700 .85rem/1 ui-monospace,monospace;min-width:2.4em;text-align:right}`,
  html:'<label class="kx-slider"><input type="range" min="0" max="100" value="40"><em>40</em></label>',
  on:l=>{const i=l.querySelector('input'),e=l.querySelector('em');const up=()=>{const v=(i.value-i.min)/(i.max-i.min)*100;i.style.setProperty('--v',v+'%');e.textContent=i.value};i.addEventListener('input',up);up()},
  groups:[
   {g:'Slider',f:[{l:'Track',v:'--kx-track',t:'color',d:'#2a2a34'},{l:'Fill',v:'--kx-fill',t:'color',d:'#30d158'},{l:'Thumb',v:'--kx-thumb',t:'color',d:'#f5f5f7'}]},
   {g:'Size',f:[{l:'Width',v:'--kx-w',t:'range',min:160,max:360,d:240,u:'px'}]}]},
 'file-upload':{name:'File Upload',desc:'Drag-and-drop file upload zone.',cat:'Forms',
  inner:'<input type="file">\n  <span>Drop files here</span>',
  css:`.kx-upload{--kx-bg:#0f0f14;--kx-line:#2a2a34;--kx-accent:#30d158;--kx-w:260px;display:inline-grid;place-items:center;box-sizing:border-box;width:var(--kx-w);min-height:120px;padding:1.4rem;border-radius:16px;border:2px dashed var(--kx-line);background:var(--kx-bg);color:#a6a6a6;font-family:inherit;text-align:center;cursor:pointer;transition:border-color .25s,background .25s,transform .25s}
.kx-upload:hover,.kx-upload.kx-over{border-color:var(--kx-accent);background:color-mix(in srgb,var(--kx-accent) 6%,#0f0f14);color:#f5f5f7}
.kx-upload input{position:absolute;opacity:0;inset:0;cursor:pointer}
.kx-upload b{display:block;font-weight:700;color:#f5f5f7;margin-bottom:.2rem}
.kx-upload small{font-size:.78rem}`,
  html:'<label class="kx-upload"><input type="file"><b>Drop files here</b><small>or click to browse</small></label>',
  on:l=>{const inp=l.querySelector('input');['dragenter','dragover'].forEach(e=>l.addEventListener(e,ev=>{ev.preventDefault();l.classList.add('kx-over')}));['dragleave','drop'].forEach(e=>l.addEventListener(e,ev=>{ev.preventDefault();l.classList.remove('kx-over')}));inp.addEventListener('change',()=>{const f=inp.files[0];if(f)l.querySelector('b').textContent=f.name})},
  groups:[
   {g:'Upload',f:[{l:'Background',v:'--kx-bg',t:'color',d:'#0f0f14'},{l:'Border',v:'--kx-line',t:'color',d:'#2a2a34'},{l:'Accent',v:'--kx-accent',t:'color',d:'#30d158'}]},
   {g:'Size',f:[{l:'Width',v:'--kx-w',t:'range',min:200,max:360,d:260,u:'px'}]}]},
 'password-field':{name:'Password Field',desc:'Password input with strength meter.',cat:'Forms',
  inner:'<input type="password" placeholder="Password">\n  <div class="kx-pw-bar"><i></i></div>',
  css:`.kx-pw{--kx-bg:#0f0f14;--kx-fg:#f5f5f7;--kx-line:#2a2a34;--kx-accent:#30d158;--kx-w:260px;display:inline-block;font-family:inherit}
.kx-pw input{box-sizing:border-box;width:var(--kx-w);padding:.8rem 1rem;border-radius:12px;border:1px solid var(--kx-line);background:var(--kx-bg);color:var(--kx-fg);font-family:inherit;font-size:.9rem;outline:none;transition:border-color .25s}
.kx-pw input:focus{border-color:color-mix(in srgb,var(--kx-accent) 65%,transparent);box-shadow:0 0 0 4px color-mix(in srgb,var(--kx-accent) 14%,transparent)}
.kx-pw-bar{margin-top:.5rem;height:4px;border-radius:999px;background:#ffffff10;overflow:hidden}
.kx-pw-bar i{display:block;height:100%;width:0;border-radius:999px;background:var(--kx-accent);transition:width .3s,background .3s}`,
  html:'<div class="kx-pw"><input type="password" placeholder="Password"><div class="kx-pw-bar"><i></i></div></div>',
  on:d=>{const i=d.querySelector('input'),b=d.querySelector('i');i.addEventListener('input',()=>{const v=i.value;let s=0;if(v.length>=6)s++;if(/[A-Z]/.test(v))s++;if(/[0-9]/.test(v))s++;if(/[^A-Za-z0-9]/.test(v))s++;const w=[0,25,50,75,100][s];b.style.width=w+'%';b.style.background=s<2?'#ef4444':s<3?'#f59e0b':'#22c55e'})},
  groups:[
   {g:'Field',f:[{l:'Background',v:'--kx-bg',t:'color',d:'#0f0f14'},{l:'Text',v:'--kx-fg',t:'color',d:'#f5f5f7'},{l:'Accent',v:'--kx-accent',t:'color',d:'#30d158'}]},
   {g:'Size',f:[{l:'Width',v:'--kx-w',t:'range',min:200,max:360,d:260,u:'px'}]}]},
 'gradient-text':{name:'Gradient Text',desc:'Animated gradient that flows through the text.',cat:'Text Effects',
  inner:'Gradient',
  css:`.kx-tx-grad{--kx-size:2.4rem;--kx-a:#30d158;--kx-b:#0ea5e9;--kx-c:#a855f7;display:inline-block;font-family:inherit;font-weight:800;font-size:var(--kx-size);line-height:1.15;letter-spacing:-.02em;background:linear-gradient(90deg,var(--kx-a),var(--kx-b),var(--kx-c),var(--kx-a));background-size:300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:kx-grad-flow 6s linear infinite}
@keyframes kx-grad-flow{to{background-position:300% 0}}
@media(prefers-reduced-motion:reduce){.kx-tx-grad{animation:none}}`,
  html:'<span class="kx-tx-grad">Gradient</span>',
  groups:[
   {g:'Text',f:[{l:'Color A',v:'--kx-a',t:'color',d:'#30d158'},{l:'Color B',v:'--kx-b',t:'color',d:'#0ea5e9'},{l:'Color C',v:'--kx-c',t:'color',d:'#a855f7'}]},
   {g:'Size',f:[{l:'Size',v:'--kx-size',t:'range',min:1.2,max:4,d:2.4,u:'rem',step:.1}]}]},
 'typewriter-text':{name:'Typewriter',desc:'Types out text character by character.',cat:'Text Effects',
  inner:'Typing...',
  css:`.kx-tx-type{--kx-size:1.7rem;--kx-fg:#30d158;--kx-cursor:#30d158;display:inline-block;white-space:pre;font-family:ui-monospace,SFMono-Regular,Consolas,monospace;font-weight:700;font-size:var(--kx-size);line-height:1.3;letter-spacing:.06em;color:var(--kx-fg)}
.kx-tx-type::after{content:'';display:inline-block;width:.5em;height:1em;margin-left:.14em;vertical-align:-.14em;background:var(--kx-cursor);animation:kx-caret 1.05s steps(1) infinite}
@keyframes kx-caret{50%{opacity:0}}`,
  html:'<span class="kx-tx-type">Typing...</span>',
  on:el=>{const txt=el.textContent;let i=0;el.textContent='';const step=()=>{if(i<=txt.length){el.textContent=txt.slice(0,i)+'\u2588'.replace('\u2588','');i++;setTimeout(step,90)}else{el.textContent=txt}};step()},
  groups:[
   {g:'Text',f:[{l:'Color',v:'--kx-fg',t:'color',d:'#30d158'},{l:'Cursor',v:'--kx-cursor',t:'color',d:'#30d158'}]},
   {g:'Size',f:[{l:'Size',v:'--kx-size',t:'range',min:1.2,max:3,d:1.7,u:'rem',step:.1}]}]},
 'blur-text':{name:'Blur In',desc:'Text fades in from a blurred state.',cat:'Text Effects',
  inner:'Blur in',
  css:`.kx-tx-blur{--kx-size:2.4rem;--kx-fg:#f5f5f7;display:inline-block;font-family:inherit;font-weight:800;font-size:var(--kx-size);line-height:1.15;letter-spacing:-.02em;color:var(--kx-fg);opacity:0;filter:blur(12px);animation:kx-blur-in .9s cubic-bezier(.2,.9,.3,1) forwards}
@keyframes kx-blur-in{to{opacity:1;filter:blur(0)}}
@media(prefers-reduced-motion:reduce){.kx-tx-blur{opacity:1;filter:none;animation:none}}`,
  html:'<span class="kx-tx-blur">Blur in</span>',
  groups:[
   {g:'Text',f:[{l:'Color',v:'--kx-fg',t:'color',d:'#f5f5f7'}]},
   {g:'Size',f:[{l:'Size',v:'--kx-size',t:'range',min:1.2,max:4,d:2.4,u:'rem',step:.1}]}]},
 'split-text':{name:'Split Reveal',desc:'Text splits and reveals from the center.',cat:'Text Effects',
  inner:'Split',
  css:`.kx-tx-split{--kx-size:2.4rem;--kx-fg:#f5f5f7;--kx-accent:#30d158;display:inline-block;font-family:inherit;font-weight:800;font-size:var(--kx-size);line-height:1.15;letter-spacing:-.02em;color:var(--kx-fg);position:relative;overflow:hidden}
.kx-tx-split::before,.kx-tx-split::after{content:attr(data-text);position:absolute;inset:0;color:var(--kx-accent);clip-path:inset(0 50% 0 0);transition:transform .6s cubic-bezier(.2,.9,.3,1),clip-path .6s}
.kx-tx-split::after{clip-path:inset(0 0 0 50%)}
.kx-tx-split:hover::before{transform:translateX(-8px)}
.kx-tx-split:hover::after{transform:translateX(8px)}`,
  html:'<span class="kx-tx-split" data-text="Split">Split</span>',
  on:el=>{el.dataset.text=el.textContent},
  groups:[
   {g:'Text',f:[{l:'Color',v:'--kx-fg',t:'color',d:'#f5f5f7'},{l:'Accent',v:'--kx-accent',t:'color',d:'#30d158'}]},
   {g:'Size',f:[{l:'Size',v:'--kx-size',t:'range',min:1.2,max:4,d:2.4,u:'rem',step:.1}]}]},
 'stroke-text':{name:'Stroke',desc:'Outline stroke text with fill on hover.',cat:'Text Effects',
  inner:'Stroke',
  css:`.kx-tx-stroke{--kx-size:2.6rem;--kx-stroke:#30d158;--kx-fill:#f5f5f7;display:inline-block;font-family:inherit;font-weight:800;font-size:var(--kx-size);line-height:1.15;letter-spacing:-.02em;color:transparent;-webkit-text-stroke:2px var(--kx-stroke);background:linear-gradient(var(--kx-fill),var(--kx-fill)) no-repeat 0 100%/100% 0;-webkit-background-clip:text;background-clip:text;transition:background-size .5s cubic-bezier(.2,.9,.3,1);cursor:default}
.kx-tx-stroke:hover{background-size:100% 100%}
@media(prefers-reduced-motion:reduce){.kx-tx-stroke{transition:none}}`,
  html:'<span class="kx-tx-stroke">Stroke</span>',
  groups:[
   {g:'Text',f:[{l:'Stroke',v:'--kx-stroke',t:'color',d:'#30d158'},{l:'Fill',v:'--kx-fill',t:'color',d:'#f5f5f7'}]},
   {g:'Size',f:[{l:'Size',v:'--kx-size',t:'range',min:1.4,max:4,d:2.6,u:'rem',step:.1}]}]},
 'bar-loader':{name:'Bar',hint:'Pure CSS, always running',desc:'Indeterminate progress bar that slides back and forth.',cat:'Loaders',
  inner:'<i></i>',
  css:`.kx-bl{--kx-w:220px;--kx-h:6px;--kx-track:#1a1a24;--kx-fill:#30d158;--kx-speed:1.6s;display:inline-block;width:var(--kx-w);height:var(--kx-h);border-radius:999px;background:var(--kx-track);overflow:hidden;position:relative}
.kx-bl i{position:absolute;top:0;left:0;height:100%;width:40%;border-radius:999px;background:var(--kx-fill);box-shadow:0 0 12px color-mix(in srgb,var(--kx-fill) 60%,transparent);animation:kx-bl-slide var(--kx-speed) ease-in-out infinite}
@keyframes kx-bl-slide{0%{left:-40%}50%{left:100%}100%{left:-40%}}
@media(prefers-reduced-motion:reduce){.kx-bl i{animation:none;left:30%}}`,
  html:'<div class="kx-bl" role="status" aria-label="Loading"><i></i></div>',
  groups:[
   {g:'Color',f:[{l:'Track',v:'--kx-track',t:'color',d:'#1a1a24'},{l:'Fill',v:'--kx-fill',t:'color',d:'#30d158'}]},
   {g:'Size',f:[{l:'Width',v:'--kx-w',t:'range',min:120,max:320,d:220,u:'px'},{l:'Height',v:'--kx-h',t:'range',min:4,max:14,d:6,u:'px'}]},
   {g:'Motion',f:[{l:'Speed',v:'--kx-speed',t:'range',min:.8,max:3,d:1.6,u:'s',step:.1}]}]},
 'spinner-loader':{name:'Spinner',hint:'Pure CSS, always running',desc:'Dual ring spinner with counter rotation.',cat:'Loaders',
  inner:'<i></i><i></i>',
  css:`.kx-sp{--kx-size:54px;--kx-a:#30d158;--kx-b:#0ea5e9;--kx-speed:1.2s;display:inline-block;width:var(--kx-size);height:var(--kx-size);position:relative}
.kx-sp i{position:absolute;inset:0;border-radius:50%;border:3px solid transparent}
.kx-sp i:nth-child(1){border-top-color:var(--kx-a);animation:kx-sp-cw var(--kx-speed) linear infinite}
.kx-sp i:nth-child(2){inset:6px;border-top-color:var(--kx-b);animation:kx-sp-ccw calc(var(--kx-speed)*.75) linear infinite}
@keyframes kx-sp-cw{to{transform:rotate(360deg)}}
@keyframes kx-sp-ccw{to{transform:rotate(-360deg)}}`,
  html:'<div class="kx-sp" role="status" aria-label="Loading"><i></i><i></i></div>',
  groups:[
   {g:'Color',f:[{l:'Ring A',v:'--kx-a',t:'color',d:'#30d158'},{l:'Ring B',v:'--kx-b',t:'color',d:'#0ea5e9'}]},
   {g:'Size',f:[{l:'Size',v:'--kx-size',t:'range',min:32,max:96,d:54,u:'px'}]},
   {g:'Motion',f:[{l:'Speed',v:'--kx-speed',t:'range',min:.6,max:2.5,d:1.2,u:'s',step:.1}]}]},
 'pulse-loader':{name:'Pulse',hint:'Pure CSS, always running',desc:'Three pulsing dots with staggered scale.',cat:'Loaders',
  inner:'<i></i><i></i><i></i>',
  css:`.kx-pl{--kx-size:10px;--kx-gap:.5rem;--kx-color:#30d158;--kx-speed:1.2s;display:inline-flex;align-items:center;gap:var(--kx-gap)}
.kx-pl i{display:block;width:var(--kx-size);height:var(--kx-size);border-radius:50%;background:var(--kx-color);animation:kx-pl-pulse var(--kx-speed) ease-in-out infinite}
.kx-pl i:nth-child(2){animation-delay:.15s}
.kx-pl i:nth-child(3){animation-delay:.3s}
@keyframes kx-pl-pulse{0%,100%{transform:scale(.6);opacity:.35}50%{transform:scale(1.2);opacity:1}}`,
  html:'<div class="kx-pl" role="status" aria-label="Loading"><i></i><i></i><i></i></div>',
  groups:[
   {g:'Color',f:[{l:'Color',v:'--kx-color',t:'color',d:'#30d158'}]},
   {g:'Size',f:[{l:'Size',v:'--kx-size',t:'range',min:6,max:20,d:10,u:'px'},{l:'Gap',v:'--kx-gap',t:'range',min:.2,max:1,d:.5,u:'rem',step:.05}]},
   {g:'Motion',f:[{l:'Speed',v:'--kx-speed',t:'range',min:.6,max:2.5,d:1.2,u:'s',step:.1}]}]},
//  'wave-loader':{name:'Wave Bars',hint:'Pure CSS, always running',desc:'Animated wave of vertical bars.',cat:'Loaders',
//   inner:'<i></i><i></i><i></i><i></i><i></i>',
//   css:`.kx-wl{--kx-w:6px;--kx-h:32px;--kx-gap:.35rem;--kx-color:#30d158;--kx-speed:1.1s;display:inline-flex;align-items:flex-end;gap:var(--kx-gap);height:var(--kx-h)}
// .kx-wl i{display:block;width:var(--kx-w);height:40%;border-radius:4px;background:var(--kx-color);animation:kx-wl-bounce var(--kx-speed) ease-in-out infinite}
// .kx-wl i:nth-child(1){animation-delay:0s}
// .kx-wl i:nth-child(2){animation-delay:.1s}
// .kx-wl i:nth-child(3){animation-delay:.2s}
// .kx-wl i:nth-child(4){animation-delay:.3s}
// .kx-wl i:nth-child(5){animation-delay:.4s}
// @keyframes kx-wl-bounce{0%,100%{height:30%}50%{height:100%}}`,
//   html:'<div class="kx-wl" role="status" aria-label="Loading"><i></i><i></i><i></i><i></i><i></i></div>',
//   groups:[
//    {g:'Color',f:[{l:'Color',v:'--kx-color',t:'color',d:'#30d158'}]},
//    {g:'Size',f:[{l:'Width',v:'--kx-w',t:'range',min:3,max:12,d:6,u:'px'},{l:'Height',v:'--kx-h',t:'range',min:20,max:60,d:32,u:'px'}]},
//    {g:'Motion',f:[{l:'Speed',v:'--kx-speed',t:'range',min:.6,max:2.5,d:1.1,u:'s',step:.1}]}]},
 'orbit-loader':{name:'Orbit',hint:'Pure CSS, always running',desc:'Dots orbiting a central core.',cat:'Loaders',
  inner:'<i></i><i></i><i></i>',
  css:`.kx-orb{--kx-size:56px;--kx-color:#30d158;--kx-speed:1.8s;display:inline-block;width:var(--kx-size);height:var(--kx-size);position:relative}
.kx-orb::after{content:'';position:absolute;inset:40%;border-radius:50%;background:var(--kx-color);box-shadow:0 0 14px color-mix(in srgb,var(--kx-color) 60%,transparent)}
.kx-orb i{position:absolute;top:50%;left:50%;width:8px;height:8px;margin:-4px;border-radius:50%;background:var(--kx-color);transform-origin:0 0;animation:kx-orb-spin var(--kx-speed) linear infinite}
.kx-orb i:nth-child(1){transform:rotate(0deg) translate(var(--kx-size),0) rotate(0deg)}
.kx-orb i:nth-child(2){transform:rotate(120deg) translate(var(--kx-size),0) rotate(-120deg);animation-delay:-.6s}
.kx-orb i:nth-child(3){transform:rotate(240deg) translate(var(--kx-size),0) rotate(-240deg);animation-delay:-1.2s}
@keyframes kx-orb-spin{to{transform:rotate(360deg) translate(var(--kx-size),0) rotate(-360deg)}}`,
  html:'<div class="kx-orb" role="status" aria-label="Loading"><i></i><i></i><i></i></div>',
  groups:[
   {g:'Color',f:[{l:'Color',v:'--kx-color',t:'color',d:'#30d158'}]},
   {g:'Size',f:[{l:'Size',v:'--kx-size',t:'range',min:40,max:96,d:56,u:'px'}]},
   {g:'Motion',f:[{l:'Speed',v:'--kx-speed',t:'range',min:.8,max:3,d:1.8,u:'s',step:.1}]}]},

 'scroll-wheel-carousel':{
    name:"Scroll Wheel",
desc:"Scroll, drag or arrow through a curved wheel of captions with a synced image preview.",
cat:"carousels",

html:`
<section class="kx-carousel kx-carousel--wheel" tabindex="0" aria-roledescription="carousel" aria-label="Carousel">
  <ul class="kx-carousel__track" data-count="10" data-src="https://picsum.photos/400/600?random={i}"></ul>
  <button class="kx-carousel__prev" type="button" aria-label="Previous"></button>
  <button class="kx-carousel__next" type="button" aria-label="Next"></button>
</section>
`,

css:`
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
`,
on:(el)=>{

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

  return () => ac.abort();

},


groups:[
{
g:"Appearance",
f:[
{t:"color",v:"--kx-accent",l:"Accent",d:"#7c6cff"},
{t:"color",v:"--kx-bg",l:"Background",d:"#0b0b0d"},
{t:"color",v:"--kx-text",l:"Text",d:"#ededf0"},
{t:"range",v:"--kx-radius",l:"Radius",d:18,min:0,max:40,step:1,u:"px"},
{t:"range",v:"--kx-height",l:"Height",d:480,min:360,max:720,step:10,u:"px"}
]
},
{
g:"Wheel",
f:[
{t:"range",v:"--kx-curve",l:"Curve",d:260,min:160,max:420,step:10,u:"px"},
{t:"range",v:"--kx-step",l:"Spacing",d:14,min:10,max:22,step:1,u:"deg"},
{t:"range",v:"--kx-tilt",l:"Tilt",d:7,min:0,max:1.5,step:0.1},
{t:"range",v:"--kx-scale",l:"Shrink",d:.07,min:0,max:0.15,step:0.01},
{t:"range",v:"--kx-opacity",l:"Fade",d:.22,min:0.05,max:0.4,step:0.01},
{t:"range",v:"--kx-blur",l:"Blur",d:1.2,min:0,max:4,step:0.2,u:"px"},
{t:"range",v:"--kx-speed",l:"Speed",d:600,min:150,max:1200,step:50,u:"ms"}
]
}
]},

'Curve-Marquee':{name:"Curve Marquee",
desc:"A curved 3D wall of counter-scrolling image columns with pointer parallax and hover focus.",
cat:"carousels",

html:`
<section class="kx-marquee kx-marquee--curve" aria-label="Image marquee">
  <div class="kx-marquee__track" data-columns="7" data-count="21" data-src="https://picsum.photos/400/520?random={i}"></div>
</section>
`,

css:`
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
`,

on:(el)=>{
  const track = el.querySelector(".kx-marquee__track");
  if (!track || track.querySelector(".kx-marquee__col")) return;

  let items = [...track.querySelectorAll(":scope > .kx-marquee__item")];
  if (!items.length) {
    items = Array.from({ length: Number(track.dataset.count) }, (_, i) => {
      const item = document.createElement("figure");
      const img = new Image();
      item.className = "kx-marquee__item";
      img.src = track.dataset.src.replace("{i}", i + 1);
      img.alt = "";
      item.append(img);
      return item;
    });
  }
  if (!items.length) return;

  const columns = Number(track.dataset.columns) || 7;
  const perColumn = Math.max(6, Math.ceil(items.length / columns));
  const pace = [1, 1.25, .9, 1.15, .95, 1.3, 1.05];

  track.replaceChildren(...Array.from({ length: columns }, (_, c) => {
    const col = document.createElement("div");
    const lane = document.createElement("div");
    col.className = "kx-marquee__col";
    lane.className = "kx-marquee__lane";
    col.style.setProperty("--n", c - (columns - 1) / 2);
    col.style.setProperty("--k", pace[c % pace.length]);
    col.style.setProperty("--o", (c * .37) % 1);

    for (let copy = 0; copy < 2; copy++) {
      for (let r = 0; r < perColumn; r++) {
        const item = items[(c + r * columns) % items.length].cloneNode(true);
        if (copy) item.setAttribute("aria-hidden", "true");
        lane.append(item);
      }
    }
    col.append(lane);
    return col;
  }));

  const ac = new AbortController();
  const tilt = (x, y) => {
    el.style.setProperty("--px", x);
    el.style.setProperty("--py", y);
  };

  el.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const box = el.getBoundingClientRect();
    tilt((e.clientX - box.left) / box.width * 2 - 1, (e.clientY - box.top) / box.height * 2 - 1);
  }, { signal: ac.signal });
  el.addEventListener("pointerleave", () => tilt(0, 0), { signal: ac.signal });

  return () => ac.abort();
},

groups:[
{
g:"Appearance",
f:[
{t:"color",v:"--kx-bg",l:"Background",d:"#050506"},
{t:"color",v:"--kx-accent",l:"Accent",d:"#7c6cff"},
{t:"range",v:"--kx-radius",l:"Radius",d:14,min:0,max:40,step:1,u:"px"},
{t:"range",v:"--kx-height",l:"Height",d:560,min:360,max:800,step:10,u:"px"},
{t:"range",v:"--kx-size",l:"Card Width",d:190,min:120,max:280,step:5,u:"px"},
{t:"range",v:"--kx-gap",l:"Gap",d:16,min:4,max:40,step:1,u:"px"},
{t:"range",v:"--kx-opacity",l:"Card Opacity",d:0.65,min:0.2,max:1,step:0.05}
]
},
{
g:"Motion",
f:[
{t:"range",v:"--kx-speed",l:"Loop Duration",d:40,min:10,max:100,step:1,u:"s"},
{t:"range",v:"--kx-curve",l:"Curve",d:9,min:2,max:16,step:1,u:"deg"},
{t:"range",v:"--kx-tilt",l:"Tilt",d:8,min:-20,max:20,step:1,u:"deg"},
{t:"range",v:"--kx-angle",l:"Slant",d:-6,min:-20,max:20,step:1,u:"deg"},
{t:"range",v:"--kx-scale",l:"Hover Scale",d:1.04,min:1,max:1.15,step:0.01}
]}]},

'Fabric-Flow':{name:"Fabric Flow",
desc:"A draggable gallery of pinned cloth images that hang at random angles, swing with scroll speed and ripple on touch.",
cat:"carousels",

html:`
<section class="kx-carousel kx-carousel--fabric" tabindex="0" aria-roledescription="carousel" aria-label="Gallery">
  <ul class="kx-carousel__track" data-count="8" data-widths="600,840,560,920" data-strips="20" data-src="https://picsum.photos/seed/kinex{i}/{w}/800"></ul>
  <div class="kx-carousel__caption" aria-live="polite"><strong></strong><span></span></div>
</section>
`,

css:`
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
`,

on:(el)=>{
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
},

groups:[
{
g:"Appearance",
f:[
{t:"color",v:"--kx-bg",l:"Background",d:"#050506"},
{t:"color",v:"--kx-text",l:"Text",d:"#ededf0"},
{t:"color",v:"--kx-accent",l:"Accent",d:"#7c6cff"},
{t:"range",v:"--kx-height",l:"Height",d:560,min:420,max:800,step:10,u:"px"},
{t:"range",v:"--kx-size",l:"Card Height",d:320,min:180,max:480,step:10,u:"px"},
{t:"range",v:"--kx-gap",l:"Gap",d:28,min:8,max:80,step:2,u:"px"},
{t:"range",v:"--kx-radius",l:"Radius",d:4,min:0,max:32,step:1,u:"px"}
]
},
{
g:"Fabric",
f:[
{t:"range",v:"--kx-hang",l:"Hang Tilt",d:3,min:0,max:8,step:0.5},
{t:"range",v:"--kx-wind",l:"Breeze",d:3,min:0,max:12,step:0.5},
{t:"range",v:"--kx-flow",l:"Drag Ripple",d:1,min:0,max:2.5,step:0.1},
{t:"range",v:"--kx-tension",l:"Tension",d:0.22,min:0.05,max:0.4,step:0.01},
{t:"range",v:"--kx-damping",l:"Damping",d:0.9,min:0.75,max:0.97,step:0.01},
{t:"range",v:"--kx-shade",l:"Fold Shading",d:1,min:0,max:2,step:0.1}
]
}
]},

'Horizon-reel':{name:"Horizon Reel",
desc:"An endless reel of frames that sit flat at the centre, bend toward the viewer and dissolve at the edges.",
cat:"carousels",

html:`
<section class="kx-carousel kx-carousel--horizon" tabindex="0" aria-roledescription="carousel" aria-label="Featured frames">
  <h2 class="kx-carousel__title">Every moment,<em>in motion.</em></h2>
  <ul class="kx-carousel__track" data-count="7" data-src="https://picsum.photos/seed/horizon{i}/900/560"></ul>
  <div class="kx-carousel__stage" aria-hidden="true"></div>
  <p class="kx-carousel__caption">Frames drift in from one edge, settle at the centre and fade away round the other.</p>
</section>
`,

css:`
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
`,

on:(el)=>{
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
},

groups:[
{
g:"Appearance",
f:[
{t:"color",v:"--kx-accent",l:"Accent",d:"#30D158"},
{t:"color",v:"--kx-bg",l:"Background",d:"#0a0a0a"},
{t:"color",v:"--kx-text",l:"Text",d:"#f5f5f7"},
{t:"range",v:"--kx-height",l:"Height",d:640,min:480,max:900,step:10,u:"px"},
{t:"range",v:"--kx-size",l:"Frame Height",d:200,min:120,max:300,step:10,u:"px"},
{t:"range",v:"--kx-gap",l:"Gap",d:14,min:4,max:48,step:2,u:"px"},
{t:"range",v:"--kx-radius",l:"Radius",d:14,min:0,max:32,step:1,u:"px"},
{t:"range",v:"--kx-fade",l:"Edge Dissolve",d:24,min:0,max:40,step:1,u:"%"}
]
},
{
g:"Motion",
f:[
{t:"range",v:"--kx-speed",l:"Speed",d:40,min:0,max:160,step:5},
{t:"range",v:"--kx-bend",l:"Curve",d:45,min:5,max:60,step:1}
]
}
]},
'Card-fan':{name:"Card Fan",
desc:"A looping hand of cards that fans from a shared pivot, parts around the hovered card and riffles on drag.",
cat:"carousels",

html:`
<section class="kx-carousel kx-carousel--fan" tabindex="0" aria-roledescription="carousel" aria-label="Cards">
  <ul class="kx-carousel__track" data-count="10" data-src="https://picsum.photos/seed/fan{i}/480/720"></ul>
  <div class="kx-carousel__controls">
    <button class="kx-carousel__prev" type="button" aria-label="Previous"></button>
    <div class="kx-carousel__dots"></div>
    <button class="kx-carousel__next" type="button" aria-label="Next"></button>
  </div>
</section>
`,

css:`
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
`,

on:(el)=>{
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
},

groups:[
{
g:"Appearance",
f:[
{t:"color",v:"--kx-accent",l:"Accent",d:"#30D158"},
{t:"color",v:"--kx-bg",l:"Background",d:"#0a0a0a"},
{t:"range",v:"--kx-height",l:"Height",d:580,min:440,max:820,step:10,u:"px"},
{t:"range",v:"--kx-size",l:"Card Width",d:240,min:150,max:320,step:5,u:"px"},
{t:"range",v:"--kx-radius",l:"Radius",d:22,min:0,max:40,step:1,u:"px"},
{t:"range",v:"--kx-dim",l:"Side Dimming",d:0.12,min:0,max:0.25,step:0.01}
]
},
{
g:"Fan",
f:[
{t:"range",v:"--kx-angle",l:"Spread",d:8,min:4,max:14,step:0.5,u:"deg"},
{t:"range",v:"--kx-arc",l:"Arc Radius",d:4,min:2,max:7,step:0.25},
{t:"range",v:"--kx-speed",l:"Speed",d:600,min:150,max:1200,step:50,u:"ms"}
]
}
]},
'orbit-index':{name:"Orbit Index",
desc:"Images orbit a hidden pivot while the active frame settles level beside an animated title.",
cat:"carousels",

html:`
<section class="kx-carousel kx-carousel--orbit" tabindex="0" aria-roledescription="carousel" aria-label="Projects">
  <ul class="kx-carousel__track" data-count="10" data-src="https://picsum.photos/seed/orbit{i}/600/380" data-titles="Quiet Form,North Light,Soft Grain,Open Field,Low Tide,Warm Edge,Still Room,Deep Fold,Pale Arc,Night Study" data-caption="Art direction · Studio"></ul>
  <div class="kx-carousel__caption" aria-live="polite">
    <p class="kx-carousel__count"><b></b><span></span></p>
    <h2></h2>
    <p class="kx-carousel__meta"></p>
    <div class="kx-carousel__controls">
      <button class="kx-carousel__prev" type="button" aria-label="Previous"></button>
      <button class="kx-carousel__next" type="button" aria-label="Next"></button>
    </div>
  </div>
</section>
`,

css:`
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
`,

on:(el)=>{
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
},

groups:[
{
g:"Appearance",
f:[
{t:"color",v:"--kx-accent",l:"Accent",d:"#30D158"},
{t:"color",v:"--kx-bg",l:"Background",d:"#0a0a0a"},
{t:"color",v:"--kx-text",l:"Text",d:"#f5f5f7"},
{t:"range",v:"--kx-height",l:"Height",d:620,min:440,max:860,step:10,u:"px"},
{t:"range",v:"--kx-size",l:"Card Width",d:230,min:150,max:340,step:5,u:"px"},
{t:"range",v:"--kx-radius",l:"Radius",d:12,min:0,max:32,step:1,u:"px"},
{t:"range",v:"--kx-dim",l:"Side Dimming",d:0.2,min:0,max:0.3,step:0.01}
]
},
{
g:"Orbit",
f:[
{t:"range",v:"--kx-curve",l:"Orbit Radius",d:520,min:300,max:900,step:10,u:"px"},
{t:"range",v:"--kx-step",l:"Spacing",d:20,min:12,max:32,step:1,u:"deg"},
{t:"range",v:"--kx-speed",l:"Speed",d:700,min:150,max:1400,step:50,u:"ms"}
]}]},
'orbit-ring':{
name:"Orbit Ring",
desc:"A 3D ring of captioned cards that spins with drag, scroll or arrows and settles on the front card.",
cat:"carousels",

html:`
<section class="kx-carousel kx-carousel--ring" tabindex="0" aria-roledescription="carousel" aria-label="Gallery">
  <header class="kx-carousel__header">
    <h2>Field <em>Gallery</em></h2>
    <p>Drag or scroll to rotate</p>
  </header>
<ul class="kx-carousel__track" data-count="8" data-src="https://picsum.photos/seed/ring{i}/600/800" data-titles="Quiet Ridge,North Shore,Cedar Light,Open Plain,Low Tide,Ember Dune,Still Lake,Pale Summit" data-meta="Landscape series" data-credit="KINEX Studio"></ul>
  <div class="kx-carousel__controls">
    <button class="kx-carousel__prev" type="button" aria-label="Previous"></button>
    <span class="kx-carousel__count" aria-live="polite"></span>
    <button class="kx-carousel__next" type="button" aria-label="Next"></button>
  </div>
</section>
`,

css:`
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
`,

on:(el)=>{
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

groups:[
{
g:"Appearance",
f:[
{t:"color",v:"--kx-accent",l:"Accent",d:"#30D158"},
{t:"color",v:"--kx-bg",l:"Background",d:"#0a0a0a"},
{t:"color",v:"--kx-text",l:"Text",d:"#f5f5f7"},
{t:"range",v:"--kx-height",l:"Height",d:680,min:520,max:900,step:10,u:"px"},
{t:"range",v:"--kx-size",l:"Card Width",d:300,min:180,max:380,step:10,u:"px"},
{t:"range",v:"--kx-radius",l:"Radius",d:18,min:0,max:40,step:1,u:"px"}
]
},
{
g:"Ring",
f:[
{t:"range",v:"--kx-gap",l:"Card Spacing",d:36,min:0,max:120,step:4,u:"px"},
{t:"range",v:"--kx-depth",l:"Perspective",d:1600,min:900,max:3000,step:100,u:"px"}
]}]},
'box-carousel':{name:"Box Carousel",
desc:"A rotating box that turns smoothly between images, with autoplay, drag and arrow keys.",
cat:"carousels",

html:`
<section class="kx-carousel kx-carousel--box" tabindex="0" aria-roledescription="carousel" aria-label="Gallery">
  <ul class="kx-carousel__track" data-count="6" data-src="https://picsum.photos/seed/box{i}/800/600"></ul>
  <div class="kx-carousel__controls"><button class="kx-carousel__prev" type="button">Prev</button><button class="kx-carousel__next" type="button">Next</button></div>
</section>
`,

css:`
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
`,

on:(el)=>{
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
},

groups:[
{g:"Appearance",f:[
{t:"color",v:"--kx-accent",l:"Accent",d:"#30D158"},
{t:"color",v:"--kx-bg",l:"Background",d:"#0a0a0a"},
{t:"color",v:"--kx-text",l:"Text",d:"#f5f5f7"},
{t:"range",v:"--kx-height",l:"Height",d:520,min:380,max:800,step:10,u:"px"},
{t:"range",v:"--kx-size",l:"Box Width",d:420,min:220,max:640,step:10,u:"px"},
{t:"range",v:"--kx-radius",l:"Radius",d:6,min:0,max:32,step:1,u:"px"}
]},
{g:"Motion",f:[
{t:"range",v:"--kx-auto",l:"Autoplay Delay (0 = off)",d:4,min:0,max:10,step:0.5},
{t:"range",v:"--kx-speed",l:"Turn Speed",d:0.018,min:0.006,max:0.04,step:0.002},
{t:"range",v:"--kx-depth",l:"Perspective",d:1200,min:600,max:2400,step:100,u:"px"}
]}]},
'morph-gallery':{name:"Morph Gallery",
desc:"A full-frame gallery that dissolves softly between images, with thumbnail navigation and autoplay progress.",
cat:"carousels",

html:`
<section class="kx-carousel kx-carousel--morph" tabindex="0" aria-roledescription="carousel" aria-label="Gallery">
  <ul class="kx-carousel__track" data-count="6" data-src="https://picsum.photos/seed/morph{i}/1600/1000"></ul>
  <button class="kx-carousel__prev" type="button" aria-label="Previous"></button>
  <button class="kx-carousel__next" type="button" aria-label="Next"></button>
  <div class="kx-carousel__dots"></div>
</section>
`,

css:`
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
`,

on:(el)=>{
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
},

groups:[
{g:"Appearance",f:[
{t:"color",v:"--kx-accent",l:"Accent",d:"#30D158"},
{t:"color",v:"--kx-bg",l:"Background",d:"#0a0a0a"},
{t:"range",v:"--kx-height",l:"Height",d:600,min:380,max:900,step:10,u:"px"},
{t:"range",v:"--kx-radius",l:"Radius",d:20,min:0,max:40,step:1,u:"px"}
]},
{g:"Motion",f:[
{t:"range",v:"--kx-speed",l:"Dissolve Duration",d:1200,min:400,max:2400,step:100,u:"ms"},
{t:"range",v:"--kx-blur",l:"Dissolve Blur",d:18,min:0,max:40,step:1,u:"px"},
{t:"range",v:"--kx-scale",l:"Morph Zoom",d:1.1,min:1,max:1.25,step:0.01},
{t:"range",v:"--kx-auto",l:"Autoplay Delay (0 = off)",d:5,min:0,max:12,step:0.5,u:"s"}
]}]},}









