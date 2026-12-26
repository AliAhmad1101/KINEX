const kxVar=(b,k)=>getComputedStyle(b).getPropertyValue(k).trim();
const kxTrack=b=>b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--mx',e.clientX-r.left+'px');b.style.setProperty('--my',e.clientY-r.top+'px')});

const COMPONENT={
 'stack-card':{name:'Stack',desc:'A stack of cards that fans out on hover.',cat:'Cards',
  inner:'<!-- your content -->',
  css:`.kx-stack{--kx-w:260px;--kx-radius:18px;--kx-bg:#1a1a24;--kx-fg:#f5f5f7;position:relative;display:inline-block;vertical-align:top;width:var(--kx-w);aspect-ratio:5/7;font-family:inherit}
.kx-stack .kx-stk{position:absolute;inset:0;border-radius:var(--kx-radius);background:var(--kx-bg);color:var(--kx-fg);border:1px solid #ffffff14;box-shadow:0 12px 30px #00000055;transition:transform .45s cubic-bezier(.2,1.4,.3,1)}
.kx-stack .kx-stk:nth-child(1){transform:rotate(-6deg) translate(-6px,4px)}
.kx-stack .kx-stk:nth-child(2){transform:rotate(-2deg) translate(-2px,2px)}
.kx-stack .kx-stk:nth-child(3){transform:rotate(2deg) translate(2px,0)}
.kx-stack:hover .kx-stk:nth-child(1){transform:rotate(-14deg) translate(-26px,10px)}
.kx-stack:hover .kx-stk:nth-child(2){transform:rotate(-4deg) translate(-8px,4px)}
.kx-stack:hover .kx-stk:nth-child(3){transform:rotate(6deg) translate(8px,-2px) scale(1.02)}`,
  html:'<div class="kx-stack"><div class="kx-stk"></div><div class="kx-stk"></div><div class="kx-stk"></div></div>',
  groups:[
   {g:'Card',f:[{l:'Background',v:'--kx-bg',t:'color',d:'#1a1a24'},{l:'Text',v:'--kx-fg',t:'color',d:'#f5f5f7'}]},
   {g:'Size',f:[{l:'Width',v:'--kx-w',t:'range',min:200,max:400,d:260,u:'px'},{l:'Corners',v:'--kx-radius',t:'range',min:0,max:40,d:18,u:'px'}]}]}
}
