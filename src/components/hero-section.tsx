"use client";

import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import {
  ArrowDownRight,
  Check,
  Copy,
  FileDown,
  Mail,
  MapPin,
  ShieldCheck,
  Sparkles,
  TerminalSquare,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/social-icons";
import { IMPACT_METRICS, PROFILE } from "@/data/portfolio";

type TerminalTab = "status" | "mcp" | "etl";

const TERMINAL_VIEWS: Record<
  TerminalTab,
  {
    label: string;
    command: string;
    lines: { key: string; value: string; accent?: "cyan" | "emerald" }[];
  }
> = {
  status: {
    label: "system.status",
    command: "$ kratik-node --inspect profile",
    lines: [
      { key: "engineer", value: "Kratik Jain", accent: "cyan" },
      { key: "location", value: "Jaipur, Rajasthan, India" },
      { key: "focus", value: "AI Agents · MCP · Medallion ETL · AWS", accent: "emerald" },
      { key: "eval_benchmark", value: "96% (24/25) Twiggy Genie suite", accent: "cyan" },
      { key: "etl_validation", value: "60+ metrics · 0 SQL mismatches", accent: "emerald" },
    ],
  },
  mcp: {
    label: "mcp.server",
    command: "$ curl -s /mcp/capabilities | jq",
    lines: [
      { key: "transport", value: "Streamable HTTP (/mcp) + SSE", accent: "cyan" },
      { key: "auth", value: "Per-user Bearer token" },
      { key: "tools_exposed", value: "8 commerce + guardrails tools", accent: "emerald" },
      { key: "agent_runtime", value: "Amazon Bedrock tool-calling" },
      { key: "safety", value: "Allergen block · > ₹2,000 confirm", accent: "cyan" },
    ],
  },
  etl: {
    label: "medallion.etl",
    command: "$ python -m pipelines.gold --verify",
    lines: [
      { key: "architecture", value: "Bronze -> Silver -> Gold", accent: "emerald" },
      { key: "sources", value: "PostgreSQL + REST APIs + CSVs" },
      { key: "cache_format", value: "Parquet Gold-layer batches", accent: "cyan" },
      { key: "pre_flight", value: "Schema + type gate enabled" },
      { key: "idempotency", value: "0 duplicates · 0 mismatches", accent: "emerald" },
    ],
  },
};

export function HeroSection() {
  const [activeTab, setActiveTab] = useState<TerminalTab>("status");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const activeView = TERMINAL_VIEWS[activeTab];

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-zinc-200/70 pb-16 pt-12 dark:border-zinc-800/80 sm:pb-24 sm:pt-16"
    >
      {/* Ambient Obsidian + Cyan/Emerald glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-cyan-500/15 via-emerald-500/10 to-transparent blur-3xl dark:from-cyan-500/20 dark:via-emerald-500/15"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Hero Column */}
          <m.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white/90 px-3 py-1 font-mono text-xs text-zinc-700 shadow-xs dark:border-zinc-800 dark:bg-[#121216] dark:text-zinc-300">
                <MapPin className="h-3.5 w-3.5 text-cyan-500" />
                {PROFILE.location}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-700 dark:text-emerald-300">
                <ShieldCheck className="h-3.5 w-3.5" />
                Guardrailed AI &amp; Data Systems
              </span>
            </div>

            <h1 className="mt-6 text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
              {PROFILE.name}
              <span className="mt-2 block bg-gradient-to-r from-cyan-600 via-teal-500 to-emerald-500 bg-clip-text text-2xl font-semibold text-transparent dark:from-cyan-400 dark:via-teal-300 dark:to-emerald-400 sm:text-3xl">
                {PROFILE.roleTitle}
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base font-medium leading-relaxed text-zinc-800 dark:text-zinc-200 sm:text-lg">
              {PROFILE.headline}
            </p>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
              {PROFILE.bio}
            </p>

            {/* Primary CTAs & Social Icon Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-zinc-800 dark:bg-gradient-to-r dark:from-cyan-400 dark:to-emerald-400 dark:text-zinc-950 dark:hover:opacity-95"
              >
                <span>View Featured Work</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href={PROFILE.resumePath}
                download="Kratik_Jain_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white px-5 py-3 text-sm font-semibold text-zinc-900 transition hover:border-cyan-500/60 hover:text-cyan-700 dark:border-zinc-800 dark:bg-[#121216] dark:text-zinc-100 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300"
              >
                <FileDown className="h-4 w-4 text-emerald-500" />
                <span>Download Resume</span>
              </a>

              <div className="flex items-center gap-2 sm:ml-1">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Kratik Jain GitHub Profile"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-700 transition hover:border-cyan-500/50 hover:text-cyan-600 dark:border-zinc-800 dark:bg-[#121216] dark:text-zinc-300 dark:hover:border-cyan-400/50 dark:hover:text-cyan-400"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Kratik Jain LinkedIn Profile"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-700 transition hover:border-cyan-500/50 hover:text-cyan-600 dark:border-zinc-800 dark:bg-[#121216] dark:text-zinc-300 dark:hover:border-cyan-400/50 dark:hover:text-cyan-400"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Email Kratik Jain"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-700 transition hover:border-emerald-500/50 hover:text-emerald-600 dark:border-zinc-800 dark:bg-[#121216] dark:text-zinc-300 dark:hover:border-emerald-400/50 dark:hover:text-emerald-400"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>
          </m.div>

          {/* Right Hero Column: Interactive Live System Status / Terminal Card */}
          <m.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="glass-card card-hover-glow relative overflow-hidden rounded-2xl shadow-xl">
              {/* Subtle top cyan-emerald hairline */}
              <div className="h-px w-full bg-gradient-to-r from-transparent via-cyan-400/70 to-emerald-400/70" />

              {/* Terminal Top Bar */}
              <div className="flex items-center justify-between border-b border-zinc-200/80 px-4 py-3 dark:border-zinc-800/80">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                  <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                    <TerminalSquare className="h-3.5 w-3.5 text-cyan-500" />
                    live-system-status
                  </span>
                </div>

                {/* Pulsing Emerald Availability Indicator */}
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  <span className="font-mono text-[10px] font-medium text-emerald-700 dark:text-emerald-300">
                    {PROFILE.availability}
                  </span>
                </div>
              </div>

              {/* Core Focus Banner */}
              <div className="border-b border-zinc-200/70 bg-zinc-50/70 px-4 py-2.5 dark:border-zinc-800/70 dark:bg-zinc-900/50">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                    <Sparkles className="h-3.5 w-3.5 text-cyan-500" />
                    CORE FOCUS
                  </span>
                  <span className="font-mono text-xs font-medium text-zinc-900 dark:text-cyan-300">
                    {PROFILE.coreFocus}
                  </span>
                </div>
              </div>

              {/* Interactive Terminal Tabs */}
              <div className="flex gap-1.5 border-b border-zinc-200/70 px-4 py-2.5 dark:border-zinc-800/70">
                {(Object.keys(TERMINAL_VIEWS) as TerminalTab[]).map((tabKey) => {
                  const selected = activeTab === tabKey;
                  return (
                    <button
                      key={tabKey}
                      type="button"
                      onClick={() => setActiveTab(tabKey)}
                      className={`rounded-md px-2.5 py-1 font-mono text-[11px] transition ${
                        selected
                          ? "border border-cyan-500/40 bg-cyan-500/15 font-semibold text-cyan-700 dark:border-cyan-400/40 dark:bg-cyan-400/15 dark:text-cyan-300"
                          : "border border-transparent text-zinc-500 hover:bg-zinc-100 hover:text-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-800/70 dark:hover:text-zinc-200"
                      }`}
                    >
                      {TERMINAL_VIEWS[tabKey].label}
                    </button>
                  );
                })}
              </div>

              {/* Terminal Body */}
              <div className="p-4 font-mono text-xs">
                <AnimatePresence mode="wait">
                  <m.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-2.5"
                  >
                    <p className="text-zinc-500 dark:text-zinc-400">
                      <span className="text-emerald-500">❯</span>{" "}
                      {activeView.command.replace("$ ", "")}
                    </p>
                    <div className="space-y-2 rounded-xl border border-zinc-200/80 bg-zinc-50/90 p-3 dark:border-zinc-800/80 dark:bg-[#0B0B0E]">
                      {activeView.lines.map((line) => (
                        <div
                          key={line.key}
                          className="flex flex-col gap-0.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3"
                        >
                          <span className="text-zinc-500 dark:text-zinc-500">
                            {line.key}:
                          </span>
                          <span
                            className={`text-right font-medium ${
                              line.accent === "cyan"
                                ? "text-cyan-700 dark:text-cyan-300"
                                : line.accent === "emerald"
                                  ? "text-emerald-700 dark:text-emerald-300"
                                  : "text-zinc-800 dark:text-zinc-200"
                            }`}
                          >
                            {line.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </m.div>
                </AnimatePresence>

                {/* Terminal Interactive Footer */}
                <div className="mt-3 flex items-center justify-between border-t border-zinc-200/70 pt-3 text-[11px] dark:border-zinc-800/70">
                  <span className="text-zinc-500 dark:text-zinc-400">
                    endpoint:{" "}
                    <span className="text-zinc-800 dark:text-zinc-200">
                      {PROFILE.email}
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1 rounded-md border border-zinc-200 bg-white px-2 py-1 text-[11px] text-zinc-700 transition hover:border-cyan-500/50 hover:text-cyan-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-500" />
                        <span className="text-emerald-600 dark:text-emerald-400">
                          Copied
                        </span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </m.div>
        </div>

        {/* Key Impact Metrics Strip */}
        <m.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {IMPACT_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="glass-card card-hover-glow rounded-2xl p-5"
            >
              <p className="font-mono text-2xl font-bold tracking-tight text-zinc-950 dark:text-cyan-300 sm:text-[1.65rem]">
                {metric.value}
              </p>
              <p className="mt-1.5 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                {metric.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                {metric.detail}
              </p>
            </div>
          ))}
        </m.div>
      </div>
    </section>
  );
}
