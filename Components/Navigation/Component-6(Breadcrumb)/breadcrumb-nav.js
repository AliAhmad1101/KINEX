const kxVar=(b,k)=>getComputedStyle(b).getPropertyValue(k).trim();
const kxTrack=b=>b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--mx',e.clientX-r.left+'px');b.style.setProperty('--my',e.clientY-r.top+'px')});

const COMPONENT={
 'breadcrumb-nav':{name:'Breadcrumb',desc:'Animated breadcrumb with chevron separators.',cat:'Navigation',
  inner:'<a href="#">Home</a>\n  <a href="#">Library</a>\n  <span>Current</span>',
  css:`.kx-bc{--kx-fg:#f5f5f7;--kx-mute:#8a8a94;--kx-accent:#30d158;display:flex;align-items:center;gap:.4rem;font-family:inherit;font-size:.9rem;flex-wrap:wrap}
.kx-bc a{color:var(--kx-mute);text-decoration:none;transition:color .2s;position:relative}
.kx-bc a:hover{color:var(--kx-fg)}
.kx-bc a::after{content:'';position:absolute;left:0;bottom:-2px;height:1px;width:0;background:var(--kx-accent);transition:width .3s}
.kx-bc a:hover::after{width:100%}
.kx-bc span{color:var(--kx-fg);font-weight:600}
.kx-bc i{color:#4a4a56;font-style:normal}`,
  html:'<nav class="kx-bc"><a href="#">Home</a><i>›</i><a href="#">Library</a><i>›</i><span>Current</span></nav>',
  groups:[
   {g:'Nav',f:[{l:'Text',v:'--kx-fg',t:'color',d:'#f5f5f7'},{l:'Muted',v:'--kx-mute',t:'color',d:'#8a8a94'},{l:'Accent',v:'--kx-accent',t:'color',d:'#30d158'}]}]}
}
