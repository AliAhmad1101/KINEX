const kxScramble=el=>{ /* kinex.js runtime: key 'scramble-text' */
  const glyphs='!<>-_\\/[]{}=+*^?#$%&@';let busy=false;const quiet=matchMedia('(prefers-reduced-motion:reduce)').matches;
  el.addEventListener('pointerenter',()=>{
    if(busy||quiet)return;const txt=el.textContent;if(!txt.trim())return;busy=true;
    const n=txt.length,ms=Math.min(900,260+n*30),t0=performance.now();
    const step=now=>{const p=Math.min(1,(now-t0)/ms),lock=Math.floor(p*n*1.7);
      el.textContent=[...txt].map((ch,i)=>ch===' '?' ':(i<lock?ch:glyphs[Math.random()*glyphs.length|0])).join('');
      if(p<1)requestAnimationFrame(step);else{el.textContent=txt;busy=false}};
    requestAnimationFrame(step)
  });
  el.addEventListener('focus',()=>el.dispatchEvent(new PointerEvent('pointerenter')))};
const COMPONENT={
 'scramble-text':{name:'Scramble',hint:'Hover to decode it',desc:'Letters shuffle through noise and lock in from left to right.',cat:'Text Effects',featured:true,tag:'span',label:'DECRYPTING',inner:'DECRYPTING',
  /* kinex.js: paste the css AND the kinex function below */
  css:`/* kinex.js: paste this css */
.kx-tx-scramble{--kx-size:1.7rem;--kx-fg:#30d158;--kx-cursor:#30d158;display:inline-block;white-space:pre;font-family:ui-monospace,SFMono-Regular,Consolas,monospace;font-weight:700;font-size:var(--kx-size);line-height:1.3;letter-spacing:.06em;color:var(--kx-fg);cursor:default;outline:none}
.kx-tx-scramble::after{content:'';display:inline-block;width:.5em;height:1em;margin-left:.14em;vertical-align:-.14em;background:var(--kx-cursor);animation:kx-caret 1.05s steps(1) infinite}
@keyframes kx-caret{50%{opacity:0}}`,
  html:'<span class="kx-tx-scramble" tabindex="0">DECRYPTING</span>',
  /* kinex.js: paste the kxScramble() function above into the runtime table under the key "scramble-text" */
  on:kxScramble,kinex:kxScramble,
  groups:[{"g":"Text","f":[{"l":"Text","t":"text","d":"DECRYPTING"}]},{"g":"Color","f":[{"l":"Text","v":"--kx-fg","t":"color","d":"#30d158"},{"l":"Cursor","v":"--kx-cursor","t":"color","d":"#30d158"}]},{"g":"Shape","f":[{"l":"Text size","v":"--kx-size","t":"range","min":1,"max":3.5,"d":1.7,"u":"rem","step":0.1}]}]}
}
