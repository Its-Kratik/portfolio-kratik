"use client";

import { ExternalLink, Layers, ShieldAlert, Sparkles } from "lucide-react";
import { GitHubIcon } from "@/components/social-icons";
import { PROJECTS } from "@/data/portfolio";
import { Reveal, SectionHeading } from "@/components/motion-primitives";

export function ProjectsSection() {
  const featured = PROJECTS.find((p) => p.featured);
  const secondary = PROJECTS.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Work"
          title="Production AI Agents & Data Pipelines"
          description="Systems engineered for deterministic safety guardrails, reproducible evaluation benchmarks, and schema-enforced throughput."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Flagship Full-Width Bento Card */}
          {featured ? (
            <Reveal className="lg:col-span-2">
              <article className="glass-card card-hover-glow relative overflow-hidden rounded-3xl p-6 sm:p-8">
                {/* Ambient highlight gradient */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gradient-to-br from-cyan-500/20 via-emerald-500/15 to-transparent blur-3xl"
                />

                <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
                  <div className="max-w-3xl">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/35 bg-cyan-500/10 px-3 py-1 font-mono text-xs font-medium text-cyan-700 dark:border-cyan-400/35 dark:text-cyan-300">
                        <Sparkles className="h-3.5 w-3.5" />
                        Flagship Project · {featured.year}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-medium text-emerald-700 dark:text-emerald-300">
                        <ShieldAlert className="h-3.5 w-3.5" />
                        96% (24/25) Eval Pass Rate
                      </span>
                    </div>

                    <h3 className="mt-4 text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-3xl">
                      {featured.title}
                    </h3>
                  </div>

                  {/* External Action Links */}
                  {featured.links ? (
                    <div className="flex shrink-0 flex-wrap items-center gap-3">
                      {featured.links.live ? (
                        <a
                          href={featured.links.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-zinc-800 dark:bg-gradient-to-r dark:from-cyan-400 dark:to-emerald-400 dark:text-zinc-950 dark:hover:opacity-95"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      ) : null}
                      {featured.links.github ? (
                        <a
                          href={featured.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-900 transition hover:border-cyan-500/50 hover:text-cyan-700 dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-100 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300"
                        >
                          <GitHubIcon className="h-4 w-4" />
                          <span>GitHub</span>
                        </a>
                      ) : null}
                    </div>
                  ) : null}
                </div>

                {/* Architecture Snapshot Mini-Metrics */}
                {featured.metrics ? (
                  <div className="relative mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {featured.metrics.map((item) => (
                      <div
                        key={item.label}
                        className="rounded-xl border border-zinc-200/80 bg-zinc-50/80 px-3.5 py-2.5 dark:border-zinc-800/90 dark:bg-[#0B0B0E]/90"
                      >
                        <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                          {item.label}
                        </p>
                        <p className="mt-1 font-mono text-sm font-semibold text-zinc-950 dark:text-cyan-300">
                          {item.value}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : null}

                {/* Highlights */}
                <ul className="relative mt-6 space-y-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300 sm:text-[15px]">
                  {featured.highlights.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Stack Tags */}
                <div className="relative mt-6 flex flex-wrap gap-2 border-t border-zinc-200/70 pt-5 dark:border-zinc-800/80">
                  {featured.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-zinc-200 bg-white/90 px-2.5 py-1 font-mono text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ) : null}

          {/* Secondary Bento Cards */}
          {secondary.map((project, idx) => (
            <Reveal key={project.id} delay={0.06 * (idx + 1)}>
              <article className="glass-card card-hover-glow flex h-full flex-col justify-between rounded-3xl p-6 sm:p-7">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-xs text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                      <Layers className="h-3.5 w-3.5 text-emerald-500" />
                      {project.year}
                    </span>
                    {project.metrics?.[0] ? (
                      <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-xs font-medium text-emerald-700 dark:text-emerald-300">
                        {project.metrics[0].label}: {project.metrics[0].value}
                      </span>
                    ) : null}
                  </div>

                  <h3 className="mt-4 text-xl font-bold tracking-tight text-zinc-950 dark:text-zinc-100">
                    {project.title}
                  </h3>

                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                    {project.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-zinc-200/70 pt-4 dark:border-zinc-800/80">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-zinc-200 bg-white/90 px-2.5 py-1 font-mono text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
