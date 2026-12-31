import React from "react";
import { HeroFireworks } from "./HeroFireworks";
import { HeroEqualizer } from "./HeroEqualizer";
import { NewYearTitle } from "./NewYearTitle";
import { FestiveHeroEmblem } from "./FestiveHeroEmblem";

interface FestiveHeroSceneProps {
  isPlaying: boolean;
}

/** Reference mockup: fireworks, ribbon title, EQ bar, emblem cluster. */
export const FestiveHeroScene: React.FC<FestiveHeroSceneProps> = ({ isPlaying }) => (
  <div className="ny-scene w-full">
    <div className="ny-scene__fx" aria-hidden>
      <div className="ny-hero-sparkle absolute inset-0" />
      <HeroFireworks />
    </div>

    <div className="ny-scene__stage relative z-10 flex flex-col items-center pt-1 pb-2">
      <NewYearTitle />
      <div className="relative w-full max-w-md">
        <HeroEqualizer isPlaying={isPlaying} />
        <FestiveHeroEmblem isPlaying={isPlaying} />
      </div>
    </div>
  </div>
);