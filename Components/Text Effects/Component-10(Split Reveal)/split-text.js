const kxVar=(b,k)=>getComputedStyle(b).getPropertyValue(k).trim();
const kxTrack=b=>b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--mx',e.clientX-r.left+'px');b.style.setProperty('--my',e.clientY-r.top+'px')});

const COMPONENT={
 'split-text':{name:'Split Reveal',desc:'Text splits and reveals from the center.',cat:'Text Effects',
  inner:'Split',
  css:`.kx-tx-split{--kx-size:2.4rem;--kx-fg:#f5f5f7;--kx-accent:#30d158;display:inline-block;font-family:inherit;font-weight:800;font-size:var(--kx-size);line-height:1.15;letter-spacing:-.02em;color:var(--kx-fg);position:relative;overflow:hidden}
.kx-tx-split::before,.kx-tx-split::after{content:attr(data-text);position:absolute;inset:0;color:var(--kx-accent);clip-path:inset(0 50% 0 0);transition:transform .6s cubic-bezier(.2,.9,.3,1),clip-path .6s}
.kx-tx-split::after{clip-path:inset(0 0 0 50%)}
.kx-tx-split:hover::before{transform:translateX(-8px)}
.kx-tx-split:hover::after{transform:translateX(8px)}`,
  html:'<span class="kx-tx-split" data-text="Split">Split</span>',
  on:el=>{el.dataset.text=el.textContent},
  groups:[
   {g:'Text',f:[{l:'Color',v:'--kx-fg',t:'color',d:'#f5f5f7'},{l:'Accent',v:'--kx-accent',t:'color',d:'#30d158'}]},
   {g:'Size',f:[{l:'Size',v:'--kx-size',t:'range',min:1.2,max:4,d:2.4,u:'rem',step:.1}]}]}
}
