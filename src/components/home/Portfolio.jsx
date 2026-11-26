"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  FolderKanban,
  Sparkles,
} from "lucide-react";
import { handleSectionLinkClick } from "@/utils/scrollToSection";

const projects = [
  {
    number: "01",
    title: "Digital Transformation",
    category: "Enterprise Solutions",
    description:
      "Modern digital platforms designed to streamline operations, improve customer experiences, and support long-term business growth.",
    technologies: ["Strategy", "Engineering", "Cloud"],
    size: "large",
  },
  {
    number: "02",
    title: "Intelligent Systems",
    category: "AI & Automation",
    description:
      "Intelligent technology solutions that use automation and AI to improve decision-making and operational efficiency.",
    technologies: ["AI", "Automation", "Data"],
    size: "small",
  },
  {
    number: "03",
    title: "Product Engineering",
    category: "Digital Products",
    description:
      "Scalable digital products built from concept to production with modern architecture, intuitive experiences, and reliable engineering.",
    technologies: ["Product", "UX", "Development"],
    size: "small",
  },
  {
    number: "04",
    title: "Cloud Modernization",
    category: "Cloud & Infrastructure",
    description:
      "Future-ready cloud solutions focused on scalability, performance, reliability, and streamlined deployment.",
    technologies: ["Cloud", "DevOps", "Architecture"],
    size: "large",
  },
];

export default function Portfolio() {
  return (
    <section
      id="portfolio"
      className="relative overflow-hidden bg-[#06111F] py-28 sm:py-32 lg:py-36"
    >
      {/* Background */}
      <div className="pointer-events-none absolute left-1/2 top-[35%] h-[650px] w-[650px] -translate-x-1/2 rounded-full bg-[#37BBEF]/[0.025] blur-[150px]" />

      <div className="pointer-events-none absolute -left-[180px] bottom-[10%] h-[420px] w-[420px] rounded-full bg-[#2563EB]/[0.03] blur-[130px]" />

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(55,187,239,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(55,187,239,0.12) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-3xl">
            <div className="mb-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#1B344D] bg-[#0B1A2B]/70 px-4 py-2 backdrop-blur-md">
                <Sparkles size={13} className="text-[#37BBEF]" />

                <span className="text-[10px] font-medium tracking-[0.2em] text-[#9CA3AF] uppercase sm:text-[11px]">
                  Selected Work
                </span>
              </div>
            </div>

            <h2 className="text-3xl font-semibold tracking-[-0.035em] text-[#F9F8F9] sm:text-4xl lg:text-5xl">
              Solutions Built for
              <span className="ml-2 bg-gradient-to-r from-[#37BBEF] to-[#2E8DCA] bg-clip-text text-transparent">
                Real Impact
              </span>
            </h2>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-[#8E939C] sm:text-base">
              Explore how technology, engineering, and innovation come together
              to solve complex business challenges.
            </p>
          </div>

          <a
            href="#contact"
            onClick={(event) => handleSectionLinkClick(event, "#contact")}
            className="group inline-flex w-fit items-center gap-2 text-xs font-semibold text-[#37BBEF] transition-colors duration-300 hover:text-[#55C9F4]"
          >
            Discuss your project
            <ArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </motion.div>

        {/* Project Grid */}
        <div className="mt-14 grid gap-4 lg:grid-cols-2">
          {projects.map((project, index) => (
            <motion.article
              key={project.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.65,
                delay: index * 0.1,
              }}
              className={`group relative overflow-hidden rounded-3xl border border-[#1B344D] bg-[#0A192A]/70 backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:border-[#37BBEF]/35 hover:bg-[#0D1D30] hover:shadow-[0_30px_90px_rgba(0,0,0,0.25)] ${
                project.size === "large" ? "min-h-[370px]" : "min-h-[330px]"
              }`}
            >
              {/* Background glow */}
              <div className="pointer-events-none absolute -right-32 -top-32 h-64 w-64 rounded-full bg-[#37BBEF]/[0.04] blur-[70px] transition-all duration-500 group-hover:bg-[#37BBEF]/[0.1]" />

              {/* Decorative lines */}
              <div className="pointer-events-none absolute right-0 top-0 h-32 w-32 opacity-30">
                <div className="absolute right-8 top-8 h-16 w-16 rounded-full border border-[#37BBEF]/20" />
                <div className="absolute right-4 top-4 h-24 w-24 rounded-full border border-[#37BBEF]/10" />
              </div>

              <div className="relative flex h-full min-h-[inherit] flex-col p-7 sm:p-9">
                {/* Top */}
                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#37BBEF]/20 bg-[#37BBEF]/10 text-[#37BBEF] transition-all duration-300 group-hover:border-[#37BBEF]/40 group-hover:bg-[#37BBEF]/15">
                    <FolderKanban size={20} strokeWidth={1.8} />
                  </div>

                  <span className="text-[10px] font-semibold tracking-[0.2em] text-[#526273]">
                    {project.number}
                  </span>
                </div>

                {/* Content */}
                <div className="mt-auto pt-16">
                  <span className="text-[9px] font-semibold tracking-[0.18em] text-[#37BBEF] uppercase">
                    {project.category}
                  </span>

                  <h3 className="mt-2 text-2xl font-semibold tracking-[-0.025em] text-[#F9F8F9] transition-colors duration-300 group-hover:text-[#37BBEF] sm:text-3xl">
                    {project.title}
                  </h3>

                  <p className="mt-4 max-w-xl text-xs leading-6 text-[#8E939C] sm:text-sm">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full border border-[#1B344D] bg-[#081522] px-3 py-1.5 text-[9px] font-medium text-[#7F8995] transition-all duration-300 group-hover:border-[#23465F]"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>

                {/* View project */}
                <div className="absolute bottom-7 right-7 sm:bottom-9 sm:right-9">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#1B344D] text-[#647180] transition-all duration-300 group-hover:border-[#37BBEF]/40 group-hover:bg-[#37BBEF]/10 group-hover:text-[#37BBEF]">
                    <ExternalLink
                      size={16}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </div>
                </div>

                {/* Bottom accent */}
                <div className="absolute bottom-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-[#37BBEF]/0 to-transparent transition-all duration-500 group-hover:via-[#37BBEF]/40" />
              </div>
            </motion.article>
          ))}
        </div>

        {/* Bottom statement */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mt-10 flex flex-col items-center justify-between gap-5 rounded-2xl border border-[#1B344D] bg-[#0A192A]/50 px-6 py-6 text-center backdrop-blur-md sm:flex-row sm:text-left"
        >
          <div>
            <p className="text-sm font-medium text-[#F9F8F9]">
              Have a challenge worth solving?
            </p>

            <p className="mt-1 text-xs text-[#8E939C]">
              Let's turn your idea into a scalable digital solution.
            </p>
          </div>

          <a
            href="#contact"
            onClick={(event) => handleSectionLinkClick(event, "#contact")}
            className="group inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#37BBEF] px-5 py-3 text-xs font-semibold text-[#071321] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#55C9F4] hover:shadow-[0_0_35px_rgba(55,187,239,0.2)]"
          >
            Start a Conversation
            <ArrowUpRight
              size={15}
              strokeWidth={2.5}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
