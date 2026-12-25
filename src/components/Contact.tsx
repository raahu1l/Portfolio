
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";

const EMAIL = "walawalkarrahul11@gmail.com";

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/raahu1l",
  },
  {
    label: "LinkedIn",
    href: "YOUR_LINKEDIN_URL",
  },
];

export default function Contact() {
  const shouldReduceMotion = useReducedMotion();

  const reveal = {
    initial: shouldReduceMotion
      ? { opacity: 1 }
      : { opacity: 0, y: 22 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: shouldReduceMotion ? 0 : 0.65 },
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-20 sm:py-28"
    >
      <div className="mx-auto w-[min(1460px,calc(100%-48px))]">

        {/* Section label */}
        <motion.p
          {...reveal}
          className="section-label mb-12"
        >
          06 / LET'S CONNECT
        </motion.p>

        {/* Main content */}
        <div className="grid grid-cols-1 gap-12 border-b border-[#30312b] pb-14 md:grid-cols-[1.35fr_0.65fr] md:items-end md:gap-16 md:pb-20">

          {/* Left: Main message */}
          <motion.div {...reveal}>
            <h2 className="max-w-3xl text-4xl font-semibold leading-[1.13] tracking-tight text-[#f2f0e9] sm:text-5xl lg:text-7xl">
              Let's build
              <br />
              something{" "}
              <span className="text-[#e9a34b]">
                meaningful.
              </span>
            </h2>

            <p className="mt-7 max-w-lg text-sm leading-8 text-[#a09f95] sm:text-base">
              Have an interesting opportunity, a project in mind,
              or simply want to connect? I'm always open to a
              good conversation.
            </p>
          </motion.div>

          {/* Right: Email */}
          <motion.div
            {...reveal}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.65,
              delay: shouldReduceMotion ? 0 : 0.15,
            }}
            className="md:pb-2"
          >
            <p className="mb-5 text-xs font-semibold uppercase tracking-[2px] text-[#85847b]">
              Get in touch
            </p>

            <a
              href={`mailto:${EMAIL}`}
              className="group flex w-fit max-w-full items-center gap-3 border-b border-[#4a473e] pb-3 text-sm font-medium text-[#f2f0e9] transition-colors duration-300 hover:border-[#e9a34b] hover:text-[#e9a34b] sm:text-base"
            >
              <Mail
                size={18}
                className="shrink-0 text-[#e9a34b]"
              />

              <span className="break-all">{EMAIL}</span>

              <ArrowUpRight
                size={19}
                className="shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>

            <p className="mt-4 text-xs text-[#85847b]">
              Usually happy to hear from you.
            </p>
          </motion.div>
        </div>

        {/* Social links */}
        <motion.div
          {...reveal}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.65,
            delay: shouldReduceMotion ? 0 : 0.2,
          }}
          className="flex flex-col gap-5 pt-7 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="text-xs text-[#85847b]">
            Find me around the web
          </p>

          <div className="flex items-center gap-7">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-sm text-[#c5c2b8] transition-colors hover:text-[#e9a34b]"
              >
                {social.label}
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
