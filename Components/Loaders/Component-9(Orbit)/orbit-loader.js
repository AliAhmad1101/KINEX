const kxVar=(b,k)=>getComputedStyle(b).getPropertyValue(k).trim();
const kxTrack=b=>b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--mx',e.clientX-r.left+'px');b.style.setProperty('--my',e.clientY-r.top+'px')});

const COMPONENT={
 'orbit-loader':{name:'Orbit',hint:'Pure CSS, always running',desc:'Dots orbiting a central core.',cat:'Loaders',
  inner:'<i></i><i></i><i></i>',
  css:`.kx-orb{--kx-size:56px;--kx-color:#30d158;--kx-speed:1.8s;display:inline-block;width:var(--kx-size);height:var(--kx-size);position:relative}
.kx-orb::after{content:'';position:absolute;inset:40%;border-radius:50%;background:var(--kx-color);box-shadow:0 0 14px color-mix(in srgb,var(--kx-color) 60%,transparent)}
.kx-orb i{position:absolute;top:50%;left:50%;width:8px;height:8px;margin:-4px;border-radius:50%;background:var(--kx-color);transform-origin:0 0;animation:kx-orb-spin var(--kx-speed) linear infinite}
.kx-orb i:nth-child(1){transform:rotate(0deg) translate(var(--kx-size),0) rotate(0deg)}
.kx-orb i:nth-child(2){transform:rotate(120deg) translate(var(--kx-size),0) rotate(-120deg);animation-delay:-.6s}
.kx-orb i:nth-child(3){transform:rotate(240deg) translate(var(--kx-size),0) rotate(-240deg);animation-delay:-1.2s}
@keyframes kx-orb-spin{to{transform:rotate(360deg) translate(var(--kx-size),0) rotate(-360deg)}}`,
  html:'<div class="kx-orb" role="status" aria-label="Loading"><i></i><i></i><i></i></div>',
  groups:[
   {g:'Color',f:[{l:'Color',v:'--kx-color',t:'color',d:'#30d158'}]},
   {g:'Size',f:[{l:'Size',v:'--kx-size',t:'range',min:40,max:96,d:56,u:'px'}]},
   {g:'Motion',f:[{l:'Speed',v:'--kx-speed',t:'range',min:.8,max:3,d:1.8,u:'s',step:.1}]}]}
}
