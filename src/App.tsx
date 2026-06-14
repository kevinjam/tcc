import React, { useState } from "react";
import { AudioProvider } from "./AudioContext";
import { Layout } from "./components/Layout";
import { MobileBottomNav } from "./components/MobileBottomNav";
import { NowPlayingScreen } from "./components/NowPlayingScreen";
import { ScheduleScreen } from "./components/ScheduleScreen";
import { ShowsScreen } from "./components/ShowsScreen";
import { PodcastsScreen } from "./components/PodcastsScreen";
import { PlaylistScreen } from "./components/PlaylistScreen";
import { AboutScreen } from "./components/AboutScreen";
import { ContactScreen } from "./components/ContactScreen";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles } from "lucide-react";

function RootApp() {
  const [activeTab, setActiveTab] = useState<string>("now_playing");
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showMoreSheet, setShowMoreSheet] = useState(false);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  const handleNavigate = (tab: string) => {
    setActiveTab(tab);
    setShowMoreSheet(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderScreen = () => {
    switch (activeTab) {
      case "now_playing":
        return <NowPlayingScreen onNavigate={handleNavigate} onShowToast={showToast} />;
      case "schedule":
        return <ScheduleScreen onShowToast={showToast} />;
      case "shows":
        return <ShowsScreen onShowToast={showToast} />;
      case "podcasts":
        return <PodcastsScreen onShowToast={showToast} />;
      case "playlist":
        return <PlaylistScreen onShowToast={showToast} />;
      case "about":
        return <AboutScreen />;
      case "contact":
        return <ContactScreen onShowToast={showToast} />;
      default:
        return <NowPlayingScreen onNavigate={handleNavigate} onShowToast={showToast} />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={handleNavigate} onShowToast={showToast}>
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          id={`tab-wrapper-${activeTab}`}
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>

      <MobileBottomNav
        activeTab={activeTab}
        onNavigate={handleNavigate}
        showMoreSheet={showMoreSheet}
        onToggleMore={() => setShowMoreSheet((prev) => !prev)}
      />

      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed bottom-[calc(var(--mobile-chrome-bottom)+0.75rem)] md:bottom-28 right-4 md:right-8 left-4 md:left-auto z-[80] max-w-sm md:w-full bg-surface-container-highest border border-primary/25 rounded-2xl p-4 shadow-2xl flex items-start gap-3.5"
          >
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary flex-shrink-0">
              <Sparkles className="w-4 h-4 text-primary" />
            </div>
            <div className="flex-1 space-y-0.5 text-left min-w-0">
              <h5 className="text-xs font-bold text-primary uppercase tracking-wide">
                Faith Update
              </h5>
              <p className="text-xs text-on-surface-variant font-medium leading-relaxed">
                {toastMessage}
              </p>
            </div>
            <button
              onClick={() => setToastMessage(null)}
              className="text-text-muted hover:text-white text-xs font-bold cursor-pointer flex-shrink-0"
            >
              Close
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
}

export default function App() {
  return (
    <AudioProvider>
      <RootApp />
    </AudioProvider>
  );
}
