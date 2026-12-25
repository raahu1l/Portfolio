
"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  FolderKanban,
  GraduationCap,
  Layers3,
  Menu,
  X,
  Wrench,
} from "lucide-react";
import { trackEvent } from "../lib/analytics";

const navLinks = [
  { label: "Home", href: "home", icon: Code2 },
  { label: "About", href: "about", icon: Layers3 },
  { label: "Education", href: "education", icon: GraduationCap },
  { label: "Skills", href: "skills", icon: Wrench },
  { label: "Projects", href: "projects", icon: FolderKanban },
  { label: "Open Source", href: "open-source", icon: Code2 },
  { label: "Contact", href: "contact", icon: ArrowUpRight },
];

const HEADER_OFFSET = 90;

function TerminalIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6"
      aria-hidden="true"
    >
      <path d="M4 5l7 7-7 7" />
      <path d="M13 19h7" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      className="h-[18px] w-[18px]"
      aria-label="GitHub"
    >
      <path d="M12 .297a12 12 0 0 0-3.79 23.385c.6.111.82-.261.82-.577v-2.234c-3.338.726-4.043-1.416-4.043-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.085 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.762-1.605-2.665-.304-5.467-1.333-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.536-1.524.117-3.176 0 0 1.008-.322 3.301 1.23a11.5 11.5 0 0 1 6.01 0c2.292-1.552 3.299-1.23 3.299-1.23.655 1.652.243 2.873.119 3.176.77.84 1.235 1.91 1.235 3.221 0 4.61-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.216.694.825.576A12.001 12.001 0 0 0 12 .297Z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-[18px] w-[18px]"
      aria-hidden="true"
    >
      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.94 18.47H4.96V9.03h2.98v9.44ZM6.45 7.74a1.73 1.73 0 1 1 0-3.46 1.73 1.73 0 0 1 0 3.46Zm12.03 10.73H15.5v-4.59c0-1.09-.02-2.49-1.52-2.49-1.53 0-1.76 1.19-1.76 2.41v4.67H9.25V9.03h2.86v1.29h.04c.4-.75 1.37-1.54 2.82-1.54 3.01 0 3.57 1.98 3.57 4.55v5.14h-.06Z" />
    </svg>
  );
}

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    let ticking = false;

    const update = () => {
      const y = window.scrollY;
      setScrolled(y > 12);

      if (
        window.innerHeight + y >=
        document.documentElement.scrollHeight - 4
      ) {
        setActiveSection("contact");
        ticking = false;
        return;
      }

      let current = "home";

      for (const item of navLinks) {
        const section = document.getElementById(item.href);
        if (!section) continue;

        const top =
          section.getBoundingClientRect().top + y;

        if (top <= y + HEADER_OFFSET + 35) {
          current = item.href;
        }
      }

      setActiveSection(current);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    };

    update();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const navigateTo = (id: string) => {
    setMenuOpen(false);

    if (id === "home") {
      window.scrollTo({
        top: 0,
        behavior: shouldReduceMotion ? "instant" : "smooth",
      });
      return;
    }

    const element = document.getElementById(id);
    if (!element) return;

    window.scrollTo({
      top: Math.max(
        0,
        element.getBoundingClientRect().top +
          window.scrollY -
          HEADER_OFFSET
      ),
      behavior: shouldReduceMotion ? "instant" : "smooth",
    });
  };

  return (
    <header className="sticky top-0 z-50 px-4 pt-3 sm:px-6">
      <motion.nav
        initial={false}
        animate={{
          borderColor: scrolled ? "#303744" : "#292e39",
        }}
        aria-label="Main navigation"
        className="relative mx-auto flex min-h-[55px] w-full max-w-[1480px] items-center justify-between gap-3 rounded-[16px] border bg-[#13161d]/95 px-3 shadow-[0_8px_30px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.025)] backdrop-blur-2xl sm:px-4"
      >
        {/* Terminal branding */}
        <button
          type="button"
          onClick={() => navigateTo("home")}
          aria-label="Go to homepage"
          className="group flex shrink-0 items-center gap-2 rounded-lg px-2 py-2 font-mono text-[12px] tracking-tight"
        >
          <span className="hidden text-[#55b9ed] sm:block">
            ~/dev/
          </span>

          <span className="font-semibold tracking-tight text-[#e3e8f1]">
            Rahul Walawalkar
          </span>

          <motion.span
            animate={
              shouldReduceMotion
                ? undefined
                : { opacity: [1, 1, 0, 0, 1] }
            }
            transition={{
              duration: 1.2,
              repeat: Infinity,
              ease: "linear",
            }}
            className="h-[13px] w-[6px] rounded-[1px] bg-[#39bdf5]"
          />
        </button>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-1 xl:flex">
          {navLinks.map((item) => {
            const Icon = item.icon;
            const active = activeSection === item.href;

            return (
              <motion.button
                key={item.href}
                type="button"
                onClick={() => navigateTo(item.href)}
                aria-current={active ? "location" : undefined}
                whileHover={
                  shouldReduceMotion ? undefined : { y: -1 }
                }
                whileTap={{ scale: 0.97 }}
                className={`relative flex items-center gap-2 overflow-hidden rounded-[10px] px-3 py-2.5 text-[12px] font-medium transition-colors duration-200 ${
                  active
                    ? "text-[#55c4fa]"
                    : "text-[#c0c5d0] hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-[10px] border border-[#2673a0]/45 bg-[#123047]/80 shadow-[inset_0_1px_0_rgba(115,203,255,0.08),0_0_16px_rgba(30,139,199,0.08)]"
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : {
                            type: "spring",
                            stiffness: 380,
                            damping: 32,
                          }
                    }
                  />
                )}

                <Icon
                  size={14}
                  strokeWidth={1.8}
                  className="relative z-10"
                />

                <span className="relative z-10 whitespace-nowrap">
                  {item.label}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Right-side actions */}
        <div className="hidden shrink-0 items-center gap-2 xl:flex">
          <motion.a
            href="https://github.com/raahu1l"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            onClick={() => trackEvent("github_clicked", { destination: "https://github.com/raahu1l" })}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.93 }}
            className="flex h-[35px] w-[35px] items-center justify-center rounded-full border border-[#292f3b] bg-[#1a1f29] text-[#cbd2df] transition-colors hover:border-[#438bc4] hover:text-[#55c4fa]"
          >
            <GithubIcon />
          </motion.a>

          <motion.a
            href="https://www.linkedin.com/in/rahul-walawalkar-ab9589385"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            onClick={() => trackEvent("linkedin_clicked", { destination: "https://www.linkedin.com/in/rahul-walawalkar-ab9589385" })}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.93 }}
            className="flex h-[35px] w-[35px] items-center justify-center rounded-full border border-[#292f3b] bg-[#1a1f29] text-[#cbd2df] transition-colors hover:border-[#438bc4] hover:text-[#55c4fa]"
          >
            <LinkedinIcon />
          </motion.a>

          <a
            href="/resume.pdf"
            onClick={() => trackEvent("resume_clicked", { destination: "/resume.pdf" })}
            className="ml-1 flex items-center gap-2 rounded-[10px] border border-[#4d9ce9]/40 bg-gradient-to-b from-[#328fe4] to-[#286ed2] px-4 py-[9px] text-[12px] font-semibold text-white shadow-[0_3px_12px_rgba(38,119,214,0.2),inset_0_1px_0_rgba(255,255,255,0.2)] transition-all hover:from-[#49a6f4] hover:to-[#337de2]"
          >
            Resume
            <ArrowUpRight size={13} />
          </a>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 xl:hidden">
          <a
            href="/resume.pdf"
            onClick={() => trackEvent("resume_clicked", { destination: "/resume.pdf" })}
            className="rounded-lg border border-[#4d9ce9]/40 bg-[#2879d8] px-3 py-2 text-xs font-semibold text-white"
          >
            Resume
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="flex h-[35px] w-[35px] items-center justify-center rounded-lg border border-[#292f3b] bg-[#1a1f29] text-[#cbd2df]"
          >
            {menuOpen ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mobile-navigation"
              initial={{ opacity: 0, y: -7, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -7, scale: 0.98 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.2,
              }}
              className="absolute left-0 right-0 top-[calc(100%+9px)] rounded-[14px] border border-[#303744] bg-[#151922] p-2.5 shadow-[0_16px_40px_rgba(0,0,0,0.4)] xl:hidden"
            >
              {navLinks.map((item) => {
                const Icon = item.icon;
                const active = activeSection === item.href;

                return (
                  <button
                    key={item.href}
                    type="button"
                    onClick={() => navigateTo(item.href)}
                    className={`flex w-full items-center gap-3 rounded-lg px-3.5 py-3 text-left text-[13px] transition-colors ${
                      active
                        ? "bg-[#123047]/80 text-[#55c4fa]"
                        : "text-[#c0c5d0] hover:bg-white/[0.04] hover:text-white"
                    }`}
                  >
                    <Icon size={15} />
                    {item.label}
                  </button>
                );
              })}

              <div className="mt-2 flex items-center gap-3 border-t border-[#303744] px-3 pt-3">
                <a
                  href="https://github.com/raahu1l"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  onClick={() => trackEvent("github_clicked", { destination: "https://github.com/raahu1l" })}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#292f3b] bg-[#1a1f29] text-[#cbd2df] hover:text-[#55c4fa]"
                >
                  <GithubIcon />
                </a>

                <a
                  href="https://www.linkedin.com/in/rahul-walawalkar-ab9589385"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  onClick={() => trackEvent("linkedin_clicked", { destination: "https://www.linkedin.com/in/rahul-walawalkar-ab9589385" })}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#292f3b] bg-[#1a1f29] text-[#cbd2df] hover:text-[#55c4fa]"
                >
                  <LinkedinIcon />
                </a>

                <button
                  type="button"
                  onClick={() => navigateTo("contact")}
                  className="ml-auto rounded-lg bg-[#2879d8] px-4 py-2.5 text-xs font-semibold text-white"
                >
                  Contact
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </header>
  );
}
