const kxVar=(b,k)=>getComputedStyle(b).getPropertyValue(k).trim();
const kxTrack=b=>b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--mx',e.clientX-r.left+'px');b.style.setProperty('--my',e.clientY-r.top+'px')});

const COMPONENT={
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
   {g:'Size',f:[{l:'Size',v:'--kx-size',t:'range',min:40,max:72,d:52,u:'px'}]}]}
}
