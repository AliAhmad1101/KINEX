const kxVar=(b,k)=>getComputedStyle(b).getPropertyValue(k).trim();
const kxTrack=b=>b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--mx',e.clientX-r.left+'px');b.style.setProperty('--my',e.clientY-r.top+'px')});

const COMPONENT={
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
   {g:'Nav',f:[{l:'Background',v:'--kx-bg',t:'color',d:'#0b0b12'},{l:'Text',v:'--kx-fg',t:'color',d:'#8a8a94'},{l:'Active',v:'--kx-on',t:'color',d:'#30d158'}]}]}
}
