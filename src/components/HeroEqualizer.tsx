import React from "react";

const BARS = [0.35, 0.55, 0.75, 1, 0.85, 0.65, 0.9, 1, 0.7, 0.5, 0.8, 0.95, 0.6, 0.45, 0.7, 0.88, 0.55, 0.4];

export const HeroEqualizer: React.FC<{ isPlaying?: boolean }> = ({ isPlaying = false }) => (
  <div
    className={`ny-hero-eq absolute left-1/2 top-[48%] z-[2] flex h-14 w-[min(96%,24rem)] -translate-x-1/2 -translate-y-1/2 items-center justify-center gap-[3px] px-2 ${isPlaying ? "ny-hero-eq--live" : ""}`}
    aria-hidden
  >
    {BARS.map((scale, i) => (
      <span
        key={i}
        className="ny-hero-eq__bar w-1 sm:w-1.5 rounded-full bg-primary/80"
        style={{
          height: `${scale * 100}%`,
          animationDelay: `${i * 0.07}s`,
        }}
      />
    ))}
  </div>
);