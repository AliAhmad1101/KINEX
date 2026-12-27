const COMPONENT = {

name:"Card Fan",
desc:"A looping hand of cards that fans from a shared pivot, parts around the hovered card and riffles on drag.",
cat:"Carousels",

html:`
<section class="kx-carousel kx-carousel--fan" tabindex="0" aria-roledescription="carousel" aria-label="Cards">
  <ul class="kx-carousel__track" data-count="10" data-src="https://picsum.photos/seed/fan{i}/480/720"></ul>
  <div class="kx-carousel__controls">
    <button class="kx-carousel__prev" type="button" aria-label="Previous"></button>
    <div class="kx-carousel__dots"></div>
    <button class="kx-carousel__next" type="button" aria-label="Next"></button>
  </div>
</section>
`,

css:`
.kx-carousel--fan{
  --_accent:var(--kx-accent,#30D158);
  --_bg:var(--kx-bg,#0a0a0a);
  --_radius:var(--kx-radius,22px);
  --_angle:var(--kx-angle,8deg);
  --_arc:var(--kx-arc,4);
  --_dim:var(--kx-dim,.12);
  --_speed:var(--kx-speed,600ms);
  --_ease:cubic-bezier(.22,1,.36,1);
  position:relative;
  box-sizing:border-box;
  width:100%;
  height:100%;
  min-height:var(--kx-height,580px);
  margin:auto;
  overflow:hidden;
  isolation:isolate;
  container-type:inline-size;
  background:var(--_bg);
  user-select:none;
  touch-action:pan-y;
  outline:none;
}
.kx-carousel--fan:focus-visible{box-shadow:inset 0 0 0 2px var(--_accent)}
.kx-carousel--fan.is-dragging{cursor:grabbing;--_speed:120ms}
.kx-carousel--fan .kx-carousel__track{
  position:absolute;
  inset:0 0 88px;
  margin:0;
  padding:0;
  list-style:none;
}
.kx-carousel--fan .kx-carousel__item{
  --_w:min(var(--kx-size,240px),56cqw);
  --d:0;
  --ad:0;
  --push:0;
  --lift:0px;
  position:absolute;
  top:50%;
  left:50%;
  width:var(--_w);
  aspect-ratio:2/3;
  margin:calc(var(--_w) * -.75) 0 0 calc(var(--_w) / -2);
  overflow:hidden;
  border-radius:var(--_radius);
  background:#161616;
  box-shadow:var(--kx-shadow,0 24px 50px -20px rgba(0,0,0,.85));
  cursor:pointer;
  transform-origin:50% calc(var(--_w) * var(--_arc));
  transform:rotate(calc(var(--d) * var(--_angle) + var(--push) * 1deg)) translateY(var(--lift));
  transition:transform var(--_speed) var(--_ease),opacity var(--_speed) var(--_ease),filter var(--_speed) var(--_ease);
  filter:brightness(calc(1 - var(--ad) * var(--_dim)));
}
.kx-carousel--fan .kx-carousel__item::after{
  content:"";
  position:absolute;
  inset:0;
  border:1px solid rgba(255,255,255,.12);
  border-radius:inherit;
  transition:border-color .3s;
}
.kx-carousel--fan .kx-carousel__item.is-active{--lift:-16px}
.kx-carousel--fan .kx-carousel__item.is-active::after{border:2px solid var(--_accent)}
.kx-carousel--fan .kx-carousel__item.is-hover{--lift:-30px;filter:none}
.kx-carousel--fan .kx-carousel__item.is-hidden{opacity:0;pointer-events:none}
.kx-carousel--fan .kx-carousel__item img{
  display:block;
  width:100%;
  height:100%;
  object-fit:cover;
  -webkit-user-drag:none;
}
.kx-carousel--fan .kx-carousel__controls{
  position:absolute;
  bottom:24px;
  left:0;
  right:0;
  display:flex;
  justify-content:center;
  align-items:center;
  gap:16px;
}
.kx-carousel--fan .kx-carousel__prev,
.kx-carousel--fan .kx-carousel__next{
  flex:none;
  width:42px;
  height:42px;
  padding:0;
  border:1px solid rgba(255,255,255,.12);
  border-radius:50%;
  background:#141414;
  color:#f5f5f7;
  cursor:pointer;
  transition:border-color .2s,color .2s;
}
.kx-carousel--fan .kx-carousel__prev::before,
.kx-carousel--fan .kx-carousel__next::before{
  content:"";
  display:block;
  width:7px;
  height:7px;
  margin:auto;
  border:solid currentColor;
  border-width:1.5px 0 0 1.5px;
  transform:translateX(2px) rotate(-45deg);
}
.kx-carousel--fan .kx-carousel__next::before{transform:translateX(-2px) rotate(135deg)}
.kx-carousel--fan .kx-carousel__controls > button:hover{border-color:var(--_accent);color:var(--_accent)}
.kx-carousel--fan button:focus-visible{outline:2px solid var(--_accent);outline-offset:2px}
.kx-carousel--fan .kx-carousel__dots{display:flex;gap:2px}
.kx-carousel--fan .kx-carousel__dots button{
  display:grid;
  place-items:center;
  width:16px;
  height:24px;
  padding:0;
  border:0;
  background:none;
  cursor:pointer;
}
.kx-carousel--fan .kx-carousel__dots button::before{
  content:"";
  width:7px;
  height:7px;
  border-radius:7px;
  background:rgba(255,255,255,.22);
  transition:width .3s var(--_ease),background-color .3s;
}
.kx-carousel--fan .kx-carousel__dots button[aria-current="true"]{width:28px}
.kx-carousel--fan .kx-carousel__dots button[aria-current="true"]::before{width:20px;background:var(--_accent)}
@media (prefers-reduced-motion:reduce){
  .kx-carousel--fan{--_speed:0ms!important}
}
`,

on:(el)=>{
  const root = el.matches(".kx-carousel--fan") ? el : el.querySelector(".kx-carousel--fan");
  if (!root) return;
  const track = root.querySelector(".kx-carousel__track");
  const dots = root.querySelector(".kx-carousel__dots");

  if (!track.children.length) {
    for (let i = 1; i <= Number(track.dataset.count); i++) {
      const li = document.createElement("li");
      const img = new Image();
      li.className = "kx-carousel__item";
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
  let pos = Math.floor((total - 1) / 2);
  let drag = null, dragged = false, hover = -1;
  let wheelSum = 0, wheelLock = 0;

  dots.replaceChildren(...items.map((_, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", `Go to card ${i + 1}`);
    listen(dot, "click", () => go(pos + offset(i)));
    return dot;
  }));

  const render = () => {
    const active = wrap(Math.round(pos));
    items.forEach((item, i) => {
      const d = offset(i);
      item.style.setProperty("--d", d);
      item.style.setProperty("--ad", Math.abs(d));
      item.style.setProperty("--push", hover < 0 || drag ? 0 : Math.sign(Math.round(d - offset(hover))) * 3);
      item.style.zIndex = Math.round(100 - Math.abs(d) * 10);
      item.classList.toggle("is-active", i === active);
      item.classList.toggle("is-hover", i === hover && i !== active && !drag);
      item.classList.toggle("is-hidden", Math.abs(d) > Math.min(3.5, total / 2 - 1));
      item.setAttribute("aria-hidden", i !== active);
    });
    [...dots.children].forEach((dot, i) => dot.setAttribute("aria-current", i === active));
  };

  function go(n) {
    pos = Math.round(n);
    hover = -1;
    render();
  }

  listen(root.querySelector(".kx-carousel__prev"), "click", () => go(pos - 1));
  listen(root.querySelector(".kx-carousel__next"), "click", () => go(pos + 1));

  items.forEach((item, i) => {
    listen(item, "pointerenter", (e) => {
      if (e.pointerType !== "mouse" || drag) return;
      hover = i;
      render();
    });
    listen(item, "click", () => { if (!dragged) go(pos + offset(i)); });
  });
  listen(track, "pointerout", (e) => {
    if (items.some((item) => item.contains(e.relatedTarget))) return;
    hover = -1;
    render();
  });

  listen(root, "pointerdown", (e) => {
    dragged = false;
    if (e.button || e.target.closest("button")) return;
    drag = { x: e.clientX, from: pos, id: e.pointerId };
  });

  listen(root, "pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x;
    if (!dragged && Math.abs(dx) < 6) return;
    if (!dragged) {
      dragged = true;
      root.setPointerCapture(e.pointerId);
      root.classList.add("is-dragging");
    }
    pos = drag.from - dx / (items[0].offsetWidth * .65);
    render();
  });

  const release = () => {
    if (!drag) return;
    drag = null;
    root.classList.remove("is-dragging");
    go(pos);
  };
  listen(root, "pointerup", release);
  listen(root, "pointercancel", release);
  listen(root, "pointerleave", () => { if (!dragged) drag = null; });
  listen(root, "dragstart", (e) => e.preventDefault());

  listen(root, "keydown", (e) => {
    const dir = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!dir) return;
    e.preventDefault();
    go(pos + dir);
  });

  listen(root, "wheel", (e) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault();
    if (e.timeStamp < wheelLock) return;
    wheelSum += e.deltaX;
    if (Math.abs(wheelSum) < 40) return;
    go(pos + Math.sign(wheelSum));
    wheelSum = 0;
    wheelLock = e.timeStamp + 250;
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
{t:"range",v:"--kx-height",l:"Height",d:580,min:440,max:820,step:10,u:"px"},
{t:"range",v:"--kx-size",l:"Card Width",d:240,min:150,max:320,step:5,u:"px"},
{t:"range",v:"--kx-radius",l:"Radius",d:22,min:0,max:40,step:1,u:"px"},
{t:"range",v:"--kx-dim",l:"Side Dimming",d:0.12,min:0,max:0.25,step:0.01}
]
},
{
g:"Fan",
f:[
{t:"range",v:"--kx-angle",l:"Spread",d:8,min:4,max:14,step:0.5,u:"deg"},
{t:"range",v:"--kx-arc",l:"Arc Radius",d:4,min:2,max:7,step:0.25},
{t:"range",v:"--kx-speed",l:"Speed",d:600,min:150,max:1200,step:50,u:"ms"}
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