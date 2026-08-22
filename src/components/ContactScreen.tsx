import React, { useState } from "react";
import { BROADCAST_DETAILS } from "../data";
import { Mail, Phone, MapPin, Globe, Send, User, Download, Radio, Smartphone } from "lucide-react";

interface ContactScreenProps {
  onShowToast: (message: string) => void;
}

export const ContactScreen: React.FC<ContactScreenProps> = ({ onShowToast }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [type, setType] = useState("Prayer Request");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !message.trim()) {
      onShowToast("Please fill in your name, email, and message.");
      return;
    }

    onShowToast(`Thank you ${name}! Your ${type.toLowerCase()} has been sent to Trinity Christian Church.`);
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
  };

  const contactCards = [
    {
      emoji: "📍",
      title: "Church Address",
      icon: MapPin,
      content: (
        <>
          <p className="text-sm font-semibold text-on-surface leading-relaxed">
            {BROADCAST_DETAILS.churchName}
            <br />
            {BROADCAST_DETAILS.location}
            <br />
            P.O. Box 14055, Mengo – Kampala, Uganda
          </p>
          <p className="text-xs text-on-surface-variant leading-relaxed mt-2">
            You are warmly welcome to visit us, fellowship with us, and experience the presence of God.
          </p>
        </>
      )
    },
    {
      emoji: "📞",
      title: "Phone",
      icon: Phone,
      content: (
        <>
          <div className="space-y-1">
            <a
              href={`tel:${BROADCAST_DETAILS.phone.replace(/\s/g, "")}`}
              className="block text-sm font-semibold text-primary hover:underline"
            >
              {BROADCAST_DETAILS.phone}
            </a>
            <a
              href={`tel:${BROADCAST_DETAILS.phoneAlt}`}
              className="block text-sm font-semibold text-primary hover:underline"
            >
              {BROADCAST_DETAILS.phoneAlt}
            </a>
          </div>
          <p className="text-xs text-on-surface-variant leading-relaxed mt-2">
            For enquiries, church programmes, prayer requests, media information, and general communication, feel free to contact us.
          </p>
        </>
      )
    },
    {
      emoji: "📧",
      title: "Email",
      icon: Mail,
      content: (
        <>
          <a
            href={`mailto:${BROADCAST_DETAILS.email}`}
            className="text-sm font-semibold text-primary hover:underline"
          >
            {BROADCAST_DETAILS.email}
          </a>
          <p className="text-xs text-on-surface-variant leading-relaxed mt-2">
            Send us your questions, testimonies, prayer requests, feedback, or any other enquiries through email.
          </p>
        </>
      )
    },
    {
      emoji: "🌐",
      title: "Official Website",
      icon: Globe,
      content: (
        <>
          <a
            href={`https://${BROADCAST_DETAILS.website}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-primary hover:underline"
          >
            {BROADCAST_DETAILS.website}
          </a>
          <p className="text-xs text-on-surface-variant leading-relaxed mt-2">
            Visit our website for information about Trinity Christian Church, church activities, programmes, announcements, and other ministry updates.
          </p>
        </>
      )
    }
  ];

  return (
    <div className="space-y-8 md:space-y-10">
      {/* Header */}
      <div className="border-b border-white/5 pb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-primary tracking-tight font-headline-md">
          Get in Touch with Trinity Christian Church
        </h2>
        <p className="text-sm text-on-surface-variant font-body-md mt-2 leading-relaxed">
          We would love to hear from you. Whether you have a prayer request, need spiritual guidance, would like more information about our church programmes, or simply want to connect with us, our team is available to assist you.
        </p>
      </div>

      {/* Contact info cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
        {contactCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              className="glass rounded-2xl p-5 md:p-6 hover:border-primary/20 transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-lg">{card.emoji}</span>
                    <h3 className="text-base font-bold text-on-surface">{card.title}</h3>
                  </div>
                  {card.content}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Digital platforms */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <a
          href={BROADCAST_DETAILS.appStoreUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="glass rounded-2xl p-5 flex items-start gap-4 hover:border-primary/25 transition-all group"
        >
          <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
            <Smartphone className="w-5 h-5 text-primary" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span>📱</span>
              <h3 className="text-sm font-bold text-on-surface group-hover:text-primary transition-colors">TCC App</h3>
            </div>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Download our official app for church content, updates, and ministry resources on the go.
            </p>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-primary mt-2">
              <Download className="w-3.5 h-3.5" />
              Get on Google Play
            </span>
          </div>
        </a>

        <a
          href={`https://${BROADCAST_DETAILS.listenLive}`}
          target="_blank"
          rel="noopener noreferrer"
          className="glass rounded-2xl p-5 flex items-start gap-4 hover:border-primary/25 transition-all group"
        >
          <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
            <Radio className="w-5 h-5 text-primary" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span>📻</span>
              <h3 className="text-sm font-bold text-on-surface group-hover:text-primary transition-colors">Radio TCC</h3>
            </div>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Listen to Gospel programmes, worship, teachings, and prayer sessions anytime.
            </p>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-primary mt-2">
              <Globe className="w-3.5 h-3.5" />
              {BROADCAST_DETAILS.listenLive}
            </span>
          </div>
        </a>
      </div>

      {/* We are here for you */}
      <div className="glass rounded-2xl p-5 md:p-6 border border-primary/10 bg-gradient-to-r from-primary/5 to-transparent">
        <p className="text-sm text-on-surface-variant leading-relaxed">
          <span className="font-bold text-on-surface">🙏 We Are Here for You — </span>
          Trinity Christian Church is committed to reaching people with the Gospel of Jesus Christ, strengthening families, encouraging believers, and creating opportunities for people to grow in faith. Connect with us today.
        </p>
        <p className="text-xs font-semibold text-primary mt-3">
          {BROADCAST_DETAILS.tagline}
        </p>
      </div>

      {/* Contact form */}
      <div className="glass rounded-2xl p-5 md:p-6">
        <h3 className="text-lg font-bold text-on-surface mb-1">Send Us a Message</h3>
        <p className="text-xs text-on-surface-variant mb-5">
          Submit a prayer request, testimonial, or general enquiry and our team will get back to you.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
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
                  className={`py-2.5 px-1 rounded-xl text-xs font-semibold border text-center transition-all touch-target ${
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
              placeholder="e.g. Prayer for healing / Programme enquiry"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full bg-surface-container-low border border-white/5 rounded-xl px-3.5 py-2.5 text-xs text-on-surface focus:outline-none focus:border-primary/40 focus:ring-1 focus:ring-primary/40 font-sans"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] uppercase font-bold tracking-wider text-text-muted">
              Message
            </label>
            <textarea
              required
              rows={4}
              placeholder="Share your prayer request, testimony, question, or feedback..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full bg-surface-container-low border border-white/5 rounded-xl px-3.5 py-2.5 text-xs text-on-surface focus:outline-none focus:border-primary/40 focus:ring-1 focus:ring-primary/40 font-sans resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-secondary-container to-primary-container text-white py-3 rounded-xl text-xs font-bold hover:scale-[1.01] transition-all flex items-center justify-center gap-2 touch-target"
          >
            <Send className="w-4 h-4 text-white" />
            <span>Submit {type}</span>
          </button>
        </form>
      </div>
    </div>
  );
};
