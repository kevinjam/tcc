import React from "react";
import { useAudio } from "../AudioContext";
import { BROADCAST_DETAILS, SCHEDULE, IMAGES, getPhotosForTitle } from "../data";
import { MapPin, Phone, Mail, Globe, Play, Music, Radio, Sparkles, Heart, Share2, Sliders, CalendarRange } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { PhotoLightbox, ClickableCover } from "./PhotoLightbox";

interface NowPlayingScreenProps {
  onNavigate: (tab: string) => void;
  onShowToast: (message: string) => void;
}

export const NowPlayingScreen: React.FC<NowPlayingScreenProps> = ({ onNavigate, onShowToast }) => {
  const { activePlayback, isPlaying, togglePlay, playLiveRadio } = useAudio();
  const [gallery, setGallery] = useState<{ title: string; photos: string[]; startIndex: number } | null>(null);

  // Find dynamic Live show if available
  const featuredShow = SCHEDULE.find((s) => s.title === "Main Service") || SCHEDULE[0];
  const featuredPhotos = getPhotosForTitle(featuredShow.title, featuredShow.coverUrl);

  const openGallery = (title: string, photos: string[], startIndex = 0) => {
    setGallery({ title, photos, startIndex });
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    onShowToast("Radio TCC link copied to clipboard! Share the Word.");
  };

  const handleFavorite = () => {
    onShowToast("Added Stations to your favorites list!");
  };

  return (
    <>
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-8">
      {/* Left Area - Hero & Track Info */}
      <div className="col-span-1 lg:col-span-8 space-y-5 md:space-y-8">
        
        {/* Hero Section */}
        <section className="relative flex flex-col items-center gap-6 md:gap-10 py-4 md:py-6 group bg-gradient-to-br from-surface-container-high/10 to-transparent p-4 md:p-6 rounded-2xl md:rounded-3xl border border-white/5 backdrop-blur-sm">
          <div className="relative flex-shrink-0">
            <div className="absolute -inset-4 md:-inset-6 bg-primary/20 rounded-full blur-3xl opacity-40 group-hover:opacity-75 transition-opacity duration-700"></div>
            
            <div className="w-44 h-44 sm:w-52 sm:h-52 md:w-60 md:h-60 rounded-full border-4 border-primary/30 p-2 md:p-2.5 relative overflow-hidden flex items-center justify-center glow-purple bg-black">
              <img
                alt="TCC Menorah Core"
                className={`w-full h-full object-contain rounded-full transition-transform duration-10000 ease-linear ${isPlaying ? 'rotate-360' : ''}`}
                style={{
                  animation: isPlaying ? 'spin 20s linear infinite' : 'none'
                }}
                src={activePlayback.coverUrl}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-deep/40 to-transparent rounded-full"></div>
            </div>
          </div>

          <div className="flex-1 space-y-3 md:space-y-4 text-center z-10 w-full">
            <div className="flex flex-wrap justify-center gap-2">
              <span className="glass px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-primary flex items-center gap-1">
                <Radio className="w-3.5 h-3.5 text-primary" />
                Radio TCC
              </span>
              <span className="bg-status-live/15 text-status-live px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-status-live pulse-live"></span>
                Voice of the Gospel
              </span>
            </div>

            <div className="space-y-1.5 md:space-y-2">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-primary tracking-tight font-headline-md">
                {activePlayback.isLive ? "Radio TCC Live" : activePlayback.title}
              </h2>
              <p className="text-base md:text-lg text-on-surface-variant font-medium">
                {activePlayback.isLive ? "Voice of the Gospel..." : activePlayback.artist}
              </p>
              <p className="flex items-center justify-center gap-1.5 text-sm text-text-muted mt-1 md:mt-2">
                <MapPin className="w-4 h-4 text-primary" />
                Rubaga Road, Kampala
              </p>
            </div>

            {/* Simulated Dynamic Waveform Visualizer */}
            <div className="flex items-center justify-center gap-1 h-8 mt-4 md:mt-6">
              {[0.5, 0.9, 0.7, 1.2, 0.6, 0.8, 1.1, 0.4, 0.9, 0.1, 0.5, 0.7, 1.0, 0.4].map((delay, idx) => (
                <div
                  key={idx}
                  className={`w-1 rounded-full bg-primary ${isPlaying ? 'waveform-bar' : 'h-1 bg-primary/40'}`}
                  style={{
                    animationDelay: `${delay}s`,
                    height: isPlaying ? undefined : "6px",
                  }}
                />
              ))}
            </div>

            {/* Quality Specs Tag */}
            <div className="flex flex-wrap justify-center gap-2 md:gap-3 pt-3 md:pt-4">
              <span className="glass px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider text-on-surface-variant flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-primary" />
                Live Broadcast
              </span>
              <span className="glass px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider text-on-surface-variant flex items-center gap-1">
                <Sliders className="w-3 h-3 text-secondary" />
                128 kbps HD
              </span>
              <span className="glass px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider text-on-surface-variant flex items-center gap-1 flex-shrink-0">
                <Music className="w-3 h-3 text-tertiary" />
                MP3 Stereo
              </span>
            </div>
          </div>
        </section>

        {/* Dashboard Controller / Player Card */}
        <section className="glass rounded-2xl md:rounded-3xl p-4 md:p-6 flex flex-col sm:flex-row items-center gap-4 md:gap-6 group relative overflow-hidden transition-all duration-300 hover:border-white/10">
          <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
          
          <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-xl flex-shrink-0 bg-black relative">
            <img
              alt="Track Cover"
              className="w-full h-full object-contain p-1"
              src={activePlayback.coverUrl}
            />
          </div>

          <div className="flex-1 text-center sm:text-left w-full">
            <h4 className="text-lg md:text-xl font-bold text-primary truncate">
              {activePlayback.title}
            </h4>
            <p className="text-on-surface-variant text-sm truncate">
              {activePlayback.artist}
            </p>
            <div className="flex justify-center sm:justify-start gap-4 mt-2 md:mt-3">
              <button 
                onClick={handleFavorite}
                className="p-1.5 rounded-full hover:bg-white/5 text-on-surface-variant hover:text-primary transition-all duration-200"
                title="Add to Favorites"
              >
                <Heart className="w-4.5 h-4.5" />
              </button>
              <button 
                onClick={handleShare}
                className="p-1.5 rounded-full hover:bg-white/5 text-on-surface-variant hover:text-primary transition-all duration-200"
                title="Share Song Link"
              >
                <Share2 className="w-4.5 h-4.5" />
              </button>
            </div>
          </div>

          {/* Large Tactile Play buttons */}
          <div className="flex items-center gap-4 md:gap-6 z-10 w-full sm:w-auto justify-center">
            {activePlayback.isLive ? (
              <button
                onClick={togglePlay}
                className="w-full sm:w-auto px-6 py-3.5 bg-gradient-to-r from-secondary-container to-primary-container text-white font-semibold rounded-full flex items-center justify-center gap-2 glow-active active:scale-[0.97] transition-all touch-target"
              >
                {isPlaying ? (
                  <>
                    <span className="w-2 h-2 rounded-full bg-status-live animate-ping" />
                    Pause Live
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 text-white fill-white" />
                    Stream Live
                  </>
                )}
              </button>
            ) : (
              <button
                onClick={playLiveRadio}
                className="px-5 py-2.5 glass text-primary font-medium rounded-full text-xs hover:bg-primary/10 transition-colors"
                title="Switch back to live radio feed"
              >
                Go Back Live
              </button>
            )}
          </div>
        </section>

        {/* Station Info */}
        <div className="glass rounded-3xl p-6 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold text-on-surface mb-3 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              Station Info
            </h3>
            <p className="text-sm text-on-surface-variant leading-relaxed font-body-md mb-6">
              Radio TCC is an apostolic Christian radio station preaching the unaltered Gospel of Jesus Christ 24/7. We reach hearts worldwide with sound Holy Spirit teachings, heart-warming worship, intercessory prayers, and holy inspiration for your daily walk of faith.
            </p>
          </div>

          <div className="space-y-2.5 pt-4 border-t border-white/5">
            <div className="flex items-center gap-2.5 text-xs text-on-surface-variant hover:text-primary transition-colors cursor-pointer">
              <Phone className="w-4 h-4 text-primary" />
              <span>{BROADCAST_DETAILS.phone}</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-on-surface-variant hover:text-primary transition-colors cursor-pointer">
              <Mail className="w-4 h-4 text-primary" />
              <span>{BROADCAST_DETAILS.email}</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-on-surface-variant hover:text-primary transition-colors cursor-pointer">
              <Globe className="w-4 h-4 text-primary" />
              <span>{BROADCAST_DETAILS.website}</span>
            </div>
            <div className="flex items-start gap-2.5 text-xs text-on-surface-variant">
              <MapPin className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
              <span>{BROADCAST_DETAILS.location}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column - Programme & Scheduling */}
      <div className="col-span-1 lg:col-span-4 space-y-8">
        
        {/* Featured programme */}
        <div className="glass rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between">
          <div>
            <p className="text-xs text-on-surface-variant font-bold uppercase tracking-widest mb-6">
              Featured Programme
            </p>
            
            <div className="flex flex-col items-center text-center">
              <ClickableCover
                title={featuredShow.title}
                coverUrl={featuredShow.coverUrl || IMAGES.logo}
                photos={featuredPhotos}
                className="w-28 h-28 rounded-2xl border-2 border-primary/20 overflow-hidden relative mb-4 bg-black"
                onOpen={openGallery}
              />
              
              <h3 className="text-xl font-bold text-on-surface mb-1">
                {featuredShow.title}
              </h3>
              
              <span className="text-xs text-primary font-semibold bg-primary/10 px-3.5 py-1 rounded-full border border-primary/20 mt-1">
                {featuredShow.dayOfWeek}
              </span>
              
              <p className="text-xs text-text-muted mt-4 leading-relaxed max-w-xs">
                {featuredShow.description}
              </p>
            </div>
          </div>

          <button
            onClick={() => onNavigate("schedule")}
            className="w-full mt-6 bg-surface-variant/40 hover:bg-surface-variant/70 text-on-surface hover:text-white transition-all py-3 rounded-2xl flex items-center justify-center gap-2 font-semibold text-xs border border-white/5"
          >
            <CalendarRange className="w-4 h-4 text-primary" />
            View Full Schedule
          </button>
        </div>

        {/* Up Next List Mini Card */}
        <div className="glass rounded-3xl p-6">
          <p className="text-xs text-on-surface-variant font-semibold uppercase tracking-widest mb-5">
            Up Next
          </p>

          <div className="space-y-5">
            {SCHEDULE.filter((s) => s.id !== featuredShow.id).slice(0, 4).map((show) => (
              <div key={show.id} className="flex items-start gap-4">
                <span className="text-xs font-bold text-primary whitespace-nowrap pt-0.5 min-w-[4.5rem]">
                  {show.dayOfWeek}
                </span>
                <div>
                  <h4 className="text-sm font-bold text-on-surface leading-snug">
                    {show.title}
                  </h4>
                  <p className="text-xs text-on-surface-variant line-clamp-2">
                    {show.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => onNavigate("schedule")}
            className="w-full mt-6 flex items-center justify-center gap-1.5 text-xs font-bold text-on-surface-variant hover:text-primary transition-colors group"
          >
            Full Schedule
            <span className="font-bold transform group-hover:translate-x-1 transition-transform">&rarr;</span>
          </button>
        </div>

      </div>
    </div>

      {gallery && (
        <PhotoLightbox
          title={gallery.title}
          photos={gallery.photos}
          startIndex={gallery.startIndex}
          onClose={() => setGallery(null)}
        />
      )}
    </>
  );
};
