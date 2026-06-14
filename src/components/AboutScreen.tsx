import React from "react";
import { BROADCAST_DETAILS } from "../data";
import { ShieldAlert, Users, Award, BookOpen, Quote, MapPin, Sparkles } from "lucide-react";

export const AboutScreen: React.FC = () => {
  const coreBeliefs = [
    {
      title: "Saving Grace",
      desc: "We believe in the perfect finished redemptive work of Jesus on Calvary, providing healing, grace, and life eternal for any who turn their hearts to Him.",
      scripture: "Ephesians 2:8"
    },
    {
      title: "Divine Inspiration",
      desc: "All Bible narratives and letters are divinely breathed by the Creator, serving as the immutable guide and absolute truth standard for Christian living.",
      scripture: "2 Timothy 3:16"
    },
    {
      title: "Praise & Worship",
      desc: "Praise isn't a custom, it's a spiritual key. True apostolic worship releases power, breaks bondage chains, and aligns us directly with the Spirit.",
      scripture: "John 4:23"
    }
  ];

  return (
    <div className="space-y-10">
      
      {/* Dynamic Intro Screen */}
      <section className="relative glass p-8 rounded-3xl overflow-hidden bg-gradient-to-br from-surface-container-high/15 with shadow-lg">
        <div className="absolute -right-20 -top-20 w-80 h-80 bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="max-w-3xl space-y-4">
          <span className="text-[10px] uppercase font-bold tracking-widest text-primary flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" />
            Our Sacred Mission
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-on-surface tracking-tight font-headline-md leading-tight">
            Connecting Hearts to <span className="text-primary">Divine Grace</span>, One Melody at a Time.
          </h2>
          <p className="text-sm text-on-surface-variant leading-relaxed font-body-md pt-2">
            Radio TCC exists to proclaim the absolute Gospel message of faith, salvation, and hope twenty-four hours a day, seven days a week. From Kampala, Uganda, we bridge geographic gaps using stream innovation, reaching hospitals, offices, prisons, and homes world-wide.
          </p>
        </div>
      </section>

      {/* Pillars statement of faith */}
      <div className="space-y-6">
        <h3 className="text-sm font-bold uppercase tracking-widest text-[#cbc3d7]">
          Statement of Sacred Principles
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {coreBeliefs.map((belief, idx) => (
            <div
              key={idx}
              className="glass p-5 rounded-2xl hover:border-primary/20 transition-all text-left space-y-3.5 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                  0{idx + 1}
                </div>
                <h4 className="text-base font-bold text-on-surface">
                  {belief.title}
                </h4>
                <p className="text-xs text-on-surface-variant font-body-md leading-relaxed">
                  {belief.desc}
                </p>
              </div>

              <span className="block text-[10px] text-primary italic font-semibold">
                &mdash; Scripture: {belief.scripture}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Quote banner */}
      <div className="glass rounded-2xl p-6 border-l-4 border-primary/60 bg-gradient-to-r from-surface-highlight to-transparent font-sans italic text-sm text-on-surface/90 leading-relaxed flex gap-4">
        <Quote className="w-8 h-8 text-primary flex-shrink-0 opacity-40" />
        <div>
          "Therefore go and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit, teaching them to obey everything I have commanded you..."
          <span className="block mt-2 font-bold text-xs text-primary not-italic">&mdash; Matthew 28:19-20 (The Great Commission)</span>
        </div>
      </div>

      {/* Map & coordinates styling */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
        
        {/* Descriptive details */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-on-surface flex items-center gap-2">
            <MapPin className="w-5 h-5 text-primary" />
            Our Headquarters Location
          </h3>
          <p className="text-xs text-on-surface-variant leading-relaxed font-body-md">
            Our physical broadcasting studio are situated on <strong>Rubaga Road in Kampala, Uganda</strong>. We welcome fellow believers, local church ministers, and overseas prayer partners. Call lines are open for support, and visitation schedules can be obtained by mailing us in the Contact section.
          </p>

          <div className="space-y-2.5 pt-2">
            <div className="flex justify-between text-xs py-2 border-b border-white/5">
              <span className="text-text-muted font-semibold">Broadcaster Name:</span>
              <span className="text-on-surface">TCC Radio</span>
            </div>
            <div className="flex justify-between text-xs py-2 border-b border-white/5">
              <span className="text-text-muted font-semibold">Location coordinates:</span>
              <span className="text-on-surface">Kampala, Rubaga Region, Uganda</span>
            </div>
            <div className="flex justify-between text-xs py-2">
              <span className="text-text-muted font-semibold">Coverage:</span>
              <span className="text-primary font-bold">Global Internet / Satellite</span>
            </div>
          </div>
        </div>

        {/* Beautiful vector geometric layout representing studio locator map */}
        <div className="glass rounded-2xl p-6 flex flex-col justify-center items-center text-center relative overflow-hidden bg-gradient-to-br from-surface p-4 text-xs">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#d0bcff_1px,transparent_1px)] [background-size:16px_16px]"></div>
          
          <div className="space-y-3 z-10">
            <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto text-primary animate-pulse border border-primary/25">
              <MapPin className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-sm text-primary">Rubaga Road Studio Centre</h4>
            <p className="text-[11px] text-on-surface-variant/95 max-w-xs leading-relaxed">
              Kampala, Central Region, Uganda.<br />
              Digital Sanctuary & Satellite Transmission Base.
            </p>
            <span className="inline-block text-[10px] text-text-muted font-bold tracking-wider uppercase bg-white/5 px-2.5 py-1 rounded">
              Latitude: 0.3162° N | Longitude: 32.5592° E
            </span>
          </div>

          <div className="mt-8 text-[10px] text-primary/65 flex gap-2 justify-center">
            <span>&bull; Transmission Base</span>
            <span>&bull; Holy Sanctuary</span>
            <span>&bull; Broadcast Tower</span>
          </div>
        </div>

      </div>

    </div>
  );
};
