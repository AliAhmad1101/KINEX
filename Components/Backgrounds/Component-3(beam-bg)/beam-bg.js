const COMPONENT = {
name:"Beam Background",
desc:"A dynamic beam background with interactive rays",
cat:"Backgrounds",
html:`<div class="kx-beam" data-kx="beam-bg">
  <span class="kx-beam__ray"></span>
  <span class="kx-beam__ray"></span>
  <span class="kx-beam__ray"></span>
  <span class="kx-beam__ray"></span>
  <span class="kx-beam__ray"></span>
  <span class="kx-beam__ray"></span>
  <span class="kx-beam__ray"></span>
</div>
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

.kx-beam {
  /* Colors */
  --kx-beam-bg: #050706;
  --kx-beam-color: #30d158;
  --kx-beam-track: rgba(255, 255, 255, 0.035);
  --kx-beam-vignette: #050706;

  /* Beams */
  --kx-beam-opacity: 0.85;
  --kx-beam-width: 1px;
  --kx-beam-length: 16%;
  --kx-beam-angle: 18deg;

  /* Glow */
  --kx-beam-glow-width: 14px;
  --kx-beam-blur: 6px;
  --kx-beam-glow-intensity: 30%;
  --kx-beam-haze-intensity: 10%;
  --kx-beam-haze-size: 70%;

  /* Motion */
  --kx-beam-speed: 9s;
  --kx-beam-haze-speed: 8s;

  /* Interaction */
  --kx-beam-tilt: 5deg;
  --kx-beam-parallax: 24px;
  --kx-beam-spot-size: 340px;
  --kx-beam-spot-intensity: 7%;
  --kx-beam-follow: 1.2s;

  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  isolation: isolate;
  background-color: var(--kx-beam-bg);
  transition:
    --kx-x var(--kx-beam-follow) cubic-bezier(0.22, 1, 0.36, 1),
    --kx-y var(--kx-beam-follow) cubic-bezier(0.22, 1, 0.36, 1);
}

/* Top haze */
.kx-beam::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background: radial-gradient(
    ellipse var(--kx-beam-haze-size) 55% at 50% -10%,
    color-mix(in srgb, var(--kx-beam-color) var(--kx-beam-haze-intensity), transparent),
    transparent 70%
  );
  animation: kx-beam-breathe var(--kx-beam-haze-speed) ease-in-out infinite alternate;
}

/* Cursor glow + vignette */
.kx-beam::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 2;
  pointer-events: none;
  background:
    radial-gradient(
      circle var(--kx-beam-spot-size) at calc(var(--kx-x) * 100%) calc(var(--kx-y) * 100%),
      color-mix(in srgb, var(--kx-beam-color) var(--kx-beam-spot-intensity), transparent),
      transparent 100%
    ),
    radial-gradient(
      ellipse at 50% 40%,
      transparent 45%,
      var(--kx-beam-vignette) 100%
    );
}

/* Ray track */
.kx-beam__ray {
  --kx-ray-x: 50%;
  --kx-ray-speed: 1;
  --kx-ray-delay: 0s;
  --kx-ray-opacity: 1;

  position: absolute;
  top: -25%;
  left: var(--kx-ray-x);
  z-index: 1;
  width: var(--kx-beam-width);
  height: 150%;
  pointer-events: none;
  opacity: calc(var(--kx-beam-opacity) * var(--kx-ray-opacity));
  background: linear-gradient(
    to bottom,
    transparent,
    var(--kx-beam-track) 30%,
    var(--kx-beam-track) 70%,
    transparent
  );
  mask-image: linear-gradient(to bottom, transparent 10%, #000 30%, #000 60%, transparent 90%);
  -webkit-mask-image: linear-gradient(to bottom, transparent 10%, #000 30%, #000 60%, transparent 90%);
  rotate: calc(var(--kx-beam-angle) + (var(--kx-x) - 0.5) * var(--kx-beam-tilt));
  translate: calc((var(--kx-x) - 0.5) * var(--kx-beam-parallax)) 0;
}

/* Moving streak (core + soft glow) */
.kx-beam__ray::before,
.kx-beam__ray::after {
  content: "";
  position: absolute;
  inset: 0;
  left: 50%;
  translate: -50% 0;
  animation: kx-beam-fall calc(var(--kx-beam-speed) * var(--kx-ray-speed)) linear infinite;
  animation-delay: var(--kx-ray-delay);
  will-change: transform;
}

.kx-beam__ray::before {
  width: var(--kx-beam-width);
  background: linear-gradient(
    to bottom,
    transparent 0%,
    transparent calc(50% - var(--kx-beam-length)),
    var(--kx-beam-color) 50%,
    transparent 50.4%
  );
}

.kx-beam__ray::after {
  width: var(--kx-beam-glow-width);
  filter: blur(var(--kx-beam-blur));
  background: linear-gradient(
    to bottom,
    transparent 0%,
    transparent calc(50% - var(--kx-beam-length) * 0.6),
    color-mix(in srgb, var(--kx-beam-color) var(--kx-beam-glow-intensity), transparent) 50%,
    transparent 51%
  );
}

/* Ray placement */
.kx-beam__ray:nth-child(1) { --kx-ray-x: 8%;  --kx-ray-speed: 1.1; --kx-ray-delay: -1s;   --kx-ray-opacity: 0.6; }
.kx-beam__ray:nth-child(2) { --kx-ray-x: 22%; --kx-ray-speed: 1.4; --kx-ray-delay: -4.5s; --kx-ray-opacity: 0.9; }
.kx-beam__ray:nth-child(3) { --kx-ray-x: 36%; --kx-ray-speed: 0.9; --kx-ray-delay: -2.5s; --kx-ray-opacity: 0.7; }
.kx-beam__ray:nth-child(4) { --kx-ray-x: 50%; --kx-ray-speed: 1.2; --kx-ray-delay: -6s;   --kx-ray-opacity: 1;   }
.kx-beam__ray:nth-child(5) { --kx-ray-x: 64%; --kx-ray-speed: 1.6; --kx-ray-delay: -3.2s; --kx-ray-opacity: 0.75; }
.kx-beam__ray:nth-child(6) { --kx-ray-x: 78%; --kx-ray-speed: 1;   --kx-ray-delay: -7.4s; --kx-ray-opacity: 0.85; }
.kx-beam__ray:nth-child(7) { --kx-ray-x: 92%; --kx-ray-speed: 1.3; --kx-ray-delay: -0.6s; --kx-ray-opacity: 0.55; }

.kx-beam > :not(.kx-beam__ray) {
  position: relative;
  z-index: 3;
}

@keyframes kx-beam-fall {
  from {
    transform: translateY(-55%);
  }
  to {
    transform: translateY(55%);
  }
}

@keyframes kx-beam-breathe {
  from {
    opacity: 0.6;
  }
  to {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .kx-beam {
    transition: none;
  }

  .kx-beam::before,
  .kx-beam__ray::before,
  .kx-beam__ray::after {
    animation: none;
  }

  .kx-beam__ray {
    rotate: var(--kx-beam-angle);
    translate: none;
  }
},
`,
'beam-bg': [
    ["kx-beam"],
    (el) => {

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

    }
],
groups:[
  {
    g:"Colors",
    f:[
      {
        l:"Beam Color",
        v:"--kx-beam-color",
        t:"color"
      },
      {
        l:"Background",
        v:"--kx-beam-bg",
        t:"color"
      },
      {
        l:"Track Color",
        v:"--kx-beam-track",
        t:"color"
      }
    ]
  },

  {
    g:"Beams",
    f:[
      {
        l:"Beam Opacity",
        v:"--kx-beam-opacity",
        t:"range",
        min:0,
        max:1,
        step:0.05
      },
      {
        l:"Beam Width",
        v:"--kx-beam-width",
        t:"range",
        min:1,
        max:5,
        step:1,
        u:"px"
      },
      {
        l:"Beam Length",
        v:"--kx-beam-length",
        t:"range",
        min:5,
        max:40,
        step:1,
        u:"%"
      },
      {
        l:"Beam Angle",
        v:"--kx-beam-angle",
        t:"range",
        min:-45,
        max:45,
        step:1,
        u:"deg"
      }
    ]
  },

  {
    g:"Glow",
    f:[
      {
        l:"Glow Width",
        v:"--kx-beam-glow-width",
        t:"range",
        min:5,
        max:40,
        step:1,
        u:"px"
      },
      {
        l:"Blur",
        v:"--kx-beam-blur",
        t:"range",
        min:0,
        max:20,
        step:1,
        u:"px"
      },
      {
        l:"Glow Intensity",
        v:"--kx-beam-glow-intensity",
        t:"range",
        min:0,
        max:80,
        step:5,
        u:"%"
      }
    ]
  },

  {
    g:"Haze",
    f:[
      {
        l:"Haze Intensity",
        v:"--kx-beam-haze-intensity",
        t:"range",
        min:0,
        max:40,
        step:5,
        u:"%"
      },
      {
        l:"Haze Size",
        v:"--kx-beam-haze-size",
        t:"range",
        min:30,
        max:100,
        step:5,
        u:"%"
      }
    ]
  },

  {
    g:"Motion",
    f:[
      {
        l:"Beam Speed",
        v:"--kx-beam-speed",
        t:"range",
        min:3,
        max:20,
        step:1,
        u:"s"
      },
      {
        l:"Haze Speed",
        v:"--kx-beam-haze-speed",
        t:"range",
        min:3,
        max:20,
        step:1,
        u:"s"
      }
    ]
  },

  {
    g:"Interaction",
    f:[
      {
        l:"Tilt",
        v:"--kx-beam-tilt",
        t:"range",
        min:0,
        max:20,
        step:1,
        u:"deg"
      },
      {
        l:"Parallax",
        v:"--kx-beam-parallax",
        t:"range",
        min:0,
        max:60,
        step:2,
        u:"px"
      },
      {
        l:"Spot Size",
        v:"--kx-beam-spot-size",
        t:"range",
        min:100,
        max:600,
        step:20,
        u:"px"
      },
      {
        l:"Spot Intensity",
        v:"--kx-beam-spot-intensity",
        t:"range",
        min:0,
        max:30,
        step:1,
        u:"%"
      }
    ]
  }
]

};




