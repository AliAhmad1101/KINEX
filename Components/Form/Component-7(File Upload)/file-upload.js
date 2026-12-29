const kxVar=(b,k)=>getComputedStyle(b).getPropertyValue(k).trim();
const kxTrack=b=>b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--mx',e.clientX-r.left+'px');b.style.setProperty('--my',e.clientY-r.top+'px')});

const COMPONENT={
 'file-upload':{name:'File Upload',desc:'Drag-and-drop file upload zone.',cat:'Forms',
  inner:'<input type="file">\n  <span>Drop files here</span>',
  css:`.kx-upload{--kx-bg:#0f0f14;--kx-line:#2a2a34;--kx-accent:#30d158;--kx-w:260px;display:inline-grid;place-items:center;box-sizing:border-box;width:var(--kx-w);min-height:120px;padding:1.4rem;border-radius:16px;border:2px dashed var(--kx-line);background:var(--kx-bg);color:#a6a6a6;font-family:inherit;text-align:center;cursor:pointer;transition:border-color .25s,background .25s,transform .25s}
.kx-upload:hover,.kx-upload.kx-over{border-color:var(--kx-accent);background:color-mix(in srgb,var(--kx-accent) 6%,#0f0f14);color:#f5f5f7}
.kx-upload input{position:absolute;opacity:0;inset:0;cursor:pointer}
.kx-upload b{display:block;font-weight:700;color:#f5f5f7;margin-bottom:.2rem}
.kx-upload small{font-size:.78rem}`,
  html:'<label class="kx-upload"><input type="file"><b>Drop files here</b><small>or click to browse</small></label>',
  on:l=>{const inp=l.querySelector('input');['dragenter','dragover'].forEach(e=>l.addEventListener(e,ev=>{ev.preventDefault();l.classList.add('kx-over')}));['dragleave','drop'].forEach(e=>l.addEventListener(e,ev=>{ev.preventDefault();l.classList.remove('kx-over')}));inp.addEventListener('change',()=>{const f=inp.files[0];if(f)l.querySelector('b').textContent=f.name})},
  groups:[
   {g:'Upload',f:[{l:'Background',v:'--kx-bg',t:'color',d:'#0f0f14'},{l:'Border',v:'--kx-line',t:'color',d:'#2a2a34'},{l:'Accent',v:'--kx-accent',t:'color',d:'#30d158'}]},
   {g:'Size',f:[{l:'Width',v:'--kx-w',t:'range',min:200,max:360,d:260,u:'px'}]}]}
}
