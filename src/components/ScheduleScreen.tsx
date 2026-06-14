import React, { useState } from "react";
import { SCHEDULE } from "../data";
import { Calendar, Clock, User, Heart, Share2, PlayCircle, ToggleLeft, Filter } from "lucide-react";

interface ScheduleScreenProps {
  onShowToast: (message: string) => void;
}

export const ScheduleScreen: React.FC<ScheduleScreenProps> = ({ onShowToast }) => {
  const [selectedDay, setSelectedDay] = useState<string>("All Days");

  const days = ["All Days", "Monday to Friday", "Saturday & Sunday", "Everyday"];

  const filteredSchedule = selectedDay === "All Days"
    ? SCHEDULE
    : SCHEDULE.filter(show => show.dayOfWeek?.toLowerCase().includes(selectedDay.toLowerCase()) || show.dayOfWeek === "Everyday");

  const handleShare = (title: string) => {
    navigator.clipboard.writeText(`${window.location.origin}/schedule?show=${encodeURIComponent(title)}`);
    onShowToast(`Copied watch link for "${title}" to clipboard!`);
  };

  return (
    <div className="space-y-8">
      {/* Header text with custom styling */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-6">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-primary tracking-tight font-headline-md">
            Broadcast Schedule
          </h2>
          <p className="text-sm text-on-surface-variant font-body-md mt-1">
            Stay in step with our daily spiritual broadcasts, Bible ministries, and continuous melodies of grace.
          </p>
        </div>

        {/* Categories/filters */}
        <div className="flex items-center gap-2 flex-wrap bg-surface-container-low p-1.5 rounded-2xl border border-white/5">
          <Filter className="w-3.5 h-3.5 text-text-muted ml-2 mr-1" />
          {days.map((day) => (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                selectedDay === day
                  ? "bg-primary text-on-primary shadow-md"
                  : "text-on-surface-variant hover:text-white"
              }`}
            >
              {day}
            </button>
          ))}
        </div>
      </div>

      {/* Main schedule timeline */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredSchedule.map((show) => (
          <div
            key={show.id}
            className={`glass rounded-2xl p-6 relative overflow-hidden transition-all duration-300 hover:border-primary/20 hover:bg-white/[0.03] group flex flex-col justify-between ${
              show.isLiveNow ? "border border-status-live/30 ring-1 ring-status-live/10 shadow-[0_0_20px_rgba(0,255,132,0.05)]" : ""
            }`}
          >
            {show.isLiveNow && (
              <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-status-live/15 text-status-live text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider pulse-live">
                <span className="w-1.5 h-1.5 bg-status-live rounded-full"></span>
                On Air Now
              </div>
            )}

            {!show.isLiveNow && show.dayOfWeek && (
              <div className="absolute top-4 right-4 text-[10px] text-text-muted font-bold uppercase tracking-wider bg-white/5 px-2.5 py-1 rounded-md">
                {show.dayOfWeek}
              </div>
            )}

            <div className="space-y-4">
              {/* Host and avatar */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full overflow-hidden border border-white/10 flex-shrink-0 bg-surface-container">
                  <img
                    alt={show.host}
                    className="w-full h-full object-cover"
                    src={show.hostAvatar}
                  />
                </div>
                <div>
                  <h4 className="text-xs text-text-muted font-bold tracking-wider uppercase">
                    Host: {show.host}
                  </h4>
                  <div className="flex items-center gap-1.5 text-xs text-primary font-semibold mt-0.5">
                    <Clock className="w-3.5 h-3.5 text-primary" />
                    <span>{show.timeStart} &ndash; {show.timeEnd}</span>
                  </div>
                </div>
              </div>

              {/* Show details */}
              <div className="space-y-2 pt-2">
                <h3 className="text-xl font-bold text-on-surface group-hover:text-primary transition-colors">
                  {show.title}
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {show.description}
                </p>
              </div>
            </div>

            {/* Quick Actions at bottom */}
            <div className="flex items-center justify-between border-t border-white/5 pt-4 mt-6">
              <button
                onClick={() => onShowToast(`Alarm set! We will remind you when ${show.title} is broadcasting.`)}
                className="text-xs text-primary font-bold hover:underline flex items-center gap-1"
              >
                <Calendar className="w-3.5 h-3.5" />
                Set Reminder
              </button>

              <button
                onClick={() => handleShare(show.title)}
                className="p-1 px-2.5 rounded hover:bg-white/5 text-on-surface-variant hover:text-primary text-xs flex items-center gap-1 transition-all"
                title="Share this Show schedule link"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Share</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Reminders helper text */}
      <div className="glass rounded-2xl p-5 border border-white/5 bg-gradient-to-r from-surface-container-low to-transparent">
        <p className="text-xs text-on-surface-variant leading-relaxed">
          <strong>Note about Broadcast Time:</strong> Our standard timezone coordinates operate on <strong>East Africa Time (EAF / Kampala Time, UTC+3)</strong>. Reminder times are automatically synchronized to your local phone/computer schedule preferences. For urgent requests or minister bookings, please head to the contact section.
        </p>
      </div>
    </div>
  );
};
