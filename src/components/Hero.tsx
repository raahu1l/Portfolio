
"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Rocket,
  ShieldCheck,
  Terminal,
  Atom,
} from "lucide-react";
import { useSectionViewed } from "../lib/analytics";

const learningTopics = [
  { number: "01", label: "Cybersecurity", icon: ShieldCheck },
  { number: "02", label: "Linux & Systems", icon: Terminal },
  { number: "03", label: "Quantum Computing", icon: Atom },
];

export default function Hero() {
  useSectionViewed("home");
  const reduceMotion = useReducedMotion();

  const reveal = (delay: number) => ({
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 18,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.65,
        delay: reduceMotion ? 0 : delay,
        ease: "easeOut" as const,
      },
    },
  });

  const firstLine = "I build practical software that solves";
  const highlightedLine = "real problems.";

  const renderWords = (text: string, startDelay: number) =>
    text.split(" ").map((word, index) => (
      <span
        key={`${word}-${index}`}
        className="mr-[0.22em] inline-block overflow-hidden align-bottom pb-[0.08em]"
      >
        <motion.span
          initial={{
            opacity: 0,
            y: reduceMotion ? 0 : "110%",
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.65,
            delay: reduceMotion ? 0 : startDelay + index * 0.09,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="inline-block"
        >
          {word}
        </motion.span>
      </span>
    ));

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[calc(100svh-70px)] items-start overflow-hidden pt-8 pb-8 lg:pt-10 lg:pb-6"
    >
      {/* Technical background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(233,163,75,0.13) 1px, transparent 1px), linear-gradient(90deg, rgba(233,163,75,0.13) 1px, transparent 1px)",
          backgroundSize: "54px 54px",
          maskImage:
            "linear-gradient(to bottom, black, transparent 90%)",
        }}
      />

      {/* Ambient lighting */}
      <motion.div
        aria-hidden="true"
        animate={
          reduceMotion
            ? {}
            : {
                opacity: [0.35, 0.65, 0.35],
                scale: [1, 1.12, 1],
              }
        }
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -left-40 top-0 -z-10 h-[420px] w-[420px] rounded-full bg-[#e9a34b]/[0.07] blur-[130px]"
      />

      <motion.div
        aria-hidden="true"
        animate={
          reduceMotion
            ? {}
            : {
                opacity: [0.2, 0.45, 0.2],
                x: [0, -20, 0],
              }
        }
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -right-32 bottom-0 -z-10 h-[380px] w-[380px] rounded-full bg-[#e9a34b]/[0.055] blur-[130px]"
      />

      {/* Main layout */}
      <div className="mx-auto grid w-[min(1480px,calc(100%-64px))] grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">

        {/* LEFT: Introduction */}
        <div className="relative z-10">

          {/* Greeting */}
          <motion.p
  variants={reveal(0.05)}
  initial="hidden"
  animate="visible"
  className="mb-7 font-mono text-xl font-semibold tracking-wide text-[#e9a34b] sm:text-2xl lg:text-[2rem]"
>
  Hi, I'm Rahul Walawalkar.
</motion.p>

          {/* Tagline */}
          <motion.div
            variants={reveal(0.15)}
            initial="hidden"
            animate="visible"
            className="inline-flex items-center gap-2 rounded-full border border-[#383830] bg-[#191a17]/80 px-3.5 py-1.5 text-sm text-[#d8d5cc] backdrop-blur"
          >
            <motion.span
              animate={
                reduceMotion
                  ? {}
                  : {
                      opacity: [1, 0.5, 1],
                      scale: [1, 0.85, 1],
                    }
              }
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="h-2 w-2 rounded-full bg-[#e9a34b] shadow-[0_0_10px_#e9a34b]"
            />
            IT Student · Builder · Problem Solver
          </motion.div>

          {/* Main headline */}
          <h1
            aria-label={`${firstLine} ${highlightedLine}`}
            className="mt-5 text-[clamp(2.45rem,4.1vw,4.15rem)] font-bold leading-[1.1] tracking-[-0.045em]"
          >
            <span aria-hidden="true">
              {renderWords(firstLine, 0.35)}
            </span>

            {" "}

            <span className="relative inline-block text-[#e9a34b]">
              <span aria-hidden="true">
                {renderWords(highlightedLine, 1.55)}
              </span>

              {/* Animated underline */}
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.8,
                  delay: reduceMotion ? 0 : 2.15,
                  ease: "easeOut",
                }}
                className="absolute -bottom-1 left-0 h-[3px] w-full origin-left rounded-full bg-[#e9a34b]/70"
              />
            </span>
          </h1>

          {/* Original description */}
          <motion.p
            variants={reveal(2.25)}
            initial="hidden"
            animate="visible"
            className="muted mt-6 max-w-[620px] text-base leading-7"
          >
            A 3rd-year IT student at Goa College of Engineering.
            I enjoy turning ideas into working tools, exploring how
            systems work, and learning by building, breaking, and
            improving them.
          </motion.p>

          {/* Buttons */}
          <motion.div
            variants={reveal(2.55)}
            initial="hidden"
            animate="visible"
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <motion.a
              href="#projects"
              whileHover={
                reduceMotion ? {} : { y: -3, scale: 1.02 }
              }
              whileTap={
                reduceMotion ? {} : { scale: 0.97 }
              }
              className="inline-flex items-center gap-2.5 rounded-xl bg-[#e9a34b] px-5 py-3 font-semibold text-[#17130d] shadow-[0_6px_25px_rgba(233,163,75,0.12)] transition-colors hover:bg-[#f5b866]"
            >
              <Rocket size={17} />
              View My Work
              <ArrowRight size={17} />
            </motion.a>

            <motion.a
              href="#contact"
              whileHover={
                reduceMotion ? {} : { y: -3 }
              }
              whileTap={
                reduceMotion ? {} : { scale: 0.97 }
              }
              className="inline-flex items-center gap-2 rounded-xl border border-[#55544d] px-5 py-3 transition-colors hover:border-[#e9a34b] hover:text-[#e9a34b]"
            >
              Let's Connect
              <ArrowRight size={16} />
            </motion.a>
          </motion.div>
        </div>

        {/* RIGHT: Currently learning */}
        <motion.div
          initial={
            reduceMotion
              ? false
              : {
                  opacity: 0,
                  x: 35,
                }
          }
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.9,
            delay: reduceMotion ? 0 : 0.5,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative flex min-h-[340px] flex-col justify-center lg:min-h-[400px]"
        >
          {/* Decorative vertical accent */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{
              duration: reduceMotion ? 0 : 0.9,
              delay: reduceMotion ? 0 : 0.8,
              ease: "easeOut",
            }}
            className="absolute left-0 top-[13%] h-[74%] w-px origin-top bg-gradient-to-b from-transparent via-[#e9a34b]/65 to-transparent"
          />

          <div className="pl-7 sm:pl-10">

            {/* Heading */}
            <motion.div
              variants={reveal(0.7)}
              initial="hidden"
              animate="visible"
              className="mb-8"
            >
              <p className="mb-2 font-mono text-xs tracking-[0.2em] text-[#e9a34b]">
                WHAT'S NEXT
              </p>

              <h2 className="text-3xl font-bold tracking-tight text-[#f2f0e9] sm:text-4xl">
                Currently Learning
                <span className="text-[#e9a34b]">.</span>
              </h2>
            </motion.div>

            {/* Learning topics */}
            <div className="space-y-0">
              {learningTopics.map((topic, index) => {
                const Icon = topic.icon;

                return (
                  <motion.div
                    key={topic.number}
                    initial={{
                      opacity: 0,
                      x: reduceMotion ? 0 : 24,
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                    }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.65,
                      delay: reduceMotion ? 0 : 1 + index * 0.2,
                      ease: "easeOut",
                    }}
                    whileHover={
                      reduceMotion ? {} : { x: 7 }
                    }
                    className="group flex items-center gap-4 border-b border-[#34352e] py-6"
                  >
                    <span className="w-7 font-mono text-xs text-[#77796f] transition-colors group-hover:text-[#e9a34b]">
                      {topic.number}
                    </span>

                    <Icon
                      size={19}
                      strokeWidth={1.7}
                      className="shrink-0 text-[#e9a34b]/80 transition-transform duration-300 group-hover:scale-110"
                    />

                    <span className="text-lg font-medium tracking-tight text-[#d8d5cc] transition-colors duration-300 group-hover:text-white sm:text-xl">
                      {topic.label}
                    </span>

                    <motion.span
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                      className="ml-auto hidden text-[#e9a34b] sm:block"
                    >
                      ↗
                    </motion.span>
                  </motion.div>
                );
              })}
            </div>

            {/* Small footer detail */}
            <motion.p
              variants={reveal(1.8)}
              initial="hidden"
              animate="visible"
              className="mt-7 font-mono text-[10px] tracking-[0.18em] text-[#77796f]"
            >
              BUILD · LEARN · EXPLORE · IMPROVE
            </motion.p>
          </div>

          {/* Subtle decorative corner */}
          <motion.div
            aria-hidden="true"
            animate={
              reduceMotion
                ? {}
                : { opacity: [0.25, 0.65, 0.25] }
            }
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute right-0 top-[8%] h-16 w-16 rounded-tr-3xl border-r border-t border-[#e9a34b]/20"
          />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        animate={
          reduceMotion ? {} : { y: [0, 6, 0] }
        }
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-3 left-1/2 hidden -translate-x-1/2 items-center justify-center rounded-full border border-[#383830] p-2 text-[#e9a34b] transition-colors hover:border-[#e9a34b] lg:flex"
      >
        <ArrowDown size={17} />
      </motion.a>
    </section>
  );
}
