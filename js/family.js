// Family stage: one photo per world, crossfading in step with its word.
class Stage {
  static WORLDS = ["Sheva Jewels", "Sheva Cafe", "Sheva Alkaline Pods"];
  static HOLD_MS = 4200;

  constructor(root) {
    this.photos = [...root.querySelectorAll(".stage__photos img")];
    this.words = [...root.querySelectorAll(".stage__line span")];
    this.label = root.querySelector("[data-stage-world]");
    this.index = 0;
  }

  start() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setInterval(() => this.show((this.index + 1) % this.photos.length), Stage.HOLD_MS);
  }

  show(i) {
    this.index = i;
    this.photos.forEach((el, n) => el.classList.toggle("is-on", n === i));
    this.words.forEach((el, n) => el.classList.toggle("is-on", n === i));
    this.label.textContent = Stage.WORLDS[i];
  }
}

const stageRoot = document.querySelector("[data-stage]");
if (stageRoot) new Stage(stageRoot).start();
