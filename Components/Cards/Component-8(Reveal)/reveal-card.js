const kxVar=(b,k)=>getComputedStyle(b).getPropertyValue(k).trim();
const kxTrack=b=>b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--mx',e.clientX-r.left+'px');b.style.setProperty('--my',e.clientY-r.top+'px')});

const COMPONENT={
 'reveal-card':{name:'Reveal',desc:'Hover to reveal a hidden image and caption.',cat:'Cards',
  inner:'<div class="kx-rev-img"></div>\n  <div class="kx-rev-cap"><b>Title</b><span>Subtitle</span></div>',
  css:`.kx-rev{--kx-w:300px;--kx-radius:20px;--kx-bg:#0d0d14;--kx-fg:#f5f5f7;position:relative;display:inline-block;vertical-align:top;box-sizing:border-box;width:var(--kx-w);aspect-ratio:5/7;border-radius:var(--kx-radius);background:var(--kx-bg);color:var(--kx-fg);font-family:inherit;overflow:hidden;box-shadow:0 18px 40px #00000055;transition:transform .4s cubic-bezier(.2,.9,.3,1)}
.kx-rev:hover{transform:translateY(-6px)}
.kx-rev-img{position:absolute;inset:0;background:linear-gradient(135deg,#30d158,#0ea5e9 60%,#7c3aed);transform:scale(1.08);transition:transform .6s cubic-bezier(.2,.9,.3,1),filter .6s}
.kx-rev:hover .kx-rev-img{transform:scale(1);filter:brightness(1.1)}
.kx-rev-cap{position:absolute;left:0;right:0;bottom:0;padding:1.4rem;background:linear-gradient(transparent,rgba(0,0,0,.85));transform:translateY(30%);opacity:0;transition:transform .45s cubic-bezier(.2,.9,.3,1),opacity .45s}
.kx-rev:hover .kx-rev-cap{transform:none;opacity:1}
.kx-rev-cap b{display:block;font-size:1.15rem;font-weight:800}
.kx-rev-cap span{font-size:.8rem;color:#a6a6a6}`,
  html:'<div class="kx-rev"><div class="kx-rev-img"></div><div class="kx-rev-cap"><b>Title</b><span>Subtitle</span></div></div>',
  groups:[
   {g:'Card',f:[{l:'Background',v:'--kx-bg',t:'color',d:'#0d0d14'},{l:'Text',v:'--kx-fg',t:'color',d:'#f5f5f7'}]},
   {g:'Size',f:[{l:'Width',v:'--kx-w',t:'range',min:200,max:400,d:300,u:'px'},{l:'Corners',v:'--kx-radius',t:'range',min:0,max:40,d:20,u:'px'}]}]}
}
