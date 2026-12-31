const kxVar=(b,k)=>getComputedStyle(b).getPropertyValue(k).trim();
const kxTrack=b=>b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--mx',e.clientX-r.left+'px');b.style.setProperty('--my',e.clientY-r.top+'px')});

const COMPONENT={
 'gradient-text':{name:'Gradient Text',desc:'Animated gradient that flows through the text.',cat:'Text Effects',
  inner:'Gradient',
  css:`.kx-tx-grad{--kx-size:2.4rem;--kx-a:#30d158;--kx-b:#0ea5e9;--kx-c:#a855f7;display:inline-block;font-family:inherit;font-weight:800;font-size:var(--kx-size);line-height:1.15;letter-spacing:-.02em;background:linear-gradient(90deg,var(--kx-a),var(--kx-b),var(--kx-c),var(--kx-a));background-size:300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:kx-grad-flow 6s linear infinite}
@keyframes kx-grad-flow{to{background-position:300% 0}}
@media(prefers-reduced-motion:reduce){.kx-tx-grad{animation:none}}`,
  html:'<span class="kx-tx-grad">Gradient</span>',
  groups:[
   {g:'Text',f:[{l:'Color A',v:'--kx-a',t:'color',d:'#30d158'},{l:'Color B',v:'--kx-b',t:'color',d:'#0ea5e9'},{l:'Color C',v:'--kx-c',t:'color',d:'#a855f7'}]},
   {g:'Size',f:[{l:'Size',v:'--kx-size',t:'range',min:1.2,max:4,d:2.4,u:'rem',step:.1}]}]}
}
