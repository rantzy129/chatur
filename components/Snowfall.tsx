"use client";

import type { CSSProperties } from "react";

interface FlakeConfig {
  id: number;
  left: string;
  size: number;
  fallDuration: string;
  fallDelay: string;
  swayDuration: string;
  swayDelay: string;
  sway: string;
  opacity: number;
  isCrystal: boolean;
}

// Deterministic particle table to avoid SSR hydration mismatches and runtime RNG churn
const FLAKES: FlakeConfig[] = Array.from({ length: 34 }, (_, i) => {
  const leftPct = ((i * 29 + 7) % 98) + 1;
  const size = 6 + ((i * 7) % 11);
  const fallDuration = 10 + ((i * 3.7) % 12);
  const fallDelay = -((i * 1.9) % 18);
  const swayDuration = 3.8 + ((i * 1.3) % 4.2);
  const swayDelay = -((i * 0.9) % 5);
  const sway = 18 + ((i * 11) % 34);
  const opacity = 0.35 + ((i * 13) % 5) * 0.11;
  const isCrystal = i % 3 !== 0;

  return {
    id: i,
    left: `${leftPct}%`,
    size,
    fallDuration: `${fallDuration.toFixed(1)}s`,
    fallDelay: `${fallDelay.toFixed(1)}s`,
    swayDuration: `${swayDuration.toFixed(1)}s`,
    swayDelay: `${swayDelay.toFixed(1)}s`,
    sway: `${sway}px`,
    opacity: Number(opacity.toFixed(2)),
    isCrystal,
  };
});

/**
 * Lightweight, pointer-transparent falling snow overlay for the holiday season.
 */
export default function Snowfall() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 overflow-hidden select-none"
    >
      {FLAKES.map((flake) => {
        const fallStyle = {
          left: flake.left,
          top: "-24px",
          opacity: flake.opacity,
          "--fall-duration": flake.fallDuration,
          "--fall-delay": flake.fallDelay,
        } as CSSProperties;

        const swayStyle = {
          width: `${flake.size}px`,
          height: `${flake.size}px`,
          "--sway": flake.sway,
          "--sway-duration": flake.swayDuration,
          "--sway-delay": flake.swayDelay,
        } as CSSProperties;

        return (
          <div
            key={flake.id}
            style={fallStyle}
            className="snowflake-particle snowflake-fall absolute"
          >
            <div style={swayStyle} className="snowflake-sway flex items-center justify-center">
              {flake.isCrystal ? (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-full w-full text-white drop-shadow-[0_1px_3px_rgba(100,116,139,0.45)]"
                >
                  <path
                    d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <circle cx="12" cy="12" r="2" fill="currentColor" />
                </svg>
              ) : (
                <span className="block h-full w-full rounded-full bg-white/90 shadow-[0_0_6px_rgba(148,163,184,0.55)]" />
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
