
"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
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
    category: "Developer Tool",
    description:
      "A Dockerized, scenario-based environment to practise Git workflows through a real terminal, with automated validation and isolated environments.",
    technologies: ["Next.js", "Node.js", "Docker", "xterm.js"],
    image: "/images/projects/git-workflow-simulator.png",
    github: "",
    demo: "",
    icon: Terminal,
  },
  {
    title: "AI Job & Skill Navigator",
    category: "AI / Career Tech",
    description:
      "A multi-agent AI system that analyses job opportunities, identifies skill gaps, and generates personalised learning roadmaps using live job data.",
    technologies: ["React", "Flask", "Groq", "Adzuna API"],
    image: "/images/projects/ai-job-navigator.png",
    github: "",
    demo: "",
    icon: BriefcaseBusiness,
  },
  {
    title: "FinePrint",
    category: "Developer Tool",
    description:
      "A release-note verification tool that compares release notes against actual code changes to identify inconsistencies and potential issues.",
    technologies: ["Next.js", "GitHub API", "TypeScript", "Diff Analysis"],
    image: "/images/projects/fineprint.png",
    github: "",
    demo: "",
    icon: FileCheck2,
  },
  {
    title: "ScamCheck",
    category: "AI / Security",
    description:
      "A tool that analyses job and internship postings for suspicious patterns and warning signs to help identify potentially fraudulent opportunities.",
    technologies: ["React", "Flask", "Python", "Groq"],
    image: "/images/projects/scamcheck.png",
    github: "",
    demo: "",
    icon: ShieldCheck,
  },
  {
    title: "Team Project",
    category: "Collaborative Project",
    description:
      "A collaborative project currently in development. More details will be added as the project progresses.",
    technologies: ["Coming Soon"],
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
  const [imageFailed, setImageFailed] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const Icon = project.icon;

  const showImage = Boolean(project.image) && !imageFailed;

  return (
    <motion.article
      initial={
        shouldReduceMotion
          ? { opacity: 1 }
          : { opacity: 0, y: 28 }
      }
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.55,
        delay: shouldReduceMotion ? 0 : index * 0.08,
        ease: "easeOut",
      }}
      whileHover={shouldReduceMotion ? undefined : { y: -5 }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#30312b] bg-[#191a17] transition-colors duration-300 hover:border-[#e9a34b]/50"
    >
      {/* Project image */}
      <div className="relative aspect-[16/9] overflow-hidden border-b border-[#30312b] bg-[#20211d]">
        {showImage ? (
          <Image
            src={project.image}
            alt={`${project.title} project screenshot`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="relative flex h-full items-center justify-center overflow-hidden">
            <div className="absolute inset-0 opacity-[0.08]">
              <div
                className="h-full w-full"
                style={{
                  backgroundImage:
                    "linear-gradient(#e9a34b 1px, transparent 1px), linear-gradient(90deg, #e9a34b 1px, transparent 1px)",
                  backgroundSize: "32px 32px",
                }}
              />
            </div>

            <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-[#e9a34b]/20 bg-[#191a17] text-[#e9a34b]">
              <Icon size={30} strokeWidth={1.4} />
            </div>

            {project.placeholder && (
              <span className="absolute bottom-4 text-xs tracking-wide text-[#a09f95]">
                Project details coming soon
              </span>
            )}
          </div>
        )}

        <div className="absolute left-4 top-4 rounded-full border border-white/10 bg-[#111210]/85 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#e9a34b] backdrop-blur-sm">
          {project.category}
        </div>
      </div>

      {/* Project details */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-3 flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold tracking-tight text-[#f2f0e9] transition-colors duration-300 group-hover:text-[#e9a34b]">
            {project.title}
          </h3>

          <Icon
            size={19}
            strokeWidth={1.6}
            className="mt-1 shrink-0 text-[#e9a34b]"
          />
        </div>

        <p className="mb-5 text-sm leading-7 text-[#a09f95]">
          {project.description}
        </p>

        <div className="mb-6 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-md border border-[#30312b] bg-[#20211d] px-2.5 py-1.5 text-[11px] text-[#c5c2b8]"
            >
              {technology}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-3 border-t border-[#30312b] pt-4">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[#3a3b34] px-3.5 py-2.5 text-xs font-medium text-[#f2f0e9] transition-all duration-300 hover:border-[#e9a34b]/60 hover:text-[#e9a34b]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.09.67-3.74-1.31-3.74-1.31-.51-1.29-1.23-1.63-1.23-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.71-1.49-2.47-.28-5.06-1.24-5.06-5.5 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.45 3.05-1.15 3.05-1.15.61 1.53.23 2.67.11 2.95.72.78 1.15 1.78 1.15 3 0 4.27-2.6 5.21-5.08 5.49.4.35.76 1.02.76 2.06v3.06c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
              </svg>
              Source Code
              <ArrowUpRight size={14} />
            </a>
          )}

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#e9a34b] px-3.5 py-2.5 text-xs font-semibold text-[#17130d] transition-colors duration-300 hover:bg-[#f5b866]"
            >
              Live Demo
              <ExternalLink size={14} />
            </a>
          )}
        </div>
      </div>

      <div className="h-[2px] w-0 bg-[#e9a34b] transition-all duration-500 group-hover:w-full" />
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-8 sm:py-10">
      <div className="mx-auto w-[min(1460px,calc(100%-48px))]">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-9 sm:mb-12"
        >
          <p className="section-label mb-3">04 / PROJECTS</p>

          <h2 className="mb-3 text-3xl font-semibold tracking-tight text-[#f2f0e9] sm:text-4xl">
            Engineering in Practice
          </h2>

          <p className="max-w-2xl text-sm leading-7 text-[#a09f95] sm:text-base">
            Building software, exploring ideas, and solving problems through code.
          </p>
        </motion.div>

        {/* First row: three projects */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {projects.slice(0, 3).map((project, index) => (
            <div key={project.title} className="lg:col-span-2">
              <ProjectCard project={project} index={index} />
            </div>
          ))}
        </div>

        {/* Second row: two centered projects */}
        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {projects.slice(3).map((project, index) => (
            <div
              key={project.title}
              className={`lg:col-span-2 ${
                index === 0 ? "lg:col-start-2" : "lg:col-start-4"
              }`}
            >
              <ProjectCard project={project} index={index + 3} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
