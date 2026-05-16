'use client';

import { useRef, useCallback, useEffect, useMemo } from 'react';
import type { Cell } from '@/lib/sampleTarget';
import type { Photo } from '@/data/photos';

type Props = {
  cells: Cell[];
  photos: Photo[];
  size: number;
  seed: number;
  onHover: (photo: Photo | null) => void;
};

const FALLOFF_RADIUS = 2.6;
const SCALE_AMP = 1.8;

export default function MosaicCanvas({ cells, photos, size, seed, onHover }: Props) {
  const photoMap = useMemo(() => new Map(photos.map((p) => [p.id, p])), [photos]);

  const containerRef = useRef<HTMLDivElement>(null);
  // Index → tile DOM element. Populated by ref callbacks, cleaned up on unmount.
  const tileRefs = useRef(new Map<number, HTMLDivElement>());
  const rafRef = useRef(0);

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const el = containerRef.current;
      if (!el) return;

      // Capture mouse position synchronously; bbox read happens inside RAF.
      const mx = e.clientX;
      const my = e.clientY;

      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        const { left, top, width, height } = el.getBoundingClientRect();
        const gx = ((mx - left) / width) * size;
        const gy = ((my - top) / height) * size;

        for (const [i, div] of tileRefs.current) {
          const col = i % size;
          const row = Math.floor(i / size);

          // Distance from mouse to tile centre in grid units
          const d = Math.hypot(gx - (col + 0.5), gy - (row + 0.5));
          const fo = Math.max(0, 1 - d / FALLOFF_RADIUS) ** 2;
          const scale = 1 + SCALE_AMP * fo;

          // Bypass React — write directly to style for 60 fps smoothness
          div.style.transition = 'none';
          div.style.transform = `translate(-50%,-50%) scale(${scale.toFixed(4)})`;
          div.style.zIndex = String(Math.round(scale * 20));
        }
      });
    },
    [size],
  );

  const handleMouseLeave = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    for (const div of tileRefs.current.values()) {
      // Re-enable CSS transition only for the ease-back-to-rest movement
      div.style.transition = 'transform 0.22s';
      div.style.transform = 'translate(-50%,-50%) scale(1)';
      div.style.zIndex = '';
    }
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative aspect-square w-full"
      style={{ containerType: 'size' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Faint serif glyph — decorative shape guide */}
      <span
        aria-hidden
        className="pointer-events-none select-none absolute inset-0 flex items-center justify-center font-serif leading-none text-border/30"
        style={{ fontSize: '75cqmin' }}
      >
        ♥
      </span>

      {cells.map((cell, i) => {
        if (!cell.on || cell.photoId === null) return null;
        const photo = photoMap.get(cell.photoId);
        if (!photo) return null;

        const col = i % size;
        const row = Math.floor(i / size);

        // Delay varies per tile and changes each seed so the burst feels organic
        const delay = Math.abs(Math.sin(i * 12.9898 + seed)) * 0.4;

        return (
          <div
            key={`${seed}-${i}`}
            ref={(el) => {
              if (el) tileRefs.current.set(i, el);
              else tileRefs.current.delete(i);
            }}
            style={{
              position: 'absolute',
              left: `${((col + 0.5) / size) * 100}%`,
              top: `${((row + 0.5) / size) * 100}%`,
              width: `${100 / size}%`,
              height: `${100 / size}%`,
              backgroundImage: `url(${photo.src})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              transform: 'translate(-50%,-50%) scale(1)',
              transition: 'transform 0.22s',
              animation: 'shuffle-in 0.5s ease-out both',
              animationDelay: `${delay}s`,
            }}
            onMouseEnter={() => onHover(photo)}
            onMouseLeave={() => onHover(null)}
          />
        );
      })}
    </div>
  );
}
