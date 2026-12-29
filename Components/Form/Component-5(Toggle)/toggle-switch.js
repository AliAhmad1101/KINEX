const kxVar=(b,k)=>getComputedStyle(b).getPropertyValue(k).trim();
const kxTrack=b=>b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--mx',e.clientX-r.left+'px');b.style.setProperty('--my',e.clientY-r.top+'px')});

const COMPONENT={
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
   {g:'Toggle',f:[{l:'Background',v:'--kx-bg',t:'color',d:'#1a1a24'},{l:'On color',v:'--kx-on',t:'color',d:'#30d158'},{l:'Knob',v:'--kx-knob',t:'color',d:'#f5f5f7'}]}]}
}
