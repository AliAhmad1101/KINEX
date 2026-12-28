const kxVar=(b,k)=>getComputedStyle(b).getPropertyValue(k).trim();
const kxTrack=b=>b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--mx',e.clientX-r.left+'px');b.style.setProperty('--my',e.clientY-r.top+'px')});

const COMPONENT={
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
   {g:'Nav',f:[{l:'Background',v:'--kx-bg',t:'color',d:'#0f0f14'},{l:'Text',v:'--kx-fg',t:'color',d:'#f5f5f7'},{l:'Accent',v:'--kx-accent',t:'color',d:'#30d158'}]}]}
}
