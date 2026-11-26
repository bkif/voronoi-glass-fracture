import { applyImpulse, generateSeeds, renderVoronoi } from "./math/voronoi";

export function mountApp(root: HTMLElement): void {
  root.innerHTML = `
    <div style="padding:20px;display:flex;flex-direction:column;align-items:center;gap:12px;">
      <h1 style="margin:0;font-size:20px;">Voronoi Glass Fracture</h1>
      <div style="display:flex;gap:12px;align-items:center;">
        <label style="font-size:12px;">Cells <input id="cells" type="range" min="12" max="60" value="28"></label>
        <button id="reset-btn" type="button">Reset</button>
        <button id="png-btn" type="button">Export PNG</button>
      </div>
      <canvas id="v-canvas" width="600" height="400" style="border:1px solid #334155;border-radius:10px;cursor:crosshair;"></canvas>
    </div>
  `;

  const canvas = root.querySelector<HTMLCanvasElement>("#v-canvas")!;
  const ctx = canvas.getContext("2d")!;
  const cellsInput = root.querySelector<HTMLInputElement>("#cells")!;
  let seeds = generateSeeds(Number(cellsInput.value), canvas.width, canvas.height);

  canvas.addEventListener("click", (e) => {
    const rect = canvas.getBoundingClientRect();
    applyImpulse(seeds, e.clientX - rect.left, e.clientY - rect.top);
  });

  root.querySelector<HTMLButtonElement>("#reset-btn")!.addEventListener("click", () => {
    seeds = generateSeeds(Number(cellsInput.value), canvas.width, canvas.height);
  });

  root.querySelector<HTMLButtonElement>("#png-btn")!.addEventListener("click", () => {
    const a = document.createElement("a");
    a.href = canvas.toDataURL("image/png");
    a.download = "voronoi-fracture.png";
    a.click();
  });

  const loop = () => {
    for (const s of seeds) {
      s.x = (s.x + s.vx + canvas.width) % canvas.width;
      s.y = (s.y + s.vy + canvas.height) % canvas.height;
      s.vx *= 0.94;
      s.vy *= 0.94;
    }
    renderVoronoi(ctx, seeds, canvas.width, canvas.height, 6);
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}
