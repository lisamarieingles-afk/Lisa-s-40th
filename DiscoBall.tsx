import { useEffect, useRef } from "react"

export function DiscoBall({ size = 120 }: { size?: number }) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const colors = [
      "rgba(255,0,255,0.95)",
      "rgba(0,255,255,0.95)",
      "rgba(255,215,0,0.95)",
      "rgba(255,255,255,1)",
      "rgba(200,0,255,0.9)",
      "rgba(0,200,255,0.9)",
      "rgba(255,100,200,0.9)",
    ]

    const beams: HTMLDivElement[] = []
    const styleEls: HTMLStyleElement[] = []
    const beamCount = 20

    for (let i = 0; i < beamCount; i++) {
      const beam = document.createElement("div")
      const color = colors[Math.floor(Math.random() * colors.length)]
      const beamSize = 5 + Math.random() * 9

      beam.style.cssText = `
        position: absolute;
        width: ${beamSize}px;
        height: ${beamSize}px;
        border-radius: 50%;
        background: ${color};
        box-shadow: 0 0 ${beamSize * 2}px ${beamSize * 1.5}px ${color};
        top: 50%;
        left: 50%;
        opacity: 0;
        pointer-events: none;
        animation: shimmer-orbit-${i} ${3 + Math.random() * 4}s ease-in-out infinite;
        animation-delay: ${Math.random() * 4}s;
      `

      const r1 = size * 0.6 + Math.random() * size * 0.9
      const r2 = size * 0.5 + Math.random() * size * 1.1
      const a1 = Math.random() * 360
      const a2 = a1 + 70 + Math.random() * 110
      const a3 = a2 + 70 + Math.random() * 110

      const style = document.createElement("style")
      style.textContent = `
        @keyframes shimmer-orbit-${i} {
          0%   { opacity: 0; transform: translate(-50%, -50%) rotate(${a1}deg) translateX(${r1}px) scale(0.4); }
          30%  { opacity: 1; }
          50%  { opacity: 0.85; transform: translate(-50%, -50%) rotate(${a2}deg) translateX(${r2}px) scale(1); }
          70%  { opacity: 1; }
          100% { opacity: 0; transform: translate(-50%, -50%) rotate(${a3}deg) translateX(${r1}px) scale(0.4); }
        }
      `
      document.head.appendChild(style)
      styleEls.push(style)
      container.appendChild(beam)
      beams.push(beam)
    }

    return () => {
      beams.forEach(b => b.remove())
      styleEls.forEach(s => s.remove())
    }
  }, [size])

  const tileRows = 12
  const tileCols = 14
  const tileW = size / tileCols
  const tileH = size / tileRows

  return (
    <div
      ref={containerRef}
      style={{
        position: "relative",
        width: size * 2.6,
        height: size * 2.6,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        margin: "0 auto",
      }}
    >
      {/* Hanging string */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: 2,
          height: size * 0.65,
          background: "linear-gradient(to bottom, rgba(255,255,255,0.6), rgba(255,255,255,0.1))",
          zIndex: 2,
        }}
      />

      {/* Spinning disco ball */}
      <div
        style={{
          width: size,
          height: size,
          borderRadius: "50%",
          position: "relative",
          overflow: "hidden",
          animation: "disco-spin 5s linear infinite",
          flexShrink: 0,
          zIndex: 1,
          background: "radial-gradient(circle at 32% 28%, rgba(255,255,255,0.25) 0%, rgba(160,160,175,0.2) 25%, rgba(80,80,100,0.5) 60%, rgba(20,20,30,0.95) 100%)",
          boxShadow: `
            0 0 20px rgba(255,255,255,0.15),
            0 0 40px rgba(200,200,255,0.1),
            inset -12px -12px 30px rgba(0,0,0,0.8),
            inset 8px 8px 20px rgba(255,255,255,0.08)
          `,
        }}
      >
        {/* Mirror tiles — classic silver/chrome */}
        {Array.from({ length: tileRows }).map((_, row) =>
          Array.from({ length: tileCols }).map((_, col) => {
            const rowFraction = row / (tileRows - 1)
            const colFraction = col / (tileCols - 1)
            const distFromCenter = Math.sqrt(
              Math.pow(colFraction - 0.5, 2) + Math.pow(rowFraction - 0.5, 2)
            )

            // Vary lightness based on position — brighter near top-left highlight
            const highlightBoost = Math.max(0, 1 - distFromCenter * 2.5)
            const baseL = 45 + highlightBoost * 35
            const variation = (Math.random() - 0.5) * 25
            const lightness = Math.min(90, Math.max(25, baseL + variation))

            // Occasionally tint a tile very subtly
            const tintHue = [0, 200, 280][Math.floor(Math.random() * 3)]
            const tintSat = Math.random() > 0.75 ? 20 + Math.random() * 20 : 0

            return (
              <div
                key={`${row}-${col}`}
                style={{
                  position: "absolute",
                  width: tileW - 1.5,
                  height: tileH - 1.5,
                  left: col * tileW + 0.75,
                  top: row * tileH + 0.75,
                  background: `hsl(${tintHue}, ${tintSat}%, ${lightness}%)`,
                  boxShadow: lightness > 70
                    ? `inset 0 0 2px rgba(255,255,255,0.9), inset 1px 1px 1px rgba(255,255,255,0.7)`
                    : `inset 0 0 1px rgba(255,255,255,0.3)`,
                  borderRadius: 1,
                }}
              />
            )
          })
        )}

        {/* Bright specular highlight */}
        <div
          style={{
            position: "absolute",
            width: size * 0.3,
            height: size * 0.2,
            top: "10%",
            left: "15%",
            borderRadius: "50%",
            background: "radial-gradient(ellipse, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.4) 50%, transparent 100%)",
            pointerEvents: "none",
            zIndex: 3,
          }}
        />
      </div>
    </div>
  )
}
