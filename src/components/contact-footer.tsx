"use client";

import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import {
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/social-icons";
import { PROFILE } from "@/data/portfolio";
import { Reveal } from "@/components/motion-primitives";

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <>
      <section
        id="contact"
        className="border-t border-zinc-200/70 py-16 dark:border-zinc-800/80 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="glass-card card-hover-glow relative overflow-hidden rounded-3xl p-8 sm:p-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-gradient-to-tr from-emerald-500/20 via-cyan-500/15 to-transparent blur-3xl"
              />

              <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
                <div className="max-w-xl">
                  <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-700 dark:text-emerald-300">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    {PROFILE.availability}
                  </div>
                  <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl">
                    Let&apos;s build reliable AI &amp; data systems together.
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                    Open to full-time AI Engineer and Data Engineer roles. Reach
                    out directly by email, phone, or connect on LinkedIn and GitHub.
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-4 font-mono text-xs text-zinc-600 dark:text-zinc-400">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-cyan-500" />
                      {PROFILE.location}
                    </span>
                    <a
                      href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                      className="inline-flex items-center gap-1.5 transition hover:text-zinc-950 dark:hover:text-zinc-100"
                    >
                      <Phone className="h-3.5 w-3.5 text-emerald-500" />
                      {PROFILE.phone}
                    </a>
                  </div>
                </div>

                <div className="flex flex-col gap-3 sm:min-w-[300px]">
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex items-center justify-between gap-3 rounded-xl border border-zinc-300 bg-white px-4 py-3.5 font-mono text-sm font-medium text-zinc-900 transition hover:border-cyan-500/60 dark:border-zinc-800 dark:bg-[#0B0B0E] dark:text-zinc-100 dark:hover:border-cyan-400/60"
                  >
                    <span className="truncate">{PROFILE.email}</span>
                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-xs dark:border-zinc-800 dark:bg-zinc-900">
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-500" />
                          <span className="text-emerald-600 dark:text-emerald-400">
                            Copied
                          </span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-cyan-500" />
                          <span>Copy Email</span>
                        </>
                      )}
                    </span>
                  </button>

                  <div className="grid grid-cols-3 gap-2.5">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-950 px-3 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800 dark:bg-gradient-to-r dark:from-cyan-400 dark:to-emerald-400 dark:text-zinc-950 dark:hover:opacity-95"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Email</span>
                    </a>
                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-300 bg-white px-3 py-3 text-sm font-semibold text-zinc-800 transition hover:border-cyan-500/50 hover:text-cyan-700 dark:border-zinc-800 dark:bg-[#0B0B0E] dark:text-zinc-200 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300"
                    >
                      <LinkedInIcon className="h-4 w-4" />
                      <span>LinkedIn</span>
                    </a>
                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-300 bg-white px-3 py-3 text-sm font-semibold text-zinc-800 transition hover:border-cyan-500/50 hover:text-cyan-700 dark:border-zinc-800 dark:bg-[#0B0B0E] dark:text-zinc-200 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300"
                    >
                      <GitHubIcon className="h-4 w-4" />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-zinc-200/70 py-8 dark:border-zinc-800/80">
        <div className="mx-auto max-w-6xl px-4 text-center font-mono text-xs text-zinc-500 dark:text-zinc-400 sm:px-6 lg:px-8">
          © 2026 Kratik Jain · Built with Next.js &amp; Tailwind CSS · Jaipur, Rajasthan, India
        </div>
      </footer>

      {/* Toast Feedback for Copy Email */}
      <AnimatePresence>
        {copied ? (
          <m.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-xl border border-emerald-500/40 bg-white/95 px-4 py-3 font-mono text-xs font-medium text-zinc-900 shadow-lg backdrop-blur-md dark:bg-[#121216]/95 dark:text-zinc-100"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500">
              <Check className="h-3.5 w-3.5" />
            </span>
            <span>Copied {PROFILE.email} to clipboard</span>
          </m.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
