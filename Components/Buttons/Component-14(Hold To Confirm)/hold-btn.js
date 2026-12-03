const kxBtn=`.kx-b{--kx-fg:#fff;--kx-radius:999px;--kx-size:1rem;display:inline-flex;align-items:center;justify-content:center;gap:.5rem;position:relative;overflow:hidden;isolation:isolate;padding:.85em 2em;border:0;border-radius:var(--kx-radius);color:var(--kx-fg);font-family:inherit;font-weight:700;font-size:var(--kx-size);line-height:1.2;white-space:nowrap;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .25s cubic-bezier(.2,.9,.3,1),box-shadow .3s,filter .3s}
.kx-b:focus-visible{outline:3px solid currentColor;outline-offset:3px}
.kx-b:disabled{opacity:.5;cursor:not-allowed}
@media(prefers-reduced-motion:reduce){.kx-b,.kx-b *{animation:none!important;transition-duration:.01s!important}}
`;
const kxHold=b=>{ /* kinex.js runtime: key 'hold-btn' */
  let timer,back;
  const stop=()=>{clearTimeout(timer);clearTimeout(back)};
  const reset=()=>{b.classList.remove('kx-holding','kx-held');if(b.dataset.kxLabel){b.textContent=b.dataset.kxLabel;delete b.dataset.kxLabel}};
  const start=e=>{
    if(b.disabled||b.classList.contains('kx-held'))return;
    if(e.type==='keydown'&&e.key!==' '&&e.key!=='Enter')return;
    stop();b.classList.remove('kx-held');
    if(!b.dataset.kxLabel)b.dataset.kxLabel=b.textContent;
    b.classList.add('kx-holding');
    timer=setTimeout(()=>{b.classList.remove('kx-holding');b.classList.add('kx-held');b.textContent=b.dataset.done||'Confirmed';back=setTimeout(reset,1400)},(parseFloat(kxVar(b,'--kx-time'))||1.2)*1000)};
  const end=()=>{clearTimeout(timer);if(!b.classList.contains('kx-held'))b.classList.remove('kx-holding')};
  b.addEventListener('pointerdown',start);b.addEventListener('pointerup',end);b.addEventListener('pointerleave',end);b.addEventListener('pointercancel',end);
  b.addEventListener('keydown',start);b.addEventListener('keyup',e=>{(e.key===' '||e.key==='Enter')&&end()});
  b.addEventListener('contextmenu',e=>e.preventDefault())};
const COMPONENT={
 'hold-btn':{name:'Hold To Confirm',desc:'Only fires once you have held it, with a fill that tracks your press.',cat:'Buttons',tag:'button',label:'Hold to delete',inner:'Hold to delete',hint:'Press and hold it',
  /* kinex.js: paste the css AND the kinex function below */
  css:kxBtn+`/* kinex.js: paste this css */
.kx-b-hold{--kx-bg:#1f2937;--kx-fill:#22c55e;--kx-time:1.2s;--kx-radius:999px;background:var(--kx-bg);touch-action:none;user-select:none;-webkit-user-select:none;transition:color .25s,box-shadow .3s}
.kx-b-hold::before{content:'';position:absolute;inset:0;z-index:-1;background:var(--kx-fill);transform:scaleX(0);transform-origin:left;transition:transform .16s ease-out}
.kx-b-hold.kx-holding::before{transform:scaleX(1);transition:transform var(--kx-time) linear}
.kx-b-hold.kx-held::before{transform:scaleX(1);transition:none}
.kx-b-hold.kx-held{color:#04120a;box-shadow:0 0 0 3px color-mix(in srgb,var(--kx-fill) 40%,transparent)}
.kx-b-hold:hover{filter:brightness(1.08)}`,
  html:'<button class="kx-b kx-b-hold">Hold to delete</button>',
  /* kinex.js: paste the kxHold() function above into the runtime table under the key "hold-btn" */
  on:kxHold,kinex:kxHold,
  groups:[{"g":"Label","f":[{"l":"Text","t":"text","d":"Hold to delete"}]},{"g":"Color","f":[{"l":"Background","v":"--kx-bg","t":"color","d":"#1f2937"},{"l":"Fill","v":"--kx-fill","t":"color","d":"#22c55e"},{"l":"Text","v":"--kx-fg","t":"color","d":"#ffffff"}]},{"g":"Shape","f":[{"l":"Radius","v":"--kx-radius","t":"range","min":0,"max":40,"d":40,"u":"px","step":1},{"l":"Text size","v":"--kx-size","t":"range","min":0.8,"max":1.6,"d":1,"u":"rem","step":0.05}]},{"g":"Motion","f":[{"l":"Hold time","v":"--kx-time","t":"range","min":0.4,"max":3,"d":1.2,"u":"s","step":0.1}]}]}
}
