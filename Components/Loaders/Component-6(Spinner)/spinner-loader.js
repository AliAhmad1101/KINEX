const kxVar=(b,k)=>getComputedStyle(b).getPropertyValue(k).trim();
const kxTrack=b=>b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--mx',e.clientX-r.left+'px');b.style.setProperty('--my',e.clientY-r.top+'px')});

const COMPONENT={
 'spinner-loader':{name:'Spinner',hint:'Pure CSS, always running',desc:'Dual ring spinner with counter rotation.',cat:'Loaders',
  inner:'<i></i><i></i>',
  css:`.kx-sp{--kx-size:54px;--kx-a:#30d158;--kx-b:#0ea5e9;--kx-speed:1.2s;display:inline-block;width:var(--kx-size);height:var(--kx-size);position:relative}
.kx-sp i{position:absolute;inset:0;border-radius:50%;border:3px solid transparent}
.kx-sp i:nth-child(1){border-top-color:var(--kx-a);animation:kx-sp-cw var(--kx-speed) linear infinite}
.kx-sp i:nth-child(2){inset:6px;border-top-color:var(--kx-b);animation:kx-sp-ccw calc(var(--kx-speed)*.75) linear infinite}
@keyframes kx-sp-cw{to{transform:rotate(360deg)}}
@keyframes kx-sp-ccw{to{transform:rotate(-360deg)}}`,
  html:'<div class="kx-sp" role="status" aria-label="Loading"><i></i><i></i></div>',
  groups:[
   {g:'Color',f:[{l:'Ring A',v:'--kx-a',t:'color',d:'#30d158'},{l:'Ring B',v:'--kx-b',t:'color',d:'#0ea5e9'}]},
   {g:'Size',f:[{l:'Size',v:'--kx-size',t:'range',min:32,max:96,d:54,u:'px'}]},
   {g:'Motion',f:[{l:'Speed',v:'--kx-speed',t:'range',min:.6,max:2.5,d:1.2,u:'s',step:.1}]}]}
}
