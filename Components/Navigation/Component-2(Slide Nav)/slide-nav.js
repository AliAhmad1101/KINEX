/* KINEX.js component — Slide Nav (id: slide-nav)
   A pill nav whose inked indicator glides to whichever link you touch.
   Load kinex.js from the CDN and use: <div data-kinex="slide-nav">
   This is the registry entry: css + markup + groups, and on() when the component needs JS. */
const COMPONENT={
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
   {g:'Shape',f:[{l:'Corners',v:'--kx-radius',t:'range',min:0,max:40,d:40,u:'px'}]}]}
}
