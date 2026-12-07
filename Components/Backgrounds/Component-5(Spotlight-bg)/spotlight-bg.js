const COMPONENT = {
name:"Spotlight Background",
desc:"A spotlight background with customizable properties and mouse interaction.",
cat:"Backgrounds",
html:`<div class="kx-spotlight" data-kx="spotlight-bg"></div>`,
css:`@property --kx-spotlight-x {
  syntax: "<length>";
  inherits: true;
  initial-value: 0px;
}
@property --kx-spotlight-y {
  syntax: "<length>";
  inherits: true;
  initial-value: 0px;
}
@property --kx-spotlight-hx {
  syntax: "<length>";
  inherits: true;
  initial-value: 0px;
}
@property --kx-spotlight-hy {
  syntax: "<length>";
  inherits: true;
  initial-value: 0px;
}
@property --kx-spotlight-active {
  syntax: "<number>";
  inherits: true;
  initial-value: 0;
}

.kx-spotlight {
  /* Colors */
  --kx-spotlight-bg: #060807;
  --kx-spotlight-color: #30d158;
  --kx-spotlight-grid: rgba(255, 255, 255, 0.04);
  --kx-spotlight-grid-lit: rgba(48, 209, 88, 0.16);

  /* Spotlight */
  --kx-spotlight-size: 560px;
  --kx-spotlight-blur: 60px;
  --kx-spotlight-opacity: 0.55;
  --kx-spotlight-core: 28%;
  --kx-spotlight-mid: 10%;
  --kx-spotlight-idle: 0.5;

  /* Trailing halo */
  --kx-spotlight-halo-size: 900px;
  --kx-spotlight-halo-intensity: 6%;

  /* Ambient top light */
  --kx-spotlight-ambient: 7%;

  /* Grid */
  --kx-spotlight-cell: 48px;
  --kx-spotlight-reveal: 320px;
  --kx-spotlight-grid-fade: 80%;

  /* Motion */
  --kx-spotlight-smooth: 0.6s;
  --kx-spotlight-halo-smooth: 1.6s;
  --kx-spotlight-ease: cubic-bezier(0.22, 1, 0.36, 1);
  --kx-spotlight-float: 24px;
  --kx-spotlight-float-speed: 9s;

  /* Rest position when idle (fractions, read by JS) */
  --kx-spotlight-rest-x: 0.5;
  --kx-spotlight-rest-y: 0.3;

  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  isolation: isolate;
  background:
    radial-gradient(
      circle calc(var(--kx-spotlight-halo-size) / 2) at var(--kx-hx) var(--kx-hy),
      color-mix(in srgb, var(--kx-spotlight-color) var(--kx-spotlight-halo-intensity), transparent),
      transparent 100%
    ),
    radial-gradient(
      ellipse 60% 40% at 50% -10%,
      color-mix(in srgb, var(--kx-spotlight-color) var(--kx-spotlight-ambient), transparent),
      transparent 70%
    ),
    var(--kx-spotlight-bg);
  transition:
    --kx-x var(--kx-spotlight-smooth) var(--kx-spotlight-ease),
    --kx-y var(--kx-spotlight-smooth) var(--kx-spotlight-ease),
    --kx-hx var(--kx-spotlight-halo-smooth) var(--kx-spotlight-ease),
    --kx-hy var(--kx-spotlight-halo-smooth) var(--kx-spotlight-ease),
    --kx-active var(--kx-spotlight-halo-smooth) ease;
}

/* Grid texture, revealed by the light */
.kx-spotlight::before {
  --kx-spotlight-mask:
    radial-gradient(
      circle var(--kx-spotlight-reveal) at var(--kx-x) var(--kx-y),
      #000 0%,
      transparent 100%
    ),
    radial-gradient(
      ellipse at 50% 0%,
      rgba(0, 0, 0, 0.5) 0%,
      transparent var(--kx-spotlight-grid-fade)
    );

  content: "";
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background-image:
    linear-gradient(to right, var(--kx-spotlight-grid) 1px, transparent 1px),
    linear-gradient(to bottom, var(--kx-spotlight-grid) 1px, transparent 1px);
  background-size: var(--kx-spotlight-cell) var(--kx-spotlight-cell);
  background-position: 50% 0;
  mask-image: var(--kx-spotlight-mask);
  -webkit-mask-image: var(--kx-spotlight-mask);
}

/* Main soft light */
.kx-spotlight::after {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  z-index: 0;
  width: var(--kx-spotlight-size);
  height: var(--kx-spotlight-size);
  margin: calc(var(--kx-spotlight-size) / -2) 0 0 calc(var(--kx-spotlight-size) / -2);
  pointer-events: none;
  border-radius: 50%;
  background: radial-gradient(
    closest-side,
    color-mix(in srgb, var(--kx-spotlight-color) var(--kx-spotlight-core), transparent) 0%,
    color-mix(in srgb, var(--kx-spotlight-color) var(--kx-spotlight-mid), transparent) 45%,
    transparent 100%
  );
  filter: blur(var(--kx-spotlight-blur));
  mix-blend-mode: screen;
  opacity: calc(
    var(--kx-spotlight-opacity) *
    (var(--kx-spotlight-idle) + (1 - var(--kx-spotlight-idle)) * var(--kx-active))
  );
  translate: var(--kx-x) var(--kx-y);
  animation: kx-spotlight-float var(--kx-spotlight-float-speed) ease-in-out infinite alternate;
  will-change: translate, transform, opacity;
}

.kx-spotlight > * {
  position: relative;
  z-index: 1;
}

@keyframes kx-spotlight-float {
  0% {
    transform: translate(0, 0) scale(1);
  }
  50% {
    transform: translate(var(--kx-spotlight-float), calc(var(--kx-spotlight-float) * -0.6)) scale(1.06);
  }
  100% {
    transform: translate(calc(var(--kx-spotlight-float) * -0.8), calc(var(--kx-spotlight-float) * 0.5)) scale(0.97);
  }
}

@media (prefers-reduced-motion: reduce) {
  .kx-spotlight {
    --kx-spotlight-smooth: 0.15s;
    --kx-spotlight-halo-smooth: 0.3s;
  }

  .kx-spotlight::after {
    animation: none;
  }
}
`,
on:(el)=>{ {
  const css = getComputedStyle(el);
  const restX = parseFloat(css.getPropertyValue("--kx-spotlight-rest-x")) || 0.5;
  const restY = parseFloat(css.getPropertyValue("--kx-spotlight-rest-y")) || 0.3;
  let active = false;
  const set = (x, y, a) => {
    el.style.setProperty("--kx-x", x + "px");
    el.style.setProperty("--kx-y", y + "px");
    el.style.setProperty("--kx-hx", x + "px");
    el.style.setProperty("--kx-hy", y + "px");
    el.style.setProperty("--kx-active", a);
  };
  const rest = () => {
    active = false;
    set(el.clientWidth * restX, el.clientHeight * restY, 0);
  };
  const onMove = (e) => {
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const inside = x >= 0 && x <= r.width && y >= 0 && y <= r.height;
    if (inside) {
      active = true;
      set(x.toFixed(1), y.toFixed(1), 1);
    } else if (active) {
      rest();
    }
  };
  const resize = new ResizeObserver(() => {
    if (!active) rest();
  });
  rest();
  resize.observe(el);
  el.addEventListener("pointermove", onMove, { passive: true });
  el.addEventListener("pointerleave", rest);
}},
groups:[
{
    g:"Colors",
    f:[
        {
            l:"Spotlight Color",
            v:"--kx-spotlight-color",
            t:"color",
            d:"#30D158"
        },
        {
            l:"Background",
            v:"--kx-spotlight-bg",
            t:"color",
            d:"#060807"
        }
    ]
},

{
    g:"Light",
    f:[
        {
            l:"Size",
            v:"--kx-spotlight-size",
            t:"range",
            min:200,
            max:900,
            d:560,
            u:"px",
            step:10
        },
        {
            l:"Blur",
            v:"--kx-spotlight-blur",
            t:"range",
            min:10,
            max:150,
            d:60,
            u:"px",
            step:5
        },
        {
            l:"Opacity",
            v:"--kx-spotlight-opacity",
            t:"range",
            min:0.1,
            max:1,
            d:0.55,
            step:0.05
        }
    ]
},

{
    g:"Grid",
    f:[
        {
            l:"Grid Size",
            v:"--kx-spotlight-cell",
            t:"range",
            min:20,
            max:100,
            d:48,
            u:"px",
            step:2
        },
        {
            l:"Grid Reveal",
            v:"--kx-spotlight-reveal",
            t:"range",
            min:100,
            max:600,
            d:320,
            u:"px",
            step:10
        }
    ]
},

{
    g:"Motion",
    f:[
        {
            l:"Float",
            v:"--kx-spotlight-float",
            t:"range",
            min:5,
            max:50,
            d:24,
            u:"px",
            step:1
        },
        {
            l:"Float Speed",
            v:"--kx-spotlight-float-speed",
            t:"range",
            min:3,
            max:20,
            d:9,
            u:"s",
            step:1
        }
    ]
}
]
};







