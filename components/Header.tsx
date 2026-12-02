"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/content";

const links = [
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {}
  };

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/70 bg-slate-50/80 backdrop-blur dark:border-white/10 dark:bg-[#0b1020]/80">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3 sm:px-8">
        <a href="#top" className="font-mono text-sm font-medium text-slate-900 dark:text-white">
          <span className="text-emerald-600 dark:text-emerald-400">$</span> {profile.name.toLowerCase().replace(" ", "-")}
        </a>
        <nav className="flex items-center gap-4 sm:gap-6">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="hidden text-sm text-slate-600 transition-colors hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400 sm:inline"
            >
              {l.label}
            </a>
          ))}
          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className="rounded-md border border-slate-300 px-2.5 py-1 font-mono text-xs text-slate-600 transition-colors hover:border-emerald-500 hover:text-emerald-600 dark:border-white/15 dark:text-slate-400 dark:hover:text-emerald-400"
          >
            {dark ? "light" : "dark"}
          </button>
        </nav>
      </div>
    </header>
  );
}
