const kxVar=(b,k)=>getComputedStyle(b).getPropertyValue(k).trim();
const kxTrack=b=>b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--mx',e.clientX-r.left+'px');b.style.setProperty('--my',e.clientY-r.top+'px')});

const COMPONENT={
 'glass-card':{name:'Glass',desc:'Frosted glass card with a moving light sheen.',cat:'Cards',featured:true,
  inner:'<!-- your content -->',
  css:`.kx-glass{--kx-w:300px;--kx-radius:22px;--kx-bg:rgba(255,255,255,.06);--kx-fg:#f5f5f7;--kx-border:rgba(255,255,255,.18);position:relative;display:inline-block;vertical-align:top;box-sizing:border-box;width:var(--kx-w);aspect-ratio:5/7;padding:1.6rem;border-radius:var(--kx-radius);background:var(--kx-bg);color:var(--kx-fg);font-family:inherit;border:1px solid var(--kx-border);backdrop-filter:blur(18px) saturate(140%);-webkit-backdrop-filter:blur(18px) saturate(140%);box-shadow:0 18px 40px #00000055;overflow:hidden;transition:transform .4s cubic-bezier(.2,.9,.3,1),box-shadow .4s}
.kx-glass:hover{transform:translateY(-8px);box-shadow:0 30px 60px #00000077}
.kx-glass::before{content:'';position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at var(--gx,30%) var(--gy,20%),rgba(255,255,255,.22),transparent 55%);transition:opacity .4s}
.kx-glass::after{content:'';position:absolute;top:-40%;left:-40%;width:60%;height:180%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.12),transparent);transform:rotate(25deg);animation:kx-glass-sheen 6s ease-in-out infinite}
@keyframes kx-glass-sheen{0%,100%{transform:translateX(-120%) rotate(25deg)}50%{transform:translateX(260%) rotate(25deg)}}
@media(prefers-reduced-motion:reduce){.kx-glass::after{animation:none}}`,
  html:'<div class="kx-glass"></div>',
  on:c=>{c.onpointermove=e=>{const r=c.getBoundingClientRect();c.style.setProperty('--gx',(e.clientX-r.left)/r.width*100+'%');c.style.setProperty('--gy',(e.clientY-r.top)/r.height*100+'%')}},
  groups:[
   {g:'Card',f:[{l:'Background',v:'--kx-bg',t:'color',d:'rgba(255,255,255,.06)'},{l:'Text',v:'--kx-fg',t:'color',d:'#f5f5f7'},{l:'Border',v:'--kx-border',t:'color',d:'rgba(255,255,255,.18)'}]},
   {g:'Size',f:[{l:'Width',v:'--kx-w',t:'range',min:200,max:400,d:300,u:'px'},{l:'Corners',v:'--kx-radius',t:'range',min:0,max:40,d:22,u:'px'}]}]}
}
