/* ============================================================
   kuku — landing page index
   Author: Reinhart (Кири)

   One company, many landing pages. Each page lives in its own
   root folder and is fully self-contained (its own style, its
   own animation). Add one:
     1. Create /<slug>/index.html
     2. Add one entry below.
   The home grid is built from this list. No page is listed
   here until its folder exists.
   ============================================================ */
window.KUKU_PROJECTS = [
  { slug: "kinetic",  n: "01", title: "Kinetic",  tags: ["GSAP", "Split text"],        accent: "#ff4d2e" },
  { slug: "particles",n: "02", title: "Particles",tags: ["tsParticles", "Canvas"],     accent: "#f5f4f0" },
  { slug: "liquid",   n: "03", title: "Liquid",   tags: ["WebGL", "Displacement"],     accent: "#cf4520" },
  { slug: "stats",    n: "04", title: "Counters", tags: ["countUp", "Scroll"],         accent: "#f2b705" },
  { slug: "reveal",   n: "05", title: "Reveal",   tags: ["clip-path", "Marquee"],      accent: "#111111" },
  { slug: "parallax", n: "06", title: "Parallax", tags: ["Parallax", "Image trail"],   accent: "#c8102e" },
  { slug: "content",  n: "07", title: "Content",  tags: ["Lenis", "Text vortex"],      accent: "#d6a878" },
  { slug: "trail",    n: "08", title: "Trail",    tags: ["codrops", "GSAP"],           accent: "#eca324" },
  { slug: "typewriter",n:"09", title: "Typewriter",tags:["typed.js", "Terminal"],       accent: "#ff5b2e" },
  { slug: "linedraw", n: "10", title: "Line draw", tags: ["vivus", "SVG"],              accent: "#e0531f" },
  { slug: "glitch",   n: "11", title: "Glitch",   tags: ["powerglitch", "RGB split"],  accent: "#ff3b2f" },
  { slug: "brako",    n: "12", title: "Studio",   tags: ["Lenis", "Light bars"],       accent: "#ff5b2e" },
  { slug: "readymag", n: "13", title: "Canvas",   tags: ["Motion", "Collage"],         accent: "#ff5a1f" },
  { slug: "gallery",  n: "14", title: "Works",    tags: ["CSS 3D", "Curved wall"],     accent: "#f3f3f1" },
  { slug: "morph",    n: "15", title: "Morph",    tags: ["flubber", "SVG"],            accent: "#ff4d2e" },
  { slug: "burst",    n: "16", title: "Burst",    tags: ["mo.js", "Click"],            accent: "#f2b705" },
  { slug: "shake",    n: "17", title: "Impact",   tags: ["animate.css", "Shake"],      accent: "#e5331f" },
  { slug: "popin",    n: "18", title: "Bounce",   tags: ["Motion", "Spring"],          accent: "#ff4d2e" },
  { slug: "lightsweep",n:"19", title: "Shine",    tags: ["CSS", "Light sweep"],        accent: "#ff7a1a" },
  { slug: "slider",   n: "20", title: "Reel",     tags: ["Swiper", "Coverflow"],       accent: "#ff4d2e" },
  { slug: "zoom",     n: "21", title: "Tunnel",   tags: ["CSS 3D", "Zoom through"],     accent: "#ff5b2e" },
  { slug: "shift",    n: "22", title: "Shift",    tags: ["clip-path", "Shape in"],      accent: "#b4472a" },
  { slug: "flip",     n: "23", title: "Flip",     tags: ["CSS 3D", "Card flip"],        accent: "#ff5b2e" },
  { slug: "flux",     n: "24", title: "Flux",     tags: ["SVG filter", "Liquid gold"],  accent: "#e7c25a" },
  { slug: "overshoot",n: "25", title: "Spring",   tags: ["Motion", "Overshoot"],        accent: "#ff5b2e" },
  { slug: "pin",      n: "26", title: "Pin",      tags: ["GSAP", "ScrollTrigger"],      accent: "#ff5b2e" },
  { slug: "marquee",  n: "27", title: "Ticker",   tags: ["Scroll", "Marquee"],          accent: "#ff7a1a" },
  { slug: "magnetic", n: "28", title: "Magnetic", tags: ["Pointer", "Lerp"],            accent: "#ff4d2e" },
  { slug: "scramble", n: "29", title: "Decode",   tags: ["baffle.js", "Glyphs"],        accent: "#ff5b2e" },
  { slug: "tilt",     n: "30", title: "Tilt",     tags: ["vanilla-tilt", "3D"],         accent: "#e0531f" },
  { slug: "flap",     n: "31", title: "Flap",     tags: ["Split-flap", "Board"],        accent: "#ff5b2e" },
  { slug: "stack",    n: "32", title: "Stack",    tags: ["CSS sticky", "Scroll"],       accent: "#ff5b2e" },
  { slug: "goo",      n: "33", title: "Goo",      tags: ["SVG filter", "Metaballs"],    accent: "#ff7a1a" },
  { slug: "spotlight",n: "34", title: "Spotlight",tags: ["CSS mask", "Pointer"],        accent: "#ff5b2e" },
  { slug: "drag",     n: "35", title: "Drag",     tags: ["Motion", "Rubber band"],      accent: "#ff4d2e" },
  { slug: "grain",    n: "36", title: "Grain",    tags: ["Canvas", "Film noise"],       accent: "#ff5b2e" },
  { slug: "ripple",   n: "37", title: "Ripple",   tags: ["Canvas", "Water"],            accent: "#ff6a2a" },
  { slug: "skew",     n: "38", title: "Skew",     tags: ["Lenis", "Velocity"],          accent: "#ff5b2e" },
  { slug: "blur",     n: "39", title: "Blur",     tags: ["IO", "Focus pull"],           accent: "#ff5b2e" },
  { slug: "fluid",    n: "40", title: "Fluid",    tags: ["WebGL", "Navier-Stokes"],     accent: "#ff7a1a" },
  { slug: "split",    n: "41", title: "Split",    tags: ["SplitType", "Line reveal"],   accent: "#ff5b2e" },
  { slug: "ring",     n: "42", title: "Ring",     tags: ["SVG textPath", "Spin"],       accent: "#ff5b2e" },
  { slug: "physics",  n: "43", title: "Physics",  tags: ["matter.js", "Gravity"],       accent: "#ff7a1a" },
  { slug: "transition",n:"44", title: "Transition",tags:["GSAP", "Curtain wipe"],        accent: "#ff5b2e" },
  { slug: "orbit",    n: "45", title: "Orbit",    tags: ["three.js", "3D drag"],        accent: "#ff5b2e" },
  { slug: "wave",     n: "46", title: "Wave",     tags: ["Canvas", "Sine distort"],     accent: "#ff7a1a" }
];
