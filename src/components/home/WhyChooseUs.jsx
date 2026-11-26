"use client";

import { motion } from "framer-motion";
import { handleSectionLinkClick } from "@/utils/scrollToSection";
import {
  ArrowUpRight,
  BrainCircuit,
  CheckCircle2,
  Cloud,
  Code2,
  Layers3,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react";

const advantages = [
  {
    icon: BrainCircuit,
    title: "Intelligent Engineering",
    description:
      "We combine modern software engineering with AI-driven capabilities to build smarter, more efficient digital solutions.",
  },
  {
    icon: Layers3,
    title: "Scalable Architecture",
    description:
      "Our solutions are designed with scalability in mind, allowing businesses to evolve without rebuilding their technology foundation.",
  },
  {
    icon: Cloud,
    title: "Cloud-Ready Solutions",
    description:
      "Modern cloud architecture helps businesses improve flexibility, reliability, performance, and operational efficiency.",
  },
  {
    icon: ShieldCheck,
    title: "Secure by Design",
    description:
      "Security, reliability, and maintainability are considered throughout the engineering lifecycle rather than added at the end.",
  },
];

const capabilities = [
  "Business-focused technology strategy",
  "Modern frontend and backend engineering",
  "AI and intelligent automation",
  "Cloud-native architecture",
  "Scalable product development",
  "Long-term technical support",
];

export default function WhyChooseUs() {
  return (
    <section
      id="technology"
      className="relative overflow-hidden bg-[#06111F] py-24 sm:py-28 lg:py-32"
    >
      {/* Background Grid */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.18]">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(55,187,239,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(55,187,239,0.08)_1px,transparent_1px)] bg-[size:72px_72px]" />
      </div>

      {/* Ambient Glows */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#1677B8]/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-[500px] w-[500px] rounded-full bg-[#37BBEF]/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#1B344D] bg-[#0B1C2E]/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#37BBEF]">
            <Sparkles size={14} />
            Why Hellenic Solutions
          </div>

          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
            Technology Built for{" "}
            <span className="text-[#37BBEF]">What&apos;s Next</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#8FA4B8] sm:text-base">
            We combine engineering expertise, intelligent technologies, and
            business thinking to create digital solutions that are built to
            perform today and scale tomorrow.
          </p>
        </motion.div>

        {/* Advantage Cards */}
        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {advantages.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                whileHover={{ y: -8 }}
                className="group relative overflow-hidden rounded-2xl border border-[#17314A] bg-[#0A1929]/80 p-6 transition-all duration-500 hover:border-[#37BBEF]/50 hover:bg-[#0C2033]"
              >
                {/* Card Glow */}
                <div className="pointer-events-none absolute -right-16 -top-16 h-32 w-32 rounded-full bg-[#37BBEF]/10 blur-3xl transition-all duration-500 group-hover:bg-[#37BBEF]/20" />

                <div className="relative">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-[#1D405D] bg-[#0D263B] text-[#37BBEF] transition-all duration-300 group-hover:border-[#37BBEF]/50 group-hover:bg-[#37BBEF]/10">
                    <Icon size={23} strokeWidth={1.8} />
                  </div>

                  <h3 className="text-lg font-semibold text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-[#8FA4B8]">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Lower Feature Panel */}
        <motion.div
          initial={{ opacity: 0, y: 45 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-6 overflow-hidden rounded-3xl border border-[#17314A] bg-[#091827]"
        >
          <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
            {/* Left */}
            <div className="relative p-7 sm:p-9 lg:p-12">
              <div className="pointer-events-none absolute -left-24 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-[#1677B8]/10 blur-[100px]" />

              <div className="relative">
                <div className="mb-5 flex items-center gap-3 text-[#37BBEF]">
                  <Code2 size={20} />
                  <span className="text-xs font-semibold uppercase tracking-[0.18em]">
                    Engineering Excellence
                  </span>
                </div>

                <h3 className="max-w-xl text-2xl font-semibold tracking-[-0.02em] text-white sm:text-3xl">
                  From complex challenges to{" "}
                  <span className="text-[#37BBEF]">
                    intelligent digital solutions.
                  </span>
                </h3>

                <p className="mt-5 max-w-xl text-sm leading-7 text-[#8FA4B8] sm:text-base">
                  Our approach brings strategy, design, engineering, and
                  technology together to create solutions that solve real
                  problems and deliver measurable business value.
                </p>

                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {capabilities.map((capability) => (
                    <div
                      key={capability}
                      className="flex items-start gap-3 text-sm text-[#C7D3DE]"
                    >
                      <CheckCircle2
                        size={17}
                        className="mt-0.5 shrink-0 text-[#37BBEF]"
                      />
                      <span>{capability}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right */}
            <div className="relative min-h-[360px] overflow-hidden border-t border-[#17314A] bg-[#071421] lg:border-l lg:border-t-0">
              {/* Decorative Lines */}
              <div className="absolute inset-0 opacity-40">
                <div className="absolute left-[18%] top-0 h-full w-px bg-gradient-to-b from-transparent via-[#1C5575] to-transparent" />
                <div className="absolute left-[50%] top-0 h-full w-px bg-gradient-to-b from-transparent via-[#1C5575] to-transparent" />
                <div className="absolute left-[82%] top-0 h-full w-px bg-gradient-to-b from-transparent via-[#1C5575] to-transparent" />
                <div className="absolute left-0 top-[28%] h-px w-full bg-gradient-to-r from-transparent via-[#1C5575] to-transparent" />
                <div className="absolute left-0 top-[60%] h-px w-full bg-gradient-to-r from-transparent via-[#1C5575] to-transparent" />
              </div>

              {/* Central Architecture Visual */}
              <div className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 24,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute inset-0 rounded-full border border-[#37BBEF]/20"
                />

                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{
                    duration: 18,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute inset-8 rounded-full border border-dashed border-[#37BBEF]/30"
                />

                <div className="absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl border border-[#37BBEF]/40 bg-[#0C2438] shadow-[0_0_60px_rgba(55,187,239,0.15)]">
                  <Workflow size={34} className="text-[#37BBEF]" />
                </div>

                <div className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#37BBEF] shadow-[0_0_18px_rgba(55,187,239,0.8)]" />
                <div className="absolute bottom-0 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#37BBEF] shadow-[0_0_18px_rgba(55,187,239,0.8)]" />
                <div className="absolute left-0 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-[#37BBEF] shadow-[0_0_18px_rgba(55,187,239,0.8)]" />
                <div className="absolute right-0 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-[#37BBEF] shadow-[0_0_18px_rgba(55,187,239,0.8)]" />
              </div>

              {/* Floating Labels */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute left-6 top-8 rounded-xl border border-[#1B405D] bg-[#0B1E30]/90 px-3 py-2 backdrop-blur-md"
              >
                <div className="flex items-center gap-2">
                  <Cloud size={15} className="text-[#37BBEF]" />
                  <span className="text-[11px] font-medium text-[#C7D3DE]">
                    Cloud
                  </span>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute right-6 top-14 rounded-xl border border-[#1B405D] bg-[#0B1E30]/90 px-3 py-2 backdrop-blur-md"
              >
                <div className="flex items-center gap-2">
                  <BrainCircuit size={15} className="text-[#37BBEF]" />
                  <span className="text-[11px] font-medium text-[#C7D3DE]">
                    AI
                  </span>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{
                  duration: 4.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute bottom-8 left-8 rounded-xl border border-[#1B405D] bg-[#0B1E30]/90 px-3 py-2 backdrop-blur-md"
              >
                <div className="flex items-center gap-2">
                  <Code2 size={15} className="text-[#37BBEF]" />
                  <span className="text-[11px] font-medium text-[#C7D3DE]">
                    Engineering
                  </span>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 7, 0] }}
                transition={{
                  duration: 3.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute bottom-14 right-7 rounded-xl border border-[#1B405D] bg-[#0B1E30]/90 px-3 py-2 backdrop-blur-md"
              >
                <div className="flex items-center gap-2">
                  <Sparkles size={15} className="text-[#37BBEF]" />
                  <span className="text-[11px] font-medium text-[#C7D3DE]">
                    Innovation
                  </span>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-10 flex justify-center"
        >
          <a
            href="#contact"
            onClick={(event) => handleSectionLinkClick(event, "#contact")}
            className="group inline-flex items-center gap-2 rounded-xl border border-[#1F4865] bg-[#0B1D2E] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:border-[#37BBEF]/60 hover:bg-[#0D263B]"
          >
            Build With Us
            <ArrowUpRight
              size={17}
              className="text-[#37BBEF] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
