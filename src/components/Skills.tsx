
"use client";

import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  Code2,
  Monitor,
  Database,
  BrainCircuit,
  Wrench,
  Cpu,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useSectionViewed } from "../lib/analytics";

const skillGroups = [
  {
    title: "Languages",
    icon: Code2,
    skills: ["Python", "Java", "C", "C++", "JavaScript", "TypeScript", "SQL"],
  },
  {
    title: "Frontend",
    icon: Monitor,
    skills: ["HTML", "CSS", "React", "Next.js"],
  },
  {
    title: "Backend & Databases",
    icon: Database,
    skills: [
      "Node.js",
      "Express",
      "PostgreSQL",
      "MongoDB",
      "Supabase",
      "Firebase",
    ],
  },
  {
    title: "AI & APIs",
    icon: BrainCircuit,
    skills: ["Gemini API", "Groq API", "LLM Integration"],
  },
  {
    title: "Tools & Platforms",
    icon: Wrench,
    skills: ["Git", "GitHub", "Docker", "Linux"],
  },
  {
    title: "IIoT & Hardware",
    icon: Cpu,
    skills: ["Arduino", "Raspberry Pi"],
  },
];

const branchPaths = [
  "M 540 255 C 515 220 505 175 465 145",
  "M 660 255 C 685 220 695 175 735 145",
  "M 530 300 C 510 300 490 300 465 300",
  "M 670 300 C 690 300 710 300 735 300",
  "M 540 345 C 515 380 505 425 465 455",
  "M 660 345 C 685 380 695 425 735 455",
];

const desktopPositions = [
  { left: "7%", top: "20%", width: "31%", align: "right" },
  { left: "63%", top: "20%", width: "30%", align: "left" },
  { left: "6%", top: "50%", width: "32%", align: "right" },
  { left: "63%", top: "50%", width: "31%", align: "left" },
  { left: "7%", top: "80%", width: "31%", align: "right" },
  { left: "63%", top: "80%", width: "30%", align: "left" },
] as const;

export default function Skills() {
  useSectionViewed("skills");
  const [activeCategory, setActiveCategory] = useState(0);
  const [hoveredCategory, setHoveredCategory] = useState<number | null>(
    null
  );

  const reduceMotion = useReducedMotion();

  const active = skillGroups[activeCategory];
  const ActiveIcon = active.icon;

  const changeCategory = (direction: number) => {
    setActiveCategory(
      (current) =>
        (current + direction + skillGroups.length) % skillGroups.length
    );
  };

  const highlightedCategory =
    hoveredCategory ?? activeCategory;

  return (
    <section
      id="skills"
      className="relative overflow-hidden py-8 sm:py-10"
    >
      {/* Ambient background */}
      <motion.div
        aria-hidden="true"
        animate={
          reduceMotion
            ? {}
            : {
                opacity: [0.3, 0.6, 0.3],
                scale: [1, 1.1, 1],
              }
        }
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -left-40 top-20 -z-10 h-80 w-80 rounded-full bg-[#e9a34b]/[0.045] blur-[120px]"
      />

      <div className="mx-auto w-[min(1460px,calc(100%-48px))]">

        {/* Section heading */}
        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.65,
          }}
          className="section-label mb-3"
        >
          03 / TECHNICAL SKILLS
        </motion.p>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.6,
            delay: reduceMotion ? 0 : 0.08,
          }}
          className="mb-5 flex flex-wrap items-center justify-between gap-3"
        >
          <h2 className="text-xl font-bold tracking-tight text-[#f2f0e9] sm:text-2xl">
            My Engineering Stack
          </h2>

          <span className="hidden font-mono text-[10px] text-[#aaa89f] lg:block">
            <span className="text-[#e9a34b]">●</span>{" "}
            {skillGroups[highlightedCategory].skills[0]}
            <span className="text-[#77796f]"> — Technology stack</span>
          </span>
        </motion.div>

        {/* DESKTOP: Interactive radial diagram */}
        <div className="relative hidden overflow-hidden sm:block">

          {/* Technical grid background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.13]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(233,163,75,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(233,163,75,0.12) 1px, transparent 1px)",
              backgroundSize: "42px 42px",
              maskImage:
                "radial-gradient(ellipse at center, black, transparent 85%)",
            }}
          />

          {/* Central ambient glow */}
          <motion.div
            aria-hidden="true"
            animate={
              reduceMotion
                ? {}
                : {
                    opacity: [0.25, 0.5, 0.25],
                    scale: [0.9, 1.1, 0.9],
                  }
            }
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#e9a34b]/[0.10] blur-[75px]"
          />

          <div className="relative mx-auto aspect-[1200/600] w-full max-w-[1200px]">

            {/* SVG connections */}
            <svg
              viewBox="0 0 1200 600"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 z-0 h-full w-full"
              aria-hidden="true"
            >
              {branchPaths.map((path, index) => {
                const isActive = highlightedCategory === index;

                const endpointX =
                  index % 2 === 0 ? 465 : 735;

                const endpointY =
                  index < 2
                    ? 145
                    : index < 4
                      ? 300
                      : 455;

                return (
                  <g key={index}>
                    {/* Always-visible base connector */}
                    <motion.path
                      d={path}
                      fill="none"
                      stroke="#e9a34b"
                      strokeWidth={1.3}
                      strokeOpacity={0.45}
                      strokeLinecap="round"
                      initial={
                        reduceMotion
                          ? false
                          : { pathLength: 0 }
                      }
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: reduceMotion ? 0 : 1.1,
                        delay: reduceMotion ? 0 : 0.25 + index * 0.1,
                        ease: "easeInOut",
                      }}
                    />

                    {/* Highlight overlay: never replaces base line */}
                    <motion.path
                      d={path}
                      fill="none"
                      stroke="#f5b866"
                      strokeWidth={2}
                      strokeOpacity={isActive ? 0.9 : 0}
                      strokeLinecap="round"
                      animate={{
                        strokeOpacity: isActive ? 0.9 : 0,
                      }}
                      transition={{ duration: 0.2 }}
                    />

                    {/* Endpoint dot */}
                    <motion.circle
                      cx={endpointX}
                      cy={endpointY}
                      r={isActive ? 4 : 3}
                      fill="#e9a34b"
                      animate={{
                        opacity: isActive ? 1 : 0.75,
                        scale: isActive ? 1.15 : 1,
                      }}
                      transition={{ duration: 0.2 }}
                    />
                  </g>
                );
              })}
            </svg>

            {/* Category groups */}
            {skillGroups.map((group, index) => {
              const Icon = group.icon;
              const isActive = highlightedCategory === index;
              const position = desktopPositions[index];

              return (
                <motion.div
                  key={group.title}
                  initial={
                    reduceMotion
                      ? false
                      : { opacity: 0, y: 12 }
                  }
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{ once: true }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.55,
                    delay: reduceMotion ? 0 : 0.45 + index * 0.1,
                  }}
                  onMouseEnter={() => setHoveredCategory(index)}
                  onMouseLeave={() => setHoveredCategory(null)}
                  onFocus={() => setHoveredCategory(index)}
                  onBlur={() => setHoveredCategory(null)}
                  tabIndex={0}
                  role="group"
                  aria-label={`${group.title}: ${group.skills.join(", ")}`}
                  style={{
                    left: position.left,
                    top: position.top,
                    width: position.width,
                    transform: "translateY(-50%)",
                  }}
                  className={`absolute z-10 cursor-default outline-none ${
                    position.align === "right"
                      ? "text-right"
                      : "text-left"
                  }`}
                >
                  <div
                    className={`mb-3 flex items-center gap-2 ${
                      position.align === "right"
                        ? "justify-end"
                        : "justify-start"
                    }`}
                  >
                    <span
                      className={`font-mono text-[9px] transition-colors ${
                        isActive
                          ? "text-[#e9a34b]"
                          : "text-[#77796f]"
                      }`}
                    >
                      0{index + 1}
                    </span>

                    <Icon
                      size={14}
                      strokeWidth={1.8}
                      className={`transition-colors duration-300 ${
                        isActive
                          ? "text-[#e9a34b]"
                          : "text-[#88867d]"
                      }`}
                    />

                    <h3
                      className={`text-sm font-semibold transition-colors duration-300 lg:text-base ${
                        isActive
                          ? "text-[#efb363]"
                          : "text-[#c6c2b8]"
                      }`}
                    >
                      {group.title}
                    </h3>
                  </div>

                  <div
                    className={`flex flex-wrap gap-1.5 ${
                      position.align === "right"
                        ? "justify-end"
                        : "justify-start"
                    }`}
                  >
                    {group.skills.map((skill) => (
                      <motion.span
                        key={skill}
                        animate={{
                          borderColor: isActive
                            ? "rgba(233,163,75,0.35)"
                            : "rgba(69,66,56,0.3)",
                          backgroundColor: isActive
                            ? "rgba(233,163,75,0.09)"
                            : "rgba(41,40,32,0.35)",
                          color: isActive
                            ? "#e9d5b4"
                            : "#aaa89f",
                        }}
                        transition={{ duration: 0.25 }}
                        whileHover={
                          reduceMotion
                            ? {}
                            : { y: -2, scale: 1.04 }
                        }
                        className="rounded-full border px-2.5 py-1 text-[10px] font-medium sm:text-[11px]"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              );
            })}

            {/* Central node */}
            <motion.div
              initial={
                reduceMotion
                  ? false
                  : {
                      opacity: 0,
                      scale: 0.7,
                    }
              }
              whileInView={{
                opacity: 1,
                scale: 1,
              }}
              viewport={{ once: true }}
              transition={{
                duration: reduceMotion ? 0 : 0.8,
                delay: reduceMotion ? 0 : 0.25,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute left-1/2 top-1/2 z-20 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center"
            >
              <motion.div
                animate={
                  reduceMotion
                    ? {}
                    : {
                        scale: [1, 1.035, 1],
                        boxShadow: [
                          "0 0 20px rgba(233,163,75,0.08)",
                          "0 0 38px rgba(233,163,75,0.18)",
                          "0 0 20px rgba(233,163,75,0.08)",
                        ],
                      }
                }
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative flex h-[100px] w-[100px] flex-col items-center justify-center rounded-full border border-[#e9a34b]/40 bg-[#211d16]/95 sm:h-[116px] sm:w-[116px]"
              >
                <Code2
                  size={23}
                  strokeWidth={1.7}
                  className="mb-2 text-[#e9a34b]"
                />

                <span className="font-mono text-[10px] font-bold tracking-wide text-[#f2f0e9]">
                  TECH STACK
                </span>
              </motion.div>

              {/* Decorative rings */}
              <motion.div
                animate={
                  reduceMotion ? {} : { rotate: 360 }
                }
                transition={{
                  duration: 35,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="pointer-events-none absolute -inset-3 rounded-full border border-dashed border-[#e9a34b]/20"
              />

              <div className="pointer-events-none absolute -inset-6 rounded-full border border-[#e9a34b]/[0.08]" />
            </motion.div>
          </div>
        </div>

        {/* MOBILE: Original design unchanged */}
        <div className="sm:hidden">
          <div className="mb-5 flex items-center justify-between">
            <span className="text-[11px] font-medium uppercase tracking-[1.5px] text-[#88867d]">
              Browse categories
            </span>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => changeCategory(-1)}
                aria-label="Previous skill category"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#454238] bg-[#20211d] text-[#c7c2b7] transition-colors hover:border-[#e9a34b]/50 hover:text-[#e9a34b]"
              >
                <ChevronLeft size={17} />
              </button>

              <button
                type="button"
                onClick={() => changeCategory(1)}
                aria-label="Next skill category"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#454238] bg-[#20211d] text-[#c7c2b7] transition-colors hover:border-[#e9a34b]/50 hover:text-[#e9a34b]"
              >
                <ChevronRight size={17} />
              </button>
            </div>
          </div>

          <div className="-mx-1 flex snap-x snap-mandatory gap-2 overflow-x-auto px-1 pb-3 scrollbar-none">
            {skillGroups.map((group, index) => {
              const Icon = group.icon;
              const selected = activeCategory === index;

              return (
                <button
                  key={group.title}
                  type="button"
                  onClick={() => setActiveCategory(index)}
                  aria-pressed={selected}
                  className={`flex shrink-0 snap-center items-center gap-2 rounded-xl border px-3 py-3 transition-all duration-300 ${
                    selected
                      ? "border-[#e9a34b]/60 bg-[#e9a34b]/[0.12] text-[#f3b966] shadow-[0_0_18px_rgba(233,163,75,0.08)]"
                      : "border-[#38372f] bg-[#1b1c18] text-[#96948a] hover:border-[#e9a34b]/30"
                  }`}
                >
                  <Icon size={17} />
                  <span className="whitespace-nowrap text-xs font-medium">
                    {group.title}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative mt-3 min-h-[190px] overflow-hidden rounded-[20px] border border-[#49402e] bg-gradient-to-br from-[#28251e] via-[#1e1f1a] to-[#191a17] p-5">
            <div className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full bg-[#e9a34b]/[0.09] blur-[65px]" />

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeCategory}
                initial={
                  reduceMotion ? false : { opacity: 0, x: 18 }
                }
                animate={{ opacity: 1, x: 0 }}
                exit={
                  reduceMotion ? {} : { opacity: 0, x: -12 }
                }
                transition={{
                  duration: reduceMotion ? 0 : 0.25,
                }}
                className="relative"
              >
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#e9a34b]/30 bg-[#e9a34b]/[0.12]">
                    <ActiveIcon
                      size={22}
                      className="text-[#e9a34b]"
                    />
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-[#f2f0e9]">
                      {active.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#929087]">
                      {active.skills.length} technologies
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {active.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-[#514632] bg-[#332b20] px-3 py-2 text-xs font-medium text-[#e6d7bc]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-4 flex justify-center gap-1.5">
            {skillGroups.map((group, index) => (
              <button
                key={group.title}
                type="button"
                aria-label={`Show ${group.title}`}
                onClick={() => setActiveCategory(index)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  activeCategory === index
                    ? "w-6 bg-[#e9a34b]"
                    : "w-1.5 bg-[#4b4941] hover:bg-[#81735a]"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
