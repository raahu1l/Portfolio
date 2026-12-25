
"use client";

import {
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  GitPullRequest,
  ExternalLink,
} from "lucide-react";
import { useSectionViewed } from "../lib/analytics";

const contributions = [
  {
    name: "freeCodeCamp",
    description:
      "Contributed curriculum improvements to make learning content clearer and more accurate.",
    repository: "freeCodeCamp/freeCodeCamp",
    repositoryUrl: "https://github.com/freeCodeCamp/freeCodeCamp",
    contributions: [
      {
        title: "Added missing preposition in cafe menu exercise",
        number: "#69201",
        url: "https://github.com/freeCodeCamp/freeCodeCamp/pull/69201",
      },
      {
        title: "Clarified semantic HTML lecture introductions",
        number: "#70154",
        url: "https://github.com/freeCodeCamp/freeCodeCamp/pull/70154",
      },
    ],
    tags: ["Curriculum", "HTML", "Documentation"],
  },
  {
    name: "Immich",
    description:
      "Fixed a navigation issue in Folder View so users return to their previous scroll position after viewing an asset.",
    repository: "immich-app/immich",
    repositoryUrl: "https://github.com/immich-app/immich",
    contributions: [
      {
        title: "Restore Folder View scroll position",
        number: "#31860",
        url: "https://github.com/immich-app/immich/pull/31860",
      },
    ],
    tags: ["Bug Fix", "Svelte", "Web"],
  },
];

export default function OpenSource() {
  useSectionViewed("open-source");
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="open-source" className="py-8 sm:py-10">
      <div className="mx-auto w-[min(1460px,calc(100%-48px))]">

        {/* Section heading */}
        <motion.div
          initial={
            shouldReduceMotion
              ? { opacity: 1 }
              : { opacity: 0, y: 15 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-9 sm:mb-12"
        >
          <p className="section-label mb-3">
            05 / OPEN SOURCE
          </p>

          <h2 className="mb-3 text-3xl font-semibold tracking-tight text-[#f2f0e9] sm:text-4xl">
            Contributing Beyond My Own Projects
          </h2>

          <p className="max-w-2xl text-sm leading-7 text-[#a09f95] sm:text-base">
            Improving existing software through bug fixes,
            documentation, and contributions to projects used
            by the developer community.
          </p>
        </motion.div>

        {/* Contribution cards */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {contributions.map((project, index) => (
            <motion.article
              key={project.name}
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 25 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.5,
                delay: shouldReduceMotion ? 0 : index * 0.12,
              }}
              whileHover={
                shouldReduceMotion ? undefined : { y: -5 }
              }
              className="group flex h-full flex-col rounded-2xl border border-[#30312b] bg-[#191a17] p-5 transition-colors duration-300 hover:border-[#e9a34b]/50 sm:p-7"
            >
              {/* Repository heading */}
              <div className="mb-5 flex items-start justify-between gap-4">
                <div>
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-[#e9a34b]/20 bg-[#e9a34b]/10 text-[#e9a34b]">
                    <GitPullRequest size={21} />
                  </div>

                  <h3 className="text-xl font-semibold tracking-tight text-[#f2f0e9] transition-colors group-hover:text-[#e9a34b]">
                    {project.name}
                  </h3>

                  <a
                    href={project.repositoryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1.5 text-xs text-[#a09f95] transition-colors hover:text-[#e9a34b]"
                  >
                    {project.repository}
                    <ArrowUpRight size={12} />
                  </a>
                </div>

                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#527d54]/30 bg-[#527d54]/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#9bc69c]">
                  <CheckCircle2 size={12} />
                  Merged
                </span>
              </div>

              <p className="mb-6 text-sm leading-7 text-[#a09f95]">
                {project.description}
              </p>

              {/* Pull requests */}
              <div className="mb-6">
                <p className="mb-3 text-[10px] font-bold uppercase tracking-[1.8px] text-[#e9a34b]">
                  Contributions
                </p>

                <div className="space-y-3">
                  {project.contributions.map((pr) => (
                    <a
                      key={pr.number}
                      href={pr.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/pr flex items-start justify-between gap-3 rounded-xl border border-[#30312b] bg-[#20211d] p-4 transition-all duration-300 hover:border-[#e9a34b]/40"
                    >
                      <div className="flex items-start gap-3">
                        <GitPullRequest
                          size={16}
                          className="mt-0.5 shrink-0 text-[#9bc69c]"
                        />

                        <div>
                          <p className="text-sm font-medium leading-6 text-[#e6e3da] transition-colors group-hover/pr:text-[#e9a34b]">
                            {pr.title}
                          </p>

                          <span className="mt-1 block text-xs text-[#85847b]">
                            Pull Request {pr.number}
                          </span>
                        </div>
                      </div>

                      <ArrowUpRight
                        size={16}
                        className="mt-0.5 shrink-0 text-[#85847b] transition-all group-hover/pr:-translate-y-0.5 group-hover/pr:translate-x-0.5 group-hover/pr:text-[#e9a34b]"
                      />
                    </a>
                  ))}
                </div>
              </div>

              {/* Technology / contribution tags */}
              <div className="mt-auto flex flex-wrap gap-2 border-t border-[#30312b] pt-5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-[#30312b] bg-[#20211d] px-2.5 py-1.5 text-[11px] text-[#c5c2b8]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Repository link */}
              <a
                href={project.repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-fit items-center gap-2 text-xs font-semibold text-[#e9a34b] transition-colors hover:text-[#f5b866]"
              >
                View Repository
                <ExternalLink size={13} />
              </a>

              <div className="mt-6 -mx-5 -mb-5 h-[2px] w-0 bg-[#e9a34b] transition-all duration-500 group-hover:w-[calc(100%+40px)] sm:-mx-7 sm:-mb-7 sm:group-hover:w-[calc(100%+56px)]" />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
