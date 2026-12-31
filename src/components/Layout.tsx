import React, { useState } from "react";
import { useAudio } from "../AudioContext";
import { IMAGES, BROADCAST_DETAILS } from "../data";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Shuffle,
  Repeat,
  Heart,
  Share2,
  Bell,
  Settings,
  CirclePlay,
  Calendar,
  Mic,
  Podcast,
  Music2,
  Info,
  Mail,
  Globe,
  Coins,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Radio,
  ExternalLink,
  CircleHelp,
  X,
  CreditCard,
  Gift,
  HeartHandshake
} from "lucide-react";

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onShowToast: (msg: string) => void;
}

export const Layout: React.FC<LayoutProps> = ({
  children,
  activeTab,
  setActiveTab,
  onShowToast
}) => {
  const {
    activePlayback,
    isPlaying,
    volume,
    progress,
    elapsedTime,
    totalDuration,
    setVolume,
    togglePlay,
    seek
  } = useAudio();

  const [isMuted, setIsMuted] = useState(false);
  const [prevVolume, setPrevVolume] = useState(80);
  const [showDonateModal, setShowDonateModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [customAmount, setCustomAmount] = useState("");
  const [notificationActive, setNotificationActive] = useState(true);

  // Mute toggle
  const handleMuteToggle = () => {
    if (isMuted) {
      setVolume(prevVolume);
      setIsMuted(false);
    } else {
      setPrevVolume(volume);
      setVolume(0);
      setIsMuted(true);
    }
  };

  const handleShareClick = () => {
    setShowShareModal(true);
  };

  const handleDonateClick = () => {
    setShowDonateModal(true);
  };

  const handleDonateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onShowToast(`Thank you for your seed sow of $${customAmount || "25"} to TCC Gospel ministries!`);
    setShowDonateModal(false);
    setCustomAmount("");
  };

  const copyAppUrl = () => {
    navigator.clipboard.writeText(window.location.href);
    onShowToast("Radio TCC station URL copied! Share the gospel message.");
    setShowShareModal(false);
  };

  // Navigations items structure
  const navItems = [
    { id: "now_playing", label: "Now Playing", icon: CirclePlay },
    { id: "schedule", label: "Schedule", icon: Calendar },
    { id: "shows", label: "Shows", icon: Mic },
    { id: "podcasts", label: "Podcasts", icon: Podcast },
    { id: "playlist", label: "Playlist", icon: Music2 },
    { id: "about", label: "About", icon: Info },
    { id: "contact", label: "Contact", icon: Mail }
  ];

  return (
    <div className="flex mobile-app-shell h-dvh overflow-hidden bg-surface text-on-surface font-sans">
      
      {/* 1. SideNavBar Left Panel */}
      <aside className="w-[280px] h-full fixed left-0 top-0 bg-surface-container-low/95 backdrop-blur-xl border-r border-white/5 flex flex-col p-6 gap-y-4 z-40 hidden md:flex">
        {/* Logo and Brand Title Header */}
        <div className="flex items-center gap-3 mb-6 select-none">
          <div className="w-12 h-12 rounded-xl overflow-hidden bg-black flex items-center justify-center border border-primary/20">
            <img
              alt="TCC Logo"
              className="w-full h-full object-contain p-0.5"
              src={IMAGES.logo}
            />
          </div>
          <div>
            <h1 className="text-xl font-bold text-primary tracking-tight font-headline-md leading-none">
              Radio TCC
            </h1>
            <p className="text-[11px] text-on-surface-variant font-medium mt-1 uppercase tracking-wider">
              Voice of the Gospel
            </p>
          </div>
        </div>

        {/* Sidebar Navigation */}
        <nav className="flex-1 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full text-left rounded-xl flex items-center px-4 py-3 gap-3 transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-primary/15 text-primary font-bold border-l-4 border-primary"
                    : "text-on-surface-variant hover:text-on-surface hover:bg-white/5"
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? "text-primary" : "text-on-surface-variant"}`} />
                <span className="text-sm font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Sidebar Footer Sections (Social Channels & Download Channels) */}
        <div className="mt-auto space-y-5 pt-4 border-t border-white/5 select-none text-left">
          
          <div>
            <p className="text-[10px] text-text-muted uppercase font-bold tracking-widest mb-3">
              Follow Us
            </p>
            <div className="flex gap-2.5">
              <button
                onClick={() => onShowToast("Navigating to Facebook stream feed...")}
                className="w-9 h-9 glass rounded-full flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-white/10 transition-all cursor-pointer"
              >
                <Facebook className="w-4 h-4" />
              </button>
              <button
                onClick={() => onShowToast("Navigating to Twitter/X message feed...")}
                className="w-9 h-9 glass rounded-full flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-white/10 transition-all cursor-pointer"
              >
                <Twitter className="w-4 h-4" />
              </button>
              <button
                onClick={() => onShowToast("Navigating to Instagram visual feed...")}
                className="w-9 h-9 glass rounded-full flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-white/10 transition-all cursor-pointer"
              >
                <Instagram className="w-4 h-4" />
              </button>
              <a
                href={BROADCAST_DETAILS.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Trinity Christian Church on YouTube"
                className="w-9 h-9 glass rounded-full flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-white/10 transition-all cursor-pointer"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <p className="text-[10px] text-text-muted uppercase font-bold tracking-widest mb-2.5">
              Listen On
            </p>
            <div className="space-y-1.5">
              <button
                onClick={() => onShowToast("Opening Radio TCC on your device...")}
                className="w-full glass py-2 rounded-xl flex items-center px-4 gap-2.5 text-xs text-on-surface-variant hover:text-white hover:bg-white/5 transition-all cursor-pointer"
              >
                <span className="w-4.5 h-4.5 bg-primary/20 rounded flex items-center justify-center text-[9px] font-bold text-primary">T</span>
                <span>Radio TCC App</span>
              </button>
              <button
                onClick={() => onShowToast("Opening TuneIn broadcasting index page...")}
                className="w-full glass py-2 rounded-xl flex items-center px-4 gap-2.5 text-xs text-on-surface-variant hover:text-white hover:bg-white/5 transition-all cursor-pointer"
              >
                <span className="w-4.5 h-4.5 bg-status-live/20 rounded flex items-center justify-center text-[9px] font-bold text-status-live">T</span>
                <span>TuneIn Radio</span>
              </button>
            </div>
          </div>

          <p className="text-[9px] text-text-muted tracking-wide text-center leading-snug">
            Power by joshtech server
            <br />
            &copy; 2027 Radio TCC
          </p>
        </div>
      </aside>

      {/* 2. Main content area flow */}
      <main className="flex-1 h-full overflow-y-auto bg-surface relative mobile-content-offset md:ml-[280px] md:pb-24">

        {/* Mobile header — app-style top bar */}
        <header className="md:hidden sticky top-0 z-30 bg-surface/90 backdrop-blur-xl border-b border-white/5 pt-safe select-none">
          <div className="flex justify-between items-center h-14 px-4">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl overflow-hidden bg-black flex-shrink-0 border border-primary/20">
                <img alt="TCC Logo" className="w-full h-full object-contain p-0.5" src={IMAGES.logo} />
              </div>
              <div className="min-w-0">
                <h1 className="text-base font-bold text-primary leading-tight truncate">Radio TCC</h1>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-status-live rounded-full pulse-live flex-shrink-0" />
                  <span className="text-[10px] font-bold text-status-live uppercase tracking-wider">Online</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-0.5 flex-shrink-0">
              <button
                onClick={handleShareClick}
                className="touch-target flex items-center justify-center rounded-full text-on-surface-variant hover:text-primary transition-colors"
                aria-label="Share"
              >
                <Share2 className="w-5 h-5 text-primary" />
              </button>
              <button
                onClick={handleDonateClick}
                className="touch-target flex items-center justify-center rounded-full text-on-surface-variant hover:text-primary transition-colors"
                aria-label="Donate"
              >
                <Heart className="w-5 h-5 text-primary" />
              </button>
              <button
                onClick={() => {
                  setNotificationActive(!notificationActive);
                  onShowToast(notificationActive ? "Muted broadcast notifications." : "Enabled live show notifications!");
                }}
                className={`touch-target flex items-center justify-center rounded-full transition-all relative ${
                  notificationActive ? "text-primary" : "text-on-surface-variant"
                }`}
                aria-label="Notifications"
              >
                <Bell className="w-5 h-5" />
                {notificationActive && (
                  <span className="absolute top-2.5 right-2.5 w-1.5 h-1.5 bg-status-danger rounded-full" />
                )}
              </button>
            </div>
          </div>
        </header>

        {/* Desktop header */}
        <header className="hidden md:flex sticky top-0 right-0 z-30 bg-surface/85 backdrop-blur-md justify-between items-center h-16 px-8 border-b border-white/5 select-none">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 glass px-3.5 py-1.5 rounded-full border border-white/5">
              <span className="w-2 h-2 bg-status-live rounded-full pulse-live"></span>
              <span className="text-[10px] font-bold text-status-live uppercase tracking-wider">Online</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleShareClick}
              className="flex items-center gap-1.5 glass px-4 py-1.5 rounded-full text-xs font-bold text-on-surface hover:text-primary transition-all duration-200 cursor-pointer"
            >
              <Share2 className="w-4 h-4 text-primary" />
              <span>Share</span>
            </button>

            <button
              onClick={handleDonateClick}
              className="flex items-center gap-1.5 bg-gradient-to-r from-secondary-container to-primary-container px-4 py-1.5 rounded-full text-xs font-bold text-white shadow-lg hover:shadow-primary/20 hover:scale-103 transition-all duration-200 cursor-pointer"
            >
              <Heart className="w-4 h-4 text-white fill-white" />
              <span>Donate</span>
            </button>

            <div className="flex items-center gap-1 ml-3 border-l border-white/5 pl-3">
              <button
                onClick={() => {
                  setNotificationActive(!notificationActive);
                  onShowToast(notificationActive ? "Muted broadcast notifications." : "Enabled live show notifications!");
                }}
                className={`p-2 rounded-full hover:bg-white/5 transition-all relative cursor-pointer ${
                  notificationActive ? "text-primary" : "text-on-surface-variant"
                }`}
                title="Toggle Broadcast Notifications"
              >
                <Bell className="w-4.5 h-4.5" />
                {notificationActive && <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-status-danger rounded-full" />}
              </button>

              <button
                onClick={() => onShowToast("Opening system settings... Quality operates in Auto HD 128kbps.")}
                className="p-2 rounded-full hover:bg-white/5 text-on-surface-variant hover:text-primary transition-all cursor-pointer"
                title="Stream Settings"
              >
                <Settings className="w-4.5 h-4.5" />
              </button>
            </div>
          </div>
        </header>

        {/* Dynamic Inner screen view with padding container */}
        <div className="pt-4 md:pt-8 pb-4 px-4 md:px-8 max-w-[1440px] mx-auto z-10 block">
          {children}
          <footer className="mt-10 md:mt-14 pb-2 md:pb-4 border-t border-white/5 pt-4 text-center">
            <p className="text-[10px] sm:text-[11px] text-text-muted leading-relaxed tracking-wide">
              Power by joshtech server · <span className="text-on-surface-variant/80">© 2027</span>
            </p>
          </footer>
        </div>
      </main>

      {/* 3a. Mobile mini player — sits above bottom tab bar */}
      <footer className="md:hidden fixed left-0 right-0 z-40 bg-surface-container-high/98 backdrop-blur-2xl border-t border-white/10 shadow-[0_-4px_20px_rgba(0,0,0,0.4)] select-none bottom-[calc(var(--mobile-nav-height)+var(--safe-bottom))]">
        {/* Progress strip */}
        <div
          className="h-0.5 bg-white/10 w-full"
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const percent = ((e.clientX - rect.left) / rect.width) * 100;
            seek(percent);
          }}
        >
          <div className="h-full bg-primary transition-all duration-150" style={{ width: `${progress}%` }} />
        </div>

        <div className="flex items-center gap-3 px-4 h-[var(--mobile-player-height)]">
          <div className="w-11 h-11 rounded-xl overflow-hidden glass border border-white/5 flex-shrink-0 bg-black">
            <img alt="Now playing" className="w-full h-full object-contain p-0.5" src={activePlayback.coverUrl} />
          </div>

          <div className="flex-1 min-w-0">
            <h5 className="text-sm font-bold text-on-surface truncate">{activePlayback.title}</h5>
            <p className="text-[11px] text-on-surface-variant truncate">{activePlayback.artist}</p>
          </div>

          <button
            onClick={togglePlay}
            className="w-11 h-11 bg-primary text-on-primary rounded-full flex items-center justify-center glow-active active:scale-95 transition-transform flex-shrink-0 touch-target"
            aria-label={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? (
              <Pause className="w-5 h-5 fill-on-primary text-on-primary" />
            ) : (
              <Play className="w-5 h-5 fill-on-primary text-on-primary ml-0.5" />
            )}
          </button>
        </div>
      </footer>

      {/* 3b. Desktop full audio player bar */}
      <footer className="hidden md:flex fixed bottom-0 left-0 w-full z-50 h-24 bg-surface-container-high/95 backdrop-blur-2xl border-t border-white/10 shadow-[0_-8px_30px_rgba(0,0,0,0.5)] items-center justify-between px-4 md:px-8 select-none">
        
        {/* Track thumbnail and descriptors */}
        <div className="flex items-center gap-3.5 w-1/4 min-w-[200px]">
          <div className="w-12 h-12 rounded-xl overflow-hidden glass border border-white/5 bg-black flex-shrink-0">
            <img
              alt="Live Artwork"
              className="w-full h-full object-contain p-0.5"
              src={activePlayback.coverUrl}
            />
          </div>
          <div className="overflow-hidden">
            <h5 className="text-sm font-bold text-on-surface truncate max-w-[150px] md:max-w-[200px]">
              {activePlayback.title}
            </h5>
            <p className="text-[11px] text-on-surface-variant truncate max-w-[150px] md:max-w-[200px]">
              {activePlayback.artist}
            </p>
          </div>
        </div>

        {/* Player controls stream container */}
        <div className="flex flex-col items-center gap-1.5 flex-1 max-w-xl">
          <div className="flex items-center gap-6">
            <button
              onClick={() => onShowToast("Shuffling playlist streams...")}
              className="p-1 text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
              title="Shuffle"
            >
              <Shuffle className="w-4 h-4" />
            </button>

            <button
              onClick={() => onShowToast("Playing previous history feed item...")}
              className="p-1 text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
              title="Previous"
            >
              <SkipBack className="w-5 h-5" />
            </button>

            <button
              onClick={togglePlay}
              className="w-12 h-12 bg-primary text-on-primary rounded-full flex items-center justify-center glow-active hover:scale-[1.04] active:scale-[0.93] transition-all cursor-pointer"
              title={isPlaying ? "Pause Stream" : "Play Stream"}
            >
              {isPlaying ? (
                <Pause className="w-5.5 h-5.5 fill-on-primary text-on-primary" />
              ) : (
                <Play className="w-5.5 h-5.5 fill-on-primary text-on-primary ml-0.5" />
              )}
            </button>

            <button
              onClick={() => onShowToast("Loading next scheduled program...")}
              className="p-1 text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
              title="Next"
            >
              <SkipForward className="w-5 h-5" />
            </button>

            <button
              onClick={() => onShowToast("Repeating active program...")}
              className="p-1 text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
              title="Repeat"
            >
              <Repeat className="w-4 h-4" />
            </button>
          </div>

          {/* Custom stream slider line */}
          <div className="w-full flex items-center gap-3">
            <span className="text-[10px] font-semibold text-on-surface-variant/90 tracking-wide">
              {elapsedTime}
            </span>
            
            <div
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const clickX = e.clientX - rect.left;
                const percent = (clickX / rect.width) * 100;
                seek(percent);
              }}
              className="flex-1 h-1 bg-white/10 rounded-full relative group cursor-pointer"
            >
              <div
                className="absolute inset-0 bg-primary rounded-full transition-all duration-150"
                style={{ width: `${progress}%` }}
              ></div>
              <div
                className="absolute top-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                style={{ left: `calc(${progress}% - 5px)` }}
              ></div>
            </div>

            <span className="text-[10px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded uppercase tracking-wider">
              {totalDuration}
            </span>
          </div>
        </div>

        {/* Volume handles and screen tools */}
        <div className="flex items-center justify-end gap-5 w-1/4 min-w-[200px]">
          <div className="flex items-center gap-2.5 w-28 md:w-36">
            <button
              onClick={handleMuteToggle}
              className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
            >
              {isMuted ? (
                <VolumeX className="w-4.5 h-4.5" />
              ) : (
                <Volume2 className="w-4.5 h-4.5" />
              )}
            </button>
            <input
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={(e) => {
                const vol = parseInt(e.target.value);
                setVolume(vol);
                setIsMuted(vol === 0);
              }}
              className="flex-1 h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-primary"
            />
          </div>

          {/* Pop out action */}
          <button
            onClick={() => {
              onShowToast("Opening Radio TCC in a new window...");
              window.open(window.location.origin, "_blank");
            }}
            className="glass px-3 py-1.5 rounded-lg flex items-center gap-1 text-on-surface-variant hover:text-white hover:bg-white/5 transition-all text-[10px] font-bold uppercase tracking-wider cursor-pointer font-sans"
            title="Open player in new window"
          >
            <span>New Window</span>
            <ExternalLink className="w-3.5 h-3.5 text-primary" />
          </button>
        </div>
      </footer>

      {/* 4. Sub-modal templates: Share Modal */}
      {showShareModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-end md:items-center justify-center z-[90] p-0 md:p-4">
          <div className="bg-surface-container-high rounded-t-2xl md:rounded-2xl border border-white/5 max-w-sm w-full p-6 space-y-4 shadow-2xl relative text-left pb-safe md:pb-6">
            <button
              onClick={() => setShowShareModal(false)}
              className="absolute top-4 right-4 text-on-surface-variant hover:text-white cursor-pointer"
            >
              <X className="w-4.5 h-4.5" />
            </button>

            <div className="space-y-1">
              <h3 className="text-lg font-bold text-primary">Share the Word</h3>
              <p className="text-xs text-on-surface-variant font-body-md leading-relaxed">
                Connect your family, friends, and co-workers to the live Apostolic ministries on Radio TCC. Let's stand together in saving faith.
              </p>
            </div>

            <div className="flex gap-2 bg-surface-container-low border border-white/5 rounded-xl p-2 items-center">
              <span className="text-[10px] text-text-muted select-all truncate flex-1 pl-2">
                {window.location.origin}
              </span>
              <button
                onClick={copyAppUrl}
                className="bg-primary hover:bg-primary-container text-on-primary px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer"
              >
                Copy Link
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 5. Sub-modal templates: Donate Modal */}
      {showDonateModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-end md:items-center justify-center z-[90] p-0 md:p-4">
          <form
            onSubmit={handleDonateSubmit}
            className="bg-surface-container-high rounded-t-2xl md:rounded-2xl border border-white/10 max-w-md w-full p-6 space-y-5 shadow-2xl relative text-left max-h-[90dvh] overflow-y-auto pb-safe md:pb-6"
          >
            <button
              type="button"
              onClick={() => setShowDonateModal(false)}
              className="absolute top-4 right-4 text-on-surface-variant hover:text-white cursor-pointer"
            >
              <X className="w-4.5 h-4.5" />
            </button>

            <div className="space-y-1">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary mb-2.5">
                <HeartHandshake className="w-5.5 h-5.5" />
              </div>
              <h3 className="text-xl font-bold text-on-surface">Sow a Seed of Support</h3>
              <p className="text-xs text-on-surface-variant leading-relaxed font-body-md">
                Radio TCC is free and purely listener-supported. Your seed donations finance satellite relays, studio equipment maintenance, and rural apostolic crusades.
              </p>
            </div>

            {/* Quick pre-select amounts */}
            <div className="grid grid-cols-4 gap-2">
              {["10", "25", "50", "100"].map((val) => (
                <button
                  type="button"
                  key={val}
                  onClick={() => setCustomAmount(val)}
                  className={`py-2 rounded-xl text-xs font-semibold border text-center transition-all cursor-pointer ${
                    customAmount === val
                      ? "bg-primary text-on-primary border-primary font-bold"
                      : "bg-surface border-white/5 text-on-surface-variant hover:text-white"
                  }`}
                >
                  ${val}
                </button>
              ))}
            </div>

            {/* Custom input */}
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold tracking-wider text-text-muted">
                Or Enter Custom Amount ($ USD)
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-primary">$</span>
                <input
                  type="number"
                  placeholder="e.g., 150"
                  value={customAmount}
                  onChange={(e) => setCustomAmount(e.target.value)}
                  className="w-full bg-surface border border-white/5 rounded-xl pl-8 pr-3 py-2.5 text-xs text-on-surface focus:outline-none focus:border-primary/40 focus:ring-1 focus:ring-primary/40 font-sans"
                />
              </div>
            </div>

            <div className="space-y-2 text-xs text-text-muted leading-relaxed">
              <p className="flex items-center gap-1.5 text-[11px] text-primary/80">
                <Gift className="w-4 h-4 text-primary" />
                All contributions are strictly tax-deductible.
              </p>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-secondary-container to-primary-container text-white text-xs font-bold py-3 rounded-xl hover:scale-101 hover:shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <CreditCard className="w-4 h-4 text-white" />
              Sow Seed Contribution
            </button>
          </form>
        </div>
      )}

    </div>
  );
};
