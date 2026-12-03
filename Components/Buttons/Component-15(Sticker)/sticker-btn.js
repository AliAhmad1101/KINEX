const kxBtn=`.kx-b{--kx-fg:#fff;--kx-radius:999px;--kx-size:1rem;display:inline-flex;align-items:center;justify-content:center;gap:.5rem;position:relative;overflow:hidden;isolation:isolate;padding:.85em 2em;border:0;border-radius:var(--kx-radius);color:var(--kx-fg);font-family:inherit;font-weight:700;font-size:var(--kx-size);line-height:1.2;white-space:nowrap;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .25s cubic-bezier(.2,.9,.3,1),box-shadow .3s,filter .3s}
.kx-b:focus-visible{outline:3px solid currentColor;outline-offset:3px}
.kx-b:disabled{opacity:.5;cursor:not-allowed}
@media(prefers-reduced-motion:reduce){.kx-b,.kx-b *{animation:none!important;transition-duration:.01s!important}}
`;
const COMPONENT={
 'sticker-btn':{name:'Sticker',desc:'A die-cut sticker with a dashed cut line that slaps down when pressed.',cat:'Buttons',tag:'button',label:'Stick it',inner:'Stick it',hint:'Hover and click it',
  /* kinex.js: paste the css below; no JS needed */
  css:kxBtn+`/* kinex.js: paste this css */
.kx-b-sticker{--kx-bg:#fde047;--kx-fg:#181410;--kx-radius:10px;overflow:visible;background:var(--kx-bg);color:var(--kx-fg);border:3px solid var(--kx-fg);box-shadow:5px 5px 0 var(--kx-fg);transform:rotate(-2deg);transition:transform .22s cubic-bezier(.2,1.5,.35,1),box-shadow .22s}
.kx-b-sticker::before{content:'';position:absolute;inset:-11px;border:2px dashed color-mix(in srgb,var(--kx-fg) 38%,transparent);border-radius:calc(var(--kx-radius) + 9px);pointer-events:none}
.kx-b-sticker:hover{transform:rotate(1.5deg) translate(-2px,-3px);box-shadow:8px 9px 0 var(--kx-fg)}
.kx-b-sticker:active{transform:rotate(0) translate(4px,5px);box-shadow:1px 1px 0 var(--kx-fg)}`,
  html:'<button class="kx-b kx-b-sticker">Stick it</button>',
  groups:[{"g":"Label","f":[{"l":"Text","t":"text","d":"Stick it"}]},{"g":"Color","f":[{"l":"Sticker","v":"--kx-bg","t":"color","d":"#fde047"},{"l":"Ink","v":"--kx-fg","t":"color","d":"#181410"}]},{"g":"Shape","f":[{"l":"Radius","v":"--kx-radius","t":"range","min":0,"max":30,"d":10,"u":"px","step":1},{"l":"Text size","v":"--kx-size","t":"range","min":0.8,"max":1.6,"d":1,"u":"rem","step":0.05}]}]},

 /* ═══════════════════════ NEW TEXT EFFECTS ═══════════════════════ */
}
