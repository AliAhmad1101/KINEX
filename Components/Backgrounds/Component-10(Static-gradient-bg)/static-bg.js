const COMPONENT = {

name:"Static Dark Gradient",

desc:"A premium static dark gradient background with subtle green ambient lighting.",

cat:"Backgrounds",

html:`
<div class="kx-static" data-kx="static-gradient-bg"></div>
`,

css:`
.kx-static {
  /* Colors */
  --kx-static-bg: #020507;
  --kx-static-accent: #1599b8;
  --kx-static-deep: #0a4a5c;
  /* KINEX green variant: --kx-static-accent: #30d158; --kx-static-deep: #0b3d1e; */

  /* Rays */
  --kx-static-angle: 135deg;
  --kx-static-intensity: 55%;
  --kx-static-ray-intensity: 38%;
  --kx-static-ray-2-intensity: 22%;
  --kx-static-blur: 28px;
  --kx-static-opacity: 1;

  /* Shape */
  --kx-static-glow-size: 55%;
  --kx-static-fade: 80%;
  --kx-static-vignette: 100%;

  position: relative; width: 100%; height: 100%; overflow: hidden; isolation: isolate;
  background-color: var(--kx-static-bg);
}

/* Diagonal rays */
.kx-static::before {
  content: ""; position: absolute; inset: -10%; z-index: 0; pointer-events: none;
  background: linear-gradient(var(--kx-static-angle),
    transparent 0%,
    color-mix(in srgb, var(--kx-static-accent) var(--kx-static-ray-intensity), transparent) 14%,
    color-mix(in srgb, var(--kx-static-deep) 70%, transparent) 26%,
    transparent 38%,
    color-mix(in srgb, var(--kx-static-accent) var(--kx-static-ray-2-intensity), transparent) 52%,
    transparent 66%,
    color-mix(in srgb, var(--kx-static-deep) 40%, transparent) 78%,
    transparent 100%);
  filter: blur(var(--kx-static-blur));
  opacity: var(--kx-static-opacity);
  -webkit-mask-image: linear-gradient(to bottom, #000 0%, #000 25%, transparent var(--kx-static-fade));
  mask-image: linear-gradient(to bottom, #000 0%, #000 25%, transparent var(--kx-static-fade));
}

/* Top-left glow + vignette */
.kx-static::after {
  content: ""; position: absolute; inset: 0; z-index: 1; pointer-events: none;
  background:
    radial-gradient(ellipse var(--kx-static-glow-size) 50% at 0% 0%, color-mix(in srgb, var(--kx-static-accent) var(--kx-static-intensity), transparent), transparent 100%),
    radial-gradient(ellipse at 50% 20%, transparent 40%, var(--kx-static-bg) var(--kx-static-vignette));
}

/* Content placed inside the component stays above the effect */
.kx-static > * { position: relative; z-index: 2; }
`,

on:(el)=>{

},

groups:[
{
    title:"Colors",
    controls:[
        { type:"color", var:"--kx-static-bg", label:"Background" },
        { type:"color", var:"--kx-static-accent", label:"Accent Color" },
        { type:"color", var:"--kx-static-deep", label:"Deep Color" }
    ]
},
{
    title:"Rays",
    controls:[
        { type:"range", var:"--kx-static-angle", label:"Ray Angle", min:100, max:170, step:1, unit:"deg" },
        { type:"range", var:"--kx-static-ray-intensity", label:"Main Ray", min:0, max:70, step:1, unit:"%" },
        { type:"range", var:"--kx-static-ray-2-intensity", label:"Second Ray", min:0, max:70, step:1, unit:"%" },
        { type:"range", var:"--kx-static-blur", label:"Ray Blur", min:0, max:100, step:2, unit:"px" },
        { type:"range", var:"--kx-static-opacity", label:"Opacity", min:0.2, max:1, step:0.05 }
    ]
},
{
    title:"Glow",
    controls:[
        { type:"range", var:"--kx-static-intensity", label:"Corner Glow", min:0, max:90, step:1, unit:"%" },
        { type:"range", var:"--kx-static-glow-size", label:"Glow Size", min:20, max:100, step:1, unit:"%" },
        { type:"range", var:"--kx-static-fade", label:"Bottom Fade", min:40, max:100, step:1, unit:"%" },
        { type:"range", var:"--kx-static-vignette", label:"Vignette", min:60, max:130, step:1, unit:"%" }
    ]
}
]};


