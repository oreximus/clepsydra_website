"use client";

import { cn } from "@/lib/utils";
import { useOrbitPause } from "@/components/graphics/use-orbit-pause";

/**
 * Isometric "precision stack" — layered glass plates with an orbit glyph.
 * Procedural SVG, no raster weight.
 */
export function IsoStack({
  className,
  id = "iso",
}: {
  className?: string;
  id?: string;
}) {
  const plates = [
    { cy: 372, top: "#17307A", left: "#0C1D47", right: "#102559", opacity: 0.95 },
    { cy: 306, top: "#2B5FD9", left: "#173D9C", right: "#1E4ABD", opacity: 0.92 },
    { cy: 240, top: "#4A9DE8", left: "#2E6FC2", right: "#3B84D6", opacity: 0.9 },
    { cy: 174, top: "#9AD2F7", left: "#5CA9E3", right: "#7EC0EF", opacity: 0.92 },
  ];
  const halfW = 178;
  const halfH = 86;
  const thick = 15;
  const cx = 260;
  const { ref, paused } = useOrbitPause<SVGSVGElement>();

  return (
    <svg
      ref={ref}
      viewBox="0 0 520 500"
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none select-none", paused && "orbit-paused", className)}
    >
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#EAF4FD" />
          <stop offset="100%" stopColor="#DCEBFA" />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#4A9DE8" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#4A9DE8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-top`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.05" />
        </linearGradient>
      </defs>

      <circle cx="260" cy="250" r="236" fill={`url(#${id}-glow)`} />

      {/* Orbit rings */}
      <g
        className="animate-orbit"
        style={{ transformOrigin: "260px 250px" }}
        stroke="#2B5FD9"
        strokeOpacity="0.3"
        strokeWidth="1"
      >
        <ellipse cx="260" cy="250" rx="232" ry="232" strokeDasharray="2 9" />
        <circle cx="260" cy="18" r="4" fill="#2B5FD9" stroke="none" />
        <circle cx="492" cy="250" r="3" fill="#4A9DE8" stroke="none" />
      </g>
      <circle cx="260" cy="250" r="188" stroke="#2B5FD9" strokeOpacity="0.16" />

      {/* Vertical guide lines */}
      <g stroke="#2B5FD9" strokeOpacity="0.22" strokeDasharray="3 6">
        <line x1="260" y1="96" x2="260" y2="300" />
        <line x1="438" y1="174" x2="438" y2="372" />
        <line x1="82" y1="174" x2="82" y2="372" />
      </g>

      {plates.map((p, idx) => (
        <g
          key={p.cy}
          className={idx < 3 ? "animate-float-soft" : undefined}
          style={
            idx < 3
              ? {
                  animationDuration: `${7 + idx * 1.1}s`,
                  animationDelay: `${idx * 0.5}s`,
                }
              : undefined
          }
        >
          {/* extruded sides */}
          <polygon
            points={`${cx - halfW},${p.cy} ${cx},${p.cy + halfH} ${cx},${p.cy + halfH + thick} ${cx - halfW},${p.cy + thick}`}
            fill={p.left}
            opacity={p.opacity}
          />
          <polygon
            points={`${cx + halfW},${p.cy} ${cx},${p.cy + halfH} ${cx},${p.cy + halfH + thick} ${cx + halfW},${p.cy + thick}`}
            fill={p.right}
            opacity={p.opacity}
          />
          {/* top face */}
          <polygon
            points={`${cx},${p.cy - halfH} ${cx + halfW},${p.cy} ${cx},${p.cy + halfH} ${cx - halfW},${p.cy}`}
            fill={p.top}
            stroke="rgba(255,255,255,0.45)"
            strokeWidth="1"
          />
          <polygon
            points={`${cx},${p.cy - halfH} ${cx + halfW},${p.cy} ${cx},${p.cy + halfH} ${cx - halfW},${p.cy}`}
            fill={`url(#${id}-top)`}
          />
          {/* inner etched diamond */}
          <polygon
            points={`${cx},${p.cy - halfH + 26} ${cx + halfW - 54},${p.cy} ${cx},${p.cy + halfH - 26} ${cx - halfW + 54},${p.cy}`}
            fill="none"
            stroke="rgba(255,255,255,0.35)"
            strokeWidth="1"
            strokeDasharray="3 5"
          />
        </g>
      ))}

      {/* Top-hourglass glyph */}
      <g
        stroke="#FFFFFF"
        strokeOpacity="0.9"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M244 150 H276" />
        <path d="M244 198 H276" />
        <path d="M248 150 C248 164 260 168 260 174 C260 180 248 184 248 198" />
        <path d="M272 150 C272 164 260 168 260 174 C260 180 272 184 272 198" />
      </g>

      {/* Corner nodes */}
      {[
        [260, 88],
        [438, 174],
        [82, 174],
        [260, 458],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r="6" fill="#FFFFFF" fillOpacity="0.85" />
          <circle cx={x} cy={y} r="3" fill="#2B5FD9" />
        </g>
      ))}
    </svg>
  );
}
