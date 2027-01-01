/**
 * Illustrated garden that grows as the visitor chooses space, sun, and needs.
 * Decorative only: the choices on the right are the accessible controls.
 */

import type { NeedId, SpaceId } from "@/content/plan-builder"
import type { SunId } from "@/content/types"

type GardenPreviewProps = {
  space: SpaceId
  size: number
  sun: SunId
  hasNeed: (id: NeedId) => boolean
}

/**
 * SVG scene for the current plan builder choices.
 * Size and sun appear as a caption. Plants appear only when the matching need is on.
 */
export function GardenPreview({ space, size, sun, hasNeed }: GardenPreviewProps) {
  const unit = "m²"
  const sunPreview = sun === "full" ? "full sun" : sun === "part" ? "part sun" : "mostly shade"

  return (
    <div className="relative min-h-[300px] bg-[#EEF2EC] sm:min-h-[420px]" aria-hidden="true">
      <svg viewBox="0 0 400 480" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id="sky" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor={sun === "shade" ? "#DDE4DE" : "#F4F1E6"} />
            <stop offset="1" stopColor="#EEF2EC" />
          </linearGradient>
        </defs>
        <rect width="400" height="480" fill="url(#sky)" />
        <g transform="translate(-40 120) scale(1.2)">
        {/* sun */}
        <g className="g-sun" style={{ opacity: sun === "shade" ? 0.25 : 1, transform: `translateY(${sun === "full" ? 0 : 14}px)` }}>
          <circle cx="330" cy="56" r={sun === "full" ? 24 : 18} fill="#F2C14E" />
          {sun === "part" && <path d="M300 70 q10 -18 28 -10 q14 -14 30 2 q16 0 14 16 h-76 q-8 -6 4 -8z" fill="#fff" />}
        </g>
        {/* the space */}
        {space === "balcony" && (
          <g>
            <rect x="0" y="230" width="400" height="70" fill="#D9CDB8" />
            <rect x="0" y="40" width="70" height="190" fill="#E7E1D5" />
            {[...Array(13)].map((_, i) => (
              <rect key={i} x={20 + i * 30} y="196" width="4" height="40" fill="#3C4540" opacity=".55" />
            ))}
            <rect x="10" y="192" width="390" height="6" rx="3" fill="#3C4540" opacity=".7" />
          </g>
        )}
        {space !== "balcony" && (
          <g>
            <rect x="0" y="210" width="400" height="90" fill={hasNeed("lawn") ? "#9CC08A" : "#C9BC9C"} className="g-ground" />
            {hasNeed("lawn") &&
              [...Array(8)].map((_, i) => <rect key={i} x={i * 50} y="210" width="25" height="90" fill="#8DB57A" className="g-grow" style={{ animationDelay: `${i * 40}ms` }} />)}
            {space === "compound" ? (
              <g>
                <rect x="18" y="120" width="120" height="92" fill="#F3EEE5" />
                <path d="M10 124 L78 82 L146 124 Z" fill="#B5552F" />
                <rect x="64" y="160" width="26" height="52" fill="#7A5C3E" />
                <rect x="30" y="140" width="24" height="20" fill="#9EB4C4" />
                <rect x="104" y="140" width="24" height="20" fill="#9EB4C4" />
              </g>
            ) : (
              <g>
                <rect x="10" y="110" width="170" height="102" fill="#F3EEE5" />
                {[...Array(4)].map((_, i) => (
                  <rect key={i} x={24 + i * 40} y="126" width="24" height="22" fill="#9EB4C4" />
                ))}
                {[...Array(4)].map((_, i) => (
                  <rect key={i} x={24 + i * 40} y="164" width="24" height="22" fill="#9EB4C4" />
                ))}
                <path d="M200 300 C 230 260, 260 240, 400 236" stroke="#E7DDC8" strokeWidth="18" fill="none" />
              </g>
            )}
          </g>
        )}
        {/* needs */}
        {hasNeed("trees") && (
          <g className="g-grow">
            <rect x="352" y="160" width="8" height="56" fill="#6B4F35" />
            <circle cx="356" cy="150" r="34" fill="#3F7A55" />
            <rect x="188" y="182" width="6" height="34" fill="#6B4F35" />
            <circle cx="191" cy="172" r="20" fill="#4E8A62" />
            <rect x="210" y="198" width="120" height="16" rx="8" fill="#5D9468" />
          </g>
        )}
        {hasNeed("beds") && (
          <g className="g-grow" style={{ animationDelay: "80ms" }}>
            <rect x={space === "balcony" ? 110 : 150} y="236" width="110" height="16" rx="8" fill="#7A5C3E" />
            {[...Array(9)].map((_, i) => (
              <circle key={i} cx={(space === "balcony" ? 118 : 158) + i * 12} cy={230 - (i % 2) * 6} r="6" fill={["#E0607E", "#F2C14E", "#F4F1E6", "#B5552F"][i % 4]} />
            ))}
          </g>
        )}
        {hasNeed("veg") && (
          <g className="g-grow" style={{ animationDelay: "120ms" }}>
            <rect x={space === "balcony" ? 250 : 280} y="250" width="96" height="26" fill="#8A6B4A" />
            {[...Array(6)].map((_, i) => (
              <path key={i} d={`M${(space === "balcony" ? 258 : 288) + i * 15} 250 q-6 -14 0 -20 q6 6 0 20`} fill="#4E8A62" />
            ))}
          </g>
        )}
        {hasNeed("pots") && (
          <g className="g-grow" style={{ animationDelay: "160ms" }}>
            {[0, 1, 2].map((i) => (
              <g key={i} transform={`translate(${(space === "balcony" ? 90 : 220) + i * 34} ${space === "balcony" ? 232 : 262})`}>
                <path d="M0 0 h22 l-3 22 h-16 z" fill="#B5552F" />
                <path d="M11 0 q-12 -22 -2 -30 q4 14 2 30 M11 0 q12 -20 4 -28 q-4 12 -4 28" fill="#3F7A55" />
              </g>
            ))}
          </g>
        )}
        {hasNeed("water") && (
          <g className="g-grow" style={{ animationDelay: "200ms" }}>
            <path d={space === "balcony" ? "M80 262 H380" : "M140 270 H390"} stroke="#5C8FB0" strokeWidth="3" strokeDasharray="2 8" strokeLinecap="round" fill="none" className="g-drip" />
          </g>
        )}
        </g>
      </svg>
      <p className="absolute left-5 top-5 rounded-full bg-white/80 px-3 py-1.5 text-[13px] font-medium text-ink-soft backdrop-blur">
        {size.toLocaleString()} {unit} · {sunPreview}
      </p>
    </div>
  )
}
