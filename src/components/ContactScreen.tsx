import React, { useState, useEffect } from "react";
import { BROADCAST_DETAILS } from "../data";
import { Mail, Phone, MapPin, Globe, Send, User, ChevronRight, MessageSquare, HeartHandshake, BookOpen, Clock } from "lucide-react";

interface SavedPrayer {
  id: string;
  name: string;
  type: string;
  subject: string;
  message: string;
  timestamp: string;
}

interface ContactScreenProps {
  onShowToast: (message: string) => void;
}

export const ContactScreen: React.FC<ContactScreenProps> = ({ onShowToast }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [type, setType] = useState("Prayer Request");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submissions, setSubmissions] = useState<SavedPrayer[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("tcc_contacts");
    if (saved) {
      setSubmissions(JSON.parse(saved));
    } else {
      const defaultSub: SavedPrayer[] = [
        {
          id: "sub1",
          name: "Mother Mercy",
          type: "Prayer Request",
          subject: "Healing Prayers",
          message: "Please stand in agreement for complete healing of our pastor and community members who are under the weather.",
          timestamp: "08:15 AM today"
        }
      ];
      setSubmissions(defaultSub);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !message.trim()) {
      onShowToast("Please fill in name, email, and description lines.");
      return;
    }

    const newSubmission: SavedPrayer = {
      id: "sub_" + Date.now(),
      name,
      type,
      subject: subject.trim() || `${type} submission`,
      message: message.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + " today"
    };

    const updated = [newSubmission, ...submissions];
    setSubmissions(updated);
    localStorage.setItem("tcc_contacts", JSON.stringify(updated));

    onShowToast(`Thank you ${name}! Your ${type.toLowerCase()} has been sent to our prayer cell.`);
    
    // reset form
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Contact Forms */}
      <div className="col-span-1 lg:col-span-7 space-y-8">
        <div className="border-b border-white/5 pb-4">
          <h2 className="text-2xl md:text-3xl font-bold text-primary tracking-tight font-headline-md">
            Connect with TCC Prayer Cell
          </h2>
          <p className="text-sm text-on-surface-variant font-body-md mt-1">
            Submit a prayer request, leave a testimonial of breakthrough, or reach out with feedback. Our intercessory elders pray over every letter.
          </p>
        </div>

        <div className="glass rounded-2xl p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Type selector buttons */}
            <div className="space-y-1.5">
              <label className="text-[10px] uppercase font-bold tracking-wider text-text-muted">
                Submission Category
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {["Prayer Request", "Testimonial", "General Inquiry"].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setType(opt)}
                    className={`py-2 px-1 rounded-xl text-xs font-semibold border text-center transition-all ${
                      type === opt
                        ? "bg-primary/20 text-primary border-primary/40 ring-1 ring-primary/20"
                        : "bg-surface-container-low border-white/5 text-on-surface-variant hover:text-white"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold tracking-wider text-text-muted flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-primary" />
                  Your Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Brother Samuel"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-surface-container-low border border-white/5 rounded-xl px-3.5 py-2.5 text-xs text-on-surface focus:outline-none focus:border-primary/40 focus:ring-1 focus:ring-primary/40 font-sans"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold tracking-wider text-text-muted flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-primary" />
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="e.g. samuel@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-surface-container-low border border-white/5 rounded-xl px-3.5 py-2.5 text-xs text-on-surface focus:outline-none focus:border-primary/40 focus:ring-1 focus:ring-primary/40 font-sans"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold tracking-wider text-text-muted">
                Subject
              </label>
              <input
                type="text"
                placeholder="e.g. Prayer for Family breakthrough / Healing"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full bg-surface-container-low border border-white/5 rounded-xl px-3.5 py-2.5 text-xs text-on-surface focus:outline-none focus:border-primary/40 focus:ring-1 focus:ring-primary/40 font-sans"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold tracking-wider text-text-muted">
                Message Content / Prayer details
              </label>
              <textarea
                required
                rows={4}
                placeholder="Describe your request in detail. Specify if we should read this prayer focus live during the Gospel Hour program or keep it strictly confidential for the inner prayer cells..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-surface-container-low border border-white/5 rounded-xl px-3.5 py-2.5 text-xs text-on-surface focus:outline-none focus:border-primary/40 focus:ring-1 focus:ring-primary/40 font-sans resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-secondary-container to-primary-container text-white py-2.5 rounded-xl text-xs font-bold hover:scale-102 hover:shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4 text-white" />
              <span>Submit {type}</span>
            </button>
          </form>
        </div>
      </div>

      {/* Sidebar - Location, contacts, submissions log */}
      <div className="col-span-1 lg:col-span-5 space-y-8">
        
        {/* Contacts details Card */}
        <div className="glass rounded-2xl p-6 space-y-5">
          <h3 className="text-sm font-bold uppercase tracking-widest text-primary flex items-center gap-2">
            <HeartHandshake className="w-4 h-4 text-primary" />
            Direct Channels
          </h3>

          <div className="space-y-4">
            <div className="flex gap-4.5 items-start">
              <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary flex-shrink-0 mt-0.5">
                <Phone className="w-4 h-4" />
              </div>
              <div className="space-y-0.5">
                <span className="block text-[10px] text-text-muted uppercase font-bold tracking-wider">Prayer Hotline / Sms</span>
                <span className="text-xs text-on-surface font-semibold">{BROADCAST_DETAILS.phone}</span>
                <span className="block text-[10px] text-primary">Lines are open 24/7 for urgent prayer</span>
              </div>
            </div>

            <div className="flex gap-4.5 items-start">
              <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary flex-shrink-0 mt-0.5">
                <Mail className="w-4 h-4" />
              </div>
              <div className="space-y-0.5">
                <span className="block text-[10px] text-text-muted uppercase font-bold tracking-wider">General Enquiries</span>
                <span className="text-xs text-on-surface font-semibold">{BROADCAST_DETAILS.email}</span>
                <span className="block text-[10px] text-text-muted">Partnerships, Ministry bookins</span>
              </div>
            </div>

            <div className="flex gap-4.5 items-start">
              <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary flex-shrink-0 mt-0.5">
                <MapPin className="w-4 h-4" />
              </div>
              <div className="space-y-0.5">
                <span className="block text-[10px] text-text-muted uppercase font-bold tracking-wider">Apostolic Sanctum Location</span>
                <span className="text-xs text-on-surface font-semibold leading-relaxed">{BROADCAST_DETAILS.location}</span>
                <span className="block text-[10px] text-primary">Sunday Worship: 08:00 AM - 12:30 PM</span>
              </div>
            </div>
          </div>
        </div>

        {/* Local submitted requests widget */}
        <div className="glass rounded-2xl p-6">
          <h3 className="text-sm font-bold uppercase tracking-widest text-[#cbc3d7] mb-4 flex items-center gap-2">
            <MessageSquare className="w-4.5 h-4.5 text-primary" />
            Your Prayer Log
          </h3>

          {submissions.length > 0 ? (
            <div className="space-y-4 max-h-[220px] overflow-y-auto pr-1">
              {submissions.map((sub) => (
                <div key={sub.id} className="bg-white/5 rounded-xl p-3 text-xs space-y-1.5 hover:bg-white/[0.08] transition-colors">
                  <div className="flex justify-between items-start">
                    <span className="font-bold text-primary">{sub.name}</span>
                    <span className="text-[10px] bg-primary/15 text-primary px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">{sub.type}</span>
                  </div>
                  <div>
                    <h5 className="font-bold text-on-surface">{sub.subject}</h5>
                    <p className="text-on-surface-variant leading-relaxed text-[11px] mt-1">{sub.message}</p>
                  </div>
                  <div className="flex justify-between text-[10px] text-text-muted pt-1 border-t border-white/5">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {sub.timestamp}
                    </span>
                    <span className="text-status-live font-semibold flex items-center gap-0.5">
                      <span className="w-1 h-1 rounded-full bg-status-live pulse-live"></span>
                      Prayer Active
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-6 text-xs text-text-muted">
              Submit your prayer focus above to populate your tracking logs.
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
