// Jutro preide v mrak, ko obiskovalec pomika stran skozi prvi razdelek.
const day = document.getElementById("day");
let waiting = false;

function update() {
  waiting = false;
  const travel = day.offsetHeight - window.innerHeight;
  const progress = travel > 0 ? -day.getBoundingClientRect().top / travel : 0;
  // Na začetku je malo čistega jutra, na koncu malo čistega mraka.
  const t = Math.min(1, Math.max(0, (progress - 0.12) / 0.66));
  day.style.setProperty("--night", (t * t * (3 - 2 * t)).toFixed(3));
}

function request() {
  if (!waiting) {
    waiting = true;
    requestAnimationFrame(update);
  }
}

addEventListener("scroll", request, { passive: true });
addEventListener("resize", request);
update();
