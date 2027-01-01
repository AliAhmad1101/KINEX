const kxVar=(b,k)=>getComputedStyle(b).getPropertyValue(k).trim();
const kxTrack=b=>b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--mx',e.clientX-r.left+'px');b.style.setProperty('--my',e.clientY-r.top+'px')});

const COMPONENT={
 'pulse-loader':{name:'Pulse',hint:'Pure CSS, always running',desc:'Three pulsing dots with staggered scale.',cat:'Loaders',
  inner:'<i></i><i></i><i></i>',
  css:`.kx-pl{--kx-size:10px;--kx-gap:.5rem;--kx-color:#30d158;--kx-speed:1.2s;display:inline-flex;align-items:center;gap:var(--kx-gap)}
.kx-pl i{display:block;width:var(--kx-size);height:var(--kx-size);border-radius:50%;background:var(--kx-color);animation:kx-pl-pulse var(--kx-speed) ease-in-out infinite}
.kx-pl i:nth-child(2){animation-delay:.15s}
.kx-pl i:nth-child(3){animation-delay:.3s}
@keyframes kx-pl-pulse{0%,100%{transform:scale(.6);opacity:.35}50%{transform:scale(1.2);opacity:1}}`,
  html:'<div class="kx-pl" role="status" aria-label="Loading"><i></i><i></i><i></i></div>',
  groups:[
   {g:'Color',f:[{l:'Color',v:'--kx-color',t:'color',d:'#30d158'}]},
   {g:'Size',f:[{l:'Size',v:'--kx-size',t:'range',min:6,max:20,d:10,u:'px'},{l:'Gap',v:'--kx-gap',t:'range',min:.2,max:1,d:.5,u:'rem',step:.05}]},
   {g:'Motion',f:[{l:'Speed',v:'--kx-speed',t:'range',min:.6,max:2.5,d:1.2,u:'s',step:.1}]}]}
}
