const COMPONENT = {

name:"Conic Gradient Background",
desc:"A background with a conic gradient effect",
cat:"Backgrounds",
html:`<div class="kx-conic" data-kx="conic-gradient-bg"></div>`,
css:`@property --kx-angle { syntax: "<angle>"; inherits: true; initial-value: 0deg; }
@property --kx-nx { syntax: "<number>"; inherits: true; initial-value: 0.5; }
@property --kx-ny { syntax: "<number>"; inherits: true; initial-value: 0.5; }

.kx-conic {
  /* Colors */
  --kx-conic-bg: #050706;
  --kx-conic-accent: #30d158;
  --kx-conic-light: #a8f0bd;
  --kx-conic-deep: #0b3d1e;

  /* Gradient */
  --kx-conic-intensity: 38%;
  --kx-conic-light-intensity: 14%;
  --kx-conic-size: 150%;
  --kx-conic-blur: 60px;
  --kx-conic-opacity: 0.9;
  --kx-conic-vignette: 85%;

  /* Motion */
  --kx-conic-speed: 24s;

  /* Interaction */
  --kx-conic-parallax: 40px;
  --kx-conic-spot-intensity: 8%;
  --kx-conic-spot-size: 340px;
  --kx-conic-follow: 1.2s;
  --kx-conic-ease: cubic-bezier(0.22, 1, 0.36, 1);

  position: relative; width: 100%; height: 100%; overflow: hidden; isolation: isolate;
  background:
    radial-gradient(circle var(--kx-conic-spot-size) at calc(var(--kx-nx) * 100%) calc(var(--kx-ny) * 100%), color-mix(in srgb, var(--kx-conic-accent) var(--kx-conic-spot-intensity), transparent), transparent 100%),
    var(--kx-conic-bg);
  transition: --kx-nx var(--kx-conic-follow) var(--kx-conic-ease), --kx-ny var(--kx-conic-follow) var(--kx-conic-ease);
}

/* Rotating conic light */
.kx-conic::before {
  content: ""; position: absolute; z-index: 0; pointer-events: none;
  top: 50%; left: 50%; width: var(--kx-conic-size); aspect-ratio: 1; border-radius: 50%;
  background: conic-gradient(from var(--kx-angle) at 50% 50%,
    transparent 0deg,
    color-mix(in srgb, var(--kx-conic-accent) var(--kx-conic-intensity), transparent) 60deg,
    color-mix(in srgb, var(--kx-conic-light) var(--kx-conic-light-intensity), transparent) 110deg,
    transparent 170deg,
    color-mix(in srgb, var(--kx-conic-deep) 70%, transparent) 230deg,
    color-mix(in srgb, var(--kx-conic-accent) calc(var(--kx-conic-intensity) * 0.6), transparent) 300deg,
    transparent 360deg);
  filter: blur(var(--kx-conic-blur));
  opacity: var(--kx-conic-opacity);
  translate: calc(-50% + (var(--kx-nx) - 0.5) * var(--kx-conic-parallax) * -1) calc(-50% + (var(--kx-ny) - 0.5) * var(--kx-conic-parallax) * -1);
  animation: kx-conic-spin var(--kx-conic-speed) linear infinite;
  will-change: translate;
}

/* Vignette */
.kx-conic::after {
  content: ""; position: absolute; inset: 0; z-index: 1; pointer-events: none;
  background: radial-gradient(ellipse at 50% 50%, transparent 30%, var(--kx-conic-bg) var(--kx-conic-vignette));
}

/* Content placed inside the component stays above the effect */
.kx-conic > * { position: relative; z-index: 2; }

@keyframes kx-conic-spin { to { --kx-angle: 360deg; } }

@media (prefers-reduced-motion: reduce) {
  .kx-conic { --kx-conic-follow: 0.2s; }
  .kx-conic::before { animation: none; }
}`,

on:(el)=>{
  const clamp = (v) => Math.min(Math.max(v, 0), 1);
  const set = (x, y) => { el.style.setProperty("--kx-nx", x); el.style.setProperty("--kx-ny", y); };

  const onMove = (e) => {
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) return;
    set(clamp((e.clientX - r.left) / r.width).toFixed(3), clamp((e.clientY - r.top) / r.height).toFixed(3));
  };
  const onLeave = () => set(0.5, 0.5);

  window.addEventListener("pointermove", onMove, { passive: true });
  document.documentElement.addEventListener("pointerleave", onLeave);
},
groups:[
{
    g:"Colors",
    f:[
        {t:"color",v:"--kx-conic-bg",l:"Background",d:"#050506"},
        {t:"color",v:"--kx-conic-accent",l:"Accent Color",d:"#30D158"},
        {t:"color",v:"--kx-conic-light",l:"Light Color",d:"#8AFFC1"},
        {t:"color",v:"--kx-conic-deep",l:"Deep Color",d:"#0B3D1E"}
    ]
},

{
    g:"Gradient",
    f:[
        {t:"range",v:"--kx-conic-intensity",l:"Accent Intensity",d:24,min:0,max:70,step:1,u:"%"},
        {t:"range",v:"--kx-conic-light-intensity",l:"Light Intensity",d:16,min:0,max:40,step:1,u:"%"},
        {t:"range",v:"--kx-conic-size",l:"Gradient Size",d:150,min:80,max:250,step:5,u:"%"},
        {t:"range",v:"--kx-conic-blur",l:"Gradient Blur",d:40,min:0,max:120,step:2,u:"px"},
        {t:"range",v:"--kx-conic-opacity",l:"Opacity",d:0.85,min:0.2,max:1,step:0.05},
        {t:"range",v:"--kx-conic-vignette",l:"Vignette",d:90,min:50,max:120,step:1,u:"%"}
    ]
},

{
    g:"Interaction",
    f:[
        {t:"range",v:"--kx-conic-parallax",l:"Parallax Strength",d:40,min:0,max:100,step:2,u:"px"},
        {t:"range",v:"--kx-conic-spot-intensity",l:"Spotlight Intensity",d:12,min:0,max:30,step:1,u:"%"},
        {t:"range",v:"--kx-conic-follow",l:"Follow Smoothness",d:0.6,min:0.2,max:3,step:0.1,u:"s"}
    ]
},

{
    g:"Motion",
    f:[
        {t:"range",v:"--kx-conic-speed",l:"Rotation Speed",d:18,min:6,max:60,step:1,u:"s"}
    ]
}
]}