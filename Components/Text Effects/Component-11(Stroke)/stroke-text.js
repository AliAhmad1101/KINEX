const kxVar=(b,k)=>getComputedStyle(b).getPropertyValue(k).trim();
const kxTrack=b=>b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--mx',e.clientX-r.left+'px');b.style.setProperty('--my',e.clientY-r.top+'px')});

const COMPONENT={
 'stroke-text':{name:'Stroke',desc:'Outline stroke text with fill on hover.',cat:'Text Effects',
  inner:'Stroke',
  css:`.kx-tx-stroke{--kx-size:2.6rem;--kx-stroke:#30d158;--kx-fill:#f5f5f7;display:inline-block;font-family:inherit;font-weight:800;font-size:var(--kx-size);line-height:1.15;letter-spacing:-.02em;color:transparent;-webkit-text-stroke:2px var(--kx-stroke);background:linear-gradient(var(--kx-fill),var(--kx-fill)) no-repeat 0 100%/100% 0;-webkit-background-clip:text;background-clip:text;transition:background-size .5s cubic-bezier(.2,.9,.3,1);cursor:default}
.kx-tx-stroke:hover{background-size:100% 100%}
@media(prefers-reduced-motion:reduce){.kx-tx-stroke{transition:none}}`,
  html:'<span class="kx-tx-stroke">Stroke</span>',
  groups:[
   {g:'Text',f:[{l:'Stroke',v:'--kx-stroke',t:'color',d:'#30d158'},{l:'Fill',v:'--kx-fill',t:'color',d:'#f5f5f7'}]},
   {g:'Size',f:[{l:'Size',v:'--kx-size',t:'range',min:1.4,max:4,d:2.6,u:'rem',step:.1}]}]}
}
