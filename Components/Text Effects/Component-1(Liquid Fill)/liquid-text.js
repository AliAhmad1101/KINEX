const COMPONENT={
 'liquid-text':{name:'Liquid Fill',hint:'Hover to fill the outline',desc:'An outlined word that floods with colour from the bottom up.',cat:'Text Effects',featured:true,tag:'span',label:'Liquid',inner:'Liquid',
  /* kinex.js: paste the css below; no JS needed */
  css:`/* kinex.js: paste this css */
.kx-tx-liquid{--kx-size:2.4rem;--kx-line:#f5f5f7;--kx-fill:#30d158;--kx-speed:.72s;display:inline-block;font-family:inherit;font-weight:800;font-size:var(--kx-size);line-height:1.15;letter-spacing:-.02em;color:transparent;-webkit-text-stroke:1.5px var(--kx-line);background:linear-gradient(var(--kx-fill),var(--kx-fill)) no-repeat 0 100%/100% 0;-webkit-background-clip:text;background-clip:text;transition:background-size var(--kx-speed) cubic-bezier(.2,.9,.3,1);cursor:default;outline:none}
.kx-tx-liquid:hover,.kx-tx-liquid:focus-visible{background-size:100% 100%}
@media(prefers-reduced-motion:reduce){.kx-tx-liquid{transition:none}}`,
  html:'<span class="kx-tx-liquid" tabindex="0">Liquid</span>',
  groups:[{"g":"Text","f":[{"l":"Text","t":"text","d":"Liquid"}]},{"g":"Color","f":[{"l":"Outline","v":"--kx-line","t":"color","d":"#f5f5f7"},{"l":"Fill","v":"--kx-fill","t":"color","d":"#30d158"}]},{"g":"Shape","f":[{"l":"Text size","v":"--kx-size","t":"range","min":1,"max":5,"d":2.4,"u":"rem","step":0.1}]},{"g":"Motion","f":[{"l":"Speed","v":"--kx-speed","t":"range","min":.2,"max":2,"d":.72,"u":"s","step":0.02}]}]}
}
