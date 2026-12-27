const COMPONENT = {

name:"Box Carousel",
desc:"A rotating box that turns smoothly between images, with autoplay, drag and arrow keys.",
cat:"Carousels",

html:`
<section class="kx-carousel kx-carousel--box" tabindex="0" aria-roledescription="carousel" aria-label="Gallery">
  <ul class="kx-carousel__track" data-count="6" data-src="https://picsum.photos/seed/box{i}/800/600"></ul>
  <div class="kx-carousel__controls"><button class="kx-carousel__prev" type="button">Prev</button><button class="kx-carousel__next" type="button">Next</button></div>
</section>
`,

css:`
.kx-carousel--box{--_accent:var(--kx-accent,#30D158);--_w:min(var(--kx-size,420px),72cqw);--lift:0px;position:relative;box-sizing:border-box;width:100%;height:100%;min-height:var(--kx-height,520px);margin:auto;overflow:hidden;isolation:isolate;container-type:inline-size;background:var(--kx-bg,#0a0a0a);color:var(--kx-text,#f5f5f7);user-select:none;outline:none}
.kx-carousel--box:focus-visible{box-shadow:inset 0 0 0 2px var(--_accent)}
.kx-carousel--box .kx-carousel__track{position:absolute;inset:0 0 80px;margin:0;padding:0;list-style:none;perspective:var(--kx-depth,1200px);touch-action:pan-y;cursor:grab}
.kx-carousel--box.is-dragging .kx-carousel__track{cursor:grabbing}
.kx-carousel--box .kx-carousel__item{position:absolute;top:50%;left:50%;width:var(--_w);aspect-ratio:4/3;margin:calc(var(--_w) * -.375) 0 0 calc(var(--_w) / -2);overflow:hidden;border-radius:var(--kx-radius,6px);background:#161616;visibility:hidden;backface-visibility:hidden;transform:translateZ(calc(var(--_w) / -2 - var(--lift))) rotateY(var(--a,0deg)) translateZ(calc(var(--_w) / 2))}
.kx-carousel--box .kx-carousel__item.is-visible{visibility:visible}
.kx-carousel--box .kx-carousel__item img{display:block;width:100%;height:100%;object-fit:cover;filter:brightness(var(--light,1));-webkit-user-drag:none}
.kx-carousel--box .kx-carousel__controls{position:absolute;left:0;right:0;bottom:28px;display:flex;justify-content:center;gap:10px}
.kx-carousel--box button{padding:8px 18px;border:1px solid rgba(255,255,255,.16);border-radius:99px;background:none;color:inherit;font:inherit;font-size:14px;cursor:pointer;transition:border-color .2s,color .2s}
.kx-carousel--box button:hover{border-color:var(--_accent);color:var(--_accent)}
.kx-carousel--box button:focus-visible{outline:2px solid var(--_accent);outline-offset:2px}
`,

on:(el)=>{
  const root = el.matches(".kx-carousel--box") ? el : el.querySelector(".kx-carousel--box");
  if (!root) return;
  const track = root.querySelector(".kx-carousel__track");

  if (!track.children.length) for (let i = 1; i <= Number(track.dataset.count); i++) {
    const li = document.createElement("li"), img = new Image();
    li.className = "kx-carousel__item";
    img.src = track.dataset.src.replace("{i}", i);
    img.alt = "";
    li.append(img);
    track.append(li);
  }

  const items = [...track.children], total = items.length;
  if (!total) return;

  const ac = new AbortController(), still = matchMedia("(prefers-reduced-motion: reduce)");
  const listen = (target, type, fn) => target.addEventListener(type, fn, { signal: ac.signal });
  const wrap = (n) => ((n % total) + total) % total;
  let pos = 0, target = 0, velocity = 0, drawn = null, drag = null, hover = false, frame = 0, rested = performance.now();

  const render = () => {
    items.forEach((item, i) => {
      const d = wrap(i - pos + total / 2) - total / 2, seen = Math.abs(d) < 1;
      item.classList.toggle("is-visible", seen);
      item.setAttribute("aria-hidden", i !== wrap(Math.round(pos)));
      if (!seen) return;
      item.style.setProperty("--a", `${d * 90}deg`);
      item.style.setProperty("--light", 1 - Math.abs(d) * .6);
    });
    track.style.setProperty("--lift", `${Math.abs(Math.sin(pos * Math.PI)) * 90}px`);
    drawn = pos;
  };

  const go = (n) => { target = Math.round(n); rested = performance.now(); };

  const tick = (now) => {
    if (!root.isConnected) return destroy();
    const style = getComputedStyle(root);
    const auto = parseFloat(style.getPropertyValue("--kx-auto") || 4);
    const stiffness = parseFloat(style.getPropertyValue("--kx-speed") || .018);

    if (auto && !hover && !drag && !still.matches && now - rested > auto * 1000) go(target + 1);
    if (!drag) {
      velocity = (velocity + (target - pos) * stiffness) * .8;
      pos += velocity;
      if (still.matches || (Math.abs(target - pos) < .0005 && Math.abs(velocity) < .0005)) { pos = target; velocity = 0; }
    }
    if (pos !== drawn) render();
    frame = requestAnimationFrame(tick);
  };

  listen(root.querySelector(".kx-carousel__prev"), "click", () => go(target - 1));
  listen(root.querySelector(".kx-carousel__next"), "click", () => go(target + 1));
  listen(root, "keydown", (e) => { const dir = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (dir) { e.preventDefault(); go(target + dir); } });
  listen(track, "pointerenter", (e) => { hover = e.pointerType === "mouse"; });
  listen(track, "pointerleave", () => { hover = false; rested = performance.now(); });
  listen(track, "dragstart", (e) => e.preventDefault());
  listen(track, "pointerdown", (e) => {
    if (e.button) return;
    drag = { x: e.clientX, from: pos, id: e.pointerId };
    velocity = 0;
    track.setPointerCapture(e.pointerId);
    root.classList.add("is-dragging");
  });
  listen(track, "pointermove", (e) => { if (drag && e.pointerId === drag.id) pos = drag.from - (e.clientX - drag.x) / items[0].offsetWidth; });

  const release = () => {
    if (!drag) return;
    const moved = pos - drag.from;
    go(Math.abs(moved) > .15 ? drag.from + Math.sign(moved) * Math.max(1, Math.round(Math.abs(moved))) : drag.from);
    drag = null;
    root.classList.remove("is-dragging");
  };
  listen(track, "pointerup", release);
  listen(track, "pointercancel", release);

  function destroy() { cancelAnimationFrame(frame); ac.abort(); }

  render();
  frame = requestAnimationFrame(tick);
  return destroy;
},

groups:[
{g:"Appearance",f:[
{t:"color",v:"--kx-accent",l:"Accent",d:"#30D158"},
{t:"color",v:"--kx-bg",l:"Background",d:"#0a0a0a"},
{t:"color",v:"--kx-text",l:"Text",d:"#f5f5f7"},
{t:"range",v:"--kx-height",l:"Height",d:520,min:380,max:800,step:10,u:"px"},
{t:"range",v:"--kx-size",l:"Box Width",d:420,min:220,max:640,step:10,u:"px"},
{t:"range",v:"--kx-radius",l:"Radius",d:6,min:0,max:32,step:1,u:"px"}
]},
{g:"Motion",f:[
{t:"range",v:"--kx-auto",l:"Autoplay Delay (0 = off)",d:4,min:0,max:10,step:0.5},
{t:"range",v:"--kx-speed",l:"Turn Speed",d:0.018,min:0.006,max:0.04,step:0.002},
{t:"range",v:"--kx-depth",l:"Perspective",d:1200,min:600,max:2400,step:100,u:"px"}
]}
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