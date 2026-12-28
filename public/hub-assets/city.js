// All geometry uses the native 1536 × 1024 coordinates of the commissioned city.
(() => {
  const art = document.querySelector(".art"),
    button = document.querySelector("#motion");
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 1536 1024");
  svg.setAttribute("aria-hidden", "true");
  art.insertBefore(svg, button);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let paused = reduced.matches,
    visible = false,
    frame,
    last = 0,
    seconds = 0;
  const routes = [
    "M308 638 429 607 775 654 925 676",
    "M493 535 557 460 788 494 882 506 967 440",
    "M935 381 1080 397",
  ];
  const travel = "M 214 375 C 132 180, 342 54, 533 147 S 815 314, 943 164";
  svg.innerHTML = `<defs>
 <linearGradient id="paper" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#7fbbff"/><stop offset="1" stop-color="#1342c4"/></linearGradient>
 </defs>
 <g id="commuter" opacity="0">
   <ellipse rx="16" ry="2.4" cx="11" cy="-1" transform="rotate(-7)" fill="#142854" opacity=".25"/>
   <g stroke="#071e52" stroke-width="4.6" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path id="leftLeg"/><path id="rightLeg"/>
   </g>
   <g id="coat">
    <path fill="#112448" d="M-1-43h5l.5 6h-6Z"/><ellipse cx="2" cy="-45" rx="4.2" ry="5.5" fill="#0d2042"/>
    <path d="M-7-38 0-41 8-38 6-27 7-20-7-20-5-30Z" fill="#0d3482"/>
    <path d="M-7-38 0-41 2-23-6-21-5-30Z" fill="#17489c"/>
    <g stroke-linecap="round" stroke-width="3.6" stroke="#0b2863" fill="none"><path id="leftArm"/><path id="rightArm"/></g>
    <rect id="bag" width="9" height="10" rx="1" x="7" y="-19" fill="#081938"/>
   </g>
 </g>
 <g id="charts"></g><g id="windows"></g>
 <g stroke-linecap="round" fill="none">${routes.map((d) => `<g><path d="${d}" pathLength="1" stroke="#2268ff" stroke-width="5" stroke-dasharray=".14 1" class="trace"/><path d="${d}" pathLength="1" stroke="#d4ffff" stroke-width="2" stroke-dasharray=".12 1" class="trace"/></g>`).join("")}</g>
 <path id="flight" d="${travel}" stroke="#367afd" stroke-width="2.3" fill="none" stroke-dasharray="7 10" opacity=".58"/>
 <g id="plane"><path d="M56 0 -41 -33 -24 2 -42 28Z" fill="url(#paper)"/><path d="M56 0 -21 5 -42 28Z" fill="#1750e9"/><path d="M56 0 -24 2 -20 18Z" fill="#082d9d"/><path d="M56 0 -32 -17 -24 2Z" fill="#b1d9ff"/></g>`;
  const charts = svg.querySelector("#charts"),
    windows = svg.querySelector("#windows");
  // Slanted axes follow the printed column charts.
  const roofs = [
    [416, 332, 15, 1.5, 0.95, -0.82],
    [806, 100, 14, 1, 0.98, -0.85],
    [1080, 585, 13, 1.5, 0.97, -0.88],
    [712, 838, 16, 2, 0.85, -0.96],
  ];
  const bars = [];
  for (const [x, y, dx, dy, sx, sy] of roofs) {
    for (let i = 0; i < 6; i++) {
      const g = document.createElementNS(svg.namespaceURI, "path"),
        X = x + dx * i,
        Y = y + dy * i;
      g.setAttribute("fill", i % 3 === 2 ? "#0954dc" : "#4a95f9");
      g.setAttribute("opacity", ".88");
      charts.append(g);
      bars.push({ g, X, Y, dx, dy, sx, sy, i });
    }
  }
  for (let j = 0; j < 9; j++)
    for (let i = 0; i < 12; i++) {
      if ((j < 2 && i > 7) || (j >= 7 && i < 10)) continue;
      const rect = document.createElementNS(svg.namespaceURI, "rect");
      rect.setAttribute("x", 1093 + i * 14.97);
      rect.setAttribute("y", 189 + j * 49.7 + i * 1.35);
      rect.setAttribute("width", 4);
      rect.setAttribute("height", 27);
      rect.setAttribute("fill", "#71e5ff");
      windows.append(rect);
    }
  const plane = svg.querySelector("#plane"),
    flight = svg.querySelector("#flight"),
    dist = flight.getTotalLength();
  const traces = [...svg.querySelectorAll(".trace")],
    lights = [...windows.children];
  const clamp = (x) => Math.min(1, Math.max(0, x));
  // A 13-step climb. Each planted foot stays on the same tread until the next stride.
  const walker = svg.querySelector("#commuter"),
    coat = svg.querySelector("#coat");
  const limbs = ["leftLeg", "rightLeg", "leftArm", "rightArm", "bag"].map(
    (id) => svg.querySelector("#" + id),
  );
  function climb(t) {
    const n = (t % 10) * 1.78;
    const fade = clamp(Math.min(n, 14 - n) * 1.8);
    walker.setAttribute("opacity", fade);
    if (!fade) return;
    const bounce = -1.05 * Math.sin(Math.PI * n) ** 2,
      swing = Math.cos(Math.PI * n);
    walker.setAttribute(
      "transform",
      `translate(${632 + 5 * n} ${950 - 6.2 * n})`,
    );
    coat.setAttribute("transform", `translate(0 ${bounce})`);
    for (let j = 0; j < 2; j++) {
      const side = j ? 1 : -1,
        phase = (n + j) % 2;
      const stride =
        phase < 1 ? -phase : phase - 2 + Math.sin((phase - 1) * Math.PI) * 0.22;
      const lift = phase < 1 ? 0 : Math.sin((phase - 1) * Math.PI) * 6;
      const x = side * 3 + stride * 5,
        y = -stride * 6.2 - lift - 3;
      limbs[j].setAttribute(
        "d",
        `M${side * 3} ${-22 + bounce} Q${side * 3 + lift * 0.8} -13 ${x} ${y}l2 -1`,
      );
      limbs[2 + j].setAttribute(
        "d",
        `M${side * 6} -36 Q${side * 9} -30 ${side * 9 + side * swing * 3} ${-20 - side * swing * 2}`,
      );
    }
    limbs[4].setAttribute("transform", `translate(${swing * 3} ${-2 * swing})`);
  }
  function draw(t) {
    climb(t);
    const u = (t % 10) / 8.3,
      progress = clamp(u);
    const p = flight.getPointAtLength(progress * dist),
      q = flight.getPointAtLength(progress * dist + 1);
    const fade = clamp(Math.min(u, 1 - u) * 7);
    plane.setAttribute(
      "transform",
      `translate(${p.x},${p.y}) rotate(${Math.atan2(q.y - p.y, q.x - p.x) * 57.296}) scale(${0.9 + 0.14 * Math.sin(progress * 6)} ${0.78 + 0.22 * Math.cos(progress * 10)})`,
    );
    plane.setAttribute("opacity", fade);
    flight.setAttribute("opacity", fade * 0.62);
    flight.setAttribute("stroke-dashoffset", -t * 25);
    traces.forEach((el, i) =>
      el.setAttribute(
        "stroke-dashoffset",
        0.2 - ((t / 4 + Math.floor(i / 2) * 0.33) % 1) * 1.25,
      ),
    );
    bars.forEach(({ g, X, Y, dx, dy, sx, sy, i }, j) => {
      const h = (12 + i * 4.4) * (0.63 + 0.34 * Math.sin(2 * t - j * 0.52));
      g.setAttribute(
        "d",
        `M${X} ${Y}l${dx * 0.65} ${dy * 0.65} ${sx * h} ${sy * h} ${-dx * 0.65} ${-dy * 0.65}Z`,
      );
    });
    lights.forEach((el, i) =>
      el.setAttribute(
        "opacity",
        clamp(Math.sin(1.5 * t + i * 0.52) * 2 - 0.95),
      ),
    );
  }
  function tick(now) {
    if (now - last >= 32) {
      seconds += Math.min(0.1, (now - last) / 1000);
      last = now;
      draw(seconds);
    }
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    if (visible && !paused && !document.hidden) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
    button.setAttribute("aria-label", paused ? "播放動畫" : "暫停動畫");
    button.title = button.getAttribute("aria-label");
    button.innerHTML = paused
      ? icon("play")
      : '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M4 2h3v12H4zm5 0h3v12H9z"/></svg>';
  }
  button.onclick = () => {
    paused = !paused;
    sync();
  };
  reduced.onchange = () => {
    paused = reduced.matches;
    sync();
  };
  document.addEventListener("visibilitychange", sync);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(art);
  draw(0);
  sync();
})();
