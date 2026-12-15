const COMPONENT={
 'print-text':{name:'Offset Print',hint:'Hover to misregister the inks',desc:'Two ink plates that drift apart like a badly aligned print run.',cat:'Text Effects',tag:'span',label:'Misprint',inner:'Misprint',
  /* kinex.js: paste the css below; no JS needed */
  css:`/* kinex.js: paste this css */
.kx-tx-print{--kx-size:2.4rem;--kx-fg:#f5f5f7;--kx-ink-a:#ff2d55;--kx-ink-b:#00d1ff;display:inline-block;font-family:inherit;font-weight:800;font-size:var(--kx-size);line-height:1.15;letter-spacing:-.01em;color:var(--kx-fg);text-shadow:-3px -2px 0 var(--kx-ink-a),3px 2px 0 var(--kx-ink-b);transition:text-shadow .3s cubic-bezier(.2,.9,.3,1);cursor:default;outline:none}
.kx-tx-print:hover,.kx-tx-print:focus-visible{text-shadow:-9px -5px 0 var(--kx-ink-a),9px 5px 0 var(--kx-ink-b)}
@media(prefers-reduced-motion:reduce){.kx-tx-print{transition:none}}`,
  html:'<span class="kx-tx-print" tabindex="0">Misprint</span>',
  groups:[{"g":"Text","f":[{"l":"Text","t":"text","d":"Misprint"}]},{"g":"Color","f":[{"l":"Type","v":"--kx-fg","t":"color","d":"#f5f5f7"},{"l":"Plate A","v":"--kx-ink-a","t":"color","d":"#ff2d55"},{"l":"Plate B","v":"--kx-ink-b","t":"color","d":"#00d1ff"}]},{"g":"Shape","f":[{"l":"Text size","v":"--kx-size","t":"range","min":1,"max":5,"d":2.4,"u":"rem","step":0.1}]}]}
}
