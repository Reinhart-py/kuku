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
  { slug: "parallax", n: "06", title: "Parallax", tags: ["Parallax", "Image trail"],   accent: "#c8102e" }
];
