import React, { useState, useEffect } from "react";
import { RECENTLY_PLAYED } from "../data";
import { useAudio } from "../AudioContext";
import { Music, PlusCircle, Headphones, MessageSquareCode, Sparkles, Send, Trash, FileText, Check } from "lucide-react";

interface SongRequest {
  id: string;
  requesterName: string;
  songTitle: string;
  artistName: string;
  message: string;
  status: "Pending" | "Playing Soon" | "Played";
  timestamp: string;
}

interface ChatMessage {
  id: string;
  user: string;
  content: string;
  time: string;
}

interface PlaylistScreenProps {
  onShowToast: (message: string) => void;
}

export const PlaylistScreen: React.FC<PlaylistScreenProps> = ({ onShowToast }) => {
  const { activePlayback, isPlaying } = useAudio();
  const [requests, setRequests] = useState<SongRequest[]>([]);
  const [requesterName, setRequesterName] = useState("");
  const [songTitle, setSongTitle] = useState("");
  const [artistName, setArtistName] = useState("");
  const [message, setMessage] = useState("");

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    { id: "c1", user: "Brother Timothy", content: "Amazing Grace always cures my spirit. Amen!", time: "10:18 AM" },
    { id: "c2", user: "Evangelist Luke", content: "Great message Pastor Arthur! Standing in agreement.", time: "10:14 AM" },
    { id: "c3", user: "Sister Evelyn", content: "Blessings to everyone listening in Rubaga!", time: "10:10 AM" }
  ]);
  const [newChatContent, setNewChatContent] = useState("");

  // Seed standard requests
  useEffect(() => {
    const saved = localStorage.getItem("tcc_requests");
    if (saved) {
      setRequests(JSON.parse(saved));
    } else {
      const defaultRequests: SongRequest[] = [
        {
          id: "req1",
          requesterName: "Sister Mary",
          songTitle: "Way Maker",
          artistName: "Sinach",
          message: "Requesting this play to encourage my sister who is currently at the clinic.",
          status: "Playing Soon",
          timestamp: "10:20 AM"
        },
        {
          id: "req2",
          requesterName: "Brother Jude",
          songTitle: "Blessed Be Your Name",
          artistName: "Matt Redman",
          message: "A thanksgiving song for our anniversary today!",
          status: "Played",
          timestamp: "10:05 AM"
        }
      ];
      setRequests(defaultRequests);
      localStorage.setItem("tcc_requests", JSON.stringify(defaultRequests));
    }
  }, []);

  const handleRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!songTitle.trim() || !requesterName.trim()) {
      onShowToast("Please enter your name and the desired song title.");
      return;
    }

    const newRequest: SongRequest = {
      id: "req_" + Date.now(),
      requesterName,
      songTitle,
      artistName: artistName.trim() || "Unknown Artist",
      message: message.trim() || "Uplifting song for all listening saints.",
      status: "Pending",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const updated = [newRequest, ...requests];
    setRequests(updated);
    localStorage.setItem("tcc_requests", JSON.stringify(updated));
    onShowToast(`Requested "${songTitle}" successfully! Presenters have been notified.`);

    // Reset inputs
    setSongTitle("");
    setArtistName("");
    setMessage("");
  };

  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newChatContent.trim()) return;

    const newMsg: ChatMessage = {
      id: "chat_" + Date.now(),
      user: requesterName.trim() || "Anonymous Saint",
      content: newChatContent.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages([...chatMessages, newMsg]);
    setNewChatContent("");
    onShowToast("Message posted in live discussion!");
  };

  const clearRequestLog = () => {
    setRequests([]);
    localStorage.removeItem("tcc_requests");
    onShowToast("Cleared song request history log.");
  };

  // Simulated live synchronized gospel lyrics based on currently active song
  const lyricsDatabase: Record<string, string[]> = {
    "Amazing Grace": [
      "Amazing grace! How sweet the sound",
      "That saved a wretch like me!",
      "I once was lost, but now am found;",
      "Was blind, but now I see.",
      "'Twas grace that taught my heart to fear,",
      "And grace my fears relieved;",
      "How precious did that grace appear",
      "The hour I first believed!"
    ],
    "Way Maker": [
      "You are here, moving in our midst",
      "I worship You, I worship You",
      "You are here, working in this place",
      "I worship You, I worship You",
      "Way maker, Miracle worker, Promise keeper",
      "Light in the darkness, my God",
      "That is who You are!"
    ],
    "Blessed Be Your Name": [
      "Blessed Be Your Name",
      "In the land that is plentiful",
      "Where Your streams of abundance flow",
      "Blessed be Your name",
      "Every blessing You pour out, I'll",
      "Turn back to praise",
      "When the darkness closes in, Lord",
      "Still I will say: Blessed be Your name!"
    ],
    "Radio TCC Live": [
      "Streaming Live Praise & Worship Twenty Four Seven.",
      "Bringing Scripture, Testimony, and Deliverance.",
      "Voice of the Gospel from Rubaga Road, Kampala.",
      "TCC Radio - Your companion in faith and daily worship."
    ]
  };

  const activeLyrics = lyricsDatabase[activePlayback.title] || lyricsDatabase["Radio TCC Live"];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Left Column: Requests Form & Logs */}
      <div className="col-span-1 lg:col-span-8 space-y-8">
        
        {/* Intro */}
        <div className="border-b border-white/5 pb-4">
          <h2 className="text-2xl md:text-3xl font-bold text-primary tracking-tight font-headline-md">
            Interactive Playlist & Live Requests
          </h2>
          <p className="text-sm text-on-surface-variant font-body-md mt-1">
            Choose songs of grace, submit live dedication requests directly to the booth, and worship with fellow saints.
          </p>
        </div>

        {/* Request Form */}
        <div className="glass rounded-2xl p-6 relative">
          <h3 className="text-lg font-bold text-on-surface mb-4 flex items-center gap-2">
            <PlusCircle className="w-5 h-5 text-primary" />
            Submit a Song Request
          </h3>

          <form onSubmit={handleRequestSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold tracking-wider text-text-muted">
                Your Name / Family Name
              </label>
              <input
                type="text"
                required
                value={requesterName}
                onChange={(e) => setRequesterName(e.target.value)}
                placeholder="e.g., Sister Grace & Family"
                className="w-full bg-surface-container-low border border-white/5 rounded-xl px-3.5 py-2.5 text-xs text-on-surface focus:outline-none focus:border-primary/40 focus:ring-1 focus:ring-primary/40 font-sans"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold tracking-wider text-text-muted">
                Song Title
              </label>
              <input
                type="text"
                required
                value={songTitle}
                onChange={(e) => setSongTitle(e.target.value)}
                placeholder="e.g., Way Maker"
                className="w-full bg-surface-container-low border border-white/5 rounded-xl px-3.5 py-2.5 text-xs text-on-surface focus:outline-none focus:border-primary/40 focus:ring-1 focus:ring-primary/40 font-sans"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold tracking-wider text-text-muted">
                Artist Name
              </label>
              <input
                type="text"
                value={artistName}
                onChange={(e) => setArtistName(e.target.value)}
                placeholder="e.g., Sinach"
                className="w-full bg-surface-container-low border border-white/5 rounded-xl px-3.5 py-2.5 text-xs text-on-surface focus:outline-none focus:border-primary/40 focus:ring-1 focus:ring-primary/40 font-sans"
              />
            </div>

            <div className="space-y-1 md:col-span-2">
              <label className="text-[10px] uppercase font-bold tracking-wider text-text-muted">
                Dedication Message / Prayer point
              </label>
              <textarea
                rows={2}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Leave a short dedication, prayer request, or scripture link to be read live on the air..."
                className="w-full bg-surface-container-low border border-white/5 rounded-xl px-3.5 py-2.5 text-xs text-on-surface focus:outline-none focus:border-primary/40 focus:ring-1 focus:ring-primary/40 font-sans resize-none"
              />
            </div>

            <button
              type="submit"
              className="md:col-span-2 bg-gradient-to-r from-secondary-container to-primary-container text-white text-xs font-bold py-2.5 rounded-xl hover:scale-102 hover:shadow-lg transition-all"
            >
              Send Request to Booth
            </button>
          </form>
        </div>

        {/* Live requests logs */}
        <div className="glass rounded-2xl p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-on-surface flex items-center gap-2">
              <Headphones className="w-5 h-5 text-primary" />
              Live Request Log
            </h3>

            {requests.length > 0 && (
              <button
                onClick={clearRequestLog}
                className="text-text-muted hover:text-error text-xs font-bold flex items-center gap-1 transition-colors"
              >
                <Trash className="w-3.5 h-3.5" />
                Clear
              </button>
            )}
          </div>

          {requests.length > 0 ? (
            <>
              {/* Mobile card list */}
              <div className="md:hidden space-y-3">
                {requests.map((r) => (
                  <div key={r.id} className="bg-white/[0.03] rounded-xl p-4 border border-white/5 space-y-2">
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <p className="text-sm font-bold text-primary">{r.songTitle}</p>
                        <p className="text-xs text-text-muted">{r.artistName}</p>
                      </div>
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider flex-shrink-0 ${
                        r.status === "Played"
                          ? "bg-status-live/15 text-status-live"
                          : r.status === "Playing Soon"
                          ? "bg-primary/20 text-primary"
                          : "bg-tertiary/15 text-tertiary"
                      }`}>
                        {r.status}
                      </span>
                    </div>
                    <p className="text-xs text-on-surface-variant leading-relaxed">{r.message}</p>
                    <div className="flex justify-between items-center pt-1 border-t border-white/5">
                      <span className="text-xs font-semibold text-on-surface">{r.requesterName}</span>
                      <span className="text-[10px] text-text-muted">{r.timestamp}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Desktop table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left text-xs text-on-surface-variant space-y-2.5">
                <thead className="bg-white/5 text-[10px] uppercase tracking-widest text-[#cbc3d7]">
                  <tr>
                    <th className="py-2.5 px-3">Requester</th>
                    <th className="py-2.5 px-3">Requested Song</th>
                    <th className="py-2.5 px-3">Message</th>
                    <th className="py-2.5 px-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-body-md">
                  {requests.map((r) => (
                    <tr key={r.id} className="hover:bg-white/[0.01]">
                      <td className="py-3 px-3 font-semibold text-on-surface">
                        {r.requesterName}
                        <span className="block text-[9px] text-text-muted font-normal mt-0.5">{r.timestamp}</span>
                      </td>
                      <td className="py-3 px-3">
                        <span className="font-semibold text-primary">{r.songTitle}</span>
                        <span className="block text-[10px] text-text-muted">{r.artistName}</span>
                      </td>
                      <td className="py-3 px-3 max-w-xs truncate text-[11px] text-on-surface-variant/90">
                        {r.message}
                      </td>
                      <td className="py-3 px-3">
                        <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${
                          r.status === "Played"
                            ? "bg-status-live/15 text-status-live"
                            : r.status === "Playing Soon"
                            ? "bg-primary/20 text-primary"
                            : "bg-tertiary/15 text-tertiary"
                        }`}>
                          {r.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              </div>
            </>
          ) : (
            <div className="text-center py-8 text-xs text-text-muted">
              No live song request submissions yet. Use the form above to send your favorites!
            </div>
          )}
        </div>

      </div>

      {/* Right Column: Lyrics & Instant Encouragements */}
      <div className="col-span-1 lg:col-span-4 space-y-8">
        
        {/* Lyrics display */}
        <div className="glass rounded-3xl p-6 border border-primary/10 bg-gradient-to-br from-surface-deep to-transparent">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2 h-2 rounded-full bg-primary animate-ping" />
            <h3 className="text-sm font-bold uppercase tracking-widest text-primary flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-primary" />
              Live Lyrics Sync
            </h3>
          </div>

          <div className="mb-4">
            <h4 className="text-base font-bold text-on-surface leading-snug">
              {activePlayback.title}
            </h4>
            <p className="text-xs text-on-surface-variant">
              {activePlayback.artist}
            </p>
          </div>

          {/* Lines */}
          <div className="space-y-3 pt-2 text-center select-none max-h-64 overflow-y-auto">
            {activeLyrics.map((line, idx) => (
              <p
                key={idx}
                className={`text-xs leading-relaxed transition-all duration-350 ${
                  idx === 1 && isPlaying
                    ? "text-primary text-sm font-bold scale-102 filter drop-shadow-[0_0_8px_rgba(208,188,255,0.4)]"
                    : "text-on-surface-variant/70 font-medium"
                }`}
              >
                {line}
              </p>
            ))}
          </div>

          <p className="text-[10px] text-text-muted mt-6 text-center italic">
            {isPlaying ? "Sing along! Lyrics are synced with live playback" : "Play stream to trigger live worship lyrics"}
          </p>
        </div>

        {/* Live Chat encouragements */}
        <div className="glass rounded-3xl p-6 flex flex-col justify-between h-[360px]">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-4 flex items-center gap-2">
              <MessageSquareCode className="w-4 h-4 text-primary" />
              Believers Chat Room
            </h3>

            <div className="space-y-4 max-h-[220px] overflow-y-auto pr-1">
              {chatMessages.map((chat) => (
                <div key={chat.id} className="text-xs space-y-0.5">
                  <div className="flex justify-between text-[10px]">
                    <span className="font-bold text-primary">{chat.user}</span>
                    <span className="text-text-muted">{chat.time}</span>
                  </div>
                  <p className="bg-white/5 p-2 rounded-xl text-on-surface-variant leading-relaxed">
                    {chat.content}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={handleChatSubmit} className="flex gap-2 pt-3 border-t border-white/5">
            <input
              type="text"
              required
              placeholder="Send instant encouragement..."
              value={newChatContent}
              onChange={(e) => setNewChatContent(e.target.value)}
              className="flex-1 bg-surface-container-low border border-white/5 rounded-xl px-3 py-2 text-xs text-on-surface focus:outline-none focus:border-primary/40 focus:ring-1 focus:ring-primary/40 font-sans"
            />
            <button
              type="submit"
              className="bg-primary hover:bg-primary-container text-on-primary p-2 rounded-xl flex items-center justify-center cursor-pointer transition-all active:scale-95"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};
