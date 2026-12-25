
"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Copy, Check, Mail } from "lucide-react";
import { trackEvent, useSectionViewed } from "../lib/analytics";

const EMAIL = "walawalkarrahul11@gmail.com";

const socials = [
  {
    label: "GitHub",
    description: "Code, experiments & open source",
    href: "https://github.com/raahu1l",
    icon: "github",
  },
  {
    label: "LinkedIn",
    description: "Experience, education & network",
    href: "https://www.linkedin.com/in/rahul-walawalkar-ab9589385",
    icon: "linkedin",
  },
];

function SocialIcon({ type }: { type: string }) {
  if (type === "github") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
        <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.09.67-3.74-1.31-3.74-1.31-.51-1.29-1.23-1.63-1.23-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.71-1.49-2.47-.28-5.06-1.24-5.06-5.5 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.45 3.05-1.15 3.05-1.15.61 1.53.23 2.67.11 2.95.72.78 1.15 1.78 1.15 3 0 4.27-2.6 5.21-5.08 5.49.4.35.76 1.02.76 2.06v3.06c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.53v16.94c0 .85.69 1.53 1.55 1.53h16.9c.86 0 1.55-.68 1.55-1.53V3.53C22 2.68 21.31 2 20.45 2ZM8.08 18.34H5.12V9.5h2.96v8.84ZM6.6 8.29a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm11.74 10.05h-2.96v-4.3c0-1.03-.02-2.35-1.43-2.35-1.44 0-1.66 1.12-1.66 2.28v4.37H9.33V9.5h2.84v1.21h.04c.4-.7 1.36-1.43 2.8-1.43 2.99 0 3.55 1.97 3.55 4.53v4.53h-.18Z" />
    </svg>
  );
}

export default function Contact() {
  useSectionViewed("contact");
  const shouldReduceMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const reveal = {
    initial: shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: shouldReduceMotion ? 0 : 0.6 },
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      trackEvent("email_clicked", { destination: `mailto:${EMAIL}` });
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const emailButtonClass =
    "inline-flex h-7 items-center justify-center gap-1 rounded-full border border-[#39382f] px-2 !text-[9px] leading-none font-medium text-[#c5c2b8] transition-colors hover:border-[#e9a34b]/60 hover:text-[#e9a34b]";

  return (
    <section
      id="contact"
      className="relative overflow-hidden pt-10 pb-8 sm:pt-12 sm:pb-10"
    >
      <div className="mx-auto w-[min(1460px,calc(100%-48px))]">
        {/* Top row */}
        <div className="mb-9 flex flex-wrap items-center justify-between gap-4 sm:mb-10">
          <motion.div {...reveal} className="flex items-center gap-4">
            <p className="section-label">06 / LET'S CONNECT</p>
            <span className="h-px w-12 bg-[#30312b]" />
          </motion.div>

          <motion.div
            {...reveal}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.6,
              delay: shouldReduceMotion ? 0 : 0.1,
            }}
            className="inline-flex items-center gap-2 rounded-full border border-[#30312b] bg-[#191a17] px-3.5 py-2"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span className="font-mono text-[10px] font-semibold tracking-[1.5px] text-[#a09f95]">
              OPEN TO OPPORTUNITIES · GOA, IN
            </span>
          </motion.div>
        </div>

        {/* Main content */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.2fr_0.8fr] md:items-center md:gap-16">
          {/* Left */}
          <motion.div {...reveal}>
            <h2 className="max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight text-[#f2f0e9] sm:text-5xl lg:text-6xl">
              Let's build something
              <br />
              <span className="relative inline-block italic text-[#e9a34b]">
                meaningful.
                <span className="absolute -bottom-1 left-0 h-[2px] w-full bg-[#e9a34b]" />
              </span>
            </h2>

            <p className="mt-7 max-w-xl text-sm leading-7 text-[#c5c2b8] sm:text-base">
              Have an interesting opportunity, a project in mind,
              or simply want to connect? I'm always open to a
              good conversation.
            </p>

            {/* Email actions */}
            <div className="mt-9">
              <p className="mb-4 font-mono text-[11px] uppercase tracking-[2px] text-[#85847b]">
                Get in touch
              </p>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={`mailto:${EMAIL}`}
                  onClick={() => trackEvent("email_clicked", { destination: `mailto:${EMAIL}` })}
                  className="border-b border-[#e9a34b]/60 pb-1 text-base font-semibold text-[#f2f0e9] transition-colors hover:border-[#e9a34b] hover:text-[#e9a34b] sm:text-xl"
                >
                  {EMAIL}
                </a>

                <a href={`mailto:${EMAIL}`} onClick={() => trackEvent("email_clicked", { destination: `mailto:${EMAIL}` })} className={emailButtonClass}>
                  <Mail size={10} />
                  <span className="!text-[9px]">EMAIL</span>
                  <ArrowUpRight size={10} />
                </a>

                <button
                  type="button"
                  onClick={copyEmail}
                  className={emailButtonClass}
                  aria-label="Copy email address"
                >
                  {copied ? <Check size={10} /> : <Copy size={10} />}
                  <span className="!text-[9px]">
                    {copied ? "COPIED" : "COPY"}
                  </span>
                </button>
              </div>

              <p className="mt-3 flex items-center gap-2 text-xs text-[#85847b]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#e9a34b]" />
                Feel free to reach out. I'd be happy to connect.
              </p>
            </div>
          </motion.div>

          {/* Right: Social cards */}
          <motion.div
            {...reveal}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.6,
              delay: shouldReduceMotion ? 0 : 0.15,
            }}
            className="md:pl-2"
          >
            <div className="mb-4 flex items-center justify-between">
              <p className="font-mono text-[11px] tracking-[1.5px] text-[#a09f95]">
                FIND ME AROUND THE WEB
              </p>
              <span className="font-mono text-[10px] text-[#e9a34b]">
                02 CHANNELS
              </span>
            </div>

            <div className="flex flex-col gap-3">
              {socials.map((social) => {
                const disabled = social.href === "https://www.linkedin.com/in/rahul-walawalkar-ab9589385";

                return (
                  <a
                    key={social.label}
                    href={disabled ? undefined : social.href}
                    target={disabled ? undefined : "_blank"}
                    rel={disabled ? undefined : "noopener noreferrer"}
                    aria-disabled={disabled}
                    onClick={
                      disabled
                        ? (event) => event.preventDefault()
                        : () => trackEvent(social.icon === "github" ? "github_clicked" : "linkedin_clicked", { destination: social.href })
                    }
                    className={`group flex items-center gap-4 rounded-xl border border-[#30312b] bg-[#191a17] p-4 transition-all duration-300 ${
                      disabled
                        ? "cursor-not-allowed opacity-60"
                        : "hover:border-[#e9a34b]/40 hover:bg-[#1d1e1a]"
                    }`}
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#30312b] bg-[#20211d] text-[#c5c2b8] transition-colors group-hover:text-[#e9a34b]">
                      <SocialIcon type={social.icon} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-base font-semibold text-[#f2f0e9]">
                        {social.label}
                      </p>
                      <p className="mt-1 text-xs text-[#85847b]">
                        {social.description}
                      </p>
                    </div>

                    <ArrowUpRight
                      size={17}
                      className="shrink-0 text-[#85847b] transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#e9a34b]"
                    />
                  </a>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
