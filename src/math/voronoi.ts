export interface SeedPoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  hue: number;
}

export function generateSeeds(count: number, width: number, height: number): SeedPoint[] {
  const seeds: SeedPoint[] = [];
  for (let i = 0; i < count; i++) {
    seeds.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: 0,
      vy: 0,
      hue: 195 + Math.random() * 35,
    });
  }
  return seeds;
}

export function applyImpulse(seeds: SeedPoint[], ix: number, iy: number, strength = 180): void {
  for (const s of seeds) {
    const dx = s.x - ix;
    const dy = s.y - iy;
    const dist = Math.max(12, Math.hypot(dx, dy));
    const force = strength / dist;
    s.vx += (dx / dist) * force;
    s.vy += (dy / dist) * force;
  }
}

export function renderVoronoi(
  ctx: CanvasRenderingContext2D,
  seeds: SeedPoint[],
  width: number,
  height: number,
  step = 4
): void {
  for (let y = 0; y < height; y += step) {
    for (let x = 0; x < width; x += step) {
      let bestIdx = 0;
      let bestDist = Infinity;
      for (let i = 0; i < seeds.length; i++) {
        const dx = x - seeds[i].x;
        const dy = y - seeds[i].y;
        const d2 = dx * dx + dy * dy;
        if (d2 < bestDist) {
          bestDist = d2;
          bestIdx = i;
        }
      }
      ctx.fillStyle = `hsl(${seeds[bestIdx].hue}, 70%, ${25 + (bestIdx % 5) * 8}%)`;
      ctx.fillRect(x, y, step, step);
    }
  }
}
