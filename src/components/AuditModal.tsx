"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, CheckCircle2, X } from "lucide-react";
import { LightbulbMarkGradient } from "./BrandMarks";

interface AuditModalProps {
  isOpen: boolean;
  initialInterest?: string;
  onClose: () => void;
}

export function AuditModal({
  isOpen,
  initialInterest,
  onClose,
}: AuditModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [focus, setFocus] = useState(
    initialInterest || "Full Growth Audit (SEO + Social + Ads)"
  );
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialInterest) {
      setFocus(initialInterest);
    } else {
      setFocus("Full Growth Audit (SEO + Social + Ads)");
    }
  }, [initialInterest, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setName("");
    setEmail("");
    setWebsite("");
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="audit-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleResetAndClose}
            className="absolute inset-0 bg-[#120324]/75 backdrop-blur-md"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25 }}
            className="relative z-10 w-full max-w-lg rounded-[1.75rem] bg-white text-[#1B0536] p-6 sm:p-8 shadow-[0_32px_90px_rgba(18,3,36,0.5)] border border-[#503EDF]/15"
          >
            <button
              type="button"
              onClick={handleResetAndClose}
              aria-label="Close modal"
              className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full bg-[#FAF8FF] hover:bg-[#1B0536]/10 text-[#1B0536] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {submitted ? (
              <div className="py-6 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl adsolve-gradient-bar text-white shadow-lg">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3
                  id="audit-modal-title"
                  className="font-display font-bold text-2xl sm:text-3xl text-[#1B0536] mb-2"
                >
                  Your audit request is in!
                </h3>
                <p className="text-sm sm:text-base text-[#1B0536]/72 max-w-sm mx-auto mb-7">
                  Thanks, <span className="font-semibold text-[#1B0536]">{name || "friend"}</span>.
                  An AdSolve Media strategist will review your brand and send
                  your personalized teardown within 1 business day.
                </p>
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="inline-flex items-center justify-center rounded-full bg-[#1B0536] px-6 py-3 text-sm font-display font-semibold text-white hover:bg-[#503EDF] transition-colors cursor-pointer"
                >
                  Back to Website
                </button>
              </div>
            ) : (
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FAF8FF] border border-[#503EDF]/15">
                    <LightbulbMarkGradient className="w-6 h-7" />
                  </div>
                  <div>
                    <p className="text-[0.6875rem] font-display font-semibold uppercase tracking-[0.15em] text-[#503EDF]">
                      Free Strategy Teardown
                    </p>
                    <h3
                      id="audit-modal-title"
                      className="font-display font-bold text-xl sm:text-2xl text-[#1B0536]"
                    >
                      Book Your Marketing Audit
                    </h3>
                  </div>
                </div>

                <p className="text-sm text-[#1B0536]/70 mb-6">
                  Tell us where you want to grow—we&apos;ll send back a custom
                  video audit with 3 high-impact quick wins.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="audit-name"
                      className="block text-xs font-display font-semibold uppercase tracking-wider text-[#1B0536]/70 mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="audit-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jordan Mercer"
                      className="w-full rounded-xl border border-[#1B0536]/15 bg-[#FAF8FF] px-4 py-3 text-sm text-[#1B0536] placeholder:text-[#1B0536]/40 focus:border-[#503EDF] focus:outline-none focus:ring-2 focus:ring-[#503EDF]/20"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="audit-email"
                        className="block text-xs font-display font-semibold uppercase tracking-wider text-[#1B0536]/70 mb-1.5"
                      >
                        Work Email
                      </label>
                      <input
                        id="audit-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="jordan@brand.ca"
                        className="w-full rounded-xl border border-[#1B0536]/15 bg-[#FAF8FF] px-4 py-3 text-sm text-[#1B0536] placeholder:text-[#1B0536]/40 focus:border-[#503EDF] focus:outline-none focus:ring-2 focus:ring-[#503EDF]/20"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="audit-website"
                        className="block text-xs font-display font-semibold uppercase tracking-wider text-[#1B0536]/70 mb-1.5"
                      >
                        Website or Instagram
                      </label>
                      <input
                        id="audit-website"
                        type="text"
                        required
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                        placeholder="yourbrand.ca"
                        className="w-full rounded-xl border border-[#1B0536]/15 bg-[#FAF8FF] px-4 py-3 text-sm text-[#1B0536] placeholder:text-[#1B0536]/40 focus:border-[#503EDF] focus:outline-none focus:ring-2 focus:ring-[#503EDF]/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="audit-focus"
                      className="block text-xs font-display font-semibold uppercase tracking-wider text-[#1B0536]/70 mb-1.5"
                    >
                      Primary Growth Focus
                    </label>
                    <input
                      id="audit-focus"
                      type="text"
                      value={focus}
                      onChange={(e) => setFocus(e.target.value)}
                      className="w-full rounded-xl border border-[#1B0536]/15 bg-[#FAF8FF] px-4 py-3 text-sm text-[#1B0536] focus:border-[#503EDF] focus:outline-none focus:ring-2 focus:ring-[#503EDF]/20"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-2 group inline-flex items-center justify-center gap-2.5 rounded-full adsolve-gradient-bar px-6 py-3.5 text-sm sm:text-base font-display font-semibold text-white shadow-[0_14px_30px_rgba(80,62,223,0.3)] hover:opacity-95 transition-opacity cursor-pointer"
                  >
                    <span>Send My Free Audit</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
