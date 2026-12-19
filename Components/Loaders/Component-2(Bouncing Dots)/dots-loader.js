/* KINEX.js component — Bouncing Dots (id: dots-loader)
   Three dots that hop in sequence with a soft fade.
   Load kinex.js from the CDN and use: <div data-kinex="dots-loader">
   This is the registry entry: css + markup + groups, and on() when the component needs JS. */
const COMPONENT={
 'dots-loader':{name:'Bouncing Dots',hint:'Pure CSS, always running',desc:'Three dots that hop in sequence with a soft fade.',cat:'Loaders',
  inner:'<i></i>\n  <i></i>\n  <i></i>',
  /* kinex.js: paste the css below; no JS needed */
  css:`/* kinex.js: paste this css */
.kx-dots{--kx-size:9px;--kx-gap:.42rem;--kx-accent:#30d158;--kx-speed:1.15s;display:inline-flex;align-items:center;gap:var(--kx-gap)}
.kx-dots i{display:block;width:var(--kx-size);height:var(--kx-size);border-radius:50%;background:var(--kx-accent);animation:kx-dots-b var(--kx-speed) ease-in-out infinite}
.kx-dots i:nth-child(2){animation-delay:.14s}
.kx-dots i:nth-child(3){animation-delay:.28s}
@keyframes kx-dots-b{0%,100%{transform:translateY(0) scale(.84);opacity:.45}42%{transform:translateY(-.5rem) scale(1);opacity:1}}`,
  html:'<div class="kx-dots" role="status" aria-label="Loading"><i></i><i></i><i></i></div>',
  groups:[
   {g:'Color',f:[{l:'Accent',v:'--kx-accent',t:'color',d:'#30d158'}]},
   {g:'Size',f:[{l:'Dot',v:'--kx-size',t:'range',min:4,max:18,d:9,u:'px'},{l:'Gap',v:'--kx-gap',t:'range',min:.1,max:1,d:.42,u:'rem',step:.02}]},
   {g:'Motion',f:[{l:'Speed',v:'--kx-speed',t:'range',min:.5,max:2.5,d:1.15,u:'s',step:.05}]}]}
}
