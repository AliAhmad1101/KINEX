const COMPONENT = {

name:"Logo Marquee",
desc:"A seamless infinite strip of logo tiles tinted with the KINEX accent.",
cat:"Marquees",

html:`
<section class="kx-marquee kx-marquee--logos" aria-label="Brands">
<div class="kx-marquee__track" data-icons="github,instagram,x,youtube,discord,dribbble" data-src="https://cdn.simpleicons.org/{name}/30D158"></div>
</section>
`,

css:`
.kx-marquee--logos{
  --_accent:var(--kx-accent,#30D158);
  --_bg:var(--kx-bg,#0a0a0a);
  --_tile:var(--kx-tile,#141414);
  --_size:var(--kx-size,76px);
  --_gap:var(--kx-gap,56px);
  --_radius:var(--kx-radius,16px);
  --_speed:var(--kx-speed,24s);
  --_fade:var(--kx-fade,14%);
  position:relative;
  box-sizing:border-box;
  display:flex;
  align-items:center;
  width:100%;
   height:100%;
  min-height:var(--kx-height,420px);
  margin:auto;
  overflow:hidden;
  background:var(--_bg);
}
.kx-marquee--logos .kx-marquee__track{
  display:flex;
  flex:none;
  width:max-content;
  animation:kx-marquee-logos var(--_speed) linear infinite;
}
.kx-marquee--logos::before,
.kx-marquee--logos::after{
  content:"";
  position:absolute;
  top:0;
  bottom:0;
  z-index:1;
  width:var(--_fade);
  pointer-events:none;
}
.kx-marquee--logos::before{left:0;background:linear-gradient(90deg,var(--_bg),transparent)}
.kx-marquee--logos::after{right:0;background:linear-gradient(270deg,var(--_bg),transparent)}
.kx-marquee--logos:hover .kx-marquee__track{animation-play-state:paused}
.kx-marquee--logos .kx-marquee__group{
  display:flex;
  flex:none;
  margin:0;
  padding:0;
  list-style:none;
}
.kx-marquee--logos .kx-marquee__item{
  display:grid;
  place-items:center;
  flex:none;
  box-sizing:border-box;
  width:var(--_size);
  height:var(--_size);
  margin-right:var(--_gap);
  border:1px solid rgba(255,255,255,.08);
  border-radius:var(--_radius);
  background:var(--_tile);
  transition:transform .35s cubic-bezier(.22,1,.36,1),border-color .35s;
}
.kx-marquee--logos .kx-marquee__item:hover{
  border-color:var(--_accent);
  transform:translateY(-4px);
}
.kx-marquee--logos .kx-marquee__item img,
.kx-marquee--logos .kx-marquee__icon{
  grid-area:1 / 1;
  width:52%;
  height:52%;
}
.kx-marquee--logos .kx-marquee__item img{object-fit:contain}
.kx-marquee--logos .kx-marquee__icon{
  display:none;
  background:var(--_accent);
  -webkit-mask:center / contain no-repeat;
  mask:center / contain no-repeat;
}
.kx-marquee--logos .is-masked img{opacity:0}
.kx-marquee--logos .is-masked .kx-marquee__icon{display:block}
@keyframes kx-marquee-logos{
  to{transform:translate3d(-50%,0,0)}
}
@media (prefers-reduced-motion:reduce){
  .kx-marquee--logos .kx-marquee__track{animation:none}
}
`,

on:(el)=>{
  const root = el.matches(".kx-marquee--logos") ? el : el.querySelector(".kx-marquee--logos");
  if (!root) return;
  const track = root.querySelector(".kx-marquee__track");
  if (!track || track.querySelector(".kx-marquee__group")) return;

  let items = [...track.querySelectorAll(":scope > .kx-marquee__item")];
    if (!items.length) {
    items = track.dataset.icons.split(",").map((name) => {
      const item = document.createElement("li");
      const img = new Image();
      item.className = "kx-marquee__item";
      img.src = track.dataset.src.replace("{name}", name);
      img.alt = name;
      item.append(img);
      return item;
    });
  }

  const groups = [0, 1].map((n) => {
    const group = document.createElement("ul");
    group.className = "kx-marquee__group";
    if (n) group.setAttribute("aria-hidden", "true");
    return group;
  });
  track.replaceChildren(...groups);

  let copies = 0;
  const build = (next) => {
    copies = next;
    groups.forEach((group) => {
      group.replaceChildren(...Array.from({ length: copies }, () => items.map((item) => item.cloneNode(true))).flat());
    });
  };

  const fit = () => {
    const setWidth = groups[0].scrollWidth / copies;
    const next = setWidth ? Math.ceil(root.clientWidth / setWidth) : 1;
    if (next && next !== copies) build(next);
  };

  build(1);

  let alive = true;
  items.forEach((item) => {
    const img = item.querySelector("img");
    if (!img) return;
    const icon = item.querySelector(".kx-marquee__icon") || document.createElement("span");
    icon.className = "kx-marquee__icon";
    icon.setAttribute("aria-hidden", "true");
    item.append(icon);

    const probe = new Image();
    probe.crossOrigin = "anonymous";
    probe.onload = () => {
      if (!alive) return;
      icon.style.webkitMaskImage = icon.style.maskImage = `url("${probe.src}")`;
      item.classList.add("is-masked");
      build(copies);
    };
    probe.src = img.src;
  });

  const resize = new ResizeObserver(fit);
  resize.observe(root);
  resize.observe(groups[0]);

  return () => {
    alive = false;
    resize.disconnect();
  };
},

groups:[
{
g:"Appearance",
f:[
{t:"color",v:"--kx-accent",l:"Accent",d:"#30D158"},
{t:"color",v:"--kx-bg",l:"Background",d:"#0a0a0a"},
{t:"color",v:"--kx-tile",l:"Tile",d:"#141414"},
{t:"range",v:"--kx-height",l:"Height",d:420,min:200,max:800,step:10,u:"px"},
{t:"range",v:"--kx-size",l:"Tile Size",d:76,min:48,max:140,step:2,u:"px"},
{t:"range",v:"--kx-gap",l:"Gap",d:56,min:12,max:120,step:2,u:"px"},
{t:"range",v:"--kx-radius",l:"Radius",d:16,min:0,max:70,step:1,u:"px"},
{t:"range",v:"--kx-fade",l:"Edge Fade",d:14,min:0,max:30,step:1,u:"%"}
]
},
{
g:"Motion",
f:[
{t:"range",v:"--kx-speed",l:"Loop Duration",d:24,min:8,max:80,step:1,u:"s"}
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