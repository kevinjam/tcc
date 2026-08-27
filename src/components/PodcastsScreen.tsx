import React, { useState } from "react";
import { PODCAST_SECTIONS, BROADCAST_DETAILS, getPhotosForTitle } from "../data";
import { Globe, Radio } from "lucide-react";
import { PhotoLightbox, ClickableCover } from "./PhotoLightbox";

export const PodcastsScreen: React.FC = () => {
  const [gallery, setGallery] = useState<{ title: string; photos: string[]; startIndex: number } | null>(null);

  const openGallery = (title: string, photos: string[], startIndex = 0) => {
    setGallery({ title, photos, startIndex });
  };

  return (
    <div className="space-y-8 md:space-y-10">
      <div className="border-b border-white/5 pb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-primary tracking-tight font-headline-md">
          Radio TCC Podcasts
        </h2>
        <p className="text-sm text-on-surface-variant font-body-md mt-2 leading-relaxed">
          Welcome to the Radio TCC Podcasts, a growing collection of Gospel messages, sermons, Bible teachings, interviews, discussions, testimonies, prayers, and inspiring Christian conversations.
        </p>
        <p className="text-sm text-on-surface-variant font-body-md mt-2 leading-relaxed">
          Our podcast platform makes it easy for you to listen to powerful messages and programmes at your convenience, whether you are at home, travelling, working, or taking time for personal devotion.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
        {PODCAST_SECTIONS.map((section) => {
          const photos = getPhotosForTitle(section.title, section.coverUrl);
          return (
            <div
              key={section.id}
              className="glass rounded-2xl overflow-hidden flex flex-col hover:border-primary/20 transition-all duration-300 group"
            >
              <ClickableCover
                title={section.title}
                coverUrl={section.coverUrl}
                photos={photos}
                className="h-36 md:h-40"
                imgClassName="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                onOpen={openGallery}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container-high via-surface-container-high/50 to-transparent pointer-events-none" />
                <span className="absolute top-3 left-3 text-2xl pointer-events-none">{section.emoji}</span>
              </ClickableCover>

              <div className="p-5 md:p-6 flex-1">
                <h3 className="text-lg font-bold text-on-surface group-hover:text-primary transition-colors">
                  {section.title}
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed mt-2">
                  {section.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="glass rounded-2xl p-6 md:p-8 border border-primary/10 bg-gradient-to-br from-surface-container-low to-transparent text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-primary/15 flex items-center justify-center mx-auto">
          <Radio className="w-6 h-6 text-primary" />
        </div>
        <div className="space-y-2">
          <p className="text-sm font-bold text-primary tracking-wide">
            Listen. Learn. Pray. Grow.
          </p>
          <h3 className="text-lg font-bold text-on-surface">Radio TCC — Voice of the Gospel</h3>
        </div>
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
