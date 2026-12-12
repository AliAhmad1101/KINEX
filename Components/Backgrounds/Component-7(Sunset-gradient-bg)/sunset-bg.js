const COMPONENT = {

name:"Sunset Gradient Background",
desc:"A beautiful sunset gradient background for your webpage",
cat:"Backgrounds",

html:`<div class="kx-sunset" data-kx="sunset-gradient-bg"></div>`,
css:`
@property --kx-nx {
  syntax: "<number>";
  inherits: true;
  initial-value: 0.5;}@property --kx-ny {
  syntax: "<number>";
  inherits: true;
  initial-value: 0.5;}
.kx-sunset {
  /* Colors */
  --kx-sunset-bg: #050706;
  --kx-sunset-accent: #30d158;
  --kx-sunset-warm: #ffb27a;
  --kx-sunset-dusk: #4a3a8c;
  /* Horizon */
  --kx-sunset-horizon: 62%;
  --kx-sunset-sun-size: 34%;
  --kx-sunset-sun-opacity: 0.55;
  --kx-sunset-warm-intensity: 26%;
  --kx-sunset-dusk-intensity: 22%;
  --kx-sunset-accent-intensity: 20%;
  --kx-sunset-blur: 24px;
  /* Atmosphere */
  --kx-sunset-haze: 0.8;
  --kx-sunset-vignette: 90%;
  --kx-sunset-grain: 0.05;
  /* Motion */
  --kx-sunset-speed: 18s;
  --kx-sunset-breathe: 1.07;
  --kx-sunset-min-opacity: 0.7;
  /* Interaction */
  --kx-sunset-parallax: 36px;
  --kx-sunset-follow: 1.4s;
  --kx-sunset-ease: cubic-bezier(0.22, 1, 0.36, 1);
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  isolation: isolate;
  background:
    linear-gradient(
      to bottom,
      var(--kx-sunset-bg) 0%,
      color-mix(in srgb, var(--kx-sunset-dusk) var(--kx-sunset-dusk-intensity), var(--kx-sunset-bg)) 38%,
      color-mix(in srgb, var(--kx-sunset-warm) calc(var(--kx-sunset-warm-intensity) * 0.5), var(--kx-sunset-bg)) var(--kx-sunset-horizon),
      var(--kx-sunset-bg) 100%
    );
  transition:
    --kx-nx var(--kx-sunset-follow) var(--kx-sunset-ease),
    --kx-ny var(--kx-sunset-follow) var(--kx-sunset-ease);
}
/* Sun glow + horizon haze */
.kx-sunset::before {
  content: "";
  position: absolute;
  inset: -12%;
  z-index: 0;
  pointer-events: none;
  background:
    radial-gradient(
      ellipse var(--kx-sunset-sun-size) calc(var(--kx-sunset-sun-size) * 0.8) at 50% var(--kx-sunset-horizon),
      color-mix(in srgb, var(--kx-sunset-warm) calc(var(--kx-sunset-sun-opacity) * 100%), transparent),
      color-mix(in srgb, var(--kx-sunset-warm) var(--kx-sunset-warm-intensity), transparent) 38%,
      transparent 72%
    ),
    radial-gradient(
      ellipse 90% 22% at 50% var(--kx-sunset-horizon),
      color-mix(in srgb, var(--kx-sunset-warm) calc(var(--kx-sunset-haze) * 30%), transparent),
      transparent 100%
    );
  filter: blur(var(--kx-sunset-blur));
  transform-origin: 50% var(--kx-sunset-horizon);
  translate:
    calc((var(--kx-nx) - 0.5) * var(--kx-sunset-parallax))
    calc((var(--kx-ny) - 0.5) * var(--kx-sunset-parallax) * 0.4);
  animation: kx-sunset-breathe var(--kx-sunset-speed) ease-in-out infinite alternate;
  will-change: transform, translate, opacity;
}

/* KINEX green accent from below + vignette + faint grain */
.kx-sunset::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  background:
    radial-gradient(
      ellipse 70% 38% at 50% 108%,
      color-mix(in srgb, var(--kx-sunset-accent) var(--kx-sunset-accent-intensity), transparent),
      transparent 72%
    ),
    radial-gradient(
      ellipse at 50% 50%,
      transparent 48%,
      var(--kx-sunset-bg) var(--kx-sunset-vignette)
    ),
    repeating-conic-gradient(
      rgb(255 255 255 / var(--kx-sunset-grain)) 0% 25%,
      transparent 0% 50%
    ) 0 0 / 3px 3px;
  translate:
    calc((var(--kx-nx) - 0.5) * var(--kx-sunset-parallax) * -0.5)
    0;
}

/* Content placed inside the component stays above the effect */
.kx-sunset > * {
  position: relative;
  z-index: 2;
}

@keyframes kx-sunset-breathe {
  from {
    opacity: var(--kx-sunset-min-opacity);
    transform: scale(1);
  }
  to {
    opacity: 1;
    transform: scale(var(--kx-sunset-breathe));
  }
}

@media (prefers-reduced-motion: reduce) {
  .kx-sunset {
    --kx-sunset-follow: 0.2s;
  }

  .kx-sunset::before {
    animation: none;
  }
}
`,
on:(el)=>{
  const clamp = (v) => Math.min(Math.max(v, 0), 1);

  const set = (x, y) => {
    el.style.setProperty("--kx-nx", x);
    el.style.setProperty("--kx-ny", y);
  };

  const onMove = (e) => {
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) return;
    set(
      clamp((e.clientX - r.left) / r.width).toFixed(3),
      clamp((e.clientY - r.top) / r.height).toFixed(3)
    );
  };

  const onLeave = () => set(0.5, 0.5);

  window.addEventListener("pointermove", onMove, { passive: true });
  document.documentElement.addEventListener("pointerleave", onLeave);},
    groups:[
        {title:"Colors",controls:[{type:"color",var:"--kx-sunset-bg",label:"Background"},{type:"color",var:"--kx-sunset-accent",label:"Accent Color"},{type:"color",var:"--kx-sunset-warm",label:"Warm Color"},{type:"color",var:"--kx-sunset-dusk",label:"Dusk Color"}]},
        {title:"Horizon",controls:[{type:"range",var:"--kx-sunset-horizon",label:"Horizon Position",min:30,max:90,step:1,unit:"%"},{type:"range",var:"--kx-sunset-sun-size",label:"Sun Size",min:15,max:70,step:1,unit:"%"},{type:"range",var:"--kx-sunset-sun-opacity",label:"Sun Opacity",min:0,max:1,step:0.05},{type:"range",var:"--kx-sunset-blur",label:"Glow Blur",min:0,max:80,step:2,unit:"px"}]},
        {title:"Glow",controls:[{type:"range",var:"--kx-sunset-warm-intensity",label:"Warm Intensity",min:0,max:60,step:1,unit:"%"},{type:"range",var:"--kx-sunset-dusk-intensity",label:"Dusk Intensity",min:0,max:60,step:1,unit:"%"},{type:"range",var:"--kx-sunset-accent-intensity",label:"Accent Intensity",min:0,max:60,step:1,unit:"%"}]},
        {title:"Atmosphere",controls:[{type:"range",var:"--kx-sunset-haze",label:"Haze",min:0,max:2,step:0.05},{type:"range",var:"--kx-sunset-vignette",label:"Vignette",min:60,max:120,step:1,unit:"%"},{type:"range",var:"--kx-sunset-grain",label:"Grain",min:0,max:0.2,step:0.01}]},
        {title:"Interaction",controls:[{type:"range",var:"--kx-sunset-parallax",label:"Parallax Strength",min:0,max:100,step:2,unit:"px"},{type:"range",var:"--kx-sunset-follow",label:"Follow Smoothness",min:0.2,max:3,step:0.1,unit:"s"}]},
        {title:"Motion",controls:[{type:"range",var:"--kx-sunset-speed",label:"Glow Animation",min:5,max:40,step:1,unit:"s"},{type:"range",var:"--kx-sunset-breathe",label:"Breathe Scale",min:1,max:1.3,step:0.01},{type:"range",var:"--kx-sunset-min-opacity",label:"Minimum Opacity",min:0.2,max:1,step:0.05}]}
    ],};





// ---------- TEMP LOADER (Testing Only) ----------

const style = document.createElement("style");
style.textContent = COMPONENT.css;
document.head.appendChild(style);

document.querySelectorAll("[data-kinex]").forEach(el => {

    el.innerHTML = COMPONENT.html;

    COMPONENT.on(el);

});