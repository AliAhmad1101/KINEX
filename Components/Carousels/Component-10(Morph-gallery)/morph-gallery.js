const COMPONENT = {

name:"Morph Gallery",
desc:"A full-frame gallery that dissolves softly between images, with thumbnail navigation and autoplay progress.",
cat:"Carousels",

html:`
<section class="kx-carousel kx-carousel--morph" tabindex="0" aria-roledescription="carousel" aria-label="Gallery">
  <ul class="kx-carousel__track" data-count="6" data-src="https://picsum.photos/seed/morph{i}/1600/1000"></ul>
  <button class="kx-carousel__prev" type="button" aria-label="Previous"></button>
  <button class="kx-carousel__next" type="button" aria-label="Next"></button>
  <div class="kx-carousel__dots"></div>
</section>
`,

css:`
.kx-carousel--morph{--_accent:var(--kx-accent,#30D158);--_speed:var(--kx-speed,1200ms);--_auto:var(--kx-auto,5s);--_blur:var(--kx-blur,18px);--_ease:cubic-bezier(.4,0,.2,1);position:relative;box-sizing:border-box;width:100%;height:100%;min-height:var(--kx-height,600px);margin:auto;overflow:hidden;isolation:isolate;container-type:inline-size;background:var(--kx-bg,#0a0a0a);border-radius:var(--kx-radius,20px);user-select:none;touch-action:pan-y;outline:none}
.kx-carousel--morph:focus-visible{box-shadow:inset 0 0 0 2px var(--_accent)}
.kx-carousel--morph .kx-carousel__track{position:absolute;inset:0;margin:0;padding:0;list-style:none}
.kx-carousel--morph .kx-carousel__item{position:absolute;inset:0;overflow:hidden;visibility:hidden}
.kx-carousel--morph .kx-carousel__item.is-previous{visibility:visible;z-index:1}
.kx-carousel--morph .kx-carousel__item.is-active{visibility:visible;z-index:2;animation:kx-morph-in var(--_speed) var(--_ease) both}
.kx-carousel--morph .kx-carousel__item.is-previous img{transform:scale(var(--kx-scale,1.1));filter:blur(var(--_blur))}
.kx-carousel--morph .kx-carousel__item img{display:block;width:100%;height:100%;object-fit:cover;transition:transform var(--_speed) var(--_ease),filter var(--_speed) var(--_ease);-webkit-user-drag:none}
.kx-carousel--morph .kx-carousel__track::after{content:"";position:absolute;inset:55% 0 0;z-index:3;background:linear-gradient(transparent,rgba(0,0,0,.6));pointer-events:none}
.kx-carousel--morph button{padding:0;cursor:pointer}
.kx-carousel--morph button:focus-visible{outline:2px solid var(--_accent);outline-offset:2px}
.kx-carousel--morph .kx-carousel__prev,.kx-carousel--morph .kx-carousel__next{position:absolute;top:50%;left:20px;z-index:4;width:48px;height:48px;margin-top:-24px;border:1px solid rgba(255,255,255,.16);border-radius:50%;background:rgba(10,10,10,.5);color:#fff;backdrop-filter:blur(10px);transition:border-color .2s,color .2s}
.kx-carousel--morph .kx-carousel__next{left:auto;right:20px}
.kx-carousel--morph .kx-carousel__prev:hover,.kx-carousel--morph .kx-carousel__next:hover{border-color:var(--_accent);color:var(--_accent)}
.kx-carousel--morph .kx-carousel__prev::before,.kx-carousel--morph .kx-carousel__next::before{content:"";display:block;width:8px;height:8px;margin:auto;border:solid currentColor;border-width:1.5px 0 0 1.5px;transform:translateX(2px) rotate(-45deg)}
.kx-carousel--morph .kx-carousel__next::before{transform:translateX(-2px) rotate(135deg)}
.kx-carousel--morph .kx-carousel__dots{position:absolute;left:12px;right:12px;bottom:24px;z-index:4;display:flex;justify-content:safe center;gap:12px;padding:4px;overflow-x:auto;scrollbar-width:none}
.kx-carousel--morph .kx-carousel__dots button{position:relative;flex:none;width:clamp(52px,10cqw,100px);aspect-ratio:8/5;overflow:hidden;border:1px solid rgba(255,255,255,.2);border-radius:8px;background:#161616;opacity:.6;transition:opacity .3s,transform .3s}
.kx-carousel--morph .kx-carousel__dots button:hover{opacity:1;transform:translateY(-3px)}
.kx-carousel--morph .kx-carousel__dots button[aria-current="true"]{opacity:1;border-color:var(--_accent)}
.kx-carousel--morph .kx-carousel__dots img{display:block;width:100%;height:100%;object-fit:cover}
.kx-carousel--morph .kx-carousel__dots button::after{content:"";position:absolute;left:0;right:0;bottom:0;height:3px;background:var(--_accent);transform:scaleX(0);transform-origin:left}
.kx-carousel--morph .kx-carousel__dots button[aria-current="true"]::after{animation:kx-morph-progress var(--_auto) linear forwards}
@media (hover:hover){.kx-carousel--morph:has(button:hover) .kx-carousel__dots button::after{animation-play-state:paused}}
@keyframes kx-morph-in{from{opacity:0;filter:blur(var(--_blur)) saturate(1.3);transform:scale(1.08)}}
@keyframes kx-morph-progress{to{transform:scaleX(1)}}
@media (prefers-reduced-motion:reduce){.kx-carousel--morph{--_speed:1ms!important;--_blur:0px!important}.kx-carousel--morph .kx-carousel__dots button::after{animation:none!important}}
`,

on:(el)=>{
  const root = el.matches(".kx-carousel--morph") ? el : el.querySelector(".kx-carousel--morph");
  if (!root) return;
  const track = root.querySelector(".kx-carousel__track"), dots = root.querySelector(".kx-carousel__dots");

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

  const ac = new AbortController();
  const listen = (target, type, fn) => target.addEventListener(type, fn, { signal: ac.signal });
  let active = 0, startX = null;

  const go = (n) => {
    const next = (n + total) % total;
    if (next === active) return;
    items.forEach((item, i) => {
      item.classList.toggle("is-previous", i === active);
      item.classList.toggle("is-active", i === next);
      item.setAttribute("aria-hidden", i !== next);
    });
    active = next;
    [...dots.children].forEach((dot, i) => dot.setAttribute("aria-current", i === active));
    dots.scrollTo({ left: dots.children[active].offsetLeft - dots.clientWidth / 2, behavior: "smooth" });
  };

  dots.replaceChildren(...items.map((item, i) => {
    const dot = document.createElement("button"), thumb = new Image();
    dot.type = "button";
    dot.setAttribute("aria-label", `Go to image ${i + 1}`);
    dot.setAttribute("aria-current", i === 0);
    thumb.src = item.querySelector("img").src;
    thumb.alt = "";
    dot.append(thumb);
    listen(dot, "click", () => go(i));
    return dot;
  }));
  items.forEach((item, i) => { item.classList.toggle("is-active", i === 0); item.setAttribute("aria-hidden", i !== 0); });

  listen(root.querySelector(".kx-carousel__prev"), "click", () => go(active - 1));
  listen(root.querySelector(".kx-carousel__next"), "click", () => go(active + 1));
  listen(dots, "animationend", () => { if (parseFloat(getComputedStyle(root).getPropertyValue("--_auto")) > 0) go(active + 1); });
  listen(root, "keydown", (e) => { const dir = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (dir) { e.preventDefault(); go(active + dir); } });
  listen(root, "dragstart", (e) => e.preventDefault());
  listen(root, "pointerdown", (e) => { startX = e.target.closest("button") ? null : e.clientX; });
  listen(root, "pointerup", (e) => { if (startX !== null && Math.abs(e.clientX - startX) > 40) go(active + (e.clientX < startX ? 1 : -1)); startX = null; });
  listen(root, "pointercancel", () => { startX = null; });

  return () => ac.abort();
},

groups:[
{g:"Appearance",f:[
{t:"color",v:"--kx-accent",l:"Accent",d:"#30D158"},
{t:"color",v:"--kx-bg",l:"Background",d:"#0a0a0a"},
{t:"range",v:"--kx-height",l:"Height",d:600,min:380,max:900,step:10,u:"px"},
{t:"range",v:"--kx-radius",l:"Radius",d:20,min:0,max:40,step:1,u:"px"}
]},
{g:"Motion",f:[
{t:"range",v:"--kx-speed",l:"Dissolve Duration",d:1200,min:400,max:2400,step:100,u:"ms"},
{t:"range",v:"--kx-blur",l:"Dissolve Blur",d:18,min:0,max:40,step:1,u:"px"},
{t:"range",v:"--kx-scale",l:"Morph Zoom",d:1.1,min:1,max:1.25,step:0.01},
{t:"range",v:"--kx-auto",l:"Autoplay Delay (0 = off)",d:5,min:0,max:12,step:0.5,u:"s"}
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