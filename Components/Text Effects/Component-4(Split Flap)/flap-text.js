const kxFlap=el=>{ /* kinex.js runtime: key 'flap-text' */
  let busy=false;const quiet=matchMedia('(prefers-reduced-motion:reduce)').matches;
  el.addEventListener('pointerenter',()=>{
    if(busy||quiet)return;const txt=el.textContent;if(!txt.trim())return;busy=true;
    const cells=[...txt].map(ch=>{const s=document.createElement('span');s.className='kx-flap';s.textContent=ch;return s});
    el.textContent='';el.append(...cells);
    const gap=Math.max(40,Math.min(90,520/cells.length));
    cells.forEach((c,i)=>setTimeout(()=>{c.classList.add('kx-flip');setTimeout(()=>{c.textContent=txt[i];c.classList.remove('kx-flip')},150)},i*gap));
    setTimeout(()=>{el.textContent=txt;busy=false},cells.length*gap+430)
  });
  el.addEventListener('focus',()=>el.dispatchEvent(new PointerEvent('pointerenter')))};
const COMPONENT={
 'flap-text':{name:'Split Flap',hint:'Hover to flip the board',desc:'Departure-board letters flip one after another, then settle.',cat:'Text Effects',tag:'span',label:'Departures',inner:'Departures',
  /* kinex.js: paste the css AND the kinex function below */
  css:`/* kinex.js: paste this css */
.kx-tx-flap{--kx-size:2.1rem;--kx-fg:#f5f5f7;--kx-cell:#ffffff10;display:inline-flex;gap:.08em;white-space:pre;font-family:inherit;font-weight:800;font-size:var(--kx-size);line-height:1;color:var(--kx-fg);perspective:600px;cursor:default;outline:none}
.kx-flap{display:inline-block;padding:.1em .14em;border-radius:5px;background:var(--kx-cell);box-shadow:inset 0 1px 0 #ffffff1a,inset 0 -1px 0 #000000a6;transform-origin:50% 50%;transition:transform .16s ease-in,background .16s}
.kx-flap.kx-flip{transform:rotateX(-88deg);background:#ffffff05}
@media(prefers-reduced-motion:reduce){.kx-flap{transition:none}}`,
  html:'<span class="kx-tx-flap" tabindex="0">Departures</span>',
  /* kinex.js: paste the kxFlap() function above into the runtime table under the key "flap-text" */
  on:kxFlap,kinex:kxFlap,
  groups:[{"g":"Text","f":[{"l":"Text","t":"text","d":"Departures"}]},{"g":"Color","f":[{"l":"Letters","v":"--kx-fg","t":"color","d":"#f5f5f7"},{"l":"Tiles","v":"--kx-cell","t":"color","d":"#ffffff10"}]},{"g":"Shape","f":[{"l":"Text size","v":"--kx-size","t":"range","min":1,"max":4.5,"d":2.1,"u":"rem","step":0.1}]}]}
}
