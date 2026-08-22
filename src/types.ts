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
  host?: string;
  hostAvatar?: string;
  timeStart?: string;
  timeEnd?: string;
  dayOfWeek: string;
  description: string;
  coverUrl?: string;
  isLiveNow?: boolean;
}

export interface Ministry {
  id: string;
  title: string;
  category: string;
  description: string;
  coverUrl: string;
  emoji?: string;
}

export interface PlaylistSection {
  id: string;
  title: string;
  description: string;
  coverUrl: string;
  emoji: string;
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
