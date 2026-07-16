import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { 
  MapPin, 
  Mail, 
  Phone, 
  Linkedin, 
  Award, 
  Sparkles, 
  Clock, 
  Briefcase, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  Compass, 
  Heart 
} from "lucide-react";
import { ProfileDetails } from "./types";
import { 
  DEFAULT_PROFILE, 
  DEFAULT_SKILLS, 
  DEFAULT_EXPERIENCES, 
  DEFAULT_METRICS 
} from "./data";
import SleekContact from "./components/SleekContact";
import LiveEditor from "./components/LiveEditor";

export default function App() {
  const [profile, setProfile] = useState<ProfileDetails>(DEFAULT_PROFILE);
  const [activeSkillTab, setActiveSkillTab] = useState<string>("lead-1");

  // Load custom profile details if stored in localStorage
  useEffect(() => {
    const saved = localStorage.getItem("hospitality_conductor_profile");
    if (saved) {
      try {
        setProfile(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load custom profile, using defaults.", e);
      }
    }
  }, []);

  const handleProfileUpdate = (updated: ProfileDetails) => {
    setProfile(updated);
    localStorage.setItem("hospitality_conductor_profile", JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-200 selection:bg-gold-500/30 selection:text-gold-200 luxury-overlay relative">
      
      {/* Sleek Fixed Header */}
      <header className="sticky top-0 z-30 bg-neutral-950/80 backdrop-blur-md border-b border-neutral-900 px-4 py-3 md:py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-400 flex items-center justify-center font-serif text-sm font-semibold">
              {profile.name.charAt(0)}
            </span>
            <div>
              <span className="font-serif text-sm md:text-base text-neutral-100 font-medium tracking-tight block leading-none">
                {profile.name}
              </span>
              <span className="text-[9px] md:text-[10px] font-mono text-gold-400 uppercase tracking-widest leading-none mt-0.5 block">
                Hospitality Conductor
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-xs font-mono text-neutral-400">
            <a href="#skills-section" className="hover:text-gold-300 transition-colors">Core Pillars</a>
            <a href="#contact-section" className="hover:text-gold-300 transition-colors">Contact</a>
          </nav>

          <a 
            href="#contact-section" 
            id="nav-cta-btn"
            className="bg-neutral-900 hover:bg-neutral-800 text-gold-300 border border-neutral-800 hover:border-neutral-700 font-mono text-[10px] uppercase tracking-wider py-1.5 px-3 rounded-lg transition-all"
          >
            Connect Now
          </a>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-5xl mx-auto px-4 md:px-6 py-8 md:py-16 space-y-16 md:space-y-24">
        
        {/* 1. Hero / Brand Intro */}
        <section id="hero" className="relative flex flex-col md:flex-row gap-8 items-center pt-4 md:pt-8">
          <div className="flex-1 space-y-4 text-left">
            
            <div className="inline-flex items-center gap-2 bg-neutral-900 border border-neutral-800 px-3 py-1 rounded-full text-[10px] font-mono text-gold-400 tracking-widest uppercase">
              <MapPin className="w-3 h-3 text-gold-400" />
              {profile.location}
            </div>

            <h1 className="font-serif text-5xl md:text-7xl text-neutral-100 tracking-tight leading-[0.95]">
              {profile.name.split(" ")[0]} <br />
              <span className="text-gold-400 italic font-normal">
                {profile.name.split(" ").slice(1).join(" ")}
              </span>
            </h1>

            <p className="font-serif text-lg md:text-2xl text-neutral-300 tracking-tight max-w-xl">
              {profile.title}
            </p>

            <p className="text-neutral-400 text-sm md:text-base leading-relaxed max-w-xl">
              {profile.bio}
            </p>

            {/* Quick Contact Icons */}
            <div className="flex items-center gap-4 pt-2">
              <a 
                href={`mailto:${profile.email}`} 
                id="hero-email-icon"
                className="p-2 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-neutral-700 text-neutral-400 hover:text-gold-400 rounded-lg transition-colors"
                title="Send Email"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a 
                href={`tel:${profile.phone.replace(/\s+/g, "")}`} 
                id="hero-phone-icon"
                className="p-2 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-neutral-700 text-neutral-400 hover:text-gold-400 rounded-lg transition-colors"
                title="Call Directly"
              >
                <Phone className="w-4 h-4" />
              </a>
              <div className="h-4 w-px bg-neutral-800" />
              <a 
                href="#contact-section" 
                id="hero-vcard-anchor"
                className="text-xs font-mono text-gold-400 hover:text-gold-300 underline underline-offset-4 decoration-gold-400/30 hover:decoration-gold-400"
              >
                Download vCard
              </a>
            </div>

          </div>

          {/* Quick Metrics Cards (Bento Style Sidebar) */}
          <div className="w-full md:w-85 grid grid-cols-2 gap-3 text-[19px]">
            {DEFAULT_METRICS.map((metric, idx) => (
              <motion.div
                key={metric.id}
                id={`metric-${idx}`}
                whileHover={{ y: -4 }}
                className="bg-neutral-900/60 border border-neutral-800/80 p-4 rounded-xl flex flex-col justify-between"
              >
                <span className="text-2xl md:text-3xl font-serif text-gold-400 font-semibold tracking-tight">
                  {metric.value}
                </span>
                <div>
                  <span className="text-[10px] font-mono text-neutral-300 block font-medium mt-1 uppercase tracking-wider">
                    {metric.label}
                  </span>
                  <span className="text-[9px] text-neutral-500 leading-tight block mt-0.5">
                    {metric.description}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 2. Manifesto / Analogy Statement */}
        <section className="border-t border-neutral-900 pt-16 md:pt-24 text-center">
          <div className="max-w-2xl mx-auto space-y-6">
            <span className="text-[10px] font-mono text-gold-400 uppercase tracking-widest block">
              The Leadership Manifesto
            </span>
            
            <p className="font-serif text-2xl md:text-3xl italic text-neutral-100 leading-snug tracking-tight">
              "{profile.conductorManifesto}"
            </p>

            <div className="flex items-center justify-center gap-3 pt-2">
              <span className="w-6 h-px bg-gold-500/30" />
              <span className="text-xs font-mono text-neutral-400 uppercase tracking-wider">
                {profile.name} • {profile.title}
              </span>
              <span className="w-6 h-px bg-gold-500/30" />
            </div>
          </div>
        </section>

        {/* 3. Core Pillars of Competence */}
        <section id="skills-section" className="space-y-8 border-t border-neutral-900 pt-16 md:pt-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-[10px] font-mono text-gold-400 uppercase tracking-widest block mb-1">
                Core Competence Areas
              </span>
              <h3 className="font-serif text-3xl md:text-4xl text-neutral-100 tracking-tight leading-tight">
                My Leadership <span className="text-gold-400 italic">Pillars</span>
              </h3>
            </div>
            <p className="text-neutral-400 text-xs md:text-sm max-w-md leading-relaxed">
              Every detail is calibrated. From direct team coaching to backend margins, my leadership is hands-on and structured for peak floor performance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
            
            {/* Left selector menu */}
            <div className="md:col-span-5 flex flex-col gap-2">
              {DEFAULT_SKILLS.map((skill) => {
                const isActive = activeSkillTab === skill.id;
                return (
                  <button
                    key={skill.id}
                    id={`skill-tab-${skill.id}`}
                    onClick={() => setActiveSkillTab(skill.id)}
                    className={`p-4 rounded-xl text-left border transition-all duration-300 flex items-start gap-3 ${
                      isActive
                        ? "bg-gold-500/10 border-gold-400 text-neutral-100"
                        : "bg-neutral-900/30 border-neutral-800/40 text-neutral-400 hover:bg-neutral-900/50 hover:border-neutral-800 hover:text-neutral-300"
                    }`}
                  >
                    <div className="mt-1">
                      {skill.category === "leadership" && <Award className="w-4 h-4 text-gold-400" />}
                      {skill.category === "coaching" && <Sparkles className="w-4 h-4 text-gold-400" />}
                      {skill.category === "operations" && <Clock className="w-4 h-4 text-gold-400" />}
                      {skill.category === "guest" && <Heart className="w-4 h-4 text-gold-400" />}
                    </div>
                    <div>
                      <span className="text-xs font-serif font-medium text-neutral-200 block">
                        {skill.title}
                      </span>
                      <span className="text-[10px] text-neutral-400 block truncate max-w-xs mt-0.5">
                        {skill.description}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right expanded detail card */}
            <div className="md:col-span-7">
              {DEFAULT_SKILLS.map((skill) => {
                if (skill.id !== activeSkillTab) return null;
                return (
                  <motion.div
                    key={skill.id}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                    className="h-full bg-neutral-900/50 border border-neutral-800/80 p-6 md:p-8 rounded-2xl flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-4">
                        <span className="text-[10px] font-mono text-gold-400 uppercase tracking-widest bg-gold-500/10 px-2.5 py-1 rounded border border-gold-500/20">
                          {skill.category}
                        </span>
                        <span className="w-1.5 h-1.5 rounded-full bg-neutral-700" />
                        <span className="text-xs font-mono text-neutral-400">Mastery Level</span>
                      </div>
                      
                      <h4 className="font-serif text-2xl text-neutral-100 tracking-tight mb-2">
                        {skill.title}
                      </h4>
                      <p className="text-neutral-400 text-sm leading-relaxed mb-6">
                        {skill.description}
                      </p>

                      <div className="space-y-3">
                        <span className="block text-[10px] font-mono text-neutral-500 uppercase tracking-widest">
                          Key Operational Results
                        </span>
                        {skill.details.map((detail, dIdx) => (
                          <div key={dIdx} className="flex items-start gap-3 text-xs md:text-sm text-neutral-300">
                            <CheckCircle2 className="w-4 h-4 text-gold-400 mt-0.5 shrink-0" />
                            <p className="leading-relaxed">{detail}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-6 mt-6 border-t border-neutral-800/60 flex items-center justify-between text-[11px] text-neutral-500 font-mono">
                      <span>Coaching Focus: Agile Team Coordination</span>
                      <a href="#contact-section" className="text-gold-400 hover:text-gold-300 flex items-center gap-1 group">
                        Get in Touch 
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </a>
                    </div>
                  </motion.div>
                );
              })}
            </div>

          </div>
        </section>

        {/* 4. Contact Section */}
        <SleekContact profile={profile} />

      </main>

      {/* Floating customize modal (Development Only) */}
      {import.meta.env.DEV && (
        <LiveEditor profile={profile} onUpdate={handleProfileUpdate} />
      )}

      {/* Footer */}
      <footer className="border-t border-neutral-900 bg-neutral-950 px-4 py-8 md:py-12 text-center mt-20 relative z-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-neutral-500">
          <div className="flex items-center gap-1 justify-center">
            <span>© {new Date().getFullYear()} {profile.name}.</span>
            <span className="text-gold-500/80">Conductor of Hospitality.</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#hero" className="hover:text-neutral-300 transition-colors">Top</a>
            <span>•</span>
            <a href="#skills-section" className="hover:text-neutral-300 transition-colors">Pillars</a>
            <span>•</span>
            <a href="#contact-section" className="hover:text-neutral-300 transition-colors">Contact</a>
          </div>
          <div className="flex items-center gap-1 justify-center">
            <span>Orchestrating guest smiles with</span>
            <Heart className="w-3 h-3 text-gold-400 animate-pulse fill-gold-400" />
            <span>every service.</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
