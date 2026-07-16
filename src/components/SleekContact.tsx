import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Phone, Linkedin, Download, Send, CheckCircle, FileText } from "lucide-react";
import { ProfileDetails } from "../types";

interface SleekContactProps {
  profile: ProfileDetails;
}

export default function SleekContact({ profile }: SleekContactProps) {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      
      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: "", email: "", message: "" });
      
      // Auto-clear success message after 5s
      setTimeout(() => setIsSuccess(false), 5000);
    } catch (error) {
      console.error(error);
      setIsSubmitting(false);
      alert("Failed to send message. Please ensure the server is configured with the EMAIL_APP_PASSWORD.");
    }
  };

  const handleDownloadvCard = () => {
    const vcard = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      `FN:${profile.name}`,
      `ORG:Hospitality Operations`,
      `TITLE:${profile.title}`,
      `TEL;TYPE=CELL,VOICE:${profile.phone}`,
      `EMAIL;TYPE=PREF,INTERNET:${profile.email}`,
      `URL:${profile.linkedin}`,
      `ADR;TYPE=HOME:;;${profile.location};;;`,
      `NOTE:${profile.bio.replace(/\n/g, " ")}`,
      "END:VCARD"
    ].join("\r\n");

    const blob = new Blob([vcard], { type: "text/vcard;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `${profile.name.toLowerCase().replace(/\s+/g, "_")}_contact.vcf`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-neutral-950 border border-neutral-800/80 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden" id="contact-section">
      {/* Subtle background glow */}
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Contact info column (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <span className="inline-block text-xs font-mono text-gold-400 uppercase tracking-widest mb-3">
              Get In Touch
            </span>
          </div>

          {/* Quick contact nodes */}
          <div className="space-y-4 my-6">
            <a
              href={`mailto:${profile.email}`}
              id="contact-email-link"
              className="flex items-center gap-3 text-neutral-300 hover:text-gold-400 transition-colors group p-2 rounded-lg hover:bg-neutral-900/40 border border-transparent hover:border-neutral-800"
            >
              <div className="p-2.5 rounded-lg bg-neutral-900 text-gold-400 group-hover:bg-gold-500/10 group-hover:text-gold-300 transition-all">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-neutral-500 uppercase block">Direct Email</span>
                <span className="text-sm font-medium">{profile.email}</span>
              </div>
            </a>

            <a
              href={`tel:${profile.phone.replace(/\s+/g, "")}`}
              id="contact-phone-link"
              className="flex items-center gap-3 text-neutral-300 hover:text-gold-400 transition-colors group p-2 rounded-lg hover:bg-neutral-900/40 border border-transparent hover:border-neutral-800"
            >
              <div className="p-2.5 rounded-lg bg-neutral-900 text-gold-400 group-hover:bg-gold-500/10 group-hover:text-gold-300 transition-all">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-neutral-500 uppercase block">Direct Phone</span>
                <span className="text-sm font-medium">{profile.phone}</span>
              </div>
            </a>
          </div>

          {/* Action buttons (vCard and print CV placeholder) */}
          <div className="pt-4 border-t border-neutral-800/60 flex flex-col sm:flex-row gap-3">
            <button
              id="download-vcard-btn"
              onClick={handleDownloadvCard}
              className="flex-1 inline-flex items-center justify-center gap-2 bg-gold-500 hover:bg-gold-600 active:bg-gold-700 text-neutral-950 font-medium text-xs font-mono uppercase tracking-wider py-3 px-4 rounded-xl transition-all shadow-lg shadow-gold-500/10 hover:shadow-gold-500/20"
            >
              <Download className="w-4 h-4" />
              Save Contact (vCard)
            </button>
            <button
              id="view-cv-btn"
              onClick={() => window.print()}
              className="flex-1 inline-flex items-center justify-center gap-2 bg-neutral-900 hover:bg-neutral-800 text-neutral-300 border border-neutral-800 hover:border-neutral-700 font-medium text-xs font-mono uppercase tracking-wider py-3 px-4 rounded-xl transition-all"
            >
              <FileText className="w-4 h-4" />
              Print / Save CV
            </button>
          </div>

        </div>

        {/* Minimalist form column (7 cols) */}
        <div className="lg:col-span-7 bg-neutral-900/50 border border-neutral-800/60 p-6 rounded-xl flex flex-col justify-between">
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="form-name" className="block text-[10px] font-mono text-neutral-400 uppercase tracking-widest mb-1.5">
                Your Name
              </label>
              <input
                type="text"
                id="form-name"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-neutral-950/80 border border-neutral-800/80 rounded-lg px-4 py-2.5 text-sm text-neutral-200 placeholder-neutral-600 focus:outline-none focus:border-gold-400/80 transition-colors"
                placeholder="What should I call you?"
              />
            </div>

            <div>
              <label htmlFor="form-email" className="block text-[10px] font-mono text-neutral-400 uppercase tracking-widest mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                id="form-email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-neutral-950/80 border border-neutral-800/80 rounded-lg px-4 py-2.5 text-sm text-neutral-200 placeholder-neutral-600 focus:outline-none focus:border-gold-400/80 transition-colors"
                placeholder="Where should I reply?"
              />
            </div>

            <div>
              <label htmlFor="form-message" className="block text-[10px] font-mono text-neutral-400 uppercase tracking-widest mb-1.5">
                Inquiry / Message
              </label>
              <textarea
                id="form-message"
                required
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-neutral-950/80 border border-neutral-800/80 rounded-lg px-4 py-2.5 text-sm text-neutral-200 placeholder-neutral-600 focus:outline-none focus:border-gold-400/80 transition-colors resize-none"
                placeholder="Tell me about your venue, event, or professional opening..."
              />
            </div>

            <div className="relative">
              <button
                type="submit"
                id="form-submit-btn"
                disabled={isSubmitting || isSuccess}
                className={`w-full flex items-center justify-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider py-3 rounded-lg border transition-all duration-300 ${
                  isSuccess
                    ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                    : "bg-neutral-950 border-neutral-800 hover:border-neutral-700 text-neutral-300 hover:text-white"
                }`}
              >
                {isSubmitting ? (
                  <span className="w-4 h-4 border-2 border-gold-400 border-t-transparent rounded-full animate-spin" />
                ) : isSuccess ? (
                  <>
                    <CheckCircle className="w-4 h-4" />
                    Sent Beautifully
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    Transmit Message
                  </>
                )}
              </button>

              <AnimatePresence>
                {isSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute -bottom-12 left-0 right-0 text-center"
                  >
                    <span className="text-[11px] text-emerald-400 font-mono">
                      ✨ Thank you! Giuseppe will connect with you shortly.
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </form>

        </div>

      </div>
    </div>
  );
}
