import React from "react";
import {
  CirclePlay,
  Calendar,
  Mic,
  Podcast,
  Menu,
  Music2,
  Info,
  Mail,
  LucideIcon
} from "lucide-react";

export interface NavItem {
  id: string;
  label: string;
  icon: LucideIcon;
}

export const PRIMARY_NAV: NavItem[] = [
  { id: "now_playing", label: "Online", icon: CirclePlay },
  { id: "schedule", label: "Schedule", icon: Calendar },
  { id: "shows", label: "Shows", icon: Mic },
  { id: "podcasts", label: "Podcasts", icon: Podcast }
];

export const MORE_NAV: NavItem[] = [
  { id: "playlist", label: "Playlist", icon: Music2 },
  { id: "about", label: "About", icon: Info },
  { id: "contact", label: "Contact", icon: Mail }
];

interface MobileBottomNavProps {
  activeTab: string;
  onNavigate: (tab: string) => void;
  showMoreSheet: boolean;
  onToggleMore: () => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeTab,
  onNavigate,
  showMoreSheet,
  onToggleMore
}) => {
  const isMoreActive = MORE_NAV.some((item) => item.id === activeTab);

  return (
    <>
      {/* More menu sheet */}
      {showMoreSheet && (
        <>
          <div
            className="md:hidden fixed inset-0 z-[60] sheet-backdrop"
            onClick={onToggleMore}
            aria-hidden="true"
          />
          <div className="md:hidden fixed bottom-[calc(var(--mobile-nav-height)+var(--safe-bottom))] left-0 right-0 z-[70] px-4 pb-2">
            <div className="bg-surface-container-high rounded-2xl border border-white/10 shadow-2xl overflow-hidden">
              <div className="px-4 py-3 border-b border-white/5">
                <p className="text-xs font-bold text-text-muted uppercase tracking-widest">More</p>
              </div>
              <div className="p-2">
                {MORE_NAV.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => onNavigate(item.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all touch-target ${
                        isActive
                          ? "bg-primary/15 text-primary"
                          : "text-on-surface-variant hover:bg-white/5 hover:text-on-surface"
                      }`}
                    >
                      <Icon className={`w-5 h-5 ${isActive ? "text-primary" : ""}`} />
                      <span className="text-sm font-semibold">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </>
      )}

      {/* Bottom tab bar */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-surface-container-high/95 backdrop-blur-xl border-t border-white/10 pb-safe"
        role="tablist"
        aria-label="Main navigation"
      >
        <div className="flex items-stretch h-[var(--mobile-nav-height)]">
          {PRIMARY_NAV.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => onNavigate(item.id)}
                className={`flex-1 flex flex-col items-center justify-center gap-0.5 transition-colors touch-target relative ${
                  isActive ? "text-primary" : "text-on-surface-variant"
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? "text-primary" : ""}`} strokeWidth={isActive ? 2.5 : 2} />
                <span className={`text-[10px] font-semibold ${isActive ? "text-primary" : ""}`}>
                  {item.label}
                </span>
                {isActive && (
                  <span className="absolute bottom-[calc(var(--safe-bottom)+2px)] w-1 h-1 rounded-full bg-primary" />
                )}
              </button>
            );
          })}

          <button
            role="tab"
            aria-selected={isMoreActive || showMoreSheet}
            onClick={onToggleMore}
            className={`flex-1 flex flex-col items-center justify-center gap-0.5 transition-colors touch-target relative ${
              isMoreActive || showMoreSheet ? "text-primary" : "text-on-surface-variant"
            }`}
          >
            <Menu className={`w-5 h-5 ${isMoreActive || showMoreSheet ? "text-primary" : ""}`} strokeWidth={isMoreActive || showMoreSheet ? 2.5 : 2} />
            <span className={`text-[10px] font-semibold ${isMoreActive || showMoreSheet ? "text-primary" : ""}`}>
              More
            </span>
          </button>
        </div>
      </nav>
    </>
  );
};
