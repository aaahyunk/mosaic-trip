import type { Cell } from './sampleTarget';
import type { Photo } from '@/data/photos';

// ── Seeded RNG — mulberry32 ───────────────────────────────────────────────────

function mulberry32(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ── Color distance — perceptually weighted squared RGB ────────────────────────
// Weights R:2 G:4 B:3 approximate luminance sensitivity.
// Squared (no sqrt) is sufficient for ranking.

function colorDist(
  a: [number, number, number],
  b: [number, number, number],
): number {
  const dr = a[0] - b[0];
  const dg = a[1] - b[1];
  const db = a[2] - b[2];
  return 2 * dr * dr + 4 * dg * dg + 3 * db * db;
}

// ── Weighted random pick ──────────────────────────────────────────────────────

function weightedPick<T>(rng: () => number, items: T[], weights: number[]): T {
  const total = weights.reduce((acc, w) => acc + w, 0);
  let r = rng() * total;
  for (let i = 0; i < items.length - 1; i++) {
    r -= weights[i];
    if (r <= 0) return items[i];
  }
  return items[items.length - 1];
}

// ── Public API ────────────────────────────────────────────────────────────────

/**
 * Assigns a photoId to every on-cell by color-matching against photos[].
 *
 * K = 1 + round(diversity/100 * 19)        — candidate pool size (1..20)
 * weight[rank] = (1/(rank+1))^power         — rank-0 is always heaviest
 * power = 1 - diversity/100                 — 0 at max diversity → uniform
 */
export function buildMosaic(
  sampled: Cell[],
  photos: Photo[],
  diversity: number,
  seed: number,
): Cell[] {
  const rng = mulberry32(seed);
  const K = Math.round(1 + (diversity / 100) * 19);
  const power = 1 - diversity / 100;

  return sampled.map((cell) => {
    if (!cell.on) return cell;

    // Rank all photos by perceptual color distance (ascending)
    const ranked = photos
      .map((photo) => ({ photo, dist: colorDist(cell.color, photo.avg) }))
      .sort((a, b) => a.dist - b.dist);

    const topK = ranked.slice(0, K);

    // weight[i] = 1/(i+1)^power
    // power=1 (diversity=0, K=1): only the best match
    // power=0 (diversity=100, K=20): uniform over 20 candidates
    const weights = topK.map((_, i) => Math.pow(1 / (i + 1), power));

    const { photo } = weightedPick(rng, topK, weights);
    return { ...cell, photoId: photo.id };
  });
}
