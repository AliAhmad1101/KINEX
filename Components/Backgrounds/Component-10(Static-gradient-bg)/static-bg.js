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
    g:"Colors",
    f:[
        {t:"color",v:"--kx-static-bg",l:"Background",d:"#050506"},
        {t:"color",v:"--kx-static-accent",l:"Accent Color",d:"#30D158"},
        {t:"color",v:"--kx-static-deep",l:"Deep Color",d:"#0B3D1E"}
    ]
},

{
    g:"Rays",
    f:[
        {t:"range",v:"--kx-static-angle",l:"Ray Angle",d:135,min:100,max:170,step:1,u:"deg"},
        {t:"range",v:"--kx-static-ray-intensity",l:"Main Ray",d:32,min:0,max:70,step:1,u:"%"},
        {t:"range",v:"--kx-static-ray-2-intensity",l:"Second Ray",d:18,min:0,max:70,step:1,u:"%"},
        {t:"range",v:"--kx-static-blur",l:"Ray Blur",d:36,min:0,max:100,step:2,u:"px"},
        {t:"range",v:"--kx-static-opacity",l:"Opacity",d:0.85,min:0.2,max:1,step:0.05}
    ]
},

{
    g:"Glow",
    f:[
        {t:"range",v:"--kx-static-intensity",l:"Corner Glow",d:30,min:0,max:90,step:1,u:"%"},
        {t:"range",v:"--kx-static-glow-size",l:"Glow Size",d:60,min:20,max:100,step:1,u:"%"},
        {t:"range",v:"--kx-static-fade",l:"Bottom Fade",d:75,min:40,max:100,step:1,u:"%"},
        {t:"range",v:"--kx-static-vignette",l:"Vignette",d:90,min:60,max:130,step:1,u:"%"}
    ]
}
]}