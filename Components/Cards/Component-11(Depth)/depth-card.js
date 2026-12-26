const kxVar=(b,k)=>getComputedStyle(b).getPropertyValue(k).trim();
const kxTrack=b=>b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--mx',e.clientX-r.left+'px');b.style.setProperty('--my',e.clientY-r.top+'px')});

const COMPONENT={
 'depth-card':{name:'Depth',desc:'Layered 3D depth card that responds to the cursor.',cat:'Cards',
  inner:'<!-- your content -->',
  css:`.kx-depth{--kx-w:300px;--kx-radius:20px;--kx-bg:#12121c;--kx-fg:#f5f5f7;--kx-depth:18;position:relative;display:inline-block;vertical-align:top;box-sizing:border-box;width:var(--kx-w);aspect-ratio:5/7;padding:1.6rem;border-radius:var(--kx-radius);background:var(--kx-bg);color:var(--kx-fg);font-family:inherit;box-shadow:0 18px 40px #00000055;transform-style:preserve-3d;transform:perspective(900px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));transition:transform .5s cubic-bezier(.2,.9,.3,1)}
.kx-depth>*{transform:translateZ(40px)}
.kx-depth::before{content:'';position:absolute;inset:0;border-radius:inherit;background:linear-gradient(135deg,#ffffff0a,transparent 60%);pointer-events:none;transform:translateZ(20px)}
.kx-depth::after{content:'';position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 0 0 1px #ffffff14;pointer-events:none;transform:translateZ(0)}`,
  html:'<div class="kx-depth"></div>',
  on:c=>{const s=(k,v)=>c.style.setProperty(k,v);
   c.onpointermove=e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height,m=parseFloat(getComputedStyle(c).getPropertyValue('--kx-depth'))||18;
    s('--ry',(x-.5)*2*m+'deg');s('--rx',(.5-y)*2*m+'deg')};
   c.onpointerleave=()=>{['--rx','--ry'].forEach(p=>c.style.removeProperty(p))}},
  groups:[
   {g:'Card',f:[{l:'Background',v:'--kx-bg',t:'color',d:'#12121c'},{l:'Text',v:'--kx-fg',t:'color',d:'#f5f5f7'}]},
   {g:'Motion',f:[{l:'Depth',v:'--kx-depth',t:'range',min:4,max:40,d:18,u:''}]},
   {g:'Size',f:[{l:'Width',v:'--kx-w',t:'range',min:200,max:400,d:300,u:'px'},{l:'Corners',v:'--kx-radius',t:'range',min:0,max:40,d:20,u:'px'}]}]}
}
