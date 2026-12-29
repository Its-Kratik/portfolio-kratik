"use client";

import { Award, GraduationCap } from "lucide-react";
import { CERTIFICATIONS, EDUCATION } from "@/data/portfolio";
import { Reveal, SectionHeading } from "@/components/motion-primitives";

export function CredentialsSection() {
  return (
    <section
      id="credentials"
      className="border-t border-zinc-200/70 py-16 dark:border-zinc-800/80 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Credentials"
          title="Certifications & Education"
          description="Industry certifications in Data Engineering, Agentic AI, and Cloud Data Science alongside formal CS (Data Science) academics."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Certifications Column */}
          <Reveal>
            <div className="glass-card card-hover-glow h-full rounded-3xl p-6 sm:p-8">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                  <Award className="h-4 w-4" />
                </span>
                <h3 className="text-xl font-bold tracking-tight text-zinc-950 dark:text-zinc-100">
                  Certifications
                </h3>
              </div>

              <div className="mt-6 space-y-4">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.name}
                    className="rounded-2xl border border-zinc-200/80 bg-zinc-50/80 p-4 transition hover:border-cyan-500/40 dark:border-zinc-800/80 dark:bg-[#0B0B0E]/85 dark:hover:border-cyan-400/40"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center rounded-md border border-cyan-500/30 bg-cyan-500/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-cyan-700 dark:text-cyan-300">
                        {cert.issuer} · {cert.badgeCode}
                      </span>
                      <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                        {cert.period}
                      </span>
                    </div>
                    <p className="mt-2 text-sm font-semibold leading-snug text-zinc-900 dark:text-zinc-100">
                      {cert.name}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Education Column */}
          <Reveal delay={0.08}>
            <div className="glass-card card-hover-glow h-full rounded-3xl p-6 sm:p-8">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  <GraduationCap className="h-4 w-4" />
                </span>
                <h3 className="text-xl font-bold tracking-tight text-zinc-950 dark:text-zinc-100">
                  Education
                </h3>
              </div>

              <div className="mt-6 space-y-4">
                {EDUCATION.map((edu) => (
                  <div
                    key={edu.degree}
                    className="rounded-2xl border border-zinc-200/80 bg-zinc-50/80 p-5 transition hover:border-emerald-500/40 dark:border-zinc-800/80 dark:bg-[#0B0B0E]/85 dark:hover:border-emerald-400/40"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                        {edu.period}
                      </span>
                      <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                        {edu.score}
                      </span>
                    </div>

                    <h4 className="mt-2.5 text-base font-bold text-zinc-950 dark:text-zinc-100">
                      {edu.degree}
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {edu.institution}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
