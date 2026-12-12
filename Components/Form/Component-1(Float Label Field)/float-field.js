/* KINEX.js component — Float Label Field (id: float-field)
   A quiet input whose label lifts into a micro caption as you focus.
   Load kinex.js from the CDN and use: <div data-kinex="float-field">
   This is the registry entry: css + markup + groups, and on() when the component needs JS. */
const COMPONENT={
 'float-field':{name:'Float Label Field',hint:'Click the field and type',desc:'A quiet input whose label lifts into a micro caption as you focus.',cat:'Forms',featured:true,
  inner:'<input type="email" placeholder=" " autocomplete="email">\n  <span>Email address</span>',
  /* kinex.js: paste this css below; no JS needed */
  css:`/* kinex.js: paste this css */
.kx-field{--kx-bg:#0e0e13;--kx-fg:#f2f2f6;--kx-line:#2a2a34;--kx-accent:#30d158;--kx-radius:12px;position:relative;display:block;box-sizing:border-box;width:100%;max-width:330px;font-family:inherit}
.kx-field input{box-sizing:border-box;width:100%;padding:1.42rem 1rem .62rem;border-radius:var(--kx-radius);border:1px solid var(--kx-line);background:var(--kx-bg);color:var(--kx-fg);font-family:inherit;font-size:.95rem;font-weight:500;line-height:1.3;outline:none;transition:border-color .25s,box-shadow .25s}
.kx-field input::placeholder{color:transparent}
.kx-field span{position:absolute;left:1rem;top:50%;transform:translateY(-50%);color:#8b8b96;font-family:inherit;font-size:.92rem;pointer-events:none;transform-origin:left center;transition:top .22s cubic-bezier(.2,.9,.3,1),transform .22s cubic-bezier(.2,.9,.3,1),font-size .22s,color .22s,letter-spacing .22s}
.kx-field input:focus+span,.kx-field input:not(:placeholder-shown)+span{top:.6rem;transform:translateY(0);font-size:.66rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--kx-accent)}
.kx-field input:focus{border-color:color-mix(in srgb,var(--kx-accent) 65%,transparent);box-shadow:0 0 0 4px color-mix(in srgb,var(--kx-accent) 14%,transparent)}
.kx-field::after{content:'';position:absolute;left:1rem;right:1rem;bottom:0;height:1px;transform:scaleX(0);transform-origin:left;background:linear-gradient(90deg,var(--kx-accent),transparent);transition:transform .5s cubic-bezier(.2,.9,.3,1)}
.kx-field:focus-within::after{transform:scaleX(1)}
@media(prefers-reduced-motion:reduce){.kx-field *,.kx-field::after{transition:none!important}}`,
  html:'<label class="kx-field"><input type="email" placeholder=" " autocomplete="email"><span>Email address</span></label>',
  on:f=>{const input=f.querySelector('input');if(input)f.addEventListener('click',e=>{if(e.target!==input)input.focus()})},
  groups:[
   {g:'Field',f:[{l:'Background',v:'--kx-bg',t:'color',d:'#0e0e13'},{l:'Text',v:'--kx-fg',t:'color',d:'#f2f2f6'},{l:'Border',v:'--kx-line',t:'color',d:'#2a2a34'},{l:'Accent',v:'--kx-accent',t:'color',d:'#30d158'}]},
   {g:'Shape',f:[{l:'Corners',v:'--kx-radius',t:'range',min:0,max:28,d:12,u:'px'}]}]}
}
