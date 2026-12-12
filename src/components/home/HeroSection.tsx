"use client";

import React from "react";

interface HeroSectionProps {
  onOpenBooking?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = () => {
  return (
    <section
      id="home"
      className="relative w-full h-[100vh] h-[100dvh] flex flex-col justify-center items-center bg-white text-[#202B61] select-none py-12 sm:py-14 lg:py-16 px-4 sm:px-8 lg:px-12 overflow-hidden font-sans"
    >
      {/* ── CINEMATIC AMBIENT VIDEO BACKGROUND ── */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <video
          src="/assets/arkanet_top_bottom.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="w-full h-full object-cover pointer-events-none"
        />
      </div>

      {/* ── FROSTED GLASS LAYER: above the video, behind the text (light) ── */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[5] pointer-events-none bg-white/10 backdrop-blur-md"
        style={{ WebkitBackdropFilter: "blur(12px)" }}
      />

      {/* ── VERY LIGHT FLOWING LINE RIBBONS (full hero) ── */}
      <img
        src="/assets/images/bg/home-hero-pattern.svg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 z-[6] w-full h-full object-cover pointer-events-none"
      />

      {/* ── PURE EDITORIAL HEADLINE & SUBTITLE (ZERO MICRO-ELEMENTS, ZERO WAVES, ZERO CLUTTER) ── */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto text-center flex flex-col items-center justify-center pointer-events-none px-4 sm:px-8">
        <h1 className="hero-h1 text-[#202B61] text-center max-w-5xl sm:max-w-6xl mx-auto drop-shadow-[0_2px_20px_rgba(32,43,97,0.06)] leading-[1.12]">
          Architecting Next-Gen<br className="hidden sm:inline" />{" "}
          Digital Products &amp;&nbsp;Enterprise&nbsp;AI
        </h1>

        <p className="hero-sub font-medium text-[#202B61]/80 leading-relaxed max-w-2xl sm:max-w-3xl text-center mx-auto mt-6 sm:mt-7 text-pretty drop-shadow-[0_1px_8px_rgba(32,43,97,0.03)] text-base sm:text-lg lg:text-xl">
          We design and engineer high-performance web platforms, mobile apps, and automated AI systems that help ambitious businesses scale and lead their&nbsp;markets.
        </p>
      </div>
    </section>
  );
};
