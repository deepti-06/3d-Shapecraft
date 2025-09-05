import { render, initRenderer, setShape, setEdgeCount, setScale, rotate } from "./render.js";
import { initUI } from "./ui.js";

export function init() {
  const canvas = document.getElementById("canvas") as HTMLCanvasElement;
  if (!canvas) throw new Error("Canvas not found");

  initRenderer(canvas);
  initUI(canvas);

  // Initial render
  console.log("callingrender...")
  render();
}

document.addEventListener("DOMContentLoaded", init);

