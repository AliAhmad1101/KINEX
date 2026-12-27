const COMPONENT = {

name:"Orbit Index",
desc:"Images orbit a hidden pivot while the active frame settles level beside an animated title.",
cat:"Carousels",

html:`
<section class="kx-carousel kx-carousel--orbit" tabindex="0" aria-roledescription="carousel" aria-label="Projects">
  <ul class="kx-carousel__track" data-count="10" data-src="https://picsum.photos/seed/orbit{i}/600/380" data-titles="Quiet Form,North Light,Soft Grain,Open Field,Low Tide,Warm Edge,Still Room,Deep Fold,Pale Arc,Night Study" data-caption="Art direction · Studio"></ul>
  <div class="kx-carousel__caption" aria-live="polite">
    <p class="kx-carousel__count"><b></b><span></span></p>
    <h2></h2>
    <p class="kx-carousel__meta"></p>
    <div class="kx-carousel__controls">
      <button class="kx-carousel__prev" type="button" aria-label="Previous"></button>
      <button class="kx-carousel__next" type="button" aria-label="Next"></button>
    </div>
  </div>
</section>
`,

css:`
.kx-carousel--orbit{
  --_accent:var(--kx-accent,#30D158);
  --_bg:var(--kx-bg,#0a0a0a);
  --_text:var(--kx-text,#f5f5f7);
  --_radius:var(--kx-radius,12px);
  --_step:var(--kx-step,20deg);
  --_dim:var(--kx-dim,.2);
  --_speed:var(--kx-speed,700ms);
  --_ease:cubic-bezier(.22,1,.36,1);
  position:relative;
  box-sizing:border-box;
  width:100%;
  height:100%;
  min-height:var(--kx-height,620px);
  margin:auto;
  overflow:hidden;
  isolation:isolate;
  container-type:inline-size;
  background:var(--_bg);
  color:var(--_text);
  user-select:none;
  outline:none;
}
.kx-carousel--orbit:focus-visible{box-shadow:inset 0 0 0 2px var(--_accent)}
.kx-carousel--orbit.is-dragging{--_speed:120ms}
.kx-carousel--orbit .kx-carousel__track,
.kx-carousel--orbit .kx-carousel__caption{
  --_w:min(var(--kx-size,230px),38cqw);
  --_x:8cqw;
}
.kx-carousel--orbit .kx-carousel__track{
  position:absolute;
  top:0;
  bottom:0;
  left:0;
  width:calc(var(--_x) + var(--_w));
  margin:0;
  padding:0;
  list-style:none;
  touch-action:none;
  cursor:grab;
}
.kx-carousel--orbit .kx-carousel__item{
  --d:0;
  --ad:0;
  position:absolute;
  left:var(--_x);
  top:50%;
  width:var(--_w);
  aspect-ratio:8/5;
  margin-top:calc(var(--_w) * -.3125);
  overflow:hidden;
  border-radius:var(--_radius);
  background:#161616;
  cursor:pointer;
  transform-origin:calc(var(--_w) / 2 - min(var(--kx-curve,520px),110cqw)) 50%;
  transform:rotate(calc(var(--d) * var(--_step)));
  filter:brightness(calc(1 - var(--ad) * var(--_dim)));
  transition:transform var(--_speed) var(--_ease),filter var(--_speed) var(--_ease),opacity var(--_speed);
}
.kx-carousel--orbit .kx-carousel__item::after{
  content:"";
  position:absolute;
  inset:0;
  border:1.5px solid var(--_accent);
  border-radius:inherit;
  opacity:0;
  transition:opacity var(--_speed);
}
.kx-carousel--orbit .kx-carousel__item.is-active::after{opacity:1}
.kx-carousel--orbit .kx-carousel__item.is-hidden{opacity:0;pointer-events:none}
.kx-carousel--orbit .kx-carousel__item img{
  display:block;
  width:100%;
  height:100%;
  object-fit:cover;
  -webkit-user-drag:none;
}
.kx-carousel--orbit .kx-carousel__caption{
  position:absolute;
  top:50%;
  left:calc(var(--_x) + var(--_w) + clamp(20px,4cqw,56px));
  right:20px;
  transform:translateY(-50%);
}
.kx-carousel--orbit .kx-carousel__caption p{margin:0}
.kx-carousel--orbit .kx-carousel__count{
  font-size:14px;
  letter-spacing:.14em;
  font-variant-numeric:tabular-nums;
}
.kx-carousel--orbit .kx-carousel__count b{font-weight:600;color:var(--_accent)}
.kx-carousel--orbit .kx-carousel__count span{opacity:.5}
.kx-carousel--orbit h2{
  margin:14px 0;
  font-size:clamp(28px,6cqw,68px);
  font-weight:600;
  line-height:1.05;
  letter-spacing:-.035em;
}
.kx-carousel--orbit .kx-carousel__meta{font-size:15px;opacity:.55}
.kx-carousel--orbit .is-a h2,
.kx-carousel--orbit .is-a .kx-carousel__meta{animation:kx-orbit-a .6s var(--_ease) both}
.kx-carousel--orbit .is-b h2,
.kx-carousel--orbit .is-b .kx-carousel__meta{animation:kx-orbit-b .6s var(--_ease) both}
.kx-carousel--orbit .kx-carousel__controls{display:flex;gap:10px;margin-top:32px}
.kx-carousel--orbit button{
  width:42px;
  height:42px;
  padding:0;
  border:1px solid rgba(255,255,255,.14);
  border-radius:50%;
  background:none;
  color:inherit;
  cursor:pointer;
  transition:border-color .2s,color .2s;
}
.kx-carousel--orbit button:hover{border-color:var(--_accent);color:var(--_accent)}
.kx-carousel--orbit button:focus-visible{outline:2px solid var(--_accent);outline-offset:2px}
.kx-carousel--orbit button::before{
  content:"";
  display:block;
  width:7px;
  height:7px;
  margin:auto;
  border:solid currentColor;
  border-width:1.5px 0 0 1.5px;
  transform:translateY(2px) rotate(45deg);
}
.kx-carousel--orbit .kx-carousel__next::before{transform:translateY(-2px) rotate(225deg)}
@keyframes kx-orbit-a{from{opacity:0;transform:translateY(16px)}}
@keyframes kx-orbit-b{from{opacity:0;transform:translateY(16px)}}
@media (prefers-reduced-motion:reduce){
  .kx-carousel--orbit{--_speed:0ms!important}
  .kx-carousel--orbit .kx-carousel__caption *{animation:none!important}
}
`,

on:(el)=>{
  const root = el.matches(".kx-carousel--orbit") ? el : el.querySelector(".kx-carousel--orbit");
  if (!root) return;
  const track = root.querySelector(".kx-carousel__track");
  const caption = root.querySelector(".kx-carousel__caption");
  const current = caption.querySelector("b");
  const count = caption.querySelector(".kx-carousel__count span");
  const title = caption.querySelector("h2");
  const meta = caption.querySelector(".kx-carousel__meta");

  if (!track.children.length) {
    const titles = track.dataset.titles.split(",");
    for (let i = 1; i <= Number(track.dataset.count); i++) {
      const li = document.createElement("li");
      const img = new Image();
      li.className = "kx-carousel__item";
      li.dataset.title = titles[(i - 1) % titles.length];
      img.src = track.dataset.src.replace("{i}", i);
      img.alt = "";
      li.append(img);
      track.append(li);
    }
  }

  const items = [...track.children];
  const total = items.length;
  if (!total) return;

  const ac = new AbortController();
  const listen = (target, type, fn, options) =>
    target.addEventListener(type, fn, { signal: ac.signal, ...options });
  const wrap = (n) => ((n % total) + total) % total;
  const offset = (i) => wrap(i - pos + total / 2) - total / 2;
  const pad = (n) => String(n).padStart(2, "0");
  let pos = 0, shown = -1;
  let drag = null, dragged = false;
  let wheelSum = 0, wheelLock = 0;

  const render = () => {
    const active = wrap(Math.round(pos));
    items.forEach((item, i) => {
      const d = offset(i);
      item.style.setProperty("--d", d);
      item.style.setProperty("--ad", Math.min(Math.abs(d), 3));
      item.classList.toggle("is-active", i === active);
      item.classList.toggle("is-hidden", Math.abs(d) > Math.min(3.5, total / 2 - 1));
    });

    if (active === shown) return;
    shown = active;
    const item = items[active];
    current.textContent = pad(active + 1);
    count.textContent = ` / ${pad(total)}`;
    title.textContent = item.dataset.title || item.querySelector("img")?.alt || pad(active + 1);
    meta.textContent = item.dataset.caption || track.dataset.caption || "";
    const useA = !caption.classList.contains("is-a");
    caption.classList.toggle("is-a", useA);
    caption.classList.toggle("is-b", !useA);
  };

  const go = (n) => {
    pos = Math.round(n);
    render();
  };

  listen(caption.querySelector(".kx-carousel__prev"), "click", () => go(pos - 1));
  listen(caption.querySelector(".kx-carousel__next"), "click", () => go(pos + 1));
  items.forEach((item, i) => listen(item, "click", () => { if (!dragged) go(pos + offset(i)); }));

  listen(track, "pointerdown", (e) => {
    dragged = false;
    if (e.button) return;
    drag = { y: e.clientY, from: pos, id: e.pointerId };
  });

  listen(track, "pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dy = e.clientY - drag.y;
    if (!dragged && Math.abs(dy) < 6) return;
    if (!dragged) {
      dragged = true;
      track.setPointerCapture(e.pointerId);
      root.classList.add("is-dragging");
    }
    pos = drag.from - dy / (items[0].offsetHeight * 1.2);
    render();
  });

  const release = () => {
    if (!drag) return;
    drag = null;
    root.classList.remove("is-dragging");
    go(pos);
  };
  listen(track, "pointerup", release);
  listen(track, "pointercancel", release);
  listen(track, "pointerleave", () => { if (!dragged) drag = null; });
  listen(track, "dragstart", (e) => e.preventDefault());

  listen(root, "keydown", (e) => {
    const dir = { ArrowUp: -1, ArrowLeft: -1, ArrowDown: 1, ArrowRight: 1 }[e.key];
    if (!dir) return;
    e.preventDefault();
    go(pos + dir);
  });

  listen(track, "wheel", (e) => {
    if (e.ctrlKey || !e.deltaY) return;
    e.preventDefault();
    if (e.timeStamp < wheelLock) return;
    wheelSum += e.deltaY * (e.deltaMode ? 40 : 1);
    if (Math.abs(wheelSum) < 40) return;
    go(pos + Math.sign(wheelSum));
    wheelSum = 0;
    wheelLock = e.timeStamp + 220;
  }, { passive: false });

  render();
  return () => ac.abort();
},

groups:[
{
g:"Appearance",
f:[
{t:"color",v:"--kx-accent",l:"Accent",d:"#30D158"},
{t:"color",v:"--kx-bg",l:"Background",d:"#0a0a0a"},
{t:"color",v:"--kx-text",l:"Text",d:"#f5f5f7"},
{t:"range",v:"--kx-height",l:"Height",d:620,min:440,max:860,step:10,u:"px"},
{t:"range",v:"--kx-size",l:"Card Width",d:230,min:150,max:340,step:5,u:"px"},
{t:"range",v:"--kx-radius",l:"Radius",d:12,min:0,max:32,step:1,u:"px"},
{t:"range",v:"--kx-dim",l:"Side Dimming",d:0.2,min:0,max:0.3,step:0.01}
]
},
{
g:"Orbit",
f:[
{t:"range",v:"--kx-curve",l:"Orbit Radius",d:520,min:300,max:900,step:10,u:"px"},
{t:"range",v:"--kx-step",l:"Spacing",d:20,min:12,max:32,step:1,u:"deg"},
{t:"range",v:"--kx-speed",l:"Speed",d:700,min:150,max:1400,step:50,u:"ms"}
]
}
]

}
// ---------- TEMP LOADER (Testing Only) ----------

const style = document.createElement("style");
style.textContent = COMPONENT.css;
document.head.appendChild(style);

document.querySelectorAll("[data-kinex]").forEach(el => {

    el.innerHTML = COMPONENT.html;

    COMPONENT.on(el);

});