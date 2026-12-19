/* KINEX.js component — Arc (id: arc-loader)
   A minimal masked arc that sweeps around with a faint neon bloom.
   Load kinex.js from the CDN and use: <div data-kinex="arc-loader">
   This is the registry entry: css + markup + groups, and on() when the component needs JS. */
const COMPONENT={
 'arc-loader':{name:'Arc',hint:'Pure CSS, always running',desc:'A minimal masked arc that sweeps around with a faint neon bloom.',cat:'Loaders',
  inner:'',
  /* kinex.js: paste the css below; no JS needed */
  css:`/* kinex.js: paste this css */
.kx-arc{--kx-size:54px;--kx-accent:#30d158;--kx-speed:1.05s;display:inline-block;width:var(--kx-size);height:var(--kx-size);border-radius:50%;background:conic-gradient(from 0deg,#0000 0 58%,var(--kx-accent) 96% 100%);-webkit-mask:radial-gradient(farthest-side,#0000 calc(100% - 4px),#000 calc(100% - 3.5px));mask:radial-gradient(farthest-side,#0000 calc(100% - 4px),#000 calc(100% - 3.5px));animation:kx-arc-spin var(--kx-speed) cubic-bezier(.55,.15,.45,.85) infinite;filter:drop-shadow(0 0 6px color-mix(in srgb,var(--kx-accent) 45%,transparent))}
@keyframes kx-arc-spin{to{transform:rotate(360deg)}}`,
  html:'<div class="kx-arc" role="status" aria-label="Loading"></div>',
  groups:[
   {g:'Color',f:[{l:'Accent',v:'--kx-accent',t:'color',d:'#30d158'}]},
   {g:'Size',f:[{l:'Size',v:'--kx-size',t:'range',min:28,max:100,d:54,u:'px'}]},
   {g:'Motion',f:[{l:'Speed',v:'--kx-speed',t:'range',min:.5,max:3,d:1.05,u:'s',step:.05}]}]}
}
