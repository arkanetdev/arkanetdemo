"use client";

import React from "react";
import { motion } from "framer-motion";

const STATS = [
  {
    number: "15+",
    label: "Years of Experience",
    detail: "Technology innovation, digital architecture and scalable software.",
  },
  {
    number: "Dubai",
    label: "Global Headquarters",
    detail: "Business Bay, Dubai, delivering across the UAE and globally.",
  },
  {
    number: "100%",
    label: "In-House Engineering",
    detail: "No third-party contracting. One team owns your entire codebase.",
  },
  {
    number: "5+",
    label: "Industry Verticals",
    detail: "Hospitality, IT, eCommerce, government and business services.",
  },
];

/**
 * About → "Who we are"
 * Designed to fill exactly one screen: copy on the left, 2×2 stat cards on the right.
 */
export function AboutWhoWeAre() {
  return (
    <section
      id="about-story"
      className="relative w-full min-h-[100dvh] flex items-center bg-[#151E48] text-white text-left select-none overflow-hidden font-sans scroll-mt-28 sm:scroll-mt-36"
    >
      <div className="relative max-w-[1400px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-16 items-center">
        {/* ── LEFT: story ── */}
        <div className="lg:col-span-6 space-y-4 sm:space-y-6">
          <p className="uppercase text-white/60 font-bold tracking-[0.22em]">Who we are</p>

          <h2 className="text-white !text-white">
            A passionate team of tech enthusiasts, creatives, and problem solvers
          </h2>

          <p className="text-white/80">
            Arkanet Technologies is a Dubai-based digital innovation company. We combine close technology
            governance with deep engineering to turn business vision into scalable systems, from bespoke
            web and mobile platforms to applied AI.
          </p>

          <blockquote>
            <p className="text-white/80">
              Our mission: empower businesses with digital solutions that drive measurable success, through
              agile delivery, transparent sprint reporting and support that lasts beyond launch.
            </p>
          </blockquote>
        </div>

        {/* ── RIGHT: 2×2 stats, plain text ── */}
        <div className="lg:col-span-6 grid grid-cols-2 gap-x-8 sm:gap-x-12 gap-y-7 sm:gap-y-10">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col border-t border-white/20 pt-4 sm:pt-5"
            >
              <div className="font-extrabold text-white tracking-tight leading-none text-[clamp(1.75rem,3vw,2.75rem)]">
                {stat.number}
              </div>
              <h3 className="mt-2 sm:mt-3 text-white !text-white">{stat.label}</h3>
              <p className="mt-1 text-white/65 hidden sm:block">{stat.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
