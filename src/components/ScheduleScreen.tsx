import React, { useState } from "react";
import { SCHEDULE, SCHEDULE_DAYS } from "../data";
import { Calendar, Share2, Filter } from "lucide-react";

interface ScheduleScreenProps {
  onShowToast: (message: string) => void;
}

export const ScheduleScreen: React.FC<ScheduleScreenProps> = ({ onShowToast }) => {
  const [selectedDay, setSelectedDay] = useState<string>("All Days");

  const filteredSchedule =
    selectedDay === "All Days"
      ? SCHEDULE
      : SCHEDULE.filter((show) => show.dayOfWeek === selectedDay);

  const handleShare = (title: string) => {
    navigator.clipboard.writeText(`${window.location.origin}?show=${encodeURIComponent(title)}`);
    onShowToast(`Copied link for "${title}" to clipboard!`);
  };

  return (
    <div className="space-y-6 md:space-y-8">
      <div className="flex flex-col gap-4 border-b border-white/5 pb-6">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-primary tracking-tight font-headline-md">
            Broadcast Schedule
          </h2>
          <p className="text-sm text-on-surface-variant font-body-md mt-1">
            Explore our weekly programmes — faith, worship, biblical teaching, prayer, and Christian fellowship on Radio TCC.
          </p>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar bg-surface-container-low p-1.5 rounded-2xl border border-white/5">
          <Filter className="w-3.5 h-3.5 text-text-muted ml-2 mr-1 flex-shrink-0" />
          {SCHEDULE_DAYS.map((day) => (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold tracking-wide transition-all whitespace-nowrap flex-shrink-0 ${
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
        {filteredSchedule.map((show) => (
          <div
            key={show.id}
            className={`glass rounded-2xl overflow-hidden relative transition-all duration-300 hover:border-primary/20 hover:bg-white/[0.03] group flex flex-col ${
              show.isLiveNow ? "border border-status-live/30 ring-1 ring-status-live/10" : ""
            }`}
          >
            {show.coverUrl && (
              <div className="relative h-40 md:h-44 overflow-hidden">
                <img
                  alt={show.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  src={show.coverUrl}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container-high via-surface-container-high/40 to-transparent" />
                {show.isLiveNow && (
                  <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-status-live/90 text-black text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    <span className="w-1.5 h-1.5 bg-black rounded-full pulse-live" />
                    On Air Now
                  </div>
                )}
                <div className="absolute bottom-3 left-4">
                  <span className="text-[10px] text-primary font-bold uppercase tracking-wider bg-black/50 backdrop-blur-sm px-2.5 py-1 rounded-md">
                    {show.dayOfWeek}
                  </span>
                </div>
              </div>
            )}

            <div className="p-5 md:p-6 flex flex-col flex-1 justify-between">
              <div className="space-y-2">
                <h3 className="text-lg md:text-xl font-bold text-on-surface group-hover:text-primary transition-colors">
                  {show.title}
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {show.description}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-white/5 pt-4 mt-5">
                <button
                  onClick={() => onShowToast(`Reminder set for ${show.title} on ${show.dayOfWeek}!`)}
                  className="text-xs text-primary font-bold hover:underline flex items-center gap-1 touch-target"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  Set Reminder
                </button>

                <button
                  onClick={() => handleShare(show.title)}
                  className="p-2 rounded-lg hover:bg-white/5 text-on-surface-variant hover:text-primary text-xs flex items-center gap-1 transition-all touch-target"
                  title="Share this programme"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Share</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredSchedule.length === 0 && (
        <div className="glass rounded-2xl p-8 text-center">
          <p className="text-sm text-on-surface-variant">No programmes scheduled for this day.</p>
        </div>
      )}

      <div className="glass rounded-2xl p-5 border border-white/5 bg-gradient-to-r from-surface-container-low to-transparent">
        <p className="text-xs text-on-surface-variant leading-relaxed">
          <strong>Broadcast Time:</strong> All programmes air on <strong>East Africa Time (EAT / Kampala, UTC+3)</strong>.
          Tune in live at <strong className="text-primary">radio.tccug.org</strong> — Radio TCC, Voice of the Gospel.
        </p>
      </div>
    </div>
  );
};
