const COMPONENT = {

name:"Curve Marquee",
desc:"A curved 3D wall of counter-scrolling image columns with pointer parallax and hover focus.",
cat:"Marquees",

html:`
<section class="kx-marquee kx-marquee--curve" aria-label="Image marquee">
  <div class="kx-marquee__track" data-columns="7" data-count="21" data-src="https://picsum.photos/400/520?random={i}"></div>
</section>
`,

css:`
.kx-marquee--curve{
  --_bg:var(--kx-bg,#050506);
  --_accent:var(--kx-accent,#7c6cff);
  --_size:var(--kx-size,190px);
  --_gap:var(--kx-gap,16px);
  --_radius:var(--kx-radius,14px);
  --_speed:var(--kx-speed,40s);
  --_curve:var(--kx-curve,9deg);
  --_tilt:var(--kx-tilt,8deg);
  --_angle:var(--kx-angle,-6deg);
  --_opacity:var(--kx-opacity,.65);
  --_scale:var(--kx-scale,1.04);
  position:relative;
  box-sizing:border-box;
  width:100%;
  height:var(--kx-height,560px);
  overflow:hidden;
  isolation:isolate;
  background:var(--_bg);
  perspective:1200px;
}
.kx-marquee--curve::after{
  content:"";
  position:absolute;
  inset:0;
  z-index:1;
  pointer-events:none;
  background:
    linear-gradient(var(--_bg),transparent 22%,transparent 78%,var(--_bg)),
    linear-gradient(90deg,var(--_bg),transparent 16%,transparent 84%,var(--_bg));
}
.kx-marquee--curve .kx-marquee__track{display:contents}
.kx-marquee--curve .kx-marquee__col{
  --_r:calc((var(--_size) + var(--_gap)) / (2 * sin(var(--_curve) / 2)));
  --_a:calc(var(--n) * var(--_curve));
  position:absolute;
  top:-20%;
  left:calc(50% - var(--_size) / 2);
  width:var(--_size);
  height:140%;
  transform:
    rotateX(calc(var(--_tilt) - var(--py,0) * 3deg))
    rotateY(calc(var(--px,0) * 4deg))
    rotateZ(var(--_angle))
    translate3d(calc(sin(var(--_a)) * var(--_r)),0,calc((1 - cos(var(--_a))) * var(--_r)))
    rotateY(calc(var(--_a) * -1));
  transition:transform .8s cubic-bezier(.22,1,.36,1);
}
.kx-marquee--curve .kx-marquee__lane{
  animation:kx-marquee-curve calc(var(--_speed) * var(--k)) linear infinite;
  animation-delay:calc(var(--_speed) * var(--o) * -1);
}
.kx-marquee--curve .kx-marquee__col:nth-child(even) .kx-marquee__lane{animation-direction:reverse}
.kx-marquee--curve .kx-marquee__col:hover .kx-marquee__lane{animation-play-state:paused}
.kx-marquee--curve .kx-marquee__item{
  margin:0 0 var(--_gap);
  aspect-ratio:10/13;
  overflow:hidden;
  border-radius:var(--_radius);
  opacity:var(--_opacity);
  box-shadow:var(--kx-shadow,0 18px 40px -18px rgba(0,0,0,.8));
  transition:opacity .35s,transform .35s cubic-bezier(.22,1,.36,1),box-shadow .35s;
}
.kx-marquee--curve .kx-marquee__item img{
  display:block;
  width:100%;
  height:100%;
  object-fit:cover;
}
.kx-marquee--curve .kx-marquee__item:hover{
  opacity:1;
  transform:scale(var(--_scale));
  box-shadow:0 0 0 1px var(--_accent),0 24px 50px -18px rgba(0,0,0,.9);
}
@keyframes kx-marquee-curve{
  to{transform:translate3d(0,-50%,0)}
}
@media (max-width:600px){
  .kx-marquee--curve{--_size:calc(var(--kx-size,190px) * .65)}
}
@media (prefers-reduced-motion:reduce){
  .kx-marquee--curve .kx-marquee__lane{animation:none}
  .kx-marquee--curve .kx-marquee__col{transition:none}
}
`,

on:(el)=>{
  const track = el.querySelector(".kx-marquee__track");
  if (!track || track.querySelector(".kx-marquee__col")) return;

  let items = [...track.querySelectorAll(":scope > .kx-marquee__item")];
  if (!items.length) {
    items = Array.from({ length: Number(track.dataset.count) }, (_, i) => {
      const item = document.createElement("figure");
      const img = new Image();
      item.className = "kx-marquee__item";
      img.src = track.dataset.src.replace("{i}", i + 1);
      img.alt = "";
      item.append(img);
      return item;
    });
  }
  if (!items.length) return;

  const columns = Number(track.dataset.columns) || 7;
  const perColumn = Math.max(6, Math.ceil(items.length / columns));
  const pace = [1, 1.25, .9, 1.15, .95, 1.3, 1.05];

  track.replaceChildren(...Array.from({ length: columns }, (_, c) => {
    const col = document.createElement("div");
    const lane = document.createElement("div");
    col.className = "kx-marquee__col";
    lane.className = "kx-marquee__lane";
    col.style.setProperty("--n", c - (columns - 1) / 2);
    col.style.setProperty("--k", pace[c % pace.length]);
    col.style.setProperty("--o", (c * .37) % 1);

    for (let copy = 0; copy < 2; copy++) {
      for (let r = 0; r < perColumn; r++) {
        const item = items[(c + r * columns) % items.length].cloneNode(true);
        if (copy) item.setAttribute("aria-hidden", "true");
        lane.append(item);
      }
    }
    col.append(lane);
    return col;
  }));

  const ac = new AbortController();
  const tilt = (x, y) => {
    el.style.setProperty("--px", x);
    el.style.setProperty("--py", y);
  };

  el.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const box = el.getBoundingClientRect();
    tilt((e.clientX - box.left) / box.width * 2 - 1, (e.clientY - box.top) / box.height * 2 - 1);
  }, { signal: ac.signal });
  el.addEventListener("pointerleave", () => tilt(0, 0), { signal: ac.signal });

  return () => ac.abort();
},

groups:[
{
g:"Appearance",
f:[
{t:"color",v:"--kx-bg",l:"Background",d:"#050506"},
{t:"color",v:"--kx-accent",l:"Accent",d:"#7c6cff"},
{t:"range",v:"--kx-radius",l:"Radius",d:14,min:0,max:40,step:1,u:"px"},
{t:"range",v:"--kx-height",l:"Height",d:560,min:360,max:800,step:10,u:"px"},
{t:"range",v:"--kx-size",l:"Card Width",d:190,min:120,max:280,step:5,u:"px"},
{t:"range",v:"--kx-gap",l:"Gap",d:16,min:4,max:40,step:1,u:"px"},
{t:"range",v:"--kx-opacity",l:"Card Opacity",d:0.65,min:0.2,max:1,step:0.05}
]
},
{
g:"Motion",
f:[
{t:"range",v:"--kx-speed",l:"Loop Duration",d:40,min:10,max:100,step:1,u:"s"},
{t:"range",v:"--kx-curve",l:"Curve",d:9,min:2,max:16,step:1,u:"deg"},
{t:"range",v:"--kx-tilt",l:"Tilt",d:8,min:-20,max:20,step:1,u:"deg"},
{t:"range",v:"--kx-angle",l:"Slant",d:-6,min:-20,max:20,step:1,u:"deg"},
{t:"range",v:"--kx-scale",l:"Hover Scale",d:1.04,min:1,max:1.15,step:0.01}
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