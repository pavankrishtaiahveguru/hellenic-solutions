"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import {
  FaLinkedinIn,
  FaInstagram,
  FaFacebookF,
} from "react-icons/fa";
import DevelopedByStaffArc from "../common/DevelopedByStaffArc";
import { handleSectionLinkClick } from "@/utils/scrollToSection";

const companyLinks = [
  { name: "About Us", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Portfolio", href: "#portfolio" },
  { name: "Contact", href: "#contact" },
];

const serviceLinks = [
  { name: "App Development", href: "#services" },
  { name: "Product Development", href: "#services" },
  { name: "Artificial Intelligence", href: "#services" },
  { name: "Software Development", href: "#services" },
  { name: "Cloud & DevOps", href: "#services" },
  { name: "IT Consulting", href: "#services" },
];

const resourceLinks = [
  { name: "Blog", href: "#" },
  { name: "Case Studies", href: "#portfolio" },
  { name: "Documentation", href: "#" },
  { name: "Support", href: "#contact" },
];

const socialLinks = [
  {
    name: "LinkedIn",
    href: "#",
    icon: FaLinkedinIn,
  },
  {
    name: "Instagram",
    href: "#",
    icon: FaInstagram,
  },
  {
    name: "Facebook",
    href: "#",
    icon: FaFacebookF,
  },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative overflow-hidden border-t border-[#1B344D] bg-[#071321]">
      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-40 top-20 h-72 w-72 rounded-full bg-[#37BBEF]/5 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-20 h-80 w-80 rounded-full bg-[#2E5F85]/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Main Footer */}
        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.2fr_1fr] lg:gap-10 lg:py-20">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="max-w-sm"
          >
            <Link
              href="#home"
              onClick={(event) => handleSectionLinkClick(event, "#home")}
              className="inline-flex"
            >
              <img
                src="/images/hellenic-logo.png"
                alt="Hellenic Solutions"
                className="h-[58px] w-auto object-contain"
              />
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-7 text-[#8E939C]">
              Empowering businesses through innovative technology, intelligent
              solutions, and scalable digital experiences built for the future.
            </p>

            {/* Social Links */}
            <div className="mt-7 flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <Link
                    key={social.name}
                    href={social.href}
                    aria-label={social.name}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#1B344D] bg-[#0D1C2E] text-[#8E939C] transition-all duration-300 hover:-translate-y-1 hover:border-[#37BBEF]/60 hover:bg-[#10253A] hover:text-[#37BBEF]"
                  >
                    <Icon size={15} />
                  </Link>
                );
              })}
            </div>
          </motion.div>

          {/* Company */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-sm font-semibold tracking-wide text-[#F9F8F9]">
              Company
            </h3>

            <ul className="mt-5 space-y-3.5">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    onClick={(event) =>
                      handleSectionLinkClick(event, link.href)
                    }
                    className="group inline-flex items-center gap-1 text-sm text-[#8E939C] transition-colors duration-300 hover:text-[#37BBEF]"
                  >
                    {link.name}
                    <ArrowUpRight
                      size={13}
                      className="opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-sm font-semibold tracking-wide text-[#F9F8F9]">
              Services
            </h3>

            <ul className="mt-5 space-y-3.5">
              {serviceLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    onClick={(event) =>
                      handleSectionLinkClick(event, link.href)
                    }
                    className="group inline-flex items-center gap-1 text-sm text-[#8E939C] transition-colors duration-300 hover:text-[#37BBEF]"
                  >
                    {link.name}
                    <ArrowUpRight
                      size={13}
                      className="opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-sm font-semibold tracking-wide text-[#F9F8F9]">
              Get In Touch
            </h3>

            <div className="mt-5 space-y-4">
              <a
                href="mailto:hellenicsolutionscare@gmail.com"
                className="group flex items-start gap-3"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#1B344D] bg-[#0D1C2E] text-[#37BBEF] transition-colors duration-300 group-hover:border-[#37BBEF]/50">
                  <Mail size={15} />
                </span>

                <span className="pt-1 text-xs leading-5 text-[#8E939C] transition-colors duration-300 group-hover:text-[#C7CAD1]">
                  hellenicsolutionscare@gmail.com
                </span>
              </a>

              <a
                href="tel:+919573483530"
                className="group flex items-start gap-3"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#1B344D] bg-[#0D1C2E] text-[#37BBEF] transition-colors duration-300 group-hover:border-[#37BBEF]/50">
                  <Phone size={15} />
                </span>

                <span className="pt-1 text-xs text-[#8E939C] transition-colors duration-300 group-hover:text-[#C7CAD1]">
                  +91 95734 83530
                </span>
              </a>

              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#1B344D] bg-[#0D1C2E] text-[#37BBEF]">
                  <MapPin size={15} />
                </span>

                <span className="pt-1 text-xs leading-5 text-[#8E939C]">
                  No.120, 2nd Building, 22nd Cross, 3rd Sector,
                  <br />
                  HSR Layout, Bangalore 560102
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* CTA Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 flex flex-col gap-5 rounded-2xl border border-[#1B344D] bg-[#0D1C2E] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7"
        >
          <div>
            <p className="text-sm font-semibold text-[#F9F8F9]">
              Ready to build something exceptional?
            </p>
            <p className="mt-1 text-xs leading-5 text-[#8E939C]">
              Let's turn your idea into a powerful digital solution.
            </p>
          </div>

          <Link
            href="#contact"
            onClick={(event) => handleSectionLinkClick(event, "#contact")}
            className="group inline-flex w-fit items-center gap-2 rounded-xl bg-[#37BBEF] px-5 py-3 text-xs font-semibold text-[#0A1627] transition-all duration-300 hover:bg-[#55C9F4] hover:shadow-[0_0_30px_rgba(55,187,239,0.2)]"
          >
            Start a Project
            <ArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </motion.div>

        {/* Bottom Footer */}
        <div className="flex flex-col gap-5 border-t border-[#1B344D] py-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[#69727E]">
            © {new Date().getFullYear()} Hellenic Solutions. All rights
            reserved.
          </p>

          <DevelopedByStaffArc />
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#1B344D] bg-[#0D1C2E] text-[#8E939C] transition-all duration-300 hover:border-[#37BBEF]/60 hover:text-[#37BBEF]"
            >
              <ArrowUp size={15} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
