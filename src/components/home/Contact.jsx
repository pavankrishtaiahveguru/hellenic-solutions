"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useState } from "react";
import {
  WHATSAPP_DISPLAY_NUMBER,
  WHATSAPP_NUMBER,
} from "@/utils/whatsapp";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const whatsappNumber = WHATSAPP_NUMBER;

    const whatsappMessage = `Hello Hellenic Solutions,

I would like to discuss a project.

Name: ${formData.name}
Email: ${formData.email}
Service: ${formData.service}

Project Details:
${formData.message}

Thank you.`;

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#06111F] py-24 sm:py-28 lg:py-32"
    >
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 opacity-[0.1] bg-[linear-gradient(rgba(55,187,239,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(55,187,239,0.08)_1px,transparent_1px)] bg-[size:80px_80px]" />
        <div className="absolute left-[-15%] top-[20%] h-[500px] w-[500px] rounded-full bg-[#1677B8]/10 blur-[160px]" />
        <div className="absolute right-[-15%] bottom-[-10%] h-[550px] w-[550px] rounded-full bg-[#37BBEF]/8 blur-[160px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Main Contact Area */}
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_0.85fr] lg:gap-20">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            {/* Label */}
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-10 bg-[#37BBEF]" />

              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#37BBEF]">
                Contact
              </span>
            </div>

            {/* Heading */}
            <h2 className="max-w-3xl text-5xl font-semibold leading-[1.02] tracking-[-0.045em] text-white sm:text-6xl lg:text-7xl">
              Let&apos;s build
              <span className="block text-[#37BBEF]">what&apos;s next.</span>
            </h2>

            {/* Description */}
            <p className="mt-7 max-w-xl text-base leading-8 text-[#8FA4B8]">
              Have a project, product idea, or technology challenge? Tell us
              what you&apos;re working on and let&apos;s start a conversation.
            </p>

            {/* Contact Info */}
            <div className="mt-12 grid gap-7 border-t border-[#17314A] pt-8 sm:grid-cols-2">
              <a
                href="mailto:hellenicsolutionscare@gmail.com"
                className="group flex items-start gap-3"
              >
                <Mail size={17} className="mt-0.5 shrink-0 text-[#37BBEF]" />

                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#557284]">
                    Email
                  </p>

                  <p className="mt-1 text-xs text-[#B7C7D5] transition-colors group-hover:text-white">
                    hellenicsolutionscare@gmail.com
                  </p>
                </div>
              </a>

              <a
                href={`tel:+${WHATSAPP_NUMBER}`}
                className="group flex items-start gap-3"
              >
                <Phone size={17} className="mt-0.5 shrink-0 text-[#37BBEF]" />

                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#557284]">
                    Phone
                  </p>

                  <p className="mt-1 text-xs text-[#B7C7D5] transition-colors group-hover:text-white">
                    {WHATSAPP_DISPLAY_NUMBER}
                  </p>
                </div>
              </a>

              <a
                href="https://www.google.com/maps/search/?api=1&query=No120%2C%202nd%20Building%2C%2022nd%20Cross%2C%203rd%20Sector%2C%20HSR%20Layout%2C%20Bangalore%20560102"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3 sm:col-span-2"
              >
                <MapPin size={17} className="mt-0.5 shrink-0 text-[#37BBEF]" />

                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#557284]">
                    Office
                  </p>

                  <p className="mt-1 max-w-md text-xs leading-5 text-[#B7C7D5] transition-colors group-hover:text-white">
                    No120, 2nd Building, 22nd Cross, 3rd Sector, HSR Layout,
                    Bangalore 560102
                  </p>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Right - Minimal Form */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative"
          >
            <div className="absolute -inset-1 rounded-[30px] bg-[#37BBEF]/5 blur-2xl" />

            <div className="relative rounded-[28px] border border-[#1A3A51] bg-[#081827]/90 p-7 sm:p-9 lg:p-10">
              <div className="mb-8">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#37BBEF]">
                  Start a project
                </p>

                <h3 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-white">
                  Tell us what you need.
                </h3>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-xs font-medium text-[#9DB2C1]"
                  >
                    Name
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="h-13 w-full rounded-xl border border-[#1B344D] bg-[#061421] px-4 text-sm text-white outline-none transition-all duration-300 placeholder:text-[#506879] hover:border-[#28516B] focus:border-[#37BBEF]/60 focus:ring-4 focus:ring-[#37BBEF]/5"
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-xs font-medium text-[#9DB2C1]"
                  >
                    Email
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    className="h-13 w-full rounded-xl border border-[#1B344D] bg-[#061421] px-4 text-sm text-white outline-none transition-all duration-300 placeholder:text-[#506879] hover:border-[#28516B] focus:border-[#37BBEF]/60 focus:ring-4 focus:ring-[#37BBEF]/5"
                  />
                </div>

                {/* Service */}
                <div>
                  <label
                    htmlFor="service"
                    className="mb-2 block text-xs font-medium text-[#9DB2C1]"
                  >
                    What can we help with?
                  </label>

                  <select
                    id="service"
                    name="service"
                    required
                    value={formData.service}
                    onChange={handleChange}
                    className="h-13 w-full rounded-xl border border-[#1B344D] bg-[#061421] px-4 text-sm text-[#AFC0CF] outline-none transition-all duration-300 hover:border-[#28516B] focus:border-[#37BBEF]/60 focus:ring-4 focus:ring-[#37BBEF]/5"
                  >
                    <option value="" disabled>
                      Select a service
                    </option>
                    <option value="App Development">App Development</option>
                    <option value="Product Development">
                      Product Development
                    </option>
                    <option value="Artificial Intelligence">
                      Artificial Intelligence
                    </option>
                    <option value="Software Development">
                      Software Development
                    </option>
                    <option value="Cloud & DevOps">Cloud & DevOps</option>
                    <option value="IT Consulting">IT Consulting</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-xs font-medium text-[#9DB2C1]"
                  >
                    Message
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Briefly tell us about your project..."
                    className="w-full resize-none rounded-xl border border-[#1B344D] bg-[#061421] px-4 py-3.5 text-sm leading-6 text-white outline-none transition-all duration-300 placeholder:text-[#506879] hover:border-[#28516B] focus:border-[#37BBEF]/60 focus:ring-4 focus:ring-[#37BBEF]/5"
                  />
                </div>

                {/* Button */}
                <button
                  type="submit"
                  className="group flex h-14 w-full items-center justify-center gap-3 rounded-xl bg-[#37BBEF] px-6 text-sm font-bold text-[#06111F] transition-all duration-300 hover:bg-[#55C9F4] hover:shadow-[0_0_40px_rgba(55,187,239,0.2)]"
                >
                  Continue on WhatsApp
                  <ArrowUpRight
                    size={18}
                    strokeWidth={2.5}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </button>

                <p className="text-center text-[10px] leading-5 text-[#536A7D]">
                  Your message will open directly in WhatsApp.
                </p>
              </form>
            </div>
          </motion.div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-16 border-t border-[#17314A] pt-8"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-[#617A8C]">
              From idea to execution.
              <span className="ml-1 text-[#C4D0D9]">
                Let&apos;s build what&apos;s next.
              </span>
            </p>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-[#37BBEF] transition-colors hover:text-[#55C9F4]"
            >
              Talk to our team
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
