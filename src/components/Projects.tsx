
"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  FolderCode,
  Terminal,
  BriefcaseBusiness,
  FileCheck2,
  ShieldCheck,
} from "lucide-react";

const projects = [
  {
    title: "Git Workflow Simulator",
    category: "Tool · Learning",
    description:
      "A Dockerized, scenario-based platform to learn and practice real Git workflows in an interactive terminal.",
    technologies: ["Docker", "Node.js", "xterm.js", "Git"],
    image: "/images/projects/git-workflow-simulator.png",
    github: "",
    demo: "",
    icon: Terminal,
  },
  {
    title: "AI Job & Skill Navigator",
    category: "AI · Career",
    description:
      "A multi-agent AI system that discovers relevant jobs, analyzes skill gaps and generates personalized learning paths.",
    technologies: ["React", "Flask", "Groq", "Adzuna"],
    image: "/images/projects/ai-job-navigator.png",
    github: "",
    demo: "",
    icon: BriefcaseBusiness,
  },
  {
    title: "FinePrint",
    category: "Dev Tool · Release",
    description:
      "Verifies release notes against actual code changes to catch misleading messages and release issues.",
    technologies: ["Next.js", "GitHub API", "Diff", "CI"],
    image: "/images/projects/fineprint.png",
    github: "",
    demo: "",
    icon: FileCheck2,
  },
  {
    title: "ScamCheck",
    category: "AI · Security",
    description:
      "Analyzes suspicious job and internship postings to identify scam patterns and potential fraud.",
    technologies: ["React", "Flask", "Python", "Groq"],
    image: "/images/projects/scamcheck.png",
    github: "",
    demo: "",
    icon: ShieldCheck,
  },
  {
    title: "Team Project",
    category: "Collaboration",
    description:
      "Project overview, technologies and contributions will be added here.",
    technologies: ["Details coming soon"],
    image: "",
    github: "",
    demo: "",
    icon: FolderCode,
    placeholder: true,
  },
];

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[number];
  index: number;
}) {
  const reduceMotion = useReducedMotion();
  const [imageFailed, setImageFailed] = useState(false);
  const Icon = project.icon;

  const showPlaceholder = !project.image || imageFailed;

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 35, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: reduceMotion ? 0 : 0.7,
        delay: reduceMotion ? 0 : (index % 3) * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={reduceMotion ? {} : { y: -7 }}
      className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-[17px] border border-[#38372f] bg-[#191a17] transition-colors duration-500 hover:border-[#e9a34b]/60 hover:shadow-[0_18px_45px_rgba(0,0,0,0.3)]"
    >
      {/* Project image */}
      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#38372f] bg-[#20211d]">

        {!showPlaceholder ? (
          <Image
            src={project.image}
            alt={`${project.title} application screenshot`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            onError={() => setImageFailed(true)}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#29251e] via-[#1c1d19] to-[#252016]">

            <div className="absolute -right-10 -top-16 h-48 w-48 rounded-full bg-[#e9a34b]/10 blur-[70px] transition-all duration-700 group-hover:bg-[#e9a34b]/20" />

            <div className="absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage:
                  "linear-gradient(#e9a34b 1px, transparent 1px), linear-gradient(90deg, #e9a34b 1px, transparent 1px)",
                backgroundSize: "32px 32px",
              }}
            />

            <motion.div
              animate={reduceMotion ? {} : { y: [0, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-[#e9a34b]/30 bg-[#e9a34b]/[0.09] shadow-[0_0_35px_rgba(233,163,75,0.08)] transition-all duration-500 group-hover:border-[#e9a34b]/60 group-hover:bg-[#e9a34b]/[0.15]"
            >
              <Icon size={30} strokeWidth={1.5} className="text-[#e9a34b]" />
            </motion.div>

            <span className="absolute bottom-4 text-[10px] uppercase tracking-[2px] text-[#8e887b]">
              {project.placeholder ? "Coming soon" : "Project preview"}
            </span>
          </div>
        )}

        {/* Image overlay */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10 opacity-60 transition-opacity duration-500 group-hover:opacity-30" />

        {/* Category label */}
        <div className="absolute left-4 top-4 z-10">
          <span className="inline-flex rounded-md border border-[#e9a34b]/35 bg-[#171714]/90 px-3 py-1.5 text-[10px] font-semibold tracking-wide text-[#f0b45e] shadow-lg backdrop-blur-md">
            {project.category}
          </span>
        </div>
      </div>

      {/* Project details */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">

        <div className="flex items-center justify-between gap-2">
          <h3 className="text-base font-semibold tracking-tight text-[#f2f0e9] transition-colors duration-300 group-hover:text-[#efb363] sm:text-lg">
            {project.title}
          </h3>

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} source code`}
              className="rounded-lg p-2 text-[#aaa89f] transition-all duration-300 hover:bg-[#e9a34b]/10 hover:text-[#e9a34b]"
            >
              <ExternalLink size={17} />
            </a>
          )}
        </div>

        <p className="mt-2 min-h-[66px] text-[13px] leading-[1.7] text-[#aaa89f]">
          {project.description}
        </p>

        {/* Technology tags */}
        <div className="mt-4 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-[#403e35] bg-[#24241f] px-3 py-1.5 text-[10px] font-medium text-[#c9c5b9] transition-all duration-300 hover:border-[#e9a34b]/50 hover:bg-[#e9a34b]/[0.08] hover:text-[#efb363]"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Project links */}
        {(project.github || project.demo) && (
          <div className="mt-auto flex flex-wrap items-center gap-5 border-t border-[#35342e] pt-4 mt-5">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#e6e2d8] transition-colors hover:text-[#e9a34b]"
              >
                <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
                  <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.75-.24.75-.53v-2.07c-3.07.67-3.72-1.3-3.72-1.3-.5-1.28-1.23-1.62-1.23-1.62-1-.69.08-.68.08-.68 1.1.08 1.68 1.13 1.68 1.13.98 1.67 2.57 1.19 3.2.91.1-.71.39-1.19.7-1.46-2.45-.28-5.03-1.23-5.03-5.48 0-1.21.43-2.2 1.13-2.98-.11-.28-.49-1.41.11-2.94 0 0 .92-.29 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.43 3.03-1.14 3.03-1.14.6 1.53.22 2.66.11 2.94.71.78 1.13 1.77 1.13 2.98 0 4.26-2.58 5.19-5.04 5.47.4.35.75 1.02.75 2.06V22c0 .29.2.63.76.52A11.1 11.1 0 0 0 12 .9Z" />
                </svg>
                Source Code
                <ArrowUpRight size={13} />
              </a>
            )}

            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#e6e2d8] transition-colors hover:text-[#e9a34b]"
              >
                <ExternalLink size={14} />
                Live Demo
                <ArrowUpRight size={13} />
              </a>
            )}
          </div>
        )}
      </div>

      {/* Animated bottom accent */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: index * 0.1 }}
        className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-gradient-to-r from-[#e9a34b] via-[#e9a34b]/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
    </motion.article>
  );
}

export default function Projects() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="projects"
      className="relative overflow-hidden py-12 sm:py-16"
    >
      <div className="pointer-events-none absolute -right-40 top-20 -z-10 h-96 w-96 rounded-full bg-[#e9a34b]/[0.035] blur-[130px]" />

      <div className="mx-auto w-[min(1460px,calc(100%-48px))]">

        {/* Section heading */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: reduceMotion ? 0 : 0.65 }}
          className="mb-8 sm:mb-10"
        >
          <p className="section-label mb-3">
            04 / SELECTED WORK
          </p>

          <h2 className="text-2xl font-bold tracking-tight text-[#f2f0e9] sm:text-3xl">
            Projects I've Built
          </h2>

          <p className="mt-2 max-w-xl text-sm leading-6 text-[#aaa89f]">
            Practical tools, real problems, and things I've learned by building.
          </p>
        </motion.div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6 lg:gap-5">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className={`min-w-0 sm:col-span-1 lg:col-span-2 ${
                index === 3 ? "lg:col-start-2" : ""
              } ${
                index === 4 ? "sm:col-span-2 sm:mx-auto sm:w-1/2 lg:col-span-2 lg:col-start-4 lg:mx-0 lg:w-full" : ""
              }`}
            >
              <ProjectCard project={project} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
