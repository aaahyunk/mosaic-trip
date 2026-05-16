"use client"

import { useState, useMemo } from "react"
import { Heart, Star, Mountain, Type, Shuffle } from "lucide-react"

import photos, { type Photo } from "@/data/photos"
import { sampleTarget, type DrawKind, type TargetSpec } from "@/lib/sampleTarget"
import { buildMosaic } from "@/lib/buildMosaic"
import MosaicCanvas from "@/components/MosaicCanvas"

// ── Constants ────────────────────────────────────────────────────────────────

const SIZE = 20

const TARGETS: Record<DrawKind, TargetSpec> = {
  heart:    { drawKind: "heart",    palette: ["#FBBFCA", "#BE123C"] },
  star:     { drawKind: "star",     palette: ["#FEF08A", "#A16207"] },
  mountain: { drawKind: "mountain", palette: ["#A7F3D0", "#064E3B"] },
  letter:   { drawKind: "letter",   palette: ["#BAE6FD", "#075985"], letter: "T" },
}

const PRESET_ICONS: Record<DrawKind, typeof Heart> = {
  heart: Heart, star: Star, mountain: Mountain, letter: Type,
}

const PRESET_LABELS: Record<DrawKind, string> = {
  heart: "Heart", star: "Star", mountain: "Mountain", letter: "Letter T",
}

// ── Component ────────────────────────────────────────────────────────────────

export default function MosaicStudio() {
  const [targetId, setTargetId]       = useState<DrawKind>("heart")
  const [diversity, setDiversity]     = useState(70)
  const [seed, setSeed]               = useState(1)
  const [hoveredPhoto, setHoveredPhoto] = useState<Photo | null>(null)

  // sampleTarget uses browser canvas — returns [] during SSR (guard inside fn)
  const sampled = useMemo(
    () => sampleTarget(TARGETS[targetId], SIZE),
    [targetId],
  )

  const cells = useMemo(
    () => buildMosaic(sampled, photos, diversity, seed),
    [sampled, diversity, seed],
  )

  return (
    <div className="h-screen w-screen flex overflow-hidden">

      {/* ── Left Sidebar ───────────────────────────────────────────────────── */}
      <aside className="w-[280px] flex-shrink-0 border-r border-border bg-sidebar flex flex-col p-6">

        {/* Photo strip */}
        <div className="mb-8">
          <h2 className="font-serif text-lg font-semibold text-foreground mb-4 tracking-wide">
            Uploaded photos
          </h2>
          <div className="grid grid-cols-5 gap-1.5">
            {photos.map((photo) => (
              <div
                key={photo.id}
                className="aspect-square rounded-sm cursor-pointer transition-transform hover:scale-110 hover:z-10"
                style={{
                  backgroundImage: `url(${photo.src})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
                onMouseEnter={() => setHoveredPhoto(photo)}
                onMouseLeave={() => setHoveredPhoto(null)}
              />
            ))}
          </div>
        </div>

        {/* Shape presets */}
        <div className="mb-8">
          <h2 className="font-serif text-lg font-semibold text-foreground mb-4 tracking-wide">
            Shape presets
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {(Object.keys(PRESET_ICONS) as DrawKind[]).map((id) => {
              const Icon = PRESET_ICONS[id]
              const active = targetId === id
              return (
                <button
                  key={id}
                  onClick={() => setTargetId(id)}
                  className={[
                    "aspect-square rounded border-2 flex flex-col items-center justify-center gap-2 transition-all duration-200",
                    active
                      ? "border-primary bg-primary/10"
                      : "border-border bg-card hover:border-primary/50",
                  ].join(" ")}
                >
                  <Icon
                    className={`w-8 h-8 ${active ? "text-primary" : "text-muted-foreground"}`}
                    strokeWidth={1.5}
                  />
                  <span className={`font-mono text-[10px] uppercase tracking-wider ${active ? "text-primary" : "text-muted-foreground"}`}>
                    {PRESET_LABELS[id]}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Diversity slider */}
        <div className="mb-8">
          <label className="block font-serif text-lg font-semibold text-foreground mb-4 tracking-wide">
            Color matching strength
          </label>
          <div className="space-y-2">
            <input
              type="range"
              min="0"
              max="100"
              value={diversity}
              onChange={(e) => setDiversity(+e.target.value)}
              className="w-full h-1.5 bg-input rounded-full appearance-none cursor-pointer accent-primary"
            />
            <div className="flex justify-between">
              <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider">Loose</span>
              <span className="font-mono text-[11px] text-primary font-medium">{diversity}%</span>
              <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider">Strict</span>
            </div>
          </div>
        </div>

        <div className="flex-1" />

        {/* Re-shuffle */}
        <button
          onClick={() => setSeed((s) => s + 1)}
          className="w-full py-3.5 px-4 bg-foreground text-background rounded flex items-center justify-center gap-2.5 hover:bg-foreground/90 transition-colors"
        >
          <Shuffle className="w-4 h-4" strokeWidth={2} />
          <span className="font-sans text-sm font-medium tracking-wide">Re-shuffle</span>
        </button>
      </aside>

      {/* ── Main canvas area ────────────────────────────────────────────────── */}
      <main className="flex-1 flex flex-col p-8 lg:p-12">
        <div className="flex-1 flex items-center justify-center">
          <div className="w-full max-w-[600px] bg-card border border-border rounded shadow-sm">
            <MosaicCanvas
              cells={cells}
              photos={photos}
              size={SIZE}
              seed={seed}
              onHover={setHoveredPhoto}
            />
          </div>
        </div>

        {/* Meta row */}
        <div className="h-8 flex items-center justify-center border-t border-border/50 mt-4 pt-4">
          {hoveredPhoto ? (
            <span className="font-mono text-[11px] text-muted-foreground">
              {hoveredPhoto.label}
              &nbsp;·&nbsp;
              <span style={{ color: hoveredPhoto.c1 }}>■</span>
              {" "}{hoveredPhoto.c1.toUpperCase()}
              &nbsp;→&nbsp;
              <span style={{ color: hoveredPhoto.c2 }}>■</span>
              {" "}{hoveredPhoto.c2.toUpperCase()}
              &nbsp;·&nbsp;{hoveredPhoto.cat}
            </span>
          ) : (
            <span className="font-mono text-[11px] text-muted-foreground/50">
              Hover over a tile for details
            </span>
          )}
        </div>
      </main>
    </div>
  )
}
