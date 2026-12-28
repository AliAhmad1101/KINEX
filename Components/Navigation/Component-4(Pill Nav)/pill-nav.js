const kxVar=(b,k)=>getComputedStyle(b).getPropertyValue(k).trim();
const kxTrack=b=>b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--mx',e.clientX-r.left+'px');b.style.setProperty('--my',e.clientY-r.top+'px')});

const COMPONENT={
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
   {g:'Size',f:[{l:'Radius',v:'--kx-radius',t:'range',min:8,max:40,d:999,u:'px'}]}]}
}
