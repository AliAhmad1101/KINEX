const kxBtn=`.kx-b{--kx-fg:#fff;--kx-radius:999px;--kx-size:1rem;display:inline-flex;align-items:center;justify-content:center;gap:.5rem;position:relative;overflow:hidden;isolation:isolate;padding:.85em 2em;border:0;border-radius:var(--kx-radius);color:var(--kx-fg);font-family:inherit;font-weight:700;font-size:var(--kx-size);line-height:1.2;white-space:nowrap;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .25s cubic-bezier(.2,.9,.3,1),box-shadow .3s,filter .3s}
.kx-b:focus-visible{outline:3px solid currentColor;outline-offset:3px}
.kx-b:disabled{opacity:.5;cursor:not-allowed}
@media(prefers-reduced-motion:reduce){.kx-b,.kx-b *{animation:none!important;transition-duration:.01s!important}}
`;
const COMPONENT={
 'keycap-btn':{name:'Keycap',desc:'A mechanical keycap that sinks all the way down when you press it.',cat:'Buttons',featured:true,tag:'button',label:'Press me',inner:'Press me',hint:'Hover and click it',
  /* kinex.js: paste the css below; no JS needed */
  css:kxBtn+`/* kinex.js: paste this css */
.kx-b-keycap{--kx-bg:#e8edf4;--kx-fg:#1c2430;--kx-lip:#b9c4d4;--kx-depth:7px;--kx-radius:12px;background:linear-gradient(180deg,#fff 0%,var(--kx-bg) 72%);color:var(--kx-fg);letter-spacing:.03em;box-shadow:0 var(--kx-depth) 0 var(--kx-lip),0 calc(var(--kx-depth) + 3px) 14px #0008,inset 0 1px 0 #fff;transition:transform .07s linear,box-shadow .07s linear,filter .2s}
.kx-b-keycap:hover{filter:brightness(1.03)}
.kx-b-keycap:active{transform:translateY(var(--kx-depth));box-shadow:0 0 0 var(--kx-lip),0 2px 6px #0009,inset 0 1px 0 #fff}`,
  html:'<button class="kx-b kx-b-keycap">Press me</button>',
  groups:[{"g":"Label","f":[{"l":"Text","t":"text","d":"Press me"}]},{"g":"Color","f":[{"l":"Cap","v":"--kx-bg","t":"color","d":"#e8edf4"},{"l":"Text","v":"--kx-fg","t":"color","d":"#1c2430"},{"l":"Rim","v":"--kx-lip","t":"color","d":"#b9c4d4"}]},{"g":"Shape","f":[{"l":"Radius","v":"--kx-radius","t":"range","min":0,"max":40,"d":12,"u":"px","step":1},{"l":"Text size","v":"--kx-size","t":"range","min":0.8,"max":1.6,"d":1,"u":"rem","step":0.05}]},{"g":"Motion","f":[{"l":"Travel","v":"--kx-depth","t":"range","min":2,"max":14,"d":7,"u":"px","step":1}]}]}
}
