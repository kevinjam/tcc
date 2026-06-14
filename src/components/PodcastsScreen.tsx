import React, { useState } from "react";
import { PODCASTS } from "../data";
import { useAudio } from "../AudioContext";
import { PlayCircle, PauseCircle, Clock, Calendar, User, Search, Headphones, AlertCircle, Share2 } from "lucide-react";

interface PodcastsScreenProps {
  onShowToast: (message: string) => void;
}

export const PodcastsScreen: React.FC<PodcastsScreenProps> = ({ onShowToast }) => {
  const { activePlayback, isPlaying, togglePlay, playTrackEpisode } = useAudio();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredPodcasts = PODCASTS.filter(pod =>
    pod.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    pod.speaker.toLowerCase().includes(searchTerm.toLowerCase()) ||
    pod.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleShare = (title: string) => {
    navigator.clipboard.writeText(`${window.location.origin}/podcasts?episode=${encodeURIComponent(title)}`);
    onShowToast(`Shareable sermon link copied for "${title}"!`);
  };

  return (
    <div className="space-y-8">
      {/* Intro and search bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-6">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-primary tracking-tight font-headline-md">
            Gospel Podcasts & Sermons
          </h2>
          <p className="text-sm text-on-surface-variant font-body-md mt-1">
            Revisit life-altering sermon recordings, theological answers, and spiritual instructions on the go.
          </p>
        </div>

        {/* Input search */}
        <div className="relative w-full md:w-80">
          <Search className="w-4.5 h-4.5 text-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search scripture or speakers..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-surface-container-low/75 border border-white/5 rounded-xl pl-10 pr-4 py-2 text-xs text-on-surface focus:outline-none focus:border-primary/40 focus:ring-1 focus:ring-primary/40 transition-all font-sans placeholder-text-muted"
          />
        </div>
      </div>

      {/* Main List */}
      {filteredPodcasts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredPodcasts.map((episode) => {
            const isCurrent = activePlayback.audioUrl === episode.audioUrl;
            const isCurrentPlaying = isCurrent && isPlaying;

            return (
              <div
                key={episode.id}
                className={`glass p-5 rounded-2xl flex flex-col justify-between hover:border-primary/20 transition-all duration-300 group ${
                  isCurrent ? "border border-primary/30 bg-primary/[0.02]" : ""
                }`}
              >
                <div className="space-y-4">
                  {/* Speaker and metadata */}
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-primary bg-primary/10 px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider flex items-center gap-1">
                      <User className="w-3 h-3 text-primary" />
                      Speaker: {episode.speaker}
                    </span>
                    <span className="text-[10px] text-white/40 font-semibold flex items-center gap-1 bg-white/5 px-2 py-0.5 rounded">
                      <Calendar className="w-3 h-3" />
                      {episode.date}
                    </span>
                  </div>

                  {/* Title and descriptions */}
                  <div className="space-y-1.5 pt-1">
                    <h3 className="text-lg font-bold text-on-surface group-hover:text-primary transition-colors flex items-center gap-2">
                      {isCurrentPlaying && (
                        <span className="flex items-center gap-0.5 h-3">
                          <span className="w-0.5 h-2 bg-primary animate-[waveform-grow_0.7s_infinite_alternate]" />
                          <span className="w-0.5 h-3 bg-primary animate-[waveform-grow_0.5s_infinite_alternate_0.2s]" />
                          <span className="w-0.5 h-1.5 bg-primary animate-[waveform-grow_0.9s_infinite_alternate_0.4s]" />
                        </span>
                      )}
                      {episode.title}
                    </h3>
                    <p className="text-xs text-on-surface-variant font-body-md leading-relaxed">
                      {episode.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-white/5 pt-4 mt-5">
                  <div className="flex items-center gap-3">
                    {/* Play controls */}
                    <button
                      onClick={() => {
                        if (isCurrent) {
                          togglePlay();
                        } else {
                          playTrackEpisode(episode.title, episode.speaker, episode.audioUrl, episode.coverUrl);
                          onShowToast(`Loaded: "${episode.title}" by ${episode.speaker}`);
                        }
                      }}
                      className="flex items-center gap-1.5 bg-primary hover:bg-primary-container text-on-primary text-xs font-bold px-4 py-2 rounded-xl transition-all hover:scale-103 cursor-pointer shadow-md"
                    >
                      {isCurrentPlaying ? (
                        <>
                          <PauseCircle className="w-4 h-4 fill-on-primary text-on-primary" />
                          <span>Pause Sermon</span>
                        </>
                      ) : (
                        <>
                          <PlayCircle className="w-4 h-4 fill-on-primary text-on-primary" />
                          <span>{isCurrent ? "Resume Sermon" : "Play Sermon"}</span>
                        </>
                      )}
                    </button>

                    <span className="text-xs text-text-muted flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {episode.duration}
                    </span>
                  </div>

                  <button
                    onClick={() => handleShare(episode.title)}
                    className="p-1 px-2 hover:bg-white/5 rounded text-on-surface-variant hover:text-primary text-xs flex items-center gap-1 transition-all"
                  >
                    <Share2 className="w-3.5 h-3.5 text-primary" />
                    <span>Share</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="glass rounded-2xl p-12 text-center max-w-md mx-auto space-y-4">
          <AlertCircle className="w-10 h-10 text-primary mx-auto" />
          <h3 className="text-lg font-bold text-on-surface">No sermons found</h3>
          <p className="text-xs text-on-surface-variant">
            Try adjusting your search filters or browse other sections of the station index.
          </p>
          <button
            onClick={() => setSearchTerm("")}
            className="text-xs text-primary font-bold hover:underline"
          >
            Clear Search Filter
          </button>
        </div>
      )}

      {/* Info card on audio controls */}
      <div className="glass rounded-xl p-4 flex items-center gap-3.5 bg-gradient-to-r from-primary/5 to-transparent border border-white/5">
        <Headphones className="w-5 h-5 text-primary flex-shrink-0" />
        <p className="text-xs text-on-surface-variant">
          <strong>Tip for listeners:</strong> Playing any podcast sermon automatically docks the sermon media elements to your footer stream controller. You can check the slider track, scroll, and skip backwards or forwards at will!
        </p>
      </div>
    </div>
  );
};
