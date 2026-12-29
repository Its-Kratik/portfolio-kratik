"use client";

import { Briefcase, Calendar, MapPin } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolio";
import { Reveal, SectionHeading } from "@/components/motion-primitives";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-t border-zinc-200/70 py-16 dark:border-zinc-800/80 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Engineering Experience"
          description="Hands-on delivery across Medallion ETL architectures, automated data quality gates, SQL behavioral analytics, and computer vision ML pipelines."
        />

        <div className="relative pl-6 sm:pl-8">
          {/* Vertical Timeline Spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2 top-2 w-px bg-gradient-to-b from-cyan-400 via-emerald-500/60 to-zinc-200 dark:to-zinc-800 sm:left-3"
          />

          <div className="space-y-8">
            {EXPERIENCES.map((exp, index) => (
              <Reveal key={exp.id} delay={index * 0.08} className="relative">
                {/* Timeline Node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[22px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 border-cyan-400 bg-[var(--bg-page)] shadow-[0_0_12px_rgba(34,211,238,0.5)] sm:-left-[26px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </span>

                <article className="glass-card card-hover-glow rounded-3xl p-6 sm:p-8">
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div>
                      <div className="inline-flex items-center gap-2 font-mono text-xs font-medium text-cyan-700 dark:text-cyan-400">
                        <Briefcase className="h-3.5 w-3.5" />
                        <span>{exp.company}</span>
                      </div>
                      <h3 className="mt-1.5 text-xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-2xl">
                        {exp.role}
                      </h3>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-zinc-600 dark:text-zinc-400">
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1 dark:border-zinc-800 dark:bg-zinc-900">
                        <Calendar className="h-3.5 w-3.5 text-emerald-500" />
                        {exp.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1 dark:border-zinc-800 dark:bg-zinc-900">
                        <MapPin className="h-3.5 w-3.5 text-cyan-500" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300 sm:text-[15px]">
                    {exp.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-zinc-200/70 pt-4 dark:border-zinc-800/80">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-zinc-200 bg-white/90 px-2.5 py-1 font-mono text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
