import React, { useState } from "react";
import { SCHEDULE } from "../data";
import { UserCheck, Heart, Sparkles, BookOpen, Mic, Flame, Volume2 } from "lucide-react";

interface ShowsScreenProps {
  onShowToast: (message: string) => void;
}

export const ShowsScreen: React.FC<ShowsScreenProps> = ({ onShowToast }) => {
  const [likedMinistries, setLikedMinistries] = useState<Record<string, boolean>>({});

  const toggleLike = (id: string, title: string) => {
    const isLiked = !likedMinistries[id];
    setLikedMinistries({ ...likedMinistries, [id]: isLiked });
    if (isLiked) {
      onShowToast(`Subscribed to ministry alerts for "${title}"!`);
    } else {
      onShowToast(`Removed subscription for "${title}".`);
    }
  };

  const ministries = [
    {
      id: "m1",
      title: "Gospel Music & Hymns Collection",
      category: "Worship & Praise",
      icon: Flame,
      motto: "Enter His gates with Thanksgiving",
      scripture: "Psalm 100:4",
      description: "A continuous curation of ancient hymns, modern worship keys, country gospel chords, Afro-gospel rhythms, and local choir harmonies designed to invite the atmosphere of heaven right into your home."
    },
    {
      id: "m2",
      title: "Sound Apostolic Teachings",
      category: "Scripture Deep Dive",
      icon: BookOpen,
      motto: "The Word is Lamp to my feet",
      scripture: "Psalm 119:105",
      description: "Systematic verses-by-verse scriptural studies and life application classes taught by seasoned ministers and bishop sages. We examine original Greek/Hebrew meanings and context to build solid theology foundations."
    },
    {
      id: "m3",
      title: "Prophetic Prayer & Deliverance",
      category: "Prayers & Devotions",
      icon: Sparkles,
      motto: "Where two or three are gathered",
      scripture: "Matthew 18:20",
      description: "Intercession loops, healing testimonies, personal spiritual breakthroughs, and night-time prayer chains. Call in lines are open specifically during our live prayer broadcasts to stand in agreement for miracles."
    }
  ];

  return (
    <div className="space-y-10">
      {/* Intro info heading */}
      <div className="border-b border-white/5 pb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-primary tracking-tight font-headline-md">
          Our Shows & Radio Ministries
        </h2>
        <p className="text-sm text-on-surface-variant font-body-md mt-1">
          Explore our structured broadcast ministries tailored to feed your spirit, deepen your faith, and elevate your daily worship.
        </p>
      </div>

      {/* Ministries Core Pillars */}
      <div className="space-y-6">
        <h3 className="text-lg font-bold text-on-surface uppercase tracking-widest text-[#cbc3d7]">
          Ministry Foundations
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {ministries.map((min) => {
            const IconComponent = min.icon;
            const isSubscribed = likedMinistries[min.id];
            return (
              <div
                key={min.id}
                className="glass rounded-2xl p-6 flex flex-col justify-between hover:border-primary/20 transition-all duration-300"
              >
                <div className="space-y-4">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20 shadow-inner">
                    <IconComponent className="w-5.5 h-5.5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-primary bg-primary/10 px-2.5 py-0.5 rounded-full">
                      {min.category}
                    </span>
                    <h3 className="text-xl font-bold text-on-surface mt-2.5">
                      {min.title}
                    </h3>
                  </div>
                  <blockquote className="border-l-2 border-primary/40 pl-3 italic text-xs text-text-muted">
                    "{min.motto}" &mdash; <span className="text-primary font-medium">{min.scripture}</span>
                  </blockquote>
                  <p className="text-xs text-on-surface-variant leading-relaxed font-body-md pt-1">
                    {min.description}
                  </p>
                </div>

                <button
                  onClick={() => toggleLike(min.id, min.title)}
                  className={`w-full mt-6 py-2 rounded-xl text-xs font-bold border flex items-center justify-center gap-1.5 transition-all duration-200 ${
                    isSubscribed
                      ? "bg-primary text-on-primary border-primary"
                      : "bg-surface-variant/30 hover:bg-surface-variant text-on-surface-variant hover:text-white border-white/5"
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isSubscribed ? "fill-on-primary text-on-primary" : "text-primary"}`} />
                  {isSubscribed ? "Subscribed" : "Subscribe to Alerts"}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Show Presenter Bios */}
      <div className="space-y-6 pt-4">
        <h3 className="text-lg font-bold text-on-surface uppercase tracking-widest text-[#cbc3d7]">
          Meet Our Dedicated Broadcasters & Pastors
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SCHEDULE.slice(0, 4).map((show) => (
            <div
              key={show.id}
              className="glass p-5 rounded-2xl flex flex-col sm:flex-row gap-5 items-center sm:items-start hover:bg-white/[0.01] transition-all"
            >
              <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-primary/20 flex-shrink-0 bg-surface-container shadow-md">
                <img
                  alt={show.host}
                  className="w-full h-full object-cover"
                  src={show.hostAvatar}
                />
              </div>

              <div className="flex-1 space-y-2 text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-between flex-wrap gap-2">
                  <h4 className="text-lg font-bold text-on-surface">
                    {show.host}
                  </h4>
                  <span className="text-[10px] text-primary bg-primary/10 px-2 py-0.5 rounded-full font-bold">
                    Show: {show.title}
                  </span>
                </div>
                <p className="text-xs text-text-muted italic flex items-center justify-center sm:justify-start gap-1">
                  <Mic className="w-3.5 h-3.5 text-primary" />
                  On-Air Timing: {show.timeStart} - {show.timeEnd}
                </p>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Dedicated to sharing the saving life and wisdom of the Savior, bringing comfort to hospital rooms, office suites, kitchens, and daily walks across continents.
                </p>
                <button
                  onClick={() => onShowToast(`Sent a greeting message to ${show.host}!`)}
                  className="mt-2 text-[11px] text-primary font-bold hover:underline"
                >
                  Message Minister &rarr;
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
