/* KINEX.js component — OTP Input (id: otp-field)
   Segmented verification code cells that advance, accept a paste and confirm when full.
   Load kinex.js from the CDN and use: <div data-kinex="otp-field">
   This is the registry entry: css + markup + groups, and on() when the component needs JS. */
const kxOtpCells=['1','2','3','4'].map(n=>'<input inputmode="numeric" maxlength="1" autocomplete="one-time-code" aria-label="Digit '+n+'">').join('\n  ');

const COMPONENT={
 'otp-field':{name:'OTP Input',hint:'Type, paste or backspace through the cells',desc:'Segmented verification code cells that advance, accept a paste and confirm when full.',cat:'Forms',featured:true,
  inner:kxOtpCells,
  /* kinex.js: paste the css AND the kinex function below */
  css:`/* kinex.js: paste this css */
.kx-otp{--kx-bg:#0f0f14;--kx-fg:#f5f5f7;--kx-line:#2b2b35;--kx-accent:#30d158;--kx-radius:12px;--kx-cell:44px;display:inline-flex;gap:.5rem;font-family:inherit}
.kx-otp input{box-sizing:border-box;width:var(--kx-cell);height:calc(var(--kx-cell)*1.18);border-radius:var(--kx-radius);border:1px solid var(--kx-line);background:var(--kx-bg);color:var(--kx-fg);text-align:center;font-family:ui-monospace,SFMono-Regular,Consolas,monospace;font-size:1.15rem;font-weight:700;caret-color:var(--kx-accent);outline:none;transition:border-color .2s,box-shadow .2s,transform .2s,background .2s}
.kx-otp input.kx-filled{background:#ffffff0a;border-color:#ffffff33}
.kx-otp input:focus{border-color:var(--kx-accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--kx-accent) 16%,transparent);transform:translateY(-2px)}
.kx-otp.kx-done input{border-color:var(--kx-accent);background:color-mix(in srgb,var(--kx-accent) 10%,#0f0f14);box-shadow:0 0 0 1px var(--kx-accent)}
@media(prefers-reduced-motion:reduce){.kx-otp input{transition:none!important}}`,
  html:'<div class="kx-otp" role="group" aria-label="Verification code">'+kxOtpCells+'</div>',
  /* kinex.js: paste the otp function below into the runtime table under the key "otp-field" */
  on:o=>{const ins=[...o.querySelectorAll('input')];
   ins.forEach((i,idx)=>{
    i.addEventListener('input',()=>{i.value=i.value.replace(/\D/g,'').slice(-1);i.classList.toggle('kx-filled',!!i.value);
     if(i.value&&idx<ins.length-1)ins[idx+1].focus();o.classList.toggle('kx-done',ins.every(x=>x.value))});
    i.addEventListener('keydown',e=>{if(e.key==='Backspace'&&!i.value&&idx>0){const prev=ins[idx-1];
     prev.focus();prev.value='';prev.classList.remove('kx-filled');o.classList.remove('kx-done');e.preventDefault()}});
    i.addEventListener('paste',e=>{e.preventDefault();
     const t=(e.clipboardData.getData('text')||'').replace(/\D/g,'').slice(0,ins.length-idx);
     [...t].forEach((ch,k)=>{const cell=ins[idx+k];if(cell){cell.value=ch;cell.classList.add('kx-filled')}});
     const next=ins.find((x,k)=>k>=idx&&!x.value)||ins[ins.length-1];next.focus();
     o.classList.toggle('kx-done',ins.every(x=>x.value))})})},
  groups:[
   {g:'Cells',f:[{l:'Background',v:'--kx-bg',t:'color',d:'#0f0f14'},{l:'Digit',v:'--kx-fg',t:'color',d:'#f5f5f7'},{l:'Border',v:'--kx-line',t:'color',d:'#2b2b35'},{l:'Accent',v:'--kx-accent',t:'color',d:'#30d158'}]},
   {g:'Shape',f:[{l:'Cell size',v:'--kx-cell',t:'range',min:32,max:64,d:44,u:'px'},{l:'Corners',v:'--kx-radius',t:'range',min:0,max:24,d:12,u:'px'}]}]}
}
