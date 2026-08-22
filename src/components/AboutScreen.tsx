import React from "react";
import { BROADCAST_DETAILS, IMAGES } from "../data";
import {
  Target,
  Compass,
  Smartphone,
  Radio,
  Tv,
  HeartHandshake,
  ExternalLink,
  Download,
  Globe
} from "lucide-react";

export const AboutScreen: React.FC = () => {
  return (
    <div className="space-y-8 md:space-y-10">
      {/* About Radio TCC */}
      <section className="relative glass rounded-2xl md:rounded-3xl overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary-container/10 pointer-events-none" />
        <div className="relative p-6 md:p-8">
          <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8 mb-6">
            <div className="w-24 h-24 md:w-28 md:h-28 rounded-2xl overflow-hidden bg-black border border-primary/20 flex-shrink-0">
              <img alt="TCC Logo" className="w-full h-full object-contain p-1" src={IMAGES.logo} />
            </div>
            <div className="text-center md:text-left space-y-1">
              <p className="text-[10px] uppercase font-bold tracking-widest text-text-muted">
                About Radio TCC
              </p>
              <h2 className="text-2xl md:text-3xl font-bold text-primary tracking-tight font-headline-md">
                {BROADCAST_DETAILS.radioTagline}
              </h2>
            </div>
          </div>

          <div className="space-y-4 max-w-3xl">
            <p className="text-sm text-on-surface-variant leading-relaxed">
              {BROADCAST_DETAILS.aboutIntro}
            </p>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              {BROADCAST_DETAILS.aboutMission}
            </p>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              {BROADCAST_DETAILS.aboutContent}
            </p>
            <p className="text-base font-bold text-primary tracking-wide pt-2">
              {BROADCAST_DETAILS.aboutMotto}
            </p>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
        <div className="glass rounded-2xl p-6 md:p-7 border border-primary/10 hover:border-primary/25 transition-all">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center">
              <Target className="w-5 h-5 text-primary" />
            </div>
            <h3 className="text-lg font-bold text-on-surface">Vision</h3>
          </div>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            {BROADCAST_DETAILS.vision}
          </p>
        </div>

        <div className="glass rounded-2xl p-6 md:p-7 border border-primary/10 hover:border-primary/25 transition-all">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center">
              <Compass className="w-5 h-5 text-primary" />
            </div>
            <h3 className="text-lg font-bold text-on-surface">Mission</h3>
          </div>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            {BROADCAST_DETAILS.mission}
          </p>
        </div>
      </div>

      {/* TCC App + Media platforms */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 md:gap-6">
        {/* TCC App */}
        <div className="glass rounded-2xl overflow-hidden flex flex-col">
          <div className="h-32 bg-gradient-to-br from-secondary-container/40 to-primary/20 flex items-center justify-center relative">
            <Smartphone className="w-16 h-16 text-primary/40" />
            <span className="absolute top-4 left-4 text-2xl">📱</span>
          </div>
          <div className="p-6 flex-1 flex flex-col">
            <h3 className="text-lg font-bold text-on-surface">TCC App</h3>
            <p className="text-sm text-on-surface-variant leading-relaxed mt-2 flex-1">
              Stay connected with Trinity Christian Church wherever you are. Download our official app to access church content, updates, media, and other ministry resources conveniently from your mobile device.
            </p>
            <a
              href={BROADCAST_DETAILS.appStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-secondary-container to-primary-container text-white text-xs font-bold px-5 py-3 rounded-xl hover:scale-[1.02] active:scale-[0.98] transition-all touch-target"
            >
              <Download className="w-4 h-4" />
              Download the TCC App
              <ExternalLink className="w-3.5 h-3.5 opacity-70" />
            </a>
          </div>
        </div>

        {/* Radio & TV */}
        <div className="glass rounded-2xl overflow-hidden flex flex-col">
          <div className="h-32 bg-gradient-to-br from-primary/20 to-surface-container-high flex items-center justify-center gap-8 relative">
            <Radio className="w-12 h-12 text-primary/50" />
            <Tv className="w-12 h-12 text-primary/50" />
            <span className="absolute top-4 left-4 text-sm font-bold text-on-surface-variant">
              📻 Radio TCC &nbsp;·&nbsp; 📺 TV TCC
            </span>
          </div>
          <div className="p-6 flex-1 flex flex-col">
            <h3 className="text-lg font-bold text-on-surface">Radio TCC & TV TCC</h3>
            <p className="text-sm text-on-surface-variant leading-relaxed mt-2 flex-1">
              Stay connected to the ministry through our digital media platforms. Listen to inspiring Gospel programmes, worship, teachings, prayer sessions, and other Christian content through Radio TCC, and watch church services and programmes through TV TCC.
            </p>
            <div className="mt-5 flex flex-col sm:flex-row gap-2">
              <a
                href={`https://${BROADCAST_DETAILS.listenLive}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 glass text-primary text-xs font-bold px-4 py-3 rounded-xl hover:bg-white/5 transition-all"
              >
                <Radio className="w-4 h-4" />
                Radio: {BROADCAST_DETAILS.listenLive}
              </a>
              <a
                href={`https://${BROADCAST_DETAILS.website}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 glass text-on-surface-variant hover:text-primary text-xs font-bold px-4 py-3 rounded-xl hover:bg-white/5 transition-all"
              >
                <Globe className="w-4 h-4" />
                Visit {BROADCAST_DETAILS.website}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* We Are Here for You */}
      <section className="glass rounded-2xl p-6 md:p-8 border border-white/5 bg-gradient-to-br from-surface-container-low to-transparent">
        <div className="flex flex-col md:flex-row gap-6 items-start">
          <div className="w-12 h-12 rounded-full bg-primary/15 flex items-center justify-center flex-shrink-0">
            <HeartHandshake className="w-6 h-6 text-primary" />
          </div>
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-on-surface flex items-center gap-2">
              <span>🙏</span> We Are Here for You
            </h3>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              Trinity Christian Church is committed to reaching people with the Gospel of Jesus Christ, strengthening families, encouraging believers, and creating opportunities for people to grow in faith.
            </p>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              Connect with us today. We look forward to hearing from you and fellowshipping with you.
            </p>
            <p className="text-sm font-semibold text-primary pt-1">
              {BROADCAST_DETAILS.tagline}
            </p>
          </div>
        </div>
      </section>

      {/* Footer tagline */}
      <div className="text-center py-4 border-t border-white/5">
        <p className="text-sm font-bold text-primary tracking-wide">
          {BROADCAST_DETAILS.aboutMotto}
        </p>
        <p className="text-xs text-on-surface-variant mt-1">
          {BROADCAST_DETAILS.radioTagline}
        </p>
        <p className="text-[10px] text-text-muted mt-1">
          {BROADCAST_DETAILS.location} · Kampala, Uganda
        </p>
      </div>
    </div>
  );
};
