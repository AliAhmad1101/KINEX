const kxVar=(b,k)=>getComputedStyle(b).getPropertyValue(k).trim();
const kxTrack=b=>b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--mx',e.clientX-r.left+'px');b.style.setProperty('--my',e.clientY-r.top+'px')});

const COMPONENT={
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
   {g:'Motion',f:[{l:'Speed',v:'--kx-speed',t:'range',min:.8,max:3,d:1.6,u:'s',step:.1}]}]}
}
