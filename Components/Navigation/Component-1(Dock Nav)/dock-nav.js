/* KINEX.js component — Dock Nav (id: dock-nav)
   A glass dock whose icons swell and rise toward your pointer, macOS style.
   Load kinex.js from the CDN and use: <div data-kinex="dock-nav">
   This is the registry entry: css + markup + groups, and on() when the component needs JS. */
const kxDockLinks="<a href=\"#\" aria-label=\"Home\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3.5 10.6 12 3.4l8.5 7.2\"/><path d=\"M5.6 9.6V20h12.8V9.6\"/></svg></a>\n  <a href=\"#\" aria-label=\"Search\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m20.5 20.5-4-4\"/></svg></a>\n  <a href=\"#\" aria-label=\"Library\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m12 3 9 5-9 5-9-5 9-5Z\"/><path d=\"m3 13 9 5 9-5\"/><path d=\"m3 17.5 9 5 9-5\"/></svg></a>\n  <a href=\"#\" aria-label=\"Messages\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"3\"/><path d=\"m4 7.5 8 5.5 8-5.5\"/></svg></a>\n  <a href=\"#\" aria-label=\"Settings\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"3.1\"/><path d=\"M12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21M5.8 5.8l1.6 1.6M16.6 16.6l1.6 1.6M18.2 5.8l-1.6 1.6M7.4 16.6l-1.6 1.6\"/></svg></a>";

const COMPONENT={
 'dock-nav':{name:'Dock Nav',hint:'Glide your cursor along the dock',desc:'A glass dock whose icons swell and rise toward your pointer, macOS style.',cat:'Navigation',featured:true,
  inner:kxDockLinks,
  /* kinex.js: paste the css AND the kinex function below */
  css:`/* kinex.js: paste this css */
.kx-dock{--kx-bg:#121218cc;--kx-fg:#f2f2f6;--kx-accent:#30d158;--kx-size:52px;--kx-radius:24px;display:inline-flex;align-items:flex-end;gap:.5rem;padding:.6rem .7rem;border-radius:var(--kx-radius);background:var(--kx-bg);border:1px solid #ffffff1f;box-shadow:0 20px 44px #00000080,inset 0 1px 0 #ffffff26;backdrop-filter:blur(16px) saturate(140%);-webkit-backdrop-filter:blur(16px) saturate(140%);font-family:inherit}
.kx-dock a{--kx-sc:1;--kx-lift:0px;position:relative;display:grid;place-items:center;width:var(--kx-size);height:var(--kx-size);border-radius:calc(var(--kx-size)*.3);color:var(--kx-fg);background:#ffffff0e;border:1px solid #ffffff14;text-decoration:none;transform-origin:50% 100%;transform:translateY(var(--kx-lift)) scale(var(--kx-sc));transition:transform .28s cubic-bezier(.2,1.5,.35,1),background .25s,color .25s,border-color .25s;outline:none}
.kx-dock a svg{width:46%;height:46%;pointer-events:none}
.kx-dock a::after{content:attr(aria-label);position:absolute;bottom:calc(100% + 12px);left:50%;transform:translate(-50%,5px);padding:.34rem .6rem;border-radius:8px;background:#08080b;color:#eaeaef;border:1px solid #ffffff1f;font:600 .68rem/1.2 system-ui,sans-serif;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .2s,transform .2s}
.kx-dock a:hover{background:color-mix(in srgb,var(--kx-accent) 20%,#ffffff0e);border-color:color-mix(in srgb,var(--kx-accent) 40%,transparent);color:var(--kx-accent)}
.kx-dock a:hover::after,.kx-dock a:focus-visible::after{opacity:1;transform:translate(-50%,0)}
.kx-dock a:focus-visible{outline:2px solid var(--kx-accent);outline-offset:2px}
.kx-dock a:active{transform:translateY(var(--kx-lift)) scale(calc(var(--kx-sc)*.94))}
@media(prefers-reduced-motion:reduce){.kx-dock a,.kx-dock a::after{transition:none!important}}`,
  html:'<nav class="kx-dock">'+kxDockLinks+'</nav>',
  /* kinex.js: paste the dock function below into the runtime table under the key "dock-nav" */
  on:d=>{const items=[...d.querySelectorAll('a')];
   const move=e=>items.forEach(it=>{const r=it.getBoundingClientRect(),dist=Math.abs(e.clientX-(r.left+r.width/2)),sc=1+Math.max(0,1-dist/130)*.85;
    it.style.setProperty('--kx-sc',sc.toFixed(3));it.style.setProperty('--kx-lift',(-(sc-1)*22).toFixed(1)+'px')});
   const reset=()=>items.forEach(it=>{it.style.removeProperty('--kx-sc');it.style.removeProperty('--kx-lift')});
   d.addEventListener('pointermove',move);d.addEventListener('pointerleave',reset)},
  groups:[
   {g:'Dock',f:[{l:'Glass',v:'--kx-bg',t:'color',d:'#121218'},{l:'Icon',v:'--kx-fg',t:'color',d:'#f2f2f6'},{l:'Accent',v:'--kx-accent',t:'color',d:'#30d158'}]},
   {g:'Size',f:[{l:'Icon size',v:'--kx-size',t:'range',min:36,max:72,d:52,u:'px'},{l:'Corners',v:'--kx-radius',t:'range',min:0,max:40,d:24,u:'px'}]}]}
}
