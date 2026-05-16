export type DrawKind = 'heart' | 'star' | 'mountain' | 'letter';

export type TargetSpec = {
  palette: string[];
  drawKind: DrawKind;
  letter?: string;
};

export type Cell = {
  on: boolean;
  color: [number, number, number];
  photoId: number | null;
};

const CELL_PX = 12;

// ── Shape drawing ────────────────────────────────────────────────────────────

// Parametric heart: x=16sin³t, y=13cos t−5cos2t−2cos3t−cos4t
function drawHeart(ctx: CanvasRenderingContext2D, w: number, h: number): void {
  const scale = Math.min(w, h) / 38;
  const cx = w / 2;
  // Vertical center of the parametric heart is at y≈-2 in formula units,
  // so shift canvas origin down by scale*2 to visually center it.
  const cy = h / 2 - scale * 2;

  ctx.beginPath();
  for (let i = 0; i <= 360; i++) {
    const t = (i * Math.PI) / 180;
    const x = cx + scale * 16 * Math.sin(t) ** 3;
    const y =
      cy -
      scale *
        (13 * Math.cos(t) -
          5 * Math.cos(2 * t) -
          2 * Math.cos(3 * t) -
          Math.cos(4 * t));
    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
}

function drawStar(ctx: CanvasRenderingContext2D, w: number, h: number): void {
  const cx = w / 2;
  const cy = h / 2;
  const outerR = Math.min(w, h) * 0.45;
  const innerR = outerR * 0.4;

  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const angle = (i * Math.PI) / 5 - Math.PI / 2;
    const r = i % 2 === 0 ? outerR : innerR;
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
}

// Two-peak mountain silhouette with a saddle between them.
function drawMountain(ctx: CanvasRenderingContext2D, w: number, h: number): void {
  const pad = w * 0.05;
  ctx.beginPath();
  ctx.moveTo(pad, h * 0.88);       // base-left
  ctx.lineTo(w * 0.30, h * 0.42); // secondary peak
  ctx.lineTo(w * 0.42, h * 0.55); // saddle
  ctx.lineTo(w * 0.55, h * 0.12); // main peak
  ctx.lineTo(w - pad, h * 0.88);  // base-right
  ctx.closePath();
  ctx.fill();
}

function drawLetter(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  letter: string,
): void {
  const fontSize = Math.min(w, h) * 0.75;
  ctx.font = `bold ${fontSize}px serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(letter, w / 2, h / 2);
}

// ── Gradient ─────────────────────────────────────────────────────────────────

function buildGradient(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  palette: string[],
): CanvasGradient {
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  const last = Math.max(palette.length - 1, 1);
  palette.forEach((color, i) => grad.addColorStop(i / last, color));
  return grad;
}

// ── Public API ────────────────────────────────────────────────────────────────

export function sampleTarget(target: TargetSpec, size: number): Cell[] {
  if (typeof document === 'undefined') return [];
  const canvasSize = size * CELL_PX;

  const canvas = document.createElement('canvas');
  canvas.width = canvasSize;
  canvas.height = canvasSize;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = buildGradient(ctx, canvasSize, canvasSize, target.palette);

  switch (target.drawKind) {
    case 'heart':
      drawHeart(ctx, canvasSize, canvasSize);
      break;
    case 'star':
      drawStar(ctx, canvasSize, canvasSize);
      break;
    case 'mountain':
      drawMountain(ctx, canvasSize, canvasSize);
      break;
    case 'letter':
      drawLetter(ctx, canvasSize, canvasSize, target.letter ?? 'T');
      break;
  }

  const { data } = ctx.getImageData(0, 0, canvasSize, canvasSize);

  // 4-point sample positions within each 12×12-px cell (at 25% and 75% offsets)
  const offsets: [number, number][] = [
    [0.25, 0.25],
    [0.25, 0.75],
    [0.75, 0.25],
    [0.75, 0.75],
  ];

  const cells: Cell[] = [];

  for (let row = 0; row < size; row++) {
    for (let col = 0; col < size; col++) {
      let r = 0, g = 0, b = 0, a = 0;

      for (const [dx, dy] of offsets) {
        const px = Math.floor(col * CELL_PX + dx * CELL_PX);
        const py = Math.floor(row * CELL_PX + dy * CELL_PX);
        const i = (py * canvasSize + px) * 4;
        r += data[i];
        g += data[i + 1];
        b += data[i + 2];
        a += data[i + 3];
      }

      cells.push({
        on: a / 4 > 80,
        color: [Math.round(r / 4), Math.round(g / 4), Math.round(b / 4)],
        photoId: null,
      });
    }
  }

  return cells;
}
