"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Quote, Star } from "lucide-react";

const testimonials = [
  {
    quote:
      "Hellenic Solutions brought a strong combination of technical expertise, business understanding, and execution to our digital initiative.",
    name: "Business Partner",
    role: "Technology & Operations",
    company: "Enterprise Client",
  },
  {
    quote:
      "The team understood our requirements quickly and transformed complex ideas into a scalable digital solution with a clear focus on quality.",
    name: "Project Stakeholder",
    role: "Product & Strategy",
    company: "Growth Company",
  },
  {
    quote:
      "Their approach to engineering and innovation helped us move from concept to implementation with confidence and clarity.",
    name: "Technology Leader",
    role: "Digital Transformation",
    company: "Business Client",
  },
];

const trustPoints = [
  "Business-first approach",
  "Modern technology stack",
  "Scalable engineering practices",
  "Long-term partnership mindset",
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-[#06111F] py-24 sm:py-28 lg:py-32"
    >
      {/* Background Grid */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.16]">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(55,187,239,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(55,187,239,0.08)_1px,transparent_1px)] bg-[size:72px_72px]" />
      </div>

      {/* Ambient Glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-[#1677B8]/10 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#1B344D] bg-[#0B1C2E]/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#37BBEF]">
            <Star size={14} />
            Client Trust
          </div>

          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
            Trusted to Build{" "}
            <span className="text-[#37BBEF]">What Matters</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#8FA4B8] sm:text-base">
            Strong technology partnerships are built on trust, communication,
            and a shared commitment to delivering meaningful results.
          </p>
        </motion.div>

        {/* Trust Points */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mt-12 grid max-w-4xl gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {trustPoints.map((point) => (
            <div
              key={point}
              className="flex items-center justify-center gap-2 rounded-xl border border-[#17314A] bg-[#0A1929]/70 px-4 py-3 text-xs font-medium text-[#B7C7D5]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#37BBEF] shadow-[0_0_10px_rgba(55,187,239,0.7)]" />
              {point}
            </div>
          ))}
        </motion.div>

        {/* Testimonials */}
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.article
              key={testimonial.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -7 }}
              className="group relative overflow-hidden rounded-2xl border border-[#17314A] bg-[#0A1929]/80 p-7 transition-all duration-500 hover:border-[#37BBEF]/40 hover:bg-[#0C2033]"
            >
              {/* Glow */}
              <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-[#37BBEF]/10 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              <div className="relative">
                <div className="flex items-center justify-between">
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        size={13}
                        fill="currentColor"
                        className="text-[#37BBEF]"
                      />
                    ))}
                  </div>

                  <Quote
                    size={30}
                    strokeWidth={1.5}
                    className="text-[#1D405D]"
                  />
                </div>

                <p className="mt-7 text-sm leading-7 text-[#AFC0CF]">
                  “{testimonial.quote}”
                </p>

                <div className="mt-8 border-t border-[#17314A] pt-5">
                  <p className="text-sm font-semibold text-white">
                    {testimonial.name}
                  </p>

                  <p className="mt-1 text-xs text-[#6F879B]">
                    {testimonial.role}
                  </p>

                  <p className="mt-1 text-xs font-medium text-[#37BBEF]">
                    {testimonial.company}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
