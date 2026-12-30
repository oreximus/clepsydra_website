"use client";

import { cn } from "@/lib/utils";
import { useOrbitPause } from "@/components/graphics/use-orbit-pause";

interface ClepsydraOrbProps {
  className?: string;
  animated?: boolean;
  id?: string;
}

/**
 * Signature "precision instrument" vector mark: tick ring, orbital paths and
 * an hourglass line-art centrepiece. Pure SVG so it stays crisp and cheap.
 */
export function ClepsydraOrb({
  className,
  animated = true,
  id = "clepsydra",
}: ClepsydraOrbProps) {
  const ticks = Array.from({ length: 72 }, (_, i) => i);
  const { ref, paused } = useOrbitPause<SVGSVGElement>(animated);
  return (
    <svg
      ref={ref}
      viewBox="0 0 600 600"
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none select-none", paused && "orbit-paused", className)}
    >
      <defs>
        <radialGradient id={`${id}-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--orb-accent, #4A9DE8)" stopOpacity="0.28" />
          <stop offset="60%" stopColor="var(--orb-accent, #4A9DE8)" stopOpacity="0.06" />
          <stop offset="100%" stopColor="var(--orb-accent, #4A9DE8)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.9" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0.35" />
        </linearGradient>
      </defs>

      <circle cx="300" cy="300" r="296" fill={`url(#${id}-glow)`} />

      {/* Outer tick ring */}
      <g className={animated ? "animate-orbit" : undefined} style={{ transformOrigin: "300px 300px" }}>
        {ticks.map((i) => {
          const major = i % 6 === 0;
          return (
            <line
              key={i}
              x1="300"
              y1={major ? 10 : 18}
              x2="300"
              y2={major ? 28 : 24}
              stroke="currentColor"
              strokeOpacity={major ? 0.55 : 0.28}
              strokeWidth={major ? 1.4 : 1}
              transform={`rotate(${i * 5} 300 300)`}
            />
          );
        })}
      </g>

      <circle cx="300" cy="300" r="260" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1" />
      <circle
        cx="300"
        cy="300"
        r="206"
        stroke="currentColor"
        strokeOpacity="0.26"
        strokeWidth="1"
        strokeDasharray="2 8"
        className={animated ? "animate-orbit-rev" : undefined}
        style={{ transformOrigin: "300px 300px" }}
      />
      <circle cx="300" cy="300" r="150" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1" />

      {/* Orbiting nodes */}
      <g className={animated ? "animate-orbit-fast" : undefined} style={{ transformOrigin: "300px 300px" }}>
        <circle cx="300" cy="40" r="5" fill="var(--orb-accent, #4A9DE8)" />
        <circle cx="300" cy="40" r="11" fill="var(--orb-accent, #4A9DE8)" fillOpacity="0.18" />
        <circle cx="524" cy="406" r="3.5" fill="currentColor" fillOpacity="0.55" />
      </g>
      <g className={animated ? "animate-orbit" : undefined} style={{ transformOrigin: "300px 300px" }}>
        <circle cx="300" cy="94" r="3" fill="currentColor" fillOpacity="0.5" />
        <circle cx="98" cy="380" r="4" fill="var(--orb-accent, #4A9DE8)" fillOpacity="0.8" />
      </g>

      {/* Hourglass / clepsydra centrepiece */}
      <g stroke={`url(#${id}-glass)`} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M236 208 H364" />
        <path d="M236 392 H364" />
        <path d="M252 208 C252 254 290 274 290 300 C290 326 252 346 252 392" />
        <path d="M348 208 C348 254 310 274 310 300 C310 326 348 346 348 392" />
        {/* falling grain */}
        <path d="M300 248 V300" strokeOpacity="0.65" strokeDasharray="3 7" />
        {/* sand levels */}
        <path d="M268 244 C280 252 320 252 332 244" strokeOpacity="0.55" />
        <path d="M262 378 C276 360 324 360 338 378" strokeOpacity="0.65" />
        <circle cx="300" cy="318" r="2.6" fill="var(--orb-accent, #4A9DE8)" stroke="none" />
      </g>
    </svg>
  );
}
