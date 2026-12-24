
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

export default function About() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative overflow-hidden py-8 sm:py-10"
    >
      <div className="pointer-events-none absolute -right-40 top-10 -z-10 h-80 w-80 rounded-full bg-[#e9a34b]/[0.04] blur-[120px]" />

      <div className="mx-auto w-[min(1460px,calc(100%-48px))]">

        {/* About label */}
        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduceMotion ? 0 : 0.65,
            ease: "easeOut",
          }}
          className="section-label mb-6"
        >
          01 / ABOUT ME
        </motion.p>

        {/* Photo and content */}
        <div className="grid items-start gap-10 lg:grid-cols-[0.62fr_1.38fr] xl:gap-14">

          {/* Profile photo */}
          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, x: -30, scale: 0.97 }
            }
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{
              duration: reduceMotion ? 0 : 0.9,
              delay: reduceMotion ? 0 : 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group relative mx-auto w-full max-w-[360px]"
          >
            <div className="absolute -inset-3 rounded-[24px] bg-[#e9a34b]/[0.06] blur-xl transition-all duration-700 group-hover:bg-[#e9a34b]/[0.12]" />

            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[20px] border border-[#383830] bg-gradient-to-br from-[#29251e] via-[#191a17] to-[#302318] transition-colors duration-500 group-hover:border-[#e9a34b]/50">
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#e9a34b]/30 bg-[#e9a34b]/[0.08]">
                  <Code2 size={28} className="text-[#e9a34b]" />
                </div>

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
            <div className="space-y-5 text-[15px] leading-[1.9] text-[#aaa89f] sm:text-base">
              <p>
                I'm a third-year Information Technology student at{" "}
                <span className="font-medium text-[#f2f0e9]">
                  Goa College of Engineering
                </span>{" "}
                who enjoys learning by building.
              </p>

              <p>
                I like taking ideas beyond the planning stage and turning them
                into working software. Whether it's developing applications,
                experimenting with AI, understanding how systems work, or
                exploring cybersecurity, I'm drawn to problems that challenge
                me to learn something new.
              </p>

              <p>
                I believe the best way to understand technology is to get
                hands-on with it — build things, break them, figure out why,
                and make them better.
              </p>

              <p>
                Currently, I'm focused on becoming a better software engineer
                through practical projects, open-source contributions, and
                continuous experimentation.
              </p>
            </div>

            {/* Interest cards */}
            <div className="mt-7 grid grid-cols-2 gap-3">
              {interests.map((item) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    whileHover={reduceMotion ? {} : { y: -3 }}
                    transition={{ duration: 0.2 }}
                    className="panel p-4 transition-colors duration-300 hover:border-[#e9a34b]/40"
                  >
                    <div className="flex items-center gap-2">
                      <Icon
                        size={17}
                        className="shrink-0 text-[#e9a34b]"
                      />
                      <h3 className="text-sm font-semibold text-[#f2f0e9]">
                        {item.title}
                      </h3>
                    </div>

                    <p className="mt-2 text-xs leading-6 text-[#99978e]">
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
