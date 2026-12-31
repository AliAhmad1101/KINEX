const kxVar=(b,k)=>getComputedStyle(b).getPropertyValue(k).trim();
const kxTrack=b=>b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--mx',e.clientX-r.left+'px');b.style.setProperty('--my',e.clientY-r.top+'px')});

const COMPONENT={
 'blur-text':{name:'Blur In',desc:'Text fades in from a blurred state.',cat:'Text Effects',
  inner:'Blur in',
  css:`.kx-tx-blur{--kx-size:2.4rem;--kx-fg:#f5f5f7;display:inline-block;font-family:inherit;font-weight:800;font-size:var(--kx-size);line-height:1.15;letter-spacing:-.02em;color:var(--kx-fg);opacity:0;filter:blur(12px);animation:kx-blur-in .9s cubic-bezier(.2,.9,.3,1) forwards}
@keyframes kx-blur-in{to{opacity:1;filter:blur(0)}}
@media(prefers-reduced-motion:reduce){.kx-tx-blur{opacity:1;filter:none;animation:none}}`,
  html:'<span class="kx-tx-blur">Blur in</span>',
  groups:[
   {g:'Text',f:[{l:'Color',v:'--kx-fg',t:'color',d:'#f5f5f7'}]},
   {g:'Size',f:[{l:'Size',v:'--kx-size',t:'range',min:1.2,max:4,d:2.4,u:'rem',step:.1}]}]}
}
