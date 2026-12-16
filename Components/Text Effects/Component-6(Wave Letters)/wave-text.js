const kxWave=el=>{ /* kinex.js runtime: key 'wave-text' */
  let busy=false;const quiet=matchMedia('(prefers-reduced-motion:reduce)').matches;
  el.addEventListener('pointerenter',()=>{
    if(busy||quiet)return;const txt=el.textContent;if(!txt.trim())return;busy=true;
    const cells=[...txt].map((ch,i)=>{const s=document.createElement('span');s.className='kx-wv';s.textContent=ch;s.style.animationDelay=(i*45)+'ms';return s});
    el.textContent='';el.append(...cells);
    setTimeout(()=>{el.textContent=txt;busy=false},cells.length*45+700)
  });
  el.addEventListener('focus',()=>el.dispatchEvent(new PointerEvent('pointerenter')))};
const COMPONENT={
 'wave-text':{name:'Wave Letters',hint:'Hover to send a wave through it',desc:'Each letter springs up and rotates in a fast staggered wave.',cat:'Text Effects',tag:'span',label:'Ripple',inner:'Ripple',
  /* kinex.js: paste the css AND the kinex function below */
  css:`/* kinex.js: paste this css */
.kx-tx-wave{--kx-size:2.4rem;--kx-fg:#f5f5f7;--kx-lift:-.42em;display:inline-block;white-space:pre;font-family:inherit;font-weight:800;font-size:var(--kx-size);line-height:1.2;color:var(--kx-fg);cursor:default;outline:none}
.kx-wv{display:inline-block;animation:kx-wave .62s cubic-bezier(.36,.07,.19,.97) both}
@keyframes kx-wave{0%,100%{transform:none}45%{transform:translateY(var(--kx-lift)) rotate(-7deg)}}
@media(prefers-reduced-motion:reduce){.kx-wv{animation:none}}`,
  html:'<span class="kx-tx-wave" tabindex="0">Ripple</span>',
  /* kinex.js: paste the kxWave() function above into the runtime table under the key "wave-text" */
  on:kxWave,kinex:kxWave,
  groups:[{"g":"Text","f":[{"l":"Text","t":"text","d":"Ripple"}]},{"g":"Color","f":[{"l":"Text","v":"--kx-fg","t":"color","d":"#f5f5f7"}]},{"g":"Shape","f":[{"l":"Text size","v":"--kx-size","t":"range","min":1,"max":5,"d":2.4,"u":"rem","step":0.1}]},{"g":"Motion","f":[{"l":"Lift","v":"--kx-lift","t":"range","min":-0.9,"max":-0.05,"d":-0.42,"u":"em","step":0.01}]}]}
,

 /* ══════════════════════════ NAVIGATION ══════════════════════════ */
}
