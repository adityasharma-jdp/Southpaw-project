"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import {
  BUSINESS_INFO,
  WHATSAPP_MESSAGES,
  buildWhatsAppUrl,
} from "@/lib/constants";

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Initial entrance choreography
      gsap.fromTo(
        ".hero-bg-scale",
        { scale: 1.12, opacity: 0.7 },
        { scale: 1.02, opacity: 1, duration: 1.4, ease: "power3.out" }
      );

      gsap.fromTo(
        ".hero-stagger",
        { y: 38, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.11,
          ease: "power3.out",
          delay: 0.15,
        }
      );

      // Scroll-triggered parallax & editorial exit
      if (bgRef.current) {
        gsap.to(bgRef.current, {
          yPercent: 16,
          scale: 1.08,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      if (contentRef.current) {
        gsap.to(contentRef.current, {
          yPercent: -14,
          opacity: 0.15,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#080808] pt-20"
    >
      {/* Parallax Background Photography */}
      <div
        ref={bgRef}
        className="hero-bg-scale pointer-events-none absolute inset-0 z-0"
      >
        <Image
          src="/images/hero-boxing.jpg"
          alt="Athlete preparing in the dark luxury arena of Southpaw Fight Club"
          fill
          preload
          quality={88}
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Cinematic Dark Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/75 to-[#080808]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]/70" />
        {/* Subtle Neon Red Atmospheric Edge Light */}
        <div className="absolute -left-24 top-1/3 h-96 w-96 rounded-full bg-[#FF2020]/14 blur-[140px]" />
      </div>

      {/* Architectural Red Vertical Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-6 top-28 bottom-16 hidden w-[1px] bg-gradient-to-b from-transparent via-[#FF2020]/60 to-transparent xl:block"
      />

      {/* Main Content */}
      <div
        ref={contentRef}
        className="relative z-10 mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 lg:px-10"
      >
        <div className="max-w-4xl">
          {/* Official Brand & Location Tag */}
          <div className="hero-stagger mb-6 inline-flex flex-wrap items-center gap-3 border border-[#292929] bg-[#121212]/90 px-4 py-2 backdrop-blur-sm">
            <span className="h-2 w-2 bg-[#FF2020]" aria-hidden="true" />
            <span className="font-heading text-xs font-semibold uppercase tracking-[0.28em] text-white">
              SOUTHPAW FIGHT CLUB
            </span>
            <span className="text-[#292929]" aria-hidden="true">
              |
            </span>
            <span className="inline-flex items-center gap-1.5 font-alt text-[11px] font-medium uppercase tracking-[0.22em] text-[#A0A0A0]">
              <MapPin className="h-3.5 w-3.5 text-[#FF2020]" />
              {BUSINESS_INFO.shortLocation}
            </span>
          </div>

          {/* Primary Headline */}
          <h1 className="hero-stagger font-display text-[clamp(3.75rem,9.5vw,8.25rem)] leading-[0.88] tracking-[0.03em] text-white">
            <span className="block">BUILT TO FIGHT.</span>
            <span className="block text-[#FF2020]">TRAIN TO DOMINATE.</span>
          </h1>

          {/* Supporting Copy */}
          <p className="hero-stagger mt-6 max-w-xl font-sans text-base leading-relaxed text-[#A0A0A0] sm:text-lg">
            {BUSINESS_INFO.supportingCopy}
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="hero-stagger mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <motion.a
              href={buildWhatsAppUrl(WHATSAPP_MESSAGES.heroJoin)}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group inline-flex items-center justify-center gap-3 bg-[#FF2020] px-8 py-4 font-heading text-sm font-semibold uppercase tracking-[0.22em] text-white transition-colors hover:bg-[#E60019]"
            >
              JOIN NOW
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </motion.a>

            <motion.a
              href="#programs"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-3 border border-[#292929] bg-[#121212]/80 px-8 py-4 font-heading text-sm font-semibold uppercase tracking-[0.22em] text-white backdrop-blur-sm transition-colors hover:border-[#FF2020] hover:bg-[#171717]"
            >
              EXPLORE PROGRAMS
            </motion.a>
          </div>

          {/* Editorial Pillar Strip */}
          <div className="hero-stagger mt-14 grid max-w-2xl grid-cols-2 gap-4 border-t border-[#292929]/80 pt-6 sm:grid-cols-4">
            {["STRENGTH", "DISCIPLINE", "PRECISION", "CONFIDENCE"].map(
              (word, index) => (
                <div key={word} className="flex items-center gap-2.5">
                  <span className="font-heading text-xs text-[#FF2020]">
                    0{index + 1}
                  </span>
                  <span className="font-alt text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A0A0A0]">
                    {word}
                  </span>
                </div>
              )
            )}
          </div>
        </div>
      </div>

      {/* Animated Scroll Indicator */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="group absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[#A0A0A0] transition-colors hover:text-white"
      >
        <span className="font-alt text-[10px] font-semibold uppercase tracking-[0.3em]">
          SCROLL
        </span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          className="flex h-8 w-8 items-center justify-center border border-[#292929] bg-[#121212]/80 group-hover:border-[#FF2020]"
        >
          <ArrowDown className="h-3.5 w-3.5 text-[#FF2020]" />
        </motion.span>
      </a>
    </section>
  );
}
