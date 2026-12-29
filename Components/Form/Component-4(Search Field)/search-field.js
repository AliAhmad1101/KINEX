const kxVar=(b,k)=>getComputedStyle(b).getPropertyValue(k).trim();
const kxTrack=b=>b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--mx',e.clientX-r.left+'px');b.style.setProperty('--my',e.clientY-r.top+'px')});

const COMPONENT={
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
   {g:'Size',f:[{l:'Width',v:'--kx-w',t:'range',min:160,max:320,d:220,u:'px'},{l:'Radius',v:'--kx-radius',t:'range',min:8,max:40,d:999,u:'px'}]}]}
}
