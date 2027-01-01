const kxVar=(b,k)=>getComputedStyle(b).getPropertyValue(k).trim();
const kxTrack=b=>b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--mx',e.clientX-r.left+'px');b.style.setProperty('--my',e.clientY-r.top+'px')});

const COMPONENT={
 'wave-loader':{name:'Wave Bars',hint:'Pure CSS, always running',desc:'Animated wave of vertical bars.',cat:'Loaders',
  inner:'<i></i><i></i><i></i><i></i><i></i>',
  css:`.kx-wl{--kx-w:6px;--kx-h:32px;--kx-gap:.35rem;--kx-color:#30d158;--kx-speed:1.1s;display:inline-flex;align-items:flex-end;gap:var(--kx-gap);height:var(--kx-h)}
.kx-wl i{display:block;width:var(--kx-w);height:40%;border-radius:4px;background:var(--kx-color);animation:kx-wl-bounce var(--kx-speed) ease-in-out infinite}
.kx-wl i:nth-child(1){animation-delay:0s}
.kx-wl i:nth-child(2){animation-delay:.1s}
.kx-wl i:nth-child(3){animation-delay:.2s}
.kx-wl i:nth-child(4){animation-delay:.3s}
.kx-wl i:nth-child(5){animation-delay:.4s}
@keyframes kx-wl-bounce{0%,100%{height:30%}50%{height:100%}}`,
  html:'<div class="kx-wl" role="status" aria-label="Loading"><i></i><i></i><i></i><i></i><i></i></div>',
  groups:[
   {g:'Color',f:[{l:'Color',v:'--kx-color',t:'color',d:'#30d158'}]},
   {g:'Size',f:[{l:'Width',v:'--kx-w',t:'range',min:3,max:12,d:6,u:'px'},{l:'Height',v:'--kx-h',t:'range',min:20,max:60,d:32,u:'px'}]},
   {g:'Motion',f:[{l:'Speed',v:'--kx-speed',t:'range',min:.6,max:2.5,d:1.1,u:'s',step:.1}]}]}
}
