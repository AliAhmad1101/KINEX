const COMPONENT = {

name:"Gradient-ASCII",
desc:"A gradient ASCII background with customizable properties and mouse interaction.",
cat:"Backgrounds",
html:`<div class="kx-ascii" data-kx="ascii-bg">
  <pre class="kx-ascii__field" aria-hidden="true"></pre>
</div>
`,
css:`@property --kx-ascii-x {
  syntax: "<number>";
  inherits: true;
  initial-value: 0.5;
}

@property --kx-ascii-y {
  syntax: "<number>";
  inherits: true;
  initial-value: 0.5;
}
.kx-ascii {
  /* Colors (KINEX green) */
  --kx-ascii-bg: #08090a;
  --kx-ascii-core: #f2fff6;
  --kx-ascii-light: #8af0a8;
  --kx-ascii-accent: #30d158;
  --kx-ascii-deep: #0b4a23;

  /* Blue variant:
  --kx-ascii-core: #ffffff;
  --kx-ascii-light: #7dd3fc;
  --kx-ascii-accent: #1d4ed8;
  --kx-ascii-deep: #0b1240;
  */

  /* Characters */
  --kx-ascii-chars: " .+xX0S8#@";
  --kx-ascii-font: ui-monospace, "SF Mono", Menlo, Consolas, monospace;
  --kx-ascii-size: 15px;
  --kx-ascii-line: 1.45;
  --kx-ascii-spacing: 0.12em;
  --kx-ascii-weight: 500;
  --kx-ascii-opacity: 0.8;

  /* Glow shape (shared with JS, values are fractions of the box) */
  --kx-ascii-rx: 0.75;
  --kx-ascii-ry: 0.85;
  --kx-ascii-cy: -0.05;
  --kx-ascii-shift: 0.25;

  /* Glow look */
  --kx-ascii-glow-opacity: 0.85;
  --kx-ascii-breathe-speed: 7s;
  --kx-ascii-breathe-scale: 1.06;
  --kx-ascii-vignette: 92%;

  /* Live characters (read by JS) */
  --kx-ascii-fps: 24;
  --kx-ascii-speed: 1;
  --kx-ascii-flicker: 0.1;
  --kx-ascii-grain: 0.12;

  /* Mouse (read by JS + CSS) */
  --kx-ascii-mouse-radius: 0.2;
  --kx-ascii-mouse-strength: 0.5;
  --kx-ascii-follow: 0.9s;

  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  isolation: isolate;
  background-color: var(--kx-ascii-bg);
  transition:
    --kx-x var(--kx-ascii-follow) cubic-bezier(0.22, 1, 0.36, 1),
    --kx-y var(--kx-ascii-follow) cubic-bezier(0.22, 1, 0.36, 1);
}

/* Shared gradient geometry */
.kx-ascii::before,
.kx-ascii__field {
  --kx-ascii-gx: calc((0.5 + (var(--kx-x) - 0.5) * var(--kx-ascii-shift)) * 100%);
  --kx-ascii-gy: calc(var(--kx-ascii-cy) * 100%);
  --kx-ascii-shape: ellipse calc(var(--kx-ascii-rx) * 100%) calc(var(--kx-ascii-ry) * 100%) at var(--kx-ascii-gx) var(--kx-ascii-gy);
}

/* Background glow */
.kx-ascii::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  opacity: var(--kx-ascii-glow-opacity);
  background: radial-gradient(
    var(--kx-ascii-shape),
    var(--kx-ascii-core) 0%,
    var(--kx-ascii-light) 20%,
    var(--kx-ascii-accent) 46%,
    var(--kx-ascii-deep) 70%,
    transparent 100%
  );
  transform-origin: 50% 0;
  animation: kx-ascii-breathe var(--kx-ascii-breathe-speed) ease-in-out infinite alternate;
  will-change: transform;
}

/* Live ASCII layer */
.kx-ascii__field {
  position: absolute;
  inset: 0;
  z-index: 1;
  margin: 0;
  padding: 0;
  overflow: hidden;
  pointer-events: none;
  user-select: none;
  white-space: pre;
  font-family: var(--kx-ascii-font);
  font-size: var(--kx-ascii-size);
  font-weight: var(--kx-ascii-weight);
  line-height: var(--kx-ascii-line);
  letter-spacing: var(--kx-ascii-spacing);
  opacity: var(--kx-ascii-opacity);
  color: transparent;
  background: radial-gradient(
    var(--kx-ascii-shape),
    #ffffff 0%,
    color-mix(in srgb, var(--kx-ascii-light) 55%, #ffffff) 24%,
    color-mix(in srgb, var(--kx-ascii-accent) 70%, #ffffff) 48%,
    color-mix(in srgb, var(--kx-ascii-accent) 60%, var(--kx-ascii-deep)) 72%,
    var(--kx-ascii-deep) 100%
  );
  -webkit-background-clip: text;
  background-clip: text;
}

/* Edge vignette */
.kx-ascii::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 2;
  pointer-events: none;
  background:
    linear-gradient(to bottom, transparent 55%, var(--kx-ascii-bg) 100%),
    radial-gradient(ellipse at 50% 30%, transparent 55%, var(--kx-ascii-bg) var(--kx-ascii-vignette));
}

.kx-ascii > :not(.kx-ascii__field) {
  position: relative;
  z-index: 3;
}

@keyframes kx-ascii-breathe {
  from {
    transform: scale(1);
  }
  to {
    transform: scale(var(--kx-ascii-breathe-scale));
  }
}

@media (prefers-reduced-motion: reduce) {
  .kx-ascii {
    transition: none;
  }

  .kx-ascii::before {
    animation: none;
  }
}
`,
on:(el)=>{{
  const field = el.querySelector(".kx-ascii__field");
  const css = getComputedStyle(el);
  const num = (name, fallback) => {
    const v = parseFloat(css.getPropertyValue(name));return Number.isNaN(v) ? fallback : v;
  };
  const ramp = css.getPropertyValue("--kx-ascii-chars").trim().replace(/^["']|["']$/g, "") || " .+xX0S8#@";
  const fps = num("--kx-ascii-fps", 24);
  const speed = num("--kx-ascii-speed", 1);
  const flicker = num("--kx-ascii-flicker", 0.1);
  const grain = num("--kx-ascii-grain", 0.12);
  const rx = num("--kx-ascii-rx", 0.75);
  const ry = num("--kx-ascii-ry", 0.85);
  const cy = num("--kx-ascii-cy", -0.05);
  const shift = num("--kx-ascii-shift", 0.25);
  const radius = num("--kx-ascii-mouse-radius", 0.2);
  const strength = num("--kx-ascii-mouse-strength", 0.5);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  let cols = 0;
  let rows = 0;
  let width = 0;
  let height = 0;
  let mx = 0.5, my = 0.5, tx = 0.5, ty = 0.5;
  let active = 0, targetActive = 0;
  let frame = null;
  let last = 0;

  const hash = (x, y, k) => {
    const s = Math.sin(x * 12.9898 + y * 78.233 + k * 37.719) * 43758.5453;
    return s - Math.floor(s);
  };

  const measure = () => {
    const probe = document.createElement("span");
    probe.textContent = "X".repeat(20);
    field.appendChild(probe);
    const charW = probe.getBoundingClientRect().width / 20;
    probe.remove();

    const fs = getComputedStyle(field);
    const lineH = parseFloat(fs.lineHeight) || parseFloat(fs.fontSize) * 1.4;

    width = field.clientWidth;
    height = field.clientHeight;
    cols = Math.ceil(width / charW) + 1;
    rows = Math.ceil(height / lineH) + 1;
  };

  const render = (t) => {
    const gx = 0.5 + (mx - 0.5) * shift;
    const reach = radius * Math.max(width, height);
    const tick = Math.floor(t * 6);
    let out = "";

    for (let y = 0; y < rows; y++) {
      const ny = y / rows;

      for (let x = 0; x < cols; x++) {
        const nx = x / cols;
        const dx = (nx - gx) / rx;
        const dy = (ny - cy) / ry;

        let v = 1 - Math.sqrt(dx * dx + dy * dy);
        v += Math.sin(nx * 16 + t * 1.3 + Math.sin(ny * 8 - t)) * Math.cos(ny * 12 - t * 0.9) * flicker;
        v += (hash(x, y, tick) - 0.5) * grain;

        if (active > 0.01) {
          const ax = (nx - mx) * width;
          const ay = (ny - my) * height;
          const d = Math.sqrt(ax * ax + ay * ay) / reach;
          if (d < 1) v += (1 - d) * (1 - d) * strength * active;
        }

        out += v <= 0 ? " " : ramp[Math.min(ramp.length - 1, Math.floor(v * ramp.length))];
      }
      out += "\n";
    }

    field.textContent = out;
  };

  const loop = (now) => {
    frame = requestAnimationFrame(loop);
    if (now - last < 1000 / fps) return;
    last = now;

    mx += (tx - mx) * 0.12;
    my += (ty - my) * 0.12;
    active += (targetActive - active) * 0.1;
    render((now / 1000) * speed);
  };

  const start = () => {
    if (reduced) return render(0);
    if (frame === null) frame = requestAnimationFrame(loop);
  };

  const stop = () => {
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
  };

  const onMove = (e) => {
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) return;

    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    const inside = x >= 0 && x <= 1 && y >= 0 && y <= 1;

    targetActive = inside ? 1 : 0;
    if (!inside) return;

    tx = x;
    ty = y;
    el.style.setProperty("--kx-x", x.toFixed(4));
    el.style.setProperty("--kx-y", y.toFixed(4));

    if (reduced) {
      mx = tx; my = ty; active = targetActive;
      render(0);
    }
  };

  const onLeave = () => {
    targetActive = 0;
    tx = 0.5;
    el.style.setProperty("--kx-x", 0.5);
  };

  const resize = new ResizeObserver(() => {
    measure();
    render(0);
  });

  const visibility = new IntersectionObserver((entries) => {
    entries[0].isIntersecting ? start() : stop();
  });

  resize.observe(el);
  visibility.observe(el);
  el.addEventListener("pointermove", onMove, { passive: true });
  el.addEventListener("pointerleave", onLeave);

  
}},
    groups:[
{
    g:"Colors",
    f:[
        {
            l:"Character Color",
            v:"--kx-ascii-color",
            t:"color",
            d:"#30D158"
        },
        {
            l:"Background",
            v:"--kx-ascii-bg",
            t:"color",
            d:"#050506"
        }
    ]
},


{
    g:"ASCII",
    f:[
        {
            l:"Character Set",
            v:"--kx-ascii-chars",
            t:"text",
            d:" .+xX0S8#@"
        },
        {
            l:"Character Size",
            v:"--kx-ascii-size",
            t:"range",
            min:6,
            max:24,
            d:12,
            u:"px",
            step:1
        },
        {
            l:"Density",
            v:"--kx-ascii-density",
            t:"range",
            min:0.3,
            max:2,
            d:1,
            step:0.1
        }
    ]
},


{
    g:"Motion",
    f:[
        {
            l:"Speed",
            v:"--kx-ascii-speed",
            t:"range",
            min:0.2,
            max:3,
            d:1,
            step:0.1
        },
        {
            l:"Flicker",
            v:"--kx-ascii-flicker",
            t:"range",
            min:0,
            max:0.5,
            d:0.1,
            step:0.05
        }
    ]
},
{
    g:"Effects",
    f:[
        {
            l:"Mouse Glow",
            v:"--kx-ascii-mouse-strength",
            t:"range",
            min:0,
            max:1,
            d:0.5,
            step:0.05
        },
        {
            l:"Grain",
            v:"--kx-ascii-grain",
            t:"range",
            min:0,
            max:0.5,
            d:0.12,
            step:0.05
        }
    ]
}
    ],
};




