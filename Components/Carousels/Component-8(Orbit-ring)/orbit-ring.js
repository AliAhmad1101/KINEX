const COMPONENT = {

name:"Orbit Ring",
desc:"A 3D ring of captioned cards that spins with drag, scroll or arrows and settles on the front card.",
cat:"Carousels",

html:`
<section class="kx-carousel kx-carousel--ring" tabindex="0" aria-roledescription="carousel" aria-label="Gallery">
  <header class="kx-carousel__header">
    <h2>Field <em>Gallery</em></h2>
    <p>Drag or scroll to rotate</p>
  </header>
  <ul class="kx-carousel__track" data-count="8" data-src="https://picsum.photos/seed/ring{i}/600/800" data-titles="Quiet Ridge,North Shore,Cedar Light,Open Plain,Low Tide,Ember Dune,Still Lake,Pale Summit" data-meta="Landscape series" data-credit="KINEX Studio"></ul>
  <div class="kx-carousel__controls">
    <button class="kx-carousel__prev" type="button" aria-label="Previous"></button>
    <span class="kx-carousel__count" aria-live="polite"></span>
    <button class="kx-carousel__next" type="button" aria-label="Next"></button>
  </div>
</section>
`,

css:`
.kx-carousel--ring{
  --_accent:var(--kx-accent,#30D158);
  --_bg:var(--kx-bg,#0a0a0a);
  --_text:var(--kx-text,#f5f5f7);
  --_radius:var(--kx-radius,18px);
  position:relative;
  box-sizing:border-box;
  display:flex;
  flex-direction:column;
  width:100%;
  height:100%;
  min-height:var(--kx-height,680px);
  margin:auto;
  padding:32px 0 24px;
  overflow:hidden;
  isolation:isolate;
  container-type:inline-size;
  background:var(--_bg);
  color:var(--_text);
  text-align:center;
  user-select:none;
  outline:none;
}
.kx-carousel--ring:focus-visible{box-shadow:inset 0 0 0 2px var(--_accent)}
.kx-carousel--ring .kx-carousel__header h2{
  margin:0 0 6px;
  font-size:clamp(28px,4cqw,44px);
  font-weight:600;
  letter-spacing:-.03em;
}
.kx-carousel--ring .kx-carousel__header em{font-style:normal;color:var(--_accent)}
.kx-carousel--ring .kx-carousel__header p{margin:0;font-size:14px;opacity:.5}
.kx-carousel--ring .kx-carousel__track{
  position:relative;
  flex:1;
  margin:0;
  padding:0;
  list-style:none;
  perspective:var(--kx-depth,1600px);
  touch-action:pan-y;
  cursor:grab;
}
.kx-carousel--ring.is-dragging .kx-carousel__track{cursor:grabbing}
.kx-carousel--ring .kx-carousel__item{
  --_w:min(var(--kx-size,300px),64cqw);
  position:absolute;
  top:50%;
  left:50%;
  width:var(--_w);
  aspect-ratio:3/4;
  margin:calc(var(--_w) / -1.5) 0 0 calc(var(--_w) / -2);
  overflow:hidden;
  border-radius:var(--_radius);
  background:#161616;
  text-align:left;
  cursor:pointer;
}
.kx-carousel--ring .kx-carousel__item img{
  display:block;
  width:100%;
  height:100%;
  object-fit:cover;
  -webkit-user-drag:none;
}
.kx-carousel--ring .kx-carousel__item::after{
  content:"";
  position:absolute;
  inset:0;
  border:1px solid rgba(255,255,255,.12);
  border-radius:inherit;
  transition:border-color .4s;
}
.kx-carousel--ring .kx-carousel__item.is-active::after{border:2px solid var(--_accent)}
.kx-carousel--ring figcaption{
  position:absolute;
  left:0;
  right:0;
  bottom:0;
  display:grid;
  gap:4px;
  padding:64px 22px 22px;
  background:linear-gradient(transparent,rgba(0,0,0,.82));
  color:#fff;
  opacity:0;
  transform:translateY(10px);
  transition:opacity .4s,transform .5s cubic-bezier(.22,1,.36,1);
}
.kx-carousel--ring .is-active figcaption{opacity:1;transform:none}
.kx-carousel--ring figcaption strong{font-size:22px;font-weight:600;letter-spacing:-.02em}
.kx-carousel--ring figcaption span{font-size:13px;opacity:.75}
.kx-carousel--ring figcaption small{margin-top:6px;font-size:12px;color:var(--_accent)}
.kx-carousel--ring .kx-carousel__controls{
  display:flex;
  justify-content:center;
  align-items:center;
  gap:18px;
}
.kx-carousel--ring .kx-carousel__count{
  min-width:64px;
  font-size:13px;
  letter-spacing:.12em;
  font-variant-numeric:tabular-nums;
  opacity:.6;
}
.kx-carousel--ring button{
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
.kx-carousel--ring button:hover{border-color:var(--_accent);color:var(--_accent)}
.kx-carousel--ring button:focus-visible{outline:2px solid var(--_accent);outline-offset:2px}
.kx-carousel--ring button::before{
  content:"";
  display:block;
  width:7px;
  height:7px;
  margin:auto;
  border:solid currentColor;
  border-width:1.5px 0 0 1.5px;
  transform:translateX(2px) rotate(-45deg);
}
.kx-carousel--ring .kx-carousel__next::before{transform:translateX(-2px) rotate(135deg)}
`,

on:(el)=>{
  const root = el.matches(".kx-carousel--ring") ? el : el.querySelector(".kx-carousel--ring");
  if (!root) return;
  const track = root.querySelector(".kx-carousel__track");
  const counter = root.querySelector(".kx-carousel__count");
  const pad = (n) => String(n).padStart(2, "0");

  if (!track.children.length) {
    const titles = track.dataset.titles.split(",");
    for (let i = 1; i <= Number(track.dataset.count); i++) {
      const li = document.createElement("li");
      const img = new Image();
      const caption = document.createElement("figcaption");
      li.className = "kx-carousel__item";
      img.src = track.dataset.src.replace("{i}", i);
      img.alt = titles[(i - 1) % titles.length];
      [["strong", img.alt], ["span", track.dataset.meta], ["small", track.dataset.credit]].forEach(([tag, text]) => {
        const node = document.createElement(tag);
        node.textContent = text;
        caption.append(node);
      });
      li.append(img, caption);
      track.append(li);
    }
  }

  const items = [...track.children];
  const total = items.length;
  if (!total) return;

  const ac = new AbortController();
  const listen = (target, type, fn, options) =>
    target.addEventListener(type, fn, { signal: ac.signal, ...options });
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const wrap = (n) => ((n % total) + total) % total;
  const offset = (i, from) => wrap(i - from + total / 2) - total / 2;
  let pos = 0, target = 0, radius = 0;
  let drag = null, dragged = false;
  let frame = 0, wheelSum = 0, wheelLock = 0;

  const render = () => {
    const active = wrap(Math.round(pos));
    items.forEach((item, i) => {
      const angle = offset(i, pos) * Math.PI * 2 / total;
      const depth = Math.cos(angle);
      item.style.transform = `translate3d(${Math.sin(angle) * radius}px,0,${(depth - 1) * radius}px) rotateY(${angle}rad)`;
      item.style.zIndex = Math.round((depth + 1) * 100);
      item.style.filter = `brightness(${.25 + .75 * Math.pow((depth + 1) / 2, 1.6)})`;
      item.classList.toggle("is-active", i === active);
      item.setAttribute("aria-hidden", i !== active);
    });
    counter.textContent = `${pad(active + 1)} / ${pad(total)}`;
  };

  const tick = () => {
    frame = 0;
    if (!root.isConnected) return destroy();
    const gapLeft = target - pos;
    pos = still.matches || Math.abs(gapLeft) < .001 ? target : pos + gapLeft * .12;
    render();
    if (pos !== target) wake();
  };

  function wake() {
    if (!frame) frame = requestAnimationFrame(tick);
  }

  const go = (n) => {
    target = Math.round(n);
    wake();
  };

  const layout = () => {
    const gap = parseFloat(getComputedStyle(root).getPropertyValue("--kx-gap"));
    const width = items[0].offsetWidth + (Number.isFinite(gap) ? gap : 36);
    radius = width / (2 * Math.tan(Math.PI / Math.max(total, 3)));
    render();
  };

  listen(root.querySelector(".kx-carousel__prev"), "click", () => go(target - 1));
  listen(root.querySelector(".kx-carousel__next"), "click", () => go(target + 1));
  items.forEach((item, i) => listen(item, "click", () => {
    if (!dragged) go(target + Math.round(offset(i, target)));
  }));

  listen(track, "pointerdown", (e) => {
    dragged = false;
    if (e.button) return;
    drag = { x: e.clientX, from: pos, lastX: e.clientX, time: e.timeStamp, speed: 0, id: e.pointerId };
  });

  listen(track, "pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x;
    if (!dragged && Math.abs(dx) < 6) return;
    if (!dragged) {
      dragged = true;
      track.setPointerCapture(e.pointerId);
      root.classList.add("is-dragging");
    }
    const unit = items[0].offsetWidth;
    drag.speed = (drag.lastX - e.clientX) / Math.max(e.timeStamp - drag.time, 8) / unit;
    drag.lastX = e.clientX;
    drag.time = e.timeStamp;
    pos = target = drag.from - dx / unit;
    render();
  });

  const release = (e) => {
    if (!drag) return;
    const fling = e.timeStamp - drag.time < 80 ? Math.max(-2, Math.min(2, drag.speed * 180)) : 0;
    drag = null;
    root.classList.remove("is-dragging");
    go(pos + fling);
  };
  listen(track, "pointerup", release);
  listen(track, "pointercancel", release);
  listen(track, "pointerleave", () => { if (!dragged) drag = null; });
  listen(track, "dragstart", (e) => e.preventDefault());

  listen(root, "keydown", (e) => {
    const dir = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!dir) return;
    e.preventDefault();
    go(target + dir);
  });

  listen(track, "wheel", (e) => {
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (e.ctrlKey || !delta) return;
    e.preventDefault();
    if (e.timeStamp < wheelLock) return;
    wheelSum += delta * (e.deltaMode ? 40 : 1);
    if (Math.abs(wheelSum) < 40) return;
    go(target + Math.sign(wheelSum));
    wheelSum = 0;
    wheelLock = e.timeStamp + 220;
  }, { passive: false });

  const resize = new ResizeObserver(layout);
  resize.observe(items[0]);
  const restyle = new MutationObserver(layout);
  restyle.observe(root, { attributes: true, attributeFilter: ["style"] });
  if (el !== root) restyle.observe(el, { attributes: true, attributeFilter: ["style"] });

  function destroy() {
    cancelAnimationFrame(frame);
    ac.abort();
    resize.disconnect();
    restyle.disconnect();
  }

  layout();
  return destroy;
},

groups:[
{
g:"Appearance",
f:[
{t:"color",v:"--kx-accent",l:"Accent",d:"#30D158"},
{t:"color",v:"--kx-bg",l:"Background",d:"#0a0a0a"},
{t:"color",v:"--kx-text",l:"Text",d:"#f5f5f7"},
{t:"range",v:"--kx-height",l:"Height",d:680,min:520,max:900,step:10,u:"px"},
{t:"range",v:"--kx-size",l:"Card Width",d:300,min:180,max:380,step:10,u:"px"},
{t:"range",v:"--kx-radius",l:"Radius",d:18,min:0,max:40,step:1,u:"px"}
]
},
{
g:"Ring",
f:[
{t:"range",v:"--kx-gap",l:"Card Spacing",d:36,min:0,max:120,step:4,u:"px"},
{t:"range",v:"--kx-depth",l:"Perspective",d:1600,min:900,max:3000,step:100,u:"px"}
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