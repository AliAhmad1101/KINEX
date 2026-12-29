const kxVar=(b,k)=>getComputedStyle(b).getPropertyValue(k).trim();
const kxTrack=b=>b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--mx',e.clientX-r.left+'px');b.style.setProperty('--my',e.clientY-r.top+'px')});

const COMPONENT={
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
   {g:'Size',f:[{l:'Width',v:'--kx-w',t:'range',min:160,max:360,d:240,u:'px'}]}]}
}
