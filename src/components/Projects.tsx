
"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  Terminal,
  BriefcaseBusiness,
  FileCheck2,
  ShieldCheck,
  Building2,
} from "lucide-react";
import { trackEvent, useSectionViewed } from "../lib/analytics";

const projects = [
  {
    title: "Git Workflow Simulator",
    category: "Developer Tool",
    description:
      "A Dockerized, scenario-based environment to practise Git workflows through a real terminal, with automated validation and isolated environments.",
    technologies: ["Next.js", "Node.js", "Docker", "xterm.js"],
    image: "/images/projects/git-workflow-simulator.png",
    github: "https://github.com/raahu1l/git-workflow-simulator",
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
    github: "https://github.com/raahu1l/Ai-job-Navigator",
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
    github: "https://github.com/raahu1l/FinePrint",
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
    github: "https://github.com/raahu1l/ScamCheck",
    demo: "",
    icon: ShieldCheck,
  },
  {
    title: "BORO",
    category: "Community Platform",
    description:
      "A community space-sharing platform designed to make underused local spaces discoverable and bookable, with role-based workflows, transparent reservations, and a reliability-based accountability system.",
    technologies: ["Node.js", "Express", "EJS", "Tailwind CSS"],
    image: "/images/projects/boro.png",
    github: "https://github.com/SAIRAJ41/BORO",
    demo: "",
    icon: Building2,
  },
];

type Project = (typeof projects)[number];

function ProjectVisual({
  project,
  desktop = false,
}: {
  project: Project;
  desktop?: boolean;
}) {
  const [imageFailed, setImageFailed] = useState(false);
  const Icon = project.icon;
  const showImage = Boolean(project.image) && !imageFailed;

  return (
    <div
      className={`relative overflow-hidden bg-[#20211d] ${
        desktop
          ? "aspect-[16/8] rounded-xl border border-[#30312b]"
          : "aspect-[16/9] border-b border-[#30312b]"
      }`}
    >
      {showImage ? (
        <Image
          src={project.image}
          alt={`${project.title} project screenshot`}
          fill
          sizes={
            desktop
              ? "(max-width: 1023px) 100vw, 42vw"
              : "(max-width: 640px) 100vw, 50vw"
          }
          className="object-cover"
          onError={() => setImageFailed(true)}
        />
      ) : (
        <div className="relative flex h-full items-center justify-center">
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
        </div>
      )}

      {!desktop && (
        <div className="absolute left-4 top-4 rounded-full border border-white/10 bg-[#111210]/85 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#e9a34b] backdrop-blur-sm">
          {project.category}
        </div>
      )}

      {desktop && (
        <div className="absolute left-3 top-3 rounded-md border border-white/10 bg-[#111210]/85 px-2.5 py-1.5 text-[9px] font-medium uppercase tracking-wider text-[#d0cec5] backdrop-blur-sm">
          {project.category}
        </div>
      )}
    </div>
  );
}

function SourceCodeButton({ project }: { project: Project }) {
  const enabled = Boolean(project.github);

  return (
    <a
      href={enabled ? project.github : undefined}
      target={enabled ? "_blank" : undefined}
      rel={enabled ? "noopener noreferrer" : undefined}
      aria-disabled={!enabled}
      onClick={(event) => {
        if (!enabled) {
          event.preventDefault();
          return;
        }
        trackEvent("project_github_clicked", {
          project_name: project.title,
          project_category: project.category,
          link_type: "github",
          destination: project.github,
        });
      }}
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-2 text-[11px] font-medium transition-colors ${
        enabled
          ? "border-[#3a3b34] text-[#f2f0e9] hover:border-[#e9a34b]/60 hover:text-[#e9a34b]"
          : "cursor-not-allowed border-[#30312b] text-[#77766e]"
      }`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-3.5 w-3.5"
        aria-hidden="true"
      >
        <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.09.67-3.74-1.31-3.74-1.31-.51-1.29-1.23-1.63-1.23-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.71-1.49-2.47-.28-5.06-1.24-5.06-5.5 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.45 3.05-1.15 3.05-1.15.61 1.53.23 2.67.11 2.95.72.78 1.15 1.78 1.15 3 0 4.27-2.6 5.21-5.08 5.49.4.35.76 1.02.76 2.06v3.06c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
      </svg>
      Source Code
      <ArrowUpRight size={12} />
    </a>
  );
}

function ProjectTechnologyRow({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#30312b] pt-4">
      <div className="flex min-w-0 flex-1 flex-wrap gap-2">
        {project.technologies.map((technology) => (
          <span
            key={technology}
            className="rounded-md border border-[#30312b] bg-[#20211d] px-2.5 py-1.5 text-[10px] text-[#c5c2b8]"
          >
            {technology}
          </span>
        ))}
      </div>
      <SourceCodeButton project={project} />
    </div>
  );
}

function MobileProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const shouldReduceMotion = useReducedMotion();
  const Icon = project.icon;

  return (
    <motion.article
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 28 }}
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
      <ProjectVisual project={project} />

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-3 flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold tracking-tight text-[#f2f0e9] transition-colors group-hover:text-[#e9a34b]">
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

        <div className="mt-auto">
          <ProjectTechnologyRow project={project} />
        </div>

        {project.demo && (
          <div className="mt-3">
            <a
              href={project.demo}
              onClick={() => trackEvent("project_demo_clicked", { project_name: project.title, project_category: project.category, link_type: "demo", destination: project.demo })}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#e9a34b] px-3.5 py-2.5 text-xs font-semibold text-[#17130d] transition-colors hover:bg-[#f5b866]"
            >
              Live Demo
              <ExternalLink size={14} />
            </a>
          </div>
        )}
      </div>

      <div className="h-[2px] w-0 bg-[#e9a34b] transition-all duration-500 group-hover:w-full" />
    </motion.article>
  );
}

export default function Projects() {
  useSectionViewed("projects");
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const activeProject = projects[activeIndex];
  const ActiveIcon = activeProject.icon;

  return (
    <section id="projects" className="py-8 sm:py-10">
      <div className="mx-auto w-[min(1460px,calc(100%-48px))]">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-7"
        >
          <p className="section-label">04 / PROJECTS</p>
        </motion.div>

        {/* Desktop split-panel */}
        <div className="hidden lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:items-start lg:gap-6 xl:gap-8">
          {/* Project selector */}
          <div className="min-w-0 border-y border-[#30312b]">
            {projects.map((project, index) => {
              const selected = activeIndex === index;

              return (
                <button
                  key={project.title}
                  type="button"
                  onClick={() => {
                    setActiveIndex(index);
                    trackEvent("project_clicked", { project_name: project.title, project_category: project.category });
                  }}
                  aria-pressed={selected}
                  className={`group relative flex w-full items-center justify-between gap-4 border-b border-[#30312b] px-4 py-6 text-left transition-colors duration-300 last:border-b-0 ${
                    selected
                      ? "bg-gradient-to-r from-[#e9a34b]/[0.09] to-transparent"
                      : "hover:bg-white/[0.025]"
                  }`}
                >
                  <span
                    className={`absolute bottom-3 left-0 top-3 w-[2px] ${
                      selected ? "bg-[#e9a34b]" : "bg-transparent"
                    }`}
                  />

                  <span className="min-w-0">
                    <span className="mb-2 flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.12em] text-[#a09f95]">
                      <span className={selected ? "text-[#e9a34b]" : ""}>
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {project.category}
                    </span>

                    <span
                      className={`block text-base font-semibold tracking-tight transition-colors xl:text-lg ${
                        selected
                          ? "text-[#f2f0e9]"
                          : "text-[#c5c2b8] group-hover:text-[#f2f0e9]"
                      }`}
                    >
                      {project.title}
                    </span>
                  </span>

                  <ArrowUpRight
                    size={17}
                    className={`shrink-0 transition-all duration-300 ${
                      selected
                        ? "text-[#e9a34b] opacity-100"
                        : "text-[#a09f95] opacity-0 group-hover:opacity-100"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Compact project preview */}
          <div className="min-w-0 rounded-2xl border border-[#30312b] bg-[#191a17] p-3 xl:p-4">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeProject.title}
                initial={
                  shouldReduceMotion
                    ? { opacity: 1 }
                    : { opacity: 0, y: 8 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: -6 }
                }
                transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
                className="flex flex-col"
              >
                <div className="mb-3">
                  <ProjectVisual project={activeProject} desktop />
                </div>

                <div className="mb-2 flex items-center gap-2.5">
                  <ActiveIcon
                    size={17}
                    strokeWidth={1.6}
                    className="shrink-0 text-[#e9a34b]"
                  />
                  <h3 className="text-base font-semibold tracking-tight text-[#f2f0e9] xl:text-lg">
                    {activeProject.title}
                  </h3>
                </div>

                <p className="mb-4 text-xs leading-6 text-[#c5c2b8] sm:text-sm">
                  {activeProject.description}
                </p>

                <ProjectTechnologyRow project={activeProject} />

                {activeProject.demo && (
                  <div className="mt-3">
                    <a
                      href={activeProject.demo}
                      onClick={() => trackEvent("project_demo_clicked", { project_name: activeProject.title, project_category: activeProject.category, link_type: "demo", destination: activeProject.demo })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#e9a34b] px-3.5 py-2.5 text-xs font-semibold text-[#17130d] transition-colors hover:bg-[#f5b866]"
                    >
                      Live Demo
                      <ExternalLink size={14} />
                    </a>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile and tablet: project cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:hidden">
          {projects.map((project, index) => (
            <MobileProjectCard
              key={project.title}
              project={project}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
