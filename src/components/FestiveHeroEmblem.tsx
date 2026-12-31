import React from "react";
import { Mic2, RadioTower } from "lucide-react";
import { IMAGES } from "../data";

interface FestiveHeroEmblemProps {
  isPlaying: boolean;
}

export const FestiveHeroEmblem: React.FC<FestiveHeroEmblemProps> = ({ isPlaying }) => (
  <div className="ny-emblem-cluster relative z-[5] w-full max-w-[22rem] sm:max-w-md mx-auto -mt-2 sm:-mt-3">
    <div className="relative flex items-center justify-center gap-2 sm:gap-5 md:gap-7">
      <div className="ny-gold-icon shrink-0" aria-hidden>
        <Mic2 className="w-8 h-8 sm:w-10 sm:h-10 md:w-11 md:h-11" strokeWidth={1.15} />
      </div>

      <div className="relative shrink-0">
        <div className="absolute -inset-8 bg-[radial-gradient(circle,rgba(109,59,215,0.35)_0%,transparent_70%)] opacity-80 pointer-events-none" aria-hidden />

        <div
          className={`ny-flag-disc relative w-36 h-36 sm:w-44 sm:h-44 md:w-48 md:h-48 rounded-full p-[5px] bg-gradient-to-br from-[#fff6c8] via-[#d4af37] to-[#7a5c12] ${isPlaying ? "ny-flag-disc--live" : ""}`}
        >
          <div className="ny-disc-inner relative h-full w-full overflow-hidden rounded-full border border-black/30 bg-[#120a1f]">
            <img
              src={IMAGES.ugandaFlag}
              alt=""
              aria-hidden
              className="ny-flag-back absolute inset-0 z-0 h-full w-full scale-110 object-cover"
            />
            <div
              className="pointer-events-none absolute inset-0 z-[1] rounded-full bg-[radial-gradient(circle_at_50%_55%,transparent_42%,rgba(0,0,0,0.12)_100%)]"
              aria-hidden
            />
            <div className="absolute inset-0 z-10 flex items-center justify-center">
              <img
                alt="Radio TCC"
                src={IMAGES.logo}
                className="ny-logo-front h-[70%] w-[70%] max-h-full max-w-full object-contain"
                style={{
                  animation: isPlaying ? "spin 26s linear infinite" : "none",
                }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="ny-gold-icon shrink-0" aria-hidden>
        <RadioTower className="w-8 h-8 sm:w-10 sm:h-10 md:w-11 md:h-11" strokeWidth={1.15} />
      </div>
    </div>
  </div>
);