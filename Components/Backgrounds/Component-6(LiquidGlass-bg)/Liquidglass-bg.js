const COMPONENT = {

name:"Liquid Glass Background",

desc:"A beautiful liquid glass background effect with customizable properties and mouse interaction.",
cat:"Backgrounds",

html:`<div class="kx-liquidglass__scene"></div>

<div class="kx-liquidglass__lens">
    <div class="kx-liquidglass__scene"></div>
</div>`,

css:`@property --kx-x {
  syntax: "<length>";
  inherits: true;
  initial-value: 0px;
}

@property --kx-y {
  syntax: "<length>";
  inherits: true;
  initial-value: 0px;
}

@property --kx-nx {
  syntax: "<number>";
  inherits: true;
  initial-value: 0.5;
}

@property --kx-ny {
  syntax: "<number>";
  inherits: true;
  initial-value: 0.5;
}

@property --kx-active {
  syntax: "<number>";
  inherits: true;
  initial-value: 0;
}

.kx-liquidglass {
  /* Colors */
  --kx-liquidglass-bg: #050706;
  --kx-liquidglass-accent: #30d158;

  /* Scene */
  --kx-liquidglass-glow: 16%;
  --kx-liquidglass-grid-opacity: 0.05;
  --kx-liquidglass-grid-accent: 14%;
  --kx-liquidglass-cell: 48px;
  --kx-liquidglass-grid-fade: 78%;

  /* Lens */
  --kx-liquidglass-lens-size: 180px;
  --kx-liquidglass-zoom: 1.45;
  --kx-liquidglass-lift: 1.15;
  --kx-liquidglass-opacity: 0.05;
  --kx-liquidglass-blur: 3px;
  --kx-liquidglass-highlight: 0.6;
  --kx-liquidglass-border-opacity: 0.2;
  --kx-liquidglass-lens-glow: 30%;
  --kx-liquidglass-idle: 0.85;

  /* Motion */
  --kx-liquidglass-speed: 14s;

  /* Interaction */
  --kx-liquidglass-strength: 40px;
  --kx-liquidglass-follow: 0.35s;
  --kx-liquidglass-parallax-follow: 1.4s;
  --kx-liquidglass-ease: cubic-bezier(0.22, 1, 0.36, 1);

  /* Rest position when the cursor is away (fractions, read by JS) */
  --kx-liquidglass-rest-x: 0.66;
  --kx-liquidglass-rest-y: 0.42;

  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  isolation: isolate;
  container-type: size;
  background-color: var(--kx-liquidglass-bg);
  transition:
    --kx-x var(--kx-liquidglass-follow) var(--kx-liquidglass-ease),
    --kx-y var(--kx-liquidglass-follow) var(--kx-liquidglass-ease),
    --kx-nx var(--kx-liquidglass-parallax-follow) var(--kx-liquidglass-ease),
    --kx-ny var(--kx-liquidglass-parallax-follow) var(--kx-liquidglass-ease),
    --kx-active 0.6s ease;
}

/* Content placed inside the component stays above the lens */
.kx-liquidglass > :not([class*="kx-liquidglass__"]) {
  position: relative;
  z-index: 3;
}

/* ---------- Scene (rendered twice: base + magnified inside the lens) ---------- */

.kx-liquidglass__scene {
  position: absolute;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
  background-color: var(--kx-liquidglass-bg);
}

/* Grid + dots */
.kx-liquidglass__scene::before {
  content: "";
  position: absolute;
  inset: 0;
  background-image:
    radial-gradient(
      circle,
      rgb(255 255 255 / calc(var(--kx-liquidglass-grid-opacity) * 3)) 1px,
      transparent 1.6px
    ),
    linear-gradient(
      to right,
      color-mix(in srgb, var(--kx-liquidglass-accent) var(--kx-liquidglass-grid-accent), transparent) 1px,
      transparent 1px
    ),
    linear-gradient(
      to bottom,
      color-mix(in srgb, var(--kx-liquidglass-accent) var(--kx-liquidglass-grid-accent), transparent) 1px,
      transparent 1px
    ),
    linear-gradient(to right, rgb(255 255 255 / var(--kx-liquidglass-grid-opacity)) 1px, transparent 1px),
    linear-gradient(to bottom, rgb(255 255 255 / var(--kx-liquidglass-grid-opacity)) 1px, transparent 1px);
  background-size:
    var(--kx-liquidglass-cell) var(--kx-liquidglass-cell),
    calc(var(--kx-liquidglass-cell) * 4) calc(var(--kx-liquidglass-cell) * 4),
    calc(var(--kx-liquidglass-cell) * 4) calc(var(--kx-liquidglass-cell) * 4),
    var(--kx-liquidglass-cell) var(--kx-liquidglass-cell),
    var(--kx-liquidglass-cell) var(--kx-liquidglass-cell);
  background-position:
    calc(var(--kx-liquidglass-cell) / -2) calc(var(--kx-liquidglass-cell) / -2),
    0 0,
    0 0,
    0 0,
    0 0;
  mask-image: radial-gradient(ellipse at 50% 38%, #000 18%, transparent var(--kx-liquidglass-grid-fade));
  -webkit-mask-image: radial-gradient(ellipse at 50% 38%, #000 18%, transparent var(--kx-liquidglass-grid-fade));
}

/* Ambient green light */
.kx-liquidglass__scene::after {
  content: "";
  position: absolute;
  inset: -15%;
  background:
    radial-gradient(
      ellipse 48% 38% at 50% 6%,
      color-mix(in srgb, var(--kx-liquidglass-accent) var(--kx-liquidglass-glow), transparent),
      transparent 72%
    ),
    radial-gradient(
      ellipse 26% 22% at 80% 88%,
      color-mix(in srgb, var(--kx-liquidglass-accent) calc(var(--kx-liquidglass-glow) * 0.45), transparent),
      transparent 72%
    );
  translate:
    calc((var(--kx-nx) - 0.5) * var(--kx-liquidglass-strength) * -1)
    calc((var(--kx-ny) - 0.5) * var(--kx-liquidglass-strength) * -0.5);
  animation: kx-liquidglass-breathe var(--kx-liquidglass-speed) ease-in-out infinite alternate;
  will-change: transform, translate;
}

/* ---------- Lens ---------- */

.kx-liquidglass__lens {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 2;
  width: var(--kx-liquidglass-lens-size);
  aspect-ratio: 1;
  margin:
    calc(var(--kx-liquidglass-lens-size) / -2)
    0
    0
    calc(var(--kx-liquidglass-lens-size) / -2);
  overflow: hidden;
  border-radius: 50%;
  pointer-events: none;
  translate: var(--kx-x) var(--kx-y);
  scale: calc(0.92 + 0.08 * var(--kx-active));
  opacity: calc(var(--kx-liquidglass-idle) + (1 - var(--kx-liquidglass-idle)) * var(--kx-active));
  box-shadow:
    0 24px 50px -14px rgb(0 0 0 / 0.65),
    0 0 70px -24px color-mix(in srgb, var(--kx-liquidglass-accent) var(--kx-liquidglass-lens-glow), transparent);
  will-change: translate, scale, opacity;
}

/* Magnified copy of the scene, anchored so the cursor point sits at the lens center */
.kx-liquidglass__lens .kx-liquidglass__scene {
  inset: auto;
  top: 0;
  left: 0;
  width: 100cqw;
  height: 100cqh;
  transform-origin: var(--kx-x) var(--kx-y);
  translate:
    calc(var(--kx-liquidglass-lens-size) / 2 - var(--kx-x))
    calc(var(--kx-liquidglass-lens-size) / 2 - var(--kx-y));
  scale: var(--kx-liquidglass-zoom);
  filter: brightness(var(--kx-liquidglass-lift)) saturate(1.2);
  will-change: translate, scale;
}

/* Edge refraction: soft blur ring + faint green caustic */
.kx-liquidglass__lens::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 1;
  border-radius: inherit;
  background:
    radial-gradient(
      circle at 72% 90%,
      color-mix(in srgb, var(--kx-liquidglass-accent) var(--kx-liquidglass-lens-glow), transparent),
      transparent 46%
    ),
    rgb(255 255 255 / var(--kx-liquidglass-opacity));
  backdrop-filter: blur(var(--kx-liquidglass-blur));
  -webkit-backdrop-filter: blur(var(--kx-liquidglass-blur));
  mask-image: radial-gradient(closest-side, transparent 66%, #000 100%);
  -webkit-mask-image: radial-gradient(closest-side, transparent 66%, #000 100%);
}

/* Rim light, specular highlight, inner depth */
.kx-liquidglass__lens::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 2;
  border-radius: inherit;
  background:
    radial-gradient(
      ellipse 55% 38% at 32% 14%,
      rgb(255 255 255 / calc(var(--kx-liquidglass-highlight) * 0.3)),
      transparent 70%
    ),
    linear-gradient(
      150deg,
      rgb(255 255 255 / calc(var(--kx-liquidglass-highlight) * 0.1)),
      transparent 38%
    );
  box-shadow:
    inset 0 0 0 1px rgb(255 255 255 / var(--kx-liquidglass-border-opacity)),
    inset 0 1px 1px rgb(255 255 255 / calc(var(--kx-liquidglass-highlight) * 0.75)),
    inset 0 -2px 8px -2px color-mix(in srgb, var(--kx-liquidglass-accent) calc(var(--kx-liquidglass-lens-glow) * 1.5), transparent),
    inset 0 0 36px rgb(0 0 0 / 0.5);
}

/* ---------- Keyframes ---------- */

@keyframes kx-liquidglass-breathe {
  from {
    opacity: 0.65;
    transform: scale(1);
  }
  to {
    opacity: 1;
    transform: scale(1.08);
  }
}

/* ---------- States ---------- */

.kx-liquidglass.is-paused .kx-liquidglass__scene::after {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .kx-liquidglass {
    --kx-liquidglass-follow: 0.12s;
    --kx-liquidglass-parallax-follow: 0.3s;
  }

  .kx-liquidglass__scene::after {
    animation: none;
  }
}`,

on:(el)=> {
  const css = getComputedStyle(el);
  const restX = parseFloat(css.getPropertyValue("--kx-liquidglass-rest-x")) || 0.66;
  const restY = parseFloat(css.getPropertyValue("--kx-liquidglass-rest-y")) || 0.42;
  let active = false;

  const set = (x, y, nx, ny, a) => {
    el.style.setProperty("--kx-x", x + "px");
    el.style.setProperty("--kx-y", y + "px");
    el.style.setProperty("--kx-nx", nx);
    el.style.setProperty("--kx-ny", ny);
    el.style.setProperty("--kx-active", a);
  };

  const rest = () => {
    active = false;
    set(el.clientWidth * restX, el.clientHeight * restY, 0.5, 0.5, 0);
  };

  const onMove = (e) => {
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const inside = x >= 0 && x <= r.width && y >= 0 && y <= r.height;

    if (!inside) {
      if (active) rest();
      return;
    }

    active = true;
    set(x.toFixed(1), y.toFixed(1), (x / r.width).toFixed(3), (y / r.height).toFixed(3), 1);
  };

  const resize = new ResizeObserver(() => {
    if (!active) rest();
  });

  const visibility = new IntersectionObserver(([entry]) => {
    el.classList.toggle("is-paused", !entry.isIntersecting);
  });

  rest();
  resize.observe(el);
  visibility.observe(el);
  window.addEventListener("pointermove", onMove, { passive: true });
  document.documentElement.addEventListener("pointerleave", rest);
},

groups:[
{
    title:"Glass Lens",

    controls:[
        {
            type:"range",
            var:"--kx-liquidglass-lens-size",
            label:"Lens Size",
            min:100,
            max:350,
            step:10,
            unit:"px"
        },

        {
            type:"range",
            var:"--kx-liquidglass-zoom",
            label:"Magnification",
            min:1,
            max:2,
            step:0.05
        },

        {
            type:"range",
            var:"--kx-liquidglass-blur",
            label:"Lens Blur",
            min:0,
            max:20,
            step:1,
            unit:"px"
        },

        {
            type:"range",
            var:"--kx-liquidglass-opacity",
            label:"Glass Opacity",
            min:0,
            max:0.2,
            step:0.01
        }
    ]
},

{
    title:"Glow",

    controls:[
        {
            type:"color",
            var:"--kx-liquidglass-accent",
            label:"Accent Color"
        },

        {
            type:"range",
            var:"--kx-liquidglass-glow",
            label:"Ambient Glow",
            min:0,
            max:40,
            step:1,
            unit:"%"
        },

        {
            type:"range",
            var:"--kx-liquidglass-lens-glow",
            label:"Lens Glow",
            min:0,
            max:80,
            step:1,
            unit:"%"
        }
    ]
},

{
    title:"Grid",

    controls:[
        {
            type:"range",
            var:"--kx-liquidglass-grid-opacity",
            label:"Grid Opacity",
            min:0,
            max:0.15,
            step:0.01
        },

        {
            type:"range",
            var:"--kx-liquidglass-grid-accent",
            label:"Grid Accent",
            min:0,
            max:50,
            step:1,
            unit:"%"
        },

        {
            type:"range",
            var:"--kx-liquidglass-cell",
            label:"Grid Size",
            min:24,
            max:120,
            step:4,
            unit:"px"
        }
    ]
},

{
    title:"Interaction",

    controls:[
        {
            type:"range",
            var:"--kx-liquidglass-strength",
            label:"Movement Strength",
            min:0,
            max:100,
            step:5,
            unit:"px"
        },

        {
            type:"range",
            var:"--kx-liquidglass-follow",
            label:"Follow Speed",
            min:0.1,
            max:1,
            step:0.05,
            unit:"s"
        }
    ]
},

{
    title:"Motion",

    controls:[
        {
            type:"range",
            var:"--kx-liquidglass-speed",
            label:"Glow Animation",
            min:5,
            max:40,
            step:1,
            unit:"s"
        }
    ]
}
]

};








