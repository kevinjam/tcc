import React, { createContext, useContext, useState, useRef, useEffect } from "react";
import { LIVE_STREAM_URL, IMAGES } from "./data";

interface ActivePlayback {
  title: string;
  artist: string;
  coverUrl: string;
  audioUrl: string;
  isLive: boolean;
}

interface AudioContextType {
  activePlayback: ActivePlayback;
  isPlaying: boolean;
  volume: number;
  progress: number; // in percentage, e.g. 0 to 100
  elapsedTime: string; // e.g., "02:30"
  totalDuration: string; // e.g. "45:30" or "Live"
  setVolume: (v: number) => void;
  togglePlay: () => void;
  playLiveRadio: () => void;
  playTrackEpisode: (title: string, artist: string, audioUrl: string, coverUrl: string) => void;
  seek: (percent: number) => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export const useAudio = () => {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error("useAudio must be used within an AudioProvider");
  }
  return context;
};

export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activePlayback, setActivePlayback] = useState<ActivePlayback>({
    title: "Unknown Track",
    artist: "Unknown Artist",
    coverUrl: IMAGES.albumDefault,
    audioUrl: LIVE_STREAM_URL,
    isLive: true,
  });

  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, _setVolume] = useState(80);
  const [progress, setProgress] = useState(0);
  const [elapsedTime, setElapsedTime] = useState("0:00");
  const [totalDuration, setTotalDuration] = useState("Live");

  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Initialize Audio element
  useEffect(() => {
    const audio = new Audio(activePlayback.audioUrl);
    audio.preload = "none";
    audio.volume = volume / 100;
    audioRef.current = audio;

    // Listeners
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    const onTimeUpdate = () => {
      if (activePlayback.isLive) {
        setProgress(100);
        setElapsedTime("0:00");
        setTotalDuration("Live");
        return;
      }

      if (audio.duration) {
        const pct = (audio.currentTime / audio.duration) * 100;
        setProgress(pct);
        setElapsedTime(formatTime(audio.currentTime));
        setTotalDuration(formatTime(audio.duration));
      }
    };

    const onLoadedMetadata = () => {
      if (activePlayback.isLive) {
        setTotalDuration("Live");
      } else {
        setTotalDuration(formatTime(audio.duration || 0));
      }
    };

    const onEnded = () => {
      setIsPlaying(false);
      setProgress(0);
      setElapsedTime("0:00");
    };

    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("loadedmetadata", onLoadedMetadata);
    audio.addEventListener("ended", onEnded);

    // If play state was active previously, continue playing
    if (isPlaying) {
      audio.play().catch((e) => {
        console.warn("Autoplay was blocked or playback interrupted: ", e.message);
        setIsPlaying(false);
      });
    }

    return () => {
      audio.pause();
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("loadedmetadata", onLoadedMetadata);
      audio.removeEventListener("ended", onEnded);
    };
  }, [activePlayback.audioUrl]);

  // Adjust volume
  const setVolume = (v: number) => {
    _setVolume(v);
    if (audioRef.current) {
      audioRef.current.volume = v / 100;
    }
  };

  // Format helper
  const formatTime = (secs: number) => {
    if (isNaN(secs)) return "0:00";
    const minutes = Math.floor(secs / 60);
    const seconds = Math.floor(secs % 60);
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  // Play controls
  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      // For live streams, reload to skip accumulated delay
      if (activePlayback.isLive) {
        audioRef.current.src = activePlayback.audioUrl;
        audioRef.current.load();
      }
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch((e) => {
        console.error("Playback error: ", e);
        setIsPlaying(false);
      });
    }
  };

  const playLiveRadio = () => {
    setIsPlaying(false);
    setActivePlayback({
      title: "Radio TCC Live",
      artist: "Voice of the Gospel",
      coverUrl: IMAGES.stationArt,
      audioUrl: LIVE_STREAM_URL,
      isLive: true,
    });
    setProgress(100);
    setElapsedTime("0:00");
    setTotalDuration("Live");
    // Play will trigger in the useEffect above on audioUrl change
    setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
      }
    }, 150);
  };

  const playTrackEpisode = (title: string, artist: string, url: string, coverUrl: string) => {
    setIsPlaying(false);
    setActivePlayback({
      title,
      artist,
      coverUrl,
      audioUrl: url,
      isLive: false,
    });
    setProgress(0);
    setElapsedTime("0:00");
    setTotalDuration("...");
    // Play triggers automatically in useEffect
    setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
      }
    }, 150);
  };

  const seek = (percent: number) => {
    if (activePlayback.isLive || !audioRef.current || !audioRef.current.duration) return;
    const clickTime = (percent / 100) * audioRef.current.duration;
    audioRef.current.currentTime = clickTime;
  };

  return (
    <AudioContext.Provider
      value={{
        activePlayback,
        isPlaying,
        volume,
        progress,
        elapsedTime,
        totalDuration,
        setVolume,
        togglePlay,
        playLiveRadio,
        playTrackEpisode,
        seek,
      }}
    >
      {children}
    </AudioContext.Provider>
  );
};
