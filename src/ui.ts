import { render, setShape, setEdgeCount ,setWireframeMode,rotate} from "./render.js";

export function initUI(canvas: HTMLCanvasElement) {
  const btnCube = document.getElementById('btnCube') as HTMLButtonElement;
  const btnSphere = document.getElementById('btnSphere') as HTMLButtonElement;
  const btnPrism = document.getElementById('btnPrism') as HTMLButtonElement;
  const edgesSlider = document.getElementById('edgesSlider') as HTMLInputElement;
  const edgesValue = document.getElementById('edgesValue') as HTMLElement;
  const wireframeToggle = document.getElementById('wireframeToggle') as HTMLInputElement;

  
  // Mouse drag rotation
  let isDragging = false;
  let lastX = 0;
  let lastY = 0;

  canvas.addEventListener("mousedown", (e) => {
    isDragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
  });
  canvas.addEventListener("mousemove", (e) => {
    if (!isDragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;

    rotate(dx, dy);   // update rotation angles
    render();         // redraw shape
  });

  canvas.addEventListener("mouseup", () => {
    isDragging = false;
  });

  canvas.addEventListener("mouseleave", () => {
    isDragging = false;
  });

  // Cube button
  btnCube.onclick = () => {
    setShape('cube');
    edgesSlider.disabled = true;   // cube doesn’t need edge count
    edgesValue.textContent = '-';
    render();
  };

  // Sphere button
  btnSphere.onclick = () => {
    setShape('sphere');
    edgesSlider.disabled = false;
    setEdgeCount(parseInt(edgesSlider.value));
    render();
  };

  // Prism button
  btnPrism.onclick = () => {
    setShape('prism');
    edgesSlider.disabled = false;
    setEdgeCount(parseInt(edgesSlider.value));
    render();
  };

  // Edges slider
  edgesSlider.oninput = () => {
    const val = parseInt(edgesSlider.value);
    edgesValue.textContent = val.toString();
    setEdgeCount(val);
    render();
  };

   // Wireframe toggle
  if (wireframeToggle) {
  wireframeToggle.onchange = () => {
    console.log("✅ Wireframe toggled:", wireframeToggle.checked);
    setWireframeMode(wireframeToggle.checked);
    render();
  };
} else {
  console.error("❌ wireframeToggle element not found");
}
}
