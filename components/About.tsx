"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ABOUT_PILLARS, BUSINESS_INFO } from "@/lib/constants";

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-reveal",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        }
      );

      if (imageWrapRef.current) {
        gsap.fromTo(
          imageWrapRef.current,
          { clipPath: "inset(12% 0% 12% 0%)", opacity: 0.5 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: 1.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: imageWrapRef.current,
              start: "top 80%",
              once: true,
            },
          }
        );

        gsap.to(".about-parallax-img", {
          yPercent: -8,
          ease: "none",
          scrollTrigger: {
            trigger: imageWrapRef.current,
            start: "top bottom",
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
      id="about"
      ref={sectionRef}
      className="relative border-t border-[#292929] bg-[#080808] py-24 sm:py-32 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Editorial Image */}
          <div className="lg:col-span-6">
            <div
              ref={imageWrapRef}
              className="relative aspect-[3/4] w-full overflow-hidden border border-[#292929] bg-[#121212]"
            >
              <div className="about-parallax-img relative h-[112%] w-full -top-[6%]">
                <Image
                  src="/images/about-club.jpg"
                  alt="Southpaw Fight Club heavy bags and strength racks in dark gym interior"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent opacity-80" />

              {/* Corner Accent Frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-4 left-4 h-8 w-8 border-t-2 border-l-2 border-[#FF2020]"
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between border-t border-[#292929]/90 pt-4">
                <div>
                  <p className="font-heading text-xs uppercase tracking-[0.25em] text-[#FF2020]">
                    OFFICIAL LOCATION
                  </p>
                  <p className="mt-1 font-alt text-sm font-medium text-white">
                    {BUSINESS_INFO.location}
                  </p>
                </div>
                <span className="font-display text-3xl tracking-wider text-white/30">
                  SFC
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Copy */}
          <div className="lg:col-span-6">
            <div className="about-reveal flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#FF2020]" />
              <span className="font-alt text-xs font-semibold uppercase tracking-[0.28em] text-[#FF2020]">
                THE ETHOS
              </span>
            </div>

            <h2 className="about-reveal mt-5 font-display text-[clamp(2.75rem,5.5vw,4.75rem)] leading-[0.92] tracking-[0.03em] text-white">
              MORE THAN A GYM.
              <span className="block text-[#A0A0A0]">A FIGHTING SPIRIT.</span>
            </h2>

            <blockquote className="about-reveal mt-8 border-l-2 border-[#FF2020] bg-[#121212] px-6 py-5 font-heading text-lg font-medium tracking-wide text-white sm:text-xl">
              &ldquo;Strength is built through discipline. Confidence is earned
              through consistency.&rdquo;
            </blockquote>

            <p className="about-reveal mt-7 font-sans text-base leading-relaxed text-[#A0A0A0]">
              Southpaw Fight Club is a premium fitness and boxing club in
              Naultha, Panipat built for individuals who value focused effort,
              real conditioning, and personal growth. Every session blends
              boxing fundamentals with structured physical training inside a
              dark, distraction-free environment.
            </p>

            {/* Core Pillars Grid */}
            <div className="about-reveal mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {ABOUT_PILLARS.map((pillar, idx) => (
                <div
                  key={pillar}
                  className="group border border-[#292929] bg-[#121212] px-4 py-4 transition-colors duration-300 hover:border-[#FF2020]"
                >
                  <span className="block font-heading text-[11px] tracking-[0.25em] text-[#FF2020]">
                    0{idx + 1}
                  </span>
                  <span className="mt-1.5 block font-heading text-base font-semibold uppercase tracking-[0.08em] text-white">
                    {pillar}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
