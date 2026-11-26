"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BrainCircuit,
  Check,
  Code2,
  Globe2,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import { handleSectionLinkClick } from "@/utils/scrollToSection";

const highlights = [
  {
    icon: BrainCircuit,
    title: "Our Mission",
    description:
      "To deliver innovative technology solutions that help businesses grow, adapt, and compete in a rapidly evolving digital world.",
  },
  {
    icon: Target,
    title: "Our Vision",
    description:
      "To be a trusted provider of intelligent digital solutions that shape the future of technology and business.",
  },
  {
    icon: Users,
    title: "Our Values",
    description:
      "Innovation, reliability, excellence, and client success are at the heart of everything we do.",
  },
];

const capabilities = [
  "Scalable digital solutions",
  "AI-powered innovation",
  "Modern product engineering",
  "Cloud-ready architecture",
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#06111F] py-28 sm:py-32 lg:py-36"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute left-[-15%] top-[25%] h-[500px] w-[500px] rounded-full bg-[#37BBEF]/[0.035] blur-[140px]" />

      <div className="pointer-events-none absolute right-[-12%] bottom-[5%] h-[450px] w-[450px] rounded-full bg-[#2563EB]/[0.035] blur-[140px]" />

      {/* Subtle grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(55,187,239,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(55,187,239,0.12) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "linear-gradient(to bottom, transparent, black 20%, black 80%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent, black 20%, black 80%, transparent)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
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
                About Hellenic Solutions
              </span>
            </div>
          </div>

          <h2 className="text-3xl font-semibold tracking-[-0.035em] text-[#F9F8F9] sm:text-4xl lg:text-5xl">
            Technology That Turns
            <span className="ml-2 bg-gradient-to-r from-[#37BBEF] to-[#2E8DCA] bg-clip-text text-transparent">
              Ideas Into Impact
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#8E939C] sm:text-base">
            Hellenic Solutions is a technology-driven company focused on
            building intelligent, scalable, and future-ready digital experiences
            for modern businesses.
          </p>
        </motion.div>

        {/* Main About Content */}
        <div className="mt-16 grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
          >
            {/* Large visual */}
            <div className="relative overflow-hidden rounded-3xl border border-[#1B344D] bg-[#0A192A]/80 p-7 shadow-[0_30px_100px_rgba(0,0,0,0.2)] sm:p-9">
              {/* Decorative circles */}
              <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full border border-[#37BBEF]/10" />

              <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full border border-[#37BBEF]/10" />

              <div className="absolute bottom-[-100px] left-[-100px] h-64 w-64 rounded-full bg-[#37BBEF]/[0.04] blur-3xl" />

              {/* Icon */}
              <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-[#37BBEF]/20 bg-[#37BBEF]/10 text-[#37BBEF]">
                <Code2 size={25} strokeWidth={1.8} />
              </div>

              <div className="relative mt-9">
                <span className="text-[10px] font-semibold tracking-[0.2em] text-[#37BBEF] uppercase">
                  Who We Are
                </span>

                <h3 className="mt-4 max-w-xl text-2xl font-semibold leading-tight tracking-[-0.025em] text-[#F9F8F9] sm:text-3xl">
                  Building digital experiences for the businesses of tomorrow.
                </h3>

                <p className="mt-5 max-w-xl text-sm leading-7 text-[#8E939C]">
                  We combine modern engineering, intelligent technologies, and
                  product thinking to create digital solutions designed around
                  real business needs.
                </p>

                <p className="mt-4 max-w-xl text-sm leading-7 text-[#8E939C]">
                  From software and product development to AI, cloud, and
                  consulting, our approach focuses on creating solutions that
                  are reliable, scalable, and built for long-term growth.
                </p>
              </div>

              {/* Capability list */}
              <div className="relative mt-8 grid gap-3 sm:grid-cols-2">
                {capabilities.map((item, index) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.08,
                    }}
                    className="flex items-center gap-2.5 text-xs text-[#B5BBC4]"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#37BBEF]/10 text-[#37BBEF]">
                      <Check size={11} strokeWidth={3} />
                    </span>
                    {item}
                  </motion.div>
                ))}
              </div>

              {/* Bottom accent */}
              <div className="absolute bottom-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-[#37BBEF]/30 to-transparent" />
            </div>
          </motion.div>

          {/* Right */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="space-y-4"
          >
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.12,
                  }}
                  whileHover={{ y: -4 }}
                  className="group relative overflow-hidden rounded-2xl border border-[#1B344D] bg-[#0A192A]/65 p-6 backdrop-blur-md transition-all duration-300 hover:border-[#37BBEF]/30 hover:bg-[#0D1D30]"
                >
                  {/* Hover glow */}
                  <div className="pointer-events-none absolute -right-16 -top-16 h-32 w-32 rounded-full bg-[#37BBEF]/[0.06] blur-2xl transition-opacity duration-300 group-hover:bg-[#37BBEF]/[0.1]" />

                  <div className="relative flex gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#37BBEF]/20 bg-[#37BBEF]/10 text-[#37BBEF] transition-all duration-300 group-hover:border-[#37BBEF]/40 group-hover:bg-[#37BBEF]/15">
                      <Icon size={19} />
                    </div>

                    <div>
                      <h3 className="text-sm font-semibold text-[#F9F8F9]">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-xs leading-6 text-[#8E939C]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}

            {/* Small CTA */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="pt-3"
            >
              <a
                href="#services"
                onClick={(event) => handleSectionLinkClick(event, "#services")}
                className="group inline-flex items-center gap-2 text-xs font-semibold text-[#37BBEF] transition-colors duration-300 hover:text-[#55C9F4]"
              >
                Explore what we do
                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-16 grid grid-cols-2 overflow-hidden rounded-2xl border border-[#1B344D] bg-[#0A192A]/55 backdrop-blur-xl sm:grid-cols-4"
        >
          {[
            { value: "500+", label: "Projects Delivered", icon: Code2 },
            { value: "200+", label: "Happy Clients", icon: Users },
            { value: "50+", label: "Team Experts", icon: BrainCircuit },
            { value: "25+", label: "Countries Served", icon: Globe2 },
          ].map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className={`group flex items-center gap-3 px-5 py-5 sm:justify-center sm:px-6 sm:py-6 ${
                  index !== 3
                    ? "border-b border-[#1B344D] sm:border-b-0 sm:border-r"
                    : ""
                } ${index === 1 ? "border-l border-[#1B344D] sm:border-l-0" : ""} ${
                  index === 3 ? "border-l border-[#1B344D] sm:border-l-0" : ""
                }`}
              >
                <Icon size={17} className="hidden text-[#37BBEF] sm:block" />

                <div>
                  <p className="text-xl font-semibold text-[#37BBEF] sm:text-2xl">
                    {item.value}
                  </p>

                  <p className="mt-0.5 text-[10px] text-[#8E939C] sm:text-xs">
                    {item.label}
                  </p>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
