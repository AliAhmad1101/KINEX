const kxVar=(b,k)=>getComputedStyle(b).getPropertyValue(k).trim();
const kxTrack=b=>b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--mx',e.clientX-r.left+'px');b.style.setProperty('--my',e.clientY-r.top+'px')});

const COMPONENT={
 'typewriter-text':{name:'Typewriter',desc:'Types out text character by character.',cat:'Text Effects',
  inner:'Typing...',
  css:`.kx-tx-type{--kx-size:1.7rem;--kx-fg:#30d158;--kx-cursor:#30d158;display:inline-block;white-space:pre;font-family:ui-monospace,SFMono-Regular,Consolas,monospace;font-weight:700;font-size:var(--kx-size);line-height:1.3;letter-spacing:.06em;color:var(--kx-fg)}
.kx-tx-type::after{content:'';display:inline-block;width:.5em;height:1em;margin-left:.14em;vertical-align:-.14em;background:var(--kx-cursor);animation:kx-caret 1.05s steps(1) infinite}
@keyframes kx-caret{50%{opacity:0}}`,
  html:'<span class="kx-tx-type">Typing...</span>',
  on:el=>{const txt=el.textContent;let i=0;el.textContent='';const step=()=>{if(i<=txt.length){el.textContent=txt.slice(0,i)+'\u2588'.replace('\u2588','');i++;setTimeout(step,90)}else{el.textContent=txt}};step()},
  groups:[
   {g:'Text',f:[{l:'Color',v:'--kx-fg',t:'color',d:'#30d158'},{l:'Cursor',v:'--kx-cursor',t:'color',d:'#30d158'}]},
   {g:'Size',f:[{l:'Size',v:'--kx-size',t:'range',min:1.2,max:3,d:1.7,u:'rem',step:.1}]}]}
}
