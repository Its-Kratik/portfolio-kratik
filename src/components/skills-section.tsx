"use client";

import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Cpu } from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import { Reveal, SectionHeading } from "@/components/motion-primitives";

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const visibleCategories =
    selectedCategory === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  const totalSkillsCount = SKILL_CATEGORIES.reduce(
    (sum, cat) => sum + cat.skills.length,
    0
  );

  return (
    <section
      id="skills"
      className="border-t border-zinc-200/70 py-16 dark:border-zinc-800/80 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Stack"
          title="Skills & Engineering Capabilities"
          description="Filter across Generative AI, Data Engineering, Cloud Infrastructure, and Backend Systems."
        />

        {/* Interactive Category Filter Pills */}
        <Reveal className="mb-8 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`rounded-xl border px-3.5 py-2 font-mono text-xs font-medium transition ${
              selectedCategory === "all"
                ? "border-cyan-500/50 bg-cyan-500/15 text-cyan-700 dark:border-cyan-400/50 dark:bg-cyan-400/15 dark:text-cyan-300"
                : "border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-[#121216] dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-200"
            }`}
          >
            All ({totalSkillsCount})
          </button>

          {SKILL_CATEGORIES.map((category) => {
            const active = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setSelectedCategory(category.id)}
                className={`rounded-xl border px-3.5 py-2 font-mono text-xs font-medium transition ${
                  active
                    ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-700 dark:border-emerald-400/50 dark:bg-emerald-400/15 dark:text-emerald-300"
                    : "border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-[#121216] dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-200"
                }`}
              >
                {category.shortName} ({category.skills.length})
              </button>
            );
          })}
        </Reveal>

        {/* Skills Grid */}
        <m.div
          layout
          className={`grid gap-5 ${
            visibleCategories.length === 1
              ? "grid-cols-1"
              : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category) => (
              <m.div
                key={category.id}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.22 }}
                className="glass-card card-hover-glow rounded-2xl p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-bold tracking-tight text-zinc-950 dark:text-zinc-100">
                    {category.name}
                  </h3>
                  <Cpu
                    className={`h-4 w-4 ${
                      category.accent === "cyan"
                        ? "text-cyan-500"
                        : "text-emerald-500"
                    }`}
                  />
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`rounded-lg border px-2.5 py-1 font-mono text-xs transition ${
                        category.accent === "cyan"
                          ? "border-zinc-200 bg-zinc-50 text-zinc-800 hover:border-cyan-500/40 dark:border-zinc-800 dark:bg-[#0B0B0E] dark:text-zinc-200 dark:hover:border-cyan-400/50"
                          : "border-zinc-200 bg-zinc-50 text-zinc-800 hover:border-emerald-500/40 dark:border-zinc-800 dark:bg-[#0B0B0E] dark:text-zinc-200 dark:hover:border-emerald-400/50"
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </m.div>
            ))}
          </AnimatePresence>
        </m.div>
      </div>
    </section>
  );
}
