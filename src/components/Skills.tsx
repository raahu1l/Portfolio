
"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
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

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState(0);
  const reduceMotion = useReducedMotion();

  const active = skillGroups[activeCategory];
  const ActiveIcon = active.icon;

  const changeCategory = (direction: number) => {
    setActiveCategory((current) =>
      (current + direction + skillGroups.length) % skillGroups.length
    );
  };

  return (
    <section id="skills" className="relative overflow-hidden py-8 sm:py-10">
      <div className="pointer-events-none absolute -left-40 top-20 -z-10 h-80 w-80 rounded-full bg-[#e9a34b]/[0.035] blur-[120px]" />

      <div className="mx-auto w-[min(1460px,calc(100%-48px))]">

        {/* Section heading */}
        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.65 }}
          className="section-label mb-6"
        >
          03 / TECHNICAL SKILLS
        </motion.p>

        {/* Desktop grid */}
        <div className="hidden sm:grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.div
                key={group.title}
                initial={reduceMotion ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.55,
                  delay: reduceMotion ? 0 : index * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={reduceMotion ? {} : { y: -5 }}
                className="group relative"
              >
                {/* Ambient card glow */}
                <div className="absolute -inset-px rounded-[20px] bg-gradient-to-br from-[#e9a34b]/30 via-transparent to-[#e9a34b]/[0.08] opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-100" />

                <div className="relative h-full overflow-hidden rounded-[19px] border border-[#38372f] bg-gradient-to-br from-[#24241f] via-[#1c1d19] to-[#191a17] p-5 transition-all duration-500 group-hover:border-[#e9a34b]/50 group-hover:shadow-[0_15px_40px_rgba(0,0,0,0.25)] sm:p-6">

                  {/* Top accent */}
                  <div className="absolute left-0 top-0 h-[2px] w-16 bg-gradient-to-r from-[#e9a34b] to-transparent transition-all duration-500 group-hover:w-full" />

                  {/* Subtle background glow */}
                  <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#e9a34b]/[0.045] blur-[65px] transition-all duration-500 group-hover:bg-[#e9a34b]/[0.11]" />

                  <div className="relative">
                    <div className="mb-6 flex items-center gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#e9a34b]/25 bg-gradient-to-br from-[#e9a34b]/20 to-[#e9a34b]/[0.04] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-all duration-300 group-hover:border-[#e9a34b]/50 group-hover:shadow-[0_0_22px_rgba(233,163,75,0.12)]">
                        <Icon
                          size={22}
                          strokeWidth={1.8}
                          className="text-[#efb363] transition-transform duration-300 group-hover:scale-110"
                        />
                      </div>

                      <h3 className="text-base font-semibold text-[#f2f0e9] sm:text-lg">
                        {group.title}
                      </h3>
                    </div>

                    {/* Skill chips */}
                    <div className="flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <motion.span
                          key={skill}
                          whileHover={reduceMotion ? {} : { y: -2 }}
                          className="cursor-default rounded-lg border border-[#454238] bg-[#292820] px-3 py-2 text-xs font-medium text-[#d5d0c4] transition-all duration-200 hover:border-[#e9a34b]/55 hover:bg-[#3a3022] hover:text-[#f5c17e]"
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile category selector */}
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

          {/* Swipeable category wheel */}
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

          {/* Active skills panel */}
          <div className="relative mt-3 min-h-[190px] overflow-hidden rounded-[20px] border border-[#49402e] bg-gradient-to-br from-[#28251e] via-[#1e1f1a] to-[#191a17] p-5">
            <div className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full bg-[#e9a34b]/[0.09] blur-[65px]" />

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeCategory}
                initial={reduceMotion ? false : { opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduceMotion ? {} : { opacity: 0, x: -12 }}
                transition={{ duration: reduceMotion ? 0 : 0.25 }}
                className="relative"
              >
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#e9a34b]/30 bg-[#e9a34b]/[0.12]">
                    <ActiveIcon size={22} className="text-[#e9a34b]" />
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

          {/* Category position indicators */}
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
