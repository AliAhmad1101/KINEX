const COMPONENT = {

name:"Aurora Background",

desc:"A smooth animated aurora background with customizable properties and mouse interaction.",

cat:"Backgrounds",

html:`
<div class="kx-aurora"></div>
`,
css:`
@property --kx-x {
  syntax: "<number>";
  inherits: true;
  initial-value: 0.5;
}

@property --kx-y {
  syntax: "<number>";
  inherits: true;
  initial-value: 0.5;
}

.kx-aurora {
  /* Colors */
  --kx-aurora-bg: #03040b;
  --kx-aurora-color-1: #2effb0;
  --kx-aurora-color-2: #3b7bff;
  --kx-aurora-color-3: #a855f7;
  --kx-aurora-streak: rgba(3, 4, 11, 0.45);
  --kx-aurora-glow: rgba(150, 170, 255, 0.1);

  /* Appearance */
  --kx-aurora-opacity: 0.6;
  --kx-aurora-blur: 40px;
  --kx-aurora-saturation: 1.3;
  --kx-aurora-height: 75%;
  --kx-aurora-glow-size: 35%;
  --kx-aurora-vignette: 85%;

  /* Motion */
  --kx-aurora-speed: 40s;
  --kx-aurora-sway-speed: 14s;
  --kx-aurora-sway-angle: 4deg;
  --kx-aurora-stretch: 1.15;

  /* Interaction */
  --kx-aurora-parallax: 50px;
  --kx-aurora-follow: 1s;

  position: relative;
  width: 100%;
  height: 100%;
  min-height:340px;
 display:block;
  overflow: hidden;
  isolation: isolate;
  background-color: var(--kx-aurora-bg);
  transition:
    --kx-x var(--kx-aurora-follow) cubic-bezier(0.22, 1, 0.36, 1),
    --kx-y var(--kx-aurora-follow) cubic-bezier(0.22, 1, 0.36, 1);
}

/* Aurora ribbons */
.kx-aurora::before {
  content: "";
  position: absolute;
  top: -20%;
  bottom: 0;
  left: -30%;
  width: 300%;
  z-index: 0;
  pointer-events: none;

  background-image:
    repeating-linear-gradient(
      90deg,
      transparent 0%,
      transparent 2%,
      var(--kx-aurora-streak) 3%,
      transparent 5%
    ),
    linear-gradient(
      90deg,
      var(--kx-aurora-color-1) 0%,
      var(--kx-aurora-color-2) 12.5%,
      var(--kx-aurora-color-3) 25%,
      var(--kx-aurora-color-2) 37.5%,
      var(--kx-aurora-color-1) 50%,
      var(--kx-aurora-color-2) 62.5%,
      var(--kx-aurora-color-3) 75%,
      var(--kx-aurora-color-2) 87.5%,
      var(--kx-aurora-color-1) 100%
    );

  mask-image: linear-gradient(to bottom, #000 0%, #000 20%, transparent var(--kx-aurora-height));
  -webkit-mask-image: linear-gradient(to bottom, #000 0%, #000 20%, transparent var(--kx-aurora-height));

  opacity: var(--kx-aurora-opacity);
  filter: blur(var(--kx-aurora-blur)) saturate(var(--kx-aurora-saturation));
  mix-blend-mode: screen;
  transform-origin: 50% 0;

  translate:
    calc((var(--kx-x) - 0.5) * var(--kx-aurora-parallax))
    calc((var(--kx-y) - 0.5) * var(--kx-aurora-parallax) * 0.5);

  animation:
    kx-aurora-flow var(--kx-aurora-speed) linear infinite,
    kx-aurora-sway var(--kx-aurora-sway-speed) ease-in-out infinite alternate;
  will-change: transform, rotate, scale, translate;
}

/* Mouse glow + vignette */
.kx-aurora::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background:
    radial-gradient(
      circle at calc(var(--kx-x) * 100%) calc(var(--kx-y) * 100%),
      var(--kx-aurora-glow),
      transparent var(--kx-aurora-glow-size)
    ),
    radial-gradient(
      ellipse at 50% 30%,
      transparent 35%,
      var(--kx-aurora-bg) var(--kx-aurora-vignette)
    );
}

.kx-aurora > * {
  position: relative;
  z-index: 1;
}

@keyframes kx-aurora-flow {
  to {
    transform: translateX(-50%);
  }
}

@keyframes kx-aurora-sway {
  from {
    rotate: calc(var(--kx-aurora-sway-angle) * -1);
    scale: 1 1;
  }
  to {
    rotate: var(--kx-aurora-sway-angle);
    scale: 1 var(--kx-aurora-stretch);
  }
}

@media (prefers-reduced-motion: reduce) {
  .kx-aurora {
    transition: none;
  }

  .kx-aurora::before {
    animation: none;
    translate: none;
  }
}

`,



on:(el)=>{

    const clamp = (v) => Math.min(Math.max(v, 0), 1);

    const set = (x, y) => {
        el.style.setProperty("--kx-x", x);
        el.style.setProperty("--kx-y", y);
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

    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave);

},




  groups:[
{
    g:"Colors",
    f:[
        {
            l:"Color 1",
            v:"--kx-aurora-color-1",
            t:"color",
            d:"#2effb0"
        },
        {
            l:"Color 2",
            v:"--kx-aurora-color-2",
            t:"color",
            d:"#3b7bff"
        },
        {
            l:"Color 3",
            v:"--kx-aurora-color-3",
            t:"color",
            d:"#a855f7"
        },
        {
            l:"Background",
            v:"--kx-aurora-bg",
            t:"color",
            d:"#03040b"
        }
    ]
},

{
    g:"Motion",
    f:[
        {
            l:"Flow Speed",
            v:"--kx-aurora-speed",
            t:"range",
            min:10,
            max:80,
            d:40,
            u:"s",
            step:1
        },
        {
            l:"Sway Speed",
            v:"--kx-aurora-sway-speed",
            t:"range",
            min:5,
            max:30,
            d:14,
            u:"s",
            step:1
        }
    ]
},

{
    g:"Effects",
    f:[
        {
            l:"Opacity",
            v:"--kx-aurora-opacity",
            t:"range",
            min:0.1,
            max:1,
            d:0.6,
            step:0.05
        },
        {
            l:"Blur",
            v:"--kx-aurora-blur",
            t:"range",
            min:10,
            max:80,
            d:40,
            u:"px",
            step:1
        }
    ]
}
]

};



