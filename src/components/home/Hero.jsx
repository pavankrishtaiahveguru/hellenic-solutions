"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Layers3,
  Sparkles,
} from "lucide-react";
import { handleSectionLinkClick } from "@/utils/scrollToSection";

const stats = [
  { value: "500+", label: "Projects Delivered" },
  { value: "200+", label: "Happy Clients" },
  { value: "50+", label: "Team Experts" },
  { value: "25+", label: "Countries Served" },
];

const floatingCards = [
  {
    icon: BrainCircuit,
    title: "AI & Intelligence",
    text: "Building smarter digital experiences",
    position: "right-[7%] top-[24%]",
    delay: 0.8,
  },
  {
    icon: Code2,
    title: "Digital Engineering",
    text: "Scalable solutions built to perform",
    position: "left-[6%] bottom-[25%]",
    delay: 1,
  },
  {
    icon: Layers3,
    title: "Product Innovation",
    text: "From concept to production",
    position: "right-[9%] bottom-[19%]",
    delay: 1.2,
  },
];

const particles = [
  { left: "8%", top: "22%", delay: 0 },
  { left: "17%", top: "48%", delay: 1.2 },
  { left: "27%", top: "17%", delay: 2 },
  { left: "38%", top: "28%", delay: 0.7 },
  { left: "61%", top: "20%", delay: 1.5 },
  { left: "72%", top: "42%", delay: 0.4 },
  { left: "83%", top: "24%", delay: 2.2 },
  { left: "91%", top: "57%", delay: 1 },
  { left: "14%", top: "72%", delay: 1.8 },
  { left: "31%", top: "78%", delay: 0.5 },
  { left: "68%", top: "75%", delay: 1.4 },
  { left: "86%", top: "78%", delay: 2.4 },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#06111F] pt-28"
    >
      {/* =========================================================
          BACKGROUND BASE
      ========================================================= */}

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(55,187,239,0.08),transparent_32%),radial-gradient(circle_at_10%_20%,rgba(37,99,235,0.07),transparent_28%),radial-gradient(circle_at_90%_30%,rgba(14,165,233,0.06),transparent_30%)]" />

      {/* Large bottom blue atmosphere */}
      <div className="pointer-events-none absolute -bottom-[35%] left-1/2 h-[700px] w-[1000px] -translate-x-1/2 rounded-full bg-[#0E7490]/8 blur-[160px]" />

      {/* Left cyan glow */}
      <motion.div
        animate={{
          x: [0, 30, 0],
          y: [0, -20, 0],
          opacity: [0.25, 0.4, 0.25],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -left-[180px] top-[18%] h-[420px] w-[420px] rounded-full bg-[#00BFFF]/10 blur-[120px]"
      />

      {/* Right blue glow */}
      <motion.div
        animate={{
          x: [0, -25, 0],
          y: [0, 25, 0],
          opacity: [0.2, 0.35, 0.2],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -right-[180px] top-[28%] h-[480px] w-[480px] rounded-full bg-[#2563EB]/10 blur-[140px]"
      />

      {/* =========================================================
          TECH GRID
      ========================================================= */}

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(55,187,239,0.13) 1px, transparent 1px), linear-gradient(90deg, rgba(55,187,239,0.13) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(circle at center, black 0%, black 42%, transparent 82%)",
          WebkitMaskImage:
            "radial-gradient(circle at center, black 0%, black 42%, transparent 82%)",
        }}
      />

      {/* Smaller secondary grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "16px 16px",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 30%, transparent 90%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 30%, transparent 90%)",
        }}
      />

      {/* =========================================================
          ANIMATED LIGHT BEAMS
      ========================================================= */}

      <motion.div
        animate={{
          x: ["-20%", "120%"],
          opacity: [0, 0.35, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          delay: 1,
          ease: "linear",
        }}
        className="pointer-events-none absolute left-0 top-[31%] h-px w-[35%] bg-gradient-to-r from-transparent via-[#37BBEF] to-transparent blur-[1px]"
      />

      <motion.div
        animate={{
          x: ["120%", "-20%"],
          opacity: [0, 0.25, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          delay: 3,
          ease: "linear",
        }}
        className="pointer-events-none absolute right-0 top-[62%] h-px w-[40%] bg-gradient-to-r from-transparent via-[#2563EB] to-transparent blur-[1px]"
      />

      <motion.div
        animate={{
          y: ["-20%", "120%"],
          opacity: [0, 0.2, 0],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          delay: 2,
          ease: "linear",
        }}
        className="pointer-events-none absolute left-[24%] top-0 h-[35%] w-px bg-gradient-to-b from-transparent via-[#37BBEF] to-transparent"
      />

      <motion.div
        animate={{
          y: ["120%", "-20%"],
          opacity: [0, 0.18, 0],
        }}
        transition={{
          duration: 11,
          repeat: Infinity,
          delay: 4,
          ease: "linear",
        }}
        className="pointer-events-none absolute right-[25%] bottom-0 h-[38%] w-px bg-gradient-to-t from-transparent via-[#2563EB] to-transparent"
      />

      {/* =========================================================
          CENTRAL TECHNOLOGY ORB
      ========================================================= */}

      <div className="pointer-events-none absolute left-1/2 top-[43%] -translate-x-1/2 -translate-y-1/2">
        {/* Outer glow */}
        <motion.div
          animate={{
            scale: [1, 1.08, 1],
            opacity: [0.15, 0.28, 0.15],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute left-1/2 top-1/2 h-[620px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#37BBEF]/10 blur-[90px]"
        />

        {/* Outer ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: 35,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#37BBEF]/10 border-dashed"
        />

        {/* Second ring */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{
            duration: 24,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute left-1/2 top-1/2 h-[410px] w-[410px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#2E8DCA]/15"
        />

        {/* Inner ring */}
        <motion.div
          animate={{
            scale: [1, 1.04, 1],
            rotate: [0, 360],
          }}
          transition={{
            scale: {
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            },
            rotate: {
              duration: 50,
              repeat: Infinity,
              ease: "linear",
            },
          }}
          className="absolute left-1/2 top-1/2 h-[290px] w-[290px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#37BBEF]/10"
        />

        {/* Center glow */}
        <div className="h-[180px] w-[180px] rounded-full bg-[#37BBEF]/5 blur-[60px]" />
      </div>

      {/* =========================================================
          PARTICLES
      ========================================================= */}

      {particles.map((particle, index) => (
        <motion.span
          key={index}
          animate={{
            y: [0, -18, 0],
            opacity: [0.15, 0.65, 0.15],
            scale: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: 3 + (index % 4),
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute h-1 w-1 rounded-full bg-[#37BBEF]"
          style={{
            left: particle.left,
            top: particle.top,
            boxShadow: "0 0 12px rgba(55,187,239,0.8)",
          }}
        />
      ))}

      {/* =========================================================
          DECORATIVE CORNER LINES
      ========================================================= */}

      <div className="pointer-events-none absolute left-6 top-[30%] hidden h-24 w-24 border-l border-t border-[#37BBEF]/15 lg:block" />

      <div className="pointer-events-none absolute right-6 top-[30%] hidden h-24 w-24 border-r border-t border-[#37BBEF]/15 lg:block" />

      <div className="pointer-events-none absolute bottom-[16%] left-10 hidden h-20 w-20 border-b border-l border-[#2563EB]/15 lg:block" />

      <div className="pointer-events-none absolute bottom-[16%] right-10 hidden h-20 w-20 border-b border-r border-[#2563EB]/15 lg:block" />

      {/* =========================================================
          HERO CONTENT
      ========================================================= */}

      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-112px)] max-w-7xl items-center justify-center px-5 pb-20 sm:px-6 lg:px-8">
        <div className="w-full max-w-5xl text-center">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mb-7 flex justify-center"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#1B344D] bg-[#0B1A2B]/80 px-4 py-2 shadow-[0_0_30px_rgba(55,187,239,0.05)] backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#37BBEF] opacity-50" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#37BBEF]" />
              </span>

              <span className="text-[10px] font-medium tracking-[0.2em] text-[#C7CAD1] uppercase sm:text-[11px]">
                Intelligent Digital Solutions
              </span>

              <Sparkles size={13} className="text-[#37BBEF]" />
            </div>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="mx-auto max-w-5xl text-4xl font-semibold leading-[1.04] tracking-[-0.045em] text-[#F9F8F9] sm:text-5xl md:text-6xl lg:text-7xl xl:text-[82px]"
          >
            Empowering{" "}
            <span className="bg-gradient-to-r from-[#37BBEF] via-[#55C9F4] to-[#2E8DCA] bg-clip-text text-transparent">
              Innovation
            </span>
            <br />
            Through Intelligent Solutions
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mx-auto mt-7 max-w-2xl text-sm leading-7 text-[#8E939C] sm:text-base sm:leading-8"
          >
            Hellenic Solutions delivers cutting-edge digital solutions that
            transform businesses through advanced technology, AI, and innovative
            product development.
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <Link
              href="#services"
              onClick={(event) => handleSectionLinkClick(event, "#services")}
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#37BBEF] px-6 text-sm font-semibold text-[#071321] shadow-[0_0_35px_rgba(55,187,239,0.15)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#55C9F4] hover:shadow-[0_0_50px_rgba(55,187,239,0.3)]"
            >
              Explore Services
              <ArrowUpRight
                size={17}
                strokeWidth={2.5}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>

            <Link
              href="#contact"
              onClick={(event) => handleSectionLinkClick(event, "#contact")}
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-[#1B344D] bg-[#0D1C2E]/70 px-6 text-sm font-medium text-[#C7CAD1] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#37BBEF]/50 hover:bg-[#10253A] hover:text-[#F9F8F9]"
            >
              Start a Conversation
              <ArrowUpRight
                size={17}
                className="text-[#37BBEF] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65 }}
            className="mx-auto mt-16 grid max-w-3xl grid-cols-2 overflow-hidden rounded-2xl border border-[#1B344D] bg-[#0B1A2B]/65 shadow-[0_20px_80px_rgba(0,0,0,0.2)] backdrop-blur-xl sm:grid-cols-4"
          >
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className={`relative px-4 py-5 sm:px-5 sm:py-6 ${
                  index !== stats.length - 1
                    ? "border-b border-[#1B344D] sm:border-b-0 sm:border-r"
                    : ""
                } ${
                  index === 1 ? "border-l border-[#1B344D] sm:border-l-0" : ""
                } ${
                  index === 3 ? "border-l border-[#1B344D] sm:border-l-0" : ""
                }`}
              >
                <p className="text-2xl font-semibold tracking-tight text-[#37BBEF] sm:text-3xl">
                  {stat.value}
                </p>

                <p className="mt-1 text-[10px] font-medium tracking-wide text-[#8E939C] sm:text-xs">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* =========================================================
          FLOATING FEATURE CARDS
      ========================================================= */}

      {floatingCards.map((card) => {
        const Icon = card.icon;

        return (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 15 }}
            animate={{
              opacity: 1,
              y: [0, -8, 0],
            }}
            transition={{
              opacity: {
                duration: 0.7,
                delay: card.delay,
              },
              y: {
                duration: 5,
                delay: card.delay,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }}
            className={`absolute ${card.position} hidden w-[195px] rounded-2xl border border-[#1B344D]/80 bg-[#0B1A2B]/70 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.2)] backdrop-blur-xl xl:block`}
          >
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#37BBEF]/20 bg-[#37BBEF]/10 text-[#37BBEF]">
                <Icon size={17} />
              </div>

              <div>
                <p className="text-[11px] font-semibold text-[#F9F8F9]">
                  {card.title}
                </p>

                <p className="mt-1 text-[9px] leading-4 text-[#8E939C]">
                  {card.text}
                </p>
              </div>
            </div>
          </motion.div>
        );
      })}

      {/* =========================================================
          SCROLL INDICATOR
      ========================================================= */}

      <motion.a
        href="#about"
        onClick={(event) => handleSectionLinkClick(event, "#about")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[#69727E] transition-colors duration-300 hover:text-[#37BBEF] sm:flex"
      >
        <span className="text-[9px] font-medium tracking-[0.25em] uppercase">
          Scroll to explore
        </span>

        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{
            duration: 1.6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <ArrowDown size={15} />
        </motion.div>
      </motion.a>
    </section>
  );
}
