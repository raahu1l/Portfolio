
"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  Code2,
  Compass,
  FlaskConical,
  GitPullRequest,
} from "lucide-react";
import { useSectionViewed } from "../lib/analytics";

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
  useSectionViewed("about");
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

          
{/* Profile photo with animated frame */}
<motion.div
  initial={reduceMotion ? false : { opacity: 0 }}
  whileInView={{ opacity: 1 }}
  viewport={{ once: true, amount: 0.25 }}
  transition={{ duration: reduceMotion ? 0 : 0.8 }}
  className="group relative mx-auto w-full max-w-[330px]"
>
  {/* Pulsing ambient glow */}
  <motion.div
    aria-hidden="true"
    animate={
      reduceMotion
        ? {}
        : {
            opacity: [0.2, 0.8, 0.2],
            scale: [0.96, 1.08, 0.96],
          }
    }
    transition={{
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut",
    }}
    className="absolute -inset-4 rounded-[28px] bg-[#e9a34b]/30 blur-2xl"
  />

  {/* Rotating gradient frame */}
  <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] p-[2px]">
    <motion.div
      aria-hidden="true"
      animate={reduceMotion ? {} : { rotate: 360 }}
      transition={{
        duration: 5,
        repeat: Infinity,
        ease: "linear",
      }}
      className="absolute -inset-[100%] bg-[conic-gradient(from_0deg,transparent_0deg,transparent_230deg,#e9a34b_290deg,#fff0c2_315deg,#e9a34b_340deg,transparent_360deg)]"
    />

    {/* Photo */}
    <div className="relative h-full w-full overflow-hidden rounded-[20px] bg-[#191a17]">
      <Image
        src="/images/profile.webp"
        alt="Rahul Walawalkar"
        fill
        priority
        sizes="(max-width: 768px) 100vw, 330px"
        className="object-cover"
      />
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
