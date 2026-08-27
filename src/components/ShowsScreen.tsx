import React, { useState } from "react";
import { MINISTRY_FOUNDATIONS, MORE_PROGRAMMES, BROADCAST_DETAILS, getPhotosForTitle } from "../data";
import { Heart, Radio, Globe } from "lucide-react";
import { PhotoLightbox, ClickableCover } from "./PhotoLightbox";

interface ShowsScreenProps {
  onShowToast: (message: string) => void;
}

export const ShowsScreen: React.FC<ShowsScreenProps> = ({ onShowToast }) => {
  const [likedMinistries, setLikedMinistries] = useState<Record<string, boolean>>({});
  const [gallery, setGallery] = useState<{ title: string; photos: string[]; startIndex: number } | null>(null);

  const toggleLike = (id: string, title: string) => {
    const isLiked = !likedMinistries[id];
    setLikedMinistries({ ...likedMinistries, [id]: isLiked });
    onShowToast(
      isLiked
        ? `Subscribed to ministry alerts for "${title}"!`
        : `Removed subscription for "${title}".`
    );
  };

  const openGallery = (title: string, photos: string[], startIndex = 0) => {
    setGallery({ title, photos, startIndex });
  };

  return (
    <div className="space-y-8 md:space-y-10">
      <div className="border-b border-white/5 pb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-primary tracking-tight font-headline-md">
          Our Shows & Radio Ministries
        </h2>
        <p className="text-sm text-on-surface-variant font-body-md mt-2 leading-relaxed">
          Welcome to Radio TCC — a dedicated space where faith, worship, biblical teaching, prayer, and Christian fellowship come together through inspiring radio programmes.
        </p>
        <p className="text-sm text-on-surface-variant font-body-md mt-2 leading-relaxed">
          Our programmes are carefully designed to feed your spirit, deepen your faith, strengthen your prayer life, and encourage you in your daily walk with God. Whether you are looking for worship, biblical teaching, prayer, youth programmes, children's ministry, or practical Christian encouragement, Radio TCC has something for you.
        </p>
      </div>

      {/* Ministry Foundations */}
      <div className="space-y-5">
        <h3 className="text-base md:text-lg font-bold text-on-surface uppercase tracking-widest text-on-surface-variant">
          Ministry Foundations
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 md:gap-6">
          {MINISTRY_FOUNDATIONS.map((min) => {
            const isSubscribed = likedMinistries[min.id];
            const photos = getPhotosForTitle(min.title, min.coverUrl);
            return (
              <div
                key={min.id}
                className="glass rounded-2xl overflow-hidden flex flex-col hover:border-primary/20 transition-all duration-300"
              >
                <ClickableCover
                  title={min.title}
                  coverUrl={min.coverUrl}
                  photos={photos}
                  className="h-36"
                  onOpen={openGallery}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-container-high to-transparent pointer-events-none" />
                  {min.emoji && (
                    <span className="absolute top-3 left-3 text-2xl pointer-events-none">{min.emoji}</span>
                  )}
                </ClickableCover>

                <div className="p-5 flex flex-col flex-1 justify-between">
                  <div className="space-y-3">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-primary bg-primary/10 px-2.5 py-0.5 rounded-full">
                      {min.category}
                    </span>
                    <h3 className="text-lg md:text-xl font-bold text-on-surface">
                      {min.title}
                    </h3>
                    <p className="text-xs text-on-surface-variant leading-relaxed font-body-md">
                      {min.description}
                    </p>
                  </div>

                  <button
                    onClick={() => toggleLike(min.id, min.title)}
                    className={`w-full mt-5 py-2.5 rounded-xl text-xs font-bold border flex items-center justify-center gap-1.5 transition-all duration-200 touch-target ${
                      isSubscribed
                        ? "bg-primary text-on-primary border-primary"
                        : "bg-surface-variant/30 hover:bg-surface-variant text-on-surface-variant hover:text-white border-white/5"
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${isSubscribed ? "fill-on-primary text-on-primary" : "text-primary"}`} />
                    {isSubscribed ? "Subscribed" : "Subscribe to Alerts"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* More Programmes */}
      <div className="space-y-5 pt-2">
        <h3 className="text-base md:text-lg font-bold text-on-surface uppercase tracking-widest text-on-surface-variant">
          More Radio TCC Programmes
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {MORE_PROGRAMMES.map((programme) => {
            const photos = getPhotosForTitle(programme.title, programme.coverUrl);
            return (
              <div
                key={programme.id}
                className="glass rounded-2xl overflow-hidden flex gap-4 p-3 hover:bg-white/[0.02] transition-all group"
              >
                <ClickableCover
                  title={programme.title}
                  coverUrl={programme.coverUrl}
                  photos={photos}
                  className="w-20 h-20 rounded-xl flex-shrink-0"
                  imgClassName="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  onOpen={openGallery}
                />
                <div className="flex-1 min-w-0 py-0.5">
                  <span className="text-[9px] uppercase font-bold tracking-wider text-primary">
                    {programme.category}
                  </span>
                  <h4 className="text-sm font-bold text-on-surface mt-0.5 leading-snug">
                    {programme.title}
                  </h4>
                  <p className="text-[11px] text-on-surface-variant leading-relaxed mt-1 line-clamp-2">
                    {programme.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Stay Connected */}
      <div className="glass rounded-2xl p-6 md:p-8 border border-primary/10 bg-gradient-to-br from-surface-container-low to-transparent text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-primary/15 flex items-center justify-center mx-auto">
          <Radio className="w-6 h-6 text-primary" />
        </div>
        <div className="space-y-2">
          <h3 className="text-lg font-bold text-on-surface">Stay Connected</h3>
          <p className="text-sm text-on-surface-variant leading-relaxed max-w-lg mx-auto">
            Tune in to Radio TCC — Voice of the Gospel and discover programmes that inspire, teach, encourage, and strengthen your faith.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <a
            href={`https://${BROADCAST_DETAILS.listenLive}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-secondary-container to-primary-container text-white text-xs font-bold px-5 py-2.5 rounded-full hover:scale-[1.02] transition-all"
          >
            <Globe className="w-4 h-4" />
            Listen Live: {BROADCAST_DETAILS.listenLive}
          </a>
        </div>
        <p className="text-xs text-text-muted italic pt-2">
          Radio TCC — Feeding Hearts, Strengthening Faith, and Proclaiming the Gospel.
        </p>
      </div>

      {gallery && (
        <PhotoLightbox
          title={gallery.title}
          photos={gallery.photos}
          startIndex={gallery.startIndex}
          onClose={() => setGallery(null)}
        />
      )}
    </div>
  );
};
