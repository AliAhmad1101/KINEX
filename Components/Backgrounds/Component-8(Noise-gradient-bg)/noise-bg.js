const COMPONENT = {

name:"Noise Gradient Background",
desc:"A background with a noise gradient effect",
cat:"Backgrounds",
html:`<div class="kx-noise" data-kx="noise-gradient-bg"></div>`,

css:`@property --kx-nx {
  syntax: "<number>";
  inherits: true;
  initial-value: 0.5;
}

@property --kx-ny {
  syntax: "<number>";
  inherits: true;
  initial-value: 0.5;
}

.kx-noise {
  /* Colors */
  --kx-noise-bg: #050706;
  --kx-noise-accent: #30d158;
  --kx-noise-light: #9be9b3;
  --kx-noise-deep: #0b3d1e;

  /* Gradient */
  --kx-noise-accent-intensity: 34%;
  --kx-noise-light-intensity: 14%;
  --kx-noise-deep-intensity: 60%;
  --kx-noise-blur: 50px;
  --kx-noise-vignette: 95%;

  /* Noise */
  --kx-noise-opacity: 0.16;
  --kx-noise-size: 7px;
  --kx-noise-speed: 1.2s;

  /* Motion */
  --kx-noise-speed-drift: 22s;
  --kx-noise-drift: 8%;

  /* Interaction */
  --kx-noise-spot-size: 360px;
  --kx-noise-spot-intensity: 8%;
  --kx-noise-parallax: 40px;
  --kx-noise-follow: 1.2s;
  --kx-noise-ease: cubic-bezier(0.22, 1, 0.36, 1);

  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  isolation: isolate;
  background:
    radial-gradient(
      circle var(--kx-noise-spot-size) at calc(var(--kx-nx) * 100%) calc(var(--kx-ny) * 100%),
      color-mix(in srgb, var(--kx-noise-accent) var(--kx-noise-spot-intensity), transparent),
      transparent 100%
    ),
    var(--kx-noise-bg);
  transition:
    --kx-nx var(--kx-noise-follow) var(--kx-noise-ease),
    --kx-ny var(--kx-noise-follow) var(--kx-noise-ease);
}

/* Soft gradient blobs */
.kx-noise::before {
  content: "";
  position: absolute;
  inset: -20%;
  z-index: 0;
  pointer-events: none;
  background:
    radial-gradient(
      ellipse 45% 40% at 22% 20%,
      color-mix(in srgb, var(--kx-noise-accent) var(--kx-noise-accent-intensity), transparent),
      transparent 100%
    ),
    radial-gradient(
      ellipse 38% 34% at 78% 28%,
      color-mix(in srgb, var(--kx-noise-light) var(--kx-noise-light-intensity), transparent),
      transparent 100%
    ),
    radial-gradient(
      ellipse 55% 45% at 60% 85%,
      color-mix(in srgb, var(--kx-noise-deep) var(--kx-noise-deep-intensity), transparent),
      transparent 100%
    );
  filter: blur(var(--kx-noise-blur));
  translate:
    calc((var(--kx-nx) - 0.5) * var(--kx-noise-parallax) * -1)
    calc((var(--kx-ny) - 0.5) * var(--kx-noise-parallax) * -0.6);
  animation: kx-noise-drift var(--kx-noise-speed-drift) ease-in-out infinite alternate;
  will-change: transform, translate;
}

/* Grain texture + vignette */
.kx-noise::after {
  content: "";
  position: absolute;
  inset: -50%;
  z-index: 1;
  pointer-events: none;
  opacity: var(--kx-noise-opacity);
  mix-blend-mode: overlay;
  background-image:
    repeating-conic-gradient(from 13deg at 31% 47%, #fff 0 0.7%, #000 0 2.1%, #888 0 3.3%, #000 0 4.9%),
    repeating-conic-gradient(from 71deg at 67% 23%, #000 0 0.9%, #fff 0 2.6%, #777 0 3.8%, #fff 0 5.3%),
    repeating-conic-gradient(from 129deg at 44% 78%, #fff 0 1.1%, #222 0 2.4%, #aaa 0 4.1%, #000 0 5.9%);
  background-size:
    var(--kx-noise-size) calc(var(--kx-noise-size) * 1.4),
    calc(var(--kx-noise-size) * 1.7) var(--kx-noise-size),
    calc(var(--kx-noise-size) * 0.6) calc(var(--kx-noise-size) * 0.9);
  animation: kx-noise-grain var(--kx-noise-speed) steps(1) infinite;
  will-change: transform;
}

/* Content placed inside the component stays above the effect */
.kx-noise > * {
  position: relative;
  z-index: 2;
}

@keyframes kx-noise-drift {
  0% { transform: translate(0, 0) scale(1); }
  50% { transform: translate(var(--kx-noise-drift), calc(var(--kx-noise-drift) * -0.6)) scale(1.06); }
  100% { transform: translate(calc(var(--kx-noise-drift) * -0.8), calc(var(--kx-noise-drift) * 0.5)) scale(0.97); }
}

@keyframes kx-noise-grain {
  0%   { transform: translate(0, 0); }
  20%  { transform: translate(-7%, 4%); }
  40%  { transform: translate(5%, -6%); }
  60%  { transform: translate(-4%, -3%); }
  80%  { transform: translate(8%, 5%); }
  100% { transform: translate(-2%, 7%); }
}

@media (prefers-reduced-motion: reduce) {
  .kx-noise { --kx-noise-follow: 0.2s; }
  .kx-noise::before, .kx-noise::after { animation: none; }
}
`,
on: (el) => {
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
  document.documentElement.addEventListener("pointerleave", onLeave);
},
groups:[
{
    g:"Colors",
    f:[
        {t:"color",v:"--kx-noise-bg",l:"Background",d:"#050506"},
        {t:"color",v:"--kx-noise-accent",l:"Accent Color",d:"#30D158"},
        {t:"color",v:"--kx-noise-light",l:"Light Color",d:"#8AFFC1"},
        {t:"color",v:"--kx-noise-deep",l:"Deep Color",d:"#0B3D1E"}
    ]
},

{
    g:"Gradient",
    f:[
        {t:"range",v:"--kx-noise-accent-intensity",l:"Accent Intensity",d:24,min:0,max:60,step:1,u:"%"},
        {t:"range",v:"--kx-noise-light-intensity",l:"Light Intensity",d:16,min:0,max:40,step:1,u:"%"},
        {t:"range",v:"--kx-noise-deep-intensity",l:"Deep Intensity",d:65,min:0,max:100,step:1,u:"%"},
        {t:"range",v:"--kx-noise-blur",l:"Gradient Blur",d:48,min:0,max:120,step:2,u:"px"}
    ]
},

{
    g:"Noise",
    f:[
        {t:"range",v:"--kx-noise-opacity",l:"Noise Opacity",d:0.08,min:0,max:0.5,step:0.01},
        {t:"range",v:"--kx-noise-size",l:"Grain Size",d:8,min:3,max:16,step:1,u:"px"},
        {t:"range",v:"--kx-noise-speed",l:"Grain Speed",d:1.5,min:0.4,max:4,step:0.1,u:"s"}
    ]
},

{
    g:"Interaction",
    f:[
        {t:"range",v:"--kx-noise-parallax",l:"Parallax Strength",d:40,min:0,max:100,step:2,u:"px"},
        {t:"range",v:"--kx-noise-spot-intensity",l:"Spotlight Intensity",d:12,min:0,max:30,step:1,u:"%"},
        {t:"range",v:"--kx-noise-follow",l:"Follow Smoothness",d:0.6,min:0.2,max:3,step:0.1,u:"s"}
    ]
},

{
    g:"Motion",
    f:[
        {t:"range",v:"--kx-noise-speed-drift",l:"Gradient Animation",d:18,min:5,max:40,step:1,u:"s"}
    ]
}
],};

