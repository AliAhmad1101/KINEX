const COMPONENT = {

name:"Horizon Reel",
desc:"An endless reel of frames that sit flat at the centre, bend toward the viewer and dissolve at the edges.",
cat:"Carousels",

html:`
<section class="kx-carousel kx-carousel--horizon" tabindex="0" aria-roledescription="carousel" aria-label="Featured frames">
  <h2 class="kx-carousel__title">Every moment,<em>in motion.</em></h2>
  <ul class="kx-carousel__track" data-count="7" data-src="https://picsum.photos/seed/horizon{i}/900/560"></ul>
  <div class="kx-carousel__stage" aria-hidden="true"></div>
  <p class="kx-carousel__caption">Frames drift in from one edge, settle at the centre and fade away round the other.</p>
</section>
`,

css:`
.kx-carousel--horizon{
  --_accent:var(--kx-accent,#30D158);
  --_bg:var(--kx-bg,#0a0a0a);
  --_text:var(--kx-text,#f5f5f7);
  --_radius:var(--kx-radius,14px);
  --_fade:var(--kx-fade,24%);
  position:relative;
  box-sizing:border-box;
  display:flex;
  flex-direction:column;
  justify-content:center;
  align-items:center;
  width:100%;
  height:100%;
  min-height:var(--kx-height,640px);
  margin:auto;
  overflow:hidden;
  isolation:isolate;
  background:var(--_bg);
  color:var(--_text);
  text-align:center;
  user-select:none;
  touch-action:pan-y;
  cursor:grab;
  outline:none;
}
.kx-carousel--horizon:focus-visible{box-shadow:inset 0 0 0 2px var(--_accent)}
.kx-carousel--horizon.is-dragging{cursor:grabbing}
.kx-carousel--horizon .kx-carousel__title{
  margin:0;
  padding:0 16px;
  font-size:clamp(30px,5vw,58px);
  font-weight:600;
  line-height:1.05;
  letter-spacing:-.035em;
}
.kx-carousel--horizon .kx-carousel__title em{
  display:block;
  font-style:normal;
  color:var(--_accent);
}
.kx-carousel--horizon .kx-carousel__caption{
  max-width:36ch;
  margin:0;
  padding:0 16px;
  font-size:15px;
  line-height:1.6;
  opacity:.55;
}
.kx-carousel--horizon .kx-carousel__track{display:none}
.kx-carousel--horizon .kx-carousel__stage{
  position:relative;
  flex:none;
  width:100%;
  margin:12px 0;
}
.kx-carousel--horizon .kx-carousel__stage::after{
  content:"";
  position:absolute;
  inset:-30px 0;
  z-index:1;
  pointer-events:none;
  background:linear-gradient(90deg,var(--_bg),transparent var(--_fade),transparent calc(100% - var(--_fade)),var(--_bg));
}
.kx-carousel--horizon .kx-carousel__stage span{
  position:absolute;
  top:50%;
  left:50%;
  background-repeat:no-repeat;
  backface-visibility:hidden;
}
.kx-carousel--horizon .kx-carousel__stage .is-first{border-radius:var(--_radius) 0 0 var(--_radius)}
.kx-carousel--horizon .kx-carousel__stage .is-last{border-radius:0 var(--_radius) var(--_radius) 0}
`,

on:(el)=>{
  const root = el.matches(".kx-carousel--horizon") ? el : el.querySelector(".kx-carousel--horizon");
  if (!root) return;
  const track = root.querySelector(".kx-carousel__track");
  const stage = root.querySelector(".kx-carousel__stage");
  const STRIPS = 16;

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

  const images = [...track.querySelectorAll("img")];
  if (!images.length) return;

  const ac = new AbortController();
  const listen = (target, type, fn) => target.addEventListener(type, fn, { signal: ac.signal });
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const read = (style, name, fallback) => {
    const n = parseFloat(style.getPropertyValue(name));
    return Number.isFinite(n) ? n : fallback;
  };

  let frames = [];
  let width = 0, w = 0, h = 0, step = 0;
  let offset = 0, velocity = 0, drag = null;
  let frame = 0, last = 0;

  const wake = () => {
    if (!frame) frame = requestAnimationFrame(tick);
  };

  const layout = () => {
    const style = getComputedStyle(root);
    width = stage.clientWidth;
    if (!width) return;
    h = Math.max(100, Math.min(read(style, "--kx-size", 200), width * .3));
    w = h * 1.6;
    step = w + read(style, "--kx-gap", 14);
    stage.style.height = h * 1.9 + "px";
    stage.style.perspective = width * .6 + "px";

    const total = Math.max(images.length, Math.ceil(width * 1.8 / step) + 1);
    const sw = w / STRIPS;

    stage.replaceChildren();
    frames = Array.from({ length: total }, (_, i) => {
      const img = images[i % images.length];
      const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight) || 0;
      const bw = img.naturalWidth * scale;
      const bh = img.naturalHeight * scale;

      return Array.from({ length: STRIPS }, (_, j) => {
        const strip = document.createElement("span");
        if (j === 0) strip.className = "is-first";
        if (j === STRIPS - 1) strip.className = "is-last";
        strip.style.width = sw + (j < STRIPS - 1 ? .8 : 0) + "px";
        strip.style.height = h + "px";
        strip.style.margin = `${-h / 2}px 0 0 ${-sw / 2}px`;
        if (scale) {
          strip.style.backgroundImage = `url("${img.currentSrc || img.src}")`;
          strip.style.backgroundSize = `${bw}px ${bh}px`;
          strip.style.backgroundPosition = `${(w - bw) / 2 - j * sw}px ${(h - bh) / 2}px`;
        }
        stage.append(strip);
        return strip;
      });
    });
    wake();
  };

  const render = (bend) => {
    const radius = width / 2 / Math.sin(bend * Math.PI / 180);
    const loop = frames.length * step;
    const sw = w / STRIPS;

    frames.forEach((strips, i) => {
      const centre = ((i * step - offset) % loop + loop * 1.5) % loop - loop / 2;
      strips.forEach((strip, j) => {
        const arc = centre - w / 2 + (j + .5) * sw;
        const angle = arc / radius;
        const visible = Math.abs(angle) < 1.2 && Math.abs(arc) < width * .8;
        strip.style.visibility = visible ? "" : "hidden";
        if (!visible) return;
        strip.style.transform = `translate3d(${radius * Math.sin(angle)}px,0,${radius * (1 - Math.cos(angle))}px) rotateY(${-angle}rad)`;
      });
    });
  };

  function tick(now) {
    frame = 0;
    if (!root.isConnected) return destroy();
    const dt = Math.min((now - (last || now)) / 1000, .05);
    last = now;

    const style = getComputedStyle(root);
    const speed = still.matches ? 0 : read(style, "--kx-speed", 40);
    const bend = Math.max(1, read(style, "--kx-bend", 45));

    if (!drag) {
      velocity *= Math.pow(.04, dt);
      offset += (speed + velocity) * dt;
    }
    render(bend);

    if (speed || drag || Math.abs(velocity) > 1) wake();
  }

  listen(root, "pointerdown", (e) => {
    if (e.button) return;
    drag = { x: e.clientX, time: e.timeStamp, id: e.pointerId };
    velocity = 0;
    root.setPointerCapture(e.pointerId);
    root.classList.add("is-dragging");
    wake();
  });

  listen(root, "pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x;
    const dt = Math.max(e.timeStamp - drag.time, 8) / 1000;
    offset -= dx;
    velocity = Math.max(-1600, Math.min(1600, -dx / dt));
    drag.x = e.clientX;
    drag.time = e.timeStamp;
    wake();
  });

  const release = (e) => {
    if (!drag) return;
    if (e.timeStamp - drag.time > 80) velocity = 0;
    drag = null;
    root.classList.remove("is-dragging");
    wake();
  };
  listen(root, "pointerup", release);
  listen(root, "pointercancel", release);

  listen(root, "keydown", (e) => {
    const dir = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!dir) return;
    e.preventDefault();
    velocity = dir * 700;
    wake();
  });

  images.forEach((img) => listen(img, "load", layout));
  const resize = new ResizeObserver(() => {
    if (stage.clientWidth !== width) layout();
  });
  resize.observe(stage);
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
{t:"range",v:"--kx-height",l:"Height",d:640,min:480,max:900,step:10,u:"px"},
{t:"range",v:"--kx-size",l:"Frame Height",d:200,min:120,max:300,step:10,u:"px"},
{t:"range",v:"--kx-gap",l:"Gap",d:14,min:4,max:48,step:2,u:"px"},
{t:"range",v:"--kx-radius",l:"Radius",d:14,min:0,max:32,step:1,u:"px"},
{t:"range",v:"--kx-fade",l:"Edge Dissolve",d:24,min:0,max:40,step:1,u:"%"}
]
},
{
g:"Motion",
f:[
{t:"range",v:"--kx-speed",l:"Speed",d:40,min:0,max:160,step:5},
{t:"range",v:"--kx-bend",l:"Curve",d:45,min:5,max:60,step:1}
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