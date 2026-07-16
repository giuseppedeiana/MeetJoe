import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Settings, X, RotateCcw, Save, Check } from "lucide-react";
import { ProfileDetails } from "../types";
import { DEFAULT_PROFILE } from "../data";

interface LiveEditorProps {
  profile: ProfileDetails;
  onUpdate: (updated: ProfileDetails) => void;
}

export default function LiveEditor({ profile, onUpdate }: LiveEditorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState<ProfileDetails>({ ...profile });
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    setFormData(profile);
  }, [profile]);

  // Sync state if prop updates
  const handleFieldChange = (key: keyof ProfileDetails, value: string) => {
    const updated = { ...formData, [key]: value };
    setFormData(updated);
    onUpdate(updated);
  };

  const handleSave = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const handleReset = () => {
    if (window.confirm("Are you sure you want to reset all fields to Giuseppe's original details?")) {
      setFormData({ ...DEFAULT_PROFILE });
      onUpdate({ ...DEFAULT_PROFILE });
    }
  };

  return (
    <>
      {/* Trigger floating button */}
      <button
        id="toggle-editor-btn"
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 bg-neutral-900/95 border border-neutral-800 hover:border-gold-400/50 text-neutral-300 hover:text-gold-400 p-3.5 rounded-full shadow-2xl backdrop-blur-md transition-all duration-300 group flex items-center gap-2 text-xs font-mono tracking-wider"
        title="Customize Digital Business Card"
      >
        <Settings className="w-5 h-5 animate-[spin_8s_linear_infinite] group-hover:text-gold-400" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-out whitespace-nowrap">
          Edit Card Details
        </span>
      </button>

      {/* Slide out drawer panel */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black z-50 backdrop-blur-xs"
            />

            {/* Sliding Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-full sm:w-[480px] bg-neutral-950 border-l border-neutral-800/80 shadow-2xl z-50 flex flex-col justify-between"
            >
              {/* Header */}
              <div className="p-6 border-b border-neutral-800/80 flex items-center justify-between bg-neutral-900/40">
                <div>
                  <h4 className="font-serif text-lg text-neutral-100 font-medium">Card Customizer</h4>
                  <p className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest mt-0.5">
                    Live updates in localStorage
                  </p>
                </div>
                <button
                  id="close-editor-btn"
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-neutral-900 text-neutral-400 hover:text-neutral-200 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Editable Fields (Scrollable area) */}
              <div className="flex-1 overflow-y-auto p-6 space-y-5 custom-scrollbar">
                
                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono text-neutral-400 uppercase tracking-wider mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleFieldChange("name", e.target.value)}
                      className="w-full bg-neutral-900 border border-neutral-800/80 rounded-lg px-3.5 py-2 text-sm text-neutral-200 focus:outline-none focus:border-gold-400/80"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-neutral-400 uppercase tracking-wider mb-1">
                      Professional Title
                    </label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => handleFieldChange("title", e.target.value)}
                      className="w-full bg-neutral-900 border border-neutral-800/80 rounded-lg px-3.5 py-2 text-sm text-neutral-200 focus:outline-none focus:border-gold-400/80"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono text-neutral-400 uppercase tracking-wider mb-1">
                      Location
                    </label>
                    <input
                      type="text"
                      value={formData.location}
                      onChange={(e) => handleFieldChange("location", e.target.value)}
                      className="w-full bg-neutral-900 border border-neutral-800/80 rounded-lg px-3.5 py-2 text-sm text-neutral-200 focus:outline-none focus:border-gold-400/80"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-neutral-400 uppercase tracking-wider mb-1">
                      Phone Number
                    </label>
                    <input
                      type="text"
                      value={formData.phone}
                      onChange={(e) => handleFieldChange("phone", e.target.value)}
                      className="w-full bg-neutral-900 border border-neutral-800/80 rounded-lg px-3.5 py-2 text-sm text-neutral-200 focus:outline-none focus:border-gold-400/80"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono text-neutral-400 uppercase tracking-wider mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleFieldChange("email", e.target.value)}
                      className="w-full bg-neutral-900 border border-neutral-800/80 rounded-lg px-3.5 py-2 text-sm text-neutral-200 focus:outline-none focus:border-gold-400/80"
                    />
                  </div>
                </div>

                <div className="pt-2 border-t border-neutral-800/60">
                  <label className="block text-[10px] font-mono text-neutral-400 uppercase tracking-wider mb-1">
                    Professional Biography
                  </label>
                  <textarea
                    rows={4}
                    value={formData.bio}
                    onChange={(e) => handleFieldChange("bio", e.target.value)}
                    className="w-full bg-neutral-900 border border-neutral-800/80 rounded-lg px-3.5 py-2 text-sm text-neutral-200 focus:outline-none focus:border-gold-400/80 resize-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-neutral-400 uppercase tracking-wider mb-1">
                    The Conductor Manifesto
                  </label>
                  <textarea
                    rows={5}
                    value={formData.conductorManifesto}
                    onChange={(e) => handleFieldChange("conductorManifesto", e.target.value)}
                    className="w-full bg-neutral-900 border border-neutral-800/80 rounded-lg px-3.5 py-2 text-sm text-neutral-200 focus:outline-none focus:border-gold-400/80 resize-none font-serif text-xs md:text-sm leading-relaxed"
                  />
                </div>

              </div>

              {/* Action Footer */}
              <div className="p-6 border-t border-neutral-800/80 bg-neutral-900/20 flex gap-3">
                <button
                  id="reset-editor-btn"
                  onClick={handleReset}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-neutral-200 font-mono text-xs uppercase py-3 px-4 rounded-xl border border-neutral-800 hover:border-neutral-700 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset Defaults
                </button>
                <button
                  id="save-editor-btn"
                  onClick={handleSave}
                  className={`flex-1 inline-flex items-center justify-center gap-2 font-mono text-xs uppercase py-3 px-4 rounded-xl transition-all ${
                    isSaved
                      ? "bg-emerald-500 text-neutral-950 font-semibold"
                      : "bg-gold-500 hover:bg-gold-600 text-neutral-950 font-medium"
                  }`}
                >
                  {isSaved ? (
                    <>
                      <Check className="w-4 h-4" />
                      Updated Live
                    </>
                  ) : (
                    <>
                      <Save className="w-3.5 h-3.5" />
                      Confirm Changes
                    </>
                  )}
                </button>
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
