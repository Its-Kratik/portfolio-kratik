"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { AnimatePresence, m } from "framer-motion";
import { FileDown, Menu, Moon, Sun, Terminal, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const emptySubscribe = () => () => {};

function useIsMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

const NAV_LINKS = [
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "credentials", label: "Credentials" },
  { id: "contact", label: "Contact" },
] as const;

export function Navbar() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useIsMounted();
  const [activeSection, setActiveSection] = useState<string>("projects");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.3, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const isDark = resolvedTheme === "dark";

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/75 bg-white/75 backdrop-blur-xl dark:border-zinc-800/80 dark:bg-[#08080A]/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-zinc-950 dark:text-zinc-100"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-100/90 text-cyan-600 transition-colors group-hover:border-cyan-500/50 dark:border-zinc-800 dark:bg-[#121216] dark:text-cyan-400">
            <Terminal className="h-4 w-4" />
          </span>
          <span className="flex items-center gap-1.5">
            <span>{PROFILE.name}</span>
            <span className="hidden font-mono text-xs font-normal text-zinc-500 dark:text-zinc-400 sm:inline">
              /ai-data
            </span>
          </span>
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setActiveSection(link.id)}
                className={`relative rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "text-zinc-950 dark:text-zinc-50"
                    : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
                }`}
              >
                {isActive ? (
                  <m.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-lg border border-cyan-500/30 bg-cyan-500/10 dark:border-cyan-400/25 dark:bg-cyan-400/10"
                  />
                ) : null}
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={PROFILE.resumePath}
            download="Kratik_Jain_Resume.pdf"
            className="hidden items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 font-mono text-xs font-medium text-zinc-800 transition hover:border-cyan-500/50 hover:text-cyan-700 dark:border-zinc-800 dark:bg-[#121216] dark:text-zinc-200 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300 sm:inline-flex"
          >
            <FileDown className="h-3.5 w-3.5 text-emerald-500" />
            Resume
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              mounted
                ? isDark
                  ? "Switch to light mode"
                  : "Switch to dark mode"
                : "Toggle color theme"
            }
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition hover:border-cyan-500/50 hover:text-zinc-950 dark:border-zinc-800 dark:bg-[#121216] dark:text-zinc-300 dark:hover:border-cyan-400/50 dark:hover:text-zinc-100"
          >
            {mounted ? (
              isDark ? (
                <Sun className="h-4 w-4 text-cyan-400" />
              ) : (
                <Moon className="h-4 w-4 text-zinc-700" />
              )
            ) : (
              <span className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition hover:border-cyan-500/50 dark:border-zinc-800 dark:bg-[#121216] dark:text-zinc-300 md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <m.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-zinc-200/80 bg-white/95 backdrop-blur-xl dark:border-zinc-800/80 dark:bg-[#08080A]/95 md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={() => {
                      setActiveSection(link.id);
                      setMobileOpen(false);
                    }}
                    className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                      isActive
                        ? "border border-cyan-500/30 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300"
                        : "text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-900"
                    }`}
                  >
                    <span>{link.label}</span>
                    <span className="font-mono text-xs text-zinc-400">
                      #{link.id}
                    </span>
                  </a>
                );
              })}
              <a
                href={PROFILE.resumePath}
                download="Kratik_Jain_Resume.pdf"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2.5 font-mono text-xs font-medium text-emerald-700 dark:text-emerald-300"
              >
                <FileDown className="h-4 w-4" />
                Download Resume (PDF)
              </a>
            </div>
          </m.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
