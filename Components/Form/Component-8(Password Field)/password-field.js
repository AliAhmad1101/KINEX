const kxVar=(b,k)=>getComputedStyle(b).getPropertyValue(k).trim();
const kxTrack=b=>b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--mx',e.clientX-r.left+'px');b.style.setProperty('--my',e.clientY-r.top+'px')});

const COMPONENT={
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
   {g:'Size',f:[{l:'Width',v:'--kx-w',t:'range',min:200,max:360,d:260,u:'px'}]}]}
}
