const COMPONENT = {

name:"Fabric Flow",
desc:"A draggable gallery of pinned cloth images that hang at random angles, swing with scroll speed and ripple on touch.",
cat:"Carousels",

html:`
<section class="kx-carousel kx-carousel--fabric" tabindex="0" aria-roledescription="carousel" aria-label="Gallery">
  <ul class="kx-carousel__track" data-count="8" data-widths="600,840,560,920" data-strips="20" data-src="https://picsum.photos/seed/kinex{i}/{w}/800"></ul>
  <div class="kx-carousel__caption" aria-live="polite"><strong></strong><span></span></div>
</section>
`,

css:`
.kx-carousel--fabric{
  --_bg:var(--kx-bg,#050506);
  --_text:var(--kx-text,#ededf0);
  --_accent:var(--kx-accent,#7c6cff);
  --_radius:var(--kx-radius,4px);
  position:relative;
  box-sizing:border-box;
  width:100%;
  height:var(--kx-height,560px);
  overflow:hidden;
  container-type:inline-size;
  background:var(--_bg);
  color:var(--_text);
  user-select:none;
  touch-action:pan-y;
  cursor:grab;
  outline:none;
}
.kx-carousel--fabric:focus-visible{box-shadow:inset 0 0 0 2px var(--_accent)}
.kx-carousel--fabric.is-dragging{cursor:grabbing}
.kx-carousel--fabric .kx-carousel__track{
  position:absolute;
  inset:0 0 96px;
  margin:0;
  padding:0;
  list-style:none;
}
.kx-carousel--fabric .kx-carousel__item{
  position:absolute;
  top:50%;
  left:50%;
  height:min(var(--kx-size,320px),72cqw);
  aspect-ratio:3/4;
  translate:-50% -50%;
  transform-origin:50% 0;
}
.kx-carousel--fabric .kx-carousel__item > img{
  display:block;
  width:100%;
  height:100%;
  object-fit:cover;
  border-radius:var(--_radius);
  -webkit-user-drag:none;
}
.kx-carousel--fabric .is-cloth > img{opacity:0}
.kx-carousel--fabric .kx-cloth{
  position:absolute;
  inset:0;
  display:flex;
}
.kx-carousel--fabric .kx-cloth span{
  position:relative;
  flex:none;
  height:100%;
  margin-right:-1px;
  background-repeat:no-repeat;
}
.kx-carousel--fabric .kx-cloth span:first-child{border-radius:var(--_radius) 0 0 var(--_radius)}
.kx-carousel--fabric .kx-cloth span:last-child{margin-right:0;border-radius:0 var(--_radius) var(--_radius) 0}
.kx-carousel--fabric .kx-cloth i{
  position:absolute;
  inset:0;
  opacity:0;
  border-radius:inherit;
}
.kx-carousel--fabric .kx-pin{
  position:absolute;
  top:calc(var(--kx-pin,8px) / -2);
  left:calc(50% - var(--kx-pin,8px) / 2);
  width:var(--kx-pin,8px);
  height:var(--kx-pin,8px);
  border-radius:50%;
  background:var(--_accent);
  box-shadow:0 2px 6px rgba(0,0,0,.5);
}
.kx-carousel--fabric .kx-carousel__caption{
  position:absolute;
  left:16px;
  right:16px;
  bottom:28px;
  display:grid;
  gap:4px;
  text-align:center;
  pointer-events:none;
}
.kx-carousel--fabric .kx-carousel__caption strong{
  font-size:clamp(20px,4cqw,30px);
  font-weight:500;
  letter-spacing:-.02em;
}
.kx-carousel--fabric .kx-carousel__caption span{font-size:14px;opacity:.55}
`,

on:(el)=>{
  const root = el.matches(".kx-carousel--fabric") ? el : el.querySelector(".kx-carousel--fabric");
  if (!root) return;
  const track = root.querySelector(".kx-carousel__track");
  const title = root.querySelector(".kx-carousel__caption strong");
  const meta = root.querySelector(".kx-carousel__caption span");
  const count = Number(track.dataset.strips) || 20;

  if (!track.children.length) {
    const widths = track.dataset.widths.split(",");
    for (let i = 1; i <= Number(track.dataset.count); i++) {
      const li = document.createElement("li");
      const img = new Image();
      li.className = "kx-carousel__item";
      img.src = track.dataset.src.replace("{i}", i).replace("{w}", widths[(i - 1) % widths.length]);
      img.alt = "";
      li.append(img);
      track.append(li);
    }
  }

  const cards = [...track.querySelectorAll(".kx-carousel__item")].map((item) => {
    let cloth = item.querySelector(".kx-cloth");
    if (!cloth) {
      cloth = document.createElement("div");
      cloth.className = "kx-cloth";
      cloth.setAttribute("aria-hidden", "true");
      for (let j = 0; j < count; j++) cloth.appendChild(document.createElement("span")).append(document.createElement("i"));
      item.append(cloth);
    }
    let pin = item.querySelector(".kx-pin");
    if (!pin) {
      pin = document.createElement("b");
      pin.className = "kx-pin";
      pin.setAttribute("aria-hidden", "true");
      item.append(pin);
    }
    return {
      item,
      pin,
      tilt: (Math.random() < .5 ? -1 : 1) * (.35 + Math.random() * .65),
      drop: Math.random() * 2 - 1,
      angle: 0,
      spin: 0,
      img: item.querySelector("img"),
      strips: [...cloth.children],
      y: new Float32Array(count + 1),
      v: new Float32Array(count + 1),
      x: 0,
      w: 0
    };
  });
  if (!cards.length) return;

  const ac = new AbortController();
  const listen = (target, type, fn, options) =>
    target.addEventListener(type, fn, { signal: ac.signal, ...options });
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  let index = Math.floor((cards.length - 1) / 2);
  let pos = 0, target = 0, speed = 0, shown = -1;
  let drag = null, dragged = false, snapAt = 0;
  let frame = 0, last = 0;

  const read = (style, name, fallback) => {
    const n = parseFloat(style.getPropertyValue(name));
    return Number.isFinite(n) ? n : fallback;
  };
  const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
  const nearest = (p) =>
    cards.reduce((best, c, i) => Math.abs(c.x - p) < Math.abs(cards[best].x - p) ? i : best, 0);

  const wake = () => {
    if (!frame) frame = requestAnimationFrame(tick);
  };

  const go = (i) => {
    index = clamp(i, 0, cards.length - 1);
    target = cards[index].x;
    snapAt = 0;
    wake();
  };

  const layout = () => {
    const gap = read(getComputedStyle(root), "--kx-gap", 28);
    let x = 0;
    cards.forEach((card) => {
      const { item, img, strips } = card;
      const h = item.offsetHeight;
      const ratio = img.naturalWidth ? img.naturalWidth / img.naturalHeight : .75;
      const w = h * clamp(ratio, .6, 1.4);
      item.style.width = w + "px";
      card.w = w;
      card.x = x + w / 2;
      x += w + gap;

      if (!img.naturalWidth) return;
      const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
      const bw = img.naturalWidth * scale;
      const bh = img.naturalHeight * scale;
      const sw = w / count;
      strips.forEach((strip, j) => {
        strip.style.width = sw + (j < count - 1 ? 1 : 0) + "px";
        strip.style.backgroundImage = `url("${img.currentSrc || img.src}")`;
        strip.style.backgroundSize = `${bw}px ${bh}px`;
        strip.style.backgroundPosition = `${(w - bw) / 2 - j * sw}px ${(h - bh) / 2}px`;
      });
      item.classList.add("is-cloth");
    });
    pos = target = cards[index].x;
    wake();
  };

  const caption = (i) => {
    if (i === shown) return;
    shown = i;
    const { item, img } = cards[i];
    title.textContent = item.dataset.title || img.alt || String(i + 1).padStart(2, "0");
    meta.textContent = item.dataset.caption || `${i + 1} / ${cards.length}`;
  };

  function tick(now) {
    frame = 0;
    if (!root.isConnected) return destroy();
    const steps = clamp(Math.round((now - (last || now)) / 16.7), 1, 3);
    last = now;

    const style = getComputedStyle(root);
    const calm = still.matches;
    const wind = calm ? 0 : read(style, "--kx-wind", 3);
    const flow = calm ? 0 : read(style, "--kx-flow", 1);
    const tension = read(style, "--kx-tension", .22);
    const damping = read(style, "--kx-damping", .9);
    const shade = read(style, "--kx-shade", 1);
    const hang = read(style, "--kx-hang", 3);

    if (snapAt && now > snapAt && !drag) go(nearest(target));

    let energy = 0;
    for (let s = 0; s < steps; s++) {
      const before = pos;
      pos += (target - pos) * (calm ? 1 : .11);
      speed += ((pos - before) - speed) * .2;
      const amp = wind + Math.min(Math.abs(speed) * flow * 1.6, 34);

      cards.forEach((card) => {
        const { y, v } = card;
        const left = card.x - pos - card.w / 2;
        const rest = (j) => Math.sin((left + j * card.w / count) / 95 + now * .0022) * amp;
        for (let j = 0; j <= count; j++) {
          const a = Math.max(j - 1, 0);
          const b = Math.min(j + 1, count);
          const off = y[j] - rest(j);
          const near = (y[a] - rest(a) + y[b] - rest(b)) / 2;
          v[j] = (v[j] + (near - off) * tension - off * .06) * damping;
        }
        for (let j = 0; j <= count; j++) {
          y[j] += v[j];
          energy = Math.max(energy, Math.abs(v[j]));
        }

        const sway = Math.sin(now * .0011 + card.tilt * 9) * wind * .15;
        const trail = calm ? 0 : clamp(speed * .3, -8, 8);
        card.spin = (card.spin + (card.tilt * hang + sway - trail - card.angle) * .018) * .94;
        card.angle += card.spin;
        energy = Math.max(energy, Math.abs(card.spin));
      });
    }

    cards.forEach((card) => {
      const x = card.x - pos;
      card.item.style.transform = `translate(${x}px,${card.drop * hang * 6}px) rotate(${card.angle}deg)`;
      card.pin.style.translate = `0 ${card.y[Math.round(count / 2)]}px`;
      const sw = card.w / count;
      card.strips.forEach((strip, j) => {
        const slope = (card.y[j + 1] - card.y[j]) / sw;
        strip.style.transform = `translateY(${(card.y[j] + card.y[j + 1]) / 2}px) skewY(${Math.atan(slope)}rad)`;
        const light = strip.firstChild.style;
        light.background = slope > 0 ? "#000" : "#fff";
        light.opacity = Math.min(Math.abs(slope) * shade * (slope > 0 ? 1.4 : .7), .5);
      });
    });

    caption(nearest(pos));

    if (wind || drag || snapAt || energy > .02 || Math.abs(target - pos) > .1) wake();
  }

  const end = () => {
    if (!drag) return;
    drag = null;
    root.classList.remove("is-dragging");
    if (dragged) go(nearest(target + speed * 10));
  };

  listen(root, "pointerdown", (e) => {
    if (e.button) return;
    dragged = false;
    snapAt = 0;
    drag = { x: e.clientX, from: pos, id: e.pointerId };
  });

  listen(root, "pointermove", (e) => {
    if (drag && e.pointerId === drag.id) {
      const dx = e.clientX - drag.x;
      if (!dragged && Math.abs(dx) > 6) {
        dragged = true;
        root.setPointerCapture(e.pointerId);
        root.classList.add("is-dragging");
      }
      if (dragged) target = clamp(drag.from - dx, cards[0].x - 80, cards[cards.length - 1].x + 80);
    } else if (!still.matches) {
      const card = cards.find((c) => c.item.contains(e.target));
      if (!card) return;
      const box = card.item.getBoundingClientRect();
      const at = (e.clientX - box.left) / box.width * count;
      const push = clamp(e.movementY * .35 + e.movementX * .2, -6, 6);
      for (let j = 0; j <= count; j++) card.v[j] += push * Math.exp(-((j - at) ** 2) / 8);
      card.spin -= clamp(e.movementX, -12, 12) * .012;
    }
    wake();
  });

  listen(root, "pointerup", (e) => {
    const card = cards.findIndex((c) => c.item.contains(e.target));
    const tap = drag && !dragged;
    end();
    if (tap && card > -1) go(card);
  });
  listen(root, "pointercancel", end);
  listen(root, "pointerleave", () => { if (!dragged) drag = null; });
  listen(root, "dragstart", (e) => e.preventDefault());

  listen(root, "keydown", (e) => {
    const to = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: cards.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    go(to);
  });

  listen(root, "wheel", (e) => {
    const delta = (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * (e.deltaMode ? 40 : 1);
    const min = cards[0].x;
    const max = cards[cards.length - 1].x;
    if (e.ctrlKey || !delta || (delta < 0 && target <= min) || (delta > 0 && target >= max)) return;
    e.preventDefault();
    target = clamp(target + delta, min, max);
    index = nearest(target);
    snapAt = performance.now() + 160;
    wake();
  }, { passive: false });

  const resize = new ResizeObserver(layout);
  const restyle = new MutationObserver(layout);
  resize.observe(root);
  cards.forEach(({ item, img }) => {
    resize.observe(item.firstElementChild);
    listen(img, "load", layout);
  });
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
{t:"color",v:"--kx-bg",l:"Background",d:"#050506"},
{t:"color",v:"--kx-text",l:"Text",d:"#ededf0"},
{t:"color",v:"--kx-accent",l:"Accent",d:"#7c6cff"},
{t:"range",v:"--kx-height",l:"Height",d:560,min:420,max:800,step:10,u:"px"},
{t:"range",v:"--kx-size",l:"Card Height",d:320,min:180,max:480,step:10,u:"px"},
{t:"range",v:"--kx-gap",l:"Gap",d:28,min:8,max:80,step:2,u:"px"},
{t:"range",v:"--kx-radius",l:"Radius",d:4,min:0,max:32,step:1,u:"px"}
]
},
{
g:"Fabric",
f:[
{t:"range",v:"--kx-hang",l:"Hang Tilt",d:3,min:0,max:8,step:0.5},
{t:"range",v:"--kx-pin",l:"Pin Size",d:8,min:0,max:16,step:1,u:"px"},
{t:"range",v:"--kx-wind",l:"Breeze",d:3,min:0,max:12,step:0.5},
{t:"range",v:"--kx-flow",l:"Drag Ripple",d:1,min:0,max:2.5,step:0.1},
{t:"range",v:"--kx-tension",l:"Tension",d:0.22,min:0.05,max:0.4,step:0.01},
{t:"range",v:"--kx-damping",l:"Damping",d:0.9,min:0.75,max:0.97,step:0.01},
{t:"range",v:"--kx-shade",l:"Fold Shading",d:1,min:0,max:2,step:0.1}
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