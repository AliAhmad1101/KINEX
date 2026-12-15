const COMPONENT={
 'press-text':{name:'Letterpress',hint:'Hover to raise the type',desc:'Type pressed into the page that lifts off it when you hover.',cat:'Text Effects',tag:'span',label:'Deep press',inner:'Deep press',
  /* kinex.js: paste the css below; no JS needed */
  css:`/* kinex.js: paste this css */
.kx-tx-press{--kx-size:2.4rem;--kx-fg:#87878f;--kx-hi:#ffffff26;--kx-lo:#000000b3;display:inline-block;font-family:inherit;font-weight:800;font-size:var(--kx-size);line-height:1.15;letter-spacing:.03em;color:var(--kx-fg);text-shadow:0 1px 0 var(--kx-hi),0 -1px 1px var(--kx-lo),0 0 0 #0000;transition:color .35s,text-shadow .35s}
.kx-tx-press:hover,.kx-tx-press:focus-visible{color:#f5f5f7;text-shadow:0 1px 0 #ffffff66,0 6px 14px #000c,0 -1px 0 #000000d9}
@media(prefers-reduced-motion:reduce){.kx-tx-press{transition:none}}`,
  html:'<span class="kx-tx-press" tabindex="0">Deep press</span>',
  groups:[{"g":"Text","f":[{"l":"Text","t":"text","d":"Deep press"}]},{"g":"Color","f":[{"l":"Engraved","v":"--kx-fg","t":"color","d":"#87878f"},{"l":"Highlight","v":"--kx-hi","t":"color","d":"#ffffff26"},{"l":"Shadow","v":"--kx-lo","t":"color","d":"#000000b3"}]},{"g":"Shape","f":[{"l":"Text size","v":"--kx-size","t":"range","min":1,"max":5,"d":2.4,"u":"rem","step":0.1}]}]}
}
