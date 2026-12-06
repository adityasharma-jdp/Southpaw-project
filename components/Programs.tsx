"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Check } from "lucide-react";
import {
  TRAINING_PROGRAMS,
  buildWhatsAppUrl,
  type TrainingProgram,
} from "@/lib/constants";
import type { ProgramOption } from "@/lib/validation";

gsap.registerPlugin(ScrollTrigger);

interface ProgramsProps {
  onSelectProgram?: (program: ProgramOption) => void;
}

function mapProgramToOption(title: string): ProgramOption {
  if (title.includes("BOXING")) return "Boxing Training";
  if (title.includes("WEIGHT")) return "Weight Training";
  if (title.includes("PERSONAL")) return "Personal Training";
  return "Strength & Conditioning";
}

export function Programs({ onSelectProgram }: ProgramsProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".program-header-anim",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
          },
        }
      );

      gsap.utils.toArray<HTMLElement>(".program-card-anim").forEach((card) => {
        gsap.fromTo(
          card,
          { y: 45, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 82%",
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleEnquireForm = (program: TrainingProgram) => {
    if (onSelectProgram) {
      onSelectProgram(mapProgramToOption(program.title));
    }
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      if (window.__lenis) {
        window.__lenis.scrollTo(contactEl, { offset: -72 });
      } else {
        contactEl.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <section
      id="programs"
      ref={sectionRef}
      className="relative border-t border-[#292929] bg-[#121212] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#292929] pb-10 md:flex-row md:items-end">
          <div>
            <div className="program-header-anim flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#FF2020]" />
              <span className="font-alt text-xs font-semibold uppercase tracking-[0.28em] text-[#FF2020]">
                TRAINING DISCIPLINES
              </span>
            </div>
            <h2 className="program-header-anim mt-4 font-display text-[clamp(2.75rem,6vw,5rem)] leading-[0.9] tracking-[0.03em] text-white">
              TRAINING PROGRAMS
            </h2>
          </div>

          <p className="program-header-anim max-w-md font-sans text-sm leading-relaxed text-[#A0A0A0] sm:text-base">
            Four focused disciplines designed to build technical skill, real
            strength, and lasting conditioning at Southpaw Fight Club.
          </p>
        </div>

        {/* 4 Dedicated Program Sections */}
        <div className="mt-14 space-y-12">
          {TRAINING_PROGRAMS.map((program, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <article
                key={program.id}
                className="program-card-anim group grid grid-cols-1 overflow-hidden border border-[#292929] bg-[#171717] transition-colors duration-300 hover:border-[#FF2020]/70 lg:grid-cols-12"
              >
                {/* Image Block */}
                <div
                  className={`relative aspect-[4/3] w-full overflow-hidden bg-[#080808] lg:col-span-6 lg:aspect-auto lg:min-h-[380px] ${
                    isReversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <Image
                    src={program.image}
                    alt={program.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/85 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#171717]/40" />

                  {/* Program Number Overlay */}
                  <div className="absolute top-5 left-5 border border-[#292929] bg-[#080808]/90 px-3.5 py-1.5 backdrop-blur-sm">
                    <span className="font-heading text-xs font-semibold tracking-[0.25em] text-[#FF2020]">
                      PROGRAM {program.number}
                    </span>
                  </div>
                </div>

                {/* Editorial Details Block */}
                <div
                  className={`flex flex-col justify-between p-7 sm:p-10 lg:col-span-6 lg:p-12 ${
                    isReversed ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div>
                    <p className="font-alt text-[11px] font-semibold uppercase tracking-[0.25em] text-[#FF2020]">
                      {program.subtitle}
                    </p>
                    <h3 className="mt-3 font-display text-4xl tracking-[0.04em] text-white sm:text-5xl">
                      {program.title}
                    </h3>
                    <p className="mt-4 font-sans text-base leading-relaxed text-[#A0A0A0]">
                      {program.description}
                    </p>

                    <ul className="mt-7 space-y-3 border-t border-[#292929] pt-6">
                      {program.benefits.map((benefit) => (
                        <li
                          key={benefit}
                          className="flex items-start gap-3 font-sans text-sm text-white/90"
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border border-[#FF2020]/50 bg-[#FF2020]/10">
                            <Check className="h-3 w-3 text-[#FF2020]" />
                          </span>
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Program CTAs */}
                  <div className="mt-8 flex flex-wrap items-center gap-4 pt-2">
                    <motion.a
                      href={buildWhatsAppUrl(program.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="inline-flex items-center gap-2.5 bg-[#FF2020] px-6 py-3.5 font-heading text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#E60019]"
                    >
                      {program.ctaLabel}
                      <ArrowUpRight className="h-4 w-4" />
                    </motion.a>

                    <button
                      type="button"
                      onClick={() => handleEnquireForm(program)}
                      className="inline-flex items-center gap-2 border border-[#292929] bg-[#121212] px-5 py-3.5 font-heading text-xs font-semibold uppercase tracking-[0.2em] text-[#A0A0A0] transition-colors hover:border-white hover:text-white"
                    >
                      ENQUIRY FORM
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
