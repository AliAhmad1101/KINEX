/* KINEX.js component — Morph Check (id: morph-check)
   A checkbox that fills, springs and draws its tick with a single stroke.
   Load kinex.js from the CDN and use: <div data-kinex="morph-check">
   This is the registry entry: css + markup + groups, and on() when the component needs JS. */
const kxCheckInner="<input type=\"checkbox\" checked>\n  <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"1.6\" y=\"1.6\" width=\"20.8\" height=\"20.8\" rx=\"6.4\"/><path d=\"M6.6 12.5 10.2 16 17.6 8.2\"/></svg>\n  <span>Remember this device</span>";

const COMPONENT={
 'morph-check':{name:'Morph Check',hint:'Click the box',desc:'A checkbox that fills, springs and draws its tick with a single stroke.',cat:'Forms',
  inner:kxCheckInner,
  /* kinex.js: paste the css below; no JS needed for the visual */
  css:`/* kinex.js: paste this css */
.kx-check{--kx-fg:#e9e9ee;--kx-accent:#30d158;--kx-size:20px;display:inline-flex;align-items:center;gap:.7rem;font-family:inherit;font-size:.92rem;font-weight:500;line-height:1.4;color:var(--kx-fg);cursor:pointer;user-select:none;-webkit-user-select:none;outline:none}
.kx-check input{position:absolute;opacity:0;width:0;height:0}
.kx-check svg{flex:none;display:block;width:var(--kx-size);height:var(--kx-size);overflow:visible;transition:transform .3s cubic-bezier(.2,1.7,.35,1)}
.kx-check svg rect{fill:#ffffff08;stroke:#4a4a56;stroke-width:1.6;transition:fill .3s cubic-bezier(.2,.9,.3,1),stroke .3s}
.kx-check svg path{fill:none;stroke:#04120a;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:20;stroke-dashoffset:20;transition:stroke-dashoffset .35s cubic-bezier(.6,0,.2,1) .05s}
.kx-check input:checked+svg rect{fill:var(--kx-accent);stroke:var(--kx-accent)}
.kx-check input:checked+svg path{stroke-dashoffset:0}
.kx-check:hover svg rect{stroke:color-mix(in srgb,var(--kx-accent) 70%,#4a4a56)}
.kx-check:active svg{transform:scale(.88)}
.kx-check input:focus-visible+svg{outline:2px solid color-mix(in srgb,var(--kx-accent) 70%,transparent);outline-offset:3px;border-radius:7px}
.kx-check input:focus-visible~span{color:var(--kx-accent)}
@media(prefers-reduced-motion:reduce){.kx-check svg,.kx-check svg rect,.kx-check svg path{transition:none!important}}`,
  html:'<label class="kx-check">'+kxCheckInner+'</label>',
  on:c=>{const box=c.querySelector('input');if(!box)return;
   c.addEventListener('click',e=>{if(e.target!==box){e.preventDefault();box.checked=!box.checked;box.dispatchEvent(new Event('change',{bubbles:true}))}})},
  groups:[
   {g:'Check',f:[{l:'Text',v:'--kx-fg',t:'color',d:'#e9e9ee'},{l:'Accent',v:'--kx-accent',t:'color',d:'#30d158'}]},
   {g:'Shape',f:[{l:'Box size',v:'--kx-size',t:'range',min:14,max:32,d:20,u:'px'}]}]}
}
