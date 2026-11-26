"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { handleSectionLinkClick } from "@/utils/scrollToSection";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Portfolio", href: "#portfolio" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("Home");

  const handleNavClick = (name) => {
    setActiveLink(name);
    setIsOpen(false);
  };

  return (
    <header className="fixed left-0 top-0 z-50 w-full px-4 pt-5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.nav
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative flex h-[68px] items-center justify-between rounded-2xl border border-[#1B344D] bg-[#0A1627]/90 px-3 shadow-[0_15px_50px_rgba(0,0,0,0.28)] backdrop-blur-2xl sm:px-4"
        >
          {/* Subtle top glow */}
          <div className="pointer-events-none absolute inset-x-20 top-0 h-px bg-gradient-to-r from-transparent via-[#37BBEF]/50 to-transparent" />

          {/* Logo */}
          <Link
            href="#home"
            onClick={(event) => {
              handleSectionLinkClick(event, "#home");
              handleNavClick("Home");
            }}
            className="group relative flex h-[52px] w-[82px] shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#1B344D]/70 bg-[#071321] transition-all duration-300 hover:border-[#37BBEF]/40"
          >
            <Image
              src="/images/hellenic-logo.png"
              alt="Hellenic Solutions"
              width={150}
              height={52}
              priority
              className="h-[44px] w-auto max-w-[72px] object-contain transition-transform duration-300 group-hover:scale-105"
            />

            <span className="pointer-events-none absolute inset-0 bg-[#37BBEF]/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center rounded-xl border border-[#1B344D]/60 bg-[#071321]/50 p-1 md:flex">
            {navLinks.map((link) => {
              const isActive = activeLink === link.name;

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={(event) => {
                    handleSectionLinkClick(event, link.href);
                    handleNavClick(link.name);
                  }}
                  className="relative px-4 py-2 text-[12px] font-medium transition-colors duration-300"
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNav"
                      className="absolute inset-0 rounded-lg border border-[#37BBEF]/20 bg-[#37BBEF]/10"
                      transition={{
                        type: "spring",
                        stiffness: 350,
                        damping: 30,
                      }}
                    />
                  )}

                  <span
                    className={`relative z-10 ${
                      isActive
                        ? "text-[#37BBEF]"
                        : "text-[#C7CAD1] hover:text-[#F9F8F9]"
                    }`}
                  >
                    {link.name}
                  </span>
                </Link>
              );
            })}
          </div>

          {/* Desktop CTA */}
          <Link
            href="#contact"
            onClick={(event) => handleSectionLinkClick(event, "#contact")}
            className="group hidden items-center gap-2 rounded-xl bg-[#37BBEF] px-5 py-3 text-[12px] font-semibold text-[#071321] shadow-[0_0_25px_rgba(55,187,239,0.12)] transition-all duration-300 hover:bg-[#55C9F4] hover:shadow-[0_0_35px_rgba(55,187,239,0.25)] md:flex"
          >
            Get Started
            <ArrowUpRight
              size={15}
              strokeWidth={2.5}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            onClick={() => setIsOpen(!isOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#1B344D] bg-[#071321] text-[#C7CAD1] transition-all duration-300 hover:border-[#37BBEF]/50 hover:text-[#37BBEF] md:hidden"
          >
            {isOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </motion.nav>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 8, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="overflow-hidden rounded-2xl border border-[#1B344D] bg-[#0D1C2E]/95 p-2 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-2xl md:hidden"
            >
              {navLinks.map((link, index) => {
                const isActive = activeLink === link.name;

                return (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.2,
                      delay: index * 0.04,
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={(event) => {
                        handleSectionLinkClick(event, link.href);
                        handleNavClick(link.name);
                      }}
                      className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-medium transition-all duration-300 ${
                        isActive
                          ? "bg-[#37BBEF]/10 text-[#37BBEF]"
                          : "text-[#C7CAD1] hover:bg-[#10253A] hover:text-[#F9F8F9]"
                      }`}
                    >
                      <span>{link.name}</span>
                      <ArrowUpRight
                        size={15}
                        className={
                          isActive ? "text-[#37BBEF]" : "text-[#64748B]"
                        }
                      />
                    </Link>
                  </motion.div>
                );
              })}

              <div className="mt-2 border-t border-[#1B344D] pt-2">
                <Link
                  href="#contact"
                  onClick={(event) => {
                    handleSectionLinkClick(event, "#contact");
                    handleNavClick("Contact");
                  }}
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#37BBEF] px-5 py-3.5 text-sm font-semibold text-[#071321] transition-all duration-300 hover:bg-[#55C9F4]"
                >
                  Get Started
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
