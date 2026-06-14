export interface Track {
  id: string;
  title: string;
  artist: string;
  duration: string;
  coverUrl: string;
  audioUrl?: string;
  playedAt?: string;
}

export interface Show {
  id: string;
  title: string;
  host: string;
  hostAvatar: string;
  timeStart: string; // e.g. "10:00 AM"
  timeEnd: string; // e.g. "12:00 PM"
  dayOfWeek?: string; // e.g. "Monday"
  description: string;
  isLiveNow?: boolean;
}

export interface PodcastEpisode {
  id: string;
  title: string;
  speaker: string;
  date: string;
  duration: string;
  description: string;
  audioUrl: string;
  coverUrl: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface SongRequestData {
  requesterName: string;
  songTitle: string;
  artistName: string;
  message: string;
}
