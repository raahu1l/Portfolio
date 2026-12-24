
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";

function TerminalIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-8 w-8"
      aria-hidden="true"
    >
      <path d="M4 5l7 7-7 7" />
      <path d="M13 19h7" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.7 1.15 1.7 1.15.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.7-1.49-2.47-.28-5.07-1.24-5.07-5.5 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.56 0c2.11-1.45 3.04-1.15 3.04-1.15.61 1.54.23 2.68.12 2.96.71.78 1.14 1.78 1.14 3 0 4.27-2.6 5.21-5.08 5.49.4.35.75 1.02.75 2.06V22c0 .29.2.63.77.52A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.94 18.47H4.96V9.03h2.98v9.44ZM6.45 7.74a1.73 1.73 0 1 1 0-3.46 1.73 1.73 0 0 1 0 3.46Zm12.03 10.73H15.5v-4.59c0-1.09-.02-2.49-1.52-2.49-1.53 0-1.76 1.19-1.76 2.41v4.67H9.25V9.03h2.86v1.29h.04c.4-.75 1.37-1.54 2.82-1.54 3.01 0 3.57 1.98 3.57 4.55v5.14h-.06Z" />
    </svg>
  );
}

const navLinks = [
  { label: "Home", href: "home" },
  { label: "About", href: "about" },
  { label: "Projects", href: "projects" },
  { label: "Open Source", href: "open-source" },
  { label: "Skills", href: "skills" },
  { label: "Education", href: "education" },
  { label: "Writing", href: "writing" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavigation = (id: string) => {
    setMenuOpen(false);

    if (id === "home") {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
      return;
    }

    const section = document.getElementById(id);

    if (!section) {
      console.warn(`Navigation target #${id} was not found.`);
      return;
    }

    const headerOffset = 90;
    const top =
      section.getBoundingClientRect().top +
      window.scrollY -
      headerOffset;

    window.scrollTo({
      top: Math.max(0, top),
      behavior: "smooth",
    });
  };

  return (
    <header className="sticky top-0 z-50 pt-3">
      <nav className="container-main panel relative flex min-h-[62px] items-center justify-between px-4 backdrop-blur-xl sm:px-6">

        {/* Logo */}
        <button
          type="button"
          onClick={() => handleNavigation("home")}
          className="flex shrink-0 items-center gap-2.5 text-sm font-bold tracking-tight sm:text-lg"
        >
          <span className="text-[var(--accent)]">
            <TerminalIcon />
          </span>
          Rahul Walawalkar
        </button>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-4 lg:flex xl:gap-5">
          {navLinks.map((item) => (
            <button
              key={item.href}
              type="button"
              onClick={() => handleNavigation(item.href)}
              className="relative whitespace-nowrap text-[13px] text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Socials and Resume */}
        <div className="hidden items-center gap-3 lg:flex xl:gap-4">
          <a
            href="https://github.com/raahu1l"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="transition-colors hover:text-[var(--accent)]"
          >
            <GitHubIcon />
          </a>

          <a
            href="YOUR_LINKEDIN_URL"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="transition-colors hover:text-[var(--accent)]"
          >
            <LinkedInIcon />
          </a>

          <a
            href="/resume.pdf"
            className="flex items-center gap-2 rounded-lg border border-[var(--accent)] px-3.5 py-2 text-sm font-semibold text-[var(--accent)] transition-colors hover:bg-[var(--accent)] hover:text-black"
          >
            Resume <ArrowUpRight size={15} />
          </a>
        </div>

        {/* Mobile and tablet controls */}
        <div className="flex items-center gap-3 lg:hidden">
          <a
            href="/resume.pdf"
            className="rounded-lg border border-[var(--accent)] px-3 py-2 text-xs font-semibold text-[var(--accent)]"
          >
            Resume
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text)]"
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>

        {/* Mobile and tablet dropdown */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mobile-navigation"
              initial={{ opacity: 0, height: 0, y: -8 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={{ opacity: 0, height: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="absolute left-0 right-0 top-[calc(100%+10px)] overflow-hidden rounded-xl border border-[var(--border)] bg-[#191a17] shadow-2xl lg:hidden"
            >
              <div className="flex flex-col p-3">
                {navLinks.map((item) => (
                  <button
                    key={item.href}
                    type="button"
                    onClick={() => handleNavigation(item.href)}
                    className="rounded-lg px-4 py-3 text-left text-sm text-[var(--muted)] transition-colors hover:bg-white/5 hover:text-[var(--accent)]"
                  >
                    {item.label}
                  </button>
                ))}

                <div className="mt-2 flex items-center gap-5 border-t border-[var(--border)] px-4 pt-4">
                  <a
                    href="https://github.com/raahu1l"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                  >
                    <GitHubIcon />
                  </a>

                  <a
                    href="YOUR_LINKEDIN_URL"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                  >
                    <LinkedInIcon />
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
