const COMPONENT = {

name:"Scroll Wheel",
desc:"Scroll, drag or arrow through a curved wheel of captions with a synced image preview.",
cat:"Carousels",

html:`
<section class="kx-carousel kx-carousel--wheel" tabindex="0" aria-roledescription="carousel" aria-label="Carousel">
  <ul class="kx-carousel__track" data-count="10" data-src="https://picsum.photos/400/600?random={i}"></ul>
  <button class="kx-carousel__prev" type="button" aria-label="Previous"></button>
  <button class="kx-carousel__next" type="button" aria-label="Next"></button>
</section>
`,

css:`
.kx-carousel--wheel{
  --_accent:var(--kx-accent, #30D158);
  --_bg:var(--kx-bg,#0b0b0d);
  --_text:var(--kx-text,#ededf0);
  --_radius:var(--kx-radius,18px);
  --_speed:var(--kx-speed,600ms);
  --_curve:var(--kx-curve,260px);
  --_step:var(--kx-step,14deg);
  --_tilt:var(--kx-tilt,.7);
  --_scale:var(--kx-scale,.07);
  --_opacity:var(--kx-opacity,.22);
  --_blur:var(--kx-blur,1.2px);
  --_shadow:var(--kx-shadow,0 30px 60px -20px rgba(0,0,0,.7));
  --_ease:cubic-bezier(.22,1,.36,1);
  --_pad:clamp(16px,5%,56px);

  position:relative;
  box-sizing:border-box;

  width:100%;
  height:100%;
  min-height:var(--kx-height,480px);

  overflow:hidden;
  container-type:inline-size;

  background:var(--_bg);
  color:var(--_text);
  border-radius:var(--_radius);
  font-family:inherit;

  user-select:none;
  touch-action:pan-y;

  cursor:grab;
  outline:none;
}
.kx-carousel--wheel:focus-visible{box-shadow:inset 0 20px 50px rgba (0,0,0,.45)}
.kx-carousel--wheel.is-dragging{cursor:grabbing;--_speed:0ms}
.kx-carousel--wheel .kx-carousel__track{
  position:absolute;
  inset:0;
  margin:0;
  padding:0;
  list-style:none;
}
.kx-carousel--wheel .kx-carousel__item{--d:0;--ad:0;--_a:calc(var(--d) * var(--_step))}
.kx-carousel--wheel .kx-carousel__caption{
  position:absolute;
  left:var(--_pad);
  top:50%;
  max-width:calc(52% - var(--_pad) - 24px);
  height:48px;
  margin:-24px 0 0;
  padding:0 0 0 70px;
  overflow:hidden;
  white-space:nowrap;
  text-overflow:ellipsis;
  border:0;
  background:none;
  color:var(--_text);
  font-family:inherit;
  font-size:clamp(20px,5cqw,34px);
  font-weight:500;
  line-height:48px;
  letter-spacing:-.02em;
  cursor:pointer;
  transform-origin:left center;
  transform:
    translate3d(calc((cos(var(--_a)) - 1) * var(--_curve)),calc(sin(var(--_a)) * var(--_curve)),0)
    rotate(calc(var(--_a) * var(--_tilt)))
    scale(calc(1 - min(var(--ad),4) * var(--_scale)));
  :calc(1 - var(--ad) * var(--_opacity));
  filter:blur(calc(var(--ad) * vopacityar(--_blur)));
  transition:transform var(--_speed) var(--_ease),opacity var(--_speed) var(--_ease),filter var(--_speed) var(--_ease),color var(--_speed);
}
.kx-carousel--wheel .kx-carousel__caption::before{
  content:"";
  position:absolute;
  left:0;
  top:14px;
  width:2px;
  height:18px;
  border-radius:3px;
  background:var(--_accent);
  transform:scaleY(0);
  transition:transform var(--_speed) var(--_ease);
}
.kx-carousel--wheel .is-active .kx-carousel__caption{color:var(--_accent)}
.kx-carousel--wheel .is-active .kx-carousel__caption::before{transform:scaleY(1)}
.kx-carousel--wheel .is-hidden .kx-carousel__caption{visibility:hidden}
.kx-carousel--wheel .kx-carousel__item img{
  position:absolute;
  right:clamp(16px,8%,120px);
  top:10%;
  width:min(48% - var(--_pad),340px);
  height:80%;
  object-fit:cover;
  border-radius:var(--_radius);
  box-shadow:var(--_shadow);
  opacity:0;
  transform:translate3d(0,calc(var(--d) * 24px),0) scale(.94);
  pointer-events:none;
  transition:transform var(--_speed) var(--_ease),opacity var(--_speed) var(--_ease);
}
.kx-carousel--wheel .kx-carousel__item.is-active img{opacity:1;transform:none}
.kx-carousel--wheel .kx-carousel__prev,
.kx-carousel--wheel .kx-carousel__next{
  position:absolute;
  bottom:16px;
  left:var(--_pad);
  width:36px;
  height:36px;
  padding:0;
  border:1px solid rgba(127,127,127,.25);
  border-radius:50%;
  background:var(--_bg);
  color:var(--_text);
  cursor:pointer;
  transition:border-color .2s,opacity .2s;
}
.kx-carousel--wheel .kx-carousel__next{left:calc(var(--_pad) + 44px)}
.kx-carousel--wheel .kx-carousel__prev::before,
.kx-carousel--wheel .kx-carousel__next::before{
  content:"";
  display:block;
  width:7px;
  height:7px;
  margin:auto;
  border:solid currentColor;
  border-width:1.5px 0 0 1.5px;
  transform:translateY(2px) rotate(45deg);
}
.kx-carousel--wheel .kx-carousel__next::before{transform:translateY(-2px) rotate(225deg)}
.kx-carousel--wheel button:hover{border-color:var(--_accent)}
.kx-carousel--wheel button:focus-visible{outline:2px solid var(--_accent);outline-offset:2px}
.kx-carousel--wheel button:disabled{opacity:.3;cursor:default}
@media (prefers-reduced-motion:reduce){
  .kx-carousel--wheel{--_speed:0ms!important}
}
`,
on:(el)=>{

  const track = el.querySelector(".kx-carousel__track");
  const prev = el.querySelector(".kx-carousel__prev");
  const next = el.querySelector(".kx-carousel__next");
  const pad = (n) => String(n).padStart(2, "0");
 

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
  const last = items.length - 1;
  if (last < 0) return;

  const captions = items.map((item, i) => {
    let caption = item.querySelector(".kx-carousel__caption");

    if (!caption) {
      caption = document.createElement("button");
      caption.type = "button";
      caption.className = "kx-carousel__caption";
      caption.textContent =
        item.dataset.caption ||
        item.querySelector("img")?.alt ||
        pad(i + 1);

      item.append(caption);
    }

    return caption;
  });

  const ac = new AbortController();

  const on = (target, type, fn, options) =>
    target.addEventListener(type, fn, {
      signal: ac.signal,
      ...options
    });

  const clamp = (v) => Math.min(last, Math.max(0, v));

  let pos = Math.floor(last / 2);
  let drag = null;
  let dragged = false;
  let wheelSum = 0;
  let wheelTime = 0;

  const render = () => {

    const active = Math.round(pos);

    items.forEach((item, i) => {

      const d = i - pos;

      item.style.setProperty("--d", d);
      item.style.setProperty("--ad", Math.abs(d));

      item.classList.toggle("is-active", i === active);
      item.classList.toggle("is-hidden", Math.abs(d) > 4);

      captions[i].tabIndex = i === active ? 0 : -1;
      captions[i].setAttribute("aria-current", i === active);

    });

    prev.disabled = active === 0;
    next.disabled = active === last;

  };

  const go = (i) => {

    pos = clamp(Math.round(i));

    render();

  };

  on(prev, "click", () => go(pos - 1));
  on(next, "click", () => go(pos + 1));

  captions.forEach((caption, i) =>

    on(caption, "click", () => {

      if (!dragged) go(i);

    })

  );

  on(el, "keydown", (e) => {

    const to = {

      ArrowUp: pos - 1,
      ArrowDown: pos + 1,
      Home: 0,
      End: last

    }[e.key];

    if (to === undefined) return;

    e.preventDefault();

    go(to);

    if (captions.includes(document.activeElement)) {

      captions[pos].focus({ preventScroll: true });

    }

  });

  on(el, "wheel", (e) => {

    const dir = Math.sign(e.deltaY);

    if (
      !dir ||
      e.ctrlKey ||
      (dir < 0 && pos <= 0) ||
      (dir > 0 && pos >= last)
    ) return;

    e.preventDefault();

    if (
      e.timeStamp - wheelTime > 200 ||
      Math.sign(wheelSum) !== dir
    ) {

      wheelSum = 0;

    }

    wheelTime = e.timeStamp;

    wheelSum += e.deltaY * (e.deltaMode ? 40 : 1);

    if (Math.abs(wheelSum) < 40) return;

    wheelSum = 0;

    go(pos + dir);

  }, { passive: false });

  on(el, "pointerdown", (e) => {

    dragged = false;

    if (
      e.button ||
      e.target.closest(".kx-carousel__prev,.kx-carousel__next")
    ) return;

    drag = {

      y: e.clientY,
      pos,
      id: e.pointerId

    };

  });

  on(el, "pointermove", (e) => {

    if (!drag || e.pointerId !== drag.id) return;

    const dy = e.clientY - drag.y;

    if (!dragged && Math.abs(dy) < 6) return;

    if (!dragged) {

      dragged = true;

      el.setPointerCapture(e.pointerId);

      el.classList.add("is-dragging");

    }

    pos = clamp(drag.pos - dy / 60);

    render();

  });

  const end = () => {

    if (!drag) return;

    drag = null;

    el.classList.remove("is-dragging");

    go(pos);

  };

  on(el, "pointerup", end);
  on(el, "pointercancel", end);

  on(el, "pointerleave", () => {

    if (!dragged) drag = null;

  });

  render();

  return () => ac.abort();

},


groups:[
{
g:"Appearance",
f:[
{t:"color",v:"--kx-accent",l:"Accent"},
{t:"color",v:"--kx-bg",l:"Background"},
{t:"color",v:"--kx-text",l:"Text"},
{t:"range",v:"--kx-radius",l:"Radius",min:0,max:40,step:1,u:"px"},
{t:"range",v:"--kx-height",l:"Height",min:360,max:720,step:10,u:"px"}
]
},
{
g:"Wheel",
f:[
{t:"range",v:"--kx-curve",l:"Curve",min:160,max:420,step:10,u:"px"},
{t:"range",v:"--kx-step",l:"Spacing",min:10,max:22,step:1,u:"deg"},
{t:"range",v:"--kx-tilt",l:"Tilt",min:0,max:1.5,step:0.1},
{t:"range",v:"--kx-scale",l:"Shrink",min:0,max:0.15,step:0.01},
{t:"range",v:"--kx-opacity",l:"Fade",min:0.05,max:0.4,step:0.01},
{t:"range",v:"--kx-blur",l:"Blur",min:0,max:4,step:0.2,u:"px"},
{t:"range",v:"--kx-speed",l:"Speed",min:150,max:1200,step:50,u:"ms"}
]
}
],

};
// ---------- TEMP LOADER (Testing Only) ----------

const style = document.createElement("style");
style.textContent = COMPONENT.css;
document.head.appendChild(style);

document.querySelectorAll("[data-kinex]").forEach(el => {

    el.innerHTML = COMPONENT.html;

    COMPONENT.on(el);

});
