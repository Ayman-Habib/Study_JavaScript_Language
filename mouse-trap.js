const CIRCLE_SIZE = 50;
const RADIUS = CIRCLE_SIZE / 2;

let lastCircle = null;

export function createCircle() {
  document.addEventListener("click", (e) => {
    const circle = document.createElement("div");
    circle.className = "circle";
    circle.style.width = `${CIRCLE_SIZE}px`;
    circle.style.height = `${CIRCLE_SIZE}px`;
    circle.style.position = "absolute";
    circle.style.left = `${Math.round(e.clientX - RADIUS)}px`;
    circle.style.top = `${Math.round(e.clientY - RADIUS)}px`;
    circle.style.background = "white";
    circle.dataset.trapped = "false";

    document.body.appendChild(circle);
    lastCircle = circle;
  });
}

export function moveCircle() {
  document.addEventListener("mousemove", (e) => {
    if (!lastCircle) return;

    const circle = lastCircle;
    const box = document.querySelector(".box");
    if (!box) {
      circle.style.left = `${Math.round(e.clientX - RADIUS)}px`;
      circle.style.top = `${Math.round(e.clientY - RADIUS)}px`;
      return;
    }

    const boxRect = box.getBoundingClientRect();

    let cx = e.clientX;
    let cy = e.clientY;

    const fullyInsideX = cx > boxRect.left + RADIUS && cx < boxRect.right - RADIUS;
    const fullyInsideY = cy > boxRect.top + RADIUS && cy < boxRect.bottom - RADIUS;
    const fullyInsideStrict = fullyInsideX && fullyInsideY;

    if (circle.dataset.trapped === "true") {
      const minCx = boxRect.left + RADIUS;
      const maxCx = boxRect.right - RADIUS;
      const minCy = boxRect.top + RADIUS;
      const maxCy = boxRect.bottom - RADIUS;

      cx = Math.min(Math.max(cx, minCx), maxCx);
      cy = Math.min(Math.max(cy, minCy), maxCy);

      circle.style.left = `${Math.round(cx - RADIUS)}px`;
      circle.style.top = `${Math.round(cy - RADIUS)}px`;
      circle.style.background = "var(--purple)";
      return;
    }

    if (fullyInsideStrict) {
      circle.dataset.trapped = "true";
      circle.style.background = "var(--purple)"; 
      circle.style.left = `${Math.round(cx - RADIUS)}px`;
      circle.style.top = `${Math.round(cy - RADIUS)}px`;
      return;
    }

    const leftOverlap = (cx - RADIUS) < boxRect.right && (cx + RADIUS) > boxRect.left;
    const topOverlap = (cy - RADIUS) < boxRect.bottom && (cy + RADIUS) > boxRect.top;
    const overlapsBox = leftOverlap && topOverlap;

    if (overlapsBox && !fullyInsideStrict) {
      if (cx < boxRect.left) {
        cx = boxRect.left - RADIUS;
      } else if (cx > boxRect.right) {
        cx = boxRect.right + RADIUS;
      } else if (cy < boxRect.top) {
        cy = boxRect.top - RADIUS;
      } else {
        cy = boxRect.bottom + RADIUS;
      }
    }

    circle.style.left = `${Math.round(cx - RADIUS)}px`;
    circle.style.top = `${Math.round(cy - RADIUS)}px`;
    circle.style.background = "white";
  });
}

export function setBox() {
  const box = document.createElement("div");
  box.className = "box";
  box.style.position = "absolute";
  box.style.left = "50%";
  box.style.top = "50%";
  box.style.transform = "translate(-50%, -50%)";

  document.body.appendChild(box);
}
