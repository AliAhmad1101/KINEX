/* KINEX.js component — Skeleton (id: skeleton-loader)
   A content placeholder whose surfaces catch a slow diagonal light sweep.
   Load kinex.js from the CDN and use: <div data-kinex="skeleton-loader">
   This is the registry entry: css + markup + groups, and on() when the component needs JS. */
const COMPONENT={
 'skeleton-loader':{name:'Skeleton',hint:'Pure CSS, always running',desc:'A content placeholder whose surfaces catch a slow diagonal light sweep.',cat:'Loaders',
  inner:'<i class="kx-sk-thumb"></i>\n  <div class="kx-sk-lines"><i></i><i></i><i></i></div>',
  /* kinex.js: paste the css below; no JS needed */
  css:`/* kinex.js: paste this css */
.kx-sk{--kx-bg:#0f0f15;--kx-sh:#1c1c25;--kx-hi:#2a2a37;--kx-radius:16px;--kx-speed:1.5s;display:flex;gap:1rem;box-sizing:border-box;width:100%;max-width:340px;padding:1rem;border-radius:var(--kx-radius);background:var(--kx-bg);border:1px solid #ffffff0f;font-family:inherit}
.kx-sk i{display:block;border-radius:8px;background:linear-gradient(100deg,var(--kx-sh) 28%,var(--kx-hi) 50%,var(--kx-sh) 72%) 0 0/220% 100%;animation:kx-sk-sweep var(--kx-speed) linear infinite}
.kx-sk-thumb{flex:none;width:64px;height:64px;border-radius:14px}
.kx-sk-lines{display:flex;flex:1;flex-direction:column;justify-content:center;gap:.55rem}
.kx-sk-lines i{height:.6rem}
.kx-sk-lines i:nth-child(1){width:60%}
.kx-sk-lines i:nth-child(2){width:100%}
.kx-sk-lines i:nth-child(3){width:76%}
@keyframes kx-sk-sweep{to{background-position:-220% 0}}`,
  html:'<div class="kx-sk" role="status" aria-label="Loading"><i class="kx-sk-thumb"></i><div class="kx-sk-lines"><i></i><i></i><i></i></div></div>',
  groups:[
   {g:'Surface',f:[{l:'Card',v:'--kx-bg',t:'color',d:'#0f0f15'},{l:'Shade',v:'--kx-sh',t:'color',d:'#1c1c25'},{l:'Highlight',v:'--kx-hi',t:'color',d:'#2a2a37'}]},
   {g:'Shape',f:[{l:'Corners',v:'--kx-radius',t:'range',min:0,max:28,d:16,u:'px'}]},
   {g:'Motion',f:[{l:'Speed',v:'--kx-speed',t:'range',min:.6,max:3,d:1.5,u:'s',step:.05}]}]}
}
