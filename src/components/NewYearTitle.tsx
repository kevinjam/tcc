import React from "react";

const RibbonSvg = () => (
  <svg
    className="ny-ribbon-svg"
    viewBox="0 0 560 112"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden
    preserveAspectRatio="xMidYMid meet"
  >
    <defs>
      <linearGradient id="ny-r-fill" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#5c0808" />
        <stop offset="30%" stopColor="#b81212" />
        <stop offset="52%" stopColor="#ff4444" />
        <stop offset="100%" stopColor="#4a0606" />
      </linearGradient>
      <linearGradient id="ny-r-gold" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#6b4e0a" />
        <stop offset="50%" stopColor="#ffe88a" />
        <stop offset="100%" stopColor="#6b4e0a" />
      </linearGradient>
      <filter id="ny-r-shadow" x="-12%" y="-25%" width="124%" height="150%">
        <feDropShadow dx="0" dy="4" stdDeviation="5" floodColor="#000" floodOpacity="0.45" />
      </filter>
    </defs>
    <g filter="url(#ny-r-shadow)">
      <path fill="#320404" d="M14 58 L2 76 L18 70 L16 62 Z M546 56 L558 74 L542 68 L544 60 Z" />
      <path
        fill="url(#ny-r-fill)"
        stroke="url(#ny-r-gold)"
        strokeWidth="2.5"
        d="M26 48 C105 26, 185 40, 280 32 C375 24, 455 38, 534 44
           L528 76 C455 86, 375 70, 280 78 C185 86, 105 74, 32 72 Z"
      />
      <path
        fill="rgba(255,255,255,0.09)"
        d="M44 46 C160 34, 280 38, 400 34 C480 38, 520 42, 528 46 L524 58 C400 54, 280 50, 160 54 C90 56, 52 52, 44 48 Z"
      />
    </g>
  </svg>
);

const GoldText: React.FC<{ children: string; className?: string }> = ({ children, className }) => (
  <span className={`ny-gold-text ${className ?? ""}`}>
    <span className="ny-gold-text__outline" aria-hidden>
      {children}
    </span>
    <span className="ny-gold-text__face">{children}</span>
  </span>
);

export const NewYearTitle: React.FC = () => (
  <header className="ny-title-block relative z-20 w-full max-w-[32rem] mx-auto text-center pointer-events-none select-none">
    <RibbonSvg />
    <div className="ny-title-copy" role="img" aria-label="Happy New Year 2027">
      <span className="ny-title-happy">Happy</span>
      <div className="ny-title-year-row">
        <GoldText className="ny-title-main">New Year</GoldText>
        <span className="ny-year-mark">2027</span>
      </div>
    </div>
  </header>
);