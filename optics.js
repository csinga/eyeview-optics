"use strict";
// A paraxial, thin-lens drawing in arbitrary units. Parallel rays enter horizontally.
function trace(focal, sensor = 18) {
  if (![focal, sensor].every(v => Number.isFinite(v) && v > 0)) {
    throw new RangeError("Distances must be positive and finite");
  }
  const height = 4 * (1 - sensor / focal);
  return {
    height,
    width: 2 * Math.abs(height),
    relation: Math.abs(focal - sensor) < 1e-6 ? "On the screen" :
      focal < sensor ? "In front of the screen" : "Behind the screen"
  };
}

if (typeof module !== "undefined") module.exports = {trace};
if (typeof document !== "undefined") {
  const byId = id => document.getElementById(id);
  const film = byId("tour");
  const slider = byId("focus");
  for (const chapter of document.querySelectorAll("[data-time]")) {
    chapter.addEventListener("click", () => {
      film.currentTime = Number(chapter.dataset.time);
      film.play().catch(() => byId("caption").textContent = "Use the video play button to start.");
    });
  }
  film.addEventListener("timeupdate", () => {
    const chapters = [...document.querySelectorAll("[data-time]")];
    const active = chapters.filter(c => Number(c.dataset.time) <= film.currentTime).at(-1);
    for (const c of chapters) c.setAttribute("aria-pressed", String(active === c));
    byId("caption").textContent = active.dataset.caption;
  });
  function draw() {
    const f = Number(slider.value);
    const {height, width, relation} = trace(f);
    byId("rays").setAttribute("d", [-1,1].map(sign => {
      const start = 155 - sign * 80;
      const end = 155 - sign * height * 20;
      return "M 20 " + start + " H 244 L 604 " + end;
    }).join(" "));
    byId("extension").setAttribute("d", f <= 18 ? "" :
      [-1,1].map(s => "M604 " + (155 - s * height * 20) + " L" + (244 + f*20) + " 155").join(" "));
    byId("point").setAttribute("cx", String(244 + 20*f));
    byId("status").textContent = relation + " · Spread " + width.toFixed(2) + " units";
    byId("value").textContent = f.toFixed(1);
  }
  slider.addEventListener("input", draw);
  byId("reset").addEventListener("click", () => {slider.value = "18"; draw();});
  draw();
}
