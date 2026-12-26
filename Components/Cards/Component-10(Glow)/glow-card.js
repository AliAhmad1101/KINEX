const kxVar=(b,k)=>getComputedStyle(b).getPropertyValue(k).trim();
const kxTrack=b=>b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--mx',e.clientX-r.left+'px');b.style.setProperty('--my',e.clientY-r.top+'px')});

const COMPONENT={
 'glow-card':{name:'Glow',desc:'Card with an animated glowing border.',cat:'Cards',
  inner:'<!-- your content -->',
  css:`.kx-glowc{--kx-w:300px;--kx-radius:20px;--kx-bg:#0a0a12;--kx-fg:#f5f5f7;--kx-glow:#30d158;position:relative;display:inline-block;vertical-align:top;box-sizing:border-box;width:var(--kx-w);aspect-ratio:5/7;padding:1.6rem;border-radius:var(--kx-radius);background:var(--kx-bg);color:var(--kx-fg);font-family:inherit;overflow:hidden;isolation:isolate}
.kx-glowc::before{content:'';position:absolute;inset:-2px;border-radius:calc(var(--kx-radius)+2px);background:conic-gradient(from 0deg,var(--kx-glow),#0000 60%,var(--kx-glow));animation:kx-glowc-spin 4s linear infinite;filter:blur(6px);opacity:.7;z-index:-1}
.kx-glowc::after{content:'';position:absolute;inset:0;border-radius:var(--kx-radius);background:var(--kx-bg);z-index:-1}
.kx-glowc:hover{transform:translateY(-4px)}
@keyframes kx-glowc-spin{to{transform:rotate(360deg)}}
@media(prefers-reduced-motion:reduce){.kx-glowc::before{animation:none}}`,
  html:'<div class="kx-glowc"></div>',
  groups:[
   {g:'Card',f:[{l:'Background',v:'--kx-bg',t:'color',d:'#0a0a12'},{l:'Text',v:'--kx-fg',t:'color',d:'#f5f5f7'},{l:'Glow',v:'--kx-glow',t:'color',d:'#30d158'}]},
   {g:'Size',f:[{l:'Width',v:'--kx-w',t:'range',min:200,max:400,d:300,u:'px'},{l:'Corners',v:'--kx-radius',t:'range',min:0,max:40,d:20,u:'px'}]}]}
}
