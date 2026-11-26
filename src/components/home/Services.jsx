"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BrainCircuit,
  Cloud,
  Code2,
  Database,
  Layers3,
  LineChart,
  Sparkles,
  Workflow,
} from "lucide-react";
import { handleSectionLinkClick } from "@/utils/scrollToSection";

const services = [
  {
    number: "01",
    icon: Code2,
    title: "App Development",
    description:
      "Build powerful, responsive applications designed around your business requirements and user needs.",
    tags: ["Web Apps", "Mobile", "Custom Solutions"],
  },
  {
    number: "02",
    icon: Layers3,
    title: "Product Development",
    description:
      "Turn ideas into scalable digital products with modern engineering, thoughtful UX, and reliable architecture.",
    tags: ["MVP", "Product Design", "Scalability"],
  },
  {
    number: "03",
    icon: BrainCircuit,
    title: "Artificial Intelligence",
    description:
      "Leverage AI and intelligent automation to create smarter experiences, optimize operations, and unlock new possibilities.",
    tags: ["AI Solutions", "Automation", "Intelligent Systems"],
  },
  {
    number: "04",
    icon: Workflow,
    title: "Software Development",
    description:
      "Develop secure and maintainable software solutions tailored to your organization's technical and operational needs.",
    tags: ["Enterprise", "APIs", "Integrations"],
  },
  {
    number: "05",
    icon: Cloud,
    title: "Cloud & DevOps",
    description:
      "Build reliable cloud infrastructure and streamlined deployment workflows for faster, safer, and scalable delivery.",
    tags: ["Cloud", "DevOps", "Infrastructure"],
  },
  {
    number: "06",
    icon: LineChart,
    title: "IT Consulting",
    description:
      "Get strategic technology guidance to solve complex challenges, modernize systems, and accelerate digital transformation.",
    tags: ["Strategy", "Architecture", "Transformation"],
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#06111F] py-28 sm:py-32 lg:py-36"
    >
      {/* Background atmosphere */}
      <div className="pointer-events-none absolute left-1/2 top-[35%] h-[650px] w-[650px] -translate-x-1/2 rounded-full bg-[#37BBEF]/[0.025] blur-[150px]" />

      <div className="pointer-events-none absolute -left-[180px] bottom-[10%] h-[420px] w-[420px] rounded-full bg-[#2563EB]/[0.035] blur-[130px]" />

      <div className="pointer-events-none absolute -right-[180px] top-[15%] h-[420px] w-[420px] rounded-full bg-[#37BBEF]/[0.03] blur-[130px]" />

      {/* Grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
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
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mb-5 flex justify-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#1B344D] bg-[#0B1A2B]/70 px-4 py-2 backdrop-blur-md">
              <Sparkles size={13} className="text-[#37BBEF]" />

              <span className="text-[10px] font-medium tracking-[0.2em] text-[#9CA3AF] uppercase sm:text-[11px]">
                What We Do
              </span>
            </div>
          </div>

          <h2 className="text-3xl font-semibold tracking-[-0.035em] text-[#F9F8F9] sm:text-4xl lg:text-5xl">
            Our
            <span className="ml-2 bg-gradient-to-r from-[#37BBEF] to-[#2E8DCA] bg-clip-text text-transparent">
              Services
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#8E939C] sm:text-base">
            Comprehensive technology solutions designed to help businesses
            build, scale, and succeed in the digital future.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.article
                key={service.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                }}
                whileHover={{ y: -7 }}
                className="group relative min-h-[300px] overflow-hidden rounded-2xl border border-[#1B344D] bg-[#0A192A]/70 p-6 backdrop-blur-md transition-all duration-500 hover:border-[#37BBEF]/35 hover:bg-[#0D1D30] hover:shadow-[0_25px_80px_rgba(0,0,0,0.22)]"
              >
                {/* Card glow */}
                <div className="pointer-events-none absolute -right-24 -top-24 h-48 w-48 rounded-full bg-[#37BBEF]/[0.045] blur-3xl transition-all duration-500 group-hover:bg-[#37BBEF]/[0.1]" />

                {/* Animated corner */}
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "35%" }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.8,
                    delay: index * 0.08 + 0.2,
                  }}
                  className="absolute left-0 top-0 h-px bg-gradient-to-r from-[#37BBEF] to-transparent"
                />

                {/* Top */}
                <div className="relative flex items-start justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#37BBEF]/20 bg-[#37BBEF]/10 text-[#37BBEF] transition-all duration-300 group-hover:border-[#37BBEF]/40 group-hover:bg-[#37BBEF]/15 group-hover:shadow-[0_0_25px_rgba(55,187,239,0.1)]">
                    <Icon size={20} strokeWidth={1.8} />
                  </div>

                  <span className="text-[10px] font-semibold tracking-[0.18em] text-[#526273]">
                    {service.number}
                  </span>
                </div>

                {/* Content */}
                <div className="relative mt-7">
                  <h3 className="text-lg font-semibold tracking-tight text-[#F9F8F9] transition-colors duration-300 group-hover:text-[#37BBEF]">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-xs leading-6 text-[#8E939C]">
                    {service.description}
                  </p>
                </div>

                {/* Tags */}
                <div className="relative mt-6 flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#1B344D] bg-[#081522] px-2.5 py-1 text-[9px] font-medium text-[#7F8995] transition-colors duration-300 group-hover:border-[#23465F] group-hover:text-[#9FA9B5]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Arrow */}
                <div className="absolute bottom-6 right-6 flex h-8 w-8 items-center justify-center rounded-full border border-[#1B344D] text-[#647180] transition-all duration-300 group-hover:border-[#37BBEF]/40 group-hover:bg-[#37BBEF]/10 group-hover:text-[#37BBEF]">
                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative mt-8 overflow-hidden rounded-2xl border border-[#1B344D] bg-[#0A192A]/65 p-6 backdrop-blur-xl sm:p-8"
        >
          {/* CTA glow */}
          <div className="pointer-events-none absolute right-[-10%] top-1/2 h-56 w-56 -translate-y-1/2 rounded-full bg-[#37BBEF]/[0.06] blur-[90px]" />

          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <Database size={16} className="text-[#37BBEF]" />

                <span className="text-[10px] font-semibold tracking-[0.18em] text-[#37BBEF] uppercase">
                  Need a Custom Solution?
                </span>
              </div>

              <h3 className="mt-2 text-lg font-semibold text-[#F9F8F9] sm:text-xl">
                Let's build something exceptional together.
              </h3>

              <p className="mt-1 text-xs leading-6 text-[#8E939C]">
                Tell us about your challenge and we'll explore the right
                technology approach for your business.
              </p>
            </div>

            <a
              href="#contact"
              onClick={(event) => handleSectionLinkClick(event, "#contact")}
              className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#37BBEF] px-5 py-3 text-xs font-semibold text-[#071321] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#55C9F4] hover:shadow-[0_0_35px_rgba(55,187,239,0.22)]"
            >
              Start a Project
              <ArrowUpRight
                size={15}
                strokeWidth={2.5}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
