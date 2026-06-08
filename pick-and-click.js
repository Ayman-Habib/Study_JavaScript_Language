export function pick() {
  const NS = "http://www.w3.org/2000/svg";

  function createOrGet(selector, klass) {
    let el = document.querySelector(selector);
    if (!el) {
      el = document.createElement("div");
      if (klass) el.className = klass;
      document.body.appendChild(el);
    }
    return el;
  }

  const hslDisplay = createOrGet(".hsl", "hsl");
  const hueDisplay = createOrGet(".hue", "hue");
  const lumDisplay = createOrGet(".luminosity", "luminosity");

  let svg = document.querySelector("svg#pick-overlay");
  if (!svg) {
    svg = document.createElementNS(NS, "svg");
    svg.setAttribute("id", "pick-overlay");
    svg.setAttribute("width", "100%");
    svg.setAttribute("height", "100%");
    svg.style.position = "fixed";
    svg.style.left = "0";
    svg.style.top = "0";
    svg.style.pointerEvents = "none";
    svg.style.zIndex = "9999";
    document.body.appendChild(svg);
  }

  let axisX = svg.querySelector("#axisX");
  if (!axisX) {
    axisX = document.createElementNS(NS, "line");
    axisX.setAttribute("id", "axisX");
    axisX.setAttribute("stroke-width", "1");
    axisX.setAttribute("stroke", "rgba(255,255,255,0.6)");
    svg.appendChild(axisX);
  }

  let axisY = svg.querySelector("#axisY");
  if (!axisY) {
    axisY = document.createElementNS(NS, "line");
    axisY.setAttribute("id", "axisY");
    axisY.setAttribute("stroke-width", "1");
    axisY.setAttribute("stroke", "rgba(255,255,255,0.6)");
    svg.appendChild(axisY);
  }

  function updateFromMouse(clientX, clientY) {
    const w = window.innerWidth;
    const h = window.innerHeight;

    let hue = (clientX / w) * 360;
    let lum = (clientY / h) * 100;

    hue = Math.round(hue);
    lum = Math.round(lum);

    const hslString = `hsl(${hue}, 50%, ${lum}%)`;

    document.body.style.background = hslString;

    hslDisplay.textContent = hslString;
    hueDisplay.textContent = String(hue);
    lumDisplay.textContent = `${lum}%`;

    axisX.setAttribute("x1", clientX);
    axisX.setAttribute("x2", clientX);
    axisX.setAttribute("y1", 0);
    axisX.setAttribute("y2", h);

    axisY.setAttribute("y1", clientY);
    axisY.setAttribute("y2", clientY);
    axisY.setAttribute("x1", 0);
    axisY.setAttribute("x2", w);

    return hslString;
  }

  updateFromMouse(window.innerWidth / 2, window.innerHeight / 2);

  function onMove(e) {
    updateFromMouse(e.clientX, e.clientY);
  }
  window.addEventListener("mousemove", onMove);

  function onClick(e) {
    const hsl = updateFromMouse(e.clientX, e.clientY);

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(hsl).catch(() => {
        fallbackCopy(hsl);
      });
    } else {
      fallbackCopy(hsl);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
    } catch (err) {
    }
    document.body.removeChild(ta);
  }

  window.addEventListener("click", onClick);

  function onResize() {
    const x = parseFloat(axisX.getAttribute("x1")) || window.innerWidth / 2;
    const y = parseFloat(axisY.getAttribute("y1")) || window.innerHeight / 2;
    updateFromMouse(x, y);
  }
  window.addEventListener("resize", onResize);

  return {
    destroy() {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("click", onClick);
      window.removeEventListener("resize", onResize);
      if (svg && svg.parentNode) svg.parentNode.removeChild(svg);
      [hslDisplay, hueDisplay, lumDisplay].forEach((el) => {
        if (el && el.parentNode) el.parentNode.removeChild(el);
      });
    },
  };
}