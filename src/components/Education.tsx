
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { useSectionViewed } from "../lib/analytics";

export default function Education() {
  useSectionViewed("education");
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="education"
      className="relative py-8 sm:py-10"
    >
      <div className="mx-auto w-[min(1460px,calc(100%-48px))]">

        {/* Education label */}
        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduceMotion ? 0 : 0.65,
            ease: "easeOut",
          }}
          className="section-label mb-6"
        >
          02 / EDUCATION
        </motion.p>

        {/* Education card */}
        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 22 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{
            duration: reduceMotion ? 0 : 0.65,
            delay: reduceMotion ? 0 : 0.08,
            ease: [0.22, 1, 0.36, 1],
          }}
          whileHover={reduceMotion ? {} : { y: -3 }}
          className="panel group relative overflow-hidden p-5 transition-colors duration-300 hover:border-[#e9a34b]/40 sm:p-7"
        >
          <div className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full bg-[#e9a34b]/[0.05] blur-[70px] transition-opacity duration-500 group-hover:opacity-100" />

          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#e9a34b]/20 bg-[#e9a34b]/[0.08]">
                <GraduationCap
                  size={23}
                  className="text-[#e9a34b]"
                />
              </div>

              <div>
                <h3 className="text-lg font-semibold text-[#f2f0e9] sm:text-xl">
                  Goa College of Engineering
                </h3>

                <p className="mt-1 text-sm text-[#aaa89f]">
                  Bachelor of Engineering in Information Technology
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 pl-16 sm:pl-0">
              <span className="text-sm text-[#aaa89f]">
                2024 – 2028
              </span>

              <span className="rounded-full border border-[#e9a34b]/25 bg-[#e9a34b]/[0.08] px-3 py-1 text-xs font-medium text-[#e9a34b]">
                3rd Year
              </span>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
