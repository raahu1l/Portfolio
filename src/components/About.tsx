
"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Code2,
  Compass,
  FlaskConical,
  GitPullRequest,
} from "lucide-react";

const interests = [
  {
    icon: Code2,
    title: "Building",
    description: "Turning ideas into practical applications and tools.",
  },
  {
    icon: Compass,
    title: "Exploring",
    description: "Understanding systems, Linux, and cybersecurity.",
  },
  {
    icon: FlaskConical,
    title: "Experimenting",
    description: "Exploring AI and emerging technologies hands-on.",
  },
  {
    icon: GitPullRequest,
    title: "Contributing",
    description: "Learning through open source and collaboration.",
  },
];

const paragraphVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      delay: index * 0.12,
      ease: "easeOut" as const,
    },
  }),
};

export default function About() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative overflow-hidden py-6 sm:py-8"
    >
      {/* Ambient background */}
      <motion.div
        aria-hidden="true"
        animate={
          reduceMotion
            ? {}
            : { opacity: [0.35, 0.65, 0.35], scale: [1, 1.08, 1] }
        }
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -right-40 top-10 -z-10 h-80 w-80 rounded-full bg-[#e9a34b]/[0.04] blur-[120px]"
      />

      <div className="mx-auto w-[min(1460px,calc(100%-48px))]">

        {/* Section label */}
        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{
            duration: reduceMotion ? 0 : 0.6,
            ease: "easeOut",
          }}
          className="section-label mb-5"
        >
          01 / ABOUT ME
        </motion.p>

        {/* Main content */}
        <div className="grid items-center gap-8 lg:grid-cols-[0.62fr_1.38fr] xl:gap-12">

          {/* Profile photo placeholder */}
          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, x: -25, scale: 0.98 }
            }
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: reduceMotion ? 0 : 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group relative mx-auto w-full max-w-[330px]"
          >
            <div className="absolute -inset-2 rounded-[24px] bg-[#e9a34b]/[0.06] blur-xl transition-all duration-700 group-hover:bg-[#e9a34b]/[0.12]" />

            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[20px] border border-[#383830] bg-gradient-to-br from-[#29251e] via-[#191a17] to-[#302318] transition-colors duration-500 group-hover:border-[#e9a34b]/50">
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                <motion.div
                  animate={
                    reduceMotion
                      ? {}
                      : { y: [0, -5, 0] }
                  }
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="flex h-16 w-16 items-center justify-center rounded-full border border-[#e9a34b]/30 bg-[#e9a34b]/[0.08]"
                >
                  <Code2 size={28} className="text-[#e9a34b]" />
                </motion.div>

                <p className="text-sm font-medium text-[#d8d5cc]">
                  Your photo goes here
                </p>

                <p className="text-xs text-[#8e8c82]">
                  public/images/profile.png
                </p>
              </div>
            </div>
          </motion.div>

          {/* About content */}
          <div>
            <div className="space-y-4 text-[15px] leading-[1.8] text-[#aaa89f] sm:text-base">

              {[
                <>
                  I'm a third-year Information Technology student at{" "}
                  <span className="font-medium text-[#f2f0e9]">
                    Goa College of Engineering
                  </span>{" "}
                  who enjoys learning by building.
                </>,
                <>
                  I like taking ideas beyond the planning stage and turning
                  them into working software. Whether it's developing
                  applications, experimenting with AI, understanding how
                  systems work, or exploring cybersecurity, I'm drawn to
                  problems that challenge me to learn something new.
                </>,
                <>
                  I believe the best way to understand technology is to get
                  hands-on with it — build things, break them, figure out why,
                  and make them better.
                </>,
                <>
                  Currently, I'm focused on becoming a better software
                  engineer through practical projects, open-source
                  contributions, and continuous experimentation.
                </>,
              ].map((paragraph, index) => (
                <motion.p
                  key={index}
                  custom={index}
                  variants={paragraphVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  transition={
                    reduceMotion ? { duration: 0 } : undefined
                  }
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            {/* Compact interest cards */}
            <div className="mt-5 grid grid-cols-2 gap-2.5">
              {interests.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    initial={
                      reduceMotion
                        ? false
                        : { opacity: 0, y: 16 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.5,
                      delay: reduceMotion ? 0 : index * 0.09,
                      ease: "easeOut",
                    }}
                    whileHover={
                      reduceMotion ? {} : { y: -3 }
                    }
                    className="panel min-h-[94px] p-3 transition-colors duration-300 hover:border-[#e9a34b]/40 sm:p-3.5"
                  >
                    <div className="flex items-center gap-2">
                      <Icon
                        size={16}
                        className="shrink-0 text-[#e9a34b]"
                      />

                      <h3 className="text-sm font-semibold text-[#f2f0e9]">
                        {item.title}
                      </h3>
                    </div>

                    <p className="mt-1.5 text-xs leading-[1.6] text-[#99978e]">
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
