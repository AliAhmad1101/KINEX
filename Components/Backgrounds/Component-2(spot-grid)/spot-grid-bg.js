const COMPONENT = {
name:"Spot Grid Background",
desc:"A dynamic grid background with interactive spotlights",
cat:"Backgrounds",
html:`<div class="kx-spot" data-kx="spot-grid-bg"></div>
`,
css:`@property --kx-x {
  syntax: "<number>";
  inherits: true;
  initial-value: 0.5;
}
@property --kx-y {
  syntax: "<number>";
  inherits: true;
  initial-value: 0.5;
}
@property --kx-active {
  syntax: "<number>";
  inherits: true;
  initial-value: 0;
}
@property --kx-gx {
  syntax: "<percentage>";
  inherits: true;
  initial-value: 30%;
}
@property --kx-gy {
  syntax: "<percentage>";
  inherits: true;
  initial-value: 20%;
}
.kx-spot {
  /* Colors */
  --kx-spot-bg: #05060a;
  --kx-spot-dot-color: rgba(255, 255, 255, 0.14);
  --kx-spot-line-color: rgba(255, 255, 255, 0.035);
  --kx-spot-accent: #30D158;
  --kx-spot-accent-line: rgba(124, 140, 255, 0.18);
  --kx-spot-ambient: rgba(110, 90, 255, 0.12);
  /* Grid */
  --kx-spot-cell: 28px;
  --kx-spot-dot: 1px;
  --kx-spot-accent-dot: 1.6px;
  --kx-spot-line: 1px;
  --kx-spot-fade: 85%;
  /* Spotlight */
  --kx-spot-size: 220px;
  --kx-spot-glow-strength: 14%;
  --kx-spot-follow: 0.35s;
  --kx-spot-fade-time: 0.6s;
  /* Motion */
  --kx-spot-speed: 6s;
  --kx-spot-pulse-speed: 3s;
  --kx-spot-pulse-min: 0.7;
  --kx-spot-ambient-speed: 18s;

  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  isolation: isolate;
  background:
    radial-gradient(
      circle var(--kx-spot-size) at calc(var(--kx-x) * 100%) calc(var(--kx-y) * 100%),
      color-mix(in srgb, var(--kx-spot-accent) calc(var(--kx-active) * var(--kx-spot-glow-strength)), transparent),
      transparent 100%
    ),
    radial-gradient(
      ellipse 60% 50% at var(--kx-gx) var(--kx-gy),
      var(--kx-spot-ambient),
      transparent 70%
    ),
    var(--kx-spot-bg);
  transition:
    --kx-x var(--kx-spot-follow) ease-out,
    --kx-y var(--kx-spot-follow) ease-out,
    --kx-active var(--kx-spot-fade-time) ease;
  animation: kx-spot-ambient var(--kx-spot-ambient-speed) ease-in-out infinite alternate;
}

/* Shared grid layer setup */
.kx-spot::before,
.kx-spot::after {
  content: "";
  position: absolute;
  inset: calc(var(--kx-spot-cell) * -1);
  z-index: 0;
  pointer-events: none;
  background-size: var(--kx-spot-cell) var(--kx-spot-cell);
  animation: kx-spot-drift var(--kx-spot-speed) linear infinite;
  will-change: transform;
}

/* Base grid: dim dots + faint lines */
.kx-spot::before {
  background-image:
    radial-gradient(
      circle,
      var(--kx-spot-dot-color) var(--kx-spot-dot),
      transparent calc(var(--kx-spot-dot) + 0.6px)
    ),
    linear-gradient(to right, var(--kx-spot-line-color) var(--kx-spot-line), transparent var(--kx-spot-line)),
    linear-gradient(to bottom, var(--kx-spot-line-color) var(--kx-spot-line), transparent var(--kx-spot-line));
  background-position:
    calc(var(--kx-spot-cell) / -2) calc(var(--kx-spot-cell) / -2),
    0 0,
    0 0;
  mask-image: radial-gradient(ellipse at 50% 50%, #000 30%, transparent var(--kx-spot-fade));
  -webkit-mask-image: radial-gradient(ellipse at 50% 50%, #000 30%, transparent var(--kx-spot-fade));
}

/* Highlight grid: revealed under the cursor */
.kx-spot::after {
  --kx-spot-mask: radial-gradient(
    circle var(--kx-spot-size)
      at calc(var(--kx-spot-cell) + var(--kx-x) * (100% - var(--kx-spot-cell) * 2))
         calc(var(--kx-spot-cell) + var(--kx-y) * (100% - var(--kx-spot-cell) * 2)),
    rgba(0, 0, 0, var(--kx-active)) 0%,
    transparent 100%
  );

  background-image:
    radial-gradient(
      circle,
      var(--kx-spot-accent) var(--kx-spot-accent-dot),
      transparent calc(var(--kx-spot-accent-dot) + 0.6px)
    ),
    linear-gradient(to right, var(--kx-spot-accent-line) var(--kx-spot-line), transparent var(--kx-spot-line)),
    linear-gradient(to bottom, var(--kx-spot-accent-line) var(--kx-spot-line), transparent var(--kx-spot-line));
  background-position:
    calc(var(--kx-spot-cell) / -2) calc(var(--kx-spot-cell) / -2),
    0 0,
    0 0;
  mask-image: var(--kx-spot-mask);
  -webkit-mask-image: var(--kx-spot-mask);
  animation:
    kx-spot-drift var(--kx-spot-speed) linear infinite,
    kx-spot-pulse var(--kx-spot-pulse-speed) ease-in-out infinite alternate;
}

.kx-spot > * {
  position: relative;
  z-index: 1;
}

@keyframes kx-spot-drift {
  to {
    transform: translate(var(--kx-spot-cell), var(--kx-spot-cell));
  }
}

@keyframes kx-spot-pulse {
  from {
    opacity: 1;
  }
  to {
    opacity: var(--kx-spot-pulse-min);
  }
}

@keyframes kx-spot-ambient {
  0% {
    --kx-gx: 25%;
    --kx-gy: 15%;
  }
  50% {
    --kx-gx: 70%;
    --kx-gy: 35%;
  }
  100% {
    --kx-gx: 40%;
    --kx-gy: 75%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .kx-spot,
  .kx-spot::before,
  .kx-spot::after {
    animation: none;
  }

  .kx-spot {
    transition: --kx-active var(--kx-spot-fade-time) ease;
  }
}

`,
on:(el)=>{

    const set = (name, value) => el.style.setProperty(name, value);

    const onMove = (e) => {
        const r = el.getBoundingClientRect();
        if (!r.width || !r.height) return;

        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        const inside = x >= 0 && x <= 1 && y >= 0 && y <= 1;

        set("--kx-active", inside ? 1 : 0);

        if (!inside) return;

        set("--kx-x", x.toFixed(4));
        set("--kx-y", y.toFixed(4));
    };

    const onLeave = () => set("--kx-active", 0);

    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave);

},
groups:[
{
    g:"Colors",
    f:[
        {
            l:"Grid Color",
            v:"--kx-grid-color",
            t:"color",
            d:"#ffffff"
        },
        {
            l:"Background",
            v:"--kx-bg",
            t:"color",
            d:"#050506"
        }
    ]
},

{
    g:"Grid",
    f:[
        {
            l:"Grid Size",
            v:"--kx-grid-size",
            t:"range",
            min:20,
            max:100,
            d:40,
            u:"px"
        },
        {
            l:"Opacity",
            v:"--kx-grid-opacity",
            t:"range",
            min:0.1,
            max:1,
            d:0.3,
            step:0.05
        }
    ]
}
]

};



